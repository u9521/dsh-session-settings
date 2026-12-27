import {
  Fragment,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'
import { StateDot } from './Badge.tsx'

export interface SummaryItem {
  label?: ReactNode
  value: ReactNode
}

export interface SummaryStripProps {
  items: readonly SummaryItem[]
  actions?: ReactNode
  ariaLabel?: string
  className?: string
}

/**
 * Compact page header strip with `·`-separated tabular-nums metrics on the
 * left and optional action buttons on the right.
 */
export function SummaryStrip({
  items,
  actions,
  ariaLabel,
  className,
}: SummaryStripProps) {
  const classes = ['dsh-ss-summary-bar', className].filter(Boolean).join(' ')
  return (
    <div className={classes} aria-label={ariaLabel}>
      <div className="dsh-ss-summary-strip">
        {items.map((item, idx) => (
          <Fragment key={idx}>
            {idx > 0 ? (
              <span className="dsh-ss-summary-sep" aria-hidden="true">
                ·
              </span>
            ) : null}
            <span className="dsh-ss-summary-item">
              {item.label !== undefined &&
              item.label !== null &&
              item.label !== '' ? (
                <span>{item.label}</span>
              ) : null}
              <strong>{item.value}</strong>
            </span>
          </Fragment>
        ))}
      </div>
      {actions !== undefined && actions !== null ? (
        <div className="dsh-ss-summary-actions">{actions}</div>
      ) : null}
    </div>
  )
}

export interface SectionHeaderProps {
  title: ReactNode
  titleId?: string
  description?: ReactNode
  actions?: ReactNode
  className?: string
}

/**
 * Section heading row (14px / 20px / 500) with optional description and
 * right-aligned actions.
 */
export function SectionHeader({
  title,
  titleId,
  description,
  actions,
  className,
}: SectionHeaderProps) {
  const classes = ['dsh-ss-section-head', className].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      <div className="dsh-ss-section-heading">
        <h3 className="dsh-ss-section-title" id={titleId}>
          {title}
        </h3>
        {description !== undefined &&
        description !== null &&
        description !== '' ? (
          <p className="dsh-ss-section-desc">{description}</p>
        ) : null}
      </div>
      {actions !== undefined && actions !== null ? (
        <div className="dsh-ss-section-actions">{actions}</div>
      ) : null}
    </div>
  )
}

export interface ChangeBarProps {
  visible: boolean
  regionLabel: string
  summaryText: ReactNode
  hasWarning?: boolean
  actions: ReactNode
  className?: string
}

/**
 * Inline unsaved-changes strip rendered only while dirty.
 */
export function ChangeBar({
  visible,
  regionLabel,
  summaryText,
  hasWarning = false,
  actions,
  className,
}: ChangeBarProps) {
  if (!visible) return null
  const classes = ['dsh-ss-change-bar', className].filter(Boolean).join(' ')
  return (
    <div className={classes} role="region" aria-label={regionLabel}>
      <div className="dsh-ss-change-left">
        <StateDot variant={hasWarning ? 'danger' : 'warn'} />
        <span className="dsh-ss-change-text">{summaryText}</span>
      </div>
      <div className="dsh-ss-change-actions">{actions}</div>
    </div>
  )
}

export interface SkeletonListProps {
  rows?: number
  ariaLabel: string
  className?: string
}

export function SkeletonList({
  rows = 4,
  ariaLabel,
  className,
}: SkeletonListProps) {
  const classes = ['dsh-ss-list-shell', className].filter(Boolean).join(' ')
  return (
    <div className={classes} aria-busy="true" aria-label={ariaLabel}>
      {Array.from({ length: Math.max(1, rows) }, (_, index) => {
        const short = index % 2 === 1
        return (
          <div key={index} className="dsh-ss-skeleton-row">
            <span className="dsh-ss-skeleton-fill dsh-ss-sk-icon" />
            <div className="dsh-ss-sk-main">
              <div className="dsh-ss-sk-line">
                <span
                  className={
                    short
                      ? 'dsh-ss-skeleton-fill dsh-ss-sk-title dsh-ss-sk-title--short'
                      : 'dsh-ss-skeleton-fill dsh-ss-sk-title'
                  }
                />
                <span className="dsh-ss-skeleton-fill dsh-ss-sk-badge" />
              </div>
              <span className="dsh-ss-skeleton-fill dsh-ss-sk-meta" />
            </div>
            <span className="dsh-ss-skeleton-fill dsh-ss-sk-action" />
          </div>
        )
      })}
    </div>
  )
}

