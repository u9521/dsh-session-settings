import type { GlobalMcpServerConfig, TranslateFn } from '../types/index.ts'

/**
 * Distinct unavailable states published by the official MCP client.
 *
 * Reads the host's published connection state. There is no inference layer: the
 * official client owns the truth about its own connection, including which
 * terminal failure it hit.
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

/**
 * The reason to show beside an unavailable server, or undefined when healthy.
 * Pass `t` so the host-published state phrases are localized; falls back to
 * concise English when `t` is omitted.
 */
export function mcpClientFailureReason(
  server: GlobalMcpServerConfig,
  t?: TranslateFn,
): string | undefined {
  const runtime = server.runtime
  if (!runtime) return undefined
  if (runtime.lastError) return runtime.lastError
  const connection = runtime.connection
  if (!connection) return undefined
  switch (connection.state) {
    case 'failed':
      if (connection.reason === 'unclosed-generation') {
        return t
          ? t('sessionSettings.mcp.clientStatus.unclosedGeneration')
          : "This server's previous connection could not be confirmed closed; the host blocks replacement until it restarts."
      }
      return (
        connection.lastError ||
        (t
          ? t('sessionSettings.mcp.clientStatus.connectionStopped', {
              reason: connection.reason,
            })
          : `Connection stopped (${connection.reason}).`)
      )
    case 'waiting-credentials':
      return (
        connection.lastError ||
        (t
          ? t('sessionSettings.mcp.clientStatus.waitingCredentials')
          : 'Credentials required')
      )
    case 'waiting-authorization':
      return (
        connection.lastError ||
        (t
          ? t('sessionSettings.mcp.clientStatus.waitingOAuth', {
              reason: connection.reason,
            })
          : `Waiting for OAuth authorization (${connection.reason}).`)
      )
    case 'closed':
      return t
        ? t('sessionSettings.mcp.clientStatus.closed')
        : 'The connection is closed.'
    default:
      return undefined
  }
}

/**
 * Whether the official client for this server is unavailable.
 *
 * Only the states that mean "not connected and not getting there without action"
 * count: `connecting` and `reconnecting` are progress.
 */
export function isMcpClientUnavailable(server: GlobalMcpServerConfig): boolean {
  return mcpClientIssueKind(server) !== undefined
}
