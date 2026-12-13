# 宿主包与占用面清单

本插件在运行期消费的宿主面。升级时按此表逐项核对：**表里每一项都是"必须仍然存在且语义未变"的契约**，多出来的通常是新增通道（值得采用），少一个就是破坏性变更。

## 直接 import 的宿主包

| 包 | 用途 | 变更风险 |
| :--- | :--- | :--- |
| `@deepseek-ai/cordis` | `Context`、`Fiber`、插件生命周期（`~4.2.0`） | 结构性变更会让两半都编译失败 |
| `@deepseek-ai/dsh-client-ui-primitives/client` | 图标与基础组件（19 个图标，`0.3.0-rc.1`） | **版本必须跟 shell 的实际 seed 走**，见 [构建与发布](../../../architecture/build.md) |

两者都是 devDependencies：产物不依赖它们，运行时由宿主提供。

## 运行期取用的 cordis 服务

| 服务 | 成员 | 用途 |
| :--- | :--- | :--- |
| `connection` | `fetch.register` | 所有 HTTP 路由；带 Host/Origin 与鉴权闸门 |
| `mcpClientHost` | `validate`、`mount` | 挂载官方 MCP 客户端，返回 `McpServerInstance` 与 `McpConnectionStatusHandle` |
| `storageDomain` | 领域打开与 schema 校验 | `$DSH_HOME/storages` 下的持久化 |
| `sandboxPolicy` | `registerWritableRoot`、`overrideOf`、`defaultMode` | 会话额外可写目录 + 当前模式 |
| `subagentModelSelection` | `allowedRoutes`、`defaultRoute` | 只读官方全局子代理配置快照与默认路由比对 |
| `systemPrompt` | `context`、`getContextOrder`、`section` | 追加运行期上下文条目与按名阴影 MCP 段 |
| `tools` | `getAll`、`restrict`、`guard` | 工具枚举、可见性限制与调用闸门 |
| `skills` | `register`、`get`、`list`、`snapshot` | 按会话启停技能 |
| `agents` | `get` | 从会话 id 取活 Agent |
| `agentPresets` | `acquireScope`、`serviceFor` | 读预设作用域内的技能注册表 |
| `sessions` | `list`、`get` | 枚举活会话以重装授权 |
| `sessionData` | `create`（只读旁路观测） | 记录普通 fork 的 `parentSource.sessionId` 供 `agent/created` 自动复制配置 |
| `sessionPersistence` | `stat` | 会话体积与持久化状态 |
| `workspaceRegistry` | `list`、`resolveByPath` | 设置阶梯的 workspace 层 |
| `locale` | `register`、`bind` | 中英文文案 |
| `slots` | `register`、`inject` | 浏览器侧插槽 |
| `remote` | `models.catalog()` | 客户端模型目录（需注入 `remote.models`） |

## 监听的事件

`agent/created`（装授权与子代理路由）、`agent/disposed`（撤授权）、`agent/pre-step`（重录强制路由）、`tools/change`（重算 MCP 投影）、`system-prompt/assemble`（冷启动 MCP 挂载）。

## 怎么核对新增/变化

升级文档只讲**破坏**，从不讲**新增**。要发现新增通道，需比对两侧的类型声明：

```sh
# 1. 取当前已安装版本，作为对照基线
npm pack @deepseek-ai/dsh-mcp-client@<old> @deepseek-ai/dsh-sandbox@<old> --pack-destination /tmp/old

# 2. 解包后 diff 类型声明
diff <(tar -xzOf /tmp/old/*.tgz package/lib/types/index.d.ts) \
     "$DSH_INSTALL_DIR/node_modules/@deepseek-ai/dsh-sandbox/lib/types/index.d.ts"
```

只在本插件已经能用、但"应该有更直接做法"时才做这一步；纯破坏性变更读升级文档即可。
