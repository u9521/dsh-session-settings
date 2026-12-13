import type { Context } from '@deepseek-ai/cordis'
import type {
  GlobalMcpServerConfig,
  McpClientHostConfig,
  McpConnectionStatusHandle,
  McpServerInstance,
  McpServerRuntimeStatus,
  McpServerStore,
  SessionSettingsStore,
} from '../../types.ts'
import { publicToolName } from './naming.ts'

export interface ToolMeta {
  serverId: string
  rawName: string
}

/** Outcome of a manual official-client remount, composed into the refresh response. */
export interface McpRefreshOutcome {
  /** True when the official client instance was actually remounted (not only torn down). */
  remounted: boolean
  /** Runtime status read after the remount. */
  status: McpServerRuntimeStatus
  /** Wall-clock duration of teardown + remount + settle. */
  durationMs: number
}

const DEFAULT_CLOSE_TIMEOUT_MS = 5000
const DEFAULT_MAX_INSTRUCTION_BYTES = 32768
const DEFAULT_CATALOG_DESCRIPTION_MAX_LENGTH = 160

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms) as ReturnType<typeof setTimeout> & {
      unref?: () => void
    }
    if (typeof timer.unref === 'function') timer.unref()
  })
}

export class McpManager {
  private ctx: Context
  private getMcpStore: () => McpServerStore
  private getSessionSettingsStore?: () => SessionSettingsStore

  /** Map of serverId -> active McpServerInstance mounted through ctx.mcpClientHost */
  private instances = new Map<string, McpServerInstance>()

  /** Map of serverId -> resolved status handle once instance.ready settles */
  private statusHandles = new Map<string, McpConnectionStatusHandle>()

  /** Map of serverId -> disposer for status handle onChange subscription */
  private statusDetachers = new Map<string, () => void>()

  /** Map of publicToolName -> { serverId, rawName } metadata */
  private toolMeta = new Map<string, ToolMeta>()

  /** Map of serverId -> Set of publicToolNames registered for that server */
  private serverToolMap = new Map<string, Set<string>>()

  /** Map of serverId -> last activation/mount error message (cleared on refresh/unmount) */
  private lastErrors = new Map<string, string>()

  /**
   * serverId -> fingerprint of the config the live instance was mounted with.
   *
   * Lets `syncServer()` skip a teardown+remount when nothing that affects the
   * connection actually changed; a settings save used to rebuild every live
   * connection even when it touched no server config at all.
   */
  private mountedConfigKeys = new Map<string, string>()

  /** Active sync promises to prevent race conditions */
  private activeSyncs = new Map<string, Promise<void>>()

  constructor(
    ctx: Context,
    getMcpStore: () => McpServerStore,
    getSessionSettingsStore?: () => SessionSettingsStore,
  ) {
    this.ctx = ctx
    this.getMcpStore = getMcpStore
    this.getSessionSettingsStore = getSessionSettingsStore
  }

  /**
   * Check if an MCP server is currently needed.
   *
   * "Needed" means some scope's explicit `enabledServerIds` names it. There is
   * deliberately no per-server default flag: such a flag could only ever drive
   * mounting, since visibility is resolved from the scope lists, and a server
   * that is connected but visible nowhere is pure cost.
   */
  public isServerNeeded(serverId: string): boolean {
    const store = this.getMcpStore()
    const server = store.servers[serverId]
    if (!server) return false

    const sessionSettingsStore = this.getSessionSettingsStore?.()
    if (sessionSettingsStore) {
      if (
        sessionSettingsStore.globalConfig?.mcp?.enabledServerIds?.includes(
          serverId,
        )
      ) {
        return true
      }

      if (sessionSettingsStore.workspaces) {
        for (const wsConfig of Object.values(sessionSettingsStore.workspaces)) {
          if (
            wsConfig?.mcp?.mode === 'custom' &&
            wsConfig.mcp.enabledServerIds?.includes(serverId)
          ) {
            return true
          }
        }
      }

      if (sessionSettingsStore.sessions) {
        for (const sessionConfig of Object.values(
          sessionSettingsStore.sessions,
        )) {
          if (
            sessionConfig.mcp?.mode === 'custom' &&
            sessionConfig.mcp.enabledServerIds?.includes(serverId)
          ) {
            return true
          }
        }
      }
    }

    return false
  }

