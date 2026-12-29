window.__ModuleLoader__.load({
	id: "@local/dsh-session-settings",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") {
				for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
					desc = __getOwnPropDesc(from, key);
					__defProp(to, key, {
						get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
						enumerable: !desc || desc.enumerable
					});
				}
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
		react = __toESM(react, 1);
		// src/types.ts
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
		// src/client/types/index.ts
		const LOCALE_NS = "@local/dsh-session-settings";
		// src/client/locales/en.ts
		const en = {
			common: { clear: "Clear" },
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
					custom: "Custom",
					dirty: "Unsaved"
				},
				changeBar: {
					label: "Unsaved changes",
					summary: "Unsaved changes in {scope} settings",
					discard: "Discard changes",
					save: "Save changes"
				},
				resetConfirm: {
					title: "Restore Default Settings",
					message: "This discards the unsaved draft and restores the inherited default for this scope. Continue?",
					confirm: "Restore Default",
					cancel: "Cancel"
				},
				summary: {
					scope: "Scope",
					model: "Model",
					mcpEnabled: "MCP enabled",
					skillsEnabled: "Skills enabled",
					sandboxDirs: "Extra dirs",
					servers: "Servers",
					tools: "Tools"
				},
				noWorkspaceHint: "This page belongs to no workspace. Workspace defaults cannot be read or edited until the session is added to a workspace.",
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
					detailBtn: "Details",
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
					templatesSaved: "Preset saved.",
					templatesDeleted: "Preset deleted.",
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
						starting: "Starting…",
						connected: "Connected",
						refreshing: "Remounting...",
						refreshHint: "Click to remount the official MCP client and refresh its status now",
						unclosedGeneration: "The previous connection could not be confirmed closed; the host blocks replacement until it restarts.",
						connectionStopped: "Connection stopped ({reason}).",
						waitingOAuth: "Waiting for OAuth authorization ({reason}).",
						closed: "The connection is closed."
					},
					remountBtn: "Remount",
					remountHint: "Disconnect and rebuild this server's connection, then report its new status. Use it when tool calls fail even though the server shows as connected.",
					notices: {
						remountSuccess: "Remounted the MCP client for \"{name}\" in {ms}ms ({tools} tools registered)",
						remountPending: "Remounted the MCP client for \"{name}\"; its tools are still registering",
						remountStarting: "Remounted the MCP client for \"{name}\"; the client is starting up",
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
					error: "Save failed: ",
					loadFailed: "Failed to load settings: ",
					copyFailed: "Failed to copy session ID",
					unknownError: "Unknown error"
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
					truncated: "Truncated",
					binaryResource: "[Binary resource: {bytes} bytes (base64)] Binary content is not transferred to the frontend.",
					noContent: "[No content]",
					unsupportedBlockType: "Unsupported content type: {type}",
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
				loading: "Loading MCP servers…",
				loadFailed: "Failed to load MCP servers: ",
				emptyTitle: "No MCP servers configured",
				emptyDescription: "Add a server manually or import an .mcp.json configuration to get started.",
				searchPlaceholder: "Search MCP servers...",
				searchEmpty: "No matching MCP servers",
				summary: {
					configured: "Configured",
					enabled: "Enabled",
					connected: "Connected"
				},
				status: {
					connected: "Connected",
					connecting: "Connecting…",
					reconnecting: "Reconnecting…",
					closed: "Closed",
					failed: "Failed"
				},
				deleteDialog: {
					title: "Delete MCP Server",
					description: "Delete MCP server \"{name}\" and its saved tool configuration? This cannot be undone.",
					confirm: "Delete",
					cancel: "Cancel",
					deleting: "Deleting…"
				},
				importConfirm: {
					title: "Overwrite Existing Servers?",
					message: "This import will overwrite {count} existing MCP server(s). Do you want to continue?",
					confirm: "Overwrite & Import",
					cancel: "Cancel",
					importing: "Importing…"
				},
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
					errorIdRequired: "Server ID is required",
					errorIdInvalid: "ID can only contain letters, numbers, underscores, and hyphens",
					errorIdExists: "Server ID \"{id}\" already exists",
					errorCommandRequired: "Command is required for stdio",
					errorUrlRequired: "Server URL is required for Streamable HTTP",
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
					error: "Operation failed: ",
					connectionOk: "Connection OK",
					connectionFailed: "Connection failed",
					saveFailed: "Failed to save server",
					deleteFailed: "Failed to delete server",
					remountStarting: "Remounted \"{name}\"; the client is starting up",
					remountPending: "Remounted \"{name}\"; its tools are still registering",
					remountSuccess: "Remounted \"{name}\" in {ms}ms ({tools} tools)",
					remountFailed: "Could not remount \"{name}\": {message}"
				}
			}
		};
		// src/client/locales/zh.ts
		const zh = {
			common: { clear: "清除" },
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
					custom: "自定义",
					dirty: "未保存"
				},
				changeBar: {
					label: "未保存的更改",
					summary: "当前有未保存的{scope}设置更改",
					discard: "放弃修改",
					save: "保存修改"
				},
				resetConfirm: {
					title: "恢复默认设置",
					message: "此操作将放弃当前未保存草稿并恢复此作用域的继承默认配置，是否继续？",
					confirm: "确认恢复",
					cancel: "取消"
				},
				summary: {
					scope: "作用域",
					model: "模型",
					mcpEnabled: "MCP 启用",
					skillsEnabled: "技能启用",
					sandboxDirs: "额外目录",
					servers: "服务器",
					tools: "工具"
				},
				noWorkspaceHint: "当前页面未关联任何工作区。会话加入工作区前，无法读取或编辑工作区默认配置。",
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
					detailBtn: "详情",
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
					templatesSaved: "模板已保存。",
					templatesDeleted: "模板已删除。",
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
						starting: "启动中…",
						connected: "已连接",
						refreshing: "重新挂载中...",
						refreshHint: "点击重新挂载官方 MCP 客户端并立即刷新状态",
						unclosedGeneration: "上一次连接未能确认关闭，宿主已阻止替换，请重启后再试。",
						connectionStopped: "连接已停止（{reason}）。",
						waitingOAuth: "等待 OAuth 授权（{reason}）。",
						closed: "连接已关闭。"
					},
					remountBtn: "重新挂载",
					remountHint: "断开并重建该服务器的连接，然后回报新状态。用于服务器显示已连接、但工具调用持续失败的情况。",
					notices: {
						remountSuccess: "已重新挂载「{name}」的 MCP 客户端，耗时 {ms}ms（已注册 {tools} 个工具）",
						remountPending: "已重新挂载「{name}」的 MCP 客户端，工具仍在注册中",
						remountStarting: "已重新挂载「{name}」的 MCP 客户端，正在启动中",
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
					error: "保存失败：",
					loadFailed: "加载设置失败：",
					copyFailed: "复制会话 ID 失败",
					unknownError: "未知错误"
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
					truncated: "已截断",
					binaryResource: "[二进制资源: {bytes} 字节 (base64)] 二进制内容不会传输到前端。",
					noContent: "[无内容]",
					unsupportedBlockType: "不支持的内容类型: {type}",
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
				loading: "正在加载 MCP 服务器…",
				loadFailed: "加载 MCP 服务器失败：",
				emptyTitle: "暂无 MCP 服务器",
				emptyDescription: "点击「添加服务器」手动配置，或点击「导入配置」导入 .mcp.json 文件。",
				searchPlaceholder: "搜索 MCP 服务器...",
				searchEmpty: "没有匹配的 MCP 服务器",
				summary: {
					configured: "已配置",
					enabled: "已启用",
					connected: "已连接"
				},
				status: {
					connected: "已连接",
					connecting: "连接中…",
					reconnecting: "重连中…",
					closed: "已关闭",
					failed: "失败"
				},
				deleteDialog: {
					title: "删除 MCP 服务器",
					description: "确定要删除 MCP 服务器「{name}」及其已保存的工具配置吗？此操作无法撤销。",
					confirm: "删除",
					cancel: "取消",
					deleting: "删除中…"
				},
				importConfirm: {
					title: "覆盖已有服务器？",
					message: "本次导入将覆盖 {count} 个同名 MCP 服务器，是否继续？",
					confirm: "覆盖并导入",
					cancel: "取消",
					importing: "导入中…"
				},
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
					errorIdRequired: "请输入服务器标识 (ID)",
					errorIdInvalid: "ID 只能包含字母、数字、下划线和连字符",
					errorIdExists: "服务器 ID \"{id}\" 已存在",
					errorCommandRequired: "stdio 模式必须填写启动命令",
					errorUrlRequired: "Streamable HTTP 模式必须填写服务端地址",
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
					error: "操作失败：",
					connectionOk: "连接成功",
					connectionFailed: "连接失败",
					saveFailed: "保存服务器失败",
					deleteFailed: "删除服务器失败",
					remountStarting: "已重新挂载「{name}」，正在启动中",
					remountPending: "已重新挂载「{name}」，工具仍在注册中",
					remountSuccess: "已重新挂载「{name}」（耗时 {ms}ms，{tools} 个工具）",
					remountFailed: "无法重新挂载「{name}」：{message}"
				}
			}
		};
		// src/client/locales/index.ts
		function flattenDictionary(record, prefix = "") {
			const result = {};
			for (const [key, value] of Object.entries(record)) {
				const nextKey = prefix ? `${prefix}.${key}` : key;
				if (typeof value === "string") result[nextKey] = value;
				else if (value && typeof value === "object" && !Array.isArray(value)) Object.assign(result, flattenDictionary(value, nextKey));
			}
			return result;
		}
		const FLAT_EN = flattenDictionary(en);
		const FLAT_ZH = flattenDictionary(zh);
		function interpolate(template, vars) {
			if (!vars) return template;
			return template.replace(/\{(\w+)\}/g, (match, name) => name in vars ? String(vars[name]) : match);
		}
		/**
		* Translator used when no host `LocaleService` is available (tests, isolated
		* renders). Resolves `en` for `en*` locale ids and `zh` otherwise, with
		* cross-dictionary fallback and finally the key itself.
		*/
		function fallbackTranslate(localeId, key, vars) {
			const primary = localeId.toLowerCase().startsWith("en") ? FLAT_EN : FLAT_ZH;
			const secondary = primary === FLAT_EN ? FLAT_ZH : FLAT_EN;
			return interpolate(primary[key] ?? secondary[key] ?? key, vars);
		}
		/**
		* Default `active` locale when no host `LocaleService` is supplied. Module-level
		* constant so `useSyncExternalStore` always reads a stable snapshot reference.
		*/
		const DEFAULT_LOCALE_SNAPSHOT = {
			active: "zh",
			locales: [{
				id: "zh",
				label: "中文"
			}, {
				id: "en",
				label: "English"
			}],
			revision: 0
		};
		/**
		* Subscribe a component tree to `locale.subscribe` + `locale.getSnapshot()` so
		* switching the language immediately re-renders consumers and exposes the
		* concrete `localeId` (no `t('...') === 'Add'` string probing).
		*/
		function useLocaleRuntime(locale) {
			const subscribe = react.useCallback((onStoreChange) => locale ? locale.subscribe(onStoreChange) : () => {}, [locale]);
			const getSnapshot = react.useCallback(() => locale ? locale.getSnapshot() : DEFAULT_LOCALE_SNAPSHOT, [locale]);
			const snapshot = react.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
			const localeId = snapshot.active;
			const t = react.useMemo(() => {
				if (locale) {
					const bound = locale.bind(LOCALE_NS);
					return (key, vars) => bound(key, vars);
				}
				return (key, vars) => fallbackTranslate(localeId, key, vars);
			}, [locale, localeId]);
			return {
				locale,
				localeId,
				revision: snapshot.revision,
				t
			};
		}
		react.createContext(null);
		DEFAULT_LOCALE_SNAPSHOT.active;
		// src/shared/settings.ts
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
		// src/client/utils/config.ts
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
		// src/client/ui/z-index.ts
		/** Stacking layer for plugin modals rendered via the document portal. */
		const Z_INDEX = { MODAL: 1e3 };
		// src/client/ui/PortalContext.tsx
		const DefaultDocumentPortal = ({ children, onKeyDown, onKeyDownCapture }) => {
			const [target, setTarget] = (0, react.useState)(() => typeof document !== "undefined" ? document.body : null);
			(0, react.useEffect)(() => {
				setTarget(typeof document !== "undefined" ? document.body : null);
			}, []);
			(0, react.useEffect)(() => {
				if (typeof document === "undefined") return;
				const handleKeyDown = (event) => {
					onKeyDown?.(event);
				};
				const handleKeyDownCapture = (event) => {
					onKeyDownCapture?.(event);
				};
				document.addEventListener("keydown", handleKeyDown);
				if (onKeyDownCapture !== void 0) document.addEventListener("keydown", handleKeyDownCapture, true);
				return () => {
					document.removeEventListener("keydown", handleKeyDown);
					if (onKeyDownCapture !== void 0) document.removeEventListener("keydown", handleKeyDownCapture, true);
				};
			}, [onKeyDown, onKeyDownCapture]);
			if (target === null) return null;
			return (0, react_dom.createPortal)(children, target);
		};
		const PortalContext = (0, react.createContext)({
			portalComponent: DefaultDocumentPortal,
			hasHostPortal: false
		});
		function HostPortalProvider({ useDocumentPortal, children }) {
			const portalComponent = useDocumentPortal();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PortalContext.Provider, {
				value: {
					portalComponent,
					hasHostPortal: true
				},
				children
			});
		}
		/**
		* Provides the host `useDocumentPortal` component to descendant modals while
		* safely falling back to `document.body` when no host factory is supplied.
		*/
		function PortalProvider({ useDocumentPortal, children }) {
			if (!useDocumentPortal) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PortalContext.Provider, {
				value: {
					portalComponent: DefaultDocumentPortal,
					hasHostPortal: false
				},
				children
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostPortalProvider, {
				useDocumentPortal,
				children
			});
		}
		function useDocumentPortalComponent() {
			return (0, react.useContext)(PortalContext).portalComponent;
		}
		// src/client/ui/Icons.tsx
		function baseSvgProps(size, strokeWidth, extra) {
			return {
				width: size,
				height: size,
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true,
				focusable: false,
				...extra
			};
		}
		function IconSettings({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "8",
					cy: "8",
					r: "2.2"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M6.9 2.2h2.2l.4 1.6c.4.12.78.28 1.13.48l1.42-.84 1.55 1.55-.84 1.42c.2.35.36.73.48 1.13l1.6.4v2.2l-1.6.4c-.12.4-.28.78-.48 1.13l.84 1.42-1.55 1.55-1.42-.84c-.35.2-.73.36-1.13.48l-.4 1.6H6.9l-.4-1.6a4.7 4.7 0 0 1-1.13-.48l-1.42.84-1.55-1.55.84-1.42a4.7 4.7 0 0 1-.48-1.13l-1.6-.4V6.9l1.6-.4c.12-.4.28-.78.48-1.13L2.4 3.95l1.55-1.55 1.42.84c.35-.2.73-.36 1.13-.48l.4-1.6Z"
				})]
			});
		}
		function IconServer({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						vectorEffect: "non-scaling-stroke",
						x: "2",
						y: "2.5",
						width: "12",
						height: "4.5",
						rx: "1.2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						vectorEffect: "non-scaling-stroke",
						x: "2",
						y: "9",
						width: "12",
						height: "4.5",
						rx: "1.2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M4.6 4.75h.01M4.6 11.25h.01M7.5 4.75h3.8M7.5 11.25h3.8"
					})
				]
			});
		}
		function IconSkill({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 1.8l1.65 3.6 3.95.48-2.92 2.7.77 3.92L8 10.55 4.55 12.5l.77-3.92L2.4 5.88l3.95-.48L8 1.8Z"
				})
			});
		}
		function IconCpu({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						vectorEffect: "non-scaling-stroke",
						x: "4.2",
						y: "4.2",
						width: "7.6",
						height: "7.6",
						rx: "1.2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						vectorEffect: "non-scaling-stroke",
						x: "6.4",
						y: "6.4",
						width: "3.2",
						height: "3.2",
						rx: "0.4"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M6 2v2.2M10 2v2.2M6 11.8V14M10 11.8V14M2 6h2.2M2 10h2.2M11.8 6H14M11.8 10H14"
					})
				]
			});
		}
		function IconChecklist({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M2.5 4.2l1.2 1.2 2-2.2M7.8 4.2h5.7M2.5 8l1.2 1.2 2-2.2M7.8 8h5.7M2.5 11.8l1.2 1.2 2-2.2M7.8 11.8h5.7"
				})
			});
		}
		function IconSearch({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "7",
					cy: "7",
					r: "4.5"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M10.3 10.3L13.5 13.5"
				})]
			});
		}
		function IconRefresh({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M13.5 3.6v2.8h-2.8M2.5 12.4V9.6h2.8"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M12.9 9.7a5.3 5.3 0 0 1-9.3 1.4M3.1 6.3a5.3 5.3 0 0 1 9.3-1.4"
				})]
			});
		}
		function IconPlus({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 3.2v9.6M3.2 8h9.6"
				})
			});
		}
		function IconEdit({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M11.3 2.4l2.3 2.3L5.4 12.9l-3 .7.7-3 8.2-8.2Z"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M9.7 4l2.3 2.3"
				})]
			});
		}
		function IconTrash({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M2.6 4.2h10.8M6 4.2V2.8c0-.44.36-.8.8-.8h2.4c.44 0 .8.36.8.8v1.4"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M4.2 4.2l.6 8.8c.04.56.5 1 1.06 1h4.28c.56 0 1.02-.44 1.06-1l.6-8.8"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						vectorEffect: "non-scaling-stroke",
						d: "M6.8 7.2v4M9.2 7.2v4"
					})
				]
			});
		}
		function IconPlay({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M4.4 2.9l8.5 5.1-8.5 5.1V2.9Z"
				})
			});
		}
		function IconCheck({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M3 8.4l3.3 3.3L13 4.6"
				})
			});
		}
		function IconClose({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M4 4l8 8M12 4l-8 8"
				})
			});
		}
		function IconCopy({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					vectorEffect: "non-scaling-stroke",
					x: "5.6",
					y: "5.6",
					width: "7.8",
					height: "7.8",
					rx: "1.2"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M10.4 5.6V3.8c0-.66-.54-1.2-1.2-1.2H3.8c-.66 0-1.2.54-1.2 1.2v5.4c0 .66.54 1.2 1.2 1.2h1.8"
				})]
			});
		}
		function IconCode({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M5.4 4.8L2.2 8l3.2 3.2M10.6 4.8L13.8 8l-3.2 3.2M9.2 3L6.8 13"
				})
			});
		}
		function IconLink({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M6.7 9.3a2.8 2.8 0 0 0 3.96 0l1.94-1.94a2.8 2.8 0 1 0-3.96-3.96L7.5 4.54"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M9.3 6.7a2.8 2.8 0 0 0-3.96 0L3.4 8.64a2.8 2.8 0 1 0 3.96 3.96L8.5 11.46"
				})]
			});
		}
		function IconDownload({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 2.6v7.6M5 7.4l3 3 3-3M2.8 11.8v1c0 .55.45 1 1 1h8.4c.55 0 1-.45 1-1v-1"
				})
			});
		}
		function IconUpload({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 10.4V2.8M5 5.6l3-3 3 3M2.8 11.8v1c0 .55.45 1 1 1h8.4c.55 0 1-.45 1-1v-1"
				})
			});
		}
		function IconWarning({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M7.14 2.74a1 1 0 0 1 1.72 0l5.02 8.76A1 1 0 0 1 13.02 13H2.98a1 1 0 0 1-.86-1.5l5.02-8.76Z"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 6.1v3M8 11.1h.01"
				})]
			});
		}
		function IconInfo({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "8",
					cy: "8",
					r: "5.6"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 7.5v3.4M8 5.3h.01"
				})]
			});
		}
		function IconCheckCircle({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "8",
					cy: "8",
					r: "5.6"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M5.6 8.2l1.65 1.65L10.5 6.4"
				})]
			});
		}
		function IconErrorCircle({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					vectorEffect: "non-scaling-stroke",
					cx: "8",
					cy: "8",
					r: "5.6"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M6 6l4 4M10 6l-4 4"
				})]
			});
		}
		function IconChevronDown({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M4.2 6.2L8 10l3.8-3.8"
				})
			});
		}
		function IconChevronRight({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M6.2 4.2L10 8l-3.8 3.8"
				})
			});
		}
		function IconLoading({ size = 16, strokeWidth = 1.5, className, ...rest }) {
			const classes = ["dsh-ss-icon-spin", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, {
					className: classes,
					...rest
				}),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M8 2.4a5.6 5.6 0 1 1-5.1 3.3"
				})
			});
		}
		function IconFolder({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M2.2 4.4c0-.66.54-1.2 1.2-1.2h3l1.3 1.5h4.9c.66 0 1.2.54 1.2 1.2v5.7c0 .66-.54 1.2-1.2 1.2H3.4c-.66 0-1.2-.54-1.2-1.2V4.4Z"
				})
			});
		}
		function IconExternalLink({ size = 16, strokeWidth = 1.5, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...baseSvgProps(size, strokeWidth, rest),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					vectorEffect: "non-scaling-stroke",
					d: "M9.4 2.6h4v4M13.4 2.6L7.6 8.4M12.2 9.2v3.1c0 .6-.5 1.1-1.1 1.1H3.7c-.6 0-1.1-.5-1.1-1.1V4.9c0-.6.5-1.1 1.1-1.1h3.1"
				})
			});
		}
		const iconStyles = `
@keyframes dsh-ss-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.dsh-ss-icon-spin {
  animation: dsh-ss-spin 0.9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-icon-spin {
    animation: none;
  }
}
`;
		// src/client/ui/Button.tsx
		const Button = (0, react.forwardRef)(function Button({ variant = "secondary", size = "md", icon, loading = false, iconOnly = false, disabled, type = "button", className, children, onClick, "aria-disabled": ariaDisabled, ...rest }, ref) {
			const isDisabled = Boolean(disabled || loading);
			const classes = [
				"dsh-ss-btn",
				`dsh-ss-btn--${size}`,
				`dsh-ss-btn--${variant}`,
				iconOnly ? "dsh-ss-btn--icon-only" : void 0,
				className
			].filter(Boolean).join(" ");
			const renderedIcon = loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconLoading, { size: size === "sm" ? 14 : 15 }) : icon;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				ref,
				type,
				className: classes,
				disabled: isDisabled,
				"aria-busy": loading || void 0,
				"aria-disabled": ariaDisabled ?? (isDisabled ? true : void 0),
				onClick: (event) => {
					if (isDisabled) {
						event.preventDefault();
						return;
					}
					onClick?.(event);
				},
				...rest,
				children: [renderedIcon !== void 0 && renderedIcon !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-btn-icon",
					"aria-hidden": "true",
					children: renderedIcon
				}) : null, iconOnly ? null : children]
			});
		});
		const IconButton = (0, react.forwardRef)(function IconButton({ danger = false, variant, size = "sm", icon, children, ...rest }, ref) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
				ref,
				size,
				variant: variant ?? (danger ? "danger-outline" : "ghost"),
				iconOnly: true,
				icon: icon ?? children,
				...rest
			});
		});
		const buttonStyles = `
.dsh-ss-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    box-shadow var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-btn--sm {
  height: 28px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-btn--md {
  height: 32px;
  padding: 0 14px;
  border-radius: var(--dsw-radius-md);
  font-size: 13px;
  line-height: 20px;
}

.dsh-ss-btn--icon-only {
  padding: 0;
  flex: none;
}

.dsh-ss-btn--icon-only.dsh-ss-btn--sm {
  width: 28px;
  height: 28px;
}

.dsh-ss-btn--icon-only.dsh-ss-btn--md {
  width: 32px;
  height: 32px;
}

.dsh-ss-btn--primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

@media (hover: hover) {
  .dsh-ss-btn--primary:hover:not(:disabled) {
    background: var(--dsw-alias-button-primary-hover);
  }
}

.dsh-ss-btn--secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
}

@media (hover: hover) {
  .dsh-ss-btn--secondary:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-ss-btn--secondary:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-ss-btn--ghost {
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  .dsh-ss-btn--ghost:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-btn--ghost:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}

.dsh-ss-btn--danger {
  background: var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-label-primary-foreground);
}

@media (hover: hover) {
  .dsh-ss-btn--danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 88%, var(--dsw-alias-label-primary));
  }
}

.dsh-ss-btn--danger-outline {
  background: transparent;
  color: var(--dsw-alias-state-error-primary);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dsw-alias-state-error-primary) 36%, transparent);
}

.dsh-ss-btn--danger-outline.dsh-ss-btn--icon-only {
  box-shadow: none;
}

@media (hover: hover) {
  .dsh-ss-btn--danger-outline:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
  }
}

.dsh-ss-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dsh-ss-btn:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-btn {
    transition: none;
  }
}
`;
		// src/client/ui/Switch.tsx
		/**
		* Two-state toggle styled after DSH's native Switch primitive (36×20px).
		*/
		function Switch({ checked, onChange, label, disabled = false, title, id, stopPropagation = true, className }) {
			const classes = ["dsh-ss-switch", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				id,
				type: "button",
				role: "switch",
				"aria-checked": checked,
				"aria-label": label,
				title,
				disabled,
				className: classes,
				onClick: (event) => {
					if (stopPropagation) event.stopPropagation();
					if (!disabled) onChange(!checked);
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-switch-thumb",
					"aria-hidden": "true"
				})
			});
		}
		const switchStyles = `
.dsh-ss-switch {
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}

.dsh-ss-switch:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.dsh-ss-switch:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-ss-switch-thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-switch[aria-checked='false'] .dsh-ss-switch-thumb {
  background: var(--dsw-alias-switch-thumb);
}

.dsh-ss-switch[aria-checked='true'] .dsh-ss-switch-thumb {
  transform: translateX(16px);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-switch,
  .dsh-ss-switch-thumb {
    transition: none;
  }
}
`;
		// src/client/ui/Checkbox.tsx
		const checkboxStyles = `
.dsh-ss-checkbox-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 16px;
  height: 16px;
}

.dsh-ss-checkbox {
  appearance: none;
  width: 16px;
  height: 16px;
  margin: 0;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  cursor: pointer;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-checkbox:checked,
.dsh-ss-checkbox:indeterminate {
  border-color: var(--dsw-alias-button-primary-fill);
  background: var(--dsw-alias-button-primary-fill);
}

.dsh-ss-checkbox:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dsh-ss-checkbox:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-ss-checkbox-mark,
.dsh-ss-checkbox-dash {
  position: absolute;
  inset: 0;
  margin: auto;
  pointer-events: none;
  visibility: hidden;
  color: var(--dsw-alias-label-primary-foreground);
}

.dsh-ss-checkbox-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
}

.dsh-ss-checkbox-dash {
  width: 8px;
  height: 1.5px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
}

.dsh-ss-checkbox:checked:not(:indeterminate) + .dsh-ss-checkbox-mark {
  visibility: visible;
}

.dsh-ss-checkbox:indeterminate ~ .dsh-ss-checkbox-dash {
  visibility: visible;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-checkbox {
    transition: none;
  }
}
`;
		// src/client/ui/Badge.tsx
		function StateDot({ variant = "active", className, ...rest }) {
			const classes = [
				"dsh-ss-dot",
				`dsh-ss-dot--${variant}`,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: classes,
				"aria-hidden": "true",
				...rest
			});
		}
		function Badge({ variant = "neutral", dot, className, children, ...rest }) {
			const classes = [
				"dsh-ss-badge",
				`dsh-ss-badge--${variant}`,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: classes,
				...rest,
				children: [dot !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { variant: dot }) : null, children]
			});
		}
		const badgeStyles = `
.dsh-ss-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border-radius: 999px;
  corner-shape: round;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dsh-ss-badge--neutral {
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-badge--outline {
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l4);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-badge--info {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-badge--warn {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}

.dsh-ss-badge--danger {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-badge--success {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 65%, var(--dsw-alias-label-primary));
}

.dsh-ss-dot {
  display: inline-block;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  corner-shape: round;
}

.dsh-ss-dot--active {
  background: var(--dsw-alias-state-business-primary);
  animation: dsh-ss-pulse 1.8s var(--ds-ease-in-out) infinite;
}

.dsh-ss-dot--warn {
  background: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-dot--success {
  background: var(--dsw-alias-state-success-primary);
}

.dsh-ss-dot--danger {
  background: var(--dsw-alias-state-error-primary);
}

.dsh-ss-dot--neutral {
  background: var(--dsw-alias-border-l4);
}

@keyframes dsh-ss-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-dot--active {
    animation: none;
  }
}
`;
		// src/client/ui/Tabs.tsx
		/**
		* Segmented pill-track tabs aligned with DSH's Session Manager / Cust Search
		* tab bars. Supports roving tabIndex, ArrowLeft/ArrowRight/Home/End navigation,
		* badges, status dots, and disabled items.
		*/
		function Tabs({ tabs, activeTab, onChange, ariaLabel, baseId, size = "md", fullWidth = false, className }) {
			const tabRefs = (0, react.useRef)({});
			const findNextEnabled = (startIndex, step) => {
				const count = tabs.length;
				if (count === 0) return null;
				for (let offset = 1; offset <= count; offset += 1) {
					const candidateIndex = (startIndex + step * offset + count) % count;
					const candidate = tabs[candidateIndex];
					if (candidate !== void 0 && !candidate.disabled) return candidateIndex;
				}
				return null;
			};
			const onTabKeyDown = (event, index) => {
				if (tabs.length === 0) return;
				let nextIndex = null;
				if (event.key === "ArrowRight") nextIndex = findNextEnabled(index, 1);
				else if (event.key === "ArrowLeft") nextIndex = findNextEnabled(index, -1);
				else if (event.key === "Home") nextIndex = findNextEnabled(-1, 1);
				else if (event.key === "End") nextIndex = findNextEnabled(tabs.length, -1);
				if (nextIndex === null) return;
				event.preventDefault();
				const nextTab = tabs[nextIndex];
				if (nextTab === void 0) return;
				onChange(nextTab.id);
				tabRefs.current[nextTab.id]?.focus();
			};
			const classes = [
				"dsh-ss-tabs",
				size === "sm" ? "dsh-ss-tabs--sm" : void 0,
				fullWidth ? "dsh-ss-tabs--full" : void 0,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: classes,
				role: "tablist",
				"aria-label": ariaLabel,
				children: tabs.map((tab, index) => {
					const selected = activeTab === tab.id;
					const isDisabled = Boolean(tab.disabled);
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						ref: (node) => {
							tabRefs.current[tab.id] = node;
						},
						type: "button",
						role: "tab",
						id: `${baseId}-tab-${tab.id}`,
						"aria-selected": selected,
						"aria-controls": `${baseId}-panel-${tab.id}`,
						disabled: isDisabled,
						tabIndex: selected && !isDisabled ? 0 : -1,
						className: "dsh-ss-tab",
						onClick: () => {
							if (!isDisabled) onChange(tab.id);
						},
						onKeyDown: (event) => {
							onTabKeyDown(event, index);
						},
						children: [
							tab.icon !== void 0 && tab.icon !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-tab-icon",
								"aria-hidden": "true",
								children: tab.icon
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-tab-label",
								children: tab.label
							}),
							tab.dot !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { variant: tab.dot }) : null,
							tab.badge !== void 0 && tab.badge !== null && tab.badge !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-tab-badge",
								children: tab.badge
							}) : null
						]
					}, tab.id);
				})
			});
		}
		const tabsStyles = `
.dsh-ss-tabs {
  position: relative;
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(max-content, 1fr);
  gap: 2px;
  padding: 4px;
  border-radius: var(--dsw-radius-lg);
  corner-shape: round;
  background: var(--dsw-alias-bg-module-platform);
  max-width: 100%;
  overflow-x: auto;
  align-self: flex-start;
}

.dsh-ss-tabs--full {
  display: grid;
  width: 100%;
  align-self: stretch;
}

.dsh-ss-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  corner-shape: round;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    box-shadow var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-tabs--sm {
  padding: 3px;
  border-radius: var(--dsw-radius-md);
}

.dsh-ss-tabs--sm .dsh-ss-tab {
  height: 26px;
  padding: 0 10px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-tab[aria-selected='true'] {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
}

.dsh-ss-tab:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-ss-tab:hover:not([aria-selected='true']):not(:disabled) {
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-tab:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

.dsh-ss-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-tab-label {
  display: inline-flex;
  align-items: center;
}

.dsh-ss-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  corner-shape: round;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}

.dsh-ss-tab[aria-selected='true'] .dsh-ss-tab-badge {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-tab-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.dsh-ss-tab-panel:focus-visible {
  outline: none;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-tab {
    transition: none;
  }
}
`;
		// src/client/ui/Banner.tsx
		function defaultBannerIcon(tone) {
			switch (tone) {
				case "warn": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconWarning, { size: 16 });
				case "error": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconErrorCircle, { size: 16 });
				case "success": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCheckCircle, { size: 16 });
				default: return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconInfo, { size: 16 });
			}
		}
		function Banner({ tone = "info", icon, title, description, children, actions, role, className }) {
			const computedRole = role ?? (tone === "error" ? "alert" : "status");
			const body = description ?? children;
			const hasTitle = title !== void 0 && title !== null && title !== "";
			const hasBody = body !== void 0 && body !== null && body !== "";
			const multiline = hasTitle && hasBody;
			const classes = [
				"dsh-ss-banner",
				`dsh-ss-banner--${tone}`,
				multiline ? "dsh-ss-banner--multiline" : null,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				role: computedRole,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-banner-icon",
						"aria-hidden": "true",
						children: icon ?? defaultBannerIcon(tone)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-banner-body",
						children: [hasTitle ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-ss-banner-title",
							children: title
						}) : null, hasBody ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-ss-banner-desc",
							children: body
						}) : null]
					}),
					actions !== void 0 && actions !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-banner-actions",
						children: actions
					}) : null
				]
			});
		}
		const bannerStyles = `
.dsh-ss-banner {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px 10px;
  max-width: 100%;
  padding: 10px 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-banner--multiline {
  align-items: flex-start;
}

.dsh-ss-banner-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin-top: 0;
}

.dsh-ss-banner--multiline .dsh-ss-banner-icon {
  margin-top: 2px;
}

.dsh-ss-banner-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 auto;
  min-width: 0;
}

.dsh-ss-banner-title {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-banner-desc {
  margin: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}

.dsh-ss-banner-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
  align-self: center;
}

.dsh-ss-banner--info {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, transparent);
}

.dsh-ss-banner--info .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-banner--warn {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
}

.dsh-ss-banner--warn .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-banner--warn .dsh-ss-banner-title {
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}

.dsh-ss-banner--error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  background: var(--dsw-alias-interactive-bg-hover-danger);
}

.dsh-ss-banner--error .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-banner--success {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 24%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 7%, transparent);
}

.dsh-ss-banner--success .dsh-ss-banner-icon {
  color: var(--dsw-alias-state-success-primary);
}
`;
		// src/client/ui/EmptyState.tsx
		function EmptyState({ icon, title, description, extra, action, className }) {
			const classes = ["dsh-ss-empty", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				children: [
					icon !== void 0 && icon !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-empty-icon",
						"aria-hidden": "true",
						children: icon
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-empty-title",
						children: title
					}),
					description !== void 0 && description !== null && description !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-empty-desc",
						children: description
					}) : null,
					extra !== void 0 && extra !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-empty-extra",
						children: extra
					}) : null,
					action !== void 0 && action !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-empty-action",
						children: action
					}) : null
				]
			});
		}
		const emptyStateStyles = `
.dsh-ss-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px 16px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  text-align: center;
}

.dsh-ss-empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-empty-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-empty-desc {
  margin: 0;
  max-width: 460px;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-empty-extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 4px;
  max-width: 560px;
}

.dsh-ss-empty-action {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}
`;
		// src/client/ui/ListShell.tsx
		const INTERACTIVE_TARGET_SELECTOR = "input, button, a, label, select, textarea, [role=\"button\"], [role=\"switch\"], [role=\"checkbox\"], [role=\"link\"]";
		/**
		* Returns true when a row click originated on an interactive descendant or
		* while text is selected, preventing accidental row toggles.
		*/
		function isInteractiveRowClick(event) {
			if (event.target instanceof Element && event.target.closest(INTERACTIVE_TARGET_SELECTOR) !== null) return true;
			if (typeof window !== "undefined") {
				if ((window.getSelection()?.toString() ?? "").length > 0) return true;
			}
			return false;
		}
		/**
		* Unified rounded list container with hairline 0.5px border matching
		* DSH Session Manager / Cust Search list shells.
		*/
		function ListShell({ className, children, ...rest }) {
			const classes = ["dsh-ss-list-shell", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: classes,
				...rest,
				children
			});
		}
		/**
		* 32px list header band using `--dsw-alias-bg-layer-1`.
		*/
		function ListHeader({ leading, trailing, className, children, ...rest }) {
			const classes = ["dsh-ss-list-header", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: classes,
				...rest,
				children: leading !== void 0 || trailing !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-list-header-main",
					children: leading ?? children
				}), trailing !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-list-header-end",
					children: trailing
				}) : null] }) : children
			});
		}
		/**
		* Standard hairline-divided list row with left/right layout and secondary slot.
		* Accepts either structured slots (`leading`, `title`, `meta`, `secondary`,
		* `actions`) or arbitrary `children`.
		*/
		function ListRow({ leading, title, badge, meta, secondary, actions, footer, selected = false, disabled = false, muted = false, interactive, onToggle, onClick, className, children, ...rest }) {
			const isInteractive = interactive ?? (onToggle !== void 0 || onClick !== void 0);
			const hasSlots = leading !== void 0 || title !== void 0 || badge !== void 0 || meta !== void 0 || secondary !== void 0 || actions !== void 0;
			const hasFooter = footer !== void 0 && footer !== null;
			const classes = [
				"dsh-ss-list-row",
				isInteractive && !disabled ? "dsh-ss-list-row--interactive" : void 0,
				muted ? "dsh-ss-list-row--muted" : void 0,
				hasFooter ? "dsh-ss-list-row--with-footer" : void 0,
				className
			].filter(Boolean).join(" ");
			const slotContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				leading !== void 0 && leading !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-list-row-leading",
					children: leading
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-list-row-main",
					children: [
						title !== void 0 || badge !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-list-row-title-line",
							children: [title !== void 0 && title !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-list-row-title",
								children: title
							}) : null, badge]
						}) : null,
						meta !== void 0 && meta !== null && meta !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-ss-list-row-meta",
							children: meta
						}) : null,
						secondary !== void 0 && secondary !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-ss-list-row-secondary",
							children: secondary
						}) : null,
						children
					]
				}),
				actions !== void 0 && actions !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-list-row-actions",
					children: actions
				}) : null
			] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: classes,
				"data-selected": selected ? "true" : void 0,
				"data-disabled": disabled ? "true" : void 0,
				onClick: (event) => {
					onClick?.(event);
					if (disabled || onToggle === void 0) return;
					if (isInteractiveRowClick(event)) return;
					onToggle();
				},
				...rest,
				children: hasSlots ? hasFooter ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-list-row-top",
					children: slotContent
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-list-row-footer",
					children: footer
				})] }) : slotContent : children
			});
		}
		const listShellStyles = `
.dsh-ss-list-shell {
  width: 100%;
  min-width: 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  padding: 0 14px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-list-header-main {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1 1 auto;
}

.dsh-ss-list-header-end {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
  white-space: nowrap;
}

.dsh-ss-list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 10px 14px;
  min-width: 0;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-list-row--with-footer {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

.dsh-ss-list-row-top {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-list-row-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  align-self: stretch;
  min-width: 0;
}

.dsh-ss-list-row + .dsh-ss-list-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-list-row--interactive {
  cursor: pointer;
}

.dsh-ss-list-row[data-selected='true'] {
  background: var(--dsw-alias-bg-multi-select);
}

.dsh-ss-list-row[data-disabled='true'] {
  opacity: 0.55;
  cursor: default;
}

.dsh-ss-list-row--muted .dsh-ss-list-row-title {
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  .dsh-ss-list-row--interactive:not([data-selected='true']):hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.dsh-ss-list-row-leading {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-list-row-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 0%;
  min-width: 0;
}

.dsh-ss-list-row-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-list-row-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-ss-list-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  min-width: 0;
}

.dsh-ss-list-row-secondary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  min-width: 0;
}

.dsh-ss-list-row-actions {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex: none;
  white-space: nowrap;
}

@container session-settings (max-width: 560px) {
  .dsh-ss-list-row {
    flex-wrap: wrap;
    padding: 10px 12px;
  }
  .dsh-ss-list-row-top {
    flex-wrap: wrap;
  }
  .dsh-ss-list-row-actions {
    flex: 1 0 100%;
    justify-content: flex-end;
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-list-row {
    transition: none;
  }
}
`;
		// src/client/ui/Modal.tsx
		const MODAL_SIZE_WIDTHS = {
			sm: 480,
			md: 600,
			lg: 760,
			xl: 920
		};
		const FOCUSABLE_SELECTOR = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
		/**
		* Module-level stack of currently mounted, open modal instance IDs.
		* Ensures Escape and focus trapping only act on the topmost open modal when
		* multiple dialogs are stacked (e.g., ConfirmDialog over a form modal).
		*/
		const modalStack = [];
		const handledKeyEvents = /* @__PURE__ */ new WeakSet();
		function pushModalStack(id) {
			const existing = modalStack.indexOf(id);
			if (existing !== -1) modalStack.splice(existing, 1);
			modalStack.push(id);
		}
		function removeModalStack(id) {
			const existing = modalStack.indexOf(id);
			if (existing !== -1) modalStack.splice(existing, 1);
		}
		function isTopModal(id) {
			return modalStack.length > 0 && modalStack[modalStack.length - 1] === id;
		}
		function getFocusableElements(root) {
			return Array.from(root.querySelectorAll(FOCUSABLE_SELECTOR)).filter((el) => el.closest("[hidden]") === null && el.getAttribute("aria-hidden") !== "true");
		}
		function Modal({ open, onClose, title, titleIcon, headerExtra, closeLabel, size = "sm", maxWidth, children, footer, zIndex = Z_INDEX.MODAL, dismissible = true, initialFocusRef, flushBody = false, className, bodyClassName }) {
			const instanceId = (0, react.useId)();
			const titleId = (0, react.useId)();
			const dialogRef = (0, react.useRef)(null);
			const previousFocusRef = (0, react.useRef)(null);
			const wasOpenRef = (0, react.useRef)(false);
			const onCloseRef = (0, react.useRef)(onClose);
			onCloseRef.current = onClose;
			const dismissibleRef = (0, react.useRef)(dismissible);
			dismissibleRef.current = dismissible;
			const openRef = (0, react.useRef)(open);
			openRef.current = open;
			const Portal = useDocumentPortalComponent();
			const handleDocumentKeyDown = (0, react.useRef)((event) => {
				if (!openRef.current || !isTopModal(instanceId)) return;
				if (handledKeyEvents.has(event)) return;
				handledKeyEvents.add(event);
				if (event.key === "Escape") {
					if (dismissibleRef.current) {
						event.preventDefault();
						event.stopPropagation();
						onCloseRef.current();
					}
					return;
				}
				if (event.key !== "Tab") return;
				const root = dialogRef.current;
				if (root === null) return;
				const focusable = getFocusableElements(root);
				if (focusable.length === 0) {
					event.preventDefault();
					root.focus();
					return;
				}
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (first === void 0 || last === void 0) return;
				const active = document.activeElement;
				if (event.shiftKey) {
					if (active === first || active === root || active === null || !root.contains(active)) {
						event.preventDefault();
						last.focus();
					}
				} else if (active === last || active === null || !root.contains(active)) {
					event.preventDefault();
					first.focus();
				}
			}).current;
			(0, react.useLayoutEffect)(() => {
				if (open && !wasOpenRef.current) {
					pushModalStack(instanceId);
					previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
					wasOpenRef.current = true;
					const preferred = initialFocusRef?.current;
					if (preferred && preferred.isConnected) preferred.focus();
					else if (dialogRef.current) {
						const focusable = getFocusableElements(dialogRef.current);
						if (focusable[0]) focusable[0].focus();
						else dialogRef.current.focus();
					}
					return;
				}
				if (!open && wasOpenRef.current) {
					removeModalStack(instanceId);
					wasOpenRef.current = false;
					const prev = previousFocusRef.current;
					previousFocusRef.current = null;
					if (prev && prev.isConnected) prev.focus();
				}
			}, [
				open,
				instanceId,
				initialFocusRef
			]);
			(0, react.useEffect)(() => {
				return () => {
					removeModalStack(instanceId);
					if (wasOpenRef.current) {
						wasOpenRef.current = false;
						const prev = previousFocusRef.current;
						previousFocusRef.current = null;
						if (prev && prev.isConnected) prev.focus();
					}
				};
			}, [instanceId]);
			if (!open) return null;
			const resolvedWidth = maxWidth ?? MODAL_SIZE_WIDTHS[size];
			const dialogClasses = [
				"dsh-ss-modal-dialog",
				`dsh-ss-modal-dialog--${size}`,
				flushBody ? "dsh-ss-modal-dialog--flush" : void 0,
				className
			].filter(Boolean).join(" ");
			const bodyClasses = [
				"dsh-ss-modal-body",
				flushBody ? "dsh-ss-modal-body--flush" : void 0,
				bodyClassName
			].filter(Boolean).join(" ");
			const hasHeader = title !== void 0 || titleIcon !== void 0 || headerExtra !== void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Portal, {
				onKeyDown: handleDocumentKeyDown,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-modal-root",
					role: "presentation",
					style: zIndex !== Z_INDEX.MODAL ? { zIndex } : void 0,
					onKeyDown: (event) => {
						handleDocumentKeyDown(event.nativeEvent);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-modal-mask",
						"aria-hidden": "true",
						onClick: () => {
							if (dismissible && isTopModal(instanceId)) onClose();
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						ref: dialogRef,
						tabIndex: -1,
						className: dialogClasses,
						role: "dialog",
						"aria-modal": "true",
						"aria-labelledby": title !== void 0 ? titleId : void 0,
						style: { width: `min(${resolvedWidth}px, 100%)` },
						children: [
							hasHeader ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-modal-header",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("h2", {
									className: "dsh-ss-modal-title",
									id: titleId,
									children: [titleIcon !== void 0 && titleIcon !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-modal-title-icon",
										"aria-hidden": "true",
										children: titleIcon
									}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-modal-title-text",
										children: title
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-ss-modal-header-actions",
									children: [headerExtra, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
										"aria-label": closeLabel,
										disabled: !dismissible,
										onClick: () => {
											if (dismissible) onClose();
										},
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClose, { size: 16 })
									})]
								})]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: bodyClasses,
								children
							}),
							footer !== void 0 && footer !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-ss-modal-footer",
								children: footer
							}) : null
						]
					})]
				})
			});
		}
		const modalStyles = `
.dsh-ss-modal-root [hidden] {
  display: none !important;
}

.dsh-ss-modal-root,
.dsh-ss-modal-root *,
.dsh-ss-modal-root *::before,
.dsh-ss-modal-root *::after {
  box-sizing: border-box;
}

.dsh-ss-modal-root {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
  font-family: var(--dsw-font-family, inherit);
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-modal-mask {
  position: absolute;
  inset: 0;
  backdrop-filter: var(--dsw-mask-blur);
}

.dsh-ss-modal-mask::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--dsw-alias-bg-mask-1);
  animation: dsh-ss-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
}

.dsh-ss-modal-dialog {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: min(480px, 100%);
  max-height: calc(100dvh - 48px);
  padding: 0 0 20px;
  overflow: hidden;
  border: 0;
  border-radius: var(--dsw-radius-panel);
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-prominent);
  animation: dsh-ss-modal-enter var(--ds-transition-duration) var(--ds-ease-in-out);
  font-family: var(--dsw-font-family, inherit);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-modal-dialog--flush {
  gap: 0;
  padding: 0;
}

@keyframes dsh-ss-modal-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}

.dsh-ss-modal-dialog:focus-visible {
  outline: none;
}

.dsh-ss-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex: none;
  padding: 20px 24px 0;
}

.dsh-ss-modal-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-modal-title-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-ss-modal-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-modal-header-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 0;
  padding: 0 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-modal-body--flush {
  gap: 0;
  padding: 0;
  overflow: hidden;
}

.dsh-ss-modal-desc {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
  padding: 0 24px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-modal-mask::after,
  .dsh-ss-modal-dialog {
    animation: none;
  }
}
`;
		// src/client/ui/ConfirmDialog.tsx
		/**
		* Clean, countdown-free confirmation dialog built on {@link Modal}.
		* Initial focus lands on Cancel so accidental Enter/Space cannot trigger
		* destructive actions.
		*/
		function ConfirmDialog({ open, variant = "danger", title, description, details, note, children, cancelLabel, confirmLabel, closeLabel, loading = false, onCancel, onConfirm, maxWidth = 480, zIndex }) {
			const cancelButtonRef = (0, react.useRef)(null);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Modal, {
				open,
				onClose: onCancel,
				title,
				titleIcon: variant === "danger" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-confirm-icon--danger",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconWarning, { size: 16 })
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-confirm-icon--primary",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconInfo, { size: 16 })
				}),
				closeLabel,
				dismissible: !loading,
				initialFocusRef: cancelButtonRef,
				maxWidth,
				zIndex,
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					ref: cancelButtonRef,
					variant: "secondary",
					size: "md",
					disabled: loading,
					onClick: onCancel,
					children: cancelLabel
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: variant === "danger" ? "danger" : "primary",
					size: "md",
					loading,
					onClick: onConfirm,
					children: confirmLabel
				})] }),
				children: [
					description !== void 0 && description !== null && description !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-modal-desc",
						children: description
					}) : null,
					details !== void 0 && details.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						className: "dsh-ss-confirm-list",
						children: details.map((item, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
							className: "dsh-ss-confirm-item",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-confirm-label",
								children: item.label
							}), item.value !== void 0 && item.value !== null && item.value !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-confirm-value",
								children: item.value
							}) : null]
						}, idx))
					}) : null,
					note !== void 0 && note !== null && note !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-confirm-note",
						children: note
					}) : null,
					children
				]
			});
		}
		const confirmDialogStyles = `
.dsh-ss-confirm-icon--danger {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-confirm-icon--primary {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-state-business-primary);
}

.dsh-ss-confirm-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}

.dsh-ss-confirm-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  font-size: 13px;
  line-height: 20px;
}

.dsh-ss-confirm-item + .dsh-ss-confirm-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-confirm-label {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-confirm-value {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}

.dsh-ss-confirm-note {
  margin: 0;
  padding: 8px 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent);
  border-radius: var(--dsw-radius-md);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 8%, transparent);
  font-size: 12px;
  line-height: 18px;
  color: color-mix(in srgb, var(--dsw-alias-state-warn-label) 45%, var(--dsw-alias-label-primary));
}
`;
		// src/client/ui/FormControls.tsx
		const Input = (0, react.forwardRef)(function Input({ size = "md", invalid = false, mono = false, className, ...rest }, ref) {
			const classes = [
				"dsh-ss-input",
				size === "sm" ? "dsh-ss-input--sm" : void 0,
				invalid ? "dsh-ss-input--invalid" : void 0,
				mono ? "dsh-ss-mono" : void 0,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				ref,
				className: classes,
				"aria-invalid": invalid || void 0,
				...rest
			});
		});
		const Textarea = (0, react.forwardRef)(function Textarea({ invalid = false, mono = false, className, ...rest }, ref) {
			const classes = [
				"dsh-ss-textarea",
				invalid ? "dsh-ss-input--invalid" : void 0,
				mono ? "dsh-ss-mono" : void 0,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
				ref,
				className: classes,
				"aria-invalid": invalid || void 0,
				...rest
			});
		});
		const Select = (0, react.forwardRef)(function Select({ size = "md", invalid = false, wrapperClassName, className, children, ...rest }, ref) {
			const wrapperClasses = [
				"dsh-ss-select-wrap",
				size === "sm" ? "dsh-ss-select-wrap--sm" : void 0,
				wrapperClassName
			].filter(Boolean).join(" ");
			const selectClasses = [
				"dsh-ss-select",
				size === "sm" ? "dsh-ss-select--sm" : void 0,
				invalid ? "dsh-ss-input--invalid" : void 0,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: wrapperClasses,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
					ref,
					className: selectClasses,
					"aria-invalid": invalid || void 0,
					...rest,
					children
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-select-chevron",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronDown, { size: 14 })
				})]
			});
		});
		const SearchInput = (0, react.forwardRef)(function SearchInput({ value, onChange, clearLabel, size = "md", onClear, onSubmit, wrapperClassName, className, disabled, onKeyDown, ...rest }, ref) {
			const localRef = (0, react.useRef)(null);
			const setRefs = (node) => {
				localRef.current = node;
				if (typeof ref === "function") ref(node);
				else if (ref !== null) ref.current = node;
			};
			const handleKeyDown = (event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented) return;
				if (event.key === "Escape") {
					event.preventDefault();
					if (value.length > 0) {
						onChange("");
						onClear?.();
					} else localRef.current?.blur();
				} else if (event.key === "Enter" && onSubmit) {
					event.preventDefault();
					onSubmit();
				}
			};
			const wrapperClasses = [
				"dsh-ss-search-box",
				`dsh-ss-search-box--${size}`,
				wrapperClassName
			].filter(Boolean).join(" ");
			const inputClasses = [
				"dsh-ss-input",
				"dsh-ss-search-input",
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: wrapperClasses,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-search-icon",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, { size: size === "sm" ? 14 : 16 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						ref: setRefs,
						type: "text",
						className: inputClasses,
						value,
						disabled,
						onChange: (event) => {
							onChange(event.target.value);
						},
						onKeyDown: handleKeyDown,
						...rest
					}),
					value.length > 0 && !disabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dsh-ss-search-clear",
						"aria-label": clearLabel,
						onClick: () => {
							onChange("");
							onClear?.();
							localRef.current?.focus();
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClose, {
							size: 12,
							strokeWidth: 1.5
						})
					}) : null
				]
			});
		});
		function Field({ label, htmlFor, required = false, extra, hint, error, full = false, children, className }) {
			const classes = [
				"dsh-ss-field",
				full ? "dsh-ss-field--full" : void 0,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				children: [
					label !== void 0 || extra !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-field-head",
						children: [label !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "dsh-ss-field-label",
							htmlFor,
							children: [label, required ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-field-required",
								"aria-hidden": "true",
								children: "*"
							}) : null]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}), extra]
					}) : null,
					children,
					error !== void 0 && error !== null && error !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-field-error",
						role: "alert",
						children: error
					}) : hint !== void 0 && hint !== null && hint !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-field-hint",
						children: hint
					}) : null
				]
			});
		}
		function KeyValueEditor({ entries, onChange, keyPlaceholder = "Key", valuePlaceholder = "Value", addLabel = "Add", deleteLabel = "Remove", disabled = false, className }) {
			const classes = ["dsh-ss-kv-list", className].filter(Boolean).join(" ");
			const handleKeyChange = (index, nextKey) => {
				const current = entries[index];
				if (current === void 0) return;
				const next = entries.slice();
				next[index] = {
					...current,
					key: nextKey
				};
				onChange(next);
			};
			const handleValueChange = (index, nextValue) => {
				const current = entries[index];
				if (current === void 0) return;
				const next = entries.slice();
				next[index] = {
					...current,
					value: nextValue
				};
				onChange(next);
			};
			const handleDelete = (index) => {
				onChange(entries.filter((_, idx) => idx !== index));
			};
			const handleAdd = () => {
				onChange([...entries, {
					key: "",
					value: ""
				}]);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				children: [entries.map((entry, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-kv-row",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
							size: "sm",
							mono: true,
							disabled,
							placeholder: keyPlaceholder,
							"aria-label": keyPlaceholder,
							value: entry.key,
							onChange: (event) => {
								handleKeyChange(idx, event.target.value);
							}
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
							size: "sm",
							mono: true,
							disabled,
							placeholder: valuePlaceholder,
							"aria-label": valuePlaceholder,
							value: entry.value,
							onChange: (event) => {
								handleValueChange(idx, event.target.value);
							}
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
							size: "sm",
							danger: true,
							disabled,
							"aria-label": deleteLabel,
							title: deleteLabel,
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClose, { size: 14 }),
							onClick: () => {
								handleDelete(idx);
							}
						})
					]
				}, idx)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-kv-actions",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "secondary",
						disabled,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 14 }),
						onClick: handleAdd,
						children: addLabel
					})
				})]
			});
		}
		// src/client/ui/LayoutShell.tsx
		/**
		* Compact page header strip with `·`-separated tabular-nums metrics on the
		* left and optional action buttons on the right.
		*/
		function SummaryStrip({ items, actions, ariaLabel, className }) {
			const classes = ["dsh-ss-summary-bar", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				"aria-label": ariaLabel,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-summary-strip",
					children: items.map((item, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [idx > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-summary-sep",
						"aria-hidden": "true",
						children: "·"
					}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dsh-ss-summary-item",
						children: [item.label !== void 0 && item.label !== null && item.label !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.label }) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: item.value })]
					})] }, idx))
				}), actions !== void 0 && actions !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-summary-actions",
					children: actions
				}) : null]
			});
		}
		/**
		* Section heading row (14px / 20px / 500) with optional description and
		* right-aligned actions.
		*/
		function SectionHeader({ title, titleId, description, actions, className }) {
			const classes = ["dsh-ss-section-head", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-section-heading",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						className: "dsh-ss-section-title",
						id: titleId,
						children: title
					}), description !== void 0 && description !== null && description !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-section-desc",
						children: description
					}) : null]
				}), actions !== void 0 && actions !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-section-actions",
					children: actions
				}) : null]
			});
		}
		/**
		* Inline unsaved-changes strip rendered only while dirty.
		*/
		function ChangeBar({ visible, regionLabel, summaryText, hasWarning = false, actions, className }) {
			if (!visible) return null;
			const classes = ["dsh-ss-change-bar", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classes,
				role: "region",
				"aria-label": regionLabel,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-change-left",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { variant: hasWarning ? "danger" : "warn" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-change-text",
						children: summaryText
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-change-actions",
					children: actions
				})]
			});
		}
		function SkeletonList({ rows = 4, ariaLabel, className }) {
			const classes = ["dsh-ss-list-shell", className].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: classes,
				"aria-busy": "true",
				"aria-label": ariaLabel,
				children: Array.from({ length: Math.max(1, rows) }, (_, index) => {
					const short = index % 2 === 1;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-skeleton-row",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dsh-ss-skeleton-fill dsh-ss-sk-icon" }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-sk-main",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-ss-sk-line",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: short ? "dsh-ss-skeleton-fill dsh-ss-sk-title dsh-ss-sk-title--short" : "dsh-ss-skeleton-fill dsh-ss-sk-title" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dsh-ss-skeleton-fill dsh-ss-sk-badge" })]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dsh-ss-skeleton-fill dsh-ss-sk-meta" })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dsh-ss-skeleton-fill dsh-ss-sk-action" })
						]
					}, index);
				})
			});
		}
		/**
		* Root layout wrapper distinguishing `embedded` (plugin settings tab),
		* `conversation-view` (full-height view with the composer seat and its
		* adjacent status bars hidden via DSH 0.4.0 official `data-*` attributes),
		* and `modal` (full-height content inside a flush Modal).
		*/
		function PageShell({ mode = "embedded", ariaLabel, className, style, rootRef, children }) {
			const classes = [
				"dsh-ss-root",
				`dsh-ss-page--${mode}`,
				className
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: rootRef,
				className: classes,
				"aria-label": ariaLabel,
				style,
				children
			});
		}
		// src/client/ui/clipboard.ts
		/**
		* Writes text to the clipboard using the async Clipboard API when available,
		* falling back to a transient off-screen textarea for restricted contexts.
		*/
		async function copyText(text) {
			if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) try {
				await navigator.clipboard.writeText(text);
				return true;
			} catch {}
			if (typeof document === "undefined") return false;
			try {
				const textarea = document.createElement("textarea");
				textarea.value = text;
				textarea.setAttribute("readonly", "");
				textarea.style.position = "fixed";
				textarea.style.top = "-9999px";
				textarea.style.left = "-9999px";
				textarea.style.opacity = "0";
				document.body.appendChild(textarea);
				textarea.select();
				const ok = typeof document.execCommand === "function" && document.execCommand("copy");
				document.body.removeChild(textarea);
				return ok;
			} catch {
				return false;
			}
		}
		/**
		* Clipboard copy helper with a timed `copiedKey` indicator.
		* Clears its timer on unmount so closed panels never update dead state.
		*/
		function useCopyFeedback(timeoutMs = 2e3) {
			const [copiedKey, setCopiedKey] = (0, react.useState)();
			const timerRef = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => () => {
				if (timerRef.current !== void 0) clearTimeout(timerRef.current);
			}, []);
			const reset = (0, react.useCallback)(() => {
				if (timerRef.current !== void 0) {
					clearTimeout(timerRef.current);
					timerRef.current = void 0;
				}
				setCopiedKey(void 0);
			}, []);
			return {
				copiedKey,
				copy: (0, react.useCallback)(async (text, key = "default") => {
					if (!await copyText(text)) return false;
					setCopiedKey(key);
					if (timerRef.current !== void 0) clearTimeout(timerRef.current);
					timerRef.current = setTimeout(() => {
						timerRef.current = void 0;
						setCopiedKey(void 0);
					}, timeoutMs);
					return true;
				}, [timeoutMs]),
				reset
			};
		}
		/**
		* Aggregated stylesheet for all `src/client/ui/` primitives.
		* Every selector is scoped under `.dsh-ss-*` and built solely on host
		* `--dsw-*` / `--ds-*` / `--dsh-*` tokens.
		*/
		const UI_KIT_CSS = [
			`
.dsh-ss-root [hidden],
.dsh-ss-modal-root [hidden] {
  display: none !important;
}

.dsh-ss-root,
.dsh-ss-root *,
.dsh-ss-root *::before,
.dsh-ss-root *::after,
.dsh-ss-modal-root,
.dsh-ss-modal-root *,
.dsh-ss-modal-root *::before,
.dsh-ss-modal-root *::after {
  box-sizing: border-box;
}

.dsh-ss-root {
  container-type: inline-size;
  container-name: session-settings;
  font-family: var(--dsw-font-family, inherit);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-num {
  font-variant-numeric: tabular-nums;
}

.dsh-ss-mono {
  font-family: var(--ds-font-family-code);
}

.dsh-ss-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
`,
			iconStyles,
			buttonStyles,
			switchStyles,
			checkboxStyles,
			tabsStyles,
			badgeStyles,
			bannerStyles,
			emptyStateStyles,
			listShellStyles,
			`
.dsh-ss-input,
.dsh-ss-textarea,
.dsh-ss-select {
  width: 100%;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  outline: none;
  transition: border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-input {
  height: 32px;
  padding: 0 12px;
}

.dsh-ss-input--sm {
  height: 28px;
  padding: 0 8px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-textarea {
  min-height: 80px;
  padding: 8px 12px;
  resize: vertical;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.dsh-ss-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  min-width: 0;
}

.dsh-ss-select {
  appearance: none;
  height: 32px;
  padding: 0 28px 0 10px;
  cursor: pointer;
}

.dsh-ss-select--sm {
  height: 28px;
  padding: 0 26px 0 8px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-select-chevron {
  position: absolute;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}

.dsh-ss-input::placeholder,
.dsh-ss-textarea::placeholder {
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-input:focus-visible,
.dsh-ss-textarea:focus-visible,
.dsh-ss-select:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 0px;
}

.dsh-ss-input:disabled,
.dsh-ss-textarea:disabled,
.dsh-ss-select:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dsh-ss-input--invalid {
  border-color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-search-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 1 1 240px;
  min-width: 0;
}

.dsh-ss-search-icon {
  position: absolute;
  left: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}

.dsh-ss-search-input {
  padding-left: 34px;
  padding-right: 32px;
}

.dsh-ss-search-box--sm .dsh-ss-search-input {
  height: 28px;
  padding-left: 30px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-search-box--md .dsh-ss-search-input {
  height: 32px;
}

.dsh-ss-search-box--lg .dsh-ss-search-input {
  height: 38px;
  padding-left: 36px;
  border-radius: var(--dsw-radius-lg);
  font-size: 14px;
  line-height: 20px;
}

.dsh-ss-search-clear {
  position: absolute;
  right: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-ss-search-clear:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-search-clear:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-ss-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-ss-field--full {
  grid-column: 1 / -1;
}

.dsh-ss-field-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 8px;
}

.dsh-ss-field-label {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-field-required {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-field-error {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-kv-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-kv-actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

@container session-settings (max-width: 500px) {
  .dsh-ss-search-box {
    width: 100%;
    flex-basis: auto;
  }
  .dsh-ss-kv-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}

@media (pointer: coarse) {
  .dsh-ss-input,
  .dsh-ss-textarea,
  .dsh-ss-select {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-input,
  .dsh-ss-textarea,
  .dsh-ss-select,
  .dsh-ss-search-clear {
    transition: none;
  }
}
`,
			`
.dsh-ss-page--embedded {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  min-width: 0;
  background: transparent;
}

/* Hide the composer seat (input bar + dock/status bars above it) while
   session settings owns conversation.view, so the view fills 100% height. */
[data-conversation-content] [data-conversation-scroll]:has(.dsh-ss-page--conversation-view) {
  overflow: hidden;
  margin-right: 0;
  scrollbar-gutter: auto;
}

[data-conversation-content] [data-conversation-scroll]:has(.dsh-ss-page--conversation-view) > [data-composer-seat] {
  display: none;
}

[data-conversation-content] [data-conversation-scroll]:has(.dsh-ss-page--conversation-view) :not([data-slot]):has(> [data-slot='conversation.view'] .dsh-ss-page--conversation-view) {
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.dsh-ss-page--conversation-view {
  isolation: isolate;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-page--modal {
  display: flex;
  flex-direction: column;
  flex: 1 1 0%;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-ss-summary-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}

.dsh-ss-summary-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-summary-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-ss-summary-item strong {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
}

.dsh-ss-summary-sep {
  color: var(--dsw-alias-border-l4);
  user-select: none;
}

.dsh-ss-summary-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px 16px;
}

.dsh-ss-section-heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 240px;
  min-width: 0;
}

.dsh-ss-section-title {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-section-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-section-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-change-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-height: 40px;
  padding: 6px 12px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-ss-change-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 200px;
  min-width: 0;
}

.dsh-ss-change-text {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-change-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-skeleton-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 10px 14px;
}

.dsh-ss-skeleton-row + .dsh-ss-skeleton-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-skeleton-fill {
  display: block;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-skeleton);
  animation: dsh-ss-skeleton-pulse 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;
}

@keyframes dsh-ss-skeleton-pulse {
  0% { opacity: 1; }
  40% { opacity: 0.55; }
  80%, 100% { opacity: 1; }
}

.dsh-ss-sk-icon { width: 28px; height: 28px; border-radius: var(--dsw-radius-sm); flex: none; }
.dsh-ss-sk-main { display: flex; flex-direction: column; gap: 6px; flex: 1 1 auto; min-width: 0; }
.dsh-ss-sk-line { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-ss-sk-title { width: 42%; height: 14px; }
.dsh-ss-sk-title--short { width: 28%; }
.dsh-ss-sk-badge { width: 48px; height: 18px; border-radius: 999px; corner-shape: round; flex: none; }
.dsh-ss-sk-meta { width: 160px; max-width: 75%; height: 12px; }
.dsh-ss-sk-action { width: 44px; height: 20px; border-radius: 999px; corner-shape: round; flex: none; }

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-skeleton-fill {
    animation: none;
  }
}
`,
			modalStyles,
			confirmDialogStyles
		].join("\n");
		/**
		* Helper to concatenate `UI_KIT_CSS` with feature-level `.dsh-ss-*` CSS blocks.
		*/
		function composeStyles(...extraStyles) {
			return [UI_KIT_CSS, ...extraStyles].filter(Boolean).join("\n");
		}
		// src/client/utils/sessionScope.ts
		/**
		* Identity resolution for the page a Session-settings surface is rendering.
		*
		* "Current session" is the row the main view retains (`retainedBy.mainView`),
		* which is exactly how the official `dsh-client-ui-session` picks it. A
		* session belongs to a workspace ONLY through `workspace.sessionIds`: cwd
		* matching and recency guesses were removed because several workspaces can
		* share one folder and a session with no membership belongs to no workspace.
		*/
		/** The row the main view currently retains. */
		function resolveMainSessionId(sessions) {
			const byId = sessions?.byId;
			if (!byId) return void 0;
			const orderedIds = Array.isArray(sessions?.ids) ? [...sessions.ids, ...Object.keys(byId)] : Object.keys(byId);
			const seen = /* @__PURE__ */ new Set();
			for (const id of orderedIds) {
				if (seen.has(id)) continue;
				seen.add(id);
				if ((byId[id]?.retainedBy?.mainView ?? 0) > 0) return id;
			}
		}
		/**
		* Resolve the workspace a Session-settings page belongs to.
		*
		* Priority: an explicitly named workspace, then an explicitly named session's
		* `sessionIds` membership, then (only when no `sessionId` prop was given) the
		* main-view session's `sessionIds` membership.
		*
		* There is deliberately NO cwd match, no "first workspace" pick, and no
		* "most recently active workspace" fallback. A session that belongs to no
		* workspace yields `undefined` so the UI can say so honestly instead of
		* silently editing an arbitrary workspace.
		*
		* @returns the owning workspace, or `undefined` when none can be established.
		*/
		function resolvePageWorkspace({ workspaces, sessionId, workspaceId, sessions }) {
			const items = workspaces?.items;
			if (!Array.isArray(items) || items.length === 0) return void 0;
			const byWorkspaceId = (id) => id ? items.find((w) => w?.workspaceId === id) : void 0;
			const bySession = (id) => {
				if (!id) return void 0;
				return items.find((w) => Array.isArray(w?.sessionIds) && w.sessionIds.includes(id));
			};
			const explicitWorkspace = byWorkspaceId(workspaceId);
			if (explicitWorkspace) return explicitWorkspace;
			if (sessionId) return bySession(sessionId);
			return bySession(resolveMainSessionId(sessions));
		}
		// src/client/utils/mcpPrimitives.ts
		/**
		* Normalize one discovery response into the lists the panels render.
		*
		* @param data - a raw probe, cache, or list response.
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
		/** Localized label for a truncated entry (exported for panel badges). */
		function truncatedLabel(t) {
			return t("mcpServers.primitives.truncated");
		}
		/**
		* Render a resource's contents as display text.
		*
		* @param contents - entries from a resource read.
		* @param t - translator for truncation, binary, and empty-content labels.
		* @returns one labelled block per entry, joined by blank lines.
		*/
		function renderResourceContents(contents, t) {
			if (contents.length === 0) return "";
			return contents.map((entry) => {
				return `${[entry.uri, entry.mimeType].filter(Boolean).join("  ")}\n${typeof entry.text === "string" ? entry.text : typeof entry.blobBytes === "number" ? t("mcpServers.primitives.binaryResource", { bytes: entry.blobBytes }) : t("mcpServers.primitives.noContent")}${entry.truncated ? `\n… (${truncatedLabel(t)})` : ""}`;
			}).join("\n\n");
		}
		/**
		* Describe one prompt content block for display.
		*
		* @param block - a prompt block from a prompt fetch.
		* @param t - translator for truncation and unsupported-type labels.
		*/
		function describePromptBlock(block, t) {
			if (block.type === "text") {
				const text = block.text ?? "";
				return block.truncated ? `${text}\n… (${truncatedLabel(t)})` : text;
			}
			const base = block.description || t("mcpServers.primitives.unsupportedBlockType", { type: block.type });
			return block.mimeType ? `${base} (${block.mimeType})` : base;
		}
		/**
		* Flatten prompt messages into one plain-text transcript.
		*
		* @param messages - role-tagged messages from a prompt fetch.
		* @param t - translator for block fallback labels.
		* @returns the transcript, or an empty string when there is nothing to show.
		*/
		function renderPromptMessages(messages, t) {
			if (messages.length === 0) return "";
			return messages.map((message) => {
				return `## ${message.role === "assistant" ? "assistant" : "user"}\n${message.blocks.map((block) => describePromptBlock(block, t)).join("\n")}`;
			}).join("\n\n");
		}
		/**
		* Whether a template can be acted on right now.
		*/
		function isTemplateReady(template, values) {
			return missingTemplateVariables(template.variableNames, values).length === 0;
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
		* `tools` is read from `toolDetails` (detail rows). Tool counts travel in the
		* dedicated numeric fields `toolCount` / `disabledToolCount`; `tools` on a
		* config record is a `string[]` of enabled/known names and is never treated
		* as a number.
		*
		* @param payload - a raw probe or cache response.
		* @returns the normalized discovery; absent fields become empty arrays.
		*/
		function discoveryFromResponse(payload) {
			const data = payload ?? {};
			const tools = Array.isArray(data.toolDetails) ? data.toolDetails : [];
			const toolCount = typeof data.toolCount === "number" ? data.toolCount : tools.length;
			return {
				tools,
				lists: listsFromResponse(data),
				toolCount,
				...typeof data.disabledToolCount === "number" ? { disabledToolCount: data.disabledToolCount } : {},
				...data.serverInfo ? { serverInfo: data.serverInfo } : {},
				...data.detectedTransport ? { detectedTransport: data.detectedTransport } : {}
			};
		}
		/**
		* Project any server record or list row into a clean `McpServerView` with
		* `toolCount` / `disabledToolCount` populated from the count fields or arrays.
		*/
		function toMcpServerView(server) {
			const { tools, disabledTools, ...rest } = server;
			const view = server;
			const toolCount = view.toolCount ?? tools?.length ?? rest.toolDetails?.length ?? void 0;
			const disabledToolCount = view.disabledToolCount ?? disabledTools?.length ?? void 0;
			return {
				...rest,
				...toolCount !== void 0 ? { toolCount } : {},
				...disabledToolCount !== void 0 ? { disabledToolCount } : {}
			};
		}
		/**
		* The server-list view patch one discovery implies (`Partial<McpServerView>`).
		*
		* The single field table: the global tab and the session page both apply this
		* patch. It writes `toolCount` (never a numeric `tools`), and omits fields that
		* the discovery does not know so spreading it cannot erase an existing count.
		* Detail arrays are included because probe responses carry them; list cards
		* that only read counts ignore them.
		*/
		function serverPatch(discovery) {
			const { lists } = discovery;
			const toolCount = discovery.toolCount ?? discovery.tools.length;
			return {
				toolDetails: discovery.tools,
				toolCount,
				...discovery.disabledToolCount !== void 0 ? { disabledToolCount: discovery.disabledToolCount } : {},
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
		// src/client/session/settings-controller.ts
		/** How long a notice stays before it clears itself. */
		const NOTICE_MS = 3e3;
		const identitySelector = (state) => state;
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
		/** Deterministic JSON serialization with sorted object keys for dirty checks. */
		function stableStringify(value) {
			if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
			if (value && typeof value === "object") return `{${Object.entries(value).filter(([, v]) => v !== void 0).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`).join(",")}}`;
			return JSON.stringify(value) ?? "null";
		}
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
		* Hooks (`useSessions`, `useWorkspaces`) are called unconditionally because
		* they are required global standard slot props in DSH 0.4.0.
		*/
		function useSessionSettings(props) {
			const { t, sessionId, workspaceId: propWorkspaceId, workspaceTitle: propWorkspaceTitle, useSessions, useWorkspaces, onSave, notify } = props;
			const sessionsState = useSessions(identitySelector);
			const workspacesState = useWorkspaces(identitySelector);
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
			const workspaceId = propWorkspaceId ?? currentWorkspace?.workspaceId;
			const workspaceTitle = propWorkspaceTitle ?? (currentWorkspace ? currentWorkspace.title || currentWorkspace.path : void 0);
			const sessionScopeAvailable = Boolean(sessionId);
			const workspaceScopeAvailable = Boolean(workspaceId);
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
			const [savedDrafts, setSavedDrafts] = react.useState(() => ({
				session: sessionDraft(),
				workspace: workspaceDraft(),
				global: globalDraft()
			}));
			const [hasSessionOverride, setHasSessionOverride] = react.useState(false);
			const [saving, setSaving] = react.useState(false);
			const [notice, setNotice] = react.useState(null);
			const [copiedId, setCopiedId] = react.useState(false);
			const copyTimerRef = react.useRef(void 0);
			react.useEffect(() => () => {
				if (copyTimerRef.current !== void 0) clearTimeout(copyTimerRef.current);
			}, []);
			const pushNotice = react.useCallback((kind, message) => {
				setNotice({
					kind,
					message
				});
				notify?.(message, kind === "success");
			}, [notify]);
			const copySessionId = react.useCallback(async () => {
				if (!sessionId) return;
				if (await copyText(sessionId)) {
					setCopiedId(true);
					if (copyTimerRef.current !== void 0) clearTimeout(copyTimerRef.current);
					copyTimerRef.current = setTimeout(() => {
						copyTimerRef.current = void 0;
						setCopiedId(false);
					}, 2e3);
					notify?.(t("sessionSettings.idCopied"), true);
				} else notify?.(t("sessionSettings.notice.copyFailed"), false);
			}, [
				sessionId,
				notify,
				t
			]);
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
			const draftFor = react.useCallback((domain) => drafts[scope][domain], [drafts, scope]);
			const update = react.useCallback((domain, value) => {
				setDrafts((prev) => ({
					...prev,
					[scope]: {
						...prev[scope],
						[domain]: value
					}
				}));
			}, [scope]);
			const effective = react.useCallback((domain) => effectiveDomain(layers, domain), [layers]);
			const dirtyScopes = react.useMemo(() => ({
				session: stableStringify(drafts.session) !== stableStringify(savedDrafts.session),
				workspace: stableStringify(drafts.workspace) !== stableStringify(savedDrafts.workspace),
				global: stableStringify(drafts.global) !== stableStringify(savedDrafts.global)
			}), [drafts, savedDrafts]);
			const isDirty = dirtyScopes[scope];
			const handleDiscard = react.useCallback(() => {
				setDrafts((prev) => ({
					...prev,
					[scope]: structuredClone(savedDrafts[scope])
				}));
			}, [scope, savedDrafts]);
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
						pushNotice("error", t("sessionSettings.notice.loadFailed") + String(res.status));
						return;
					}
					const data = await res.json();
					if (!data?.ok) {
						pushNotice("error", t("sessionSettings.notice.loadFailed") + (data?.error || t("sessionSettings.notice.unknownError")));
						return;
					}
					const next = {
						session: data.sessionConfig ?? sessionDraft(),
						workspace: data.workspaceConfig ?? workspaceDraft(),
						global: data.globalConfig ?? globalDraft()
					};
					setDrafts(next);
					setSavedDrafts(structuredClone(next));
					setHasSessionOverride(isSessionCustomized$1(data.sessionConfig));
				} catch (err) {
					pushNotice("error", t("sessionSettings.notice.loadFailed") + (err instanceof Error ? err.message : String(err)));
				}
			}, [
				sessionId,
				workspaceId,
				t,
				pushNotice
			]);
			react.useEffect(() => {
				load();
			}, [load]);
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
			const save = react.useCallback(async () => {
				if (saving) return;
				setSaving(true);
				try {
					const built = saveBody();
					if ("error" in built) {
						pushNotice("error", built.error);
						return;
					}
					const result = await post(built.body);
					const failDetail = result.error || t("sessionSettings.notice.unknownError");
					if (!result.ok) {
						pushNotice("error", t("sessionSettings.notice.error") + failDetail);
						return;
					}
					if (scope === "session") {
						setHasSessionOverride(isSessionCustomized$1(drafts.session));
						onSave?.(drafts.session);
					}
					setSavedDrafts((prev) => ({
						...prev,
						[scope]: structuredClone(drafts[scope])
					}));
					const message = scope === "global" ? t("sessionSettings.notice.savedDefault") : scope === "workspace" ? t("sessionSettings.notice.savedWorkspace", { name: workspaceTitle || workspaceId || "" }) : t("sessionSettings.notice.saved");
					pushNotice("success", message);
				} catch (err) {
					pushNotice("error", t("sessionSettings.notice.error") + (err instanceof Error ? err.message : String(err)));
				} finally {
					setSaving(false);
				}
			}, [
				saving,
				saveBody,
				post,
				drafts,
				scope,
				onSave,
				pushNotice,
				t,
				workspaceTitle,
				workspaceId
			]);
			const reset = react.useCallback(async () => {
				if (saving) return;
				setSaving(true);
				try {
					const body = {
						scope,
						isRestoringDefault: true
					};
					if (scope === "workspace") {
						if (!workspaceId) {
							pushNotice("error", t("sessionSettings.scopeTabs.noWorkspace"));
							return;
						}
						body.workspaceId = workspaceId;
					} else if (scope === "session") {
						if (!sessionId) {
							pushNotice("error", t("sessionSettings.scopeTabs.sessionDisabledHint"));
							return;
						}
						body.sessionId = sessionId;
					}
					const result = await post(body);
					if (!result.ok) {
						const detail = result.error || t("sessionSettings.notice.unknownError");
						pushNotice("error", t("sessionSettings.notice.error") + detail);
						return;
					}
					const nextForScope = scope === "global" ? globalDraft() : scope === "workspace" ? workspaceDraft() : sessionDraft();
					setDrafts((prev) => ({
						...prev,
						[scope]: nextForScope
					}));
					setSavedDrafts((prev) => ({
						...prev,
						[scope]: structuredClone(nextForScope)
					}));
					if (scope === "session") setHasSessionOverride(false);
					pushNotice("success", t("sessionSettings.notice.resetSuccess"));
				} catch (err) {
					pushNotice("error", t("sessionSettings.notice.error") + (err instanceof Error ? err.message : String(err)));
				} finally {
					setSaving(false);
				}
			}, [
				saving,
				scope,
				workspaceId,
				sessionId,
				post,
				pushNotice,
				t
			]);
			return {
				scope,
				select,
				draft: draftFor,
				update,
				effective,
				save,
				reset,
				handleSave: save,
				handleResetToDefault: reset,
				handleDiscard,
				isDirty,
				hasChanges: isDirty,
				dirtyScopes,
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
		*/
		function useSessionCatalogs(props, sessionId) {
			const { remote, t, notify } = props;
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
			const pushNotice = react.useCallback((kind, message) => {
				setNotice({
					kind,
					message
				});
				notify?.(message, kind === "success");
			}, [notify]);
			const reloadServers = react.useCallback(async () => {
				try {
					const res = await fetch(API_ENDPOINTS.mcpServersList);
					if (!res.ok) return;
					const data = await res.json();
					if (data?.ok && Array.isArray(data.servers)) setServers(data.servers.map(toMcpServerView));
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
			* `data.status === 'starting'` is a SUCCESS state (the rebuilt client is
			* connecting and its tools are not registered yet); it surfaces a friendly
			* localized starting notice with success toasts, never `remountFailed`.
			*/
			const refreshClient = react.useCallback(async (server) => {
				setRefreshingClientId(server.id);
				const name = server.name || server.id;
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
					const status = data?.status ?? (remount?.ok ? "ready" : void 0);
					const ok = Boolean(remount ? remount.ok : data?.ok) || status === "starting";
					if (data?.server || remount?.status) setServers((prev) => prev.map((s) => {
						if (s.id !== server.id) return s;
						const base = data?.server ? toMcpServerView(data.server) : s;
						return remount?.status ? {
							...base,
							runtime: remount.status
						} : base;
					}));
					if (status === "starting") {
						const message = t("sessionSettings.mcp.notices.remountStarting", { name });
						setClientRefreshResults((prev) => ({
							...prev,
							[server.id]: {
								ok: true,
								message
							}
						}));
						pushNotice("success", message);
						return;
					}
					if (ok && status === "ready") {
						const message = t("sessionSettings.mcp.notices.remountSuccess", {
							name: remount?.name || name,
							ms: remount?.durationMs ?? 0,
							tools: remount?.toolCount ?? (remount?.status.connection?.state === "connected" ? remount.status.connection.toolCount : 0)
						});
						setClientRefreshResults((prev) => ({
							...prev,
							[server.id]: {
								ok: true,
								message
							}
						}));
						pushNotice("success", message);
						return;
					}
					if (ok) {
						const reasonKey = status === "waiting-authorization" ? "sessionSettings.mcp.clientStatus.waitingAuthorization" : status === "waiting-credentials" ? "sessionSettings.mcp.clientStatus.waitingCredentials" : void 0;
						const message = reasonKey ? `${name}: ${t(reasonKey)}` : t("sessionSettings.mcp.notices.remountPending", { name: remount?.name || name });
						setClientRefreshResults((prev) => ({
							...prev,
							[server.id]: {
								ok: true,
								message
							}
						}));
						pushNotice("success", message);
						return;
					}
					const connection = remount?.status.connection;
					const connError = connection && "lastError" in connection ? connection.lastError : void 0;
					const detail = data?.error || remount?.message || remount?.status.lastError || connError || t("sessionSettings.mcp.notices.remountFailedUnknown");
					const message = t("sessionSettings.mcp.notices.remountFailed", {
						name,
						message: detail
					});
					setClientRefreshResults((prev) => ({
						...prev,
						[server.id]: {
							ok: false,
							message
						}
					}));
					pushNotice("error", message);
				} catch (err) {
					const detail = err instanceof Error ? err.message : String(err);
					const message = t("sessionSettings.mcp.notices.remountFailed", {
						name,
						message: detail
					});
					setClientRefreshResults((prev) => ({
						...prev,
						[server.id]: {
							ok: false,
							message
						}
					}));
					pushNotice("error", message);
				} finally {
					setRefreshingClientId("");
				}
			}, [t, pushNotice]);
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
		// src/client/session/useSandboxTemplates.ts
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
		// src/client/session/sections/HeaderBar.tsx
		function HeaderBar({ activeScope, onSelectScope, dirtyScopes, canEditSessionScope, canEditWorkspaceScope, sessionId, copiedId, currentWorkspaceTitle, showResetButton, resetLabel, saving = false, onResetClick, onCopySessionId, onClose, t }) {
			const title = activeScope === "global" ? t("sessionSettings.titles.global") : activeScope === "workspace" ? t("sessionSettings.titles.workspace") : t("sessionSettings.titles.session");
			const scopeTabs = [
				{
					id: "session",
					label: t("sessionSettings.scopeTabs.session"),
					disabled: !canEditSessionScope,
					dot: dirtyScopes.session ? "warn" : void 0
				},
				{
					id: "workspace",
					label: t("sessionSettings.scopeTabs.workspace"),
					disabled: !canEditWorkspaceScope,
					dot: dirtyScopes.workspace ? "warn" : void 0
				},
				{
					id: "global",
					label: t("sessionSettings.scopeTabs.global"),
					dot: dirtyScopes.global ? "warn" : void 0
				}
			];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
				className: "dsh-ss-session-header",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-session-header-left",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: "dsh-ss-session-title",
							children: title
						}),
						activeScope === "session" && sessionId ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `dsh-ss-session-id-chip${copiedId ? " is-copied" : ""}`,
							title: copiedId ? t("sessionSettings.idCopied") : `${t("sessionSettings.action.copyId")}: ${sessionId}`,
							onClick: onCopySessionId,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-session-chip-text",
								children: copiedId ? t("sessionSettings.idCopied") : sessionId
							}), copiedId ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCheck, { size: 12 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopy, { size: 12 })]
						}) : null,
						currentWorkspaceTitle ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dsh-ss-session-ws-chip",
							title: currentWorkspaceTitle,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolder, { size: 12 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-session-chip-text",
								children: currentWorkspaceTitle
							})]
						}) : null
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-session-header-right",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
							baseId: "dsh-ss-scope",
							size: "sm",
							ariaLabel: t("sessionSettings.summary.scope"),
							tabs: scopeTabs,
							activeTab: activeScope,
							onChange: (scope) => {
								if (scope === "session" && !canEditSessionScope) return;
								if (scope === "workspace" && !canEditWorkspaceScope) return;
								onSelectScope(scope);
							}
						}),
						showResetButton ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							disabled: saving,
							onClick: onResetClick,
							children: resetLabel
						}) : null,
						onClose ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
							"aria-label": t("sessionSettings.action.close"),
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconClose, { size: 16 }),
							onClick: onClose
						}) : null
					]
				})]
			});
		}
		// src/client/session/sections/SessionSidebar.tsx
		/**
		* Minimalist left domain navigation sidebar for session settings.
		* Supports roving tabIndex and ArrowUp / ArrowDown / Home / End navigation.
		*/
		function SessionSidebar({ items, activeNav, onSelect, ariaLabel, baseId, hint }) {
			const itemRefs = (0, react.useRef)({});
			const handleKeyDown = (event, index) => {
				const count = items.length;
				if (count === 0) return;
				let nextIndex = null;
				if (event.key === "ArrowDown") nextIndex = (index + 1) % count;
				else if (event.key === "ArrowUp") nextIndex = (index - 1 + count) % count;
				else if (event.key === "Home") nextIndex = 0;
				else if (event.key === "End") nextIndex = count - 1;
				if (nextIndex === null) return;
				event.preventDefault();
				const nextItem = items[nextIndex];
				if (!nextItem) return;
				onSelect(nextItem.id);
				itemRefs.current[nextItem.id]?.focus();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
				className: "dsh-ss-session-sidebar",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-sidebar-list",
					role: "tablist",
					"aria-orientation": "vertical",
					"aria-label": ariaLabel,
					children: items.map((item, index) => {
						const selected = activeNav === item.id;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							ref: (node) => {
								itemRefs.current[item.id] = node;
							},
							type: "button",
							role: "tab",
							id: `${baseId}-tab-${item.id}`,
							"aria-selected": selected,
							"aria-controls": `${baseId}-panel-${item.id}`,
							tabIndex: selected ? 0 : -1,
							className: `dsh-ss-sidebar-item${selected ? " is-active" : ""}`,
							onClick: () => onSelect(item.id),
							onKeyDown: (event) => handleKeyDown(event, index),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-sidebar-icon",
									"aria-hidden": "true",
									children: item.icon
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-sidebar-label",
									children: item.label
								}),
								item.dot !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-sidebar-dot",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { variant: item.dot })
								}) : null,
								item.badge !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-sidebar-badge",
									children: item.badge
								}) : null
							]
						}, item.id);
					})
				}), hint ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-session-scope-hint",
					role: "note",
					children: hint
				}) : null]
			});
		}
		// src/client/session/sections/ScopeSourceTabs.tsx
		/**
		* Shared configuration-source selector for the five session settings domains.
		* Replaces the five copy-pasted segmented-tab blocks with one `Tabs size='sm'`
		* strip plus a concise read-only banner when inheriting from a parent scope.
		*/
		function ScopeSourceTabs({ scope, activeSourceMode, hasWorkspace, onSelectMode, baseId, t }) {
			if (scope === "global") return null;
			const tabs = [];
			if (scope === "session") {
				if (hasWorkspace) tabs.push({
					id: "workspace",
					label: t("sessionSettings.sourceTabs.workspace")
				});
				tabs.push({
					id: "global",
					label: t("sessionSettings.sourceTabs.global")
				});
				tabs.push({
					id: "custom",
					label: t("sessionSettings.sourceTabs.custom")
				});
			} else {
				tabs.push({
					id: "global",
					label: t("sessionSettings.sourceTabs.global")
				});
				tabs.push({
					id: "custom",
					label: t("sessionSettings.sourceTabs.workspaceCustom")
				});
			}
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const inheritedText = activeSourceMode === "workspace" ? t("sessionSettings.preview.fromWorkspace") : t("sessionSettings.preview.fromGlobal");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-source-bar",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-source-row",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-source-label",
						children: t("sessionSettings.sourceTabs.label")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
						baseId,
						size: "sm",
						ariaLabel: t("sessionSettings.sourceTabs.label"),
						tabs,
						activeTab: activeSourceMode,
						onChange: onSelectMode
					})]
				}), isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "info",
					description: `${t("sessionSettings.sourceTabs.readonlyViewOnly")} · ${inheritedText}`
				}) : null]
			});
		}
		// src/client/session/sections/GeneralSection.tsx
		function GeneralSection({ scope = "session", generalConfig, currentWorkspaceId, workspaceSettings, globalConfig, onGeneralModeChange, onCopyConfigOnForkChange, t }) {
			const activeSourceMode = sourceModeFor(scope, generalConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const own = {
				general: generalConfig,
				subagentModel: {},
				mcp: {},
				skills: {},
				sandbox: {}
			};
			const effectiveGeneral = resolveEffectiveGeneral(scope === "session" ? own : void 0, scope === "workspace" ? own : scope === "session" ? workspaceSettings : void 0, scope === "global" ? own : globalConfig);
			const isCopyConfigOnFork = isReadonly ? effectiveGeneral.copyConfigOnFork : generalConfig?.copyConfigOnFork ?? effectiveGeneral.copyConfigOnFork;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-section-stack",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeSourceTabs, {
						scope,
						activeSourceMode,
						hasWorkspace: Boolean(currentWorkspaceId),
						onSelectMode: onGeneralModeChange,
						baseId: "dsh-ss-general-src",
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, {
						title: t("sessionSettings.general.title"),
						description: t("sessionSettings.general.subtitle")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
						title: t("sessionSettings.general.copyConfigOnFork.title"),
						secondary: t("sessionSettings.general.copyConfigOnFork.desc"),
						actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
							checked: Boolean(isCopyConfigOnFork),
							disabled: isReadonly,
							label: t("sessionSettings.general.copyConfigOnFork.title"),
							onChange: onCopyConfigOnForkChange
						})
					}) })
				]
			});
		}
		// src/client/utils/string.ts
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
		// src/client/utils/skillSource.ts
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
		// src/client/utils/args.ts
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
		// src/client/utils/mcpRuntime.ts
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
		/**
		* The reason to show beside an unavailable server, or undefined when healthy.
		* Pass `t` so the host-published state phrases are localized; falls back to
		* concise English when `t` is omitted.
		*/
		function mcpClientFailureReason(server, t) {
			const runtime = server.runtime;
			if (!runtime) return void 0;
			if (runtime.lastError) return runtime.lastError;
			const connection = runtime.connection;
			if (!connection) return void 0;
			switch (connection.state) {
				case "failed":
					if (connection.reason === "unclosed-generation") return t ? t("sessionSettings.mcp.clientStatus.unclosedGeneration") : "This server's previous connection could not be confirmed closed; the host blocks replacement until it restarts.";
					return connection.lastError || (t ? t("sessionSettings.mcp.clientStatus.connectionStopped", { reason: connection.reason }) : `Connection stopped (${connection.reason}).`);
				case "waiting-credentials": return connection.lastError || (t ? t("sessionSettings.mcp.clientStatus.waitingCredentials") : "Credentials required");
				case "waiting-authorization": return connection.lastError || (t ? t("sessionSettings.mcp.clientStatus.waitingOAuth", { reason: connection.reason }) : `Waiting for OAuth authorization (${connection.reason}).`);
				case "closed": return t ? t("sessionSettings.mcp.clientStatus.closed") : "The connection is closed.";
				default: return;
			}
		}
		// src/client/session/sections/SubagentModelSection.tsx
		function OfficialGlobalView({ official, t }) {
			const allowedRoutes = official?.allowedRoutes ?? [];
			const defaultRoute = official?.defaultRoute;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-section-stack",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, {
						title: t("sessionSettings.officialSubagent.title"),
						description: t("sessionSettings.officialSubagent.desc"),
						actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "neutral",
							children: t("sessionSettings.sourceTabs.readonlyViewOnly")
						})
					}),
					!official || !official.available ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "warn",
						description: t("sessionSettings.officialSubagent.unavailable")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [official.invalidSettingsError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "error",
						role: "alert",
						title: t("sessionSettings.officialSubagent.invalidSettings"),
						description: official.invalidSettingsError
					}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							title: t("sessionSettings.officialSubagent.selectionEnabled"),
							actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: official.enabled ? "success" : "neutral",
								children: official.enabled ? t("sessionSettings.officialSubagent.enabledOn") : t("sessionSettings.officialSubagent.enabledOff")
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							title: t("sessionSettings.officialSubagent.defaultRoute"),
							actions: defaultRoute ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: "dsh-ss-route-code",
								children: `${defaultRoute.provider} / ${defaultRoute.model}`
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								children: t("sessionSettings.officialSubagent.defaultRouteInherit")
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							title: t("sessionSettings.officialSubagent.allowedRoutes"),
							badge: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: "neutral",
								children: t("sessionSettings.officialSubagent.allowedRoutesCount", { count: allowedRoutes.length })
							}),
							secondary: allowedRoutes.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-ss-official-routes",
								children: allowedRoutes.map((route) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
									className: "dsh-ss-route-code",
									children: `${route.provider} / ${route.model}`
								}, `${route.provider}/${route.model}`))
							}) : t("sessionSettings.officialSubagent.noAllowedRoutes")
						})
					] })] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "info",
						description: t("sessionSettings.officialSubagent.manageHint")
					})
				]
			});
		}
		function SubagentModelSection({ scope = "session", modelConfig, providers, modelFailures = [], loadingModels = false, officialSubagentModelSelection, currentWorkspaceId, workspaceSettings, globalConfig, onModelModeChange, onProviderChange, onModelSelectChange, onReasoningEffortChange, onAllowAgentSelectModelChange, onOverrideForkModelChange, t }) {
			if (scope === "global") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OfficialGlobalView, {
				official: officialSubagentModelSelection,
				t
			});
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
			const currentProviderGroup = Array.isArray(providers) ? providers.find((g) => g.id === currentProvider) : void 0;
			const availableEfforts = (Array.isArray(currentProviderGroup?.models) ? currentProviderGroup.models.find((m) => m.id === currentModel) : void 0)?.reasoning?.efforts ?? [];
			const isAllowAgentSelect = isReadonly ? effectiveModelConfig.allowAgentSelectModel !== false : modelConfig?.allowAgentSelectModel !== void 0 ? modelConfig.allowAgentSelectModel !== false : effectiveModelConfig.allowAgentSelectModel !== false;
			const isOverrideFork = isReadonly ? effectiveModelConfig.overrideForkModel === true : modelConfig?.overrideForkModel !== void 0 ? modelConfig.overrideForkModel === true : effectiveModelConfig.overrideForkModel === true;
			const handleSelectSourceMode = (mode) => {
				onModelModeChange(mode);
			};
			const effectiveRouteText = effectiveModelConfig.inherit === false && effectiveModelConfig.model?.provider && effectiveModelConfig.model?.model ? `${effectiveModelConfig.model.provider} / ${effectiveModelConfig.model.model}${effectiveModelConfig.model.reasoningEffort ? ` (${effortLabel(t, effectiveModelConfig.model.reasoningEffort)})` : ""}` : t("sessionSettings.officialSubagent.defaultRouteInherit");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-section-stack",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeSourceTabs, {
						scope,
						activeSourceMode,
						hasWorkspace: Boolean(currentWorkspaceId),
						onSelectMode: handleSelectSourceMode,
						baseId: "dsh-ss-model-src",
						t
					}),
					modelFailures.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "warn",
						role: "alert",
						title: t("sessionSettings.officialSubagent.catalogFailuresTitle"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: "dsh-ss-banner-list",
							children: modelFailures.map((failure) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: "dsh-ss-mono",
								children: failure.name || failure.id
							}), `: ${failure.message}`] }, failure.id))
						})
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, {
						title: t("sessionSettings.section.behaviorControlTitle"),
						actions: isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
							className: "dsh-ss-route-code",
							children: effectiveRouteText
						}) : void 0
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							title: t("sessionSettings.switch.allowAgentSelectModel.title"),
							badge: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: isAllowAgentSelect ? "info" : "neutral",
								children: isAllowAgentSelect ? t("sessionSettings.switch.allowAgentSelectModel.summaryAuto") : t("sessionSettings.switch.allowAgentSelectModel.summaryForced")
							}),
							secondary: t("sessionSettings.switch.allowAgentSelectModel.desc"),
							actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
								checked: isAllowAgentSelect,
								disabled: isReadonly,
								label: t("sessionSettings.switch.allowAgentSelectModel.title"),
								onChange: (next) => onAllowAgentSelectModelChange?.(next)
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							title: t("sessionSettings.switch.overrideForkModel.title"),
							badge: isOverrideFork ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: "info",
								children: t("sessionSettings.switch.overrideForkModel.summaryEnabled")
							}) : void 0,
							secondary: t("sessionSettings.switch.overrideForkModel.desc"),
							actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
								checked: isOverrideFork,
								disabled: isReadonly,
								label: t("sessionSettings.switch.overrideForkModel.title"),
								onChange: (next) => onOverrideForkModelChange?.(next)
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							title: t("sessionSettings.switch.specifySubagentModel.title"),
							secondary: t("sessionSettings.switch.specifySubagentModel.desc"),
							actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
								checked: isSpecifyModel,
								disabled: isReadonly,
								label: t("sessionSettings.switch.specifySubagentModel.title"),
								onChange: (next) => onModelModeChange(next ? "custom" : "inherit")
							})
						})
					] }),
					isSpecifyModel ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-model-grid",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("sessionSettings.field.provider"),
								htmlFor: "dsh-ss-model-provider",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Select, {
									id: "dsh-ss-model-provider",
									value: currentProvider,
									disabled: isReadonly || loadingModels,
									onChange: (event) => onProviderChange(event.target.value),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: "",
										children: loadingModels ? t("sessionSettings.field.loadingModels") : providers.length === 0 ? t("sessionSettings.field.noModelsFound") : t("sessionSettings.field.providerPlaceholder")
									}), providers.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: group.id,
										children: group.name || group.id
									}, group.id))]
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("sessionSettings.field.model"),
								htmlFor: "dsh-ss-model-id",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Select, {
									id: "dsh-ss-model-id",
									value: currentModel,
									disabled: isReadonly || loadingModels || !currentProvider,
									onChange: (event) => onModelSelectChange(event.target.value),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: "",
										children: t("sessionSettings.field.modelPlaceholder")
									}), (currentProviderGroup?.models ?? []).map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: item.id,
										children: item.name || item.id
									}, item.id))]
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("sessionSettings.field.reasoningEffort"),
								htmlFor: "dsh-ss-model-effort",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Select, {
									id: "dsh-ss-model-effort",
									value: currentEffort,
									disabled: isReadonly || availableEfforts.length === 0,
									onChange: (event) => onReasoningEffortChange(event.target.value),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: "",
										children: t("sessionSettings.field.reasoningEffortDefault")
									}), availableEfforts.map((effort) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
										value: effort.id,
										children: effortLabel(t, effort.id) || effort.name || effort.id
									}, effort.id))]
								})
							})
						]
					}) : null
				]
			});
		}
		// src/client/components/SchemaViewer.tsx
		/**
		* Parse a tool's JSON Schema into parameter rows for this viewer.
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
			const [internalMode, setInternalMode] = (0, react.useState)(mode);
			const baseId = (0, react.useId)();
			const currentMode = onModeChange ? mode : internalMode;
			const setMode = onModeChange ?? setInternalMode;
			if (!schema || Object.keys(schema).length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dsh-ss-schema-box",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dsh-ss-schema-empty",
					children: t("mcpServers.toolsModal.noParams")
				})
			});
			const params = parseToolParameters(schema);
			const requiredCount = params.filter((p) => p.required).length;
			const tabs = [{
				id: "list",
				label: t("mcpServers.toolsModal.viewList")
			}, {
				id: "raw",
				label: t("mcpServers.toolsModal.viewRaw")
			}];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-schema-box",
				onClick: (event) => event.stopPropagation(),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-schema-header",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-schema-stats dsh-ss-num",
						children: t("mcpServers.toolsModal.paramsCount", {
							total: params.length,
							required: requiredCount
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
						tabs,
						activeTab: currentMode,
						onChange: setMode,
						ariaLabel: t("mcpServers.toolsModal.parameters"),
						baseId,
						size: "sm"
					})]
				}), currentMode === "raw" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
					className: "dsh-ss-schema-pre dsh-ss-mono",
					children: JSON.stringify(schema, null, 2)
				}) : params.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dsh-ss-schema-empty",
					children: t("mcpServers.toolsModal.noParameters")
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-schema-params",
					children: params.map((param) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-schema-param-row",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-schema-param-top",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
										className: "dsh-ss-schema-param-name dsh-ss-mono",
										children: param.name
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-schema-param-type dsh-ss-mono",
										children: param.type
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
										variant: param.required ? "danger" : "neutral",
										children: param.required ? t("mcpServers.toolsModal.required") : t("mcpServers.toolsModal.optional")
									}),
									param.default !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-schema-param-default dsh-ss-mono",
										children: `${t("mcpServers.toolsModal.defaultVal")}${JSON.stringify(param.default)}`
									}) : null
								]
							}),
							param.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dsh-ss-schema-param-desc",
								children: param.description
							}) : null,
							Array.isArray(param.enum) && param.enum.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-ss-schema-param-enum dsh-ss-mono",
								children: `${t("mcpServers.toolsModal.enumVal")}${param.enum.join(" | ")}`
							}) : null
						]
					}, param.name))
				})]
			});
		}
		// src/client/components/ServerIcon.tsx
		function ServerIcon({ server, serverInfo, transport, size = 16, className, style }) {
			const [imgError, setImgError] = (0, react.useState)(false);
			const info = serverInfo ?? server?.serverInfo;
			const iconSrc = !imgError && info?.icons && info.icons.length > 0 ? info.icons[0].src : void 0;
			(0, react.useEffect)(() => {
				setImgError(false);
			}, [iconSrc]);
			const isStdio = (transport ?? server?.transport ?? "streamable-http") === "stdio";
			if (iconSrc) {
				const imgClasses = ["dsh-ss-server-icon-img", className].filter(Boolean).join(" ");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					src: iconSrc,
					alt: info?.title || info?.name || server?.name || server?.id || "MCP Server Icon",
					className: imgClasses,
					style: {
						width: size,
						height: size,
						...style
					},
					onError: () => setImgError(true)
				});
			}
			const fallbackClasses = ["dsh-ss-server-icon", className].filter(Boolean).join(" ");
			const fallbackIcon = isStdio ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCode, {
				size,
				className: style ? void 0 : className
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconLink, {
				size,
				className: style ? void 0 : className
			});
			if (style) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: fallbackClasses,
				style,
				children: fallbackIcon
			});
			return fallbackIcon;
		}
		// src/client/components/index.ts
		const DOMAIN_COMPONENT_STYLES = [`
.dsh-ss-server-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-server-icon-img {
  display: block;
  object-fit: contain;
  border-radius: var(--dsw-radius-xs);
  flex: none;
}
`, `
.dsh-ss-schema-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 8px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}

