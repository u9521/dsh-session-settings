# Agent Note: 工作区晚到绑定竞态与子代理沙箱归属

Status: implemented

## Problem

三处缺陷同源，都是把工作区归属当成了在 `agent/created` 时已稳定的同步事实：

1. **晚到绑定**：DSH 新建/分叉会话先串行触发 `agent/created`，返回后才调用 `workspace.attachSession(sessionId)`。四个策略域（MCP、Skills、Sandbox、子代理模型）在 `agent/created` 解析工作区，此时 `resolveBySession` 返回 `undefined`，会话被钉死在 global 层；旧 MCP 投影甚至用 `MAX_WORKSPACE_RESOLVE_RETRIES` 轮询重试。
2. **事件早于记录落地**：`WorkspaceEntity.mutate()` 在 `table().update()` 内同步 emit `domain/changed`，但 `dsh-storage-domain` 的写链封装了多层 async/then，`this.record = next` 要等微任务队列排空后才执行。因此监听 `domain/changed` 后在微任务里读 `resolveBySession` 仍是旧成员表。
3. **子代理无工作区**：子代理 `session.id` 从不在 `workspace.sessionIds` 中，只有根会话在；旧 `resolveWorkspaceForSession` 用 `list().find(sessionIds.includes(sessionId))`，子代理因此拿不到工作区级沙箱白名单，也拿不到工作区级 MCP/Skills/子代理模型策略。此外「通用」导航项的蓝点按 `copyConfigOnFork` 在 `active`/`neutral` 间切换，默认开启时视觉上一直闪烁。

## Decision

- **同步解析**：`resolveWorkspaceForSession(ctx, sessionId)` 改为同步函数，直接调用 DSH 0.4.0 官方 `ctx.workspaceRegistry.resolveBySession(sessionId)?.id`，外层 `try/catch` 返回 `undefined`；全仓调用点去掉 `await`。
- **根会话归属**：新增 `resolveRootSessionId(ctx, session)`：`session.header.origin === 'subagent'` 且有 `parentSession` 时沿 `ctx.sessions.get` 向上走到非 subagent 根会话，否则返回 `session.id`。`resolveAgentSessionId` 在有 `ctx` 时复用它，无 `ctx` 保持返回直接 `parentSession`。Sandbox 以 `(session.id, 根会话解析出的 workspaceId)` 调 `resolveEffectiveSandbox`：session 级白名单按精确 `session.id` 隔离，子代理不继承父会话临时目录；工作区级与全局经根会话归属继承。
- **事件驱动重同步**：`src/server/index.ts` 监听 `domain/changed`，仅处理 `domain === 'workspace' && table === 'workspaces'`，用 `setImmediate` 合并同一轮多次写入后调 `policyBus.invalidate()`；卸载时 `clearImmediate` 清理待执行回调。四域投影随之重算。
- **删除旧绕过**：MCP 投影删除 `policyWorkspace`、`workspaceRetries`、`MAX_WORKSPACE_RESOLVE_RETRIES` 与 `retryWorkspaceResolution`，`policyFor` 缓存未命中时同步解析并缓存，`notifyPolicyChanged` 清空缓存后重绘全部存活 Agent。
- **子代理模型投影订阅总线**：`registerSubagentModelInterceptor` 返回 `{ notifyPolicyChanged() }`，维护 `Map<Agent, disposer | undefined>`；`syncRestriction` 按当前 `configFor(agent)` 幂等安装/解除 `agent.ctx.get('tools')?.restrict({ deny: ['list_subagent_models'] })`；`agent/created` 登记并应用强制路由，`agent/disposed` 释放，启动时补登记 `ctx.sessions.list()` 中已有活 Agent，卸载时释放全部。
- **UI**：删除 `src/client/session/index.tsx` 中 `general` 导航项的 `dot` 及未使用的 `effectiveGeneral`。

## Alternatives considered

- **恢复 `resolveByPath` 兜底**：否决。多个工作区可共享同一主目录，路径无法唯一确定归属；`sessionIds` 成员关系是唯一链接，且宿主已提供同步 `resolveBySession`。
- **用 `queueMicrotask` 代替 `setImmediate`**：否决。`domain/changed` 早于 `this.record = next`，微任务会在 `dsh-storage-domain` 的 async 写链落地前执行，读到的仍是旧记录；`setImmediate` 在微任务队列排空后运行，并天然合并同一轮多次变更。
- **让子代理继承父会话级临时沙箱目录**：否决。违反 `server.md` 的隔离不变量（session 级授权按精确 Session 对象归属）；子代理只应继承工作区级与全局配置。
- **保留 MCP 工作区重试/缓存**：否决。同步解析加 `domain/changed` 失效已覆盖晚到绑定，轮询是多余状态且会把策略钉在旧层。

## Consequences

- 工作区晚到绑定后，四域策略在下一个 immediate tick 内收敛，无需重启或重新打开会话。
- 子代理获得工作区级与全局沙箱白名单，但不继承父会话临时添加的目录；无会话调用仍不继承。
- MCP/Skills/Sandbox/子代理模型的解析路径全部同步，删除异步重试与缓存绕过；子代理模型限制可随设置中途装/撤。
- 监听 `domain/changed` 的成本被 `setImmediate` 合并为每轮至多一次失效，插件卸载时清理待执行回调。
- 「通用」导航不再显示蓝点，`copyConfigOnFork` 默认开启不再造成视觉闪烁。
