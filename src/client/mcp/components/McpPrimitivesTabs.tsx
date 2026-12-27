import { useId } from 'react'
import { Tabs, type TabItem } from '../../ui/index.ts'

export type McpPrimitiveTab = 'tools' | 'resources' | 'prompts'

export interface McpPrimitivesTabItem {
  key: McpPrimitiveTab
  label: string
  /** Rendered after the label; omitted when there is nothing to count. */
  count?: number
}

export interface McpPrimitivesTabsProps {
  active: McpPrimitiveTab
  onChange: (tab: McpPrimitiveTab) => void
  items: McpPrimitivesTabItem[]
  ariaLabel?: string
}

/**
 * The Tools / Resources / Prompts segmented tab strip shared by both the global
 * and session MCP management modals.
 */
export function McpPrimitivesTabs({
  active,
  onChange,
  items,
  ariaLabel,
}: McpPrimitivesTabsProps) {
  const baseId = useId()
  const tabs: readonly TabItem<McpPrimitiveTab>[] = items.map((item) => ({
    id: item.key,
    label: item.label,
    badge:
      typeof item.count === 'number' && item.count > 0 ? item.count : undefined,
  }))

  return (
    <Tabs
      tabs={tabs}
      activeTab={active}
      onChange={onChange}
      ariaLabel={ariaLabel ?? items.map((item) => item.label).join(' / ')}
      baseId={baseId}
      size="sm"
      className="dsh-ss-mcp-primitive-tabs"
    />
  )
}
