import type { SettingsMode, TranslateFn } from '../../types/index.ts'
import {
  isSourceReadonly,
  type SettingsScopeId,
  type SourceMode,
} from '../../utils/config.ts'
import { Banner, Tabs, type TabItem } from '../../ui/index.ts'

export interface ScopeSourceTabsProps {
  scope: SettingsScopeId
  activeSourceMode: SourceMode
  hasWorkspace: boolean
  onSelectMode: (mode: SettingsMode) => void
  baseId: string
  t: TranslateFn
}

/**
 * Shared configuration-source selector for the five session settings domains.
 * Replaces the five copy-pasted segmented-tab blocks with one `Tabs size='sm'`
 * strip plus a concise read-only banner when inheriting from a parent scope.
 */
export function ScopeSourceTabs({
  scope,
  activeSourceMode,
  hasWorkspace,
  onSelectMode,
  baseId,
  t,
}: ScopeSourceTabsProps) {
  if (scope === 'global') return null

  const tabs: TabItem<SettingsMode>[] = []
  if (scope === 'session') {
    if (hasWorkspace) {
      tabs.push({
        id: 'workspace',
        label: t('sessionSettings.sourceTabs.workspace'),
      })
    }
    tabs.push({
      id: 'global',
      label: t('sessionSettings.sourceTabs.global'),
    })
    tabs.push({
      id: 'custom',
      label: t('sessionSettings.sourceTabs.custom'),
    })
  } else {
    tabs.push({
      id: 'global',
      label: t('sessionSettings.sourceTabs.global'),
    })
    tabs.push({
      id: 'custom',
      label: t('sessionSettings.sourceTabs.workspaceCustom'),
    })
  }

  const isReadonly = isSourceReadonly(scope, activeSourceMode)
  const inheritedText =
    activeSourceMode === 'workspace'
      ? t('sessionSettings.preview.fromWorkspace')
      : t('sessionSettings.preview.fromGlobal')

  return (
    <div className="dsh-ss-source-bar">
      <div className="dsh-ss-source-row">
        <span className="dsh-ss-source-label">
          {t('sessionSettings.sourceTabs.label')}
        </span>
        <Tabs<SettingsMode>
          baseId={baseId}
          size="sm"
          ariaLabel={t('sessionSettings.sourceTabs.label')}
          tabs={tabs}
          activeTab={activeSourceMode}
          onChange={onSelectMode}
        />
      </div>
      {isReadonly ? (
        <Banner
          tone="info"
          description={`${t('sessionSettings.sourceTabs.readonlyViewOnly')} · ${inheritedText}`}
        />
      ) : null}
    </div>
  )
}
