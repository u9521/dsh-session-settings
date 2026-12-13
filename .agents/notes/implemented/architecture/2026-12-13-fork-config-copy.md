# Agent Note: Fork 会话自动复制配置（三层开关与只读旁路观测）

Status: implemented

## Problem

用户在 DSH 中对已有会话执行普通 Fork（含旁路对话 `side` 与回溯 `rewind`）时，新会话拥有独立的 `sessionId`，此前不会携带源会话在 `session-settings` 中的显式配置（子代理模型、MCP 服务器与工具禁用、技能、额外可写目录等），导致用户需要在每个分叉会话上重新配置一遍。

同时宿主契约存在两处客观限制：
1. 普通 UI Fork（`dsh-api-session-controller`）调用 `source.data.fork(childId, { at, meta })` 时故意省略 `SessionHeader.parentSession`，只在传给 `sessionData.create` 的 `options.parentSource.sessionId` 中携带源会话 ID。
2. 宿主目前未广播独立的 `session/forked` 事件，插件无法仅凭 `agent/created` 的 `SessionHeader` 得知普通 Fork 的源会话 ID。

## Decision

1. **正交五域与三层开关**：在 `SessionSettingsConfig` 中引入 `general: GeneralSettingsConfig`（`mode` 与 `copyConfigOnFork`），与既有四域保持正交；`DEFAULT_GLOBAL_SETTINGS.general` 默认开启 `{ copyConfigOnFork: true }`，经 `resolveEffectiveGeneral` 按 `session → workspace → global` 三层继承解析，`isSessionCustomized` 仅在 `general?.mode === 'custom'` 时判为已自定义（兼容历史缺省字段）。
2. **只读旁路观测 `sessionData.create`**：在 [`src/server/session/fork-copy.ts`](../../../../src/server/session/fork-copy.ts) 中通过 `ctx.inject(['sessionData'], ...)` 挂载 `effect`，以轻量 wrapper 只读观测 `sessionData.create` 的 `options?.parentSource?.sessionId` 与目标 `childId`，写入有界 TTL Map（上限 256 条、TTL 5 分钟）；wrapper 不改写任何参数、返回值或异常，失败时清理对应条目，卸载时仅在引用仍为本 wrapper 时还原自有属性或 `delete` 以恢复原型继承。未来若宿主在 `SessionHeader` 暴露普通 Fork 源或提供 `session/forked` 事件，可直接删除该 wrapper，仅保留事件读取路径（见 [`host-packages.md`](../../../skills/upgrade-dsh/references/host-packages.md)）。
3. **在策略初始化前借 `agent/created` 防重落地**：在 [`src/server/index.ts`](../../../../src/server/index.ts) 中先于 MCP / Skills / Sandbox / SubagentModel 的拦截器注册 `registerForkConfigCopy`。仅当 `payload.source === 'startup'`、`header.isSeeded === true` 且 `header.origin !== 'subagent'` 时触发（`resume` / `clear` / `compaction` 与子代理分叉均跳过，防止重入覆盖用户后续修改）；消费 `header.parentSession ?? consumePendingForkSource(childId)`，以**源会话**的 `resolveEffectiveGeneralForSession` 决定是否复制；若源会话存在显式 `store.sessions[sourceId]`，则 `structuredClone` 并经 `normalizeSessionSettings` 写入 `store.sessions[childId]`、持久化并调用 `invalidatePolicies()`。整个回调异常受控记录 `ctx.logger.warn`，不阻断宿主 Fork 流程。

## Alternatives considered

- **直接要求宿主修改 `SessionHeader.parentSession` 或新增事件**：否决。本插件是独立维护的外挂插件，不能以改动宿主核心包作为本需求前置条件；待宿主未来提供官方通道后，通过 `upgrade-dsh` 替换即可。
- **在 `sessionData.create` 返回阶段直接拷贝配置**：否决。此时会话尚未完成 `createFromData` 登记，且需要同步处理回滚；延后到 `agent/created`（`source === 'startup'`）既能复用串行初始化时序，又能天然排除 `resume`。
- **把工作区继承结果物化写入子会话自定义条目**：否决。若源会话本身继承工作区/全局默认（`store.sessions[sourceId]` 不存在），保持子会话同样继承能延续后续上级配置联动，避免制造不必要的 `custom` 副本。

## Consequences

- 普通 Fork、`side` 与 `rewind` 会话在源会话启用 `copyConfigOnFork`（默认开启）时自动继承其显式配置，且在首个请求与各策略投影初始化前生效；`subagent_fork` 仍按 `resolveAgentSessionId` 动态继承而不产生冗余会话条目。
- 新增对宿主 `ctx.sessionData.create` 的只读旁路观测面（已在宿主清单登记），升级宿主时若 `SessionDataService.create` 签名变化需同步核对。
- UI 新增「通用」导航与 `GeneralSection`，三层开关与现有四个配置域共用同一来源阶梯与持久化机制（不升级 storage domain 版本号，零迁移成本）。
