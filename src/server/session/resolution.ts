import type { Context } from '@deepseek-ai/cordis'
import type { Agent, Session } from '../../types.ts'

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
  if (session?.header?.origin === 'subagent' && session.header.parentSession) {
    let parentId: string | undefined = session.header.parentSession
    if (ctx) {
      try {
        while (parentId) {
          const parentSession: Session | undefined = ctx.sessions.get(parentId)
          if (
            parentSession?.header?.origin === 'subagent' &&
            parentSession.header.parentSession
          ) {
            parentId = parentSession.header.parentSession
          } else {
            break
          }
        }
      } catch {
        // Ignore resolution error
      }
    }
    return parentId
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
 */
export async function resolveWorkspaceForSession(
  ctx: Context,
  sessionId?: string,
): Promise<string | undefined> {
  if (!sessionId) return undefined
  try {
    const matched = ctx.workspaceRegistry
      .list()
      .find((w) => w.sessionIds?.includes(sessionId))
    return matched?.id
  } catch {
    // Ignore resolution errors
  }
  return undefined
}