export type PageShellMode = 'embedded' | 'conversation-view' | 'modal'

export interface PageShellProps {
  mode?: PageShellMode
  ariaLabel?: string
  className?: string
  style?: CSSProperties
  rootRef?: RefObject<HTMLDivElement | null>
  children: ReactNode
}

/**
 * Root layout wrapper distinguishing `embedded` (plugin settings tab),
 * `conversation-view` (full-height view with the composer seat and its
 * adjacent status bars hidden via DSH 0.4.0 official `data-*` attributes),
 * and `modal` (full-height content inside a flush Modal).
 */
export function PageShell({
  mode = 'embedded',
  ariaLabel,
  className,
  style,
  rootRef,
  children,
}: PageShellProps) {
  const classes = ['dsh-ss-root', `dsh-ss-page--${mode}`, className]
    .filter(Boolean)
    .join(' ')
  return (
    <div ref={rootRef} className={classes} aria-label={ariaLabel} style={style}>
      {children}
    </div>
  )
}

export const layoutShellStyles = `
.dsh-ss-page--embedded {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  min-width: 0;
  background: transparent;
}

/* Hide the composer seat (input bar + dock/status bars above it) while
   session settings owns conversation.view, so the view fills 100% height. */
[data-conversation-content] [data-conversation-scroll]:has(.dsh-ss-page--conversation-view) {
  overflow: hidden;
  margin-right: 0;
  scrollbar-gutter: auto;
}

[data-conversation-content] [data-conversation-scroll]:has(.dsh-ss-page--conversation-view) > [data-composer-seat] {
  display: none;
}

[data-conversation-content] [data-conversation-scroll]:has(.dsh-ss-page--conversation-view) :not([data-slot]):has(> [data-slot='conversation.view'] .dsh-ss-page--conversation-view) {
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.dsh-ss-page--conversation-view {
  isolation: isolate;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-page--modal {
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-ss-summary-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}

.dsh-ss-summary-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-summary-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-ss-summary-item strong {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}

.dsh-ss-summary-sep {
  color: var(--dsw-alias-border-l4);
  user-select: none;
}

.dsh-ss-summary-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px 16px;
}

.dsh-ss-section-heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 240px;
  min-width: 0;
}

.dsh-ss-section-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-section-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-section-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-change-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-height: 40px;
  padding: 6px 12px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-ss-change-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 200px;
  min-width: 0;
}

.dsh-ss-change-text {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-change-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-skeleton-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 10px 14px;
}

.dsh-ss-skeleton-row + .dsh-ss-skeleton-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-skeleton-fill {
  display: block;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-skeleton);
  animation: dsh-ss-skeleton-pulse 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;
}

@keyframes dsh-ss-skeleton-pulse {
  0% { opacity: 1; }
  40% { opacity: 0.55; }
  80%, 100% { opacity: 1; }
}

.dsh-ss-sk-icon { width: 28px; height: 28px; border-radius: var(--dsw-radius-sm); flex: none; }
.dsh-ss-sk-main { display: flex; flex-direction: column; gap: 6px; flex: 1 1 auto; min-width: 0; }
.dsh-ss-sk-line { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-ss-sk-title { width: 42%; height: 14px; }
.dsh-ss-sk-title--short { width: 28%; }
.dsh-ss-sk-badge { width: 48px; height: 18px; border-radius: 999px; corner-shape: round; flex: none; }
.dsh-ss-sk-meta { width: 160px; max-width: 75%; height: 12px; }
.dsh-ss-sk-action { width: 44px; height: 20px; border-radius: 999px; corner-shape: round; flex: none; }

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-skeleton-fill {
    animation: none;
  }
}
`