.dsh-ss-schema-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-ss-schema-stats {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-schema-empty {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-schema-pre {
  margin: 0;
  padding: 10px 12px;
  max-height: 280px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-ss-schema-params {
  display: flex;
  flex-direction: column;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
}

.dsh-ss-schema-param-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  min-width: 0;
}

.dsh-ss-schema-param-row + .dsh-ss-schema-param-row {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-schema-param-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dsh-ss-schema-param-name {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-schema-param-type {
  padding: 0 6px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-schema-param-default {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-all;
}

.dsh-ss-schema-param-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}

.dsh-ss-schema-param-enum {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-word;
}
`].join("\n");
		// src/client/session/sections/SessionMcpSection.tsx
		function SessionMcpSection({ scope = "session", sessionId, mcpConfig, availableMcpServers, currentWorkspaceId, workspaceSettings, globalConfig, refreshingClientId, clientRefreshResults, onMcpModeChange, onToggleMcpServer, onToggleSelectAllMcp, onOpenSessionToolsModal, onRefreshClient, t }) {
			const activeSourceMode = sourceModeFor(scope, mcpConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const isServerChecked = (serverId) => {
				if (scope === "global") return (mcpConfig?.enabledServerIds ?? []).includes(serverId);
				if (activeSourceMode === "custom" || !sessionId) return (mcpConfig?.enabledServerIds ?? []).includes(serverId);
				if (activeSourceMode === "workspace" && workspaceSettings?.mcp?.mode === "custom") return (workspaceSettings.mcp.enabledServerIds ?? []).includes(serverId);
				return (globalConfig?.mcp?.enabledServerIds ?? []).includes(serverId);
			};
			const isAllMcpSelected = availableMcpServers.length > 0 && availableMcpServers.every((s) => isServerChecked(s.id));
			const enabledCount = availableMcpServers.filter((s) => isServerChecked(s.id)).length;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-section-stack",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeSourceTabs, {
						scope,
						activeSourceMode,
						hasWorkspace: Boolean(currentWorkspaceId),
						onSelectMode: onMcpModeChange,
						baseId: "dsh-ss-mcp-src",
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, {
						title: t("sessionSettings.section.mcpTitle"),
						description: t("sessionSettings.section.mcpDesc"),
						actions: availableMcpServers.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-toolbar-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: "neutral",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-num",
									children: t("sessionSettings.mcp.toolsEnabledCount", {
										enabled: enabledCount,
										total: availableMcpServers.length
									})
								})
							}), !isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								onClick: onToggleSelectAllMcp,
								children: isAllMcpSelected ? t("sessionSettings.mcp.deselectAll") : t("sessionSettings.mcp.selectAll")
							}) : null]
						}) : void 0
					}),
					availableMcpServers.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconServer, { size: 16 }),
						title: t("mcpServers.emptyTitle"),
						description: t("sessionSettings.mcp.empty")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: availableMcpServers.map((server) => {
						const asFull = server;
						const isChecked = isServerChecked(server.id);
						const protoLabel = server.transport === "stdio" ? "STDIO" : "Streamable HTTP";
						const isCustomTools = mcpConfig?.toolsMode?.[server.id] === "custom";
						const customDisabledCount = (mcpConfig?.disabledTools?.[server.id] ?? []).length;
						const toolTotal = server.toolCount ?? 0;
						const globalDisabledCount = server.disabledToolCount ?? 0;
						const activeToolCount = isCustomTools ? Math.max(0, toolTotal - customDisabledCount) : Math.max(0, toolTotal - globalDisabledCount);
						const connState = server.runtime?.connection?.state;
						const isStarting = isChecked && (connState === "connecting" || connState === "reconnecting");
						const isConnected = isChecked && connState === "connected";
						const clientIssue = isChecked ? mcpClientIssueKind(asFull) : void 0;
						const clientUnavailable = clientIssue !== void 0;
						const isWarnIssue = clientIssue === "waiting-authorization" || clientIssue === "waiting-credentials";
						const clientStatusLabel = clientIssue === "waiting-authorization" ? t("sessionSettings.mcp.clientStatus.waitingAuthorization") : clientIssue === "waiting-credentials" ? t("sessionSettings.mcp.clientStatus.waitingCredentials") : t("sessionSettings.mcp.clientStatus.failed");
						const isRefreshingClient = refreshingClientId === server.id;
						const clientResult = clientRefreshResults?.[server.id];
						const clientMessage = clientResult?.message || mcpClientFailureReason(asFull, t);
						const issueTextTone = clientResult ? clientResult.ok ? "success" : "danger" : isWarnIssue ? "warn" : "danger";
						const targetText = server.transport === "stdio" ? `${server.command || ""} ${(server.args || []).join(" ")}`.trim() : server.url || "";
						const descriptionText = server.description || server.serverInfo?.description;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							muted: !isChecked,
							leading: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-mcp-icon-box",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ServerIcon, {
									server: asFull,
									serverInfo: server.serverInfo,
									transport: server.transport,
									size: 16
								})
							}),
							title: server.name,
							badge: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								server.id && server.id !== server.name ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-mcp-id",
									children: server.id
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: protoLabel
								}),
								server.serverInfo?.version ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "neutral",
									title: formatProtocolTitle(server.serverInfo, t),
									children: server.serverInfo.name && server.serverInfo.name !== server.name ? `${server.serverInfo.name} ${server.serverInfo.version}` : server.serverInfo.version
								}) : server.serverInfo?.protocolVersion ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "neutral",
									title: formatProtocolTitle(server.serverInfo, t),
									children: `MCP ${server.serverInfo.protocolVersion}`
								}) : null,
								clientUnavailable ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `dsh-ss-mcp-status-btn ${isWarnIssue ? "dsh-ss-mcp-status-btn--warn" : "dsh-ss-mcp-status-btn--danger"}`,
									disabled: isRefreshingClient,
									title: clientMessage || t("sessionSettings.mcp.clientStatus.refreshHint"),
									onClick: (event) => {
										event.stopPropagation();
										if (!isRefreshingClient) onRefreshClient?.(asFull);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { variant: isWarnIssue ? "warn" : "danger" }), isRefreshingClient ? t("sessionSettings.mcp.clientStatus.refreshing") : clientStatusLabel]
								}) : isStarting ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "info",
									dot: "active",
									children: t("sessionSettings.mcp.clientStatus.starting")
								}) : isConnected ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "success",
									dot: "success",
									children: t("sessionSettings.mcp.clientStatus.connected")
								}) : null,
								isChecked && toolTotal > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: isCustomTools ? customDisabledCount > 0 ? "warn" : "success" : "neutral",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-num",
										children: isCustomTools ? customDisabledCount > 0 ? t("sessionSettings.mcp.toolsModeCustomBadge", { count: customDisabledCount }) : t("sessionSettings.mcp.toolsAllActiveBadge") : t("sessionSettings.mcp.toolsEnabledCount", {
											enabled: activeToolCount,
											total: toolTotal
										})
									})
								}) : null,
								server.toolCallTimeoutMs ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-num",
										children: t("sessionSettings.field.timeoutSeconds", { seconds: server.toolCallTimeoutMs / 1e3 })
									})
								}) : null
							] }),
							meta: targetText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-mcp-target",
								title: targetText,
								children: targetText
							}) : void 0,
							secondary: descriptionText || clientUnavailable && clientMessage || clientResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [descriptionText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: descriptionText }) : null, clientUnavailable && clientMessage || clientResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: `dsh-ss-mcp-issue-text dsh-ss-mcp-issue-text--${issueTextTone}`,
								title: clientMessage,
								children: clientMessage
							}) : null] }) : void 0,
							actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [isChecked ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								loading: isRefreshingClient,
								disabled: isRefreshingClient,
								title: t("sessionSettings.mcp.remountHint"),
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 13 }),
								onClick: (event) => {
									event.stopPropagation();
									if (!isRefreshingClient) onRefreshClient?.(asFull);
								},
								children: isRefreshingClient ? t("sessionSettings.mcp.clientStatus.refreshing") : t("sessionSettings.mcp.remountBtn")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChecklist, { size: 13 }),
								onClick: (event) => {
									event.stopPropagation();
									onOpenSessionToolsModal(asFull, isReadonly);
								},
								children: t("sessionSettings.mcp.toolsBtn")
							})] }) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
								checked: isChecked,
								disabled: isReadonly,
								label: server.name,
								onChange: () => onToggleMcpServer(server.id),
								stopPropagation: true
							})] })
						}, server.id);
					}) })
				]
			});
		}
		// src/client/session/sandboxTemplates.ts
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
		* @param localeId - the active `localeId` from `LocaleSnapshot.active` (e.g. `'en'`,
		*   `'en-US'`, `'zh'`). `en*` selects English; every other value selects Chinese.
		*   No copy probing (`t(...) === 'Add'`) is involved.
		* @returns that language's presets.
		*/
		function sandboxPathTemplates(localeId) {
			return localeId?.toLowerCase().startsWith("en") ? SANDBOX_PATH_TEMPLATES_EN : SANDBOX_PATH_TEMPLATES_ZH;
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
		// src/client/session/sandboxClipboard.ts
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
		// src/client/session/modals/SandboxTemplatesModal.tsx
		const DELETE_CONFIRM_MS$1 = 3e3;
		let formSeq = 0;
		function nextFormKey() {
			formSeq += 1;
			return `tpl-row-${formSeq}`;
		}
		function SandboxTemplatesModal({ open, templates, builtinNames, error, onClose, onCreate, onRemove, t }) {
			const [editingId, setEditingId] = (0, react.useState)(null);
			const [name, setName] = (0, react.useState)("");
			const [rows, setRows] = (0, react.useState)([]);
			const [pathDraft, setPathDraft] = (0, react.useState)("");
			const [descDraft, setDescDraft] = (0, react.useState)("");
			const [localError, setLocalError] = (0, react.useState)("");
			const [saving, setSaving] = (0, react.useState)(false);
			const [importOpen, setImportOpen] = (0, react.useState)(false);
			const [importText, setImportText] = (0, react.useState)("");
			const [importNote, setImportNote] = (0, react.useState)("");
			const [armedRemoveId, setArmedRemoveId] = (0, react.useState)(null);
			const removeTimer = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => () => {
				if (removeTimer.current !== void 0) clearTimeout(removeTimer.current);
			}, []);
			(0, react.useEffect)(() => {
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
			const addRow = () => {
				const path = pathDraft.trim();
				if (!path) return;
				const description = descDraft.trim();
				setRows((prev) => [...prev, {
					key: nextFormKey(),
					path,
					...description ? { description } : {}
				}]);
				setPathDraft("");
				setDescDraft("");
			};
			const removeRow = (key) => {
				setRows((prev) => prev.filter((row) => row.key !== key));
			};
			const disarmRemove = () => {
				if (removeTimer.current !== void 0) clearTimeout(removeTimer.current);
				removeTimer.current = void 0;
				setArmedRemoveId(null);
			};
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
				disarmRemove();
				if (await onRemove?.(id) && editingId === id) startNew();
			};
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
				setRows((prev) => [...prev, ...additions]);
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
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
				open,
				size: "md",
				onClose,
				title: t("sessionSettings.sandbox.templatesModalTitle"),
				closeLabel: t("sessionSettings.sandbox.templatesClose"),
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-modal-footer-split",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-modal-footer-group",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: saving,
							onClick: startNew,
							children: t("sessionSettings.sandbox.templatesNew")
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-modal-footer-group",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: saving,
							onClick: onClose,
							children: t("sessionSettings.sandbox.templatesClose")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "primary",
							loading: saving,
							onClick: () => void handleSave(),
							children: saving ? t("sessionSettings.sandbox.templatesSaving") : t("sessionSettings.sandbox.templatesSave")
						})]
					})]
				}),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-tpl-modal-body",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-ss-sandbox-hint",
							children: t("sessionSettings.sandbox.templatesModalSubtitle")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListHeader, {
							leading: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sessionSettings.sandbox.templatesStored") }),
							trailing: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: "neutral",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-num",
									children: templates.length
								})
							})
						}), templates.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							muted: true,
							secondary: t("sessionSettings.sandbox.templatesCustomEmpty")
						}) : templates.map((template) => {
							const isArmed = armedRemoveId === template.id;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
								interactive: true,
								selected: editingId === template.id,
								onToggle: () => startEdit(template),
								title: template.name,
								badge: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-num",
										children: t("sessionSettings.sandbox.templatesRowCount", { count: template.entries.length })
									})
								}),
								actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									variant: isArmed ? "danger" : "ghost",
									size: "sm",
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrash, { size: 13 }),
									onClick: (event) => {
										event.stopPropagation();
										handleRemove(template.id);
									},
									onBlur: () => {
										if (isArmed) disarmRemove();
									},
									children: isArmed ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove")
								})
							}, template.id);
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-tpl-modal-form",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
									label: t("sessionSettings.sandbox.templatesNamePlaceholder"),
									htmlFor: "dsh-ss-tpl-name",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
										id: "dsh-ss-tpl-name",
										value: name,
										disabled: saving,
										placeholder: t("sessionSettings.sandbox.templatesNamePlaceholder"),
										onChange: (event) => setName(event.target.value)
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
									actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
										"aria-label": t("sessionSettings.sandbox.remove"),
										danger: true,
										disabled: saving,
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrash, { size: 13 }),
										onClick: () => removeRow(row.key)
									}),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-sandbox-entry-fields",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
											size: "sm",
											mono: true,
											value: row.path,
											disabled: saving,
											placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
											onChange: (event) => setRows((prev) => prev.map((item) => item.key === row.key ? {
												...item,
												path: event.target.value
											} : item))
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
											size: "sm",
											value: row.description ?? "",
											disabled: saving,
											placeholder: t("sessionSettings.sandbox.descPlaceholder"),
											onChange: (event) => setRows((prev) => prev.map((item) => item.key === row.key ? {
												...item,
												description: event.target.value
											} : item))
										})]
									})
								}, row.key)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
									actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "secondary",
										size: "sm",
										disabled: saving || !pathDraft.trim(),
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 13 }),
										onClick: addRow,
										children: t("sessionSettings.sandbox.add")
									}),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-sandbox-entry-fields",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
											size: "sm",
											mono: true,
											value: pathDraft,
											disabled: saving,
											placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
											onChange: (event) => setPathDraft(event.target.value),
											onKeyDown: (event) => {
												if (event.key === "Enter") addRow();
											}
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
											size: "sm",
											value: descDraft,
											disabled: saving,
											placeholder: t("sessionSettings.sandbox.descPlaceholder"),
											onChange: (event) => setDescDraft(event.target.value),
											onKeyDown: (event) => {
												if (event.key === "Enter") addRow();
											}
										})]
									})
								})] }),
								importOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-ss-tpl-import-box",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Textarea, {
										mono: true,
										rows: 5,
										value: importText,
										placeholder: t("sessionSettings.sandbox.templatesImportPlaceholder"),
										onChange: (event) => setImportText(event.target.value)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-modal-footer-group",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												variant: "secondary",
												size: "sm",
												onClick: () => void readClipboard(),
												children: t("sessionSettings.sandbox.templatesReadClipboard")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												variant: "primary",
												size: "sm",
												disabled: saving || !importText.trim(),
												onClick: applyImport,
												children: t("sessionSettings.sandbox.templatesImportApply")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												onClick: () => {
													setImportOpen(false);
													setImportText("");
													setImportNote("");
												},
												children: t("sessionSettings.sandbox.templatesImportCancel")
											})
										]
									})]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									variant: "secondary",
									size: "sm",
									disabled: saving,
									onClick: () => {
										setImportOpen(true);
										setImportNote("");
									},
									children: t("sessionSettings.sandbox.templatesImport")
								}) }),
								importNote ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
									tone: "info",
									role: "status",
									description: importNote
								}) : null,
								localError || error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
									tone: "error",
									role: "alert",
									description: localError || error || ""
								}) : null
							]
						})
					]
				})
			});
		}
		// src/client/session/sections/SessionSandboxSection.tsx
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
		function SessionSandboxSection({ scope = "session", sandboxConfig, currentWorkspaceId, workspaceSettings, globalConfig, skipped = [], effectiveMode, activeSourceMode, localeId = "zh", onChange, onSourceModeChange, templates: userTemplates = [], onCreateTemplate, onRemoveTemplate, templatesError, t }) {
			const sourceMode = activeSourceMode ?? sourceModeFor(scope, sandboxConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, sourceMode);
			const effectiveAllow = (0, react.useMemo)(() => {
				const own = {
					general: {},
					subagentModel: {},
					mcp: {},
					skills: {},
					sandbox: sandboxConfig
				};
				return resolveEffectiveSandbox(scope === "session" ? own : void 0, scope === "global" ? void 0 : workspaceSettings ?? own, scope === "global" ? own : scope === "workspace" ? void 0 : globalConfig).allow ?? [];
			}, [
				scope,
				sandboxConfig,
				workspaceSettings,
				globalConfig
			]);
			const displayEntries = isReadonly ? effectiveAllow : sandboxConfig?.allow;
			const [rows, setRows] = (0, react.useState)(() => toDrafts(displayEntries));
			const [pathDraft, setPathDraft] = (0, react.useState)("");
			const [descDraft, setDescDraft] = (0, react.useState)("");
			const signature = JSON.stringify(displayEntries ?? []);
			const lastSignature = (0, react.useRef)(signature);
			const lastPushedSignature = (0, react.useRef)(signature);
			(0, react.useEffect)(() => {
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
			const commit = (next) => {
				setRows(next);
				const allow = fromDrafts(next);
				lastPushedSignature.current = JSON.stringify(allow);
				onChange(scope === "global" ? { allow } : {
					mode: "custom",
					allow
				});
			};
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
			const [armedRowKey, setArmedRowKey] = (0, react.useState)(null);
			const armedTimer = (0, react.useRef)(void 0);
			const disarmRow = (0, react.useCallback)(() => {
				if (armedTimer.current !== void 0) clearTimeout(armedTimer.current);
				armedTimer.current = void 0;
				setArmedRowKey(null);
			}, []);
			(0, react.useEffect)(() => () => {
				if (armedTimer.current !== void 0) clearTimeout(armedTimer.current);
			}, []);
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
			const updateRow = (key, patch) => {
				commit(rows.map((row) => row.key === key ? {
					...row,
					...patch
				} : row));
			};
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
			const applyTemplate = (group) => {
				const additions = missingEntries(rows, group.entries);
				if (additions.length === 0) return;
				disarmRow();
				commit([...rows, ...additions.map((entry) => ({
					...entry,
					key: nextKey()
				}))]);
			};
			const builtinGroups = sandboxPathTemplates(localeId.toLowerCase().startsWith("en") ? "en" : "zh").map((template) => ({
				id: template.id,
				label: t(template.labelKey),
				entries: template.entries
			}));
			const userGroups = userTemplates.map((template) => ({
				id: template.id,
				label: template.name,
				entries: template.entries
			}));
			const builtinNames = builtinGroups.map((group) => group.label);
			const { copiedKey, copy } = useCopyFeedback();
			const copiedDraft = copiedKey === "sandbox-draft";
			const [templatesModalOpen, setTemplatesModalOpen] = (0, react.useState)(false);
			const renderPresetRow = (key, label, groups) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-sandbox-tpl-row",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-sandbox-tpl-label",
					children: label
				}), groups.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-sandbox-tpl-empty",
					children: key === "custom" ? t("sessionSettings.sandbox.templatesCustomEmpty") : t("sessionSettings.sandbox.templatesBuiltinEmpty")
				}) : groups.map((group) => {
					const additions = missingEntries(rows, group.entries);
					const exhausted = additions.length === 0;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: exhausted ? "ghost" : "secondary",
						size: "sm",
						disabled: isReadonly || exhausted,
						title: exhausted ? t("sessionSettings.sandbox.templatesApplied") : `+${additions.length}`,
						onClick: () => applyTemplate(group),
						children: exhausted ? `${group.label} · ${t("sessionSettings.sandbox.templatesApplied")}` : group.label
					}, group.id);
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-section-stack",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeSourceTabs, {
						scope,
						activeSourceMode: sourceMode,
						hasWorkspace: Boolean(currentWorkspaceId),
						onSelectMode: switchSource,
						baseId: "dsh-ss-sandbox-src",
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, {
						title: t("sessionSettings.sandbox.title"),
						description: t("sessionSettings.sandbox.subtitle")
					}),
					effectiveMode && effectiveMode !== "workspace-write" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "warn",
						role: "status",
						description: t("sessionSettings.sandbox.modeHint")
					}) : null,
					!currentWorkspaceId ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "info",
						role: "status",
						description: t("sessionSettings.sandbox.noWorkspaceHint")
					}) : null,
					skipped.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "warn",
						role: "alert",
						title: t("sessionSettings.sandbox.skippedTitle"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: "dsh-ss-banner-list",
							children: skipped.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: "dsh-ss-mono",
								children: entry.path
							}), `: ${entry.reason}`] }, entry.path))
						})
					}) : null,
					templatesError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "error",
						role: "alert",
						description: templatesError
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListHeader, {
						leading: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sessionSettings.sandbox.templatesLabel") }),
						trailing: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							disabled: rows.length === 0,
							icon: copiedDraft ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCheck, { size: 12 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopy, { size: 12 }),
							onClick: () => {
								const payload = formatSandboxEntries(fromDrafts(rows), t("sessionSettings.sandbox.templatesExportTitle"));
								copy(payload, "sandbox-draft");
							},
							children: copiedDraft ? t("sessionSettings.sandbox.templatesCopied") : t("sessionSettings.sandbox.templatesExport")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSettings, { size: 12 }),
							onClick: () => setTemplatesModalOpen(true),
							children: t("sessionSettings.sandbox.templatesManage")
						})] })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-sandbox-templates-body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dsh-ss-sandbox-hint",
								children: t("sessionSettings.sandbox.templatesHint")
							}),
							renderPresetRow("builtin", t("sessionSettings.sandbox.templatesBuiltin"), builtinGroups),
							renderPresetRow("custom", t("sessionSettings.sandbox.templatesCustom"), userGroups)
						]
					})] }),
					rows.length === 0 && isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolder, { size: 16 }),
						title: t("sessionSettings.sandbox.emptyInherited")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [rows.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
						muted: true,
						secondary: t("sessionSettings.sandbox.empty")
					}) : rows.map((row) => {
						const isArmed = armedRowKey === row.key;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
							actions: !isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: isArmed ? "danger" : "ghost",
								size: "sm",
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrash, { size: 13 }),
								"aria-label": isArmed ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove"),
								onClick: () => handleRemoveClick(row.key),
								onBlur: () => {
									if (isArmed) disarmRow();
								},
								children: isArmed ? t("sessionSettings.sandbox.removeConfirm") : t("sessionSettings.sandbox.remove")
							}) : void 0,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-sandbox-entry-fields",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									size: "sm",
									mono: true,
									value: row.path,
									disabled: isReadonly,
									placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
									onFocus: disarmRow,
									onChange: (event) => updateRow(row.key, { path: event.target.value })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									size: "sm",
									value: row.description ?? "",
									disabled: isReadonly,
									placeholder: t("sessionSettings.sandbox.descPlaceholder"),
									onFocus: disarmRow,
									onChange: (event) => updateRow(row.key, { description: event.target.value })
								})]
							})
						}, row.key);
					}), !isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
						actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "primary",
							size: "sm",
							disabled: !pathDraft.trim(),
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 13 }),
							onClick: addRow,
							children: t("sessionSettings.sandbox.add")
						}),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-sandbox-entry-fields",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
								size: "sm",
								mono: true,
								value: pathDraft,
								placeholder: t("sessionSettings.sandbox.pathPlaceholder"),
								onChange: (event) => setPathDraft(event.target.value),
								onKeyDown: (event) => {
									if (event.key === "Enter") addRow();
								}
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
								size: "sm",
								value: descDraft,
								placeholder: t("sessionSettings.sandbox.descPlaceholder"),
								onChange: (event) => setDescDraft(event.target.value),
								onKeyDown: (event) => {
									if (event.key === "Enter") addRow();
								}
							})]
						})
					}) : null] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-sandbox-hint",
						children: t("sessionSettings.sandbox.pathHint")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SandboxTemplatesModal, {
						open: templatesModalOpen,
						templates: userTemplates,
						builtinNames,
						error: templatesError,
						onClose: () => setTemplatesModalOpen(false),
						onCreate: onCreateTemplate,
						onRemove: onRemoveTemplate,
						t
					})
				]
			});
		}
		// src/client/skills/components/SkillCard.tsx
		function skillSourceBadgeVariant(sourceClass) {
			switch (sourceClass) {
				case "source-project": return "info";
				case "source-user": return "success";
				case "source-bundled": return "neutral";
				case "source-runtime": return "warn";
				default: return "outline";
			}
		}
		function SkillCard({ skill, isModelDisabled, isUserDisabled, showStatusBadges = false, isReadonly = false, isSessionContext = false, onToggleModelDisabled, onClick, t }) {
			const isRuntime = Boolean(skill.isRuntime);
			const { sourceClass, sourceLabel } = getSkillSourceMeta(skill, t);
			const canToggle = !isReadonly && (!isRuntime || isSessionContext);
			const showModelDisabledBadge = isModelDisabled && (showStatusBadges || !isRuntime);
			const showUserDisabledBadge = isUserDisabled && (showStatusBadges || !isRuntime);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
				interactive: true,
				muted: isModelDisabled,
				onToggle: onClick,
				leading: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-skill-icon-box",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSkill, { size: 15 })
				}),
				title: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-mono",
					children: skill.name
				}),
				badge: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: skillSourceBadgeVariant(sourceClass),
						children: sourceLabel
					}),
					showModelDisabledBadge ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "danger",
						children: t("sessionSettings.skills.modelInvocableDisabled")
					}) : null,
					showUserDisabledBadge ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "warn",
						children: t("sessionSettings.skills.userInvocableDisabled")
					}) : null
				] }),
				secondary: skill.description || void 0,
				actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: (event) => {
						event.stopPropagation();
						onClick();
					},
					children: t("sessionSettings.skills.detailBtn")
				}), onToggleModelDisabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
					checked: !isModelDisabled,
					disabled: !canToggle,
					label: `${skill.name}: ${t("sessionSettings.skills.modelInvocableTitle")}`,
					title: isRuntime && !isSessionContext ? t("sessionSettings.skills.runtimeNotice") : isModelDisabled ? t("sessionSettings.skills.modelInvocableDisabled") : t("sessionSettings.skills.modelInvocableEnabled"),
					onChange: (checked) => {
						onToggleModelDisabled(skill.name, !checked);
					},
					stopPropagation: true
				}) : null] })
			});
		}
		// src/client/session/sections/SessionSkillsSection.tsx
		function SessionSkillsSection({ scope = "session", skillsConfig, availableSkills, currentWorkspaceId, skillsSearch, refreshingSkills, effectiveDisabledModelSet, effectiveDisabledUserSet, policyFailures = [], onSkillsModeChange, onSkillsSearchChange, onRefreshSkills, onOpenSessionSkillModal, onToggleSkillModelDisabled, t }) {
			const activeSourceMode = sourceModeFor(scope, skillsConfig, Boolean(currentWorkspaceId));
			const isReadonly = isSourceReadonly(scope, activeSourceMode);
			const query = skillsSearch.trim().toLowerCase();
			const filteredSkills = query ? availableSkills.filter((skill) => skill.name.toLowerCase().includes(query) || (skill.description || "").toLowerCase().includes(query)) : availableSkills;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-section-stack",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScopeSourceTabs, {
						scope,
						activeSourceMode,
						hasWorkspace: Boolean(currentWorkspaceId),
						onSelectMode: onSkillsModeChange,
						baseId: "dsh-ss-skills-src",
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, {
						title: t("sessionSettings.section.skillsTitle"),
						actions: availableSkills.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "neutral",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-num",
								children: query ? t("sessionSettings.skills.matchedCount", {
									matched: filteredSkills.length,
									total: availableSkills.length
								}) : `${availableSkills.filter((s) => !effectiveDisabledModelSet.has(s.name)).length} / ${availableSkills.length}`
							})
						}) : void 0
					}),
					policyFailures.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "warn",
						role: "alert",
						title: t("sessionSettings.skills.policyFailuresTitle"),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: "dsh-ss-banner-list",
							children: policyFailures.map((failure) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
								className: "dsh-ss-mono",
								children: failure.name
							}), `: ${failure.reason}`] }, failure.name))
						})
					}) : null,
					availableSkills.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSkill, { size: 16 }),
						title: t("sessionSettings.section.skillsTitle"),
						description: t("sessionSettings.skills.empty"),
						action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							size: "sm",
							loading: refreshingSkills,
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 13 }),
							onClick: onRefreshSkills,
							children: t("sessionSettings.skills.refresh")
						})
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-toolbar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchInput, {
							value: skillsSearch,
							onChange: onSkillsSearchChange,
							placeholder: t("sessionSettings.skills.searchPlaceholder"),
							clearLabel: t("common.clear"),
							size: "sm",
							wrapperClassName: "dsh-ss-toolbar-search"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-ss-toolbar-actions",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								loading: refreshingSkills,
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 13 }),
								onClick: onRefreshSkills,
								children: refreshingSkills ? t("sessionSettings.skills.refreshing") : t("sessionSettings.skills.refresh")
							})
						})]
					}), filteredSkills.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSkill, { size: 16 }),
						title: t("sessionSettings.skills.noMatch")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: filteredSkills.map((skill) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillCard, {
						skill,
						isModelDisabled: effectiveDisabledModelSet.has(skill.name),
						isUserDisabled: effectiveDisabledUserSet.has(skill.name),
						showStatusBadges: true,
						isReadonly,
						isSessionContext: scope === "session",
						onToggleModelDisabled: onToggleSkillModelDisabled,
						onClick: () => onOpenSessionSkillModal(skill, isReadonly),
						t
					}, skill.name)) })] })
				]
			});
		}
		// src/client/mcp/components/McpPrimitivesTabs.tsx
		/**
		* The Tools / Resources / Prompts segmented tab strip shared by both the global
		* and session MCP management modals.
		*/
		function McpPrimitivesTabs({ active, onChange, items, ariaLabel }) {
			const baseId = (0, react.useId)();
			const tabs = items.map((item) => ({
				id: item.key,
				label: item.label,
				badge: typeof item.count === "number" && item.count > 0 ? item.count : void 0
			}));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
				tabs,
				activeTab: active,
				onChange,
				ariaLabel: ariaLabel ?? items.map((item) => item.label).join(" / "),
				baseId,
				size: "sm",
				className: "dsh-ss-mcp-primitive-tabs"
			});
		}
		// src/client/mcp/components/McpToolsModal.tsx
		function McpToolsModal({ open, server, busy = false, toolsDisabled = false, error, toolsList, disabledToolsSet, activeTab, onTabChange, tabCounts, resourcePanel, promptPanel, onToggleTool, onToggleAllTools, onRefresh, onClose, title, headerExtra, toolsHeader, footer, t }) {
			const [search, setSearch] = (0, react.useState)("");
			const [expandedSchemas, setExpandedSchemas] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [schemaModes, setSchemaModes] = (0, react.useState)({});
			const handleToggleSchema = (toolName) => {
				setExpandedSchemas((prev) => {
					const next = new Set(prev);
					if (next.has(toolName)) next.delete(toolName);
					else next.add(toolName);
					return next;
				});
			};
			const query = search.trim().toLowerCase();
			const filteredTools = toolsList.filter((tool) => {
				if (!query) return true;
				return tool.name.toLowerCase().includes(query) || Boolean(tool.description && tool.description.toLowerCase().includes(query));
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
				open: open && Boolean(server),
				onClose,
				title,
				headerExtra,
				closeLabel: t("mcpServers.primitives.close"),
				size: "lg",
				footer,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-tools-body",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpPrimitivesTabs, {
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
					}), activeTab === "tools" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-mcp-tab-content",
						children: [
							toolsHeader ?? null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-mcp-toolbar",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchInput, {
									size: "sm",
									value: search,
									onChange: setSearch,
									clearLabel: t("common.clear"),
									placeholder: t("mcpServers.toolsModal.searchPlaceholder"),
									wrapperClassName: "dsh-ss-mcp-toolbar-search"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-ss-mcp-toolbar-actions",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "secondary",
											size: "sm",
											disabled: busy || toolsDisabled || toolsList.length === 0,
											onClick: () => onToggleAllTools(true),
											children: t("mcpServers.toolsModal.enableAll")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "secondary",
											size: "sm",
											disabled: busy || toolsDisabled || toolsList.length === 0,
											onClick: () => onToggleAllTools(false),
											children: t("mcpServers.toolsModal.disableAll")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "secondary",
											size: "sm",
											loading: busy,
											icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
											title: t("mcpServers.actions.refresh"),
											onClick: onRefresh,
											children: busy ? t("mcpServers.actions.toolsFetching") : t("mcpServers.actions.refresh")
										})
									]
								})]
							}),
							busy ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkeletonList, {
								rows: 4,
								ariaLabel: t("mcpServers.actions.toolsFetching")
							}) : error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
								tone: "error",
								description: `${t("mcpServers.toolsModal.fetchFailed")}${error}`
							}) : toolsList.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
								title: t("mcpServers.toolsModal.serverNoTools"),
								action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									variant: "secondary",
									size: "sm",
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
									onClick: onRefresh,
									children: t("mcpServers.actions.refresh")
								})
							}) : filteredTools.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, { size: 16 }),
								title: t("mcpServers.toolsModal.empty")
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: filteredTools.map((tool) => {
								const isDisabled = disabledToolsSet.has(tool.name);
								const isSchemaExpanded = expandedSchemas.has(tool.name);
								const hasSchema = Boolean(tool.inputSchema && Object.keys(tool.inputSchema).length > 0);
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
									muted: isDisabled,
									className: "dsh-ss-mcp-tool-row",
									leading: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
										checked: !isDisabled,
										disabled: toolsDisabled,
										label: tool.name,
										title: !isDisabled ? t("mcpServers.toolsModal.statusEnabled") : t("mcpServers.toolsModal.statusDisabled"),
										onChange: () => onToggleTool(tool.name)
									}),
									title: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
										className: "dsh-ss-mcp-tool-name dsh-ss-mono",
										children: tool.name
									}),
									badge: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
										variant: !isDisabled ? "success" : "neutral",
										children: !isDisabled ? t("mcpServers.toolsModal.statusEnabled") : t("mcpServers.toolsModal.statusDisabled")
									}),
									meta: tool.description,
									actions: hasSchema ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										icon: isSchemaExpanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronDown, { size: 14 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronRight, { size: 14 }),
										"aria-expanded": isSchemaExpanded,
										onClick: () => handleToggleSchema(tool.name),
										children: isSchemaExpanded ? t("mcpServers.toolsModal.hideParameters") : t("mcpServers.toolsModal.parameters")
									}) : void 0,
									secondary: isSchemaExpanded && hasSchema ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SchemaViewer, {
										schema: tool.inputSchema,
										mode: schemaModes[tool.name] ?? "list",
										onModeChange: (nextMode) => setSchemaModes((prev) => ({
											...prev,
											[tool.name]: nextMode
										})),
										t
									}) : void 0
								}, tool.name);
							}) })
						]
					}) : activeTab === "resources" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-mcp-tab-content",
						children: resourcePanel
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-mcp-tab-content",
						children: promptPanel
					})]
				})
			});
		}
		// src/client/session/modals/SessionMcpToolsModal.tsx
		function SessionMcpToolsModal({ server, toolsMode, disabledToolsSet, fetching, error, toolsList, isReadonly = false, activeTab, onTabChange, tabCounts, resourcePanel, promptPanel, onToolsModeChange, onToggleTool, onToggleAllTools, onResetToDefault, onFetchTools, onClose, onApply, t }) {
			if (!server) return null;
			const protoLabel = server.transport === "stdio" ? "STDIO" : "Streamable HTTP";
			const connState = server.runtime?.connection?.state;
			const clientIssue = mcpClientIssueKind(server);
			const statusBadge = clientIssue ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
				variant: clientIssue === "waiting-authorization" || clientIssue === "waiting-credentials" ? "warn" : "danger",
				dot: clientIssue === "waiting-authorization" || clientIssue === "waiting-credentials" ? "warn" : "danger",
				children: clientIssue === "waiting-authorization" ? t("sessionSettings.mcp.clientStatus.waitingAuthorization") : clientIssue === "waiting-credentials" ? t("sessionSettings.mcp.clientStatus.waitingCredentials") : t("sessionSettings.mcp.clientStatus.failed")
			}) : connState === "connecting" || connState === "reconnecting" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
				variant: "info",
				dot: "active",
				children: t("sessionSettings.mcp.clientStatus.starting")
			}) : connState === "connected" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
				variant: "success",
				dot: "success",
				children: t("sessionSettings.mcp.clientStatus.connected")
			}) : null;
			const title = `${server.name} - ${activeTab === "tools" ? t("sessionSettings.toolsModal.title") : activeTab === "resources" ? t("mcpServers.primitives.titleResources") : t("mcpServers.primitives.titlePrompts")}`;
			const headerExtra = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ServerIcon, {
					server,
					serverInfo: server.serverInfo,
					transport: server.transport,
					size: 16
				}),
				server.id && server.id !== server.name ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-mcp-id",
					children: server.id
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					children: protoLabel
				}),
				statusBadge,
				toolsList.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
					variant: "neutral",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-num",
						children: t("sessionSettings.mcp.toolsCount", { count: toolsList.length })
					})
				}) : null
			] });
			const modeTabs = [{
				id: "global",
				label: t("sessionSettings.toolsModal.modeDefaultTitle")
			}, {
				id: "custom",
				label: t("sessionSettings.toolsModal.modeCustomTitle")
			}];
			const toolsHeader = !isReadonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-tools-mode-bar",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
					baseId: "dsh-ss-tools-mode",
					size: "sm",
					ariaLabel: t("sessionSettings.toolsModal.title"),
					tabs: modeTabs,
					activeTab: toolsMode,
					onChange: onToolsModeChange
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-tools-mode-desc",
					children: toolsMode === "custom" ? t("sessionSettings.toolsModal.modeCustomDesc") : t("sessionSettings.toolsModal.modeDefaultTitle")
				})]
			}) : void 0;
			const effectiveDisabledSet = isReadonly || toolsMode === "global" ? new Set(Array.isArray(server.disabledTools) ? server.disabledTools : []) : disabledToolsSet;
			const footer = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-modal-footer-split",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-modal-footer-group",
					children: activeTab === "tools" ? toolsMode === "custom" ? disabledToolsSet.size > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "warn",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-ss-num",
							children: t("sessionSettings.toolsModal.disabledCount", { count: disabledToolsSet.size })
						})
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "success",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-ss-num",
							children: t("sessionSettings.toolsModal.allEnabledCount", { total: toolsList.length })
						})
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "neutral",
						children: t("sessionSettings.toolsModal.modeDefaultTitle")
					}) : null
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-modal-footer-group",
					children: isReadonly || activeTab !== "tools" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: onClose,
						children: t("sessionSettings.skills.modalDoneBtn")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						toolsMode === "custom" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: onResetToDefault,
							children: t("sessionSettings.toolsModal.resetToDefault")
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							onClick: onClose,
							children: t("sessionSettings.toolsModal.cancel")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "primary",
							onClick: onApply,
							children: t("sessionSettings.action.confirmApply")
						})
					] })
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpToolsModal, {
				open: true,
				server,
				busy: fetching,
				error,
				toolsList,
				disabledToolsSet: effectiveDisabledSet,
				activeTab,
				onTabChange,
				tabCounts,
				resourcePanel,
				promptPanel,
				onToggleTool: (toolName) => {
					if (!isReadonly && toolsMode === "custom") onToggleTool(toolName);
				},
				onToggleAllTools: (enableAll) => {
					if (!isReadonly && toolsMode === "custom") onToggleAllTools(enableAll);
				},
				onRefresh: onFetchTools,
				onClose,
				title,
				headerExtra,
				toolsHeader,
				footer,
				t
			});
		}
		// src/client/mcp/components/McpResourcePanel.tsx
		function TemplateRow({ template, readState, onRead, onCopy, copiedKey, t }) {
			const [values, setValues] = (0, react.useState)({});
			const [expanded, setExpanded] = (0, react.useState)(false);
			const [touched, setTouched] = (0, react.useState)({});
			const missing = missingTemplateVariables(template.variableNames, values);
			const ready = isTemplateReady(template, values);
			const copyKey = `tplCopy:${template.uriTemplate}`;
			const read = readState(`tpl:${template.uriTemplate}`);
			const isThis = read.targetKey !== void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
				className: "dsh-ss-mcp-primitive-row",
				title: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
					className: "dsh-ss-mcp-tool-name dsh-ss-mono",
					children: template.name
				}),
				badge: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dsh-ss-mcp-row-badges",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "info",
						children: t("mcpServers.primitives.templateBadge")
					}), template.mimeType ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "neutral",
						className: "dsh-ss-mono",
						children: template.mimeType
					}) : null]
				}),
				meta: template.description,
				actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-actions",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopy, { size: 14 }),
						title: t("mcpServers.primitives.copyTemplate"),
						onClick: () => onCopy(template.uriTemplate, copyKey),
						children: copiedKey === copyKey ? t("mcpServers.primitives.copied") : t("mcpServers.primitives.copy")
					}), isThis && read.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						loading: read.loading,
						disabled: !ready,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
						title: ready ? t("mcpServers.primitives.refreshRead") : t("mcpServers.primitives.missingVars", { names: missing.join(", ") }),
						onClick: () => onRead({
							uriTemplate: template.uriTemplate,
							variables: values
						}),
						children: t("mcpServers.primitives.refreshRead")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "primary",
						size: "sm",
						loading: isThis && read.loading,
						disabled: !ready,
						title: ready ? t("mcpServers.primitives.readBtn") : t("mcpServers.primitives.missingVars", { names: missing.join(", ") }),
						onClick: () => {
							setExpanded(true);
							onRead({
								uriTemplate: template.uriTemplate,
								variables: values
							});
						},
						children: t("mcpServers.primitives.readBtn")
					})]
				}),
				secondary: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-detail",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
							className: "dsh-ss-mcp-primitive-uri dsh-ss-mono",
							children: template.uriTemplate
						}),
						template.variableNames.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-ss-mcp-primitive-vars",
							children: template.variableNames.map((name) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "dsh-ss-mcp-primitive-var",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-mcp-primitive-var-name dsh-ss-mono",
									children: name
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									size: "sm",
									mono: true,
									invalid: Boolean(touched[name] && missing.includes(name)),
									value: values[name] ?? "",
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
								})]
							}, name))
						}) : null,
						expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-ss-mcp-primitive-output",
							children: isThis && read.loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dsh-ss-mcp-output-hint",
								children: t("mcpServers.primitives.reading")
							}) : isThis && read.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
								tone: "error",
								description: read.error
							}) : isThis && read.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
								className: "dsh-ss-mcp-primitive-pre dsh-ss-mono",
								children: renderResourceContents(read.result.contents ?? [], t)
							}) : null
						}) : null
					]
				})
			});
		}
		function ResourceRow({ resource, readState, onRead, onCopy, copiedKey, t }) {
			const [expanded, setExpanded] = (0, react.useState)(false);
			const copyKey = `uriCopy:${resource.uri}`;
			const read = readState(`uri:${resource.uri}`);
			const isThis = read.targetKey !== void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
				className: "dsh-ss-mcp-primitive-row",
				title: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
					className: "dsh-ss-mcp-tool-name dsh-ss-mono",
					children: resourceLabel(resource)
				}),
				badge: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dsh-ss-mcp-row-badges",
					children: [resource.mimeType ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "neutral",
						className: "dsh-ss-mono",
						children: resource.mimeType
					}) : null, typeof resource.size === "number" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
						variant: "neutral",
						className: "dsh-ss-num",
						children: `${resource.size} B`
					}) : null]
				}),
				meta: resource.description,
				actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-actions",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopy, { size: 14 }),
						title: t("mcpServers.primitives.copyUri"),
						onClick: () => onCopy(resource.uri, copyKey),
						children: copiedKey === copyKey ? t("mcpServers.primitives.copied") : t("mcpServers.primitives.copy")
					}), isThis && read.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						loading: read.loading,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
						onClick: () => onRead({ uri: resource.uri }),
						children: t("mcpServers.primitives.refreshRead")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "primary",
						size: "sm",
						loading: isThis && read.loading,
						onClick: () => {
							setExpanded(true);
							onRead({ uri: resource.uri });
						},
						children: t("mcpServers.primitives.readBtn")
					})]
				}),
				secondary: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-detail",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
						className: "dsh-ss-mcp-primitive-uri dsh-ss-mono",
						children: resource.uri
					}), expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-mcp-primitive-output",
						children: isThis && read.loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-ss-mcp-output-hint",
							children: t("mcpServers.primitives.reading")
						}) : isThis && read.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "error",
							description: read.error
						}) : isThis && read.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
							className: "dsh-ss-mcp-primitive-pre dsh-ss-mono",
							children: renderResourceContents(read.result.contents ?? [], t)
						}) : null
					}) : null]
				})
			});
		}
		function McpResourcePanel({ resources, resourceTemplates, capabilities, loading, error, loaded, readState, onRefresh, onRead, onCopy, copiedKey, t }) {
			const [search, setSearch] = (0, react.useState)("");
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
			const toolbar = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-mcp-toolbar",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchInput, {
					size: "sm",
					value: search,
					onChange: setSearch,
					clearLabel: t("common.clear"),
					placeholder: t("mcpServers.primitives.searchPlaceholder"),
					wrapperClassName: "dsh-ss-mcp-toolbar-search"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-mcp-toolbar-actions",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						loading,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
						title: t("mcpServers.actions.refresh"),
						onClick: onRefresh,
						children: loading ? t("mcpServers.actions.toolsFetching") : t("mcpServers.actions.refresh")
					})
				})]
			});
			if (loading) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkeletonList, {
				rows: 3,
				ariaLabel: t("mcpServers.actions.toolsFetching")
			})] });
			if (error) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
				tone: "error",
				description: error
			})] });
			if (!declared) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
				title: t("mcpServers.primitives.resourcesUnsupported"),
				action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					size: "sm",
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
					onClick: onRefresh,
					children: t("mcpServers.primitives.fetchBtn")
				})
			})] });
			if (total === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
				title: loaded ? t("mcpServers.primitives.resourcesEmpty") : t("mcpServers.primitives.notFetched"),
				action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					size: "sm",
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
					onClick: onRefresh,
					children: t("mcpServers.primitives.fetchBtn")
				})
			})] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, filteredResources.length === 0 && filteredTemplates.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, { size: 16 }),
				title: t("sessionSettings.skills.noMatch")
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-mcp-primitive-groups",
				children: [filteredResources.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-group",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, { title: t("mcpServers.primitives.resourcesTitle", { count: filteredResources.length }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: filteredResources.map((resource) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ResourceRow, {
						resource,
						readState,
						onRead,
						onCopy,
						copiedKey,
						t
					}, resource.uri)) })]
				}) : null, filteredTemplates.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-group",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, { title: t("mcpServers.primitives.templatesTitle", { count: filteredTemplates.length }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: filteredTemplates.map((template) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TemplateRow, {
						template,
						readState,
						onRead,
						onCopy,
						copiedKey,
						t
					}, template.uriTemplate)) })]
				}) : null]
			})] });
		}
		// src/client/mcp/components/McpPromptPanel.tsx
		function PromptRow({ prompt, result, onGet, onCopy, copiedKey, t }) {
			const [values, setValues] = (0, react.useState)({});
			const [expanded, setExpanded] = (0, react.useState)(false);
			const [view, setView] = (0, react.useState)("blocks");
			const viewTabsId = (0, react.useId)();
			const args = prompt.arguments ?? [];
			const copyKey = `promptCopy:${prompt.name}`;
			const rowResult = result?.targetName === prompt.name ? result : void 0;
			const transcript = rowResult?.result ? renderPromptMessages(rowResult.result.messages ?? [], t) : "";
			const viewTabs = [{
				id: "blocks",
				label: t("mcpServers.primitives.viewBlocks")
			}, {
				id: "raw",
				label: t("mcpServers.toolsModal.viewRaw")
			}];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
				className: "dsh-ss-mcp-primitive-row",
				title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dsh-ss-mcp-row-identity",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
						className: "dsh-ss-mcp-tool-name dsh-ss-mono",
						children: prompt.title || prompt.name
					}), prompt.title && prompt.title !== prompt.name ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
						className: "dsh-ss-mcp-row-id dsh-ss-mono",
						children: prompt.name
					}) : null]
				}),
				badge: args.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
					variant: "neutral",
					className: "dsh-ss-num",
					children: t("mcpServers.primitives.argCount", { count: args.length })
				}) : void 0,
				meta: prompt.description,
				actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-actions",
					children: [rowResult?.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCopy, { size: 14 }),
						title: t("mcpServers.primitives.copyFullText"),
						onClick: () => onCopy(transcript, copyKey),
						children: copiedKey === copyKey ? t("mcpServers.primitives.copied") : t("mcpServers.primitives.copyFullText")
					}) : null, rowResult?.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						loading: rowResult.loading,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
						onClick: () => {
							setExpanded(true);
							onGet(prompt.name, values);
						},
						children: t("mcpServers.primitives.refreshPrompt")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "primary",
						size: "sm",
						loading: Boolean(rowResult?.loading),
						onClick: () => {
							setExpanded(true);
							onGet(prompt.name, values);
						},
						children: t("mcpServers.primitives.getPromptBtn")
					})]
				}),
				secondary: args.length > 0 || expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-primitive-detail",
					children: [args.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-mcp-primitive-vars",
						children: args.map((arg) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "dsh-ss-mcp-primitive-var",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-ss-mcp-primitive-var-name dsh-ss-mono",
								children: arg.required ? `${arg.name} *` : arg.name
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
								size: "sm",
								mono: true,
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
							})]
						}, arg.name))
					}) : null, expanded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-ss-mcp-primitive-output",
						children: rowResult?.loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-ss-mcp-output-hint",
							children: t("mcpServers.primitives.gettingPrompt")
						}) : rowResult?.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "error",
							description: rowResult.error
						}) : rowResult?.result ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-mcp-prompt-result",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dsh-ss-mcp-prompt-result-head",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tabs, {
										tabs: viewTabs,
										activeTab: view,
										onChange: setView,
										ariaLabel: prompt.name,
										baseId: viewTabsId,
										size: "sm"
									})
								}),
								rowResult.result.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dsh-ss-mcp-output-hint",
									children: rowResult.result.description
								}) : null,
								view === "raw" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
									className: "dsh-ss-mcp-primitive-pre dsh-ss-mono",
									children: JSON.stringify(rowResult.result.messages ?? [], null, 2)
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dsh-ss-mcp-messages",
									children: (rowResult.result.messages ?? []).map((message, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: `dsh-ss-mcp-message dsh-ss-mcp-message--${message.role}`,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "dsh-ss-mcp-message-role dsh-ss-mono",
											children: message.role
										}), message.blocks.map((block, blockIndex) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "dsh-ss-mcp-message-block",
											children: block.type === "text" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
												className: "dsh-ss-mcp-message-pre dsh-ss-mono",
												children: describePromptBlock(block, t)
											}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
												className: "dsh-ss-mcp-output-hint",
												children: describePromptBlock(block, t)
											})
										}, blockIndex))]
									}, `${message.role}-${index}`))
								})
							]
						}) : null
					}) : null]
				}) : void 0
			});
		}
		function McpPromptPanel({ prompts, capabilities, loading, error, loaded, result, onRefresh, onGet, onCopy, copiedKey, t }) {
			const [search, setSearch] = (0, react.useState)("");
			const term = search.trim().toLowerCase();
			const filtered = prompts.filter((prompt) => !term || prompt.name.toLowerCase().includes(term) || (prompt.title ?? "").toLowerCase().includes(term) || (prompt.description ?? "").toLowerCase().includes(term));
			const declared = capabilities?.prompts === true;
			const toolbar = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-ss-mcp-toolbar",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchInput, {
					size: "sm",
					value: search,
					onChange: setSearch,
					clearLabel: t("common.clear"),
					placeholder: t("mcpServers.primitives.searchPromptPlaceholder"),
					wrapperClassName: "dsh-ss-mcp-toolbar-search"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-mcp-toolbar-actions",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						loading,
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
						title: t("mcpServers.actions.refresh"),
						onClick: onRefresh,
						children: loading ? t("mcpServers.actions.toolsFetching") : t("mcpServers.actions.refresh")
					})
				})]
			});
			if (loading) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkeletonList, {
				rows: 3,
				ariaLabel: t("mcpServers.actions.toolsFetching")
			})] });
			if (error) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
				tone: "error",
				description: error
			})] });
			if (!declared) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
				title: t("mcpServers.primitives.promptsUnsupported"),
				action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					size: "sm",
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
					onClick: onRefresh,
					children: t("mcpServers.primitives.fetchBtn")
				})
			})] });
			if (prompts.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
				title: loaded ? t("mcpServers.primitives.promptsEmpty") : t("mcpServers.primitives.notFetched"),
				action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					size: "sm",
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 14 }),
					onClick: onRefresh,
					children: t("mcpServers.primitives.fetchBtn")
				})
			})] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [toolbar, filtered.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, { size: 16 }),
				title: t("sessionSettings.skills.noMatch")
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListShell, { children: filtered.map((prompt) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PromptRow, {
				prompt,
				result,
				onGet,
				onCopy,
				copiedKey,
				t
			}, prompt.name)) })] });
		}
		// src/client/mcp/discovery.ts
		/**
		* Probe one server over a single connection (optionally remounting its client).
		*
		* @param server - the connection-relevant fields (discovered lists are output).
		* @param options - pass `{ remount: true }` to also rebuild the official client.
		* @returns the discovery, probe verdict, and any remount status; never throws.
		*/
		async function probeServer(server, options) {
			try {
				const res = await fetch(API_ENDPOINTS.mcpServersProbe, {
					method: API_METHODS.mcpServersProbe,
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						server,
						...options?.remount ? { remount: true } : {}
					}),
					...options?.signal ? { signal: options.signal } : {}
				});
				const data = await res.json();
				if (!res.ok || !data?.ok) return {
					ok: false,
					message: data?.message || data?.error || void 0,
					...data?.status ? { status: data.status } : {}
				};
				return {
					ok: true,
					message: data.message,
					discovery: discoveryFromResponse(data),
					...data.status ? { status: data.status } : {},
					...data.server ? { server: data.server } : {},
					...data.remount ? { remount: data.remount } : {}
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
						const detail = data?.message || data?.error;
						setState({
							status: "error",
							message: detail ? `${t("mcpServers.primitives.fetchFailed")}${detail}` : t("mcpServers.primitives.fetchFailed")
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
		// src/client/skills/components/SkillDetailModal.tsx
		function SkillDetailModal({ skill, detail, isModelDisabled, isUserDisabled, loadingContent, isSessionContext = false, isReadonly = false, saving = false, onSave, onClose, t }) {
			const [localModelDisabled, setLocalModelDisabled] = (0, react.useState)(isModelDisabled);
			const [localUserDisabled, setLocalUserDisabled] = (0, react.useState)(isUserDisabled);
			(0, react.useEffect)(() => {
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
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
				open: true,
				size: "lg",
				onClose,
				title: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-ss-mono",
					children: skill.name
				}),
				titleIcon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSkill, { size: 16 }),
				headerExtra: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
					variant: skillSourceBadgeVariant(sourceClass),
					children: sourceLabel
				}),
				closeLabel: t("sessionSettings.action.close"),
				footer: canToggle && onSave ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: saving,
					onClick: onClose,
					children: t("sessionSettings.skills.modalCancelBtn")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "primary",
					loading: saving,
					onClick: handleSave,
					children: saving ? t("sessionSettings.skills.modalSavingBtn") : t("sessionSettings.skills.modalSaveBtn")
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					variant: "primary",
					onClick: onClose,
					children: t("sessionSettings.skills.modalDoneBtn")
				}),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-skill-modal-body",
					children: [
						isRuntime && !isSessionContext ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "info",
							description: t("sessionSettings.skills.runtimeNotice")
						}) : null,
						skill.description || skill.path || skill.whenToUse ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-skill-meta-card",
							children: [
								skill.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dsh-ss-skill-meta-desc",
									children: skill.description
								}) : null,
								skill.whenToUse ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-ss-skill-meta-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-skill-meta-label",
										children: t("sessionSettings.skills.whenToUseLabel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-skill-meta-value",
										children: skill.whenToUse
									})]
								}) : null,
								skill.path ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dsh-ss-skill-meta-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-skill-meta-label",
										children: t("sessionSettings.skills.pathLabel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
										className: "dsh-ss-skill-meta-path",
										children: skill.path
									})]
								}) : null
							]
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-skill-modal-section",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, { title: t("sessionSettings.skills.rulesSectionTitle") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
								title: t("sessionSettings.skills.modelInvocableTitle"),
								secondary: t("sessionSettings.skills.modelInvocableDesc"),
								actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
									checked: !localModelDisabled,
									disabled: !canToggle || saving,
									label: t("sessionSettings.skills.modelInvocableTitle"),
									onChange: (checked) => setLocalModelDisabled(!checked)
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
								title: t("sessionSettings.skills.userInvocableTitle"),
								secondary: t("sessionSettings.skills.userInvocableDesc"),
								actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
									checked: !localUserDisabled,
									disabled: !canToggle || saving,
									label: t("sessionSettings.skills.userInvocableTitle"),
									onChange: (checked) => setLocalUserDisabled(!checked)
								})
							})] })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-skill-modal-section",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SectionHeader, { title: t("sessionSettings.skills.instructionsSectionTitle") }), loadingContent ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-skill-loading",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconLoading, { size: 14 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sessionSettings.skills.loadingContent") })]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
								className: "dsh-ss-skill-pre",
								children: detail.content || t("sessionSettings.skills.noInstructions")
							})]
						})
					]
				})
			});
		}
		// src/client/session/styles.ts
		/**
		* Co-located stylesheet for `src/client/session/`.
		*
		* Every selector uses the `.dsh-ss-*` prefix and host `--dsw-*` / `--ds-*` /
		* `--dsh-*` tokens only. Zero hardcoded hex/rgba, zero font-weight > 500.
		*/
		const SESSION_STYLES = `
/* ---- Session page layout ---- */
.dsh-ss-session-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 10px 20px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
  flex: none;
}

.dsh-ss-session-header-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  min-width: 0;
  flex: 1 1 240px;
}

.dsh-ss-session-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

.dsh-ss-session-header-right {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: none;
}

.dsh-ss-session-id-chip,
.dsh-ss-session-ws-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-xs);
  corner-shape: round;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  min-width: 0;
}

