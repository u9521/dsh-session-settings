import type { ReactNode } from 'react'
import {
  IconCheckCircle,
  IconErrorCircle,
  IconInfo,
  IconWarning,
} from './Icons.tsx'

export type BannerTone = 'info' | 'warn' | 'error' | 'success'

export interface BannerProps {
  tone?: BannerTone
  icon?: ReactNode
  title?: ReactNode
  description?: ReactNode
  children?: ReactNode
  actions?: ReactNode
  role?: 'status' | 'alert'
  className?: string
}

function defaultBannerIcon(tone: BannerTone): ReactNode {
  switch (tone) {
    case 'warn':
      return <IconWarning size={16} />
    case 'error':
      return <IconErrorCircle size={16} />
    case 'success':
      return <IconCheckCircle size={16} />
    case 'info':
    default:
      return <IconInfo size={16} />
  }
}

export function Banner({
  tone = 'info',
  icon,
  title,
  description,
  children,
  actions,
  role,
  className,
}: BannerProps) {
  const computedRole = role ?? (tone === 'error' ? 'alert' : 'status')
  const body = description ?? children
  const hasTitle = title !== undefined && title !== null && title !== ''
  const hasBody = body !== undefined && body !== null && body !== ''
  const multiline = hasTitle && hasBody
  const classes = [
    'dsh-ss-banner',
    `dsh-ss-banner--${tone}`,
    multiline ? 'dsh-ss-banner--multiline' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} role={computedRole}>
      <span className="dsh-ss-banner-icon" aria-hidden="true">
        {icon ?? defaultBannerIcon(tone)}
      </span>
      <div className="dsh-ss-banner-body">
        {hasTitle ? <p className="dsh-ss-banner-title">{title}</p> : null}
        {hasBody ? <div className="dsh-ss-banner-desc">{body}</div> : null}
      </div>
      {actions !== undefined && actions !== null ? (
        <div className="dsh-ss-banner-actions">{actions}</div>
      ) : null}
    </div>
  )
}

export const bannerStyles = `
.dsh-ss-banner {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px 10px;
  max-width: 100%;
  padding: 10px 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-banner--multiline {
  align-items: flex-start;
}

.dsh-ss-banner-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin-top: 0;
}

.dsh-ss-banner--multiline .dsh-ss-banner-icon {
  margin-top: 2px;
}

.dsh-ss-banner-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 auto;
  min-width: 0;
}

.dsh-ss-banner-title {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-banner-desc {
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}

.dsh-ss-banner-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
  align-self: center;
}

.dsh-ss-banner--info {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, transparent);
}

.dsh-ss-banner--info .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-banner--warn {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
}

.dsh-ss-banner--warn .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-banner--warn .dsh-ss-banner-title {
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}

.dsh-ss-banner--error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  background: var(--dsw-alias-interactive-bg-hover-danger);
}

.dsh-ss-banner--error .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-banner--success {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, transparent);
}

.dsh-ss-banner--success .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-success-primary);
}
`
