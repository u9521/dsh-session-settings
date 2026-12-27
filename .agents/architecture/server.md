# 服务端与宿主生命周期

Covers: src/server/**, cordis.patch.yml

Node 侧为 cordis 插件，按 `mcp/`、`session/`、`skills/`、`subagent-model/` 切分。

## 路由只挂官方鉴权闸门

HTTP 路由经 `ctx.connection.fetch.register` 注册，禁 `webServer.register`（绕过 `/api` Host/Origin fence 与鉴权）。见 [契约与鉴权](../../.agents/notes/implemented/bug-fix/2026-10-01-http-contract-and-auth-fence.md)。

## 持久化走宿主 domain

配置落 `$DSH_HOME/storages/` storage domain，校验与单写链由宿主提供（`defineDomain` 加载期校验），不做文件 IO；MCP `transport` 收紧为 `z.enum(['stdio','streamable-http'])`，非法值在 `open()` 拒绝。见 [storage domain 迁移](../../.agents/notes/implemented/architecture/2026-10-17-storage-domain-migration.md)。

## 宿主兼容是硬门槛

`engines.dsh` 与 `@deepseek-ai/dsh` peer 同步 `^0.4.0-rc.1`，无兼容垫片。顶层 `inject` 收紧为 13 个核心必选服务，仅 `subagentModelSelection` 经 `ctx.get` 可选；缺项即拒载。见 [0.4.0 对齐](../../.agents/notes/implemented/architecture/2026-12-27-dsh-0-4-0-alignment-and-design-language.md)。

## 状态是观测，不是结论

MCP 经 `ctx.mcpClientHost` 挂载（仅 `stdio` / `streamable-http`），只读 `McpConnectionStatusHandle` 而非工具计数。重挂载跳过冗余 probe，用 `McpRefreshStatus` 区分 `starting` 与错误；保留 MCP SDK 短连接供三页签发现/读取。`failed` / `waiting-credentials` / `waiting-authorization` / `closed` 不可用。见 [挂载与状态一致化](../../.agents/notes/implemented/bug-fix/2026-10-01-mcp-mount-state-consistency.md)。

## 子代理自选路由按差异判别

全局默认属 `ctx.subagentModelSelection`；父路由改用 `parent.model.current()`。自选判据为有效路由 ≠ 父路由且 ≠ 宿主默认；强制路由经 `agent.model.select()`，禁用自选用 `tools.restrict({ deny })`，不与 `tools.getAll()` 求交（PTC root 下 `getAll()` 仅 `run_code`）。

## 沙箱加宽走注册，不包装 resolve

额外可写目录经 `ctx.sandboxPolicy.registerWritableRoot()` 随 `agent/created` 装、随 `agent/disposed`/卸载撤，禁包装 `resolve()`；须物理路径，子代理与无会话调用不继承。见 [DSH 0.2.3 对齐](../../.agents/notes/implemented/architecture/2026-11-14-dsh-0-2-3-alignment.md)。

## 发现面只读

资源列举与读取不改可见面；发现可缓存、内容不落盘，能力位与空列表须区分。见 [MCP 资源与提示词面板](../../.agents/notes/implemented/feature/2026-10-02-mcp-resources-and-prompts-panel.md)。

## 工作区归属与 Fork 旁路

工作区归属仅按 `workspaceRegistry.list()` 的 `sessionIds`，无 `resolveByPath` 兜底。`fork-copy` 经 `ctx.inject(['sessionData'])` 只读观测 `sessionData.create` 记 `childId → parentSource.sessionId`，在 `agent/created`（`startup` + `isSeeded` + 非 `subagent`）早于策略拦截器拷贝源显式配置并 `invalidatePolicies()`；0.4.0 仍无 `session/forked` 事件。见 [Fork 自动复制配置](../../.agents/notes/implemented/architecture/2026-12-13-fork-config-copy.md)。