.dsh-ss-session-id-chip {
  font-family: var(--ds-font-family-code);
  max-width: min(460px, 46vw);
  flex: 0 1 auto;
  cursor: pointer;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-session-ws-chip {
  max-width: 240px;
  flex: 0 1 auto;
}

.dsh-ss-session-id-chip:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (hover: hover) {
  .dsh-ss-session-id-chip:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l4);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-session-id-chip.is-copied {
  color: var(--dsw-alias-state-success-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, var(--dsw-alias-border-l3));
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);
}

.dsh-ss-session-chip-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-ss-session-workspace {
  flex: 1 1 0%;
  min-height: 0;
  min-width: 0;
  display: grid;
  grid-template-columns: 212px minmax(0, 1fr);
  overflow: hidden;
}

.dsh-ss-session-sidebar {
  background: var(--dsw-alias-bg-layer-1);
  border-right: 0.5px solid var(--dsw-alias-border-l3);
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
}

.dsh-ss-sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-ss-sidebar-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 36px;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  corner-shape: round;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;
  white-space: nowrap;
  min-width: 0;
  cursor: pointer;
  transition:
    background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    color var(--ds-transition-duration-fast) var(--ds-ease-in-out),
    box-shadow var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-sidebar-item::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 50%;
  width: 2.5px;
  height: 14px;
  border-radius: 999px;
  corner-shape: round;
  background: transparent;
  transform: translateY(-50%);
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-sidebar-item:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

