window.__ModuleLoader__.load({
	id: "@local/dsh-session-settings",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let react_dom = require("react-dom");
		//#region src/client/locales/zh.ts
		const zh = {
			sessionSettings: {
				title: "会话设置",
				titles: {
					session: "会话设置",
					workspace: "工作区设置",
					global: "全局设置"
				},
				heroChipHint: "配置此会话的子代理模型、MCP服务器与技能",
				idCopied: "已复制",
				nav: {
					generalTitle: "通用",
					modelTitle: "子代理模型",
					mcpTitle: "MCP 服务器",
					skillsTitle: "技能",
					sandboxTitle: "沙箱目录"
				},
				general: {
					title: "通用设置",
					subtitle: "配置会话生命周期与默认继承行为。",
					copyConfigOnFork: {
						title: "Fork 时自动复制配置",
						desc: "默认开启。当会话被 Fork（含旁路分支与回溯分叉，不含子代理分叉）时，自动将源会话的显式配置（子代理模型、MCP、技能、额外可写目录及通用设置）深拷贝到新会话。"
					}
				},
				section: {
					modelTitle: "子代理模型",
					modelDesc: "此会话执行子代理（Subagent、Subagent Fork、Workflow 等）时所使用的模型与思考等级。",
					behaviorControlTitle: "子代理调用与路由控制",
					behaviorControlDesc: "控制主 Agent 为子代理选择模型的权限，以及分叉子代理（Fork）的模型继承行为。",
					mcpTitle: "MCP 服务器",
					mcpDesc: "管理当前会话可调用的 Model Context Protocol (MCP) 服务器。",
					skillsTitle: "技能 (Skills)",
					skillsDesc: "管理当前会话可调用的技能（Skills），包括内置、用户定义和项目专属技能。"
				},
				switch: {
					allowAgentSelectModel: {
						title: "允许 Agent 选择子代理模型",
						desc: "覆盖官方的「允许智能体为子智能体选择模型」选项。开启时 Agent 可自主选择模型并使用 list_subagent_models；关闭时使用强制模式，隐藏 list_subagent_models 并强制用配置路由覆盖子代理模型。",
						summaryAuto: "Agent自选: 开启",
						summaryForced: "Agent自选: 关闭(强制模式)"
					},
					overrideForkModel: {
						title: "替换 subagent fork 的模型",
						desc: "默认关闭。DSH 原生禁止基于分叉的子代理（subagent_fork）更换模型，以保证历史会话能够完整复用 KV 缓存。开启此选项后将允许强制替换 fork 子代理的模型，但会导致父会话历史的 KV 缓存失效，引起全量 Prompt 重新计算。",
						summaryEnabled: "替换Fork模型"
					},
					specifySubagentModel: {
						title: "指定子代理模型",
						desc: "开启后可单独指定子代理的执行模型与思考等级；关闭时默认跟随当前父会话的模型。"
					}
				},
				scope: {
					sessionCustom: "已为此会话单独配置",
					sessionDefault: "跟随全局默认设置",
					sessionWorkspace: "跟随工作区默认设置",
					workspaceLabel: "工作区"
				},
				badge: {
					inherit: "继承",
					custom: "自定义"
				},
				officialSubagent: {
					title: "官方全局子智能体配置",
					desc: "全局子智能体默认模型与可选列表由 DSH 官方配置持有；工作区与会话作用域仍可在此覆盖。",
					unavailable: "宿主 subagentModelSelection 服务当前未启用。",
					invalidSettings: "官方配置无效：",
					selectionEnabled: "允许智能体选择模型",
					enabledOn: "已启用",
					enabledOff: "已禁用",
					defaultRoute: "默认子智能体模型",
					defaultRouteInherit: "跟随父智能体",
					allowedRoutes: "允许选择的模型",
					allowedRoutesCount: "{count} 项",
					noAllowedRoutes: "未配置",
					manageHint: "如需修改全局子智能体默认模型，请前往「设置 -> 插件 -> 子智能体（Plugins -> Subagent）」。",
					catalogFailuresTitle: "部分模型提供方加载失败："
				},
				preview: {
					effectiveModelTitle: "生效配置预览",
					fromWorkspace: "来自工作区默认",
					fromGlobal: "来自全局默认"
				},
				status: {
					default: "默认",
					inherit: "继承",
					custom: "自定义",
					workspace: "工作区",
					none: "未启用",
					on: "开启",
					off: "关闭"
				},
				scopeTabs: {
					session: "会话",
					workspace: "工作区",
					global: "全局",
					noWorkspace: "未关联工作区",
					sessionDisabledHint: "尚未创建会话：打开或新建一个会话后，即可按会话单独配置",
					workspaceDisabledHint: "未关联工作区：当前页面无法确定工作区，暂不能编辑工作区默认"
				},
				sourceTabs: {
					label: "配置来源：",
					workspace: "工作区默认",
					global: "全局默认",
					custom: "会话自定义",
					workspaceCustom: "工作区自定义",
					readonlyViewOnly: "只读查看"
				},
				mode: {
					workspace: {
						title: "使用工作区默认配置",
						desc: "继承当前工作区统一设定的子代理执行模型。"
					},
					default: {
						title: "使用全局默认配置",
						desc: "此会话不进行独立配置，直接继承全局默认规则。"
					},
					inherit: {
						title: "跟随当前父会话模型",
						desc: "子代理继承当前会话所选用的模型与思考等级。"
					},
					custom: {
						title: "指定此会话的子代理模型",
						desc: "为此会话单独指定专属的模型。"
					},
					workspaceCustom: {
						title: "为此工作区单独配置",
						desc: "为此工作区设定专属的默认子代理模型。"
					},
					globalCustom: {
						title: "指定全局默认模型",
						desc: "统一指定所有会话默认使用的子代理模型。"
					}
				},
				mcpMode: {
					workspace: {
						title: "使用工作区默认规则",
						badgeCustom: "工作区: {count} 个启用",
						badgeInherit: "继承全局",
						desc: "使用当前工作区统一设定的 MCP 服务器与工具状态。"
					},
					default: {
						title: "使用全局默认规则",
						badge: "{count} 个服务器",
						desc: "使用全局设置中已勾选的 MCP 服务器。"
					},
					custom: {
						title: "为此会话自定义",
						desc: "仅在当前会话中启用以下 MCP 服务器。"
					}
				},
				skillsMode: {
					workspace: {
						title: "使用工作区默认规则",
						badgeCustom: "工作区: {count} 个禁用",
						badgeInherit: "继承全局",
						desc: "使用当前工作区统一设定的技能启用/禁用配置。"
					},
					default: {
						title: "使用全局默认规则",
						badge: "{count} 个禁用",
						desc: "使用全局设置中定义的技能启用/禁用配置。"
					},
					custom: {
						title: "为此会话自定义",
						desc: "为当前会话单独配置启用的技能列表。"
					}
				},
				skills: {
					empty: "当前工作区未发现任何可用技能。可在项目根目录或 ~/.dsh/skills 中添加。",
					noMatch: "未找到匹配的技能。",
					policyFailuresTitle: "以下技能的调用权限未能生效：",
					searchPlaceholder: "搜索技能名称或描述...",
					refresh: "刷新",
					refreshing: "正在获取技能列表...",
					modelInvocableTitle: "模型调用",
					modelInvocableDesc: "允许模型通过 skill 工具按需加载该技能并在提示词目录中展示",
					userInvocableTitle: "用户快捷调用",
					userInvocableDesc: "允许用户在对话输入框中通过 /技能名 快捷注入完整技能指令",
					runtimeNotice: "此技能由当前会话的预设或运行时提供，仅在当前会话生效，不可设为全局默认。",
					noInstructions: "（暂无详细指令内容）",
					rulesSectionTitle: "调用权限管控",
					instructionsSectionTitle: "指令与规则",
					modalDoneBtn: "完成",
					modalCancelBtn: "取消",
					modalSaveBtn: "保存",
					modalSavingBtn: "保存中...",
					sourceProject: "项目技能",
					sourceUser: "用户技能",
					sourceBundled: "内置技能",
					sourceRuntime: "运行时预设",
					modelInvocableEnabled: "模型调用: 开启",
					modelInvocableDisabled: "模型调用: 禁用",
					userInvocableEnabled: "快捷指令: 开启",
					userInvocableDisabled: "快捷指令: 禁用",
					pathLabel: "文件路径：",
					whenToUseLabel: "使用时机：",
					loadingContent: "正在加载内容...",
					effectiveInfoDefault: "当前跟随全局默认配置（共 {total} 个技能，已启用 {enabled} 个）",
					matchedCount: "匹配到 {matched} / {total} 个技能",
					noContent: "（暂未获取到该技能的详细指令内容）",
					loadError: "（加载技能详细指令失败）",
					loadErrorWithReason: "（加载出错: {reason}）"
				},
				sandbox: {
					title: "额外可写目录",
					subtitle: "在工作区之外额外允许写入的目录。填写描述后，模型会在上下文中看到「路径 + 用途」。",
					empty: "尚未配置额外目录，当前仅工作区可写。",
					emptyInherited: "上级配置未提供任何额外目录。",
					add: "添加",
					remove: "删除",
					removeConfirm: "确认删除",
					pathPlaceholder: "路径，例如 ~/.cache/uv 或 ./vendor",
					descPlaceholder: "用途描述，例如 uv 包缓存",
					pathHint: "相对路径以工作区为基准，「.」表示工作区根；支持 ~ 前缀。目录必须已存在，否则会被跳过。",
					skippedTitle: "以下目录已保存但未生效",
					modeHint: "额外目录仅在 workspace-write 模式下生效；当前模式下不会放宽写入范围。",
					noWorkspaceHint: "当前未解析到工作区，相对路径暂无法确定基准。",
					templatesLabel: "快速填充",
					templatesHint: "按技术栈一键填入常用目录。仅填充到当前草稿，需点「保存」才会生效；填入后可自由修改或删除。",
					templatesBuiltin: "内置模板",
					templatesCustom: "自定义模板",
					templatesBuiltinEmpty: "（无）",
					templatesCustomEmpty: "还没有自定义模板。",
					templatesApplied: "已添加",
					templatesManage: "管理模板",
					templatesExport: "导出到剪贴板",
					templatesCopied: "已复制",
					templatesExportTitle: "沙箱额外可写目录",
					templatesExportHint: "导出的文本每行一条「路径 | 用途」，首行为 # 开头的标题。可粘贴到对话里分享，也可粘贴进「管理模板」一键导入。",
					templatesModalTitle: "自定义沙箱模板",
					templatesModalSubtitle: "模板保存在部署级存储中，对所有会话、工作区与全局设置可用；内置模板只读，不在此列。",
					templatesStored: "已保存的模板",
					templatesNew: "新建模板",
					templatesClose: "关闭",
					templatesSave: "保存模板",
					templatesSaving: "保存中...",
					templatesNamePlaceholder: "模板名称，例如 Android",
					templatesNameRequired: "请填写模板名称。",
					templatesRowsRequired: "至少需要一条目录。",
					templatesNameTaken: "已存在名为「{name}」的模板（或与内置模板重名）。",
					templatesRowCount: "（{count} 条）",
					templatesImport: "从剪贴板导入",
					templatesImportPlaceholder: "每行一条「路径 | 用途」，也支持 # 开头的标题行；空行与 # 注释会被忽略。",
					templatesImportApply: "导入",
					templatesImportCancel: "取消",
					templatesImportEmpty: "没有解析出任何目录。",
					templatesImportAdded: "已导入 {count} 条目录。",
					templatesImportSkipped: "第 {lines} 行无法解析，已跳过。",
					templatesReadClipboard: "读取剪贴板",
					templatesClipboardDenied: "浏览器拒绝了剪贴板读取，请手动粘贴到下面的文本框。",
					templates: {
						android: "Android",
						rust: "Rust",
						python: "Python",
						node: "Node / 前端",
						go: "Go",
						java: "Java / Kotlin",
						generic: "通用缓存"
					}
				},
				mcp: {
					empty: "暂无已配置的 MCP 服务器。可在「设置 -> 插件配置 -> MCP 服务器」中集中添加。",
					selectAll: "全选",
					deselectAll: "全不选",
					toolsBtn: "服务器信息",
					toolsModeDefaultBadge: "工具: 跟随默认",
					toolsModeCustomBadge: "工具: 单独配置 ({count} 禁用)",
					toolsAllActiveBadge: "工具: 全部启用",
					toolsCount: "{count} 个工具",
					toolsEnabledCount: "已启用 {enabled} / {total}",
					clientStatus: {
						failed: "客户端连接失败",
						waitingAuthorization: "等待 OAuth 授权",
						waitingCredentials: "缺少凭据",
						refreshing: "重新挂载中...",
						refreshHint: "点击重新挂载官方 MCP 客户端并立即刷新状态"
					},
					remountBtn: "重新挂载",
					remountHint: "断开并重建该服务器的连接，然后回报新状态。用于服务器显示已连接、但工具调用持续失败的情况。",
					notices: {
						remountSuccess: "已重新挂载「{name}」的 MCP 客户端，耗时 {ms}ms（已注册 {tools} 个工具）",
						remountPending: "已重新挂载「{name}」的 MCP 客户端，工具仍在注册中",
						remountFailed: "无法重新挂载「{name}」的 MCP 客户端：{message}",
						remountFailedUnknown: "MCP 客户端未能重建"
					}
				},
				toolsModal: {
					title: "会话工具配置",
					modeDefaultTitle: "跟随全局默认配置",
					modeDefaultDesc: "使用全局 MCP 服务设置中定义的工具禁用列表（当前全局已禁用 {count} 个工具）。",
					modeCustomTitle: "为此会话单独配置工具",
					modeCustomDesc: "单独指定在当前会话中启用或禁用的工具。",
					searchPlaceholder: "搜索工具名称或描述...",
					enableAll: "全部启用",
					disableAll: "全部禁用",
					resetToDefault: "重置为全局默认",
					noToolsAvailable: "该服务器暂未发现工具，或尚未成功连接获取。",
					toolEnabled: "已启用",
					toolGlobalDisabledBadge: "全局默认禁用",
					toolCustomDisabledBadge: "当前会话禁用",
					save: "应用",
					saving: "保存中...",
					cancel: "取消",
					disabledCount: "当前会话共禁用 {count} 个工具",
					allEnabledCount: "全部工具可用 (共 {total} 个)",
					parameters: "展开",
					hideParameters: "收起",
					paramsCount: "{total} 个参数 ({required} 必填)",
					noParams: "无入参",
					noParameters: "该工具无参数定义",
					viewList: "列表",
					viewRaw: "Raw JSON",
					required: "必填",
					optional: "可选",
					defaultVal: "默认值: ",
					enumVal: "枚举: ",
					fetchToolsBtn: "获取工具列表",
					fetchFailed: "获取工具列表失败：",
					retry: "重试"
				},
				field: {
					provider: "模型提供方 (Provider)",
					providerPlaceholder: "请选择提供方...",
					loadingModels: "正在获取模型列表...",
					noModelsFound: "未发现可用模型提供方",
					model: "模型名称 (Model)",
					modelPlaceholder: "请选择模型...",
					reasoningEffort: "思考等级 (Reasoning Effort)",
					reasoningEffortDefault: "模型默认 (Default)",
					reasoningOff: "关闭思考 (off)",
					reasoningMinimal: "极低思考 (minimal)",
					reasoningLow: "低思考 (low)",
					reasoningMedium: "中等思考 (medium)",
					reasoningHigh: "高思考 (high)",
					reasoningXhigh: "超高思考 (xhigh)",
					reasoningMax: "最大思考 (max)",
					timeoutSeconds: "{seconds}s 超时"
				},
				action: {
					save: "保存",
					saveSession: "保存会话",
					saveWorkspace: "保存工作区默认",
					saveGlobal: "保存全局默认",
					applyWorkspaceDefault: "应用",
					restoreWorkspaceToGlobal: "恢复默认",
					saving: "保存中...",
					savingDefault: "保存中...",
					reset: "恢复默认",
					resetSession: "恢复默认",
					resetWorkspace: "恢复全局默认",
					resetGlobal: "恢复初始默认",
					copyId: "复制会话 ID",
					close: "关闭",
					restoreDefault: "恢复默认",
					undo: "撤销",
					confirmApply: "应用",
					cancel: "取消"
				},
				notice: {
					saved: "会话设置已保存！",
					savedDefault: "全局默认设置已保存！",
					savedWorkspace: "工作区「{name}」默认设置已保存！",
					resetSuccess: "配置已重置为默认！",
					error: "保存失败："
				}
			},
			mcpServers: {
				primitives: {
					tabTools: "工具",
					tabResources: "资源",
					tabPrompts: "提示词",
					titleResources: "资源列表",
					titlePrompts: "提示词列表",
					close: "关闭",
					searchPlaceholder: "搜索资源名称、URI 或描述...",
					searchPromptPlaceholder: "搜索提示词名称或描述...",
					fetchBtn: "获取列表",
					notFetched: "尚未获取，点击「获取列表」从服务器读取。",
					resourcesUnsupported: "该服务器未声明 MCP 资源能力 (resources)。",
					promptsUnsupported: "该服务器未声明 MCP 提示词能力 (prompts)。",
					resourcesEmpty: "该服务器声明了资源能力，但未提供任何资源。",
					promptsEmpty: "该服务器声明了提示词能力，但未提供任何提示词。",
					resourcesTitle: "资源 ({count})",
					templatesTitle: "资源模板 ({count})",
					templateBadge: "模板",
					readBtn: "读取",
					refreshRead: "重新读取",
					refreshPrompt: "重新获取",
					reading: "正在读取...",
					readFailed: "读取资源失败：",
					missingVars: "缺少变量：{names}",
					copy: "复制",
					copied: "已复制",
					copyUri: "复制 URI",
					copyTemplate: "复制模板",
					copyFullText: "复制全文",
					getPromptBtn: "获取提示词",
					gettingPrompt: "正在获取提示词...",
					getFailed: "获取提示词失败：",
					fetchFailed: "获取列表失败：",
					viewBlocks: "分块视图",
					argCount: "{count} 个参数"
				},
				tabLabel: "MCP 服务器",
				title: "MCP 服务器",
				desc: "集中配置并管理 Model Context Protocol (MCP) 服务器，供各个会话按需选用与隔离。",
				exportNotice: "已导出 {count} 个 MCP 服务器为 mcp.json（env 与 headers 为明文，请妥善保管）",
				actions: {
					add: "添加服务器",
					import: "导入配置",
					export: "导出配置",
					test: "测试连接",
					testing: "测试中...",
					toolsList: "服务器信息",
					toolsFetching: "获取中...",
					edit: "编辑",
					delete: "删除",
					save: "保存",
					saving: "保存中...",
					cancel: "取消",
					refresh: "刷新"
				},
				table: {
					website: "官网",
					empty: "暂未添加任何 MCP 服务器。点击上方「添加服务器」或「导入配置」开始。"
				},
				form: {
					addTitle: "添加 MCP 服务器",
					editTitle: "编辑 MCP 服务器",
					id: "服务器标识 (ID)",
					idPlaceholder: "如 github_mcp, local_fs, sqlite",
					name: "显示名称",
					namePlaceholder: "如 GitHub 官方工具",
					description: "描述 (可选)",
					descriptionPlaceholder: "简要说明此 MCP 提供的工具与功能",
					autoFill: "自动填充",
					fillDetected: "填入: {value}",
					collapseAdvanced: "收起",
					expandAdvanced: "展开配置",
					transport: "传输协议",
					transportStdio: "stdio (本地命令行子进程)",
					transportHttp: "Streamable HTTP (远程或本地服务地址)",
					command: "启动命令 (Command)",
					commandPlaceholder: "如 npx, python, uvx, node",
					args: "命令行参数 (Arguments)",
					argsPlaceholder: "每行一个参数，参数内的空格会保留。例如：\n-y\n@modelcontextprotocol/server-github",
					cwd: "工作目录 (CWD，可选)",
					cwdPlaceholder: "子进程的工作目录，留空使用当前项目目录",
					env: "环境变量 (ENV，可选)",
					envKey: "变量名",
					envValue: "变量值",
					addEnv: "添加环境变量",
					url: "服务端地址 (URL)",
					urlPlaceholder: "如 http://localhost:3000/mcp",
					headers: "自定义请求头 (Headers，可选)",
					headerKey: "请求头名",
					headerValue: "请求头值",
					addHeader: "添加请求头",
					advancedTitle: "高级配置",
					toolCallTimeoutMs: "调用/连接超时 (毫秒)",
					toolCallTimeoutMsPlaceholder: "默认 60000 毫秒 (60秒)",
					toolCallTimeoutMsDesc: "每次工具调用及连接测试的最长超时等待时间",
					failOnStartupError: "启动失败时拒绝激活",
					failOnStartupErrorDesc: "初始连接或工具同步失败时直接拒绝插件激活 (默认关闭)",
					reconnectEnabled: "启用自动重连",
					reconnectEnabledDesc: "连接丢失后以指数退避策略自动重连 (默认开启)",
					reconnectInitialDelayMs: "首次重连延迟 (毫秒)",
					reconnectInitialDelayMsPlaceholder: "默认 500 毫秒",
					reconnectMaxDelayMs: "重连退避上限 (毫秒)",
					reconnectMaxDelayMsPlaceholder: "默认 30000 毫秒 (30秒)",
					reconnectMaxAttempts: "连续重试上限 (次)",
					reconnectMaxAttemptsPlaceholder: "默认 10 次"
				},
				importModal: {
					title: "导入 MCP 配置",
					desc: "接受 .mcp.json 文档（顶层 mcpServers 映射，条目按 type 区分 stdio / http）。每一条被拒绝的条目都会连同原因列出。",
					placeholder: "{\n  \"mcpServers\": {\n    \"github\": {\n      \"type\": \"stdio\",\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@modelcontextprotocol/server-github\"],\n      \"env\": {\n        \"GITHUB_PERSONAL_ACCESS_TOKEN\": \"ghp_...\"\n      }\n    },\n    \"remote\": {\n      \"type\": \"http\",\n      \"url\": \"https://example.com/mcp\"\n    }\n  }\n}",
					confirm: "导入",
					importing: "导入中...",
					success: "已导入 {count} 个 MCP 服务器（覆盖 {overwritten} 个）",
					partial: "已导入 {count} 个，另有 {skipped} 条被拒绝，见下方列表",
					pickFile: "选择文件…",
					pickFileHint: "或直接粘贴到下方",
					error: "导入失败：JSON 格式不正确，或未找到 mcpServers 条目"
				},
				toolsModal: {
					title: "工具列表",
					searchPlaceholder: "搜索工具名称或描述...",
					enableAll: "全部启用",
					disableAll: "全部禁用",
					parameters: "展开",
					hideParameters: "收起",
					viewList: "列表",
					viewRaw: "Raw JSON",
					required: "必填",
					optional: "可选",
					defaultVal: "默认值: ",
					enumVal: "枚举: ",
					noParams: "无入参",
					paramsCount: "{total} 个参数 ({required} 必填)",
					noParameters: "该工具无参数定义",
					empty: "未找到匹配的工具",
					serverNoTools: "该 MCP 服务器当前未声明任何可用工具",
					fetchFailed: "获取工具列表失败：",
					statusEnabled: "已启用",
					statusDisabled: "已禁用",
					disabledBadge: "已禁用 {count} 个工具",
					saveSuccess: "工具配置已保存！",
					save: "保存",
					saving: "保存中..."
				},
				supportedVersions: " (支持版本: {versions})",
				saveConfirmModal: {
					title: "连接测试未通过",
					message: "系统在保存前对该服务器进行了连接测试，但未能成功连接：",
					prompt: "是否仍然保存此 MCP 服务器配置？",
					saveAnyway: "仍然保存",
					cancel: "返回修改"
				},
				notices: {
					deleteConfirm: "确定要删除 MCP 服务器「{name}」吗？",
					saved: "MCP 服务器已保存！",
					deleted: "MCP 服务器已删除！",
					error: "操作失败："
				}
			}
		};
		//#endregion
		//#region src/client/locales/en.ts
		const en = {
			sessionSettings: {
				title: "Session Settings",
				titles: {
					session: "Session Settings",
					workspace: "Workspace Settings",
					global: "Global Settings"
				},
				heroChipHint: "Configure subagent model, MCP servers, and skills for this session",
				idCopied: "Copied",
				nav: {
					generalTitle: "General",
					modelTitle: "Subagent Model",
					mcpTitle: "MCP Servers",
					skillsTitle: "Skills",
					sandboxTitle: "Sandbox Dirs"
				},
				general: {
					title: "General",
					subtitle: "Configure session lifecycle and default inheritance behaviors.",
					copyConfigOnFork: {
						title: "Copy configuration on session fork",
						desc: "Enabled by default. When a session is forked (including side conversations and rewinds, excluding subagent forks), automatically copy the source session’s explicit settings (subagent model, MCP, skills, sandbox directories, and general settings) into the new session."
					}
				},
				section: {
					modelTitle: "Subagent Model",
					modelDesc: "Model and reasoning effort used when executing subagents (Subagent, Subagent Fork, Workflow, etc.) in this session.",
					behaviorControlTitle: "Subagent Behavior & Routing",
					behaviorControlDesc: "Control whether the parent Agent may autonomously select child subagent models, and manage fork inheritance behavior.",
					mcpTitle: "MCP Servers",
					mcpDesc: "Manage Model Context Protocol (MCP) servers available for this session.",
					skillsTitle: "Skills",
					skillsDesc: "Manage skills invocable in this session, including built-in, user-defined, and project-specific skills."
				},
				switch: {
					allowAgentSelectModel: {
						title: "Allow Agent to Select Subagent Models",
						desc: "Overrides the official \"Allow agents to choose models for Subagents\" option. When enabled, the Agent can autonomously select models via list_subagent_models; when disabled, forced mode is used, hiding list_subagent_models and overriding any child model route with the configured route.",
						summaryAuto: "Agent Selection: ON",
						summaryForced: "Agent Selection: OFF (Forced Mode)"
					},
					overrideForkModel: {
						title: "Replace Model for Subagent Fork",
						desc: "Disabled by default. DSH natively prevents forked subagents (subagent_fork) from changing models to preserve KV Cache reuse from the parent session. Enabling this forces replacing the model for forked subagents, but invalidates parent KV Cache reuse and triggers full prompt recomputation.",
						summaryEnabled: "Replace Fork Model"
					},
					specifySubagentModel: {
						title: "Specify Subagent Model",
						desc: "When enabled, specify a dedicated execution model and reasoning effort for subagents; when disabled, subagents inherit the model from the parent session."
					}
				},
				scope: {
					sessionCustom: "Configured for this session",
					sessionDefault: "Inheriting global default",
					sessionWorkspace: "Inheriting workspace default",
					workspaceLabel: "Workspace"
				},
				badge: {
					inherit: "Inherit",
					custom: "Custom"
				},
				officialSubagent: {
					title: "Official Global Subagent Config",
					desc: "Global subagent model defaults and allowlists are managed by DSH itself. Workspace and session scopes here can still override them.",
					unavailable: "The host subagentModelSelection service is currently unavailable.",
					invalidSettings: "Invalid official settings:",
					selectionEnabled: "Allow agents to choose models",
					enabledOn: "Enabled",
					enabledOff: "Disabled",
					defaultRoute: "Default subagent model",
					defaultRouteInherit: "Same as parent agent",
					allowedRoutes: "Allowed models",
					allowedRoutesCount: "{count} routes",
					noAllowedRoutes: "None configured",
					manageHint: "To change global subagent model defaults, open Settings -> Plugins -> Subagent.",
					catalogFailuresTitle: "Some model providers could not be loaded:"
				},
				preview: {
					effectiveModelTitle: "Effective Config Preview",
					fromWorkspace: "From Workspace Default",
					fromGlobal: "From Global Default"
				},
				status: {
					default: "Default",
					inherit: "Inherit",
					custom: "Custom",
					workspace: "Workspace",
					none: "None",
					on: "On",
					off: "Off"
				},
				scopeTabs: {
					session: "Session",
					workspace: "Workspace",
					global: "Global",
					noWorkspace: "No workspace attached",
					sessionDisabledHint: "No session yet: open or start a session to configure it individually",
					workspaceDisabledHint: "No workspace attached: this page cannot tell which workspace it belongs to, so its defaults cannot be edited here"
				},
				sourceTabs: {
					label: "Configuration Source:",
					workspace: "Workspace Default",
					global: "Global Default",
					custom: "Session Custom",
					workspaceCustom: "Workspace Custom",
					readonlyViewOnly: "View Only"
				},
				mode: {
					workspace: {
						title: "Use Workspace Default",
						desc: "Inherit subagent model settings configured for the current workspace."
					},
					default: {
						title: "Use Global Default",
						desc: "Inherit subagent model settings configured as global default."
					},
					inherit: {
						title: "Follow Parent Session Model",
						desc: "Subagents inherit the model and reasoning effort from the active session."
					},
					custom: {
						title: "Custom Model for this Session",
						desc: "Specify a dedicated subagent execution model for this session."
					},
					workspaceCustom: {
						title: "Custom Model for this Workspace",
						desc: "Specify default subagent model settings for this workspace."
					},
					globalCustom: {
						title: "Specify Global Default Model",
						desc: "Specify a uniform subagent execution model across all sessions."
					}
				},
				mcpMode: {
					workspace: {
						title: "Use Workspace Default",
						badgeCustom: "Workspace: {count} enabled",
						badgeInherit: "Inherit Global",
						desc: "Use MCP servers and tools configured for the current workspace."
					},
					default: {
						title: "Use Global Default",
						badge: "{count} servers",
						desc: "Use the MCP servers selected in global settings."
					},
					custom: {
						title: "Custom for this Session",
						desc: "Only enable selected MCP servers in the current session."
					}
				},
				skillsMode: {
					workspace: {
						title: "Use Workspace Default",
						badgeCustom: "Workspace: {count} disabled",
						badgeInherit: "Inherit Global",
						desc: "Use skill enable/disable settings configured for the current workspace."
					},
					default: {
						title: "Use Global Default",
						badge: "{count} disabled",
						desc: "Use skill enable/disable settings defined in global settings."
					},
					custom: {
						title: "Custom for this Session",
						desc: "Customize skill enable/disable settings for the current session."
					}
				},
				skills: {
					empty: "No available skills found in the current workspace. Add skills in the workspace root or ~/.dsh/skills.",
					noMatch: "No matching skills found.",
					policyFailuresTitle: "Invocation policy could not be applied to these skills:",
					searchPlaceholder: "Search skill name or description...",
					refresh: "Refresh",
					refreshing: "Fetching skills list...",
					modelInvocableTitle: "Model Invocation",
					modelInvocableDesc: "Allow the model to dynamically load this skill via the skill tool and see it in prompt catalog",
					userInvocableTitle: "User Slash Shortcut",
					userInvocableDesc: "Allow users to inject full skill instructions into composer via /skill-name shortcut",
					runtimeNotice: "This skill is provided by the active session preset or runtime. It only applies to the current session and cannot be set as a global default.",
					noInstructions: "(No detailed instructions content)",
					rulesSectionTitle: "Invocation Permissions",
					instructionsSectionTitle: "Instructions & Rules",
					modalDoneBtn: "Done",
					modalCancelBtn: "Cancel",
					modalSaveBtn: "Save",
					modalSavingBtn: "Saving...",
					sourceProject: "Project Skill",
					sourceUser: "User Skill",
					sourceBundled: "Built-in Skill",
					sourceRuntime: "Runtime Preset",
					modelInvocableEnabled: "Model Invocation: Enabled",
					modelInvocableDisabled: "Model Invocation: Disabled",
					userInvocableEnabled: "Slash Shortcut: Enabled",
					userInvocableDisabled: "Slash Shortcut: Disabled",
					pathLabel: "File Path:",
					whenToUseLabel: "When to Use:",
					loadingContent: "Loading content...",
					effectiveInfoDefault: "Currently inheriting global default config ({total} total skills, {enabled} enabled)",
					matchedCount: "Matched {matched} / {total} skills",
					noContent: "(Skill instructions content not found)",
					loadError: "(Failed to load skill instructions)",
					loadErrorWithReason: "(Load error: {reason})"
				},
				sandbox: {
					title: "Additional writable directories",
					subtitle: "Extra directories this session may write outside the workspace. The description is shown to the model beside the path.",
					empty: "No extra directories configured; only the workspace is writable.",
					emptyInherited: "The inherited source grants no extra directories.",
					add: "Add",
					remove: "Remove",
					removeConfirm: "Confirm delete",
					pathPlaceholder: "Path, e.g. ~/.cache/uv or ./vendor",
					descPlaceholder: "Purpose, e.g. uv package cache",
					pathHint: "Relative paths resolve against the workspace, where \".\" is the workspace root; a leading ~ is supported. A directory must already exist or it is skipped.",
					skippedTitle: "Saved but not in effect",
					modeHint: "Extra directories apply only under workspace-write; the current mode does not widen writes.",
					noWorkspaceHint: "No workspace is resolved yet, so relative paths have no base.",
					templatesLabel: "Quick fill",
					templatesHint: "Fill common directories for a toolchain in one click. This only fills the current draft; press Save to apply, and edit or remove any row afterwards.",
					templatesBuiltin: "Built-in presets",
					templatesCustom: "Custom presets",
					templatesBuiltinEmpty: "(none)",
					templatesCustomEmpty: "No custom presets yet.",
					templatesApplied: "Added",
					templatesManage: "Manage presets",
					templatesExport: "Export to clipboard",
					templatesCopied: "Copied",
					templatesExportTitle: "Sandbox extra writable directories",
					templatesExportHint: "One \"path | purpose\" row per line, with an optional # heading first. Paste it into a conversation to share it, or into Manage presets to import it.",
					templatesModalTitle: "Custom sandbox presets",
					templatesModalSubtitle: "Presets live in deployment-level storage and are available to every session, workspace and the global defaults. Built-in presets are read-only and not listed here.",
					templatesStored: "Saved presets",
					templatesNew: "New preset",
					templatesClose: "Close",
					templatesSave: "Save preset",
					templatesSaving: "Saving...",
					templatesNamePlaceholder: "Preset name, e.g. Android",
					templatesNameRequired: "A preset name is required.",
					templatesRowsRequired: "At least one directory is required.",
					templatesNameTaken: "A preset named \"{name}\" already exists (or collides with a built-in).",
					templatesRowCount: "({count} rows)",
					templatesImport: "Import from clipboard",
					templatesImportPlaceholder: "One \"path | purpose\" row per line; # heading lines are allowed. Blank lines and # comments are ignored.",
					templatesImportApply: "Import",
					templatesImportCancel: "Cancel",
					templatesImportEmpty: "No directories could be parsed.",
					templatesImportAdded: "Imported {count} directories.",
					templatesImportSkipped: "Line(s) {lines} could not be parsed and were skipped.",
					templatesReadClipboard: "Read clipboard",
					templatesClipboardDenied: "The browser refused clipboard access; paste into the box below instead.",
					templates: {
						android: "Android",
						rust: "Rust",
						python: "Python",
						node: "Node / frontend",
						go: "Go",
						java: "Java / Kotlin",
						generic: "Shared caches"
					}
				},
				mcp: {
					empty: "No MCP servers configured yet. Add servers in \"Settings -> Plugins -> MCP Servers\".",
					selectAll: "Select All",
					deselectAll: "Deselect All",
					toolsBtn: "Server Info",
					toolsModeDefaultBadge: "Tools: Inherit Default",
					toolsModeCustomBadge: "Tools: Custom ({count} disabled)",
					toolsAllActiveBadge: "Tools: All Enabled",
					toolsCount: "{count} Tools",
					toolsEnabledCount: "Enabled {enabled} / {total}",
					clientStatus: {
						failed: "Client failed",
						waitingAuthorization: "Authorization required",
						waitingCredentials: "Credentials required",
						refreshing: "Remounting...",
						refreshHint: "Click to remount the official MCP client and refresh its status now"
					},
					remountBtn: "Remount",
					remountHint: "Disconnect and rebuild this server's connection, then report its new status. Use it when tool calls fail even though the server shows as connected.",
					notices: {
						remountSuccess: "Remounted the MCP client for \"{name}\" in {ms}ms ({tools} tools registered)",
						remountPending: "Remounted the MCP client for \"{name}\"; its tools are still registering",
						remountFailed: "Could not remount the MCP client for \"{name}\": {message}",
						remountFailedUnknown: "The MCP client could not be rebuilt"
					}
				},
				toolsModal: {
					title: "Session Tool Configuration",
					modeDefaultTitle: "Inherit Global Default Configuration",
					modeDefaultDesc: "Inherit the disabled tools list defined in global MCP server settings ({count} tools globally disabled).",
					modeCustomTitle: "Configure Tools for this Session",
					modeCustomDesc: "Explicitly enable or disable specific tools in the current session.",
					searchPlaceholder: "Search tool name or description...",
					enableAll: "Enable All",
					disableAll: "Disable All",
					resetToDefault: "Reset to Global Default",
					noToolsAvailable: "No tools discovered for this server, or not connected yet.",
					toolEnabled: "Enabled",
					toolGlobalDisabledBadge: "Disabled Globally",
					toolCustomDisabledBadge: "Disabled in Session",
					save: "Apply",
					saving: "Saving...",
					cancel: "Cancel",
					disabledCount: "{count} tools disabled in current session",
					allEnabledCount: "All tools enabled ({total} total)",
					parameters: "Expand",
					hideParameters: "Collapse",
					paramsCount: "{total} parameters ({required} required)",
					noParams: "No Parameters",
					noParameters: "This tool has no parameter definitions",
					viewList: "List",
					viewRaw: "Raw JSON",
					required: "Required",
					optional: "Optional",
					defaultVal: "Default: ",
					enumVal: "Enum: ",
					fetchToolsBtn: "Fetch Tools",
					fetchFailed: "Failed to fetch tools: ",
					retry: "Retry"
				},
				field: {
					provider: "Model Provider",
					providerPlaceholder: "Select provider...",
					loadingModels: "Fetching models list...",
					noModelsFound: "No available model providers found",
					model: "Model Name",
					modelPlaceholder: "Select model...",
					reasoningEffort: "Reasoning Effort",
					reasoningEffortDefault: "Default",
					reasoningOff: "Off (off)",
					reasoningMinimal: "Minimal (minimal)",
					reasoningLow: "Low (low)",
					reasoningMedium: "Medium (medium)",
					reasoningHigh: "High (high)",
					reasoningXhigh: "Extra High (xhigh)",
					reasoningMax: "Max (max)",
					timeoutSeconds: "{seconds}s timeout"
				},
				action: {
					save: "Save",
					saveSession: "Save Session",
					saveWorkspace: "Save Workspace Default",
					saveGlobal: "Save Global Default",
					applyWorkspaceDefault: "Apply",
					restoreWorkspaceToGlobal: "Restore Default",
					saving: "Saving...",
					savingDefault: "Saving...",
					reset: "Restore Default",
					resetSession: "Restore Default",
					resetWorkspace: "Restore Global Default",
					resetGlobal: "Restore Initial Default",
					copyId: "Copy Session ID",
					close: "Close",
					restoreDefault: "Restore Default",
					undo: "Undo",
					confirmApply: "Apply",
					cancel: "Cancel"
				},
				notice: {
					saved: "Session settings saved!",
					savedDefault: "Global default settings saved!",
					savedWorkspace: "Successfully updated default settings for workspace \"{name}\"!",
					resetSuccess: "Settings reset to default!",
					error: "Save failed: "
				}
			},
			mcpServers: {
				primitives: {
					tabTools: "Tools",
					tabResources: "Resources",
					tabPrompts: "Prompts",
					titleResources: "Resources",
					titlePrompts: "Prompts",
					close: "Close",
					searchPlaceholder: "Search resource name, URI, or description…",
					searchPromptPlaceholder: "Search prompt name or description…",
					fetchBtn: "Fetch lists",
					notFetched: "Not fetched yet. Click \"Fetch lists\" to read them from the server.",
					resourcesUnsupported: "This server does not advertise MCP resources.",
					promptsUnsupported: "This server does not advertise MCP prompts.",
					resourcesEmpty: "This server advertises resources but provides none.",
					promptsEmpty: "This server advertises prompts but provides none.",
					resourcesTitle: "Resources ({count})",
					templatesTitle: "Resource templates ({count})",
					templateBadge: "template",
					readBtn: "Read",
					refreshRead: "Read again",
					refreshPrompt: "Get again",
					reading: "Reading…",
					readFailed: "Resource read failed: ",
					missingVars: "Missing variables: {names}",
					copy: "Copy",
					copied: "Copied",
					copyUri: "Copy URI",
					copyTemplate: "Copy template",
					copyFullText: "Copy full text",
					getPromptBtn: "Get prompt",
					gettingPrompt: "Fetching prompt…",
					getFailed: "Prompt fetch failed: ",
					fetchFailed: "Fetch failed: ",
					viewBlocks: "Blocks",
					argCount: "{count} arguments"
				},
				tabLabel: "MCP Servers",
				title: "MCP Servers",
				desc: "Centrally configure and manage Model Context Protocol (MCP) servers for per-session selection and isolation.",
				actions: {
					add: "Add Server",
					import: "Import Config",
					export: "Export Config",
					test: "Test Connection",
					testing: "Testing...",
					toolsList: "Server Info",
					toolsFetching: "Fetching...",
					edit: "Edit",
					delete: "Delete",
					save: "Save",
					saving: "Saving...",
					cancel: "Cancel",
					refresh: "Refresh"
				},
				exportNotice: "Exported {count} MCP servers to mcp.json (env and headers are plaintext — store the file carefully)",
				table: {
					website: "Website",
					empty: "No MCP servers added yet. Click \"Add Server\" or \"Import Config\" above to get started."
				},
				form: {
					addTitle: "Add MCP Server",
					editTitle: "Edit MCP Server",
					id: "Server ID",
					idPlaceholder: "e.g. github_mcp, local_fs, sqlite",
					name: "Display Name",
					namePlaceholder: "e.g. GitHub Official Tools",
					description: "Description (Optional)",
					descriptionPlaceholder: "Briefly describe the tools and functions provided by this MCP server",
					autoFill: "Auto Fill",
					fillDetected: "Fill: {value}",
					collapseAdvanced: "Collapse",
					expandAdvanced: "Expand Advanced",
					transport: "Transport",
					transportStdio: "stdio (Local CLI Subprocess)",
					transportHttp: "Streamable HTTP (Remote or Local Service URL)",
					command: "Command",
					commandPlaceholder: "e.g. npx, python, uvx, node",
					args: "Arguments",
					argsPlaceholder: "One argument per line; spaces inside a line are kept. E.g.:\n-y\n@modelcontextprotocol/server-github",
					cwd: "Working Directory (CWD, Optional)",
					cwdPlaceholder: "Subprocess working directory. Leave blank to use current project directory",
					env: "Environment Variables (ENV, Optional)",
					envKey: "Variable Name",
					envValue: "Value",
					addEnv: "Add Variable",
					url: "Server URL",
					urlPlaceholder: "e.g. http://localhost:3000/mcp",
					headers: "Custom Headers (Optional)",
					headerKey: "Header Name",
					headerValue: "Header Value",
					addHeader: "Add Header",
					advancedTitle: "Advanced Settings",
					toolCallTimeoutMs: "Call / Test Timeout (ms)",
					toolCallTimeoutMsPlaceholder: "Default 60000 ms (60s)",
					toolCallTimeoutMsDesc: "Maximum timeout duration for tool execution and connection testing",
					failOnStartupError: "Fail Activation on Startup Error",
					failOnStartupErrorDesc: "Refuse plugin activation if initial connection or tool sync fails (Default off)",
					reconnectEnabled: "Enable Auto Reconnect",
					reconnectEnabledDesc: "Automatically reconnect with exponential backoff if connection drops (Default on)",
					reconnectInitialDelayMs: "Initial Reconnect Delay (ms)",
					reconnectInitialDelayMsPlaceholder: "Default 500 ms",
					reconnectMaxDelayMs: "Max Reconnect Backoff (ms)",
					reconnectMaxDelayMsPlaceholder: "Default 30000 ms (30s)",
					reconnectMaxAttempts: "Max Consecutive Retries",
					reconnectMaxAttemptsPlaceholder: "Default 10 attempts"
				},
				importModal: {
					title: "Import MCP Config",
					desc: "Accepts an .mcp.json document (a top-level mcpServers mapping, each entry discriminated by type: stdio / http). Every rejected entry is listed with its reason.",
					placeholder: "{\n  \"mcpServers\": {\n    \"github\": {\n      \"type\": \"stdio\",\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@modelcontextprotocol/server-github\"],\n      \"env\": {\n        \"GITHUB_PERSONAL_ACCESS_TOKEN\": \"ghp_...\"\n      }\n    },\n    \"remote\": {\n      \"type\": \"http\",\n      \"url\": \"https://example.com/mcp\"\n    }\n  }\n}",
					confirm: "Import",
					importing: "Importing...",
					success: "Imported {count} MCP servers ({overwritten} overwritten)",
					partial: "Imported {count} servers; {skipped} entries were rejected — see the list below",
					pickFile: "Choose file…",
					pickFileHint: "or paste below",
					error: "Import failed: invalid JSON, or no mcpServers entries found"
				},
				toolsModal: {
					title: "Tools",
					searchPlaceholder: "Search tool name or description...",
					enableAll: "Enable All",
					disableAll: "Disable All",
					parameters: "Expand",
					hideParameters: "Collapse",
					viewList: "List",
					viewRaw: "Raw JSON",
					required: "Required",
					optional: "Optional",
					defaultVal: "Default: ",
					enumVal: "Enum: ",
					noParams: "No Parameters",
					paramsCount: "{total} parameters ({required} required)",
					noParameters: "This tool has no parameter definitions",
					empty: "No matching tools found",
					serverNoTools: "This MCP server currently does not declare any available tools",
					fetchFailed: "Failed to fetch tools: ",
					statusEnabled: "Enabled",
					statusDisabled: "Disabled",
					disabledBadge: "{count} tools disabled",
					saveSuccess: "Tool configuration saved!",
					save: "Save",
					saving: "Saving..."
				},
				supportedVersions: " (Supported: {versions})",
				saveConfirmModal: {
					title: "Connection Test Failed",
					message: "The system tested the connection before saving, but failed to connect:",
					prompt: "Do you still want to save this MCP server configuration?",
					saveAnyway: "Save Anyway",
					cancel: "Return to Edit"
				},
				notices: {
					deleteConfirm: "Are you sure you want to delete MCP server \"{name}\"?",
					saved: "MCP server saved!",
					deleted: "MCP server deleted!",
					error: "Operation failed: "
				}
			}
		};
		//#endregion
		//#region src/client/locales/index.ts
		function flattenDictionary(record, prefix = "") {
			const result = {};
			for (const [key, value] of Object.entries(record)) {
				const nextKey = prefix ? `${prefix}.${key}` : key;
				if (typeof value === "string") result[nextKey] = value;
				else if (value && typeof value === "object" && !Array.isArray(value)) Object.assign(result, flattenDictionary(value, nextKey));
			}
			return result;
		}
		//#endregion
		//#region src/types.ts
		const API_BASE = "/api/session-settings";
		const API_ENDPOINTS = {
			getSettings: `${API_BASE}/get-settings`,
			saveSettings: `${API_BASE}/save-settings`,
			mcpServersList: `${API_BASE}/mcp-servers/list`,
			mcpServersAdd: `${API_BASE}/mcp-servers/add`,
			mcpServersEdit: `${API_BASE}/mcp-servers/edit`,
			mcpServersRm: `${API_BASE}/mcp-servers/rm`,
			/**
			* The single discovery entry point: connect once and report every primitive
			* the server declares, optionally also rebuilding the official client.
			*/
			mcpServersProbe: `${API_BASE}/mcp-servers/probe`,
			/**
			* The single cache-preview entry point: read what a previous probe stored.
			* Never opens a connection.
			*/
			mcpServersCache: `${API_BASE}/mcp-servers/cache`,
			mcpServersImport: `${API_BASE}/mcp-servers/import`,
			mcpServersResourceRead: `${API_BASE}/mcp-servers/resource-read`,
			mcpServersPromptGet: `${API_BASE}/mcp-servers/prompt-get`,
			skills: `${API_BASE}/skills`,
			skillsContent: `${API_BASE}/skills/content`,
			sandboxTemplatesList: `${API_BASE}/sandbox-templates/list`,
			sandboxTemplatesSave: `${API_BASE}/sandbox-templates/save`,
			sandboxTemplatesRemove: `${API_BASE}/sandbox-templates/remove`
		};
		/**
		* The HTTP method each endpoint answers to.
		*
		* Typed as `Record<ApiEndpointKey, …>` so the method table cannot drift from the
		* path table: adding an endpoint without a method (or naming one that does not
		* exist) is a compile error. Both halves read this single source — the client to
		* send, the server to declare its route methods.
		*/
		const API_METHODS = {
			getSettings: "GET",
			saveSettings: "POST",
			mcpServersList: "GET",
			mcpServersAdd: "POST",
			mcpServersEdit: "POST",
			mcpServersRm: "POST",
			mcpServersProbe: "POST",
			mcpServersCache: "GET",
			mcpServersImport: "POST",
			mcpServersResourceRead: "POST",
			mcpServersPromptGet: "POST",
			skills: "GET",
			skillsContent: "GET",
			sandboxTemplatesList: "GET",
			sandboxTemplatesSave: "POST",
			sandboxTemplatesRemove: "POST"
		};
		//#endregion
		//#region src/client/types/index.ts
		const LOCALE_NS = "@local/dsh-session-settings";
		//#endregion
		//#region src/shared/settings.ts
		/**
		* Which layer one panel's config currently draws from.
		*
		* `global` always edits the global layer itself, so it reads as `custom`.
		* A `workspace` entry that is not `custom` defers to the global layer, and a
		* `session` entry that is not `custom` defers to whichever layer its `mode`
		* names, defaulting to the workspace when the page has one.
		*
		* This lives beside the ladder because it answers the same question — "which
		* layer wins" — for the editor rather than for enforcement. Four panels used
		* to re-derive it, so a change to the ladder could leave them describing a
		* layer that no longer applied.
		*/
		function sourceModeFor(scope, config, hasWorkspace) {
			const fallback = hasWorkspace ? "workspace" : "global";
			if (scope === "global") return "custom";
			if (config?.mode === "custom") return "custom";
			if (scope === "workspace") return "global";
			return config?.mode ?? fallback;
		}
		/** Whether a panel may only view the current layer's rules. */
		function isSourceReadonly(scope, mode) {
			if (scope === "global") return false;
			return mode !== "custom";
		}
		/** Deployment-wide defaults; the reset target of the global scope. */
		const DEFAULT_GLOBAL_SETTINGS = {
			general: { copyConfigOnFork: true },
			subagentModel: {},
			mcp: { enabledServerIds: [] },
			skills: {
				disabledModelSkills: [],
				disabledUserSkills: []
			},
			sandbox: { allow: [] }
		};
		/** A session entry that overrides nothing. */
		const DEFAULT_SESSION_SETTINGS = {
			general: { mode: "workspace" },
			subagentModel: { mode: "workspace" },
			mcp: { mode: "workspace" },
			skills: { mode: "workspace" },
			sandbox: { mode: "workspace" }
		};
		/**
		* Whether a session entry states anything of its own.
		*
		* Every config domain must be tested. A domain omitted here reads as "not
		* customized", so a session whose only override is that domain is reported as
		* inheriting everything — the hero chip stays quiet and the reset button hides.
		*/
		function isSessionCustomized$1(sessionConfig) {
			if (!sessionConfig) return false;
			return Boolean(sessionConfig.general?.mode === "custom" || sessionConfig.subagentModel?.mode === "custom" || sessionConfig.subagentModel?.allowAgentSelectModel !== void 0 || sessionConfig.subagentModel?.overrideForkModel !== void 0 || sessionConfig.mcp?.mode === "custom" || sessionConfig.skills?.mode === "custom" || sessionConfig.sandbox?.mode === "custom");
		}
		/**
		* The effective subagent route override and delegation switches.
		*
		* Global defaults are owned by DSH's own `subagentModelSelection` config, not
		* by this plugin: an un-overridden workspace or session yields `mode: 'global'`
		* with `inherit: true` and `allowAgentSelectModel: undefined`, leaving the
		* host's global default route and allowlist in charge.
		*/
		function resolveEffectiveSubagentModel$1(layers) {
			const globalResult = {
				mode: "global",
				inherit: true,
				overrideForkModel: false
			};
			const wsModel = layers.workspace?.subagentModel;
			const wsAllow = wsModel?.allowAgentSelectModel;
			const wsOverrideFork = wsModel?.overrideForkModel === true;
			const withFlags = (base, allow, overrideFork) => ({
				...base,
				...allow !== void 0 ? { allowAgentSelectModel: allow } : {},
				overrideForkModel: overrideFork
			});
			const workspaceResult = wsModel?.mode === "custom" ? wsModel.inherit === false && wsModel.model ? withFlags({
				mode: "custom",
				inherit: false,
				model: wsModel.model
			}, wsAllow, wsOverrideFork) : withFlags({
				mode: "custom",
				inherit: true
			}, wsAllow, wsOverrideFork) : withFlags(globalResult, wsAllow, wsOverrideFork);
			const sModel = layers.session?.subagentModel;
			if (sModel) {
				const sessionAllow = sModel.allowAgentSelectModel !== void 0 ? sModel.allowAgentSelectModel : void 0;
				const sessionOverrideFork = sModel.overrideForkModel;
				if (sModel.mode === "custom") return withFlags(sModel.inherit === false && sModel.model ? {
					mode: "custom",
					inherit: false,
					model: sModel.model
				} : {
					mode: "custom",
					inherit: true
				}, sessionAllow !== void 0 ? sessionAllow : wsAllow, sessionOverrideFork !== void 0 ? sessionOverrideFork : wsOverrideFork);
				if (sModel.mode === "workspace") return withFlags(workspaceResult, sessionAllow !== void 0 ? sessionAllow : wsAllow, sessionOverrideFork !== void 0 ? sessionOverrideFork : wsOverrideFork);
				if (sModel.mode === "global") return withFlags(globalResult, sessionAllow, sessionOverrideFork ?? false);
			}
			if (wsModel) return workspaceResult;
			return globalResult;
		}
		function resolveEffectiveMcp(layers) {
			const globalMcp = layers.global?.mcp;
			const globalEnabledIds = Array.isArray(globalMcp?.enabledServerIds) ? globalMcp.enabledServerIds : [];
			const globalToolsMode = globalMcp?.toolsMode || {};
			const globalDisabledTools = globalMcp?.disabledTools || {};
			const custom = (source) => ({
				mode: "custom",
				enabledServerIds: source.enabledServerIds || [],
				toolsMode: source.toolsMode || {},
				disabledTools: source.disabledTools || {}
			});
			const fromGlobal = () => ({
				mode: "global",
				enabledServerIds: globalEnabledIds,
				toolsMode: globalToolsMode,
				disabledTools: globalDisabledTools
			});
			const sMcp = layers.session?.mcp;
			if (sMcp) {
				if (sMcp.mode === "custom") return custom(sMcp);
				if (sMcp.mode === "workspace") {
					const wsMcp = layers.workspace?.mcp;
					if (wsMcp?.mode === "custom") return custom(wsMcp);
				} else if (sMcp.mode === "global") return fromGlobal();
			}
			const wsMcp = layers.workspace?.mcp;
			if (wsMcp?.mode === "custom") return custom(wsMcp);
			return fromGlobal();
		}
		function resolveEffectiveSkills(layers) {
			const globalSkills = layers.global?.skills;
			const globalModelSkills = globalSkills?.disabledModelSkills || [];
			const globalUserSkills = globalSkills?.disabledUserSkills || [];
			const custom = (source) => ({
				mode: "custom",
				disabledModelSkills: source.disabledModelSkills || [],
				disabledUserSkills: source.disabledUserSkills || []
			});
			const fromGlobal = () => ({
				mode: "global",
				disabledModelSkills: globalModelSkills,
				disabledUserSkills: globalUserSkills
			});
			const sSkills = layers.session?.skills;
			if (sSkills) {
				if (sSkills.mode === "custom") return custom(sSkills);
				if (sSkills.mode === "workspace") {
					const wsSkills = layers.workspace?.skills;
					if (wsSkills?.mode === "custom") return custom(wsSkills);
				} else if (sSkills.mode === "global") return fromGlobal();
			}
			const wsSkills = layers.workspace?.skills;
			if (wsSkills?.mode === "custom") return custom(wsSkills);
			return fromGlobal();
		}
		function resolveEffectiveSandbox$1(layers) {
			const globalAllow = Array.isArray(layers.global?.sandbox?.allow) ? layers.global.sandbox.allow : [];
			const custom = (source) => ({
				mode: "custom",
				allow: source.allow || []
			});
			const fromGlobal = () => ({
				mode: "global",
				allow: globalAllow
			});
			const sSandbox = layers.session?.sandbox;
			if (sSandbox) {
				if (sSandbox.mode === "custom") return custom(sSandbox);
				if (sSandbox.mode === "workspace") {
					const wsSandbox = layers.workspace?.sandbox;
					if (wsSandbox?.mode === "custom") return custom(wsSandbox);
				} else if (sSandbox.mode === "global") return fromGlobal();
			}
			const wsSandbox = layers.workspace?.sandbox;
			if (wsSandbox?.mode === "custom") return custom(wsSandbox);
			return fromGlobal();
		}
		function resolveEffectiveGeneral$1(layers) {
			const globalCopy = typeof layers.global?.general?.copyConfigOnFork === "boolean" ? layers.global.general.copyConfigOnFork : true;
			const custom = (source) => ({
				mode: "custom",
				copyConfigOnFork: typeof source.copyConfigOnFork === "boolean" ? source.copyConfigOnFork : true
			});
			const fromGlobal = () => ({
				mode: "global",
				copyConfigOnFork: globalCopy
			});
			const sGeneral = layers.session?.general;
			if (sGeneral) {
				if (sGeneral.mode === "custom") return custom(sGeneral);
				if (sGeneral.mode === "workspace") {
					const wsGeneral = layers.workspace?.general;
					if (wsGeneral?.mode === "custom") return custom(wsGeneral);
				} else if (sGeneral.mode === "global") return fromGlobal();
			}
			const wsGeneral = layers.workspace?.general;
			if (wsGeneral?.mode === "custom") return custom(wsGeneral);
			return fromGlobal();
		}
		//#endregion
		//#region src/client/utils/config.ts
		/**
		* Client adapters over the shared ladder.
		*
		* The ladder itself — which scope wins for each domain, and what an absent
		* field means — lives in `src/shared/settings.ts` and is the same code the
		* server enforces. These functions only assemble its three-layer input from
		* the three snapshots this half already holds, and keep the argument order the
		* existing call sites use.
		*/
		/** Whether a session entry states anything of its own. */
		const isSessionCustomized = isSessionCustomized$1;
		/** Assemble the three layers from the snapshots a panel holds. */
		function settingsLayers(sessionConfig, workspaceConfig, globalConfig) {
			return {
				session: sessionConfig,
				workspace: workspaceConfig,
				global: globalConfig
			};
		}
		function resolveEffectiveGeneral(sessionConfig, workspaceConfig, globalConfig) {
			return resolveEffectiveGeneral$1(settingsLayers(sessionConfig, workspaceConfig, globalConfig));
		}
		function resolveEffectiveSubagentModel(sessionConfig, workspaceConfig, globalConfig) {
			return resolveEffectiveSubagentModel$1(settingsLayers(sessionConfig, workspaceConfig, globalConfig));
		}
		function resolveEffectiveSandbox(sessionConfig, workspaceConfig, globalConfig) {
			const effective = resolveEffectiveSandbox$1(settingsLayers(sessionConfig, workspaceConfig, globalConfig));
			return {
				mode: effective.mode,
				allow: [...effective.allow]
			};
		}
		//#endregion
		//#region src/client/utils/sessionScope.ts
		/**
		* Identity resolution for the page a Session-settings surface is rendering.
		*
		* The host exposes neither "current session" nor "recent workspace" as a
		* field, so both are recovered here, in one place, and the hero chip and the
		* view page cannot drift apart:
		*
		* - "current session" is the row the main view retains (`retainedBy.mainView`),
		*   which is exactly how the official `dsh-client-ui-session` picks it.
		* - "recent workspace" is derived from member-session recency, which is exactly
		*   the host's own `recentWorkspace()` rule.
		*/
		/** The row the main view currently retains. */
		function resolveMainSessionId(sessions) {
			const byId = sessions?.byId;
			if (byId) {
				for (const id of Object.keys(byId)) if ((byId[id]?.retainedBy?.mainView ?? 0) > 0) return id;
			}
		}
		/**
		* Most recently active workspace, mirroring the host's own tie-breaking:
		* latest member-session `updatedAt`, or the workspace's `createdAt` when it
		* holds none, with host order deciding ties.
		*
		* @returns the workspace id, or `undefined` when there is nothing to rank.
		*/
		function resolveRecentWorkspaceId(workspaces, sessions) {
			const items = workspaces?.items;
			if (!Array.isArray(items) || items.length === 0) return void 0;
			const byId = sessions?.byId ?? {};
			let selected;
			let selectedTime = Number.NEGATIVE_INFINITY;
			for (const workspace of items) {
				const id = workspace?.workspaceId ?? workspace?.id;
				if (!id) continue;
				let latest = Number.NEGATIVE_INFINITY;
				for (const sessionId of workspace.sessionIds ?? []) {
					const updatedAt = byId[sessionId]?.updatedAt;
					if (typeof updatedAt === "number") latest = Math.max(latest, updatedAt);
				}
				if (latest === Number.NEGATIVE_INFINITY) {
					const created = Date.parse(workspace.createdAt ?? "");
					latest = Number.isNaN(created) ? Number.NEGATIVE_INFINITY : created;
				}
				if (selected === void 0 || latest > selectedTime) {
					selected = id;
					selectedTime = latest;
				}
			}
			return selected;
		}
		/**
		* Resolve the workspace a Session-settings page belongs to.
		*
		* Priority: an explicitly named workspace, then an explicitly named session's
		* membership, then the main-view session's membership (by `sessionIds`, then by
		* `cwd`), then workspace recency.
		*
		* There is deliberately NO "first workspace in the list" fallback. A page that
		* cannot establish a workspace must say so — the workspace tab disables itself
		* and no workspace chip renders — because naming an arbitrary workspace is how
		* a switch came to look like it had been ignored.
		*
		* @returns the owning workspace, or `undefined` when none can be established.
		*/
		function resolvePageWorkspace({ sessions, workspaces, sessionId, workspaceId }) {
			const items = workspaces?.items;
			if (!Array.isArray(items) || items.length === 0) return void 0;
			const byWorkspaceId = (id) => id ? items.find((w) => w?.workspaceId === id || w?.id === id) : void 0;
			const bySession = (id) => {
				if (!id) return void 0;
				const member = items.find((w) => Array.isArray(w?.sessionIds) && w.sessionIds.includes(id));
				if (member) return member;
				const cwd = sessions?.byId?.[id]?.cwd;
				if (!cwd) return void 0;
				return items.find((w) => w?.path === cwd || w?.cwd === cwd);
			};
			const explicit = byWorkspaceId(workspaceId) ?? bySession(sessionId);
			if (explicit) return explicit;
			const fromMain = bySession(resolveMainSessionId(sessions));
			if (fromMain) return fromMain;
			return byWorkspaceId(resolveRecentWorkspaceId(workspaces, sessions));
		}
		//#endregion
		//#region src/client/session/settings-controller.ts
		/** How long a notice stays before it clears itself. */
		const NOTICE_MS = 3e3;
		/** A session entry that inherits from the workspace. */
		const sessionDraft = () => ({
			...DEFAULT_SESSION_SETTINGS,
			general: { ...DEFAULT_SESSION_SETTINGS.general },
			subagentModel: { ...DEFAULT_SESSION_SETTINGS.subagentModel },
			mcp: { ...DEFAULT_SESSION_SETTINGS.mcp },
			skills: { ...DEFAULT_SESSION_SETTINGS.skills },
			sandbox: { ...DEFAULT_SESSION_SETTINGS.sandbox }
		});
		const workspaceDraft = () => ({
			general: { mode: "global" },
			subagentModel: { mode: "global" },
			mcp: { mode: "global" },
			skills: { mode: "global" },
			sandbox: { mode: "global" }
		});
		const globalDraft = () => structuredClone(DEFAULT_GLOBAL_SETTINGS);
		/** Read the effective value of one domain from the three layers. */
		function effectiveDomain(layers, domain) {
			switch (domain) {
				case "general": return resolveEffectiveGeneral$1(layers);
				case "subagentModel": return resolveEffectiveSubagentModel$1(layers);
				case "mcp": return resolveEffectiveMcp(layers);
				case "skills": return resolveEffectiveSkills(layers);
				case "sandbox": return resolveEffectiveSandbox$1(layers);
			}
		}
		/**
		* The session settings controller: drafts, the scope ladder, save, and reset.
		*
		* Everything a page needs to edit settings lives behind eight members. The
		* scope dispatch that used to be repeated per domain in the page and the
		* 37-prop action hook are both gone: a caller names a domain, not a scope.
		*/
		function useSessionSettings(props) {
			const { t, sessionId, workspaceId: propWorkspaceId, workspaceTitle: propWorkspaceTitle, useSessions, useWorkspaces, onSave } = props;
			const identitySelector = (state) => state;
			const sessionsState = useSessions ? useSessions(identitySelector) : void 0;
			const workspacesState = useWorkspaces ? useWorkspaces(identitySelector) : void 0;
			const currentWorkspace = react.useMemo(() => resolvePageWorkspace({
				sessions: sessionsState,
				workspaces: workspacesState,
				sessionId,
				workspaceId: propWorkspaceId
			}), [
				sessionsState,
				workspacesState,
				propWorkspaceId,
				sessionId
			]);
			const workspaceId = propWorkspaceId ?? currentWorkspace?.workspaceId ?? currentWorkspace?.id ?? void 0;
			const workspaceTitle = propWorkspaceTitle ?? currentWorkspace?.title ?? currentWorkspace?.name ?? currentWorkspace?.path ?? void 0;
			const sessionScopeAvailable = Boolean(sessionId);
			const workspaceScopeAvailable = Boolean(workspaceId);
			/** The first usable scope, in preference order. */
			const defaultScope = react.useCallback(() => sessionScopeAvailable ? "session" : workspaceScopeAvailable ? "workspace" : "global", [sessionScopeAvailable, workspaceScopeAvailable]);
			const [scope, setScope] = react.useState(defaultScope);
			const chosenByUser = react.useRef(false);
			react.useEffect(() => {
				const enabled = scope === "session" ? sessionScopeAvailable : scope === "workspace" ? workspaceScopeAvailable : true;
				if (chosenByUser.current && enabled) return;
				setScope(defaultScope());
			}, [
				scope,
				defaultScope,
				sessionScopeAvailable,
				workspaceScopeAvailable
			]);
			const select = react.useCallback((next) => {
				chosenByUser.current = true;
				setScope(next);
			}, []);
			const [drafts, setDrafts] = react.useState(() => ({
				session: sessionDraft(),
				workspace: workspaceDraft(),
				global: globalDraft()
			}));
			const [hasSessionOverride, setHasSessionOverride] = react.useState(false);
			const [saving, setSaving] = react.useState(false);
			const [notice, setNotice] = react.useState(null);
			const [copiedId, setCopiedId] = react.useState(false);
			const copySessionId = react.useCallback(async () => {
				if (!sessionId) return;
				try {
					await navigator.clipboard.writeText(sessionId);
					setCopiedId(true);
					setTimeout(() => setCopiedId(false), 2e3);
				} catch {}
			}, [sessionId]);
			react.useEffect(() => {
				if (!notice) return;
				const timer = setTimeout(() => setNotice(null), NOTICE_MS);
				return () => clearTimeout(timer);
			}, [notice]);
			const layers = react.useMemo(() => settingsLayers(sessionId ? drafts.session : void 0, workspaceId ? drafts.workspace : void 0, drafts.global), [
				drafts,
				sessionId,
				workspaceId
			]);
			const draftFor = react.useCallback((domain) => {
				return (scope === "global" ? drafts.global : scope === "workspace" ? drafts.workspace : drafts.session)[domain];
			}, [drafts, scope]);
			const update = react.useCallback((domain, value) => {
				setDrafts((prev) => {
					const next = {
						...scope === "global" ? prev.global : scope === "workspace" ? prev.workspace : prev.session,
						[domain]: value
					};
					return {
						...prev,
						[scope]: next
					};
				});
			}, [scope]);
			const effective = react.useCallback((domain) => effectiveDomain(layers, domain), [layers]);
			/** Load the three layers from the host. */
			const load = react.useCallback(async () => {
				const params = new URLSearchParams();
				if (sessionId) params.set("sessionId", sessionId);
				else if (workspaceId) params.set("workspaceId", workspaceId);
				const query = params.toString();
				const url = `${API_ENDPOINTS.getSettings}${query ? `?${query}` : ""}`;
				try {
					const res = await fetch(url);
					if (!res.ok) {
						setNotice({
							kind: "error",
							message: t("sessionSettings.notice.error")
						});
						return;
					}
					const data = await res.json();
					if (!data?.ok) {
						setNotice({
							kind: "error",
							message: t("sessionSettings.notice.error") + (data?.error || "Unknown error")
						});
						return;
					}
					setDrafts({
						session: data.sessionConfig ?? sessionDraft(),
						workspace: data.workspaceConfig ?? workspaceDraft(),
						global: data.globalConfig ?? globalDraft()
					});
					setHasSessionOverride(isSessionCustomized$1(data.sessionConfig));
				} catch (err) {
					setNotice({
						kind: "error",
						message: t("sessionSettings.notice.error") + (err instanceof Error ? err.message : String(err))
					});
				}
			}, [
				sessionId,
				workspaceId,
				t
			]);
			react.useEffect(() => {
				load();
			}, [load]);
			/** The request body for one scope, or the reason it cannot be built. */
			const saveBody = react.useCallback(() => {
				if (scope === "global") return { body: {
					scope: "global",
					globalConfig: drafts.global
				} };
				if (scope === "workspace") {
					if (!workspaceId) return { error: t("sessionSettings.scopeTabs.noWorkspace") };
					return { body: {
						scope: "workspace",
						workspaceId,
						config: drafts.workspace
					} };
				}
				if (!sessionId) return { error: t("sessionSettings.scopeTabs.sessionDisabledHint") };
				return { body: {
					scope: "session",
					sessionId,
					config: drafts.session
				} };
			}, [
				scope,
				drafts,
				workspaceId,
				sessionId,
				t
			]);
			const post = react.useCallback(async (body) => {
				const res = await fetch(API_ENDPOINTS.saveSettings, {
					method: API_METHODS.saveSettings,
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(body)
				});
				const data = await res.json();
				return {
					ok: res.ok && Boolean(data?.ok),
					error: data?.error
				};
			}, []);
			return {
				scope,
				select,
				draft: draftFor,
				update,
				effective,
				save: react.useCallback(async () => {
					setSaving(true);
					try {
						const built = saveBody();
						if ("error" in built) {
							setNotice({
								kind: "error",
								message: built.error
							});
							return;
						}
						const result = await post(built.body);
						if (!result.ok) {
							setNotice({
								kind: "error",
								message: t("sessionSettings.notice.error") + (result.error || "Unknown")
							});
							return;
						}
						if (scope === "session") {
							setHasSessionOverride(isSessionCustomized$1(drafts.session));
							onSave?.(drafts.session);
						}
						setNotice({
							kind: "success",
							message: scope === "global" ? t("sessionSettings.notice.savedDefault") : scope === "workspace" ? t("sessionSettings.notice.savedWorkspace", { name: workspaceTitle || workspaceId || "" }) : t("sessionSettings.notice.saved")
						});
					} catch (err) {
						setNotice({
							kind: "error",
							message: t("sessionSettings.notice.error") + (err instanceof Error ? err.message : String(err))
						});
					} finally {
						setSaving(false);
					}
				}, [
					scope,
					drafts,
					post,
					saveBody,
					t,
					onSave,
					workspaceId,
					workspaceTitle
				]),
				reset: react.useCallback(async () => {
					setSaving(true);
					try {
						const body = {
							scope,
							isRestoringDefault: true
						};
						if (scope === "workspace") {
							if (!workspaceId) {
								setNotice({
									kind: "error",
									message: t("sessionSettings.scopeTabs.noWorkspace")
								});
								return;
							}
							body.workspaceId = workspaceId;
						} else if (scope === "session") {
							if (!sessionId) {
								setNotice({
									kind: "error",
									message: t("sessionSettings.scopeTabs.sessionDisabledHint")
								});
								return;
							}
							body.sessionId = sessionId;
						}
						const result = await post(body);
						if (!result.ok) {
							setNotice({
								kind: "error",
								message: t("sessionSettings.notice.error") + (result.error || "Unknown")
							});
							return;
						}
						setDrafts((prev) => ({
							...prev,
							[scope]: scope === "global" ? globalDraft() : scope === "workspace" ? workspaceDraft() : sessionDraft()
						}));
						if (scope === "session") setHasSessionOverride(false);
						setNotice({
							kind: "success",
							message: t("sessionSettings.notice.resetSuccess")
						});
					} catch (err) {
						setNotice({
							kind: "error",
							message: t("sessionSettings.notice.error") + (err instanceof Error ? err.message : String(err))
						});
					} finally {
						setSaving(false);
					}
				}, [
					scope,
					post,
					t,
					sessionId,
					workspaceId
				]),
				notice,
				layers: {
					session: sessionId ? drafts.session : void 0,
					workspace: workspaceId ? drafts.workspace : void 0,
					global: drafts.global
				},
				saving,
				copiedId,
				copySessionId,
				hasSessionOverride,
				sessionScopeAvailable,
				workspaceScopeAvailable,
				sessionId,
				workspaceId,
				workspaceTitle
			};
		}
		/**
		* The catalog half: model providers, MCP servers, skills, sandbox capability.
		*
		* Separate from the settings controller because these have their own refresh
		* moments (entering the MCP tab, pressing refresh) and never participate in a
		* draft.
		*/
		function useSessionCatalogs(props, sessionId) {
			const { remote, t } = props;
			const remoteRef = react.useRef(remote);
			remoteRef.current = remote;
			const [providers, setProviders] = react.useState([]);
			const [modelFailures, setModelFailures] = react.useState([]);
			const [loadingModels, setLoadingModels] = react.useState(false);
			const [officialSubagentModelSelection, setOfficialSubagentModelSelection] = react.useState(void 0);
			const [servers, setServers] = react.useState([]);
			const [skills, setSkills] = react.useState([]);
			const [refreshingSkills, setRefreshingSkills] = react.useState(false);
			const [refreshingClientId, setRefreshingClientId] = react.useState("");
			const [clientRefreshResults, setClientRefreshResults] = react.useState({});
			const [sandboxCapability, setSandboxCapability] = react.useState(void 0);
			const [sandboxSkipped, setSandboxSkipped] = react.useState([]);
			const [skillsPolicyFailures, setSkillsPolicyFailures] = react.useState([]);
			const [notice, setNotice] = react.useState(null);
			const reloadServers = react.useCallback(async () => {
				try {
					const res = await fetch(API_ENDPOINTS.mcpServersList);
					if (!res.ok) return;
					const data = await res.json();
					if (data?.ok && Array.isArray(data.servers)) setServers(data.servers);
				} catch {}
			}, []);
			const reloadSkills = react.useCallback(async () => {
				setRefreshingSkills(true);
				try {
					const qs = sessionId ? `?sessionId=${encodeURIComponent(sessionId)}` : "";
					const res = await fetch(`${API_ENDPOINTS.skills}${qs}`);
					if (!res.ok) return;
					const data = await res.json();
					if (data?.ok && Array.isArray(data.skills)) setSkills(data.skills);
				} catch {} finally {
					setRefreshingSkills(false);
				}
			}, [sessionId]);
			/**
			* Tear down and rebuild the official client for one server.
			*
			* Always asks for a rebuild: the server side no longer gates it on whether
			* the server is enabled in some scope, so a card whose toggle is still an
			* unsaved draft rebuilds exactly like a saved one. The verdict is the
			* remount's own — the probe opens a separate connection and cannot speak for
			* the long-lived client that is actually broken.
			*/
			const refreshClient = react.useCallback(async (server) => {
				setRefreshingClientId(server.id);
				try {
					const data = await (await fetch(API_ENDPOINTS.mcpServersProbe, {
						method: API_METHODS.mcpServersProbe,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							server: { id: server.id },
							remount: true
						})
					})).json();
					const remount = data?.remount;
					const ok = Boolean(remount?.ok);
					const message = data?.error || remount?.message || (ok ? "" : t("sessionSettings.mcp.notices.remountFailedUnknown"));
					setClientRefreshResults((prev) => ({
						...prev,
						[server.id]: {
							ok,
							message
						}
					}));
					if (data?.server) setServers((prev) => prev.map((s) => s.id === data.server?.id ? data.server : s));
					setNotice(ok ? remount?.message ? {
						kind: "success",
						message: t("sessionSettings.mcp.notices.remountPending", { name: remount?.name || server.name })
					} : {
						kind: "success",
						message: t("sessionSettings.mcp.notices.remountSuccess", {
							name: remount?.name || server.name,
							ms: remount?.durationMs ?? 0,
							tools: remount?.status?.connection?.state === "connected" ? remount.status.connection.toolCount : 0
						})
					} : {
						kind: "error",
						message: t("sessionSettings.mcp.notices.remountFailed", {
							name: server.name,
							message
						})
					});
				} catch (err) {
					setNotice({
						kind: "error",
						message: t("sessionSettings.mcp.notices.remountFailed", {
							name: server.name,
							message: err instanceof Error ? err.message : String(err)
						})
					});
				} finally {
					setRefreshingClientId("");
				}
			}, [t]);
			react.useEffect(() => {
				let mounted = true;
				async function loadModels() {
					const remoteModels = remoteRef.current?.models;
					if (!remoteModels) return;
					setLoadingModels(true);
					try {
						const catalog = await remoteModels.catalog();
						if (mounted && catalog?.ok && Array.isArray(catalog.value?.groups)) {
							setProviders(catalog.value.groups);
							setModelFailures(Array.isArray(catalog.value.failures) ? catalog.value.failures : []);
						}
					} catch {} finally {
						if (mounted) setLoadingModels(false);
					}
				}
				async function loadSandboxFacts() {
					try {
						const params = new URLSearchParams();
						if (sessionId) params.set("sessionId", sessionId);
						const query = params.toString();
						const res = await fetch(`${API_ENDPOINTS.getSettings}${query ? `?${query}` : ""}`);
						if (!res.ok) return;
						const data = await res.json();
						if (data?.ok && mounted) {
							setSandboxCapability(data.sandboxCapability);
							setSandboxSkipped(Array.isArray(data.sandboxSkipped) ? data.sandboxSkipped : []);
							setSkillsPolicyFailures(Array.isArray(data.skillsPolicyFailures) ? data.skillsPolicyFailures : []);
							setOfficialSubagentModelSelection(data.officialSubagentModelSelection);
						}
					} catch {}
				}
				loadModels();
				loadSandboxFacts();
				reloadServers();
				reloadSkills();
				return () => {
					mounted = false;
				};
			}, [
				sessionId,
				reloadServers,
				reloadSkills
			]);
			react.useEffect(() => {
				if (!notice) return;
				const timer = setTimeout(() => setNotice(null), NOTICE_MS);
				return () => clearTimeout(timer);
			}, [notice]);
			return {
				providers,
				modelFailures,
				loadingModels,
				officialSubagentModelSelection,
				servers,
				reloadServers,
				refreshingClientId,
				clientRefreshResults,
				refreshClient,
				skills,
				reloadSkills,
				refreshingSkills,
				sandboxCapability,
				sandboxSkipped,
				skillsPolicyFailures,
				notice,
				setNotice
			};
		}
		//#endregion
		//#region src/client/session/useSandboxTemplates.ts
		/**
		* The user-authored preset catalog.
		*
		* Presets live in their own store and are written immediately rather than on
		* the page's Save button: they are a deployment-wide asset shared by every
		* session, while the page's Save writes one scope's allow list. Letting that
		* button write them would make "which scope owns this template?" unanswerable.
		*
		* A failed read leaves the previous snapshot in place, matching the catalogs
		* controller: display data that momentarily fails should not blank a panel.
		*/
		function useSandboxTemplates() {
			const [templates, setTemplates] = react.useState([]);
			const [loading, setLoading] = react.useState(true);
			const [error, setError] = react.useState("");
			const reload = react.useCallback(async () => {
				setLoading(true);
				try {
					const res = await fetch(API_ENDPOINTS.sandboxTemplatesList);
					if (!res.ok) return;
					const data = await res.json();
					if (data?.ok && Array.isArray(data.templates)) setTemplates(data.templates);
				} catch {} finally {
					setLoading(false);
				}
			}, []);
			react.useEffect(() => {
				reload();
			}, [reload]);
			return {
				templates,
				loading,
				error,
				save: react.useCallback(async (template) => {
					try {
						const res = await fetch(API_ENDPOINTS.sandboxTemplatesSave, {
							method: API_METHODS.sandboxTemplatesSave,
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify({ template })
						});
						const data = await res.json();
						if (!res.ok || !data?.ok) {
							setError(data?.error || `HTTP ${res.status}`);
							return false;
						}
						if (Array.isArray(data.templates)) setTemplates(data.templates);
						setError("");
						return true;
					} catch (err) {
						setError(err instanceof Error ? err.message : String(err));
						return false;
					}
				}, []),
				remove: react.useCallback(async (id) => {
					try {
						const res = await fetch(API_ENDPOINTS.sandboxTemplatesRemove, {
							method: API_METHODS.sandboxTemplatesRemove,
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify({ id })
						});
						const data = await res.json();
						if (!res.ok || !data?.ok) {
							setError(data?.error || `HTTP ${res.status}`);
							return false;
						}
						if (Array.isArray(data.templates)) setTemplates(data.templates);
						setError("");
						return true;
					} catch (err) {
						setError(err instanceof Error ? err.message : String(err));
						return false;
					}
				}, []),
				reload
			};
		}
		//#endregion
		//#region src/client/session/sections/HeaderBar.ts
		const e$30 = react.createElement;
		function HeaderBar({ activeScope, sessionId, copiedId, currentWorkspaceTitle, currentWorkspace, onCopySessionId, onClose, t }) {
			const hasMeta = Boolean(sessionId || currentWorkspaceTitle);
			const titleText = activeScope === "workspace" ? t("sessionSettings.titles.workspace") : activeScope === "global" ? t("sessionSettings.titles.global") : t("sessionSettings.titles.session");
			return e$30("div", { className: "dsh-session-view-header" }, e$30("div", { className: "dsh-session-view-header-left" }, e$30("h2", { className: "dsh-session-view-title" }, titleText), hasMeta ? e$30("div", { className: "dsh-session-view-header-meta" }, sessionId ? e$30("button", {
				type: "button",
				className: `dsh-session-id-chip ${copiedId ? "copied" : ""}`,
				onClick: onCopySessionId,
				title: t("sessionSettings.action.copyId")
			}, copiedId ? e$30(_deepseek_ai_dsh_client_ui_primitives_client.IconCheckOutlineMedium, { size: 13 }) : e$30(_deepseek_ai_dsh_client_ui_primitives_client.IconCopyOutlineMedium, { size: 13 }), e$30("span", null, copiedId ? t("sessionSettings.idCopied") : sessionId)) : null, currentWorkspaceTitle ? e$30("span", {
				className: "dsh-session-id-chip dsh-header-workspace-chip",
				title: currentWorkspace?.path || currentWorkspaceTitle
			}, `${t("sessionSettings.scope.workspaceLabel")}: ${currentWorkspaceTitle}`) : null) : null), onClose ? e$30("button", {
				type: "button",
				className: "dsh-sam-close-btn",
				onClick: onClose,
				title: t("sessionSettings.action.close")
			}, e$30(_deepseek_ai_dsh_client_ui_primitives_client.IconCloseOutlineMedium, { size: 16 })) : null);
		}
		//#endregion
		//#region src/client/session/sections/NavigationSidebar.ts
		const e$29 = react.createElement;
		function NavigationSidebar({ activeNav, onNavChange, generalCopyOnFork = true, modelConfig, effectiveActiveMcpCount, effectiveActiveSkillsCount, availableSkills, sandboxAllowCount = 0, t }) {
			return e$29("div", { className: "dsh-session-view-sidebar" }, e$29("button", {
				type: "button",
				className: `dsh-view-sidebar-item ${activeNav === "general" ? "active" : ""}`,
				onClick: () => onNavChange("general")
			}, e$29("div", { className: "dsh-view-item-icon" }, e$29(_deepseek_ai_dsh_client_ui_primitives_client.IconSettingsOutlineMedium, { size: 16 })), e$29("span", { className: "dsh-view-item-title" }, t("sessionSettings.nav.generalTitle")), e$29("span", { className: `dsh-view-item-badge ${generalCopyOnFork ? "highlight" : ""}` }, generalCopyOnFork ? t("sessionSettings.status.on") : t("sessionSettings.status.off"))), e$29("button", {
				type: "button",
				className: `dsh-view-sidebar-item ${activeNav === "model" ? "active" : ""}`,
				onClick: () => onNavChange("model")
			}, e$29("div", { className: "dsh-view-item-icon" }, e$29(_deepseek_ai_dsh_client_ui_primitives_client.IconAgentPresetOutlineMedium, { size: 16 })), e$29("span", { className: "dsh-view-item-title" }, t("sessionSettings.nav.modelTitle")), e$29("span", { className: "dsh-view-item-badge" }, modelConfig?.mode === "custom" ? modelConfig.inherit ? t("sessionSettings.status.inherit") : modelConfig.model?.model || t("sessionSettings.status.custom") : modelConfig?.mode === "workspace" ? t("sessionSettings.status.workspace") : t("sessionSettings.status.default"))), e$29("button", {
				type: "button",
				className: `dsh-view-sidebar-item ${activeNav === "mcp" ? "active" : ""}`,
				onClick: () => onNavChange("mcp")
			}, e$29("div", { className: "dsh-view-item-icon" }, e$29(_deepseek_ai_dsh_client_ui_primitives_client.IconCodeOutlineMedium, { size: 16 })), e$29("span", { className: "dsh-view-item-title" }, t("sessionSettings.nav.mcpTitle")), e$29("span", { className: `dsh-view-item-badge ${effectiveActiveMcpCount > 0 ? "highlight" : ""}` }, effectiveActiveMcpCount > 0 ? `${effectiveActiveMcpCount} MCP` : t("sessionSettings.status.none"))), e$29("button", {
				type: "button",
				className: `dsh-view-sidebar-item ${activeNav === "skills" ? "active" : ""}`,
				onClick: () => onNavChange("skills")
			}, e$29("div", { className: "dsh-view-item-icon" }, e$29(_deepseek_ai_dsh_client_ui_primitives_client.IconSkillOutlineMedium, { size: 16 })), e$29("span", { className: "dsh-view-item-title" }, t("sessionSettings.nav.skillsTitle")), e$29("span", { className: `dsh-view-item-badge ${effectiveActiveSkillsCount > 0 ? "highlight" : ""}` }, (availableSkills || []).length > 0 ? `${effectiveActiveSkillsCount}/${availableSkills.length}` : t("sessionSettings.status.none"))), e$29("button", {
				type: "button",
				className: `dsh-view-sidebar-item ${activeNav === "sandbox" ? "active" : ""}`,
				onClick: () => onNavChange("sandbox")
			}, e$29("div", { className: "dsh-view-item-icon" }, e$29(_deepseek_ai_dsh_client_ui_primitives_client.IconShieldOutlineMedium, { size: 16 })), e$29("span", { className: "dsh-view-item-title" }, t("sessionSettings.nav.sandboxTitle")), e$29("span", { className: `dsh-view-item-badge ${sandboxAllowCount > 0 ? "highlight" : ""}` }, sandboxAllowCount > 0 ? `${sandboxAllowCount}` : t("sessionSettings.status.none"))));
		}
		//#endregion
		//#region src/client/session/sections/GeneralSection.ts
		const e$28 = react.createElement;
		function GeneralSection({ scope = "session", generalConfig, currentWorkspaceId, workspaceSettings, globalConfig, onGeneralModeChange, onCopyConfigOnForkChange, t }) {
			const activeSourceMode = sourceModeFor(scope, generalConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const own = { general: generalConfig };
			const effectiveGeneral = resolveEffectiveGeneral(scope === "session" ? own : void 0, scope === "workspace" ? own : scope === "session" ? workspaceSettings : void 0, scope === "global" ? own : globalConfig);
			const isCopyConfigOnFork = isReadonly ? effectiveGeneral.copyConfigOnFork : generalConfig?.copyConfigOnFork ?? effectiveGeneral.copyConfigOnFork;
			const sourceTabs = scope === "session" ? [
				...currentWorkspaceId ? [{
					key: "workspace",
					label: t("sessionSettings.sourceTabs.workspace"),
					active: activeSourceMode === "workspace",
					onClick: () => onGeneralModeChange("workspace")
				}] : [],
				{
					key: "global",
					label: t("sessionSettings.sourceTabs.global"),
					active: activeSourceMode === "global",
					onClick: () => onGeneralModeChange("global")
				},
				{
					key: "custom",
					label: t("sessionSettings.sourceTabs.custom"),
					active: activeSourceMode === "custom",
					onClick: () => onGeneralModeChange("custom")
				}
			] : scope === "workspace" ? [{
				key: "global",
				label: t("sessionSettings.sourceTabs.global"),
				active: activeSourceMode === "global",
				onClick: () => onGeneralModeChange("global")
			}, {
				key: "custom",
				label: t("sessionSettings.sourceTabs.workspaceCustom"),
				active: activeSourceMode === "custom",
				onClick: () => onGeneralModeChange("custom")
			}] : [];
			const handleToggleCopyOnFork = () => {
				if (isReadonly) return;
				onCopyConfigOnForkChange(!isCopyConfigOnFork);
			};
			return e$28("div", { className: "dsh-view-content-inner" }, sourceTabs.length > 0 ? e$28("div", { className: "dsh-source-tabs-wrap" }, e$28("div", { className: "dsh-source-tabs-label" }, t("sessionSettings.sourceTabs.label")), e$28("div", {
				className: "dsh-source-tabs-nav",
				role: "tablist"
			}, sourceTabs.map((tab) => e$28("button", {
				key: tab.key,
				type: "button",
				role: "tab",
				"aria-selected": tab.active,
				className: `dsh-source-tab-btn ${tab.active ? "active" : ""}`,
				onClick: tab.onClick
			}, tab.label)))) : null, e$28("div", { className: "dsh-session-skills-box" }, e$28("div", { className: "dsh-sandbox-head" }, e$28("div", { className: "dsh-sandbox-title" }, t("sessionSettings.general.title")), e$28("div", { className: "dsh-sandbox-subtitle" }, t("sessionSettings.general.subtitle"))), e$28("div", {
				className: `dsh-mcp-switch-card ${isCopyConfigOnFork ? "active" : ""} ${isReadonly ? "readonly" : ""}`,
				tabIndex: isReadonly ? -1 : 0,
				role: "switch",
				"aria-checked": isCopyConfigOnFork,
				"aria-disabled": isReadonly,
				onClick: handleToggleCopyOnFork,
				onKeyDown: (evt) => {
					if (!isReadonly && (evt.key === " " || evt.key === "Enter")) {
						evt.preventDefault();
						handleToggleCopyOnFork();
					}
				}
			}, e$28("div", { className: "dsh-mcp-switch-text" }, e$28("div", { className: "dsh-mcp-switch-title" }, t("sessionSettings.general.copyConfigOnFork.title")), e$28("div", { className: "dsh-mcp-switch-desc" }, t("sessionSettings.general.copyConfigOnFork.desc"))), e$28("button", {
				type: "button",
				className: `dsh-mcp-switch-btn ${isCopyConfigOnFork ? "active" : ""}`,
				tabIndex: -1,
				disabled: isReadonly,
				"aria-hidden": "true"
			}, e$28("span", { className: "dsh-mcp-switch-thumb" })))));
		}
		//#endregion
		//#region src/client/utils/string.ts
		function capitalize(s) {
			if (!s) return "";
			return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
		}
		function effortLabel(t, effortId) {
			const translated = t(`sessionSettings.field.reasoning${capitalize(effortId)}`);
			return translated && !translated.startsWith("sessionSettings.field.") ? translated : effortId;
		}
		function formatProtocolTitle(info, t) {
			if (!info) return void 0;
			const parts = [];
			if (info.name) parts.push(info.name);
			if (info.version) parts.push(info.version);
			if (info.protocolVersion) {
				let protoStr = `MCP Protocol: ${info.protocolVersion}`;
				if (info.supportedVersions && info.supportedVersions.length > 0) {
					const vers = info.supportedVersions.join(", ");
					protoStr += t ? t("mcpServers.supportedVersions", { versions: vers }) : ` (Supported: ${vers})`;
				}
				parts.push(protoStr);
			}
			return parts.join(" | ") || void 0;
		}
		//#endregion
		//#region src/client/utils/skillSource.ts
		function getSkillSourceMeta(skill, t) {
			if (!skill) return {
				sourceClass: "source-user",
				sourceLabel: t("sessionSettings.skills.sourceUser")
			};
			const isRuntime = Boolean(skill.isRuntime);
			const source = (skill.source || "").toLowerCase();
			if (isRuntime) return {
				sourceClass: "source-runtime",
				sourceLabel: t("sessionSettings.skills.sourceRuntime")
			};
			if (source.includes("project")) return {
				sourceClass: "source-project",
				sourceLabel: t("sessionSettings.skills.sourceProject")
			};
			if (source.includes("user")) return {
				sourceClass: "source-user",
				sourceLabel: t("sessionSettings.skills.sourceUser")
			};
			if (source === "bundled") return {
				sourceClass: "source-bundled",
				sourceLabel: t("sessionSettings.skills.sourceBundled")
			};
			return {
				sourceClass: "source-runtime",
				sourceLabel: t("sessionSettings.skills.sourceRuntime")
			};
		}
		//#endregion
		//#region src/client/utils/args.ts
		/**
		* Arguments textarea <-> argument list round-trip.
		*
		* The textarea cannot be a direct projection of the parsed array: trimming and
		* blank-line dropping happen on every parse, so re-rendering the parsed result
		* would erase a trailing space or a trailing empty line the instant it was
		* typed, making both impossible to enter. Instead the field keeps a raw draft
		* and only falls back to the parsed view when something other than this field
		* changed the arguments.
		*/
		/** Parse the textarea: one argument per line, blank lines dropped. */
		function parseArgs(text) {
			return text.split("\n").map((line) => line.trim()).filter(Boolean);
		}
		/** Compare two argument lists exactly (order included). */
		function sameArgs(a, b) {
			return a.length === b.length && a.every((value, index) => value === b[index]);
		}
		/**
		* The draft the textarea should render.
		*
		* While the draft still parses to `args` it is kept verbatim, so characters the
		* parser normalizes away (a trailing space or blank line mid-edit) stay on
		* screen. Once the two disagree — another server was loaded, or a field was
		* populated externally — `args` wins.
		* @param draft - the text currently shown in the field.
		* @param args - the authoritative parsed arguments.
		* @returns the text to render.
		*/
		function reconcileArgsDraft(draft, args) {
			return sameArgs(parseArgs(draft), args) ? draft : args.join("\n");
		}
		//#endregion
		//#region src/client/utils/mcpRuntime.ts
		/** Classify the server's runtime unavailability, or undefined when healthy/progressing. */
		function mcpClientIssueKind(server) {
			const runtime = server.runtime;
			if (!runtime) return void 0;
			if (runtime.lastError) return "activation";
			const connection = runtime.connection;
			if (!connection) return void 0;
			switch (connection.state) {
				case "failed":
				case "waiting-credentials":
				case "waiting-authorization":
				case "closed": return connection.state;
				default: return;
			}
		}
		/** The reason to show beside an unavailable server, or undefined when healthy. */
		function mcpClientFailureReason(server) {
			const runtime = server.runtime;
			if (!runtime) return void 0;
			if (runtime.lastError) return runtime.lastError;
			const connection = runtime.connection;
			if (!connection) return void 0;
			switch (connection.state) {
				case "failed": return connection.reason === "unclosed-generation" ? "This server's previous connection could not be confirmed closed; the host blocks replacement until it restarts." : connection.lastError ?? `Connection stopped (${connection.reason}).`;
				case "waiting-credentials": return connection.lastError;
				case "waiting-authorization": return connection.lastError || `Waiting for OAuth authorization (${connection.reason}).`;
				case "closed": return "The connection is closed.";
				default: return;
			}
		}
		//#endregion
		//#region src/client/utils/mcpPrimitives.ts
		/**
		* Label for an entry whose text was truncated at the server's size cap.
		*
		* The server is authoritative about the cap; the client only reports it, so the
		* wording lives here and both panels share one phrasing.
		*/
		const TRUNCATED_LABEL = "已截断";
		/**
		* Normalize one discovery response into the lists the panels render.
		*
		* The probe collects tools, resources, templates, and prompts over a SINGLE
		* connection, so any caller holding that response already has all four. Both
		* plugin halves fold through here so the two cannot disagree about the shape.
		*
		* @param data - a raw probe, `toolview`, or list response.
		* @returns the normalized lists, with absent fields as empty arrays.
		*/
		function listsFromResponse(data) {
			return {
				resources: Array.isArray(data.resourceDetails) ? data.resourceDetails : [],
				resourceTemplates: Array.isArray(data.resourceTemplateDetails) ? data.resourceTemplateDetails : [],
				prompts: Array.isArray(data.promptDetails) ? data.promptDetails : [],
				capabilities: data.capabilities
			};
		}
		/**
		* Template variable names that still need a value.
		*
		* Mirrors the server's own validation so the read button is disabled before a
		* request that would be refused anyway. The server re-checks independently: this
		* is affordance, not enforcement, and the two must agree on `trim()` semantics
		* or the button would enable a read the server then rejects.
		*
		* @param variableNames - names the template declares (server-parsed).
		* @param values - current form values.
		* @returns names that are absent or whitespace-only, in template order.
		*/
		function missingTemplateVariables(variableNames, values) {
			return variableNames.filter((name) => {
				const value = values[name];
				return typeof value !== "string" || value.trim().length === 0;
			});
		}
		/** Human label for one resource, preferring the server's friendly name. */
		function resourceLabel(resource) {
			return resource.title || resource.name || resource.uri;
		}
		/**
		* Render a resource's contents as display text.
		*
		* Binary payloads arrive as a byte count rather than base64 (the server strips
		* them), so this reports the size instead of pretending to show content.
		*
		* @param contents - entries from a resource read.
		* @returns one labelled block per entry, joined by blank lines.
		*/
		function renderResourceContents(contents) {
			if (contents.length === 0) return "";
			return contents.map((entry) => {
				return `${[entry.uri, entry.mimeType].filter(Boolean).join("  ")}\n${typeof entry.text === "string" ? entry.text : typeof entry.blobBytes === "number" ? `[二进制资源: ${entry.blobBytes} 字节 (base64)] 二进制内容不会传输到前端。` : "[无内容]"}${entry.truncated ? `\n… (${TRUNCATED_LABEL})` : ""}`;
			}).join("\n\n");
		}
		/**
		* Describe one prompt content block for display.
		*
		* Text passes through. Image, audio, and embedded-resource blocks were already
		* reduced to descriptions server-side, so this only supplies a fallback for a
		* block the server could not classify.
		*/
		function describePromptBlock(block) {
			if (block.type === "text") {
				const text = block.text ?? "";
				return block.truncated ? `${text}\n… (${TRUNCATED_LABEL})` : text;
			}
			const base = block.description || `不支持的内容类型: ${block.type}`;
			return block.mimeType ? `${base} (${block.mimeType})` : base;
		}
		/**
		* Flatten prompt messages into one plain-text transcript.
		*
		* Role boundaries are preserved as labels because a prompt's meaning often
		* depends on which turn a block belongs to, and the copy button should not
		* silently merge an assistant instruction into user text.
		*
		* @param messages - role-tagged messages from a prompt fetch.
		* @returns the transcript, or an empty string when there is nothing to show.
		*/
		function renderPromptMessages(messages) {
			if (messages.length === 0) return "";
			return messages.map((message) => {
				return `## ${message.role === "assistant" ? "assistant" : "user"}\n${message.blocks.map(describePromptBlock).join("\n")}`;
			}).join("\n\n");
		}
		/**
		* Whether a template can be acted on right now.
		*
		* @param template - the template row.
		* @param values - current form values for its variables.
		* @returns true when no variable is missing.
		*/
		function isTemplateReady(template, values) {
			return missingTemplateVariables(template.variableNames, values).length === 0;
		}
		//#endregion
		//#region src/client/session/sections/SubagentModelSection.ts
		const e$27 = react.createElement;
		function renderOfficialGlobalView(official, t) {
			const allowedRoutes = official?.allowedRoutes ?? [];
			const defaultRoute = official?.defaultRoute;
			return e$27("div", { className: "dsh-view-content-inner" }, e$27("div", { className: "dsh-sam-official-card" }, e$27("div", { className: "dsh-sam-official-header" }, e$27("div", { className: "dsh-sam-official-title-wrap" }, e$27("div", { className: "dsh-sam-mode-title" }, t("sessionSettings.officialSubagent.title")), e$27("span", { className: "dsh-sam-title-badge default" }, t("sessionSettings.sourceTabs.readonlyViewOnly"))), e$27("div", { className: "dsh-sam-mode-desc" }, t("sessionSettings.officialSubagent.desc"))), !official || !official.available ? e$27("div", {
				className: "dsh-sam-official-alert warning",
				role: "note"
			}, t("sessionSettings.officialSubagent.unavailable")) : e$27(react.Fragment, null, official.invalidSettingsError ? e$27("div", {
				className: "dsh-sam-official-alert error",
				role: "alert"
			}, e$27("strong", null, t("sessionSettings.officialSubagent.invalidSettings")), e$27("span", null, official.invalidSettingsError)) : null, e$27("div", { className: "dsh-sam-official-rows" }, e$27("div", { className: "dsh-sam-official-row" }, e$27("span", { className: "dsh-sam-official-label" }, t("sessionSettings.officialSubagent.selectionEnabled")), e$27("span", { className: `dsh-sam-title-badge ${official.enabled ? "workspace" : "default"}` }, official.enabled ? t("sessionSettings.officialSubagent.enabledOn") : t("sessionSettings.officialSubagent.enabledOff"))), e$27("div", { className: "dsh-sam-official-row" }, e$27("span", { className: "dsh-sam-official-label" }, t("sessionSettings.officialSubagent.defaultRoute")), defaultRoute ? e$27("code", { className: "dsh-sam-effective-model-value" }, `${defaultRoute.provider} / ${defaultRoute.model}`) : e$27("span", { className: "dsh-sam-mode-desc" }, t("sessionSettings.officialSubagent.defaultRouteInherit"))), e$27("div", { className: "dsh-sam-official-row column" }, e$27("div", { className: "dsh-sam-official-row-head" }, e$27("span", { className: "dsh-sam-official-label" }, t("sessionSettings.officialSubagent.allowedRoutes")), e$27("span", { className: "dsh-sam-title-badge inherit" }, t("sessionSettings.officialSubagent.allowedRoutesCount", { count: allowedRoutes.length }))), allowedRoutes.length > 0 ? e$27("div", { className: "dsh-sam-official-routes" }, allowedRoutes.map((route) => e$27("code", {
				key: `${route.provider}/${route.model}`,
				className: "dsh-sam-official-route-chip"
			}, `${route.provider} / ${route.model}`))) : e$27("span", { className: "dsh-sam-mode-desc" }, t("sessionSettings.officialSubagent.noAllowedRoutes"))))), e$27("div", { className: "dsh-sam-official-hint" }, t("sessionSettings.officialSubagent.manageHint"))));
		}
		function SubagentModelSection({ scope = "session", modelConfig, providers, modelFailures = [], loadingModels = false, officialSubagentModelSelection, currentWorkspaceId, workspaceSettings, globalConfig, onModelModeChange, onProviderChange, onModelSelectChange, onReasoningEffortChange, onAllowAgentSelectModelChange, onOverrideForkModelChange, t }) {
			if (scope === "global") return renderOfficialGlobalView(officialSubagentModelSelection, t);
			const activeSourceMode = sourceModeFor(scope, modelConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const effectiveModelConfig = resolveEffectiveSubagentModel({
				general: {},
				subagentModel: modelConfig,
				mcp: {},
				skills: {},
				sandbox: {}
			}, workspaceSettings, globalConfig);
			const isSpecifyModel = !(isReadonly ? effectiveModelConfig.inherit !== false : modelConfig?.mode === "custom" ? Boolean(modelConfig.inherit) : true);
			const currentProvider = isReadonly ? effectiveModelConfig.model?.provider || "" : modelConfig?.model?.provider || "";
			const currentModel = isReadonly ? effectiveModelConfig.model?.model || "" : modelConfig?.model?.model || "";
			const currentEffort = isReadonly ? effectiveModelConfig.model?.reasoningEffort || "" : modelConfig?.model?.reasoningEffort || "";
			const currentProviderGroup = Array.isArray(providers) ? providers.find((g) => g.id === currentProvider) : null;
			const availableEfforts = (Array.isArray(currentProviderGroup?.models) ? currentProviderGroup.models.find((m) => m.id === currentModel) : null)?.reasoning?.efforts ?? [];
			const isAllowAgentSelect = isReadonly ? effectiveModelConfig.allowAgentSelectModel !== false : modelConfig?.allowAgentSelectModel !== void 0 ? modelConfig.allowAgentSelectModel !== false : effectiveModelConfig.allowAgentSelectModel !== false;
			const isOverrideFork = isReadonly ? effectiveModelConfig.overrideForkModel === true : modelConfig?.overrideForkModel !== void 0 ? modelConfig.overrideForkModel === true : effectiveModelConfig.overrideForkModel === true;
			const handleToggleSpecifyModel = () => {
				if (isReadonly) return;
				if (isSpecifyModel) onModelModeChange("inherit");
				else onModelModeChange("custom");
			};
			const sourceTabs = scope === "session" ? [
				...currentWorkspaceId ? [{
					key: "workspace",
					label: t("sessionSettings.sourceTabs.workspace"),
					active: activeSourceMode === "workspace",
					onClick: () => onModelModeChange("workspace")
				}] : [],
				{
					key: "global",
					label: t("sessionSettings.sourceTabs.global"),
					active: activeSourceMode === "global",
					onClick: () => onModelModeChange("global")
				},
				{
					key: "custom",
					label: t("sessionSettings.sourceTabs.custom"),
					active: activeSourceMode === "custom",
					onClick: () => onModelModeChange("custom")
				}
			] : scope === "workspace" ? [{
				key: "global",
				label: t("sessionSettings.sourceTabs.global"),
				active: activeSourceMode === "global",
				onClick: () => onModelModeChange("global")
			}, {
				key: "custom",
				label: t("sessionSettings.sourceTabs.workspaceCustom"),
				active: activeSourceMode === "custom",
				onClick: () => onModelModeChange("custom")
			}] : [];
			return e$27("div", { className: "dsh-view-content-inner" }, sourceTabs.length > 0 ? e$27("div", { className: "dsh-source-tabs-wrap" }, e$27("div", { className: "dsh-source-tabs-label" }, t("sessionSettings.sourceTabs.label")), e$27("div", {
				className: "dsh-source-tabs-nav",
				role: "tablist"
			}, sourceTabs.map((tab) => e$27("button", {
				key: tab.key,
				type: "button",
				role: "tab",
				"aria-selected": tab.active,
				className: `dsh-source-tab-btn ${tab.active ? "active" : ""}`,
				onClick: tab.onClick
			}, tab.label)))) : null, e$27("div", {
				className: `dsh-mcp-switch-card ${isAllowAgentSelect ? "active" : ""} ${isReadonly ? "readonly" : ""}`,
				style: { marginBottom: 12 },
				tabIndex: isReadonly ? -1 : 0,
				role: "switch",
				"aria-checked": isAllowAgentSelect,
				onClick: () => {
					if (!isReadonly && onAllowAgentSelectModelChange) onAllowAgentSelectModelChange(!isAllowAgentSelect);
				},
				onKeyDown: (evt) => {
					if (!isReadonly && (evt.key === " " || evt.key === "Enter")) {
						evt.preventDefault();
						if (onAllowAgentSelectModelChange) onAllowAgentSelectModelChange(!isAllowAgentSelect);
					}
				}
			}, e$27("div", { className: "dsh-mcp-switch-text" }, e$27("div", { className: "dsh-mcp-switch-title" }, t("sessionSettings.switch.allowAgentSelectModel.title")), e$27("div", { className: "dsh-mcp-switch-desc" }, t("sessionSettings.switch.allowAgentSelectModel.desc"))), e$27("button", {
				type: "button",
				className: `dsh-mcp-switch-btn ${isAllowAgentSelect ? "active" : ""}`,
				tabIndex: -1,
				disabled: isReadonly,
				"aria-hidden": "true"
			}, e$27("span", { className: "dsh-mcp-switch-thumb" }))), e$27("div", {
				className: `dsh-mcp-switch-card ${isOverrideFork ? "active" : ""} ${isReadonly ? "readonly" : ""}`,
				style: { marginBottom: 12 },
				tabIndex: isReadonly ? -1 : 0,
				role: "switch",
				"aria-checked": isOverrideFork,
				onClick: () => {
					if (!isReadonly && onOverrideForkModelChange) onOverrideForkModelChange(!isOverrideFork);
				},
				onKeyDown: (evt) => {
					if (!isReadonly && (evt.key === " " || evt.key === "Enter")) {
						evt.preventDefault();
						if (onOverrideForkModelChange) onOverrideForkModelChange(!isOverrideFork);
					}
				}
			}, e$27("div", { className: "dsh-mcp-switch-text" }, e$27("div", { className: "dsh-mcp-switch-title" }, t("sessionSettings.switch.overrideForkModel.title")), e$27("div", { className: "dsh-mcp-switch-desc" }, t("sessionSettings.switch.overrideForkModel.desc"))), e$27("button", {
				type: "button",
				className: `dsh-mcp-switch-btn ${isOverrideFork ? "active" : ""}`,
				tabIndex: -1,
				disabled: isReadonly,
				"aria-hidden": "true"
			}, e$27("span", { className: "dsh-mcp-switch-thumb" }))), e$27("div", {
				className: `dsh-mcp-switch-card ${isSpecifyModel ? "active" : ""} ${isReadonly ? "readonly" : ""}`,
				style: { marginBottom: isSpecifyModel ? 10 : 16 },
				tabIndex: isReadonly ? -1 : 0,
				role: "switch",
				"aria-checked": isSpecifyModel,
				onClick: handleToggleSpecifyModel,
				onKeyDown: (evt) => {
					if (!isReadonly && (evt.key === " " || evt.key === "Enter")) {
						evt.preventDefault();
						handleToggleSpecifyModel();
					}
				}
			}, e$27("div", { className: "dsh-mcp-switch-text" }, e$27("div", { className: "dsh-mcp-switch-title" }, t("sessionSettings.switch.specifySubagentModel.title")), e$27("div", { className: "dsh-mcp-switch-desc" }, t("sessionSettings.switch.specifySubagentModel.desc"))), e$27("button", {
				type: "button",
				className: `dsh-mcp-switch-btn ${isSpecifyModel ? "active" : ""}`,
				tabIndex: -1,
				disabled: isReadonly,
				"aria-hidden": "true"
			}, e$27("span", { className: "dsh-mcp-switch-thumb" }))), isSpecifyModel ? e$27("div", {
				className: "dsh-sam-fields-panel",
				style: { marginBottom: 16 }
			}, modelFailures.length > 0 ? e$27("div", {
				className: "dsh-sam-official-alert warning",
				role: "note"
			}, e$27("strong", null, t("sessionSettings.officialSubagent.catalogFailuresTitle")), ...modelFailures.map((failure) => e$27("div", {
				key: failure.id,
				className: "dsh-sam-catalog-failure-row"
			}, e$27("code", null, failure.name && failure.name !== failure.id ? `${failure.name} (${failure.id})` : failure.id), e$27("span", null, failure.message)))) : null, e$27("div", { className: "dsh-sam-field-group" }, e$27("label", { className: "dsh-sam-field-label" }, t("sessionSettings.field.provider")), e$27("select", {
				className: "dsh-sam-select",
				value: currentProvider,
				disabled: isReadonly || loadingModels || providers.length === 0,
				onChange: (evt) => {
					if (!isReadonly) onProviderChange(evt.target.value);
				}
			}, loadingModels ? e$27("option", {
				value: "",
				disabled: true
			}, t("sessionSettings.field.loadingModels")) : providers.length === 0 ? e$27("option", {
				value: "",
				disabled: true
			}, t("sessionSettings.field.noModelsFound")) : !currentProvider ? e$27("option", {
				value: "",
				disabled: true
			}, t("sessionSettings.field.providerPlaceholder")) : null, providers.map((p) => e$27("option", {
				key: p.id,
				value: p.id
			}, p.name && p.name !== p.id ? `${p.name} (${p.id})` : p.name || p.id)), currentProvider && !providers.some((p) => p.id === currentProvider) ? e$27("option", {
				key: currentProvider,
				value: currentProvider
			}, currentProvider) : null)), e$27("div", { className: "dsh-sam-field-group" }, e$27("label", { className: "dsh-sam-field-label" }, t("sessionSettings.field.model")), e$27("select", {
				className: "dsh-sam-select",
				value: currentModel,
				disabled: isReadonly || loadingModels || !currentProvider || !currentProviderGroup?.models?.length,
				onChange: (evt) => {
					if (!isReadonly) onModelSelectChange(evt.target.value);
				}
			}, !currentModel ? e$27("option", {
				value: "",
				disabled: true
			}, t("sessionSettings.field.modelPlaceholder")) : null, (currentProviderGroup?.models || []).map((m) => e$27("option", {
				key: m.id,
				value: m.id
			}, m.name || m.id)), currentModel && !currentProviderGroup?.models?.some((m) => m.id === currentModel) ? e$27("option", {
				key: currentModel,
				value: currentModel
			}, currentModel) : null)), availableEfforts.length > 0 ? e$27("div", { className: "dsh-sam-field-group" }, e$27("label", { className: "dsh-sam-field-label" }, t("sessionSettings.field.reasoningEffort")), e$27("select", {
				className: "dsh-sam-select",
				value: currentEffort,
				disabled: isReadonly,
				onChange: (evt) => {
					if (!isReadonly) onReasoningEffortChange(evt.target.value);
				}
			}, e$27("option", { value: "" }, t("sessionSettings.field.reasoningEffortDefault")), availableEfforts.map((eff) => e$27("option", {
				key: eff.id,
				value: eff.id
			}, effortLabel(t, eff.id))))) : null) : null);
		}
		//#endregion
		//#region src/client/components/Badge.ts
		const e$26 = react.createElement;
		function Badge({ label, variant = "default", title, className = "", style, icon }) {
			let baseClass = "dsh-sam-title-badge";
			if (variant.startsWith("source-") || variant.startsWith("status-")) baseClass = "dsh-skill-badge";
			else if (variant === "stdio" || variant === "streamable-http" || variant === "http" || variant === "timeout" || variant === "disabled-tools" || variant === "server-version" || variant === "count") baseClass = "dsh-mcp-proto-badge";
			else if (variant === "tool-active") {
				baseClass = "dsh-mcp-tool-status-pill active";
				variant = "";
			} else if (variant === "tool-disabled") {
				baseClass = "dsh-mcp-tool-status-pill disabled";
				variant = "";
			}
			const fullClassName = [
				baseClass,
				variant,
				className
			].filter(Boolean).join(" ");
			return e$26("span", {
				className: fullClassName,
				title,
				style
			}, icon ? e$26("span", { style: {
				marginRight: 4,
				display: "inline-flex",
				alignItems: "center"
			} }, icon) : null, label);
		}
		//#endregion
		//#region src/client/components/ItemToggleCard.ts
		const e$25 = react.createElement;
		function ItemToggleCard({ id, icon, title, badges = [], description, className = "", style, onClick }) {
			return e$25("div", {
				id,
				"data-id": id,
				className: `dsh-mcp-tool-card ${className}`.trim(),
				style: {
					...onClick ? { cursor: "pointer" } : {},
					...style
				},
				onClick
			}, e$25("div", { className: "dsh-mcp-tool-card-main" }, e$25("div", { className: "dsh-mcp-tool-card-left" }, e$25("div", { className: "dsh-mcp-tool-info" }, e$25("div", { className: "dsh-mcp-tool-title-row" }, icon ? e$25("span", { style: {
				display: "inline-flex",
				alignItems: "center",
				marginRight: 2
			} }, icon) : null, typeof title === "string" ? e$25("span", { className: "dsh-mcp-tool-name" }, title) : title, badges.map((b, idx) => e$25(Badge, {
				key: idx,
				label: b.label,
				variant: b.variant,
				className: b.className,
				title: b.title
			}))), description ? typeof description === "string" ? e$25("p", { className: "dsh-mcp-tool-desc" }, description) : description : null))));
		}
		//#endregion
		//#region src/client/components/SearchToolbar.ts
		const e$24 = react.createElement;
		function SearchToolbar({ value, onChange, placeholder = "搜索...", statsText, actions, className = "dsh-mcp-tools-toolbar", inputClassName = "dsh-mcp-search-input" }) {
			return e$24("div", { className }, e$24("div", { className: "dsh-mcp-search-wrap dsh-mcp-tools-search-box" }, e$24(_deepseek_ai_dsh_client_ui_primitives_client.IconSearchOutlineMedium, {
				size: 14,
				className: "dsh-mcp-search-icon"
			}), e$24("input", {
				type: "text",
				className: inputClassName,
				placeholder,
				value,
				onChange: (evt) => onChange(evt.target.value)
			})), statsText ? e$24("div", { className: "dsh-mcp-tools-stats-bar" }, statsText) : null, actions ? e$24("div", { className: "dsh-mcp-tools-toolbar-actions" }, actions) : null);
		}
		//#endregion
		//#region src/client/components/ModalDialog.ts
		const e$23 = react.createElement;
		function ModalDialog({ open, onClose, title, subtitle, icon, headerExtra, panelClassName = "", overlayClassName = "dsh-sam-modal-overlay", children, footer, role = "dialog", ariaLabel, closeTitle }) {
			react.useEffect(() => {
				if (!open) return;
				const handleKeyDown = (evt) => {
					if (evt.key === "Escape") onClose();
				};
				window.addEventListener("keydown", handleKeyDown);
				return () => window.removeEventListener("keydown", handleKeyDown);
			}, [open, onClose]);
			if (!open) return null;
			const resolvedPanelClassName = Array.from(/* @__PURE__ */ new Set(["dsh-sam-modal-panel", ...panelClassName ? panelClassName.trim().split(/\s+/) : []])).join(" ");
			return e$23("div", {
				className: overlayClassName,
				onClick: (evt) => {
					if (evt.target === evt.currentTarget) onClose();
				}
			}, e$23("div", {
				className: resolvedPanelClassName,
				role,
				"aria-modal": true,
				"aria-label": ariaLabel || (typeof title === "string" ? title : void 0)
			}, e$23("div", { className: "dsh-sam-header-row" }, e$23("div", { className: "dsh-mcp-tools-header-info" }, e$23("h3", {
				className: "dsh-sam-title",
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8
				}
			}, icon, title), headerExtra ? e$23("div", { className: "dsh-mcp-tools-header-meta" }, headerExtra) : null), e$23("button", {
				type: "button",
				className: "dsh-sam-close-btn",
				onClick: onClose,
				title: closeTitle
			}, e$23(_deepseek_ai_dsh_client_ui_primitives_client.IconCloseOutlineMedium, { size: 16 }))), subtitle ? e$23("div", { className: "dsh-sam-modal-subtitle" }, e$23("p", { className: "dsh-sam-desc" }, subtitle)) : null, e$23("div", { className: "dsh-sam-modal-body" }, children), footer ? e$23("div", { className: "dsh-sam-actions dsh-mcp-modal-footer" }, footer) : null));
		}
		//#endregion
		//#region src/client/components/EmptyState.ts
		const e$22 = react.createElement;
		function EmptyState({ message, icon, action, className = "dsh-mcp-empty-card", style }) {
			return e$22("div", {
				className,
				style
			}, icon ? e$22("div", { className: "dsh-mcp-empty-icon" }, icon) : null, typeof message === "string" ? e$22("p", { className: "dsh-mcp-empty-text" }, message) : message, action);
		}
		//#endregion
		//#region src/client/components/SchemaViewer.ts
		const e$21 = react.createElement;
		/**
		* Parse a tool's JSON Schema into the parameter rows this viewer renders.
		*
		* Local to the viewer because it has no other consumer: a schema-shape helper
		* with one call site is a module boundary that only adds a hop.
		*/
		function parseToolParameters(schema) {
			if (!schema || typeof schema !== "object") return [];
			const properties = schema.properties;
			if (!properties || typeof properties !== "object") return [];
			const requiredSet = new Set((Array.isArray(schema.required) ? schema.required : []).filter((key) => typeof key === "string"));
			const items = [];
			for (const [name, rawProp] of Object.entries(properties)) {
				if (!rawProp || typeof rawProp !== "object") {
					items.push({
						name,
						type: "any",
						required: requiredSet.has(name)
					});
					continue;
				}
				const prop = rawProp;
				const typeStr = typeof prop.type === "string" ? prop.type : prop.enum ? "enum" : prop.oneOf || prop.anyOf ? "union" : "any";
				items.push({
					name,
					type: String(typeStr),
					required: requiredSet.has(name),
					description: typeof prop.description === "string" ? prop.description : void 0,
					default: prop.default,
					enum: Array.isArray(prop.enum) ? prop.enum.filter((entry) => typeof entry === "string") : void 0
				});
			}
			return items;
		}
		function SchemaViewer({ schema, mode = "list", onModeChange, t }) {
			const [internalMode, setInternalMode] = react.useState(mode);
			const currentMode = onModeChange ? mode : internalMode;
			const setMode = onModeChange || setInternalMode;
			if (!schema || Object.keys(schema).length === 0) return e$21("div", { className: "dsh-mcp-tool-expanded-box" }, e$21("div", { className: "dsh-mcp-param-desc" }, t("mcpServers.toolsModal.noParams")));
			const params = parseToolParameters(schema);
			const requiredCount = params.filter((p) => p.required).length;
			return e$21("div", { className: "dsh-mcp-tool-expanded-box" }, e$21("div", { className: "dsh-mcp-tool-expanded-header" }, e$21("span", { className: "dsh-mcp-tool-param-stats" }, t("mcpServers.toolsModal.paramsCount", {
				total: params.length,
				required: requiredCount
			})), e$21("div", { className: "dsh-mcp-tool-view-switch" }, e$21("button", {
				type: "button",
				className: `dsh-mcp-seg-btn ${currentMode === "list" ? "active" : ""}`,
				onClick: (evt) => {
					evt.stopPropagation();
					setMode("list");
				}
			}, t("mcpServers.toolsModal.viewList")), e$21("button", {
				type: "button",
				className: `dsh-mcp-seg-btn ${currentMode === "raw" ? "active" : ""}`,
				onClick: (evt) => {
					evt.stopPropagation();
					setMode("raw");
				}
			}, t("mcpServers.toolsModal.viewRaw")))), currentMode === "raw" ? e$21("pre", { className: "dsh-mcp-tool-schema-preview" }, JSON.stringify(schema, null, 2)) : e$21("div", { className: "dsh-mcp-tool-params-list" }, params.length === 0 ? e$21("div", { className: "dsh-mcp-param-desc" }, t("mcpServers.toolsModal.noParameters")) : params.map((param) => e$21("div", {
				key: param.name,
				className: "dsh-mcp-param-row"
			}, e$21("div", { className: "dsh-mcp-param-top" }, e$21("span", { className: "dsh-mcp-param-name" }, param.name), e$21("span", { className: "dsh-mcp-param-type" }, param.type), param.required ? e$21("span", { className: "dsh-mcp-param-badge required" }, t("mcpServers.toolsModal.required")) : e$21("span", { className: "dsh-mcp-param-badge optional" }, t("mcpServers.toolsModal.optional")), param.default !== void 0 && e$21("span", { className: "dsh-mcp-param-default" }, `${t("mcpServers.toolsModal.defaultVal")}${JSON.stringify(param.default)}`)), param.description && e$21("div", { className: "dsh-mcp-param-desc" }, param.description), Array.isArray(param.enum) && param.enum.length > 0 && e$21("div", { className: "dsh-mcp-param-enum" }, `${t("mcpServers.toolsModal.enumVal")}${param.enum.join(" | ")}`)))));
		}
		//#endregion
		//#region src/client/components/KeyValueEditor.ts
		const e$20 = react.createElement;
		function KeyValueEditor({ entries, onChange, keyPlaceholder = "Key", valuePlaceholder = "Value", addLabel = "Add Item" }) {
			const handleKeyChange = (index, nextKey) => {
				const next = [...entries];
				next[index] = {
					...next[index],
					key: nextKey
				};
				onChange(next);
			};
			const handleValueChange = (index, nextVal) => {
				const next = [...entries];
				next[index] = {
					...next[index],
					value: nextVal
				};
				onChange(next);
			};
			const handleDelete = (index) => {
				onChange(entries.filter((_, i) => i !== index));
			};
			const handleAdd = () => {
				onChange([...entries, {
					key: "",
					value: ""
				}]);
			};
			return e$20("div", { className: "dsh-mcp-kv-list" }, entries.map((entry, idx) => e$20("div", {
				key: idx,
				className: "dsh-mcp-kv-row"
			}, e$20("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: keyPlaceholder,
				value: entry.key,
				onChange: (evt) => handleKeyChange(idx, evt.target.value)
			}), e$20("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: valuePlaceholder,
				value: entry.value,
				onChange: (evt) => handleValueChange(idx, evt.target.value)
			}), e$20("button", {
				type: "button",
				className: "dsh-mcp-kv-del-btn",
				onClick: () => handleDelete(idx),
				title: "Delete"
			}, e$20(_deepseek_ai_dsh_client_ui_primitives_client.IconCloseOutlineMedium)))), e$20("button", {
				type: "button",
				className: "dsh-mcp-add-btn",
				onClick: handleAdd
			}, `+ ${addLabel}`));
		}
		//#endregion
		//#region src/client/components/ServerIcon.ts
		const e$19 = react.createElement;
		function ServerIcon({ server, serverInfo, transport, size = 16, className = "", style }) {
			const [imgError, setImgError] = react.useState(false);
			const info = serverInfo || server?.serverInfo;
			const iconSrc = !imgError && info?.icons && info.icons.length > 0 ? info.icons[0].src : void 0;
			react.useEffect(() => {
				setImgError(false);
			}, [iconSrc]);
			const isStdio = (transport || server?.transport || "streamable-http") === "stdio";
			if (iconSrc) return e$19("img", {
				src: iconSrc,
				alt: info?.title || info?.name || server?.name || server?.id || "MCP Server Icon",
				className: `dsh-mcp-custom-icon ${className}`.trim(),
				style: {
					width: size,
					height: size,
					objectFit: "contain",
					borderRadius: "4px",
					flexShrink: 0,
					...style
				},
				onError: () => setImgError(true)
			});
			const fallbackIcon = isStdio ? e$19(_deepseek_ai_dsh_client_ui_primitives_client.IconCodeOutlineMedium, {
				size,
				className
			}) : e$19(_deepseek_ai_dsh_client_ui_primitives_client.IconLinkOutlineMedium, {
				size,
				className
			});
			if (style) return e$19("span", { style: {
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				...style
			} }, fallbackIcon);
			return fallbackIcon;
		}
		//#endregion
		//#region src/client/session/sections/SessionMcpSection.ts
		const e$18 = react.createElement;
		function SessionMcpSection({ scope = "session", sessionId, mcpConfig, availableMcpServers, currentWorkspaceId, workspaceSettings, globalConfig, refreshingClientId, clientRefreshResults, onMcpModeChange, onToggleMcpServer, onToggleSelectAllMcp, onOpenSessionToolsModal, onRefreshClient, t }) {
			const activeSourceMode = sourceModeFor(scope, mcpConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const isAllMcpSelected = availableMcpServers.length > 0 && availableMcpServers.every((s) => (mcpConfig?.enabledServerIds ?? []).includes(s.id));
			const sourceTabs = scope === "session" ? [
				...currentWorkspaceId ? [{
					key: "workspace",
					label: t("sessionSettings.sourceTabs.workspace"),
					active: activeSourceMode === "workspace",
					onClick: () => onMcpModeChange("workspace")
				}] : [],
				{
					key: "global",
					label: t("sessionSettings.sourceTabs.global"),
					active: activeSourceMode === "global",
					onClick: () => onMcpModeChange("global")
				},
				{
					key: "custom",
					label: t("sessionSettings.sourceTabs.custom"),
					active: activeSourceMode === "custom",
					onClick: () => onMcpModeChange("custom")
				}
			] : scope === "workspace" ? [{
				key: "global",
				label: t("sessionSettings.sourceTabs.global"),
				active: activeSourceMode === "global",
				onClick: () => onMcpModeChange("global")
			}, {
				key: "custom",
				label: t("sessionSettings.sourceTabs.workspaceCustom"),
				active: activeSourceMode === "custom",
				onClick: () => onMcpModeChange("custom")
			}] : [];
			return e$18("div", { className: "dsh-view-content-inner" }, sourceTabs.length > 0 ? e$18("div", { className: "dsh-source-tabs-wrap" }, e$18("div", { className: "dsh-source-tabs-label" }, t("sessionSettings.sourceTabs.label")), e$18("div", {
				className: "dsh-source-tabs-nav",
				role: "tablist"
			}, sourceTabs.map((tab) => e$18("button", {
				key: tab.key,
				type: "button",
				role: "tab",
				"aria-selected": tab.active,
				className: `dsh-source-tab-btn ${tab.active ? "active" : ""}`,
				onClick: tab.onClick
			}, tab.label)))) : null, availableMcpServers.length === 0 ? e$18(EmptyState, { message: t("sessionSettings.mcp.empty") }) : e$18("div", { className: "dsh-session-mcp-box" }, !isReadonly ? e$18("div", { className: "dsh-mcp-quick-bar" }, e$18("button", {
				type: "button",
				className: `dsh-mcp-select-btn ${isAllMcpSelected ? "active" : ""}`,
				onClick: onToggleSelectAllMcp
			}, isAllMcpSelected ? t("sessionSettings.mcp.deselectAll") : t("sessionSettings.mcp.selectAll"))) : null, e$18("div", { className: "dsh-session-mcp-list" }, availableMcpServers.map((server) => {
				const globalActive = (globalConfig?.mcp?.enabledServerIds ?? []).includes(server.id);
				const isChecked = scope === "global" ? (mcpConfig?.enabledServerIds ?? []).includes(server.id) : activeSourceMode === "custom" || !sessionId ? (mcpConfig?.enabledServerIds ?? []).includes(server.id) : activeSourceMode === "workspace" && workspaceSettings?.mcp?.mode === "custom" ? (workspaceSettings.mcp.enabledServerIds ?? []).includes(server.id) : globalActive;
				const protoLabel = server.transport === "stdio" ? "STDIO" : "Streamable HTTP";
				const protoClass = server.transport === "stdio" ? "stdio" : "streamable-http";
				const isCustomTools = mcpConfig?.toolsMode?.[server.id] === "custom";
				const customDisabledCount = (mcpConfig?.disabledTools?.[server.id] || []).length;
				const clientIssue = isChecked ? mcpClientIssueKind(server) : void 0;
				const clientUnavailable = clientIssue !== void 0;
				const clientTone = clientIssue === "waiting-authorization" || clientIssue === "waiting-credentials" ? "warning" : "error";
				const clientStatusLabel = clientIssue === "waiting-authorization" ? t("sessionSettings.mcp.clientStatus.waitingAuthorization") : clientIssue === "waiting-credentials" ? t("sessionSettings.mcp.clientStatus.waitingCredentials") : t("sessionSettings.mcp.clientStatus.failed");
				const isRefreshingClient = refreshingClientId === server.id;
				const clientMessage = (clientRefreshResults?.[server.id])?.message || mcpClientFailureReason(server);
				const handleRefreshClientClick = (evt) => {
					evt.stopPropagation();
					if (isRefreshingClient) return;
					onRefreshClient?.(server);
				};
				const badges = [
					clientUnavailable ? e$18("button", {
						key: "client-status",
						type: "button",
						className: `dsh-session-mcp-client-status ${isRefreshingClient ? "refreshing" : clientTone}`,
						disabled: isRefreshingClient,
						title: clientMessage || t("sessionSettings.mcp.clientStatus.refreshHint"),
						onClick: handleRefreshClientClick
					}, isRefreshingClient ? e$18("span", { className: "dsh-spin dsh-session-mcp-client-spinner" }) : null, isRefreshingClient ? t("sessionSettings.mcp.clientStatus.refreshing") : clientStatusLabel) : null,
					e$18(Badge, {
						key: "proto",
						label: protoLabel,
						variant: protoClass
					}),
					server.serverInfo?.version ? e$18(Badge, {
						key: "version",
						label: server.serverInfo.name && server.serverInfo.name !== server.id && server.serverInfo.name !== server.name ? `${server.serverInfo.name} ${server.serverInfo.version}` : server.serverInfo.version,
						variant: "server-version",
						title: formatProtocolTitle(server.serverInfo, t)
					}) : server.serverInfo?.protocolVersion ? e$18(Badge, {
						key: "protocol-version",
						label: `MCP ${server.serverInfo.protocolVersion}`,
						variant: "server-version",
						title: formatProtocolTitle(server.serverInfo, t)
					}) : null,
					isChecked ? e$18(Badge, {
						key: "tools-status",
						label: isCustomTools ? customDisabledCount > 0 ? t("sessionSettings.mcp.toolsModeCustomBadge", { count: customDisabledCount }) : t("sessionSettings.mcp.toolsAllActiveBadge") : t("sessionSettings.mcp.toolsModeDefaultBadge"),
						className: `dsh-session-tools-mode-badge ${isCustomTools ? customDisabledCount > 0 ? "custom" : "all-active" : "default"}`
					}) : null,
					server.toolCallTimeoutMs ? e$18(Badge, {
						key: "timeout",
						label: t("sessionSettings.field.timeoutSeconds", { seconds: server.toolCallTimeoutMs / 1e3 }),
						variant: "timeout"
					}) : null
				].filter(Boolean);
				const handleSwitchClick = (evt) => {
					evt.stopPropagation();
					if (!isReadonly) onToggleMcpServer(server.id);
				};
				return e$18("div", {
					key: server.id,
					className: `dsh-session-mcp-card ${isChecked ? "active" : ""} ${isReadonly ? "readonly" : ""}`
				}, e$18("div", { className: "dsh-session-mcp-header" }, e$18("div", { className: "dsh-session-mcp-identity" }, e$18("div", { className: "dsh-session-mcp-icon" }, e$18(ServerIcon, {
					server,
					size: 16
				})), e$18("div", { className: "dsh-session-mcp-title-wrap" }, e$18("span", { className: "dsh-session-mcp-name" }, server.name), server.id && server.id !== server.name ? e$18("span", { className: "dsh-session-mcp-id" }, server.id) : null)), e$18("div", { className: "dsh-session-mcp-switch-wrap" }, !isReadonly ? e$18("button", {
					type: "button",
					role: "switch",
					"aria-checked": isChecked,
					className: `dsh-mcp-switch-btn ${isChecked ? "active" : ""}`,
					onClick: handleSwitchClick
				}, e$18("span", { className: "dsh-mcp-switch-thumb" })) : e$18("div", {
					className: `dsh-mcp-switch-btn ${isChecked ? "active" : ""}`,
					style: {
						opacity: .6,
						cursor: "default"
					}
				}, e$18("span", { className: "dsh-mcp-switch-thumb" })))), badges.length > 0 ? e$18("div", { className: "dsh-session-mcp-badges-row" }, badges) : null, clientUnavailable && clientMessage ? e$18("p", {
					className: `dsh-session-mcp-client-error ${clientTone}`,
					title: clientMessage
				}, clientMessage) : null, server.description || server.serverInfo?.description ? e$18("p", { className: "dsh-session-mcp-desc" }, server.description || server.serverInfo?.description) : null, e$18("div", { className: "dsh-session-mcp-target-box" }, e$18("code", { className: "dsh-session-mcp-target" }, server.transport === "stdio" ? `${server.command || ""} ${(server.args || []).join(" ")}` : server.url || "")), isChecked ? e$18("div", { className: "dsh-session-mcp-footer" }, e$18("button", {
					type: "button",
					className: "dsh-mcp-mini-btn dsh-session-tools-btn dsh-session-mcp-remount-btn",
					disabled: isRefreshingClient,
					title: t("sessionSettings.mcp.remountHint"),
					onClick: handleRefreshClientClick
				}, e$18(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, {
					size: 14,
					className: isRefreshingClient ? "dsh-spin" : void 0
				}), isRefreshingClient ? t("sessionSettings.mcp.clientStatus.refreshing") : t("sessionSettings.mcp.remountBtn")), e$18("button", {
					type: "button",
					className: "dsh-mcp-mini-btn dsh-session-tools-btn",
					onClick: (evt) => {
						evt.stopPropagation();
						onOpenSessionToolsModal(server, isReadonly);
					}
				}, e$18(_deepseek_ai_dsh_client_ui_primitives_client.IconChecklistOutlineMedium, { size: 14 }), isReadonly ? `${t("sessionSettings.mcp.toolsBtn")} (${t("sessionSettings.sourceTabs.readonlyViewOnly")})` : t("sessionSettings.mcp.toolsBtn"))) : null);
			}))));
		}
		//#endregion
		//#region src/client/session/sandboxTemplates.ts
		/**
		* Presets shared by both languages.
		*
		* Only `description` differs between locales, so the structure — ids, labels,
		* paths, ordering — is defined once and the two language tables below supply
		* the sentences. A path cannot drift between locales this way.
		*/
		const TEMPLATE_SHAPE = [
			{
				id: "android",
				paths: [
					"~/Android/Sdk",
					"~/.gradle",
					"~/.android",
					"~/.m2/repository"
				]
			},
			{
				id: "rust",
				paths: ["~/.cargo", "~/.rustup"]
			},
			{
				id: "python",
				paths: [
					"~/.cache/uv",
					"~/.local/share/uv",
					"~/.cache/pip",
					"~/.cache/pypoetry",
					"~/miniconda3/pkgs"
				]
			},
			{
				id: "node",
				paths: [
					"~/.npm",
					"~/.cache/yarn",
					"~/.local/share/pnpm/store",
					"~/.bun/install/cache",
					"~/.cache/ms-playwright"
				]
			},
			{
				id: "go",
				paths: ["~/go/pkg/mod", "~/.cache/go-build"]
			},
			{
				id: "java",
				paths: ["~/.m2/repository", "~/.gradle"]
			},
			{
				id: "generic",
				paths: ["~/.cache", "~/.docker"]
			}
		];
		/**
		* Build a preset table from one language's sentences.
		*
		* @param descriptions - path to sentence, for every path in {@link TEMPLATE_SHAPE}.
		* @returns the presets, in group order.
		*/
		function buildTemplates(descriptions) {
			return TEMPLATE_SHAPE.map((group) => ({
				id: group.id,
				labelKey: `sessionSettings.sandbox.templates.${group.id}`,
				entries: group.paths.map((path) => ({
					path,
					description: descriptions[path] ?? path
				}))
			}));
		}
		const ZH_DESCRIPTIONS = {
			"~/Android/Sdk": "Android SDK 与平台工具",
			"~/.gradle": "Gradle 依赖、wrapper 与守护进程缓存",
			"~/.android": "Android 调试与 AVD 元数据",
			"~/.m2/repository": "Maven 本地仓库（Java 依赖）",
			"~/.cargo": "Cargo 下载源与 registry 缓存",
			"~/.rustup": "rustup 工具链与组件",
			"~/.cache/uv": "uv 包缓存与脚本虚拟环境",
			"~/.local/share/uv": "uv 管理的 Python 版本与工具",
			"~/.cache/pip": "pip wheel 与 HTTP 缓存",
			"~/.cache/pypoetry": "Poetry 包缓存",
			"~/miniconda3/pkgs": "conda 已解压包缓存",
			"~/.npm": "npm 包缓存（_cacache）",
			"~/.cache/yarn": "yarn 包缓存",
			"~/.local/share/pnpm/store": "pnpm 内容寻址仓库",
			"~/.bun/install/cache": "Bun 全局包缓存",
			"~/.cache/ms-playwright": "Playwright 浏览器二进制",
			"~/go/pkg/mod": "Go 模块下载缓存（GOMODCACHE）",
			"~/.cache/go-build": "Go 编译中间产物",
			"~/.cache": "通用 XDG 缓存根（范围较宽）",
			"~/.docker": "Docker 配置与凭据"
		};
		const EN_DESCRIPTIONS = {
			"~/Android/Sdk": "Android SDK and platform tools",
			"~/.gradle": "Gradle dependencies, wrapper and daemon caches",
			"~/.android": "Android debug and AVD metadata",
			"~/.m2/repository": "Maven local repository (Java dependencies)",
			"~/.cargo": "Cargo download and registry cache",
			"~/.rustup": "rustup toolchains and components",
			"~/.cache/uv": "uv package cache and script virtualenvs",
			"~/.local/share/uv": "uv-managed Python versions and tools",
			"~/.cache/pip": "pip wheel and HTTP cache",
			"~/.cache/pypoetry": "Poetry package cache",
			"~/miniconda3/pkgs": "conda extracted package cache",
			"~/.npm": "npm package cache (_cacache)",
			"~/.cache/yarn": "yarn package cache",
			"~/.local/share/pnpm/store": "pnpm content-addressable store",
			"~/.bun/install/cache": "Bun global package cache",
			"~/.cache/ms-playwright": "Playwright browser binaries",
			"~/go/pkg/mod": "Go module download cache (GOMODCACHE)",
			"~/.cache/go-build": "Go build cache",
			"~/.cache": "General XDG cache root (broad)",
			"~/.docker": "Docker configuration and credentials"
		};
		/** Presets with Chinese descriptions. */
		const SANDBOX_PATH_TEMPLATES_ZH = buildTemplates(ZH_DESCRIPTIONS);
		/** Presets with English descriptions. */
		const SANDBOX_PATH_TEMPLATES_EN = buildTemplates(EN_DESCRIPTIONS);
		/**
		* The preset table for a language.
		*
		* @param locale - the active locale; anything but `en` selects Chinese, which
		*   matches the plugin's other copy where Chinese is the default rendering.
		* @returns that language's presets.
		*/
		function sandboxPathTemplates(locale) {
			return locale === "en" ? SANDBOX_PATH_TEMPLATES_EN : SANDBOX_PATH_TEMPLATES_ZH;
		}
		/**
		* The rows a preset would still add.
		*
		* Comparison is on the LITERAL path, with no normalization. The client cannot
		* normalize correctly: `.` and relative paths resolve against the workspace and
		* `~` against a home directory it does not know, so any equivalence it computed
		* here could disagree with what `server/sandbox/paths.ts` actually grants. A
		* literal comparison can only under-detect duplicates (a user who typed
		* `/home/me/.cargo` by hand and then clicks Rust gets a second row), which is
		* visible and fixable; a clever one could silently claim two different
		* directories are the same grant.
		*
		* @param existing - rows already in the draft.
		* @param entries - the preset's rows.
		* @returns the subset of `entries` whose path is not already present.
		*/
		function missingEntries(existing, entries) {
			const seen = new Set(existing.map((entry) => entry.path));
			const out = [];
			for (const entry of entries) {
				if (seen.has(entry.path)) continue;
				seen.add(entry.path);
				out.push(entry);
			}
			return out;
		}
		//#endregion
		//#region src/client/session/sandboxClipboard.ts
		/**
		* The clipboard format the sandbox panel exports and imports.
		*
		* ## Why a text format at all
		*
		* A preset is a list of directories a colleague may want too. The alternative —
		* storing it somewhere and telling them to look it up — is heavier than the
		* problem: the sentence that explains a grant is already prose, and prose
		* belongs in a chat window, an issue, or a note. So the transport is text that a
		* person can read, edit and paste into a conversation.
		*
		* ## The format
		*
		* ```text
		* # Android
		* ~/Android/Sdk | Android SDK and platform tools
		* ~/.gradle | Gradle dependencies, wrapper and daemon caches
		* ```
		*
		* One row per line, `path | description`. The first `#` line is an optional
		* title. Blank lines and more `#` lines are ignored, so a pasted snippet keeps
		* its surrounding prose without breaking the parse. `|` splits on its FIRST
		* occurrence only, so a description may contain one; a row without `|` is a
		* bare path.
		*
		* Deliberately not JSON: the whole point is that a human edits this between two
		* panels. JSON survives a round trip more exactly, but nobody can point at "the
		* second line" in a JSON array, and nobody can fix a typo in one.
		*
		* This is a UI-to-UI convention, not part of the HTTP contract — it never
		* crosses the wire. It is documented in the READMEs because people do exchange
		* it, which makes it stable in practice whether or not it is declared so.
		*/
		/** Longest description kept, matching the server's own normalization. */
		const MAX_DESCRIPTION_CHARS = 200;
		/**
		* Render rows as clipboard text.
		*
		* @param entries - the rows to write.
		* @param title - optional heading; omitted when empty.
		* @returns the text, one row per line, ending with a newline.
		*/
		function formatSandboxEntries(entries, title) {
			const lines = [];
			const heading = (title ?? "").trim();
			if (heading) lines.push(`# ${heading}`);
			for (const entry of entries) {
				const description = (entry.description ?? "").trim();
				lines.push(description ? `${entry.path} | ${description}` : entry.path);
			}
			return lines.length > 0 ? `${lines.join("\n")}\n` : "";
		}
		/**
		* Parse clipboard text into rows.
		*
		* @param text - whatever was pasted.
		* @returns the title, the usable rows, and every rejected line.
		*/
		function parseSandboxEntries(text) {
			const result = {
				entries: [],
				skipped: []
			};
			const seen = /* @__PURE__ */ new Set();
			for (const [index, rawLine] of text.split(/\r?\n/).entries()) {
				const line = rawLine.trim();
				if (!line) continue;
				if (line.startsWith("#")) {
					const heading = line.replace(/^#+/, "").trim();
					if (!result.title && heading) result.title = heading;
					continue;
				}
				const split = line.indexOf("|");
				const path = (split === -1 ? line : line.slice(0, split)).trim();
				const description = split === -1 ? "" : line.slice(split + 1).trim().slice(0, MAX_DESCRIPTION_CHARS);
				if (!path) {
					result.skipped.push({
						line: index + 1,
						text: line,
						reason: "empty path"
					});
					continue;
				}
				if (seen.has(path)) continue;
				seen.add(path);
				result.entries.push({
					...description ? { description } : {},
					path
				});
			}
			return result;
		}
		//#endregion
		//#region src/client/mcp/hooks/useCopyFeedback.ts
		/**
		* Clipboard copy with a short-lived "copied" marker.
		*
		* Both the resource and prompt tabs offer copy buttons, and both need the same
		* feedback, so the marker and its timer live here rather than being reimplemented
		* per panel. The timer is cleared on unmount so a panel closed mid-feedback
		* cannot set state on a dead component.
		*/
		function useCopyFeedback() {
			const [copiedKey, setCopiedKey] = react.useState();
			const timer = react.useRef(void 0);
			react.useEffect(() => () => {
				if (timer.current !== void 0) clearTimeout(timer.current);
			}, []);
			return {
				copiedKey,
				copy: react.useCallback((text, key) => {
					(navigator?.clipboard?.writeText ? navigator.clipboard.writeText(text) : Promise.reject(/* @__PURE__ */ new Error("clipboard unavailable"))).then(() => {
						setCopiedKey(key);
						if (timer.current !== void 0) clearTimeout(timer.current);
						timer.current = setTimeout(() => setCopiedKey(void 0), 2e3);
					}).catch(() => {});
				}, [])
			};
		}
		//#endregion
		//#region src/client/session/modals/SandboxTemplatesModal.ts
		const e$17 = react.createElement;
		/** How long an armed remove button waits for its second click. */
		const DELETE_CONFIRM_MS$1 = 3e3;
		let formSeq = 0;
		function nextFormKey() {
			formSeq += 1;
			return `tpl-row-${formSeq}`;
		}
		/**
		* Manage the user-authored sandbox presets.
		*
		* Two panes in one dialog — the stored list and the form for the selected one —
		* because a preset is "a name plus its rows" and a user editing one expects to
		* see the others. Saving writes immediately: presets are shared by every
		* session, so holding them behind the page's Save (which writes a single
		* scope's allow list) would make their owner ambiguous.
		*/
		function SandboxTemplatesModal({ open, templates, builtinNames, error, onClose, onCreate, onRemove, t }) {
			/** The preset being edited; `null` means "a new one". */
			const [editingId, setEditingId] = react.useState(null);
			const [name, setName] = react.useState("");
			const [rows, setRows] = react.useState([]);
			const [pathDraft, setPathDraft] = react.useState("");
			const [descDraft, setDescDraft] = react.useState("");
			const [localError, setLocalError] = react.useState("");
			const [saving, setSaving] = react.useState(false);
			const [importOpen, setImportOpen] = react.useState(false);
			const [importText, setImportText] = react.useState("");
			const [importNote, setImportNote] = react.useState("");
			const [armedRemoveId, setArmedRemoveId] = react.useState(null);
			const removeTimer = react.useRef(void 0);
			react.useEffect(() => () => {
				if (removeTimer.current !== void 0) clearTimeout(removeTimer.current);
			}, []);
			react.useEffect(() => {
				if (!open) return;
				setEditingId(null);
				setName("");
				setRows([]);
				setPathDraft("");
				setDescDraft("");
				setLocalError("");
				setImportOpen(false);
				setImportText("");
				setImportNote("");
				setArmedRemoveId(null);
			}, [open]);
			const startNew = () => {
				setEditingId(null);
				setName("");
				setRows([]);
				setPathDraft("");
				setDescDraft("");
				setLocalError("");
			};
			const startEdit = (template) => {
				setEditingId(template.id);
				setName(template.name);
				setRows(template.entries.map((entry) => ({
					...entry,
					key: nextFormKey()
				})));
				setPathDraft("");
				setDescDraft("");
				setLocalError("");
			};
			const commitRows = (next) => setRows(next);
			const addRow = () => {
				const path = pathDraft.trim();
				if (!path) return;
				const description = descDraft.trim();
				commitRows([...rows, {
					key: nextFormKey(),
					path,
					...description ? { description } : {}
				}]);
				setPathDraft("");
				setDescDraft("");
			};
			const removeRow = (key) => commitRows(rows.filter((row) => row.key !== key));
			const handleSave = async () => {
				const trimmed = name.trim();
				if (!trimmed) {
					setLocalError(t("sessionSettings.sandbox.templatesNameRequired"));
					return;
				}
				const payload = [];
				for (const row of rows) {
					const path = row.path.trim();
					if (!path) continue;
					const description = (row.description ?? "").trim();
					payload.push({
						path,
						...description ? { description } : {}
					});
				}
				if (payload.length === 0) {
					setLocalError(t("sessionSettings.sandbox.templatesRowsRequired"));
					return;
				}
				if ((/* @__PURE__ */ new Set([...builtinNames, ...templates.filter((tt) => tt.id !== editingId).map((tt) => tt.name)])).has(trimmed)) {
					setLocalError(t("sessionSettings.sandbox.templatesNameTaken", { name: trimmed }));
					return;
				}
				setSaving(true);
				setLocalError("");
				try {
					if (await onCreate?.({
						...editingId ? { id: editingId } : {},
						name: trimmed,
						entries: payload
					})) startNew();
				} finally {
					setSaving(false);
				}
			};
			const handleRemove = async (id) => {
				if (armedRemoveId !== id) {
					if (removeTimer.current !== void 0) clearTimeout(removeTimer.current);
					setArmedRemoveId(id);
					removeTimer.current = setTimeout(() => {
						removeTimer.current = void 0;
						setArmedRemoveId(null);
					}, DELETE_CONFIRM_MS$1);
					return;
				}
				if (removeTimer.current !== void 0) clearTimeout(removeTimer.current);
				removeTimer.current = void 0;
				setArmedRemoveId(null);
				if (await onRemove?.(id) && editingId === id) startNew();
			};
			/**
			* Fill the form from pasted text.
			*
			* Never trusts the clipboard blindly: a rejected line is reported with its
			* number, so a paste that half-parses says which half. Rows already in the
			* form are kept and duplicates skipped, which makes re-importing the same
			* snippet a no-op rather than a pile of identical rows.
			*/
			const applyImport = () => {
				const parsed = parseSandboxEntries(importText);
				if (parsed.entries.length === 0) {
					setLocalError(t("sessionSettings.sandbox.templatesImportEmpty"));
					return;
				}
				if (!name.trim() && parsed.title) setName(parsed.title);
				const seen = new Set(rows.map((row) => row.path));
				const additions = [];
				for (const entry of parsed.entries) {
					if (seen.has(entry.path)) continue;
					seen.add(entry.path);
					additions.push({
						...entry,
						key: nextFormKey()
					});
				}
				commitRows([...rows, ...additions]);
				const parts = [t("sessionSettings.sandbox.templatesImportAdded", { count: additions.length })];
				if (parsed.skipped.length > 0) parts.push(t("sessionSettings.sandbox.templatesImportSkipped", { lines: parsed.skipped.map((s) => s.line).join(", ") }));
				setImportNote(parts.join(" "));
				setLocalError("");
				setImportOpen(false);
				setImportText("");
			};
			const readClipboard = async () => {
				try {
					const text = await navigator.clipboard.readText();
					setImportText(text);
				} catch {
					setImportNote(t("sessionSettings.sandbox.templatesClipboardDenied"));
				}
			};
			const dialogTitle = t("sessionSettings.sandbox.templatesModalTitle");
			return e$17(ModalDialog, {
				open,
				onClose,
				title: dialogTitle,
				subtitle: t("sessionSettings.sandbox.templatesModalSubtitle"),
				panelClassName: "dsh-sandbox-templates-modal",
				footer: [e$17("div", {
					key: "left",
					className: "dsh-mcp-modal-footer-left"
				}, e$17("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: saving,
					onClick: startNew
				}, t("sessionSettings.sandbox.templatesNew"))), e$17("div", {
					key: "right",
					className: "dsh-mcp-modal-footer-right"
				}, e$17("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: saving,
					onClick: onClose
				}, t("sessionSettings.sandbox.templatesClose")), e$17("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					disabled: saving,
					onClick: () => void handleSave()
				}, saving ? t("sessionSettings.sandbox.templatesSaving") : t("sessionSettings.sandbox.templatesSave")))]
			}, e$17("div", { className: "dsh-sandbox-templates-modal-body" }, e$17("div", { className: "dsh-sandbox-templates-list" }, e$17("div", { className: "dsh-sandbox-templates-label" }, t("sessionSettings.sandbox.templatesStored")), templates.length === 0 ? e$17("div", { className: "dsh-sandbox-template-empty" }, t("sessionSettings.sandbox.templatesCustomEmpty")) : templates.map((template) => e$17("div", {
				key: template.id,
				className: `dsh-sandbox-templates-list-row ${editingId === template.id ? "active" : ""}`
			}, e$17("button", {
				type: "button",
				className: "dsh-sandbox-templates-list-name",
				onClick: () => startEdit(template)
			}, template.name, e$17("span", { className: "dsh-sandbox-templates-list-count" }, t("sessionSettings.sandbox.templatesRowCount", { count: template.entries.length }))), e$17("button", {
				type: "button",
				className: armedRemoveId === template.id ? "dsh-mcp-text-btn dsh-sandbox-remove-armed" : "dsh-mcp-text-btn",
				"aria-label": armedRemoveId === template.id ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove"),
				onClick: () => void handleRemove(template.id),
				onBlur: () => {
					if (armedRemoveId === template.id) {
						if (removeTimer.current !== void 0) clearTimeout(removeTimer.current);
						removeTimer.current = void 0;
						setArmedRemoveId(null);
					}
				}
			}, armedRemoveId === template.id ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove"))))), e$17("div", { className: "dsh-sandbox-templates-form" }, e$17("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-template-name",
				value: name,
				disabled: saving,
				placeholder: t("sessionSettings.sandbox.templatesNamePlaceholder"),
				onChange: (ev) => setName(ev.target.value)
			}), rows.length > 0 ? e$17("div", { className: "dsh-sandbox-list" }, rows.map((row) => e$17("div", {
				key: row.key,
				className: "dsh-sandbox-row"
			}, e$17("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-path",
				value: row.path,
				disabled: saving,
				placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
				onChange: (ev) => commitRows(rows.map((r) => r.key === row.key ? {
					...r,
					path: ev.target.value
				} : r))
			}), e$17("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-desc",
				value: row.description ?? "",
				disabled: saving,
				placeholder: t("sessionSettings.sandbox.descPlaceholder"),
				onChange: (ev) => commitRows(rows.map((r) => r.key === row.key ? {
					...r,
					description: ev.target.value
				} : r))
			}), e$17("button", {
				type: "button",
				className: "dsh-mcp-text-btn",
				disabled: saving,
				onClick: () => removeRow(row.key)
			}, t("sessionSettings.sandbox.remove"))))) : null, e$17("div", { className: "dsh-sandbox-row dsh-sandbox-add" }, e$17("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-path",
				value: pathDraft,
				disabled: saving,
				placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
				onChange: (ev) => setPathDraft(ev.target.value),
				onKeyDown: (ev) => {
					if (ev.key === "Enter") addRow();
				}
			}), e$17("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-desc",
				value: descDraft,
				disabled: saving,
				placeholder: t("sessionSettings.sandbox.descPlaceholder"),
				onChange: (ev) => setDescDraft(ev.target.value),
				onKeyDown: (ev) => {
					if (ev.key === "Enter") addRow();
				}
			}), e$17("button", {
				type: "button",
				className: "dsh-mcp-text-btn",
				disabled: saving || !pathDraft.trim(),
				onClick: addRow
			}, t("sessionSettings.sandbox.add"))), importOpen ? e$17("div", { className: "dsh-sandbox-import" }, e$17("textarea", {
				className: "dsh-sandbox-import-text",
				value: importText,
				rows: 6,
				placeholder: t("sessionSettings.sandbox.templatesImportPlaceholder"),
				onChange: (ev) => setImportText(ev.target.value)
			}), e$17("div", { className: "dsh-sandbox-row" }, e$17("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				onClick: () => void readClipboard()
			}, t("sessionSettings.sandbox.templatesReadClipboard")), e$17("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				disabled: saving || !importText.trim(),
				onClick: applyImport
			}, t("sessionSettings.sandbox.templatesImportApply")), e$17("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				onClick: () => {
					setImportOpen(false);
					setImportText("");
					setImportNote("");
				}
			}, t("sessionSettings.sandbox.templatesImportCancel")))) : e$17("button", {
				type: "button",
				className: "dsh-sandbox-template-action",
				disabled: saving,
				onClick: () => {
					setImportOpen(true);
					setImportNote("");
				}
			}, t("sessionSettings.sandbox.templatesImport")), importNote ? e$17("div", { className: "dsh-sandbox-hint" }, importNote) : null, localError || error ? e$17("div", { className: "dsh-sandbox-error" }, localError || error || "") : null)));
		}
		//#endregion
		//#region src/client/session/sections/SessionSandboxSection.ts
		const e$16 = react.createElement;
		/**
		* How long an armed remove button waits for its second click.
		*
		* Long enough to read the confirmation and press again, short enough that a
		* button left armed does not silently delete on a much later click.
		*/
		const DELETE_CONFIRM_MS = 3e3;
		let rowSeq = 0;
		function nextKey() {
			rowSeq += 1;
			return `allow-${rowSeq}`;
		}
		function toDrafts(entries) {
			return (entries ?? []).map((entry) => ({
				...entry,
				key: nextKey()
			}));
		}
		function fromDrafts(rows) {
			const out = [];
			for (const row of rows) {
				const path = row.path.trim();
				if (!path) continue;
				const description = (row.description ?? "").trim();
				out.push({
					path,
					...description ? { description } : {}
				});
			}
			return out;
		}
		/**
		* The session sandbox panel: extra writable directories, with their purpose.
		*
		* The description column is not decoration. The model decides where a toolchain
		* writes, so a bare path with no stated purpose invites it to treat the grant as
		* general licence — the sentence is what keeps an allow-list entry scoped to the
		* thing it was granted for, and it is injected into the runtime context beside
		* the path for exactly that reason.
		*/
		function SessionSandboxSection({ scope = "session", sandboxConfig, currentWorkspaceId, workspaceSettings, globalConfig, skipped = [], effectiveMode, activeSourceMode, onChange, onSourceModeChange, templates: userTemplates = [], onCreateTemplate, onRemoveTemplate, templatesError, t }) {
			/** The source ladder, shared with the model / MCP / skills panels. */
			const sourceMode = activeSourceMode ?? sourceModeFor(scope, sandboxConfig, Boolean(currentWorkspaceId));
			/** A non-custom source is view-only; `global` always edits its own layer. */
			const isReadonly = isSourceReadonly(scope, sourceMode);
			/**
			* The rules actually in force, which in a view-only state are the INHERITED
			* ones rather than this layer's (usually empty) list.
			*
			* Rendering the inherited set is the whole point of the read-only state: a
			* panel that showed nothing while a parent layer granted three directories
			* would be actively misleading.
			*
			* The three layers are assembled from whichever of them this scope edits:
			* editing `session` contributes the session row and the scope's own
			* workspace/global props; editing `workspace` contributes the workspace row;
			* editing `global` contributes only the global row.
			*/
			const effectiveAllow = react.useMemo(() => {
				const own = { sandbox: sandboxConfig };
				return resolveEffectiveSandbox(scope === "session" ? own : void 0, scope === "global" ? void 0 : workspaceSettings ?? own, scope === "global" ? own : scope === "workspace" ? void 0 : globalConfig).allow ?? [];
			}, [
				scope,
				sandboxConfig,
				workspaceSettings,
				globalConfig
			]);
			const displayEntries = isReadonly ? effectiveAllow : sandboxConfig?.allow;
			const [rows, setRows] = react.useState(() => toDrafts(displayEntries));
			const [pathDraft, setPathDraft] = react.useState("");
			const [descDraft, setDescDraft] = react.useState("");
			/**
			* The signature this panel last rendered from, and the one it last pushed.
			*
			* The two refs are what keep typing usable. A row-level edit commits upward,
			* the controller stores the config, and React hands the new `allow` array
			* straight back as a prop — so any "props changed, re-seed the draft" rule
			* rebuilds every row on every keystroke, which drops the caret to the body and
			* renormalizes the value under the user (a trailing space disappears the
			* instant it is typed, which makes a sentence impossible to finish).
			*
			* The local draft therefore OWNS the rows while editing, and the props are
			* only a seed: a change is adopted only when it did not come from this panel.
			*/
			const signature = JSON.stringify(displayEntries ?? []);
			const lastSignature = react.useRef(signature);
			const lastPushedSignature = react.useRef(signature);
			react.useEffect(() => {
				if (lastSignature.current === signature) return;
				lastSignature.current = signature;
				if (lastPushedSignature.current === signature) return;
				setRows(toDrafts(isReadonly ? displayEntries : sandboxConfig?.allow));
			}, [
				signature,
				isReadonly,
				displayEntries,
				sandboxConfig?.allow
			]);
			/**
			* Commit an edit.
			*
			* Selecting `custom` is implicit for the session and workspace scopes: adding
			* the first rule IS the act of overriding, and making the user flip a mode
			* switch first would let them save rules nothing reads.
			*/
			const commit = (next) => {
				setRows(next);
				const allow = fromDrafts(next);
				lastPushedSignature.current = JSON.stringify(allow);
				onChange(scope === "global" ? { allow } : {
					mode: "custom",
					allow
				});
			};
			/**
			* Switch the source layer.
			*
			* Entering `custom` seeds the draft from the rules that were in force, so the
			* transition reads as "take over what I was already getting" rather than
			* silently emptying the list.
			*/
			const switchSource = (mode) => {
				if (onSourceModeChange) {
					onSourceModeChange(mode);
					return;
				}
				if (mode === "custom") {
					const allow = fromDrafts(toDrafts(effectiveAllow));
					lastPushedSignature.current = JSON.stringify(allow);
					onChange({
						mode: "custom",
						allow
					});
				} else onChange({ mode });
			};
			const addRow = () => {
				const path = pathDraft.trim();
				if (!path) return;
				const description = descDraft.trim();
				commit([...rows, {
					key: nextKey(),
					path,
					...description ? { description } : {}
				}]);
				setPathDraft("");
				setDescDraft("");
			};
			const removeRow = (key) => {
				commit(rows.filter((row) => row.key !== key));
			};
			/**
			* Fill a preset's rows into the draft.
			*
			* Goes through {@link commit}, so a preset is subject to exactly the same
			* normalization as a hand-typed row — trimming, the empty-path drop, the
			* description length cap — and lands on the same save path. There is no
			* separate "from template" provenance: once filled, a row is a row, which is
			* what lets the user edit or delete it like any other.
			*
			* Paths already present are skipped rather than duplicated, so clicking a
			* preset twice, or one whose paths overlap another (Android and Java share
			* `~/.m2/repository` and `~/.gradle`), converges instead of piling up.
			*/
			const applyTemplate = (group) => {
				const additions = missingEntries(rows, group.entries);
				if (additions.length === 0) return;
				disarmRow();
				commit([...rows, ...additions.map((entry) => ({
					...entry,
					key: nextKey()
				}))]);
			};
			const builtinGroups = sandboxPathTemplates(t("sessionSettings.sandbox.add") === "Add" ? "en" : "zh").map((template) => ({
				id: template.id,
				label: t(template.labelKey),
				entries: template.entries
			}));
			const userGroups = userTemplates.map((template) => ({
				id: template.id,
				label: template.name,
				entries: template.entries,
				template
			}));
			const updateRow = (key, patch) => {
				commit(rows.map((row) => row.key === key ? {
					...row,
					...patch
				} : row));
			};
			const disabled = isReadonly;
			/**
			* The row whose remove button is armed, if any.
			*
			* A row's draft deletion is not destructive (it needs an explicit Save), so
			* this guards a mis-click, not data loss: one click disarms to nothing, and
			* the second within {@link DELETE_CONFIRM_MS} deletes. Rows are keyed rather
			* than indexed so a commit that renumbers nothing can disarm the wrong row.
			*/
			const [armedRowKey, setArmedRowKey] = react.useState(null);
			const armedTimer = react.useRef(void 0);
			/**
			* Clear the arm.
			*
			* Depends on nothing but a ref and the state setter, so the same callback can
			* be handed to every row's `onFocus`/`onBlur` without capturing a stale key.
			*/
			const disarmRow = react.useCallback(() => {
				if (armedTimer.current !== void 0) clearTimeout(armedTimer.current);
				armedTimer.current = void 0;
				setArmedRowKey(null);
			}, []);
			react.useEffect(() => () => {
				if (armedTimer.current !== void 0) clearTimeout(armedTimer.current);
			}, []);
			const handleRemoveClick = (key) => {
				if (armedRowKey !== key) {
					if (armedTimer.current !== void 0) clearTimeout(armedTimer.current);
					setArmedRowKey(key);
					armedTimer.current = setTimeout(() => {
						armedTimer.current = void 0;
						setArmedRowKey(null);
					}, DELETE_CONFIRM_MS);
					return;
				}
				disarmRow();
				removeRow(key);
			};
			const { copiedKey, copy } = useCopyFeedback();
			const copiedDraft = copiedKey === "sandbox-draft";
			const templateTitle = t("sessionSettings.sandbox.templatesExportTitle");
			/** The stored presets' manager; closed until asked for. */
			const [templatesModalOpen, setTemplatesModalOpen] = react.useState(false);
			/**
			* One headed button row.
			*
			* A preset button is disabled once every path it carries is already in the
			* draft, and says so in its title: the count is what keeps a preset that adds
			* two of five paths from looking like it did nothing.
			*/
			const presetGroup = (key, label, groups) => e$16("div", {
				key,
				className: "dsh-sandbox-template-group"
			}, e$16("div", { className: "dsh-sandbox-templates-label" }, label), e$16("div", { className: "dsh-sandbox-templates-groups" }, groups.length === 0 ? e$16("span", { className: "dsh-sandbox-template-empty" }, key === "custom" ? t("sessionSettings.sandbox.templatesCustomEmpty") : t("sessionSettings.sandbox.templatesBuiltinEmpty")) : groups.map((group) => {
				const additions = missingEntries(rows, group.entries);
				const exhausted = additions.length === 0;
				return e$16("button", {
					key: group.id,
					type: "button",
					className: `dsh-sandbox-template-btn ${exhausted ? "added" : ""}`,
					disabled: disabled || exhausted,
					title: exhausted ? t("sessionSettings.sandbox.templatesApplied") : `+${additions.length}`,
					onClick: () => applyTemplate(group)
				}, group.label, exhausted ? e$16("span", { className: "dsh-sandbox-template-mark" }, t("sessionSettings.sandbox.templatesApplied")) : null);
			})));
			/**
			* The source picker, matching the model / MCP / skills panels.
			*
			* `global` has no picker because there is no layer beneath it. The session
			* scope omits the workspace entry when the page knows of no workspace, rather
			* than offering a tab that could never resolve.
			*/
			const sourceTabs = scope === "session" ? [
				...currentWorkspaceId ? [{
					key: "workspace",
					label: t("sessionSettings.sourceTabs.workspace"),
					active: sourceMode === "workspace",
					onClick: () => switchSource("workspace")
				}] : [],
				{
					key: "global",
					label: t("sessionSettings.sourceTabs.global"),
					active: sourceMode === "global",
					onClick: () => switchSource("global")
				},
				{
					key: "custom",
					label: t("sessionSettings.sourceTabs.custom"),
					active: sourceMode === "custom",
					onClick: () => switchSource("custom")
				}
			] : scope === "workspace" ? [{
				key: "global",
				label: t("sessionSettings.sourceTabs.global"),
				active: sourceMode === "global",
				onClick: () => switchSource("global")
			}, {
				key: "custom",
				label: t("sessionSettings.sourceTabs.workspaceCustom"),
				active: sourceMode === "custom",
				onClick: () => switchSource("custom")
			}] : [];
			return e$16("div", { className: "dsh-view-content-inner" }, sourceTabs.length > 0 ? e$16("div", { className: "dsh-source-tabs-wrap" }, e$16("div", { className: "dsh-source-tabs-label" }, t("sessionSettings.sourceTabs.label")), e$16("div", {
				className: "dsh-source-tabs-nav",
				role: "tablist"
			}, sourceTabs.map((tab) => e$16("button", {
				key: tab.key,
				type: "button",
				role: "tab",
				"aria-selected": tab.active,
				className: `dsh-source-tab-btn ${tab.active ? "active" : ""}`,
				onClick: tab.onClick
			}, tab.label)))) : null, effectiveMode && effectiveMode !== "workspace-write" ? e$16("div", { className: "dsh-sandbox-notice" }, e$16(Badge, {
				label: effectiveMode,
				variant: "workspace"
			}), e$16("span", { className: "dsh-sandbox-notice-text" }, t("sessionSettings.sandbox.modeHint"))) : null, e$16("div", { className: "dsh-session-skills-box" }, e$16("div", { className: "dsh-sandbox-head" }, e$16("div", { className: "dsh-sandbox-title" }, t("sessionSettings.sandbox.title")), e$16("div", { className: "dsh-sandbox-subtitle" }, t("sessionSettings.sandbox.subtitle"))), rows.length === 0 ? e$16(EmptyState, { message: t(isReadonly ? "sessionSettings.sandbox.emptyInherited" : "sessionSettings.sandbox.empty") }) : e$16("div", { className: "dsh-sandbox-list" }, rows.map((row) => e$16("div", {
				key: row.key,
				className: "dsh-sandbox-row"
			}, e$16("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-path",
				value: row.path,
				disabled,
				placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
				onFocus: disarmRow,
				onChange: (ev) => {
					disarmRow();
					updateRow(row.key, { path: ev.target.value });
				}
			}), e$16("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-desc",
				value: row.description ?? "",
				disabled,
				placeholder: t("sessionSettings.sandbox.descPlaceholder"),
				onFocus: disarmRow,
				onChange: (ev) => {
					disarmRow();
					updateRow(row.key, { description: ev.target.value });
				}
			}), !isReadonly ? e$16("button", {
				type: "button",
				className: armedRowKey === row.key ? "dsh-mcp-text-btn dsh-sandbox-remove-armed" : "dsh-mcp-text-btn",
				disabled,
				"aria-label": armedRowKey === row.key ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove"),
				onClick: () => handleRemoveClick(row.key),
				onBlur: disarmRow
			}, armedRowKey === row.key ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove")) : null))), !isReadonly ? e$16("div", { className: "dsh-sandbox-templates" }, presetGroup("builtin", t("sessionSettings.sandbox.templatesBuiltin"), builtinGroups), presetGroup("custom", t("sessionSettings.sandbox.templatesCustom"), userGroups), e$16("div", { className: "dsh-sandbox-template-actions" }, onCreateTemplate ? e$16("button", {
				type: "button",
				className: "dsh-sandbox-template-action",
				disabled,
				onClick: () => setTemplatesModalOpen(true)
			}, t("sessionSettings.sandbox.templatesManage")) : null, e$16("button", {
				type: "button",
				className: "dsh-sandbox-template-action",
				disabled: rows.length === 0 || copiedDraft,
				onClick: () => {
					copy(formatSandboxEntries(fromDrafts(rows), templateTitle), "sandbox-draft");
				}
			}, copiedDraft ? t("sessionSettings.sandbox.templatesCopied") : t("sessionSettings.sandbox.templatesExport"))), e$16("div", { className: "dsh-sandbox-hint" }, t("sessionSettings.sandbox.templatesHint")), e$16("div", { className: "dsh-sandbox-hint" }, t("sessionSettings.sandbox.templatesExportHint"))) : null, !isReadonly ? e$16("div", { className: "dsh-sandbox-row dsh-sandbox-add" }, e$16("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-path",
				value: pathDraft,
				disabled,
				placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
				onFocus: disarmRow,
				onChange: (ev) => {
					disarmRow();
					setPathDraft(ev.target.value);
				},
				onKeyDown: (ev) => {
					if (ev.key === "Enter") addRow();
				}
			}), e$16("input", {
				type: "text",
				className: "dsh-sandbox-input dsh-sandbox-input-desc",
				value: descDraft,
				disabled,
				placeholder: t("sessionSettings.sandbox.descPlaceholder"),
				onFocus: disarmRow,
				onChange: (ev) => {
					disarmRow();
					setDescDraft(ev.target.value);
				},
				onKeyDown: (ev) => {
					if (ev.key === "Enter") addRow();
				}
			}), e$16("button", {
				type: "button",
				className: "dsh-mcp-text-btn",
				disabled: disabled || !pathDraft.trim(),
				onClick: addRow
			}, t("sessionSettings.sandbox.add"))) : null, e$16("div", { className: "dsh-sandbox-hint" }, t("sessionSettings.sandbox.pathHint"))), skipped.length > 0 ? e$16("div", { className: "dsh-sandbox-skipped" }, e$16("div", { className: "dsh-sandbox-skipped-title" }, t("sessionSettings.sandbox.skippedTitle")), skipped.map((entry) => e$16("div", {
				key: `${entry.path}:${entry.reason}`,
				className: "dsh-sandbox-skipped-row"
			}, e$16(Badge, {
				label: entry.path,
				variant: "status-disabled"
			}), e$16("span", { className: "dsh-sandbox-skipped-reason" }, entry.reason)))) : null, e$16(SandboxTemplatesModal, {
				open: templatesModalOpen && !isReadonly,
				templates: userTemplates,
				builtinNames: builtinGroups.map((group) => group.label),
				error: templatesError,
				onClose: () => setTemplatesModalOpen(false),
				onCreate: onCreateTemplate,
				onRemove: onRemoveTemplate,
				t
			}), !isReadonly && scope !== "session" && currentWorkspaceId === void 0 ? e$16("div", { className: "dsh-sandbox-hint" }, t("sessionSettings.sandbox.noWorkspaceHint")) : null);
		}
		//#endregion
		//#region src/client/skills/components/SkillCard.ts
		const e$15 = react.createElement;
		function SkillCard({ skill, isModelDisabled, isUserDisabled, showStatusBadges = false, onClick, t }) {
			const isRuntime = Boolean(skill.isRuntime);
			const { sourceClass, sourceLabel } = getSkillSourceMeta(skill, t);
			const badges = [];
			badges.push({
				label: sourceLabel,
				variant: sourceClass
			});
			if (showStatusBadges || !isRuntime) {
				badges.push({
					label: !isModelDisabled ? t("sessionSettings.skills.modelInvocableEnabled") : t("sessionSettings.skills.modelInvocableDisabled"),
					variant: !isModelDisabled ? "status-enabled" : "status-disabled"
				});
				badges.push({
					label: !isUserDisabled ? t("sessionSettings.skills.userInvocableEnabled") : t("sessionSettings.skills.userInvocableDisabled"),
					variant: !isUserDisabled ? "status-enabled" : "status-disabled"
				});
			}
			return e$15(ItemToggleCard, {
				key: skill.name,
				id: skill.name,
				title: skill.name,
				badges,
				description: skill.description,
				onClick
			});
		}
		//#endregion
		//#region src/client/session/sections/SessionSkillsSection.ts
		const e$14 = react.createElement;
		function SessionSkillsSection({ scope = "session", skillsConfig, availableSkills, currentWorkspaceId, skillsSearch, refreshingSkills, effectiveDisabledModelSet, effectiveDisabledUserSet, onSkillsModeChange, onSkillsSearchChange, onRefreshSkills, onOpenSessionSkillModal, policyFailures = [], t }) {
			const filteredSkills = availableSkills.filter((s) => {
				if (scope !== "session" && s.isRuntime) return false;
				if (!skillsSearch.trim()) return true;
				const q = skillsSearch.trim().toLowerCase();
				return s.name.toLowerCase().includes(q) || (s.description || "").toLowerCase().includes(q);
			});
			const activeSourceMode = sourceModeFor(scope, skillsConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const sourceTabs = scope === "session" ? [
				...currentWorkspaceId ? [{
					key: "workspace",
					label: t("sessionSettings.sourceTabs.workspace"),
					active: activeSourceMode === "workspace",
					onClick: () => onSkillsModeChange("workspace")
				}] : [],
				{
					key: "global",
					label: t("sessionSettings.sourceTabs.global"),
					active: activeSourceMode === "global",
					onClick: () => onSkillsModeChange("global")
				},
				{
					key: "custom",
					label: t("sessionSettings.sourceTabs.custom"),
					active: activeSourceMode === "custom",
					onClick: () => onSkillsModeChange("custom")
				}
			] : scope === "workspace" ? [{
				key: "global",
				label: t("sessionSettings.sourceTabs.global"),
				active: activeSourceMode === "global",
				onClick: () => onSkillsModeChange("global")
			}, {
				key: "custom",
				label: t("sessionSettings.sourceTabs.workspaceCustom"),
				active: activeSourceMode === "custom",
				onClick: () => onSkillsModeChange("custom")
			}] : [];
			return e$14("div", { className: "dsh-view-content-inner" }, sourceTabs.length > 0 ? e$14("div", { className: "dsh-source-tabs-wrap" }, e$14("div", { className: "dsh-source-tabs-label" }, t("sessionSettings.sourceTabs.label")), e$14("div", {
				className: "dsh-source-tabs-nav",
				role: "tablist"
			}, sourceTabs.map((tab) => e$14("button", {
				key: tab.key,
				type: "button",
				role: "tab",
				"aria-selected": tab.active,
				className: `dsh-source-tab-btn ${tab.active ? "active" : ""}`,
				onClick: tab.onClick
			}, tab.label)))) : null, availableSkills.length === 0 ? e$14(EmptyState, { message: t("sessionSettings.skills.empty") }) : e$14("div", { className: "dsh-session-skills-box" }, e$14(SearchToolbar, {
				value: skillsSearch,
				onChange: onSkillsSearchChange,
				placeholder: t("sessionSettings.skills.searchPlaceholder"),
				className: "dsh-skills-toolbar",
				inputClassName: "dsh-skills-search-input",
				actions: e$14("button", {
					type: "button",
					className: "dsh-mcp-text-btn",
					disabled: refreshingSkills,
					onClick: onRefreshSkills
				}, refreshingSkills ? e$14(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
					size: 12,
					className: "dsh-spin"
				}) : e$14(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 12 }), t("sessionSettings.skills.refresh"))
			}), policyFailures.length > 0 ? e$14("div", {
				className: "dsh-skills-policy-failures",
				role: "alert"
			}, e$14("div", { className: "dsh-skills-policy-failures-title" }, t("sessionSettings.skills.policyFailuresTitle")), ...policyFailures.map((failure) => e$14("div", {
				key: failure.name,
				className: "dsh-skills-policy-failure-row"
			}, e$14("code", { className: "dsh-skills-policy-failure-name" }, failure.name), e$14("span", { className: "dsh-skills-policy-failure-reason" }, failure.reason)))) : null, filteredSkills.length === 0 ? e$14(EmptyState, { message: t("sessionSettings.skills.noMatch") }) : e$14("div", { className: "dsh-session-skills-list" }, filteredSkills.map((skill) => e$14(SkillCard, {
				key: skill.name,
				skill,
				isModelDisabled: effectiveDisabledModelSet.has(skill.name),
				isUserDisabled: effectiveDisabledUserSet.has(skill.name),
				showStatusBadges: true,
				onClick: () => onOpenSessionSkillModal(skill, isReadonly),
				t
			})))));
		}
		//#endregion
		//#region src/client/mcp/components/McpPrimitivesTabs.ts
		const e$13 = react.createElement;
		/**
		* The 工具 / 资源 / 提示词 tab strip shared by both management modals.
		*
		* Reuses the existing `.dsh-session-tools-mode-tab` visuals so the new tabs read
		* as the same control the tools modal already ships, and declares the ARIA tab
		* roles the strip previously lacked.
		*/
		function McpPrimitivesTabs({ active, onChange, items }) {
			return e$13("div", {
				className: "dsh-session-tools-mode-tabs dsh-mcp-primitive-tabs",
				role: "tablist"
			}, items.map((item) => e$13("button", {
				key: item.key,
				type: "button",
				role: "tab",
				"aria-selected": active === item.key,
				className: `dsh-session-tools-mode-tab ${active === item.key ? "active" : ""}`,
				onClick: () => onChange(item.key)
			}, item.label, typeof item.count === "number" && item.count > 0 ? e$13("span", { className: "dsh-mcp-primitive-tab-count" }, String(item.count)) : null)));
		}
		//#endregion
		//#region src/client/mcp/components/McpToolsModal.ts
		const e$12 = react.createElement;
		function McpToolsModal({ open, server, busy = false, error, toolsList, disabledToolsSet, activeTab, onTabChange, tabCounts, resourcePanel, promptPanel, onToggleTool, onToggleAllTools, onRefresh, onClose, title, headerExtra, toolsHeader, footer, t }) {
			const [search, setSearch] = react.useState("");
			const [expandedSchemas, setExpandedSchemas] = react.useState(/* @__PURE__ */ new Set());
			const [schemaModes, setSchemaModes] = react.useState({});
			if (!open || !server) return null;
			const handleToggleSchema = (toolName) => {
				setExpandedSchemas((prev) => {
					const next = new Set(prev);
					if (next.has(toolName)) next.delete(toolName);
					else next.add(toolName);
					return next;
				});
			};
			const filteredTools = toolsList.filter((tool) => {
				const q = search.trim().toLowerCase();
				if (!q) return true;
				return tool.name.toLowerCase().includes(q) || tool.description && tool.description.toLowerCase().includes(q);
			});
			return e$12(ModalDialog, {
				open: Boolean(server),
				onClose,
				title,
				headerExtra: headerExtra ?? null,
				panelClassName: "dsh-mcp-tools-modal",
				footer
			}, e$12(McpPrimitivesTabs, {
				active: activeTab,
				onChange: onTabChange,
				items: [
					{
						key: "tools",
						label: t("mcpServers.primitives.tabTools"),
						count: tabCounts.tools
					},
					{
						key: "resources",
						label: t("mcpServers.primitives.tabResources"),
						count: tabCounts.resources
					},
					{
						key: "prompts",
						label: t("mcpServers.primitives.tabPrompts"),
						count: tabCounts.prompts
					}
				]
			}), activeTab === "tools" ? e$12(react.Fragment, null, toolsHeader ?? null, e$12(SearchToolbar, {
				value: search,
				onChange: setSearch,
				placeholder: t("mcpServers.toolsModal.searchPlaceholder"),
				actions: [
					e$12("button", {
						key: "enableAll",
						type: "button",
						className: "dsh-sam-btn secondary",
						disabled: busy || toolsList.length === 0,
						onClick: () => onToggleAllTools(true)
					}, t("mcpServers.toolsModal.enableAll")),
					e$12("button", {
						key: "disableAll",
						type: "button",
						className: "dsh-sam-btn secondary",
						disabled: busy || toolsList.length === 0,
						onClick: () => onToggleAllTools(false)
					}, t("mcpServers.toolsModal.disableAll")),
					e$12("button", {
						key: "retry",
						type: "button",
						className: "dsh-sam-btn secondary",
						disabled: busy,
						onClick: onRefresh,
						title: t("mcpServers.actions.refresh")
					}, busy ? e$12(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
						size: 14,
						className: "dsh-spin"
					}) : e$12(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), busy ? t("mcpServers.actions.toolsFetching") : t("mcpServers.actions.refresh"))
				]
			}), busy ? e$12("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("mcpServers.actions.toolsFetching")) : error ? e$12("div", {
				className: "dsh-sam-notice error",
				style: { margin: "14px 0" }
			}, t("mcpServers.toolsModal.fetchFailed") + error) : toolsList.length === 0 ? e$12("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("mcpServers.toolsModal.serverNoTools")) : filteredTools.length === 0 ? e$12("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("mcpServers.toolsModal.empty")) : e$12("div", { className: "dsh-mcp-tools-list" }, filteredTools.map((tool) => {
				const isDisabled = disabledToolsSet.has(tool.name);
				const isSchemaExpanded = expandedSchemas.has(tool.name);
				const hasSchema = tool.inputSchema && Object.keys(tool.inputSchema).length > 0;
				return e$12("div", {
					key: tool.name,
					className: `dsh-mcp-tool-card ${isDisabled ? "disabled" : ""}`
				}, e$12("div", { className: "dsh-mcp-tool-card-main" }, e$12("div", { className: "dsh-mcp-tool-card-left" }, e$12("div", {
					className: `dsh-mcp-switch-btn ${!isDisabled ? "active" : ""}`,
					role: "button",
					tabIndex: 0,
					style: {
						marginTop: 2,
						cursor: "pointer"
					},
					onClick: () => onToggleTool(tool.name),
					onKeyDown: (evt) => {
						if (evt.key === "Enter" || evt.key === " ") {
							evt.preventDefault();
							onToggleTool(tool.name);
						}
					},
					title: !isDisabled ? t("mcpServers.toolsModal.statusEnabled") : t("mcpServers.toolsModal.statusDisabled")
				}, e$12("span", { className: "dsh-mcp-switch-thumb" })), e$12("div", { className: "dsh-mcp-tool-info" }, e$12("div", { className: "dsh-mcp-tool-title-row" }, e$12("span", { className: "dsh-mcp-tool-name" }, tool.name), e$12("span", { className: `dsh-mcp-tool-status-pill ${!isDisabled ? "active" : "disabled"}` }, !isDisabled ? t("mcpServers.toolsModal.statusEnabled") : t("mcpServers.toolsModal.statusDisabled"))), tool.description ? e$12("div", { className: "dsh-mcp-tool-desc" }, tool.description) : null)), hasSchema ? e$12("button", {
					type: "button",
					className: `dsh-mcp-tool-schema-btn ${isSchemaExpanded ? "active" : ""}`,
					onClick: () => handleToggleSchema(tool.name)
				}, isSchemaExpanded ? t("mcpServers.toolsModal.hideParameters") : t("mcpServers.toolsModal.parameters")) : null), isSchemaExpanded && hasSchema ? e$12(SchemaViewer, {
					schema: tool.inputSchema,
					mode: schemaModes[tool.name] || "list",
					onModeChange: (m) => setSchemaModes((prev) => ({
						...prev,
						[tool.name]: m
					})),
					t
				}) : null);
			}))) : activeTab === "resources" ? resourcePanel : promptPanel);
		}
		//#endregion
		//#region src/client/session/modals/SessionMcpToolsModal.ts
		const e$11 = react.createElement;
		function SessionMcpToolsModal({ server, toolsMode, disabledToolsSet, fetching, error, toolsList, isReadonly = false, activeTab, onTabChange, tabCounts, resourcePanel, promptPanel, onToolsModeChange, onToggleTool, onToggleAllTools, onResetToDefault, onFetchTools, onClose, onApply, t }) {
			if (!server) return null;
			const protoLabel = server.transport === "stdio" ? "STDIO" : "Streamable HTTP";
			const protoVariant = server.transport === "stdio" ? "stdio" : "streamable-http";
			const title = `${server.name} - ${activeTab === "tools" ? t("sessionSettings.toolsModal.title") : activeTab === "resources" ? t("mcpServers.primitives.titleResources") : t("mcpServers.primitives.titlePrompts")}`;
			const headerExtra = [
				e$11(ServerIcon, {
					key: "icon",
					server,
					transport: server.transport,
					size: 16
				}),
				server.id && server.id !== server.name ? e$11("span", {
					key: "id",
					className: "dsh-mcp-card-id"
				}, server.id) : null,
				e$11(Badge, {
					key: "proto",
					label: protoLabel,
					variant: protoVariant
				}),
				toolsList.length > 0 ? e$11(Badge, {
					key: "count",
					label: t("sessionSettings.mcp.toolsCount", { count: toolsList.length }),
					variant: "count"
				}) : null
			].filter(Boolean);
			const footer = [e$11("div", {
				key: "left",
				className: "dsh-mcp-modal-footer-left"
			}, activeTab !== "tools" ? null : toolsMode === "custom" ? disabledToolsSet.size > 0 ? e$11(Badge, {
				label: t("sessionSettings.toolsModal.disabledCount", { count: disabledToolsSet.size }),
				variant: "disabled-tools"
			}) : e$11(Badge, {
				label: t("sessionSettings.toolsModal.allEnabledCount", { total: toolsList.length }),
				variant: "stdio"
			}) : e$11(Badge, {
				label: t("sessionSettings.toolsModal.modeDefaultTitle"),
				variant: "stdio"
			})), e$11("div", {
				key: "right",
				className: "dsh-mcp-modal-footer-right"
			}, isReadonly || activeTab !== "tools" ? e$11("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				onClick: onClose
			}, t("sessionSettings.skills.modalDoneBtn")) : [e$11("button", {
				key: "cancel",
				type: "button",
				className: "dsh-sam-btn secondary",
				onClick: onClose
			}, t("sessionSettings.toolsModal.cancel")), e$11("button", {
				key: "apply",
				type: "button",
				className: "dsh-sam-btn primary",
				onClick: onApply
			}, t("sessionSettings.toolsModal.save"))])];
			const toolsHeader = isReadonly || activeTab !== "tools" ? null : e$11("div", { className: "dsh-session-tools-mode-tabs" }, e$11("button", {
				type: "button",
				className: `dsh-session-tools-mode-tab ${toolsMode === "global" ? "active" : ""}`,
				onClick: () => onToolsModeChange("global")
			}, t("sessionSettings.toolsModal.modeDefaultTitle")), e$11("button", {
				type: "button",
				className: `dsh-session-tools-mode-tab ${toolsMode === "custom" ? "active" : ""}`,
				onClick: () => onToolsModeChange("custom")
			}, t("sessionSettings.toolsModal.modeCustomTitle")), toolsMode === "custom" ? e$11("button", {
				key: "reset",
				type: "button",
				className: "dsh-sam-btn secondary dsh-session-tools-mode-reset",
				disabled: fetching,
				onClick: onResetToDefault
			}, t("sessionSettings.toolsModal.resetToDefault")) : null);
			return e$11(McpToolsModal, {
				open: true,
				server,
				busy: fetching,
				error,
				toolsList,
				disabledToolsSet,
				activeTab,
				onTabChange,
				tabCounts,
				resourcePanel,
				promptPanel,
				onToggleTool,
				onToggleAllTools,
				onRefresh: onFetchTools,
				onClose,
				title,
				headerExtra,
				toolsHeader,
				footer,
				t
			});
		}
		//#endregion
		//#region src/client/mcp/components/McpResourcePanel.ts
		const e$10 = react.createElement;
		/** One template row with its own variable form. */
		function TemplateRow({ template, readState, onRead, onCopy, copiedKey, t }) {
			const [values, setValues] = react.useState({});
			const [expanded, setExpanded] = react.useState(false);
			/**
			* Variables the user has left at least once.
			*
			* Every declared variable starts empty, so `missing` is non-empty on first
			* paint. Reporting that as an error would mark untouched fields as wrong
			* before the user has done anything, so the error style waits for a blur.
			*/
			const [touched, setTouched] = react.useState({});
			const missing = missingTemplateVariables(template.variableNames, values);
			const ready = isTemplateReady(template, values);
			const copyKey = `tplCopy:${template.uriTemplate}`;
			const read = readState(`tpl:${template.uriTemplate}`);
			const isThis = read.targetKey !== void 0;
			return e$10("div", { className: "dsh-mcp-tool-card dsh-mcp-primitive-card" }, e$10("div", { className: "dsh-mcp-tool-card-main" }, e$10("div", { className: "dsh-mcp-tool-info" }, e$10("div", { className: "dsh-mcp-tool-title-row" }, e$10("span", { className: "dsh-mcp-tool-name" }, template.name), e$10("span", { className: "dsh-mcp-proto-badge streams" }, t("mcpServers.primitives.templateBadge")), template.mimeType ? e$10("span", { className: "dsh-mcp-proto-badge" }, template.mimeType) : null), template.description ? e$10("div", { className: "dsh-mcp-tool-desc" }, template.description) : null, e$10("code", { className: "dsh-mcp-primitive-uri" }, template.uriTemplate), e$10("div", { className: "dsh-mcp-primitive-vars" }, template.variableNames.map((name) => e$10("label", {
				key: name,
				className: "dsh-mcp-primitive-var"
			}, e$10("span", { className: "dsh-mcp-primitive-var-name" }, name), e$10("input", {
				type: "text",
				className: `dsh-sam-select ${touched[name] && missing.includes(name) ? "invalid" : ""}`,
				value: values[name] ?? "",
				"aria-invalid": touched[name] && missing.includes(name) ? true : void 0,
				onChange: (evt) => {
					const next = evt.target.value;
					setValues((prev) => ({
						...prev,
						[name]: next
					}));
				},
				onBlur: () => setTouched((prev) => prev[name] ? prev : {
					...prev,
					[name]: true
				})
			})))), expanded ? e$10("div", { className: "dsh-mcp-primitive-read-box" }, isThis && read.loading ? e$10("div", { className: "dsh-sam-desc" }, t("mcpServers.primitives.reading")) : isThis && read.error ? e$10("div", { className: "dsh-sam-notice error" }, read.error) : isThis && read.result ? e$10("pre", { className: "dsh-mcp-primitive-content" }, renderResourceContents(read.result.contents ?? [])) : null) : null)), e$10("div", { className: "dsh-mcp-primitive-actions" }, e$10("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				title: t("mcpServers.primitives.copyTemplate"),
				onClick: () => onCopy(template.uriTemplate, copyKey)
			}, e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconCopyOutlineMedium, { size: 14 }), copiedKey === copyKey ? t("mcpServers.primitives.copied") : t("mcpServers.primitives.copy")), isThis && read.result ? e$10("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				disabled: !ready || read.loading,
				title: ready ? t("mcpServers.primitives.refreshRead") : t("mcpServers.primitives.missingVars", { names: missing.join(", ") }),
				onClick: () => onRead({
					uriTemplate: template.uriTemplate,
					variables: values
				})
			}, read.loading ? e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 14,
				className: "dsh-spin"
			}) : e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.refreshRead")) : e$10("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				disabled: !ready || read.loading,
				title: ready ? t("mcpServers.primitives.readBtn") : t("mcpServers.primitives.missingVars", { names: missing.join(", ") }),
				onClick: () => {
					setExpanded(true);
					onRead({
						uriTemplate: template.uriTemplate,
						variables: values
					});
				}
			}, isThis && read.loading ? e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 14,
				className: "dsh-spin"
			}) : null, t("mcpServers.primitives.readBtn"))));
		}
		/** One concrete resource row. */
		function ResourceRow({ resource, readState, onRead, onCopy, copiedKey, t }) {
			const [expanded, setExpanded] = react.useState(false);
			const copyKey = `uriCopy:${resource.uri}`;
			const read = readState(`uri:${resource.uri}`);
			const isThis = read.targetKey !== void 0;
			return e$10("div", { className: "dsh-mcp-tool-card dsh-mcp-primitive-card" }, e$10("div", { className: "dsh-mcp-tool-card-main" }, e$10("div", { className: "dsh-mcp-tool-info" }, e$10("div", { className: "dsh-mcp-tool-title-row" }, e$10("span", { className: "dsh-mcp-tool-name" }, resourceLabel(resource)), resource.mimeType ? e$10("span", { className: "dsh-mcp-proto-badge" }, resource.mimeType) : null, typeof resource.size === "number" ? e$10("span", { className: "dsh-mcp-proto-badge" }, `${resource.size} B`) : null), resource.description ? e$10("div", { className: "dsh-mcp-tool-desc" }, resource.description) : null, e$10("code", { className: "dsh-mcp-primitive-uri" }, resource.uri), expanded ? e$10("div", { className: "dsh-mcp-primitive-read-box" }, isThis && read.loading ? e$10("div", { className: "dsh-sam-desc" }, t("mcpServers.primitives.reading")) : isThis && read.error ? e$10("div", { className: "dsh-sam-notice error" }, read.error) : isThis && read.result ? e$10("pre", { className: "dsh-mcp-primitive-content" }, renderResourceContents(read.result.contents ?? [])) : null) : null)), e$10("div", { className: "dsh-mcp-primitive-actions" }, e$10("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				title: t("mcpServers.primitives.copyUri"),
				onClick: () => onCopy(resource.uri, copyKey)
			}, e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconCopyOutlineMedium, { size: 14 }), copiedKey === copyKey ? t("mcpServers.primitives.copied") : t("mcpServers.primitives.copy")), isThis && read.result ? e$10("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				disabled: read.loading,
				onClick: () => onRead({ uri: resource.uri })
			}, read.loading ? e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 14,
				className: "dsh-spin"
			}) : e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.refreshRead")) : e$10("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				disabled: read.loading,
				onClick: () => {
					setExpanded(true);
					onRead({ uri: resource.uri });
				}
			}, isThis && read.loading ? e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 14,
				className: "dsh-spin"
			}) : null, t("mcpServers.primitives.readBtn"))));
		}
		/**
		* The 资源 tab: literal resources and parameterized templates.
		*
		* Read-only by design. The three shared resource tools the model sees are owned
		* by `@deepseek-ai/dsh-mcp-resources` and gated per session by the scope policy;
		* this panel only inspects what a server exposes, and its reads never enter a
		* session or a model prompt.
		*/
		function McpResourcePanel({ resources, resourceTemplates, capabilities, loading, error, loaded, readState, onRefresh, onRead, onCopy, copiedKey, t }) {
			const [search, setSearch] = react.useState("");
			const term = search.trim().toLowerCase();
			const match = (haystack) => !term || haystack.some((value) => (value ?? "").toLowerCase().includes(term));
			const filteredResources = resources.filter((resource) => match([
				resource.name,
				resource.title,
				resource.uri,
				resource.description
			]));
			const filteredTemplates = resourceTemplates.filter((template) => match([
				template.name,
				template.title,
				template.uriTemplate,
				template.description
			]));
			const declared = capabilities?.resources === true;
			const total = resources.length + resourceTemplates.length;
			const toolbar = e$10(SearchToolbar, {
				value: search,
				onChange: setSearch,
				placeholder: t("mcpServers.primitives.searchPlaceholder"),
				className: "dsh-mcp-tools-toolbar",
				actions: [e$10("button", {
					key: "refresh",
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: loading,
					onClick: onRefresh,
					title: t("mcpServers.actions.refresh")
				}, loading ? e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
					size: 14,
					className: "dsh-spin"
				}) : e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), loading ? t("mcpServers.actions.toolsFetching") : t("mcpServers.actions.refresh"))]
			});
			if (loading) return e$10(react.Fragment, null, toolbar, e$10("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("mcpServers.actions.toolsFetching")));
			if (error) return e$10(react.Fragment, null, toolbar, e$10("div", { className: "dsh-sam-notice error" }, error));
			if (!declared) return e$10(react.Fragment, null, toolbar, e$10("div", null, e$10(EmptyState, {
				style: { padding: "24px 16px" },
				message: t("mcpServers.primitives.resourcesUnsupported"),
				action: e$10("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: onRefresh
				}, e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.fetchBtn"))
			})));
			if (total === 0) return e$10(react.Fragment, null, toolbar, e$10(EmptyState, {
				style: { padding: "24px 16px" },
				message: loaded ? t("mcpServers.primitives.resourcesEmpty") : t("mcpServers.primitives.notFetched"),
				action: e$10("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: onRefresh
				}, e$10(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.fetchBtn"))
			}));
			const body = [toolbar];
			if (filteredResources.length > 0) body.push(e$10("div", {
				key: "resources",
				className: "dsh-mcp-primitive-group"
			}, e$10("div", { className: "dsh-mcp-primitive-group-title" }, t("mcpServers.primitives.resourcesTitle", { count: filteredResources.length })), e$10("div", { className: "dsh-mcp-tools-list" }, filteredResources.map((resource) => e$10(ResourceRow, {
				key: resource.uri,
				resource,
				readState,
				onRead,
				onCopy,
				copiedKey,
				t
			})))));
			if (filteredTemplates.length > 0) body.push(e$10("div", {
				key: "templates",
				className: "dsh-mcp-primitive-group"
			}, e$10("div", { className: "dsh-mcp-primitive-group-title" }, t("mcpServers.primitives.templatesTitle", { count: filteredTemplates.length })), e$10("div", { className: "dsh-mcp-tools-list" }, filteredTemplates.map((template) => e$10(TemplateRow, {
				key: template.uriTemplate,
				template,
				readState,
				onRead,
				onCopy,
				copiedKey,
				t
			})))));
			if (body.length === 1) body.push(e$10("div", {
				key: "nomatch",
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("sessionSettings.skills.noMatch")));
			return e$10(react.Fragment, null, ...body);
		}
		//#endregion
		//#region src/client/mcp/components/McpPromptPanel.ts
		const e$9 = react.createElement;
		/** One prompt row: argument inputs, a fetch action, and the rendered result. */
		function PromptRow({ prompt, result, onGet, onCopy, copiedKey, t }) {
			const [values, setValues] = react.useState({});
			const [expanded, setExpanded] = react.useState(false);
			const [view, setView] = react.useState("blocks");
			const args = prompt.arguments ?? [];
			const copyKey = `prompt:${prompt.name}`;
			const rowResult = result.targetName === prompt.name ? result : void 0;
			const transcript = rowResult?.result?.messages ? renderPromptMessages(rowResult.result.messages) : "";
			return e$9("div", { className: "dsh-mcp-tool-card dsh-mcp-primitive-card" }, e$9("div", { className: "dsh-mcp-tool-card-main" }, e$9("div", { className: "dsh-mcp-tool-info" }, e$9("div", { className: "dsh-mcp-tool-title-row" }, e$9("span", { className: "dsh-mcp-tool-name" }, prompt.title || prompt.name), prompt.title && prompt.title !== prompt.name ? e$9("span", { className: "dsh-mcp-card-id" }, prompt.name) : null, args.length > 0 ? e$9("span", { className: "dsh-mcp-proto-badge" }, t("mcpServers.primitives.argCount", { count: args.length })) : null), prompt.description ? e$9("div", { className: "dsh-mcp-tool-desc" }, prompt.description) : null, args.length > 0 ? e$9("div", { className: "dsh-mcp-primitive-vars" }, args.map((arg) => e$9("label", {
				key: arg.name,
				className: "dsh-mcp-primitive-var"
			}, e$9("span", { className: "dsh-mcp-primitive-var-name" }, arg.required ? `${arg.name} *` : arg.name), e$9("input", {
				type: "text",
				className: "dsh-sam-select",
				value: values[arg.name] ?? "",
				placeholder: arg.description || arg.name,
				title: arg.description,
				onChange: (evt) => {
					const next = evt.target.value;
					setValues((prev) => ({
						...prev,
						[arg.name]: next
					}));
				}
			})))) : null, expanded ? e$9("div", { className: "dsh-mcp-primitive-read-box" }, rowResult?.loading ? e$9("div", { className: "dsh-sam-desc" }, t("mcpServers.primitives.gettingPrompt")) : rowResult?.error ? e$9("div", { className: "dsh-sam-notice error" }, rowResult.error) : rowResult?.result ? e$9(react.Fragment, null, e$9("div", { className: "dsh-mcp-tool-view-switch" }, e$9("button", {
				type: "button",
				className: `dsh-mcp-seg-btn ${view === "blocks" ? "active" : ""}`,
				onClick: () => setView("blocks")
			}, t("mcpServers.primitives.viewBlocks")), e$9("button", {
				type: "button",
				className: `dsh-mcp-seg-btn ${view === "raw" ? "active" : ""}`,
				onClick: () => setView("raw")
			}, t("mcpServers.toolsModal.viewRaw"))), rowResult.result.description ? e$9("div", { className: "dsh-mcp-param-desc" }, rowResult.result.description) : null, view === "raw" ? e$9("pre", { className: "dsh-mcp-primitive-content" }, JSON.stringify(rowResult.result.messages ?? [], null, 2)) : e$9("div", { className: "dsh-mcp-primitive-messages" }, (rowResult.result.messages ?? []).map((message, index) => e$9("div", {
				key: `${message.role}-${index}`,
				className: `dsh-mcp-primitive-message ${message.role}`
			}, e$9("div", { className: "dsh-mcp-primitive-role" }, message.role), message.blocks.map((block, blockIndex) => e$9("div", {
				key: blockIndex,
				className: `dsh-mcp-primitive-block ${block.type}`
			}, block.type === "text" ? e$9("pre", { className: "dsh-mcp-primitive-block-text" }, describePromptBlock(block)) : e$9("div", { className: "dsh-mcp-param-desc" }, describePromptBlock(block)))))))) : null) : null)), e$9("div", { className: "dsh-mcp-primitive-actions" }, rowResult?.result ? e$9("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				title: t("mcpServers.primitives.copyFullText"),
				onClick: () => onCopy(transcript, copyKey)
			}, e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconCopyOutlineMedium, { size: 14 }), copiedKey === copyKey ? t("mcpServers.primitives.copied") : t("mcpServers.primitives.copyFullText")) : null, rowResult?.result ? e$9("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				disabled: rowResult?.loading === true,
				onClick: () => {
					setExpanded(true);
					onGet(prompt.name, values);
				}
			}, rowResult?.loading ? e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 14,
				className: "dsh-spin"
			}) : e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.refreshPrompt")) : e$9("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				disabled: rowResult?.loading === true,
				onClick: () => {
					setExpanded(true);
					onGet(prompt.name, values);
				}
			}, rowResult?.loading ? e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 14,
				className: "dsh-spin"
			}) : null, t("mcpServers.primitives.getPromptBtn"))));
		}
		/**
		* The 提示词 tab: read-only prompt templates.
		*
		* The host ships no MCP prompt invocation mechanism — the official
		* `dsh-mcp-client` never calls `listPrompts`/`getPrompt` — so this panel
		* deliberately stops at rendering a template on demand. It cannot inject the
		* result into a session, and it does not try: that would be a new host-facing
		* capability, not a viewer.
		*/
		function McpPromptPanel({ prompts, capabilities, loading, error, loaded, result, onRefresh, onGet, onCopy, copiedKey, t }) {
			const [search, setSearch] = react.useState("");
			const term = search.trim().toLowerCase();
			const filtered = prompts.filter((prompt) => !term || prompt.name.toLowerCase().includes(term) || (prompt.title ?? "").toLowerCase().includes(term) || (prompt.description ?? "").toLowerCase().includes(term));
			const declared = capabilities?.prompts === true;
			const toolbar = e$9(SearchToolbar, {
				value: search,
				onChange: setSearch,
				placeholder: t("mcpServers.primitives.searchPromptPlaceholder"),
				className: "dsh-mcp-tools-toolbar",
				actions: [e$9("button", {
					key: "refresh",
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: loading,
					onClick: onRefresh,
					title: t("mcpServers.actions.refresh")
				}, loading ? e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
					size: 14,
					className: "dsh-spin"
				}) : e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), loading ? t("mcpServers.actions.toolsFetching") : t("mcpServers.actions.refresh"))]
			});
			if (loading) return e$9(react.Fragment, null, toolbar, e$9("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("mcpServers.actions.toolsFetching")));
			if (error) return e$9(react.Fragment, null, toolbar, e$9("div", { className: "dsh-sam-notice error" }, error));
			if (!declared) return e$9(react.Fragment, null, toolbar, e$9(EmptyState, {
				style: { padding: "24px 16px" },
				message: t("mcpServers.primitives.promptsUnsupported"),
				action: e$9("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: onRefresh
				}, e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.fetchBtn"))
			}));
			if (prompts.length === 0) return e$9(react.Fragment, null, toolbar, e$9(EmptyState, {
				style: { padding: "24px 16px" },
				message: loaded ? t("mcpServers.primitives.promptsEmpty") : t("mcpServers.primitives.notFetched"),
				action: e$9("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: onRefresh
				}, e$9(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }), t("mcpServers.primitives.fetchBtn"))
			}));
			return e$9(react.Fragment, null, toolbar, filtered.length === 0 ? e$9("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "32px 0",
					textAlign: "center"
				}
			}, t("sessionSettings.skills.noMatch")) : e$9("div", { className: "dsh-mcp-tools-list" }, filtered.map((prompt) => e$9(PromptRow, {
				key: prompt.name,
				prompt,
				result,
				onGet,
				onCopy,
				copiedKey,
				t
			}))));
		}
		/** A discovery result carrying nothing; used before any read. */
		const EMPTY_DISCOVERY = {
			tools: [],
			lists: {
				resources: [],
				resourceTemplates: [],
				prompts: []
			}
		};
		/**
		* Normalize one probe or cache response into a discovery result.
		*
		* The single parser for every caller. `tools` is read from `toolDetails`
		* only: the old `tools`-as-number fallback described a projection this
		* endpoint never returns, and accepting it made two call sites disagree about
		* what the same response meant.
		*
		* @param payload - a raw probe or cache response.
		* @returns the normalized discovery; absent fields become empty arrays.
		*/
		function discoveryFromResponse(payload) {
			const data = payload ?? {};
			return {
				tools: Array.isArray(data.toolDetails) ? data.toolDetails : [],
				lists: listsFromResponse(data),
				serverInfo: data.serverInfo,
				detectedTransport: data.detectedTransport
			};
		}
		/**
		* The server-list fields one discovery implies.
		*
		* The single field table: the global tab and the session page both apply this
		* patch, so a newly discovered primitive cannot reach one and miss the other.
		* `capabilities` rides in the lists because an empty list alone cannot say
		* whether a server declares a primitive at all.
		*/
		function serverPatch(discovery) {
			const { lists } = discovery;
			return {
				toolDetails: discovery.tools,
				tools: discovery.tools.length,
				resourceDetails: lists.resources,
				resourceTemplateDetails: lists.resourceTemplates,
				promptDetails: lists.prompts,
				capabilities: lists.capabilities,
				resourceCount: lists.resources.length,
				resourceTemplateCount: lists.resourceTemplates.length,
				promptCount: lists.prompts.length,
				...discovery.serverInfo ? { serverInfo: discovery.serverInfo } : {},
				...discovery.detectedTransport ? { detectedTransport: discovery.detectedTransport } : {},
				lastTestedAt: Date.now()
			};
		}
		/**
		* Stable identity for one resource row's read state.
		*
		* Template form is keyed by the template string rather than an expanded URI:
		* the panel needs the key BEFORE the read succeeds, and expansion happens
		* server-side.
		*/
		function resourceTargetKey(args) {
			return args.uri ? `uri:${args.uri}` : `tpl:${args.uriTemplate ?? ""}`;
		}
		//#endregion
		//#region src/client/mcp/discovery.ts
		/**
		* Probe one server over a single connection.
		*
		* The one request every caller shares: the discovery panel, the card's test
		* action, and the form's pre-save check all send the same body and need the
		* same normalized result. What differs is only how a failure is presented, so
		* this returns the outcome and lets the caller decide.
		*
		* @param server - the connection-relevant fields (discovered lists are output).
		* @returns the discovery plus the probe's own ok/message, or a failure.
		*/
		async function probeServer(server) {
			try {
				const res = await fetch(API_ENDPOINTS.mcpServersProbe, {
					method: API_METHODS.mcpServersProbe,
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ server })
				});
				const data = await res.json();
				if (!res.ok || !data?.ok) return {
					ok: false,
					message: data?.message
				};
				return {
					ok: true,
					message: data.message,
					discovery: discoveryFromResponse(data)
				};
			} catch (err) {
				return {
					ok: false,
					message: err instanceof Error ? err.message : String(err)
				};
			}
		}
		/** Whether any list actually carries entries (flags alone do not count). */
		function hasEntries(lists) {
			return lists.resources.length > 0 || lists.resourceTemplates.length > 0 || lists.prompts.length > 0;
		}
		/**
		* Own one server's discovery: the request, the state machine, and the reads.
		*
		* The open path is cache-first: the payload the caller already holds is used
		* when it carries entries, otherwise the cache endpoint is read. That endpoint
		* never opens a connection, so only an explicit refresh reaches the server.
		*/
		function useMcpDiscovery({ server, t }) {
			const [state, setState] = react.useState({ status: "idle" });
			const [resourceRead, setResourceRead] = react.useState({ loading: false });
			const [promptGet, setPromptGet] = react.useState({ loading: false });
			const serverId = server?.id;
			react.useEffect(() => {
				if (!server) {
					setState({ status: "idle" });
					setResourceRead({ loading: false });
					setPromptGet({ loading: false });
					return;
				}
				let cancelled = false;
				setResourceRead({ loading: false });
				setPromptGet({ loading: false });
				const seededTools = Array.isArray(server.toolDetails) ? server.toolDetails : [];
				const seededLists = listsFromResponse(server);
				if (seededTools.length > 0 || hasEntries(seededLists)) {
					setState({
						status: "ready",
						discovery: {
							tools: seededTools,
							lists: seededLists,
							serverInfo: server.serverInfo,
							detectedTransport: server.detectedTransport
						}
					});
					return;
				}
				setState({ status: "loading" });
				if (!serverId) {
					setState({ status: "idle" });
					return;
				}
				(async () => {
					try {
						const data = await (await fetch(`${API_ENDPOINTS.mcpServersCache}?id=${encodeURIComponent(serverId)}`)).json();
						if (cancelled) return;
						if (!data?.ok) {
							setState({ status: "idle" });
							return;
						}
						const cachedLists = listsFromResponse(data);
						const cachedHasAny = hasEntries(cachedLists) || cachedLists.capabilities !== void 0;
						setState(cachedHasAny ? {
							status: "ready",
							discovery: discoveryFromResponse(data)
						} : { status: "idle" });
					} catch {
						if (!cancelled) setState({ status: "idle" });
					}
				})();
				return () => {
					cancelled = true;
				};
			}, [
				server,
				serverId,
				server?.toolDetails,
				server?.resourceDetails,
				server?.resourceTemplateDetails,
				server?.promptDetails,
				server?.capabilities,
				server?.serverInfo,
				server?.detectedTransport
			]);
			/**
			* Refresh every primitive from ONE probe.
			*
			* Shared by all three tabs: the probe reports tools, resources, templates, and
			* prompts over a single connection, so there is nothing to gain from a
			* per-tab request and something to lose (divergent spinners and errors).
			*/
			const refresh = react.useCallback(async () => {
				if (!server) return void 0;
				setState({ status: "loading" });
				try {
					const res = await fetch(API_ENDPOINTS.mcpServersProbe, {
						method: API_METHODS.mcpServersProbe,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ server })
					});
					const data = await res.json();
					if (!res.ok || !data?.ok) {
						setState({
							status: "error",
							message: typeof data?.message === "string" ? data.message : t("mcpServers.primitives.fetchFailed")
						});
						return;
					}
					const discovery = discoveryFromResponse(data);
					setState({
						status: "ready",
						discovery
					});
					return discovery;
				} catch (err) {
					setState({
						status: "error",
						message: `${t("mcpServers.primitives.fetchFailed")}${err instanceof Error ? err.message : String(err)}`
					});
					return;
				}
			}, [server, t]);
			/** Read one resource (literal URI or expanded template). */
			const readResource = react.useCallback(async (args) => {
				if (!server) return;
				const targetKey = resourceTargetKey(args);
				setResourceRead({
					loading: true,
					targetKey,
					uri: args.uri
				});
				try {
					const data = await (await fetch(API_ENDPOINTS.mcpServersResourceRead, {
						method: API_METHODS.mcpServersResourceRead,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							server,
							...args.uri ? { uri: args.uri } : {},
							...args.uriTemplate ? { uriTemplate: args.uriTemplate } : {},
							...args.variables ? { variables: args.variables } : {}
						})
					})).json();
					if (!data?.ok) {
						setResourceRead({
							loading: false,
							targetKey,
							error: data?.message || t("mcpServers.primitives.readFailed")
						});
						return;
					}
					setResourceRead({
						loading: false,
						targetKey,
						result: data,
						uri: data.uri
					});
				} catch (err) {
					setResourceRead({
						loading: false,
						targetKey,
						error: `${t("mcpServers.primitives.readFailed")}${err instanceof Error ? err.message : String(err)}`
					});
				}
			}, [server, t]);
			/** Render one prompt template with the caller's argument values. */
			const getPrompt = react.useCallback(async (name, args) => {
				if (!server) return;
				setPromptGet({
					loading: true,
					targetName: name
				});
				try {
					const data = await (await fetch(API_ENDPOINTS.mcpServersPromptGet, {
						method: API_METHODS.mcpServersPromptGet,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							server,
							name,
							...args && Object.keys(args).length > 0 ? { arguments: args } : {}
						})
					})).json();
					if (!data?.ok) {
						setPromptGet({
							loading: false,
							targetName: name,
							error: data?.message || t("mcpServers.primitives.getFailed")
						});
						return;
					}
					setPromptGet({
						loading: false,
						targetName: name,
						result: data
					});
				} catch (err) {
					setPromptGet({
						loading: false,
						targetName: name,
						error: `${t("mcpServers.primitives.getFailed")}${err instanceof Error ? err.message : String(err)}`
					});
				}
			}, [server, t]);
			/** The read state of one row; every other row sees an idle placeholder. */
			const readState = react.useCallback((targetKey) => resourceRead.targetKey === targetKey ? resourceRead : { loading: false }, [resourceRead]);
			return {
				state,
				discovery: state.status === "ready" ? state.discovery : EMPTY_DISCOVERY,
				refresh,
				readResource,
				getPrompt,
				readState,
				promptGet
			};
		}
		//#endregion
		//#region src/client/skills/components/SkillDetailModal.ts
		const e$8 = react.createElement;
		function SkillDetailModal({ skill, detail, isModelDisabled, isUserDisabled, loadingContent, isSessionContext = false, isReadonly = false, saving = false, onSave, onClose, t }) {
			const [localModelDisabled, setLocalModelDisabled] = react.useState(isModelDisabled);
			const [localUserDisabled, setLocalUserDisabled] = react.useState(isUserDisabled);
			react.useEffect(() => {
				setLocalModelDisabled(isModelDisabled);
				setLocalUserDisabled(isUserDisabled);
			}, [
				skill?.name,
				isModelDisabled,
				isUserDisabled
			]);
			if (!skill || !detail) return null;
			const isRuntime = Boolean(skill.isRuntime);
			const canToggle = !isReadonly && (!isRuntime || isSessionContext);
			const { sourceClass, sourceLabel } = getSkillSourceMeta(skill, t);
			const handleSave = () => {
				if (onSave && !isReadonly) onSave(skill.name, localModelDisabled, localUserDisabled);
				else onClose();
			};
			const footerButtons = canToggle && !isReadonly && onSave ? [e$8("button", {
				key: "cancel",
				type: "button",
				className: "dsh-sam-btn secondary",
				disabled: saving,
				onClick: onClose
			}, t("sessionSettings.skills.modalCancelBtn")), e$8("button", {
				key: "save",
				type: "button",
				className: "dsh-sam-btn primary",
				disabled: saving,
				onClick: handleSave
			}, saving ? e$8(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 12,
				className: "dsh-spin"
			}) : null, saving ? t("sessionSettings.skills.modalSavingBtn") : t("sessionSettings.skills.modalSaveBtn"))] : [e$8("button", {
				key: "close",
				type: "button",
				className: "dsh-sam-btn primary",
				onClick: onClose
			}, t("sessionSettings.skills.modalDoneBtn"))];
			return e$8(ModalDialog, {
				open: true,
				onClose,
				title: skill.name,
				panelClassName: "dsh-sam-modal-panel dsh-skill-modal",
				headerExtra: [
					e$8(Badge, {
						key: "src",
						label: sourceLabel,
						variant: sourceClass
					}),
					e$8(Badge, {
						key: "model",
						label: !localModelDisabled ? t("sessionSettings.skills.modelInvocableEnabled") : t("sessionSettings.skills.modelInvocableDisabled"),
						variant: !localModelDisabled ? "status-enabled" : "status-disabled"
					}),
					e$8(Badge, {
						key: "user",
						label: !localUserDisabled ? t("sessionSettings.skills.userInvocableEnabled") : t("sessionSettings.skills.userInvocableDisabled"),
						variant: !localUserDisabled ? "status-enabled" : "status-disabled"
					})
				].filter(Boolean),
				footer: [e$8("div", {
					key: "right",
					className: "dsh-mcp-modal-footer-right"
				}, footerButtons)]
			}, e$8("div", { className: "dsh-skill-modal-body" }, skill.description ? e$8("p", { className: "dsh-skill-modal-desc" }, skill.description) : null, isRuntime && !isSessionContext ? e$8("div", { className: "dsh-skill-runtime-note" }, t("sessionSettings.skills.runtimeNotice")) : null, detail.path ? e$8("div", { className: "dsh-skill-detail-meta" }, e$8("span", null, t("sessionSettings.skills.pathLabel"), e$8("code", { className: "dsh-skill-detail-path" }, detail.path))) : null, detail.whenToUse ? e$8("div", { className: "dsh-skill-detail-meta" }, e$8("span", null, t("sessionSettings.skills.whenToUseLabel"), detail.whenToUse)) : null, e$8("div", { className: "dsh-skill-modal-section" }, e$8("h4", { className: "dsh-skill-modal-section-title" }, t("sessionSettings.skills.rulesSectionTitle")), e$8("div", { style: {
				display: "flex",
				flexDirection: "column",
				gap: "8px"
			} }, e$8("div", {
				className: `dsh-mcp-switch-card mini ${!localModelDisabled ? "active" : ""} ${!canToggle ? "readonly" : ""}`,
				onClick: canToggle ? () => setLocalModelDisabled((prev) => !prev) : void 0,
				onKeyDown: canToggle ? (evt) => {
					if (evt.key === " " || evt.key === "Enter") {
						evt.preventDefault();
						setLocalModelDisabled((prev) => !prev);
					}
				} : void 0,
				tabIndex: canToggle ? 0 : -1,
				role: "switch",
				"aria-checked": !localModelDisabled,
				"aria-disabled": !canToggle ? true : void 0,
				style: { cursor: canToggle ? "pointer" : "default" }
			}, e$8("div", { className: "dsh-mcp-switch-text" }, e$8("span", { className: "dsh-mcp-switch-title" }, t("sessionSettings.skills.modelInvocableTitle")), e$8("span", { className: "dsh-mcp-switch-desc" }, t("sessionSettings.skills.modelInvocableDesc"))), e$8("div", { className: `dsh-mcp-switch-btn ${!localModelDisabled ? "active" : ""}` }, e$8("span", { className: "dsh-mcp-switch-thumb" }))), e$8("div", {
				className: `dsh-mcp-switch-card mini ${!localUserDisabled ? "active" : ""} ${!canToggle ? "readonly" : ""}`,
				onClick: canToggle ? () => setLocalUserDisabled((prev) => !prev) : void 0,
				onKeyDown: canToggle ? (evt) => {
					if (evt.key === " " || evt.key === "Enter") {
						evt.preventDefault();
						setLocalUserDisabled((prev) => !prev);
					}
				} : void 0,
				tabIndex: canToggle ? 0 : -1,
				role: "switch",
				"aria-checked": !localUserDisabled,
				"aria-disabled": !canToggle ? true : void 0,
				style: { cursor: canToggle ? "pointer" : "default" }
			}, e$8("div", { className: "dsh-mcp-switch-text" }, e$8("span", { className: "dsh-mcp-switch-title" }, t("sessionSettings.skills.userInvocableTitle")), e$8("span", { className: "dsh-mcp-switch-desc" }, t("sessionSettings.skills.userInvocableDesc"))), e$8("div", { className: `dsh-mcp-switch-btn ${!localUserDisabled ? "active" : ""}` }, e$8("span", { className: "dsh-mcp-switch-thumb" }))))), e$8("div", { className: "dsh-skill-modal-section" }, e$8("h4", { className: "dsh-skill-modal-section-title" }, t("sessionSettings.skills.instructionsSectionTitle")), loadingContent ? e$8("div", { className: "dsh-sam-notice info" }, t("sessionSettings.skills.loadingContent")) : e$8("pre", { className: "dsh-skill-content-block" }, detail.content || t("sessionSettings.skills.noInstructions")))));
		}
		//#endregion
		//#region src/client/session/index.ts
		const e$7 = react.createElement;
		function SessionSettingsViewPage(props) {
			const { t, sessionId, onClose } = props;
			const settings = useSessionSettings(props);
			const catalogs = useSessionCatalogs(props, sessionId);
			const sandboxTemplates = useSandboxTemplates();
			const [activeNav, setActiveNav] = react.useState("model");
			const [sessionToolsReadonly, setSessionToolsReadonly] = react.useState(false);
			const [sessionSkillReadonly, setSessionSkillReadonly] = react.useState(false);
			const [primitiveTab, setPrimitiveTab] = react.useState("tools");
			const generalConfig = settings.draft("general");
			const modelConfig = settings.draft("subagentModel");
			const mcpConfig = settings.draft("mcp");
			const skillsConfig = settings.draft("skills");
			const sandboxConfig = settings.draft("sandbox");
			const setGeneralConfig = (value) => settings.update("general", value);
			const setModelConfig = (value) => settings.update("subagentModel", value);
			const setMcpConfig = (value) => settings.update("mcp", value);
			const setSkillsConfig = (value) => settings.update("skills", value);
			const setSandboxConfig = (value) => settings.update("sandbox", value);
			const workspaceSettings = settings.layers.workspace;
			const globalConfig = settings.layers.global;
			const currentWorkspaceId = settings.workspaceId;
			const effectiveGeneral = settings.effective("general");
			const effectiveSandbox = settings.effective("sandbox");
			const effectiveSkills = settings.effective("skills");
			const effectiveMcp = settings.effective("mcp");
			const effectiveDisabledModelSet = new Set(effectiveSkills.disabledModelSkills ?? []);
			const effectiveDisabledUserSet = new Set(effectiveSkills.disabledUserSkills ?? []);
			const effectiveActiveSkillsCount = catalogs.skills.filter((s) => !effectiveDisabledModelSet.has(s.name)).length;
			const effectiveActiveMcpCount = (effectiveMcp.enabledServerIds ?? []).length;
			/** The layer the sandbox panel's rules come from. */
			const sandboxSourceMode = settings.scope === "global" ? "custom" : settings.scope === "workspace" ? sandboxConfig?.mode === "custom" ? "custom" : "global" : sandboxConfig?.mode === "custom" ? "custom" : sandboxConfig?.mode ?? (currentWorkspaceId ? "workspace" : "global");
			const notice = settings.notice ?? catalogs.notice;
			react.useEffect(() => {
				if (activeNav === "mcp") catalogs.reloadServers();
			}, [activeNav, catalogs.reloadServers]);
			const handleSave = async () => {
				await settings.save();
				catalogs.reloadServers();
			};
			const handleReset = async () => {
				await settings.reset();
				catalogs.reloadServers();
			};
			const handleGeneralModeChange = (mode) => {
				if (mode === "custom") {
					const own = { general: generalConfig };
					const currentEffective = resolveEffectiveGeneral(settings.scope === "session" ? own : void 0, settings.scope === "workspace" ? own : settings.scope === "session" ? workspaceSettings : void 0, settings.scope === "global" ? own : globalConfig);
					setGeneralConfig({
						mode: "custom",
						copyConfigOnFork: currentEffective.copyConfigOnFork
					});
					return;
				}
				setGeneralConfig({ mode });
			};
			const handleCopyConfigOnForkChange = (enabled) => {
				if (settings.scope === "global") {
					setGeneralConfig({ copyConfigOnFork: enabled });
					return;
				}
				setGeneralConfig({
					mode: "custom",
					copyConfigOnFork: enabled
				});
			};
			const handleModelModeChange = (mode) => {
				const extraFlags = {
					allowAgentSelectModel: modelConfig.allowAgentSelectModel,
					overrideForkModel: modelConfig.overrideForkModel
				};
				if (mode === "workspace") setModelConfig({
					mode: "workspace",
					...extraFlags
				});
				else if (mode === "global") setModelConfig({
					mode: "global",
					...extraFlags
				});
				else if (mode === "inherit") setModelConfig({
					mode: "custom",
					inherit: true,
					...extraFlags
				});
				else if (mode === "custom") {
					const model = modelConfig.model?.provider && modelConfig.model?.model ? modelConfig.model : {
						provider: "",
						model: "",
						reasoningEffort: void 0
					};
					setModelConfig({
						mode: "custom",
						inherit: false,
						model,
						...extraFlags
					});
				}
			};
			const handleProviderChange = (providerId) => {
				const group = catalogs.providers.find((g) => g.id === providerId);
				setModelConfig({
					mode: "custom",
					inherit: false,
					model: {
						provider: providerId,
						model: group?.models?.[0]?.id || "",
						reasoningEffort: void 0
					},
					allowAgentSelectModel: modelConfig.allowAgentSelectModel,
					overrideForkModel: modelConfig.overrideForkModel
				});
			};
			const handleModelSelectChange = (modelId) => {
				const currentProvider = modelConfig.model?.provider || "";
				const efforts = (catalogs.providers.find((g) => g.id === currentProvider)?.models?.find((m) => m.id === modelId))?.reasoning?.efforts || [];
				const effort = modelConfig.model?.reasoningEffort;
				setModelConfig({
					mode: "custom",
					inherit: false,
					model: {
						provider: currentProvider,
						model: modelId,
						reasoningEffort: effort && efforts.some((eff) => eff.id === effort) ? effort : void 0
					},
					allowAgentSelectModel: modelConfig.allowAgentSelectModel,
					overrideForkModel: modelConfig.overrideForkModel
				});
			};
			const handleReasoningEffortChange = (effortId) => {
				if (!modelConfig.model) return;
				setModelConfig({
					mode: "custom",
					inherit: false,
					model: {
						...modelConfig.model,
						reasoningEffort: effortId || void 0
					},
					allowAgentSelectModel: modelConfig.allowAgentSelectModel,
					overrideForkModel: modelConfig.overrideForkModel
				});
			};
			const handleAllowAgentSelectModelChange = (allow) => setModelConfig({
				...modelConfig,
				allowAgentSelectModel: allow
			});
			const handleOverrideForkModelChange = (override) => setModelConfig({
				...modelConfig,
				overrideForkModel: override
			});
			/** Ids enabled by the layer this scope inherits from. */
			const inheritedServerIds = () => {
				if (settings.scope === "global") return mcpConfig.enabledServerIds ?? [];
				if (mcpConfig.mode === "custom") return mcpConfig.enabledServerIds ?? [];
				if (mcpConfig.mode === "workspace" && workspaceSettings?.mcp?.mode === "custom") return workspaceSettings.mcp.enabledServerIds ?? [];
				return globalConfig?.mcp?.enabledServerIds ?? [];
			};
			const handleMcpModeChange = (mode) => {
				if (mode === "custom" && (!mcpConfig.enabledServerIds || mcpConfig.enabledServerIds.length === 0)) {
					const inherited = inheritedServerIds();
					setMcpConfig({
						...mcpConfig,
						mode: "custom",
						enabledServerIds: inherited.length > 0 ? inherited : catalogs.servers.map((s) => s.id)
					});
					return;
				}
				setMcpConfig({
					...mcpConfig,
					mode
				});
			};
			const handleToggleMcpServer = (serverId) => {
				const current = inheritedServerIds();
				const next = current.includes(serverId) ? current.filter((id) => id !== serverId) : [...current, serverId];
				setMcpConfig({
					...mcpConfig,
					mode: settings.scope === "global" ? void 0 : "custom",
					enabledServerIds: next
				});
			};
			const handleToggleSelectAllMcp = () => {
				const current = inheritedServerIds();
				const all = catalogs.servers.length > 0 && catalogs.servers.every((s) => current.includes(s.id));
				setMcpConfig({
					...mcpConfig,
					mode: settings.scope === "global" ? void 0 : "custom",
					enabledServerIds: all ? [] : catalogs.servers.map((s) => s.id)
				});
			};
			const handleSandboxChange = (cfg) => setSandboxConfig(cfg);
			const handleSandboxSourceModeChange = (mode) => {
				if (mode === "custom") {
					const effective = resolveEffectiveSandbox(settings.scope === "session" ? { sandbox: sandboxConfig } : void 0, settings.scope === "global" ? void 0 : workspaceSettings ?? { sandbox: sandboxConfig }, settings.scope === "global" ? { sandbox: globalConfig.sandbox } : globalConfig);
					setSandboxConfig({
						mode: "custom",
						allow: effective.allow ?? []
					});
					return;
				}
				setSandboxConfig({ mode });
			};
			const handleSkillsModeChange = (mode) => {
				const inheritedModel = workspaceSettings?.skills?.mode === "custom" ? workspaceSettings.skills.disabledModelSkills ?? [] : [];
				const inheritedUser = workspaceSettings?.skills?.mode === "custom" ? workspaceSettings.skills.disabledUserSkills ?? [] : [];
				setSkillsConfig({
					...skillsConfig,
					mode,
					disabledModelSkills: mode === "custom" ? skillsConfig.disabledModelSkills ?? [] : mode === "workspace" ? inheritedModel : [],
					disabledUserSkills: mode === "custom" ? skillsConfig.disabledUserSkills ?? [] : mode === "workspace" ? inheritedUser : []
				});
			};
			const [sessionToolsModalServer, setSessionToolsModalServer] = react.useState(null);
			const [sessionToolsMode, setSessionToolsMode] = react.useState("global");
			const [sessionDisabledToolsSet, setSessionDisabledToolsSet] = react.useState(/* @__PURE__ */ new Set());
			const applySessionDiscovery = react.useCallback((discovery, serverId) => {
				const id = serverId ?? sessionToolsModalServer?.id;
				if (!id) return;
				const patch = serverPatch(discovery);
				setSessionToolsModalServer((prev) => prev && prev.id === id ? {
					...prev,
					...patch
				} : prev);
			}, [sessionToolsModalServer?.id]);
			const handleOpenSessionToolsModal = async (server, isReadonly) => {
				setSessionToolsReadonly(Boolean(isReadonly));
				setPrimitiveTab("tools");
				setSessionToolsMode(mcpConfig.toolsMode?.[server.id] || "global");
				setSessionDisabledToolsSet(new Set(mcpConfig.disabledTools?.[server.id] || (Array.isArray(server.disabledTools) ? server.disabledTools : [])));
				setSessionToolsModalServer(server);
			};
			const mcp = useMcpDiscovery({
				server: sessionToolsModalServer,
				t
			});
			const discovery = mcp.discovery;
			const discoveryStatus = mcp.state.status;
			const discoveryError = mcp.state.status === "error" ? mcp.state.message : void 0;
			const refreshDiscovery = async () => {
				const result = await mcp.refresh();
				if (result) applySessionDiscovery(result);
			};
			const { copiedKey, copy } = useCopyFeedback();
			const handleToggleSessionTool = (toolName) => {
				setSessionDisabledToolsSet((prev) => {
					const next = new Set(prev);
					if (next.has(toolName)) next.delete(toolName);
					else next.add(toolName);
					return next;
				});
			};
			const handleToggleAllSessionTools = (enableAll) => {
				if (enableAll) {
					setSessionDisabledToolsSet(/* @__PURE__ */ new Set());
					return;
				}
				setSessionDisabledToolsSet(new Set(discovery.tools.map((tool) => tool.name).filter((name) => Boolean(name))));
			};
			const handleResetSessionToolsToDefault = () => {
				setSessionDisabledToolsSet(new Set(Array.isArray(sessionToolsModalServer?.disabledTools) ? sessionToolsModalServer.disabledTools : []));
			};
			const handleCloseSessionToolsModal = () => {
				setSessionToolsModalServer(null);
				setPrimitiveTab("tools");
			};
			const handleApplySessionTools = () => {
				if (!sessionToolsModalServer) return;
				const serverId = sessionToolsModalServer.id;
				const nextToolsMode = { ...mcpConfig.toolsMode || {} };
				const nextDisabledTools = { ...mcpConfig.disabledTools || {} };
				nextToolsMode[serverId] = sessionToolsMode;
				if (sessionToolsMode === "custom") nextDisabledTools[serverId] = Array.from(sessionDisabledToolsSet);
				else delete nextDisabledTools[serverId];
				const enabled = mcpConfig.enabledServerIds || [];
				setMcpConfig({
					...mcpConfig,
					enabledServerIds: enabled.includes(serverId) ? enabled : [...enabled, serverId],
					toolsMode: nextToolsMode,
					disabledTools: nextDisabledTools
				});
				handleCloseSessionToolsModal();
			};
			const [sessionSkillModalTarget, setSessionSkillModalTarget] = react.useState(null);
			const [skillsContentMap, setSkillsContentMap] = react.useState({});
			const [skillsLoadingMap, setSkillsLoadingMap] = react.useState({});
			const [skillsSearch, setSkillsSearch] = react.useState("");
			const handleSaveSessionSkillModal = (skillName, modelDisabled, userDisabled) => {
				const curModel = effectiveSkills.disabledModelSkills ?? [];
				const curUser = effectiveSkills.disabledUserSkills ?? [];
				setSkillsConfig({
					...skillsConfig,
					mode: settings.scope === "global" ? void 0 : "custom",
					disabledModelSkills: modelDisabled ? Array.from(/* @__PURE__ */ new Set([...curModel, skillName])) : curModel.filter((name) => name !== skillName),
					disabledUserSkills: userDisabled ? Array.from(/* @__PURE__ */ new Set([...curUser, skillName])) : curUser.filter((name) => name !== skillName)
				});
				setSessionSkillModalTarget(null);
			};
			const handleOpenSessionSkillModal = async (skill, isReadonly) => {
				setSessionSkillReadonly(Boolean(isReadonly));
				setSessionSkillModalTarget(skill);
				const skillName = skill.name;
				if (skillsContentMap[skillName] || skill.content) return;
				setSkillsLoadingMap((prev) => ({
					...prev,
					[skillName]: true
				}));
				try {
					const url = sessionId ? `${API_ENDPOINTS.skillsContent}?name=${encodeURIComponent(skillName)}&sessionId=${encodeURIComponent(sessionId)}` : `${API_ENDPOINTS.skillsContent}?name=${encodeURIComponent(skillName)}`;
					const res = await fetch(url);
					const body = res.ok ? await res.json() : void 0;
					const content = body?.ok && body.skill ? body.skill.content : res.ok ? t("sessionSettings.skills.noContent") : t("sessionSettings.skills.loadError");
					setSkillsContentMap((prev) => ({
						...prev,
						[skillName]: {
							...skill,
							content
						}
					}));
				} catch (err) {
					setSkillsContentMap((prev) => ({
						...prev,
						[skillName]: {
							...skill,
							content: t("sessionSettings.skills.loadErrorWithReason", { reason: err instanceof Error ? err.message : String(err) })
						}
					}));
				} finally {
					setSkillsLoadingMap((prev) => ({
						...prev,
						[skillName]: false
					}));
				}
			};
			const showResetButton = settings.scope === "global" ? true : settings.scope === "workspace" ? Boolean(workspaceSettings) : Boolean(sessionId && settings.hasSessionOverride);
			const resetLabel = settings.scope === "global" ? t("sessionSettings.action.resetGlobal") : settings.scope === "workspace" ? t("sessionSettings.action.resetWorkspace") : t("sessionSettings.action.resetSession");
			const saveLabel = settings.saving ? t("sessionSettings.action.saving") : settings.scope === "global" ? t("sessionSettings.action.saveGlobal") : settings.scope === "workspace" ? t("sessionSettings.action.saveWorkspace") : t("sessionSettings.action.saveSession");
			const canEditSessionScope = settings.sessionScopeAvailable;
			const canEditWorkspaceScope = settings.workspaceScopeAvailable;
			return e$7("div", {
				className: "dsh-session-view-root",
				"data-session-settings-view": "",
				"data-conversation-composer-overlay": ""
			}, e$7(HeaderBar, {
				activeScope: settings.scope,
				sessionId,
				copiedId: settings.copiedId,
				currentWorkspaceTitle: settings.workspaceTitle,
				currentWorkspace: void 0,
				onCopySessionId: () => void settings.copySessionId(),
				onClose,
				t
			}), notice ? e$7("div", { className: `dsh-sam-notice ${notice.kind === "success" ? "success" : "error"} dsh-view-notice` }, notice.message) : null, e$7("div", { className: "dsh-session-view-body" }, e$7(NavigationSidebar, {
				activeNav,
				onNavChange: setActiveNav,
				generalCopyOnFork: effectiveGeneral.copyConfigOnFork,
				modelConfig,
				effectiveActiveMcpCount,
				effectiveActiveSkillsCount,
				availableSkills: catalogs.skills,
				sandboxAllowCount: (effectiveSandbox?.allow ?? []).length,
				t
			}), e$7("div", { className: "dsh-session-view-content" }, activeNav === "general" ? e$7(GeneralSection, {
				scope: settings.scope,
				generalConfig,
				currentWorkspaceId,
				workspaceSettings,
				globalConfig,
				onGeneralModeChange: handleGeneralModeChange,
				onCopyConfigOnForkChange: handleCopyConfigOnForkChange,
				t
			}) : null, activeNav === "model" ? e$7(SubagentModelSection, {
				scope: settings.scope,
				modelConfig,
				providers: catalogs.providers,
				modelFailures: catalogs.modelFailures,
				loadingModels: catalogs.loadingModels,
				officialSubagentModelSelection: catalogs.officialSubagentModelSelection,
				currentWorkspaceId,
				workspaceSettings,
				globalConfig,
				onModelModeChange: handleModelModeChange,
				onProviderChange: handleProviderChange,
				onModelSelectChange: handleModelSelectChange,
				onReasoningEffortChange: handleReasoningEffortChange,
				onAllowAgentSelectModelChange: handleAllowAgentSelectModelChange,
				onOverrideForkModelChange: handleOverrideForkModelChange,
				t
			}) : null, activeNav === "mcp" ? e$7(SessionMcpSection, {
				scope: settings.scope,
				sessionId,
				mcpConfig,
				availableMcpServers: catalogs.servers,
				currentWorkspaceId,
				workspaceSettings,
				globalConfig,
				refreshingClientId: catalogs.refreshingClientId,
				clientRefreshResults: catalogs.clientRefreshResults,
				onMcpModeChange: handleMcpModeChange,
				onToggleMcpServer: handleToggleMcpServer,
				onToggleSelectAllMcp: handleToggleSelectAllMcp,
				onOpenSessionToolsModal: handleOpenSessionToolsModal,
				onRefreshClient: catalogs.refreshClient,
				t
			}) : null, activeNav === "skills" ? e$7(SessionSkillsSection, {
				scope: settings.scope,
				skillsConfig,
				availableSkills: catalogs.skills,
				currentWorkspaceId,
				workspaceSettings,
				globalConfig,
				skillsSearch,
				refreshingSkills: catalogs.refreshingSkills,
				effectiveDisabledModelSet,
				effectiveDisabledUserSet,
				onSkillsModeChange: handleSkillsModeChange,
				onSkillsSearchChange: setSkillsSearch,
				onRefreshSkills: catalogs.reloadSkills,
				onOpenSessionSkillModal: handleOpenSessionSkillModal,
				policyFailures: catalogs.skillsPolicyFailures,
				t
			}) : null, activeNav === "sandbox" ? e$7(SessionSandboxSection, {
				scope: settings.scope,
				sandboxConfig,
				currentWorkspaceId,
				workspaceSettings,
				globalConfig,
				skipped: catalogs.sandboxSkipped,
				effectiveMode: catalogs.sandboxCapability?.effectiveMode,
				activeSourceMode: sandboxSourceMode,
				onChange: handleSandboxChange,
				onSourceModeChange: handleSandboxSourceModeChange,
				templates: sandboxTemplates.templates,
				onCreateTemplate: sandboxTemplates.save,
				onRemoveTemplate: sandboxTemplates.remove,
				templatesError: sandboxTemplates.error,
				t
			}) : null)), e$7("div", { className: "dsh-session-view-footer" }, e$7("div", { className: "dsh-view-footer-left" }, e$7("div", {
				className: "dsh-scope-tabs-nav",
				role: "tablist"
			}, ...[
				[
					"session",
					canEditSessionScope,
					"sessionDisabledHint"
				],
				[
					"workspace",
					canEditWorkspaceScope,
					"workspaceDisabledHint"
				],
				[
					"global",
					true,
					void 0
				]
			].map(([scope, enabled, hint]) => e$7("button", {
				key: scope,
				type: "button",
				role: "tab",
				"aria-selected": settings.scope === scope,
				className: `dsh-scope-tab-btn ${settings.scope === scope ? "active" : ""} ${!enabled ? "disabled" : ""}`,
				disabled: !enabled,
				title: enabled ? void 0 : t(`sessionSettings.scopeTabs.${hint}`),
				onClick: () => {
					if (enabled) settings.select(scope);
				}
			}, t(`sessionSettings.scopeTabs.${scope}`)))), !canEditSessionScope || !canEditWorkspaceScope ? e$7("span", {
				className: "dsh-scope-hint",
				role: "note"
			}, !canEditSessionScope ? t("sessionSettings.scopeTabs.sessionDisabledHint") : t("sessionSettings.scopeTabs.workspaceDisabledHint")) : null), e$7("div", { className: "dsh-view-footer-right" }, showResetButton ? e$7("button", {
				type: "button",
				className: "dsh-sam-btn tertiary",
				disabled: settings.saving,
				onClick: () => void handleReset()
			}, resetLabel) : null, e$7("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				disabled: settings.saving,
				onClick: () => void handleSave()
			}, saveLabel))), e$7(SessionMcpToolsModal, {
				server: sessionToolsModalServer,
				toolsMode: sessionToolsMode,
				disabledToolsSet: sessionDisabledToolsSet,
				fetching: discoveryStatus === "loading",
				error: discoveryError,
				toolsList: discovery.tools,
				isReadonly: sessionToolsReadonly,
				activeTab: primitiveTab,
				onTabChange: setPrimitiveTab,
				tabCounts: {
					tools: discovery.tools.length,
					resources: discovery.lists.resources.length + discovery.lists.resourceTemplates.length,
					prompts: discovery.lists.prompts.length
				},
				resourcePanel: e$7(McpResourcePanel, {
					resources: discovery.lists.resources,
					resourceTemplates: discovery.lists.resourceTemplates,
					capabilities: discovery.lists.capabilities,
					loading: discoveryStatus === "loading",
					error: discoveryError,
					loaded: discoveryStatus === "ready",
					readState: mcp.readState,
					onRefresh: refreshDiscovery,
					onRead: mcp.readResource,
					onCopy: copy,
					copiedKey,
					t
				}),
				promptPanel: e$7(McpPromptPanel, {
					prompts: discovery.lists.prompts,
					capabilities: discovery.lists.capabilities,
					loading: discoveryStatus === "loading",
					error: discoveryError,
					loaded: discoveryStatus === "ready",
					result: mcp.promptGet,
					onRefresh: refreshDiscovery,
					onGet: mcp.getPrompt,
					onCopy: copy,
					copiedKey,
					t
				}),
				onToolsModeChange: (value) => {
					setSessionToolsMode(value);
					if (value === "global") setSessionDisabledToolsSet(new Set(Array.isArray(sessionToolsModalServer?.disabledTools) ? sessionToolsModalServer.disabledTools : []));
				},
				onToggleTool: handleToggleSessionTool,
				onToggleAllTools: handleToggleAllSessionTools,
				onResetToDefault: handleResetSessionToolsToDefault,
				onFetchTools: refreshDiscovery,
				onClose: handleCloseSessionToolsModal,
				onApply: handleApplySessionTools,
				t
			}), e$7(SkillDetailModal, {
				skill: sessionSkillModalTarget,
				detail: sessionSkillModalTarget ? skillsContentMap[sessionSkillModalTarget.name] || sessionSkillModalTarget : null,
				isModelDisabled: sessionSkillModalTarget ? effectiveDisabledModelSet.has(sessionSkillModalTarget.name) : false,
				isUserDisabled: sessionSkillModalTarget ? effectiveDisabledUserSet.has(sessionSkillModalTarget.name) : false,
				loadingContent: sessionSkillModalTarget ? Boolean(skillsLoadingMap[sessionSkillModalTarget.name]) : false,
				isSessionContext: settings.scope === "session",
				isReadonly: sessionSkillReadonly,
				onSave: sessionSkillReadonly ? void 0 : handleSaveSessionSkillModal,
				onClose: () => setSessionSkillModalTarget(null),
				t
			}));
		}
		//#endregion
		//#region src/shared/mcpDocument.ts
		/**
		* The type an entry is written as.
		*/
		function documentTypeOf(server) {
			return server.transport === "stdio" ? "stdio" : "http";
		}
		/**
		* Project one stored server into its document entry.
		*
		* Every connection-relevant field is written, including `id`: the key carries
		* the name, so an id that differs from it (or was renamed) would otherwise be
		* lost on import. Discovery caches are deliberately absent — they are
		* observations about a past connection, not configuration, and a restored
		* cache would describe a server this process has never spoken to.
		*/
		function toDocumentEntry(server) {
			const entry = {
				type: documentTypeOf(server),
				id: server.id,
				name: server.name
			};
			if (server.description) entry.description = server.description;
			if (server.transport === "stdio") {
				entry.command = server.command;
				if (server.args?.length) entry.args = server.args;
				if (server.env && Object.keys(server.env).length > 0) entry.env = server.env;
				if (server.cwd) entry.cwd = server.cwd;
			} else {
				entry.url = server.url;
				if (server.headers && Object.keys(server.headers).length > 0) entry.headers = server.headers;
			}
			if (server.toolCallTimeoutMs !== void 0) entry.toolCallTimeoutMs = server.toolCallTimeoutMs;
			if (server.failOnStartupError !== void 0) entry.failOnStartupError = server.failOnStartupError;
			if (server.maxInstructionBytes !== void 0) entry.maxInstructionBytes = server.maxInstructionBytes;
			if (server.reconnect) entry.reconnect = server.reconnect;
			if (Array.isArray(server.disabledTools) && server.disabledTools.length > 0) entry.disabledTools = server.disabledTools;
			if (server.createdAt !== void 0) entry.createdAt = server.createdAt;
			if (server.updatedAt !== void 0) entry.updatedAt = server.updatedAt;
			return entry;
		}
		/**
		* Build the whole exported document.
		*
		* Keyed by name, as the format requires — but names are not unique here (the
		* store allows two servers to share one) and a document is a map. A colliding
		* name therefore falls back to the id, which always is unique; the entry
		* carries both fields either way, so the import restores the name regardless of
		* which key carried it.
		*/
		function toDocument(servers) {
			const mcpServers = {};
			for (const server of servers) {
				const nameKey = server.name || server.id;
				const key = mcpServers[nameKey] === void 0 ? nameKey : server.id;
				mcpServers[key] = toDocumentEntry(server);
			}
			return { mcpServers };
		}
		//#endregion
		//#region src/client/mcp/hooks/useMcpServers.ts
		function useMcpServers(t) {
			const [servers, setServers] = react.useState([]);
			const [loading, setLoading] = react.useState(true);
			const [error, setError] = react.useState("");
			const [successMsg, setSuccessMsg] = react.useState("");
			react.useEffect(() => {
				if (!successMsg) return;
				const timer = setTimeout(() => setSuccessMsg(""), 3e3);
				return () => clearTimeout(timer);
			}, [successMsg]);
			const [testingId, setTestingId] = react.useState(null);
			const [testResults, setTestResults] = react.useState({});
			const loadServers = react.useCallback(async () => {
				setLoading(true);
				setError("");
				try {
					const res = await fetch(API_ENDPOINTS.mcpServersList);
					if (res.ok) {
						const data = await res.json();
						if (data.ok && Array.isArray(data.servers)) setServers(data.servers);
					} else setError(`Failed to load MCP servers: ${res.statusText}`);
				} catch (err) {
					setError(err instanceof Error ? err.message : String(err));
				} finally {
					setLoading(false);
				}
			}, []);
			react.useEffect(() => {
				loadServers();
			}, [loadServers]);
			const handleDelete = async (server) => {
				const confirmText = t("mcpServers.notices.deleteConfirm", { name: server.name || server.id });
				if (!window.confirm(confirmText)) return;
				try {
					const res = await fetch(API_ENDPOINTS.mcpServersRm, {
						method: API_METHODS.mcpServersRm,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ id: server.id })
					});
					if (res.ok) {
						if ((await res.json()).ok) {
							setServers((prev) => prev.filter((s) => s.id !== server.id));
							setSuccessMsg(t("mcpServers.notices.deleted"));
						}
					}
				} catch (err) {
					setError(t("mcpServers.notices.error") + (err instanceof Error ? err.message : String(err)));
				}
			};
			const handleTest = async (server) => {
				const id = server.id || "form_test";
				setTestingId(id);
				try {
					const probe = await probeServer(server);
					setTestResults((prev) => ({
						...prev,
						[id]: {
							ok: probe.ok,
							message: probe.message || (probe.ok ? "Connection OK" : "Failed")
						}
					}));
					if (probe.ok && server.id && probe.discovery) {
						const patch = serverPatch(probe.discovery);
						setServers((prev) => prev.map((s) => s.id === server.id ? {
							...s,
							...patch
						} : s));
					}
				} catch (err) {
					setTestResults((prev) => ({
						...prev,
						[id]: {
							ok: false,
							message: err instanceof Error ? err.message : String(err)
						}
					}));
				} finally {
					setTestingId(null);
				}
			};
			const executeSave = async (payload, originalId) => {
				try {
					const isEdit = Boolean(originalId || servers.some((s) => s.id === payload.id));
					const endpoint = isEdit ? API_ENDPOINTS.mcpServersEdit : API_ENDPOINTS.mcpServersAdd;
					const res = await fetch(endpoint, {
						method: isEdit ? API_METHODS.mcpServersEdit : API_METHODS.mcpServersAdd,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							server: payload,
							originalId
						})
					});
					const data = await res.json();
					if (res.ok && data.ok && data.server) {
						const savedServer = data.server;
						const oldKey = originalId || savedServer.id;
						setServers((prev) => {
							if (prev.some((s) => s.id === oldKey)) return prev.map((s) => s.id === oldKey ? savedServer : s);
							return [...prev, savedServer];
						});
						setSuccessMsg(t("mcpServers.notices.saved"));
						return { ok: true };
					} else return {
						ok: false,
						error: data.error || "Failed to save server"
					};
				} catch (err) {
					return {
						ok: false,
						error: err instanceof Error ? err.message : String(err)
					};
				}
			};
			return {
				servers,
				setServers,
				loading,
				error,
				setError,
				successMsg,
				setSuccessMsg,
				loadServers,
				handleDelete,
				handleTest,
				testingId,
				testResults,
				executeSave
			};
		}
		//#endregion
		//#region src/client/mcp/components/McpServerCard.ts
		const e$6 = react.createElement;
		function McpServerCard({ server, isTesting, testResult, onTest, onOpenTools, onOpenEdit, onDelete, t }) {
			const protoLabel = server.transport === "stdio" ? "stdio" : "HTTP";
			const protoClass = server.transport === "stdio" ? "stdio" : "streamable-http";
			return e$6("div", { className: "dsh-mcp-server-card" }, e$6("div", { className: "dsh-mcp-card-top" }, e$6("div", { className: "dsh-mcp-card-identity" }, e$6("div", { className: "dsh-mcp-transport-icon" }, e$6(ServerIcon, {
				server,
				size: 18
			})), e$6("div", { className: "dsh-mcp-title-wrap" }, e$6("span", { className: "dsh-mcp-card-name" }, server.name), e$6("span", { className: "dsh-mcp-card-id" }, server.id))), e$6("div", { className: "dsh-mcp-badges" }, e$6("span", { className: `dsh-mcp-proto-badge ${protoClass}` }, protoLabel), server.serverInfo?.websiteUrl ? e$6("a", {
				key: "website",
				href: server.serverInfo.websiteUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "dsh-mcp-proto-badge website",
				title: server.serverInfo.websiteUrl,
				onClick: (evt) => evt.stopPropagation()
			}, "🔗 " + t("mcpServers.table.website")) : null, server.serverInfo?.version ? e$6("span", {
				className: "dsh-mcp-proto-badge server-version",
				title: formatProtocolTitle(server.serverInfo, t)
			}, server.serverInfo.name && server.serverInfo.name !== server.id && server.serverInfo.name !== server.name ? `${server.serverInfo.name} ${server.serverInfo.version}` : server.serverInfo.version) : server.serverInfo?.protocolVersion ? e$6("span", {
				className: "dsh-mcp-proto-badge server-version",
				title: formatProtocolTitle(server.serverInfo, t)
			}, `MCP ${server.serverInfo.protocolVersion}`) : null, server.toolCallTimeoutMs ? e$6("span", { className: "dsh-mcp-proto-badge timeout" }, t("sessionSettings.field.timeoutSeconds", { seconds: server.toolCallTimeoutMs / 1e3 })) : null, (() => {
				const disabledCount = typeof server.disabledTools === "number" ? server.disabledTools : Array.isArray(server.disabledTools) ? server.disabledTools.length : 0;
				return disabledCount > 0 ? e$6("span", { className: "dsh-mcp-proto-badge disabled-tools" }, t("mcpServers.toolsModal.disabledBadge", { count: disabledCount })) : null;
			})())), (() => {
				const desc = server.description || server.serverInfo?.description;
				return desc ? e$6("p", { className: "dsh-mcp-card-desc" }, desc) : null;
			})(), e$6("div", { className: "dsh-mcp-target-box" }, server.transport === "stdio" ? e$6("code", { className: "dsh-mcp-code-preview" }, `${server.command || ""} ${(server.args || []).join(" ")}`) : e$6("code", { className: "dsh-mcp-code-preview" }, server.url || "")), testResult ? e$6("div", { className: `dsh-mcp-inline-test ${testResult.ok ? "success" : "error"}` }, !testResult.ok ? e$6(_deepseek_ai_dsh_client_ui_primitives_client.IconWarningOutlineMedium, { size: 14 }) : null, e$6("span", null, testResult.message)) : null, e$6("div", { className: "dsh-mcp-card-footer" }, e$6("div", { style: {
				display: "flex",
				gap: "6px",
				alignItems: "center"
			} }, e$6("button", {
				type: "button",
				className: "dsh-mcp-mini-btn",
				disabled: isTesting,
				onClick: () => onTest(server)
			}, isTesting ? e$6(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, { className: "dsh-spin" }) : null, isTesting ? t("mcpServers.actions.testing") : t("mcpServers.actions.test")), e$6("button", {
				type: "button",
				className: "dsh-mcp-mini-btn",
				onClick: () => onOpenTools(server)
			}, t("mcpServers.actions.toolsList"))), e$6("div", { className: "dsh-mcp-footer-right" }, e$6("button", {
				type: "button",
				className: "dsh-mcp-icon-btn",
				title: t("mcpServers.actions.edit"),
				onClick: () => onOpenEdit(server)
			}, e$6(_deepseek_ai_dsh_client_ui_primitives_client.IconEditOutlineMedium)), e$6("button", {
				type: "button",
				className: "dsh-mcp-icon-btn danger",
				title: t("mcpServers.actions.delete"),
				onClick: () => onDelete(server)
			}, e$6(_deepseek_ai_dsh_client_ui_primitives_client.IconTrashOutlineMedium)))));
		}
		//#endregion
		//#region src/client/mcp/components/McpServerFormModal.ts
		const e$5 = react.createElement;
		function McpServerFormModal({ open, isEditing, server, onChange, envEntries, onEnvChange, headerEntries, onHeaderChange, saving, testing, error, testResult, showAdvanced, onToggleAdvanced, onTest, onOpenTools, onClose, onSave, t }) {
			const [argsDraft, setArgsDraft] = react.useState(() => (server.args ?? []).join("\n"));
			react.useEffect(() => {
				setArgsDraft((current) => reconcileArgsDraft(current, server.args ?? []));
			}, [server.args]);
			if (!open) return null;
			const detectedInfo = server.serverInfo;
			const detectedId = detectedInfo?.name ? detectedInfo.name.toLowerCase().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) : "";
			const detectedName = detectedInfo?.title || detectedInfo?.name || "";
			const detectedDesc = detectedInfo?.description || "";
			const canAutofillId = Boolean(detectedId && detectedId !== server.id);
			const canAutofillName = Boolean(detectedName && detectedName !== server.name);
			const canAutofillDesc = Boolean(detectedDesc && detectedDesc !== server.description);
			return e$5(ModalDialog, {
				open,
				onClose,
				title: isEditing ? t("mcpServers.form.editTitle") : t("mcpServers.form.addTitle"),
				panelClassName: "dsh-mcp-form-modal",
				footer: [e$5("div", {
					key: "left",
					className: "dsh-mcp-modal-footer-left"
				}, e$5("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: testing || saving,
					onClick: onTest,
					title: t("mcpServers.actions.test")
				}, testing ? e$5(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
					size: 14,
					className: "dsh-spin"
				}) : e$5(_deepseek_ai_dsh_client_ui_primitives_client.IconPlayOutlineMedium, { size: 14 }), testing ? t("mcpServers.actions.testing") : t("mcpServers.actions.test")), e$5("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: testing || saving,
					onClick: onOpenTools,
					title: t("mcpServers.actions.toolsList")
				}, e$5(_deepseek_ai_dsh_client_ui_primitives_client.IconChecklistOutlineMedium, { size: 14 }), t("mcpServers.actions.toolsList"), (() => {
					const disabledCount = typeof server.disabledTools === "number" ? server.disabledTools : Array.isArray(server.disabledTools) ? server.disabledTools.length : 0;
					return disabledCount > 0 ? e$5("span", { className: "dsh-mcp-mini-badge danger" }, String(disabledCount)) : null;
				})())), e$5("div", {
					key: "right",
					className: "dsh-mcp-modal-footer-right"
				}, e$5("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					disabled: saving,
					onClick: onClose
				}, t("mcpServers.actions.cancel")), e$5("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					disabled: saving || testing,
					onClick: onSave
				}, saving ? t("mcpServers.actions.saving") : t("mcpServers.actions.save")))]
			}, error || testResult ? e$5("div", { className: "dsh-sam-notices-block" }, error ? e$5("div", { className: "dsh-sam-notice error" }, error) : null, testResult ? e$5("div", { className: `dsh-sam-notice ${testResult.ok ? "success" : "error"}` }, testResult.message) : null) : null, e$5("div", { className: "dsh-mcp-form-body" }, e$5("div", { className: "dsh-mcp-form-row" }, e$5("div", { className: "dsh-sam-field-group flex-1" }, e$5("div", { className: "dsh-mcp-label-row" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.id")), canAutofillId ? e$5("button", {
				type: "button",
				className: "dsh-mcp-autofill-btn",
				title: t("mcpServers.form.fillDetected", { value: detectedId }),
				onClick: () => onChange({
					...server,
					id: detectedId
				})
			}, t("mcpServers.form.autoFill")) : null), e$5("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.idPlaceholder"),
				value: server.id || "",
				onChange: (evt) => onChange({
					...server,
					id: evt.target.value
				})
			})), e$5("div", { className: "dsh-sam-field-group flex-1" }, e$5("div", { className: "dsh-mcp-label-row" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.name")), canAutofillName ? e$5("button", {
				type: "button",
				className: "dsh-mcp-autofill-btn",
				title: t("mcpServers.form.fillDetected", { value: detectedName }),
				onClick: () => onChange({
					...server,
					name: detectedName
				})
			}, t("mcpServers.form.autoFill")) : null), e$5("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.namePlaceholder"),
				value: server.name || "",
				onChange: (evt) => onChange({
					...server,
					name: evt.target.value
				})
			}))), e$5("div", { className: "dsh-sam-field-group" }, e$5("div", { className: "dsh-mcp-label-row" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.description")), canAutofillDesc ? e$5("button", {
				type: "button",
				className: "dsh-mcp-autofill-btn",
				title: t("mcpServers.form.fillDetected", { value: detectedDesc }),
				onClick: () => onChange({
					...server,
					description: detectedDesc
				})
			}, t("mcpServers.form.autoFill")) : null), e$5("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.descriptionPlaceholder"),
				value: server.description || "",
				onChange: (evt) => onChange({
					...server,
					description: evt.target.value
				})
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.transport")), e$5("select", {
				className: "dsh-sam-select",
				value: server.transport || "stdio",
				onChange: (evt) => onChange({
					...server,
					transport: evt.target.value
				})
			}, e$5("option", { value: "stdio" }, t("mcpServers.form.transportStdio")), e$5("option", { value: "streamable-http" }, t("mcpServers.form.transportHttp")))), server.transport === "stdio" ? e$5(react.Fragment, null, e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.command")), e$5("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.commandPlaceholder"),
				value: server.command || "",
				onChange: (evt) => onChange({
					...server,
					command: evt.target.value
				})
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.args")), e$5("textarea", {
				className: "dsh-mcp-textarea",
				placeholder: t("mcpServers.form.argsPlaceholder"),
				rows: 3,
				value: argsDraft,
				onChange: (evt) => {
					const text = evt.target.value;
					setArgsDraft(text);
					onChange({
						...server,
						args: parseArgs(text)
					});
				}
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.cwd")), e$5("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.cwdPlaceholder"),
				value: server.cwd || "",
				onChange: (evt) => onChange({
					...server,
					cwd: evt.target.value
				})
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.env")), e$5(KeyValueEditor, {
				entries: envEntries,
				onChange: onEnvChange,
				keyPlaceholder: t("mcpServers.form.envKey"),
				valuePlaceholder: t("mcpServers.form.envValue"),
				addLabel: t("mcpServers.form.addEnv")
			}))) : e$5(react.Fragment, null, e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.url")), e$5("input", {
				type: "text",
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.urlPlaceholder"),
				value: server.url || "",
				onChange: (evt) => onChange({
					...server,
					url: evt.target.value
				})
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.headers")), e$5(KeyValueEditor, {
				entries: headerEntries,
				onChange: onHeaderChange,
				keyPlaceholder: t("mcpServers.form.headerKey"),
				valuePlaceholder: t("mcpServers.form.headerValue"),
				addLabel: t("mcpServers.form.addHeader")
			}))), e$5("div", { className: "dsh-mcp-advanced-box" }, e$5("div", {
				className: "dsh-mcp-advanced-header",
				role: "button",
				tabIndex: 0,
				onClick: onToggleAdvanced
			}, e$5("div", { className: "dsh-mcp-advanced-title-wrap" }, e$5("span", { className: "dsh-mcp-advanced-title" }, t("mcpServers.form.advancedTitle")), e$5("span", { className: "dsh-mcp-advanced-badge" }, showAdvanced ? t("mcpServers.form.collapseAdvanced") : t("mcpServers.form.expandAdvanced")))), showAdvanced ? e$5("div", { className: "dsh-mcp-advanced-content" }, e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.toolCallTimeoutMs")), e$5("input", {
				type: "number",
				min: 1e3,
				step: 1e3,
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.toolCallTimeoutMsPlaceholder"),
				value: server.toolCallTimeoutMs !== void 0 ? server.toolCallTimeoutMs : "",
				onChange: (evt) => onChange({
					...server,
					toolCallTimeoutMs: evt.target.value ? parseInt(evt.target.value, 10) : void 0
				})
			}), e$5("span", { className: "dsh-mcp-field-hint" }, t("mcpServers.form.toolCallTimeoutMsDesc"))), e$5("div", {
				className: `dsh-mcp-switch-card mini ${server.failOnStartupError ? "active" : ""}`,
				role: "button",
				tabIndex: 0,
				onClick: () => onChange({
					...server,
					failOnStartupError: !server.failOnStartupError
				})
			}, e$5("div", { className: "dsh-mcp-switch-text" }, e$5("div", { className: "dsh-mcp-switch-title" }, t("mcpServers.form.failOnStartupError")), e$5("div", { className: "dsh-mcp-switch-desc" }, t("mcpServers.form.failOnStartupErrorDesc"))), e$5("div", {
				className: `dsh-mcp-switch-btn ${server.failOnStartupError ? "active" : ""}`,
				"aria-hidden": "true"
			}, e$5("span", { className: "dsh-mcp-switch-thumb" }))), e$5("div", {
				className: `dsh-mcp-switch-card mini ${server.reconnect?.enabled !== false ? "active" : ""}`,
				role: "button",
				tabIndex: 0,
				onClick: () => onChange({
					...server,
					reconnect: {
						...server.reconnect,
						enabled: server.reconnect?.enabled === false
					}
				})
			}, e$5("div", { className: "dsh-mcp-switch-text" }, e$5("div", { className: "dsh-mcp-switch-title" }, t("mcpServers.form.reconnectEnabled")), e$5("div", { className: "dsh-mcp-switch-desc" }, t("mcpServers.form.reconnectEnabledDesc"))), e$5("div", {
				className: `dsh-mcp-switch-btn ${server.reconnect?.enabled !== false ? "active" : ""}`,
				"aria-hidden": "true"
			}, e$5("span", { className: "dsh-mcp-switch-thumb" }))), server.reconnect?.enabled !== false ? e$5("div", { className: "dsh-mcp-form-row-3" }, e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.reconnectInitialDelayMs")), e$5("input", {
				type: "number",
				min: 1,
				step: 100,
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.reconnectInitialDelayMsPlaceholder"),
				value: server.reconnect?.initialDelayMs !== void 0 ? server.reconnect.initialDelayMs : "",
				onChange: (evt) => onChange({
					...server,
					reconnect: {
						...server.reconnect,
						initialDelayMs: evt.target.value ? parseInt(evt.target.value, 10) : void 0
					}
				})
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.reconnectMaxDelayMs")), e$5("input", {
				type: "number",
				min: 1,
				step: 1e3,
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.reconnectMaxDelayMsPlaceholder"),
				value: server.reconnect?.maxDelayMs !== void 0 ? server.reconnect.maxDelayMs : "",
				onChange: (evt) => onChange({
					...server,
					reconnect: {
						...server.reconnect,
						maxDelayMs: evt.target.value ? parseInt(evt.target.value, 10) : void 0
					}
				})
			})), e$5("div", { className: "dsh-sam-field-group" }, e$5("label", { className: "dsh-sam-field-label" }, t("mcpServers.form.reconnectMaxAttempts")), e$5("input", {
				type: "number",
				min: 1,
				step: 1,
				className: "dsh-sam-select",
				placeholder: t("mcpServers.form.reconnectMaxAttemptsPlaceholder"),
				value: server.reconnect?.maxAttempts !== void 0 ? server.reconnect.maxAttempts : "",
				onChange: (evt) => onChange({
					...server,
					reconnect: {
						...server.reconnect,
						maxAttempts: evt.target.value ? parseInt(evt.target.value, 10) : void 0
					}
				})
			}))) : null) : null)));
		}
		//#endregion
		//#region src/client/mcp/components/McpImportExportModal.ts
		const e$4 = react.createElement;
		function McpImportExportModal({ open, text, onChange, importing, error, skipped, onPickFile, onSubmit, onClose, t }) {
			if (!open) return null;
			const fileInputId = react.useId();
			return e$4(ModalDialog, {
				open,
				onClose,
				title: t("mcpServers.importModal.title"),
				subtitle: t("mcpServers.importModal.desc"),
				panelClassName: "dsh-mcp-import-modal",
				footer: [e$4("div", {
					key: "left",
					className: "dsh-mcp-modal-footer-left"
				}), e$4("div", {
					key: "right",
					className: "dsh-mcp-modal-footer-right"
				}, e$4("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: onClose
				}, t("mcpServers.actions.cancel")), e$4("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					disabled: importing || !text.trim(),
					onClick: onSubmit
				}, importing ? t("mcpServers.importModal.importing") : t("mcpServers.importModal.confirm")))]
			}, error ? e$4("div", { className: "dsh-sam-notice error" }, error) : null, e$4("div", { className: "dsh-mcp-import-file-row" }, e$4("label", {
				className: "dsh-sam-btn secondary dsh-mcp-import-file-btn",
				htmlFor: fileInputId
			}, t("mcpServers.importModal.pickFile")), e$4("input", {
				id: fileInputId,
				type: "file",
				accept: ".json,application/json",
				className: "dsh-mcp-import-file-input",
				onChange: onPickFile
			}), e$4("span", { className: "dsh-mcp-import-file-hint" }, t("mcpServers.importModal.pickFileHint"))), e$4("textarea", {
				className: "dsh-mcp-import-textarea",
				rows: 10,
				placeholder: t("mcpServers.importModal.placeholder"),
				value: text,
				onChange: (evt) => onChange(evt.target.value)
			}), skipped && skipped.length > 0 ? e$4("ul", { className: "dsh-mcp-import-skipped" }, skipped.map((entry, index) => e$4("li", {
				key: `${entry.key}-${index}`,
				className: "dsh-mcp-import-skip"
			}, e$4("code", null, entry.key), e$4("span", null, entry.reason)))) : null);
		}
		//#endregion
		//#region src/client/mcp/components/McpSaveConfirmModal.ts
		const e$3 = react.createElement;
		function McpSaveConfirmModal({ confirmState, onCancel, onConfirm, t }) {
			if (!confirmState?.open) return null;
			return e$3(ModalDialog, {
				open: Boolean(confirmState?.open),
				onClose: onCancel,
				title: t("mcpServers.saveConfirmModal.title"),
				icon: e$3(_deepseek_ai_dsh_client_ui_primitives_client.IconWarningOutlineMedium, { size: 18 }),
				overlayClassName: "dsh-sam-modal-overlay dsh-mcp-confirm-overlay",
				panelClassName: "dsh-mcp-confirm-modal",
				footer: [e$3("div", {
					key: "left",
					className: "dsh-mcp-modal-footer-left"
				}), e$3("div", {
					key: "right",
					className: "dsh-mcp-modal-footer-right"
				}, e$3("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: onCancel
				}, t("mcpServers.saveConfirmModal.cancel")), e$3("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					onClick: () => onConfirm(confirmState.payload)
				}, t("mcpServers.saveConfirmModal.saveAnyway")))]
			}, e$3("p", { className: "dsh-mcp-confirm-msg" }, t("mcpServers.saveConfirmModal.message")), e$3("div", { className: "dsh-mcp-confirm-detail" }, confirmState.message), e$3("p", { className: "dsh-mcp-confirm-prompt" }, t("mcpServers.saveConfirmModal.prompt")));
		}
		//#endregion
		//#region src/client/mcp/index.ts
		const e$2 = react.createElement;
		function McpServersSettingsTab({ t, close: _close }) {
			const { servers, setServers, loading, error, successMsg, setSuccessMsg, loadServers, handleDelete, handleTest, testingId, testResults, executeSave } = useMcpServers(t);
			const [formOpen, setFormOpen] = react.useState(false);
			const [isEditing, setIsEditing] = react.useState(false);
			const [editingOriginalId, setEditingOriginalId] = react.useState(null);
			const [formServer, setFormServer] = react.useState({ transport: "stdio" });
			const [envEntries, setEnvEntries] = react.useState([]);
			const [headerEntries, setHeaderEntries] = react.useState([]);
			const [formSaving, setFormSaving] = react.useState(false);
			const [formTesting, setFormTesting] = react.useState(false);
			const [formError, setFormError] = react.useState("");
			const [showAdvanced, setShowAdvanced] = react.useState(false);
			const [formTestResult, setFormTestResult] = react.useState(null);
			const [saveConfirm, setSaveConfirm] = react.useState(null);
			const [importOpen, setImportOpen] = react.useState(false);
			const [importText, setImportText] = react.useState("");
			const [importing, setImporting] = react.useState(false);
			const [importError, setImportError] = react.useState("");
			const [importSkipped, setImportSkipped] = react.useState([]);
			const [toolsModalOpen, setToolsModalOpen] = react.useState(false);
			const [primitiveTab, setPrimitiveTab] = react.useState("tools");
			const [toolsTargetServer, setToolsTargetServer] = react.useState(null);
			const [toolsSource, setToolsSource] = react.useState("card");
			const [toolsDisabledSet, setToolsDisabledSet] = react.useState(/* @__PURE__ */ new Set());
			const [toolsSaving, setToolsSaving] = react.useState(false);
			/**
			* Failure from writing tool enablement, kept apart from discovery errors: the
			* two have different causes and different fixes, and the discovery error is
			* owned by the shared hook. Both surface through the modal's one notice slot.
			*/
			const [toolsSaveError, setToolsSaveError] = react.useState("");
			const handleOpenAdd = () => {
				setIsEditing(false);
				setEditingOriginalId(null);
				setShowAdvanced(false);
				setFormServer({
					id: "",
					name: "",
					description: "",
					transport: "stdio",
					command: "",
					args: [],
					cwd: "",
					url: "",
					toolCallTimeoutMs: void 0,
					failOnStartupError: false,
					reconnect: {
						enabled: true,
						initialDelayMs: void 0,
						maxDelayMs: void 0,
						maxAttempts: void 0
					},
					disabledTools: []
				});
				setEnvEntries([]);
				setHeaderEntries([]);
				setFormError("");
				setFormTestResult(null);
				setFormOpen(true);
			};
			const handleOpenEdit = (server) => {
				setIsEditing(true);
				setEditingOriginalId(server.id);
				setShowAdvanced(Boolean(server.toolCallTimeoutMs || server.failOnStartupError || server.reconnect && (server.reconnect.enabled === false || server.reconnect.initialDelayMs !== void 0 || server.reconnect.maxDelayMs !== void 0 || server.reconnect.maxAttempts !== void 0)));
				setFormServer({
					...server,
					reconnect: {
						enabled: server.reconnect?.enabled !== false,
						initialDelayMs: server.reconnect?.initialDelayMs,
						maxDelayMs: server.reconnect?.maxDelayMs,
						maxAttempts: server.reconnect?.maxAttempts
					},
					disabledTools: Array.isArray(server.disabledTools) ? [...server.disabledTools] : []
				});
				setEnvEntries(server.env ? Object.entries(server.env).map(([key, value]) => ({
					key,
					value
				})) : []);
				setHeaderEntries(server.headers ? Object.entries(server.headers).map(([key, value]) => ({
					key,
					value
				})) : []);
				setFormError("");
				setFormTestResult(null);
				setFormOpen(true);
			};
			const handleFormTest = async () => {
				setFormError("");
				setFormTestResult(null);
				if (formServer.transport === "stdio" && !formServer.command?.trim()) {
					setFormError(t("mcpServers.form.command") + " is required for stdio");
					return;
				}
				if (formServer.transport !== "stdio" && !formServer.url?.trim()) {
					setFormError(t("mcpServers.form.url") + " is required for Streamable HTTP");
					return;
				}
				const envMap = {};
				for (const item of envEntries) if (item.key.trim()) envMap[item.key.trim()] = item.value;
				const headerMap = {};
				for (const item of headerEntries) if (item.key.trim()) headerMap[item.key.trim()] = item.value;
				const serverObj = {
					id: formServer.id?.trim() || "modal_test",
					transport: formServer.transport,
					command: formServer.command?.trim(),
					args: formServer.args || [],
					cwd: formServer.cwd?.trim() || void 0,
					env: Object.keys(envMap).length > 0 ? envMap : void 0,
					url: formServer.url?.trim(),
					headers: Object.keys(headerMap).length > 0 ? headerMap : void 0,
					toolCallTimeoutMs: formServer.toolCallTimeoutMs && formServer.toolCallTimeoutMs > 0 ? Number(formServer.toolCallTimeoutMs) : void 0,
					failOnStartupError: Boolean(formServer.failOnStartupError),
					reconnect: formServer.reconnect
				};
				setFormTesting(true);
				try {
					const probe = await probeServer(serverObj);
					setFormTestResult({
						ok: probe.ok,
						message: probe.message || (probe.ok ? "Connection OK" : "Failed")
					});
					if (probe.ok) {
						const data = probe.discovery ?? EMPTY_DISCOVERY;
						setFormServer((prev) => {
							const updated = {
								...prev,
								detectedTransport: data.detectedTransport || prev.detectedTransport,
								serverInfo: data.serverInfo || prev.serverInfo,
								lastTestedAt: Date.now()
							};
							if (!isEditing) {
								const detectedId = data.serverInfo?.name ? data.serverInfo.name.toLowerCase().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) : "";
								const detectedName = data.serverInfo?.title || data.serverInfo?.name || "";
								const detectedDesc = data.serverInfo?.description || "";
								if (!updated.id?.trim() && detectedId) updated.id = detectedId;
								if (!updated.name?.trim() && detectedName) updated.name = detectedName;
								if (!updated.description?.trim() && detectedDesc) updated.description = detectedDesc;
							}
							return updated;
						});
					}
				} catch (err) {
					setFormTestResult({
						ok: false,
						message: err instanceof Error ? err.message : String(err)
					});
				} finally {
					setFormTesting(false);
				}
			};
			const handleOpenTools = (server, source = "card") => {
				setToolsTargetServer(server);
				setToolsSource(source);
				setToolsDisabledSet(new Set(Array.isArray(server.disabledTools) ? server.disabledTools : []));
				setToolsModalOpen(true);
				setPrimitiveTab("tools");
				setToolsSaveError("");
			};
			const handleFormOpenTools = () => {
				if (formServer.transport === "stdio" && !formServer.command?.trim()) {
					setFormError(t("mcpServers.form.command") + " is required for stdio");
					return;
				}
				if (formServer.transport !== "stdio" && !formServer.url?.trim()) {
					setFormError(t("mcpServers.form.url") + " is required for Streamable HTTP");
					return;
				}
				const envMap = {};
				for (const item of envEntries) if (item.key.trim()) envMap[item.key.trim()] = item.value;
				const headerMap = {};
				for (const item of headerEntries) if (item.key.trim()) headerMap[item.key.trim()] = item.value;
				const serverObj = {
					id: formServer.id?.trim() || "modal_tools",
					name: formServer.name?.trim() || "MCP Server",
					description: formServer.description?.trim(),
					transport: formServer.transport,
					command: formServer.command?.trim(),
					args: formServer.args || [],
					cwd: formServer.cwd?.trim() || void 0,
					env: Object.keys(envMap).length > 0 ? envMap : void 0,
					url: formServer.url?.trim(),
					headers: Object.keys(headerMap).length > 0 ? headerMap : void 0,
					toolCallTimeoutMs: formServer.toolCallTimeoutMs && formServer.toolCallTimeoutMs > 0 ? Number(formServer.toolCallTimeoutMs) : void 0,
					failOnStartupError: Boolean(formServer.failOnStartupError),
					reconnect: formServer.reconnect,
					disabledTools: formServer.disabledTools || []
				};
				handleOpenTools(serverObj, "form");
			};
			const mcp = useMcpDiscovery({
				server: toolsTargetServer,
				t
			});
			const discovery = mcp.discovery;
			const discoveryStatus = mcp.state.status;
			const discoveryError = mcp.state.status === "error" ? mcp.state.message : void 0;
			/**
			* Refresh every primitive, then publish the result.
			*
			* The discovery hook returns its result instead of calling back into the
			* host: the write-back is the caller's decision, and `serverPatch` is the one
			* field table both this tab and the session page apply.
			*/
			const refreshDiscovery = react.useCallback(async () => {
				const result = await mcp.refresh();
				if (!result) return;
				const id = toolsTargetServer?.id;
				if (!id) return;
				const patch = serverPatch(result);
				setServers((prev) => prev.map((entry) => entry.id === id ? {
					...entry,
					...patch
				} : entry));
				setToolsTargetServer((prev) => prev ? {
					...prev,
					...patch
				} : prev);
			}, [mcp, toolsTargetServer?.id]);
			const { copiedKey, copy } = useCopyFeedback();
			const handleCopyPrimitive = react.useCallback((text, key) => {
				copy(text, key);
			}, [copy]);
			const handleToggleTool = (toolName) => {
				setToolsDisabledSet((prev) => {
					const next = new Set(prev);
					if (next.has(toolName)) next.delete(toolName);
					else next.add(toolName);
					return next;
				});
			};
			const handleToggleAllTools = (enableAll) => {
				if (enableAll) setToolsDisabledSet(/* @__PURE__ */ new Set());
				else setToolsDisabledSet(new Set(discovery.tools.map((t) => t.name)));
			};
			const handleSaveToolsModal = async () => {
				const disabledArray = Array.from(toolsDisabledSet);
				if (toolsSource === "form") {
					setFormServer((prev) => ({
						...prev,
						disabledTools: disabledArray
					}));
					setToolsModalOpen(false);
					setSuccessMsg(t("mcpServers.toolsModal.saveSuccess"));
					return;
				}
				if (!toolsTargetServer?.id) {
					setToolsModalOpen(false);
					return;
				}
				setToolsSaving(true);
				try {
					const updatedServer = {
						...servers.find((s) => s.id === toolsTargetServer.id) || toolsTargetServer,
						disabledTools: disabledArray
					};
					const res = await fetch(API_ENDPOINTS.mcpServersEdit, {
						method: API_METHODS.mcpServersEdit,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ server: updatedServer })
					});
					const data = await res.json();
					if (res.ok && data.ok) {
						setServers((prev) => prev.map((s) => s.id === updatedServer.id ? data.server || updatedServer : s));
						setToolsModalOpen(false);
						setSuccessMsg(t("mcpServers.toolsModal.saveSuccess"));
					} else setToolsSaveError(data.error || "Failed to save tool settings");
				} catch (err) {
					setToolsSaveError(err instanceof Error ? err.message : String(err));
				} finally {
					setToolsSaving(false);
				}
			};
			const handleSaveForm = async () => {
				setFormError("");
				if (!formServer.id?.trim()) {
					setFormError(t("mcpServers.form.id") + " is required");
					return;
				}
				if (!/^[a-zA-Z0-9_-]+$/.test(formServer.id.trim())) {
					setFormError("ID can only contain letters, numbers, underscores, and hyphens");
					return;
				}
				if (servers.some((s) => s.id.toLowerCase() === formServer.id?.trim().toLowerCase() && (!isEditing || s.id.toLowerCase() !== editingOriginalId?.toLowerCase()))) {
					setFormError(`Server ID "${formServer.id}" already exists`);
					return;
				}
				if (formServer.transport === "stdio" && !formServer.command?.trim()) {
					setFormError(t("mcpServers.form.command") + " is required for stdio");
					return;
				}
				if (formServer.transport !== "stdio" && !formServer.url?.trim()) {
					setFormError(t("mcpServers.form.url") + " is required for Streamable HTTP");
					return;
				}
				const envMap = {};
				for (const item of envEntries) if (item.key.trim()) envMap[item.key.trim()] = item.value;
				const headerMap = {};
				for (const item of headerEntries) if (item.key.trim()) headerMap[item.key.trim()] = item.value;
				const payload = {
					id: formServer.id.trim(),
					name: formServer.name?.trim() || formServer.id.trim(),
					description: formServer.description?.trim() || void 0,
					transport: formServer.transport || "stdio",
					command: formServer.transport === "stdio" ? formServer.command?.trim() : void 0,
					args: formServer.transport === "stdio" ? formServer.args || [] : void 0,
					cwd: formServer.transport === "stdio" ? formServer.cwd?.trim() || void 0 : void 0,
					env: formServer.transport === "stdio" && Object.keys(envMap).length > 0 ? envMap : void 0,
					url: formServer.transport !== "stdio" ? formServer.url?.trim() : void 0,
					headers: formServer.transport !== "stdio" && Object.keys(headerMap).length > 0 ? headerMap : void 0,
					toolCallTimeoutMs: formServer.toolCallTimeoutMs && formServer.toolCallTimeoutMs > 0 ? Number(formServer.toolCallTimeoutMs) : void 0,
					failOnStartupError: Boolean(formServer.failOnStartupError),
					reconnect: formServer.reconnect,
					disabledTools: formServer.disabledTools || [],
					detectedTransport: formServer.detectedTransport,
					serverInfo: formServer.serverInfo
				};
				setFormSaving(true);
				try {
					const probe = await probeServer(payload);
					if (probe.ok) {
						if (probe.discovery) {
							payload.detectedTransport = probe.discovery.detectedTransport || payload.detectedTransport;
							payload.serverInfo = probe.discovery.serverInfo || payload.serverInfo;
						}
						payload.lastTestedAt = Date.now();
						const saveRes = await executeSave(payload, isEditing && editingOriginalId ? editingOriginalId : void 0);
						if (saveRes.ok) setFormOpen(false);
						else setFormError(saveRes.error || "Failed to save server");
					} else setSaveConfirm({
						open: true,
						message: probe.message || "Failed to establish connection to the MCP server.",
						payload
					});
				} finally {
					setFormSaving(false);
				}
			};
			const handleConfirmSave = async (payload) => {
				setFormSaving(true);
				setSaveConfirm(null);
				const saveRes = await executeSave(payload, isEditing && editingOriginalId ? editingOriginalId : void 0);
				setFormSaving(false);
				if (saveRes.ok) setFormOpen(false);
				else setFormError(saveRes.error || "Failed to save server");
			};
			const handleExport = () => {
				const jsonStr = JSON.stringify(toDocument(servers), null, 2);
				const blob = new Blob([jsonStr], { type: "application/json" });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = "mcp.json";
				a.click();
				URL.revokeObjectURL(url);
				setSuccessMsg(t("mcpServers.exportNotice", { count: servers.length }));
			};
			const handleImportSubmit = async () => {
				setImportError("");
				setImportSkipped([]);
				setImporting(true);
				try {
					const parsed = JSON.parse(importText);
					const res = await fetch(API_ENDPOINTS.mcpServersImport, {
						method: API_METHODS.mcpServersImport,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ data: parsed })
					});
					const data = await res.json();
					if (res.ok && data.ok) {
						setServers(data.servers || []);
						const skipped = Array.isArray(data.skipped) ? data.skipped : [];
						if (skipped.length > 0) {
							setImportSkipped(skipped);
							setImportError(t("mcpServers.importModal.partial", {
								count: data.count || 0,
								skipped: skipped.length
							}));
						} else {
							setImportOpen(false);
							setSuccessMsg(t("mcpServers.importModal.success", {
								count: data.count || 0,
								overwritten: data.overwritten || 0
							}));
						}
					} else setImportError(data?.message || data?.error || t("mcpServers.importModal.error"));
				} catch (err) {
					setImportError(t("mcpServers.importModal.error") + ": " + (err instanceof Error ? err.message : String(err)));
				} finally {
					setImporting(false);
				}
			};
			const handleImportFile = async (evt) => {
				const file = evt.target.files?.[0];
				evt.target.value = "";
				if (!file) return;
				try {
					const text = await file.text();
					setImportText(text);
					setImportError("");
					setImportSkipped([]);
				} catch (err) {
					setImportError(t("mcpServers.importModal.error") + ": " + (err instanceof Error ? err.message : String(err)));
				}
			};
			return e$2("div", { className: "dsh-mcp-settings-page" }, e$2("div", { className: "dsh-mcp-header-card" }, e$2("div", { className: "dsh-mcp-header-title-row" }, e$2("div", null, e$2("h2", { className: "dsh-mcp-page-title" }, t("mcpServers.title")), e$2("p", { className: "dsh-mcp-page-desc" }, t("mcpServers.desc"))), e$2("div", { className: "dsh-mcp-header-actions" }, e$2("button", {
				type: "button",
				className: "dsh-sam-btn primary",
				onClick: handleOpenAdd
			}, e$2(_deepseek_ai_dsh_client_ui_primitives_client.IconPlusOutlineMedium, { size: 14 }), t("mcpServers.actions.add")), e$2("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				onClick: () => {
					setImportText("");
					setImportError("");
					setImportSkipped([]);
					setImportOpen(true);
				}
			}, e$2(_deepseek_ai_dsh_client_ui_primitives_client.IconCodeOutlineMedium, { size: 14 }), t("mcpServers.actions.import")), e$2("button", {
				type: "button",
				className: "dsh-sam-btn secondary",
				disabled: servers.length === 0,
				onClick: handleExport
			}, e$2(_deepseek_ai_dsh_client_ui_primitives_client.IconDownloadOutlineMedium, { size: 14 }), t("mcpServers.actions.export")), e$2("button", {
				type: "button",
				className: "dsh-sam-btn secondary dsh-mcp-refresh-btn",
				onClick: loadServers,
				title: t("mcpServers.actions.refresh")
			}, e$2(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineMedium, { size: 14 }))))), successMsg ? e$2("div", { className: "dsh-sam-notice success" }, successMsg) : null, error ? e$2("div", { className: "dsh-sam-notice error" }, error) : null, loading ? e$2("div", {
				className: "dsh-sam-desc",
				style: {
					padding: "48px 0",
					textAlign: "center"
				}
			}, e$2(_deepseek_ai_dsh_client_ui_primitives_client.IconLoadingOutlineMedium, {
				size: 24,
				className: "dsh-spin"
			})) : servers.length === 0 ? e$2(EmptyState, {
				message: t("mcpServers.table.empty"),
				action: e$2("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					onClick: handleOpenAdd
				}, t("mcpServers.actions.add"))
			}) : e$2("div", { className: "dsh-mcp-server-list" }, servers.map((server) => e$2(McpServerCard, {
				key: server.id,
				server,
				isTesting: testingId === server.id,
				testResult: testResults[server.id],
				onTest: handleTest,
				onOpenTools: handleOpenTools,
				onOpenEdit: handleOpenEdit,
				onDelete: handleDelete,
				t
			}))), e$2(McpServerFormModal, {
				open: formOpen,
				isEditing,
				server: formServer,
				onChange: setFormServer,
				envEntries,
				onEnvChange: setEnvEntries,
				headerEntries,
				onHeaderChange: setHeaderEntries,
				saving: formSaving,
				testing: formTesting,
				error: formError,
				testResult: formTestResult,
				showAdvanced,
				onToggleAdvanced: () => setShowAdvanced((prev) => !prev),
				onTest: handleFormTest,
				onOpenTools: handleFormOpenTools,
				onClose: () => setFormOpen(false),
				onSave: handleSaveForm,
				t
			}), e$2(McpToolsModal, {
				open: toolsModalOpen,
				server: toolsTargetServer,
				busy: discoveryStatus === "loading" || toolsSaving,
				error: discoveryError || toolsSaveError,
				toolsList: discovery.tools,
				disabledToolsSet: toolsDisabledSet,
				activeTab: primitiveTab,
				onTabChange: setPrimitiveTab,
				tabCounts: {
					tools: discovery.tools.length,
					resources: discovery.lists.resources.length + discovery.lists.resourceTemplates.length,
					prompts: discovery.lists.prompts.length
				},
				resourcePanel: e$2(McpResourcePanel, {
					resources: discovery.lists.resources,
					resourceTemplates: discovery.lists.resourceTemplates,
					capabilities: discovery.lists.capabilities,
					loading: discoveryStatus === "loading",
					error: discoveryError,
					loaded: discoveryStatus === "ready",
					readState: mcp.readState,
					onRefresh: refreshDiscovery,
					onRead: mcp.readResource,
					onCopy: handleCopyPrimitive,
					copiedKey,
					t
				}),
				promptPanel: e$2(McpPromptPanel, {
					prompts: discovery.lists.prompts,
					capabilities: discovery.lists.capabilities,
					loading: discoveryStatus === "loading",
					error: discoveryError,
					loaded: discoveryStatus === "ready",
					result: mcp.promptGet,
					onRefresh: refreshDiscovery,
					onGet: mcp.getPrompt,
					onCopy: handleCopyPrimitive,
					copiedKey,
					t
				}),
				onToggleTool: handleToggleTool,
				onToggleAllTools: handleToggleAllTools,
				onRefresh: refreshDiscovery,
				title: t(primitiveTab === "tools" ? "mcpServers.toolsModal.title" : primitiveTab === "resources" ? "mcpServers.primitives.titleResources" : "mcpServers.primitives.titlePrompts"),
				headerExtra: e$2("div", { className: "dsh-mcp-tools-header-meta" }, toolsTargetServer ? e$2(ServerIcon, {
					server: toolsTargetServer,
					serverInfo: discovery.serverInfo ?? toolsTargetServer.serverInfo,
					transport: toolsTargetServer.transport,
					size: 16
				}) : null, toolsTargetServer ? e$2("span", { className: "dsh-mcp-card-name" }, toolsTargetServer.name || toolsTargetServer.id) : null, toolsTargetServer && toolsTargetServer.id !== toolsTargetServer.name ? e$2("span", { className: "dsh-mcp-card-id" }, toolsTargetServer.id) : null),
				footer: [e$2("div", {
					key: "left",
					className: "dsh-mcp-modal-footer-left"
				}, primitiveTab === "tools" ? e$2("span", { style: {
					fontSize: 12,
					color: "var(--dsw-alias-label-secondary)"
				} }, t("sessionSettings.mcp.toolsEnabledCount", {
					enabled: discovery.tools.length - toolsDisabledSet.size,
					total: discovery.tools.length
				})) : null), e$2("div", {
					key: "right",
					className: "dsh-mcp-modal-footer-right"
				}, primitiveTab === "tools" ? e$2(react.Fragment, null, e$2("button", {
					type: "button",
					className: "dsh-sam-btn secondary",
					onClick: () => setToolsModalOpen(false)
				}, t("mcpServers.actions.cancel")), e$2("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					disabled: toolsSaving,
					onClick: handleSaveToolsModal
				}, toolsSaving ? t("mcpServers.toolsModal.saving") : t("mcpServers.toolsModal.save"))) : e$2("button", {
					type: "button",
					className: "dsh-sam-btn primary",
					onClick: () => setToolsModalOpen(false)
				}, t("mcpServers.primitives.close")))],
				onClose: () => setToolsModalOpen(false),
				t
			}), e$2(McpImportExportModal, {
				open: importOpen,
				text: importText,
				onChange: setImportText,
				importing,
				error: importError,
				skipped: importSkipped,
				onPickFile: handleImportFile,
				onSubmit: handleImportSubmit,
				onClose: () => setImportOpen(false),
				t
			}), e$2(McpSaveConfirmModal, {
				confirmState: saveConfirm,
				onCancel: () => setSaveConfirm(null),
				onConfirm: handleConfirmSave,
				t
			}));
		}
		//#endregion
		//#region src/client/hero/SessionSettingsHeroChip.ts
		const e$1 = react.createElement;
		/**
		* Stable empty snapshots for the `useSyncExternalStore` fallbacks.
		*
		* These MUST be module-level constants: a fresh object literal returned from
		* `getSnapshot` reads as a changed snapshot every time, which spins the
		* subscription whenever the store is absent. They also keep the chip renderable
		* from a slot registration that has not resolved the stores yet.
		*/
		const EMPTY_SESSIONS = { byId: {} };
		const EMPTY_WORKSPACES = { items: [] };
		/**
		* The selector that asks a standard slot hook for the whole snapshot.
		*
		* The framework's selector hooks always take a selector function; there is no
		* zero-argument overload. Passing this is what makes "give me the raw state"
		* explicit instead of a silent `selector is not a function` throw.
		*/
		const identity = (state) => state;
		function SessionSettingsHeroChip({ remote, locale, sessionId, useSessions, useWorkspaces }) {
			const [modalOpen, setModalOpen] = react.useState(false);
			const [hasOverride, setHasOverride] = react.useState(false);
			const t = react.useMemo(() => locale?.bind ? locale.bind(LOCALE_NS) : (k) => k, [locale]);
			const sessionsState = useSessions?.(identity);
			const workspacesState = useWorkspaces?.(identity);
			const currentSessionId = sessionId;
			const currentWorkspace = resolvePageWorkspace({
				sessions: sessionsState,
				workspaces: workspacesState,
				sessionId: currentSessionId
			});
			const currentWorkspaceId = currentWorkspace?.workspaceId ?? currentWorkspace?.id;
			const currentWorkspaceTitle = currentWorkspace?.title ?? currentWorkspace?.name ?? currentWorkspace?.path;
			const checkOverride = react.useCallback(() => {
				if (!currentSessionId) {
					setHasOverride(false);
					return;
				}
				fetch(`${API_ENDPOINTS.getSettings}?sessionId=${encodeURIComponent(currentSessionId)}`).then((res) => res.json()).then((data) => {
					if (data?.ok) setHasOverride(isSessionCustomized(data.sessionConfig));
				}).catch(() => {});
			}, [currentSessionId]);
			react.useEffect(() => {
				checkOverride();
			}, [checkOverride]);
			react.useEffect(() => {
				if (!modalOpen) return;
				const handleKeyDown = (evt) => {
					if (evt.key === "Escape") setModalOpen(false);
				};
				window.addEventListener("keydown", handleKeyDown);
				return () => window.removeEventListener("keydown", handleKeyDown);
			}, [modalOpen]);
			return e$1(react.Fragment, null, e$1("button", {
				type: "button",
				className: `dsh-hero-session-settings-chip ${modalOpen ? "active" : ""} ${hasOverride ? "customized" : ""}`,
				title: t("sessionSettings.heroChipHint"),
				onClick: () => setModalOpen(true),
				"aria-haspopup": "dialog",
				"aria-expanded": modalOpen
			}, e$1(_deepseek_ai_dsh_client_ui_primitives_client.IconSettingsOutlineMedium, {
				size: 16,
				className: "dsh-hero-session-settings-icon"
			}), e$1("span", { className: "dsh-hero-session-settings-label" }, t("sessionSettings.title")), hasOverride ? e$1("span", { className: "dsh-hero-session-settings-badge highlight" }, t("sessionSettings.scope.sessionCustom")) : null), modalOpen ? (0, react_dom.createPortal)(e$1("div", {
				className: "dsh-sam-modal-overlay",
				onClick: (evt) => {
					if (evt.target === evt.currentTarget) setModalOpen(false);
				}
			}, e$1("div", {
				className: "dsh-session-settings-modal-panel",
				role: "dialog",
				"aria-modal": true,
				"aria-label": t("sessionSettings.title")
			}, e$1(SessionSettingsViewPage, {
				remote,
				t,
				sessionId: currentSessionId,
				workspaceId: currentWorkspaceId,
				workspaceTitle: currentWorkspaceTitle,
				useSessions: (selector) => selector(sessionsState ?? EMPTY_SESSIONS),
				useWorkspaces: (selector) => selector(workspacesState ?? EMPTY_WORKSPACES),
				onClose: () => setModalOpen(false),
				onSave: () => {
					checkOverride();
				}
			}))), document.body) : null);
		}
		const CSS = [
			[
				`
/* ----------------------------------------------------
   Session Settings View Page (conversation.view Tab after 轨迹)
   Hide bottom composer & make settings page fill bottom
   ---------------------------------------------------- */
[data-conversation-scroll]:has([data-session-settings-view]) > [data-composer-seat],
[data-conversation-scroll]:has(.dsh-session-view-root) > [data-composer-seat],
:has(> * > * > [data-session-settings-view]) > [data-composer-seat],
:has(> * > * > .dsh-session-view-root) > [data-composer-seat],
[data-conversation-scroll]:has([data-session-settings-view]) [class*="composerSeat"],
[data-conversation-scroll]:has(.dsh-session-view-root) [class*="composerSeat"] {
  display: none !important;
}

[data-conversation-scroll]:has([data-session-settings-view]),
[data-conversation-scroll]:has(.dsh-session-view-root) {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 1 0% !important;
  height: 100% !important;
  min-height: 0 !important;
  overflow: hidden !important;
  scrollbar-gutter: auto !important;
}

[data-conversation-scroll]:has([data-session-settings-view]) > [data-slot="conversation.session"],
[data-conversation-scroll]:has(.dsh-session-view-root) > [data-slot="conversation.session"],
[data-conversation-scroll]:has([data-session-settings-view]) [data-slot="conversation.view"],
[data-conversation-scroll]:has(.dsh-session-view-root) [data-slot="conversation.view"],
[data-conversation-scroll]:has([data-session-settings-view]) [class*="viewArea"],
[data-conversation-scroll]:has(.dsh-session-view-root) [class*="viewArea"] {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 1 0% !important;
  height: 100% !important;
  min-height: 0 !important;
  overflow: hidden !important;
}

.dsh-session-view-root {
  background: var(--dsw-alias-bg-layer-1);
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  position: relative;
  width: 100%;
}
.dsh-session-view-root * {
  box-sizing: border-box;
}

.dsh-sam-status-badge {
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
}
.dsh-sam-status-badge.badge-default {
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary, #888) 15%, transparent);
  color: var(--dsw-alias-label-secondary);
}
.dsh-sam-status-badge.badge-workspace {
  background: color-mix(in srgb, #10b981 15%, transparent);
  color: #10b981;
}
.dsh-sam-status-badge.badge-custom {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1383fe) 15%, transparent);
  color: var(--dsw-alias-brand-primary, #1383fe);
}

.dsh-sam-notice {
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  padding: 10px 14px;
}
.dsh-sam-notice.success {
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #10b981;
}
.dsh-sam-notice.error {
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #ef4444;
}
.dsh-sam-notice.info {
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(59, 130, 246, 0.3);
  color: #3b82f6;
}
.dsh-sam-notices-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0 16px;
}
.dsh-sam-notices-block .dsh-sam-notice {
  margin: 0;
}

.dsh-sam-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  margin: 0;
}
.dsh-sam-modal-subtitle {
  padding: 14px 24px 0;
}
.dsh-sam-modal-subtitle .dsh-sam-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  margin: 0;
}

.dsh-sam-btn {
  align-items: center;
  border-radius: 6px;
  box-sizing: border-box;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  gap: 6px;
  justify-content: center;
  line-height: 1;
  transition: background-color 0.15s, border-color 0.15s, opacity 0.15s;
  vertical-align: middle;
}
.dsh-sam-btn.primary {
  background: var(--dsw-alias-brand-primary);
  border: 1px solid var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-foreground);
  height: 32px;
  padding: 0 12px;
}
.dsh-sam-btn.primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
  border-color: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
}
.dsh-sam-btn.secondary {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  height: 34px;
  padding: 0 13px;
}
.dsh-sam-btn.secondary:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-sam-btn.default-btn {
  background: rgba(147, 51, 234, 0.12);
  border: 1px solid rgba(147, 51, 234, 0.3);
  color: var(--dsw-alias-label-primary);
  height: 34px;
  padding: 0 13px;
}
.dsh-sam-btn.default-btn:hover:not(:disabled) {
  background: rgba(147, 51, 234, 0.22);
}
.dsh-sam-btn.tertiary {
  background: 0 0;
  border: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  height: 34px;
  padding: 0 13px;
}
.dsh-sam-btn.tertiary:hover {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
}
.dsh-sam-btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

/* Modal and view footer action buttons symmetry */
.dsh-mcp-modal-footer .dsh-sam-btn.primary,
.dsh-sam-actions .dsh-sam-btn.primary,
.dsh-view-footer-right .dsh-sam-btn.primary {
  height: 32px;
  min-width: 68px;
  padding: 0 14px;
}
.dsh-mcp-modal-footer .dsh-sam-btn.secondary,
.dsh-mcp-modal-footer .dsh-sam-btn.tertiary,
.dsh-mcp-modal-footer .dsh-sam-btn.default-btn,
.dsh-sam-actions .dsh-sam-btn.secondary,
.dsh-sam-actions .dsh-sam-btn.tertiary,
.dsh-sam-actions .dsh-sam-btn.default-btn,
.dsh-view-footer-right .dsh-sam-btn.secondary,
.dsh-view-footer-right .dsh-sam-btn.tertiary,
.dsh-view-footer-right .dsh-sam-btn.default-btn {
  height: 34px;
  min-width: 70px;
  padding: 0 15px;
}

@keyframes dsh-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.dsh-spin {
  animation: dsh-spin 1s linear infinite;
}
`,
				`
/* Header & Scope Tabs */
.dsh-session-view-header {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-direction: row;
  flex-shrink: 0;
  justify-content: space-between;
  min-height: 46px;
  padding: 8px 24px;
  position: relative;
}
.dsh-session-view-header-left {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  min-width: 0;
}
.dsh-session-view-title {
  color: var(--dsw-alias-label-primary);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
  margin: 0;
  white-space: nowrap;
}
.dsh-session-view-header .dsh-sam-close-btn {
  margin-left: auto;
  position: static;
}

/* Scope Tabs Navigation */
.dsh-scope-tabs-nav {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  width: fit-content;
}
.dsh-scope-tab-btn {
  align-items: center;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  font-size: 13px;
  font-weight: 500;
  gap: 6px;
  height: 28px;
  line-height: 1;
  padding: 0 16px;
  transition: all 0.15s ease;
  user-select: none;
}
.dsh-scope-tab-btn:hover:not(.disabled) {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.dsh-scope-tab-btn.active {
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.08));
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.dsh-scope-tab-btn.disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.dsh-session-view-header-meta {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* Session ID Chip */
.dsh-session-id-chip {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  font-family: monospace;
  font-size: 12px;
  gap: 6px;
  line-height: 16px;
  padding: 4px 10px;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.dsh-session-id-chip:hover {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
}
.dsh-session-id-chip.copied {
  background: rgba(16, 185, 129, 0.12);
  border-color: rgba(16, 185, 129, 0.3);
  color: #10b981;
}

.dsh-header-workspace-chip {
  cursor: default;
  max-width: 240px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Disabled-scope explanation. A disabled button swallows pointer events, so its
   title attribute is unreachable: the reason has to be visible text. */
.dsh-scope-hint {
  color: var(--dsw-alias-label-caption);
  font-size: 12px;
  line-height: 16px;
  max-width: 320px;
}

.dsh-view-notice {
  margin: 12px 24px 0;
}

/* Split Body */
.dsh-session-view-body {
  display: flex;
  flex: 1 1 0%;
  min-height: 0;
  overflow: hidden;
}

/* Left Sub-sidebar (clean layout: icon + title + badge) */
.dsh-session-view-sidebar {
  background: var(--dsw-alias-bg-layer-2);
  border-right: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 4px;
  overflow-y: auto;
  padding: 16px 12px;
  width: 230px;
}
.dsh-view-sidebar-item {
  align-items: center;
  background: 0 0;
  border: 1px solid transparent;
  border-radius: 8px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: flex;
  gap: 10px;
  padding: 10px 12px;
  text-align: left;
  transition: background-color 0.15s, border-color 0.15s;
  width: 100%;
}
.dsh-view-sidebar-item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-view-sidebar-item.active {
  background: var(--dsw-alias-bg-layer-1);
  border-color: var(--dsw-alias-border-l2);
  box-shadow: var(--dsw-shadow-lv1);
}
.dsh-view-item-icon {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border-radius: 6px;
  color: var(--dsw-alias-brand-primary);
  display: flex;
  flex-shrink: 0;
  height: 28px;
  justify-content: center;
  width: 28px;
}
.dsh-view-sidebar-item.active .dsh-view-item-icon {
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-foreground);
}
.dsh-view-item-title {
  color: var(--dsw-alias-label-primary);
  flex: 1;
  font-size: 13px;
  font-weight: 500;
  min-width: 0;
}
.dsh-view-sidebar-item.active .dsh-view-item-title {
  font-weight: 600;
}
.dsh-view-item-badge {
  background: var(--dsw-alias-bg-layer-1);
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  flex-shrink: 0;
  font-size: 11px;
  max-width: 80px;
  overflow: hidden;
  padding: 2px 6px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-view-item-badge.highlight {
  background: rgba(59, 130, 246, 0.12);
  color: #3b82f6;
  font-weight: 600;
}

/* Right Content Panel */
.dsh-session-view-content {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  padding: 24px 32px 60px;
}
.dsh-view-content-inner {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 760px;
}

/* Section Header inside Content Panel */
.dsh-section-header {
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 4px;
  padding-bottom: 12px;
}
.dsh-section-title {
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  margin: 0;
}
.dsh-section-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 18px;
  margin: 0;
}

/* Source Tabs in Content Sections */
.dsh-source-tabs-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 6px;
}
.dsh-source-tabs-label {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
}
.dsh-source-tabs-nav {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  width: fit-content;
}
.dsh-source-tab-btn {
  align-items: center;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  font-size: 13px;
  font-weight: 500;
  gap: 6px;
  height: 30px;
  line-height: 1;
  padding: 0 16px;
  transition: all 0.15s ease;
  user-select: none;
}
.dsh-source-tab-btn:hover:not(.disabled) {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.dsh-source-tab-btn.active {
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.08));
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.dsh-source-tab-btn.disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.dsh-mcp-switch-card.readonly {
  opacity: 0.65;
  cursor: default;
}
.dsh-mcp-switch-card.readonly:hover {
  background: var(--dsw-alias-bg-layer-1);
  border-color: var(--dsw-alias-border-l2);
}
.dsh-mcp-switch-card.active.readonly:hover {
  border-color: var(--dsw-alias-state-success-primary);
}

/* Footer Actions */
.dsh-session-view-footer {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border-top: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-shrink: 0;
  justify-content: space-between;
  padding: 14px 28px;
}
.dsh-view-footer-left {
  align-items: center;
  display: flex;
  gap: 10px;
}
.dsh-view-footer-right {
  align-items: center;
  display: flex;
  gap: 10px;
}
`,
				`
/* Forms & Selectors */
.dsh-sam-mode-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-sam-mode-item {
  align-items: flex-start;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  transition: border-color 0.15s, background-color 0.15s;
}
.dsh-sam-mode-item:hover {
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-sam-mode-item.selected {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-brand-primary);
}
.dsh-sam-mode-item input[type="radio"] {
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
  margin-top: 3px;
}
.dsh-sam-mode-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.dsh-sam-mode-title-row {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dsh-sam-mode-title {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
}
.dsh-sam-title-badge {
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  padding: 1px 6px;
}
.dsh-sam-title-badge.inherit {
  background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
  color: var(--dsw-alias-label-secondary);
}
.dsh-sam-title-badge.custom {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #1383fe) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #1383fe) 30%, transparent);
  color: var(--dsw-alias-brand-primary, #1383fe);
}
.dsh-sam-title-badge.default {
  background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
  color: var(--dsw-alias-label-tertiary);
}
.dsh-sam-title-badge.workspace {
  background: color-mix(in srgb, #10b981 15%, transparent);
  border: 1px solid color-mix(in srgb, #10b981 30%, transparent);
  color: #10b981;
}
.dsh-sam-mode-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-sam-fields-panel {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
}
.dsh-sam-field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-sam-field-label {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 500;
}
.dsh-sam-select {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  height: 36px;
  line-height: 20px;
  max-width: 100%;
  min-width: 0;
  padding: 0 10px;
  width: 100%;
}
.dsh-sam-select:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-sam-select:disabled {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-tertiary);
  cursor: not-allowed;
  opacity: 0.7;
}

/* Effective Model Preview Card */
.dsh-sam-effective-model-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px dashed var(--dsw-alias-border-l1);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
  padding: 14px 16px;
}
.dsh-sam-effective-model-header {
  align-items: center;
  display: flex;
  justify-content: space-between;
}
.dsh-sam-effective-model-title {
  align-items: center;
  color: var(--dsw-alias-label-secondary);
  display: flex;
  font-size: 12px;
  font-weight: 600;
  gap: 6px;
  text-transform: uppercase;
}
.dsh-sam-effective-model-source {
  background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.08));
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  padding: 2px 6px;
}
.dsh-sam-effective-model-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.dsh-sam-effective-model-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dsh-sam-effective-model-label {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}
.dsh-sam-effective-model-value {
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 13px;
  font-weight: 500;
}

/* Official Global Subagent Read-Only Card */
.dsh-sam-official-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
}
.dsh-sam-official-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.dsh-sam-official-title-wrap {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dsh-sam-official-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-sam-official-row {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  padding: 10px 12px;
}
.dsh-sam-official-row.column {
  align-items: stretch;
  flex-direction: column;
}
.dsh-sam-official-row-head {
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.dsh-sam-official-label {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 500;
}
.dsh-sam-official-routes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dsh-sam-official-route-chip {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 12px;
  padding: 2px 8px;
}
.dsh-sam-official-alert {
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  line-height: 18px;
  padding: 10px 12px;
}
.dsh-sam-official-alert.warning {
  background: color-mix(
    in srgb,
    var(--dsw-alias-state-warning-primary, #d97706) 10%,
    transparent
  );
  border: 1px solid
    color-mix(
      in srgb,
      var(--dsw-alias-state-warning-primary, #d97706) 35%,
      transparent
    );
  color: var(--dsw-alias-label-primary);
}
.dsh-sam-official-alert.error {
  background: var(--dsw-alias-state-error-secondary);
  border: 1px solid var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-label-primary);
}
.dsh-sam-catalog-failure-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dsh-sam-official-hint {
  border-top: 1px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  padding-top: 10px;
}
`,
				`
/* Hero Session Settings Chip */
.dsh-hero-session-settings-seat {
  align-items: center;
  display: inline-flex;
  flex-shrink: 0;
  margin-left: 4px;
}
.dsh-hero-session-settings-chip {
  align-items: center;
  background: 0 0;
  border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.08));
  border-radius: 16px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary, #ffffff);
  cursor: pointer;
  display: inline-flex;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  gap: 4px;
  min-height: 28px;
  line-height: 20px;
  max-width: 240px;
  padding: 0 8px;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
  user-select: none;
}
.dsh-hero-session-settings-chip:hover,
.dsh-hero-session-settings-chip.active {
  background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.06));
  border-color: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.15));
  color: var(--dsw-alias-label-primary, #ffffff);
}
.dsh-hero-session-settings-chip.customized {
  border-color: var(--dsw-alias-brand-primary, #1383fe);
  color: var(--dsw-alias-brand-primary, #1383fe);
}
.dsh-hero-session-settings-icon {
  color: var(--dsw-alias-label-tertiary);
  flex-shrink: 0;
  transition: color 0.15s;
}
.dsh-hero-session-settings-chip:hover .dsh-hero-session-settings-icon {
  color: var(--dsw-alias-label-primary);
}
.dsh-hero-session-settings-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-hero-session-settings-badge {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  color: var(--dsw-alias-label-secondary);
  display: inline-flex;
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  margin-left: 2px;
  padding: 1px 6px;
}
.dsh-hero-session-settings-badge.highlight {
  background: color-mix(
    in srgb,
    var(--dsw-alias-brand-primary, #1383fe) 10%,
    transparent
  );
  border-color: var(--dsw-alias-brand-primary, #1383fe);
  color: var(--dsw-alias-brand-primary, #1383fe);
}

/* Modal panel in Hero dialog */
.dsh-session-settings-modal-panel {
  background: var(--dsw-alias-bg-layer-1, #1e1e20);
  border: 1px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.12));
  border-radius: 16px;
  box-shadow: var(--dsw-shadow-lv3, 0 16px 36px rgba(0, 0, 0, 0.4));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: min(720px, calc(100vh - 48px));
  max-height: calc(100vh - 48px);
  max-width: calc(100vw - 48px);
  overflow: hidden;
  padding: 0;
  position: relative;
  width: 900px;
  z-index: 1;
}
.dsh-session-settings-modal-panel .dsh-session-view-root {
  border-radius: 16px;
  flex: 1 1 0%;
  height: 100%;
  max-height: 100%;
  min-height: 0;
  overflow: hidden;
}
`
			].join("\n\n"),
			[`
/* MCP session checklist */
.dsh-session-mcp-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-mcp-quick-bar {
  align-items: center;
  display: flex;
  gap: 10px;
  margin-bottom: 2px;
}
.dsh-mcp-select-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: inline-flex;
  font-size: 12px;
  font-weight: 500;
  gap: 6px;
  line-height: 16px;
  padding: 6px 12px;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}
.dsh-mcp-select-btn:hover {
  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-1));
  border-color: var(--dsw-alias-border-l1);
}
.dsh-mcp-select-btn.active {
  background: rgba(88, 166, 255, 0.1);
  border-color: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-brand-primary);
}
.dsh-mcp-text-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: inline-flex;
  font-size: 12px;
  font-weight: 500;
  gap: 6px;
  height: 34px;
  justify-content: center;
  line-height: 1;
  padding: 0 12px;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
  vertical-align: middle;
}
.dsh-mcp-text-btn:hover {
  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-1));
  border-color: var(--dsw-alias-border-l1);
}
.dsh-session-mcp-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-session-mcp-card {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  transition: background-color 0.15s, border-color 0.15s, opacity 0.15s;
}
.dsh-session-mcp-card:hover {
  border-color: var(--dsw-alias-border-l1);
}
.dsh-session-mcp-card.active {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l1);
}
.dsh-session-mcp-card.disabled {
  background: var(--dsw-alias-bg-layer-1);
  border-style: dashed;
  opacity: 0.85;
}
.dsh-session-mcp-card.readonly {
  opacity: 0.8;
}
.dsh-session-mcp-header {
  align-items: center;
  display: flex;
  gap: 12px;
  justify-content: space-between;
  width: 100%;
}
.dsh-session-mcp-identity {
  align-items: center;
  display: flex;
  flex: 1 1 0%;
  gap: 10px;
  min-width: 0;
}
.dsh-session-mcp-icon {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  color: var(--dsw-alias-brand-primary);
  display: flex;
  flex: none;
  height: 32px;
  justify-content: center;
  width: 32px;
}
.dsh-session-mcp-title-wrap {
  align-items: center;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.dsh-session-mcp-name {
  color: var(--dsw-alias-label-primary);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}
.dsh-session-mcp-id {
  color: var(--dsw-alias-label-secondary);
  font-family: monospace;
  font-size: 12px;
  line-height: 16px;
}
.dsh-session-mcp-switch-wrap {
  align-items: center;
  display: flex;
  flex-shrink: 0;
}
.dsh-session-mcp-switch-wrap .dsh-mcp-switch-btn {
  cursor: pointer;
  pointer-events: auto;
}
.dsh-session-mcp-badges-row {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 2px 0;
}
/* Official mcp-client failure badge — clickable to remount the client */
.dsh-session-mcp-client-status {
  align-items: center;
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 10px;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  gap: 4px;
  line-height: 16px;
  padding: 1px 8px;
  transition: background-color 0.15s, opacity 0.15s;
}
.dsh-session-mcp-client-status.error {
  color: var(--dsw-alias-state-error-primary, #da3633);
}
.dsh-session-mcp-client-status.error:hover {
  background: color-mix(
    in srgb,
    var(--dsw-alias-state-error-primary, #da3633) 12%,
    transparent
  );
}
.dsh-session-mcp-client-status.warning {
  color: var(--dsw-alias-state-warning-primary, #d97706);
}
.dsh-session-mcp-client-status.warning:hover {
  background: color-mix(
    in srgb,
    var(--dsw-alias-state-warning-primary, #d97706) 12%,
    transparent
  );
}
.dsh-session-mcp-client-status.refreshing {
  color: var(--dsw-alias-label-secondary);
  cursor: progress;
}
.dsh-session-mcp-client-status:disabled {
  opacity: 0.75;
}
.dsh-session-mcp-client-spinner {
  display: inline-block;
  height: 10px;
  width: 10px;
}
.dsh-session-mcp-client-error {
  color: var(--dsw-alias-state-error-primary, #da3633);
  font-size: 11px;
  line-height: 16px;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-session-mcp-client-error.warning {
  color: var(--dsw-alias-state-warning-primary, #d97706);
}
.dsh-session-mcp-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 18px;
  margin: 0;
}
.dsh-session-mcp-target-box {
  display: flex;
  width: 100%;
}
.dsh-session-mcp-target {
  background: var(--dsw-alias-bg-layer-1);
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  display: inline-block;
  font-family: monospace;
  font-size: 11px;
  line-height: 16px;
  overflow: hidden;
  padding: 4px 8px;
  text-overflow: ellipsis;
  user-select: text;
  white-space: nowrap;
  width: 100%;
}
.dsh-session-mcp-footer {
  align-items: center;
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 2px;
  width: 100%;
}
.dsh-session-mcp-remount-btn:disabled {
  cursor: progress;
  opacity: 0.7;
}
.dsh-session-tools-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  gap: 6px;
  height: 28px;
  line-height: 16px;
  padding: 0 10px;
  transition: background-color 0.15s, border-color 0.15s;
}
.dsh-session-tools-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--dsw-alias-border-l1);
}
.dsh-session-tools-mode-badge {
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  padding: 2px 6px;
}
.dsh-session-tools-mode-badge.default {
  background: rgba(147, 51, 234, 0.1);
  color: #a855f7;
}
.dsh-session-tools-mode-badge.custom {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
}
.dsh-session-tools-mode-badge.all-active {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}
.dsh-session-tools-modes {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 6px;
}
.dsh-session-tools-mode-tabs {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  display: flex;
  gap: 4px;
  margin-bottom: 14px;
  padding: 3px;
}
.dsh-session-tools-mode-tab {
  align-items: center;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: flex;
  flex: 1;
  font-size: 13px;
  font-weight: 500;
  justify-content: center;
  line-height: 18px;
  padding: 6px 14px;
  transition: background-color 0.15s, color 0.15s;
}
.dsh-session-tools-mode-tab:hover {
  color: var(--dsw-alias-label-primary);
}
.dsh-session-tools-mode-tab.active {
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  color: var(--dsw-alias-brand-primary, #1383fe);
  font-weight: 600;
}
`, `
/* ----------------------------------------------------
   MCP Servers Management (Settings -> Plugins Tab)
   ---------------------------------------------------- */
.dsh-mcp-settings-page {
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}
.dsh-mcp-header-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-mcp-header-title-row {
  align-items: flex-start;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
}
.dsh-mcp-page-title {
  color: var(--dsw-alias-label-primary);
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
  margin: 0;
}
.dsh-mcp-page-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  margin: 4px 0 0;
}
.dsh-mcp-header-actions {
  align-items: center;
  display: flex;
  gap: 8px;
}
.dsh-mcp-refresh-btn {
  align-items: center;
  border-radius: 6px;
  display: inline-flex;
  height: 34px;
  justify-content: center;
  min-width: 34px !important;
  padding: 0 !important;
  width: 34px;
}

/* Server Cards List */
.dsh-mcp-server-list {
  display: grid;
  gap: 12px;
  grid-template-columns: 1fr;
}
.dsh-mcp-server-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.dsh-mcp-server-card:hover {
  border-color: var(--dsw-alias-border-l2);
}
.dsh-mcp-card-top {
  align-items: center;
  display: flex;
  gap: 12px;
  justify-content: space-between;
}
.dsh-mcp-card-identity {
  align-items: center;
  display: flex;
  gap: 10px;
  min-width: 0;
}
.dsh-mcp-transport-icon {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border-radius: 8px;
  color: var(--dsw-alias-brand-primary);
  display: flex;
  flex: none;
  height: 32px;
  justify-content: center;
  width: 32px;
}
.dsh-mcp-title-wrap {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.dsh-mcp-card-name {
  color: var(--dsw-alias-label-primary);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
}
.dsh-mcp-card-id {
  color: var(--dsw-alias-label-secondary);
  font-family: monospace;
  font-size: 12px;
  line-height: 16px;
}
.dsh-mcp-badges {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dsh-mcp-proto-badge {
  border-radius: 4px;
  font-family: monospace;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
}
.dsh-mcp-proto-badge.stdio {
  background: rgba(59, 130, 246, 0.12);
  color: #3b82f6;
}
.dsh-mcp-proto-badge.streamable-http {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}
.dsh-mcp-proto-badge.timeout {
  background: rgba(139, 92, 246, 0.12);
  color: #8b5cf6;
}
.dsh-mcp-proto-badge.count {
  background: var(--dsw-alias-bg-layer-3, rgba(255, 255, 255, 0.08));
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  font-family: monospace;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
}
.dsh-mcp-proto-badge.website {
  background: rgba(88, 166, 255, 0.12);
  color: #58a6ff;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.15s;
}
.dsh-mcp-proto-badge.website:hover {
  background: rgba(88, 166, 255, 0.22);
  text-decoration: underline;
}
.dsh-mcp-custom-icon {
  border-radius: 4px;
  display: inline-block;
  object-fit: contain;
  vertical-align: middle;
}
.dsh-mcp-label-row {
  align-items: center;
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}
.dsh-mcp-label-row .dsh-sam-field-label {
  margin-bottom: 0;
}
.dsh-mcp-autofill-btn {
  align-items: center;
  background: rgba(88, 166, 255, 0.1);
  border: 1px solid rgba(88, 166, 255, 0.25);
  border-radius: 4px;
  color: var(--dsw-alias-brand-primary, #58a6ff);
  cursor: pointer;
  display: inline-flex;
  font-size: 11px;
  font-weight: 500;
  gap: 3px;
  line-height: 14px;
  padding: 2px 6px;
  transition: background-color 0.15s, border-color 0.15s;
}
.dsh-mcp-autofill-btn:hover {
  background: rgba(88, 166, 255, 0.2);
  border-color: var(--dsw-alias-brand-primary, #58a6ff);
}
.dsh-mcp-card-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 18px;
  margin: 0;
}
.dsh-mcp-target-box {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  padding: 8px 10px;
}
.dsh-mcp-code-preview {
  color: var(--dsw-alias-label-primary);
  display: block;
  font-family: monospace;
  font-size: 12px;
  line-height: 16px;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
}
.dsh-mcp-inline-test {
  align-items: center;
  border-radius: 6px;
  display: flex;
  font-size: 12px;
  gap: 6px;
  line-height: 16px;
  padding: 6px 10px;
}
.dsh-mcp-inline-test.success {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}
.dsh-mcp-inline-test.error {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}
.dsh-mcp-card-footer {
  align-items: center;
  border-top: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  justify-content: space-between;
  margin-top: 2px;
  padding-top: 10px;
}
.dsh-mcp-mini-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 12px;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  transition: background-color 0.15s;
}
.dsh-mcp-mini-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-mcp-footer-right {
  align-items: center;
  display: flex;
  gap: 6px;
}
.dsh-mcp-icon-btn {
  align-items: center;
  background: 0 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  height: 28px;
  justify-content: center;
  padding: 0;
  transition: background-color 0.15s, color 0.15s;
  width: 28px;
}
.dsh-mcp-icon-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-mcp-icon-btn.danger:hover {
  background: rgba(239, 68, 68, 0.12);
  border-color: rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

/* Empty Card */
.dsh-mcp-empty-card {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}
.dsh-mcp-empty-icon {
  color: var(--dsw-alias-label-secondary);
}
.dsh-mcp-empty-text {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  max-width: 400px;
}

/* Form Modal Elements */
.dsh-sam-modal-overlay {
  align-items: center;
  backdrop-filter: var(--dsw-mask-blur);
  background: var(--dsw-alias-bg-mask-1);
  display: flex;
  inset: 0;
  justify-content: center;
  position: fixed;
  z-index: 1000;
}
.dsh-sam-modal-panel {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 20px;
  box-shadow: var(--dsw-shadow-lv3);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: min(680px, calc(100vh - 48px));
  max-height: calc(100vh - 48px);
  max-width: calc(100vw - 48px);
  overflow: hidden;
  padding: 0;
  position: relative;
  width: 680px;
  z-index: 1;
}
.dsh-sam-modal-panel * {
  box-sizing: border-box;
}
.dsh-mcp-form-modal {
  width: 720px;
}
.dsh-sam-modal-panel .dsh-sam-header-row {
  align-items: center;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-shrink: 0;
  justify-content: space-between;
  padding: 20px 24px 16px;
}
.dsh-sam-title {
  color: var(--dsw-alias-label-primary);
  font-size: 18px;
  font-weight: 600;
  line-height: 26px;
  margin: 0;
}
.dsh-sam-close-btn {
  align-items: center;
  background: 0 0;
  border: none;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: flex;
  font-size: 16px;
  height: 28px;
  justify-content: center;
  padding: 0;
  width: 28px;
}
.dsh-sam-close-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-sam-modal-body {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  min-height: 0;
  overflow-y: auto;
  padding: 20px 24px;
}
.dsh-mcp-form-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 0;
}

/* Top Switch Card */
.dsh-mcp-switch-card {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  gap: 16px;
  justify-content: space-between;
  outline: none;
  padding: 12px 16px;
  transition: border-color 0.15s, background-color 0.15s;
  user-select: none;
}
.dsh-mcp-switch-card:hover {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l1);
}
.dsh-mcp-switch-card:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-mcp-switch-card.active {
  border-color: var(--dsw-alias-state-success-primary);
}
.dsh-mcp-switch-card.disabled {
  cursor: not-allowed !important;
  opacity: 0.55;
}
.dsh-mcp-switch-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.dsh-mcp-switch-title {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
.dsh-mcp-switch-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 16px;
}
.dsh-mcp-switch-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 9999px;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  height: 24px;
  padding: 2px;
  pointer-events: auto;
  position: relative;
  transition: background-color 0.2s, border-color 0.2s;
  width: 44px;
}
.dsh-mcp-switch-btn.active {
  background: var(--dsw-alias-state-success-primary);
  border-color: var(--dsw-alias-state-success-primary);
}
.dsh-mcp-switch-thumb {
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  display: block;
  height: 18px;
  transform: translateX(0);
  transition: transform 0.2s ease-in-out;
  width: 18px;
}
.dsh-mcp-switch-btn.active .dsh-mcp-switch-thumb {
  transform: translateX(20px);
}

.dsh-mcp-form-row {
  display: grid;
  gap: 14px;
  grid-template-columns: 1fr 1fr;
  width: 100%;
}
.flex-1 {
  flex: 1;
  min-width: 0;
}
.dsh-mcp-textarea {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 13px;
  line-height: 18px;
  padding: 8px 10px;
  resize: vertical;
  width: 100%;
}
.dsh-mcp-textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}

/* KV Rows for Headers & ENV */
.dsh-mcp-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-mcp-kv-row {
  align-items: center;
  display: grid;
  gap: 8px;
  grid-template-columns: minmax(120px, 0.8fr) minmax(180px, 1.2fr) 34px;
  width: 100%;
}
.dsh-mcp-kv-row .dsh-sam-select {
  height: 34px;
}
.dsh-mcp-kv-del-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  height: 34px;
  justify-content: center;
  padding: 0;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
  width: 34px;
}
.dsh-mcp-kv-del-btn:hover {
  background: rgba(239, 68, 68, 0.12);
  border-color: rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

/* Add Item Button */
.dsh-mcp-add-btn {
  align-items: center;
  align-self: flex-start;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  gap: 6px;
  height: 32px;
  justify-content: center;
  line-height: 20px;
  margin-top: 4px;
  padding: 0 12px;
  transition: background-color 0.15s, border-color 0.15s;
}
.dsh-mcp-add-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-brand-primary);
}

/* Advanced Settings Box */
.dsh-mcp-advanced-box {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: border-color 0.15s;
}
.dsh-mcp-advanced-header {
  align-items: center;
  background: var(--dsw-alias-bg-layer-2);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  outline: none;
  padding: 12px 16px;
  user-select: none;
}
.dsh-mcp-advanced-header:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-mcp-advanced-header:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -1px;
}
.dsh-mcp-advanced-title-wrap {
  align-items: center;
  display: flex;
  gap: 10px;
  justify-content: space-between;
  width: 100%;
}
.dsh-mcp-advanced-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
}
.dsh-mcp-advanced-badge {
  color: var(--dsw-alias-brand-primary);
  font-size: 12px;
  font-weight: 500;
}
.dsh-mcp-advanced-content {
  border-top: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px;
}
.dsh-mcp-switch-card.mini {
  padding: 10px 14px;
}
.dsh-mcp-form-row-3 {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
}
.dsh-mcp-field-hint {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 16px;
  margin-top: 2px;
}

.dsh-sam-actions {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}
.dsh-mcp-modal-footer {
  align-items: center;
  border-top: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex-shrink: 0;
  justify-content: space-between;
  margin-top: 0;
  padding: 16px 24px;
  width: 100%;
}
.dsh-mcp-modal-footer-left,
.dsh-mcp-modal-footer-right {
  align-items: center;
  display: flex;
  gap: 8px;
}
.dsh-mcp-modal-footer-right {
  margin-left: auto;
}

/* Import Modal */
.dsh-mcp-import-modal {
  width: 680px;
}
.dsh-mcp-import-modal .dsh-sam-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  margin: 6px 0 10px;
}
.dsh-mcp-import-textarea {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex: 1 1 0%;
  font-family: monospace;
  font-size: 12px;
  line-height: 18px;
  min-height: 280px;
  padding: 12px 14px;
  resize: vertical;
  width: 100%;
}
.dsh-mcp-import-textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsh-mcp-import-file-row {
  align-items: center;
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}
.dsh-mcp-import-file-input {
  display: none;
}
.dsh-mcp-import-file-btn {
  cursor: pointer;
}
.dsh-mcp-import-file-hint {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-mcp-import-skipped {
  list-style: none;
  margin: 10px 0 0;
  max-height: 160px;
  overflow-y: auto;
  padding: 0;
}
.dsh-mcp-import-skip {
  align-items: baseline;
  color: var(--dsw-alias-state-error-primary, #da3633);
  display: flex;
  font-size: 12px;
  gap: 8px;
  line-height: 18px;
  padding: 2px 0;
}
.dsh-mcp-import-skip code {
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Tools Management Modal & Tool Cards */
.dsh-mcp-tools-modal {
  height: min(720px, calc(100vh - 48px));
  max-width: 780px;
  width: 92vw;
}
.dsh-mcp-tools-header-meta {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}
.dsh-mcp-tools-toolbar {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: space-between;
  margin-bottom: 10px;
}
.dsh-mcp-tools-search-box {
  flex: 1 1 200px;
  min-width: 180px;
}
.dsh-mcp-search-wrap {
  align-items: center;
  display: flex;
  position: relative;
  width: 100%;
}
.dsh-mcp-search-icon {
  color: var(--dsw-alias-label-tertiary);
  left: 10px;
  pointer-events: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.dsh-mcp-search-input {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  height: 32px;
  line-height: 20px;
  padding: 0 10px 0 32px;
  transition: border-color 0.15s, box-shadow 0.15s;
  width: 100%;
}
.dsh-mcp-search-input:focus {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 2px rgba(88, 166, 255, 0.2);
  outline: none;
}
.dsh-mcp-search-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.dsh-mcp-tools-toolbar-actions {
  align-items: center;
  display: flex;
  gap: 8px;
}
.dsh-mcp-tools-toolbar-actions .dsh-sam-btn {
  font-size: 12px;
  height: 34px;
  min-width: unset;
  padding: 0 12px;
}
.dsh-mcp-tools-stats-bar {
  align-items: center;
  color: var(--dsw-alias-label-secondary);
  display: flex;
  font-size: 12px;
  justify-content: space-between;
  line-height: 18px;
  margin-bottom: 8px;
  padding: 0 2px;
}
.dsh-mcp-tools-list {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  gap: 8px;
  max-height: 480px;
  min-height: 120px;
  overflow-y: auto;
  padding-right: 4px;
}
.dsh-mcp-tool-card {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 14px;
  transition: background-color 0.15s, border-color 0.15s, opacity 0.15s;
}
.dsh-mcp-tool-card:hover {
  border-color: var(--dsw-alias-border-l1);
}
.dsh-mcp-tool-card.disabled {
  background: var(--dsw-alias-bg-layer-1);
  border-style: dashed;
  opacity: 0.85;
}
.dsh-mcp-tool-card-main {
  align-items: flex-start;
  display: flex;
  gap: 12px;
  justify-content: space-between;
  width: 100%;
}
.dsh-mcp-tool-card-left {
  align-items: flex-start;
  display: flex;
  flex: 1 1 0%;
  gap: 10px;
  min-width: 0;
  user-select: text;
}
.dsh-mcp-tool-card .dsh-mcp-switch-btn {
  cursor: pointer;
  pointer-events: auto;
}
.dsh-mcp-tool-desc,
.dsh-mcp-tool-name,
.dsh-mcp-tool-schema-preview {
  user-select: text;
}
.dsh-mcp-tool-info {
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  min-width: 0;
}
.dsh-mcp-tool-title-row {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dsh-mcp-tool-name {
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  word-break: break-all;
}
.dsh-mcp-tool-status-pill {
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  padding: 2px 6px;
}
.dsh-mcp-tool-status-pill.active {
  background: rgba(46, 160, 67, 0.15);
  color: var(--dsw-alias-state-success-primary, #2ea043);
}
.dsh-mcp-tool-status-pill.disabled {
  background: rgba(218, 54, 51, 0.15);
  color: var(--dsw-alias-state-error-primary, #da3633);
}
.dsh-mcp-tool-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  margin: 4px 0 0;
}
.dsh-mcp-tool-schema-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  display: inline-flex;
  font-size: 12px;
  font-weight: 500;
  gap: 4px;
  line-height: 16px;
  padding: 4px 10px;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}
.dsh-mcp-tool-schema-btn:hover {
  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2));
  border-color: var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
  text-decoration: none;
}
.dsh-mcp-tool-schema-btn.active {
  background: rgba(88, 166, 255, 0.1);
  border-color: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-brand-primary);
}
.dsh-mcp-tool-schema-preview {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  font-family: monospace;
  font-size: 11px;
  line-height: 16px;
  margin: 0;
  max-height: 220px;
  overflow: auto;
  padding: 8px 10px;
  white-space: pre-wrap;
  word-break: break-all;
}

/* Expanded Parameter Box & Segmented View */
.dsh-mcp-tool-expanded-box {
  border-top: 1px dashed var(--dsw-alias-border-l2);
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  padding-top: 8px;
}
.dsh-mcp-tool-expanded-header {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
}
.dsh-mcp-tool-param-stats {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 500;
}
.dsh-mcp-tool-view-switch {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  display: inline-flex;
  gap: 2px;
  padding: 2px;
}
.dsh-mcp-seg-btn {
  background: transparent;
  border: none;
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  font-size: 11px;
  line-height: 14px;
  padding: 3px 8px;
  transition: background-color 0.15s, color 0.15s;
}
.dsh-mcp-seg-btn:hover {
  color: var(--dsw-alias-label-primary);
}
.dsh-mcp-seg-btn.active {
  background: var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2));
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}
.dsh-mcp-tool-params-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 240px;
  overflow-y: auto;
  padding-right: 2px;
}
.dsh-mcp-param-row {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
}
.dsh-mcp-param-top {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dsh-mcp-param-name {
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}
.dsh-mcp-param-type {
  background: rgba(88, 166, 255, 0.1);
  border-radius: 4px;
  color: var(--dsw-alias-brand-primary);
  font-family: monospace;
  font-size: 11px;
  line-height: 14px;
  padding: 1px 5px;
}
.dsh-mcp-param-badge {
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  padding: 1px 5px;
}
.dsh-mcp-param-badge.required {
  background: rgba(218, 54, 51, 0.12);
  color: var(--dsw-alias-state-error-primary, #da3633);
}
.dsh-mcp-param-badge.optional {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.dsh-mcp-param-default {
  background: var(--dsw-alias-bg-layer-2);
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  font-family: monospace;
  font-size: 10px;
  line-height: 14px;
  padding: 1px 5px;
}
.dsh-mcp-param-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
  margin: 0;
  word-break: break-word;
}
.dsh-mcp-param-enum {
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  font-family: monospace;
  font-size: 10px;
  line-height: 14px;
}
.dsh-mcp-mini-badge.danger {
  background: rgba(218, 54, 51, 0.15);
  border-radius: 4px;
  color: var(--dsw-alias-state-error-primary, #da3633);
  font-size: 10px;
  font-weight: 600;
  line-height: 12px;
  margin-left: 4px;
  padding: 1px 5px;
}
.dsh-mcp-proto-badge.disabled-tools {
  background: rgba(218, 54, 51, 0.12);
  color: var(--dsw-alias-state-error-primary, #da3633);
}
.dsh-mcp-proto-badge.server-version {
  background: rgba(88, 166, 255, 0.12);
  color: var(--dsw-alias-brand-primary, #58a6ff);
  font-family: monospace;
  font-weight: 600;
}

/* MCP Pre-save Test Confirmation Modal */
.dsh-mcp-confirm-overlay {
  z-index: 1050;
}
.dsh-mcp-confirm-modal {
  height: auto;
  max-height: min(520px, calc(100vh - 48px));
  max-width: 480px;
  min-height: unset;
  width: 90vw;
}
.dsh-mcp-confirm-modal .dsh-sam-header svg {
  color: var(--dsw-alias-state-warn-primary, #d29922);
}
.dsh-mcp-confirm-msg {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 18px;
  margin: 0 0 10px;
}
.dsh-mcp-confirm-detail {
  background: rgba(218, 54, 51, 0.08);
  border: 1px solid rgba(218, 54, 51, 0.2);
  border-radius: 6px;
  color: var(--dsw-alias-state-error-primary, #da3633);
  font-family: monospace;
  font-size: 12px;
  line-height: 16px;
  margin-bottom: 12px;
  max-height: 160px;
  overflow-y: auto;
  padding: 8px 12px;
  white-space: pre-wrap;
  word-break: break-word;
}
.dsh-mcp-confirm-prompt {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  margin: 0 0 16px;
}
.dsh-mcp-confirm-modal .dsh-sam-actions {
  margin-top: 0;
}

/* ── Resource / prompt viewers (shared by the global and session modals) ── */
.dsh-mcp-primitive-tabs {
  margin-bottom: 10px;
}
.dsh-mcp-primitive-tab-count {
  background: var(--dsw-alias-bg-layer-3, rgba(127, 127, 127, 0.2));
  border-radius: 8px;
  font-size: 11px;
  line-height: 16px;
  margin-left: 6px;
  min-width: 16px;
  padding: 0 5px;
  text-align: center;
}
.dsh-mcp-primitive-group + .dsh-mcp-primitive-group {
  margin-top: 14px;
}
.dsh-mcp-primitive-group-title {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  margin-bottom: 6px;
}
.dsh-mcp-primitive-card .dsh-mcp-tool-info {
  flex: 1 1 auto;
  min-width: 0;
}
/* URIs and templates are read verbatim; wrap rather than truncate. */
.dsh-mcp-primitive-uri {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  display: block;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 16px;
  margin-top: 6px;
  padding: 4px 8px;
  word-break: break-all;
}
.dsh-mcp-primitive-vars {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.dsh-mcp-primitive-var {
  display: flex;
  flex-direction: column;
  flex: 1 1 160px;
  gap: 4px;
  min-width: 120px;
}
.dsh-mcp-primitive-var-name {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
  /* Monospace matches the URI above, marking this as a literal template token
     rather than prose. */
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
/* Compact variant of the shared input: these sit in a dense per-row form, so
   they are shorter and smaller than the form's 36px/13px default. Everything
   else (surface, border, focus ring, disabled) is inherited. */
.dsh-mcp-primitive-var .dsh-sam-select {
  font-size: 12px;
  height: 32px;
}
.dsh-mcp-primitive-var .dsh-sam-select.invalid {
  border-color: var(--dsw-alias-state-error-primary, #f87171);
}
.dsh-mcp-primitive-var .dsh-sam-select.invalid:focus-visible {
  outline-color: var(--dsw-alias-state-error-primary, #f87171);
}
.dsh-mcp-primitive-actions {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}
.dsh-mcp-primitive-read-box {
  border-top: 1px dashed var(--dsw-alias-border-l2);
  margin-top: 10px;
  padding-top: 10px;
}
/* Bounded height keeps one huge resource from pushing the modal out of view. */
.dsh-mcp-primitive-content {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 17px;
  margin: 0;
  max-height: 240px;
  overflow: auto;
  padding: 8px 10px;
  white-space: pre-wrap;
  word-break: break-word;
}
.dsh-mcp-primitive-messages {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 320px;
  overflow-y: auto;
}
.dsh-mcp-primitive-message {
  border-left: 3px solid var(--dsw-alias-border-l2);
  padding-left: 10px;
}
.dsh-mcp-primitive-message.user {
  border-left-color: var(--dsw-alias-brand-primary, #4d6bfe);
}
.dsh-mcp-primitive-message.assistant {
  border-left-color: var(--dsw-alias-label-secondary);
}
.dsh-mcp-primitive-role {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 16px;
  text-transform: uppercase;
}
.dsh-mcp-primitive-block + .dsh-mcp-primitive-block {
  margin-top: 6px;
}
.dsh-mcp-primitive-block-text {
  font-family: inherit;
  font-size: 13px;
  line-height: 19px;
  margin: 2px 0 0;
  white-space: pre-wrap;
  word-break: break-word;
}
`].join("\n\n"),
			`
/* Skills Session Management */
.dsh-session-skills-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-skills-toolbar {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: space-between;
  margin-bottom: 4px;
}
.dsh-skills-search-input {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  height: 32px;
  line-height: 20px;
  outline: none;
  padding: 0 10px 0 32px;
  transition: border-color 0.15s;
  width: 100%;
}
.dsh-skills-search-input:focus {
  border-color: var(--dsw-alias-brand-primary);
}
.dsh-session-skills-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
/* Invocation policy the registry refused to apply */
.dsh-skills-policy-failures {
  background: var(--dsw-alias-state-error-secondary);
  border: 1px solid var(--dsw-alias-state-error-primary);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
}
.dsh-skills-policy-failures-title {
  font-size: 12px;
  font-weight: 600;
}
.dsh-skills-policy-failure-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dsh-skills-policy-failure-name {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
}
.dsh-skills-policy-failure-reason {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

/* Skill Badges */
.dsh-skill-badge {
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
  padding: 2px 6px;
}
.dsh-skill-badge.source-project {
  background: rgba(59, 130, 246, 0.12);
  color: #3b82f6;
}
.dsh-skill-badge.source-user {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}
.dsh-skill-badge.source-bundled {
  background: rgba(147, 51, 234, 0.12);
  color: #a855f7;
}
.dsh-skill-badge.source-runtime {
  background: rgba(107, 114, 128, 0.15);
  color: var(--dsw-alias-label-secondary);
}
.dsh-skill-badge.status-disabled {
  background: rgba(218, 54, 51, 0.12);
  color: var(--dsw-alias-state-error-primary, #da3633);
}
.dsh-skill-badge.status-enabled {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}

/* Standalone Skill Modal */
.dsh-skill-modal {
  display: flex;
  flex-direction: column;
  height: auto;
  max-height: 88vh;
  max-width: 720px;
  width: 90vw;
}
.dsh-skill-modal-body {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  gap: 16px;
  max-height: calc(88vh - 140px);
  overflow-y: auto;
  padding: 8px 2px;
}
.dsh-skill-modal-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-skill-modal-section-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  margin: 0;
}
.dsh-skill-modal-desc {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  margin: 0;
}
.dsh-skill-runtime-note {
  background: rgba(245, 158, 11, 0.08);
  border: 1px dashed rgba(245, 158, 11, 0.3);
  border-radius: 6px;
  color: var(--dsw-alias-state-warn-primary, #f59e0b);
  font-size: 12px;
  line-height: 16px;
  padding: 8px 12px;
}
.dsh-skill-detail-meta {
  color: var(--dsw-alias-label-secondary);
  display: flex;
  flex-direction: column;
  font-size: 12px;
  gap: 4px;
}
.dsh-skill-detail-path {
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  word-break: break-all;
}
.dsh-skill-content-block {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 12px;
  line-height: 18px;
  margin: 0;
  max-height: 320px;
  overflow-y: auto;
  padding: 12px 14px;
  white-space: pre-wrap;
  word-break: break-word;
}
`,
			`
.dsh-sandbox-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}
.dsh-sandbox-title {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
}
.dsh-sandbox-subtitle {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-sandbox-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-sandbox-row {
  align-items: center;
  display: flex;
  gap: 8px;
}
.dsh-sandbox-add {
  border-top: 1px dashed var(--dsw-alias-border-l2);
  margin-top: 12px;
  padding-top: 12px;
}
.dsh-sandbox-input {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  min-width: 0;
  padding: 6px 10px;
}
.dsh-sandbox-input:focus {
  border-color: var(--dsw-alias-brand-primary);
  outline: none;
}
.dsh-sandbox-input:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
/* The path column is fixed-width so stacked rows align for comparison. */
.dsh-sandbox-input-path {
  flex: 0 0 42%;
  font-family: monospace;
}
.dsh-sandbox-input-desc {
  flex: 1 1 auto;
}
.dsh-sandbox-hint {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  margin-top: 10px;
}
/*
 * Presets. The buttons wrap rather than scroll: seven groups do not fit one
 * row, and a horizontally scrolling strip would hide the groups a user has not
 * thought to look for.
 */
.dsh-sandbox-templates {
  border-top: 1px dashed var(--dsw-alias-border-l2);
  margin-top: 12px;
  padding-top: 12px;
}
.dsh-sandbox-templates-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
}
.dsh-sandbox-templates-groups {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dsh-sandbox-template-btn {
  align-items: center;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  display: inline-flex;
  font-size: 12px;
  gap: 6px;
  padding: 4px 10px;
}
.dsh-sandbox-template-btn:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary);
}
.dsh-sandbox-template-btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
/* An exhausted preset stays visible but reads as done, so the row does not
   reshuffle under the pointer as presets are consumed. */
.dsh-sandbox-template-btn.added {
  border-style: dashed;
}
.dsh-sandbox-template-mark {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
}
.dsh-sandbox-notice {
  align-items: flex-start;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  padding: 10px 12px;
}
.dsh-sandbox-notice-text {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-sandbox-skipped {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  margin-top: 12px;
  padding: 10px 12px;
}
.dsh-sandbox-skipped-title {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
}
.dsh-sandbox-skipped-row {
  align-items: center;
  display: flex;
  gap: 8px;
  margin-top: 6px;
}
.dsh-sandbox-skipped-reason {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
/*
 * Preset groups. Two headed families in one block: the built-ins ship with the
 * bundle, the custom ones are stored, and the headings are what says which is
 * which before a user hunts for a delete button.
 */
.dsh-sandbox-template-group + .dsh-sandbox-template-group {
  margin-top: 10px;
}
.dsh-sandbox-template-empty {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.dsh-sandbox-template-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.dsh-sandbox-template-action {
  background: transparent;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  font-size: 12px;
  padding: 4px 10px;
}
.dsh-sandbox-template-action:hover:not(:disabled) {
  border-color: var(--dsw-alias-brand-primary);
}
.dsh-sandbox-template-action:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
/*
 * An armed remove button. Border rather than a filled background: the panel is
 * an editing surface, and a solid red block next to every row would read as
 * "this row is wrong" rather than "your next click deletes it".
 */
.dsh-sandbox-remove-armed {
  border: 1px solid var(--dsw-alias-state-error-primary, #f87171);
  border-radius: 6px;
  color: var(--dsw-alias-state-error-primary, #f87171);
  padding: 2px 8px;
}
.dsh-sandbox-templates-modal .dsh-sam-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dsh-sandbox-templates-modal-body {
  display: flex;
  gap: 16px;
  min-height: 260px;
}
.dsh-sandbox-templates-list {
  border-right: 1px solid var(--dsw-alias-border-l2);
  display: flex;
  flex: 0 0 220px;
  flex-direction: column;
  gap: 6px;
  padding-right: 12px;
}
.dsh-sandbox-templates-list-row {
  align-items: center;
  border-radius: 6px;
  display: flex;
  gap: 6px;
  padding: 2px 4px;
}
.dsh-sandbox-templates-list-row.active {
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-sandbox-templates-list-name {
  background: transparent;
  border: none;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  flex: 1 1 auto;
  font-size: 12px;
  overflow: hidden;
  padding: 4px 2px;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-sandbox-templates-list-count {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  margin-left: 6px;
}
.dsh-sandbox-templates-form {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.dsh-sandbox-template-name {
  width: 100%;
}
.dsh-sandbox-import {
  border-top: 1px dashed var(--dsw-alias-border-l2);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 10px;
}
.dsh-sandbox-import-text {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary);
  font-family: monospace;
  font-size: 12px;
  padding: 8px 10px;
  resize: vertical;
  width: 100%;
}
.dsh-sandbox-error {
  color: var(--dsw-alias-state-error-primary, #f87171);
  font-size: 12px;
  line-height: 18px;
}
`
		].join("\n\n");
		//#endregion
		//#region src/client/index.ts
		const e = react.createElement;
		const inject = [
			"slots",
			"locale",
			"sessions",
			"workspaces",
			"remote",
			"remote.models"
		];
		/**
		* The MCP glyph the settings navigation shows for this plugin's section.
		*
		* Drawn here rather than taken from the primitives package because the product
		* icon set has no MCP mark; it is the same path the sidebar decoration used
		* before the shell grew `settings.section.icon`.
		*/
		function McpSectionIcon({ size }) {
			return e("svg", {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				"aria-hidden": "true",
				fill: "currentColor"
			}, e("path", {
				fillRule: "evenodd",
				clipRule: "evenodd",
				d: "M12.3368 1.53569L11.931 4.43172H14.8086V5.79673H11.7404L11.1962 9.67859H14.2839V11.0436H11.0056L10.4994 14.6529L9.14873 14.4643L9.62731 11.0436H5.75876L5.25252 14.6529L3.90186 14.4643L4.38043 11.0436H1.69141V9.67859H4.57104L5.11417 5.79673H2.21609V4.43172H5.30581L5.73724 1.34713L7.08995 1.53569L6.68414 4.43172H10.5527L10.9841 1.34713L12.3368 1.53569ZM5.94937 9.67859H9.81791L10.361 5.79673H6.49353L5.94937 9.67859Z"
			}));
		}
		var SessionSettingsErrorBoundary = class extends react.Component {
			constructor(props) {
				super(props);
				this.state = { error: null };
			}
			static getDerivedStateFromError(error) {
				return { error };
			}
			componentDidCatch(error, errorInfo) {
				console.error("[@local/dsh-session-settings] Render Error:", error, errorInfo);
			}
			render() {
				if (this.state.error) return e("div", { style: {
					padding: 32,
					color: "#f87171",
					background: "var(--dsw-alias-bg-layer-1, #18181b)",
					fontFamily: "monospace",
					whiteSpace: "pre-wrap",
					height: "100%",
					overflow: "auto"
				} }, e("h3", { style: { marginTop: 0 } }, "Session Settings Plugin Error:"), e("p", null, String(this.state.error.message || this.state.error)), e("pre", { style: {
					fontSize: 12,
					opacity: .8
				} }, this.state.error.stack));
				return this.props.children;
			}
		};
		function apply(ctx) {
			const slots = ctx.get("slots");
			const locale = ctx.get("locale");
			const remote = ctx.get("remote");
			if (!slots || !locale) return;
			ctx.effect(() => {
				const dispose = locale.register(LOCALE_NS, {
					zh: flattenDictionary(zh),
					en: flattenDictionary(en)
				});
				return () => {
					if (typeof dispose === "function") dispose();
				};
			}, "session-settings: locale");
			let translator = locale.bind(LOCALE_NS);
			ctx.effect(() => {
				const unsub = locale.subscribe(() => {
					translator = locale.bind(LOCALE_NS);
				});
				return () => {
					if (typeof unsub === "function") unsub();
				};
			}, "session-settings: locale updates");
			ctx.effect(() => {
				const style = document.createElement("style");
				style.dataset.plugin = "@local/dsh-session-settings";
				style.textContent = CSS;
				document.head.appendChild(style);
				return () => style.remove();
			}, "session-settings: styles");
			slots.inject("settings.section", () => slots.register({
				name: "settings.section",
				id: "mcp-servers",
				order: 25,
				label: () => translator("mcpServers.tabLabel")
			}, function McpSettingsSection(props) {
				return e(McpServersSettingsTab, {
					...props,
					t: translator
				});
			}));
			slots.inject("conversation.view", () => slots.register({
				name: "conversation.view",
				id: "session-settings",
				order: 20,
				label: () => translator("sessionSettings.title")
			}, function SessionSettingsTabSlot(props) {
				return e(SessionSettingsErrorBoundary, null, e(SessionSettingsViewPage, {
					...props,
					remote,
					t: translator
				}));
			}));
			slots.inject("conversation.hero.options", () => slots.register({
				name: "conversation.hero.options",
				id: "session-settings",
				order: 10,
				label: () => translator("sessionSettings.title")
			}, function SessionSettingsHeroSeat(props) {
				return e(SessionSettingsHeroChip, {
					remote,
					locale: ctx.get("locale"),
					...props
				});
			}));
			slots.inject("settings.section.icon", () => slots.register({
				name: "settings.section.icon",
				id: "mcp-servers"
			}, function McpSettingsSectionIcon(props) {
				const size = typeof props.size === "number" ? props.size : 16;
				return e(McpSectionIcon, { size });
			}));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map