import { badgeStyles } from './Badge.tsx'
import { bannerStyles } from './Banner.tsx'
import { buttonStyles } from './Button.tsx'
import { checkboxStyles } from './Checkbox.tsx'
import { confirmDialogStyles } from './ConfirmDialog.tsx'
import { emptyStateStyles } from './EmptyState.tsx'
import { formControlsStyles } from './FormControls.tsx'
import { iconStyles } from './Icons.tsx'
import { layoutShellStyles } from './LayoutShell.tsx'
import { listShellStyles } from './ListShell.tsx'
import { modalStyles } from './Modal.tsx'
import { switchStyles } from './Switch.tsx'
import { tabsStyles } from './Tabs.tsx'

export const baseStyles = `
.dsh-ss-root [hidden],
.dsh-ss-modal-root [hidden] {
  display: none !important;
}

.dsh-ss-root,
.dsh-ss-root *,
.dsh-ss-root *::before,
.dsh-ss-root *::after,
.dsh-ss-modal-root,
.dsh-ss-modal-root *,
.dsh-ss-modal-root *::before,
.dsh-ss-modal-root *::after {
  box-sizing: border-box;
}

.dsh-ss-root {
  container-type: inline-size;
  container-name: session-settings;
  font-family: var(--dsw-font-family, inherit);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-num {
  font-variant-numeric: tabular-nums;
}

.dsh-ss-mono {
  font-family: var(--ds-font-family-code);
}

.dsh-ss-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
`

/**
 * Aggregated stylesheet for all `src/client/ui/` primitives.
 * Every selector is scoped under `.dsh-ss-*` and built solely on host
 * `--dsw-*` / `--ds-*` / `--dsh-*` tokens.
 */
export const UI_KIT_CSS = [
  baseStyles,
  iconStyles,
  buttonStyles,
  switchStyles,
  checkboxStyles,
  tabsStyles,
  badgeStyles,
  bannerStyles,
  emptyStateStyles,
  listShellStyles,
  formControlsStyles,
  layoutShellStyles,
  modalStyles,
  confirmDialogStyles,
].join('\n')

/**
 * Helper to concatenate `UI_KIT_CSS` with feature-level `.dsh-ss-*` CSS blocks.
 */
export function composeStyles(...extraStyles: readonly string[]): string {
  return [UI_KIT_CSS, ...extraStyles].filter(Boolean).join('\n')
}

export default UI_KIT_CSS
