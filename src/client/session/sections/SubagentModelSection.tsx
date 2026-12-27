import type {
  ModelCatalogFailure,
  ModelProviderGroup,
  OfficialSubagentModelSelectionSnapshot,
  SessionSettingsConfig,
  SettingsMode,
  SubagentModelConfig,
  SubagentModelMode,
  TranslateFn,
} from '../../types/index.ts'
import { effortLabel } from '../../utils/index.ts'
import {
  isSourceReadonly,
  resolveEffectiveSubagentModel,
  sourceModeFor,
} from '../../utils/config.ts'
import {
  Badge,
  Banner,
  Field,
  ListRow,
  ListShell,
  SectionHeader,
  Select,
  Switch,
} from '../../ui/index.ts'
import { ScopeSourceTabs } from './ScopeSourceTabs.tsx'

export interface SubagentModelSectionProps {
  scope?: 'session' | 'workspace' | 'global'
  modelConfig: SubagentModelConfig
  providers: ModelProviderGroup[]
  modelFailures?: ModelCatalogFailure[]
  loadingModels?: boolean
  officialSubagentModelSelection?: OfficialSubagentModelSelectionSnapshot
  currentWorkspaceId?: string
  workspaceSettings?: SessionSettingsConfig
  globalConfig: SessionSettingsConfig
  onModelModeChange: (mode: SubagentModelMode) => void
  onProviderChange: (providerId: string) => void
  onModelSelectChange: (modelId: string) => void
  onReasoningEffortChange: (effortId: string) => void
  onAllowAgentSelectModelChange?: (allow: boolean) => void
  onOverrideForkModelChange?: (override: boolean) => void
  t: TranslateFn
}

function OfficialGlobalView({
  official,
  t,
}: {
  official?: OfficialSubagentModelSelectionSnapshot
  t: TranslateFn
}) {
  const allowedRoutes = official?.allowedRoutes ?? []
  const defaultRoute = official?.defaultRoute

  return (
    <div className="dsh-ss-section-stack">
      <SectionHeader
        title={t('sessionSettings.officialSubagent.title')}
        description={t('sessionSettings.officialSubagent.desc')}
        actions={
          <Badge variant="neutral">
            {t('sessionSettings.sourceTabs.readonlyViewOnly')}
          </Badge>
        }
      />

      {!official || !official.available ? (
        <Banner
          tone="warn"
          description={t('sessionSettings.officialSubagent.unavailable')}
        />
      ) : (
        <>
          {official.invalidSettingsError ? (
            <Banner
              tone="error"
              role="alert"
              title={t('sessionSettings.officialSubagent.invalidSettings')}
              description={official.invalidSettingsError}
            />
          ) : null}

          <ListShell>
            <ListRow
              title={t('sessionSettings.officialSubagent.selectionEnabled')}
              actions={
                <Badge variant={official.enabled ? 'success' : 'neutral'}>
                  {official.enabled
                    ? t('sessionSettings.officialSubagent.enabledOn')
                    : t('sessionSettings.officialSubagent.enabledOff')}
                </Badge>
              }
            />
            <ListRow
              title={t('sessionSettings.officialSubagent.defaultRoute')}
              actions={
                defaultRoute ? (
                  <code className="dsh-ss-route-code">
                    {`${defaultRoute.provider} / ${defaultRoute.model}`}
                  </code>
                ) : (
                  <Badge variant="outline">
                    {t('sessionSettings.officialSubagent.defaultRouteInherit')}
                  </Badge>
                )
              }
            />
            <ListRow
              title={t('sessionSettings.officialSubagent.allowedRoutes')}
              badge={
                <Badge variant="neutral">
                  {t('sessionSettings.officialSubagent.allowedRoutesCount', {
                    count: allowedRoutes.length,
                  })}
                </Badge>
              }
              secondary={
                allowedRoutes.length > 0 ? (
                  <div className="dsh-ss-official-routes">
                    {allowedRoutes.map((route) => (
                      <code
                        key={`${route.provider}/${route.model}`}
                        className="dsh-ss-route-code"
                      >
                        {`${route.provider} / ${route.model}`}
                      </code>
                    ))}
                  </div>
                ) : (
                  t('sessionSettings.officialSubagent.noAllowedRoutes')
                )
              }
            />
          </ListShell>
        </>
      )}

      <Banner
        tone="info"
        description={t('sessionSettings.officialSubagent.manageHint')}
      />
    </div>
  )
}

