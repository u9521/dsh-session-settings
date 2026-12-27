import * as React from 'react'
import type {
  ClientPageProps,
  GeneralSettingsConfig,
  GlobalMcpServerConfig,
  McpProbeResult,
  McpRefreshStatus,
  McpServerView,
  ModelCatalogFailure,
  ModelProviderGroup,
  OfficialSubagentModelSelectionSnapshot,
  SandboxCapabilityInfo,
  SandboxSkippedEntry,
  SessionMcpConfig,
  SessionSandboxConfig,
  SessionSettingsConfig,
  SessionSkillsConfig,
  SessionsState,
  SettingsSnapshotResponse,
  SkillItem,
  SkillPolicyFailure,
  SubagentModelConfig,
  WorkspacesState,
} from '../types/index.ts'
import { API_ENDPOINTS, API_METHODS } from '../types/index.ts'
import { copyText } from '../ui/clipboard.ts'
import {
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_SESSION_SETTINGS,
  isSessionCustomized,
  resolveEffectiveGeneral,
  resolveEffectiveMcp,
  resolveEffectiveSandbox,
  resolveEffectiveSkills,
  resolveEffectiveSubagentModel,
  type SettingsLayers,
} from '../../shared/settings.ts'
import { settingsLayers } from '../utils/config.ts'
import { resolvePageWorkspace } from '../utils/sessionScope.ts'
import { toMcpServerView } from '../utils/mcpDiscovery.ts'

/** Scope tab identity (`'session' | 'workspace' | 'global'`). */
export type SettingsScope = 'session' | 'workspace' | 'global'

/** The five config domains a settings page edits. */
export type SettingsDomain =
  'general' | 'subagentModel' | 'mcp' | 'skills' | 'sandbox'

/** A transient message; the controller clears it after {@link NOTICE_MS}. */
export interface SettingsNotice {
  kind: 'success' | 'error'
  message: string
}

/** How long a notice stays before it clears itself. */
const NOTICE_MS = 3000

type Drafts = {
  session: SessionSettingsConfig
  workspace: SessionSettingsConfig
  global: SessionSettingsConfig
}

const identitySelector = <T>(state: T): T => state

/** A session entry that inherits from the workspace. */
const sessionDraft = (): SessionSettingsConfig => ({
  ...DEFAULT_SESSION_SETTINGS,
  general: { ...DEFAULT_SESSION_SETTINGS.general },
  subagentModel: { ...DEFAULT_SESSION_SETTINGS.subagentModel },
  mcp: { ...DEFAULT_SESSION_SETTINGS.mcp },
  skills: { ...DEFAULT_SESSION_SETTINGS.skills },
  sandbox: { ...DEFAULT_SESSION_SETTINGS.sandbox },
})

const workspaceDraft = (): SessionSettingsConfig => ({
  general: { mode: 'global' },
  subagentModel: { mode: 'global' },
  mcp: { mode: 'global' },
  skills: { mode: 'global' },
  sandbox: { mode: 'global' },
})

const globalDraft = (): SessionSettingsConfig =>
  structuredClone(DEFAULT_GLOBAL_SETTINGS)

