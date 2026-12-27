import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type {
  SandboxAllowEntry,
  SandboxSkippedEntry,
  SandboxTemplate,
  SessionSandboxConfig,
  SessionSandboxMode,
  SessionSettingsConfig,
  TranslateFn,
} from '../../types/index.ts'
import {
  isSourceReadonly,
  resolveEffectiveSandbox,
  sourceModeFor,
} from '../../utils/config.ts'
import { missingEntries, sandboxPathTemplates } from '../sandboxTemplates.ts'
import { formatSandboxEntries } from '../sandboxClipboard.ts'
import { SandboxTemplatesModal } from '../modals/SandboxTemplatesModal.tsx'
import {
  Banner,
  Button,
  EmptyState,
  IconCheck,
  IconCopy,
  IconFolder,
  IconPlus,
  IconSettings,
  IconTrash,
  Input,
  ListHeader,
  ListRow,
  ListShell,
  SectionHeader,
  useCopyFeedback,
} from '../../ui/index.ts'
import { ScopeSourceTabs } from './ScopeSourceTabs.tsx'

const DELETE_CONFIRM_MS = 3000

export interface SessionSandboxSectionProps {
  scope?: 'session' | 'workspace' | 'global'
  sandboxConfig: SessionSandboxConfig
  currentWorkspaceId?: string
  workspaceSettings?: SessionSettingsConfig
  globalConfig?: SessionSettingsConfig
  skipped?: SandboxSkippedEntry[]
  effectiveMode?: string
  activeSourceMode?: 'workspace' | 'global' | 'custom'
  localeId?: string
  onChange: (config: SessionSandboxConfig) => void
  onSourceModeChange?: (mode: SessionSandboxMode) => void
  templates?: SandboxTemplate[]
  onCreateTemplate?: (template: Partial<SandboxTemplate>) => Promise<boolean>
  onRemoveTemplate?: (id: string) => Promise<boolean>
  templatesError?: string
  t: TranslateFn
}

interface DraftRow extends SandboxAllowEntry {
  readonly key: string
}

let rowSeq = 0
function nextKey(): string {
  rowSeq += 1
  return `allow-${rowSeq}`
}

interface RenderGroup {
  readonly id: string
  readonly label: string
  readonly entries: readonly SandboxAllowEntry[]
}

function toDrafts(
  entries: readonly SandboxAllowEntry[] | undefined,
): DraftRow[] {
  return (entries ?? []).map((entry) => ({ ...entry, key: nextKey() }))
}

function fromDrafts(rows: readonly DraftRow[]): SandboxAllowEntry[] {
  const out: SandboxAllowEntry[] = []
  for (const row of rows) {
    const path = row.path.trim()
    if (!path) continue
    const description = (row.description ?? '').trim()
    out.push({ path, ...(description ? { description } : {}) })
  }
  return out
}

