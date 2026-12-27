import {
  forwardRef,
  useRef,
  type InputHTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { Button, IconButton } from './Button.tsx'
import { IconChevronDown, IconClose, IconPlus, IconSearch } from './Icons.tsx'

export type ControlSize = 'sm' | 'md'

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size'
> {
  size?: ControlSize
  invalid?: boolean
  mono?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', invalid = false, mono = false, className, ...rest },
  ref,
) {
  const classes = [
    'dsh-ss-input',
    size === 'sm' ? 'dsh-ss-input--sm' : undefined,
    invalid ? 'dsh-ss-input--invalid' : undefined,
    mono ? 'dsh-ss-mono' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <input
      ref={ref}
      className={classes}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  )
})

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
  mono?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { invalid = false, mono = false, className, ...rest },
    ref,
  ) {
    const classes = [
      'dsh-ss-textarea',
      invalid ? 'dsh-ss-input--invalid' : undefined,
      mono ? 'dsh-ss-mono' : undefined,
      className,
    ]
      .filter(Boolean)
      .join(' ')
    return (
      <textarea
        ref={ref}
        className={classes}
        aria-invalid={invalid || undefined}
        {...rest}
      />
    )
  },
)

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'size'
> {
  size?: ControlSize
  invalid?: boolean
  wrapperClassName?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      size = 'md',
      invalid = false,
      wrapperClassName,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const wrapperClasses = [
      'dsh-ss-select-wrap',
      size === 'sm' ? 'dsh-ss-select-wrap--sm' : undefined,
      wrapperClassName,
    ]
      .filter(Boolean)
      .join(' ')
    const selectClasses = [
      'dsh-ss-select',
      size === 'sm' ? 'dsh-ss-select--sm' : undefined,
      invalid ? 'dsh-ss-input--invalid' : undefined,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <span className={wrapperClasses}>
        <select
          ref={ref}
          className={selectClasses}
          aria-invalid={invalid || undefined}
          {...rest}
        >
          {children}
        </select>
        <span className="dsh-ss-select-chevron" aria-hidden="true">
          <IconChevronDown size={14} />
        </span>
      </span>
    )
  },
)

export type SearchInputSize = 'sm' | 'md' | 'lg'

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'size'
> {
  value: string
  onChange: (value: string) => void
  clearLabel: string
  size?: SearchInputSize
  onClear?: () => void
  onSubmit?: () => void
  wrapperClassName?: string
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onChange,
      clearLabel,
      size = 'md',
      onClear,
      onSubmit,
      wrapperClassName,
      className,
      disabled,
      onKeyDown,
      ...rest
    },
    ref,
  ) {
    const localRef = useRef<HTMLInputElement | null>(null)
    const setRefs = (node: HTMLInputElement | null): void => {
      localRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref !== null) ref.current = node
    }

    const handleKeyDown = (
      event: ReactKeyboardEvent<HTMLInputElement>,
    ): void => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return
      if (event.key === 'Escape') {
        event.preventDefault()
        if (value.length > 0) {
          onChange('')
          onClear?.()
        } else {
          localRef.current?.blur()
        }
      } else if (event.key === 'Enter' && onSubmit) {
        event.preventDefault()
        onSubmit()
      }
    }

    const wrapperClasses = [
      'dsh-ss-search-box',
      `dsh-ss-search-box--${size}`,
      wrapperClassName,
    ]
      .filter(Boolean)
      .join(' ')
    const inputClasses = ['dsh-ss-input', 'dsh-ss-search-input', className]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={wrapperClasses}>
        <span className="dsh-ss-search-icon" aria-hidden="true">
          <IconSearch size={size === 'sm' ? 14 : 16} />
        </span>
        <input
          ref={setRefs}
          type="text"
          className={inputClasses}
          value={value}
          disabled={disabled}
          onChange={(event) => {
            onChange(event.target.value)
          }}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        {value.length > 0 && !disabled ? (
          <button
            type="button"
            className="dsh-ss-search-clear"
            aria-label={clearLabel}
            onClick={() => {
              onChange('')
              onClear?.()
              localRef.current?.focus()
            }}
          >
            <IconClose size={12} strokeWidth={1.5} />
          </button>
        ) : null}
      </div>
    )
  },
)

export interface FieldProps {
  label?: ReactNode
  htmlFor?: string
  required?: boolean
  extra?: ReactNode
  hint?: ReactNode
  error?: ReactNode
  full?: boolean
  children: ReactNode
  className?: string
}

