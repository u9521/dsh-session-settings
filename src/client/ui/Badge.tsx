import type { HTMLAttributes, ReactNode } from 'react'

export type BadgeVariant =
  'neutral' | 'outline' | 'info' | 'warn' | 'danger' | 'success'

export type StateDotVariant =
  'active' | 'warn' | 'success' | 'danger' | 'neutral'

export interface StateDotProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: StateDotVariant
}

export function StateDot({
  variant = 'active',
  className,
  ...rest
}: StateDotProps) {
  const classes = ['dsh-ss-dot', `dsh-ss-dot--${variant}`, className]
    .filter(Boolean)
    .join(' ')
  return <span className={classes} aria-hidden="true" {...rest} />
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: StateDotVariant
  children: ReactNode
}

export function Badge({
  variant = 'neutral',
  dot,
  className,
  children,
  ...rest
}: BadgeProps) {
  const classes = ['dsh-ss-badge', `dsh-ss-badge--${variant}`, className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={classes} {...rest}>
      {dot !== undefined ? <StateDot variant={dot} /> : null}
      {children}
    </span>
  )
}

export const badgeStyles = `
.dsh-ss-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border-radius: 999px;
  corner-shape: round;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dsh-ss-badge--neutral {
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-badge--outline {
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-badge--info {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-badge--warn {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}

.dsh-ss-badge--danger {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-badge--success {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 65%, var(--dsw-alias-label-primary));
}

.dsh-ss-dot {
  display: inline-block;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  corner-shape: round;
}

.dsh-ss-dot--active {
  background: var(--dsw-alias-state-business-primary);
  animation: dsh-ss-pulse 1.8s var(--ds-ease-in-out) infinite;
}

.dsh-ss-dot--warn {
  background: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-dot--success {
  background: var(--dsw-alias-state-success-primary);
}

.dsh-ss-dot--danger {
  background: var(--dsw-alias-state-error-primary);
}

.dsh-ss-dot--neutral {
  background: var(--dsw-alias-border-l4);
}

@keyframes dsh-ss-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-dot--active {
    animation: none;
  }
}
`
