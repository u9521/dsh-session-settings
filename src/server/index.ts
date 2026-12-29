import type { Context } from '@deepseek-ai/cordis'
import type { McpServerStore, SessionSettingsStore } from '../types.ts'
import { openStores, type OpenStores } from './storage/domains.ts'
import { McpManager } from './mcp/manager.ts'
import { McpServerRegistry } from './mcp/registry.ts'
import { registerMcpRoutes } from './mcp/routes.ts'
import { registerSessionSettingsRoutes } from './session/routes.ts'
import { registerForkConfigCopy } from './session/fork-copy.ts'
import { registerSkillsRoutes } from './skills/routes.ts'
import { registerSubagentModelInterceptor } from './subagent-model/interceptor.ts'
import { registerMcpPolicyProjection } from './mcp/interceptor.ts'
import { registerSkillsInterceptors } from './skills/interceptor.ts'
import { registerSandboxInterceptor } from './sandbox/interceptor.ts'
import { registerSandboxTemplateRoutes } from './sandbox/routes.ts'
import { SandboxTemplateRegistry } from './sandbox/templates.ts'
import { builtinTemplateNames } from '../shared/sandboxTemplateLabels.ts'
import { PolicyBus } from './common/policy-bus.ts'
export const name = 'session-settings'
// Core host services this plugin requires. `subagentModelSelection` is the
// only optional composition dependency and is read through `ctx.get(...)`.
// A profile missing a required service must fail to load this plugin instead
// of serving routes behind no Host/Origin fence.
export const inject = [
  'connection',
  'mcpClientHost',
  'storageDomain',
  'sandboxPolicy',
  'systemPrompt',
  'tools',
  'skills',
  'agents',
  'agentPresets',
  'sessions',
  'sessionData',
  'sessionPersistence',
  'workspaceRegistry',
]

export async function apply(ctx: Context): Promise<void> {
  const stores = await openStores(ctx)
  mount(ctx, stores)
}

