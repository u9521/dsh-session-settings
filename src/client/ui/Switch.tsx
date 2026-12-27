export interface SwitchProps {
  checked: boolean
  onChange: (next: boolean) => void
  /** Localized accessible name for the switch control. */
  label: string
  disabled?: boolean
  title?: string
  id?: string
  stopPropagation?: boolean
  className?: string
}

/**
 * Two-state toggle styled after DSH's native Switch primitive (36×20px).
 */
export function Switch({
  checked,
  onChange,
  label,
  disabled = false,
  title,
  id,
  stopPropagation = true,
  className,
}: SwitchProps) {
  const classes = ['dsh-ss-switch', className].filter(Boolean).join(' ')
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={title}
      disabled={disabled}
      className={classes}
      onClick={(event) => {
        if (stopPropagation) event.stopPropagation()
        if (!disabled) onChange(!checked)
      }}
    >
      <span className="dsh-ss-switch-thumb" aria-hidden="true" />
    </button>
  )
}

export const switchStyles = `
.dsh-ss-switch {
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}

.dsh-ss-switch:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.dsh-ss-switch:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-ss-switch-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-switch[aria-checked='false'] .dsh-ss-switch-thumb {
  background: var(--dsw-alias-switch-thumb);
}

.dsh-ss-switch[aria-checked='true'] .dsh-ss-switch-thumb {
  transform: translateX(16px);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-switch,
  .dsh-ss-switch-thumb {
    transition: none;
  }
}
`
