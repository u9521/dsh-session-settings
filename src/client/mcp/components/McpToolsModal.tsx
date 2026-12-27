import { useState, type ReactNode } from 'react'
import type {
  GlobalMcpServerConfig,
  McpDiscoveredTool,
  TranslateFn,
} from '../../types/index.ts'
import { SchemaViewer } from '../../components/index.ts'
import {
  Badge,
  Banner,
  Button,
  EmptyState,
  IconChevronDown,
  IconChevronRight,
  IconRefresh,
  IconSearch,
  ListRow,
  ListShell,
  Modal,
  SearchInput,
  SkeletonList,
  Switch,
} from '../../ui/index.ts'
import {
  McpPrimitivesTabs,
  type McpPrimitiveTab,
} from './McpPrimitivesTabs.tsx'

export interface McpToolsModalProps {
  open: boolean
  server: Partial<GlobalMcpServerConfig> | null
  /** True while the probe or save is in flight. */
  busy?: boolean
  /** True when tool switches should be read-only (e.g. inherited session mode). */
  toolsDisabled?: boolean
  error?: string
  toolsList: McpDiscoveredTool[]
  disabledToolsSet: Set<string>
  activeTab: McpPrimitiveTab
  onTabChange: (tab: McpPrimitiveTab) => void
  tabCounts: { tools: number; resources: number; prompts: number }
  resourcePanel?: ReactNode
  promptPanel?: ReactNode
  onToggleTool: (toolName: string) => void
  onToggleAllTools: (enableAll: boolean) => void
  onRefresh: () => void
  onClose: () => void
  title: string
  headerExtra?: ReactNode
  toolsHeader?: ReactNode
  footer: ReactNode
  t: TranslateFn
}

