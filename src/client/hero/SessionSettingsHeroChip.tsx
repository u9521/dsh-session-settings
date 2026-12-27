import { useCallback, useEffect, useState } from 'react'
import {
  API_ENDPOINTS,
  type ClientRemoteServiceRef,
  type LocaleService,
  type NotifyFn,
  type SessionSettingsConfig,
  type TranslateFn,
  type SessionsState,
  type UseSessionsHook,
  type UseWorkspacesHook,
  type WorkspacesState,
} from '../types/index.ts'
import { useLocaleRuntime } from '../locales/index.ts'
import { isSessionCustomized } from '../utils/config.ts'
import { resolvePageWorkspace } from '../utils/sessionScope.ts'
import {
  IconSettings,
  Modal,
  PortalProvider,
  type DocumentPortalFactory,
} from '../ui/index.ts'
import { SessionSettingsViewPage } from '../session/index.tsx'

const identity = <T,>(state: T): T => state

export interface SessionSettingsHeroChipProps {
  remote?: ClientRemoteServiceRef
  locale?: LocaleService
  t?: TranslateFn
  sessionId?: string
  useSessions: UseSessionsHook
  useWorkspaces: UseWorkspacesHook
  useDocumentPortal?: DocumentPortalFactory
  notify?: NotifyFn
}

export function SessionSettingsHeroChip({
  remote,
  locale,
  t: propT,
  sessionId,
  useSessions,
  useWorkspaces,
  useDocumentPortal,
  notify,
}: SessionSettingsHeroChipProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [hasOverride, setHasOverride] = useState(false)
  const { t: runtimeT } = useLocaleRuntime(locale)
  const t = locale ? runtimeT : (propT ?? runtimeT)

  const sessionsState: SessionsState = useSessions(identity)
  const workspacesState: WorkspacesState = useWorkspaces(identity)

  const currentWorkspace = resolvePageWorkspace({
    sessions: sessionsState,
    workspaces: workspacesState,
    sessionId,
  })
  const currentWorkspaceId = currentWorkspace?.workspaceId
  const currentWorkspaceTitle =
    currentWorkspace?.title || currentWorkspace?.path

  const checkOverride = useCallback(() => {
    if (!sessionId) {
      setHasOverride(false)
      return
    }
    fetch(
      `${API_ENDPOINTS.getSettings}?sessionId=${encodeURIComponent(sessionId)}`,
    )
      .then((res) => res.json())
      .then((data: { ok?: boolean; sessionConfig?: unknown }) => {
        if (data?.ok) {
          setHasOverride(
            isSessionCustomized(
              data.sessionConfig as SessionSettingsConfig | undefined,
            ),
          )
        }
      })
      .catch(() => {})
  }, [sessionId])

  useEffect(() => {
    checkOverride()
  }, [checkOverride])

  return (
    <PortalProvider useDocumentPortal={useDocumentPortal}>
      <button
        type="button"
        className={`dsh-ss-hero-chip${modalOpen ? ' is-active' : ''}${hasOverride ? ' is-customized' : ''}`}
        title={t('sessionSettings.heroChipHint')}
        aria-haspopup="dialog"
        aria-expanded={modalOpen}
        onClick={() => setModalOpen(true)}
      >
        <IconSettings size={15} className="dsh-ss-hero-chip-icon" />
        <span className="dsh-ss-hero-chip-label">
          {t('sessionSettings.title')}
        </span>
        {hasOverride ? (
          <span className="dsh-ss-hero-chip-badge">
            {t('sessionSettings.scope.sessionCustom')}
          </span>
        ) : null}
      </button>

      <Modal
        open={modalOpen}
        size="xl"
        flushBody
        closeLabel={t('sessionSettings.action.close')}
        onClose={() => setModalOpen(false)}
      >
        <SessionSettingsViewPage
          mode="modal"
          remote={remote}
          locale={locale}
          t={t}
          sessionId={sessionId}
          workspaceId={currentWorkspaceId}
          workspaceTitle={currentWorkspaceTitle}
          useSessions={useSessions}
          useWorkspaces={useWorkspaces}
          useDocumentPortal={useDocumentPortal}
          notify={notify}
          onClose={() => setModalOpen(false)}
          onSave={() => {
            checkOverride()
          }}
        />
      </Modal>
    </PortalProvider>
  )
}

/**
 * Co-located stylesheet for the conversation hero options chip.
 */
export const HERO_CHIP_STYLES = `
.dsh-ss-hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  corner-shape: round;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-family, inherit);
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-hero-chip:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (hover: hover) {
  .dsh-ss-hero-chip:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l4);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-hero-chip.is-active {
  background: var(--dsw-alias-bg-multi-select);
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 40%, var(--dsw-alias-border-l3));
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-hero-chip.is-customized {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 35%, var(--dsw-alias-border-l3));
}

.dsh-ss-hero-chip-icon {
  flex: none;
  color: currentColor;
}

.dsh-ss-hero-chip-label {
  font-weight: 400;
}

.dsh-ss-hero-chip-badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--dsw-radius-xs);
  corner-shape: round;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-hero-chip {
    transition: none;
  }
}
`

export default SessionSettingsHeroChip
