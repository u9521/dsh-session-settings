# 服务端与宿主生命周期

Covers: src/server/**, cordis.patch.yml

Node 侧 cordis 插件，按 `mcp/`、`session/`、`skills/`、`subagent-model/` 切分。

## 路由只挂鉴权闸门

路由经 `ctx.connection.fetch.register` 注册，禁 `webServer.register`（绕过 `/api` Host/Origin fence 与鉴权）。见 [契约与鉴权](../../.agents/notes/implemented/bug-fix/2026-10-01-http-contract-and-auth-fence.md)。

## 持久化走宿主 domain

配置落 `$DSH_HOME/storages/` storage domain，校验与单写链由宿主提供，不做文件 IO；MCP `transport` 收紧为 `z.enum(['stdio','streamable-http'])`，非法值在 `open()` 拒绝。见 [storage domain 迁移](../../.agents/notes/implemented/architecture/2026-10-17-storage-domain-migration.md)。

## 宿主兼容是硬门槛

`engines.dsh` 与 peer 同步 `^0.4.0-rc.1`，无兼容垫片。`inject` 收紧为 13 个必选服务，仅 `subagentModelSelection` 经 `ctx.get` 可选；缺项即拒载。见 [0.4.0 对齐](../../.agents/notes/implemented/architecture/2026-12-27-dsh-0-4-0-alignment-and-design-language.md)。

## 状态是观测，不是结论

MCP 经 `ctx.mcpClientHost` 挂载，只读 `McpConnectionStatusHandle` 而非工具计数。重挂载跳过 probe，用 `McpRefreshStatus` 区分 `starting` 与错误；短连接供发现/读取。`failed` / `waiting-credentials` / `waiting-authorization` / `closed` 不可用。见 [挂载与状态一致化](../../.agents/notes/implemented/bug-fix/2026-10-01-mcp-mount-state-consistency.md)。

## 子代理路由按差异判别

全局默认属 `ctx.subagentModelSelection`，父路由用 `parent.model.current()`。自选判据为有效路由 ≠ 父路由且 ≠ 宿主默认；强制路由经 `agent.model.select()`，禁用自选用 `tools.restrict({ deny })`，不与 `tools.getAll()` 求交（PTC root 下仅 `run_code`）。限制经 `policyBus` 重同步，晚到绑定或切换均装/撤。

## 沙箱加宽走注册

可写目录经 `ctx.sandboxPolicy.registerWritableRoot()` 随 `agent/created` 装、随 `agent/disposed`/卸载撤，禁包装 `resolve()`；须物理路径。session 级白名单按 `session.id` 隔离，子代理不继承父会话临时目录；工作区级与全局经根会话归属继承，无会话不继承。见 [DSH 0.2.3 对齐](../../.agents/notes/implemented/architecture/2026-11-14-dsh-0-2-3-alignment.md)。

## 发现面只读

列举与读取不改可见面；发现可缓存、内容不落盘，能力位与空列表须区分。见 [MCP 资源与提示词面板](../../.agents/notes/implemented/feature/2026-10-02-mcp-resources-and-prompts-panel.md)。

## 工作区归属与 Fork 旁路

工作区归属同步走 `workspaceRegistry.resolveBySession()`，无 `resolveByPath` 兜底；子代理沿 `parentSession` 链回溯根会话解析。`domain/changed`（`workspace`/`workspaces`）经 `setImmediate` 合并去抖触发 `policyBus.invalidate()`，重同步四域投影。`fork-copy` 只读观测 `sessionData.create`，在 `agent/created` 拷贝源显式配置并 `invalidatePolicies()`；见 [Fork 复制](../../.agents/notes/implemented/architecture/2026-12-13-fork-config-copy.md) 与 [工作区绑定竞态](../../.agents/notes/implemented/bug-fix/2026-12-29-workspace-attach-race-and-subagent-sandbox.md)。
