import * as React from 'react'
import {
  IconPlusOutlineMedium,
  IconRefreshOutlineMedium,
  IconLoadingOutlineMedium,
  IconDownloadOutlineMedium,
  IconCodeOutlineMedium,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import {
  type McpSettingsProps,
  type GlobalMcpServerConfig,
  type EnvEntry,
  type McpImportSkip,
  type McpImportResult,
  API_ENDPOINTS,
  API_METHODS,
} from '../types/index.ts'
import { toDocument } from '../../shared/mcpDocument.ts'
import { EmptyState, ServerIcon } from '../components/index.ts'
import { useMcpServers } from './hooks/useMcpServers.ts'
import { McpServerCard } from './components/McpServerCard.ts'
import { McpServerFormModal } from './components/McpServerFormModal.ts'
import { McpToolsModal } from './components/McpToolsModal.ts'
import { McpResourcePanel } from './components/McpResourcePanel.ts'
import { McpPromptPanel } from './components/McpPromptPanel.ts'
import type { McpPrimitiveTab } from './components/McpPrimitivesTabs.ts'
import { useMcpDiscovery, serverPatch, probeServer } from './discovery.ts'
import { EMPTY_DISCOVERY } from '../utils/mcpDiscovery.ts'
import { useCopyFeedback } from './hooks/useCopyFeedback.ts'
import { McpImportExportModal } from './components/McpImportExportModal.ts'
import { McpSaveConfirmModal } from './components/McpSaveConfirmModal.ts'

const e = React.createElement

export function McpServersSettingsTab({ t, close: _close }: McpSettingsProps) {
  const {
    servers,
    setServers,
    loading,
    error,
    successMsg,
    setSuccessMsg,
    loadServers,
    handleDelete,
    handleTest,
    testingId,
    testResults,
    executeSave,
  } = useMcpServers(t)

  // Form modal state
  const [formOpen, setFormOpen] = React.useState<boolean>(false)
  const [isEditing, setIsEditing] = React.useState<boolean>(false)
  const [editingOriginalId, setEditingOriginalId] = React.useState<
    string | null
  >(null)
  const [formServer, setFormServer] = React.useState<
    Partial<GlobalMcpServerConfig>
  >({
    transport: 'stdio',
  })
  const [envEntries, setEnvEntries] = React.useState<EnvEntry[]>([])
  const [headerEntries, setHeaderEntries] = React.useState<EnvEntry[]>([])
  const [formSaving, setFormSaving] = React.useState<boolean>(false)
  const [formTesting, setFormTesting] = React.useState<boolean>(false)
  const [formError, setFormError] = React.useState<string>('')
  const [showAdvanced, setShowAdvanced] = React.useState<boolean>(false)
  const [formTestResult, setFormTestResult] = React.useState<{
    ok: boolean
    message: string
  } | null>(null)

  // Save confirmation modal state (for pre-save test failures)
  const [saveConfirm, setSaveConfirm] = React.useState<{
    open: boolean
    message: string
    payload: GlobalMcpServerConfig
  } | null>(null)

  // Import modal state
  const [importOpen, setImportOpen] = React.useState<boolean>(false)
  const [importText, setImportText] = React.useState<string>('')
  const [importing, setImporting] = React.useState<boolean>(false)
  const [importError, setImportError] = React.useState<string>('')
  const [importSkipped, setImportSkipped] = React.useState<McpImportSkip[]>([])

  // Tools modal state
  const [toolsModalOpen, setToolsModalOpen] = React.useState<boolean>(false)
  const [primitiveTab, setPrimitiveTab] =
    React.useState<McpPrimitiveTab>('tools')
  const [toolsTargetServer, setToolsTargetServer] =
    React.useState<Partial<GlobalMcpServerConfig> | null>(null)
  const [toolsSource, setToolsSource] = React.useState<'card' | 'form'>('card')
  const [toolsDisabledSet, setToolsDisabledSet] = React.useState<Set<string>>(
    new Set(),
  )
  const [toolsSaving, setToolsSaving] = React.useState<boolean>(false)
  /**
   * Failure from writing tool enablement, kept apart from discovery errors: the
   * two have different causes and different fixes, and the discovery error is
   * owned by the shared hook. Both surface through the modal's one notice slot.
   */
  const [toolsSaveError, setToolsSaveError] = React.useState<string>('')

  // Open add form
  const handleOpenAdd = () => {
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

  // Open edit form
  const handleOpenEdit = (server: GlobalMcpServerConfig) => {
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
      disabledTools: Array.isArray(server.disabledTools)
        ? [...server.disabledTools]
        : [],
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
  }

  // Test connection from inside add/edit modal
  const handleFormTest = async () => {
    setFormError('')
    setFormTestResult(null)
    if (formServer.transport === 'stdio' && !formServer.command?.trim()) {
      setFormError(t('mcpServers.form.command') + ' is required for stdio')
      return
    }
    if (formServer.transport !== 'stdio' && !formServer.url?.trim()) {
      setFormError(
        t('mcpServers.form.url') + ' is required for Streamable HTTP',
      )
      return
    }

    const envMap: Record<string, string> = {}
    for (const item of envEntries) {
      if (item.key.trim()) envMap[item.key.trim()] = item.value
    }
    const headerMap: Record<string, string> = {}
    for (const item of headerEntries) {
      if (item.key.trim()) headerMap[item.key.trim()] = item.value
    }

    const serverObj: Partial<GlobalMcpServerConfig> = {
      id: formServer.id?.trim() || 'modal_test',
      transport: formServer.transport,
      command: formServer.command?.trim(),
      args: formServer.args || [],
      cwd: formServer.cwd?.trim() || undefined,
      env: Object.keys(envMap).length > 0 ? envMap : undefined,
      url: formServer.url?.trim(),
      headers: Object.keys(headerMap).length > 0 ? headerMap : undefined,
      toolCallTimeoutMs:
        formServer.toolCallTimeoutMs && formServer.toolCallTimeoutMs > 0
          ? Number(formServer.toolCallTimeoutMs)
          : undefined,
      failOnStartupError: Boolean(formServer.failOnStartupError),
      reconnect: formServer.reconnect,
    }

    setFormTesting(true)
    try {
      const probe = await probeServer(serverObj)
      setFormTestResult({
        ok: probe.ok,
        message: probe.message || (probe.ok ? 'Connection OK' : 'Failed'),
      })
      if (probe.ok) {
        const data = probe.discovery ?? EMPTY_DISCOVERY
        setFormServer((prev) => {
          const updated = {
            ...prev,
            detectedTransport: data.detectedTransport || prev.detectedTransport,
            serverInfo: data.serverInfo || prev.serverInfo,
            lastTestedAt: Date.now(),
          }

          // If in "add server" mode, automatically populate empty fields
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

            if (!updated.id?.trim() && detectedId) {
              updated.id = detectedId
            }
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

  // Publish a completed discovery to the server list and the modal's own copy.
  //
  // One probe (or cache read) yields tools, resources, templates, prompts,
  // serverInfo, and transport together. Writing them all here is what lets the
  // three tabs share one request, and patching the modal's target object is what
  // lets the discovery hook seed from it on the next render.
  // Open Tools modal from card or form
  const handleOpenTools = (
    server: Partial<GlobalMcpServerConfig>,
    source: 'card' | 'form' = 'card',
  ) => {
    setToolsTargetServer(server)
    setToolsSource(source)
    setToolsDisabledSet(
      new Set(Array.isArray(server.disabledTools) ? server.disabledTools : []),
    )
    setToolsModalOpen(true)
    setPrimitiveTab('tools')
    setToolsSaveError('')
  }

  const handleFormOpenTools = () => {
    if (formServer.transport === 'stdio' && !formServer.command?.trim()) {
      setFormError(t('mcpServers.form.command') + ' is required for stdio')
      return
    }
    if (formServer.transport !== 'stdio' && !formServer.url?.trim()) {
      setFormError(
        t('mcpServers.form.url') + ' is required for Streamable HTTP',
      )
      return
    }

    const envMap: Record<string, string> = {}
    for (const item of envEntries) {
      if (item.key.trim()) envMap[item.key.trim()] = item.value
    }
    const headerMap: Record<string, string> = {}
    for (const item of headerEntries) {
      if (item.key.trim()) headerMap[item.key.trim()] = item.value
    }

    const serverObj: Partial<GlobalMcpServerConfig> = {
      id: formServer.id?.trim() || 'modal_tools',
      name: formServer.name?.trim() || 'MCP Server',
      description: formServer.description?.trim(),
      transport: formServer.transport,
      command: formServer.command?.trim(),
      args: formServer.args || [],
      cwd: formServer.cwd?.trim() || undefined,
      env: Object.keys(envMap).length > 0 ? envMap : undefined,
      url: formServer.url?.trim(),
      headers: Object.keys(headerMap).length > 0 ? headerMap : undefined,
      toolCallTimeoutMs:
        formServer.toolCallTimeoutMs && formServer.toolCallTimeoutMs > 0
          ? Number(formServer.toolCallTimeoutMs)
          : undefined,
      failOnStartupError: Boolean(formServer.failOnStartupError),
      reconnect: formServer.reconnect,
      disabledTools: formServer.disabledTools || [],
    }

    handleOpenTools(serverObj, 'form')
  }

  // All three tabs are views of ONE discovery, so a single hook owns the
  // request. It is cache-first, and resource/prompt CONTENT is never persisted.
  const mcp = useMcpDiscovery({ server: toolsTargetServer, t })
  const discovery = mcp.discovery
  const discoveryStatus = mcp.state.status
  const discoveryError =
    mcp.state.status === 'error' ? mcp.state.message : undefined

  /**
   * Refresh every primitive, then publish the result.
   *
   * The discovery hook returns its result instead of calling back into the
   * host: the write-back is the caller's decision, and `serverPatch` is the one
   * field table both this tab and the session page apply.
   */
  const refreshDiscovery = React.useCallback(async () => {
    const result = await mcp.refresh()
    if (!result) return
    const id = toolsTargetServer?.id
    if (!id) return
    const patch = serverPatch(result)
    setServers((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)),
    )
    setToolsTargetServer((prev) => (prev ? { ...prev, ...patch } : prev))
  }, [mcp, toolsTargetServer?.id])

  const { copiedKey, copy } = useCopyFeedback()

  const handleCopyPrimitive = React.useCallback(
    (text: string, key: string) => {
      copy(text, key)
    },
    [copy],
  )

  const handleToggleTool = (toolName: string) => {
    setToolsDisabledSet((prev) => {
      const next = new Set(prev)
      if (next.has(toolName)) next.delete(toolName)
      else next.add(toolName)
      return next
    })
  }

  const handleToggleAllTools = (enableAll: boolean) => {
    if (enableAll) setToolsDisabledSet(new Set())
    else setToolsDisabledSet(new Set(discovery.tools.map((t) => t.name)))
  }

  const handleSaveToolsModal = async () => {
    const disabledArray = Array.from(toolsDisabledSet)
    if (toolsSource === 'form') {
      setFormServer((prev) => ({ ...prev, disabledTools: disabledArray }))
      setToolsModalOpen(false)
      setSuccessMsg(t('mcpServers.toolsModal.saveSuccess'))
      return
    }

    if (!toolsTargetServer?.id) {
      setToolsModalOpen(false)
      return
    }

    setToolsSaving(true)
    try {
      const targetServer =
        servers.find((s) => s.id === toolsTargetServer.id) || toolsTargetServer
      const updatedServer: GlobalMcpServerConfig = {
        ...targetServer,
        disabledTools: disabledArray,
      } as GlobalMcpServerConfig

      const res = await fetch(API_ENDPOINTS.mcpServersEdit, {
        method: API_METHODS.mcpServersEdit,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ server: updatedServer }),
      })
      const data = await res.json()
      if (res.ok && data.ok) {
        setServers((prev) =>
          prev.map((s) =>
            s.id === updatedServer.id ? data.server || updatedServer : s,
          ),
        )
        setToolsModalOpen(false)
        setSuccessMsg(t('mcpServers.toolsModal.saveSuccess'))
      } else {
        setToolsSaveError(data.error || 'Failed to save tool settings')
      }
    } catch (err: unknown) {
      setToolsSaveError(err instanceof Error ? err.message : String(err))
    } finally {
      setToolsSaving(false)
    }
  }

  // Submit save from add/edit modal
  const handleSaveForm = async () => {
    setFormError('')
    if (!formServer.id?.trim()) {
      setFormError(t('mcpServers.form.id') + ' is required')
      return
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(formServer.id.trim())) {
      setFormError(
        'ID can only contain letters, numbers, underscores, and hyphens',
      )
      return
    }
    const conflict = servers.some(
      (s) =>
        s.id.toLowerCase() === formServer.id?.trim().toLowerCase() &&
        (!isEditing || s.id.toLowerCase() !== editingOriginalId?.toLowerCase()),
    )
    if (conflict) {
      setFormError(`Server ID "${formServer.id}" already exists`)
      return
    }
    if (formServer.transport === 'stdio' && !formServer.command?.trim()) {
      setFormError(t('mcpServers.form.command') + ' is required for stdio')
      return
    }
    if (formServer.transport !== 'stdio' && !formServer.url?.trim()) {
      setFormError(
        t('mcpServers.form.url') + ' is required for Streamable HTTP',
      )
      return
    }

    const envMap: Record<string, string> = {}
    for (const item of envEntries) {
      if (item.key.trim()) envMap[item.key.trim()] = item.value
    }
    const headerMap: Record<string, string> = {}
    for (const item of headerEntries) {
      if (item.key.trim()) headerMap[item.key.trim()] = item.value
    }

    const payload: GlobalMcpServerConfig = {
      id: formServer.id.trim(),
      name: formServer.name?.trim() || formServer.id.trim(),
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
      disabledTools: formServer.disabledTools || [],
      detectedTransport: formServer.detectedTransport,
      serverInfo: formServer.serverInfo,
    }

    // Pre-save test connection check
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
        else setFormError(saveRes.error || 'Failed to save server')
      } else {
        setSaveConfirm({
          open: true,
          message:
            probe.message ||
            'Failed to establish connection to the MCP server.',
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
    else setFormError(saveRes.error || 'Failed to save server')
  }

  // Export JSON configuration
  //
  // Written as an `.mcp.json` document, so the file is usable by Claude Code
  // as-is. `toDocument` is shared with the importer, which is what keeps the
  // two from drifting apart again — the old exporter omitted `type`, so its own
  // output lost every stdio server when read back.
  const handleExport = () => {
    const jsonStr = JSON.stringify(toDocument(servers), null, 2)
    const blob = new Blob([jsonStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'mcp.json'
    a.click()
    URL.revokeObjectURL(url)
    setSuccessMsg(t('mcpServers.exportNotice', { count: servers.length }))
  }

  // Import JSON configuration
  //
  // The server answers `ok` for "understood", and reports what it refused in
  // `skipped`. The modal stays open when anything was skipped: closing it would
  // throw away the list of entries the user still has to fix.
  const handleImportSubmit = async () => {
    setImportError('')
    setImportSkipped([])
    setImporting(true)
    try {
      const parsed = JSON.parse(importText)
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
        setServers(data.servers || [])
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
          setSuccessMsg(
            t('mcpServers.importModal.success', {
              count: data.count || 0,
              overwritten: data.overwritten || 0,
            }),
          )
        }
      } else {
        // Both field names are read: the generic badRequest uses `error`, this
        // route's own rejections use `message`, and the client used to know
        // only one of them.
        setImportError(
          data?.message || data?.error || t('mcpServers.importModal.error'),
        )
      }
    } catch (err: unknown) {
      setImportError(
        t('mcpServers.importModal.error') +
          ': ' +
          (err instanceof Error ? err.message : String(err)),
      )
    } finally {
      setImporting(false)
    }
  }

  // Load a document from disk into the textarea. The textarea stays: it is the
  // only way to paste a fragment, and a file picker cannot replace it.
  const handleImportFile = async (evt: React.ChangeEvent<HTMLInputElement>) => {
    const file = evt.target.files?.[0]
    // Allow re-picking the same file after a failure.
    evt.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      setImportText(text)
      setImportError('')
      setImportSkipped([])
    } catch (err: unknown) {
      setImportError(
        t('mcpServers.importModal.error') +
          ': ' +
          (err instanceof Error ? err.message : String(err)),
      )
    }
  }

  return e(
    'div',
    { className: 'dsh-mcp-settings-page' },
    // Header Card
    e(
      'div',
      { className: 'dsh-mcp-header-card' },
      e(
        'div',
        { className: 'dsh-mcp-header-title-row' },
        e(
          'div',
          null,
          e('h2', { className: 'dsh-mcp-page-title' }, t('mcpServers.title')),
          e('p', { className: 'dsh-mcp-page-desc' }, t('mcpServers.desc')),
        ),
        e(
          'div',
          { className: 'dsh-mcp-header-actions' },
          e(
            'button',
            {
              type: 'button',
              className: 'dsh-sam-btn primary',
              onClick: handleOpenAdd,
            },
            e(IconPlusOutlineMedium, { size: 14 }),
            t('mcpServers.actions.add'),
          ),
          e(
            'button',
            {
              type: 'button',
              className: 'dsh-sam-btn secondary',
              onClick: () => {
                setImportText('')
                setImportError('')
                setImportSkipped([])
                setImportOpen(true)
              },
            },
            e(IconCodeOutlineMedium, { size: 14 }),
            t('mcpServers.actions.import'),
          ),
          e(
            'button',
            {
              type: 'button',
              className: 'dsh-sam-btn secondary',
              disabled: servers.length === 0,
              onClick: handleExport,
            },
            e(IconDownloadOutlineMedium, { size: 14 }),
            t('mcpServers.actions.export'),
          ),
          e(
            'button',
            {
              type: 'button',
              className: 'dsh-sam-btn secondary dsh-mcp-refresh-btn',
              onClick: loadServers,
              title: t('mcpServers.actions.refresh'),
            },
            e(IconRefreshOutlineMedium, { size: 14 }),
          ),
        ),
      ),
    ),

    // Notifications
    successMsg
      ? e('div', { className: 'dsh-sam-notice success' }, successMsg)
      : null,
    error ? e('div', { className: 'dsh-sam-notice error' }, error) : null,

    // Server Cards List
    loading
      ? e(
          'div',
          {
            // Was the undefined `dsh-sam-loading`; this class carries the
            // intended secondary-text styling.
            className: 'dsh-sam-desc',
            style: { padding: '48px 0', textAlign: 'center' },
          },
          e(IconLoadingOutlineMedium, { size: 24, className: 'dsh-spin' }),
        )
      : servers.length === 0
        ? e(EmptyState, {
            message: t('mcpServers.table.empty'),
            action: e(
              'button',
              {
                type: 'button',
                className: 'dsh-sam-btn primary',
                onClick: handleOpenAdd,
              },
              t('mcpServers.actions.add'),
            ),
          })
        : e(
            'div',
            { className: 'dsh-mcp-server-list' },
            servers.map((server) =>
              e(McpServerCard, {
                key: server.id,
                server,
                isTesting: testingId === server.id,
                testResult: testResults[server.id],
                onTest: handleTest,
                onOpenTools: handleOpenTools,
                onOpenEdit: handleOpenEdit,
                onDelete: handleDelete,
                t,
              }),
            ),
          ),

    // Form Modal
    e(McpServerFormModal, {
      open: formOpen,
      isEditing,
      server: formServer,
      onChange: setFormServer,
      envEntries,
      onEnvChange: setEnvEntries,
      headerEntries,
      onHeaderChange: setHeaderEntries,
      saving: formSaving,
      testing: formTesting,
      error: formError,
      testResult: formTestResult,
      showAdvanced,
      onToggleAdvanced: () => setShowAdvanced((prev) => !prev),
      onTest: handleFormTest,
      onOpenTools: handleFormOpenTools,
      onClose: () => setFormOpen(false),
      onSave: handleSaveForm,
      t,
    }),

    // Tools Modal (also hosts the read-only resource and prompt tabs)
    e(McpToolsModal, {
      open: toolsModalOpen,
      server: toolsTargetServer,
      busy: discoveryStatus === 'loading' || toolsSaving,
      error: discoveryError || toolsSaveError,
      toolsList: discovery.tools,
      disabledToolsSet: toolsDisabledSet,
      activeTab: primitiveTab,
      onTabChange: setPrimitiveTab,
      tabCounts: {
        tools: discovery.tools.length,
        resources:
          discovery.lists.resources.length +
          discovery.lists.resourceTemplates.length,
        prompts: discovery.lists.prompts.length,
      },
      resourcePanel: e(McpResourcePanel, {
        resources: discovery.lists.resources,
        resourceTemplates: discovery.lists.resourceTemplates,
        capabilities: discovery.lists.capabilities,
        loading: discoveryStatus === 'loading',
        error: discoveryError,
        loaded: discoveryStatus === 'ready',
        readState: mcp.readState,
        onRefresh: refreshDiscovery,
        onRead: mcp.readResource,
        onCopy: handleCopyPrimitive,
        copiedKey,
        t,
      }),
      promptPanel: e(McpPromptPanel, {
        prompts: discovery.lists.prompts,
        capabilities: discovery.lists.capabilities,
        loading: discoveryStatus === 'loading',
        error: discoveryError,
        loaded: discoveryStatus === 'ready',
        result: mcp.promptGet,
        onRefresh: refreshDiscovery,
        onGet: mcp.getPrompt,
        onCopy: handleCopyPrimitive,
        copiedKey,
        t,
      }),
      onToggleTool: handleToggleTool,
      onToggleAllTools: handleToggleAllTools,
      onRefresh: refreshDiscovery,
      title: t(
        primitiveTab === 'tools'
          ? 'mcpServers.toolsModal.title'
          : primitiveTab === 'resources'
            ? 'mcpServers.primitives.titleResources'
            : 'mcpServers.primitives.titlePrompts',
      ),
      headerExtra: e(
        'div',
        { className: 'dsh-mcp-tools-header-meta' },
        toolsTargetServer
          ? e(ServerIcon, {
              server: toolsTargetServer,
              serverInfo: discovery.serverInfo ?? toolsTargetServer.serverInfo,
              transport: toolsTargetServer.transport,
              size: 16,
            })
          : null,
        toolsTargetServer
          ? e(
              'span',
              { className: 'dsh-mcp-card-name' },
              toolsTargetServer.name || toolsTargetServer.id,
            )
          : null,
        toolsTargetServer && toolsTargetServer.id !== toolsTargetServer.name
          ? e('span', { className: 'dsh-mcp-card-id' }, toolsTargetServer.id)
          : null,
      ),
      // The global page's footer: a counter plus Save/Cancel on the tools tab,
      // a single Close elsewhere. The session page injects its own.
      footer: [
        e(
          'div',
          { key: 'left', className: 'dsh-mcp-modal-footer-left' },
          primitiveTab === 'tools'
            ? e(
                'span',
                {
                  style: {
                    fontSize: 12,
                    color: 'var(--dsw-alias-label-secondary)',
                  },
                },
                t('sessionSettings.mcp.toolsEnabledCount', {
                  enabled: discovery.tools.length - toolsDisabledSet.size,
                  total: discovery.tools.length,
                }),
              )
            : null,
        ),
        e(
          'div',
          { key: 'right', className: 'dsh-mcp-modal-footer-right' },
          primitiveTab === 'tools'
            ? e(
                React.Fragment,
                null,
                e(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-sam-btn secondary',
                    onClick: () => setToolsModalOpen(false),
                  },
                  t('mcpServers.actions.cancel'),
                ),
                e(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-sam-btn primary',
                    disabled: toolsSaving,
                    onClick: handleSaveToolsModal,
                  },
                  toolsSaving
                    ? t('mcpServers.toolsModal.saving')
                    : t('mcpServers.toolsModal.save'),
                ),
              )
            : e(
                'button',
                {
                  type: 'button',
                  className: 'dsh-sam-btn primary',
                  onClick: () => setToolsModalOpen(false),
                },
                t('mcpServers.primitives.close'),
              ),
        ),
      ],
      onClose: () => setToolsModalOpen(false),
      t,
    }),

    // Import Modal
    e(McpImportExportModal, {
      open: importOpen,
      text: importText,
      onChange: setImportText,
      importing,
      error: importError,
      skipped: importSkipped,
      onPickFile: handleImportFile,
      onSubmit: handleImportSubmit,
      onClose: () => setImportOpen(false),
      t,
    }),

    // Save Confirmation Modal
    e(McpSaveConfirmModal, {
      confirmState: saveConfirm,
      onCancel: () => setSaveConfirm(null),
      onConfirm: handleConfirmSave,
      t,
    }),
  )
}

export default McpServersSettingsTab
