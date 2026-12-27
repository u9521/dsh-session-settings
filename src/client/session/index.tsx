import { useCallback, useEffect, useState } from 'react'
import {
  API_ENDPOINTS,
  type ClientPageProps,
  type GeneralSettingsConfig,
  type GlobalMcpServerConfig,
  type McpDiscoveredTool,
  type NavSection,
  type SessionMcpConfig,
  type SessionMcpMode,
  type SessionSandboxConfig,
  type SessionSandboxMode,
  type SessionSettingsConfig,
  type SessionSkillsConfig,
  type SessionSkillsMode,
  type SettingsMode,
  type SkillItem,
  type SubagentModelConfig,
  type SubagentModelMode,
} from '../types/index.ts'
import { useLocaleRuntime } from '../locales/index.ts'
import {
  resolveEffectiveGeneral,
  resolveEffectiveSandbox,
  sourceModeFor,
} from '../utils/config.ts'
import {
  Banner,
  Button,
  ChangeBar,
  ConfirmDialog,
  IconCpu,
  IconFolder,
  IconServer,
  IconSettings,
  IconSkill,
  PageShell,
  PortalProvider,
  useCopyFeedback,
} from '../ui/index.ts'
import {
  useSessionCatalogs,
  useSessionSettings,
} from './settings-controller.ts'
import { useSandboxTemplates } from './useSandboxTemplates.ts'
import { HeaderBar } from './sections/HeaderBar.tsx'
import {
  SessionSidebar,
  type SessionSidebarItem,
} from './sections/SessionSidebar.tsx'
import { GeneralSection } from './sections/GeneralSection.tsx'
import { SubagentModelSection } from './sections/SubagentModelSection.tsx'
import { SessionMcpSection } from './sections/SessionMcpSection.tsx'
import { SessionSandboxSection } from './sections/SessionSandboxSection.tsx'
import { SessionSkillsSection } from './sections/SessionSkillsSection.tsx'
import { SessionMcpToolsModal } from './modals/SessionMcpToolsModal.tsx'
import { McpResourcePanel } from '../mcp/components/McpResourcePanel.tsx'
import { McpPromptPanel } from '../mcp/components/McpPromptPanel.tsx'
import type { McpPrimitiveTab } from '../mcp/components/McpPrimitivesTabs.tsx'
import {
  useMcpDiscovery,
  serverPatch,
  type McpDiscovery,
} from '../mcp/discovery.ts'
import { SkillDetailModal } from '../skills/components/SkillDetailModal.tsx'

export { SESSION_STYLES } from './styles.ts'
export * from './sections/HeaderBar.tsx'
export * from './sections/SessionSidebar.tsx'
export * from './sections/ScopeSourceTabs.tsx'
export * from './sections/GeneralSection.tsx'
export * from './sections/SubagentModelSection.tsx'
export * from './sections/SessionMcpSection.tsx'
export * from './sections/SessionSandboxSection.tsx'
export * from './sections/SessionSkillsSection.tsx'
export * from './modals/SessionMcpToolsModal.tsx'
export * from './modals/SandboxTemplatesModal.tsx'