export function SessionSandboxSection({
  scope = 'session',
  sandboxConfig,
  currentWorkspaceId,
  workspaceSettings,
  globalConfig,
  skipped = [],
  effectiveMode,
  activeSourceMode,
  localeId = 'zh',
  onChange,
  onSourceModeChange,
  templates: userTemplates = [],
  onCreateTemplate,
  onRemoveTemplate,
  templatesError,
  t,
}: SessionSandboxSectionProps) {
  const sourceMode =
    activeSourceMode ??
    sourceModeFor(scope, sandboxConfig, Boolean(currentWorkspaceId))
  const isReadonly = isSourceReadonly(scope, sourceMode)

  const effectiveAllow = useMemo(() => {
    const own: SessionSettingsConfig = {
      general: {},
      subagentModel: {},
      mcp: {},
      skills: {},
      sandbox: sandboxConfig,
    }
    const session = scope === 'session' ? own : undefined
    const workspace =
      scope === 'global' ? undefined : (workspaceSettings ?? own)
    const global =
      scope === 'global'
        ? own
        : scope === 'workspace'
          ? undefined
          : globalConfig
    return resolveEffectiveSandbox(session, workspace, global).allow ?? []
  }, [scope, sandboxConfig, workspaceSettings, globalConfig])

  const displayEntries = isReadonly ? effectiveAllow : sandboxConfig?.allow

  const [rows, setRows] = useState<DraftRow[]>(() => toDrafts(displayEntries))
  const [pathDraft, setPathDraft] = useState('')
  const [descDraft, setDescDraft] = useState('')

  const signature = JSON.stringify(displayEntries ?? [])
  const lastSignature = useRef(signature)
  const lastPushedSignature = useRef(signature)

  useEffect(() => {
    if (lastSignature.current === signature) return
    lastSignature.current = signature
    if (lastPushedSignature.current === signature) return
    setRows(toDrafts(isReadonly ? displayEntries : sandboxConfig?.allow))
  }, [signature, isReadonly, displayEntries, sandboxConfig?.allow])

  const commit = (next: DraftRow[]) => {
    setRows(next)
    const allow = fromDrafts(next)
    lastPushedSignature.current = JSON.stringify(allow)
    onChange(scope === 'global' ? { allow } : { mode: 'custom', allow })
  }

  const switchSource = (mode: SessionSandboxMode) => {
    if (onSourceModeChange) {
      onSourceModeChange(mode)
      return
    }
    if (mode === 'custom') {
      const allow = fromDrafts(toDrafts(effectiveAllow))
      lastPushedSignature.current = JSON.stringify(allow)
      onChange({ mode: 'custom', allow })
    } else {
      onChange({ mode })
    }
  }

  const [armedRowKey, setArmedRowKey] = useState<string | null>(null)
  const armedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  const disarmRow = useCallback(() => {
    if (armedTimer.current !== undefined) clearTimeout(armedTimer.current)
    armedTimer.current = undefined
    setArmedRowKey(null)
  }, [])

  useEffect(
    () => () => {
      if (armedTimer.current !== undefined) clearTimeout(armedTimer.current)
    },
    [],
  )

  const addRow = () => {
    const path = pathDraft.trim()
    if (!path) return
    const description = descDraft.trim()
    commit([
      ...rows,
      { key: nextKey(), path, ...(description ? { description } : {}) },
    ])
    setPathDraft('')
    setDescDraft('')
  }

  const removeRow = (key: string) => {
    commit(rows.filter((row) => row.key !== key))
  }

  const updateRow = (key: string, patch: Partial<SandboxAllowEntry>) => {
    commit(rows.map((row) => (row.key === key ? { ...row, ...patch } : row)))
  }

  const handleRemoveClick = (key: string) => {
    if (armedRowKey !== key) {
      if (armedTimer.current !== undefined) clearTimeout(armedTimer.current)
      setArmedRowKey(key)
      armedTimer.current = setTimeout(() => {
        armedTimer.current = undefined
        setArmedRowKey(null)
      }, DELETE_CONFIRM_MS)
      return
    }
    disarmRow()
    removeRow(key)
  }

  const applyTemplate = (group: RenderGroup) => {
    const additions = missingEntries(rows, group.entries)
    if (additions.length === 0) return
    disarmRow()
    commit([
      ...rows,
      ...additions.map((entry) => ({ ...entry, key: nextKey() })),
    ])
  }

  const resolvedLocale = localeId.toLowerCase().startsWith('en') ? 'en' : 'zh'
  const builtinTemplates = sandboxPathTemplates(resolvedLocale)
  const builtinGroups: RenderGroup[] = builtinTemplates.map((template) => ({
    id: template.id,
    label: t(template.labelKey),
    entries: template.entries,
  }))
  const userGroups: RenderGroup[] = userTemplates.map((template) => ({
    id: template.id,
    label: template.name,
    entries: template.entries,
  }))
  const builtinNames = builtinGroups.map((group) => group.label)

  const { copiedKey, copy } = useCopyFeedback()
  const copiedDraft = copiedKey === 'sandbox-draft'
  const [templatesModalOpen, setTemplatesModalOpen] = useState(false)

  const renderPresetRow = (
    key: string,
    label: string,
    groups: RenderGroup[],
  ) => (
    <div className="dsh-ss-sandbox-tpl-row">
      <span className="dsh-ss-sandbox-tpl-label">{label}</span>
      {groups.length === 0 ? (
        <span className="dsh-ss-sandbox-tpl-empty">
          {key === 'custom'
            ? t('sessionSettings.sandbox.templatesCustomEmpty')
            : t('sessionSettings.sandbox.templatesBuiltinEmpty')}
        </span>
      ) : (
        groups.map((group) => {
          const additions = missingEntries(rows, group.entries)
          const exhausted = additions.length === 0
          return (
            <Button
              key={group.id}
              variant={exhausted ? 'ghost' : 'secondary'}
              size="sm"
              disabled={isReadonly || exhausted}
              title={
                exhausted
                  ? t('sessionSettings.sandbox.templatesApplied')
                  : `+${additions.length}`
              }
              onClick={() => applyTemplate(group)}
            >
              {exhausted
                ? `${group.label} · ${t('sessionSettings.sandbox.templatesApplied')}`
                : group.label}
            </Button>
          )
        })
      )}
    </div>
  )

  return (
    <div className="dsh-ss-section-stack">
      <ScopeSourceTabs
        scope={scope}
        activeSourceMode={sourceMode}
        hasWorkspace={Boolean(currentWorkspaceId)}
        onSelectMode={switchSource}
        baseId="dsh-ss-sandbox-src"
        t={t}
      />

      <SectionHeader
        title={t('sessionSettings.sandbox.title')}
        description={t('sessionSettings.sandbox.subtitle')}
      />

      {effectiveMode && effectiveMode !== 'workspace-write' ? (
        <Banner
          tone="warn"
          role="status"
          description={t('sessionSettings.sandbox.modeHint')}
        />
      ) : null}

      {!currentWorkspaceId ? (
        <Banner
          tone="info"
          role="status"
          description={t('sessionSettings.sandbox.noWorkspaceHint')}
        />
      ) : null}

      {skipped.length > 0 ? (
        <Banner
          tone="warn"
          role="alert"
          title={t('sessionSettings.sandbox.skippedTitle')}
        >
          <ul className="dsh-ss-banner-list">
            {skipped.map((entry) => (
              <li key={entry.path}>
                <code className="dsh-ss-mono">{entry.path}</code>
                {`: ${entry.reason}`}
              </li>
            ))}
          </ul>
        </Banner>
      ) : null}

      {templatesError ? (
        <Banner tone="error" role="alert" description={templatesError} />
      ) : null}

      <ListShell>
        <ListHeader
          leading={<span>{t('sessionSettings.sandbox.templatesLabel')}</span>}
          trailing={
            <>
              <Button
                variant="ghost"
                size="sm"
                disabled={rows.length === 0}
                icon={
                  copiedDraft ? <IconCheck size={12} /> : <IconCopy size={12} />
                }
                onClick={() => {
                  const payload = formatSandboxEntries(
                    fromDrafts(rows),
                    t('sessionSettings.sandbox.templatesExportTitle'),
                  )
                  void copy(payload, 'sandbox-draft')
                }}
              >
                {copiedDraft
                  ? t('sessionSettings.sandbox.templatesCopied')
                  : t('sessionSettings.sandbox.templatesExport')}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                icon={<IconSettings size={12} />}
                onClick={() => setTemplatesModalOpen(true)}
              >
                {t('sessionSettings.sandbox.templatesManage')}
              </Button>
            </>
          }
        />
        <div className="dsh-ss-sandbox-templates-body">
          <p className="dsh-ss-sandbox-hint">
            {t('sessionSettings.sandbox.templatesHint')}
          </p>
          {renderPresetRow(
            'builtin',
            t('sessionSettings.sandbox.templatesBuiltin'),
            builtinGroups,
          )}
          {renderPresetRow(
            'custom',
            t('sessionSettings.sandbox.templatesCustom'),
            userGroups,
          )}
        </div>
      </ListShell>

      {rows.length === 0 && isReadonly ? (
        <EmptyState
          icon={<IconFolder size={16} />}
          title={t('sessionSettings.sandbox.emptyInherited')}
        />
      ) : (
        <ListShell>
          {rows.length === 0 ? (
            <ListRow muted secondary={t('sessionSettings.sandbox.empty')} />
          ) : (
            rows.map((row) => {
              const isArmed = armedRowKey === row.key
              return (
                <ListRow
                  key={row.key}
                  actions={
                    !isReadonly ? (
                      <Button
                        variant={isArmed ? 'danger' : 'ghost'}
                        size="sm"
                        icon={<IconTrash size={13} />}
                        aria-label={
                          isArmed
                            ? t('sessionSettings.sandbox.removeConfirm')
                            : t('sessionSettings.sandbox.remove')
                        }
                        onClick={() => handleRemoveClick(row.key)}
                        onBlur={() => {
                          if (isArmed) disarmRow()
                        }}
                      >
                        {isArmed
                          ? t('sessionSettings.sandbox.removeConfirm')
                          : t('sessionSettings.sandbox.remove')}
                      </Button>
                    ) : undefined
                  }
                >
                  <div className="dsh-ss-sandbox-entry-fields">
                    <Input
                      size="sm"
                      mono
                      value={row.path}
                      disabled={isReadonly}
                      placeholder={t('sessionSettings.sandbox.pathPlaceholder')}
                      onFocus={disarmRow}
                      onChange={(event) =>
                        updateRow(row.key, { path: event.target.value })
                      }
                    />
                    <Input
                      size="sm"
                      value={row.description ?? ''}
                      disabled={isReadonly}
                      placeholder={t('sessionSettings.sandbox.descPlaceholder')}
                      onFocus={disarmRow}
                      onChange={(event) =>
                        updateRow(row.key, { description: event.target.value })
                      }
                    />
                  </div>
                </ListRow>
              )
            })
          )}

          {!isReadonly ? (
            <ListRow
              actions={
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!pathDraft.trim()}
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
                  placeholder={t('sessionSettings.sandbox.pathPlaceholder')}
                  onChange={(event) => setPathDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') addRow()
                  }}
                />
                <Input
                  size="sm"
                  value={descDraft}
                  placeholder={t('sessionSettings.sandbox.descPlaceholder')}
                  onChange={(event) => setDescDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') addRow()
                  }}
                />
              </div>
            </ListRow>
          ) : null}
        </ListShell>
      )}

      <p className="dsh-ss-sandbox-hint">
        {t('sessionSettings.sandbox.pathHint')}
      </p>

      <SandboxTemplatesModal
        open={templatesModalOpen}
        templates={userTemplates}
        builtinNames={builtinNames}
        error={templatesError}
        onClose={() => setTemplatesModalOpen(false)}
        onCreate={onCreateTemplate}
        onRemove={onRemoveTemplate}
        t={t}
      />
    </div>
  )
}
