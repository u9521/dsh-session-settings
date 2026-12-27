import { useId, useState } from 'react'
import type {
  McpDiscoveredPrompt,
  McpServerCapabilities,
  TranslateFn,
} from '../../types/index.ts'
import {
  Badge,
  Banner,
  Button,
  EmptyState,
  IconCopy,
  IconRefresh,
  IconSearch,
  Input,
  ListRow,
  ListShell,
  SearchInput,
  SkeletonList,
  Tabs,
  type TabItem,
} from '../../ui/index.ts'
import {
  describePromptBlock,
  renderPromptMessages,
} from '../../utils/mcpPrimitives.ts'
import type { PromptGetState } from '../discovery.ts'

export interface McpPromptPanelProps {
  prompts: McpDiscoveredPrompt[]
  capabilities?: McpServerCapabilities
  loading: boolean
  error?: string
  loaded: boolean
  result?: PromptGetState
  onRefresh: () => void
  onGet: (name: string, args?: Record<string, string>) => void
  onCopy: (text: string, key: string) => void
  copiedKey?: string
  t: TranslateFn
}

type PromptViewMode = 'blocks' | 'raw'

function PromptRow({
  prompt,
  result,
  onGet,
  onCopy,
  copiedKey,
  t,
}: {
  prompt: McpDiscoveredPrompt
  result?: PromptGetState
  onGet: McpPromptPanelProps['onGet']
  onCopy: McpPromptPanelProps['onCopy']
  copiedKey?: string
  t: TranslateFn
}) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [expanded, setExpanded] = useState(false)
  const [view, setView] = useState<PromptViewMode>('blocks')
  const viewTabsId = useId()

  const args = prompt.arguments ?? []
  const copyKey = `promptCopy:${prompt.name}`
  const rowResult = result?.targetName === prompt.name ? result : undefined
  const transcript = rowResult?.result
    ? renderPromptMessages(rowResult.result.messages ?? [], t)
    : ''
  const viewTabs: readonly TabItem<PromptViewMode>[] = [
    { id: 'blocks', label: t('mcpServers.primitives.viewBlocks') },
    { id: 'raw', label: t('mcpServers.toolsModal.viewRaw') },
  ]

  return (
    <ListRow
      className="dsh-ss-mcp-primitive-row"
      title={
        <span className="dsh-ss-mcp-row-identity">
          <code className="dsh-ss-mcp-tool-name dsh-ss-mono">
            {prompt.title || prompt.name}
          </code>
          {prompt.title && prompt.title !== prompt.name ? (
            <code className="dsh-ss-mcp-row-id dsh-ss-mono">{prompt.name}</code>
          ) : null}
        </span>
      }
      badge={
        args.length > 0 ? (
          <Badge variant="neutral" className="dsh-ss-num">
            {t('mcpServers.primitives.argCount', { count: args.length })}
          </Badge>
        ) : undefined
      }
      meta={prompt.description}
      actions={
        <div className="dsh-ss-mcp-primitive-actions">
          {rowResult?.result ? (
            <Button
              variant="secondary"
              size="sm"
              icon={<IconCopy size={14} />}
              title={t('mcpServers.primitives.copyFullText')}
              onClick={() => onCopy(transcript, copyKey)}
            >
              {copiedKey === copyKey
                ? t('mcpServers.primitives.copied')
                : t('mcpServers.primitives.copyFullText')}
            </Button>
          ) : null}
          {rowResult?.result ? (
            <Button
              variant="secondary"
              size="sm"
              loading={rowResult.loading}
              icon={<IconRefresh size={14} />}
              onClick={() => {
                setExpanded(true)
                onGet(prompt.name, values)
              }}
            >
              {t('mcpServers.primitives.refreshPrompt')}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              loading={Boolean(rowResult?.loading)}
              onClick={() => {
                setExpanded(true)
                onGet(prompt.name, values)
              }}
            >
              {t('mcpServers.primitives.getPromptBtn')}
            </Button>
          )}
        </div>
      }
      secondary={
        args.length > 0 || expanded ? (
          <div className="dsh-ss-mcp-primitive-detail">
            {args.length > 0 ? (
              <div className="dsh-ss-mcp-primitive-vars">
                {args.map((arg) => (
                  <label key={arg.name} className="dsh-ss-mcp-primitive-var">
                    <span className="dsh-ss-mcp-primitive-var-name dsh-ss-mono">
                      {arg.required ? `${arg.name} *` : arg.name}
                    </span>
                    <Input
                      size="sm"
                      mono
                      value={values[arg.name] ?? ''}
                      placeholder={arg.description || arg.name}
                      title={arg.description}
                      onChange={(evt) => {
                        const next = evt.target.value
                        setValues((prev) => ({ ...prev, [arg.name]: next }))
                      }}
                    />
                  </label>
                ))}
              </div>
            ) : null}

            {expanded ? (
              <div className="dsh-ss-mcp-primitive-output">
                {rowResult?.loading ? (
                  <p className="dsh-ss-mcp-output-hint">
                    {t('mcpServers.primitives.gettingPrompt')}
                  </p>
                ) : rowResult?.error ? (
                  <Banner tone="error" description={rowResult.error} />
                ) : rowResult?.result ? (
                  <div className="dsh-ss-mcp-prompt-result">
                    <div className="dsh-ss-mcp-prompt-result-head">
                      <Tabs
                        tabs={viewTabs}
                        activeTab={view}
                        onChange={setView}
                        ariaLabel={prompt.name}
                        baseId={viewTabsId}
                        size="sm"
                      />
                    </div>
                    {rowResult.result.description ? (
                      <p className="dsh-ss-mcp-output-hint">
                        {rowResult.result.description}
                      </p>
                    ) : null}
                    {view === 'raw' ? (
                      <pre className="dsh-ss-mcp-primitive-pre dsh-ss-mono">
                        {JSON.stringify(
                          rowResult.result.messages ?? [],
                          null,
                          2,
                        )}
                      </pre>
                    ) : (
                      <div className="dsh-ss-mcp-messages">
                        {(rowResult.result.messages ?? []).map(
                          (message, index) => (
                            <div
                              key={`${message.role}-${index}`}
                              className={`dsh-ss-mcp-message dsh-ss-mcp-message--${message.role}`}
                            >
                              <div className="dsh-ss-mcp-message-role dsh-ss-mono">
                                {message.role}
                              </div>
                              {message.blocks.map((block, blockIndex) => (
                                <div
                                  key={blockIndex}
                                  className="dsh-ss-mcp-message-block"
                                >
                                  {block.type === 'text' ? (
                                    <pre className="dsh-ss-mcp-message-pre dsh-ss-mono">
                                      {describePromptBlock(block, t)}
                                    </pre>
                                  ) : (
                                    <p className="dsh-ss-mcp-output-hint">
                                      {describePromptBlock(block, t)}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : undefined
      }
    />
  )
}

export function McpPromptPanel({
  prompts,
  capabilities,
  loading,
  error,
  loaded,
  result,
  onRefresh,
  onGet,
  onCopy,
  copiedKey,
  t,
}: McpPromptPanelProps) {
  const [search, setSearch] = useState('')

  const term = search.trim().toLowerCase()
  const filtered = prompts.filter(
    (prompt) =>
      !term ||
      prompt.name.toLowerCase().includes(term) ||
      (prompt.title ?? '').toLowerCase().includes(term) ||
      (prompt.description ?? '').toLowerCase().includes(term),
  )

  const declared = capabilities?.prompts === true

  const toolbar = (
    <div className="dsh-ss-mcp-toolbar">
      <SearchInput
        size="sm"
        value={search}
        onChange={setSearch}
        clearLabel={t('common.clear')}
        placeholder={t('mcpServers.primitives.searchPromptPlaceholder')}
        wrapperClassName="dsh-ss-mcp-toolbar-search"
      />
      <div className="dsh-ss-mcp-toolbar-actions">
        <Button
          variant="secondary"
          size="sm"
          loading={loading}
          icon={<IconRefresh size={14} />}
          title={t('mcpServers.actions.refresh')}
          onClick={onRefresh}
        >
          {loading
            ? t('mcpServers.actions.toolsFetching')
            : t('mcpServers.actions.refresh')}
        </Button>
      </div>
    </div>
  )

  if (loading) {
    return (
      <>
        {toolbar}
        <SkeletonList
          rows={3}
          ariaLabel={t('mcpServers.actions.toolsFetching')}
        />
      </>
    )
  }

  if (error) {
    return (
      <>
        {toolbar}
        <Banner tone="error" description={error} />
      </>
    )
  }

  if (!declared) {
    return (
      <>
        {toolbar}
        <EmptyState
          title={t('mcpServers.primitives.promptsUnsupported')}
          action={
            <Button
              variant="secondary"
              size="sm"
              icon={<IconRefresh size={14} />}
              onClick={onRefresh}
            >
              {t('mcpServers.primitives.fetchBtn')}
            </Button>
          }
        />
      </>
    )
  }

  if (prompts.length === 0) {
    return (
      <>
        {toolbar}
        <EmptyState
          title={
            loaded
              ? t('mcpServers.primitives.promptsEmpty')
              : t('mcpServers.primitives.notFetched')
          }
          action={
            <Button
              variant="secondary"
              size="sm"
              icon={<IconRefresh size={14} />}
              onClick={onRefresh}
            >
              {t('mcpServers.primitives.fetchBtn')}
            </Button>
          }
        />
      </>
    )
  }

  return (
    <>
      {toolbar}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<IconSearch size={16} />}
          title={t('sessionSettings.skills.noMatch')}
        />
      ) : (
        <ListShell>
          {filtered.map((prompt) => (
            <PromptRow
              key={prompt.name}
              prompt={prompt}
              result={result}
              onGet={onGet}
              onCopy={onCopy}
              copiedKey={copiedKey}
              t={t}
            />
          ))}
        </ListShell>
      )}
    </>
  )
}
