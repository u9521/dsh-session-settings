import type {
  HTMLAttributes,
  MouseEvent as ReactMouseEvent,
  ReactNode,
} from 'react'

const INTERACTIVE_TARGET_SELECTOR =
  'input, button, a, label, select, textarea, [role="button"], [role="switch"], [role="checkbox"], [role="link"]'

/**
 * Returns true when a row click originated on an interactive descendant or
 * while text is selected, preventing accidental row toggles.
 */
export function isInteractiveRowClick(
  event: Pick<MouseEvent | ReactMouseEvent, 'target'>,
): boolean {
  if (
    event.target instanceof Element &&
    event.target.closest(INTERACTIVE_TARGET_SELECTOR) !== null
  ) {
    return true
  }
  if (typeof window !== 'undefined') {
    const selection = window.getSelection()?.toString() ?? ''
    if (selection.length > 0) return true
  }
  return false
}

export interface ListShellProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

/**
 * Unified rounded list container with hairline 0.5px border matching
 * DSH Session Manager / Cust Search list shells.
 */
export function ListShell({ className, children, ...rest }: ListShellProps) {
  const classes = ['dsh-ss-list-shell', className].filter(Boolean).join(' ')
  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  )
}

export interface ListHeaderProps extends HTMLAttributes<HTMLDivElement> {
  leading?: ReactNode
  trailing?: ReactNode
  children?: ReactNode
}

/**
 * 32px list header band using `--dsw-alias-bg-layer-1`.
 */
export function ListHeader({
  leading,
  trailing,
  className,
  children,
  ...rest
}: ListHeaderProps) {
  const classes = ['dsh-ss-list-header', className].filter(Boolean).join(' ')
  return (
    <div className={classes} {...rest}>
      {leading !== undefined || trailing !== undefined ? (
        <>
          <div className="dsh-ss-list-header-main">{leading ?? children}</div>
          {trailing !== undefined ? (
            <div className="dsh-ss-list-header-end">{trailing}</div>
          ) : null}
        </>
      ) : (
        children
      )}
    </div>
  )
}

export interface ListRowProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'onToggle'
> {
  leading?: ReactNode
  title?: ReactNode
  badge?: ReactNode
  meta?: ReactNode
  secondary?: ReactNode
  actions?: ReactNode
  footer?: ReactNode
  selected?: boolean
  disabled?: boolean
  muted?: boolean
  interactive?: boolean
  onToggle?: () => void
  children?: ReactNode
}

/**
 * Standard hairline-divided list row with left/right layout and secondary slot.
 * Accepts either structured slots (`leading`, `title`, `meta`, `secondary`,
 * `actions`) or arbitrary `children`.
 */
export function ListRow({
  leading,
  title,
  badge,
  meta,
  secondary,
  actions,
  footer,
  selected = false,
  disabled = false,
  muted = false,
  interactive,
  onToggle,
  onClick,
  className,
  children,
  ...rest
}: ListRowProps) {
  const isInteractive =
    interactive ?? (onToggle !== undefined || onClick !== undefined)
  const hasSlots =
    leading !== undefined ||
    title !== undefined ||
    badge !== undefined ||
    meta !== undefined ||
    secondary !== undefined ||
    actions !== undefined
  const hasFooter = footer !== undefined && footer !== null

  const classes = [
    'dsh-ss-list-row',
    isInteractive && !disabled ? 'dsh-ss-list-row--interactive' : undefined,
    muted ? 'dsh-ss-list-row--muted' : undefined,
    hasFooter ? 'dsh-ss-list-row--with-footer' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const slotContent = (
    <>
      {leading !== undefined && leading !== null ? (
        <div className="dsh-ss-list-row-leading">{leading}</div>
      ) : null}
      <div className="dsh-ss-list-row-main">
        {title !== undefined || badge !== undefined ? (
          <div className="dsh-ss-list-row-title-line">
            {title !== undefined && title !== null ? (
              <span className="dsh-ss-list-row-title">{title}</span>
            ) : null}
            {badge}
          </div>
        ) : null}
        {meta !== undefined && meta !== null && meta !== '' ? (
          <div className="dsh-ss-list-row-meta">{meta}</div>
        ) : null}
        {secondary !== undefined && secondary !== null ? (
          <div className="dsh-ss-list-row-secondary">{secondary}</div>
        ) : null}
        {children}
      </div>
      {actions !== undefined && actions !== null ? (
        <div className="dsh-ss-list-row-actions">{actions}</div>
      ) : null}
    </>
  )

  return (
    <div
      className={classes}
      data-selected={selected ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      onClick={(event) => {
        onClick?.(event)
        if (disabled || onToggle === undefined) return
        if (isInteractiveRowClick(event)) return
        onToggle()
      }}
      {...rest}
    >
      {hasSlots ? (
        hasFooter ? (
          <>
            <div className="dsh-ss-list-row-top">{slotContent}</div>
            <div className="dsh-ss-list-row-footer">{footer}</div>
          </>
        ) : (
          slotContent
        )
      ) : (
        children
      )}
    </div>
  )
}

export const listShellStyles = `
.dsh-ss-list-shell {
  width: 100%;
  min-width: 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  padding: 0 14px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-list-header-main {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1 1 auto;
}

.dsh-ss-list-header-end {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
  white-space: nowrap;
}

.dsh-ss-list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 10px 14px;
  min-width: 0;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-list-row--with-footer {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

.dsh-ss-list-row-top {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-list-row-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  align-self: stretch;
  min-width: 0;
}

.dsh-ss-list-row + .dsh-ss-list-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-list-row--interactive {
  cursor: pointer;
}

.dsh-ss-list-row[data-selected='true'] {
  background: var(--dsw-alias-bg-multi-select);
}

.dsh-ss-list-row[data-disabled='true'] {
  opacity: 0.55;
  cursor: default;
}

.dsh-ss-list-row--muted .dsh-ss-list-row-title {
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  .dsh-ss-list-row--interactive:not([data-selected='true']):hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-ss-list-row-leading {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-list-row-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 0%;
  min-width: 0;
}

.dsh-ss-list-row-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-list-row-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-ss-list-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  min-width: 0;
}

.dsh-ss-list-row-secondary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  min-width: 0;
}

.dsh-ss-list-row-actions {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex: none;
  white-space: nowrap;
}

@container session-settings (max-width: 560px) {
  .dsh-ss-list-row {
    flex-wrap: wrap;
    padding: 10px 12px;
  }
  .dsh-ss-list-row-top {
    flex-wrap: wrap;
  }
  .dsh-ss-list-row-actions {
    flex: 1 0 100%;
    justify-content: flex-end;
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-list-row {
    transition: none;
  }
}
`
