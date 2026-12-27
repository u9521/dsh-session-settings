import {
  type ConnectionService,
  type GlobalMcpServerConfig,
  type McpImportResult,
  type McpProbeResult,
  type McpRefreshResult,
  type McpRefreshStatus,
} from '../../types.ts'
import type { McpServerRegistry } from './registry.ts'
import { testMcpConnection } from './tester/index.ts'
import { getPrompt, readResource } from './tester/read.ts'
import {
  badRequest,
  jsonResponse,
  readJsonBody,
  toFetchRoute,
} from '../common/http.ts'

/**
 * How long a manual refresh waits for the freshly mounted plug-in to activate
 * before reading its runtime status. Bounded so the request stays snappy.
 */
const MCP_REFRESH_SETTLE_MS = 3000

/**
 * Outcome text for a rebuild whose connection has not finished coming up.
 * Reported as success: the instance exists and is working on it, so the caller
 * can press the button again if it stalls.
 */
const STILL_STARTING = 'The MCP client was rebuilt and is still connecting.'

export function registerMcpRoutes(
  connection: ConnectionService,
  registry: McpServerRegistry,
): () => void {
  // 1. GET /mcp-servers/list
  const unregisterListRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersList',
      handler: async () => {
        try {
          return jsonResponse({ ok: true, servers: registry.list() })
        } catch (err: unknown) {
          return jsonResponse(
            {
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            },
            500,
          )
        }
      },
    }),
  )

  // 2. POST /mcp-servers/add
  const unregisterAddRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersAdd',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')
        const incoming = parsed.server as
          Partial<GlobalMcpServerConfig> | undefined
        if (!incoming || typeof incoming !== 'object') {
          return badRequest('A "server" payload is required')
        }

        try {
          const result = await registry.upsert(incoming)
          if ('error' in result) return badRequest(result.error)
          return jsonResponse({ ok: true, server: result.config })
        } catch (err: unknown) {
          return badRequest(err instanceof Error ? err.message : String(err))
        }
      },
    }),
  )

  // 3. POST /mcp-servers/edit
  const unregisterEditRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersEdit',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')
        const incoming = parsed.server as
          Partial<GlobalMcpServerConfig> | undefined
        if (!incoming || typeof incoming !== 'object') {
          return badRequest('A "server" payload is required')
        }
        const originalId =
          typeof parsed.originalId === 'string' ? parsed.originalId.trim() : ''

        try {
          const result = await registry.upsert(
            incoming,
            originalId || undefined,
          )
          if ('error' in result) return badRequest(result.error)
          return jsonResponse({ ok: true, server: result.config })
        } catch (err: unknown) {
          return badRequest(err instanceof Error ? err.message : String(err))
        }
      },
    }),
  )

  // 4. POST /mcp-servers/rm
  const unregisterRmRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersRm',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')
        const targetId = (typeof parsed.id === 'string' ? parsed.id : '').trim()
        if (!targetId) return badRequest('Server ID is required')

        try {
          await registry.remove(targetId)
          return jsonResponse({ ok: true, id: targetId })
        } catch (err: unknown) {
          return badRequest(err instanceof Error ? err.message : String(err))
        }
      },
    }),
  )

  // 5. GET /mcp-servers/cache
  //
  // The single cache-preview entry point: report what a previous probe stored
  // for one server. It reads the store and never opens a connection, so a panel
  // can render immediately. The four list types share this one response.
  const unregisterCacheRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersCache',
      handler: async (request) => {
        const targetId = (
          new URL(request.url).searchParams.get('id') || ''
        ).trim()
        const cached = targetId ? registry.cacheView(targetId) : undefined
        if (!cached) {
          return jsonResponse({ ok: false, error: 'Server not found' }, 404)
        }
        return jsonResponse(cached)
      },
    }),
  )

  // 6. POST /mcp-servers/probe
  //
  // The single discovery entry point. One connection reports every primitive the
  // server declares — tools, resources, resource templates, and prompts — so a
  // caller never needs a second request per primitive family. This absorbs the
  // former /tools and /test routes, which were byte-identical.
  //
  // `remount: true` is the recovery action: rebuild the official client and
  // report its connection state, without a separate probe connection. That is
  // the path for a server whose bridge already exhausted its reconnect budget —
  // such a fiber stays alive while every tool has been unregistered, so nothing
  // else ever retries it (the lazy mount path skips servers that still have a
  // live fork). It is opt-in precisely because it disrupts a live connection.
  const unregisterProbeRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersProbe',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')
        const probePayload = parsed.server as
          Partial<GlobalMcpServerConfig> | undefined
        if (!probePayload || typeof probePayload !== 'object') {
          return badRequest('A "server" payload is required')
        }

        try {
          const targetId = (
            typeof probePayload.id === 'string' ? probePayload.id : ''
          ).trim()

          if (parsed.remount === true) {
            if (!targetId) {
              return badRequest('A "server.id" is required to remount')
            }
            const target = registry.raw(targetId)
            if (!target) {
              return jsonResponse(
                { ok: false, error: `Unknown MCP server "${targetId}"` },
                404,
              )
            }

            // `settleMs` makes the response wait (bounded) for the rebuilt fork
            // to register its tools, so a caller can update its badge from this
            // single response without polling.
            const startedAt = Date.now()
            const outcome = await registry.refreshClient(target, {
              settleMs: MCP_REFRESH_SETTLE_MS,
            })

            const status = outcome?.status ?? { mounted: false }
            const remounted = outcome?.remounted ?? false
            const state = status.connection?.state
            // The rebuilt instance's own connection state is the only verdict:
            // a probe opens a separate short-lived connection and cannot speak
            // for the long-lived client that is actually broken.
            const stateStatus: McpRefreshStatus =
              state === 'connected'
                ? 'ready'
                : state === 'waiting-authorization'
                  ? 'waiting-authorization'
                  : state === 'waiting-credentials'
                    ? 'waiting-credentials'
                    : state === 'failed'
                      ? 'failed'
                      : state === 'closed'
                        ? 'closed'
                        : 'starting'
            const refreshStatus: McpRefreshStatus = remounted
              ? stateStatus
              : 'failed'
            // `starting` is a success state: the instance exists and is
            // connecting. It must not be reported as an error.
            const ok =
              remounted &&
              (refreshStatus === 'ready' || refreshStatus === 'starting') &&
              !status.lastError
            const connectionError =
              status.connection && 'lastError' in status.connection
                ? status.connection.lastError
                : undefined
            const message =
              refreshStatus === 'starting'
                ? STILL_STARTING
                : ok
                  ? ''
                  : (status.lastError ??
                    connectionError ??
                    (remounted
                      ? `The rebuilt MCP client is ${state ?? 'not connected'}.`
                      : 'The MCP client could not be rebuilt.'))

            const remount: McpRefreshResult = {
              id: targetId,
              name: target.name,
              ok,
              message,
              toolCount:
                state === 'connected' ? (status.connection?.toolCount ?? 0) : 0,
              durationMs: outcome?.durationMs ?? Date.now() - startedAt,
              remounted,
              status,
            }
            const result: McpProbeResult = {
              ok,
              message,
              status: refreshStatus,
              remount,
              ...(targetId ? { server: registry.find(targetId) } : {}),
            }
            return jsonResponse(result)
          }

          const existing = targetId ? registry.raw(targetId) : undefined
          const effectiveServer = existing
            ? { ...existing, ...probePayload }
            : probePayload
          const probe = await testMcpConnection(effectiveServer)

          // Patch only the discovery fields AFTER the network round trip: a
          // concurrent edit that landed during the probe keeps its connection
          // config instead of being overwritten by a pre-await snapshot.
          if (targetId && probe.ok) {
            await registry.recordDiscovery(targetId, probe)
          }

          const result: McpProbeResult = {
            ...probe,
            ...(targetId ? { server: registry.find(targetId) } : {}),
          }

          return jsonResponse(result)
        } catch (err: unknown) {
          return badRequest(err instanceof Error ? err.message : String(err))
        }
      },
    }),
  )

  // 7. POST /mcp-servers/import
  const unregisterImportRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersImport',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')
        if (parsed.data === undefined) {
          return badRequest('A "data" payload is required')
        }

        try {
          const imported = await registry.importServers(parsed.data)
          if ('error' in imported) {
            return jsonResponse({ ok: false, message: imported.error }, 400)
          }
          // `ok` means the request was understood, not that every entry
          // landed: `skipped` carries the ones that did not, and the client
          // renders them. Answering `ok: false` because one entry was bad
          // would hide the entries that were written.
          const result: McpImportResult = {
            count: imported.count,
            skipped: imported.skipped,
            overwritten: imported.overwritten,
            servers: registry.list(),
          }
          return jsonResponse({ ok: true, ...result })
        } catch (err: unknown) {
          return jsonResponse(
            {
              ok: false,
              message: err instanceof Error ? err.message : String(err),
            },
            400,
          )
        }
      },
    }),
  )

  // 8. POST /mcp-servers/resource-read
  //
  // Read ONE resource for the preview pane. This opens its own short-lived
  // connection rather than reusing the mounted official client, which lives
  // inside a Cordis fiber with no query API and exposes resources only to the
  // model-facing `ctx.mcpResources`. Nothing here is registered anywhere: the
  // read is a GUI action whose result stays in the browser.
  const unregisterResourceReadRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersResourceRead',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')

        const target = parsed.server as
          Partial<GlobalMcpServerConfig> | undefined
        if (!target || typeof target !== 'object') {
          return badRequest('A "server" payload is required')
        }

        const uri = typeof parsed.uri === 'string' ? parsed.uri.trim() : ''
        const uriTemplate =
          typeof parsed.uriTemplate === 'string'
            ? parsed.uriTemplate.trim()
            : ''
        if (!uri && !uriTemplate) {
          return badRequest('Either "uri" or "uriTemplate" is required')
        }

        const variables =
          parsed.variables && typeof parsed.variables === 'object'
            ? Object.fromEntries(
                Object.entries(
                  parsed.variables as Record<string, unknown>,
                ).filter((entry): entry is [string, string] => {
                  return typeof entry[1] === 'string'
                }),
              )
            : undefined

        const result = await readResource({
          server: target,
          ...(uri ? { uri } : {}),
          ...(uriTemplate ? { uriTemplate } : {}),
          ...(variables ? { variables } : {}),
        })
        return jsonResponse(result)
      },
    }),
  )

  // 9. POST /mcp-servers/prompt-get
  //
  // Render ONE prompt template, on demand. Same one-shot-connection reasoning as
  // the resource read above. The host supports no prompt invocation mechanism
  // at all, so this deliberately stops at showing the rendered text: it is a
  // viewer, not a way to inject content into a session.
  const unregisterPromptGetRoute = connection.fetch.register(
    toFetchRoute({
      endpoint: 'mcpServersPromptGet',
      handler: async (request) => {
        const parsed = await readJsonBody(request)
        if (!parsed) return badRequest('A JSON request body is required')

        const target = parsed.server as
          Partial<GlobalMcpServerConfig> | undefined
        if (!target || typeof target !== 'object') {
          return badRequest('A "server" payload is required')
        }

        const name = typeof parsed.name === 'string' ? parsed.name.trim() : ''
        if (!name) return badRequest('A "name" field is required')

        const args =
          parsed.arguments && typeof parsed.arguments === 'object'
            ? Object.fromEntries(
                Object.entries(
                  parsed.arguments as Record<string, unknown>,
                ).filter((entry): entry is [string, string] => {
                  return typeof entry[1] === 'string'
                }),
              )
            : undefined

        const result = await getPrompt({
          server: target,
          name,
          ...(args ? { arguments: args } : {}),
        })
        return jsonResponse(result)
      },
    }),
  )

  return async () => {
    await unregisterListRoute()
    await unregisterAddRoute()
    await unregisterEditRoute()
    await unregisterRmRoute()
    await unregisterCacheRoute()
    await unregisterProbeRoute()
    await unregisterImportRoute()
    await unregisterResourceReadRoute()
    await unregisterPromptGetRoute()
  }
}