export function SubagentModelSection({
  scope = 'session',
  modelConfig,
  providers,
  modelFailures = [],
  loadingModels = false,
  officialSubagentModelSelection,
  currentWorkspaceId,
  workspaceSettings,
  globalConfig,
  onModelModeChange,
  onProviderChange,
  onModelSelectChange,
  onReasoningEffortChange,
  onAllowAgentSelectModelChange,
  onOverrideForkModelChange,
  t,
}: SubagentModelSectionProps) {
  if (scope === 'global') {
    return (
      <OfficialGlobalView official={officialSubagentModelSelection} t={t} />
    )
  }

  const activeSourceMode = sourceModeFor(
    scope,
    modelConfig,
    Boolean(currentWorkspaceId),
  )
  const isReadonly = isSourceReadonly(scope, activeSourceMode)

  const effectiveModelConfig = resolveEffectiveSubagentModel(
    {
      general: {},
      subagentModel: modelConfig,
      mcp: {},
      skills: {},
      sandbox: {},
    },
    workspaceSettings,
    globalConfig,
  )

  const isInheritParent = isReadonly
    ? effectiveModelConfig.inherit !== false
    : modelConfig?.mode === 'custom'
      ? Boolean(modelConfig.inherit)
      : true
  const isSpecifyModel = !isInheritParent

  const currentProvider = isReadonly
    ? effectiveModelConfig.model?.provider || ''
    : modelConfig?.model?.provider || ''
  const currentModel = isReadonly
    ? effectiveModelConfig.model?.model || ''
    : modelConfig?.model?.model || ''
  const currentEffort = isReadonly
    ? effectiveModelConfig.model?.reasoningEffort || ''
    : modelConfig?.model?.reasoningEffort || ''

  const currentProviderGroup = Array.isArray(providers)
    ? providers.find((g) => g.id === currentProvider)
    : undefined
  const currentModelItem = Array.isArray(currentProviderGroup?.models)
    ? currentProviderGroup.models.find((m) => m.id === currentModel)
    : undefined
  const availableEfforts = currentModelItem?.reasoning?.efforts ?? []

  const isAllowAgentSelect = isReadonly
    ? effectiveModelConfig.allowAgentSelectModel !== false
    : modelConfig?.allowAgentSelectModel !== undefined
      ? modelConfig.allowAgentSelectModel !== false
      : effectiveModelConfig.allowAgentSelectModel !== false

  const isOverrideFork = isReadonly
    ? effectiveModelConfig.overrideForkModel === true
    : modelConfig?.overrideForkModel !== undefined
      ? modelConfig.overrideForkModel === true
      : effectiveModelConfig.overrideForkModel === true

  const handleSelectSourceMode = (mode: SettingsMode) => {
    onModelModeChange(mode)
  }

  const effectiveRouteText =
    effectiveModelConfig.inherit === false &&
    effectiveModelConfig.model?.provider &&
    effectiveModelConfig.model?.model
      ? `${effectiveModelConfig.model.provider} / ${effectiveModelConfig.model.model}${effectiveModelConfig.model.reasoningEffort ? ` (${effortLabel(t, effectiveModelConfig.model.reasoningEffort)})` : ''}`
      : t('sessionSettings.officialSubagent.defaultRouteInherit')

  return (
    <div className="dsh-ss-section-stack">
      <ScopeSourceTabs
        scope={scope}
        activeSourceMode={activeSourceMode}
        hasWorkspace={Boolean(currentWorkspaceId)}
        onSelectMode={handleSelectSourceMode}
        baseId="dsh-ss-model-src"
        t={t}
      />

      {modelFailures.length > 0 ? (
        <Banner
          tone="warn"
          role="alert"
          title={t('sessionSettings.officialSubagent.catalogFailuresTitle')}
        >
          <ul className="dsh-ss-banner-list">
            {modelFailures.map((failure) => (
              <li key={failure.id}>
                <code className="dsh-ss-mono">
                  {failure.name || failure.id}
                </code>
                {`: ${failure.message}`}
              </li>
            ))}
          </ul>
        </Banner>
      ) : null}

      <SectionHeader
        title={t('sessionSettings.section.behaviorControlTitle')}
        actions={
          isReadonly ? (
            <code className="dsh-ss-route-code">{effectiveRouteText}</code>
          ) : undefined
        }
      />

      <ListShell>
        <ListRow
          title={t('sessionSettings.switch.allowAgentSelectModel.title')}
          badge={
            <Badge variant={isAllowAgentSelect ? 'info' : 'neutral'}>
              {isAllowAgentSelect
                ? t('sessionSettings.switch.allowAgentSelectModel.summaryAuto')
                : t(
                    'sessionSettings.switch.allowAgentSelectModel.summaryForced',
                  )}
            </Badge>
          }
          secondary={t('sessionSettings.switch.allowAgentSelectModel.desc')}
          actions={
            <Switch
              checked={isAllowAgentSelect}
              disabled={isReadonly}
              label={t('sessionSettings.switch.allowAgentSelectModel.title')}
              onChange={(next) => onAllowAgentSelectModelChange?.(next)}
            />
          }
        />
        <ListRow
          title={t('sessionSettings.switch.overrideForkModel.title')}
          badge={
            isOverrideFork ? (
              <Badge variant="info">
                {t('sessionSettings.switch.overrideForkModel.summaryEnabled')}
              </Badge>
            ) : undefined
          }
          secondary={t('sessionSettings.switch.overrideForkModel.desc')}
          actions={
            <Switch
              checked={isOverrideFork}
              disabled={isReadonly}
              label={t('sessionSettings.switch.overrideForkModel.title')}
              onChange={(next) => onOverrideForkModelChange?.(next)}
            />
          }
        />
        <ListRow
          title={t('sessionSettings.switch.specifySubagentModel.title')}
          secondary={t('sessionSettings.switch.specifySubagentModel.desc')}
          actions={
            <Switch
              checked={isSpecifyModel}
              disabled={isReadonly}
              label={t('sessionSettings.switch.specifySubagentModel.title')}
              onChange={(next) =>
                onModelModeChange(next ? 'custom' : 'inherit')
              }
            />
          }
        />
      </ListShell>

      {isSpecifyModel ? (
        <div className="dsh-ss-model-grid">
          <Field
            label={t('sessionSettings.field.provider')}
            htmlFor="dsh-ss-model-provider"
          >
            <Select
              id="dsh-ss-model-provider"
              value={currentProvider}
              disabled={isReadonly || loadingModels}
              onChange={(event) => onProviderChange(event.target.value)}
            >
              <option value="">
                {loadingModels
                  ? t('sessionSettings.field.loadingModels')
                  : providers.length === 0
                    ? t('sessionSettings.field.noModelsFound')
                    : t('sessionSettings.field.providerPlaceholder')}
              </option>
              {providers.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name || group.id}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label={t('sessionSettings.field.model')}
            htmlFor="dsh-ss-model-id"
          >
            <Select
              id="dsh-ss-model-id"
              value={currentModel}
              disabled={isReadonly || loadingModels || !currentProvider}
              onChange={(event) => onModelSelectChange(event.target.value)}
            >
              <option value="">
                {t('sessionSettings.field.modelPlaceholder')}
              </option>
              {(currentProviderGroup?.models ?? []).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name || item.id}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label={t('sessionSettings.field.reasoningEffort')}
            htmlFor="dsh-ss-model-effort"
          >
            <Select
              id="dsh-ss-model-effort"
              value={currentEffort}
              disabled={isReadonly || availableEfforts.length === 0}
              onChange={(event) => onReasoningEffortChange(event.target.value)}
            >
              <option value="">
                {t('sessionSettings.field.reasoningEffortDefault')}
              </option>
              {availableEfforts.map((effort) => (
                <option key={effort.id} value={effort.id}>
                  {effortLabel(t, effort.id) || effort.name || effort.id}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      ) : null}
    </div>
  )
}
