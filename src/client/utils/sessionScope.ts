import type {
  SessionsState,
  WorkspacesState,
  WorkspaceInfo,
} from '../types/index.ts'

/**
 * Identity resolution for the page a Session-settings surface is rendering.
 *
 * "Current session" is the row the main view retains (`retainedBy.mainView`),
 * which is exactly how the official `dsh-client-ui-session` picks it. A
 * session belongs to a workspace ONLY through `workspace.sessionIds`: cwd
 * matching and recency guesses were removed because several workspaces can
 * share one folder and a session with no membership belongs to no workspace.
 */

/** The row the main view currently retains. */
export function resolveMainSessionId(
  sessions?: SessionsState,
): string | undefined {
  const byId = sessions?.byId
  if (!byId) return undefined
  // Prefer the host list order when present; a switch retains the incoming
  // session and releases the outgoing one in the same synchronous step.
  const orderedIds = Array.isArray(sessions?.ids)
    ? [...sessions.ids, ...Object.keys(byId)]
    : Object.keys(byId)
  const seen = new Set<string>()
  for (const id of orderedIds) {
    if (seen.has(id)) continue
    seen.add(id)
    if ((byId[id]?.retainedBy?.mainView ?? 0) > 0) return id
  }
  return undefined
}

/** The inputs one page's workspace resolution depends on. */
export interface PageWorkspaceInput {
  sessions?: SessionsState
  workspaces?: WorkspacesState
  /** Explicit session identity (the slot's `sessionId` prop). */
  sessionId?: string
  /** Explicit workspace identity (the page's `workspaceId` prop). */
  workspaceId?: string
}

/**
 * Resolve the workspace a Session-settings page belongs to.
 *
 * Priority: an explicitly named workspace, then an explicitly named session's
 * `sessionIds` membership, then (only when no `sessionId` prop was given) the
 * main-view session's `sessionIds` membership.
 *
 * There is deliberately NO cwd match, no "first workspace" pick, and no
 * "most recently active workspace" fallback. A session that belongs to no
 * workspace yields `undefined` so the UI can say so honestly instead of
 * silently editing an arbitrary workspace.
 *
 * @returns the owning workspace, or `undefined` when none can be established.
 */
export function resolvePageWorkspace({
  workspaces,
  sessionId,
  workspaceId,
  sessions,
}: PageWorkspaceInput): WorkspaceInfo | undefined {
  const items = workspaces?.items
  if (!Array.isArray(items) || items.length === 0) return undefined

  const byWorkspaceId = (id?: string): WorkspaceInfo | undefined =>
    id ? items.find((w) => w?.workspaceId === id) : undefined

  const bySession = (id?: string): WorkspaceInfo | undefined => {
    if (!id) return undefined
    return items.find(
      (w) => Array.isArray(w?.sessionIds) && w.sessionIds.includes(id),
    )
  }

  const explicitWorkspace = byWorkspaceId(workspaceId)
  if (explicitWorkspace) return explicitWorkspace

  // An explicitly named session that belongs to no workspace must NOT borrow
  // another session's workspace; only sessionless pages consult mainView.
  if (sessionId) return bySession(sessionId)

  return bySession(resolveMainSessionId(sessions))
}
