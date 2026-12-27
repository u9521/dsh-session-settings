import { useLayoutEffect, useRef } from 'react'
import { IconCheck } from './Icons.tsx'

export interface CheckboxProps {
  checked: boolean
  indeterminate?: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
  ariaLabel: string
  id?: string
  /** Stop click propagation so a checkbox inside a clickable row does not trigger the row. */
  stopPropagation?: boolean
  className?: string
}

/**
 * Accessible 16×16px checkbox supporting the indeterminate state.
 * The native input owns state, keyboard handling, and focus ring.
 */
export function Checkbox({
  checked,
  indeterminate = false,
  disabled = false,
  onChange,
  ariaLabel,
  id,
  stopPropagation = false,
  className,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)

  useLayoutEffect(() => {
    if (inputRef.current !== null) {
      inputRef.current.indeterminate = Boolean(indeterminate)
    }
  }, [indeterminate])

  const wrapClasses = ['dsh-ss-checkbox-wrap', className]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      className={wrapClasses}
      onClick={stopPropagation ? (event) => event.stopPropagation() : undefined}
    >
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        className="dsh-ss-checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-checked={indeterminate ? 'mixed' : undefined}
        onChange={(event) => {
          onChange(event.target.checked)
        }}
        onClick={
          stopPropagation ? (event) => event.stopPropagation() : undefined
        }
      />
      <span className="dsh-ss-checkbox-mark" aria-hidden="true">
        <IconCheck size={12} strokeWidth={1.8} />
      </span>
      <span className="dsh-ss-checkbox-dash" aria-hidden="true" />
    </span>
  )
}

export const checkboxStyles = `
.dsh-ss-checkbox-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 16px;
  height: 16px;
}

.dsh-ss-checkbox {
  appearance: none;
  width: 16px;
  height: 16px;
  margin: 0;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  cursor: pointer;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-checkbox:checked,
.dsh-ss-checkbox:indeterminate {
  border-color: var(--dsw-alias-button-primary-fill);
  background: var(--dsw-alias-button-primary-fill);
}

.dsh-ss-checkbox:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dsh-ss-checkbox:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-ss-checkbox-mark,
.dsh-ss-checkbox-dash {
  position: absolute;
  inset: 0;
  margin: auto;
  pointer-events: none;
  visibility: hidden;
  color: var(--dsw-alias-label-primary-foreground);
}

.dsh-ss-checkbox-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
}

.dsh-ss-checkbox-dash {
  width: 8px;
  height: 1.5px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
}

.dsh-ss-checkbox:checked:not(:indeterminate) + .dsh-ss-checkbox-mark {
  visibility: visible;
}

.dsh-ss-checkbox:indeterminate ~ .dsh-ss-checkbox-dash {
  visibility: visible;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-checkbox {
    transition: none;
  }
}
`
