import * as React from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { en, flattenDictionary, useLocaleRuntime, zh } from './locales/index.ts'
import {
  LOCALE_NS,
  type ClientRemoteServiceRef,
  type DocumentPortalFactory,
  type UseSessionsHook,
  type UseWorkspacesHook,
} from './types/index.ts'
import { SessionSettingsViewPage, SESSION_STYLES } from './session/index.tsx'
import { McpServersSettingsTab, MCP_STYLES } from './mcp/index.tsx'
import { SessionSettingsHeroChip, HERO_CHIP_STYLES } from './hero/index.ts'
import { SKILLS_STYLES } from './skills/index.ts'
import { DOMAIN_COMPONENT_STYLES } from './components/index.ts'
import { UI_KIT_CSS, composeStyles } from './ui/styles.ts'

const e = React.createElement

export const inject = ['slots', 'locale', 'remote', 'remote:models']

interface SessionScopedSlotProps {
  sessionId?: string
  workspaceId?: string
  useSessions: UseSessionsHook
  useWorkspaces: UseWorkspacesHook
  useDocumentPortal?: DocumentPortalFactory
}

class SessionSettingsErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(
      '[@local/dsh-session-settings] Render Error:',
      error,
      errorInfo,
    )
  }

  render() {
    if (this.state.error) {
      return e(
        'div',
        {
          className: 'dsh-ss-root',
          style: {
            padding: 32,
            color: 'var(--dsw-alias-state-error-primary)',
            background: 'var(--dsw-alias-bg-layer-1)',
            fontFamily: 'var(--ds-font-family-code, monospace)',
            whiteSpace: 'pre-wrap',
            height: '100%',
            overflow: 'auto',
          },
        },
        e('h3', { style: { marginTop: 0 } }, 'Session Settings Plugin Error:'),
        e('p', null, String(this.state.error.message || this.state.error)),
        e(
          'pre',
          { style: { fontSize: 12, opacity: 0.8 } },
          this.state.error.stack,
        ),
      )
    }
    return this.props.children
  }
}

export function apply(ctx: Context) {
  // 1. Register bilingual dictionaries
  ctx.effect(
    () =>
      ctx.locale.register(LOCALE_NS, {
        zh: flattenDictionary(zh),
        en: flattenDictionary(en),
      }),
    'session-settings: locale',
  )

  let translator = ctx.locale.bind(LOCALE_NS)
  ctx.effect(
    () =>
      ctx.locale.subscribe(() => {
        translator = ctx.locale.bind(LOCALE_NS)
      }),
    'session-settings: locale updates',
  )

  // 2. Inject aggregated stylesheet
  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = '@local/dsh-session-settings'
    style.textContent = composeStyles(
      UI_KIT_CSS,
      DOMAIN_COMPONENT_STYLES,
      MCP_STYLES,
      SESSION_STYLES,
      SKILLS_STYLES,
      HERO_CHIP_STYLES,
    )
    document.head.appendChild(style)
    return () => style.remove()
  }, 'session-settings: styles')

  const notify = (message: string, success?: boolean): void => {
    ctx.get('contextMenus')?.notify(message, success)
  }
  const remote = ctx.remote as unknown as ClientRemoteServiceRef

  // 3. Register MCP servers configuration on the component row settings page
  // (aligned with dsh-cust-search). Summary view returns a single-line hint;
  // page view renders the full embedded MCP management panel.
  ctx.slots.inject('plugins.row.config', () =>
    ctx.slots.register(
      {
        name: 'plugins.row.config',
        key: '@local/dsh-session-settings#session-settings',
        locale: LOCALE_NS,
      },
      function McpServersRowConfig(props: Record<string, unknown>) {
        const { view, useDocumentPortal } = props as {
          view?: 'summary' | 'page'
          useDocumentPortal?: DocumentPortalFactory
        }
        const runtime = useLocaleRuntime(ctx.locale)
        if (view === 'summary') {
          return e('span', null, runtime.t('mcpServers.desc'))
        }
        return e(McpServersSettingsTab, {
          embedded: true,
          locale: ctx.locale,
          t: runtime.t,
          notify,
          useDocumentPortal,
        })
      },
    ),
  )

  // 4. Register conversation.view tab slot (Independent tab, order: 20)
  ctx.slots.inject('conversation.view', () =>
    ctx.slots.register(
      {
        name: 'conversation.view',
        id: 'session-settings',
        order: 20,
        locale: LOCALE_NS,
        label: () => translator('sessionSettings.title'),
      },
      function SessionSettingsTabSlot(props: Record<string, unknown>) {
        const slotProps = props as unknown as SessionScopedSlotProps
        return e(
          SessionSettingsErrorBoundary,
          null,
          e(SessionSettingsViewPage, {
            sessionId: slotProps.sessionId,
            workspaceId: slotProps.workspaceId,
            useSessions: slotProps.useSessions,
            useWorkspaces: slotProps.useWorkspaces,
            useDocumentPortal: slotProps.useDocumentPortal,
            locale: ctx.locale,
            remote,
            t: translator,
            notify,
            mode: 'conversation-view',
          }),
        )
      },
    ),
  )

  // 5. Register the session-settings chip in the New Session hero options.
  ctx.slots.inject('conversation.hero.options', () =>
    ctx.slots.register(
      {
        name: 'conversation.hero.options',
        id: 'session-settings',
        order: 10,
        locale: LOCALE_NS,
        label: () => translator('sessionSettings.title'),
      },
      function SessionSettingsHeroSeat(props: Record<string, unknown>) {
        const slotProps = props as unknown as SessionScopedSlotProps
        return e(SessionSettingsHeroChip, {
          sessionId: slotProps.sessionId,
          useSessions: slotProps.useSessions,
          useWorkspaces: slotProps.useWorkspaces,
          useDocumentPortal: slotProps.useDocumentPortal,
          locale: ctx.locale,
          remote,
          t: translator,
          notify,
        })
      },
    ),
  )
}
