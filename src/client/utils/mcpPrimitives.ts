/**
 * Pure presentation helpers for the resource and prompt panels.
 *
 * Kept free of React and of any non-platform import so the decisions here are
 * unit-checkable by a probe, mirroring `mcpRuntime.ts`. Every user-facing
 * label goes through the caller's translator `t` — no locale text is baked
 * into this module.
 */

import type {
  McpDiscoveredPrompt,
  McpDiscoveredResource,
  McpDiscoveredResourceTemplate,
  McpPromptBlock,
  McpPromptMessage,
  McpResourceContent,
  McpServerCapabilities,
  TranslateFn,
} from '../types/index.ts'

/**
 * The primitive lists a discovery response carries.
 *
 * Read-only tabs need a normalized shape: every field of the wire contract is
 * optional, so a missing list must become an empty array rather than
 * `undefined` reaching component state.
 */
export interface McpPrimitiveLists {
  resources: McpDiscoveredResource[]
  resourceTemplates: McpDiscoveredResourceTemplate[]
  prompts: McpDiscoveredPrompt[]
  capabilities?: McpServerCapabilities
}

/**
 * Normalize one discovery response into the lists the panels render.
 *
 * @param data - a raw probe, cache, or list response.
 * @returns the normalized lists, with absent fields as empty arrays.
 */
export function listsFromResponse(data: {
  resourceDetails?: McpDiscoveredResource[]
  resourceTemplateDetails?: McpDiscoveredResourceTemplate[]
  promptDetails?: McpDiscoveredPrompt[]
  capabilities?: McpServerCapabilities
}): McpPrimitiveLists {
  return {
    resources: Array.isArray(data.resourceDetails) ? data.resourceDetails : [],
    resourceTemplates: Array.isArray(data.resourceTemplateDetails)
      ? data.resourceTemplateDetails
      : [],
    prompts: Array.isArray(data.promptDetails) ? data.promptDetails : [],
    capabilities: data.capabilities,
  }
}

/**
 * Template variable names that still need a value.
 *
 * @param variableNames - names the template declares (server-parsed).
 * @param values - current form values.
 * @returns names that are absent or whitespace-only, in template order.
 */
export function missingTemplateVariables(
  variableNames: readonly string[],
  values: Record<string, string>,
): string[] {
  return variableNames.filter((name) => {
    const value = values[name]
    return typeof value !== 'string' || value.trim().length === 0
  })
}

/** Human label for one resource, preferring the server's friendly name. */
export function resourceLabel(resource: {
  uri: string
  name?: string
  title?: string
}): string {
  return resource.title || resource.name || resource.uri
}

/** Localized label for a truncated entry (exported for panel badges). */
export function truncatedLabel(t: TranslateFn): string {
  return t('mcpServers.primitives.truncated')
}

/**
 * Render a resource's contents as display text.
 *
 * @param contents - entries from a resource read.
 * @param t - translator for truncation, binary, and empty-content labels.
 * @returns one labelled block per entry, joined by blank lines.
 */
export function renderResourceContents(
  contents: readonly McpResourceContent[],
  t: TranslateFn,
): string {
  if (contents.length === 0) return ''
  return contents
    .map((entry) => {
      const header = [entry.uri, entry.mimeType].filter(Boolean).join('  ')
      const body =
        typeof entry.text === 'string'
          ? entry.text
          : typeof entry.blobBytes === 'number'
            ? t('mcpServers.primitives.binaryResource', {
                bytes: entry.blobBytes,
              })
            : t('mcpServers.primitives.noContent')
      const suffix = entry.truncated ? `\n… (${truncatedLabel(t)})` : ''
      return `${header}\n${body}${suffix}`
    })
    .join('\n\n')
}

/**
 * Describe one prompt content block for display.
 *
 * @param block - a prompt block from a prompt fetch.
 * @param t - translator for truncation and unsupported-type labels.
 */
export function describePromptBlock(
  block: McpPromptBlock,
  t: TranslateFn,
): string {
  if (block.type === 'text') {
    const text = block.text ?? ''
    return block.truncated ? `${text}\n… (${truncatedLabel(t)})` : text
  }
  const base =
    block.description ||
    t('mcpServers.primitives.unsupportedBlockType', { type: block.type })
  return block.mimeType ? `${base} (${block.mimeType})` : base
}

/**
 * Flatten prompt messages into one plain-text transcript.
 *
 * @param messages - role-tagged messages from a prompt fetch.
 * @param t - translator for block fallback labels.
 * @returns the transcript, or an empty string when there is nothing to show.
 */
export function renderPromptMessages(
  messages: readonly McpPromptMessage[],
  t: TranslateFn,
): string {
  if (messages.length === 0) return ''
  return messages
    .map((message) => {
      const label = message.role === 'assistant' ? 'assistant' : 'user'
      const body = message.blocks
        .map((block) => describePromptBlock(block, t))
        .join('\n')
      return `## ${label}\n${body}`
    })
    .join('\n\n')
}

/**
 * Whether a template can be acted on right now.
 */
export function isTemplateReady(
  template: McpDiscoveredResourceTemplate,
  values: Record<string, string>,
): boolean {
  return missingTemplateVariables(template.variableNames, values).length === 0
}
