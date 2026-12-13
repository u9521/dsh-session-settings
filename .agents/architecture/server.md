# 服务端与宿主生命周期

Covers: src/server/**, cordis.patch.yml

Node 侧是 ordinary cordis 插件，按 `mcp/`、`session/`、`skills/`、`subagent-model/` 四域切分。

## 路由只挂官方鉴权闸门

`src/server/**` 的 HTTP 路由一律经 `ctx.connection.fetch.register` 注册，不得用 `webServer.register`：后者绕过官方 `/api` 的 Host/Origin fence 与浏览器鉴权。

理由见 [HTTP 接口契约与官方鉴权闸门](../../.agents/notes/implemented/bug-fix/2026-10-01-http-contract-and-auth-fence.md)。

## 持久化走宿主 domain

配置落在 `$DSH_HOME/storages/` 的 storage domain 上，校验、版本、单写链由宿主提供（`defineDomain` 在模块加载期校验声明）。插件不做文件 IO，不写兼容读取——历史 MCP 记录的 `transport` 仅保留 `z.string()` 以报错提示迁移。

理由见 [迁到 storage domain](../../.agents/notes/implemented/architecture/2026-10-17-storage-domain-migration.md)。

## 宿主兼容是硬门槛

`engines.dsh` 与 `peerDependencies["@deepseek-ai/dsh"]` 同写一个区间：宿主优先读 `engines.dsh`，包管理器只认 peer。不写兼容垫片——不兼容时由宿主拒绝加载。

理由见 [DSH 0.3.0-rc.1 对齐](../../.agents/notes/implemented/architecture/2026-12-13-dsh-0-3-0-alignment.md)。

## 状态是观测，不是结论

MCP 经 `ctx.mcpClientHost` 挂载（仅 `stdio` 与 `streamable-http`）；连接态只读实例 `ready` 返回的 `McpConnectionStatusHandle`（`current()`/`onChange()`），不从工具计数推断。`connecting`/`reconnecting` 不算故障；`failed`、`waiting-credentials`、`waiting-authorization`、`closed` 与激活失败呈现为不可用。

理由见 [挂载判定与状态呈现的一致化](../../.agents/notes/implemented/bug-fix/2026-10-01-mcp-mount-state-consistency.md)。

## 子代理自选路由按差异判别

全局默认路由与可选列表由宿主 `ctx.subagentModelSelection` 持有；本插件仅做工作区与会话覆盖。`agent.options` 含父代理路由且宿主会回填全局默认，自选判据为有效路由 ≠ 父路由且 ≠ 宿主默认；强制路由经 `agent.model.select()` 记录，禁用自选时 `tools.restrict({ deny: ['list_subagent_models'] })`。

## 沙箱加宽走注册，不包装 resolve

额外可写目录按 Session 经 `ctx.sandboxPolicy.registerWritableRoot()` 注册，随 `agent/created` 装、随 `agent/disposed` 与卸载撤。`resolve()` 由宿主折入注册，不得包装它或改 `confine()` argv。授予必须是物理路径，子代理与无会话调用不继承。

理由见 [DSH 0.2.3 对齐](../../.agents/notes/implemented/architecture/2026-11-14-dsh-0-2-3-alignment.md)。

## 发现面只读

资源列举与读取永不改变模型可见面；发现类可缓存，内容类不可持久化。能力位与空列表须区分。

理由见 [MCP 资源与提示词面板](../../.agents/notes/implemented/feature/2026-10-02-mcp-resources-and-prompts-panel.md)。
