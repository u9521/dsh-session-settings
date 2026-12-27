import type { GlobalMcpServerConfig, TranslateFn } from '../../types/index.ts'
import { ConfirmDialog } from '../../ui/index.ts'

export interface McpSaveConfirmModalProps {
  confirmState: {
    open: boolean
    message: string
    payload: GlobalMcpServerConfig
  } | null
  onCancel: () => void
  onConfirm: (payload: GlobalMcpServerConfig) => void
  t: TranslateFn
}

export function McpSaveConfirmModal({
  confirmState,
  onCancel,
  onConfirm,
  t,
}: McpSaveConfirmModalProps) {
  const open = Boolean(confirmState?.open)
  const message = confirmState?.message ?? ''

  return (
    <ConfirmDialog
      open={open}
      variant="primary"
      title={t('mcpServers.saveConfirmModal.title')}
      description={t('mcpServers.saveConfirmModal.message')}
      note={t('mcpServers.saveConfirmModal.prompt')}
      cancelLabel={t('mcpServers.saveConfirmModal.cancel')}
      confirmLabel={t('mcpServers.saveConfirmModal.saveAnyway')}
      closeLabel={t('mcpServers.primitives.close')}
      onCancel={onCancel}
      onConfirm={() => {
        if (confirmState) onConfirm(confirmState.payload)
      }}
    >
      {message ? (
        <pre className="dsh-ss-mcp-confirm-detail dsh-ss-mono">{message}</pre>
      ) : null}
    </ConfirmDialog>
  )
}