  /**
   * Get metadata for a public tool name.
   */
  public getToolMeta(publicName: string): ToolMeta | undefined {
    return this.toolMeta.get(publicName)
  }

  /**
   * Check if a tool is an MCP tool managed by this plugin.
   */
  public isMcpTool(publicName: string): boolean {
    return this.toolMeta.has(publicName) || publicName.startsWith('mcp__')
  }

  /**
   * The exact config object handed to `ctx.mcpClientHost`.
   *
   * The single source for BOTH the mounted instance's config and its fingerprint,
   * so the two cannot drift: a field added here is automatically part of the
   * identity that decides whether a remount is needed.
   */
  private mountConfigOf(server: GlobalMcpServerConfig): McpClientHostConfig {
    if (
      server.transport !== 'stdio' &&
      server.transport !== 'streamable-http'
    ) {
      throw new Error(
        `Unsupported MCP transport "${String(server.transport)}": SSE is no longer supported; reconfigure as "streamable-http".`,
      )
    }

    const baseConfig = {
      serverName: server.id,
      toolCallTimeoutMs: server.toolCallTimeoutMs ?? 60000,
      closeTimeoutMs: DEFAULT_CLOSE_TIMEOUT_MS,
      expandTemplates: false,
      failOnStartupError: Boolean(server.failOnStartupError),
      maxInstructionBytes:
        server.maxInstructionBytes ?? DEFAULT_MAX_INSTRUCTION_BYTES,
      reconnect: {
        enabled: server.reconnect?.enabled ?? true,
        initialDelayMs: server.reconnect?.initialDelayMs ?? 500,
        maxDelayMs: server.reconnect?.maxDelayMs ?? 30000,
        maxAttempts: server.reconnect?.maxAttempts ?? 10,
      },
      toolLoading: 'eager' as const,
      catalogDescriptionMaxLength: DEFAULT_CATALOG_DESCRIPTION_MAX_LENGTH,
    }

    return server.transport === 'stdio'
      ? {
          ...baseConfig,
          transport: 'stdio',
          command: server.command ?? '',
          args: server.args ?? [],
          env: server.env ?? {},
          cwd: server.cwd ?? '',
        }
      : {
          ...baseConfig,
          transport: 'streamable-http',
          url: server.url ?? '',
          headers: server.headers ?? {},
        }
  }

