import type {
  GlobalMcpServerConfig,
  McpServerView,
  SessionMcpConfig,
  SessionMcpMode,
  SessionSettingsConfig,
  TranslateFn,
} from '../../types/index.ts'
import { ServerIcon } from '../../components/index.ts'
import { formatProtocolTitle } from '../../utils/string.ts'
import {
  mcpClientFailureReason,
  mcpClientIssueKind,
} from '../../utils/mcpRuntime.ts'
import { isSourceReadonly, sourceModeFor } from '../../utils/config.ts'
import {
  Badge,
  Button,
  EmptyState,
  IconChecklist,
  IconRefresh,
  IconServer,
  ListRow,
  ListShell,
  SectionHeader,
  StateDot,
  Switch,
} from '../../ui/index.ts'
import { ScopeSourceTabs } from './ScopeSourceTabs.tsx'

export type SessionMcpServerItem = McpServerView &
  Partial<Pick<GlobalMcpServerConfig, 'tools' | 'disabledTools'>>

export interface SessionMcpSectionProps {
  scope?: 'session' | 'workspace' | 'global'
  sessionId?: string
  mcpConfig: SessionMcpConfig
  availableMcpServers: SessionMcpServerItem[]
  currentWorkspaceId?: string
  workspaceSettings?: SessionSettingsConfig
  globalConfig: SessionSettingsConfig
  refreshingClientId?: string
  clientRefreshResults?: Record<string, { ok: boolean; message: string }>
  onMcpModeChange: (mode: SessionMcpMode) => void
  onToggleMcpServer: (serverId: string) => void
  onToggleSelectAllMcp: () => void
  onOpenSessionToolsModal: (
    server: GlobalMcpServerConfig,
    isReadonly?: boolean,
  ) => void
  onRefreshClient?: (server: GlobalMcpServerConfig) => void
  t: TranslateFn
}

