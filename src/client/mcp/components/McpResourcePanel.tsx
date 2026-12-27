import { useState } from 'react'
import type {
  McpDiscoveredResource,
  McpDiscoveredResourceTemplate,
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
  SectionHeader,
  SkeletonList,
} from '../../ui/index.ts'
import {
  isTemplateReady,
  missingTemplateVariables,
  renderResourceContents,
  resourceLabel,
} from '../../utils/mcpPrimitives.ts'
import type { ResourceReadRequest, ResourceReadState } from '../discovery.ts'

export interface McpResourcePanelProps {
  resources: McpDiscoveredResource[]
  resourceTemplates: McpDiscoveredResourceTemplate[]
  capabilities?: McpServerCapabilities
  loading: boolean
  error?: string
  loaded: boolean
  readState: (targetKey: string) => ResourceReadState
  onRefresh: () => void
  onRead: (args: ResourceReadRequest) => void
  onCopy: (text: string, key: string) => void
  copiedKey?: string
  t: TranslateFn
}

function TemplateRow({
  template,
  readState,
  onRead,
  onCopy,
  copiedKey,
  t,
}: {
  template: McpDiscoveredResourceTemplate
  readState: McpResourcePanelProps['readState']
  onRead: McpResourcePanelProps['onRead']
  onCopy: McpResourcePanelProps['onCopy']
  copiedKey?: string
  t: TranslateFn
}) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [expanded, setExpanded] = useState(false)
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const missing = missingTemplateVariables(template.variableNames, values)
  const ready = isTemplateReady(template, values)
  const copyKey = `tplCopy:${template.uriTemplate}`
  const read = readState(`tpl:${template.uriTemplate}`)
  const isThis = read.targetKey !== undefined

  return (
    <ListRow
      className="dsh-ss-mcp-primitive-row"
      title={
        <code className="dsh-ss-mcp-tool-name dsh-ss-mono">
          {template.name}
        </code>
      }
      badge={
        <span className="dsh-ss-mcp-row-badges">
          <Badge variant="info">
            {t('mcpServers.primitives.templateBadge')}
          </Badge>
          {template.mimeType ? (
            <Badge variant="neutral" className="dsh-ss-mono">
              {template.mimeType}
            </Badge>
          ) : null}
        </span>
      }
      meta={template.description}
      actions={
        <div className="dsh-ss-mcp-primitive-actions">
          <Button
            variant="secondary"
            size="sm"
            icon={<IconCopy size={14} />}
            title={t('mcpServers.primitives.copyTemplate')}
            onClick={() => onCopy(template.uriTemplate, copyKey)}
          >
            {copiedKey === copyKey
              ? t('mcpServers.primitives.copied')
              : t('mcpServers.primitives.copy')}
          </Button>
          {isThis && read.result ? (
            <Button
              variant="secondary"
              size="sm"
              loading={read.loading}
              disabled={!ready}
              icon={<IconRefresh size={14} />}
              title={
                ready
                  ? t('mcpServers.primitives.refreshRead')
                  : t('mcpServers.primitives.missingVars', {
                      names: missing.join(', '),
                    })
              }
              onClick={() =>
                onRead({
                  uriTemplate: template.uriTemplate,
                  variables: values,
                })
              }
            >
              {t('mcpServers.primitives.refreshRead')}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              loading={isThis && read.loading}
              disabled={!ready}
              title={
                ready
                  ? t('mcpServers.primitives.readBtn')
                  : t('mcpServers.primitives.missingVars', {
                      names: missing.join(', '),
                    })
              }
              onClick={() => {
                setExpanded(true)
                onRead({
                  uriTemplate: template.uriTemplate,
                  variables: values,
                })
              }}
            >
              {t('mcpServers.primitives.readBtn')}
            </Button>
          )}
        </div>
      }
      secondary={
        <div className="dsh-ss-mcp-primitive-detail">
          <code className="dsh-ss-mcp-primitive-uri dsh-ss-mono">
            {template.uriTemplate}
          </code>
          {template.variableNames.length > 0 ? (
            <div className="dsh-ss-mcp-primitive-vars">
              {template.variableNames.map((name) => (
                <label key={name} className="dsh-ss-mcp-primitive-var">
                  <span className="dsh-ss-mcp-primitive-var-name dsh-ss-mono">
                    {name}
                  </span>
                  <Input
                    size="sm"
                    mono
                    invalid={Boolean(touched[name] && missing.includes(name))}
                    value={values[name] ?? ''}
                    onChange={(evt) => {
                      const next = evt.target.value
                      setValues((prev) => ({ ...prev, [name]: next }))
                    }}
                    onBlur={() =>
                      setTouched((prev) =>
                        prev[name] ? prev : { ...prev, [name]: true },
                      )
                    }
                  />
                </label>
              ))}
            </div>
          ) : null}
          {expanded ? (
            <div className="dsh-ss-mcp-primitive-output">
              {isThis && read.loading ? (
                <p className="dsh-ss-mcp-output-hint">
                  {t('mcpServers.primitives.reading')}
                </p>
              ) : isThis && read.error ? (
                <Banner tone="error" description={read.error} />
              ) : isThis && read.result ? (
                <pre className="dsh-ss-mcp-primitive-pre dsh-ss-mono">
                  {renderResourceContents(read.result.contents ?? [], t)}
                </pre>
              ) : null}
            </div>
          ) : null}
        </div>
      }
    />
  )
}

