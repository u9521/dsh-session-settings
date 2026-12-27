import { useEffect, useState } from 'react'
import type { SkillItem, TranslateFn } from '../../types/index.ts'
import { getSkillSourceMeta } from '../../utils/index.ts'
import {
  Badge,
  Banner,
  Button,
  IconLoading,
  IconSkill,
  ListRow,
  ListShell,
  Modal,
  SectionHeader,
  Switch,
} from '../../ui/index.ts'
import { skillSourceBadgeVariant } from './SkillCard.tsx'

export interface SkillDetailModalProps {
  skill: SkillItem | null
  detail: SkillItem | null
  isModelDisabled: boolean
  isUserDisabled: boolean
  loadingContent: boolean
  isSessionContext?: boolean
  isReadonly?: boolean
  saving?: boolean
  onSave?: (
    name: string,
    modelDisabled: boolean,
    userDisabled: boolean,
  ) => void | Promise<void>
  onClose: () => void
  t: TranslateFn
}

export function SkillDetailModal({
  skill,
  detail,
  isModelDisabled,
  isUserDisabled,
  loadingContent,
  isSessionContext = false,
  isReadonly = false,
  saving = false,
  onSave,
  onClose,
  t,
}: SkillDetailModalProps) {
  const [localModelDisabled, setLocalModelDisabled] = useState(isModelDisabled)
  const [localUserDisabled, setLocalUserDisabled] = useState(isUserDisabled)

  useEffect(() => {
    setLocalModelDisabled(isModelDisabled)
    setLocalUserDisabled(isUserDisabled)
  }, [skill?.name, isModelDisabled, isUserDisabled])

  if (!skill || !detail) return null

  const isRuntime = Boolean(skill.isRuntime)
  const canToggle = !isReadonly && (!isRuntime || isSessionContext)
  const { sourceClass, sourceLabel } = getSkillSourceMeta(skill, t)

  const handleSave = () => {
    if (onSave && !isReadonly) {
      void onSave(skill.name, localModelDisabled, localUserDisabled)
    } else {
      onClose()
    }
  }

  return (
    <Modal
      open
      size="lg"
      onClose={onClose}
      title={<span className="dsh-ss-mono">{skill.name}</span>}
      titleIcon={<IconSkill size={16} />}
      headerExtra={
        <Badge variant={skillSourceBadgeVariant(sourceClass)}>
          {sourceLabel}
        </Badge>
      }
      closeLabel={t('sessionSettings.action.close')}
      footer={
        canToggle && onSave ? (
          <>
            <Button variant="secondary" disabled={saving} onClick={onClose}>
              {t('sessionSettings.skills.modalCancelBtn')}
            </Button>
            <Button variant="primary" loading={saving} onClick={handleSave}>
              {saving
                ? t('sessionSettings.skills.modalSavingBtn')
                : t('sessionSettings.skills.modalSaveBtn')}
            </Button>
          </>
        ) : (
          <Button variant="primary" onClick={onClose}>
            {t('sessionSettings.skills.modalDoneBtn')}
          </Button>
        )
      }
    >
      <div className="dsh-ss-skill-modal-body">
        {isRuntime && !isSessionContext ? (
          <Banner
            tone="info"
            description={t('sessionSettings.skills.runtimeNotice')}
          />
        ) : null}

        {skill.description || skill.path || skill.whenToUse ? (
          <div className="dsh-ss-skill-meta-card">
            {skill.description ? (
              <p className="dsh-ss-skill-meta-desc">{skill.description}</p>
            ) : null}
            {skill.whenToUse ? (
              <div className="dsh-ss-skill-meta-row">
                <span className="dsh-ss-skill-meta-label">
                  {t('sessionSettings.skills.whenToUseLabel')}
                </span>
                <span className="dsh-ss-skill-meta-value">
                  {skill.whenToUse}
                </span>
              </div>
            ) : null}
            {skill.path ? (
              <div className="dsh-ss-skill-meta-row">
                <span className="dsh-ss-skill-meta-label">
                  {t('sessionSettings.skills.pathLabel')}
                </span>
                <code className="dsh-ss-skill-meta-path">{skill.path}</code>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="dsh-ss-skill-modal-section">
          <SectionHeader
            title={t('sessionSettings.skills.rulesSectionTitle')}
          />
          <ListShell>
            <ListRow
              title={t('sessionSettings.skills.modelInvocableTitle')}
              secondary={t('sessionSettings.skills.modelInvocableDesc')}
              actions={
                <Switch
                  checked={!localModelDisabled}
                  disabled={!canToggle || saving}
                  label={t('sessionSettings.skills.modelInvocableTitle')}
                  onChange={(checked) => setLocalModelDisabled(!checked)}
                />
              }
            />
            <ListRow
              title={t('sessionSettings.skills.userInvocableTitle')}
              secondary={t('sessionSettings.skills.userInvocableDesc')}
              actions={
                <Switch
                  checked={!localUserDisabled}
                  disabled={!canToggle || saving}
                  label={t('sessionSettings.skills.userInvocableTitle')}
                  onChange={(checked) => setLocalUserDisabled(!checked)}
                />
              }
            />
          </ListShell>
        </div>

        <div className="dsh-ss-skill-modal-section">
          <SectionHeader
            title={t('sessionSettings.skills.instructionsSectionTitle')}
          />
          {loadingContent ? (
            <div className="dsh-ss-skill-loading">
              <IconLoading size={14} />
              <span>{t('sessionSettings.skills.loadingContent')}</span>
            </div>
          ) : (
            <pre className="dsh-ss-skill-pre">
              {detail.content || t('sessionSettings.skills.noInstructions')}
            </pre>
          )}
        </div>
      </div>
    </Modal>
  )
}