export function SessionMcpSection({
  scope = 'session',
  sessionId,
  mcpConfig,
  availableMcpServers,
  currentWorkspaceId,
  workspaceSettings,
  globalConfig,
  refreshingClientId,
  clientRefreshResults,
  onMcpModeChange,
  onToggleMcpServer,
  onToggleSelectAllMcp,
  onOpenSessionToolsModal,
  onRefreshClient,
  t,
}: SessionMcpSectionProps) {
  const activeSourceMode = sourceModeFor(
    scope,
    mcpConfig,
    Boolean(currentWorkspaceId),
  )
  const isReadonly = isSourceReadonly(scope, activeSourceMode)

  const isServerChecked = (serverId: string): boolean => {
    if (scope === 'global') {
      return (mcpConfig?.enabledServerIds ?? []).includes(serverId)
    }
    if (activeSourceMode === 'custom' || !sessionId) {
      return (mcpConfig?.enabledServerIds ?? []).includes(serverId)
    }
    if (
      activeSourceMode === 'workspace' &&
      workspaceSettings?.mcp?.mode === 'custom'
    ) {
      return (workspaceSettings.mcp.enabledServerIds ?? []).includes(serverId)
    }
    return (globalConfig?.mcp?.enabledServerIds ?? []).includes(serverId)
  }

  const isAllMcpSelected =
    availableMcpServers.length > 0 &&
    availableMcpServers.every((s) => isServerChecked(s.id))
  const enabledCount = availableMcpServers.filter((s) =>
    isServerChecked(s.id),
  ).length

  return (
    <div className="dsh-ss-section-stack">
      <ScopeSourceTabs
        scope={scope}
        activeSourceMode={activeSourceMode}
        hasWorkspace={Boolean(currentWorkspaceId)}
        onSelectMode={onMcpModeChange}
        baseId="dsh-ss-mcp-src"
        t={t}
      />

      <SectionHeader
        title={t('sessionSettings.section.mcpTitle')}
        description={t('sessionSettings.section.mcpDesc')}
        actions={
          availableMcpServers.length > 0 ? (
            <div className="dsh-ss-toolbar-actions">
              <Badge variant="neutral">
                <span className="dsh-ss-num">
                  {t('sessionSettings.mcp.toolsEnabledCount', {
                    enabled: enabledCount,
                    total: availableMcpServers.length,
                  })}
                </span>
              </Badge>
              {!isReadonly ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onToggleSelectAllMcp}
                >
                  {isAllMcpSelected
                    ? t('sessionSettings.mcp.deselectAll')
                    : t('sessionSettings.mcp.selectAll')}
                </Button>
              ) : null}
            </div>
          ) : undefined
        }
      />

      {availableMcpServers.length === 0 ? (
        <EmptyState
          icon={<IconServer size={16} />}
          title={t('mcpServers.emptyTitle')}
          description={t('sessionSettings.mcp.empty')}
        />
      ) : (
        <ListShell>
          {availableMcpServers.map((server) => {
            const asFull = server as GlobalMcpServerConfig
            const isChecked = isServerChecked(server.id)
            const protoLabel =
              server.transport === 'stdio' ? 'STDIO' : 'Streamable HTTP'
            const isCustomTools = mcpConfig?.toolsMode?.[server.id] === 'custom'
            const customDisabledCount = (
              mcpConfig?.disabledTools?.[server.id] ?? []
            ).length

            const toolTotal = server.toolCount ?? 0
            const globalDisabledCount = server.disabledToolCount ?? 0
            const activeToolCount = isCustomTools
              ? Math.max(0, toolTotal - customDisabledCount)
              : Math.max(0, toolTotal - globalDisabledCount)

            const connState = server.runtime?.connection?.state
            const isStarting =
              isChecked &&
              (connState === 'connecting' || connState === 'reconnecting')
            const isConnected = isChecked && connState === 'connected'
            const clientIssue = isChecked
              ? mcpClientIssueKind(asFull)
              : undefined
            const clientUnavailable = clientIssue !== undefined
            const isWarnIssue =
              clientIssue === 'waiting-authorization' ||
              clientIssue === 'waiting-credentials'
            const clientStatusLabel =
              clientIssue === 'waiting-authorization'
                ? t('sessionSettings.mcp.clientStatus.waitingAuthorization')
                : clientIssue === 'waiting-credentials'
                  ? t('sessionSettings.mcp.clientStatus.waitingCredentials')
                  : t('sessionSettings.mcp.clientStatus.failed')
            const isRefreshingClient = refreshingClientId === server.id
            const clientResult = clientRefreshResults?.[server.id]
            const clientMessage =
              clientResult?.message || mcpClientFailureReason(asFull, t)
            const issueTextTone = clientResult
              ? clientResult.ok
                ? 'success'
                : 'danger'
              : isWarnIssue
                ? 'warn'
                : 'danger'

            const targetText =
              server.transport === 'stdio'
                ? `${server.command || ''} ${(server.args || []).join(' ')}`.trim()
                : server.url || ''

            const descriptionText =
              server.description || server.serverInfo?.description

            return (
              <ListRow
                key={server.id}
                muted={!isChecked}
                leading={
                  <span className="dsh-ss-mcp-icon-box" aria-hidden="true">
                    <ServerIcon
                      server={asFull}
                      serverInfo={server.serverInfo}
                      transport={server.transport}
                      size={16}
                    />
                  </span>
                }
                title={server.name}
                badge={
                  <>
                    {server.id && server.id !== server.name ? (
                      <span className="dsh-ss-mcp-id">{server.id}</span>
                    ) : null}
                    <Badge variant="outline">{protoLabel}</Badge>
                    {server.serverInfo?.version ? (
                      <Badge
                        variant="neutral"
                        title={formatProtocolTitle(server.serverInfo, t)}
                      >
                        {server.serverInfo.name &&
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
                    {clientUnavailable ? (
                      <button
                        type="button"
                        className={`dsh-ss-mcp-status-btn ${isWarnIssue ? 'dsh-ss-mcp-status-btn--warn' : 'dsh-ss-mcp-status-btn--danger'}`}
                        disabled={isRefreshingClient}
                        title={
                          clientMessage ||
                          t('sessionSettings.mcp.clientStatus.refreshHint')
                        }
                        onClick={(event) => {
                          event.stopPropagation()
                          if (!isRefreshingClient) onRefreshClient?.(asFull)
                        }}
                      >
                        <StateDot variant={isWarnIssue ? 'warn' : 'danger'} />
                        {isRefreshingClient
                          ? t('sessionSettings.mcp.clientStatus.refreshing')
                          : clientStatusLabel}
                      </button>
                    ) : isStarting ? (
                      <Badge variant="info" dot="active">
                        {t('sessionSettings.mcp.clientStatus.starting')}
                      </Badge>
                    ) : isConnected ? (
                      <Badge variant="success" dot="success">
                        {t('sessionSettings.mcp.clientStatus.connected')}
                      </Badge>
                    ) : null}
                    {isChecked && toolTotal > 0 ? (
                      <Badge
                        variant={
                          isCustomTools
                            ? customDisabledCount > 0
                              ? 'warn'
                              : 'success'
                            : 'neutral'
                        }
                      >
                        <span className="dsh-ss-num">
                          {isCustomTools
                            ? customDisabledCount > 0
                              ? t('sessionSettings.mcp.toolsModeCustomBadge', {
                                  count: customDisabledCount,
                                })
                              : t('sessionSettings.mcp.toolsAllActiveBadge')
                            : t('sessionSettings.mcp.toolsEnabledCount', {
                                enabled: activeToolCount,
                                total: toolTotal,
                              })}
                        </span>
                      </Badge>
                    ) : null}
                    {server.toolCallTimeoutMs ? (
                      <Badge variant="outline">
                        <span className="dsh-ss-num">
                          {t('sessionSettings.field.timeoutSeconds', {
                            seconds: server.toolCallTimeoutMs / 1000,
                          })}
                        </span>
                      </Badge>
                    ) : null}
                  </>
                }
                meta={
                  targetText ? (
                    <span className="dsh-ss-mcp-target" title={targetText}>
                      {targetText}
                    </span>
                  ) : undefined
                }
                secondary={
                  descriptionText ||
                  (clientUnavailable && clientMessage) ||
                  clientResult ? (
                    <>
                      {descriptionText ? <span>{descriptionText}</span> : null}
                      {(clientUnavailable && clientMessage) || clientResult ? (
                        <p
                          className={`dsh-ss-mcp-issue-text dsh-ss-mcp-issue-text--${issueTextTone}`}
                          title={clientMessage}
                        >
                          {clientMessage}
                        </p>
                      ) : null}
                    </>
                  ) : undefined
                }
                actions={
                  <>
                    {isChecked ? (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          loading={isRefreshingClient}
                          disabled={isRefreshingClient}
                          title={t('sessionSettings.mcp.remountHint')}
                          icon={<IconRefresh size={13} />}
                          onClick={(event) => {
                            event.stopPropagation()
                            if (!isRefreshingClient) onRefreshClient?.(asFull)
                          }}
                        >
                          {isRefreshingClient
                            ? t('sessionSettings.mcp.clientStatus.refreshing')
                            : t('sessionSettings.mcp.remountBtn')}
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={<IconChecklist size={13} />}
                          onClick={(event) => {
                            event.stopPropagation()
                            onOpenSessionToolsModal(asFull, isReadonly)
                          }}
                        >
                          {t('sessionSettings.mcp.toolsBtn')}
                        </Button>
                      </>
                    ) : null}
                    <Switch
                      checked={isChecked}
                      disabled={isReadonly}
                      label={server.name}
                      onChange={() => onToggleMcpServer(server.id)}
                      stopPropagation
                    />
                  </>
                }
              />
            )
          })}
        </ListShell>
      )}
    </div>
  )
}