@media (hover: hover) {
  .dsh-ss-sidebar-item:not(.is-active):hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-sidebar-item.is-active {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
}

.dsh-ss-sidebar-item.is-active::before {
  background: var(--dsw-alias-brand-primary);
}

.dsh-ss-sidebar-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: inherit;
}

.dsh-ss-sidebar-label {
  flex: 1 1 0%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-ss-sidebar-dot {
  display: inline-flex;
  align-items: center;
  flex: none;
  margin-left: auto;
}

.dsh-ss-sidebar-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin-left: auto;
  font-size: 11px;
  font-weight: 400;
  line-height: 16px;
  padding: 1px 7px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}

.dsh-ss-session-scope-hint {
  margin-top: auto;
  padding: 10px 8px 2px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-session-main {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-session-notice-wrap {
  padding: 12px 24px 0;
  flex: none;
}

.dsh-ss-session-scroll {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dsh-ss-session-main:has(.dsh-ss-session-changebar-wrap) .dsh-ss-session-scroll {
  padding-bottom: 80px;
}

.dsh-ss-section-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-ss-session-changebar-wrap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
  padding: 12px 24px 16px;
  pointer-events: none;
}

.dsh-ss-session-changebar-wrap > .dsh-ss-change-bar {
  pointer-events: auto;
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-specific-menu);
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter);
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  box-shadow: var(--dsw-elevation-panel);
}

