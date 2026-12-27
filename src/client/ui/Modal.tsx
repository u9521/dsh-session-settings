import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { IconButton } from './Button.tsx'
import { IconClose } from './Icons.tsx'
import { useDocumentPortalComponent } from './PortalContext.tsx'
import { Z_INDEX } from './z-index.ts'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl'

const MODAL_SIZE_WIDTHS: Record<ModalSize, number> = {
  sm: 480,
  md: 600,
  lg: 760,
  xl: 920,
}

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  titleIcon?: ReactNode
  headerExtra?: ReactNode
  closeLabel: string
  size?: ModalSize
  maxWidth?: number
  children: ReactNode
  footer?: ReactNode
  zIndex?: number
  dismissible?: boolean
  initialFocusRef?: RefObject<HTMLElement | null>
  flushBody?: boolean
  className?: string
  bodyClassName?: string
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Module-level stack of currently mounted, open modal instance IDs.
 * Ensures Escape and focus trapping only act on the topmost open modal when
 * multiple dialogs are stacked (e.g., ConfirmDialog over a form modal).
 */
const modalStack: string[] = []
const handledKeyEvents = new WeakSet<KeyboardEvent>()

function pushModalStack(id: string): void {
  const existing = modalStack.indexOf(id)
  if (existing !== -1) modalStack.splice(existing, 1)
  modalStack.push(id)
}

function removeModalStack(id: string): void {
  const existing = modalStack.indexOf(id)
  if (existing !== -1) modalStack.splice(existing, 1)
}

function isTopModal(id: string): boolean {
  return modalStack.length > 0 && modalStack[modalStack.length - 1] === id
}

function getFocusableElements(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(
    (el) =>
      el.closest('[hidden]') === null &&
      el.getAttribute('aria-hidden') !== 'true',
  )
}

