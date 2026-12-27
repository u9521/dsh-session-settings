import { useEffect, useId, useState } from 'react'
import type {
  EnvEntry,
  GlobalMcpServerConfig,
  McpTransportType,
  TranslateFn,
} from '../../types/index.ts'
import {
  Badge,
  Banner,
  Button,
  Field,
  IconChecklist,
  IconChevronDown,
  IconChevronRight,
  IconPlay,
  Input,
  KeyValueEditor,
  Modal,
  Select,
  Switch,
  Textarea,
} from '../../ui/index.ts'
import { parseArgs, reconcileArgsDraft } from '../../utils/index.ts'

export interface McpServerFormModalProps {
  open: boolean
  isEditing: boolean
  server: Partial<GlobalMcpServerConfig>
  onChange: (server: Partial<GlobalMcpServerConfig>) => void
  envEntries: EnvEntry[]
  onEnvChange: (entries: EnvEntry[]) => void
  headerEntries: EnvEntry[]
  onHeaderChange: (entries: EnvEntry[]) => void
  saving: boolean
  testing: boolean
  error?: string
  testResult?: { ok: boolean; message: string } | null
  showAdvanced: boolean
  onToggleAdvanced: () => void
  onTest: () => void
  onOpenTools: () => void
  onClose: () => void
  onSave: () => void
  t: TranslateFn
}

