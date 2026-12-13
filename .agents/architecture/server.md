# 服务端与宿主生命周期

Covers: src/server/**, cordis.patch.yml

Node 侧是 ordinary cordis 插件，按 `mcp/`、`session/`、`skills/`、`subagent-model/` 切分。

## 路由只挂官方鉴权闸门

HTTP 路由一律经 `ctx.connection.fetch.register` 注册，禁 `webServer.register`（会绕过 `/api` Host/Origin fence 与浏览器鉴权）。见 [HTTP 接口契约与官方鉴权闸门](../../.agents/notes/implemented/bug-fix/2026-10-01-http-contract-and-auth-fence.md)。

## 持久化走宿主 domain

配置落 `$DSH_HOME/storages/` 的 storage domain，校验与单写链由宿主提供（`defineDomain` 加载期校验）。不做文件 IO；MCP `transport` 留 `z.string()` 提示迁移，`settingsRecord` 增量容纳 `general`。见 [迁到 storage domain](../../.agents/notes/implemented/architecture/2026-10-17-storage-domain-migration.md)。

## 宿主兼容是硬门槛

`engines.dsh` 与 `peerDependencies["@deepseek-ai/dsh"]` 写同一区间，不写兼容垫片，不兼容由宿主拒绝加载。见 [DSH 0.3.0-rc.1 对齐](../../.agents/notes/implemented/architecture/2026-12-13-dsh-0-3-0-alignment.md)。

## 状态是观测，不是结论

MCP 经 `ctx.mcpClientHost` 挂载（仅 `stdio` / `streamable-http`）；只读 `McpConnectionStatusHandle`，不从工具计数推断。`failed` / `waiting-credentials` / `waiting-authorization` / `closed` 与激活失败视为不可用。见 [挂载判定与状态呈现的一致化](../../.agents/notes/implemented/bug-fix/2026-10-01-mcp-mount-state-consistency.md)。

## 子代理自选路由按差异判别

全局默认路由与可选列表属 `ctx.subagentModelSelection`，本插件只做工作区与会话覆盖。自选判据为有效路由 ≠ 父路由且 ≠ 宿主默认；强制路由经 `agent.model.select()`，禁用自选时 `tools.restrict({ deny: ['list_subagent_models'] })`。

## 沙箱加宽走注册，不包装 resolve

额外可写目录经 `ctx.sandboxPolicy.registerWritableRoot()` 随 `agent/created` 装、随 `agent/disposed` 与卸载撤，禁包装 `resolve()`。授予须物理路径，子代理与无会话调用不继承。见 [DSH 0.2.3 对齐](../../.agents/notes/implemented/architecture/2026-11-14-dsh-0-2-3-alignment.md)。

## 发现面只读

资源列举与读取不改变可见面；发现可缓存、内容不落盘，能力位与空列表须区分。见 [MCP 资源与提示词面板](../../.agents/notes/implemented/feature/2026-10-02-mcp-resources-and-prompts-panel.md)。

## Fork 自动复制旁路观测

`fork-copy` 经 `ctx.inject(['sessionData'])` 只读旁路观测 `sessionData.create` 记录 `childId → parentSource.sessionId`，早于策略拦截器监听 `agent/created`（`startup` + `isSeeded` + 非 `subagent`）拷贝源显式配置后 `invalidatePolicies()`。见 [Fork 自动复制配置](../../.agents/notes/implemented/architecture/2026-12-13-fork-config-copy.md)。