function ResourceRow({
  resource,
  readState,
  onRead,
  onCopy,
  copiedKey,
  t,
}: {
  resource: McpDiscoveredResource
  readState: McpResourcePanelProps['readState']
  onRead: McpResourcePanelProps['onRead']
  onCopy: McpResourcePanelProps['onCopy']
  copiedKey?: string
  t: TranslateFn
}) {
  const [expanded, setExpanded] = useState(false)
  const copyKey = `uriCopy:${resource.uri}`
  const read = readState(`uri:${resource.uri}`)
  const isThis = read.targetKey !== undefined

  return (
    <ListRow
      className="dsh-ss-mcp-primitive-row"
      title={
        <code className="dsh-ss-mcp-tool-name dsh-ss-mono">
          {resourceLabel(resource)}
        </code>
      }
      badge={
        <span className="dsh-ss-mcp-row-badges">
          {resource.mimeType ? (
            <Badge variant="neutral" className="dsh-ss-mono">
              {resource.mimeType}
            </Badge>
          ) : null}
          {typeof resource.size === 'number' ? (
            <Badge variant="neutral" className="dsh-ss-num">
              {`${resource.size} B`}
            </Badge>
          ) : null}
        </span>
      }
      meta={resource.description}
      actions={
        <div className="dsh-ss-mcp-primitive-actions">
          <Button
            variant="secondary"
            size="sm"
            icon={<IconCopy size={14} />}
            title={t('mcpServers.primitives.copyUri')}
            onClick={() => onCopy(resource.uri, copyKey)}
          >
            {copiedKey === copyKey
              ? t('mcpServers.primitives.copied')
              : t('mcpServers.primitives.copy')}
          </Button>
          {isThis && read.result ? (
            <Button
              variant="secondary"
              size="sm"
              loading={read.loading}
              icon={<IconRefresh size={14} />}
              onClick={() => onRead({ uri: resource.uri })}
            >
              {t('mcpServers.primitives.refreshRead')}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              loading={isThis && read.loading}
              onClick={() => {
                setExpanded(true)
                onRead({ uri: resource.uri })
              }}
            >
              {t('mcpServers.primitives.readBtn')}
            </Button>
          )}
        </div>
      }
      secondary={
        <div className="dsh-ss-mcp-primitive-detail">
          <code className="dsh-ss-mcp-primitive-uri dsh-ss-mono">
            {resource.uri}
          </code>
          {expanded ? (
            <div className="dsh-ss-mcp-primitive-output">
              {isThis && read.loading ? (
                <p className="dsh-ss-mcp-output-hint">
                  {t('mcpServers.primitives.reading')}
                </p>
              ) : isThis && read.error ? (
                <Banner tone="error" description={read.error} />
              ) : isThis && read.result ? (
                <pre className="dsh-ss-mcp-primitive-pre dsh-ss-mono">
                  {renderResourceContents(read.result.contents ?? [], t)}
                </pre>
              ) : null}
            </div>
          ) : null}
        </div>
      }
    />
  )
}

export function McpResourcePanel({
  resources,
  resourceTemplates,
  capabilities,
  loading,
  error,
  loaded,
  readState,
  onRefresh,
  onRead,
  onCopy,
  copiedKey,
  t,
}: McpResourcePanelProps) {
  const [search, setSearch] = useState('')

  const term = search.trim().toLowerCase()
  const match = (haystack: Array<string | undefined>) =>
    !term ||
    haystack.some((value) => (value ?? '').toLowerCase().includes(term))

  const filteredResources = resources.filter((resource) =>
    match([resource.name, resource.title, resource.uri, resource.description]),
  )
  const filteredTemplates = resourceTemplates.filter((template) =>
    match([
      template.name,
      template.title,
      template.uriTemplate,
      template.description,
    ]),
  )

  const declared = capabilities?.resources === true
  const total = resources.length + resourceTemplates.length

  const toolbar = (
    <div className="dsh-ss-mcp-toolbar">
      <SearchInput
        size="sm"
        value={search}
        onChange={setSearch}
        clearLabel={t('common.clear')}
        placeholder={t('mcpServers.primitives.searchPlaceholder')}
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
          title={t('mcpServers.primitives.resourcesUnsupported')}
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

  if (total === 0) {
    return (
      <>
        {toolbar}
        <EmptyState
          title={
            loaded
              ? t('mcpServers.primitives.resourcesEmpty')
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
      {filteredResources.length === 0 && filteredTemplates.length === 0 ? (
        <EmptyState
          icon={<IconSearch size={16} />}
          title={t('sessionSettings.skills.noMatch')}
        />
      ) : (
        <div className="dsh-ss-mcp-primitive-groups">
          {filteredResources.length > 0 ? (
            <div className="dsh-ss-mcp-primitive-group">
              <SectionHeader
                title={t('mcpServers.primitives.resourcesTitle', {
                  count: filteredResources.length,
                })}
              />
              <ListShell>
                {filteredResources.map((resource) => (
                  <ResourceRow
                    key={resource.uri}
                    resource={resource}
                    readState={readState}
                    onRead={onRead}
                    onCopy={onCopy}
                    copiedKey={copiedKey}
                    t={t}
                  />
                ))}
              </ListShell>
            </div>
          ) : null}

          {filteredTemplates.length > 0 ? (
            <div className="dsh-ss-mcp-primitive-group">
              <SectionHeader
                title={t('mcpServers.primitives.templatesTitle', {
                  count: filteredTemplates.length,
                })}
              />
              <ListShell>
                {filteredTemplates.map((template) => (
                  <TemplateRow
                    key={template.uriTemplate}
                    template={template}
                    readState={readState}
                    onRead={onRead}
                    onCopy={onCopy}
                    copiedKey={copiedKey}
                    t={t}
                  />
                ))}
              </ListShell>
            </div>
          ) : null}
        </div>
      )}
    </>
  )
}
