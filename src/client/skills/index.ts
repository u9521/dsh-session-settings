export {
  SkillCard,
  skillSourceBadgeVariant,
  type SkillCardProps,
} from './components/SkillCard.tsx'
export {
  SkillDetailModal,
  type SkillDetailModalProps,
} from './components/SkillDetailModal.tsx'

/**
 * Co-located stylesheet for `src/client/skills/`.
 */
export const SKILLS_STYLES = `
.dsh-ss-skill-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

.dsh-ss-skill-modal-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dsh-ss-skill-modal-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-ss-skill-meta-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-skill-meta-desc {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-skill-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 6px;
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-skill-meta-label {
  color: var(--dsw-alias-label-tertiary);
  font-weight: 500;
  flex: none;
}

.dsh-ss-skill-meta-value {
  color: var(--dsw-alias-label-secondary);
  min-width: 0;
  word-break: break-word;
}

.dsh-ss-skill-meta-path {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-all;
}

.dsh-ss-skill-loading {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-skill-pre {
  margin: 0;
  padding: 14px;
  max-height: 360px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 19px;
  white-space: pre-wrap;
  word-break: break-word;
}
`