export function Field({
  label,
  htmlFor,
  required = false,
  extra,
  hint,
  error,
  full = false,
  children,
  className,
}: FieldProps) {
  const classes = [
    'dsh-ss-field',
    full ? 'dsh-ss-field--full' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const hasHead = label !== undefined || extra !== undefined

  return (
    <div className={classes}>
      {hasHead ? (
        <div className="dsh-ss-field-head">
          {label !== undefined ? (
            <label className="dsh-ss-field-label" htmlFor={htmlFor}>
              {label}
              {required ? (
                <span className="dsh-ss-field-required" aria-hidden="true">
                  *
                </span>
              ) : null}
            </label>
          ) : (
            <span />
          )}
          {extra}
        </div>
      ) : null}
      {children}
      {error !== undefined && error !== null && error !== '' ? (
        <p className="dsh-ss-field-error" role="alert">
          {error}
        </p>
      ) : hint !== undefined && hint !== null && hint !== '' ? (
        <p className="dsh-ss-field-hint">{hint}</p>
      ) : null}
    </div>
  )
}

export interface KeyValueEntry {
  key: string
  value: string
}

export interface KeyValueEditorProps {
  entries: readonly KeyValueEntry[]
  onChange: (entries: KeyValueEntry[]) => void
  keyPlaceholder?: string
  valuePlaceholder?: string
  addLabel?: string
  deleteLabel?: string
  disabled?: boolean
  className?: string
}

export function KeyValueEditor({
  entries,
  onChange,
  keyPlaceholder = 'Key',
  valuePlaceholder = 'Value',
  addLabel = 'Add',
  deleteLabel = 'Remove',
  disabled = false,
  className,
}: KeyValueEditorProps) {
  const classes = ['dsh-ss-kv-list', className].filter(Boolean).join(' ')

  const handleKeyChange = (index: number, nextKey: string): void => {
    const current = entries[index]
    if (current === undefined) return
    const next = entries.slice()
    next[index] = { ...current, key: nextKey }
    onChange(next)
  }

  const handleValueChange = (index: number, nextValue: string): void => {
    const current = entries[index]
    if (current === undefined) return
    const next = entries.slice()
    next[index] = { ...current, value: nextValue }
    onChange(next)
  }

  const handleDelete = (index: number): void => {
    onChange(entries.filter((_, idx) => idx !== index))
  }

  const handleAdd = (): void => {
    onChange([...entries, { key: '', value: '' }])
  }

  return (
    <div className={classes}>
      {entries.map((entry, idx) => (
        <div key={idx} className="dsh-ss-kv-row">
          <Input
            size="sm"
            mono
            disabled={disabled}
            placeholder={keyPlaceholder}
            aria-label={keyPlaceholder}
            value={entry.key}
            onChange={(event) => {
              handleKeyChange(idx, event.target.value)
            }}
          />
          <Input
            size="sm"
            mono
            disabled={disabled}
            placeholder={valuePlaceholder}
            aria-label={valuePlaceholder}
            value={entry.value}
            onChange={(event) => {
              handleValueChange(idx, event.target.value)
            }}
          />
          <IconButton
            size="sm"
            danger
            disabled={disabled}
            aria-label={deleteLabel}
            title={deleteLabel}
            icon={<IconClose size={14} />}
            onClick={() => {
              handleDelete(idx)
            }}
          />
        </div>
      ))}
      <div className="dsh-ss-kv-actions">
        <Button
          size="sm"
          variant="secondary"
          disabled={disabled}
          icon={<IconPlus size={14} />}
          onClick={handleAdd}
        >
          {addLabel}
        </Button>
      </div>
    </div>
  )
}

export const formControlsStyles = `
.dsh-ss-input,
.dsh-ss-textarea,
.dsh-ss-select {
  width: 100%;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  outline: none;
  transition: border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-input {
  height: 32px;
  padding: 0 12px;
}

.dsh-ss-input--sm {
  height: 28px;
  padding: 0 8px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-textarea {
  min-height: 80px;
  padding: 8px 12px;
  resize: vertical;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  min-width: 0;
}

.dsh-ss-select {
  appearance: none;
  height: 32px;
  padding: 0 28px 0 10px;
  cursor: pointer;
}

.dsh-ss-select--sm {
  height: 28px;
  padding: 0 26px 0 8px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-select-chevron {
  position: absolute;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}

.dsh-ss-input::placeholder,
.dsh-ss-textarea::placeholder {
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-input:focus-visible,
.dsh-ss-textarea:focus-visible,
.dsh-ss-select:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 0px;
}

.dsh-ss-input:disabled,
.dsh-ss-textarea:disabled,
.dsh-ss-select:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dsh-ss-input--invalid {
  border-color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-search-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 1 1 240px;
  min-width: 0;
}

.dsh-ss-search-icon {
  position: absolute;
  left: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}

.dsh-ss-search-input {
  padding-left: 34px;
  padding-right: 32px;
}

.dsh-ss-search-box--sm .dsh-ss-search-input {
  height: 28px;
  padding-left: 30px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-search-box--md .dsh-ss-search-input {
  height: 32px;
}

.dsh-ss-search-box--lg .dsh-ss-search-input {
  height: 38px;
  padding-left: 36px;
  border-radius: var(--dsw-radius-lg);
  font-size: 14px;
  line-height: 20px;
}

.dsh-ss-search-clear {
  position: absolute;
  right: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-ss-search-clear:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-search-clear:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-ss-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-ss-field--full {
  grid-column: 1 / -1;
}

.dsh-ss-field-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 8px;
}

.dsh-ss-field-label {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-field-required {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-field-error {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-kv-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-kv-actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

@container session-settings (max-width: 500px) {
  .dsh-ss-search-box {
    width: 100%;
    flex-basis: auto;
  }
  .dsh-ss-kv-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}

@media (pointer: coarse) {
  .dsh-ss-input,
  .dsh-ss-textarea,
  .dsh-ss-select {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-input,
  .dsh-ss-textarea,
  .dsh-ss-select,
  .dsh-ss-search-clear {
    transition: none;
  }
}
`
