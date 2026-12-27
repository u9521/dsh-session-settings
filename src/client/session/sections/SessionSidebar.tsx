import {
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import type { NavSection } from '../../types/index.ts'
import { StateDot, type StateDotVariant } from '../../ui/index.ts'

export interface SessionSidebarItem {
  id: NavSection
  label: string
  icon: ReactNode
  dot?: StateDotVariant
  badge?: string | number
}

export interface SessionSidebarProps {
  items: readonly SessionSidebarItem[]
  activeNav: NavSection
  onSelect: (nav: NavSection) => void
  ariaLabel: string
  baseId: string
  hint?: string
}

/**
 * Minimalist left domain navigation sidebar for session settings.
 * Supports roving tabIndex and ArrowUp / ArrowDown / Home / End navigation.
 */
export function SessionSidebar({
  items,
  activeNav,
  onSelect,
  ariaLabel,
  baseId,
  hint,
}: SessionSidebarProps) {
  const itemRefs = useRef<
    Partial<Record<NavSection, HTMLButtonElement | null>>
  >({})

  const handleKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    const count = items.length
    if (count === 0) return
    let nextIndex: number | null = null
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % count
    else if (event.key === 'ArrowUp') nextIndex = (index - 1 + count) % count
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = count - 1
    if (nextIndex === null) return
    event.preventDefault()
    const nextItem = items[nextIndex]
    if (!nextItem) return
    onSelect(nextItem.id)
    itemRefs.current[nextItem.id]?.focus()
  }

  return (
    <aside className="dsh-ss-session-sidebar">
      <div
        className="dsh-ss-sidebar-list"
        role="tablist"
        aria-orientation="vertical"
        aria-label={ariaLabel}
      >
        {items.map((item, index) => {
          const selected = activeNav === item.id
          return (
            <button
              key={item.id}
              ref={(node) => {
                itemRefs.current[item.id] = node
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={`dsh-ss-sidebar-item${selected ? ' is-active' : ''}`}
              onClick={() => onSelect(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="dsh-ss-sidebar-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="dsh-ss-sidebar-label">{item.label}</span>
              {item.dot !== undefined ? (
                <span className="dsh-ss-sidebar-dot">
                  <StateDot variant={item.dot} />
                </span>
              ) : null}
              {item.badge !== undefined ? (
                <span className="dsh-ss-sidebar-badge">{item.badge}</span>
              ) : null}
            </button>
          )
        })}
      </div>

      {hint ? (
        <div className="dsh-ss-session-scope-hint" role="note">
          {hint}
        </div>
      ) : null}
    </aside>
  )
}
