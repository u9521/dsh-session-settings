import type { ReactNode } from 'react'
import type {
  GlobalMcpServerConfig,
  McpDiscoveredTool,
  TranslateFn,
} from '../../types/index.ts'
import type { McpPrimitiveTab } from '../../mcp/components/McpPrimitivesTabs.tsx'
import { McpToolsModal } from '../../mcp/components/McpToolsModal.tsx'
import { ServerIcon } from '../../components/index.ts'
import { mcpClientIssueKind } from '../../utils/mcpRuntime.ts'
import { Badge, Button, Tabs, type TabItem } from '../../ui/index.ts'

export interface SessionMcpToolsModalProps {
  server: GlobalMcpServerConfig | null
  toolsMode: 'global' | 'custom'
  disabledToolsSet: Set<string>
  fetching: boolean
  error?: string
  toolsList: McpDiscoveredTool[]
  isReadonly?: boolean
  activeTab: McpPrimitiveTab
  onTabChange: (tab: McpPrimitiveTab) => void
  tabCounts: { tools: number; resources: number; prompts: number }
  resourcePanel?: ReactNode
  promptPanel?: ReactNode
  onToolsModeChange: (mode: 'global' | 'custom') => void
  onToggleTool: (toolName: string) => void
  onToggleAllTools: (enableAll: boolean) => void
  onResetToDefault: () => void
  onFetchTools: () => void
  onClose: () => void
  onApply: () => void
  t: TranslateFn
}

