import {
  useRef,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { StateDot, type StateDotVariant } from './Badge.tsx'

export type TabsSize = 'sm' | 'md'

export interface TabItem<T extends string> {
  id: T
  label: ReactNode
  icon?: ReactNode
  badge?: ReactNode
  dot?: StateDotVariant
  disabled?: boolean
}

export interface TabsProps<T extends string> {
  tabs: readonly TabItem<T>[]
  activeTab: T
  onChange: (tab: T) => void
  ariaLabel: string
  baseId: string
  size?: TabsSize
  fullWidth?: boolean
  className?: string
}

/**
 * Segmented pill-track tabs aligned with DSH's Session Manager / Cust Search
 * tab bars. Supports roving tabIndex, ArrowLeft/ArrowRight/Home/End navigation,
 * badges, status dots, and disabled items.
 */
export function Tabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
  baseId,
  size = 'md',
  fullWidth = false,
  className,
}: TabsProps<T>) {
  const tabRefs = useRef<Partial<Record<T, HTMLButtonElement | null>>>({})

  const findNextEnabled = (startIndex: number, step: 1 | -1): number | null => {
    const count = tabs.length
    if (count === 0) return null
    for (let offset = 1; offset <= count; offset += 1) {
      const candidateIndex = (startIndex + step * offset + count) % count
      const candidate = tabs[candidateIndex]
      if (candidate !== undefined && !candidate.disabled) {
        return candidateIndex
      }
    }
    return null
  }

  const onTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    if (tabs.length === 0) return
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = findNextEnabled(index, 1)
    else if (event.key === 'ArrowLeft') nextIndex = findNextEnabled(index, -1)
    else if (event.key === 'Home') nextIndex = findNextEnabled(-1, 1)
    else if (event.key === 'End') nextIndex = findNextEnabled(tabs.length, -1)
    if (nextIndex === null) return
    event.preventDefault()
    const nextTab = tabs[nextIndex]
    if (nextTab === undefined) return
    onChange(nextTab.id)
    tabRefs.current[nextTab.id]?.focus()
  }

  const classes = [
    'dsh-ss-tabs',
    size === 'sm' ? 'dsh-ss-tabs--sm' : undefined,
    fullWidth ? 'dsh-ss-tabs--full' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, index) => {
        const selected = activeTab === tab.id
        const isDisabled = Boolean(tab.disabled)
        return (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[tab.id] = node
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${baseId}-panel-${tab.id}`}
            disabled={isDisabled}
            tabIndex={selected && !isDisabled ? 0 : -1}
            className="dsh-ss-tab"
            onClick={() => {
              if (!isDisabled) onChange(tab.id)
            }}
            onKeyDown={(event) => {
              onTabKeyDown(event, index)
            }}
          >
            {tab.icon !== undefined && tab.icon !== null ? (
              <span className="dsh-ss-tab-icon" aria-hidden="true">
                {tab.icon}
              </span>
            ) : null}
            <span className="dsh-ss-tab-label">{tab.label}</span>
            {tab.dot !== undefined ? <StateDot variant={tab.dot} /> : null}
            {tab.badge !== undefined &&
            tab.badge !== null &&
            tab.badge !== '' ? (
              <span className="dsh-ss-tab-badge">{tab.badge}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export interface TabPanelProps<
  T extends string,
> extends HTMLAttributes<HTMLDivElement> {
  baseId: string
  tabId: T
  activeTab: T
  keepMounted?: boolean
  children: ReactNode
}

export function TabPanel<T extends string>({
  baseId,
  tabId,
  activeTab,
  keepMounted = false,
  className,
  children,
  ...rest
}: TabPanelProps<T>) {
  const active = activeTab === tabId
  if (!active && !keepMounted) return null
  const classes = ['dsh-ss-tab-panel', className].filter(Boolean).join(' ')
  return (
    <div
      id={`${baseId}-panel-${tabId}`}
      role="tabpanel"
      aria-labelledby={`${baseId}-tab-${tabId}`}
      hidden={!active}
      tabIndex={0}
      className={classes}
      {...rest}
    >
      {children}
    </div>
  )
}

export const tabsStyles = `
.dsh-ss-tabs {
  position: relative;
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(max-content, 1fr);
  gap: 2px;
  padding: 4px;
  border-radius: var(--dsw-radius-lg);
  corner-shape: round;
  background: var(--dsw-alias-bg-module-platform);
  max-width: 100%;
  overflow-x: auto;
  align-self: flex-start;
}

.dsh-ss-tabs--full {
  display: grid;
  width: 100%;
  align-self: stretch;
}

.dsh-ss-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  corner-shape: round;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    box-shadow var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-tabs--sm {
  padding: 3px;
  border-radius: var(--dsw-radius-md);
}

.dsh-ss-tabs--sm .dsh-ss-tab {
  height: 26px;
  padding: 0 10px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-tab[aria-selected='true'] {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
}

.dsh-ss-tab:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-ss-tab:hover:not([aria-selected='true']):not(:disabled) {
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-tab:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

.dsh-ss-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-tab-label {
  display: inline-flex;
  align-items: center;
}

.dsh-ss-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  corner-shape: round;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.dsh-ss-tab[aria-selected='true'] .dsh-ss-tab-badge {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-tab-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.dsh-ss-tab-panel:focus-visible {
  outline: none;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-tab {
    transition: none;
  }
}
`
