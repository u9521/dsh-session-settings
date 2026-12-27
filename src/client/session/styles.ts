/**
 * Co-located stylesheet for `src/client/session/`.
 *
 * Every selector uses the `.dsh-ss-*` prefix and host `--dsw-*` / `--ds-*` /
 * `--dsh-*` tokens only. Zero hardcoded hex/rgba, zero font-weight > 500.
 */
export const SESSION_STYLES = `
/* ---- Session page layout ---- */
.dsh-ss-session-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 10px 20px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
  flex: none;
}

.dsh-ss-session-header-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  min-width: 0;
  flex: 1 1 240px;
}

.dsh-ss-session-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

.dsh-ss-session-header-right {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
}

.dsh-ss-session-id-chip,
.dsh-ss-session-ws-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-xs);
  corner-shape: round;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  min-width: 0;
}

.dsh-ss-session-id-chip {
  font-family: var(--ds-font-family-code);
  max-width: min(460px, 46vw);
  flex: 0 1 auto;
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-session-ws-chip {
  max-width: 240px;
  flex: 0 1 auto;
}

.dsh-ss-session-id-chip:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (hover: hover) {
  .dsh-ss-session-id-chip:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l4);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-session-id-chip.is-copied {
  color: var(--dsw-alias-state-success-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, var(--dsw-alias-border-l3));
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);
}

.dsh-ss-session-chip-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-ss-session-workspace {
  flex: 1 1 0%;
  min-height: 0;
  min-width: 0;
  display: grid;
  grid-template-columns: 212px minmax(0, 1fr);
  overflow: hidden;
}

.dsh-ss-session-sidebar {
  background: var(--dsw-alias-bg-layer-1);
  border-right: 0.5px solid var(--dsw-alias-border-l3);
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
}

.dsh-ss-sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-ss-sidebar-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 36px;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  corner-shape: round;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;
  white-space: nowrap;
  min-width: 0;
  cursor: pointer;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    box-shadow var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-sidebar-item::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 50%;
  width: 2.5px;
  height: 14px;
  border-radius: 999px;
  corner-shape: round;
  background: transparent;
  transform: translateY(-50%);
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-sidebar-item:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

@media (hover: hover) {
  .dsh-ss-sidebar-item:not(.is-active):hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-sidebar-item.is-active {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
}

.dsh-ss-sidebar-item.is-active::before {
  background: var(--dsw-alias-brand-primary);
}

.dsh-ss-sidebar-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: inherit;
}

.dsh-ss-sidebar-label {
  flex: 1 1 0%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-ss-sidebar-dot {
  display: inline-flex;
  align-items: center;
  flex: none;
  margin-left: auto;
}

.dsh-ss-sidebar-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin-left: auto;
  font-size: 11px;
  font-weight: 400;
  line-height: 16px;
  padding: 1px 7px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.dsh-ss-session-scope-hint {
  margin-top: auto;
  padding: 10px 8px 2px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-session-main {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-session-notice-wrap {
  padding: 12px 24px 0;
  flex: none;
}

.dsh-ss-session-scroll {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dsh-ss-session-main:has(.dsh-ss-session-changebar-wrap) .dsh-ss-session-scroll {
  padding-bottom: 80px;
}

.dsh-ss-section-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-ss-session-changebar-wrap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
  padding: 12px 24px 16px;
  pointer-events: none;
}

.dsh-ss-session-changebar-wrap > .dsh-ss-change-bar {
  pointer-events: auto;
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-specific-menu);
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter);
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  box-shadow: var(--dsw-elevation-panel);
}

/* ---- Shared source-tabs strip ---- */
.dsh-ss-source-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-source-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}

.dsh-ss-source-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

/* ---- Model section ---- */
.dsh-ss-model-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  padding: 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-official-routes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.dsh-ss-route-code {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}

.dsh-ss-banner-list {
  margin: 4px 0 0;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  line-height: 18px;
}

/* ---- Session MCP section ---- */
.dsh-ss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  min-width: 0;
}

.dsh-ss-toolbar-search {
  flex: 1 1 220px;
  max-width: 360px;
  min-width: 0;
}

.dsh-ss-toolbar-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-mcp-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

.dsh-ss-mcp-id {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-mcp-target {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.dsh-ss-mcp-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-xs);
  corner-shape: round;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-mcp-status-btn--warn {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, transparent);
}

.dsh-ss-mcp-status-btn--danger {
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);
}

.dsh-ss-mcp-status-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-ss-mcp-status-btn:not(:disabled):hover {
    opacity: 0.85;
  }
}

.dsh-ss-mcp-issue-text {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.dsh-ss-mcp-issue-text--warn {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-mcp-issue-text--danger {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-mcp-issue-text--success {
  color: var(--dsw-alias-state-success-primary);
}

.dsh-ss-mcp-issue-text--info {
  color: var(--dsw-alias-state-business-primary);
}

/* ---- Sandbox section ---- */
.dsh-ss-sandbox-templates-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
}

.dsh-ss-sandbox-tpl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
}

.dsh-ss-sandbox-tpl-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  min-width: 72px;
  flex: none;
}

.dsh-ss-sandbox-tpl-empty {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-sandbox-entry-fields {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-sandbox-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

/* ---- Sandbox templates modal ---- */
.dsh-ss-tpl-modal-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-ss-tpl-modal-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-ss-tpl-import-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-modal-footer-split {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}

.dsh-ss-modal-footer-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

/* ---- Session MCP tools modal header bar ---- */
.dsh-ss-tools-mode-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-tools-mode-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

/* ---- Responsive rules ---- */
@container session-settings (max-width: 720px) {
  .dsh-ss-session-header {
    padding: 10px 14px;
  }
  .dsh-ss-session-scroll {
    padding: 12px 14px 20px;
  }
  .dsh-ss-session-notice-wrap,
  .dsh-ss-session-changebar-wrap {
    padding-left: 14px;
    padding-right: 14px;
  }
  .dsh-ss-model-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container session-settings (max-width: 640px) {
  .dsh-ss-session-workspace {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(0, 1fr);
  }
  .dsh-ss-session-sidebar {
    flex-direction: row;
    align-items: center;
    padding: 8px 12px;
    gap: 8px;
    border-right: none;
    border-bottom: 0.5px solid var(--dsw-alias-border-l3);
    overflow-x: auto;
    overflow-y: hidden;
  }
  .dsh-ss-sidebar-list {
    flex-direction: row;
    align-items: center;
    gap: 4px;
    flex: none;
  }
  .dsh-ss-sidebar-item {
    width: auto;
    flex: none;
    min-height: 32px;
    padding: 5px 10px;
    gap: 6px;
  }
  .dsh-ss-sidebar-item::before {
    display: none;
  }
  .dsh-ss-sidebar-label {
    flex: none;
  }
  .dsh-ss-sidebar-dot,
  .dsh-ss-sidebar-badge {
    margin-left: 0;
  }
  .dsh-ss-session-scope-hint {
    margin-top: 0;
    padding: 0 0 0 8px;
    border-top: none;
    border-left: 0.5px solid var(--dsw-alias-border-l3);
    white-space: nowrap;
    flex: none;
  }
}

@container session-settings (max-width: 560px) {
  .dsh-ss-sandbox-entry-fields {
    grid-template-columns: minmax(0, 1fr);
  }
  .dsh-ss-sandbox-tpl-label {
    min-width: 0;
    flex-basis: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-session-id-chip,
  .dsh-ss-sidebar-item,
  .dsh-ss-sidebar-item::before,
  .dsh-ss-mcp-status-btn {
    transition: none;
  }
}
`
