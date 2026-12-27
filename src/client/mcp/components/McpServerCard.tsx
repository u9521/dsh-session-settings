import type { McpServerView, TranslateFn } from '../../types/index.ts'
import { ServerIcon } from '../../components/index.ts'
import {
  Badge,
  Banner,
  Button,
  IconButton,
  IconEdit,
  IconExternalLink,
  IconTrash,
  ListRow,
  type BadgeVariant,
  type StateDotVariant,
} from '../../ui/index.ts'
import { mcpClientFailureReason } from '../../utils/mcpRuntime.ts'
import { formatProtocolTitle } from '../../utils/string.ts'

export interface McpServerCardProps {
  server: McpServerView
  isTesting: boolean
  testResult?: { ok: boolean; message: string }
  onTest: (server: McpServerView) => void
  onOpenTools: (server: McpServerView) => void
  onOpenEdit: (server: McpServerView) => void
  onDelete: (server: McpServerView) => void
  t: TranslateFn
}

interface ConnectionBadgeInfo {
  variant: BadgeVariant
  dot: StateDotVariant
  label: string
}

function getConnectionBadge(
  server: McpServerView,
  t: TranslateFn,
): ConnectionBadgeInfo | undefined {
  const runtime = server.runtime
  if (!runtime) return undefined
  if (runtime.lastError) {
    return {
      variant: 'danger',
      dot: 'danger',
      label: t('mcpServers.status.failed'),
    }
  }
  const state = runtime.connection?.state
  switch (state) {
    case 'connected':
      return {
        variant: 'success',
        dot: 'success',
        label: t('mcpServers.status.connected'),
      }
    case 'connecting':
      return {
        variant: 'info',
        dot: 'active',
        label: t('mcpServers.status.connecting'),
      }
    case 'reconnecting':
      return {
        variant: 'info',
        dot: 'active',
        label: t('mcpServers.status.reconnecting'),
      }
    case 'waiting-authorization':
      return {
        variant: 'warn',
        dot: 'warn',
        label: t('sessionSettings.mcp.clientStatus.waitingAuthorization'),
      }
    case 'waiting-credentials':
      return {
        variant: 'warn',
        dot: 'warn',
        label: t('sessionSettings.mcp.clientStatus.waitingCredentials'),
      }
    case 'failed':
      return {
        variant: 'danger',
        dot: 'danger',
        label: t('mcpServers.status.failed'),
      }
    case 'closed':
      return {
        variant: 'neutral',
        dot: 'neutral',
        label: t('mcpServers.status.closed'),
      }
    default:
      return undefined
  }
}

