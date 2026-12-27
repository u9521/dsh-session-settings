import type { TranslateFn } from '../../types/index.ts'
import {
  Button,
  IconButton,
  IconCheck,
  IconClose,
  IconCopy,
  IconFolder,
  Tabs,
  type TabItem,
} from '../../ui/index.ts'

export type SettingsScope = 'session' | 'workspace' | 'global'

export interface HeaderBarProps {
  activeScope: SettingsScope
  onSelectScope: (scope: SettingsScope) => void
  dirtyScopes: Record<SettingsScope, boolean>
  canEditSessionScope: boolean
  canEditWorkspaceScope: boolean
  sessionId?: string
  copiedId: boolean
  currentWorkspaceTitle?: string
  showResetButton: boolean
  resetLabel: string
  saving?: boolean
  onResetClick: () => void
  onCopySessionId: () => void
  onClose?: () => void
  t: TranslateFn
}

export function HeaderBar({
  activeScope,
  onSelectScope,
  dirtyScopes,
  canEditSessionScope,
  canEditWorkspaceScope,
  sessionId,
  copiedId,
  currentWorkspaceTitle,
  showResetButton,
  resetLabel,
  saving = false,
  onResetClick,
  onCopySessionId,
  onClose,
  t,
}: HeaderBarProps) {
  const title =
    activeScope === 'global'
      ? t('sessionSettings.titles.global')
      : activeScope === 'workspace'
        ? t('sessionSettings.titles.workspace')
        : t('sessionSettings.titles.session')

  const scopeTabs: TabItem<SettingsScope>[] = [
    {
      id: 'session',
      label: t('sessionSettings.scopeTabs.session'),
      disabled: !canEditSessionScope,
      dot: dirtyScopes.session ? 'warn' : undefined,
    },
    {
      id: 'workspace',
      label: t('sessionSettings.scopeTabs.workspace'),
      disabled: !canEditWorkspaceScope,
      dot: dirtyScopes.workspace ? 'warn' : undefined,
    },
    {
      id: 'global',
      label: t('sessionSettings.scopeTabs.global'),
      dot: dirtyScopes.global ? 'warn' : undefined,
    },
  ]

  return (
    <header className="dsh-ss-session-header">
      <div className="dsh-ss-session-header-left">
        <h2 className="dsh-ss-session-title">{title}</h2>
        {activeScope === 'session' && sessionId ? (
          <button
            type="button"
            className={`dsh-ss-session-id-chip${copiedId ? ' is-copied' : ''}`}
            title={
              copiedId
                ? t('sessionSettings.idCopied')
                : `${t('sessionSettings.action.copyId')}: ${sessionId}`
            }
            onClick={onCopySessionId}
          >
            <span className="dsh-ss-session-chip-text">
              {copiedId ? t('sessionSettings.idCopied') : sessionId}
            </span>
            {copiedId ? <IconCheck size={12} /> : <IconCopy size={12} />}
          </button>
        ) : null}
        {currentWorkspaceTitle ? (
          <span
            className="dsh-ss-session-ws-chip"
            title={currentWorkspaceTitle}
          >
            <IconFolder size={12} />
            <span className="dsh-ss-session-chip-text">
              {currentWorkspaceTitle}
            </span>
          </span>
        ) : null}
      </div>

      <div className="dsh-ss-session-header-right">
        <Tabs<SettingsScope>
          baseId="dsh-ss-scope"
          size="sm"
          ariaLabel={t('sessionSettings.summary.scope')}
          tabs={scopeTabs}
          activeTab={activeScope}
          onChange={(scope) => {
            if (scope === 'session' && !canEditSessionScope) return
            if (scope === 'workspace' && !canEditWorkspaceScope) return
            onSelectScope(scope)
          }}
        />
        {showResetButton ? (
          <Button
            variant="ghost"
            size="sm"
            disabled={saving}
            onClick={onResetClick}
          >
            {resetLabel}
          </Button>
        ) : null}
        {onClose ? (
          <IconButton
            aria-label={t('sessionSettings.action.close')}
            icon={<IconClose size={16} />}
            onClick={onClose}
          />
        ) : null}
      </div>
    </header>
  )
}