export function Modal({
  open,
  onClose,
  title,
  titleIcon,
  headerExtra,
  closeLabel,
  size = 'sm',
  maxWidth,
  children,
  footer,
  zIndex = Z_INDEX.MODAL,
  dismissible = true,
  initialFocusRef,
  flushBody = false,
  className,
  bodyClassName,
}: ModalProps) {
  const instanceId = useId()
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const dismissibleRef = useRef(dismissible)
  dismissibleRef.current = dismissible
  const openRef = useRef(open)
  openRef.current = open

  const Portal = useDocumentPortalComponent()

  const handleDocumentKeyDown = useRef((event: KeyboardEvent): void => {
    if (!openRef.current || !isTopModal(instanceId)) return
    if (handledKeyEvents.has(event)) return
    handledKeyEvents.add(event)

    if (event.key === 'Escape') {
      if (dismissibleRef.current) {
        event.preventDefault()
        event.stopPropagation()
        onCloseRef.current()
      }
      return
    }

    if (event.key !== 'Tab') return
    const root = dialogRef.current
    if (root === null) return
    const focusable = getFocusableElements(root)
    if (focusable.length === 0) {
      event.preventDefault()
      root.focus()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (first === undefined || last === undefined) return
    const active = document.activeElement
    if (event.shiftKey) {
      if (
        active === first ||
        active === root ||
        active === null ||
        !root.contains(active)
      ) {
        event.preventDefault()
        last.focus()
      }
    } else if (active === last || active === null || !root.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }).current

  useLayoutEffect(() => {
    if (open && !wasOpenRef.current) {
      pushModalStack(instanceId)
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null
      wasOpenRef.current = true
      const preferred = initialFocusRef?.current
      if (preferred && preferred.isConnected) {
        preferred.focus()
      } else if (dialogRef.current) {
        const focusable = getFocusableElements(dialogRef.current)
        if (focusable[0]) focusable[0].focus()
        else dialogRef.current.focus()
      }
      return
    }
    if (!open && wasOpenRef.current) {
      removeModalStack(instanceId)
      wasOpenRef.current = false
      const prev = previousFocusRef.current
      previousFocusRef.current = null
      if (prev && prev.isConnected) prev.focus()
    }
  }, [open, instanceId, initialFocusRef])

  useEffect(() => {
    return () => {
      removeModalStack(instanceId)
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        const prev = previousFocusRef.current
        previousFocusRef.current = null
        if (prev && prev.isConnected) prev.focus()
      }
    }
  }, [instanceId])

  if (!open) return null

  const resolvedWidth = maxWidth ?? MODAL_SIZE_WIDTHS[size]
  const dialogClasses = [
    'dsh-ss-modal-dialog',
    `dsh-ss-modal-dialog--${size}`,
    flushBody ? 'dsh-ss-modal-dialog--flush' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const bodyClasses = [
    'dsh-ss-modal-body',
    flushBody ? 'dsh-ss-modal-body--flush' : undefined,
    bodyClassName,
  ]
    .filter(Boolean)
    .join(' ')

  const hasHeader =
    title !== undefined || titleIcon !== undefined || headerExtra !== undefined

  return (
    <Portal onKeyDown={handleDocumentKeyDown}>
      <div
        className="dsh-ss-modal-root"
        role="presentation"
        style={zIndex !== Z_INDEX.MODAL ? { zIndex } : undefined}
        onKeyDown={(event) => {
          handleDocumentKeyDown(event.nativeEvent)
        }}
      >
        <div
          className="dsh-ss-modal-mask"
          aria-hidden="true"
          onClick={() => {
            if (dismissible && isTopModal(instanceId)) onClose()
          }}
        />
        <div
          ref={dialogRef}
          tabIndex={-1}
          className={dialogClasses}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title !== undefined ? titleId : undefined}
          style={{ width: `min(${resolvedWidth}px, 100%)` }}
        >
          {hasHeader ? (
            <div className="dsh-ss-modal-header">
              <h2 className="dsh-ss-modal-title" id={titleId}>
                {titleIcon !== undefined && titleIcon !== null ? (
                  <span className="dsh-ss-modal-title-icon" aria-hidden="true">
                    {titleIcon}
                  </span>
                ) : null}
                <span className="dsh-ss-modal-title-text">{title}</span>
              </h2>
              <div className="dsh-ss-modal-header-actions">
                {headerExtra}
                <IconButton
                  aria-label={closeLabel}
                  disabled={!dismissible}
                  onClick={() => {
                    if (dismissible) onClose()
                  }}
                  icon={<IconClose size={16} />}
                />
              </div>
            </div>
          ) : null}
          <div className={bodyClasses}>{children}</div>
          {footer !== undefined && footer !== null ? (
            <div className="dsh-ss-modal-footer">{footer}</div>
          ) : null}
        </div>
      </div>
    </Portal>
  )
}

export const modalStyles = `
.dsh-ss-modal-root [hidden] {
  display: none !important;
}

.dsh-ss-modal-root,
.dsh-ss-modal-root *,
.dsh-ss-modal-root *::before,
.dsh-ss-modal-root *::after {
  box-sizing: border-box;
}

.dsh-ss-modal-root {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
  font-family: var(--dsw-font-family, inherit);
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-modal-mask {
  position: absolute;
  inset: 0;
  backdrop-filter: var(--dsw-mask-blur);
}

.dsh-ss-modal-mask::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--dsw-alias-bg-mask-1);
  animation: dsh-ss-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
}

.dsh-ss-modal-dialog {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: min(480px, 100%);
  max-height: calc(100dvh - 48px);
  padding: 0 0 20px;
  overflow: hidden;
  border: 0;
  border-radius: var(--dsw-radius-panel);
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-prominent);
  animation: dsh-ss-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
  font-family: var(--dsw-font-family, inherit);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-modal-dialog--flush {
  gap: 0;
  padding: 0;
}

@keyframes dsh-ss-modal-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dsh-ss-modal-dialog:focus-visible {
  outline: none;
}

.dsh-ss-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: none;
  padding: 20px 24px 0;
}

.dsh-ss-modal-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-modal-title-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-ss-modal-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-modal-header-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 0;
  padding: 0 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-modal-body--flush {
  gap: 0;
  padding: 0;
  overflow: hidden;
}

.dsh-ss-modal-desc {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
  padding: 0 24px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-modal-mask::after,
  .dsh-ss-modal-dialog {
    animation: none;
  }
}
`
