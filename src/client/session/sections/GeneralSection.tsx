import type {
  GeneralSettingsConfig,
  SessionSettingsConfig,
  SettingsMode,
  TranslateFn,
} from '../../types/index.ts'
import {
  isSourceReadonly,
  resolveEffectiveGeneral,
  sourceModeFor,
} from '../../utils/config.ts'
import { ListRow, ListShell, SectionHeader, Switch } from '../../ui/index.ts'
import { ScopeSourceTabs } from './ScopeSourceTabs.tsx'

export interface GeneralSectionProps {
  scope?: 'session' | 'workspace' | 'global'
  generalConfig: GeneralSettingsConfig
  currentWorkspaceId?: string
  workspaceSettings?: SessionSettingsConfig
  globalConfig: SessionSettingsConfig
  onGeneralModeChange: (mode: SettingsMode) => void
  onCopyConfigOnForkChange: (enabled: boolean) => void
  t: TranslateFn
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

  const own: SessionSettingsConfig = {
    general: generalConfig,
    subagentModel: {},
    mcp: {},
    skills: {},
    sandbox: {},
  }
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

  return (
    <div className="dsh-ss-section-stack">
      <ScopeSourceTabs
        scope={scope}
        activeSourceMode={activeSourceMode}
        hasWorkspace={Boolean(currentWorkspaceId)}
        onSelectMode={onGeneralModeChange}
        baseId="dsh-ss-general-src"
        t={t}
      />

      <SectionHeader
        title={t('sessionSettings.general.title')}
        description={t('sessionSettings.general.subtitle')}
      />

      <ListShell>
        <ListRow
          title={t('sessionSettings.general.copyConfigOnFork.title')}
          secondary={t('sessionSettings.general.copyConfigOnFork.desc')}
          actions={
            <Switch
              checked={Boolean(isCopyConfigOnFork)}
              disabled={isReadonly}
              label={t('sessionSettings.general.copyConfigOnFork.title')}
              onChange={onCopyConfigOnForkChange}
            />
          }
        />
      </ListShell>
    </div>
  )
}
