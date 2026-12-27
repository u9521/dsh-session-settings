import { useRef, type ReactNode } from 'react'
import { Button } from './Button.tsx'
import { IconInfo, IconWarning } from './Icons.tsx'
import { Modal } from './Modal.tsx'

export type ConfirmDialogVariant = 'danger' | 'primary'

export interface ConfirmDetailItem {
  label: ReactNode
  value?: ReactNode
}

export interface ConfirmDialogProps {
  open: boolean
  variant?: ConfirmDialogVariant
  title: ReactNode
  description?: ReactNode
  details?: readonly ConfirmDetailItem[]
  note?: ReactNode
  children?: ReactNode
  cancelLabel: string
  confirmLabel: string
  closeLabel: string
  loading?: boolean
  onCancel: () => void
  onConfirm: () => void
  maxWidth?: number
  zIndex?: number
}

/**
 * Clean, countdown-free confirmation dialog built on {@link Modal}.
 * Initial focus lands on Cancel so accidental Enter/Space cannot trigger
 * destructive actions.
 */
export function ConfirmDialog({
  open,
  variant = 'danger',
  title,
  description,
  details,
  note,
  children,
  cancelLabel,
  confirmLabel,
  closeLabel,
  loading = false,
  onCancel,
  onConfirm,
  maxWidth = 480,
  zIndex,
}: ConfirmDialogProps) {
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null)
  const titleIcon =
    variant === 'danger' ? (
      <span className="dsh-ss-confirm-icon--danger" aria-hidden="true">
        <IconWarning size={16} />
      </span>
    ) : (
      <span className="dsh-ss-confirm-icon--primary" aria-hidden="true">
        <IconInfo size={16} />
      </span>
    )

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      titleIcon={titleIcon}
      closeLabel={closeLabel}
      dismissible={!loading}
      initialFocusRef={cancelButtonRef}
      maxWidth={maxWidth}
      zIndex={zIndex}
      footer={
        <>
          <Button
            ref={cancelButtonRef}
            variant="secondary"
            size="md"
            disabled={loading}
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant === 'danger' ? 'danger' : 'primary'}
            size="md"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {description !== undefined &&
      description !== null &&
      description !== '' ? (
        <p className="dsh-ss-modal-desc">{description}</p>
      ) : null}
      {details !== undefined && details.length > 0 ? (
        <ul className="dsh-ss-confirm-list">
          {details.map((item, idx) => (
            <li key={idx} className="dsh-ss-confirm-item">
              <span className="dsh-ss-confirm-label">{item.label}</span>
              {item.value !== undefined &&
              item.value !== null &&
              item.value !== '' ? (
                <span className="dsh-ss-confirm-value">{item.value}</span>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
      {note !== undefined && note !== null && note !== '' ? (
        <p className="dsh-ss-confirm-note">{note}</p>
      ) : null}
      {children}
    </Modal>
  )
}

export const confirmDialogStyles = `
.dsh-ss-confirm-icon--danger {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-confirm-icon--primary {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-confirm-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}

.dsh-ss-confirm-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  font-size: 13px;
  line-height: 20px;
}

.dsh-ss-confirm-item + .dsh-ss-confirm-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-confirm-label {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-confirm-value {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}

.dsh-ss-confirm-note {
  margin: 0;
  padding: 8px 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  border-radius: var(--dsw-radius-md);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
  font-size: 12px;
  line-height: 18px;
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}
`
