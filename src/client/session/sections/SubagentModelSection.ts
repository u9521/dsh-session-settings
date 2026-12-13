import * as React from 'react'
import type {
  ModelCatalogFailure,
  ModelProviderGroup,
  OfficialSubagentModelSelectionSnapshot,
  SessionSettingsConfig,
  SubagentModelConfig,
  SubagentModelMode,
} from '../../types/index.ts'
import { effortLabel } from '../../utils/index.ts'
import {
  isSourceReadonly,
  resolveEffectiveSubagentModel,
  sourceModeFor,
} from '../../utils/config.ts'

const e = React.createElement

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
  t: (key: string, vars?: Record<string, string | number>) => string
}

function renderOfficialGlobalView(
  official: OfficialSubagentModelSelectionSnapshot | undefined,
  t: (key: string, vars?: Record<string, string | number>) => string,
): React.ReactElement {
  const allowedRoutes = official?.allowedRoutes ?? []
  const defaultRoute = official?.defaultRoute

  return e(
    'div',
    { className: 'dsh-view-content-inner' },
    e(
      'div',
      { className: 'dsh-sam-official-card' },
      e(
        'div',
        { className: 'dsh-sam-official-header' },
        e(
          'div',
          { className: 'dsh-sam-official-title-wrap' },
          e(
            'div',
            { className: 'dsh-sam-mode-title' },
            t('sessionSettings.officialSubagent.title'),
          ),
          e(
            'span',
            { className: 'dsh-sam-title-badge default' },
            t('sessionSettings.sourceTabs.readonlyViewOnly'),
          ),
        ),
        e(
          'div',
          { className: 'dsh-sam-mode-desc' },
          t('sessionSettings.officialSubagent.desc'),
        ),
      ),

      !official || !official.available
        ? e(
            'div',
            { className: 'dsh-sam-official-alert warning', role: 'note' },
            t('sessionSettings.officialSubagent.unavailable'),
          )
        : e(
            React.Fragment,
            null,
            official.invalidSettingsError
              ? e(
                  'div',
                  { className: 'dsh-sam-official-alert error', role: 'alert' },
                  e(
                    'strong',
                    null,
                    t('sessionSettings.officialSubagent.invalidSettings'),
                  ),
                  e('span', null, official.invalidSettingsError),
                )
              : null,

            e(
              'div',
              { className: 'dsh-sam-official-rows' },
              e(
                'div',
                { className: 'dsh-sam-official-row' },
                e(
                  'span',
                  { className: 'dsh-sam-official-label' },
                  t('sessionSettings.officialSubagent.selectionEnabled'),
                ),
                e(
                  'span',
                  {
                    className: `dsh-sam-title-badge ${
                      official.enabled ? 'workspace' : 'default'
                    }`,
                  },
                  official.enabled
                    ? t('sessionSettings.officialSubagent.enabledOn')
                    : t('sessionSettings.officialSubagent.enabledOff'),
                ),
              ),
              e(
                'div',
                { className: 'dsh-sam-official-row' },
                e(
                  'span',
                  { className: 'dsh-sam-official-label' },
                  t('sessionSettings.officialSubagent.defaultRoute'),
                ),
                defaultRoute
                  ? e(
                      'code',
                      { className: 'dsh-sam-effective-model-value' },
                      `${defaultRoute.provider} / ${defaultRoute.model}`,
                    )
                  : e(
                      'span',
                      { className: 'dsh-sam-mode-desc' },
                      t('sessionSettings.officialSubagent.defaultRouteInherit'),
                    ),
              ),
              e(
                'div',
                { className: 'dsh-sam-official-row column' },
                e(
                  'div',
                  { className: 'dsh-sam-official-row-head' },
                  e(
                    'span',
                    { className: 'dsh-sam-official-label' },
                    t('sessionSettings.officialSubagent.allowedRoutes'),
                  ),
                  e(
                    'span',
                    { className: 'dsh-sam-title-badge inherit' },
                    t('sessionSettings.officialSubagent.allowedRoutesCount', {
                      count: allowedRoutes.length,
                    }),
                  ),
                ),
                allowedRoutes.length > 0
                  ? e(
                      'div',
                      { className: 'dsh-sam-official-routes' },
                      allowedRoutes.map((route) =>
                        e(
                          'code',
                          {
                            key: `${route.provider}/${route.model}`,
                            className: 'dsh-sam-official-route-chip',
                          },
                          `${route.provider} / ${route.model}`,
                        ),
                      ),
                    )
                  : e(
                      'span',
                      { className: 'dsh-sam-mode-desc' },
                      t('sessionSettings.officialSubagent.noAllowedRoutes'),
                    ),
              ),
            ),
          ),

      e(
        'div',
        { className: 'dsh-sam-official-hint' },
        t('sessionSettings.officialSubagent.manageHint'),
      ),
    ),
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
    return renderOfficialGlobalView(officialSubagentModelSelection, t)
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
    : null
  const currentModelItem = Array.isArray(currentProviderGroup?.models)
    ? currentProviderGroup.models.find((m) => m.id === currentModel)
    : null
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

  const handleToggleSpecifyModel = () => {
    if (isReadonly) return
    if (isSpecifyModel) {
      onModelModeChange('inherit')
    } else {
      onModelModeChange('custom')
    }
  }

  const sourceTabs =
    scope === 'session'
      ? [
          ...(currentWorkspaceId
            ? [
                {
                  key: 'workspace',
                  label: t('sessionSettings.sourceTabs.workspace'),
                  active: activeSourceMode === 'workspace',
                  onClick: () => onModelModeChange('workspace'),
                },
              ]
            : []),
          {
            key: 'global',
            label: t('sessionSettings.sourceTabs.global'),
            active: activeSourceMode === 'global',
            onClick: () => onModelModeChange('global'),
          },
          {
            key: 'custom',
            label: t('sessionSettings.sourceTabs.custom'),
            active: activeSourceMode === 'custom',
            onClick: () => onModelModeChange('custom'),
          },
        ]
      : scope === 'workspace'
        ? [
            {
              key: 'global',
              label: t('sessionSettings.sourceTabs.global'),
              active: activeSourceMode === 'global',
              onClick: () => onModelModeChange('global'),
            },
            {
              key: 'custom',
              label: t('sessionSettings.sourceTabs.workspaceCustom'),
              active: activeSourceMode === 'custom',
              onClick: () => onModelModeChange('custom'),
            },
          ]
        : []

  return e(
    'div',
    { className: 'dsh-view-content-inner' },
    // Source Tabs (Segmented control for workspace / global / custom)
    sourceTabs.length > 0
      ? e(
          'div',
          { className: 'dsh-source-tabs-wrap' },
          e(
            'div',
            { className: 'dsh-source-tabs-label' },
            t('sessionSettings.sourceTabs.label'),
          ),
          e(
            'div',
            { className: 'dsh-source-tabs-nav', role: 'tablist' },
            sourceTabs.map((tab) =>
              e(
                'button',
                {
                  key: tab.key,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': tab.active,
                  className: `dsh-source-tab-btn ${tab.active ? 'active' : ''}`,
                  onClick: tab.onClick,
                },
                tab.label,
              ),
            ),
          ),
        )
      : null,

    // Switch 1: 允许 Agent 选择子代理模型
    e(
      'div',
      {
        className: `dsh-mcp-switch-card ${isAllowAgentSelect ? 'active' : ''} ${isReadonly ? 'readonly' : ''}`,
        style: { marginBottom: 12 },
        tabIndex: isReadonly ? -1 : 0,
        role: 'switch',
        'aria-checked': isAllowAgentSelect,
        onClick: () => {
          if (!isReadonly && onAllowAgentSelectModelChange) {
            onAllowAgentSelectModelChange(!isAllowAgentSelect)
          }
        },
        onKeyDown: (evt: React.KeyboardEvent) => {
          if (!isReadonly && (evt.key === ' ' || evt.key === 'Enter')) {
            evt.preventDefault()
            if (onAllowAgentSelectModelChange) {
              onAllowAgentSelectModelChange(!isAllowAgentSelect)
            }
          }
        },
      },
      e(
        'div',
        { className: 'dsh-mcp-switch-text' },
        e(
          'div',
          { className: 'dsh-mcp-switch-title' },
          t('sessionSettings.switch.allowAgentSelectModel.title'),
        ),
        e(
          'div',
          { className: 'dsh-mcp-switch-desc' },
          t('sessionSettings.switch.allowAgentSelectModel.desc'),
        ),
      ),
      e(
        'button',
        {
          type: 'button',
          className: `dsh-mcp-switch-btn ${isAllowAgentSelect ? 'active' : ''}`,
          tabIndex: -1,
          disabled: isReadonly,
          'aria-hidden': 'true',
        },
        e('span', { className: 'dsh-mcp-switch-thumb' }),
      ),
    ),

    // Switch 2: 替换 subagent fork 的模型
    e(
      'div',
      {
        className: `dsh-mcp-switch-card ${isOverrideFork ? 'active' : ''} ${isReadonly ? 'readonly' : ''}`,
        style: { marginBottom: 12 },
        tabIndex: isReadonly ? -1 : 0,
        role: 'switch',
        'aria-checked': isOverrideFork,
        onClick: () => {
          if (!isReadonly && onOverrideForkModelChange) {
            onOverrideForkModelChange(!isOverrideFork)
          }
        },
        onKeyDown: (evt: React.KeyboardEvent) => {
          if (!isReadonly && (evt.key === ' ' || evt.key === 'Enter')) {
            evt.preventDefault()
            if (onOverrideForkModelChange) {
              onOverrideForkModelChange(!isOverrideFork)
            }
          }
        },
      },
      e(
        'div',
        { className: 'dsh-mcp-switch-text' },
        e(
          'div',
          { className: 'dsh-mcp-switch-title' },
          t('sessionSettings.switch.overrideForkModel.title'),
        ),
        e(
          'div',
          { className: 'dsh-mcp-switch-desc' },
          t('sessionSettings.switch.overrideForkModel.desc'),
        ),
      ),
      e(
        'button',
        {
          type: 'button',
          className: `dsh-mcp-switch-btn ${isOverrideFork ? 'active' : ''}`,
          tabIndex: -1,
          disabled: isReadonly,
          'aria-hidden': 'true',
        },
        e('span', { className: 'dsh-mcp-switch-thumb' }),
      ),
    ),

    // Switch 3: 指定子代理模型 (Placed at the very bottom)
    e(
      'div',
      {
        className: `dsh-mcp-switch-card ${isSpecifyModel ? 'active' : ''} ${isReadonly ? 'readonly' : ''}`,
        style: { marginBottom: isSpecifyModel ? 10 : 16 },
        tabIndex: isReadonly ? -1 : 0,
        role: 'switch',
        'aria-checked': isSpecifyModel,
        onClick: handleToggleSpecifyModel,
        onKeyDown: (evt: React.KeyboardEvent) => {
          if (!isReadonly && (evt.key === ' ' || evt.key === 'Enter')) {
            evt.preventDefault()
            handleToggleSpecifyModel()
          }
        },
      },
      e(
        'div',
        { className: 'dsh-mcp-switch-text' },
        e(
          'div',
          { className: 'dsh-mcp-switch-title' },
          t('sessionSettings.switch.specifySubagentModel.title'),
        ),
        e(
          'div',
          { className: 'dsh-mcp-switch-desc' },
          t('sessionSettings.switch.specifySubagentModel.desc'),
        ),
      ),
      e(
        'button',
        {
          type: 'button',
          className: `dsh-mcp-switch-btn ${isSpecifyModel ? 'active' : ''}`,
          tabIndex: -1,
          disabled: isReadonly,
          'aria-hidden': 'true',
        },
        e('span', { className: 'dsh-mcp-switch-thumb' }),
      ),
    ),

    // Model Parameter Dropdowns (Expanded directly under Switch 3 when it is ON)
    isSpecifyModel
      ? e(
          'div',
          { className: 'dsh-sam-fields-panel', style: { marginBottom: 16 } },
          modelFailures.length > 0
            ? e(
                'div',
                { className: 'dsh-sam-official-alert warning', role: 'note' },
                e(
                  'strong',
                  null,
                  t('sessionSettings.officialSubagent.catalogFailuresTitle'),
                ),
                ...modelFailures.map((failure) =>
                  e(
                    'div',
                    {
                      key: failure.id,
                      className: 'dsh-sam-catalog-failure-row',
                    },
                    e(
                      'code',
                      null,
                      failure.name && failure.name !== failure.id
                        ? `${failure.name} (${failure.id})`
                        : failure.id,
                    ),
                    e('span', null, failure.message),
                  ),
                ),
              )
            : null,
          e(
            'div',
            { className: 'dsh-sam-field-group' },
            e(
              'label',
              { className: 'dsh-sam-field-label' },
              t('sessionSettings.field.provider'),
            ),
            e(
              'select',
              {
                className: 'dsh-sam-select',
                value: currentProvider,
                disabled: isReadonly || loadingModels || providers.length === 0,
                onChange: (evt: React.ChangeEvent<HTMLSelectElement>) => {
                  if (!isReadonly) onProviderChange(evt.target.value)
                },
              },
              loadingModels
                ? e(
                    'option',
                    { value: '', disabled: true },
                    t('sessionSettings.field.loadingModels'),
                  )
                : providers.length === 0
                  ? e(
                      'option',
                      { value: '', disabled: true },
                      t('sessionSettings.field.noModelsFound'),
                    )
                  : !currentProvider
                    ? e(
                        'option',
                        { value: '', disabled: true },
                        t('sessionSettings.field.providerPlaceholder'),
                      )
                    : null,
              providers.map((p) =>
                e(
                  'option',
                  { key: p.id, value: p.id },
                  p.name && p.name !== p.id
                    ? `${p.name} (${p.id})`
                    : p.name || p.id,
                ),
              ),
              currentProvider &&
                !providers.some((p) => p.id === currentProvider)
                ? e(
                    'option',
                    { key: currentProvider, value: currentProvider },
                    currentProvider,
                  )
                : null,
            ),
          ),

          e(
            'div',
            { className: 'dsh-sam-field-group' },
            e(
              'label',
              { className: 'dsh-sam-field-label' },
              t('sessionSettings.field.model'),
            ),
            e(
              'select',
              {
                className: 'dsh-sam-select',
                value: currentModel,
                disabled:
                  isReadonly ||
                  loadingModels ||
                  !currentProvider ||
                  !currentProviderGroup?.models?.length,
                onChange: (evt: React.ChangeEvent<HTMLSelectElement>) => {
                  if (!isReadonly) onModelSelectChange(evt.target.value)
                },
              },
              !currentModel
                ? e(
                    'option',
                    { value: '', disabled: true },
                    t('sessionSettings.field.modelPlaceholder'),
                  )
                : null,
              (currentProviderGroup?.models || []).map((m) =>
                e('option', { key: m.id, value: m.id }, m.name || m.id),
              ),
              currentModel &&
                !currentProviderGroup?.models?.some(
                  (m) => m.id === currentModel,
                )
                ? e(
                    'option',
                    { key: currentModel, value: currentModel },
                    currentModel,
                  )
                : null,
            ),
          ),

          availableEfforts.length > 0
            ? e(
                'div',
                { className: 'dsh-sam-field-group' },
                e(
                  'label',
                  { className: 'dsh-sam-field-label' },
                  t('sessionSettings.field.reasoningEffort'),
                ),
                e(
                  'select',
                  {
                    className: 'dsh-sam-select',
                    value: currentEffort,
                    disabled: isReadonly,
                    onChange: (evt: React.ChangeEvent<HTMLSelectElement>) => {
                      if (!isReadonly) onReasoningEffortChange(evt.target.value)
                    },
                  },
                  e(
                    'option',
                    { value: '' },
                    t('sessionSettings.field.reasoningEffortDefault'),
                  ),
                  availableEfforts.map((eff) =>
                    e(
                      'option',
                      { key: eff.id, value: eff.id },
                      effortLabel(t, eff.id),
                    ),
                  ),
                ),
              )
            : null,
        )
      : null,
  )
}
