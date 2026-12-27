# 浏览器侧与呈现

Covers: src/client/**

`src/client/**` 是 client-plugin：闭包交给 `window.__ModuleLoader__`，平台模块经注入的 `require` 解析，其余全部内联。组件已迁至 `.tsx`（`react-jsx`），改这个目录之前读本页。

## 客户端纯净与自建 UI

不得值导入非平台的 `@deepseek-ai/*` 模块；**不依赖 `@deepseek-ai/dsh-client-ui-primitives`**，改用自建 `src/client/ui/` 与内联 SVG 图标，单一 `.dsh-ss-*` 前缀、100% 宿主 `--dsw-*` token，含 `PortalProvider`、`ConfirmDialog` 与 Toast（`contextMenus.notify`）。`tsdown.config.mjs` 的 purity gate 只放行 `CLIENT_EXTERNALS` 及其子路径，其余抛错终止构建；类型导入被擦除，不触发该门。

`CLIENT_EXTERNALS` 保持与 0.4.0-rc.1 宿主平台种子逐字一致。跨插件协作走 cordis 服务（`remote.models.catalog()` 等，经 `inject` 声明 `'remote:models'`），不走值 import；`useLocaleRuntime` 基于 `useSyncExternalStore` 热切换（宿主 `locale` 提供 `getLocale()` / `getSnapshot()`）。理由见 [自包含构建流水线](../../.agents/notes/implemented/architecture/2026-09-26-self-contained-build-pipeline.md)。

## 插槽优先，DOM 装饰是补充

能通过 `slots` 注册的一律走插槽；仅 shell 未开放插槽处才做 DOM 操作，并随 `ctx.effect` 清理。全局 MCP 管理注册在 `plugins.row.config`（键 `@local/dsh-session-settings#session-settings`，配 `icon.svg` 与双语 `meta.detail`），移除 `settings.section` 与手绘图标；`conversation.view` 移除 `data-conversation-composer-overlay`，按 0.4.0 官方 `data-conversation-content`/`data-conversation-scroll`/`data-composer-seat` 属性在会话设置页隐藏 composer 与上方停靠状态条并撑满高度。理由见 [hero chip 改走官方座位](../../.agents/notes/implemented/architecture/2026-10-17-hero-chip-slot.md)。

## 呈现跟随观测

界面上的挂载状态、工具计数与全局子代理配置都是宿主观测的投影，不能渲染成插件私有的平行真值：`waiting-authorization` 与 `waiting-credentials` 呈现为可操作告警态；`SubagentModelSection` 在 `global` 作用域仅只读镜像 `officialSubagentModelSelection`，引导用户前往官方 Plugins → Subagent 修改。理由见 [挂载判定与状态呈现的一致化](../../.agents/notes/implemented/bug-fix/2026-10-01-mcp-mount-state-consistency.md) 与 [0.4.0 对齐](../../.agents/notes/implemented/architecture/2026-12-27-dsh-0-4-0-alignment-and-design-language.md)。

## 五域一致呈现

`HeaderBar` 单行紧凑展示标题、完整 `sessionId` 复制 chip、工作区 chip 与作用域切换；`SessionSidebar` 左侧边栏在三作用域均暴露五域（窄容器退化为单行横向导航，底部承接作用域禁用提示），配紧凑列表、脏态保存条与弹窗编辑；只读继承态禁用交互并提示生效来源。`sessionScope` 仅按 `sessionIds` 匹配工作区，删除 `cwd` 与最近工作区兜底。
