import type { GlobalMcpServerConfig } from '../types/index.ts'

/**
 * Distinct unavailable states published by the official MCP client.
 *
 * Reads the host's published connection state. There is no inference layer: the
 * official client owns the truth about its own connection, including which
 * terminal failure it hit, and a second guess derived from a tool count could
 * only disagree with it.
 */
export type McpClientIssueKind =
  | 'activation'
  | 'failed'
  | 'waiting-credentials'
  | 'waiting-authorization'
  | 'closed'

/** Classify the server's runtime unavailability, or undefined when healthy/progressing. */
export function mcpClientIssueKind(
  server: GlobalMcpServerConfig,
): McpClientIssueKind | undefined {
  const runtime = server.runtime
  if (!runtime) return undefined
  // An activation failure means no instance exists to have a connection state.
  if (runtime.lastError) return 'activation'
  const connection = runtime.connection
  if (!connection) return undefined
  switch (connection.state) {
    case 'failed':
    case 'waiting-credentials':
    case 'waiting-authorization':
    case 'closed':
      return connection.state
    default:
      return undefined
  }
}

/** The reason to show beside an unavailable server, or undefined when healthy. */
export function mcpClientFailureReason(
  server: GlobalMcpServerConfig,
): string | undefined {
  const runtime = server.runtime
  if (!runtime) return undefined
  // An activation failure means no instance exists to have a connection state.
  if (runtime.lastError) return runtime.lastError
  const connection = runtime.connection
  if (!connection) return undefined
  switch (connection.state) {
    case 'failed':
      return connection.reason === 'unclosed-generation'
        ? "This server's previous connection could not be confirmed closed; the host blocks replacement until it restarts."
        : (connection.lastError ?? `Connection stopped (${connection.reason}).`)
    case 'waiting-credentials':
      return connection.lastError
    case 'waiting-authorization':
      return (
        connection.lastError ||
        `Waiting for OAuth authorization (${connection.reason}).`
      )
    case 'closed':
      return 'The connection is closed.'
    default:
      return undefined
  }
}

/**
 * Whether the official client for this server is unavailable.
 *
 * Only the states that mean "not connected and not getting there without action"
 * count: `connecting` and `reconnecting` are progress, and a server whose tools
 * have not registered yet is not accused of being broken.
 */
export function isMcpClientUnavailable(server: GlobalMcpServerConfig): boolean {
  return mcpClientIssueKind(server) !== undefined
}
