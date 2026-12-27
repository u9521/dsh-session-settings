import { useId, useMemo, useState, type ChangeEvent } from 'react'
import type { McpImportSkip, TranslateFn } from '../../types/index.ts'
import {
  Banner,
  Button,
  ConfirmDialog,
  Modal,
  Textarea,
} from '../../ui/index.ts'

export interface McpImportExportModalProps {
  open: boolean
  text: string
  onChange: (text: string) => void
  importing: boolean
  error?: string
  /** Entries the server refused, shown as-is so the user can fix them. */
  skipped?: McpImportSkip[]
  /** Existing server IDs used to preview overwrites before importing. */
  existingServerIds?: readonly string[]
  onPickFile: (evt: ChangeEvent<HTMLInputElement>) => void
  onSubmit: () => void
  onClose: () => void
  t: TranslateFn
}

function countOverwrittenServers(
  rawText: string,
  existingIds: readonly string[],
): number {
  if (existingIds.length === 0 || !rawText.trim()) return 0
  try {
    const parsed = JSON.parse(rawText) as unknown
    if (!parsed || typeof parsed !== 'object') return 0
    const container = (parsed as { mcpServers?: unknown }).mcpServers
    if (
      !container ||
      typeof container !== 'object' ||
      Array.isArray(container)
    ) {
      return 0
    }
    const existingSet = new Set(existingIds.map((id) => id.toLowerCase()))
    let count = 0
    for (const [key, entry] of Object.entries(
      container as Record<string, unknown>,
    )) {
      const entryId =
        entry &&
        typeof entry === 'object' &&
        typeof (entry as { id?: unknown }).id === 'string'
          ? (entry as { id: string }).id.trim() || key
          : key
      if (existingSet.has(entryId.toLowerCase())) count += 1
    }
    return count
  } catch {
    return 0
  }
}

export function McpImportExportModal({
  open,
  text,
  onChange,
  importing,
  error,
  skipped,
  existingServerIds = [],
  onPickFile,
  onSubmit,
  onClose,
  t,
}: McpImportExportModalProps) {
  const fileInputId = useId()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const overwriteCount = useMemo(
    () => countOverwrittenServers(text, existingServerIds),
    [text, existingServerIds],
  )

  const handleSubmitClick = () => {
    if (overwriteCount > 0) {
      setConfirmOpen(true)
      return
    }
    onSubmit()
  }

  const handleConfirmOverwrite = () => {
    setConfirmOpen(false)
    onSubmit()
  }

  return (
    <>
      <Modal
        open={open}
        onClose={() => {
          if (!importing) {
            setConfirmOpen(false)
            onClose()
          }
        }}
        title={t('mcpServers.importModal.title')}
        closeLabel={t('mcpServers.primitives.close')}
        size="md"
        dismissible={!importing}
        footer={
          <div className="dsh-ss-mcp-modal-footer">
            <div className="dsh-ss-mcp-modal-footer-left" />
            <div className="dsh-ss-mcp-modal-footer-right">
              <Button
                variant="secondary"
                disabled={importing}
                onClick={onClose}
              >
                {t('mcpServers.actions.cancel')}
              </Button>
              <Button
                variant="primary"
                loading={importing}
                disabled={!text.trim()}
                onClick={handleSubmitClick}
              >
                {importing
                  ? t('mcpServers.importModal.importing')
                  : t('mcpServers.importModal.confirm')}
              </Button>
            </div>
          </div>
        }
      >
        <div className="dsh-ss-mcp-import-body">
          <p className="dsh-ss-mcp-import-desc">
            {t('mcpServers.importModal.desc')}
          </p>

          {error ? <Banner tone="error" description={error} /> : null}

          {overwriteCount > 0 ? (
            <Banner
              tone="warn"
              description={t('mcpServers.importConfirm.message', {
                count: overwriteCount,
              })}
            />
          ) : null}

          <div className="dsh-ss-mcp-import-file-row">
            <label
              className="dsh-ss-btn dsh-ss-btn--sm dsh-ss-btn--secondary"
              htmlFor={fileInputId}
            >
              {t('mcpServers.importModal.pickFile')}
            </label>
            <input
              id={fileInputId}
              type="file"
              accept=".json,application/json"
              className="dsh-ss-sr-only"
              onChange={onPickFile}
            />
            <span className="dsh-ss-mcp-import-file-hint">
              {t('mcpServers.importModal.pickFileHint')}
            </span>
          </div>

          <Textarea
            mono
            rows={10}
            className="dsh-ss-mcp-import-textarea"
            placeholder={t('mcpServers.importModal.placeholder')}
            value={text}
            onChange={(evt) => onChange(evt.target.value)}
          />

          {skipped && skipped.length > 0 ? (
            <ul className="dsh-ss-mcp-skip-list">
              {skipped.map((entry, index) => (
                <li
                  key={`${entry.key}-${index}`}
                  className="dsh-ss-mcp-skip-item"
                >
                  <code className="dsh-ss-mono">{entry.key}</code>
                  <span>{entry.reason}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Modal>

      <ConfirmDialog
        open={open && confirmOpen}
        variant="danger"
        title={t('mcpServers.importConfirm.title')}
        description={t('mcpServers.importConfirm.message', {
          count: overwriteCount,
        })}
        cancelLabel={t('mcpServers.importConfirm.cancel')}
        confirmLabel={t('mcpServers.importConfirm.confirm')}
        closeLabel={t('mcpServers.primitives.close')}
        loading={importing}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirmOverwrite}
      />
    </>
  )
}
