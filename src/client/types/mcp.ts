import type { LocaleService } from '../../types.ts'
import type { DocumentPortalFactory } from '../ui/PortalContext.tsx'
import type {
  NotifyFn,
  TranslateFn,
  UseSessionsHook,
  UseWorkspacesHook,
} from './session.ts'

/**
 * Props for the MCP servers settings tab, including the embedded
 * `plugins.row.config` rendering (`embedded: true`).
 */
export interface McpServersSettingsTabProps {
  t: TranslateFn
  close?: () => void
  locale?: LocaleService
  notify?: NotifyFn
  useDocumentPortal?: DocumentPortalFactory
  useSessions?: UseSessionsHook
  useWorkspaces?: UseWorkspacesHook
  embedded?: boolean
}

/** Back-compat alias kept for callers importing `McpSettingsProps`. */
export type McpSettingsProps = McpServersSettingsTabProps

export interface ToolParamItem {
  name: string
  type: string
  required: boolean
  description?: string
  default?: unknown
  enum?: string[]
}

export interface EnvEntry {
  key: string
  value: string
}
