/**
 * Pure discovery helpers: one response in, one normalized result out.
 *
 * Kept free of React and of any non-platform import, mirroring
 * `mcpPrimitives.ts` and `mcpRuntime.ts`, so the parse and the field table are
 * checkable by a plain node probe. The hook that drives the requests lives in
 * `src/client/mcp/discovery.ts` and imports from here.
 */
import type {
  GlobalMcpServerConfig,
  McpDiscoveredTool,
  McpServerInfo,
  McpServerView,
} from '../types/index.ts'
import { listsFromResponse, type McpPrimitiveLists } from './mcpPrimitives.ts'

/** One server's full discovery, from a single probe or a cache read. */
export interface McpDiscovery {
  tools: McpDiscoveredTool[]
  lists: McpPrimitiveLists
  /** Cached/probe tool count when supplied explicitly; falls back to `tools.length`. */
  toolCount?: number
  disabledToolCount?: number
  serverInfo?: McpServerInfo
  detectedTransport?: 'stdio' | 'streamable-http'
}

const EMPTY_LISTS: McpPrimitiveLists = {
  resources: [],
  resourceTemplates: [],
  prompts: [],
}

/** A discovery result carrying nothing; used before any read. */
export const EMPTY_DISCOVERY: McpDiscovery = { tools: [], lists: EMPTY_LISTS }

/**
 * Normalize one probe or cache response into a discovery result.
 *
 * `tools` is read from `toolDetails` (detail rows). Tool counts travel in the
 * dedicated numeric fields `toolCount` / `disabledToolCount`; `tools` on a
 * config record is a `string[]` of enabled/known names and is never treated
 * as a number.
 *
 * @param payload - a raw probe or cache response.
 * @returns the normalized discovery; absent fields become empty arrays.
 */
export function discoveryFromResponse(payload: unknown): McpDiscovery {
  const data = (payload ?? {}) as {
    resourceDetails?: McpDiscovery['lists']['resources']
    resourceTemplateDetails?: McpDiscovery['lists']['resourceTemplates']
    promptDetails?: McpDiscovery['lists']['prompts']
    capabilities?: McpDiscovery['lists']['capabilities']
    toolDetails?: unknown
    toolCount?: unknown
    disabledToolCount?: unknown
    serverInfo?: McpServerInfo
    detectedTransport?: 'stdio' | 'streamable-http'
  }
  const tools = Array.isArray(data.toolDetails)
    ? (data.toolDetails as McpDiscoveredTool[])
    : []
  const toolCount =
    typeof data.toolCount === 'number' ? data.toolCount : tools.length
  return {
    tools,
    lists: listsFromResponse(data),
    toolCount,
    ...(typeof data.disabledToolCount === 'number'
      ? { disabledToolCount: data.disabledToolCount }
      : {}),
    ...(data.serverInfo ? { serverInfo: data.serverInfo } : {}),
    ...(data.detectedTransport
      ? { detectedTransport: data.detectedTransport }
      : {}),
  }
}

/**
 * Project any server record or list row into a clean `McpServerView` with
 * `toolCount` / `disabledToolCount` populated from the count fields or arrays.
 */
export function toMcpServerView(
  server: GlobalMcpServerConfig | McpServerView,
): McpServerView {
  const { tools, disabledTools, ...rest } = server as GlobalMcpServerConfig
  const view = server as McpServerView
  const toolCount =
    view.toolCount ?? tools?.length ?? rest.toolDetails?.length ?? undefined
  const disabledToolCount =
    view.disabledToolCount ?? disabledTools?.length ?? undefined
  return {
    ...rest,
    ...(toolCount !== undefined ? { toolCount } : {}),
    ...(disabledToolCount !== undefined ? { disabledToolCount } : {}),
  }
}

/**
 * The server-list view patch one discovery implies (`Partial<McpServerView>`).
 *
 * The single field table: the global tab and the session page both apply this
 * patch. It writes `toolCount` (never a numeric `tools`), and omits fields that
 * the discovery does not know so spreading it cannot erase an existing count.
 * Detail arrays are included because probe responses carry them; list cards
 * that only read counts ignore them.
 */
export function serverPatch(
  discovery: McpDiscovery,
): Partial<McpServerView> & Partial<GlobalMcpServerConfig> {
  const { lists } = discovery
  const toolCount = discovery.toolCount ?? discovery.tools.length
  return {
    toolDetails: discovery.tools,
    toolCount,
    ...(discovery.disabledToolCount !== undefined
      ? { disabledToolCount: discovery.disabledToolCount }
      : {}),
    resourceDetails: lists.resources,
    resourceTemplateDetails: lists.resourceTemplates,
    promptDetails: lists.prompts,
    capabilities: lists.capabilities,
    resourceCount: lists.resources.length,
    resourceTemplateCount: lists.resourceTemplates.length,
    promptCount: lists.prompts.length,
    ...(discovery.serverInfo ? { serverInfo: discovery.serverInfo } : {}),
    ...(discovery.detectedTransport
      ? { detectedTransport: discovery.detectedTransport }
      : {}),
    lastTestedAt: Date.now(),
  }
}

/**
 * Stable identity for one resource row's read state.
 *
 * Template form is keyed by the template string rather than an expanded URI:
 * the panel needs the key BEFORE the read succeeds, and expansion happens
 * server-side.
 */
export function resourceTargetKey(args: {
  uri?: string
  uriTemplate?: string
}): string {
  return args.uri ? `uri:${args.uri}` : `tpl:${args.uriTemplate ?? ''}`
}
