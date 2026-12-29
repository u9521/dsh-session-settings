import type { Context } from '@deepseek-ai/cordis'
import type { Agent, Session } from '../../types.ts'

/**
 * Resolves the root (non-subagent) session ID for a session.
 *
 * A subagent's own `session.id` is never listed in a workspace's `sessionIds`;
 * only its root session is. Walking the `parentSession` chain therefore finds
 * the session whose workspace membership governs the subagent as well.
 */
export function resolveRootSessionId(
  ctx: Context,
  session?: Session,
): string | undefined {
  if (!session) return undefined
  if (session.header?.origin !== 'subagent' || !session.header.parentSession) {
    return session.id
  }

  let rootId = session.header.parentSession
  const seen = new Set<string>([session.id])
  try {
    while (rootId && !seen.has(rootId)) {
      seen.add(rootId)
      const parent: Session | undefined = ctx.sessions.get(rootId)
      if (
        !parent ||
        parent.header?.origin !== 'subagent' ||
        !parent.header.parentSession
      ) {
        break
      }
      rootId = parent.header.parentSession
    }
  } catch {
    // Ignore resolution errors; the direct parent is the best fallback.
  }
  return rootId
}

/**
 * Resolves the effective session ID from an Agent.
 * If the agent belongs to a subagent session, returns the parent session ID so that
 * the subagent inherits the root/parent session's configured overrides.
 * Otherwise, returns the session ID or agent ID directly.
 */
export function resolveAgentSessionId(
  agent?: Agent,
  ctx?: Context,
): string | undefined {
  if (!agent) return undefined
  const session = agent.session
  if (ctx) return resolveRootSessionId(ctx, session) ?? agent.id
  if (session?.header?.origin === 'subagent' && session.header.parentSession) {
    return session.header.parentSession
  }
  return session?.id ?? agent.id
}

/**
 * Resolves the working directory (cwd) for a given session ID,
 * checking live sessions first, then inspecting persistent session storage.
 */
export async function resolveSessionCwd(
  ctx: Context,
  sessionId?: string,
): Promise<string | undefined> {
  if (!sessionId) return undefined
  try {
    const liveSession = ctx.sessions.get(sessionId)
    if (liveSession?.header?.cwd) {
      return liveSession.header.cwd
    }

    const stated = await ctx.sessionPersistence.stat(sessionId)
    if (stated?.header?.cwd) {
      return stated.header.cwd
    }
  } catch {
    // Ignore resolution errors
  }
  return undefined
}

/**
 * Resolves the workspace ID associated with a given session ID.
 *
 * Synchronous on the host's own workspace cache (`resolveBySession`), so a
 * policy projection can read the current workspace layer without an await. The
 * registry may not have attached a freshly created/forked session yet; the
 * `domain/changed` listener re-invalidates every projection once it does.
 */
export function resolveWorkspaceForSession(
  ctx: Context,
  sessionId?: string,
): string | undefined {
  if (!sessionId) return undefined
  try {
    return ctx.workspaceRegistry.resolveBySession(sessionId)?.id
  } catch {
    // Ignore resolution errors
  }
  return undefined
}
