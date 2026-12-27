import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { IconLoading } from './Icons.tsx'

export type ButtonVariant =
  'primary' | 'secondary' | 'ghost' | 'danger' | 'danger-outline'

export type ButtonSize = 'sm' | 'md'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  loading?: boolean
  iconOnly?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'secondary',
      size = 'md',
      icon,
      loading = false,
      iconOnly = false,
      disabled,
      type = 'button',
      className,
      children,
      onClick,
      'aria-disabled': ariaDisabled,
      ...rest
    },
    ref,
  ) {
    const isDisabled = Boolean(disabled || loading)
    const classes = [
      'dsh-ss-btn',
      `dsh-ss-btn--${size}`,
      `dsh-ss-btn--${variant}`,
      iconOnly ? 'dsh-ss-btn--icon-only' : undefined,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const renderedIcon = loading ? (
      <IconLoading size={size === 'sm' ? 14 : 15} />
    ) : (
      icon
    )

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        aria-disabled={ariaDisabled ?? (isDisabled ? true : undefined)}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault()
            return
          }
          onClick?.(event)
        }}
        {...rest}
      >
        {renderedIcon !== undefined && renderedIcon !== null ? (
          <span className="dsh-ss-btn-icon" aria-hidden="true">
            {renderedIcon}
          </span>
        ) : null}
        {iconOnly ? null : children}
      </button>
    )
  },
)

export interface IconButtonProps extends Omit<
  ButtonProps,
  'iconOnly' | 'aria-label'
> {
  'aria-label': string
  danger?: boolean
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { danger = false, variant, size = 'sm', icon, children, ...rest },
    ref,
  ) {
    return (
      <Button
        ref={ref}
        size={size}
        variant={variant ?? (danger ? 'danger-outline' : 'ghost')}
        iconOnly
        icon={icon ?? children}
        {...rest}
      />
    )
  },
)

export const buttonStyles = `
.dsh-ss-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    box-shadow var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-btn--sm {
  height: 28px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-btn--md {
  height: 32px;
  padding: 0 14px;
  border-radius: var(--dsw-radius-md);
  font-size: 13px;
  line-height: 20px;
}

.dsh-ss-btn--icon-only {
  padding: 0;
  flex: none;
}

.dsh-ss-btn--icon-only.dsh-ss-btn--sm {
  width: 28px;
  height: 28px;
}

.dsh-ss-btn--icon-only.dsh-ss-btn--md {
  width: 32px;
  height: 32px;
}

.dsh-ss-btn--primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

@media (hover: hover) {
  .dsh-ss-btn--primary:hover:not(:disabled) {
    background: var(--dsw-alias-button-primary-hover);
  }
}

.dsh-ss-btn--secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
}

@media (hover: hover) {
  .dsh-ss-btn--secondary:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-ss-btn--secondary:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-ss-btn--ghost {
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  .dsh-ss-btn--ghost:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-btn--ghost:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-ss-btn--danger {
  background: var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-label-primary-foreground);
}

@media (hover: hover) {
  .dsh-ss-btn--danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 88%, var(--dsw-alias-label-primary));
  }
}

.dsh-ss-btn--danger-outline {
  background: transparent;
  color: var(--dsw-alias-state-error-primary);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dsw-alias-state-error-primary) 36%, transparent);
}

.dsh-ss-btn--danger-outline.dsh-ss-btn--icon-only {
  box-shadow: none;
}

@media (hover: hover) {
  .dsh-ss-btn--danger-outline:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
  }
}

.dsh-ss-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dsh-ss-btn:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-btn {
    transition: none;
  }
}
`
