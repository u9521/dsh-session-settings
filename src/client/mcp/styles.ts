/**
 * Co-located stylesheet for the global MCP servers management tab and all
 * shared MCP modals/panels under `src/client/mcp/`.
 *
 * Strictly scoped under `.dsh-ss-*` with host `--dsw-*` / `--ds-*` tokens,
 * zero hardcoded hex/rgba, weights limited to 400/500, and hairline 0.5px
 * borders aligned with sibling DSH plugins.
 */
export const MCP_STYLES = `
.dsh-ss-mcp-page-inner {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-page--modal > .dsh-ss-mcp-page-inner {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  padding: 20px;
}

.dsh-ss-mcp-search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-mcp-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-mcp-toolbar-search {
  flex: 1 1 200px;
  min-width: 0;
}

.dsh-ss-mcp-toolbar-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  flex: none;
}

/* Server list rows */
.dsh-ss-mcp-row {
  padding: 12px 14px;
}

.dsh-ss-mcp-row:not(.dsh-ss-list-row--with-footer) {
  align-items: flex-start;
}

.dsh-ss-mcp-row .dsh-ss-list-row-top {
  align-items: flex-start;
}

.dsh-ss-mcp-row-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

.dsh-ss-mcp-row-identity {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.dsh-ss-mcp-row-name {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-mcp-row-id {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-mcp-row-badges {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dsh-ss-mcp-row-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border-radius: 999px;
  corner-shape: round;
  border: 0.5px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-state-business-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-ss-mcp-row-link:hover {
    background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  }
}

.dsh-ss-mcp-row-link:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-ss-mcp-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  min-width: 0;
}

.dsh-ss-mcp-row-target {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 1px 6px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-row-stats {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-ss-mcp-row-secondary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
  min-width: 0;
}

.dsh-ss-mcp-row-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}

.dsh-ss-mcp-row-banner {
  width: 100%;
  padding: 6px 10px;
  gap: 8px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-row-banner .dsh-ss-banner-desc {
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

/* Modal headers & footers */
.dsh-ss-mcp-tools-header-meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 280px;
  overflow: hidden;
}

.dsh-ss-mcp-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  width: 100%;
}

.dsh-ss-mcp-modal-footer-left,
.dsh-ss-mcp-modal-footer-right {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dsh-ss-mcp-footer-count {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

/* Form modal */
.dsh-ss-mcp-form-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-ss-mcp-form-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dsh-ss-mcp-form-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.dsh-ss-mcp-advanced-box {
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}

.dsh-ss-mcp-advanced-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  text-align: left;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-ss-mcp-advanced-toggle:hover {
    background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
  }
}

.dsh-ss-mcp-advanced-toggle:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

.dsh-ss-mcp-advanced-heading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-ss-mcp-advanced-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-mcp-switch-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-mcp-switch-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 auto;
}

.dsh-ss-mcp-switch-title {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-mcp-switch-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

/* Import / Export & Confirm modals */
.dsh-ss-mcp-import-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-ss-mcp-import-desc {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-mcp-import-file-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dsh-ss-mcp-import-file-hint {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-mcp-import-textarea {
  width: 100%;
  min-height: 200px;
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-skip-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}

.dsh-ss-mcp-skip-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  padding: 8px 12px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-mcp-skip-item + .dsh-ss-mcp-skip-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-mcp-confirm-detail {
  margin: 0;
  padding: 10px 12px;
  max-height: 180px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

/* Tools / Resources / Prompts modal */
.dsh-ss-mcp-tools-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-tabs {
  align-self: flex-start;
  max-width: 100%;
}

.dsh-ss-mcp-tab-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-ss-mcp-tool-row,
.dsh-ss-mcp-primitive-row {
  align-items: flex-start;
}

.dsh-ss-mcp-tool-name {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  word-break: break-word;
}

.dsh-ss-mcp-primitive-groups {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.dsh-ss-mcp-primitive-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-uri {
  display: inline-block;
  max-width: 100%;
  padding: 2px 6px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  word-break: break-all;
}

.dsh-ss-mcp-primitive-vars {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 8px;
}

.dsh-ss-mcp-primitive-var {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-var-name {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-mcp-primitive-output {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-mcp-output-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-word;
}

.dsh-ss-mcp-primitive-pre {
  margin: 0;
  padding: 10px 12px;
  max-height: 300px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-ss-mcp-prompt-result {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}

.dsh-ss-mcp-prompt-result-head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.dsh-ss-mcp-messages {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-ss-mcp-message {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-mcp-message--assistant {
  border-left: 2px solid var(--dsw-alias-state-business-primary);
}

.dsh-ss-mcp-message-role {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-mcp-message-block {
  min-width: 0;
}

.dsh-ss-mcp-message-pre {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-primary);
  white-space: pre-wrap;
  word-break: break-word;
}

@container session-settings (max-width: 640px) {
  .dsh-ss-mcp-row {
    flex-wrap: wrap;
  }

  .dsh-ss-mcp-row-actions {
    width: 100%;
    justify-content: flex-end;
    padding-top: 6px;
    border-top: 0.5px solid var(--dsw-alias-border-l3);
  }

  .dsh-ss-mcp-form-grid-2,
  .dsh-ss-mcp-form-grid-3 {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-mcp-row-link,
  .dsh-ss-mcp-advanced-toggle {
    transition: none;
  }
}
`
