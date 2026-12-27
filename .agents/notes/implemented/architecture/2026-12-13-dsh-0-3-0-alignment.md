# Agent Note: 对齐 DSH 0.3.0-rc.1（无兼容分支）

Status: implemented

## Problem

DSH 0.3.0-rc.1 引入多项服务端、契约与浏览器侧破坏性变更，使基于 `0.2.2-rc.3` 开发的插件无法直接编译或正常工作：

1. **MCP 装载与传输面重整**：`@deepseek-ai/dsh-mcp-client` 不再通过 `ctx.loader.import()` 与 `connectionStatusOf(fiber)` 暴露，改为 `ctx.mcpClientHost`（`validate` / `mount` / `McpConnectionStatusHandle`）；旧 SSE 传输移除，新增 `waiting-authorization` OAuth 授权等待状态。
2. **工具枚举与全局子代理配置归属转移**：`tools.schemas()` 迁为 `tools.getAll()`；宿主新增官方 `ctx.subagentModelSelection`（及 Plugins → Subagent 设置页）持有全局子代理默认路由与可选列表，若插件仍维护一套可编辑全局配置会产生双源冲突。
3. **浏览器侧模型目录、入口与 React 版本升级**：`remote.session.modelCatalog()` 删去，迁至 `@deepseek-ai/dsh-api-settings-controller` 的 `remote.models.catalog()`，`ModelCatalogFailure` 键名从 `provider` 改为 `id`/`name`；`ui-primitives` 浏览器入口改走 `/client` 子路径；React 升级至 19。

## Decision

**兼容门槛抬至 `>=0.3.0-rc.1`**，同步更新 `engines.dsh`、`peerDependencies`、`@deepseek-ai/cordis`（`~4.2.0`）、`@deepseek-ai/dsh-client-ui-primitives`（`0.3.0-rc.1`）与 `@types/react`（`^19.2.0`），并更新 `tsdown.config.mjs` 的 `CLIENT_EXTERNALS` 与子路径外置规则，不保留任何向后兼容垫片。

**服务端与契约对齐**：
- `McpManager` 彻底删除 `loader.import()`、`connectionStatusOf` 与 SSE 分支，改用 `ctx.mcpClientHost.validate/mount` 与 `McpConnectionStatusHandle`（`current()`/`onChange()`）；存储打开时 `mcpServerRecord.transport` 保留 `z.string()` 以让历史 `sse` 记录在挂载/导入时给出清晰迁移提示，同时清理过期 `detectedTransport`。
- `McpPolicyProjection` 改用 `tools.getAll()`；`SubagentModelInterceptor` 在 `hasExplicitChildModel` 中剔除宿主 `subagentModelSelection.defaultRoute()` 的回填，并在禁用自选时直接使用 `tools.restrict({ deny: ['list_subagent_models'] })`。
- `registerSessionSettingsRoutes` 在 `SettingsSnapshotResponse` 中附带只读 `officialSubagentModelSelection`；`resolveEffectiveSubagentModel` 令未覆盖的 `workspace`/`session` 回落到 `mode: 'global', inherit: true`（由宿主全局配置接管）。

**客户端全量对齐**：
- `src/client/index.ts` 将 `inject` 从 `'remote.session'` 迁为 `'remote.models'`；`settings-controller.ts` 直接调用 `remote.models.catalog()` 并保存 `modelFailures` 与 `officialSubagentModelSelection`。
- 全量 `src/client/` 的 `ui-primitives` 导入统一改为 `@deepseek-ai/dsh-client-ui-primitives/client`，确保构建产物只生成 `require("@deepseek-ai/dsh-client-ui-primitives/client")`。
- 客户端彻底移除 `sse` 传输选项与徽标，仅保留 `stdio` 与 `streamable-http`；`mcpRuntime.ts` 与 `SessionMcpSection.ts` 为 `waiting-authorization`（及 `waiting-credentials`）提供独立告警态呈现。
- `SubagentModelSection` 在 `global` 作用域改为渲染 `officialSubagentModelSelection` 只读卡片（展示 `enabled`、`defaultRoute`、`allowedRoutes`、`invalidSettingsError` 与 `!available` 提示并引导前往 Plugins → Subagent），`workspace` / `session` 保留覆盖编辑，并修正 `allowAgentSelectModel` 文案以准确描述「隐藏 `list_subagent_models` 并强制覆盖路由」。

## Alternatives considered

- **全面迁入官方 `ctx.mcpManager` 舰队**：否决。`ctx.mcpManager` 面向官方全局连接器集合；保留 `ctx.mcpClientHost` 才能继续维持本插件独立的 MCP 配置存储、按作用域/按会话服务器开关与工具粒度控制层。
- **用 `McpClientHost.probe()` 替换自研 `tester/`**：否决。官方 `probe` 仅面向连接/工具探测，不覆盖本插件依赖的 `resources` / `resourceTemplates` / `prompts` 发现以及 `readResource` / `getPrompt` 交互。
- **本次用 `ui-primitives` 全面重写手搓 UI 组件**：否决。本次升级焦点是运行期契约与入口对齐，仅对齐 `/client` 子路径与 React 19 类型，避免大面积重绘现有模态框与表单引入额外回归面。
- **保留 `remote.session.modelCatalog` 或 `loader.import` 探测兜底**：否决。违反本仓库无前向兼容分支约束，兼容下限由 `engines.dsh` 裁决。

## Consequences

- `0.3.0-rc.1` 以下宿主直接被 `engines.dsh` 拒绝加载，不存在半可用状态。
- 全局子代理模型配置收敛到宿主官方页面，插件不再维护平行全局表单；历史 `sse` MCP 配置需用户改为 `streamable-http`。
- `lib/client.js` 通过 `/client` 子路径与 `dsh-client-modules` 解析契约一致，构建与离线类型检查在 React 19 下零报错。
- 后续 `0.4.0-rc.1` 升级已推进本文部分结论，见 [DSH 0.4.0-rc.1 升级对齐与兄弟插件设计语言统一](2026-12-27-dsh-0-4-0-alignment-and-design-language.md)。