function mount(ctx: Context, stores: OpenStores): void {
  const getMcpStore = (): McpServerStore => stores.mcpServers
  const getSessionSettingsStore = (): SessionSettingsStore =>
    stores.sessionSettings

  const policyBus = new PolicyBus()
  const invalidatePolicies = () => policyBus.invalidate()

  // DSH attaches a newly created or forked session to its workspace AFTER
  // `agent/created` has settled: `workspace.attachSession(sessionId)` is a
  // separate durable write. `WorkspaceEntity.mutate()` emits `domain/changed`
  // from inside `table().update()` but only assigns `this.record = next` after
  // that call's several async/then layers drain, so a `queueMicrotask` would
  // still read the stale membership. `setImmediate` runs after the current
  // microtask queue is empty (observing the committed record) and coalesces
  // every workspace write from the same turn into one invalidation.
  let pendingWorkspaceSync: ReturnType<typeof setImmediate> | undefined
  ctx.on('domain/changed', (change) => {
    if (change.domain !== 'workspace' || change.table !== 'workspaces') return
    if (pendingWorkspaceSync) return
    pendingWorkspaceSync = setImmediate(() => {
      pendingWorkspaceSync = undefined
      invalidatePolicies()
    })
  })
  ctx.effect(
    () => () => {
      if (pendingWorkspaceSync) {
        clearImmediate(pendingWorkspaceSync)
        pendingWorkspaceSync = undefined
      }
    },
    'session-settings: workspace change sync',
  )

  // Registered BEFORE all per-agent policy interceptors (`agent/created` is
  // serial) so a forked child's copied settings are in the store when MCP,
  // sandbox, skills, and subagent-model projections initialize for it.
  registerForkConfigCopy(ctx, {
    getSessionSettingsStore,
    persistSessionSettings: stores.persistSessionSettings,
    invalidatePolicies,
  })

  // MCP Manager to handle tool discovery, registration on ctx.tools, and execution
  const mcpManager = new McpManager(ctx, getMcpStore, getSessionSettingsStore)

  const mcpPolicyProjection = registerMcpPolicyProjection(
    ctx,
    getSessionSettingsStore,
    getMcpStore,
    mcpManager,
  )

  // Sandbox allow-list: registers the session's extra writable directories on
  // `ctx.sandboxPolicy` and contributes their purposes to the model's runtime
  // context. Registered BEFORE the routes so a settings save can invalidate it.
  const sandboxInterceptor = registerSandboxInterceptor(
    ctx,
    getSessionSettingsStore,
  )

  const skillPolicyProjection = registerSkillsInterceptors(
    ctx,
    getSessionSettingsStore,
  )

  const subagentModelInterceptor = registerSubagentModelInterceptor(
    ctx,
    getSessionSettingsStore,
  )

  // One invalidation seam for every policy surface. Registration order is the
  // contract: the manager syncs first (a mount or unmount changes the tool set),
  // then the four projections re-install their declarations against it.
  policyBus.subscribe('mcp-manager', () => mcpManager.syncAll())
  policyBus.subscribe('mcp-projection', () =>
    mcpPolicyProjection.notifyPolicyChanged(),
  )
  policyBus.subscribe('sandbox-projection', () =>
    sandboxInterceptor.notifyPolicyChanged(),
  )
  policyBus.subscribe('skill-projection', () => {
    // Re-registration loads skill bodies, so it is async; the bus is
    // synchronous and must not await one surface while the others wait.
    void skillPolicyProjection.notifyPolicyChanged().catch(() => {})
  })
  policyBus.subscribe('subagent-model-projection', () =>
    subagentModelInterceptor.notifyPolicyChanged(),
  )

  const connection = ctx.connection

  const unregisterMcp = registerMcpRoutes(
    connection,
    new McpServerRegistry({
      getStore: getMcpStore,
      manager: mcpManager,
      getSessionSettingsStore,
      persistSessionSettings: stores.persistSessionSettings,
      persistMcpServers: stores.persistMcpServers,
      invalidate: invalidatePolicies,
    }),
  )
  const unregisterSessionSettings = registerSessionSettingsRoutes(
    ctx,
    connection,
    getSessionSettingsStore,
    stores.persistSessionSettings,
    invalidatePolicies,
    (sessionId) => sandboxInterceptor.capabilityFor(sessionId),
    (sessionId) => sandboxInterceptor.skippedFor(sessionId),
    (sessionId) => skillPolicyProjection.failuresForSession(sessionId),
  )
  const unregisterSkills = registerSkillsRoutes(
    ctx,
    connection,
    getSessionSettingsStore,
  )
  const unregisterSandboxTemplates = registerSandboxTemplateRoutes(
    connection,
    new SandboxTemplateRegistry({
      getStore: () => stores.sandboxTemplates,
      persist: stores.persistSandboxTemplates,
    }),
    // Names the built-in presets render as, so a user preset cannot shadow
    // one on the button row. Both languages are reserved: the panel renders
    // in one language and the store is shared, so a name taken in the other
    // language is still a collision waiting for a locale switch.
    builtinTemplateNames,
  )

  ctx.effect(() => {
    // The carrier returns async disposers; Cordis effects accept a promise.
    return async () => {
      await unregisterMcp()
      await unregisterSessionSettings()
      await unregisterSkills()
      await unregisterSandboxTemplates()
    }
  }, 'session-settings: authenticated api routes')

  ctx.effect(() => {
    return () => mcpManager.dispose()
  }, 'session-settings: mcpManager')
}
// Domain Exports
export * from '../types.ts'
export * from './common/http.ts'
export * from './common/policy-bus.ts'
export * from './storage/domains.ts'
export * from './mcp/naming.ts'
export * from './mcp/manager.ts'
export * from './mcp/registry.ts'
export * from './mcp/routes.ts'
export * from './mcp/interceptor.ts'
export * from './mcp/tester/index.ts'
export * from './session/storage.ts'
export * from './session/routes.ts'
export * from './session/fork-copy.ts'
export * from './skills/discovery.ts'
export * from './skills/interceptor.ts'
export * from './skills/routes.ts'
export * from './sandbox/paths.ts'
export * from './sandbox/interceptor.ts'
export * from './sandbox/templates.ts'
export * from './sandbox/routes.ts'
export * from './subagent-model/interceptor.ts'
