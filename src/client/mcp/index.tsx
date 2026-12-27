import { useCallback, useMemo, useRef, useState, type ChangeEvent } from 'react'
import { toDocument } from '../../shared/mcpDocument.ts'
import { ServerIcon } from '../components/index.ts'
import { useLocaleRuntime } from '../locales/index.ts'
import {
  API_ENDPOINTS,
  API_METHODS,
  type EnvEntry,
  type GlobalMcpServerConfig,
  type McpCachedView,
  type McpImportResult,
  type McpImportSkip,
  type McpServersSettingsTabProps,
  type McpServerView,
} from '../types/index.ts'
import {
  Banner,
  Button,
  ConfirmDialog,
  EmptyState,
  IconButton,
  IconDownload,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconServer,
  IconUpload,
  ListHeader,
  ListShell,
  PageShell,
  PortalProvider,
  SearchInput,
  SkeletonList,
  SummaryStrip,
  useCopyFeedback,
} from '../ui/index.ts'
import { EMPTY_DISCOVERY, toMcpServerView } from '../utils/mcpDiscovery.ts'
import { McpImportExportModal } from './components/McpImportExportModal.tsx'
import type { McpPrimitiveTab } from './components/McpPrimitivesTabs.tsx'
import { McpPromptPanel } from './components/McpPromptPanel.tsx'
import { McpResourcePanel } from './components/McpResourcePanel.tsx'
import { McpSaveConfirmModal } from './components/McpSaveConfirmModal.tsx'
import { McpServerCard } from './components/McpServerCard.tsx'
import { McpServerFormModal } from './components/McpServerFormModal.tsx'
import { McpToolsModal } from './components/McpToolsModal.tsx'
import { probeServer, serverPatch, useMcpDiscovery } from './discovery.ts'
import { useMcpServers } from './hooks/useMcpServers.ts'
import { MCP_STYLES } from './styles.ts'

export { MCP_STYLES }

async function fetchCachedDisabledTools(
  serverId: string,
): Promise<string[] | undefined> {
  try {
    const res = await fetch(
      `${API_ENDPOINTS.mcpServersCache}?id=${encodeURIComponent(serverId)}`,
    )
    if (!res.ok) return undefined
    const data = (await res.json()) as Partial<McpCachedView>
    if (!data?.ok || !Array.isArray(data.disabledTools)) return undefined
    return data.disabledTools
  } catch {
    return undefined
  }
}

