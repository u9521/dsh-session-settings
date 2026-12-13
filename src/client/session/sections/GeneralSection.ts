import * as React from 'react'
import type {
  GeneralSettingsConfig,
  SessionSettingsConfig,
  SettingsMode,
} from '../../types/index.ts'
import {
  isSourceReadonly,
  resolveEffectiveGeneral,
  sourceModeFor,
} from '../../utils/config.ts'

const e = React.createElement

export interface GeneralSectionProps {
  scope?: 'session' | 'workspace' | 'global'
  generalConfig: GeneralSettingsConfig
  currentWorkspaceId?: string
  workspaceSettings?: SessionSettingsConfig
  globalConfig: SessionSettingsConfig
  onGeneralModeChange: (mode: SettingsMode) => void
  onCopyConfigOnForkChange: (enabled: boolean) => void
  t: (key: string, vars?: Record<string, string | number>) => string
}

export function GeneralSection({
  scope = 'session',
  generalConfig,
  currentWorkspaceId,
  workspaceSettings,
  globalConfig,
  onGeneralModeChange,
  onCopyConfigOnForkChange,
  t,
}: GeneralSectionProps) {
  const activeSourceMode = sourceModeFor(
    scope,
    generalConfig,
    Boolean(currentWorkspaceId),
  )
  const isReadonly = isSourceReadonly(scope, activeSourceMode)

  const own = { general: generalConfig } as SessionSettingsConfig
  const effectiveGeneral = resolveEffectiveGeneral(
    scope === 'session' ? own : undefined,
    scope === 'workspace'
      ? own
      : scope === 'session'
        ? workspaceSettings
        : undefined,
    scope === 'global' ? own : globalConfig,
  )

  const isCopyConfigOnFork = isReadonly
    ? effectiveGeneral.copyConfigOnFork
    : (generalConfig?.copyConfigOnFork ?? effectiveGeneral.copyConfigOnFork)

  const sourceTabs =
    scope === 'session'
      ? [
          ...(currentWorkspaceId
            ? [
                {
                  key: 'workspace',
                  label: t('sessionSettings.sourceTabs.workspace'),
                  active: activeSourceMode === 'workspace',
                  onClick: () => onGeneralModeChange('workspace'),
                },
              ]
            : []),
          {
            key: 'global',
            label: t('sessionSettings.sourceTabs.global'),
            active: activeSourceMode === 'global',
            onClick: () => onGeneralModeChange('global'),
          },
          {
            key: 'custom',
            label: t('sessionSettings.sourceTabs.custom'),
            active: activeSourceMode === 'custom',
            onClick: () => onGeneralModeChange('custom'),
          },
        ]
      : scope === 'workspace'
        ? [
            {
              key: 'global',
              label: t('sessionSettings.sourceTabs.global'),
              active: activeSourceMode === 'global',
              onClick: () => onGeneralModeChange('global'),
            },
            {
              key: 'custom',
              label: t('sessionSettings.sourceTabs.workspaceCustom'),
              active: activeSourceMode === 'custom',
              onClick: () => onGeneralModeChange('custom'),
            },
          ]
        : []

  const handleToggleCopyOnFork = () => {
    if (isReadonly) return
    onCopyConfigOnForkChange(!isCopyConfigOnFork)
  }

  return e(
    'div',
    { className: 'dsh-view-content-inner' },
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

    e(
      'div',
      { className: 'dsh-session-skills-box' },
      e(
        'div',
        { className: 'dsh-sandbox-head' },
        e(
          'div',
          { className: 'dsh-sandbox-title' },
          t('sessionSettings.general.title'),
        ),
        e(
          'div',
          { className: 'dsh-sandbox-subtitle' },
          t('sessionSettings.general.subtitle'),
        ),
      ),
      e(
        'div',
        {
          className: `dsh-mcp-switch-card ${isCopyConfigOnFork ? 'active' : ''} ${isReadonly ? 'readonly' : ''}`,
          tabIndex: isReadonly ? -1 : 0,
          role: 'switch',
          'aria-checked': isCopyConfigOnFork,
          'aria-disabled': isReadonly,
          onClick: handleToggleCopyOnFork,
          onKeyDown: (evt: React.KeyboardEvent) => {
            if (!isReadonly && (evt.key === ' ' || evt.key === 'Enter')) {
              evt.preventDefault()
              handleToggleCopyOnFork()
            }
          },
        },
        e(
          'div',
          { className: 'dsh-mcp-switch-text' },
          e(
            'div',
            { className: 'dsh-mcp-switch-title' },
            t('sessionSettings.general.copyConfigOnFork.title'),
          ),
          e(
            'div',
            { className: 'dsh-mcp-switch-desc' },
            t('sessionSettings.general.copyConfigOnFork.desc'),
          ),
        ),
        e(
          'button',
          {
            type: 'button',
            className: `dsh-mcp-switch-btn ${isCopyConfigOnFork ? 'active' : ''}`,
            tabIndex: -1,
            disabled: isReadonly,
            'aria-hidden': 'true',
          },
          e('span', { className: 'dsh-mcp-switch-thumb' }),
        ),
      ),
    ),
  )
}