export function McpServerFormModal({
  open,
  isEditing,
  server,
  onChange,
  envEntries,
  onEnvChange,
  headerEntries,
  onHeaderChange,
  saving,
  testing,
  error,
  testResult,
  showAdvanced,
  onToggleAdvanced,
  onTest,
  onOpenTools,
  onClose,
  onSave,
  t,
}: McpServerFormModalProps) {
  const idFieldId = useId()
  const nameFieldId = useId()
  const descFieldId = useId()
  const transportFieldId = useId()
  const commandFieldId = useId()
  const argsFieldId = useId()
  const cwdFieldId = useId()
  const urlFieldId = useId()
  const timeoutFieldId = useId()
  const initDelayFieldId = useId()
  const maxDelayFieldId = useId()
  const maxAttemptsFieldId = useId()

  const [argsDraft, setArgsDraft] = useState<string>(() =>
    (server.args ?? []).join('\n'),
  )
  useEffect(() => {
    setArgsDraft((current) => reconcileArgsDraft(current, server.args ?? []))
  }, [server.args])

  const detectedInfo = server.serverInfo
  const detectedId = detectedInfo?.name
    ? detectedInfo.name
        .toLowerCase()
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .slice(0, 64)
    : ''
  const detectedName = detectedInfo?.title || detectedInfo?.name || ''
  const detectedDesc = detectedInfo?.description || ''

  const canAutofillId = Boolean(detectedId && detectedId !== server.id)
  const canAutofillName = Boolean(detectedName && detectedName !== server.name)
  const canAutofillDesc = Boolean(
    detectedDesc && detectedDesc !== server.description,
  )

  const disabledCount = Array.isArray(server.disabledTools)
    ? server.disabledTools.length
    : 0
  const reconnectEnabled = server.reconnect?.enabled !== false

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!saving) onClose()
      }}
      title={
        isEditing
          ? t('mcpServers.form.editTitle')
          : t('mcpServers.form.addTitle')
      }
      closeLabel={t('mcpServers.primitives.close')}
      size="md"
      dismissible={!saving}
      footer={
        <div className="dsh-ss-mcp-modal-footer">
          <div className="dsh-ss-mcp-modal-footer-left">
            <Button
              variant="secondary"
              size="sm"
              loading={testing}
              disabled={saving}
              icon={<IconPlay size={14} />}
              title={t('mcpServers.actions.test')}
              onClick={onTest}
            >
              {testing
                ? t('mcpServers.actions.testing')
                : t('mcpServers.actions.test')}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={testing || saving}
              icon={<IconChecklist size={14} />}
              title={t('mcpServers.actions.toolsList')}
              onClick={onOpenTools}
            >
              <span>{t('mcpServers.actions.toolsList')}</span>
              {disabledCount > 0 ? (
                <Badge variant="danger" className="dsh-ss-num">
                  {disabledCount}
                </Badge>
              ) : null}
            </Button>
          </div>
          <div className="dsh-ss-mcp-modal-footer-right">
            <Button variant="secondary" disabled={saving} onClick={onClose}>
              {t('mcpServers.actions.cancel')}
            </Button>
            <Button
              variant="primary"
              loading={saving}
              disabled={testing}
              onClick={onSave}
            >
              {saving
                ? t('mcpServers.actions.saving')
                : t('mcpServers.actions.save')}
            </Button>
          </div>
        </div>
      }
    >
      <div className="dsh-ss-mcp-form-body">
        {error ? <Banner tone="error" description={error} /> : null}
        {testResult ? (
          <Banner
            tone={testResult.ok ? 'success' : 'error'}
            description={testResult.message}
          />
        ) : null}

        <div className="dsh-ss-mcp-form-grid-2">
          <Field
            label={t('mcpServers.form.id')}
            htmlFor={idFieldId}
            required
            extra={
              canAutofillId ? (
                <Button
                  variant="ghost"
                  size="sm"
                  title={t('mcpServers.form.fillDetected', {
                    value: detectedId,
                  })}
                  onClick={() => onChange({ ...server, id: detectedId })}
                >
                  {t('mcpServers.form.autoFill')}
                </Button>
              ) : undefined
            }
          >
            <Input
              id={idFieldId}
              mono
              placeholder={t('mcpServers.form.idPlaceholder')}
              value={server.id ?? ''}
              onChange={(evt) => onChange({ ...server, id: evt.target.value })}
            />
          </Field>

          <Field
            label={t('mcpServers.form.name')}
            htmlFor={nameFieldId}
            extra={
              canAutofillName ? (
                <Button
                  variant="ghost"
                  size="sm"
                  title={t('mcpServers.form.fillDetected', {
                    value: detectedName,
                  })}
                  onClick={() => onChange({ ...server, name: detectedName })}
                >
                  {t('mcpServers.form.autoFill')}
                </Button>
              ) : undefined
            }
          >
            <Input
              id={nameFieldId}
              placeholder={t('mcpServers.form.namePlaceholder')}
              value={server.name ?? ''}
              onChange={(evt) =>
                onChange({ ...server, name: evt.target.value })
              }
            />
          </Field>
        </div>

        <Field
          label={t('mcpServers.form.description')}
          htmlFor={descFieldId}
          full
          extra={
            canAutofillDesc ? (
              <Button
                variant="ghost"
                size="sm"
                title={t('mcpServers.form.fillDetected', {
                  value: detectedDesc,
                })}
                onClick={() =>
                  onChange({ ...server, description: detectedDesc })
                }
              >
                {t('mcpServers.form.autoFill')}
              </Button>
            ) : undefined
          }
        >
          <Input
            id={descFieldId}
            placeholder={t('mcpServers.form.descriptionPlaceholder')}
            value={server.description ?? ''}
            onChange={(evt) =>
              onChange({ ...server, description: evt.target.value })
            }
          />
        </Field>

        <Field
          label={t('mcpServers.form.transport')}
          htmlFor={transportFieldId}
          full
        >
          <Select
            id={transportFieldId}
            value={server.transport ?? 'stdio'}
            onChange={(evt) =>
              onChange({
                ...server,
                transport: evt.target.value as McpTransportType,
              })
            }
          >
            <option value="stdio">{t('mcpServers.form.transportStdio')}</option>
            <option value="streamable-http">
              {t('mcpServers.form.transportHttp')}
            </option>
          </Select>
        </Field>

        {server.transport === 'stdio' ? (
          <>
            <Field
              label={t('mcpServers.form.command')}
              htmlFor={commandFieldId}
              required
              full
            >
              <Input
                id={commandFieldId}
                mono
                placeholder={t('mcpServers.form.commandPlaceholder')}
                value={server.command ?? ''}
                onChange={(evt) =>
                  onChange({ ...server, command: evt.target.value })
                }
              />
            </Field>

            <Field label={t('mcpServers.form.args')} htmlFor={argsFieldId} full>
              <Textarea
                id={argsFieldId}
                mono
                rows={3}
                placeholder={t('mcpServers.form.argsPlaceholder')}
                value={argsDraft}
                onChange={(evt) => {
                  const next = evt.target.value
                  setArgsDraft(next)
                  onChange({ ...server, args: parseArgs(next) })
                }}
              />
            </Field>

            <Field label={t('mcpServers.form.cwd')} htmlFor={cwdFieldId} full>
              <Input
                id={cwdFieldId}
                mono
                placeholder={t('mcpServers.form.cwdPlaceholder')}
                value={server.cwd ?? ''}
                onChange={(evt) =>
                  onChange({ ...server, cwd: evt.target.value })
                }
              />
            </Field>

            <Field label={t('mcpServers.form.env')} full>
              <KeyValueEditor
                entries={envEntries}
                onChange={onEnvChange}
                keyPlaceholder={t('mcpServers.form.envKey')}
                valuePlaceholder={t('mcpServers.form.envValue')}
                addLabel={t('mcpServers.form.addEnv')}
                deleteLabel={t('mcpServers.actions.delete')}
              />
            </Field>
          </>
        ) : (
          <>
            <Field
              label={t('mcpServers.form.url')}
              htmlFor={urlFieldId}
              required
              full
            >
              <Input
                id={urlFieldId}
                mono
                placeholder={t('mcpServers.form.urlPlaceholder')}
                value={server.url ?? ''}
                onChange={(evt) =>
                  onChange({ ...server, url: evt.target.value })
                }
              />
            </Field>

            <Field label={t('mcpServers.form.headers')} full>
              <KeyValueEditor
                entries={headerEntries}
                onChange={onHeaderChange}
                keyPlaceholder={t('mcpServers.form.headerKey')}
                valuePlaceholder={t('mcpServers.form.headerValue')}
                addLabel={t('mcpServers.form.addHeader')}
                deleteLabel={t('mcpServers.actions.delete')}
              />
            </Field>
          </>
        )}

        <div className="dsh-ss-mcp-advanced-box">
          <button
            type="button"
            className="dsh-ss-mcp-advanced-toggle"
            aria-expanded={showAdvanced}
            onClick={onToggleAdvanced}
          >
            <span className="dsh-ss-mcp-advanced-heading">
              {showAdvanced ? (
                <IconChevronDown size={14} />
              ) : (
                <IconChevronRight size={14} />
              )}
              <span>{t('mcpServers.form.advancedTitle')}</span>
            </span>
            <Badge variant="neutral">
              {showAdvanced
                ? t('mcpServers.form.collapseAdvanced')
                : t('mcpServers.form.expandAdvanced')}
            </Badge>
          </button>

          {showAdvanced ? (
            <div className="dsh-ss-mcp-advanced-body">
              <Field
                label={t('mcpServers.form.toolCallTimeoutMs')}
                htmlFor={timeoutFieldId}
                hint={t('mcpServers.form.toolCallTimeoutMsDesc')}
                full
              >
                <Input
                  id={timeoutFieldId}
                  type="number"
                  min={1000}
                  step={1000}
                  mono
                  placeholder={t(
                    'mcpServers.form.toolCallTimeoutMsPlaceholder',
                  )}
                  value={
                    server.toolCallTimeoutMs !== undefined
                      ? String(server.toolCallTimeoutMs)
                      : ''
                  }
                  onChange={(evt) =>
                    onChange({
                      ...server,
                      toolCallTimeoutMs: evt.target.value
                        ? parseInt(evt.target.value, 10)
                        : undefined,
                    })
                  }
                />
              </Field>

              <div className="dsh-ss-mcp-switch-row">
                <div className="dsh-ss-mcp-switch-copy">
                  <div className="dsh-ss-mcp-switch-title">
                    {t('mcpServers.form.failOnStartupError')}
                  </div>
                  <div className="dsh-ss-mcp-switch-desc">
                    {t('mcpServers.form.failOnStartupErrorDesc')}
                  </div>
                </div>
                <Switch
                  checked={Boolean(server.failOnStartupError)}
                  label={t('mcpServers.form.failOnStartupError')}
                  onChange={(checked) =>
                    onChange({ ...server, failOnStartupError: checked })
                  }
                />
              </div>

              <div className="dsh-ss-mcp-switch-row">
                <div className="dsh-ss-mcp-switch-copy">
                  <div className="dsh-ss-mcp-switch-title">
                    {t('mcpServers.form.reconnectEnabled')}
                  </div>
                  <div className="dsh-ss-mcp-switch-desc">
                    {t('mcpServers.form.reconnectEnabledDesc')}
                  </div>
                </div>
                <Switch
                  checked={reconnectEnabled}
                  label={t('mcpServers.form.reconnectEnabled')}
                  onChange={(checked) =>
                    onChange({
                      ...server,
                      reconnect: { ...server.reconnect, enabled: checked },
                    })
                  }
                />
              </div>

              {reconnectEnabled ? (
                <div className="dsh-ss-mcp-form-grid-3">
                  <Field
                    label={t('mcpServers.form.reconnectInitialDelayMs')}
                    htmlFor={initDelayFieldId}
                  >
                    <Input
                      id={initDelayFieldId}
                      type="number"
                      min={1}
                      step={100}
                      mono
                      placeholder={t(
                        'mcpServers.form.reconnectInitialDelayMsPlaceholder',
                      )}
                      value={
                        server.reconnect?.initialDelayMs !== undefined
                          ? String(server.reconnect.initialDelayMs)
                          : ''
                      }
                      onChange={(evt) =>
                        onChange({
                          ...server,
                          reconnect: {
                            ...server.reconnect,
                            initialDelayMs: evt.target.value
                              ? parseInt(evt.target.value, 10)
                              : undefined,
                          },
                        })
                      }
                    />
                  </Field>

                  <Field
                    label={t('mcpServers.form.reconnectMaxDelayMs')}
                    htmlFor={maxDelayFieldId}
                  >
                    <Input
                      id={maxDelayFieldId}
                      type="number"
                      min={1}
                      step={1000}
                      mono
                      placeholder={t(
                        'mcpServers.form.reconnectMaxDelayMsPlaceholder',
                      )}
                      value={
                        server.reconnect?.maxDelayMs !== undefined
                          ? String(server.reconnect.maxDelayMs)
                          : ''
                      }
                      onChange={(evt) =>
                        onChange({
                          ...server,
                          reconnect: {
                            ...server.reconnect,
                            maxDelayMs: evt.target.value
                              ? parseInt(evt.target.value, 10)
                              : undefined,
                          },
                        })
                      }
                    />
                  </Field>

                  <Field
                    label={t('mcpServers.form.reconnectMaxAttempts')}
                    htmlFor={maxAttemptsFieldId}
                  >
                    <Input
                      id={maxAttemptsFieldId}
                      type="number"
                      min={1}
                      step={1}
                      mono
                      placeholder={t(
                        'mcpServers.form.reconnectMaxAttemptsPlaceholder',
                      )}
                      value={
                        server.reconnect?.maxAttempts !== undefined
                          ? String(server.reconnect.maxAttempts)
                          : ''
                      }
                      onChange={(evt) =>
                        onChange({
                          ...server,
                          reconnect: {
                            ...server.reconnect,
                            maxAttempts: evt.target.value
                              ? parseInt(evt.target.value, 10)
                              : undefined,
                          },
                        })
                      }
                    />
                  </Field>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </Modal>
  )
}
