# Agent Note: DSH 0.4.0-rc.1 升级对齐与兄弟插件设计语言统一

Status: implemented

## Problem

DSH 0.4.0-rc.1 收紧宿主服务契约、工具注册语义与客户端插槽，0.3.0 时代遗留的兼容债务同时暴露：顶层 `inject` 把可选服务混入必选集合；PTC root 下 `tools.getAll()` 仅返回 `run_code`，与之求交的 deny 集合会漏掉全部 MCP 工具；`workspaceRegistry.resolveByPath` 与客户端 `cwd` / 最近工作区兜底会把会话错配到共享目录的其它工作区；`storageDomain` 的 `transport` 宽容 `z.string()`、`detectedTransport` 剥离与 `scripts/migrate-storages.mjs` 仍在；`McpServerView` 的 `string[] | number` 联合与缺 `starting` 语义的刷新状态令前端难判成败；浏览器侧依赖 `dsh-client-ui-primitives`、手绘图标与 `settings.section` 入口，与 `dsh-session-manager`、`dsh-cust-search` 的 32px / 12px 控件标尺和详情页设计语言脱节。

## Decision

**兼容门槛与宿主面**：`engines.dsh` 与 `@deepseek-ai/dsh` peer 同步 `^0.4.0-rc.1`，`@deepseek-ai/cordis` 升至 `~4.3.0`，无兼容垫片。顶层 `inject` 收紧为 13 个核心必选宿主服务，仅 `subagentModelSelection` 保留可选（`ctx.get`）；客户端 `inject` 声明 `remote:models`，跨插件模型目录走 `remote.models.catalog()`。子代理父路由改用官方 `parent.model.current()`；强制路由经 `agent.model.select()`，禁用自选用 `tools.restrict({ deny })`，不再与 `tools.getAll()` 求交以兼容 PTC root。工作区归属仅按 `workspaceRegistry.list()` 的 `sessionIds`，服务端与客户端 `sessionScope` 均删除 `cwd` / 最近工作区兜底。

**契约与存储清理**：`McpServerView` 拆出数值 `toolCount` / `disabledToolCount`（消除 `string[] | number` 联合），`McpProbeResult.status` 用 `McpRefreshStatus` 区分 `starting`（成功态）与错误；重挂载跳过冗余短连接 probe，判定以重建后的官方客户端状态为准。删除旧 `WebServer`、`tools/pre-execute`、`tools/result` 与 `workspaceRegistry.resolveByPath`；`storageDomain` 的 MCP `transport` 收紧为 `z.enum(['stdio', 'streamable-http'])`，删去历史 `detectedTransport` 剥离与 `scripts/migrate-storages.mjs`。保留 `fork-copy` 的 `sessionData.create` 旁路（0.4.0 仍无 `session/forked` 事件）与 MCP SDK 短连接（三页签发现/读取所需）。

**客户端与设计语言**：全量迁至 `.tsx`（`jsx: "react-jsx"`、`allowImportingTsExtensions` + `rewriteRelativeImportExtensions`），移除 `@deepseek-ai/dsh-client-ui-primitives` 依赖，改用自建 `src/client/ui/` 组件与内联 SVG 图标，统一 `.dsh-ss-*` 前缀、100% 宿主 `--dsw-*` token、`PortalProvider`、`ConfirmDialog` 与 `contextMenus.notify` Toast；`useLocaleRuntime` 基于 `useSyncExternalStore` 与宿主 `locale` 快照热切换。全局 MCP 管理迁至 `plugins.row.config`（键 `@local/dsh-session-settings#session-settings`，`view === 'summary'` 返回单行摘要，移除 `settings.section` 与手绘图标），配 `icon.svg`、`dsh.manifestVersion: 1`、`exports["./icon"]` 与 `locale/*.json` 的 `meta.detail`；会话页采用单行紧凑 `HeaderBar`（展示完整 `sessionId`）与 `SessionSidebar` 左侧五域边栏（窄容器退化为单行横向导航）；`conversation.view` 移除废弃 `data-conversation-composer-overlay` 后，基于 0.4.0 官方 `data-conversation-content` / `data-conversation-scroll` / `data-composer-seat` 属性在会话设置页激活时隐藏底部 composer 与其上方停靠状态条并撑满视口高度。`CLIENT_EXTERNALS` 对齐 `0.4.0-rc.1` shell seed；构建闸门移除 `verify-preset`。

## Alternatives considered

- **否决用 `ctx.mcpClientHost.probe()` 整体替换自建 MCP SDK 短连接**：0.4.0 的 `probe()` 只返回 `serverInfo` 与 `toolNames`，不含 `inputSchema` / `description`，也不覆盖 Resources、ResourceTemplates、Prompts 发现与 `readResource` / `getPrompt`；替换会砍掉三页签发现与预览能力，故仅删除重挂载前无人消费的冗余 probe。
- **否决复用 `@deepseek-ai/dsh-client-ui-primitives` 作为组件底座**：用户明确选择与 `dsh-session-manager`、`dsh-cust-search` 一致的零 `ui-primitives` 依赖自建原语路线，以统一 32px / 12px 控件标尺并彻底解耦宿主原语内部演进。
- **否决删除 `fork-copy.ts` 的 `sessionData.create` 旁路**：0.4.0 仍无 `session/forked` 事件且普通 UI fork 的 header 仍省略 `parentSession`，故保留旁路，待宿主提供事件后再删。
- **否决跨大版本升级 TypeScript 7 / ESLint 10 及移除 `settings.section` 后保留双入口**：保持与同目录插件一致的工具链稳定性；只保留 `plugins.bundle.config` 单一入口，避免双处维护与状态漂移。

## Consequences

- 低于 `^0.4.0-rc.1` 的宿主由 `engines.dsh` 直接拒绝，不保留向后兼容约束；历史 `sse` 配置在 `storageDomain.open()` 被拒，需改为 `streamable-http`。
- 客户端样式与组件自持，升级宿主时只需重读 `CLIENT_EXTERNALS` 的 shell seed；`verify-all.mjs` 现跑 9 个闸门，不再校验 preset 镜像。
- 未来观察点：宿主提供 `session/forked` 事件后可移除 `fork-copy` 旁路；`probe()` 若扩展完整发现与读取能力，再评估替换自建短连接。
