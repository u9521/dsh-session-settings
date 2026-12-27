import type { ReactNode } from 'react'

export interface EmptyStateProps {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  extra?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  extra,
  action,
  className,
}: EmptyStateProps) {
  const classes = ['dsh-ss-empty', className].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      {icon !== undefined && icon !== null ? (
        <span className="dsh-ss-empty-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <p className="dsh-ss-empty-title">{title}</p>
      {description !== undefined &&
      description !== null &&
      description !== '' ? (
        <p className="dsh-ss-empty-desc">{description}</p>
      ) : null}
      {extra !== undefined && extra !== null ? (
        <div className="dsh-ss-empty-extra">{extra}</div>
      ) : null}
      {action !== undefined && action !== null ? (
        <div className="dsh-ss-empty-action">{action}</div>
      ) : null}
    </div>
  )
}

export const emptyStateStyles = `
.dsh-ss-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px 16px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  text-align: center;
}

.dsh-ss-empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-empty-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-empty-desc {
  margin: 0;
  max-width: 460px;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-empty-extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 4px;
  max-width: 560px;
}

.dsh-ss-empty-action {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}
`