export function SessionSettingsViewPage(props: ClientPageProps) {
  const { sessionId, onClose } = props
  const localeRuntime = useLocaleRuntime(props.locale)
  const t = props.locale ? localeRuntime.t : props.t
  const localeId = localeRuntime.localeId

  const settings = useSessionSettings({ ...props, t })
  const catalogs = useSessionCatalogs({ ...props, t }, sessionId)
  const sandboxTemplates = useSandboxTemplates()

  const [activeNav, setActiveNav] = useState<NavSection>('model')
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false)
  const [sessionToolsReadonly, setSessionToolsReadonly] = useState(false)
  const [sessionSkillReadonly, setSessionSkillReadonly] = useState(false)
  const [primitiveTab, setPrimitiveTab] = useState<McpPrimitiveTab>('tools')

  const generalConfig = settings.draft('general') as GeneralSettingsConfig
  const modelConfig = settings.draft('subagentModel') as SubagentModelConfig
  const mcpConfig = settings.draft('mcp') as SessionMcpConfig
  const skillsConfig = settings.draft('skills') as SessionSkillsConfig
  const sandboxConfig = settings.draft('sandbox') as SessionSandboxConfig

  const setGeneralConfig = (value: GeneralSettingsConfig) =>
    settings.update('general', value)
  const setModelConfig = (value: SubagentModelConfig) =>
    settings.update('subagentModel', value)
  const setMcpConfig = (value: SessionMcpConfig) =>
    settings.update('mcp', value)
  const setSkillsConfig = (value: SessionSkillsConfig) =>
    settings.update('skills', value)
  const setSandboxConfig = (value: SessionSandboxConfig) =>
    settings.update('sandbox', value)

  const workspaceSettings = settings.layers.workspace
  const globalConfig = settings.layers.global
  const currentWorkspaceId = settings.workspaceId

  const effectiveGeneral = settings.effective('general') as {
    mode: SettingsMode
    copyConfigOnFork: boolean
  }
  const effectiveSandbox = settings.effective('sandbox') as SessionSandboxConfig
  const effectiveSkills = settings.effective('skills') as SessionSkillsConfig
  const effectiveMcp = settings.effective('mcp') as SessionMcpConfig

  const effectiveDisabledModelSet = new Set(
    effectiveSkills.disabledModelSkills ?? [],
  )
  const effectiveDisabledUserSet = new Set(
    effectiveSkills.disabledUserSkills ?? [],
  )
  const effectiveActiveSkillsCount = catalogs.skills.filter(
    (s) => !effectiveDisabledModelSet.has(s.name),
  ).length
  const effectiveActiveMcpCount = (effectiveMcp.enabledServerIds ?? []).length
  const sandboxSourceMode = sourceModeFor(
    settings.scope,
    sandboxConfig,
    Boolean(currentWorkspaceId),
  )

  const notice = settings.notice ?? catalogs.notice

  useEffect(() => {
    if (activeNav === 'mcp') void catalogs.reloadServers()
  }, [activeNav, catalogs.reloadServers])

  const handleSave = async () => {
    await settings.handleSave()
    void catalogs.reloadServers()
  }

  const handleConfirmReset = async () => {
    setResetConfirmOpen(false)
    await settings.handleResetToDefault()
    void catalogs.reloadServers()
  }

  // ---- General handlers ---------------------------------------------------

  const resolveScopeLayers = (
    domain: 'general' | 'sandbox',
    value: unknown,
  ) => {
    const own: SessionSettingsConfig = {
      general: domain === 'general' ? (value as GeneralSettingsConfig) : {},
      subagentModel: {},
      mcp: {},
      skills: {},
      sandbox: domain === 'sandbox' ? (value as SessionSandboxConfig) : {},
    }
    return {
      session: settings.scope === 'session' ? own : undefined,
      workspace:
        settings.scope === 'workspace'
          ? own
          : settings.scope === 'session'
            ? workspaceSettings
            : undefined,
      global: settings.scope === 'global' ? own : globalConfig,
    }
  }

  const handleGeneralModeChange = (mode: SettingsMode) => {
    if (mode === 'custom') {
      const { session, workspace, global } = resolveScopeLayers(
        'general',
        generalConfig,
      )
      const currentEffective = resolveEffectiveGeneral(
        session,
        workspace,
        global,
      )
      setGeneralConfig({
        mode: 'custom',
        copyConfigOnFork: currentEffective.copyConfigOnFork,
      })
      return
    }
    setGeneralConfig({ mode })
  }

  const handleCopyConfigOnForkChange = (enabled: boolean) => {
    if (settings.scope === 'global') {
      setGeneralConfig({ copyConfigOnFork: enabled })
      return
    }
    setGeneralConfig({ mode: 'custom', copyConfigOnFork: enabled })
  }

  // ---- Model handlers -----------------------------------------------------

  const handleModelModeChange = (mode: SubagentModelMode) => {
    const extraFlags = {
      allowAgentSelectModel: modelConfig.allowAgentSelectModel,
      overrideForkModel: modelConfig.overrideForkModel,
    }
    if (mode === 'workspace') {
      setModelConfig({ mode: 'workspace', ...extraFlags })
    } else if (mode === 'global') {
      setModelConfig({ mode: 'global', ...extraFlags })
    } else if (mode === 'inherit') {
      setModelConfig({ mode: 'custom', inherit: true, ...extraFlags })
    } else if (mode === 'custom') {
      const model =
        modelConfig.model?.provider && modelConfig.model?.model
          ? modelConfig.model
          : { provider: '', model: '', reasoningEffort: undefined }
      setModelConfig({ mode: 'custom', inherit: false, model, ...extraFlags })
    }
  }

  const handleProviderChange = (providerId: string) => {
    const group = catalogs.providers.find((g) => g.id === providerId)
    setModelConfig({
      mode: 'custom',
      inherit: false,
      model: {
        provider: providerId,
        model: group?.models?.[0]?.id || '',
        reasoningEffort: undefined,
      },
      allowAgentSelectModel: modelConfig.allowAgentSelectModel,
      overrideForkModel: modelConfig.overrideForkModel,
    })
  }

  const handleModelSelectChange = (modelId: string) => {
    const currentProvider = modelConfig.model?.provider || ''
    const group = catalogs.providers.find((g) => g.id === currentProvider)
    const selected = group?.models?.find((m) => m.id === modelId)
    const efforts = selected?.reasoning?.efforts ?? []
    const effort = modelConfig.model?.reasoningEffort
    setModelConfig({
      mode: 'custom',
      inherit: false,
      model: {
        provider: currentProvider,
        model: modelId,
        reasoningEffort:
          effort && efforts.some((eff) => eff.id === effort)
            ? effort
            : undefined,
      },
      allowAgentSelectModel: modelConfig.allowAgentSelectModel,
      overrideForkModel: modelConfig.overrideForkModel,
    })
  }

  const handleReasoningEffortChange = (effortId: string) => {
    if (!modelConfig.model) return
    setModelConfig({
      mode: 'custom',
      inherit: false,
      model: {
        ...modelConfig.model,
        reasoningEffort: effortId || undefined,
      },
      allowAgentSelectModel: modelConfig.allowAgentSelectModel,
      overrideForkModel: modelConfig.overrideForkModel,
    })
  }

  const handleAllowAgentSelectModelChange = (allow: boolean) =>
    setModelConfig({ ...modelConfig, allowAgentSelectModel: allow })

  const handleOverrideForkModelChange = (override: boolean) =>
    setModelConfig({ ...modelConfig, overrideForkModel: override })

  // ---- MCP handlers -------------------------------------------------------

  const inheritedServerIds = (): string[] => {
    if (settings.scope === 'global') return mcpConfig.enabledServerIds ?? []
    if (mcpConfig.mode === 'custom') return mcpConfig.enabledServerIds ?? []
    if (
      mcpConfig.mode === 'workspace' &&
      workspaceSettings?.mcp?.mode === 'custom'
    ) {
      return workspaceSettings.mcp.enabledServerIds ?? []
    }
    return globalConfig?.mcp?.enabledServerIds ?? []
  }

  const handleMcpModeChange = (mode: SessionMcpMode) => {
    if (
      mode === 'custom' &&
      (!mcpConfig.enabledServerIds || mcpConfig.enabledServerIds.length === 0)
    ) {
      const inherited = inheritedServerIds()
      setMcpConfig({
        ...mcpConfig,
        mode: 'custom',
        enabledServerIds:
          inherited.length > 0 ? inherited : catalogs.servers.map((s) => s.id),
      })
      return
    }
    setMcpConfig({ ...mcpConfig, mode })
  }

  const handleToggleMcpServer = (serverId: string) => {
    const current = inheritedServerIds()
    const next = current.includes(serverId)
      ? current.filter((id) => id !== serverId)
      : [...current, serverId]
    setMcpConfig({
      ...mcpConfig,
      mode: settings.scope === 'global' ? undefined : 'custom',
      enabledServerIds: next,
    })
  }

  const handleToggleSelectAllMcp = () => {
    const current = inheritedServerIds()
    const all =
      catalogs.servers.length > 0 &&
      catalogs.servers.every((s) => current.includes(s.id))
    setMcpConfig({
      ...mcpConfig,
      mode: settings.scope === 'global' ? undefined : 'custom',
      enabledServerIds: all ? [] : catalogs.servers.map((s) => s.id),
    })
  }

  // ---- Sandbox handlers ---------------------------------------------------

  const handleSandboxChange = (cfg: SessionSandboxConfig) =>
    setSandboxConfig(cfg)

  const handleSandboxSourceModeChange = (mode: SessionSandboxMode) => {
    if (mode === 'custom') {
      const { session, workspace, global } = resolveScopeLayers(
        'sandbox',
        sandboxConfig,
      )
      const effective = resolveEffectiveSandbox(session, workspace, global)
      setSandboxConfig({ mode: 'custom', allow: effective.allow ?? [] })
      return
    }
    setSandboxConfig({ mode })
  }

  // ---- Skills handlers ----------------------------------------------------

  const handleSkillsModeChange = (mode: SessionSkillsMode) => {
    const inheritedModel =
      workspaceSettings?.skills?.mode === 'custom'
        ? (workspaceSettings.skills.disabledModelSkills ?? [])
        : []
    const inheritedUser =
      workspaceSettings?.skills?.mode === 'custom'
        ? (workspaceSettings.skills.disabledUserSkills ?? [])
        : []
    setSkillsConfig({
      ...skillsConfig,
      mode,
      disabledModelSkills:
        mode === 'custom'
          ? (skillsConfig.disabledModelSkills ?? [])
          : mode === 'workspace'
            ? inheritedModel
            : [],
      disabledUserSkills:
        mode === 'custom'
          ? (skillsConfig.disabledUserSkills ?? [])
          : mode === 'workspace'
            ? inheritedUser
            : [],
    })
  }

  const handleToggleSkillModelDisabled = (
    skillName: string,
    nextDisabled: boolean,
  ) => {
    const nextModel = new Set(effectiveDisabledModelSet)
    if (nextDisabled) nextModel.add(skillName)
    else nextModel.delete(skillName)
    setSkillsConfig({
      ...skillsConfig,
      mode: settings.scope === 'global' ? undefined : 'custom',
      disabledModelSkills: Array.from(nextModel),
      disabledUserSkills: Array.from(effectiveDisabledUserSet),
    })
  }

  // ---- Session tools modal ------------------------------------------------

  const [sessionToolsModalServer, setSessionToolsModalServer] =
    useState<GlobalMcpServerConfig | null>(null)
  const [sessionToolsMode, setSessionToolsMode] = useState<'global' | 'custom'>(
    'global',
  )
  const [sessionDisabledToolsSet, setSessionDisabledToolsSet] = useState<
    Set<string>
  >(new Set())

  const applySessionDiscovery = useCallback(
    (discovery: McpDiscovery, serverId?: string) => {
      const id = serverId ?? sessionToolsModalServer?.id
      if (!id) return
      const patch = serverPatch(discovery)
      setSessionToolsModalServer((prev) =>
        prev && prev.id === id ? { ...prev, ...patch } : prev,
      )
    },
    [sessionToolsModalServer?.id],
  )

  const handleOpenSessionToolsModal = (
    server: GlobalMcpServerConfig,
    isReadonly?: boolean,
  ) => {
    setSessionToolsReadonly(Boolean(isReadonly))
    setPrimitiveTab('tools')
    setSessionToolsMode(mcpConfig.toolsMode?.[server.id] || 'global')
    setSessionDisabledToolsSet(
      new Set(
        mcpConfig.disabledTools?.[server.id] ||
          (Array.isArray(server.disabledTools) ? server.disabledTools : []),
      ),
    )
    setSessionToolsModalServer(server)
  }

  const mcp = useMcpDiscovery({ server: sessionToolsModalServer, t })
  const discovery = mcp.discovery
  const discoveryStatus = mcp.state.status
  const discoveryError =
    mcp.state.status === 'error' ? mcp.state.message : undefined
  const refreshDiscovery = async () => {
    const result = await mcp.refresh()
    if (result) applySessionDiscovery(result)
  }
  const { copiedKey, copy } = useCopyFeedback()

  const handleToggleSessionTool = (toolName: string) => {
    setSessionDisabledToolsSet((prev) => {
      const next = new Set(prev)
      if (next.has(toolName)) next.delete(toolName)
      else next.add(toolName)
      return next
    })
  }

  const handleToggleAllSessionTools = (enableAll: boolean) => {
    if (enableAll) {
      setSessionDisabledToolsSet(new Set())
      return
    }
    setSessionDisabledToolsSet(
      new Set(
        discovery.tools
          .map((tool) => tool.name)
          .filter((name): name is string => Boolean(name)),
      ),
    )
  }

  const handleResetSessionToolsToDefault = () => {
    setSessionDisabledToolsSet(
      new Set(
        Array.isArray(sessionToolsModalServer?.disabledTools)
          ? sessionToolsModalServer.disabledTools
          : [],
      ),
    )
  }

  const handleCloseSessionToolsModal = () => {
    setSessionToolsModalServer(null)
    setPrimitiveTab('tools')
  }

  const handleApplySessionTools = () => {
    if (!sessionToolsModalServer) return
    const serverId = sessionToolsModalServer.id
    const nextToolsMode = { ...(mcpConfig.toolsMode || {}) }
    const nextDisabledTools = { ...(mcpConfig.disabledTools || {}) }
    nextToolsMode[serverId] = sessionToolsMode
    if (sessionToolsMode === 'custom') {
      nextDisabledTools[serverId] = Array.from(sessionDisabledToolsSet)
    } else {
      delete nextDisabledTools[serverId]
    }
    const enabled = mcpConfig.enabledServerIds || []
    setMcpConfig({
      ...mcpConfig,
      mode: settings.scope === 'global' ? undefined : 'custom',
      enabledServerIds: enabled.includes(serverId)
        ? enabled
        : [...enabled, serverId],
      toolsMode: nextToolsMode,
      disabledTools: nextDisabledTools,
    })
    handleCloseSessionToolsModal()
  }

  // ---- Skill detail modal -------------------------------------------------

  const [sessionSkillModalTarget, setSessionSkillModalTarget] =
    useState<SkillItem | null>(null)
  const [skillsContentMap, setSkillsContentMap] = useState<
    Record<string, SkillItem>
  >({})
  const [skillsLoadingMap, setSkillsLoadingMap] = useState<
    Record<string, boolean>
  >({})
  const [skillsSearch, setSkillsSearch] = useState('')

  const handleSaveSessionSkillModal = (
    skillName: string,
    modelDisabled: boolean,
    userDisabled: boolean,
  ) => {
    const nextModel = new Set(effectiveDisabledModelSet)
    const nextUser = new Set(effectiveDisabledUserSet)
    if (modelDisabled) nextModel.add(skillName)
    else nextModel.delete(skillName)
    if (userDisabled) nextUser.add(skillName)
    else nextUser.delete(skillName)
    setSkillsConfig({
      ...skillsConfig,
      mode: settings.scope === 'global' ? undefined : 'custom',
      disabledModelSkills: Array.from(nextModel),
      disabledUserSkills: Array.from(nextUser),
    })
    setSessionSkillModalTarget(null)
  }

  const handleOpenSessionSkillModal = async (
    skill: SkillItem,
    isReadonly?: boolean,
  ) => {
    setSessionSkillReadonly(Boolean(isReadonly))
    setSessionSkillModalTarget(skill)
    const skillName = skill.name
    if (skillsContentMap[skillName]?.content) return
    setSkillsLoadingMap((prev) => ({ ...prev, [skillName]: true }))
    try {
      const params = new URLSearchParams({ name: skillName })
      if (sessionId) params.set('sessionId', sessionId)
      const res = await fetch(
        `${API_ENDPOINTS.skillsContent}?${params.toString()}`,
      )
      const body = (await res.json()) as {
        ok?: boolean
        skill?: { content?: string }
      }
      const content =
        res.ok && body?.ok && body.skill?.content
          ? body.skill.content
          : res.ok
            ? t('sessionSettings.skills.noContent')
            : t('sessionSettings.skills.loadError')
      setSkillsContentMap((prev) => ({
        ...prev,
        [skillName]: { ...skill, content },
      }))
    } catch (err: unknown) {
      setSkillsContentMap((prev) => ({
        ...prev,
        [skillName]: {
          ...skill,
          content: t('sessionSettings.skills.loadErrorWithReason', {
            reason: err instanceof Error ? err.message : String(err),
          }),
        },
      }))
    } finally {
      setSkillsLoadingMap((prev) => ({ ...prev, [skillName]: false }))
    }
  }

  // ---- Labels & navigation tabs -------------------------------------------

  const showResetButton =
    settings.scope === 'global'
      ? true
      : settings.scope === 'workspace'
        ? Boolean(workspaceSettings)
        : Boolean(sessionId && settings.hasSessionOverride)

  const resetLabel =
    settings.scope === 'global'
      ? t('sessionSettings.action.resetGlobal')
      : settings.scope === 'workspace'
        ? t('sessionSettings.action.resetWorkspace')
        : t('sessionSettings.action.resetSession')

  const scopeLabel = t(`sessionSettings.scopeTabs.${settings.scope}`)

  const disabledScopeHint = !settings.sessionScopeAvailable
    ? t('sessionSettings.scopeTabs.sessionDisabledHint')
    : !settings.workspaceScopeAvailable
      ? t('sessionSettings.scopeTabs.workspaceDisabledHint')
      : undefined

  const navItems: SessionSidebarItem[] = [
    {
      id: 'general',
      label: t('sessionSettings.nav.generalTitle'),
      icon: <IconSettings size={14} />,
      dot: effectiveGeneral.copyConfigOnFork ? 'active' : 'neutral',
    },
    {
      id: 'model',
      label: t('sessionSettings.nav.modelTitle'),
      icon: <IconCpu size={14} />,
      dot:
        modelConfig.mode === 'custom' && modelConfig.inherit === false
          ? 'active'
          : undefined,
    },
    {
      id: 'mcp',
      label: t('sessionSettings.nav.mcpTitle'),
      icon: <IconServer size={14} />,
      badge: effectiveActiveMcpCount,
    },
    {
      id: 'skills',
      label: t('sessionSettings.nav.skillsTitle'),
      icon: <IconSkill size={14} />,
      badge:
        catalogs.skills.length > 0
          ? `${effectiveActiveSkillsCount}/${catalogs.skills.length}`
          : '0',
    },
    {
      id: 'sandbox',
      label: t('sessionSettings.nav.sandboxTitle'),
      icon: <IconFolder size={14} />,
      badge: (effectiveSandbox?.allow ?? []).length,
    },
  ]

  return (
    <PortalProvider useDocumentPortal={props.useDocumentPortal}>
      <PageShell
        mode={props.mode ?? 'conversation-view'}
        ariaLabel={t('sessionSettings.title')}
      >
        <HeaderBar
          activeScope={settings.scope}
          onSelectScope={(next) => settings.select(next)}
          dirtyScopes={settings.dirtyScopes}
          canEditSessionScope={settings.sessionScopeAvailable}
          canEditWorkspaceScope={settings.workspaceScopeAvailable}
          sessionId={sessionId}
          copiedId={settings.copiedId}
          currentWorkspaceTitle={settings.workspaceTitle}
          showResetButton={showResetButton}
          resetLabel={resetLabel}
          saving={settings.saving}
          onResetClick={() => setResetConfirmOpen(true)}
          onCopySessionId={() => void settings.copySessionId()}
          onClose={onClose}
          t={t}
        />

        <div className="dsh-ss-session-workspace">
          <SessionSidebar
            baseId="dsh-ss-domain"
            ariaLabel={t('sessionSettings.title')}
            items={navItems}
            activeNav={activeNav}
            onSelect={setActiveNav}
            hint={disabledScopeHint}
          />

          <div className="dsh-ss-session-main">
            {notice ? (
              <div className="dsh-ss-session-notice-wrap">
                <Banner
                  tone={notice.kind === 'success' ? 'success' : 'error'}
                  role={notice.kind === 'success' ? 'status' : 'alert'}
                  description={notice.message}
                />
              </div>
            ) : null}

            <div
              className="dsh-ss-session-scroll"
              id={`dsh-ss-domain-panel-${activeNav}`}
              role="tabpanel"
              aria-labelledby={`dsh-ss-domain-tab-${activeNav}`}
            >
              {activeNav === 'general' ? (
                <GeneralSection
                  scope={settings.scope}
                  generalConfig={generalConfig}
                  currentWorkspaceId={currentWorkspaceId}
                  workspaceSettings={workspaceSettings}
                  globalConfig={globalConfig}
                  onGeneralModeChange={handleGeneralModeChange}
                  onCopyConfigOnForkChange={handleCopyConfigOnForkChange}
                  t={t}
                />
              ) : null}

              {activeNav === 'model' ? (
                <SubagentModelSection
                  scope={settings.scope}
                  modelConfig={modelConfig}
                  providers={catalogs.providers}
                  modelFailures={catalogs.modelFailures}
                  loadingModels={catalogs.loadingModels}
                  officialSubagentModelSelection={
                    catalogs.officialSubagentModelSelection
                  }
                  currentWorkspaceId={currentWorkspaceId}
                  workspaceSettings={workspaceSettings}
                  globalConfig={globalConfig}
                  onModelModeChange={handleModelModeChange}
                  onProviderChange={handleProviderChange}
                  onModelSelectChange={handleModelSelectChange}
                  onReasoningEffortChange={handleReasoningEffortChange}
                  onAllowAgentSelectModelChange={
                    handleAllowAgentSelectModelChange
                  }
                  onOverrideForkModelChange={handleOverrideForkModelChange}
                  t={t}
                />
              ) : null}

              {activeNav === 'mcp' ? (
                <SessionMcpSection
                  scope={settings.scope}
                  sessionId={sessionId}
                  mcpConfig={mcpConfig}
                  availableMcpServers={catalogs.servers}
                  currentWorkspaceId={currentWorkspaceId}
                  workspaceSettings={workspaceSettings}
                  globalConfig={globalConfig}
                  refreshingClientId={catalogs.refreshingClientId}
                  clientRefreshResults={catalogs.clientRefreshResults}
                  onMcpModeChange={handleMcpModeChange}
                  onToggleMcpServer={handleToggleMcpServer}
                  onToggleSelectAllMcp={handleToggleSelectAllMcp}
                  onOpenSessionToolsModal={handleOpenSessionToolsModal}
                  onRefreshClient={catalogs.refreshClient}
                  t={t}
                />
              ) : null}

              {activeNav === 'skills' ? (
                <SessionSkillsSection
                  scope={settings.scope}
                  skillsConfig={skillsConfig}
                  availableSkills={catalogs.skills}
                  currentWorkspaceId={currentWorkspaceId}
                  workspaceSettings={workspaceSettings}
                  globalConfig={globalConfig}
                  skillsSearch={skillsSearch}
                  refreshingSkills={catalogs.refreshingSkills}
                  effectiveDisabledModelSet={effectiveDisabledModelSet}
                  effectiveDisabledUserSet={effectiveDisabledUserSet}
                  onSkillsModeChange={handleSkillsModeChange}
                  onSkillsSearchChange={setSkillsSearch}
                  onRefreshSkills={() => void catalogs.reloadSkills()}
                  onOpenSessionSkillModal={(skill, ro) =>
                    void handleOpenSessionSkillModal(skill, ro)
                  }
                  onToggleSkillModelDisabled={handleToggleSkillModelDisabled}
                  policyFailures={catalogs.skillsPolicyFailures}
                  t={t}
                />
              ) : null}

              {activeNav === 'sandbox' ? (
                <SessionSandboxSection
                  scope={settings.scope}
                  sandboxConfig={sandboxConfig}
                  currentWorkspaceId={currentWorkspaceId}
                  workspaceSettings={workspaceSettings}
                  globalConfig={globalConfig}
                  skipped={catalogs.sandboxSkipped}
                  effectiveMode={catalogs.sandboxCapability?.effectiveMode}
                  activeSourceMode={sandboxSourceMode}
                  localeId={localeId}
                  onChange={handleSandboxChange}
                  onSourceModeChange={handleSandboxSourceModeChange}
                  templates={sandboxTemplates.templates}
                  onCreateTemplate={sandboxTemplates.save}
                  onRemoveTemplate={sandboxTemplates.remove}
                  templatesError={sandboxTemplates.error}
                  t={t}
                />
              ) : null}
            </div>

            {settings.isDirty ? (
              <div className="dsh-ss-session-changebar-wrap">
                <ChangeBar
                  visible
                  regionLabel={t('sessionSettings.changeBar.label')}
                  summaryText={t('sessionSettings.changeBar.summary', {
                    scope: scopeLabel,
                  })}
                  actions={
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={settings.saving}
                        onClick={settings.handleDiscard}
                      >
                        {t('sessionSettings.changeBar.discard')}
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        loading={settings.saving}
                        onClick={() => void handleSave()}
                      >
                        {settings.saving
                          ? t('sessionSettings.action.saving')
                          : t('sessionSettings.changeBar.save')}
                      </Button>
                    </>
                  }
                />
              </div>
            ) : null}
          </div>
        </div>

        <ConfirmDialog
          open={resetConfirmOpen}
          variant="danger"
          title={t('sessionSettings.resetConfirm.title')}
          description={t('sessionSettings.resetConfirm.message')}
          cancelLabel={t('sessionSettings.resetConfirm.cancel')}
          confirmLabel={t('sessionSettings.resetConfirm.confirm')}
          closeLabel={t('sessionSettings.action.close')}
          loading={settings.saving}
          onCancel={() => setResetConfirmOpen(false)}
          onConfirm={() => void handleConfirmReset()}
        />

        <SessionMcpToolsModal
          server={sessionToolsModalServer}
          toolsMode={sessionToolsMode}
          disabledToolsSet={sessionDisabledToolsSet}
          fetching={discoveryStatus === 'loading'}
          error={discoveryError}
          toolsList={discovery.tools as McpDiscoveredTool[]}
          isReadonly={sessionToolsReadonly}
          activeTab={primitiveTab}
          onTabChange={setPrimitiveTab}
          tabCounts={{
            tools: (discovery.tools as McpDiscoveredTool[]).length,
            resources:
              discovery.lists.resources.length +
              discovery.lists.resourceTemplates.length,
            prompts: discovery.lists.prompts.length,
          }}
          resourcePanel={
            <McpResourcePanel
              resources={discovery.lists.resources}
              resourceTemplates={discovery.lists.resourceTemplates}
              capabilities={discovery.lists.capabilities}
              loading={discoveryStatus === 'loading'}
              error={discoveryError}
              loaded={discoveryStatus === 'ready'}
              readState={mcp.readState}
              onRefresh={() => void refreshDiscovery()}
              onRead={mcp.readResource}
              onCopy={(text, key) => void copy(text, key)}
              copiedKey={copiedKey}
              t={t}
            />
          }
          promptPanel={
            <McpPromptPanel
              prompts={discovery.lists.prompts}
              capabilities={discovery.lists.capabilities}
              loading={discoveryStatus === 'loading'}
              error={discoveryError}
              loaded={discoveryStatus === 'ready'}
              result={mcp.promptGet}
              onRefresh={() => void refreshDiscovery()}
              onGet={mcp.getPrompt}
              onCopy={(text, key) => void copy(text, key)}
              copiedKey={copiedKey}
              t={t}
            />
          }
          onToolsModeChange={(value) => {
            setSessionToolsMode(value)
            if (value === 'global') {
              setSessionDisabledToolsSet(
                new Set(
                  Array.isArray(sessionToolsModalServer?.disabledTools)
                    ? sessionToolsModalServer.disabledTools
                    : [],
                ),
              )
            }
          }}
          onToggleTool={handleToggleSessionTool}
          onToggleAllTools={handleToggleAllSessionTools}
          onResetToDefault={handleResetSessionToolsToDefault}
          onFetchTools={() => void refreshDiscovery()}
          onClose={handleCloseSessionToolsModal}
          onApply={handleApplySessionTools}
          t={t}
        />

        <SkillDetailModal
          skill={sessionSkillModalTarget}
          detail={
            sessionSkillModalTarget
              ? skillsContentMap[sessionSkillModalTarget.name] ||
                sessionSkillModalTarget
              : null
          }
          isModelDisabled={
            sessionSkillModalTarget
              ? effectiveDisabledModelSet.has(sessionSkillModalTarget.name)
              : false
          }
          isUserDisabled={
            sessionSkillModalTarget
              ? effectiveDisabledUserSet.has(sessionSkillModalTarget.name)
              : false
          }
          loadingContent={
            sessionSkillModalTarget
              ? Boolean(skillsLoadingMap[sessionSkillModalTarget.name])
              : false
          }
          isSessionContext={settings.scope === 'session'}
          isReadonly={sessionSkillReadonly}
          onSave={
            sessionSkillReadonly ? undefined : handleSaveSessionSkillModal
          }
          onClose={() => setSessionSkillModalTarget(null)}
          t={t}
        />
      </PageShell>
    </PortalProvider>
  )
}

export default SessionSettingsViewPage
