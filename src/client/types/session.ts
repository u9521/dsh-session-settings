import type { LocaleService, SessionSettingsConfig } from '../../types.ts'
import type { DocumentPortalFactory } from '../ui/PortalContext.tsx'

/** Bound translator for this plugin's locale namespace. */
export type TranslateFn = (
  key: string,
  vars?: Record<string, string | number>,
) => string

/** Host toast sink (`contextMenus.notify`); `success` defaults to an info/error tone chosen by the host. */
export type NotifyFn = (message: string, success?: boolean) => void

export interface ModelReasoningEffort {
  id: string
  name: string
  description?: string
}

export interface ModelReasoning {
  efforts: ModelReasoningEffort[]
  defaultEffort?: string
}

/**
 * One model the catalog offers.
 *
 * The host's `ModelCatalogModel` (`@deepseek-ai/dsh-api-settings-controller`)
 * carries `badge` besides these fields; this view is field-for-field
 * compatible, and it is the minimum the selection UI reads.
 */
export interface ModelCatalogItem {
  id: string
  name: string
  description?: string
  reasoning?: ModelReasoning
  badge?: unknown
}

export interface ModelProviderGroup {
  id: string
  name: string
  models: ModelCatalogItem[]
}

/**
 * One provider whose catalog could not be read.
 *
 * Aligned with `ModelCatalogFailure` in `@deepseek-ai/dsh-api-settings-controller`.
 */
export interface ModelCatalogFailure {
  id: string
  name?: string
  message: string
}

/** The host's `ModelCatalog` value, as the selection UI consumes it. */
export interface ModelCatalog {
  default?: { provider?: string; model?: string; reasoningEffort?: string }
  routableProviders?: string[]
  groups: ModelProviderGroup[]
  failures?: ModelCatalogFailure[]
}

/**
 * The host's `RemoteResult<ModelCatalog>` envelope.
 *
 * `error` is a `RemoteError` instance on the wire, not a plain object: it
 * carries `code`, `details`, and `isDSHRemoteError`. Reading only `message` is
 * safe for either shape.
 */
export type ModelCatalogResult =
  | { ok: true; value: ModelCatalog }
  | { ok: false; error: { code?: string; message?: string; details?: unknown } }

export interface ClientRemoteModelsService {
  catalog: () => Promise<ModelCatalogResult>
}

export interface ClientRemoteServiceRef {
  models?: ClientRemoteModelsService
  [key: string]: unknown
}

/**
 * A workspace row as projected by the host's 0.4.0 `WorkspaceView`.
 *
 * `workspaceId` is the only workspace identifier; `path` and `title` describe
 * its main directory and label, and `sessionIds` is the sole membership link.
 */
export interface WorkspaceInfo {
  workspaceId: string
  defaultEnvironmentId?: string
  path: string
  title: string
  sessionIds: readonly string[]
  createdAt?: string
  updatedAt?: string
}

export interface SessionInfo {
  id?: string
  title?: string
  displayTitle?: string
  cwd?: string
  parentId?: string
  updatedAt?: number
  /** Local retention counts by consumer source; `mainView` marks the shown session. */
  retainedBy?: { mainView?: number }
}

/**
 * The session list snapshot slice this plugin reads (`SessionListState`).
 *
 * "Which session the main view shows" is the row whose `retainedBy.mainView`
 * is positive; there is no separate current-id field on the host snapshot.
 */
export interface SessionsState {
  ids?: readonly string[]
  byId?: Record<string, SessionInfo>
}

/**
 * The workspace list snapshot slice this plugin reads (`WorkspaceSnapshot`).
 */
export interface WorkspacesState {
  items?: readonly WorkspaceInfo[]
}

/**
 * The framework's selector hook over the session/workspace snapshots.
 *
 * The selector is REQUIRED, not optional. The host synthesizes these as
 * `useSyncExternalStoreWithSelector(subscribe, getSnapshot, undefined, sel)`,
 * which invokes `sel(state)` on every render; a zero-argument call therefore
 * throws `selector is not a function`. Declaring it optional here would let
 * exactly that bug type-check, so the parameter is mandatory and generically
 * typed.
 */
export type UseSessionsHook = <T>(selector: (state: SessionsState) => T) => T
export type UseWorkspacesHook = <T>(
  selector: (state: WorkspacesState) => T,
) => T

/**
 * Props for the session settings surface (conversation tab or modal).
 *
 * `useSessions` and `useWorkspaces` are global standard slot props in DSH 0.4.0,
 * so they are always present. Pass `locale`, `notify`, and `useDocumentPortal`
 * through from the plugin entry so locale hot-switching, host toasts, and
 * in-document portals all reach the whole subtree.
 */
export interface ClientPageProps {
  remote?: ClientRemoteServiceRef
  t: TranslateFn
  locale?: LocaleService
  sessionId?: string
  sessionTitle?: string
  workspaceId?: string
  workspaceTitle?: string
  useSessions: UseSessionsHook
  useWorkspaces: UseWorkspacesHook
  notify?: NotifyFn
  useDocumentPortal?: DocumentPortalFactory
  mode?: 'conversation-view' | 'modal'
  onClose?: () => void
  onSave?: (config: SessionSettingsConfig) => void
}

export type NavSection = 'general' | 'model' | 'mcp' | 'skills' | 'sandbox'
