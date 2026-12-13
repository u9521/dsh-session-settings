# 浏览器侧与呈现

Covers: src/client/**

`src/client/**` 是 client-plugin：闭包交给 `window.__ModuleLoader__`，平台模块经注入的 `require` 解析，其余全部内联。改这个目录之前读本页。

## 客户端纯净

不得值导入非平台的 `@deepseek-ai/*` 模块。平台包（如 `@deepseek-ai/dsh-client-ui-primitives/client`）通过 `/client` 子路径导入浏览器入口，打包保持为 `require(...)` 调用，运行时由 `dsh-client-modules` 的 `stripClientSuffix` 解析到平台模块表。`tsdown.config.mjs` 的 purity gate 只放行 `CLIENT_EXTERNALS` 及其子路径，其余抛错终止构建；类型导入被擦除，不触发该门。

`CLIENT_EXTERNALS` 保持与宿主平台种子逐字一致（宁多勿少），以免升级宿主时误伤合法平台行。跨插件协作走 cordis 服务（`remote.models.catalog()` 等，经 `inject` 声明 `'remote.models'`），不走值 import。

理由见 [自包含构建流水线](../../.agents/notes/implemented/architecture/2026-09-26-self-contained-build-pipeline.md)。

## 插槽优先，DOM 装饰是补充

能通过 `slots` 注册的一律走插槽；仅 shell 未开放插槽处才做 DOM 操作，并随 `ctx.effect` 清理。DOM 装饰不得替换宿主节点，只在其旁附加。

理由见 [hero chip 改走官方座位](../../.agents/notes/implemented/architecture/2026-10-17-hero-chip-slot.md)。

## 呈现跟随观测

界面上的挂载状态、工具计数与全局子代理配置都是宿主观测的投影，不能渲染成插件私有的平行真值：`waiting-authorization` 与 `waiting-credentials` 呈现为可操作告警态；`SubagentModelSection` 在 `global` 作用域仅只读镜像 `officialSubagentModelSelection`，引导用户前往官方 Plugins → Subagent 修改。

理由见 [挂载判定与状态呈现的一致化](../../.agents/notes/implemented/bug-fix/2026-10-01-mcp-mount-state-consistency.md) 与 [DSH 0.3.0-rc.1 对齐](../../.agents/notes/implemented/architecture/2026-12-13-dsh-0-3-0-alignment.md)。

## 五域一致呈现

`NavigationSidebar` 在三作用域均暴露 `general`（`GeneralSection`）等五域；所有三层域共享来源 Tab（`sourceModeFor` / `isSourceReadonly`）与 `dsh-mcp-switch-card` 风格，只读继承态禁用交互并提示生效来源（工作区 / 全局）。