export function McpToolsModal({
  open,
  server,
  busy = false,
  toolsDisabled = false,
  error,
  toolsList,
  disabledToolsSet,
  activeTab,
  onTabChange,
  tabCounts,
  resourcePanel,
  promptPanel,
  onToggleTool,
  onToggleAllTools,
  onRefresh,
  onClose,
  title,
  headerExtra,
  toolsHeader,
  footer,
  t,
}: McpToolsModalProps) {
  const [search, setSearch] = useState('')
  const [expandedSchemas, setExpandedSchemas] = useState<Set<string>>(
    () => new Set(),
  )
  const [schemaModes, setSchemaModes] = useState<
    Record<string, 'list' | 'raw'>
  >({})

  const handleToggleSchema = (toolName: string) => {
    setExpandedSchemas((prev) => {
      const next = new Set(prev)
      if (next.has(toolName)) next.delete(toolName)
      else next.add(toolName)
      return next
    })
  }

  const query = search.trim().toLowerCase()
  const filteredTools = toolsList.filter((tool) => {
    if (!query) return true
    return (
      tool.name.toLowerCase().includes(query) ||
      Boolean(
        tool.description && tool.description.toLowerCase().includes(query),
      )
    )
  })

  return (
    <Modal
      open={open && Boolean(server)}
      onClose={onClose}
      title={title}
      headerExtra={headerExtra}
      closeLabel={t('mcpServers.primitives.close')}
      size="lg"
      footer={footer}
    >
      <div className="dsh-ss-mcp-tools-body">
        <McpPrimitivesTabs
          active={activeTab}
          onChange={onTabChange}
          items={[
            {
              key: 'tools',
              label: t('mcpServers.primitives.tabTools'),
              count: tabCounts.tools,
            },
            {
              key: 'resources',
              label: t('mcpServers.primitives.tabResources'),
              count: tabCounts.resources,
            },
            {
              key: 'prompts',
              label: t('mcpServers.primitives.tabPrompts'),
              count: tabCounts.prompts,
            },
          ]}
        />

        {activeTab === 'tools' ? (
          <div className="dsh-ss-mcp-tab-content">
            {toolsHeader ?? null}

            <div className="dsh-ss-mcp-toolbar">
              <SearchInput
                size="sm"
                value={search}
                onChange={setSearch}
                clearLabel={t('common.clear')}
                placeholder={t('mcpServers.toolsModal.searchPlaceholder')}
                wrapperClassName="dsh-ss-mcp-toolbar-search"
              />
              <div className="dsh-ss-mcp-toolbar-actions">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={busy || toolsDisabled || toolsList.length === 0}
                  onClick={() => onToggleAllTools(true)}
                >
                  {t('mcpServers.toolsModal.enableAll')}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={busy || toolsDisabled || toolsList.length === 0}
                  onClick={() => onToggleAllTools(false)}
                >
                  {t('mcpServers.toolsModal.disableAll')}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  loading={busy}
                  icon={<IconRefresh size={14} />}
                  title={t('mcpServers.actions.refresh')}
                  onClick={onRefresh}
                >
                  {busy
                    ? t('mcpServers.actions.toolsFetching')
                    : t('mcpServers.actions.refresh')}
                </Button>
              </div>
            </div>

            {busy ? (
              <SkeletonList
                rows={4}
                ariaLabel={t('mcpServers.actions.toolsFetching')}
              />
            ) : error ? (
              <Banner
                tone="error"
                description={`${t('mcpServers.toolsModal.fetchFailed')}${error}`}
              />
            ) : toolsList.length === 0 ? (
              <EmptyState
                title={t('mcpServers.toolsModal.serverNoTools')}
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<IconRefresh size={14} />}
                    onClick={onRefresh}
                  >
                    {t('mcpServers.actions.refresh')}
                  </Button>
                }
              />
            ) : filteredTools.length === 0 ? (
              <EmptyState
                icon={<IconSearch size={16} />}
                title={t('mcpServers.toolsModal.empty')}
              />
            ) : (
              <ListShell>
                {filteredTools.map((tool) => {
                  const isDisabled = disabledToolsSet.has(tool.name)
                  const isSchemaExpanded = expandedSchemas.has(tool.name)
                  const hasSchema = Boolean(
                    tool.inputSchema &&
                    Object.keys(tool.inputSchema).length > 0,
                  )

                  return (
                    <ListRow
                      key={tool.name}
                      muted={isDisabled}
                      className="dsh-ss-mcp-tool-row"
                      leading={
                        <Switch
                          checked={!isDisabled}
                          disabled={toolsDisabled}
                          label={tool.name}
                          title={
                            !isDisabled
                              ? t('mcpServers.toolsModal.statusEnabled')
                              : t('mcpServers.toolsModal.statusDisabled')
                          }
                          onChange={() => onToggleTool(tool.name)}
                        />
                      }
                      title={
                        <code className="dsh-ss-mcp-tool-name dsh-ss-mono">
                          {tool.name}
                        </code>
                      }
                      badge={
                        <Badge variant={!isDisabled ? 'success' : 'neutral'}>
                          {!isDisabled
                            ? t('mcpServers.toolsModal.statusEnabled')
                            : t('mcpServers.toolsModal.statusDisabled')}
                        </Badge>
                      }
                      meta={tool.description}
                      actions={
                        hasSchema ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={
                              isSchemaExpanded ? (
                                <IconChevronDown size={14} />
                              ) : (
                                <IconChevronRight size={14} />
                              )
                            }
                            aria-expanded={isSchemaExpanded}
                            onClick={() => handleToggleSchema(tool.name)}
                          >
                            {isSchemaExpanded
                              ? t('mcpServers.toolsModal.hideParameters')
                              : t('mcpServers.toolsModal.parameters')}
                          </Button>
                        ) : undefined
                      }
                      secondary={
                        isSchemaExpanded && hasSchema ? (
                          <SchemaViewer
                            schema={tool.inputSchema}
                            mode={schemaModes[tool.name] ?? 'list'}
                            onModeChange={(nextMode) =>
                              setSchemaModes((prev) => ({
                                ...prev,
                                [tool.name]: nextMode,
                              }))
                            }
                            t={t}
                          />
                        ) : undefined
                      }
                    />
                  )
                })}
              </ListShell>
            )}
          </div>
        ) : activeTab === 'resources' ? (
          <div className="dsh-ss-mcp-tab-content">{resourcePanel}</div>
        ) : (
          <div className="dsh-ss-mcp-tab-content">{promptPanel}</div>
        )}
      </div>
    </Modal>
  )
}
