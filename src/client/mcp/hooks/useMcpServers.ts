import * as React from 'react'
import {
  type GlobalMcpServerConfig,
  type McpServerView,
  type NotifyFn,
  type TranslateFn,
  API_ENDPOINTS,
  API_METHODS,
} from '../../types/index.ts'
import { probeServer, serverPatch } from '../discovery.ts'
import { toMcpServerView } from '../../utils/mcpDiscovery.ts'

export type UseMcpServersResult = ReturnType<typeof useMcpServers>

/**
 * Server list CRUD and connection-test state for the MCP settings surface.
 *
 * Deletion is an explicit three-step flow — `requestDelete` opens the confirm
 * dialog (`pendingDeleteServer`), `confirmDelete` performs the request, and
 * `cancelDelete` dismisses it. No native browser confirm dialog is ever called.
 *
 * All failure/success copy comes from `t`. When `notify` is supplied, results
 * are also mirrored to the host toast surface; inline state (`error`,
 * `successMsg`, `testResults`) is maintained in parallel for embedded banners.
 */
export function useMcpServers(t: TranslateFn, notify?: NotifyFn) {
  const [servers, setServers] = React.useState<McpServerView[]>([])
  const [loading, setLoading] = React.useState<boolean>(true)
  const [error, setError] = React.useState<string>('')
  const [successMsg, setSuccessMsg] = React.useState<string>('')

  React.useEffect(() => {
    if (!successMsg) return
    const timer = setTimeout(() => setSuccessMsg(''), 3000)
    return () => clearTimeout(timer)
  }, [successMsg])

  // Test state
  const [testingId, setTestingId] = React.useState<string | null>(null)
  const [testResults, setTestResults] = React.useState<
    Record<string, { ok: boolean; message: string }>
  >({})

  // Pending delete confirmation state
  const [pendingDeleteServer, setPendingDeleteServer] =
    React.useState<McpServerView | null>(null)
  const [deleting, setDeleting] = React.useState<boolean>(false)

  const loadServers = React.useCallback(async (): Promise<void> => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(API_ENDPOINTS.mcpServersList)
      const data = (await res.json()) as {
        ok?: boolean
        servers?: McpServerView[]
        error?: string
      }
      if (res.ok && data?.ok && Array.isArray(data.servers)) {
        setServers(data.servers.map(toMcpServerView))
      } else {
        const detail = data?.error || res.statusText || String(res.status)
        const message = t('mcpServers.loadFailed') + detail
        setError(message)
        notify?.(message, false)
      }
    } catch (err: unknown) {
      const message =
        t('mcpServers.loadFailed') +
        (err instanceof Error ? err.message : String(err))
      setError(message)
      notify?.(message, false)
    } finally {
      setLoading(false)
    }
  }, [t, notify])

  React.useEffect(() => {
    void loadServers()
  }, [loadServers])

  /** Open the delete confirmation dialog for `server`. */
  const requestDelete = React.useCallback((server: McpServerView) => {
    setPendingDeleteServer(server)
  }, [])

  /** Dismiss the delete confirmation dialog without deleting. */
  const cancelDelete = React.useCallback(() => {
    if (deleting) return
    setPendingDeleteServer(null)
  }, [deleting])

  /** Execute the pending deletion; resolves true when the server was removed. */
  const confirmDelete = React.useCallback(async (): Promise<boolean> => {
    const target = pendingDeleteServer
    if (!target || deleting) return false
    setDeleting(true)
    setError('')
    try {
      const res = await fetch(API_ENDPOINTS.mcpServersRm, {
        method: API_METHODS.mcpServersRm,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: target.id }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (res.ok && data.ok) {
        setServers((prev) => prev.filter((s) => s.id !== target.id))
        setPendingDeleteServer(null)
        const message = t('mcpServers.notices.deleted')
        setSuccessMsg(message)
        notify?.(message, true)
        return true
      }
      const message =
        t('mcpServers.notices.deleteFailed') +
        (data?.error ? `: ${data.error}` : '')
      setError(message)
      notify?.(message, false)
      return false
    } catch (err: unknown) {
      const message =
        t('mcpServers.notices.deleteFailed') +
        (err instanceof Error ? err.message : String(err))
      setError(message)
      notify?.(message, false)
      return false
    } finally {
      setDeleting(false)
    }
  }, [pendingDeleteServer, deleting, t, notify])

  /** Test a server connection from a card (or probe payload). */
  const handleTest = React.useCallback(
    async (server: Partial<GlobalMcpServerConfig>): Promise<void> => {
      const id = server.id || 'form_test'
      setTestingId(id)
      try {
        const probe = await probeServer(server)
        const ok = probe.ok
        const name = server.name || server.id || ''
        const message =
          probe.status === 'starting'
            ? t('mcpServers.notices.remountStarting', { name })
            : probe.message ||
              (ok
                ? t('mcpServers.notices.connectionOk')
                : t('mcpServers.notices.connectionFailed'))
        setTestResults((prev) => ({
          ...prev,
          [id]: { ok, message },
        }))
        if (probe.ok && probe.discovery && server.id) {
          const patch = serverPatch(probe.discovery)
          setServers((prev) =>
            prev.map((s) => (s.id === server.id ? { ...s, ...patch } : s)),
          )
        }
        notify?.(message, ok)
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err)
        setTestResults((prev) => ({
          ...prev,
          [id]: { ok: false, message },
        }))
        notify?.(message, false)
      } finally {
        setTestingId(null)
      }
    },
    [t, notify],
  )

  /** Save a server payload directly (supports rename via optional originalId). */
  const executeSave = React.useCallback(
    async (
      payload: GlobalMcpServerConfig,
      originalId?: string,
    ): Promise<{ ok: true } | { ok: false; error: string }> => {
      try {
        const isEdit = Boolean(
          originalId || servers.some((s) => s.id === payload.id),
        )
        const endpoint = isEdit
          ? API_ENDPOINTS.mcpServersEdit
          : API_ENDPOINTS.mcpServersAdd

        const res = await fetch(endpoint, {
          method: isEdit
            ? API_METHODS.mcpServersEdit
            : API_METHODS.mcpServersAdd,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ server: payload, originalId }),
        })
        const data = (await res.json()) as {
          ok?: boolean
          server?: GlobalMcpServerConfig | McpServerView
          error?: string
        }
        if (res.ok && data.ok && data.server) {
          const savedServer = toMcpServerView(data.server)
          const oldKey = originalId || savedServer.id
          setServers((prev) => {
            const exists = prev.some((s) => s.id === oldKey)
            if (exists) {
              return prev.map((s) => (s.id === oldKey ? savedServer : s))
            }
            return [...prev, savedServer]
          })
          const message = t('mcpServers.notices.saved')
          setSuccessMsg(message)
          notify?.(message, true)
          return { ok: true }
        }
        const detail = data?.error
        const message =
          t('mcpServers.notices.saveFailed') + (detail ? `: ${detail}` : '')
        notify?.(message, false)
        return { ok: false, error: detail || message }
      } catch (err: unknown) {
        const message =
          t('mcpServers.notices.saveFailed') +
          (err instanceof Error ? err.message : String(err))
        notify?.(message, false)
        return {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        }
      }
    },
    [servers, t, notify],
  )

  return {
    servers,
    setServers,
    loading,
    error,
    setError,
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
  }
}
