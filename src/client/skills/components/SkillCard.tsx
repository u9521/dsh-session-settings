import type { SkillItem, TranslateFn } from '../../types/index.ts'
import { getSkillSourceMeta } from '../../utils/index.ts'
import {
  Badge,
  Button,
  IconSkill,
  ListRow,
  Switch,
  type BadgeVariant,
} from '../../ui/index.ts'

export interface SkillCardProps {
  skill: SkillItem
  isModelDisabled: boolean
  isUserDisabled: boolean
  showStatusBadges?: boolean
  isReadonly?: boolean
  isSessionContext?: boolean
  onToggleModelDisabled?: (name: string, nextDisabled: boolean) => void
  onClick: () => void
  t: TranslateFn
}

export function skillSourceBadgeVariant(sourceClass: string): BadgeVariant {
  switch (sourceClass) {
    case 'source-project':
      return 'info'
    case 'source-user':
      return 'success'
    case 'source-bundled':
      return 'neutral'
    case 'source-runtime':
      return 'warn'
    default:
      return 'outline'
  }
}

export function SkillCard({
  skill,
  isModelDisabled,
  isUserDisabled,
  showStatusBadges = false,
  isReadonly = false,
  isSessionContext = false,
  onToggleModelDisabled,
  onClick,
  t,
}: SkillCardProps) {
  const isRuntime = Boolean(skill.isRuntime)
  const { sourceClass, sourceLabel } = getSkillSourceMeta(skill, t)
  const canToggle = !isReadonly && (!isRuntime || isSessionContext)

  const showModelDisabledBadge =
    isModelDisabled && (showStatusBadges || !isRuntime)
  const showUserDisabledBadge =
    isUserDisabled && (showStatusBadges || !isRuntime)

  return (
    <ListRow
      interactive
      muted={isModelDisabled}
      onToggle={onClick}
      leading={
        <span className="dsh-ss-skill-icon-box" aria-hidden="true">
          <IconSkill size={15} />
        </span>
      }
      title={<span className="dsh-ss-mono">{skill.name}</span>}
      badge={
        <>
          <Badge variant={skillSourceBadgeVariant(sourceClass)}>
            {sourceLabel}
          </Badge>
          {showModelDisabledBadge ? (
            <Badge variant="danger">
              {t('sessionSettings.skills.modelInvocableDisabled')}
            </Badge>
          ) : null}
          {showUserDisabledBadge ? (
            <Badge variant="warn">
              {t('sessionSettings.skills.userInvocableDisabled')}
            </Badge>
          ) : null}
        </>
      }
      secondary={skill.description || undefined}
      actions={
        <>
          <Button
            variant="ghost"
            size="sm"
            onClick={(event) => {
              event.stopPropagation()
              onClick()
            }}
          >
            {t('sessionSettings.skills.detailBtn')}
          </Button>
          {onToggleModelDisabled ? (
            <Switch
              checked={!isModelDisabled}
              disabled={!canToggle}
              label={`${skill.name}: ${t('sessionSettings.skills.modelInvocableTitle')}`}
              title={
                isRuntime && !isSessionContext
                  ? t('sessionSettings.skills.runtimeNotice')
                  : isModelDisabled
                    ? t('sessionSettings.skills.modelInvocableDisabled')
                    : t('sessionSettings.skills.modelInvocableEnabled')
              }
              onChange={(checked) => {
                onToggleModelDisabled(skill.name, !checked)
              }}
              stopPropagation
            />
          ) : null}
        </>
      }
    />
  )
}