export function McpServersSettingsTab({
  t: propT,
  close: _close,
  locale,
  notify,
  useDocumentPortal,
  embedded = false,
}: McpServersSettingsTabProps) {
  const localeRuntime = useLocaleRuntime(locale)
  const t = locale ? localeRuntime.t : propT

  const {
    servers,
    setServers,
    loading,
    error,
    successMsg,
    setSuccessMsg,
    loadServers,
    pendingDeleteServer,
    deleting,
    requestDelete,
    cancelDelete,
    confirmDelete,
    handleTest,
    testingId,
    testResults,
    executeSave,
  } = useMcpServers(t, notify)

  const [search, setSearch] = useState('')

  // Form modal state
  const [formOpen, setFormOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editingOriginalId, setEditingOriginalId] = useState<string | null>(
    null,
  )
  const [formServer, setFormServer] = useState<Partial<GlobalMcpServerConfig>>({
    transport: 'stdio',
  })
  const [envEntries, setEnvEntries] = useState<EnvEntry[]>([])
  const [headerEntries, setHeaderEntries] = useState<EnvEntry[]>([])
  const [formSaving, setFormSaving] = useState(false)
  const [formTesting, setFormTesting] = useState(false)
  const [formError, setFormError] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [formTestResult, setFormTestResult] = useState<{
    ok: boolean
    message: string
  } | null>(null)
  const editFetchSeqRef = useRef(0)

  // Save confirmation modal state (for pre-save test failures)
  const [saveConfirm, setSaveConfirm] = useState<{
    open: boolean
    message: string
    payload: GlobalMcpServerConfig
  } | null>(null)

  // Import modal state
  const [importOpen, setImportOpen] = useState(false)
  const [importText, setImportText] = useState('')
  const [importing, setImporting] = useState(false)
  const [importError, setImportError] = useState('')
  const [importSkipped, setImportSkipped] = useState<McpImportSkip[]>([])

  // Tools modal state
  const [toolsModalOpen, setToolsModalOpen] = useState(false)
  const [primitiveTab, setPrimitiveTab] = useState<McpPrimitiveTab>('tools')
  const [toolsTargetServer, setToolsTargetServer] =
    useState<Partial<GlobalMcpServerConfig> | null>(null)
  const [toolsSource, setToolsSource] = useState<'card' | 'form'>('card')
  const [toolsDisabledSet, setToolsDisabledSet] = useState<Set<string>>(
    () => new Set(),
  )
  const [toolsSaving, setToolsSaving] = useState(false)
  const [toolsSaveError, setToolsSaveError] = useState('')
  const toolsFetchSeqRef = useRef(0)
  const toolsDirtyRef = useRef(false)

  const reportSuccess = useCallback(
    (message: string) => {
      setSuccessMsg(message)
      notify?.(message, true)
    },
    [setSuccessMsg, notify],
  )

  const summaryCounts = useMemo(() => {
    let connected = 0
    let enabled = 0
    for (const server of servers) {
      const state = server.runtime?.connection?.state
      if (state === 'connected') connected += 1
      if (state !== 'closed' && !server.runtime?.lastError) enabled += 1
    }
    return { configured: servers.length, enabled, connected }
  }, [servers])

  const filteredServers = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return servers
    return servers.filter((server) => {
      const haystacks = [
        server.name,
        server.id,
        server.description,
        server.command,
        server.url,
        server.serverInfo?.description,
      ]
      return haystacks.some((value) => (value ?? '').toLowerCase().includes(q))
    })
  }, [servers, search])

  const existingServerIds = useMemo(
    () => servers.map((server) => server.id),
    [servers],
  )

  const buildServerPayload = (): Partial<GlobalMcpServerConfig> => {
    const envMap: Record<string, string> = {}
    for (const item of envEntries) {
      if (item.key.trim()) envMap[item.key.trim()] = item.value
    }
    const headerMap: Record<string, string> = {}
    for (const item of headerEntries) {
      if (item.key.trim()) headerMap[item.key.trim()] = item.value
    }
    return {
      id: formServer.id?.trim() || '',
      name: formServer.name?.trim() || '',
      description: formServer.description?.trim() || undefined,
      transport: formServer.transport || 'stdio',
      command:
        formServer.transport === 'stdio'
          ? formServer.command?.trim()
          : undefined,
      args:
        formServer.transport === 'stdio' ? formServer.args || [] : undefined,
      cwd:
        formServer.transport === 'stdio'
          ? formServer.cwd?.trim() || undefined
          : undefined,
      env:
        formServer.transport === 'stdio' && Object.keys(envMap).length > 0
          ? envMap
          : undefined,
      url:
        formServer.transport !== 'stdio' ? formServer.url?.trim() : undefined,
      headers:
        formServer.transport !== 'stdio' && Object.keys(headerMap).length > 0
          ? headerMap
          : undefined,
      toolCallTimeoutMs:
        formServer.toolCallTimeoutMs && formServer.toolCallTimeoutMs > 0
          ? Number(formServer.toolCallTimeoutMs)
          : undefined,
      failOnStartupError: Boolean(formServer.failOnStartupError),
      reconnect: formServer.reconnect,
      disabledTools: Array.isArray(formServer.disabledTools)
        ? formServer.disabledTools
        : [],
      detectedTransport: formServer.detectedTransport,
      serverInfo: formServer.serverInfo,
    }
  }

  const handleOpenAdd = () => {
    editFetchSeqRef.current += 1
    setIsEditing(false)
    setEditingOriginalId(null)
    setShowAdvanced(false)
    setFormServer({
      id: '',
      name: '',
      description: '',
      transport: 'stdio',
      command: '',
      args: [],
      cwd: '',
      url: '',
      toolCallTimeoutMs: undefined,
      failOnStartupError: false,
      reconnect: {
        enabled: true,
        initialDelayMs: undefined,
        maxDelayMs: undefined,
        maxAttempts: undefined,
      },
      disabledTools: [],
    })
    setEnvEntries([])
    setHeaderEntries([])
    setFormError('')
    setFormTestResult(null)
    setFormOpen(true)
  }

  const handleOpenEdit = (server: McpServerView) => {
    const seq = ++editFetchSeqRef.current
    setIsEditing(true)
    setEditingOriginalId(server.id)
    setShowAdvanced(
      Boolean(
        server.toolCallTimeoutMs ||
        server.failOnStartupError ||
        (server.reconnect &&
          (server.reconnect.enabled === false ||
            server.reconnect.initialDelayMs !== undefined ||
            server.reconnect.maxDelayMs !== undefined ||
            server.reconnect.maxAttempts !== undefined)),
      ),
    )
    setFormServer({
      ...server,
      reconnect: {
        enabled: server.reconnect?.enabled !== false,
        initialDelayMs: server.reconnect?.initialDelayMs,
        maxDelayMs: server.reconnect?.maxDelayMs,
        maxAttempts: server.reconnect?.maxAttempts,
      },
      disabledTools: [],
    })
    setEnvEntries(
      server.env
        ? Object.entries(server.env).map(([key, value]) => ({ key, value }))
        : [],
    )
    setHeaderEntries(
      server.headers
        ? Object.entries(server.headers).map(([key, value]) => ({ key, value }))
        : [],
    )
    setFormError('')
    setFormTestResult(null)
    setFormOpen(true)

    // Hydrate the stored disabledTools list from the cache endpoint so saving
    // edits never clears tools that the sanitized list view omitted.
    void fetchCachedDisabledTools(server.id).then((disabled) => {
      if (editFetchSeqRef.current !== seq || !disabled) return
      setFormServer((prev) => ({ ...prev, disabledTools: disabled }))
    })
  }

  const handleFormTest = async () => {
    setFormError('')
    setFormTestResult(null)
    if (formServer.transport === 'stdio' && !formServer.command?.trim()) {
      setFormError(t('mcpServers.form.errorCommandRequired'))
      return
    }
    if (formServer.transport !== 'stdio' && !formServer.url?.trim()) {
      setFormError(t('mcpServers.form.errorUrlRequired'))
      return
    }

    const built = buildServerPayload()
    const serverObj: Partial<GlobalMcpServerConfig> = {
      ...built,
      id: built.id || 'modal_test',
    }

    setFormTesting(true)
    try {
      const probe = await probeServer(serverObj)
      setFormTestResult({
        ok: probe.ok,
        message:
          probe.message ||
          (probe.ok
            ? t('mcpServers.notices.connectionOk')
            : t('mcpServers.notices.connectionFailed')),
      })
      if (probe.ok) {
        const data = probe.discovery ?? EMPTY_DISCOVERY
        setFormServer((prev) => {
          const updated: Partial<GlobalMcpServerConfig> = {
            ...prev,
            detectedTransport: data.detectedTransport || prev.detectedTransport,
            serverInfo: data.serverInfo || prev.serverInfo,
            lastTestedAt: Date.now(),
          }
          if (!isEditing) {
            const detectedId = data.serverInfo?.name
              ? data.serverInfo.name
                  .toLowerCase()
                  .replace(/[^a-zA-Z0-9_-]/g, '_')
                  .slice(0, 64)
              : ''
            const detectedName =
              data.serverInfo?.title || data.serverInfo?.name || ''
            const detectedDesc = data.serverInfo?.description || ''

            if (!updated.id?.trim() && detectedId) updated.id = detectedId
            if (!updated.name?.trim() && detectedName) {
              updated.name = detectedName
            }
            if (!updated.description?.trim() && detectedDesc) {
              updated.description = detectedDesc
            }
          }
          return updated
        })
      }
    } catch (err: unknown) {
      setFormTestResult({
        ok: false,
        message: err instanceof Error ? err.message : String(err),
      })
    } finally {
      setFormTesting(false)
    }
  }

  const handleOpenTools = (
    server: Partial<GlobalMcpServerConfig>,
    source: 'card' | 'form' = 'card',
  ) => {
    const seq = ++toolsFetchSeqRef.current
    toolsDirtyRef.current = false
    setToolsTargetServer(server)
    setToolsSource(source)
    setToolsDisabledSet(
      new Set(Array.isArray(server.disabledTools) ? server.disabledTools : []),
    )
    setToolsModalOpen(true)
    setPrimitiveTab('tools')
    setToolsSaveError('')

    if (source === 'card' && server.id) {
      void fetchCachedDisabledTools(server.id).then((disabled) => {
        if (
          toolsFetchSeqRef.current !== seq ||
          toolsDirtyRef.current ||
          !disabled
        ) {
          return
        }
        setToolsDisabledSet(new Set(disabled))
        setToolsTargetServer((prev) =>
          prev && prev.id === server.id
            ? { ...prev, disabledTools: disabled }
            : prev,
        )
      })
    }
  }

  const handleFormOpenTools = () => {
    if (formServer.transport === 'stdio' && !formServer.command?.trim()) {
      setFormError(t('mcpServers.form.errorCommandRequired'))
      return
    }
    if (formServer.transport !== 'stdio' && !formServer.url?.trim()) {
      setFormError(t('mcpServers.form.errorUrlRequired'))
      return
    }
    const built = buildServerPayload()
    handleOpenTools(
      {
        ...built,
        id: built.id || 'modal_tools',
        name: built.name || 'MCP Server',
      },
      'form',
    )
  }

  const mcp = useMcpDiscovery({ server: toolsTargetServer, t })
  const discovery = mcp.discovery
  const discoveryStatus = mcp.state.status
  const discoveryError =
    mcp.state.status === 'error' ? mcp.state.message : undefined

  const refreshDiscovery = useCallback(async () => {
    const result = await mcp.refresh()
    if (!result) return
    const id = toolsTargetServer?.id
    if (!id) return
    const patch = serverPatch(result)
    setServers((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)),
    )
    setToolsTargetServer((prev) => (prev ? { ...prev, ...patch } : prev))
  }, [mcp, setServers, toolsTargetServer?.id])

  const { copiedKey, copy } = useCopyFeedback()

  const handleCopyPrimitive = useCallback(
    (text: string, key: string) => {
      void copy(text, key)
    },
    [copy],
  )

  const handleToggleTool = (toolName: string) => {
    toolsDirtyRef.current = true
    setToolsDisabledSet((prev) => {
      const next = new Set(prev)
      if (next.has(toolName)) next.delete(toolName)
      else next.add(toolName)
      return next
    })
  }

  const handleToggleAllTools = (enableAll: boolean) => {
    toolsDirtyRef.current = true
    if (enableAll) setToolsDisabledSet(new Set())
    else setToolsDisabledSet(new Set(discovery.tools.map((tool) => tool.name)))
  }

  const handleSaveToolsModal = async () => {
    const disabledArray = Array.from(toolsDisabledSet)
    if (toolsSource === 'form') {
      setFormServer((prev) => ({ ...prev, disabledTools: disabledArray }))
      setToolsModalOpen(false)
      reportSuccess(t('mcpServers.toolsModal.saveSuccess'))
      return
    }

    if (!toolsTargetServer?.id) {
      setToolsModalOpen(false)
      return
    }

    setToolsSaving(true)
    setToolsSaveError('')
    try {
      const targetServer =
        servers.find((s) => s.id === toolsTargetServer.id) ?? toolsTargetServer
      const updatedServer: GlobalMcpServerConfig = {
        ...targetServer,
        id: toolsTargetServer.id,
        name: targetServer.name || toolsTargetServer.id,
        transport: targetServer.transport || 'stdio',
        disabledTools: disabledArray,
      }

      const res = await fetch(API_ENDPOINTS.mcpServersEdit, {
        method: API_METHODS.mcpServersEdit,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ server: updatedServer }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        server?: GlobalMcpServerConfig | McpServerView
        error?: string
      }
      if (res.ok && data.ok) {
        const nextView = data.server
          ? toMcpServerView(data.server)
          : toMcpServerView(updatedServer)
        setServers((prev) =>
          prev.map((s) => (s.id === updatedServer.id ? nextView : s)),
        )
        setToolsModalOpen(false)
        reportSuccess(t('mcpServers.toolsModal.saveSuccess'))
      } else {
        setToolsSaveError(data.error || t('mcpServers.notices.saveFailed'))
      }
    } catch (err: unknown) {
      setToolsSaveError(err instanceof Error ? err.message : String(err))
    } finally {
      setToolsSaving(false)
    }
  }

  const handleSaveForm = async () => {
    setFormError('')
    const trimmedId = formServer.id?.trim() || ''
    if (!trimmedId) {
      setFormError(t('mcpServers.form.errorIdRequired'))
      return
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(trimmedId)) {
      setFormError(t('mcpServers.form.errorIdInvalid'))
      return
    }
    const conflict = servers.some(
      (s) =>
        s.id.toLowerCase() === trimmedId.toLowerCase() &&
        (!isEditing || s.id.toLowerCase() !== editingOriginalId?.toLowerCase()),
    )
    if (conflict) {
      setFormError(t('mcpServers.form.errorIdExists', { id: trimmedId }))
      return
    }
    if (formServer.transport === 'stdio' && !formServer.command?.trim()) {
      setFormError(t('mcpServers.form.errorCommandRequired'))
      return
    }
    if (formServer.transport !== 'stdio' && !formServer.url?.trim()) {
      setFormError(t('mcpServers.form.errorUrlRequired'))
      return
    }

    const built = buildServerPayload()
    const payload: GlobalMcpServerConfig = {
      ...built,
      id: trimmedId,
      name: built.name || trimmedId,
      transport: built.transport || 'stdio',
    }

    setFormSaving(true)
    try {
      const probe = await probeServer(payload)
      if (probe.ok) {
        if (probe.discovery) {
          payload.detectedTransport =
            probe.discovery.detectedTransport || payload.detectedTransport
          payload.serverInfo = probe.discovery.serverInfo || payload.serverInfo
        }
        payload.lastTestedAt = Date.now()
        const saveRes = await executeSave(
          payload,
          isEditing && editingOriginalId ? editingOriginalId : undefined,
        )
        if (saveRes.ok) setFormOpen(false)
        else setFormError(saveRes.error || t('mcpServers.notices.saveFailed'))
      } else {
        setSaveConfirm({
          open: true,
          message: probe.message || t('mcpServers.notices.connectionFailed'),
          payload,
        })
      }
    } finally {
      setFormSaving(false)
    }
  }

  const handleConfirmSave = async (payload: GlobalMcpServerConfig) => {
    setFormSaving(true)
    setSaveConfirm(null)
    const saveRes = await executeSave(
      payload,
      isEditing && editingOriginalId ? editingOriginalId : undefined,
    )
    setFormSaving(false)
    if (saveRes.ok) setFormOpen(false)
    else setFormError(saveRes.error || t('mcpServers.notices.saveFailed'))
  }

  const handleExport = async () => {
    const fullServers: GlobalMcpServerConfig[] = await Promise.all(
      servers.map(async (server) => {
        if ((server.disabledToolCount ?? 0) === 0) return server
        const disabled = await fetchCachedDisabledTools(server.id)
        return disabled ? { ...server, disabledTools: disabled } : server
      }),
    )
    const jsonStr = JSON.stringify(toDocument(fullServers), null, 2)
    const blob = new Blob([jsonStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'mcp.json'
    a.click()
    URL.revokeObjectURL(url)
    reportSuccess(t('mcpServers.exportNotice', { count: servers.length }))
  }

  const handleImportSubmit = async () => {
    setImportError('')
    setImportSkipped([])
    setImporting(true)
    try {
      const parsed = JSON.parse(importText) as unknown
      const res = await fetch(API_ENDPOINTS.mcpServersImport, {
        method: API_METHODS.mcpServersImport,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: parsed }),
      })
      const data = (await res.json()) as McpImportResult & {
        ok?: boolean
        message?: string
        error?: string
      }
      if (res.ok && data.ok) {
        setServers((data.servers || []).map(toMcpServerView))
        const skipped = Array.isArray(data.skipped) ? data.skipped : []
        if (skipped.length > 0) {
          setImportSkipped(skipped)
          setImportError(
            t('mcpServers.importModal.partial', {
              count: data.count || 0,
              skipped: skipped.length,
            }),
          )
        } else {
          setImportOpen(false)
          reportSuccess(
            t('mcpServers.importModal.success', {
              count: data.count || 0,
              overwritten: data.overwritten || 0,
            }),
          )
        }
      } else {
        setImportError(
          data?.message || data?.error || t('mcpServers.importModal.error'),
        )
      }
    } catch (err: unknown) {
      setImportError(
        `${t('mcpServers.importModal.error')}: ${err instanceof Error ? err.message : String(err)}`,
      )
    } finally {
      setImporting(false)
    }
  }

  const handleImportFile = async (evt: ChangeEvent<HTMLInputElement>) => {
    const file = evt.target.files?.[0]
    evt.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      setImportText(text)
      setImportError('')
      setImportSkipped([])
    } catch (err: unknown) {
      setImportError(
        `${t('mcpServers.importModal.error')}: ${err instanceof Error ? err.message : String(err)}`,
      )
    }
  }

  const toolsTitle = t(
    primitiveTab === 'tools'
      ? 'mcpServers.toolsModal.title'
      : primitiveTab === 'resources'
        ? 'mcpServers.primitives.titleResources'
        : 'mcpServers.primitives.titlePrompts',
  )

  return (
    <PortalProvider useDocumentPortal={useDocumentPortal}>
      <PageShell mode={embedded ? 'embedded' : 'modal'}>
        <div className="dsh-ss-mcp-page-inner">
          <SummaryStrip
            ariaLabel={t('mcpServers.title')}
            items={[
              {
                label: t('mcpServers.summary.configured'),
                value: summaryCounts.configured,
              },
              {
                label: t('mcpServers.summary.enabled'),
                value: summaryCounts.enabled,
              },
              {
                label: t('mcpServers.summary.connected'),
                value: summaryCounts.connected,
              },
            ]}
            actions={
              <>
                <IconButton
                  aria-label={t('mcpServers.actions.refresh')}
                  title={t('mcpServers.actions.refresh')}
                  loading={loading}
                  icon={<IconRefresh size={15} />}
                  onClick={() => void loadServers()}
                />
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<IconUpload size={14} />}
                  onClick={() => {
                    setImportText('')
                    setImportError('')
                    setImportSkipped([])
                    setImportOpen(true)
                  }}
                >
                  {t('mcpServers.actions.import')}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={servers.length === 0}
                  icon={<IconDownload size={14} />}
                  onClick={() => void handleExport()}
                >
                  {t('mcpServers.actions.export')}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={<IconPlus size={14} />}
                  onClick={handleOpenAdd}
                >
                  {t('mcpServers.actions.add')}
                </Button>
              </>
            }
          />

          {servers.length > 0 ? (
            <div className="dsh-ss-mcp-search-bar">
              <SearchInput
                value={search}
                onChange={setSearch}
                clearLabel={t('common.clear')}
                placeholder={t('mcpServers.searchPlaceholder')}
                aria-label={t('mcpServers.searchPlaceholder')}
                wrapperClassName="dsh-ss-mcp-toolbar-search"
              />
            </div>
          ) : null}

          {!notify && successMsg ? (
            <Banner tone="success" description={successMsg} />
          ) : null}
          {error ? <Banner tone="error" description={error} /> : null}

          {loading ? (
            <SkeletonList rows={4} ariaLabel={t('mcpServers.loading')} />
          ) : servers.length === 0 ? (
            <EmptyState
              icon={<IconServer size={16} />}
              title={t('mcpServers.emptyTitle')}
              description={t('mcpServers.emptyDescription')}
              action={
                <Button
                  variant="primary"
                  size="sm"
                  icon={<IconPlus size={14} />}
                  onClick={handleOpenAdd}
                >
                  {t('mcpServers.actions.add')}
                </Button>
              }
            />
          ) : filteredServers.length === 0 ? (
            <EmptyState
              icon={<IconSearch size={16} />}
              title={t('mcpServers.searchEmpty')}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSearch('')}
                >
                  {t('common.clear')}
                </Button>
              }
            />
          ) : (
            <ListShell>
              <ListHeader
                leading={t('mcpServers.title')}
                trailing={
                  <span className="dsh-ss-num">
                    {`${filteredServers.length} / ${servers.length}`}
                  </span>
                }
              />
              {filteredServers.map((server) => (
                <McpServerCard
                  key={server.id}
                  server={server}
                  isTesting={testingId === server.id}
                  testResult={testResults[server.id]}
                  onTest={(target) => void handleTest(target)}
                  onOpenTools={(target) => handleOpenTools(target, 'card')}
                  onOpenEdit={handleOpenEdit}
                  onDelete={requestDelete}
                  t={t}
                />
              ))}
            </ListShell>
          )}
        </div>

        <McpServerFormModal
          open={formOpen}
          isEditing={isEditing}
          server={formServer}
          onChange={setFormServer}
          envEntries={envEntries}
          onEnvChange={setEnvEntries}
          headerEntries={headerEntries}
          onHeaderChange={setHeaderEntries}
          saving={formSaving}
          testing={formTesting}
          error={formError}
          testResult={formTestResult}
          showAdvanced={showAdvanced}
          onToggleAdvanced={() => setShowAdvanced((prev) => !prev)}
          onTest={() => void handleFormTest()}
          onOpenTools={handleFormOpenTools}
          onClose={() => setFormOpen(false)}
          onSave={() => void handleSaveForm()}
          t={t}
        />

        <McpToolsModal
          open={toolsModalOpen}
          server={toolsTargetServer}
          busy={discoveryStatus === 'loading' || toolsSaving}
          error={discoveryError || toolsSaveError}
          toolsList={discovery.tools}
          disabledToolsSet={toolsDisabledSet}
          activeTab={primitiveTab}
          onTabChange={setPrimitiveTab}
          tabCounts={{
            tools: discovery.tools.length,
            resources:
              discovery.lists.resources.length +
              discovery.lists.resourceTemplates.length,
            prompts: discovery.lists.prompts.length,
          }}
          resourcePanel={
            <McpResourcePanel
              resources={discovery.lists.resources}
              resourceTemplates={discovery.lists.resourceTemplates}
              capabilities={discovery.lists.capabilities}
              loading={discoveryStatus === 'loading'}
              error={discoveryError}
              loaded={discoveryStatus === 'ready'}
              readState={mcp.readState}
              onRefresh={() => void refreshDiscovery()}
              onRead={(args) => void mcp.readResource(args)}
              onCopy={handleCopyPrimitive}
              copiedKey={copiedKey}
              t={t}
            />
          }
          promptPanel={
            <McpPromptPanel
              prompts={discovery.lists.prompts}
              capabilities={discovery.lists.capabilities}
              loading={discoveryStatus === 'loading'}
              error={discoveryError}
              loaded={discoveryStatus === 'ready'}
              result={mcp.promptGet}
              onRefresh={() => void refreshDiscovery()}
              onGet={(name, args) => void mcp.getPrompt(name, args)}
              onCopy={handleCopyPrimitive}
              copiedKey={copiedKey}
              t={t}
            />
          }
          onToggleTool={handleToggleTool}
          onToggleAllTools={handleToggleAllTools}
          onRefresh={() => void refreshDiscovery()}
          title={toolsTitle}
          headerExtra={
            toolsTargetServer ? (
              <div className="dsh-ss-mcp-tools-header-meta">
                <ServerIcon
                  server={toolsTargetServer}
                  serverInfo={
                    discovery.serverInfo ?? toolsTargetServer.serverInfo
                  }
                  transport={toolsTargetServer.transport}
                  size={16}
                />
                <span className="dsh-ss-mcp-row-name">
                  {toolsTargetServer.name || toolsTargetServer.id}
                </span>
                {toolsTargetServer.id &&
                toolsTargetServer.id !== toolsTargetServer.name ? (
                  <code className="dsh-ss-mcp-row-id dsh-ss-mono">
                    {toolsTargetServer.id}
                  </code>
                ) : null}
              </div>
            ) : undefined
          }
          footer={
            <div className="dsh-ss-mcp-modal-footer">
              <div className="dsh-ss-mcp-modal-footer-left">
                {primitiveTab === 'tools' ? (
                  <span className="dsh-ss-mcp-footer-count dsh-ss-num">
                    {t('sessionSettings.mcp.toolsEnabledCount', {
                      enabled: discovery.tools.length - toolsDisabledSet.size,
                      total: discovery.tools.length,
                    })}
                  </span>
                ) : null}
              </div>
              <div className="dsh-ss-mcp-modal-footer-right">
                {primitiveTab === 'tools' ? (
                  <>
                    <Button
                      variant="secondary"
                      disabled={toolsSaving}
                      onClick={() => setToolsModalOpen(false)}
                    >
                      {t('mcpServers.actions.cancel')}
                    </Button>
                    <Button
                      variant="primary"
                      loading={toolsSaving}
                      onClick={() => void handleSaveToolsModal()}
                    >
                      {toolsSaving
                        ? t('mcpServers.toolsModal.saving')
                        : t('mcpServers.toolsModal.save')}
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="primary"
                    onClick={() => setToolsModalOpen(false)}
                  >
                    {t('mcpServers.primitives.close')}
                  </Button>
                )}
              </div>
            </div>
          }
          onClose={() => setToolsModalOpen(false)}
          t={t}
        />

        <McpImportExportModal
          open={importOpen}
          text={importText}
          onChange={setImportText}
          importing={importing}
          error={importError}
          skipped={importSkipped}
          existingServerIds={existingServerIds}
          onPickFile={(evt) => void handleImportFile(evt)}
          onSubmit={() => void handleImportSubmit()}
          onClose={() => setImportOpen(false)}
          t={t}
        />

        <McpSaveConfirmModal
          confirmState={saveConfirm}
          onCancel={() => setSaveConfirm(null)}
          onConfirm={(payload) => void handleConfirmSave(payload)}
          t={t}
        />

        <ConfirmDialog
          open={Boolean(pendingDeleteServer)}
          variant="danger"
          title={t('mcpServers.deleteDialog.title')}
          description={t('mcpServers.deleteDialog.description', {
            name: pendingDeleteServer?.name || pendingDeleteServer?.id || '',
          })}
          cancelLabel={t('mcpServers.deleteDialog.cancel')}
          confirmLabel={
            deleting
              ? t('mcpServers.deleteDialog.deleting')
              : t('mcpServers.deleteDialog.confirm')
          }
          closeLabel={t('mcpServers.primitives.close')}
          loading={deleting}
          onCancel={cancelDelete}
          onConfirm={() => void confirmDelete()}
        />
      </PageShell>
    </PortalProvider>
  )
}

export default McpServersSettingsTab