/* ---- Shared source-tabs strip ---- */
.dsh-ss-source-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-source-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}

.dsh-ss-source-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

/* ---- Model section ---- */
.dsh-ss-model-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  padding: 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-official-routes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.dsh-ss-route-code {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
}

.dsh-ss-banner-list {
  margin: 4px 0 0;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  line-height: 18px;
}

/* ---- Session MCP section ---- */
.dsh-ss-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  min-width: 0;
}

.dsh-ss-toolbar-search {
  flex: 1 1 220px;
  max-width: 360px;
  min-width: 0;
}

.dsh-ss-toolbar-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-ss-mcp-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

.dsh-ss-mcp-id {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-mcp-target {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.dsh-ss-mcp-status-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-xs);
  corner-shape: round;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-mcp-status-btn--warn {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, transparent);
}

.dsh-ss-mcp-status-btn--danger {
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);
}

.dsh-ss-mcp-status-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-ss-mcp-status-btn:not(:disabled):hover {
    opacity: 0.85;
  }
}

.dsh-ss-mcp-issue-text {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.dsh-ss-mcp-issue-text--warn {
  color: var(--dsw-alias-state-warn-primary);
}

.dsh-ss-mcp-issue-text--danger {
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-mcp-issue-text--success {
  color: var(--dsw-alias-state-success-primary);
}

.dsh-ss-mcp-issue-text--info {
  color: var(--dsw-alias-state-business-primary);
}

/* ---- Sandbox section ---- */
.dsh-ss-sandbox-templates-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
}

.dsh-ss-sandbox-tpl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
}