export function McpServerCard({
  server,
  isTesting,
  testResult,
  onTest,
  onOpenTools,
  onOpenEdit,
  onDelete,
  t,
}: McpServerCardProps) {
  const protoLabel = server.transport === 'stdio' ? 'stdio' : 'HTTP'
  const statusBadge = getConnectionBadge(server, t)
  const desc = server.description || server.serverInfo?.description
  const targetText =
    server.transport === 'stdio'
      ? [server.command || '', ...(server.args || [])].filter(Boolean).join(' ')
      : server.url || ''
  const toolCount = server.toolCount ?? 0
  const disabledCount = server.disabledToolCount ?? 0
  const runtimeFailure = mcpClientFailureReason(server, t)
  const issueIsWarn =
    server.runtime?.connection?.state === 'waiting-authorization' ||
    server.runtime?.connection?.state === 'waiting-credentials'
  const showRuntimeNotice =
    Boolean(runtimeFailure) &&
    server.runtime?.connection?.state !== 'closed' &&
    !testResult

  return (
    <ListRow
      className="dsh-ss-mcp-row"
      leading={
        <div className="dsh-ss-mcp-row-icon">
          <ServerIcon server={server} size={18} />
        </div>
      }
      title={
        <span className="dsh-ss-mcp-row-identity">
          <span className="dsh-ss-mcp-row-name">
            {server.name || server.id}
          </span>
          {server.name && server.name !== server.id ? (
            <code className="dsh-ss-mcp-row-id dsh-ss-mono">{server.id}</code>
          ) : null}
        </span>
      }
      badge={
        <span className="dsh-ss-mcp-row-badges">
          {statusBadge ? (
            <Badge variant={statusBadge.variant} dot={statusBadge.dot}>
              {statusBadge.label}
            </Badge>
          ) : null}
          <Badge variant="outline">{protoLabel}</Badge>
          {server.serverInfo?.version ? (
            <Badge
              variant="neutral"
              title={formatProtocolTitle(server.serverInfo, t)}
            >
              {server.serverInfo.name &&
              server.serverInfo.name !== server.id &&
              server.serverInfo.name !== server.name
                ? `${server.serverInfo.name} ${server.serverInfo.version}`
                : server.serverInfo.version}
            </Badge>
          ) : server.serverInfo?.protocolVersion ? (
            <Badge
              variant="neutral"
              title={formatProtocolTitle(server.serverInfo, t)}
            >
              {`MCP ${server.serverInfo.protocolVersion}`}
            </Badge>
          ) : null}
          {server.toolCallTimeoutMs ? (
            <Badge variant="neutral" className="dsh-ss-num">
              {t('sessionSettings.field.timeoutSeconds', {
                seconds: server.toolCallTimeoutMs / 1000,
              })}
            </Badge>
          ) : null}
          {server.serverInfo?.websiteUrl ? (
            <a
              href={server.serverInfo.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dsh-ss-mcp-row-link"
              title={server.serverInfo.websiteUrl}
              onClick={(evt) => evt.stopPropagation()}
            >
              <IconExternalLink size={12} />
              <span>{t('mcpServers.table.website')}</span>
            </a>
          ) : null}
        </span>
      }
      meta={
        <div className="dsh-ss-mcp-row-meta">
          {targetText ? (
            <code
              className="dsh-ss-mcp-row-target dsh-ss-mono"
              title={targetText}
            >
              {targetText}
            </code>
          ) : null}
          <span className="dsh-ss-mcp-row-stats dsh-ss-num">
            {t('sessionSettings.mcp.toolsCount', { count: toolCount })}
          </span>
          {disabledCount > 0 ? (
            <Badge variant="warn" className="dsh-ss-num">
              {t('mcpServers.toolsModal.disabledBadge', {
                count: disabledCount,
              })}
            </Badge>
          ) : null}
        </div>
      }
      secondary={
        desc ? (
          <div className="dsh-ss-mcp-row-secondary">
            <p className="dsh-ss-mcp-row-desc">{desc}</p>
          </div>
        ) : undefined
      }
      footer={
        testResult || showRuntimeNotice ? (
          <>
            {testResult ? (
              <Banner
                tone={testResult.ok ? 'success' : 'error'}
                description={testResult.message}
                className="dsh-ss-mcp-row-banner"
              />
            ) : null}
            {showRuntimeNotice ? (
              <Banner
                tone={issueIsWarn ? 'warn' : 'error'}
                description={runtimeFailure}
                className="dsh-ss-mcp-row-banner"
              />
            ) : null}
          </>
        ) : undefined
      }
      actions={
        <div className="dsh-ss-mcp-row-actions">
          <Button
            variant="secondary"
            size="sm"
            loading={isTesting}
            onClick={() => onTest(server)}
          >
            {isTesting
              ? t('mcpServers.actions.testing')
              : t('mcpServers.actions.test')}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onOpenTools(server)}
          >
            {t('mcpServers.actions.toolsList')}
          </Button>
          <IconButton
            aria-label={t('mcpServers.actions.edit')}
            title={t('mcpServers.actions.edit')}
            icon={<IconEdit size={15} />}
            onClick={() => onOpenEdit(server)}
          />
          <IconButton
            danger
            aria-label={t('mcpServers.actions.delete')}
            title={t('mcpServers.actions.delete')}
            icon={<IconTrash size={15} />}
            onClick={() => onDelete(server)}
          />
        </div>
      }
    />
  )
}
