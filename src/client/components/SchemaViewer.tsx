import { useId, useState } from 'react'
import type { ToolParamItem, TranslateFn } from '../types/index.ts'
import { Badge, Tabs, type TabItem } from '../ui/index.ts'

type SchemaViewMode = 'list' | 'raw'

/**
 * Parse a tool's JSON Schema into parameter rows for this viewer.
 */
function parseToolParameters(
  schema?: Record<string, unknown>,
): ToolParamItem[] {
  if (!schema || typeof schema !== 'object') return []
  const properties = schema.properties
  if (!properties || typeof properties !== 'object') return []

  const requiredSet = new Set(
    (Array.isArray(schema.required) ? schema.required : []).filter(
      (key): key is string => typeof key === 'string',
    ),
  )

  const items: ToolParamItem[] = []
  for (const [name, rawProp] of Object.entries(
    properties as Record<string, unknown>,
  )) {
    if (!rawProp || typeof rawProp !== 'object') {
      items.push({ name, type: 'any', required: requiredSet.has(name) })
      continue
    }
    const prop = rawProp as {
      type?: unknown
      enum?: unknown
      oneOf?: unknown
      anyOf?: unknown
      description?: unknown
      default?: unknown
    }
    const typeStr =
      typeof prop.type === 'string'
        ? prop.type
        : prop.enum
          ? 'enum'
          : prop.oneOf || prop.anyOf
            ? 'union'
            : 'any'
    items.push({
      name,
      type: String(typeStr),
      required: requiredSet.has(name),
      description:
        typeof prop.description === 'string' ? prop.description : undefined,
      default: prop.default,
      enum: Array.isArray(prop.enum)
        ? (prop.enum as unknown[]).filter(
            (entry): entry is string => typeof entry === 'string',
          )
        : undefined,
    })
  }
  return items
}

export interface SchemaViewerProps {
  schema?: Record<string, unknown>
  mode?: SchemaViewMode
  onModeChange?: (mode: SchemaViewMode) => void
  t: TranslateFn
}

export function SchemaViewer({
  schema,
  mode = 'list',
  onModeChange,
  t,
}: SchemaViewerProps) {
  const [internalMode, setInternalMode] = useState<SchemaViewMode>(mode)
  const baseId = useId()
  const currentMode = onModeChange ? mode : internalMode
  const setMode = onModeChange ?? setInternalMode

  if (!schema || Object.keys(schema).length === 0) {
    return (
      <div className="dsh-ss-schema-box">
        <p className="dsh-ss-schema-empty">
          {t('mcpServers.toolsModal.noParams')}
        </p>
      </div>
    )
  }

  const params = parseToolParameters(schema)
  const requiredCount = params.filter((p) => p.required).length
  const tabs: readonly TabItem<SchemaViewMode>[] = [
    { id: 'list', label: t('mcpServers.toolsModal.viewList') },
    { id: 'raw', label: t('mcpServers.toolsModal.viewRaw') },
  ]

  return (
    <div
      className="dsh-ss-schema-box"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="dsh-ss-schema-header">
        <span className="dsh-ss-schema-stats dsh-ss-num">
          {t('mcpServers.toolsModal.paramsCount', {
            total: params.length,
            required: requiredCount,
          })}
        </span>
        <Tabs
          tabs={tabs}
          activeTab={currentMode}
          onChange={setMode}
          ariaLabel={t('mcpServers.toolsModal.parameters')}
          baseId={baseId}
          size="sm"
        />
      </div>

      {currentMode === 'raw' ? (
        <pre className="dsh-ss-schema-pre dsh-ss-mono">
          {JSON.stringify(schema, null, 2)}
        </pre>
      ) : params.length === 0 ? (
        <p className="dsh-ss-schema-empty">
          {t('mcpServers.toolsModal.noParameters')}
        </p>
      ) : (
        <div className="dsh-ss-schema-params">
          {params.map((param) => (
            <div key={param.name} className="dsh-ss-schema-param-row">
              <div className="dsh-ss-schema-param-top">
                <code className="dsh-ss-schema-param-name dsh-ss-mono">
                  {param.name}
                </code>
                <span className="dsh-ss-schema-param-type dsh-ss-mono">
                  {param.type}
                </span>
                <Badge variant={param.required ? 'danger' : 'neutral'}>
                  {param.required
                    ? t('mcpServers.toolsModal.required')
                    : t('mcpServers.toolsModal.optional')}
                </Badge>
                {param.default !== undefined ? (
                  <span className="dsh-ss-schema-param-default dsh-ss-mono">
                    {`${t('mcpServers.toolsModal.defaultVal')}${JSON.stringify(param.default)}`}
                  </span>
                ) : null}
              </div>
              {param.description ? (
                <p className="dsh-ss-schema-param-desc">{param.description}</p>
              ) : null}
              {Array.isArray(param.enum) && param.enum.length > 0 ? (
                <div className="dsh-ss-schema-param-enum dsh-ss-mono">
                  {`${t('mcpServers.toolsModal.enumVal')}${param.enum.join(' | ')}`}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export const schemaViewerStyles = `
.dsh-ss-schema-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 8px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}

.dsh-ss-schema-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-ss-schema-stats {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-schema-empty {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-schema-pre {
  margin: 0;
  padding: 10px 12px;
  max-height: 280px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-ss-schema-params {
  display: flex;
  flex-direction: column;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
}

.dsh-ss-schema-param-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  min-width: 0;
}

.dsh-ss-schema-param-row + .dsh-ss-schema-param-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-schema-param-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dsh-ss-schema-param-name {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-schema-param-type {
  padding: 0 6px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-schema-param-default {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-all;
}

.dsh-ss-schema-param-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}

.dsh-ss-schema-param-enum {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-word;
}
`
