import { useEffect, useRef, useState } from 'react'
import type {
  SandboxAllowEntry,
  SandboxTemplate,
  TranslateFn,
} from '../../types/index.ts'
import { parseSandboxEntries } from '../sandboxClipboard.ts'
import {
  Badge,
  Banner,
  Button,
  Field,
  IconButton,
  IconPlus,
  IconTrash,
  Input,
  ListHeader,
  ListRow,
  ListShell,
  Modal,
  Textarea,
} from '../../ui/index.ts'

const DELETE_CONFIRM_MS = 3000

export interface SandboxTemplatesModalProps {
  open: boolean
  templates: SandboxTemplate[]
  builtinNames: readonly string[]
  error?: string
  onClose: () => void
  onCreate?: (template: Partial<SandboxTemplate>) => Promise<boolean>
  onRemove?: (id: string) => Promise<boolean>
  t: TranslateFn
}

interface FormRow extends SandboxAllowEntry {
  readonly key: string
}

let formSeq = 0
function nextFormKey(): string {
  formSeq += 1
  return `tpl-row-${formSeq}`
}

export function SandboxTemplatesModal({
  open,
  templates,
  builtinNames,
  error,
  onClose,
  onCreate,
  onRemove,
  t,
}: SandboxTemplatesModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [rows, setRows] = useState<FormRow[]>([])
  const [pathDraft, setPathDraft] = useState('')
  const [descDraft, setDescDraft] = useState('')
  const [localError, setLocalError] = useState('')
  const [saving, setSaving] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [importText, setImportText] = useState('')
  const [importNote, setImportNote] = useState('')

  const [armedRemoveId, setArmedRemoveId] = useState<string | null>(null)
  const removeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  useEffect(
    () => () => {
      if (removeTimer.current !== undefined) clearTimeout(removeTimer.current)
    },
    [],
  )

  useEffect(() => {
    if (!open) return
    setEditingId(null)
    setName('')
    setRows([])
    setPathDraft('')
    setDescDraft('')
    setLocalError('')
    setImportOpen(false)
    setImportText('')
    setImportNote('')
    setArmedRemoveId(null)
  }, [open])

  const startNew = () => {
    setEditingId(null)
    setName('')
    setRows([])
    setPathDraft('')
    setDescDraft('')
    setLocalError('')
  }

  const startEdit = (template: SandboxTemplate) => {
    setEditingId(template.id)
    setName(template.name)
    setRows(template.entries.map((entry) => ({ ...entry, key: nextFormKey() })))
    setPathDraft('')
    setDescDraft('')
    setLocalError('')
  }

  const addRow = () => {
    const path = pathDraft.trim()
    if (!path) return
    const description = descDraft.trim()
    setRows((prev) => [
      ...prev,
      { key: nextFormKey(), path, ...(description ? { description } : {}) },
    ])
    setPathDraft('')
    setDescDraft('')
  }

  const removeRow = (key: string) => {
    setRows((prev) => prev.filter((row) => row.key !== key))
  }

  const disarmRemove = () => {
    if (removeTimer.current !== undefined) clearTimeout(removeTimer.current)
    removeTimer.current = undefined
    setArmedRemoveId(null)
  }

  const handleSave = async () => {
    const trimmed = name.trim()
    if (!trimmed) {
      setLocalError(t('sessionSettings.sandbox.templatesNameRequired'))
      return
    }
    const payload: SandboxAllowEntry[] = []
    for (const row of rows) {
      const path = row.path.trim()
      if (!path) continue
      const description = (row.description ?? '').trim()
      payload.push({ path, ...(description ? { description } : {}) })
    }
    if (payload.length === 0) {
      setLocalError(t('sessionSettings.sandbox.templatesRowsRequired'))
      return
    }
    const taken = new Set([
      ...builtinNames,
      ...templates.filter((tt) => tt.id !== editingId).map((tt) => tt.name),
    ])
    if (taken.has(trimmed)) {
      setLocalError(
        t('sessionSettings.sandbox.templatesNameTaken', { name: trimmed }),
      )
      return
    }

    setSaving(true)
    setLocalError('')
    try {
      const ok = await onCreate?.({
        ...(editingId ? { id: editingId } : {}),
        name: trimmed,
        entries: payload,
      })
      if (ok) startNew()
    } finally {
      setSaving(false)
    }
  }

  const handleRemove = async (id: string) => {
    if (armedRemoveId !== id) {
      if (removeTimer.current !== undefined) clearTimeout(removeTimer.current)
      setArmedRemoveId(id)
      removeTimer.current = setTimeout(() => {
        removeTimer.current = undefined
        setArmedRemoveId(null)
      }, DELETE_CONFIRM_MS)
      return
    }
    disarmRemove()
    const ok = await onRemove?.(id)
    if (ok && editingId === id) startNew()
  }

  const applyImport = () => {
    const parsed = parseSandboxEntries(importText)
    if (parsed.entries.length === 0) {
      setLocalError(t('sessionSettings.sandbox.templatesImportEmpty'))
      return
    }
    if (!name.trim() && parsed.title) setName(parsed.title)

    const seen = new Set(rows.map((row) => row.path))
    const additions: FormRow[] = []
    for (const entry of parsed.entries) {
      if (seen.has(entry.path)) continue
      seen.add(entry.path)
      additions.push({ ...entry, key: nextFormKey() })
    }
    setRows((prev) => [...prev, ...additions])

    const parts: string[] = [
      t('sessionSettings.sandbox.templatesImportAdded', {
        count: additions.length,
      }),
    ]
    if (parsed.skipped.length > 0) {
      parts.push(
        t('sessionSettings.sandbox.templatesImportSkipped', {
          lines: parsed.skipped.map((s) => s.line).join(', '),
        }),
      )
    }
    setImportNote(parts.join(' '))
    setLocalError('')
    setImportOpen(false)
    setImportText('')
  }

  const readClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setImportText(text)
    } catch {
      setImportNote(t('sessionSettings.sandbox.templatesClipboardDenied'))
    }
  }

  return (
    <Modal
      open={open}
      size="md"
      onClose={onClose}
      title={t('sessionSettings.sandbox.templatesModalTitle')}
      closeLabel={t('sessionSettings.sandbox.templatesClose')}
      footer={
        <div className="dsh-ss-modal-footer-split">
          <div className="dsh-ss-modal-footer-group">
            <Button variant="secondary" disabled={saving} onClick={startNew}>
              {t('sessionSettings.sandbox.templatesNew')}
            </Button>
          </div>
          <div className="dsh-ss-modal-footer-group">
            <Button variant="secondary" disabled={saving} onClick={onClose}>
              {t('sessionSettings.sandbox.templatesClose')}
            </Button>
            <Button
              variant="primary"
              loading={saving}
              onClick={() => void handleSave()}
            >
              {saving
                ? t('sessionSettings.sandbox.templatesSaving')
                : t('sessionSettings.sandbox.templatesSave')}
            </Button>
          </div>
        </div>
      }
    >
      <div className="dsh-ss-tpl-modal-body">
        <p className="dsh-ss-sandbox-hint">
          {t('sessionSettings.sandbox.templatesModalSubtitle')}
        </p>

        <ListShell>
          <ListHeader
            leading={
              <span>{t('sessionSettings.sandbox.templatesStored')}</span>
            }
            trailing={
              <Badge variant="neutral">
                <span className="dsh-ss-num">{templates.length}</span>
              </Badge>
            }
          />
          {templates.length === 0 ? (
            <ListRow
              muted
              secondary={t('sessionSettings.sandbox.templatesCustomEmpty')}
            />
          ) : (
            templates.map((template) => {
              const isArmed = armedRemoveId === template.id
              return (
                <ListRow
                  key={template.id}
                  interactive
                  selected={editingId === template.id}
                  onToggle={() => startEdit(template)}
                  title={template.name}
                  badge={
                    <Badge variant="outline">
                      <span className="dsh-ss-num">
                        {t('sessionSettings.sandbox.templatesRowCount', {
                          count: template.entries.length,
                        })}
                      </span>
                    </Badge>
                  }
                  actions={
                    <Button
                      variant={isArmed ? 'danger' : 'ghost'}
                      size="sm"
                      icon={<IconTrash size={13} />}
                      onClick={(event) => {
                        event.stopPropagation()
                        void handleRemove(template.id)
                      }}
                      onBlur={() => {
                        if (isArmed) disarmRemove()
                      }}
                    >
                      {isArmed
                        ? t('sessionSettings.sandbox.removeConfirm')
                        : t('sessionSettings.sandbox.remove')}
                    </Button>
                  }
                />
              )
            })
          )}
        </ListShell>

        <div className="dsh-ss-tpl-modal-form">
          <Field
            label={t('sessionSettings.sandbox.templatesNamePlaceholder')}
            htmlFor="dsh-ss-tpl-name"
          >
            <Input
              id="dsh-ss-tpl-name"
              value={name}
              disabled={saving}
              placeholder={t(
                'sessionSettings.sandbox.templatesNamePlaceholder',
              )}
              onChange={(event) => setName(event.target.value)}
            />
          </Field>

          <ListShell>
            {rows.map((row) => (
              <ListRow
                key={row.key}
                actions={
                  <IconButton
                    aria-label={t('sessionSettings.sandbox.remove')}
                    danger
                    disabled={saving}
                    icon={<IconTrash size={13} />}
                    onClick={() => removeRow(row.key)}
                  />
                }
              >
                <div className="dsh-ss-sandbox-entry-fields">
                  <Input
                    size="sm"
                    mono
                    value={row.path}
                    disabled={saving}
                    placeholder={t('sessionSettings.sandbox.pathPlaceholder')}
                    onChange={(event) =>
                      setRows((prev) =>
                        prev.map((item) =>
                          item.key === row.key
                            ? { ...item, path: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                  <Input
                    size="sm"
                    value={row.description ?? ''}
                    disabled={saving}
                    placeholder={t('sessionSettings.sandbox.descPlaceholder')}
                    onChange={(event) =>
                      setRows((prev) =>
                        prev.map((item) =>
                          item.key === row.key
                            ? { ...item, description: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                </div>
              </ListRow>
            ))}
            <ListRow
              actions={
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={saving || !pathDraft.trim()}
                  icon={<IconPlus size={13} />}
                  onClick={addRow}
                >
                  {t('sessionSettings.sandbox.add')}
                </Button>
              }
            >
              <div className="dsh-ss-sandbox-entry-fields">
                <Input
                  size="sm"
                  mono
                  value={pathDraft}
                  disabled={saving}
                  placeholder={t('sessionSettings.sandbox.pathPlaceholder')}
                  onChange={(event) => setPathDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') addRow()
                  }}
                />
                <Input
                  size="sm"
                  value={descDraft}
                  disabled={saving}
                  placeholder={t('sessionSettings.sandbox.descPlaceholder')}
                  onChange={(event) => setDescDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') addRow()
                  }}
                />
              </div>
            </ListRow>
          </ListShell>

          {importOpen ? (
            <div className="dsh-ss-tpl-import-box">
              <Textarea
                mono
                rows={5}
                value={importText}
                placeholder={t(
                  'sessionSettings.sandbox.templatesImportPlaceholder',
                )}
                onChange={(event) => setImportText(event.target.value)}
              />
              <div className="dsh-ss-modal-footer-group">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void readClipboard()}
                >
                  {t('sessionSettings.sandbox.templatesReadClipboard')}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={saving || !importText.trim()}
                  onClick={applyImport}
                >
                  {t('sessionSettings.sandbox.templatesImportApply')}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setImportOpen(false)
                    setImportText('')
                    setImportNote('')
                  }}
                >
                  {t('sessionSettings.sandbox.templatesImportCancel')}
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <Button
                variant="secondary"
                size="sm"
                disabled={saving}
                onClick={() => {
                  setImportOpen(true)
                  setImportNote('')
                }}
              >
                {t('sessionSettings.sandbox.templatesImport')}
              </Button>
            </div>
          )}

          {importNote ? (
            <Banner tone="info" role="status" description={importNote} />
          ) : null}
          {localError || error ? (
            <Banner
              tone="error"
              role="alert"
              description={localError || error || ''}
            />
          ) : null}
        </div>
      </div>
    </Modal>
  )
}