.dsh-ss-sandbox-tpl-label {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  min-width: 72px;
  flex: none;
}

.dsh-ss-sandbox-tpl-empty {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-sandbox-entry-fields {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-sandbox-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

/* ---- Sandbox templates modal ---- */
.dsh-ss-tpl-modal-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-ss-tpl-modal-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-ss-tpl-import-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-modal-footer-split {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}

.dsh-ss-modal-footer-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

/* ---- Session MCP tools modal header bar ---- */
.dsh-ss-tools-mode-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-tools-mode-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

/* ---- Responsive rules ---- */
@container session-settings (max-width: 720px) {
  .dsh-ss-session-header {
    padding: 10px 14px;
  }
  .dsh-ss-session-scroll {
    padding: 12px 14px 20px;
  }
  .dsh-ss-session-notice-wrap,
  .dsh-ss-session-changebar-wrap {
    padding-left: 14px;
    padding-right: 14px;
  }
  .dsh-ss-model-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container session-settings (max-width: 640px) {
  .dsh-ss-session-workspace {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(0, 1fr);
  }
  .dsh-ss-session-sidebar {
    flex-direction: row;
    align-items: center;
    padding: 8px 12px;
    gap: 8px;
    border-right: none;
    border-bottom: 0.5px solid var(--dsw-alias-border-l3);
    overflow-x: auto;
    overflow-y: hidden;
  }
  .dsh-ss-sidebar-list {
    flex-direction: row;
    align-items: center;
    gap: 4px;
    flex: none;
  }
  .dsh-ss-sidebar-item {
    width: auto;
    flex: none;
    min-height: 32px;
    padding: 5px 10px;
    gap: 6px;
  }
  .dsh-ss-sidebar-item::before {
    display: none;
  }
  .dsh-ss-sidebar-label {
    flex: none;
  }
  .dsh-ss-sidebar-dot,
  .dsh-ss-sidebar-badge {
    margin-left: 0;
  }
  .dsh-ss-session-scope-hint {
    margin-top: 0;
    padding: 0 0 0 8px;
    border-top: none;
    border-left: 0.5px solid var(--dsw-alias-border-l3);
    white-space: nowrap;
    flex: none;
  }
}

@container session-settings (max-width: 560px) {
  .dsh-ss-sandbox-entry-fields {
    grid-template-columns: minmax(0, 1fr);
  }
  .dsh-ss-sandbox-tpl-label {
    min-width: 0;
    flex-basis: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-session-id-chip,
  .dsh-ss-sidebar-item,
  .dsh-ss-sidebar-item::before,
  .dsh-ss-mcp-status-btn {
    transition: none;
  }
}
`;
		// src/client/session/index.tsx
		function SessionSettingsViewPage(props) {
			const { sessionId, onClose } = props;
			const localeRuntime = useLocaleRuntime(props.locale);
			const t = props.locale ? localeRuntime.t : props.t;
			const localeId = localeRuntime.localeId;
			const settings = useSessionSettings({
				...props,
				t
			});
			const catalogs = useSessionCatalogs({
				...props,
				t
			}, sessionId);
			const sandboxTemplates = useSandboxTemplates();
			const [activeNav, setActiveNav] = (0, react.useState)("model");
			const [resetConfirmOpen, setResetConfirmOpen] = (0, react.useState)(false);
			const [sessionToolsReadonly, setSessionToolsReadonly] = (0, react.useState)(false);
			const [sessionSkillReadonly, setSessionSkillReadonly] = (0, react.useState)(false);
			const [primitiveTab, setPrimitiveTab] = (0, react.useState)("tools");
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
			const effectiveSandbox = settings.effective("sandbox");
			const effectiveSkills = settings.effective("skills");
			const effectiveMcp = settings.effective("mcp");
			const effectiveDisabledModelSet = new Set(effectiveSkills.disabledModelSkills ?? []);
			const effectiveDisabledUserSet = new Set(effectiveSkills.disabledUserSkills ?? []);
			const effectiveActiveSkillsCount = catalogs.skills.filter((s) => !effectiveDisabledModelSet.has(s.name)).length;
			const effectiveActiveMcpCount = (effectiveMcp.enabledServerIds ?? []).length;
			const sandboxSourceMode = sourceModeFor(settings.scope, sandboxConfig, Boolean(currentWorkspaceId));
			const notice = settings.notice ?? catalogs.notice;
			(0, react.useEffect)(() => {
				if (activeNav === "mcp") catalogs.reloadServers();
			}, [activeNav, catalogs.reloadServers]);
			const handleSave = async () => {
				await settings.handleSave();
				catalogs.reloadServers();
			};
			const handleConfirmReset = async () => {
				setResetConfirmOpen(false);
				await settings.handleResetToDefault();
				catalogs.reloadServers();
			};
			const resolveScopeLayers = (domain, value) => {
				const own = {
					general: domain === "general" ? value : {},
					subagentModel: {},
					mcp: {},
					skills: {},
					sandbox: domain === "sandbox" ? value : {}
				};
				return {
					session: settings.scope === "session" ? own : void 0,
					workspace: settings.scope === "workspace" ? own : settings.scope === "session" ? workspaceSettings : void 0,
					global: settings.scope === "global" ? own : globalConfig
				};
			};
			const handleGeneralModeChange = (mode) => {
				if (mode === "custom") {
					const { session, workspace, global } = resolveScopeLayers("general", generalConfig);
					const currentEffective = resolveEffectiveGeneral(session, workspace, global);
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
				const efforts = (catalogs.providers.find((g) => g.id === currentProvider)?.models?.find((m) => m.id === modelId))?.reasoning?.efforts ?? [];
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
					const { session, workspace, global } = resolveScopeLayers("sandbox", sandboxConfig);
					const effective = resolveEffectiveSandbox(session, workspace, global);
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
			const handleToggleSkillModelDisabled = (skillName, nextDisabled) => {
				const nextModel = new Set(effectiveDisabledModelSet);
				if (nextDisabled) nextModel.add(skillName);
				else nextModel.delete(skillName);
				setSkillsConfig({
					...skillsConfig,
					mode: settings.scope === "global" ? void 0 : "custom",
					disabledModelSkills: Array.from(nextModel),
					disabledUserSkills: Array.from(effectiveDisabledUserSet)
				});
			};
			const [sessionToolsModalServer, setSessionToolsModalServer] = (0, react.useState)(null);
			const [sessionToolsMode, setSessionToolsMode] = (0, react.useState)("global");
			const [sessionDisabledToolsSet, setSessionDisabledToolsSet] = (0, react.useState)(/* @__PURE__ */ new Set());
			const applySessionDiscovery = (0, react.useCallback)((discovery, serverId) => {
				const id = serverId ?? sessionToolsModalServer?.id;
				if (!id) return;
				const patch = serverPatch(discovery);
				setSessionToolsModalServer((prev) => prev && prev.id === id ? {
					...prev,
					...patch
				} : prev);
			}, [sessionToolsModalServer?.id]);
			const handleOpenSessionToolsModal = (server, isReadonly) => {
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
					mode: settings.scope === "global" ? void 0 : "custom",
					enabledServerIds: enabled.includes(serverId) ? enabled : [...enabled, serverId],
					toolsMode: nextToolsMode,
					disabledTools: nextDisabledTools
				});
				handleCloseSessionToolsModal();
			};
			const [sessionSkillModalTarget, setSessionSkillModalTarget] = (0, react.useState)(null);
			const [skillsContentMap, setSkillsContentMap] = (0, react.useState)({});
			const [skillsLoadingMap, setSkillsLoadingMap] = (0, react.useState)({});
			const [skillsSearch, setSkillsSearch] = (0, react.useState)("");
			const handleSaveSessionSkillModal = (skillName, modelDisabled, userDisabled) => {
				const nextModel = new Set(effectiveDisabledModelSet);
				const nextUser = new Set(effectiveDisabledUserSet);
				if (modelDisabled) nextModel.add(skillName);
				else nextModel.delete(skillName);
				if (userDisabled) nextUser.add(skillName);
				else nextUser.delete(skillName);
				setSkillsConfig({
					...skillsConfig,
					mode: settings.scope === "global" ? void 0 : "custom",
					disabledModelSkills: Array.from(nextModel),
					disabledUserSkills: Array.from(nextUser)
				});
				setSessionSkillModalTarget(null);
			};
			const handleOpenSessionSkillModal = async (skill, isReadonly) => {
				setSessionSkillReadonly(Boolean(isReadonly));
				setSessionSkillModalTarget(skill);
				const skillName = skill.name;
				if (skillsContentMap[skillName]?.content) return;
				setSkillsLoadingMap((prev) => ({
					...prev,
					[skillName]: true
				}));
				try {
					const params = new URLSearchParams({ name: skillName });
					if (sessionId) params.set("sessionId", sessionId);
					const res = await fetch(`${API_ENDPOINTS.skillsContent}?${params.toString()}`);
					const body = await res.json();
					const content = res.ok && body?.ok && body.skill?.content ? body.skill.content : res.ok ? t("sessionSettings.skills.noContent") : t("sessionSettings.skills.loadError");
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
			const scopeLabel = t(`sessionSettings.scopeTabs.${settings.scope}`);
			const disabledScopeHint = !settings.sessionScopeAvailable ? t("sessionSettings.scopeTabs.sessionDisabledHint") : !settings.workspaceScopeAvailable ? t("sessionSettings.scopeTabs.workspaceDisabledHint") : void 0;
			const navItems = [
				{
					id: "general",
					label: t("sessionSettings.nav.generalTitle"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSettings, { size: 14 })
				},
				{
					id: "model",
					label: t("sessionSettings.nav.modelTitle"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconCpu, { size: 14 }),
					dot: modelConfig.mode === "custom" && modelConfig.inherit === false ? "active" : void 0
				},
				{
					id: "mcp",
					label: t("sessionSettings.nav.mcpTitle"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconServer, { size: 14 }),
					badge: effectiveActiveMcpCount
				},
				{
					id: "skills",
					label: t("sessionSettings.nav.skillsTitle"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSkill, { size: 14 }),
					badge: catalogs.skills.length > 0 ? `${effectiveActiveSkillsCount}/${catalogs.skills.length}` : "0"
				},
				{
					id: "sandbox",
					label: t("sessionSettings.nav.sandboxTitle"),
					icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconFolder, { size: 14 }),
					badge: (effectiveSandbox?.allow ?? []).length
				}
			];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PortalProvider, {
				useDocumentPortal: props.useDocumentPortal,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(PageShell, {
					mode: props.mode ?? "conversation-view",
					ariaLabel: t("sessionSettings.title"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(HeaderBar, {
							activeScope: settings.scope,
							onSelectScope: (next) => settings.select(next),
							dirtyScopes: settings.dirtyScopes,
							canEditSessionScope: settings.sessionScopeAvailable,
							canEditWorkspaceScope: settings.workspaceScopeAvailable,
							sessionId,
							copiedId: settings.copiedId,
							currentWorkspaceTitle: settings.workspaceTitle,
							showResetButton,
							resetLabel,
							saving: settings.saving,
							onResetClick: () => setResetConfirmOpen(true),
							onCopySessionId: () => void settings.copySessionId(),
							onClose,
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-session-workspace",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionSidebar, {
								baseId: "dsh-ss-domain",
								ariaLabel: t("sessionSettings.title"),
								items: navItems,
								activeNav,
								onSelect: setActiveNav,
								hint: disabledScopeHint
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-session-main",
								children: [
									notice ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dsh-ss-session-notice-wrap",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
											tone: notice.kind === "success" ? "success" : "error",
											role: notice.kind === "success" ? "status" : "alert",
											description: notice.message
										})
									}) : null,
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-session-scroll",
										id: `dsh-ss-domain-panel-${activeNav}`,
										role: "tabpanel",
										"aria-labelledby": `dsh-ss-domain-tab-${activeNav}`,
										children: [
											activeNav === "general" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GeneralSection, {
												scope: settings.scope,
												generalConfig,
												currentWorkspaceId,
												workspaceSettings,
												globalConfig,
												onGeneralModeChange: handleGeneralModeChange,
												onCopyConfigOnForkChange: handleCopyConfigOnForkChange,
												t
											}) : null,
											activeNav === "model" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SubagentModelSection, {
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
											}) : null,
											activeNav === "mcp" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionMcpSection, {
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
											}) : null,
											activeNav === "skills" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionSkillsSection, {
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
												onRefreshSkills: () => void catalogs.reloadSkills(),
												onOpenSessionSkillModal: (skill, ro) => void handleOpenSessionSkillModal(skill, ro),
												onToggleSkillModelDisabled: handleToggleSkillModelDisabled,
												policyFailures: catalogs.skillsPolicyFailures,
												t
											}) : null,
											activeNav === "sandbox" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionSandboxSection, {
												scope: settings.scope,
												sandboxConfig,
												currentWorkspaceId,
												workspaceSettings,
												globalConfig,
												skipped: catalogs.sandboxSkipped,
												effectiveMode: catalogs.sandboxCapability?.effectiveMode,
												activeSourceMode: sandboxSourceMode,
												localeId,
												onChange: handleSandboxChange,
												onSourceModeChange: handleSandboxSourceModeChange,
												templates: sandboxTemplates.templates,
												onCreateTemplate: sandboxTemplates.save,
												onRemoveTemplate: sandboxTemplates.remove,
												templatesError: sandboxTemplates.error,
												t
											}) : null
										]
									}),
									settings.isDirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dsh-ss-session-changebar-wrap",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChangeBar, {
											visible: true,
											regionLabel: t("sessionSettings.changeBar.label"),
											summaryText: t("sessionSettings.changeBar.summary", { scope: scopeLabel }),
											actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "sm",
												disabled: settings.saving,
												onClick: settings.handleDiscard,
												children: t("sessionSettings.changeBar.discard")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
												variant: "primary",
												size: "sm",
												loading: settings.saving,
												onClick: () => void handleSave(),
												children: settings.saving ? t("sessionSettings.action.saving") : t("sessionSettings.changeBar.save")
											})] })
										})
									}) : null
								]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
							open: resetConfirmOpen,
							variant: "danger",
							title: t("sessionSettings.resetConfirm.title"),
							description: t("sessionSettings.resetConfirm.message"),
							cancelLabel: t("sessionSettings.resetConfirm.cancel"),
							confirmLabel: t("sessionSettings.resetConfirm.confirm"),
							closeLabel: t("sessionSettings.action.close"),
							loading: settings.saving,
							onCancel: () => setResetConfirmOpen(false),
							onConfirm: () => void handleConfirmReset()
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionMcpToolsModal, {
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
							resourcePanel: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpResourcePanel, {
								resources: discovery.lists.resources,
								resourceTemplates: discovery.lists.resourceTemplates,
								capabilities: discovery.lists.capabilities,
								loading: discoveryStatus === "loading",
								error: discoveryError,
								loaded: discoveryStatus === "ready",
								readState: mcp.readState,
								onRefresh: () => void refreshDiscovery(),
								onRead: mcp.readResource,
								onCopy: (text, key) => void copy(text, key),
								copiedKey,
								t
							}),
							promptPanel: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpPromptPanel, {
								prompts: discovery.lists.prompts,
								capabilities: discovery.lists.capabilities,
								loading: discoveryStatus === "loading",
								error: discoveryError,
								loaded: discoveryStatus === "ready",
								result: mcp.promptGet,
								onRefresh: () => void refreshDiscovery(),
								onGet: mcp.getPrompt,
								onCopy: (text, key) => void copy(text, key),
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
							onFetchTools: () => void refreshDiscovery(),
							onClose: handleCloseSessionToolsModal,
							onApply: handleApplySessionTools,
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkillDetailModal, {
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
						})
					]
				})
			});
		}
		// src/shared/mcpDocument.ts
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
		// src/client/mcp/components/McpImportExportModal.tsx
		function countOverwrittenServers(rawText, existingIds) {
			if (existingIds.length === 0 || !rawText.trim()) return 0;
			try {
				const parsed = JSON.parse(rawText);
				if (!parsed || typeof parsed !== "object") return 0;
				const container = parsed.mcpServers;
				if (!container || typeof container !== "object" || Array.isArray(container)) return 0;
				const existingSet = new Set(existingIds.map((id) => id.toLowerCase()));
				let count = 0;
				for (const [key, entry] of Object.entries(container)) {
					const entryId = entry && typeof entry === "object" && typeof entry.id === "string" ? entry.id.trim() || key : key;
					if (existingSet.has(entryId.toLowerCase())) count += 1;
				}
				return count;
			} catch {
				return 0;
			}
		}
		function McpImportExportModal({ open, text, onChange, importing, error, skipped, existingServerIds = [], onPickFile, onSubmit, onClose, t }) {
			const fileInputId = (0, react.useId)();
			const [confirmOpen, setConfirmOpen] = (0, react.useState)(false);
			const overwriteCount = (0, react.useMemo)(() => countOverwrittenServers(text, existingServerIds), [text, existingServerIds]);
			const handleSubmitClick = () => {
				if (overwriteCount > 0) {
					setConfirmOpen(true);
					return;
				}
				onSubmit();
			};
			const handleConfirmOverwrite = () => {
				setConfirmOpen(false);
				onSubmit();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
				open,
				onClose: () => {
					if (!importing) {
						setConfirmOpen(false);
						onClose();
					}
				},
				title: t("mcpServers.importModal.title"),
				closeLabel: t("mcpServers.primitives.close"),
				size: "md",
				dismissible: !importing,
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-modal-footer",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "dsh-ss-mcp-modal-footer-left" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-mcp-modal-footer-right",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: importing,
							onClick: onClose,
							children: t("mcpServers.actions.cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "primary",
							loading: importing,
							disabled: !text.trim(),
							onClick: handleSubmitClick,
							children: importing ? t("mcpServers.importModal.importing") : t("mcpServers.importModal.confirm")
						})]
					})]
				}),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-import-body",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-ss-mcp-import-desc",
							children: t("mcpServers.importModal.desc")
						}),
						error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "error",
							description: error
						}) : null,
						overwriteCount > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "warn",
							description: t("mcpServers.importConfirm.message", { count: overwriteCount })
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-mcp-import-file-row",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: "dsh-ss-btn dsh-ss-btn--sm dsh-ss-btn--secondary",
									htmlFor: fileInputId,
									children: t("mcpServers.importModal.pickFile")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									id: fileInputId,
									type: "file",
									accept: ".json,application/json",
									className: "dsh-ss-sr-only",
									onChange: onPickFile
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dsh-ss-mcp-import-file-hint",
									children: t("mcpServers.importModal.pickFileHint")
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Textarea, {
							mono: true,
							rows: 10,
							className: "dsh-ss-mcp-import-textarea",
							placeholder: t("mcpServers.importModal.placeholder"),
							value: text,
							onChange: (evt) => onChange(evt.target.value)
						}),
						skipped && skipped.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							className: "dsh-ss-mcp-skip-list",
							children: skipped.map((entry, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
								className: "dsh-ss-mcp-skip-item",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
									className: "dsh-ss-mono",
									children: entry.key
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: entry.reason })]
							}, `${entry.key}-${index}`))
						}) : null
					]
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
				open: open && confirmOpen,
				variant: "danger",
				title: t("mcpServers.importConfirm.title"),
				description: t("mcpServers.importConfirm.message", { count: overwriteCount }),
				cancelLabel: t("mcpServers.importConfirm.cancel"),
				confirmLabel: t("mcpServers.importConfirm.confirm"),
				closeLabel: t("mcpServers.primitives.close"),
				loading: importing,
				onCancel: () => setConfirmOpen(false),
				onConfirm: handleConfirmOverwrite
			})] });
		}
		// src/client/mcp/components/McpSaveConfirmModal.tsx
		function McpSaveConfirmModal({ confirmState, onCancel, onConfirm, t }) {
			const open = Boolean(confirmState?.open);
			const message = confirmState?.message ?? "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
				open,
				variant: "primary",
				title: t("mcpServers.saveConfirmModal.title"),
				description: t("mcpServers.saveConfirmModal.message"),
				note: t("mcpServers.saveConfirmModal.prompt"),
				cancelLabel: t("mcpServers.saveConfirmModal.cancel"),
				confirmLabel: t("mcpServers.saveConfirmModal.saveAnyway"),
				closeLabel: t("mcpServers.primitives.close"),
				onCancel,
				onConfirm: () => {
					if (confirmState) onConfirm(confirmState.payload);
				},
				children: message ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
					className: "dsh-ss-mcp-confirm-detail dsh-ss-mono",
					children: message
				}) : null
			});
		}
		// src/client/mcp/components/McpServerCard.tsx
		function getConnectionBadge(server, t) {
			const runtime = server.runtime;
			if (!runtime) return void 0;
			if (runtime.lastError) return {
				variant: "danger",
				dot: "danger",
				label: t("mcpServers.status.failed")
			};
			switch (runtime.connection?.state) {
				case "connected": return {
					variant: "success",
					dot: "success",
					label: t("mcpServers.status.connected")
				};
				case "connecting": return {
					variant: "info",
					dot: "active",
					label: t("mcpServers.status.connecting")
				};
				case "reconnecting": return {
					variant: "info",
					dot: "active",
					label: t("mcpServers.status.reconnecting")
				};
				case "waiting-authorization": return {
					variant: "warn",
					dot: "warn",
					label: t("sessionSettings.mcp.clientStatus.waitingAuthorization")
				};
				case "waiting-credentials": return {
					variant: "warn",
					dot: "warn",
					label: t("sessionSettings.mcp.clientStatus.waitingCredentials")
				};
				case "failed": return {
					variant: "danger",
					dot: "danger",
					label: t("mcpServers.status.failed")
				};
				case "closed": return {
					variant: "neutral",
					dot: "neutral",
					label: t("mcpServers.status.closed")
				};
				default: return;
			}
		}
		function McpServerCard({ server, isTesting, testResult, onTest, onOpenTools, onOpenEdit, onDelete, t }) {
			const protoLabel = server.transport === "stdio" ? "stdio" : "HTTP";
			const statusBadge = getConnectionBadge(server, t);
			const desc = server.description || server.serverInfo?.description;
			const targetText = server.transport === "stdio" ? [server.command || "", ...server.args || []].filter(Boolean).join(" ") : server.url || "";
			const toolCount = server.toolCount ?? 0;
			const disabledCount = server.disabledToolCount ?? 0;
			const runtimeFailure = mcpClientFailureReason(server, t);
			const issueIsWarn = server.runtime?.connection?.state === "waiting-authorization" || server.runtime?.connection?.state === "waiting-credentials";
			const showRuntimeNotice = Boolean(runtimeFailure) && server.runtime?.connection?.state !== "closed" && !testResult;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListRow, {
				className: "dsh-ss-mcp-row",
				leading: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-mcp-row-icon",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ServerIcon, {
						server,
						size: 18
					})
				}),
				title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dsh-ss-mcp-row-identity",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-ss-mcp-row-name",
						children: server.name || server.id
					}), server.name && server.name !== server.id ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
						className: "dsh-ss-mcp-row-id dsh-ss-mono",
						children: server.id
					}) : null]
				}),
				badge: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dsh-ss-mcp-row-badges",
					children: [
						statusBadge ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: statusBadge.variant,
							dot: statusBadge.dot,
							children: statusBadge.label
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							children: protoLabel
						}),
						server.serverInfo?.version ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "neutral",
							title: formatProtocolTitle(server.serverInfo, t),
							children: server.serverInfo.name && server.serverInfo.name !== server.id && server.serverInfo.name !== server.name ? `${server.serverInfo.name} ${server.serverInfo.version}` : server.serverInfo.version
						}) : server.serverInfo?.protocolVersion ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "neutral",
							title: formatProtocolTitle(server.serverInfo, t),
							children: `MCP ${server.serverInfo.protocolVersion}`
						}) : null,
						server.toolCallTimeoutMs ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "neutral",
							className: "dsh-ss-num",
							children: t("sessionSettings.field.timeoutSeconds", { seconds: server.toolCallTimeoutMs / 1e3 })
						}) : null,
						server.serverInfo?.websiteUrl ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("a", {
							href: server.serverInfo.websiteUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "dsh-ss-mcp-row-link",
							title: server.serverInfo.websiteUrl,
							onClick: (evt) => evt.stopPropagation(),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconExternalLink, { size: 12 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mcpServers.table.website") })]
						}) : null
					]
				}),
				meta: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-row-meta",
					children: [
						targetText ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
							className: "dsh-ss-mcp-row-target dsh-ss-mono",
							title: targetText,
							children: targetText
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-ss-mcp-row-stats dsh-ss-num",
							children: t("sessionSettings.mcp.toolsCount", { count: toolCount })
						}),
						disabledCount > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
							variant: "warn",
							className: "dsh-ss-num",
							children: t("mcpServers.toolsModal.disabledBadge", { count: disabledCount })
						}) : null
					]
				}),
				secondary: desc ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-ss-mcp-row-secondary",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-ss-mcp-row-desc",
						children: desc
					})
				}) : void 0,
				footer: testResult || showRuntimeNotice ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [testResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: testResult.ok ? "success" : "error",
					description: testResult.message,
					className: "dsh-ss-mcp-row-banner"
				}) : null, showRuntimeNotice ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: issueIsWarn ? "warn" : "error",
					description: runtimeFailure,
					className: "dsh-ss-mcp-row-banner"
				}) : null] }) : void 0,
				actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-row-actions",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							size: "sm",
							loading: isTesting,
							onClick: () => onTest(server),
							children: isTesting ? t("mcpServers.actions.testing") : t("mcpServers.actions.test")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							size: "sm",
							onClick: () => onOpenTools(server),
							children: t("mcpServers.actions.toolsList")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
							"aria-label": t("mcpServers.actions.edit"),
							title: t("mcpServers.actions.edit"),
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconEdit, { size: 15 }),
							onClick: () => onOpenEdit(server)
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
							danger: true,
							"aria-label": t("mcpServers.actions.delete"),
							title: t("mcpServers.actions.delete"),
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconTrash, { size: 15 }),
							onClick: () => onDelete(server)
						})
					]
				})
			});
		}
		// src/client/mcp/components/McpServerFormModal.tsx
		function McpServerFormModal({ open, isEditing, server, onChange, envEntries, onEnvChange, headerEntries, onHeaderChange, saving, testing, error, testResult, showAdvanced, onToggleAdvanced, onTest, onOpenTools, onClose, onSave, t }) {
			const idFieldId = (0, react.useId)();
			const nameFieldId = (0, react.useId)();
			const descFieldId = (0, react.useId)();
			const transportFieldId = (0, react.useId)();
			const commandFieldId = (0, react.useId)();
			const argsFieldId = (0, react.useId)();
			const cwdFieldId = (0, react.useId)();
			const urlFieldId = (0, react.useId)();
			const timeoutFieldId = (0, react.useId)();
			const initDelayFieldId = (0, react.useId)();
			const maxDelayFieldId = (0, react.useId)();
			const maxAttemptsFieldId = (0, react.useId)();
			const [argsDraft, setArgsDraft] = (0, react.useState)(() => (server.args ?? []).join("\n"));
			(0, react.useEffect)(() => {
				setArgsDraft((current) => reconcileArgsDraft(current, server.args ?? []));
			}, [server.args]);
			const detectedInfo = server.serverInfo;
			const detectedId = detectedInfo?.name ? detectedInfo.name.toLowerCase().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) : "";
			const detectedName = detectedInfo?.title || detectedInfo?.name || "";
			const detectedDesc = detectedInfo?.description || "";
			const canAutofillId = Boolean(detectedId && detectedId !== server.id);
			const canAutofillName = Boolean(detectedName && detectedName !== server.name);
			const canAutofillDesc = Boolean(detectedDesc && detectedDesc !== server.description);
			const disabledCount = Array.isArray(server.disabledTools) ? server.disabledTools.length : 0;
			const reconnectEnabled = server.reconnect?.enabled !== false;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
				open,
				onClose: () => {
					if (!saving) onClose();
				},
				title: isEditing ? t("mcpServers.form.editTitle") : t("mcpServers.form.addTitle"),
				closeLabel: t("mcpServers.primitives.close"),
				size: "md",
				dismissible: !saving,
				footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-modal-footer",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-mcp-modal-footer-left",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							size: "sm",
							loading: testing,
							disabled: saving,
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlay, { size: 14 }),
							title: t("mcpServers.actions.test"),
							onClick: onTest,
							children: testing ? t("mcpServers.actions.testing") : t("mcpServers.actions.test")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Button, {
							variant: "secondary",
							size: "sm",
							disabled: testing || saving,
							icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChecklist, { size: 14 }),
							title: t("mcpServers.actions.toolsList"),
							onClick: onOpenTools,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mcpServers.actions.toolsList") }), disabledCount > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
								variant: "danger",
								className: "dsh-ss-num",
								children: disabledCount
							}) : null]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-ss-mcp-modal-footer-right",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: saving,
							onClick: onClose,
							children: t("mcpServers.actions.cancel")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							variant: "primary",
							loading: saving,
							disabled: testing,
							onClick: onSave,
							children: saving ? t("mcpServers.actions.saving") : t("mcpServers.actions.save")
						})]
					})]
				}),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-ss-mcp-form-body",
					children: [
						error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "error",
							description: error
						}) : null,
						testResult ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: testResult.ok ? "success" : "error",
							description: testResult.message
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-mcp-form-grid-2",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("mcpServers.form.id"),
								htmlFor: idFieldId,
								required: true,
								extra: canAutofillId ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									title: t("mcpServers.form.fillDetected", { value: detectedId }),
									onClick: () => onChange({
										...server,
										id: detectedId
									}),
									children: t("mcpServers.form.autoFill")
								}) : void 0,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									id: idFieldId,
									mono: true,
									placeholder: t("mcpServers.form.idPlaceholder"),
									value: server.id ?? "",
									onChange: (evt) => onChange({
										...server,
										id: evt.target.value
									})
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("mcpServers.form.name"),
								htmlFor: nameFieldId,
								extra: canAutofillName ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									title: t("mcpServers.form.fillDetected", { value: detectedName }),
									onClick: () => onChange({
										...server,
										name: detectedName
									}),
									children: t("mcpServers.form.autoFill")
								}) : void 0,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									id: nameFieldId,
									placeholder: t("mcpServers.form.namePlaceholder"),
									value: server.name ?? "",
									onChange: (evt) => onChange({
										...server,
										name: evt.target.value
									})
								})
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
							label: t("mcpServers.form.description"),
							htmlFor: descFieldId,
							full: true,
							extra: canAutofillDesc ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								title: t("mcpServers.form.fillDetected", { value: detectedDesc }),
								onClick: () => onChange({
									...server,
									description: detectedDesc
								}),
								children: t("mcpServers.form.autoFill")
							}) : void 0,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
								id: descFieldId,
								placeholder: t("mcpServers.form.descriptionPlaceholder"),
								value: server.description ?? "",
								onChange: (evt) => onChange({
									...server,
									description: evt.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
							label: t("mcpServers.form.transport"),
							htmlFor: transportFieldId,
							full: true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Select, {
								id: transportFieldId,
								value: server.transport ?? "stdio",
								onChange: (evt) => onChange({
									...server,
									transport: evt.target.value
								}),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
									value: "stdio",
									children: t("mcpServers.form.transportStdio")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
									value: "streamable-http",
									children: t("mcpServers.form.transportHttp")
								})]
							})
						}),
						server.transport === "stdio" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("mcpServers.form.command"),
								htmlFor: commandFieldId,
								required: true,
								full: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									id: commandFieldId,
									mono: true,
									placeholder: t("mcpServers.form.commandPlaceholder"),
									value: server.command ?? "",
									onChange: (evt) => onChange({
										...server,
										command: evt.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("mcpServers.form.args"),
								htmlFor: argsFieldId,
								full: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Textarea, {
									id: argsFieldId,
									mono: true,
									rows: 3,
									placeholder: t("mcpServers.form.argsPlaceholder"),
									value: argsDraft,
									onChange: (evt) => {
										const next = evt.target.value;
										setArgsDraft(next);
										onChange({
											...server,
											args: parseArgs(next)
										});
									}
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("mcpServers.form.cwd"),
								htmlFor: cwdFieldId,
								full: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
									id: cwdFieldId,
									mono: true,
									placeholder: t("mcpServers.form.cwdPlaceholder"),
									value: server.cwd ?? "",
									onChange: (evt) => onChange({
										...server,
										cwd: evt.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
								label: t("mcpServers.form.env"),
								full: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyValueEditor, {
									entries: envEntries,
									onChange: onEnvChange,
									keyPlaceholder: t("mcpServers.form.envKey"),
									valuePlaceholder: t("mcpServers.form.envValue"),
									addLabel: t("mcpServers.form.addEnv"),
									deleteLabel: t("mcpServers.actions.delete")
								})
							})
						] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
							label: t("mcpServers.form.url"),
							htmlFor: urlFieldId,
							required: true,
							full: true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
								id: urlFieldId,
								mono: true,
								placeholder: t("mcpServers.form.urlPlaceholder"),
								value: server.url ?? "",
								onChange: (evt) => onChange({
									...server,
									url: evt.target.value
								})
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
							label: t("mcpServers.form.headers"),
							full: true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyValueEditor, {
								entries: headerEntries,
								onChange: onHeaderChange,
								keyPlaceholder: t("mcpServers.form.headerKey"),
								valuePlaceholder: t("mcpServers.form.headerValue"),
								addLabel: t("mcpServers.form.addHeader"),
								deleteLabel: t("mcpServers.actions.delete")
							})
						})] }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-mcp-advanced-box",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dsh-ss-mcp-advanced-toggle",
								"aria-expanded": showAdvanced,
								onClick: onToggleAdvanced,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "dsh-ss-mcp-advanced-heading",
									children: [showAdvanced ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronDown, { size: 14 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconChevronRight, { size: 14 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mcpServers.form.advancedTitle") })]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
									variant: "neutral",
									children: showAdvanced ? t("mcpServers.form.collapseAdvanced") : t("mcpServers.form.expandAdvanced")
								})]
							}), showAdvanced ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-mcp-advanced-body",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
										label: t("mcpServers.form.toolCallTimeoutMs"),
										htmlFor: timeoutFieldId,
										hint: t("mcpServers.form.toolCallTimeoutMsDesc"),
										full: true,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
											id: timeoutFieldId,
											type: "number",
											min: 1e3,
											step: 1e3,
											mono: true,
											placeholder: t("mcpServers.form.toolCallTimeoutMsPlaceholder"),
											value: server.toolCallTimeoutMs !== void 0 ? String(server.toolCallTimeoutMs) : "",
											onChange: (evt) => onChange({
												...server,
												toolCallTimeoutMs: evt.target.value ? parseInt(evt.target.value, 10) : void 0
											})
										})
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-mcp-switch-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dsh-ss-mcp-switch-copy",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "dsh-ss-mcp-switch-title",
												children: t("mcpServers.form.failOnStartupError")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "dsh-ss-mcp-switch-desc",
												children: t("mcpServers.form.failOnStartupErrorDesc")
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
											checked: Boolean(server.failOnStartupError),
											label: t("mcpServers.form.failOnStartupError"),
											onChange: (checked) => onChange({
												...server,
												failOnStartupError: checked
											})
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-mcp-switch-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dsh-ss-mcp-switch-copy",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "dsh-ss-mcp-switch-title",
												children: t("mcpServers.form.reconnectEnabled")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: "dsh-ss-mcp-switch-desc",
												children: t("mcpServers.form.reconnectEnabledDesc")
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Switch, {
											checked: reconnectEnabled,
											label: t("mcpServers.form.reconnectEnabled"),
											onChange: (checked) => onChange({
												...server,
												reconnect: {
													...server.reconnect,
													enabled: checked
												}
											})
										})]
									}),
									reconnectEnabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dsh-ss-mcp-form-grid-3",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
												label: t("mcpServers.form.reconnectInitialDelayMs"),
												htmlFor: initDelayFieldId,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
													id: initDelayFieldId,
													type: "number",
													min: 1,
													step: 100,
													mono: true,
													placeholder: t("mcpServers.form.reconnectInitialDelayMsPlaceholder"),
													value: server.reconnect?.initialDelayMs !== void 0 ? String(server.reconnect.initialDelayMs) : "",
													onChange: (evt) => onChange({
														...server,
														reconnect: {
															...server.reconnect,
															initialDelayMs: evt.target.value ? parseInt(evt.target.value, 10) : void 0
														}
													})
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
												label: t("mcpServers.form.reconnectMaxDelayMs"),
												htmlFor: maxDelayFieldId,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
													id: maxDelayFieldId,
													type: "number",
													min: 1,
													step: 1e3,
													mono: true,
													placeholder: t("mcpServers.form.reconnectMaxDelayMsPlaceholder"),
													value: server.reconnect?.maxDelayMs !== void 0 ? String(server.reconnect.maxDelayMs) : "",
													onChange: (evt) => onChange({
														...server,
														reconnect: {
															...server.reconnect,
															maxDelayMs: evt.target.value ? parseInt(evt.target.value, 10) : void 0
														}
													})
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
												label: t("mcpServers.form.reconnectMaxAttempts"),
												htmlFor: maxAttemptsFieldId,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Input, {
													id: maxAttemptsFieldId,
													type: "number",
													min: 1,
													step: 1,
													mono: true,
													placeholder: t("mcpServers.form.reconnectMaxAttemptsPlaceholder"),
													value: server.reconnect?.maxAttempts !== void 0 ? String(server.reconnect.maxAttempts) : "",
													onChange: (evt) => onChange({
														...server,
														reconnect: {
															...server.reconnect,
															maxAttempts: evt.target.value ? parseInt(evt.target.value, 10) : void 0
														}
													})
												})
											})
										]
									}) : null
								]
							}) : null]
						})
					]
				})
			});
		}
		// src/client/mcp/hooks/useMcpServers.ts
		/**
		* Server list CRUD and connection-test state for the MCP settings surface.
		*
		* Deletion is an explicit three-step flow — `requestDelete` opens the confirm
		* dialog (`pendingDeleteServer`), `confirmDelete` performs the request, and
		* `cancelDelete` dismisses it. No native browser confirm dialog is ever called.
		*
		* All failure/success copy comes from `t`. When `notify` is supplied, results
		* are also mirrored to the host toast surface; inline state (`error`,
		* `successMsg`, `testResults`) is maintained in parallel for embedded banners.
		*/
		function useMcpServers(t, notify) {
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
			const [pendingDeleteServer, setPendingDeleteServer] = react.useState(null);
			const [deleting, setDeleting] = react.useState(false);
			const loadServers = react.useCallback(async () => {
				setLoading(true);
				setError("");
				try {
					const res = await fetch(API_ENDPOINTS.mcpServersList);
					const data = await res.json();
					if (res.ok && data?.ok && Array.isArray(data.servers)) setServers(data.servers.map(toMcpServerView));
					else {
						const detail = data?.error || res.statusText || String(res.status);
						const message = t("mcpServers.loadFailed") + detail;
						setError(message);
						notify?.(message, false);
					}
				} catch (err) {
					const message = t("mcpServers.loadFailed") + (err instanceof Error ? err.message : String(err));
					setError(message);
					notify?.(message, false);
				} finally {
					setLoading(false);
				}
			}, [t, notify]);
			react.useEffect(() => {
				loadServers();
			}, [loadServers]);
			return {
				servers,
				setServers,
				loading,
				error,
				setError,
				successMsg,
				setSuccessMsg,
				loadServers,
				pendingDeleteServer,
				deleting,
				requestDelete: react.useCallback((server) => {
					setPendingDeleteServer(server);
				}, []),
				cancelDelete: react.useCallback(() => {
					if (deleting) return;
					setPendingDeleteServer(null);
				}, [deleting]),
				confirmDelete: react.useCallback(async () => {
					const target = pendingDeleteServer;
					if (!target || deleting) return false;
					setDeleting(true);
					setError("");
					try {
						const res = await fetch(API_ENDPOINTS.mcpServersRm, {
							method: API_METHODS.mcpServersRm,
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify({ id: target.id })
						});
						const data = await res.json();
						if (res.ok && data.ok) {
							setServers((prev) => prev.filter((s) => s.id !== target.id));
							setPendingDeleteServer(null);
							const message = t("mcpServers.notices.deleted");
							setSuccessMsg(message);
							notify?.(message, true);
							return true;
						}
						const message = t("mcpServers.notices.deleteFailed") + (data?.error ? `: ${data.error}` : "");
						setError(message);
						notify?.(message, false);
						return false;
					} catch (err) {
						const message = t("mcpServers.notices.deleteFailed") + (err instanceof Error ? err.message : String(err));
						setError(message);
						notify?.(message, false);
						return false;
					} finally {
						setDeleting(false);
					}
				}, [
					pendingDeleteServer,
					deleting,
					t,
					notify
				]),
				handleTest: react.useCallback(async (server) => {
					const id = server.id || "form_test";
					setTestingId(id);
					try {
						const probe = await probeServer(server);
						const ok = probe.ok;
						const name = server.name || server.id || "";
						const message = probe.status === "starting" ? t("mcpServers.notices.remountStarting", { name }) : probe.message || (ok ? t("mcpServers.notices.connectionOk") : t("mcpServers.notices.connectionFailed"));
						setTestResults((prev) => ({
							...prev,
							[id]: {
								ok,
								message
							}
						}));
						if (probe.ok && probe.discovery && server.id) {
							const patch = serverPatch(probe.discovery);
							setServers((prev) => prev.map((s) => s.id === server.id ? {
								...s,
								...patch
							} : s));
						}
						notify?.(message, ok);
					} catch (err) {
						const message = err instanceof Error ? err.message : String(err);
						setTestResults((prev) => ({
							...prev,
							[id]: {
								ok: false,
								message
							}
						}));
						notify?.(message, false);
					} finally {
						setTestingId(null);
					}
				}, [t, notify]),
				testingId,
				testResults,
				executeSave: react.useCallback(async (payload, originalId) => {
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
							const savedServer = toMcpServerView(data.server);
							const oldKey = originalId || savedServer.id;
							setServers((prev) => {
								if (prev.some((s) => s.id === oldKey)) return prev.map((s) => s.id === oldKey ? savedServer : s);
								return [...prev, savedServer];
							});
							const message = t("mcpServers.notices.saved");
							setSuccessMsg(message);
							notify?.(message, true);
							return { ok: true };
						}
						const detail = data?.error;
						const message = t("mcpServers.notices.saveFailed") + (detail ? `: ${detail}` : "");
						notify?.(message, false);
						return {
							ok: false,
							error: detail || message
						};
					} catch (err) {
						const message = t("mcpServers.notices.saveFailed") + (err instanceof Error ? err.message : String(err));
						notify?.(message, false);
						return {
							ok: false,
							error: err instanceof Error ? err.message : String(err)
						};
					}
				}, [
					servers,
					t,
					notify
				])
			};
		}
		// src/client/mcp/styles.ts
		/**
		* Co-located stylesheet for the global MCP servers management tab and all
		* shared MCP modals/panels under `src/client/mcp/`.
		*
		* Strictly scoped under `.dsh-ss-*` with host `--dsw-*` / `--ds-*` tokens,
		* zero hardcoded hex/rgba, weights limited to 400/500, and hairline 0.5px
		* borders aligned with sibling DSH plugins.
		*/
		const MCP_STYLES = `
.dsh-ss-mcp-page-inner {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-page--modal > .dsh-ss-mcp-page-inner {
  flex: 1 1 0%;
  min-height: 0;
  overflow-y: auto;
  padding: 20px;
}

.dsh-ss-mcp-search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-mcp-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.dsh-ss-mcp-toolbar-search {
  flex: 1 1 200px;
  min-width: 0;
}

.dsh-ss-mcp-toolbar-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  flex: none;
}

/* Server list rows */
.dsh-ss-mcp-row {
  padding: 12px 14px;
}

.dsh-ss-mcp-row:not(.dsh-ss-list-row--with-footer) {
  align-items: flex-start;
}

.dsh-ss-mcp-row .dsh-ss-list-row-top {
  align-items: flex-start;
}

.dsh-ss-mcp-row-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

.dsh-ss-mcp-row-identity {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.dsh-ss-mcp-row-name {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-mcp-row-id {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-mcp-row-badges {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dsh-ss-mcp-row-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border-radius: 999px;
  corner-shape: round;
  border: 0.5px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-state-business-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-ss-mcp-row-link:hover {
    background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  }
}

.dsh-ss-mcp-row-link:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.dsh-ss-mcp-row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  min-width: 0;
}

.dsh-ss-mcp-row-target {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 1px 6px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-row-stats {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.dsh-ss-mcp-row-secondary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
  min-width: 0;
}

.dsh-ss-mcp-row-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-word;
}

.dsh-ss-mcp-row-banner {
  width: 100%;
  padding: 6px 10px;
  gap: 8px;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-row-banner .dsh-ss-banner-desc {
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

/* Modal headers & footers */
.dsh-ss-mcp-tools-header-meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 280px;
  overflow: hidden;
}

.dsh-ss-mcp-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  width: 100%;
}

.dsh-ss-mcp-modal-footer-left,
.dsh-ss-mcp-modal-footer-right {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dsh-ss-mcp-footer-count {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

/* Form modal */
.dsh-ss-mcp-form-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-ss-mcp-form-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dsh-ss-mcp-form-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.dsh-ss-mcp-advanced-box {
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}

.dsh-ss-mcp-advanced-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  text-align: left;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

@media (hover: hover) {
  .dsh-ss-mcp-advanced-toggle:hover {
    background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
  }
}

.dsh-ss-mcp-advanced-toggle:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

.dsh-ss-mcp-advanced-heading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-ss-mcp-advanced-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-mcp-switch-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-mcp-switch-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 auto;
}

.dsh-ss-mcp-switch-title {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-mcp-switch-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

/* Import / Export & Confirm modals */
.dsh-ss-mcp-import-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-ss-mcp-import-desc {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-mcp-import-file-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.dsh-ss-mcp-import-file-hint {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ss-mcp-import-textarea {
  width: 100%;
  min-height: 200px;
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-mcp-skip-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}

.dsh-ss-mcp-skip-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  padding: 8px 12px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.dsh-ss-mcp-skip-item + .dsh-ss-mcp-skip-item {
  border-top: 0.5px solid var(--dsw-alias-border-l3);
}

.dsh-ss-mcp-confirm-detail {
  margin: 0;
  padding: 10px 12px;
  max-height: 180px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

/* Tools / Resources / Prompts modal */
.dsh-ss-mcp-tools-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-tabs {
  align-self: flex-start;
  max-width: 100%;
}

.dsh-ss-mcp-tab-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.dsh-ss-mcp-tool-row,
.dsh-ss-mcp-primitive-row {
  align-items: flex-start;
}

.dsh-ss-mcp-tool-name {
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  word-break: break-word;
}

.dsh-ss-mcp-primitive-groups {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.dsh-ss-mcp-primitive-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-uri {
  display: inline-block;
  max-width: 100%;
  padding: 2px 6px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  word-break: break-all;
}

.dsh-ss-mcp-primitive-vars {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 8px;
}

.dsh-ss-mcp-primitive-var {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-ss-mcp-primitive-var-name {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-mcp-primitive-output {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.dsh-ss-mcp-output-hint {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  word-break: break-word;
}

.dsh-ss-mcp-primitive-pre {
  margin: 0;
  padding: 10px 12px;
  max-height: 300px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-ss-mcp-prompt-result {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}

.dsh-ss-mcp-prompt-result-head {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.dsh-ss-mcp-messages {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-ss-mcp-message {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base);
}

.dsh-ss-mcp-message--assistant {
  border-left: 2px solid var(--dsw-alias-state-business-primary);
}

.dsh-ss-mcp-message-role {
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-mcp-message-block {
  min-width: 0;
}

.dsh-ss-mcp-message-pre {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-primary);
  white-space: pre-wrap;
  word-break: break-word;
}

@container session-settings (max-width: 640px) {
  .dsh-ss-mcp-row {
    flex-wrap: wrap;
  }

  .dsh-ss-mcp-row-actions {
    width: 100%;
    justify-content: flex-end;
    padding-top: 6px;
    border-top: 0.5px solid var(--dsw-alias-border-l3);
  }

  .dsh-ss-mcp-form-grid-2,
  .dsh-ss-mcp-form-grid-3 {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-mcp-row-link,
  .dsh-ss-mcp-advanced-toggle {
    transition: none;
  }
}
`;
		// src/client/mcp/index.tsx
		async function fetchCachedDisabledTools(serverId) {
			try {
				const res = await fetch(`${API_ENDPOINTS.mcpServersCache}?id=${encodeURIComponent(serverId)}`);
				if (!res.ok) return void 0;
				const data = await res.json();
				if (!data?.ok || !Array.isArray(data.disabledTools)) return void 0;
				return data.disabledTools;
			} catch {
				return;
			}
		}
		function McpServersSettingsTab({ t: propT, close: _close, locale, notify, useDocumentPortal, embedded = false }) {
			const localeRuntime = useLocaleRuntime(locale);
			const t = locale ? localeRuntime.t : propT;
			const { servers, setServers, loading, error, successMsg, setSuccessMsg, loadServers, pendingDeleteServer, deleting, requestDelete, cancelDelete, confirmDelete, handleTest, testingId, testResults, executeSave } = useMcpServers(t, notify);
			const [search, setSearch] = (0, react.useState)("");
			const [formOpen, setFormOpen] = (0, react.useState)(false);
			const [isEditing, setIsEditing] = (0, react.useState)(false);
			const [editingOriginalId, setEditingOriginalId] = (0, react.useState)(null);
			const [formServer, setFormServer] = (0, react.useState)({ transport: "stdio" });
			const [envEntries, setEnvEntries] = (0, react.useState)([]);
			const [headerEntries, setHeaderEntries] = (0, react.useState)([]);
			const [formSaving, setFormSaving] = (0, react.useState)(false);
			const [formTesting, setFormTesting] = (0, react.useState)(false);
			const [formError, setFormError] = (0, react.useState)("");
			const [showAdvanced, setShowAdvanced] = (0, react.useState)(false);
			const [formTestResult, setFormTestResult] = (0, react.useState)(null);
			const editFetchSeqRef = (0, react.useRef)(0);
			const [saveConfirm, setSaveConfirm] = (0, react.useState)(null);
			const [importOpen, setImportOpen] = (0, react.useState)(false);
			const [importText, setImportText] = (0, react.useState)("");
			const [importing, setImporting] = (0, react.useState)(false);
			const [importError, setImportError] = (0, react.useState)("");
			const [importSkipped, setImportSkipped] = (0, react.useState)([]);
			const [toolsModalOpen, setToolsModalOpen] = (0, react.useState)(false);
			const [primitiveTab, setPrimitiveTab] = (0, react.useState)("tools");
			const [toolsTargetServer, setToolsTargetServer] = (0, react.useState)(null);
			const [toolsSource, setToolsSource] = (0, react.useState)("card");
			const [toolsDisabledSet, setToolsDisabledSet] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [toolsSaving, setToolsSaving] = (0, react.useState)(false);
			const [toolsSaveError, setToolsSaveError] = (0, react.useState)("");
			const toolsFetchSeqRef = (0, react.useRef)(0);
			const toolsDirtyRef = (0, react.useRef)(false);
			const reportSuccess = (0, react.useCallback)((message) => {
				setSuccessMsg(message);
				notify?.(message, true);
			}, [setSuccessMsg, notify]);
			const summaryCounts = (0, react.useMemo)(() => {
				let connected = 0;
				let enabled = 0;
				for (const server of servers) {
					const state = server.runtime?.connection?.state;
					if (state === "connected") connected += 1;
					if (state !== "closed" && !server.runtime?.lastError) enabled += 1;
				}
				return {
					configured: servers.length,
					enabled,
					connected
				};
			}, [servers]);
			const filteredServers = (0, react.useMemo)(() => {
				const q = search.trim().toLowerCase();
				if (!q) return servers;
				return servers.filter((server) => {
					return [
						server.name,
						server.id,
						server.description,
						server.command,
						server.url,
						server.serverInfo?.description
					].some((value) => (value ?? "").toLowerCase().includes(q));
				});
			}, [servers, search]);
			const existingServerIds = (0, react.useMemo)(() => servers.map((server) => server.id), [servers]);
			const buildServerPayload = () => {
				const envMap = {};
				for (const item of envEntries) if (item.key.trim()) envMap[item.key.trim()] = item.value;
				const headerMap = {};
				for (const item of headerEntries) if (item.key.trim()) headerMap[item.key.trim()] = item.value;
				return {
					id: formServer.id?.trim() || "",
					name: formServer.name?.trim() || "",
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
					disabledTools: Array.isArray(formServer.disabledTools) ? formServer.disabledTools : [],
					detectedTransport: formServer.detectedTransport,
					serverInfo: formServer.serverInfo
				};
			};
			const handleOpenAdd = () => {
				editFetchSeqRef.current += 1;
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
				const seq = ++editFetchSeqRef.current;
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
					disabledTools: []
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
				fetchCachedDisabledTools(server.id).then((disabled) => {
					if (editFetchSeqRef.current !== seq || !disabled) return;
					setFormServer((prev) => ({
						...prev,
						disabledTools: disabled
					}));
				});
			};
			const handleFormTest = async () => {
				setFormError("");
				setFormTestResult(null);
				if (formServer.transport === "stdio" && !formServer.command?.trim()) {
					setFormError(t("mcpServers.form.errorCommandRequired"));
					return;
				}
				if (formServer.transport !== "stdio" && !formServer.url?.trim()) {
					setFormError(t("mcpServers.form.errorUrlRequired"));
					return;
				}
				const built = buildServerPayload();
				const serverObj = {
					...built,
					id: built.id || "modal_test"
				};
				setFormTesting(true);
				try {
					const probe = await probeServer(serverObj);
					setFormTestResult({
						ok: probe.ok,
						message: probe.message || (probe.ok ? t("mcpServers.notices.connectionOk") : t("mcpServers.notices.connectionFailed"))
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
				const seq = ++toolsFetchSeqRef.current;
				toolsDirtyRef.current = false;
				setToolsTargetServer(server);
				setToolsSource(source);
				setToolsDisabledSet(new Set(Array.isArray(server.disabledTools) ? server.disabledTools : []));
				setToolsModalOpen(true);
				setPrimitiveTab("tools");
				setToolsSaveError("");
				if (source === "card" && server.id) fetchCachedDisabledTools(server.id).then((disabled) => {
					if (toolsFetchSeqRef.current !== seq || toolsDirtyRef.current || !disabled) return;
					setToolsDisabledSet(new Set(disabled));
					setToolsTargetServer((prev) => prev && prev.id === server.id ? {
						...prev,
						disabledTools: disabled
					} : prev);
				});
			};
			const handleFormOpenTools = () => {
				if (formServer.transport === "stdio" && !formServer.command?.trim()) {
					setFormError(t("mcpServers.form.errorCommandRequired"));
					return;
				}
				if (formServer.transport !== "stdio" && !formServer.url?.trim()) {
					setFormError(t("mcpServers.form.errorUrlRequired"));
					return;
				}
				const built = buildServerPayload();
				handleOpenTools({
					...built,
					id: built.id || "modal_tools",
					name: built.name || "MCP Server"
				}, "form");
			};
			const mcp = useMcpDiscovery({
				server: toolsTargetServer,
				t
			});
			const discovery = mcp.discovery;
			const discoveryStatus = mcp.state.status;
			const discoveryError = mcp.state.status === "error" ? mcp.state.message : void 0;
			const refreshDiscovery = (0, react.useCallback)(async () => {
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
			}, [
				mcp,
				setServers,
				toolsTargetServer?.id
			]);
			const { copiedKey, copy } = useCopyFeedback();
			const handleCopyPrimitive = (0, react.useCallback)((text, key) => {
				copy(text, key);
			}, [copy]);
			const handleToggleTool = (toolName) => {
				toolsDirtyRef.current = true;
				setToolsDisabledSet((prev) => {
					const next = new Set(prev);
					if (next.has(toolName)) next.delete(toolName);
					else next.add(toolName);
					return next;
				});
			};
			const handleToggleAllTools = (enableAll) => {
				toolsDirtyRef.current = true;
				if (enableAll) setToolsDisabledSet(/* @__PURE__ */ new Set());
				else setToolsDisabledSet(new Set(discovery.tools.map((tool) => tool.name)));
			};
			const handleSaveToolsModal = async () => {
				const disabledArray = Array.from(toolsDisabledSet);
				if (toolsSource === "form") {
					setFormServer((prev) => ({
						...prev,
						disabledTools: disabledArray
					}));
					setToolsModalOpen(false);
					reportSuccess(t("mcpServers.toolsModal.saveSuccess"));
					return;
				}
				if (!toolsTargetServer?.id) {
					setToolsModalOpen(false);
					return;
				}
				setToolsSaving(true);
				setToolsSaveError("");
				try {
					const targetServer = servers.find((s) => s.id === toolsTargetServer.id) ?? toolsTargetServer;
					const updatedServer = {
						...targetServer,
						id: toolsTargetServer.id,
						name: targetServer.name || toolsTargetServer.id,
						transport: targetServer.transport || "stdio",
						disabledTools: disabledArray
					};
					const res = await fetch(API_ENDPOINTS.mcpServersEdit, {
						method: API_METHODS.mcpServersEdit,
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ server: updatedServer })
					});
					const data = await res.json();
					if (res.ok && data.ok) {
						const nextView = data.server ? toMcpServerView(data.server) : toMcpServerView(updatedServer);
						setServers((prev) => prev.map((s) => s.id === updatedServer.id ? nextView : s));
						setToolsModalOpen(false);
						reportSuccess(t("mcpServers.toolsModal.saveSuccess"));
					} else setToolsSaveError(data.error || t("mcpServers.notices.saveFailed"));
				} catch (err) {
					setToolsSaveError(err instanceof Error ? err.message : String(err));
				} finally {
					setToolsSaving(false);
				}
			};
			const handleSaveForm = async () => {
				setFormError("");
				const trimmedId = formServer.id?.trim() || "";
				if (!trimmedId) {
					setFormError(t("mcpServers.form.errorIdRequired"));
					return;
				}
				if (!/^[a-zA-Z0-9_-]+$/.test(trimmedId)) {
					setFormError(t("mcpServers.form.errorIdInvalid"));
					return;
				}
				if (servers.some((s) => s.id.toLowerCase() === trimmedId.toLowerCase() && (!isEditing || s.id.toLowerCase() !== editingOriginalId?.toLowerCase()))) {
					setFormError(t("mcpServers.form.errorIdExists", { id: trimmedId }));
					return;
				}
				if (formServer.transport === "stdio" && !formServer.command?.trim()) {
					setFormError(t("mcpServers.form.errorCommandRequired"));
					return;
				}
				if (formServer.transport !== "stdio" && !formServer.url?.trim()) {
					setFormError(t("mcpServers.form.errorUrlRequired"));
					return;
				}
				const built = buildServerPayload();
				const payload = {
					...built,
					id: trimmedId,
					name: built.name || trimmedId,
					transport: built.transport || "stdio"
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
						else setFormError(saveRes.error || t("mcpServers.notices.saveFailed"));
					} else setSaveConfirm({
						open: true,
						message: probe.message || t("mcpServers.notices.connectionFailed"),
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
				else setFormError(saveRes.error || t("mcpServers.notices.saveFailed"));
			};
			const handleExport = async () => {
				const fullServers = await Promise.all(servers.map(async (server) => {
					if ((server.disabledToolCount ?? 0) === 0) return server;
					const disabled = await fetchCachedDisabledTools(server.id);
					return disabled ? {
						...server,
						disabledTools: disabled
					} : server;
				}));
				const jsonStr = JSON.stringify(toDocument(fullServers), null, 2);
				const blob = new Blob([jsonStr], { type: "application/json" });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = "mcp.json";
				a.click();
				URL.revokeObjectURL(url);
				reportSuccess(t("mcpServers.exportNotice", { count: servers.length }));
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
						setServers((data.servers || []).map(toMcpServerView));
						const skipped = Array.isArray(data.skipped) ? data.skipped : [];
						if (skipped.length > 0) {
							setImportSkipped(skipped);
							setImportError(t("mcpServers.importModal.partial", {
								count: data.count || 0,
								skipped: skipped.length
							}));
						} else {
							setImportOpen(false);
							reportSuccess(t("mcpServers.importModal.success", {
								count: data.count || 0,
								overwritten: data.overwritten || 0
							}));
						}
					} else setImportError(data?.message || data?.error || t("mcpServers.importModal.error"));
				} catch (err) {
					setImportError(`${t("mcpServers.importModal.error")}: ${err instanceof Error ? err.message : String(err)}`);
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
					setImportError(`${t("mcpServers.importModal.error")}: ${err instanceof Error ? err.message : String(err)}`);
				}
			};
			const toolsTitle = t(primitiveTab === "tools" ? "mcpServers.toolsModal.title" : primitiveTab === "resources" ? "mcpServers.primitives.titleResources" : "mcpServers.primitives.titlePrompts");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PortalProvider, {
				useDocumentPortal,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(PageShell, {
					mode: embedded ? "embedded" : "modal",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-ss-mcp-page-inner",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SummaryStrip, {
									ariaLabel: t("mcpServers.title"),
									items: [
										{
											label: t("mcpServers.summary.configured"),
											value: summaryCounts.configured
										},
										{
											label: t("mcpServers.summary.enabled"),
											value: summaryCounts.enabled
										},
										{
											label: t("mcpServers.summary.connected"),
											value: summaryCounts.connected
										}
									],
									actions: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
											"aria-label": t("mcpServers.actions.refresh"),
											title: t("mcpServers.actions.refresh"),
											loading,
											icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconRefresh, { size: 15 }),
											onClick: () => void loadServers()
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "secondary",
											size: "sm",
											icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconUpload, { size: 14 }),
											onClick: () => {
												setImportText("");
												setImportError("");
												setImportSkipped([]);
												setImportOpen(true);
											},
											children: t("mcpServers.actions.import")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "secondary",
											size: "sm",
											disabled: servers.length === 0,
											icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconDownload, { size: 14 }),
											onClick: () => void handleExport(),
											children: t("mcpServers.actions.export")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											variant: "primary",
											size: "sm",
											icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 14 }),
											onClick: handleOpenAdd,
											children: t("mcpServers.actions.add")
										})
									] })
								}),
								servers.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dsh-ss-mcp-search-bar",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchInput, {
										value: search,
										onChange: setSearch,
										clearLabel: t("common.clear"),
										placeholder: t("mcpServers.searchPlaceholder"),
										"aria-label": t("mcpServers.searchPlaceholder"),
										wrapperClassName: "dsh-ss-mcp-toolbar-search"
									})
								}) : null,
								!notify && successMsg ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
									tone: "success",
									description: successMsg
								}) : null,
								error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
									tone: "error",
									description: error
								}) : null,
								loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkeletonList, {
									rows: 4,
									ariaLabel: t("mcpServers.loading")
								}) : servers.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconServer, { size: 16 }),
									title: t("mcpServers.emptyTitle"),
									description: t("mcpServers.emptyDescription"),
									action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "primary",
										size: "sm",
										icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconPlus, { size: 14 }),
										onClick: handleOpenAdd,
										children: t("mcpServers.actions.add")
									})
								}) : filteredServers.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSearch, { size: 16 }),
									title: t("mcpServers.searchEmpty"),
									action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "secondary",
										size: "sm",
										onClick: () => setSearch(""),
										children: t("common.clear")
									})
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ListShell, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListHeader, {
									leading: t("mcpServers.title"),
									trailing: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-num",
										children: `${filteredServers.length} / ${servers.length}`
									})
								}), filteredServers.map((server) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpServerCard, {
									server,
									isTesting: testingId === server.id,
									testResult: testResults[server.id],
									onTest: (target) => void handleTest(target),
									onOpenTools: (target) => handleOpenTools(target, "card"),
									onOpenEdit: handleOpenEdit,
									onDelete: requestDelete,
									t
								}, server.id))] })
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpServerFormModal, {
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
							onTest: () => void handleFormTest(),
							onOpenTools: handleFormOpenTools,
							onClose: () => setFormOpen(false),
							onSave: () => void handleSaveForm(),
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpToolsModal, {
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
							resourcePanel: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpResourcePanel, {
								resources: discovery.lists.resources,
								resourceTemplates: discovery.lists.resourceTemplates,
								capabilities: discovery.lists.capabilities,
								loading: discoveryStatus === "loading",
								error: discoveryError,
								loaded: discoveryStatus === "ready",
								readState: mcp.readState,
								onRefresh: () => void refreshDiscovery(),
								onRead: (args) => void mcp.readResource(args),
								onCopy: handleCopyPrimitive,
								copiedKey,
								t
							}),
							promptPanel: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpPromptPanel, {
								prompts: discovery.lists.prompts,
								capabilities: discovery.lists.capabilities,
								loading: discoveryStatus === "loading",
								error: discoveryError,
								loaded: discoveryStatus === "ready",
								result: mcp.promptGet,
								onRefresh: () => void refreshDiscovery(),
								onGet: (name, args) => void mcp.getPrompt(name, args),
								onCopy: handleCopyPrimitive,
								copiedKey,
								t
							}),
							onToggleTool: handleToggleTool,
							onToggleAllTools: handleToggleAllTools,
							onRefresh: () => void refreshDiscovery(),
							title: toolsTitle,
							headerExtra: toolsTargetServer ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-mcp-tools-header-meta",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ServerIcon, {
										server: toolsTargetServer,
										serverInfo: discovery.serverInfo ?? toolsTargetServer.serverInfo,
										transport: toolsTargetServer.transport,
										size: 16
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-mcp-row-name",
										children: toolsTargetServer.name || toolsTargetServer.id
									}),
									toolsTargetServer.id && toolsTargetServer.id !== toolsTargetServer.name ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
										className: "dsh-ss-mcp-row-id dsh-ss-mono",
										children: toolsTargetServer.id
									}) : null
								]
							}) : void 0,
							footer: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-ss-mcp-modal-footer",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dsh-ss-mcp-modal-footer-left",
									children: primitiveTab === "tools" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-ss-mcp-footer-count dsh-ss-num",
										children: t("sessionSettings.mcp.toolsEnabledCount", {
											enabled: discovery.tools.length - toolsDisabledSet.size,
											total: discovery.tools.length
										})
									}) : null
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dsh-ss-mcp-modal-footer-right",
									children: primitiveTab === "tools" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "secondary",
										disabled: toolsSaving,
										onClick: () => setToolsModalOpen(false),
										children: t("mcpServers.actions.cancel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "primary",
										loading: toolsSaving,
										onClick: () => void handleSaveToolsModal(),
										children: toolsSaving ? t("mcpServers.toolsModal.saving") : t("mcpServers.toolsModal.save")
									})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										variant: "primary",
										onClick: () => setToolsModalOpen(false),
										children: t("mcpServers.primitives.close")
									})
								})]
							}),
							onClose: () => setToolsModalOpen(false),
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpImportExportModal, {
							open: importOpen,
							text: importText,
							onChange: setImportText,
							importing,
							error: importError,
							skipped: importSkipped,
							existingServerIds,
							onPickFile: (evt) => void handleImportFile(evt),
							onSubmit: () => void handleImportSubmit(),
							onClose: () => setImportOpen(false),
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(McpSaveConfirmModal, {
							confirmState: saveConfirm,
							onCancel: () => setSaveConfirm(null),
							onConfirm: (payload) => void handleConfirmSave(payload),
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
							open: Boolean(pendingDeleteServer),
							variant: "danger",
							title: t("mcpServers.deleteDialog.title"),
							description: t("mcpServers.deleteDialog.description", { name: pendingDeleteServer?.name || pendingDeleteServer?.id || "" }),
							cancelLabel: t("mcpServers.deleteDialog.cancel"),
							confirmLabel: deleting ? t("mcpServers.deleteDialog.deleting") : t("mcpServers.deleteDialog.confirm"),
							closeLabel: t("mcpServers.primitives.close"),
							loading: deleting,
							onCancel: cancelDelete,
							onConfirm: () => void confirmDelete()
						})
					]
				})
			});
		}
		// src/client/hero/SessionSettingsHeroChip.tsx
		const identity = (state) => state;
		function SessionSettingsHeroChip({ remote, locale, t: propT, sessionId, useSessions, useWorkspaces, useDocumentPortal, notify }) {
			const [modalOpen, setModalOpen] = (0, react.useState)(false);
			const [hasOverride, setHasOverride] = (0, react.useState)(false);
			const { t: runtimeT } = useLocaleRuntime(locale);
			const t = locale ? runtimeT : propT ?? runtimeT;
			const currentWorkspace = resolvePageWorkspace({
				sessions: useSessions(identity),
				workspaces: useWorkspaces(identity),
				sessionId
			});
			const currentWorkspaceId = currentWorkspace?.workspaceId;
			const currentWorkspaceTitle = currentWorkspace?.title || currentWorkspace?.path;
			const checkOverride = (0, react.useCallback)(() => {
				if (!sessionId) {
					setHasOverride(false);
					return;
				}
				fetch(`${API_ENDPOINTS.getSettings}?sessionId=${encodeURIComponent(sessionId)}`).then((res) => res.json()).then((data) => {
					if (data?.ok) setHasOverride(isSessionCustomized(data.sessionConfig));
				}).catch(() => {});
			}, [sessionId]);
			(0, react.useEffect)(() => {
				checkOverride();
			}, [checkOverride]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(PortalProvider, {
				useDocumentPortal,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `dsh-ss-hero-chip${modalOpen ? " is-active" : ""}${hasOverride ? " is-customized" : ""}`,
					title: t("sessionSettings.heroChipHint"),
					"aria-haspopup": "dialog",
					"aria-expanded": modalOpen,
					onClick: () => setModalOpen(true),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconSettings, {
							size: 15,
							className: "dsh-ss-hero-chip-icon"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-ss-hero-chip-label",
							children: t("sessionSettings.title")
						}),
						hasOverride ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-ss-hero-chip-badge",
							children: t("sessionSettings.scope.sessionCustom")
						}) : null
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
					open: modalOpen,
					size: "xl",
					flushBody: true,
					closeLabel: t("sessionSettings.action.close"),
					onClose: () => setModalOpen(false),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionSettingsViewPage, {
						mode: "modal",
						remote,
						locale,
						t,
						sessionId,
						workspaceId: currentWorkspaceId,
						workspaceTitle: currentWorkspaceTitle,
						useSessions,
						useWorkspaces,
						useDocumentPortal,
						notify,
						onClose: () => setModalOpen(false),
						onSave: () => {
							checkOverride();
						}
					})
				})]
			});
		}
		/**
		* Co-located stylesheet for the conversation hero options chip.
		*/
		const HERO_CHIP_STYLES = `
.dsh-ss-hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  corner-shape: round;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-family, inherit);
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), color var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}

.dsh-ss-hero-chip:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

@media (hover: hover) {
  .dsh-ss-hero-chip:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l4);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-ss-hero-chip.is-active {
  background: var(--dsw-alias-bg-multi-select);
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 40%, var(--dsw-alias-border-l3));
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-hero-chip.is-customized {
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 35%, var(--dsw-alias-border-l3));
}

.dsh-ss-hero-chip-icon {
  flex: none;
  color: currentColor;
}

.dsh-ss-hero-chip-label {
  font-weight: 400;
}

.dsh-ss-hero-chip-badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--dsw-radius-xs);
  corner-shape: round;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font-size: 11px;
  font-weight: 500;
  line-height: 14px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-hero-chip {
    transition: none;
  }
}
`;
		// src/client/skills/index.ts
		/**
		* Co-located stylesheet for `src/client/skills/`.
		*/
		const SKILLS_STYLES = `
.dsh-ss-skill-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

.dsh-ss-skill-modal-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dsh-ss-skill-modal-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-ss-skill-meta-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
}

.dsh-ss-skill-meta-desc {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ss-skill-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 6px;
  font-size: 12px;
  line-height: 18px;
}

.dsh-ss-skill-meta-label {
  color: var(--dsw-alias-label-tertiary);
  font-weight: 500;
  flex: none;
}

.dsh-ss-skill-meta-value {
  color: var(--dsw-alias-label-secondary);
  min-width: 0;
  word-break: break-word;
}

.dsh-ss-skill-meta-path {
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  word-break: break-all;
}

.dsh-ss-skill-loading {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 14px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ss-skill-pre {
  margin: 0;
  padding: 14px;
  max-height: 360px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 12px;
  line-height: 19px;
  white-space: pre-wrap;
  word-break: break-word;
}
`;
		// src/client/index.ts
		const e = react.createElement;
		const inject = [
			"slots",
			"locale",
			"remote",
			"remote:models"
		];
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
				if (this.state.error) return e("div", {
					className: "dsh-ss-root",
					style: {
						padding: 32,
						color: "var(--dsw-alias-state-error-primary)",
						background: "var(--dsw-alias-bg-layer-1)",
						fontFamily: "var(--ds-font-family-code, monospace)",
						whiteSpace: "pre-wrap",
						height: "100%",
						overflow: "auto"
					}
				}, e("h3", { style: { marginTop: 0 } }, "Session Settings Plugin Error:"), e("p", null, String(this.state.error.message || this.state.error)), e("pre", { style: {
					fontSize: 12,
					opacity: .8
				} }, this.state.error.stack));
				return this.props.children;
			}
		};
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(LOCALE_NS, {
				zh: flattenDictionary(zh),
				en: flattenDictionary(en)
			}), "session-settings: locale");
			let translator = ctx.locale.bind(LOCALE_NS);
			ctx.effect(() => ctx.locale.subscribe(() => {
				translator = ctx.locale.bind(LOCALE_NS);
			}), "session-settings: locale updates");
			ctx.effect(() => {
				const style = document.createElement("style");
				style.dataset.plugin = "@local/dsh-session-settings";
				style.textContent = composeStyles(UI_KIT_CSS, DOMAIN_COMPONENT_STYLES, MCP_STYLES, SESSION_STYLES, SKILLS_STYLES, HERO_CHIP_STYLES);
				document.head.appendChild(style);
				return () => style.remove();
			}, "session-settings: styles");
			const notify = (message, success) => {
				ctx.get("contextMenus")?.notify(message, success);
			};
			const remote = ctx.remote;
			ctx.slots.inject("plugins.row.config", () => ctx.slots.register({
				name: "plugins.row.config",
				key: "@local/dsh-session-settings#session-settings",
				locale: LOCALE_NS
			}, function McpServersRowConfig(props) {
				const { view, useDocumentPortal } = props;
				const runtime = useLocaleRuntime(ctx.locale);
				if (view === "summary") return e("span", null, runtime.t("mcpServers.desc"));
				return e(McpServersSettingsTab, {
					embedded: true,
					locale: ctx.locale,
					t: runtime.t,
					notify,
					useDocumentPortal
				});
			}));
			ctx.slots.inject("conversation.view", () => ctx.slots.register({
				name: "conversation.view",
				id: "session-settings",
				order: 20,
				locale: LOCALE_NS,
				label: () => translator("sessionSettings.title")
			}, function SessionSettingsTabSlot(props) {
				const slotProps = props;
				return e(SessionSettingsErrorBoundary, null, e(SessionSettingsViewPage, {
					sessionId: slotProps.sessionId,
					workspaceId: slotProps.workspaceId,
					useSessions: slotProps.useSessions,
					useWorkspaces: slotProps.useWorkspaces,
					useDocumentPortal: slotProps.useDocumentPortal,
					locale: ctx.locale,
					remote,
					t: translator,
					notify,
					mode: "conversation-view"
				}));
			}));
			ctx.slots.inject("conversation.hero.options", () => ctx.slots.register({
				name: "conversation.hero.options",
				id: "session-settings",
				order: 10,
				locale: LOCALE_NS,
				label: () => translator("sessionSettings.title")
			}, function SessionSettingsHeroSeat(props) {
				const slotProps = props;
				return e(SessionSettingsHeroChip, {
					sessionId: slotProps.sessionId,
					useSessions: slotProps.useSessions,
					useWorkspaces: slotProps.useWorkspaces,
					useDocumentPortal: slotProps.useDocumentPortal,
					locale: ctx.locale,
					remote,
					t: translator,
					notify
				});
			}));
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map