  /**
   * Key-order-independent serialization for config comparison.
   *
   * `JSON.stringify` alone would report a change whenever the form re-submits
   * the same `env`/`headers` entries in a different order, causing a remount
   * that changes nothing.
   */
  private canonical(value: unknown): string {
    if (value === null || typeof value !== 'object')
      return JSON.stringify(value)
    if (Array.isArray(value)) {
      return `[${value.map((entry) => this.canonical(entry)).join(',')}]`
    }
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, entry]) => entry !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([key, entry]) => `${JSON.stringify(key)}:${this.canonical(entry)}`)
    return `{${entries.join(',')}}`
  }

  /**
   * Mount official `@deepseek-ai/dsh-mcp-client` instance via `ctx.mcpClientHost`.
   */
  public async mountOfficialClient(
    server: GlobalMcpServerConfig,
    opts: { settleMs?: number } = {},
  ): Promise<boolean> {
    await this.unmountOfficialClient(server.id)

    const host = this.ctx.get('mcpClientHost')
    if (!host) {
      this.recordMountError(
        server.id,
        new Error('mcpClientHost service is not available in this Host.'),
      )
      return false
    }

    try {
      const rawConfig = this.mountConfigOf(server)
      const validatedConfig = host.validate(rawConfig, ['mcp', server.id])
      const instance = host.mount(validatedConfig)

      this.instances.set(server.id, instance)
      this.mountedConfigKeys.set(server.id, this.canonical(rawConfig))

      // Index tool names for fast session interception
      if (Array.isArray(server.toolDetails)) {
        const names = new Set<string>()
        for (const t of server.toolDetails) {
          const pub = publicToolName(server.id, t.name)
          this.toolMeta.set(pub, { serverId: server.id, rawName: t.name })
          names.add(pub)
        }
        this.serverToolMap.set(server.id, names)
      }

      // Surface activation errors (duplicate serverName with mcp-manager,
      // invalid config, incomplete prior cleanup, or failOnStartupError: true).
      const settled = instance.ready.then(
        (handle) => {
          if (this.instances.get(server.id) !== instance) return
          this.statusHandles.set(server.id, handle)
          this.syncHandleStatus(server.id, handle)
          const detach = handle.onChange(() => {
            if (this.instances.get(server.id) !== instance) return
            this.syncHandleStatus(server.id, handle)
          })
          this.statusDetachers.set(server.id, detach)
        },
        (err: unknown) => {
          if (this.instances.get(server.id) !== instance) return
          this.recordMountError(server.id, err)
          this.instances.delete(server.id)
          this.mountedConfigKeys.delete(server.id)
          this.statusHandles.delete(server.id)
          const detach = this.statusDetachers.get(server.id)
          this.statusDetachers.delete(server.id)
          detach?.()
          void instance.dispose().catch(() => {})
        },
      )

      const settleMs = opts.settleMs ?? 0
      if (settleMs > 0) {
        await Promise.race([settled, delay(settleMs)])
      }

      return this.instances.has(server.id) && !this.lastErrors.has(server.id)
    } catch (err: unknown) {
      this.recordMountError(server.id, err)
      console.error(
        `[session-settings] [MCP-MOUNT] Failed to mount official mcp-client for server "${server.name || server.id}" (${server.id}):`,
        {
          error: err instanceof Error ? err.message : String(err),
          stack: err instanceof Error ? err.stack : undefined,
          config: {
            serverName: server.id,
            transport: server.transport,
            endpoint:
              server.transport === 'stdio' ? server.command : server.url,
          },
        },
      )
      return false
    }
  }

  private syncHandleStatus(
    serverId: string,
    handle: McpConnectionStatusHandle,
  ): void {
    const current = handle.current()
    if (current.state === 'connected') {
      this.lastErrors.delete(serverId)
    }
  }

  /**
   * Unmount official mcp-client instance for a server.
   *
   * The map entry is removed before awaiting dispose() so `isMounted()` turns
   * false immediately; awaiting dispose() makes sure the host releases the
   * `serverName` reservation before a remount reuses it.
   */
  public async unmountOfficialClient(serverId: string): Promise<void> {
    const instance = this.instances.get(serverId)
    this.instances.delete(serverId)
    this.statusHandles.delete(serverId)
    const detach = this.statusDetachers.get(serverId)
    this.statusDetachers.delete(serverId)
    detach?.()

    const existingNames = this.serverToolMap.get(serverId)
    if (existingNames) {
      for (const pubName of existingNames) {
        this.toolMeta.delete(pubName)
      }
      this.serverToolMap.delete(serverId)
    }

    this.lastErrors.delete(serverId)
    this.mountedConfigKeys.delete(serverId)

    if (!instance) return
    try {
      await instance.dispose()
    } catch (err: unknown) {
      console.warn(
        `[session-settings] [MCP-UNMOUNT] Error while disposing official mcp-client instance for "${serverId}":`,
        err instanceof Error ? err.message : String(err),
      )
    }
  }

  /**
   * True while a non-disposed instance exists for the server.
   */
  public isMounted(serverId: string): boolean {
    return this.instances.has(serverId)
  }

  /**
   * Runtime status of the official client for one server.
   *
   * Everything about the connection comes from the host's own status handle;
   * this only adds whether our mount exists and any activation error.
   */
  public getServerStatus(serverId: string): McpServerRuntimeStatus {
    const status: McpServerRuntimeStatus = {
      mounted: this.isMounted(serverId),
    }

    const lastError = this.lastErrors.get(serverId)
    if (lastError) status.lastError = lastError

    const handle = this.statusHandles.get(serverId)
    if (handle) {
      status.connection = handle.current()
      status.cleanup = handle.closure()
    }

    return status
  }

  /**
   * Tear down and remount the official client for a server, resetting the
   * bridge's reconnect budget. Serialized against in-flight syncs for the same server.
   */
  public async refreshServer(
    server: GlobalMcpServerConfig,
    opts: { settleMs?: number } = {},
  ): Promise<McpRefreshOutcome> {
    const serverId = server.id
    const startedAt = Date.now()

    const inFlight = this.activeSyncs.get(serverId)
    if (inFlight) {
      try {
        await inFlight
      } catch {}
    }

    const run = (async (): Promise<McpRefreshOutcome> => {
      this.lastErrors.delete(serverId)
      await this.unmountOfficialClient(serverId)

      const liveServer = this.getMcpStore().servers[serverId] ?? server
      const remounted = await this.mountOfficialClient(liveServer, {
        settleMs: opts.settleMs ?? 0,
      })

      return {
        remounted,
        status: this.getServerStatus(serverId),
        durationMs: Date.now() - startedAt,
      }
    })()

    const entry = run.then(
      () => undefined,
      () => undefined,
    )
    this.activeSyncs.set(serverId, entry)

    try {
      return await run
    } finally {
      if (this.activeSyncs.get(serverId) === entry) {
        this.activeSyncs.delete(serverId)
      }
    }
  }

  /** Record a mount/activation failure for status reporting. */
  private recordMountError(serverId: string, err: unknown): void {
    const message = err instanceof Error ? err.message : String(err)
    this.lastErrors.set(serverId, message)
    console.warn(
      `[session-settings] [MCP-MOUNT] Official mcp-client activation failed for "${serverId}": ${message}`,
    )
  }

  /**
   * Ensure all servers in the given list are mounted on-demand.
   */
  public async ensureServersMounted(serverIds: string[]): Promise<void> {
    if (!Array.isArray(serverIds) || serverIds.length === 0) return
    const store = this.getMcpStore()
    const pending = serverIds
      .filter((id) => !this.isMounted(id))
      .map((id) => store.servers[id])
      .filter((s): s is GlobalMcpServerConfig => Boolean(s))

    if (pending.length === 0) return
    await Promise.all(pending.map((server) => this.syncServer(server)))
  }

  /**
   * Synchronize tool registrations for a single server by mounting/unmounting official client instance.
   */
  public async syncServer(server: GlobalMcpServerConfig): Promise<void> {
    if (!server || !server.id) return

    if (!this.isServerNeeded(server.id)) {
      await this.unmountOfficialClient(server.id)
      return
    }

    if (this.isMounted(server.id)) {
      try {
        if (
          this.mountedConfigKeys.get(server.id) ===
          this.canonical(this.mountConfigOf(server))
        ) {
          return
        }
      } catch {
        // Unsupported or invalid config falls through to remount & surface error.
      }
    }

    if (this.activeSyncs.has(server.id)) {
      return this.activeSyncs.get(server.id)
    }

    const syncPromise = (async () => {
      try {
        const store = this.getMcpStore()
        const liveServer = store.servers[server.id] || server
        await this.mountOfficialClient(liveServer)
      } catch (err: unknown) {
        console.error(
          `[session-settings] [MCP-SYNC] Sync failed for MCP server "${server.name || server.id}" (${server.id}):`,
          {
            error: err instanceof Error ? err.message : String(err),
            stack: err instanceof Error ? err.stack : undefined,
          },
        )
      } finally {
        this.activeSyncs.delete(server.id)
      }
    })()

    this.activeSyncs.set(server.id, syncPromise)
    return syncPromise
  }

  /**
   * Synchronize all servers in the store.
   */
  public syncAll(): void {
    const store = this.getMcpStore()
    const allServers = Object.values(store.servers)

    for (const serverId of Array.from(this.instances.keys())) {
      if (!store.servers[serverId] || !this.isServerNeeded(serverId)) {
        void this.unmountOfficialClient(serverId).catch(() => {})
      }
    }

    for (const server of allServers) {
      if (this.isServerNeeded(server.id)) {
        this.syncServer(server).catch(() => {})
      } else {
        void this.unmountOfficialClient(server.id).catch(() => {})
      }
    }
  }

  /**
   * Teardown and unmount all official client instances on plugin unload.
   */
  public async dispose(): Promise<void> {
    const instances = Array.from(this.instances.values())
    const detachers = Array.from(this.statusDetachers.values())
    this.instances.clear()
    this.statusHandles.clear()
    this.statusDetachers.clear()
    this.toolMeta.clear()
    this.serverToolMap.clear()
    this.lastErrors.clear()
    this.mountedConfigKeys.clear()
    this.activeSyncs.clear()

    for (const detach of detachers) {
      try {
        detach()
      } catch {}
    }

    await Promise.allSettled(
      instances.map(async (instance) => {
        try {
          await instance.dispose()
        } catch {}
      }),
    )
  }
}