export function SessionMcpToolsModal({
  server,
  toolsMode,
  disabledToolsSet,
  fetching,
  error,
  toolsList,
  isReadonly = false,
  activeTab,
  onTabChange,
  tabCounts,
  resourcePanel,
  promptPanel,
  onToolsModeChange,
  onToggleTool,
  onToggleAllTools,
  onResetToDefault,
  onFetchTools,
  onClose,
  onApply,
  t,
}: SessionMcpToolsModalProps) {
  if (!server) return null

  const protoLabel = server.transport === 'stdio' ? 'STDIO' : 'Streamable HTTP'
  const connState = server.runtime?.connection?.state
  const clientIssue = mcpClientIssueKind(server)
  const statusBadge = clientIssue ? (
    <Badge
      variant={
        clientIssue === 'waiting-authorization' ||
        clientIssue === 'waiting-credentials'
          ? 'warn'
          : 'danger'
      }
      dot={
        clientIssue === 'waiting-authorization' ||
        clientIssue === 'waiting-credentials'
          ? 'warn'
          : 'danger'
      }
    >
      {clientIssue === 'waiting-authorization'
        ? t('sessionSettings.mcp.clientStatus.waitingAuthorization')
        : clientIssue === 'waiting-credentials'
          ? t('sessionSettings.mcp.clientStatus.waitingCredentials')
          : t('sessionSettings.mcp.clientStatus.failed')}
    </Badge>
  ) : connState === 'connecting' || connState === 'reconnecting' ? (
    <Badge variant="info" dot="active">
      {t('sessionSettings.mcp.clientStatus.starting')}
    </Badge>
  ) : connState === 'connected' ? (
    <Badge variant="success" dot="success">
      {t('sessionSettings.mcp.clientStatus.connected')}
    </Badge>
  ) : null

  const title = `${server.name} - ${
    activeTab === 'tools'
      ? t('sessionSettings.toolsModal.title')
      : activeTab === 'resources'
        ? t('mcpServers.primitives.titleResources')
        : t('mcpServers.primitives.titlePrompts')
  }`

  const headerExtra = (
    <>
      <ServerIcon
        server={server}
        serverInfo={server.serverInfo}
        transport={server.transport}
        size={16}
      />
      {server.id && server.id !== server.name ? (
        <span className="dsh-ss-mcp-id">{server.id}</span>
      ) : null}
      <Badge variant="outline">{protoLabel}</Badge>
      {statusBadge}
      {toolsList.length > 0 ? (
        <Badge variant="neutral">
          <span className="dsh-ss-num">
            {t('sessionSettings.mcp.toolsCount', { count: toolsList.length })}
          </span>
        </Badge>
      ) : null}
    </>
  )

  const modeTabs: TabItem<'global' | 'custom'>[] = [
    {
      id: 'global',
      label: t('sessionSettings.toolsModal.modeDefaultTitle'),
    },
    {
      id: 'custom',
      label: t('sessionSettings.toolsModal.modeCustomTitle'),
    },
  ]

  const toolsHeader = !isReadonly ? (
    <div className="dsh-ss-tools-mode-bar">
      <Tabs<'global' | 'custom'>
        baseId="dsh-ss-tools-mode"
        size="sm"
        ariaLabel={t('sessionSettings.toolsModal.title')}
        tabs={modeTabs}
        activeTab={toolsMode}
        onChange={onToolsModeChange}
      />
      <span className="dsh-ss-tools-mode-desc">
        {toolsMode === 'custom'
          ? t('sessionSettings.toolsModal.modeCustomDesc')
          : t('sessionSettings.toolsModal.modeDefaultTitle')}
      </span>
    </div>
  ) : undefined

  const effectiveDisabledSet =
    isReadonly || toolsMode === 'global'
      ? new Set(Array.isArray(server.disabledTools) ? server.disabledTools : [])
      : disabledToolsSet

  const footer = (
    <div className="dsh-ss-modal-footer-split">
      <div className="dsh-ss-modal-footer-group">
        {activeTab === 'tools' ? (
          toolsMode === 'custom' ? (
            disabledToolsSet.size > 0 ? (
              <Badge variant="warn">
                <span className="dsh-ss-num">
                  {t('sessionSettings.toolsModal.disabledCount', {
                    count: disabledToolsSet.size,
                  })}
                </span>
              </Badge>
            ) : (
              <Badge variant="success">
                <span className="dsh-ss-num">
                  {t('sessionSettings.toolsModal.allEnabledCount', {
                    total: toolsList.length,
                  })}
                </span>
              </Badge>
            )
          ) : (
            <Badge variant="neutral">
              {t('sessionSettings.toolsModal.modeDefaultTitle')}
            </Badge>
          )
        ) : null}
      </div>

      <div className="dsh-ss-modal-footer-group">
        {isReadonly || activeTab !== 'tools' ? (
          <Button variant="primary" onClick={onClose}>
            {t('sessionSettings.skills.modalDoneBtn')}
          </Button>
        ) : (
          <>
            {toolsMode === 'custom' ? (
              <Button variant="ghost" onClick={onResetToDefault}>
                {t('sessionSettings.toolsModal.resetToDefault')}
              </Button>
            ) : null}
            <Button variant="secondary" onClick={onClose}>
              {t('sessionSettings.toolsModal.cancel')}
            </Button>
            <Button variant="primary" onClick={onApply}>
              {t('sessionSettings.action.confirmApply')}
            </Button>
          </>
        )}
      </div>
    </div>
  )

  return (
    <McpToolsModal
      open
      server={server}
      busy={fetching}
      error={error}
      toolsList={toolsList}
      disabledToolsSet={effectiveDisabledSet}
      activeTab={activeTab}
      onTabChange={onTabChange}
      tabCounts={tabCounts}
      resourcePanel={resourcePanel}
      promptPanel={promptPanel}
      onToggleTool={(toolName) => {
        if (!isReadonly && toolsMode === 'custom') onToggleTool(toolName)
      }}
      onToggleAllTools={(enableAll) => {
        if (!isReadonly && toolsMode === 'custom') onToggleAllTools(enableAll)
      }}
      onRefresh={onFetchTools}
      onClose={onClose}
      title={title}
      headerExtra={headerExtra}
      toolsHeader={toolsHeader}
      footer={footer}
      t={t}
    />
  )
}