/** Deterministic JSON serialization with sorted object keys for dirty checks. */
function stableStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`)
    return `{${entries.join(',')}}`
  }
  return JSON.stringify(value) ?? 'null'
}

/** Read the effective value of one domain from the three layers. */
export function effectiveDomain(
  layers: SettingsLayers,
  domain: SettingsDomain,
):
  | GeneralSettingsConfig
  | SubagentModelConfig
  | SessionMcpConfig
  | SessionSkillsConfig
  | SessionSandboxConfig {
  switch (domain) {
    case 'general':
      return resolveEffectiveGeneral(layers)
    case 'subagentModel':
      return resolveEffectiveSubagentModel(layers)
    case 'mcp':
      return resolveEffectiveMcp(layers)
    case 'skills':
      return resolveEffectiveSkills(layers)
    case 'sandbox':
      return resolveEffectiveSandbox(layers)
  }
}

/** The controller's public face consumed by the settings page UI. */
export interface SessionSettingsController {
  scope: SettingsScope
  select: (scope: SettingsScope) => void
  draft: (domain: SettingsDomain) => unknown
  update: (domain: SettingsDomain, value: unknown) => void
  effective: (domain: SettingsDomain) => unknown
  save: () => Promise<void>
  reset: () => Promise<void>
  /** Alias of {@link save} for `ChangeBar` wiring. */
  handleSave: () => Promise<void>
  /** Alias of {@link reset} for `ConfirmDialog` wiring. */
  handleResetToDefault: () => Promise<void>
  /** Discard unsaved edits on the active scope back to the last loaded/saved state. */
  handleDiscard: () => void
  /** True when the ACTIVE scope draft differs from its last loaded/saved snapshot. */
  isDirty: boolean
  /** Alias of `isDirty` for pages that name the flag `hasChanges`. */
  hasChanges: boolean
  /** Dirty flags per scope tab. */
  dirtyScopes: Record<SettingsScope, boolean>
  notice: SettingsNotice | null
  /** The three layers, for a panel that must display what it inherits. */
  layers: {
    session?: SessionSettingsConfig
    workspace?: SessionSettingsConfig
    global: SessionSettingsConfig
  }
  saving: boolean
  /** True for two seconds after a successful session-id copy. */
  copiedId: boolean
  copySessionId: () => Promise<void>
  hasSessionOverride: boolean
  sessionScopeAvailable: boolean
  workspaceScopeAvailable: boolean
  /** The session-scope write target, when the page has one. */
  sessionId?: string
  workspaceId?: string
  workspaceTitle?: string
}

/**
 * The session settings controller: drafts, the scope ladder, save, and reset.
 *
 * Hooks (`useSessions`, `useWorkspaces`) are called unconditionally because
 * they are required global standard slot props in DSH 0.4.0.
 */
export function useSessionSettings(
  props: ClientPageProps,
): SessionSettingsController {
  const {
    t,
    sessionId,
    workspaceId: propWorkspaceId,
    workspaceTitle: propWorkspaceTitle,
    useSessions,
    useWorkspaces,
    onSave,
    notify,
  } = props

  const sessionsState: SessionsState = useSessions(identitySelector)
  const workspacesState: WorkspacesState = useWorkspaces(identitySelector)

  const currentWorkspace = React.useMemo(
    () =>
      resolvePageWorkspace({
        sessions: sessionsState,
        workspaces: workspacesState,
        sessionId,
        workspaceId: propWorkspaceId,
      }),
    [sessionsState, workspacesState, propWorkspaceId, sessionId],
  )

  const workspaceId = propWorkspaceId ?? currentWorkspace?.workspaceId
  const workspaceTitle =
    propWorkspaceTitle ??
    (currentWorkspace
      ? currentWorkspace.title || currentWorkspace.path
      : undefined)

  const sessionScopeAvailable = Boolean(sessionId)
  const workspaceScopeAvailable = Boolean(workspaceId)

  const defaultScope = React.useCallback(
    (): SettingsScope =>
      sessionScopeAvailable
        ? 'session'
        : workspaceScopeAvailable
          ? 'workspace'
          : 'global',
    [sessionScopeAvailable, workspaceScopeAvailable],
  )

  const [scope, setScope] = React.useState<SettingsScope>(defaultScope)
  const chosenByUser = React.useRef(false)

  React.useEffect(() => {
    const enabled =
      scope === 'session'
        ? sessionScopeAvailable
        : scope === 'workspace'
          ? workspaceScopeAvailable
          : true
    if (chosenByUser.current && enabled) return
    setScope(defaultScope())
  }, [scope, defaultScope, sessionScopeAvailable, workspaceScopeAvailable])

  const select = React.useCallback((next: SettingsScope) => {
    chosenByUser.current = true
    setScope(next)
  }, [])

  const [drafts, setDrafts] = React.useState<Drafts>(() => ({
    session: sessionDraft(),
    workspace: workspaceDraft(),
    global: globalDraft(),
  }))
  const [savedDrafts, setSavedDrafts] = React.useState<Drafts>(() => ({
    session: sessionDraft(),
    workspace: workspaceDraft(),
    global: globalDraft(),
  }))
  const [hasSessionOverride, setHasSessionOverride] =
    React.useState<boolean>(false)
  const [saving, setSaving] = React.useState<boolean>(false)
  const [notice, setNotice] = React.useState<SettingsNotice | null>(null)
  const [copiedId, setCopiedId] = React.useState<boolean>(false)
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  React.useEffect(
    () => () => {
      if (copyTimerRef.current !== undefined) clearTimeout(copyTimerRef.current)
    },
    [],
  )

  const pushNotice = React.useCallback(
    (kind: 'success' | 'error', message: string) => {
      setNotice({ kind, message })
      notify?.(message, kind === 'success')
    },
    [notify],
  )

  const copySessionId = React.useCallback(async () => {
    if (!sessionId) return
    const ok = await copyText(sessionId)
    if (ok) {
      setCopiedId(true)
      if (copyTimerRef.current !== undefined) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => {
        copyTimerRef.current = undefined
        setCopiedId(false)
      }, 2000)
      notify?.(t('sessionSettings.idCopied'), true)
    } else {
      notify?.(t('sessionSettings.notice.copyFailed'), false)
    }
  }, [sessionId, notify, t])

  React.useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), NOTICE_MS)
    return () => clearTimeout(timer)
  }, [notice])

  const layers = React.useMemo(
    () =>
      settingsLayers(
        sessionId ? drafts.session : undefined,
        workspaceId ? drafts.workspace : undefined,
        drafts.global,
      ),
    [drafts, sessionId, workspaceId],
  )

  const draftFor = React.useCallback(
    (domain: SettingsDomain): unknown => drafts[scope][domain],
    [drafts, scope],
  )

  const update = React.useCallback(
    (domain: SettingsDomain, value: unknown) => {
      setDrafts((prev) => ({
        ...prev,
        [scope]: { ...prev[scope], [domain]: value },
      }))
    },
    [scope],
  )

  const effective = React.useCallback(
    (domain: SettingsDomain): unknown => effectiveDomain(layers, domain),
    [layers],
  )

  const dirtyScopes = React.useMemo<Record<SettingsScope, boolean>>(
    () => ({
      session:
        stableStringify(drafts.session) !==
        stableStringify(savedDrafts.session),
      workspace:
        stableStringify(drafts.workspace) !==
        stableStringify(savedDrafts.workspace),
      global:
        stableStringify(drafts.global) !== stableStringify(savedDrafts.global),
    }),
    [drafts, savedDrafts],
  )
  const isDirty = dirtyScopes[scope]

  const handleDiscard = React.useCallback(() => {
    setDrafts((prev) => ({
      ...prev,
      [scope]: structuredClone(savedDrafts[scope]),
    }))
  }, [scope, savedDrafts])

  /** Load the three layers from the host. */
  const load = React.useCallback(async () => {
    const params = new URLSearchParams()
    if (sessionId) params.set('sessionId', sessionId)
    else if (workspaceId) params.set('workspaceId', workspaceId)
    const query = params.toString()
    const url = `${API_ENDPOINTS.getSettings}${query ? `?${query}` : ''}`
    try {
      const res = await fetch(url)
      if (!res.ok) {
        pushNotice(
          'error',
          t('sessionSettings.notice.loadFailed') + String(res.status),
        )
        return
      }
      const data = (await res.json()) as SettingsSnapshotResponse
      if (!data?.ok) {
        pushNotice(
          'error',
          t('sessionSettings.notice.loadFailed') +
            (data?.error || t('sessionSettings.notice.unknownError')),
        )
        return
      }
      const next: Drafts = {
        session: data.sessionConfig ?? sessionDraft(),
        workspace: data.workspaceConfig ?? workspaceDraft(),
        global: data.globalConfig ?? globalDraft(),
      }
      setDrafts(next)
      setSavedDrafts(structuredClone(next))
      setHasSessionOverride(isSessionCustomized(data.sessionConfig))
    } catch (err: unknown) {
      pushNotice(
        'error',
        t('sessionSettings.notice.loadFailed') +
          (err instanceof Error ? err.message : String(err)),
      )
    }
  }, [sessionId, workspaceId, t, pushNotice])

  React.useEffect(() => {
    void load()
  }, [load])

  const saveBody = React.useCallback(():
    { body: Record<string, unknown> } | { error: string } => {
    if (scope === 'global') {
      return { body: { scope: 'global', globalConfig: drafts.global } }
    }
    if (scope === 'workspace') {
      if (!workspaceId) {
        return { error: t('sessionSettings.scopeTabs.noWorkspace') }
      }
      return {
        body: {
          scope: 'workspace',
          workspaceId,
          config: drafts.workspace,
        },
      }
    }
    if (!sessionId) {
      return { error: t('sessionSettings.scopeTabs.sessionDisabledHint') }
    }
    return { body: { scope: 'session', sessionId, config: drafts.session } }
  }, [scope, drafts, workspaceId, sessionId, t])

  const post = React.useCallback(async (body: Record<string, unknown>) => {
    const res = await fetch(API_ENDPOINTS.saveSettings, {
      method: API_METHODS.saveSettings,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = (await res.json()) as { ok?: boolean; error?: string }
    return { ok: res.ok && Boolean(data?.ok), error: data?.error }
  }, [])

  const save = React.useCallback(async () => {
    if (saving) return
    setSaving(true)
    try {
      const built = saveBody()
      if ('error' in built) {
        pushNotice('error', built.error)
        return
      }
      const result = await post(built.body)
      const failDetail =
        result.error || t('sessionSettings.notice.unknownError')
      if (!result.ok) {
        pushNotice('error', t('sessionSettings.notice.error') + failDetail)
        return
      }

      if (scope === 'session') {
        setHasSessionOverride(isSessionCustomized(drafts.session))
        onSave?.(drafts.session)
      }
      setSavedDrafts((prev) => ({
        ...prev,
        [scope]: structuredClone(drafts[scope]),
      }))
      const message =
        scope === 'global'
          ? t('sessionSettings.notice.savedDefault')
          : scope === 'workspace'
            ? t('sessionSettings.notice.savedWorkspace', {
                name: workspaceTitle || workspaceId || '',
              })
            : t('sessionSettings.notice.saved')
      pushNotice('success', message)
    } catch (err: unknown) {
      pushNotice(
        'error',
        t('sessionSettings.notice.error') +
          (err instanceof Error ? err.message : String(err)),
      )
    } finally {
      setSaving(false)
    }
  }, [
    saving,
    saveBody,
    post,
    drafts,
    scope,
    onSave,
    pushNotice,
    t,
    workspaceTitle,
    workspaceId,
  ])

  const reset = React.useCallback(async () => {
    if (saving) return
    setSaving(true)
    try {
      const body: Record<string, unknown> = { scope, isRestoringDefault: true }
      if (scope === 'workspace') {
        if (!workspaceId) {
          pushNotice('error', t('sessionSettings.scopeTabs.noWorkspace'))
          return
        }
        body.workspaceId = workspaceId
      } else if (scope === 'session') {
        if (!sessionId) {
          pushNotice(
            'error',
            t('sessionSettings.scopeTabs.sessionDisabledHint'),
          )
          return
        }
        body.sessionId = sessionId
      }

      const result = await post(body)
      if (!result.ok) {
        const detail = result.error || t('sessionSettings.notice.unknownError')
        pushNotice('error', t('sessionSettings.notice.error') + detail)
        return
      }

      const nextForScope =
        scope === 'global'
          ? globalDraft()
          : scope === 'workspace'
            ? workspaceDraft()
            : sessionDraft()
      setDrafts((prev) => ({ ...prev, [scope]: nextForScope }))
      setSavedDrafts((prev) => ({
        ...prev,
        [scope]: structuredClone(nextForScope),
      }))
      if (scope === 'session') setHasSessionOverride(false)
      pushNotice('success', t('sessionSettings.notice.resetSuccess'))
    } catch (err: unknown) {
      pushNotice(
        'error',
        t('sessionSettings.notice.error') +
          (err instanceof Error ? err.message : String(err)),
      )
    } finally {
      setSaving(false)
    }
  }, [saving, scope, workspaceId, sessionId, post, pushNotice, t])

  return {
    scope,
    select,
    draft: draftFor,
    update,
    effective,
    save,
    reset,
    handleSave: save,
    handleResetToDefault: reset,
    handleDiscard,
    isDirty,
    hasChanges: isDirty,
    dirtyScopes,
    notice,
    layers: {
      session: sessionId ? drafts.session : undefined,
      workspace: workspaceId ? drafts.workspace : undefined,
      global: drafts.global,
    },
    saving,
    copiedId,
    copySessionId,
    hasSessionOverride,
    sessionScopeAvailable,
    workspaceScopeAvailable,
    sessionId,
    workspaceId,
    workspaceTitle,
  }
}

/** The catalog data a settings page displays but does not edit. */
export interface SessionCatalogs {
  providers: ModelProviderGroup[]
  modelFailures: ModelCatalogFailure[]
  loadingModels: boolean
  officialSubagentModelSelection?: OfficialSubagentModelSelectionSnapshot
  servers: McpServerView[]
  reloadServers: () => Promise<void>
  refreshingClientId: string
  clientRefreshResults: Record<string, { ok: boolean; message: string }>
  refreshClient: (server: GlobalMcpServerConfig) => Promise<void>
  skills: SkillItem[]
  reloadSkills: () => Promise<void>
  refreshingSkills: boolean
  sandboxCapability?: SandboxCapabilityInfo
  sandboxSkipped: SandboxSkippedEntry[]
  /** Skill policy entries the registry refused to apply for this session. */
  skillsPolicyFailures: SkillPolicyFailure[]
  notice: SettingsNotice | null
  setNotice: (notice: SettingsNotice | null) => void
}

/**
 * The catalog half: model providers, MCP servers, skills, sandbox capability.
 */
export function useSessionCatalogs(
  props: ClientPageProps,
  sessionId: string | undefined,
): SessionCatalogs {
  const { remote, t, notify } = props
  const remoteRef = React.useRef(remote)
  remoteRef.current = remote

  const [providers, setProviders] = React.useState<ModelProviderGroup[]>([])
  const [modelFailures, setModelFailures] = React.useState<
    ModelCatalogFailure[]
  >([])
  const [loadingModels, setLoadingModels] = React.useState<boolean>(false)
  const [officialSubagentModelSelection, setOfficialSubagentModelSelection] =
    React.useState<OfficialSubagentModelSelectionSnapshot | undefined>(
      undefined,
    )
  const [servers, setServers] = React.useState<McpServerView[]>([])
  const [skills, setSkills] = React.useState<SkillItem[]>([])
  const [refreshingSkills, setRefreshingSkills] = React.useState<boolean>(false)
  const [refreshingClientId, setRefreshingClientId] = React.useState<string>('')
  const [clientRefreshResults, setClientRefreshResults] = React.useState<
    Record<string, { ok: boolean; message: string }>
  >({})
  const [sandboxCapability, setSandboxCapability] = React.useState<
    SandboxCapabilityInfo | undefined
  >(undefined)
  const [sandboxSkipped, setSandboxSkipped] = React.useState<
    SandboxSkippedEntry[]
  >([])
  const [skillsPolicyFailures, setSkillsPolicyFailures] = React.useState<
    SkillPolicyFailure[]
  >([])
  const [notice, setNotice] = React.useState<SettingsNotice | null>(null)

  const pushNotice = React.useCallback(
    (kind: 'success' | 'error', message: string) => {
      setNotice({ kind, message })
      notify?.(message, kind === 'success')
    },
    [notify],
  )

  const reloadServers = React.useCallback(async () => {
    try {
      const res = await fetch(API_ENDPOINTS.mcpServersList)
      if (!res.ok) return
      const data = (await res.json()) as {
        ok?: boolean
        servers?: McpServerView[]
      }
      if (data?.ok && Array.isArray(data.servers)) {
        setServers(data.servers.map(toMcpServerView))
      }
    } catch {
      // The list is display data; a failure leaves the previous snapshot.
    }
  }, [])

  const reloadSkills = React.useCallback(async () => {
    setRefreshingSkills(true)
    try {
      const qs = sessionId ? `?sessionId=${encodeURIComponent(sessionId)}` : ''
      const res = await fetch(`${API_ENDPOINTS.skills}${qs}`)
      if (!res.ok) return
      const data = (await res.json()) as { ok?: boolean; skills?: SkillItem[] }
      if (data?.ok && Array.isArray(data.skills)) setSkills(data.skills)
    } catch {
      // Same: the catalog is display data.
    } finally {
      setRefreshingSkills(false)
    }
  }, [sessionId])

  /**
   * Tear down and rebuild the official client for one server.
   *
   * `data.status === 'starting'` is a SUCCESS state (the rebuilt client is
   * connecting and its tools are not registered yet); it surfaces a friendly
   * localized starting notice with success toasts, never `remountFailed`.
   */
  const refreshClient = React.useCallback(
    async (server: GlobalMcpServerConfig) => {
      setRefreshingClientId(server.id)
      const name = server.name || server.id
      try {
        const res = await fetch(API_ENDPOINTS.mcpServersProbe, {
          method: API_METHODS.mcpServersProbe,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ server: { id: server.id }, remount: true }),
        })
        const data = (await res.json()) as McpProbeResult & { error?: string }
        const remount = data?.remount
        const status: McpRefreshStatus | undefined =
          data?.status ?? (remount?.ok ? 'ready' : undefined)
        const ok =
          Boolean(remount ? remount.ok : data?.ok) || status === 'starting'

        if (data?.server || remount?.status) {
          setServers((prev) =>
            prev.map((s) => {
              if (s.id !== server.id) return s
              const base = data?.server ? toMcpServerView(data.server) : s
              return remount?.status
                ? { ...base, runtime: remount.status }
                : base
            }),
          )
        }

        if (status === 'starting') {
          const message = t('sessionSettings.mcp.notices.remountStarting', {
            name,
          })
          setClientRefreshResults((prev) => ({
            ...prev,
            [server.id]: { ok: true, message },
          }))
          pushNotice('success', message)
          return
        }

        if (ok && status === 'ready') {
          const message = t('sessionSettings.mcp.notices.remountSuccess', {
            name: remount?.name || name,
            ms: remount?.durationMs ?? 0,
            tools:
              remount?.toolCount ??
              (remount?.status.connection?.state === 'connected'
                ? remount.status.connection.toolCount
                : 0),
          })
          setClientRefreshResults((prev) => ({
            ...prev,
            [server.id]: { ok: true, message },
          }))
          pushNotice('success', message)
          return
        }

        if (ok) {
          const reasonKey =
            status === 'waiting-authorization'
              ? 'sessionSettings.mcp.clientStatus.waitingAuthorization'
              : status === 'waiting-credentials'
                ? 'sessionSettings.mcp.clientStatus.waitingCredentials'
                : undefined
          const message = reasonKey
            ? `${name}: ${t(reasonKey)}`
            : t('sessionSettings.mcp.notices.remountPending', {
                name: remount?.name || name,
              })
          setClientRefreshResults((prev) => ({
            ...prev,
            [server.id]: { ok: true, message },
          }))
          pushNotice('success', message)
          return
        }

        const connection = remount?.status.connection
        const connError =
          connection && 'lastError' in connection
            ? connection.lastError
            : undefined
        const detail =
          data?.error ||
          remount?.message ||
          remount?.status.lastError ||
          connError ||
          t('sessionSettings.mcp.notices.remountFailedUnknown')
        const message = t('sessionSettings.mcp.notices.remountFailed', {
          name,
          message: detail,
        })
        setClientRefreshResults((prev) => ({
          ...prev,
          [server.id]: { ok: false, message },
        }))
        pushNotice('error', message)
      } catch (err: unknown) {
        const detail = err instanceof Error ? err.message : String(err)
        const message = t('sessionSettings.mcp.notices.remountFailed', {
          name,
          message: detail,
        })
        setClientRefreshResults((prev) => ({
          ...prev,
          [server.id]: { ok: false, message },
        }))
        pushNotice('error', message)
      } finally {
        setRefreshingClientId('')
      }
    },
    [t, pushNotice],
  )

  React.useEffect(() => {
    let mounted = true

    async function loadModels() {
      const remoteModels = remoteRef.current?.models
      if (!remoteModels) return
      setLoadingModels(true)
      try {
        const catalog = await remoteModels.catalog()
        if (mounted && catalog?.ok && Array.isArray(catalog.value?.groups)) {
          setProviders(catalog.value.groups)
          setModelFailures(
            Array.isArray(catalog.value.failures) ? catalog.value.failures : [],
          )
        }
      } catch {
        // The provider list is display data.
      } finally {
        if (mounted) setLoadingModels(false)
      }
    }

    async function loadSandboxFacts() {
      try {
        const params = new URLSearchParams()
        if (sessionId) params.set('sessionId', sessionId)
        const query = params.toString()
        const res = await fetch(
          `${API_ENDPOINTS.getSettings}${query ? `?${query}` : ''}`,
        )
        if (!res.ok) return
        const data = (await res.json()) as SettingsSnapshotResponse
        if (data?.ok && mounted) {
          setSandboxCapability(data.sandboxCapability)
          setSandboxSkipped(
            Array.isArray(data.sandboxSkipped) ? data.sandboxSkipped : [],
          )
          setSkillsPolicyFailures(
            Array.isArray(data.skillsPolicyFailures)
              ? data.skillsPolicyFailures
              : [],
          )
          setOfficialSubagentModelSelection(data.officialSubagentModelSelection)
        }
      } catch {
        // Capability facts are advisory; a failure leaves the panel enabled.
      }
    }

    void loadModels()
    void loadSandboxFacts()
    void reloadServers()
    void reloadSkills()

    return () => {
      mounted = false
    }
  }, [sessionId, reloadServers, reloadSkills])

  React.useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), NOTICE_MS)
    return () => clearTimeout(timer)
  }, [notice])

  return {
    providers,
    modelFailures,
    loadingModels,
    officialSubagentModelSelection,
    servers,
    reloadServers,
    refreshingClientId,
    clientRefreshResults,
    refreshClient,
    skills,
    reloadSkills,
    refreshingSkills,
    sandboxCapability,
    sandboxSkipped,
    skillsPolicyFailures,
    notice,
    setNotice,
  }
}
