import type {
  SessionSettingsConfig,
  SessionSkillsConfig,
  SessionSkillsMode,
  SkillItem,
  SkillPolicyFailure,
  TranslateFn,
} from '../../types/index.ts'
import { SkillCard } from '../../skills/components/SkillCard.tsx'
import { isSourceReadonly, sourceModeFor } from '../../utils/config.ts'
import {
  Badge,
  Banner,
  Button,
  EmptyState,
  IconRefresh,
  IconSkill,
  ListShell,
  SearchInput,
  SectionHeader,
} from '../../ui/index.ts'
import { ScopeSourceTabs } from './ScopeSourceTabs.tsx'

export interface SessionSkillsSectionProps {
  scope?: 'session' | 'workspace' | 'global'
  skillsConfig: SessionSkillsConfig
  availableSkills: SkillItem[]
  currentWorkspaceId?: string
  workspaceSettings?: SessionSettingsConfig
  globalConfig: SessionSettingsConfig
  skillsSearch: string
  refreshingSkills: boolean
  effectiveDisabledModelSet: Set<string>
  effectiveDisabledUserSet: Set<string>
  /** Policy entries the registry refused for the active session. */
  policyFailures?: SkillPolicyFailure[]
  onSkillsModeChange: (mode: SessionSkillsMode) => void
  onSkillsSearchChange: (value: string) => void
  onRefreshSkills: () => void
  onOpenSessionSkillModal: (skill: SkillItem, isReadonly?: boolean) => void
  onToggleSkillModelDisabled?: (name: string, nextDisabled: boolean) => void
  t: TranslateFn
}

export function SessionSkillsSection({
  scope = 'session',
  skillsConfig,
  availableSkills,
  currentWorkspaceId,
  skillsSearch,
  refreshingSkills,
  effectiveDisabledModelSet,
  effectiveDisabledUserSet,
  policyFailures = [],
  onSkillsModeChange,
  onSkillsSearchChange,
  onRefreshSkills,
  onOpenSessionSkillModal,
  onToggleSkillModelDisabled,
  t,
}: SessionSkillsSectionProps) {
  const activeSourceMode = sourceModeFor(
    scope,
    skillsConfig,
    Boolean(currentWorkspaceId),
  )
  const isReadonly = isSourceReadonly(scope, activeSourceMode)

  const query = skillsSearch.trim().toLowerCase()
  const filteredSkills = query
    ? availableSkills.filter(
        (skill) =>
          skill.name.toLowerCase().includes(query) ||
          (skill.description || '').toLowerCase().includes(query),
      )
    : availableSkills

  return (
    <div className="dsh-ss-section-stack">
      <ScopeSourceTabs
        scope={scope}
        activeSourceMode={activeSourceMode}
        hasWorkspace={Boolean(currentWorkspaceId)}
        onSelectMode={onSkillsModeChange}
        baseId="dsh-ss-skills-src"
        t={t}
      />

      <SectionHeader
        title={t('sessionSettings.section.skillsTitle')}
        actions={
          availableSkills.length > 0 ? (
            <Badge variant="neutral">
              <span className="dsh-ss-num">
                {query
                  ? t('sessionSettings.skills.matchedCount', {
                      matched: filteredSkills.length,
                      total: availableSkills.length,
                    })
                  : `${availableSkills.filter((s) => !effectiveDisabledModelSet.has(s.name)).length} / ${availableSkills.length}`}
              </span>
            </Badge>
          ) : undefined
        }
      />

      {policyFailures.length > 0 ? (
        <Banner
          tone="warn"
          role="alert"
          title={t('sessionSettings.skills.policyFailuresTitle')}
        >
          <ul className="dsh-ss-banner-list">
            {policyFailures.map((failure) => (
              <li key={failure.name}>
                <code className="dsh-ss-mono">{failure.name}</code>
                {`: ${failure.reason}`}
              </li>
            ))}
          </ul>
        </Banner>
      ) : null}

      {availableSkills.length === 0 ? (
        <EmptyState
          icon={<IconSkill size={16} />}
          title={t('sessionSettings.section.skillsTitle')}
          description={t('sessionSettings.skills.empty')}
          action={
            <Button
              variant="secondary"
              size="sm"
              loading={refreshingSkills}
              icon={<IconRefresh size={13} />}
              onClick={onRefreshSkills}
            >
              {t('sessionSettings.skills.refresh')}
            </Button>
          }
        />
      ) : (
        <>
          <div className="dsh-ss-toolbar">
            <SearchInput
              value={skillsSearch}
              onChange={onSkillsSearchChange}
              placeholder={t('sessionSettings.skills.searchPlaceholder')}
              clearLabel={t('common.clear')}
              size="sm"
              wrapperClassName="dsh-ss-toolbar-search"
            />
            <div className="dsh-ss-toolbar-actions">
              <Button
                variant="secondary"
                size="sm"
                loading={refreshingSkills}
                icon={<IconRefresh size={13} />}
                onClick={onRefreshSkills}
              >
                {refreshingSkills
                  ? t('sessionSettings.skills.refreshing')
                  : t('sessionSettings.skills.refresh')}
              </Button>
            </div>
          </div>

          {filteredSkills.length === 0 ? (
            <EmptyState
              icon={<IconSkill size={16} />}
              title={t('sessionSettings.skills.noMatch')}
            />
          ) : (
            <ListShell>
              {filteredSkills.map((skill) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  isModelDisabled={effectiveDisabledModelSet.has(skill.name)}
                  isUserDisabled={effectiveDisabledUserSet.has(skill.name)}
                  showStatusBadges
                  isReadonly={isReadonly}
                  isSessionContext={scope === 'session'}
                  onToggleModelDisabled={onToggleSkillModelDisabled}
                  onClick={() => onOpenSessionSkillModal(skill, isReadonly)}
                  t={t}
                />
              ))}
            </ListShell>
          )}
        </>
      )}
    </div>
  )
}
