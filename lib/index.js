import { z } from "zod";
import { createHash } from "node:crypto";
import { Client, StreamableHTTPClientTransport, UriTemplate } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import os from "node:os";
import fs from "node:fs";
import path from "node:path";
//#region lib/types/types.js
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
/** Write targets accepted by `API_ENDPOINTS.saveSettings`. */
const SETTINGS_SCOPE_IDS = [
	"session",
	"workspace",
	"global"
];
function isSettingsScopeId(value) {
	return typeof value === "string" && SETTINGS_SCOPE_IDS.includes(value);
}
//#endregion
//#region lib/types/shared/settings.js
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
function resolveEffectiveMcp$1(layers) {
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
function resolveEffectiveSkills$1(layers) {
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
function resolveEffectiveGeneral(layers) {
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
//#region lib/types/server/session/storage.js
/**
* Longest description that survives normalization; keeps prompt text bounded.
*
* Exported because the sandbox template registry writes the same sentences into
* the same prompt text: a looser cap there would let a preset carry a
* description a hand-typed row could never have.
*/
const MAX_ALLOW_DESCRIPTION_CHARS = 200;
/**
* Normalize one allow entry, or drop it.
*
* A path is the entire payload, so an entry without a usable one carries no
* meaning and is discarded rather than persisted as a grant that resolves to
* nothing. The description is optional and truncated: it is prompt text, and an
* unbounded value here would let a settings document inflate every request.
*/
function normalizeSandboxAllowEntry(raw) {
	if (!raw || typeof raw !== "object") return void 0;
	const entry = raw;
	const path = typeof entry.path === "string" ? entry.path.trim() : "";
	if (!path) return void 0;
	const description = typeof entry.description === "string" ? entry.description.trim() : "";
	return {
		path,
		...description ? { description: description.slice(0, 200) } : {}
	};
}
function normalizeSandboxAllow(raw) {
	if (!Array.isArray(raw)) return [];
	const entries = [];
	for (const item of raw) {
		const entry = normalizeSandboxAllowEntry(item);
		if (entry) entries.push(entry);
	}
	return entries;
}
function normalizeSandboxConfig(raw) {
	if (!raw || typeof raw !== "object") return { mode: "workspace" };
	const mode = raw.mode === "custom" ? "custom" : raw.mode === "global" ? "global" : "workspace";
	if (mode === "custom") return {
		mode: "custom",
		allow: normalizeSandboxAllow(raw.allow)
	};
	return { mode };
}
function normalizeSubagentModelTarget(raw) {
	if (!raw || typeof raw !== "object") return void 0;
	const provider = typeof raw.provider === "string" ? raw.provider.trim() : "";
	const model = typeof raw.model === "string" ? raw.model.trim() : "";
	if (!provider || !model) return void 0;
	return {
		provider,
		model,
		reasoningEffort: typeof raw.reasoningEffort === "string" && raw.reasoningEffort.trim() ? raw.reasoningEffort.trim() : void 0
	};
}
function normalizeGlobalSettings(raw) {
	if (!raw || typeof raw !== "object") return structuredClone(DEFAULT_GLOBAL_SETTINGS);
	const general = normalizeGeneralConfig(raw.general, "global");
	const subagentModel = {};
	const rawMcp = raw.mcp;
	const enabledServerIds = Array.isArray(rawMcp?.enabledServerIds) ? rawMcp.enabledServerIds.filter((id) => typeof id === "string" && id.trim().length > 0) : [];
	const toolsMode = {};
	if (rawMcp?.toolsMode && typeof rawMcp.toolsMode === "object") {
		for (const [k, v] of Object.entries(rawMcp.toolsMode)) if (typeof k === "string" && (v === "custom" || v === "global")) toolsMode[k] = v;
	}
	const disabledTools = {};
	if (rawMcp?.disabledTools && typeof rawMcp.disabledTools === "object") {
		for (const [k, v] of Object.entries(rawMcp.disabledTools)) if (typeof k === "string" && Array.isArray(v)) disabledTools[k] = v.filter((name) => typeof name === "string" && name.trim().length > 0);
	}
	const mcp = {
		enabledServerIds,
		...Object.keys(toolsMode).length > 0 ? { toolsMode } : {},
		...Object.keys(disabledTools).length > 0 ? { disabledTools } : {}
	};
	const rawSkills = raw.skills;
	return {
		general,
		subagentModel,
		mcp,
		skills: {
			disabledModelSkills: Array.isArray(rawSkills?.disabledModelSkills) ? rawSkills.disabledModelSkills.filter((s) => typeof s === "string" && s.trim().length > 0) : [],
			disabledUserSkills: Array.isArray(rawSkills?.disabledUserSkills) ? rawSkills.disabledUserSkills.filter((s) => typeof s === "string" && s.trim().length > 0) : []
		},
		sandbox: { allow: normalizeSandboxAllow(raw.sandbox?.allow) }
	};
}
function normalizeGeneralConfig(raw, scope) {
	if (scope === "global") return { copyConfigOnFork: typeof raw?.copyConfigOnFork === "boolean" ? raw.copyConfigOnFork : true };
	if (!raw || typeof raw !== "object") return { mode: scope === "workspace" ? "global" : "workspace" };
	if (scope === "workspace") {
		if (raw.mode === "custom") return {
			mode: "custom",
			copyConfigOnFork: typeof raw.copyConfigOnFork === "boolean" ? raw.copyConfigOnFork : true
		};
		return { mode: "global" };
	}
	if (raw.mode === "custom") return {
		mode: "custom",
		copyConfigOnFork: typeof raw.copyConfigOnFork === "boolean" ? raw.copyConfigOnFork : true
	};
	if (raw.mode === "global") return { mode: "global" };
	return { mode: "workspace" };
}
function normalizeSubagentModelConfig(raw) {
	if (!raw || typeof raw !== "object") return { mode: "workspace" };
	const mode = raw.mode === "custom" ? "custom" : raw.mode === "global" ? "global" : "workspace";
	const allowAgentSelectModel = raw.allowAgentSelectModel !== void 0 ? Boolean(raw.allowAgentSelectModel) : void 0;
	const overrideForkModel = raw.overrideForkModel !== void 0 ? Boolean(raw.overrideForkModel) : void 0;
	const extraFlags = {
		...allowAgentSelectModel !== void 0 ? { allowAgentSelectModel } : {},
		...overrideForkModel !== void 0 ? { overrideForkModel } : {}
	};
	if (mode === "custom") {
		if (raw.inherit === true) return {
			mode: "custom",
			inherit: true,
			...extraFlags
		};
		const modelPayload = raw.model;
		const target = normalizeSubagentModelTarget(modelPayload);
		if (target) return {
			mode: "custom",
			inherit: false,
			model: target,
			...extraFlags
		};
		return {
			mode: "custom",
			inherit: true,
			...extraFlags
		};
	}
	return {
		mode,
		...extraFlags
	};
}
function normalizeMcpConfig(raw) {
	if (!raw || typeof raw !== "object") return { mode: "workspace" };
	const mode = raw.mode === "custom" ? "custom" : raw.mode === "global" ? "global" : "workspace";
	if (mode === "custom") {
		const enabledServerIds = Array.isArray(raw.enabledServerIds) ? raw.enabledServerIds.filter((id) => typeof id === "string" && id.trim().length > 0) : [];
		const toolsMode = {};
		if (raw.toolsMode && typeof raw.toolsMode === "object") {
			for (const [k, v] of Object.entries(raw.toolsMode)) if (typeof k === "string" && (v === "custom" || v === "global")) toolsMode[k] = v;
		}
		const disabledTools = {};
		if (raw.disabledTools && typeof raw.disabledTools === "object") {
			for (const [k, v] of Object.entries(raw.disabledTools)) if (typeof k === "string" && Array.isArray(v)) disabledTools[k] = v.filter((name) => typeof name === "string" && name.trim().length > 0);
		}
		return {
			mode: "custom",
			enabledServerIds,
			...Object.keys(toolsMode).length > 0 ? { toolsMode } : {},
			...Object.keys(disabledTools).length > 0 ? { disabledTools } : {}
		};
	}
	return { mode };
}
function normalizeSkillsConfig(raw) {
	if (!raw || typeof raw !== "object") return { mode: "workspace" };
	const mode = raw.mode === "custom" ? "custom" : raw.mode === "global" ? "global" : "workspace";
	if (mode === "custom") return {
		mode: "custom",
		disabledModelSkills: Array.isArray(raw.disabledModelSkills) ? raw.disabledModelSkills.filter((s) => typeof s === "string" && s.trim().length > 0) : [],
		disabledUserSkills: Array.isArray(raw.disabledUserSkills) ? raw.disabledUserSkills.filter((s) => typeof s === "string" && s.trim().length > 0) : []
	};
	return { mode };
}
function normalizeSessionSettings(raw, scope = "session") {
	if (!raw || typeof raw !== "object") {
		if (scope === "workspace") return {
			general: { mode: "global" },
			subagentModel: { mode: "global" },
			mcp: { mode: "global" },
			skills: { mode: "global" },
			sandbox: { mode: "global" }
		};
		return structuredClone(DEFAULT_SESSION_SETTINGS);
	}
	return {
		general: normalizeGeneralConfig(raw.general, scope),
		subagentModel: normalizeSubagentModelConfig(raw.subagentModel),
		mcp: normalizeMcpConfig(raw.mcp),
		skills: normalizeSkillsConfig(raw.skills),
		sandbox: normalizeSandboxConfig(raw.sandbox)
	};
}
function renameMcpInConfig(mcp, oldId, newId) {
	if (!mcp) return false;
	let changed = false;
	if (Array.isArray(mcp.enabledServerIds) && mcp.enabledServerIds.includes(oldId)) {
		mcp.enabledServerIds = mcp.enabledServerIds.map((id) => id === oldId ? newId : id);
		changed = true;
	}
	if (mcp.toolsMode && oldId in mcp.toolsMode) {
		mcp.toolsMode[newId] = mcp.toolsMode[oldId];
		delete mcp.toolsMode[oldId];
		changed = true;
	}
	if (mcp.disabledTools && oldId in mcp.disabledTools) {
		mcp.disabledTools[newId] = mcp.disabledTools[oldId];
		delete mcp.disabledTools[oldId];
		changed = true;
	}
	return changed;
}
function renameServerIdInSessionStore(store, oldId, newId) {
	if (!oldId || !newId || oldId === newId) return false;
	let changed = false;
	if (store.globalConfig?.mcp) {
		if (renameMcpInConfig(store.globalConfig.mcp, oldId, newId)) changed = true;
	}
	if (store.workspaces) {
		for (const wsConfig of Object.values(store.workspaces)) if (wsConfig?.mcp && renameMcpInConfig(wsConfig.mcp, oldId, newId)) changed = true;
	}
	if (store.sessions) {
		for (const sCfg of Object.values(store.sessions)) if (sCfg?.mcp && renameMcpInConfig(sCfg.mcp, oldId, newId)) changed = true;
	}
	return changed;
}
/** Project the store onto the three layers one resolution reads. */
function layersFor(store, sessionId, workspaceId) {
	return {
		session: sessionId ? store.sessions?.[sessionId] : void 0,
		workspace: workspaceId ? store.workspaces?.[workspaceId] : void 0,
		global: store.globalConfig
	};
}
function resolveEffectiveGeneralForSession(store, sessionId, workspaceId) {
	return resolveEffectiveGeneral(layersFor(store, sessionId, workspaceId));
}
function resolveEffectiveSubagentModel(store, sessionId, workspaceId) {
	return resolveEffectiveSubagentModel$1(layersFor(store, sessionId, workspaceId));
}
function resolveEffectiveMcp(store, mcpStore, sessionId, workspaceId) {
	const effective = resolveEffectiveMcp$1(layersFor(store, sessionId, workspaceId));
	const effectiveDisabledTools = {};
	for (const server of Object.values(mcpStore.servers)) if (effective.toolsMode[server.id] === "custom" && effective.disabledTools[server.id]) effectiveDisabledTools[server.id] = effective.disabledTools[server.id];
	else effectiveDisabledTools[server.id] = Array.isArray(server.disabledTools) ? server.disabledTools : [];
	return {
		mode: effective.mode,
		enabledServerIds: effective.enabledServerIds,
		toolsMode: effective.toolsMode,
		disabledTools: effective.disabledTools,
		effectiveDisabledTools
	};
}
function resolveEffectiveSkills(store, sessionId, workspaceId) {
	const effective = resolveEffectiveSkills$1(layersFor(store, sessionId, workspaceId));
	return {
		...effective,
		effectiveDisabledModelSkills: effective.disabledModelSkills,
		effectiveDisabledUserSkills: effective.disabledUserSkills
	};
}
/**
* The effective extra-writable-directory list for one session.
*
* The ladder itself lives in `src/shared/settings.ts`; this function only
* projects the store onto its layers, so the settings panel and the sandbox
* enforcement cannot disagree about which scope wins.
*/
function resolveEffectiveSandbox(store, sessionId, workspaceId) {
	const effective = resolveEffectiveSandbox$1(layersFor(store, sessionId, workspaceId));
	return {
		mode: effective.mode,
		allow: effective.allow
	};
}
//#endregion
//#region lib/types/server/storage/domains.js
/**
* The configuration stores, declared as storage domains.
*
* The settings and MCP stores used to be hand-written files: build a path,
* `mkdir` lazily, parse the whole document, rewrite it through tmp+rename. The
* host already mounts a
* storage hub whose `json` backend roots at `$DSH_HOME/storages` and a domain
* form on top of it that adds per-record zod validation, a format version, one
* serialized write chain, and a change event. Declaring the stores here is
* strictly less code than maintaining that machinery a second time.
*
* Record schemas are LOOSE objects on purpose: they check the types of the
* fields this plugin knows and keep everything else. A strict schema would drop
* unknown keys on every read, which is exactly the silent data loss the old
* normalizers already risked.
*/
/**
* The host's own name grammar for a storage unit or table.
*
* Copied, not imported: this half is bundled on its own and resolves no host
* package at runtime, so `@deepseek-ai/dsh-storage-domain` is only available as
* types. {@link defineDomain} below restates the host's checks against this
* pattern, which is the part that can fail.
*/
const UNIT_NAME_RE = /^[a-z][a-z0-9_]*$/;
/**
* Validate one domain declaration at module load.
*
* Mirrors `defineDomain()` from `@deepseek-ai/dsh-storage-domain`, which is what
* a host-owned consumer calls. That helper's value is TIMING: a name typo, a
* bad version, or a global schema that accepts `null` (the medium's "never
* written" sentinel) throws while this module is being loaded, instead of
* surfacing from `open()` later as a storage failure that reads like data
* corruption.
*
* @param spec - the declaration to check.
* @returns the same declaration.
*/
function defineDomain(spec) {
	if (!UNIT_NAME_RE.test(spec.name)) throw new Error(`domain name '${spec.name}' must match ${UNIT_NAME_RE}`);
	if (!Number.isInteger(spec.version) || spec.version < 0) throw new Error(`domain '${spec.name}' version must be a non-negative integer, got ${spec.version}`);
	for (const compat of spec.compatibleVersions ?? []) if (!Number.isInteger(compat) || compat < 0 || compat >= spec.version) throw new Error(`domain '${spec.name}' compatibleVersions entries must be non-negative integers below version ${spec.version}, got ${compat}`);
	if (spec.layout !== void 0 && spec.layout !== "single" && spec.layout !== "per-record") throw new Error(`domain '${spec.name}' layout must be 'single' or 'per-record', got ${String(spec.layout)}`);
	for (const table of Object.keys(spec.tables)) if (!UNIT_NAME_RE.test(table)) throw new Error(`domain '${spec.name}' table name '${table}' must match ${UNIT_NAME_RE}`);
	const globalSchema = spec.global?.schema;
	if (globalSchema && globalSchema.safeParse?.(null).success) throw new Error(`domain '${spec.name}' global schema must not accept null: null is the medium's "never written" sentinel, so a stored null could not round-trip`);
	return spec;
}
/** One session or workspace settings entry. */
const settingsRecord = z.looseObject({
	general: z.record(z.string(), z.unknown()).optional(),
	subagentModel: z.record(z.string(), z.unknown()).optional(),
	mcp: z.record(z.string(), z.unknown()).optional(),
	skills: z.record(z.string(), z.unknown()).optional(),
	sandbox: z.record(z.string(), z.unknown()).optional()
});
/**
* One MCP server record.
*
* `transport` stays `z.string()` at the storage boundary so historical records
* saved under removed spellings (`sse`, `streamable-http-or-sse`) load cleanly
* and surface a clear migration message instead of failing `open()`.
*/
const mcpServerRecord = z.looseObject({
	id: z.string(),
	name: z.string(),
	transport: z.string()
});
/**
* Session and workspace settings.
*
* `sessions` and `workspaces` are two tables rather than one keyed table so a
* session id and a workspace id can never collide. The deployment-wide entry
* rides the domain's global slot.
*/
const sessionSettingsSpec = defineDomain({
	name: "session_settings",
	version: 1,
	layout: "single",
	global: {
		schema: settingsRecord,
		initial: {}
	},
	tables: {
		sessions: { valueSchema: settingsRecord },
		workspaces: { valueSchema: settingsRecord }
	}
});
/** The MCP server store. */
const mcpServersSpec = defineDomain({
	name: "mcp_servers",
	version: 1,
	layout: "single",
	tables: { servers: { valueSchema: mcpServerRecord } }
});
/**
* The sandbox panel's user-authored presets.
*
* A third domain rather than a corner of the settings document: these are
* shared by every session and edited outside the scope ladder, so storing them
* in any one scope's config would make their owner ambiguous the moment a save
* ran under that scope.
*/
const sandboxTemplatesSpec = defineDomain({
	name: "sandbox_templates",
	version: 1,
	layout: "single",
	tables: { templates: { valueSchema: z.looseObject({
		id: z.string(),
		name: z.string(),
		entries: z.array(z.record(z.string(), z.unknown())),
		createdAt: z.number().optional()
	}) } }
});
/** Records whose JSON differs between two snapshots, by key. */
function changedKeys(previous, next) {
	const put = [];
	const drop = [];
	for (const [key, value] of Object.entries(next)) if (JSON.stringify(previous[key]) !== JSON.stringify(value)) put.push([key, value]);
	for (const key of Object.keys(previous)) if (!(key in next)) drop.push(key);
	return {
		put,
		drop
	};
}
/**
* Open both domains and hand back the live stores.
*
* A domain that cannot open (unparsable medium, version mismatch, a record the
* schema rejects) rejects here, which fails plugin activation: the alternative
* is serving half a configuration while believing it is whole.
*
* @param ctx - context whose effect closes the domains, and that carries `storageDomain`.
* @returns the live stores and their flush functions.
*/
async function openStores(ctx) {
	const facility = ctx.storageDomain;
	const settingsDomain = await facility.open(sessionSettingsSpec);
	const mcpDomain = await facility.open(mcpServersSpec);
	const templateDomain = await facility.open(sandboxTemplatesSpec);
	ctx.effect(() => () => {
		settingsDomain.close();
		mcpDomain.close();
		templateDomain.close();
	}, "session-settings: config domains");
	const sessionTable = settingsDomain.table("sessions");
	const workspaceTable = settingsDomain.table("workspaces");
	const serverTable = mcpDomain.table("servers");
	const templateTable = templateDomain.table("templates");
	const readSessionSettings = () => {
		const store = {
			globalConfig: normalizeGlobalSettings(settingsDomain.global.get()),
			workspaces: {},
			sessions: {}
		};
		for (const [id, config] of workspaceTable.entries()) store.workspaces[id] = normalizeSessionSettings(config, "workspace");
		for (const [id, config] of sessionTable.entries()) store.sessions[id] = normalizeSessionSettings(config);
		return store;
	};
	const readMcpServers = () => {
		const store = { servers: {} };
		for (const [id, config] of serverTable.entries()) {
			const detected = config.detectedTransport;
			if (detected !== void 0 && detected !== "stdio" && detected !== "streamable-http") {
				const { detectedTransport: _legacy, ...rest } = config;
				store.servers[id] = rest;
			} else store.servers[id] = config;
		}
		return store;
	};
	const readSandboxTemplates = () => {
		const store = { templates: {} };
		for (const [id, template] of templateTable.entries()) store.templates[id] = template;
		return store;
	};
	const sessionSettings = readSessionSettings();
	const mcpServers = readMcpServers();
	const sandboxTemplates = readSandboxTemplates();
	let persistedSessions = structuredClone(sessionSettings.sessions);
	let persistedWorkspaces = structuredClone(sessionSettings.workspaces ?? {});
	let persistedGlobal = structuredClone(sessionSettings.globalConfig);
	let persistedServers = structuredClone(mcpServers);
	let persistedTemplates = structuredClone(sandboxTemplates);
	const persistSessionSettings = async () => {
		const sessions = changedKeys(persistedSessions, sessionSettings.sessions);
		const workspaces = changedKeys(persistedWorkspaces, sessionSettings.workspaces ?? {});
		for (const [key, value] of sessions.put) await sessionTable.put(key, value);
		for (const key of sessions.drop) await sessionTable.delete(key);
		for (const [key, value] of workspaces.put) await workspaceTable.put(key, value);
		for (const key of workspaces.drop) await workspaceTable.delete(key);
		if (JSON.stringify(persistedGlobal) !== JSON.stringify(sessionSettings.globalConfig)) await settingsDomain.global.set(sessionSettings.globalConfig);
		persistedSessions = structuredClone(sessionSettings.sessions);
		persistedWorkspaces = structuredClone(sessionSettings.workspaces ?? {});
		persistedGlobal = structuredClone(sessionSettings.globalConfig);
	};
	const persistMcpServers = async () => {
		const servers = changedKeys(persistedServers.servers, mcpServers.servers);
		for (const [key, value] of servers.put) await serverTable.put(key, value);
		for (const key of servers.drop) await serverTable.delete(key);
		persistedServers = structuredClone(mcpServers);
	};
	const persistSandboxTemplates = async () => {
		const templates = changedKeys(persistedTemplates.templates, sandboxTemplates.templates);
		for (const [key, value] of templates.put) await templateTable.put(key, value);
		for (const key of templates.drop) await templateTable.delete(key);
		persistedTemplates = structuredClone(sandboxTemplates);
	};
	return {
		sessionSettings,
		mcpServers,
		sandboxTemplates,
		persistSessionSettings,
		persistMcpServers,
		persistSandboxTemplates
	};
}
//#endregion
//#region lib/types/server/mcp/naming.js
const MAX_PUBLIC_NAME_LENGTH = 64;
const INVALID_NAME_CHARS = /[^A-Za-z0-9_-]/g;
const HASH_LENGTH = 12;
/**
* Deterministic public tool name calculation, matching DSH @deepseek-ai/dsh-mcp-client
*/
function publicToolName(serverName, rawName) {
	const joined = `mcp__${serverName}__${rawName}`;
	const normalized = joined.replace(INVALID_NAME_CHARS, "_");
	if (normalized === joined && normalized.length <= MAX_PUBLIC_NAME_LENGTH) return normalized;
	const hash = createHash("sha256").update(`${serverName}\0${rawName}`).digest("hex").slice(0, HASH_LENGTH);
	return `${normalized.slice(0, 51)}_${hash}`;
}
//#endregion
//#region lib/types/server/mcp/manager.js
const DEFAULT_CLOSE_TIMEOUT_MS = 5e3;
const DEFAULT_MAX_INSTRUCTION_BYTES = 32768;
const DEFAULT_CATALOG_DESCRIPTION_MAX_LENGTH = 160;
function delay(ms) {
	return new Promise((resolve) => {
		const timer = setTimeout(resolve, ms);
		if (typeof timer.unref === "function") timer.unref();
	});
}
var McpManager = class {
	ctx;
	getMcpStore;
	getSessionSettingsStore;
	/** Map of serverId -> active McpServerInstance mounted through ctx.mcpClientHost */
	instances = /* @__PURE__ */ new Map();
	/** Map of serverId -> resolved status handle once instance.ready settles */
	statusHandles = /* @__PURE__ */ new Map();
	/** Map of serverId -> disposer for status handle onChange subscription */
	statusDetachers = /* @__PURE__ */ new Map();
	/** Map of publicToolName -> { serverId, rawName } metadata */
	toolMeta = /* @__PURE__ */ new Map();
	/** Map of serverId -> Set of publicToolNames registered for that server */
	serverToolMap = /* @__PURE__ */ new Map();
	/** Map of serverId -> last activation/mount error message (cleared on refresh/unmount) */
	lastErrors = /* @__PURE__ */ new Map();
	/**
	* serverId -> fingerprint of the config the live instance was mounted with.
	*
	* Lets `syncServer()` skip a teardown+remount when nothing that affects the
	* connection actually changed; a settings save used to rebuild every live
	* connection even when it touched no server config at all.
	*/
	mountedConfigKeys = /* @__PURE__ */ new Map();
	/** Active sync promises to prevent race conditions */
	activeSyncs = /* @__PURE__ */ new Map();
	constructor(ctx, getMcpStore, getSessionSettingsStore) {
		this.ctx = ctx;
		this.getMcpStore = getMcpStore;
		this.getSessionSettingsStore = getSessionSettingsStore;
	}
	/**
	* Check if an MCP server is currently needed.
	*
	* "Needed" means some scope's explicit `enabledServerIds` names it. There is
	* deliberately no per-server default flag: such a flag could only ever drive
	* mounting, since visibility is resolved from the scope lists, and a server
	* that is connected but visible nowhere is pure cost.
	*/
	isServerNeeded(serverId) {
		if (!this.getMcpStore().servers[serverId]) return false;
		const sessionSettingsStore = this.getSessionSettingsStore?.();
		if (sessionSettingsStore) {
			if (sessionSettingsStore.globalConfig?.mcp?.enabledServerIds?.includes(serverId)) return true;
			if (sessionSettingsStore.workspaces) {
				for (const wsConfig of Object.values(sessionSettingsStore.workspaces)) if (wsConfig?.mcp?.mode === "custom" && wsConfig.mcp.enabledServerIds?.includes(serverId)) return true;
			}
			if (sessionSettingsStore.sessions) {
				for (const sessionConfig of Object.values(sessionSettingsStore.sessions)) if (sessionConfig.mcp?.mode === "custom" && sessionConfig.mcp.enabledServerIds?.includes(serverId)) return true;
			}
		}
		return false;
	}
	/**
	* Get metadata for a public tool name.
	*/
	getToolMeta(publicName) {
		return this.toolMeta.get(publicName);
	}
	/**
	* Check if a tool is an MCP tool managed by this plugin.
	*/
	isMcpTool(publicName) {
		return this.toolMeta.has(publicName) || publicName.startsWith("mcp__");
	}
	/**
	* The exact config object handed to `ctx.mcpClientHost`.
	*
	* The single source for BOTH the mounted instance's config and its fingerprint,
	* so the two cannot drift: a field added here is automatically part of the
	* identity that decides whether a remount is needed.
	*/
	mountConfigOf(server) {
		if (server.transport !== "stdio" && server.transport !== "streamable-http") throw new Error(`Unsupported MCP transport "${String(server.transport)}": SSE is no longer supported; reconfigure as "streamable-http".`);
		const baseConfig = {
			serverName: server.id,
			toolCallTimeoutMs: server.toolCallTimeoutMs ?? 6e4,
			closeTimeoutMs: DEFAULT_CLOSE_TIMEOUT_MS,
			expandTemplates: false,
			failOnStartupError: Boolean(server.failOnStartupError),
			maxInstructionBytes: server.maxInstructionBytes ?? DEFAULT_MAX_INSTRUCTION_BYTES,
			reconnect: {
				enabled: server.reconnect?.enabled ?? true,
				initialDelayMs: server.reconnect?.initialDelayMs ?? 500,
				maxDelayMs: server.reconnect?.maxDelayMs ?? 3e4,
				maxAttempts: server.reconnect?.maxAttempts ?? 10
			},
			toolLoading: "eager",
			catalogDescriptionMaxLength: DEFAULT_CATALOG_DESCRIPTION_MAX_LENGTH
		};
		return server.transport === "stdio" ? {
			...baseConfig,
			transport: "stdio",
			command: server.command ?? "",
			args: server.args ?? [],
			env: server.env ?? {},
			cwd: server.cwd ?? ""
		} : {
			...baseConfig,
			transport: "streamable-http",
			url: server.url ?? "",
			headers: server.headers ?? {}
		};
	}
	/**
	* Key-order-independent serialization for config comparison.
	*
	* `JSON.stringify` alone would report a change whenever the form re-submits
	* the same `env`/`headers` entries in a different order, causing a remount
	* that changes nothing.
	*/
	canonical(value) {
		if (value === null || typeof value !== "object") return JSON.stringify(value);
		if (Array.isArray(value)) return `[${value.map((entry) => this.canonical(entry)).join(",")}]`;
		return `{${Object.entries(value).filter(([, entry]) => entry !== void 0).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([key, entry]) => `${JSON.stringify(key)}:${this.canonical(entry)}`).join(",")}}`;
	}
	/**
	* Mount official `@deepseek-ai/dsh-mcp-client` instance via `ctx.mcpClientHost`.
	*/
	async mountOfficialClient(server, opts = {}) {
		await this.unmountOfficialClient(server.id);
		const host = this.ctx.get("mcpClientHost");
		if (!host) {
			this.recordMountError(server.id, /* @__PURE__ */ new Error("mcpClientHost service is not available in this Host."));
			return false;
		}
		try {
			const rawConfig = this.mountConfigOf(server);
			const validatedConfig = host.validate(rawConfig, ["mcp", server.id]);
			const instance = host.mount(validatedConfig);
			this.instances.set(server.id, instance);
			this.mountedConfigKeys.set(server.id, this.canonical(rawConfig));
			if (Array.isArray(server.toolDetails)) {
				const names = /* @__PURE__ */ new Set();
				for (const t of server.toolDetails) {
					const pub = publicToolName(server.id, t.name);
					this.toolMeta.set(pub, {
						serverId: server.id,
						rawName: t.name
					});
					names.add(pub);
				}
				this.serverToolMap.set(server.id, names);
			}
			const settled = instance.ready.then((handle) => {
				if (this.instances.get(server.id) !== instance) return;
				this.statusHandles.set(server.id, handle);
				this.syncHandleStatus(server.id, handle);
				const detach = handle.onChange(() => {
					if (this.instances.get(server.id) !== instance) return;
					this.syncHandleStatus(server.id, handle);
				});
				this.statusDetachers.set(server.id, detach);
			}, (err) => {
				if (this.instances.get(server.id) !== instance) return;
				this.recordMountError(server.id, err);
				this.instances.delete(server.id);
				this.mountedConfigKeys.delete(server.id);
				this.statusHandles.delete(server.id);
				const detach = this.statusDetachers.get(server.id);
				this.statusDetachers.delete(server.id);
				detach?.();
				instance.dispose().catch(() => {});
			});
			const settleMs = opts.settleMs ?? 0;
			if (settleMs > 0) await Promise.race([settled, delay(settleMs)]);
			return this.instances.has(server.id) && !this.lastErrors.has(server.id);
		} catch (err) {
			this.recordMountError(server.id, err);
			console.error(`[session-settings] [MCP-MOUNT] Failed to mount official mcp-client for server "${server.name || server.id}" (${server.id}):`, {
				error: err instanceof Error ? err.message : String(err),
				stack: err instanceof Error ? err.stack : void 0,
				config: {
					serverName: server.id,
					transport: server.transport,
					endpoint: server.transport === "stdio" ? server.command : server.url
				}
			});
			return false;
		}
	}
	syncHandleStatus(serverId, handle) {
		if (handle.current().state === "connected") this.lastErrors.delete(serverId);
	}
	/**
	* Unmount official mcp-client instance for a server.
	*
	* The map entry is removed before awaiting dispose() so `isMounted()` turns
	* false immediately; awaiting dispose() makes sure the host releases the
	* `serverName` reservation before a remount reuses it.
	*/
	async unmountOfficialClient(serverId) {
		const instance = this.instances.get(serverId);
		this.instances.delete(serverId);
		this.statusHandles.delete(serverId);
		const detach = this.statusDetachers.get(serverId);
		this.statusDetachers.delete(serverId);
		detach?.();
		const existingNames = this.serverToolMap.get(serverId);
		if (existingNames) {
			for (const pubName of existingNames) this.toolMeta.delete(pubName);
			this.serverToolMap.delete(serverId);
		}
		this.lastErrors.delete(serverId);
		this.mountedConfigKeys.delete(serverId);
		if (!instance) return;
		try {
			await instance.dispose();
		} catch (err) {
			console.warn(`[session-settings] [MCP-UNMOUNT] Error while disposing official mcp-client instance for "${serverId}":`, err instanceof Error ? err.message : String(err));
		}
	}
	/**
	* True while a non-disposed instance exists for the server.
	*/
	isMounted(serverId) {
		return this.instances.has(serverId);
	}
	/**
	* Runtime status of the official client for one server.
	*
	* Everything about the connection comes from the host's own status handle;
	* this only adds whether our mount exists and any activation error.
	*/
	getServerStatus(serverId) {
		const status = { mounted: this.isMounted(serverId) };
		const lastError = this.lastErrors.get(serverId);
		if (lastError) status.lastError = lastError;
		const handle = this.statusHandles.get(serverId);
		if (handle) {
			status.connection = handle.current();
			status.cleanup = handle.closure();
		}
		return status;
	}
	/**
	* Tear down and remount the official client for a server, resetting the
	* bridge's reconnect budget. Serialized against in-flight syncs for the same server.
	*/
	async refreshServer(server, opts = {}) {
		const serverId = server.id;
		const startedAt = Date.now();
		const inFlight = this.activeSyncs.get(serverId);
		if (inFlight) try {
			await inFlight;
		} catch {}
		const run = (async () => {
			this.lastErrors.delete(serverId);
			await this.unmountOfficialClient(serverId);
			const liveServer = this.getMcpStore().servers[serverId] ?? server;
			return {
				remounted: await this.mountOfficialClient(liveServer, { settleMs: opts.settleMs ?? 0 }),
				status: this.getServerStatus(serverId),
				durationMs: Date.now() - startedAt
			};
		})();
		const entry = run.then(() => void 0, () => void 0);
		this.activeSyncs.set(serverId, entry);
		try {
			return await run;
		} finally {
			if (this.activeSyncs.get(serverId) === entry) this.activeSyncs.delete(serverId);
		}
	}
	/** Record a mount/activation failure for status reporting. */
	recordMountError(serverId, err) {
		const message = err instanceof Error ? err.message : String(err);
		this.lastErrors.set(serverId, message);
		console.warn(`[session-settings] [MCP-MOUNT] Official mcp-client activation failed for "${serverId}": ${message}`);
	}
	/**
	* Ensure all servers in the given list are mounted on-demand.
	*/
	async ensureServersMounted(serverIds) {
		if (!Array.isArray(serverIds) || serverIds.length === 0) return;
		const store = this.getMcpStore();
		const pending = serverIds.filter((id) => !this.isMounted(id)).map((id) => store.servers[id]).filter((s) => Boolean(s));
		if (pending.length === 0) return;
		await Promise.all(pending.map((server) => this.syncServer(server)));
	}
	/**
	* Synchronize tool registrations for a single server by mounting/unmounting official client instance.
	*/
	async syncServer(server) {
		if (!server || !server.id) return;
		if (!this.isServerNeeded(server.id)) {
			await this.unmountOfficialClient(server.id);
			return;
		}
		if (this.isMounted(server.id)) try {
			if (this.mountedConfigKeys.get(server.id) === this.canonical(this.mountConfigOf(server))) return;
		} catch {}
		if (this.activeSyncs.has(server.id)) return this.activeSyncs.get(server.id);
		const syncPromise = (async () => {
			try {
				const liveServer = this.getMcpStore().servers[server.id] || server;
				await this.mountOfficialClient(liveServer);
			} catch (err) {
				console.error(`[session-settings] [MCP-SYNC] Sync failed for MCP server "${server.name || server.id}" (${server.id}):`, {
					error: err instanceof Error ? err.message : String(err),
					stack: err instanceof Error ? err.stack : void 0
				});
			} finally {
				this.activeSyncs.delete(server.id);
			}
		})();
		this.activeSyncs.set(server.id, syncPromise);
		return syncPromise;
	}
	/**
	* Synchronize all servers in the store.
	*/
	syncAll() {
		const store = this.getMcpStore();
		const allServers = Object.values(store.servers);
		for (const serverId of Array.from(this.instances.keys())) if (!store.servers[serverId] || !this.isServerNeeded(serverId)) this.unmountOfficialClient(serverId).catch(() => {});
		for (const server of allServers) if (this.isServerNeeded(server.id)) this.syncServer(server).catch(() => {});
		else this.unmountOfficialClient(server.id).catch(() => {});
	}
	/**
	* Teardown and unmount all official client instances on plugin unload.
	*/
	async dispose() {
		const instances = Array.from(this.instances.values());
		const detachers = Array.from(this.statusDetachers.values());
		this.instances.clear();
		this.statusHandles.clear();
		this.statusDetachers.clear();
		this.toolMeta.clear();
		this.serverToolMap.clear();
		this.lastErrors.clear();
		this.mountedConfigKeys.clear();
		this.activeSyncs.clear();
		for (const detach of detachers) try {
			detach();
		} catch {}
		await Promise.allSettled(instances.map(async (instance) => {
			try {
				await instance.dispose();
			} catch {}
		}));
	}
};
//#endregion
//#region lib/types/shared/mcpDocument.js
/** Whether a string is safe to use as a server id (the official client's grammar). */
function isValidServerId(id) {
	return /^[A-Za-z0-9_-]{1,32}$/.test(id);
}
/**
* The document key a server should be stored under.
*
* Ids are the official client's namespace, so a key outside that grammar cannot
* be used verbatim. Unlike the old importer — which rewrote the id to `_` and
* reported success — the caller is told, because `测试` becoming `_____` is
* indistinguishable from data loss.
*/
function serverIdFromKey(key) {
	const trimmed = key.trim();
	return isValidServerId(trimmed) ? trimmed : void 0;
}
//#endregion
//#region lib/types/server/mcp/registry.js
/** Official `dsh-mcp-client` namespacing contract for `mcp__<serverName>__<tool>`. */
const SERVER_NAME_PATTERN = /^[A-Za-z0-9_-]{1,32}$/;
/**
* Normalize one incoming server payload.
*
* The single writer for everything a server config may contain: add, edit, and
* import all pass through here, so the id grammar and the reconnect floor
* cannot be enforced on one path and skipped on another.
*
* @param incoming - the raw payload.
* @param existing - the stored record this write replaces, when there is one.
* @returns the normalized config, or the reason it was refused.
*/
function normalizeServer(incoming, existing) {
	const id = (typeof incoming.id === "string" ? incoming.id : "").trim().replace(/[^a-zA-Z0-9_-]/g, "_");
	const name = (typeof incoming.name === "string" ? incoming.name : "").trim();
	if (!id || !name) return { error: "Server ID and name are required" };
	if (!SERVER_NAME_PATTERN.test(id)) return { error: "Server ID must be 1-32 characters of letters, digits, \"_\" or \"-\"" };
	const rawTransport = incoming.transport;
	const transport = rawTransport === "stdio" || rawTransport === "streamable-http" ? rawTransport : null;
	if (!transport) return { error: "Valid transport (stdio, streamable-http) is required" };
	if (transport === "stdio" && !incoming.command?.trim()) return { error: "Command is required for stdio transport" };
	if (transport !== "stdio" && !incoming.url?.trim()) return { error: "URL is required for Streamable HTTP transport" };
	const now = Date.now();
	const toolCallTimeoutMs = typeof incoming.toolCallTimeoutMs === "number" && incoming.toolCallTimeoutMs > 0 ? Math.floor(incoming.toolCallTimeoutMs) : void 0;
	const failOnStartupError = typeof incoming.failOnStartupError === "boolean" ? incoming.failOnStartupError : void 0;
	let reconnect;
	if (incoming.reconnect && typeof incoming.reconnect === "object") {
		const atLeastOne = (value) => typeof value === "number" && Number.isFinite(value) ? Math.max(1, Math.floor(value)) : void 0;
		reconnect = {
			enabled: typeof incoming.reconnect.enabled === "boolean" ? incoming.reconnect.enabled : void 0,
			initialDelayMs: atLeastOne(incoming.reconnect.initialDelayMs),
			maxDelayMs: atLeastOne(incoming.reconnect.maxDelayMs),
			maxAttempts: atLeastOne(incoming.reconnect.maxAttempts)
		};
	}
	const disabledTools = Array.isArray(incoming.disabledTools) ? Array.from(new Set(incoming.disabledTools.filter((t) => typeof t === "string").map((t) => t.trim()).filter(Boolean))) : existing?.disabledTools;
	return {
		config: {
			id,
			name,
			description: incoming.description?.trim() || void 0,
			transport,
			command: incoming.command?.trim() || void 0,
			args: Array.isArray(incoming.args) ? incoming.args.filter((a) => typeof a === "string") : [],
			env: incoming.env && typeof incoming.env === "object" ? incoming.env : void 0,
			cwd: incoming.cwd?.trim() || void 0,
			url: incoming.url?.trim() || void 0,
			headers: incoming.headers && typeof incoming.headers === "object" ? incoming.headers : void 0,
			toolCallTimeoutMs: toolCallTimeoutMs ?? existing?.toolCallTimeoutMs,
			failOnStartupError: failOnStartupError ?? existing?.failOnStartupError,
			maxInstructionBytes: typeof incoming.maxInstructionBytes === "number" && incoming.maxInstructionBytes > 0 ? Math.floor(incoming.maxInstructionBytes) : existing?.maxInstructionBytes,
			reconnect: reconnect ?? existing?.reconnect,
			disabledTools: Array.isArray(disabledTools) && disabledTools.length > 0 ? disabledTools : void 0,
			tools: Array.isArray(incoming.tools) ? incoming.tools : existing?.tools,
			toolDetails: incoming.toolDetails ?? existing?.toolDetails,
			resourceDetails: incoming.resourceDetails ?? existing?.resourceDetails,
			resourceTemplateDetails: incoming.resourceTemplateDetails ?? existing?.resourceTemplateDetails,
			promptDetails: incoming.promptDetails ?? existing?.promptDetails,
			capabilities: incoming.capabilities ?? existing?.capabilities,
			detectedTransport: incoming.detectedTransport === "stdio" || incoming.detectedTransport === "streamable-http" ? incoming.detectedTransport : existing?.detectedTransport === "stdio" || existing?.detectedTransport === "streamable-http" ? existing.detectedTransport : void 0,
			serverInfo: incoming.serverInfo ?? existing?.serverInfo,
			lastTestedAt: incoming.lastTestedAt ?? existing?.lastTestedAt,
			createdAt: existing?.createdAt ?? now,
			updatedAt: now
		},
		id
	};
}
/**
* Keys that must never be written into the store.
*
* A JSON document can carry `__proto__` as an own key; assigning it with
* `store.servers[key] = …` walks the prototype setter instead of creating a
* server, so the entry silently vanishes from the list while still counting as
* a write.
*/
const FORBIDDEN_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
/** Read the document envelope; the only shape the importer accepts. */
function parseDocument(data) {
	if (!data || typeof data !== "object" || Array.isArray(data)) return { error: "Invalid format: expected an .mcp.json document ({ \"mcpServers\": { ... } })" };
	const mcpServers = data.mcpServers;
	if (!mcpServers || typeof mcpServers !== "object" || Array.isArray(mcpServers)) return { error: "Invalid format: expected an \"mcpServers\" object mapping names to server entries" };
	return { mcpServers };
}
/**
* Turn one document entry into a stored config.
*
* `type` is the discriminator, as in the format itself: a missing `type` falls
* back to the entry's own shape (`command` → stdio, `url` → http), which is why
* a `type`-less entry is legal rather than "legacy".
*/
function entryToConfig(key, value, existingById) {
	if (FORBIDDEN_KEYS.has(key)) return { error: "Reserved key" };
	if (!value || typeof value !== "object" || Array.isArray(value)) return { error: "Entry must be an object" };
	const entry = value;
	const statedId = typeof entry.id === "string" && entry.id.trim() ? entry.id.trim() : "";
	if (statedId && FORBIDDEN_KEYS.has(statedId)) return { error: "Reserved id" };
	const id = serverIdFromKey(statedId || key.trim());
	if (!id) return { error: statedId ? `Invalid id "${statedId}": use 1-32 characters of letters, digits, "_" or "-"` : `Invalid server name "${key}": use 1-32 characters of letters, digits, "_" or "-"` };
	const transport = transportOf(entry);
	if ("error" in transport) return transport;
	const name = typeof entry.name === "string" && entry.name.trim() ? entry.name.trim() : id;
	const normalized = normalizeServer({
		...entry,
		id,
		name,
		transport: transport.transport
	}, existingById[id]);
	if ("error" in normalized) return { error: normalized.error };
	return {
		id: normalized.id,
		config: normalized.config
	};
}
/**
* Map the document's `type` onto this plugin's two supported transports.
*
* Only `stdio` and `http` (Streamable HTTP) are supported in DSH 0.3.0-rc.1;
* `sse` and `ws` are refused cleanly so the user sees why the entry skipped.
*/
function transportOf(entry) {
	const stated = entry.type;
	if (stated === "stdio") return { transport: "stdio" };
	if (stated === "http") return { transport: "streamable-http" };
	if (stated === "sse") return { error: "The \"sse\" transport is not supported; use \"http\" (Streamable HTTP)" };
	if (stated === "ws") return { error: "The \"ws\" transport is not supported" };
	if (stated !== void 0) return { error: `Unknown transport type "${String(stated)}"` };
	if (typeof entry.command === "string" && entry.command.trim()) return { transport: "stdio" };
	if (typeof entry.url === "string" && entry.url.trim()) return { transport: "streamable-http" };
	return { error: "Entry declares neither \"command\" (stdio) nor \"url\" (http)" };
}
/** Fold one successful probe's discovery into a stored server. */
function applyProbeResult(server, result) {
	if (result.tools) server.tools = result.tools;
	if (result.toolDetails) server.toolDetails = result.toolDetails;
	if (result.resourceDetails) server.resourceDetails = result.resourceDetails;
	if (result.resourceTemplateDetails) server.resourceTemplateDetails = result.resourceTemplateDetails;
	if (result.promptDetails) server.promptDetails = result.promptDetails;
	if (result.capabilities) server.capabilities = result.capabilities;
	if (result.detectedTransport) server.detectedTransport = result.detectedTransport;
	if (result.serverInfo) server.serverInfo = result.serverInfo;
	server.lastTestedAt = Date.now();
}
var McpServerRegistry = class {
	deps;
	constructor(deps) {
		this.deps = deps;
	}
	/**
	* The process-wide store.
	*
	* This process is its only writer, so one cached copy is the whole
	* consistency model; the "read fresh from disk" path handlers used to take is
	* what made a mutation's visibility depend on which branch published it.
	*/
	current() {
		return this.deps.getStore();
	}
	/** Persist whatever changed; a write failure is the caller's to report. */
	persist() {
		return this.deps.persistMcpServers();
	}
	/** The client-facing list: heavy fields reduced to counts, runtime attached. */
	list() {
		return Object.values(this.current().servers).map((s) => {
			const { toolDetails: _toolDetails, resourceDetails, resourceTemplateDetails, promptDetails, capabilities, tools, disabledTools, ...rest } = s;
			const server = {
				...rest,
				tools: Array.isArray(tools) ? tools.length : 0,
				disabledTools: Array.isArray(disabledTools) ? disabledTools.length : 0,
				resourceCount: Array.isArray(resourceDetails) ? resourceDetails.length : 0,
				resourceTemplateCount: Array.isArray(resourceTemplateDetails) ? resourceTemplateDetails.length : 0,
				promptCount: Array.isArray(promptDetails) ? promptDetails.length : 0,
				capabilities
			};
			if (this.deps.manager) server.runtime = this.deps.manager.getServerStatus(s.id);
			return server;
		});
	}
	/** The sanitized list entry for one server, or undefined. */
	find(id) {
		return this.list().find((s) => s.id === id);
	}
	/** The stored record, untouched, or undefined. */
	raw(id) {
		return this.current().servers[id];
	}
	/** What a previous probe stored for one server; never opens a connection. */
	cacheView(id) {
		const s = this.current().servers[id];
		if (!s) return void 0;
		return {
			ok: true,
			tools: s.tools || [],
			toolDetails: s.toolDetails || [],
			resourceDetails: s.resourceDetails || [],
			resourceTemplateDetails: s.resourceTemplateDetails || [],
			promptDetails: s.promptDetails || [],
			capabilities: s.capabilities,
			disabledTools: Array.isArray(s.disabledTools) ? s.disabledTools : [],
			serverInfo: s.serverInfo,
			detectedTransport: s.detectedTransport
		};
	}
	/**
	* Insert or replace one server.
	*
	* A rename deletes the old id, tears down its live fork (the official client
	* reserves the `serverName` namespace), and rewrites every session settings
	* reference before the new record is written.
	*/
	async upsert(incoming, originalId) {
		const store = this.current();
		const isRename = Boolean(originalId && store.servers[originalId]);
		const normalized = normalizeServer(incoming, isRename ? store.servers[originalId] : typeof incoming.id === "string" ? store.servers[incoming.id.trim()] : void 0);
		if ("error" in normalized) return normalized;
		const { config, id } = normalized;
		if (isRename && originalId !== id) {
			delete store.servers[originalId];
			await this.deps.manager?.unmountOfficialClient(originalId);
			if (renameServerIdInSessionStore(this.deps.getSessionSettingsStore(), originalId, id)) await this.deps.persistSessionSettings();
		}
		store.servers[id] = config;
		await this.persist();
		this.deps.invalidate();
		return {
			config,
			id
		};
	}
	/** Remove one server and its live fork. */
	async remove(id) {
		const store = this.current();
		if (!store.servers[id]) return false;
		delete store.servers[id];
		await this.persist();
		await this.deps.manager?.unmountOfficialClient(id);
		this.deps.invalidate();
		return true;
	}
	/**
	* Import a `.mcp.json` document.
	*
	* Every entry is accounted for: it is either written or reported in
	* `skipped` with the reason. The previous version `continue`d on any
	* validation error and still answered `ok: true` with a write count, so an
	* import that dropped every stdio server was indistinguishable from one that
	* worked — which is exactly how this failed in practice.
	*
	* Existing discovery caches survive an overwrite: the same id re-imported
	* keeps what a probe already learned about it.
	*/
	async importServers(data) {
		const document = parseDocument(data);
		if ("error" in document) return document;
		const store = this.current();
		const skipped = [];
		const written = /* @__PURE__ */ new Set();
		const overwritten = /* @__PURE__ */ new Set();
		for (const [key, entry] of Object.entries(document.mcpServers)) {
			const result = entryToConfig(key, entry, store.servers);
			if ("error" in result) {
				skipped.push({
					key,
					reason: result.error
				});
				continue;
			}
			const { id, config } = result;
			if (store.servers[id]) overwritten.add(id);
			store.servers[id] = config;
			written.add(id);
		}
		if (written.size > 0) {
			await this.persist();
			this.deps.invalidate();
		}
		return {
			count: written.size,
			skipped,
			overwritten: overwritten.size
		};
	}
	/**
	* Tear down and rebuild one server's official client.
	*
	* The recovery path for a bridge that exhausted its reconnect budget: the
	* fiber stays alive while every tool is unregistered, so the lazy mount path
	* skips it and nothing else ever retries.
	*
	* @returns the manager's outcome, or undefined when no manager is mounted.
	*/
	refreshClient(server, opts) {
		return this.deps.manager?.refreshServer(server, opts) ?? Promise.resolve(void 0);
	}
	/**
	* Store one successful probe's discovery.
	*
	* Called AFTER the network round trip, so it re-reads the current record and
	* patches only the discovery fields: a concurrent edit that landed during
	* the probe keeps its connection config instead of being overwritten by a
	* snapshot taken before the await.
	*
	* @returns whether the server still existed when the probe finished.
	*/
	async recordDiscovery(id, result) {
		const server = this.current().servers[id];
		if (!server) return false;
		applyProbeResult(server, result);
		await this.persist();
		this.deps.invalidate();
		return true;
	}
};
//#endregion
//#region lib/types/server/mcp/tester/connect.js
/**
* One-shot MCP connection for on-demand discovery and reads.
*
* Every operation in this subsystem (probe, resource read, prompt fetch) needs
* the same thing: open a transport for one configured server, run one call, and
* close. Transport selection, timeout budgeting, and stdio stderr diagnostics
* were previously inlined in the two probe runners; read operations would have
* been a third copy, so they live here instead.
*
* This is deliberately NOT the official bridge: it opens a short-lived
* connection for the GUI, never registers anything model-visible, and never
* enters a session's context. The mounted official client remains the only
* source of model-facing tools and resources.
*/
/** Resolved timeouts for one server, per transport. */
function resolveTimeouts(server) {
	const isStdio = server.transport === "stdio";
	const fallback = isStdio ? 6e4 : 3e4;
	const configured = server.toolCallTimeoutMs;
	const timeoutMs = typeof configured === "number" && configured > 0 ? Math.max(configured, isStdio ? 5e3 : 3e3) : fallback;
	return {
		timeoutMs,
		probeTimeoutMs: isStdio ? Math.min(Math.max(Math.floor(timeoutMs / 4), 5e3), 15e3) : Math.min(Math.max(Math.floor(timeoutMs / 3), 3e3), 1e4)
	};
}
/**
* Connect to one configured server and hand back a live session.
*
* The caller owns the returned session and MUST close it. Every failure path
* closes whatever it opened before returning, so a failed call leaks no child
* process and no open stream.
*/
async function connectMcpServer(server, override) {
	const resolved = resolveTimeouts(server);
	const opts = {
		timeoutMs: resolved.timeoutMs,
		probeTimeoutMs: resolved.probeTimeoutMs,
		failureLabel: "连接测试失败",
		...override
	};
	if (server.transport === "stdio") return connectStdio(server, opts);
	if (server.transport === "streamable-http") return connectHttp(server, opts);
	return {
		ok: false,
		message: `${opts.failureLabel}: 不支持的传输协议 (${String(server.transport)})`
	};
}
/** Open one client over a prepared transport, returning the raw error on failure. */
async function openClient(transport, opts) {
	const client = new Client({
		name: "dsh-mcp-tester",
		version: "1.0.0"
	}, { versionNegotiation: {
		mode: "auto",
		probe: {
			timeoutMs: opts.probeTimeoutMs,
			maxRetries: 0
		}
	} });
	try {
		await client.connect(transport, {
			timeout: opts.timeoutMs,
			signal: AbortSignal.timeout(opts.timeoutMs)
		});
		return { client };
	} catch (err) {
		await client.close().catch(() => {});
		return {
			client,
			error: err instanceof Error ? err : new Error(String(err))
		};
	}
}
/** Human label for the negotiation budget, used in timeout diagnostics. */
function timeoutHint(opts) {
	return ` (已等待 ${Math.round(opts.timeoutMs / 1e3)} 秒)`;
}
/** Whether an error looks like a deadline rather than a protocol or network fault. */
function isTimeoutError(err) {
	return err.name === "TimeoutError" || err.name === "AbortError" || /timeout|timed out|aborted/i.test(err.message);
}
/**
* Credential-shaped names dropped from inherited parent env.
*
* Synchronized verbatim with `SENSITIVE_ENV_PATTERN` in
* `@deepseek-ai/dsh-subprocess` (`/KEY|PASSWORD|SECRET|TOKEN/i`): copied rather
* than imported because `dsh-subprocess` is a host-internal package not listed
* in this plugin's dependencies, and probing stdio with the same scrubbing rule
* ensures probe results match live `dsh-mcp-client` mounts.
*/
const SENSITIVE_ENV_PATTERN = /KEY|PASSWORD|SECRET|TOKEN/i;
const DSH_ENV_PREFIX = "DSH_";
/**
* The environment one stdio server child is started with.
*
* Mirrors `scrubbedParentEnv()` from `@deepseek-ai/dsh-subprocess`, which the
* official client uses: the ambient environment minus credential-shaped names
* and minus `DSH_*`, then the server's own configured entries on top. This is a
* copy rather than an import because the client half of this plugin is bundled
* independently and the server half must not take a value dependency on a host
* package for one regex; the test below is the seam that keeps it honest.
*
* @param extra - the server's configured environment entries.
* @returns the complete environment for the child.
*/
function childEnv(extra) {
	const env = {};
	for (const [name, value] of Object.entries(process.env)) {
		if (value === void 0) continue;
		if (name.toUpperCase().startsWith(DSH_ENV_PREFIX)) continue;
		if (SENSITIVE_ENV_PATTERN.test(name)) continue;
		env[name] = value;
	}
	return {
		...env,
		...extra ?? {}
	};
}
async function connectStdio(server, opts) {
	const command = server.command?.trim();
	if (!command) return {
		ok: false,
		message: "stdio 模式需要填写启动命令 (command)"
	};
	let stderrBuffer = "";
	const transport = new StdioClientTransport({
		command,
		args: server.args ?? [],
		env: childEnv(server.env),
		cwd: server.cwd?.trim() || void 0,
		stderr: "pipe"
	});
	transport.stderr?.on("data", (chunk) => {
		stderrBuffer += chunk.toString("utf8");
		if (stderrBuffer.length > 2048) stderrBuffer = stderrBuffer.slice(-2048);
	});
	const opened = await openClient(transport, opts);
	if (opened.error) {
		const stderrDetail = stderrBuffer.trim() ? `\n(stderr: ${stderrBuffer.trim().slice(-300)})` : "";
		const hint = isTimeoutError(opened.error) ? timeoutHint(opts) : "";
		return {
			ok: false,
			message: `STDIO ${opts.failureLabel}${hint}: ${opened.error.message}${stderrDetail}`
		};
	}
	const client = opened.client;
	return {
		ok: true,
		session: {
			client,
			detectedTransport: "stdio",
			close: () => client.close().catch(() => {}),
			diagnostics: () => stderrBuffer.trim() ? `\n(stderr: ${stderrBuffer.trim().slice(-300)})` : ""
		}
	};
}
async function connectHttp(server, opts) {
	const urlStr = server.url?.trim();
	if (!urlStr) return {
		ok: false,
		message: "Streamable HTTP 模式需要填写服务器地址 (url)"
	};
	let parsedUrl;
	try {
		parsedUrl = new URL(urlStr);
	} catch (err) {
		return {
			ok: false,
			message: `URL 格式不正确: ${err instanceof Error ? err.message : String(err)}`
		};
	}
	const headers = server.headers ?? {};
	const opened = await openClient(new StreamableHTTPClientTransport(parsedUrl, {
		requestInit: { headers },
		reconnectionOptions: {
			maxRetries: 0,
			initialReconnectionDelay: 0,
			maxReconnectionDelay: 0,
			reconnectionDelayGrowFactor: 1
		}
	}), opts);
	if (opened.error) return {
		ok: false,
		message: `HTTP ${opts.failureLabel}: ${opened.error.message}`
	};
	const client = opened.client;
	return {
		ok: true,
		session: {
			client,
			detectedTransport: "streamable-http",
			close: () => client.close().catch(() => {}),
			diagnostics: () => ""
		}
	};
}
//#endregion
//#region lib/types/server/mcp/tester/collect.js
/**
* Discovery of one server's declared primitives over a live connection.
*
* Tools, resources, and prompts are collected together because they come from
* the same handshake: the capability snapshot, server version, and negotiated
* protocol all describe one connection, and splitting them across calls would
* mean reconnecting to ask the same server what it supports.
*
* The capability flags are load-bearing rather than decorative. The MCP SDK
* answers a `list*` call for a capability the server never advertised with an
* EMPTY LIST and a console warning — not an error — so an empty result alone
* cannot distinguish "declares nothing" from "does not support this". Only the
* flags can, and the panel needs that distinction to avoid telling a
* tools-only server that it has zero resources.
*/
/** Narrow an unknown value to a string, or undefined. */
function asString(value) {
	return typeof value === "string" && value.length > 0 ? value : void 0;
}
/** Narrow an unknown value to a finite number, or undefined. */
function asNumber(value) {
	return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
/** Build the per-request deadline options for one pass. */
function requestOptions(timeoutMs) {
	return {
		timeout: timeoutMs,
		signal: AbortSignal.timeout(timeoutMs)
	};
}
/**
* Read a server's declared capabilities as booleans.
*
* Presence, not truthiness of the inner object: the spec defines the capability
* as an object (possibly empty), so `resources: {}` still means "supported".
*/
function readCapabilities(client) {
	const caps = client.getServerCapabilities();
	return {
		tools: caps?.tools !== void 0,
		resources: caps?.resources !== void 0,
		prompts: caps?.prompts !== void 0
	};
}
/** Project the SDK's Tool list onto the wire-forward shape. */
function mapTools(raw) {
	if (!Array.isArray(raw)) return [];
	return raw.map((tool) => {
		const item = tool ?? {};
		return {
			name: typeof tool === "string" ? tool : asString(item.name) || asString(item.id) || "",
			description: asString(item.description),
			inputSchema: item.inputSchema && typeof item.inputSchema === "object" ? item.inputSchema : void 0
		};
	});
}
/** Project the SDK's Resource list onto the wire-forward shape. */
function mapResources(raw) {
	if (!Array.isArray(raw)) return [];
	const mapped = [];
	for (const resource of raw) {
		const item = resource ?? {};
		const uri = asString(item.uri);
		if (!uri) continue;
		mapped.push({
			uri,
			name: asString(item.name) || uri,
			title: asString(item.title),
			description: asString(item.description),
			mimeType: asString(item.mimeType),
			size: asNumber(item.size)
		});
	}
	return mapped;
}
/**
* Project resource templates, resolving each one's variable names.
*
* `UriTemplate.variableNames` is the SDK's own RFC 6570 parse, so the set the
* panel prompts for is exactly the set `expand` will consume. A template with no
* expressions (`docs://readme`) keeps an empty name list and is still listed
* rather than dropped: it is a server-declared entry, and an empty form reads it
* immediately. Only a genuinely malformed template is skipped, because offering
* a fill-in form whose expansion would throw helps no one.
*/
function mapResourceTemplates(raw) {
	if (!Array.isArray(raw)) return [];
	const mapped = [];
	for (const template of raw) {
		const item = template ?? {};
		const uriTemplate = asString(item.uriTemplate);
		if (!uriTemplate) continue;
		let variableNames = [];
		try {
			variableNames = new UriTemplate(uriTemplate).variableNames;
		} catch {
			continue;
		}
		mapped.push({
			uriTemplate,
			name: asString(item.name) || uriTemplate,
			title: asString(item.title),
			description: asString(item.description),
			mimeType: asString(item.mimeType),
			variableNames
		});
	}
	return mapped;
}
/** Project the SDK's Prompt list onto the wire-forward shape. */
function mapPrompts(raw) {
	if (!Array.isArray(raw)) return [];
	const mapped = [];
	for (const prompt of raw) {
		const item = prompt ?? {};
		const name = asString(item.name);
		if (!name) continue;
		const args = (Array.isArray(item.arguments) ? item.arguments : []).map((arg) => {
			const entry = arg ?? {};
			const argName = asString(entry.name);
			if (!argName) return void 0;
			return {
				name: argName,
				description: asString(entry.description),
				required: entry.required === true
			};
		}).filter((arg) => arg !== void 0);
		mapped.push({
			name,
			title: asString(item.title),
			description: asString(item.description),
			arguments: args.length > 0 ? args : void 0
		});
	}
	return mapped;
}
/**
* Collect every primitive the connected server declares.
*
* Each list call is isolated: a server that advertises `resources` but fails the
* call contributes an empty list and leaves the rest of the discovery intact, so
* one broken primitive cannot blank the whole panel. The corresponding
* capability flag is downgraded to false in that case, keeping the flag an
* honest report of what actually came back.
*
* @param client - already-connected client.
* @param timeoutMs - per-request deadline.
* @returns the collected primitives, capabilities, and server identity.
*/
async function collectDiscovery(client, timeoutMs) {
	const opts = requestOptions(timeoutMs);
	const capabilities = readCapabilities(client);
	const toolDetails = await (async () => {
		try {
			return mapTools((await client.listTools(void 0, opts))?.tools);
		} catch {
			capabilities.tools = false;
			return [];
		}
	})();
	const resourceDetails = await (async () => {
		if (!capabilities.resources) return [];
		try {
			return mapResources((await client.listResources(void 0, opts))?.resources);
		} catch {
			capabilities.resources = false;
			return [];
		}
	})();
	const resourceTemplateDetails = await (async () => {
		if (!capabilities.resources) return [];
		try {
			return mapResourceTemplates((await client.listResourceTemplates(void 0, opts))?.resourceTemplates);
		} catch {
			return [];
		}
	})();
	const promptDetails = await (async () => {
		if (!capabilities.prompts) return [];
		try {
			return mapPrompts((await client.listPrompts(void 0, opts))?.prompts);
		} catch {
			capabilities.prompts = false;
			return [];
		}
	})();
	const serverVersion = client.getServerVersion();
	const protocolVersion = client.getNegotiatedProtocolVersion();
	const discoverResult = client.getDiscoverResult();
	const supportedVersions = discoverResult && Array.isArray(discoverResult.supportedVersions) ? discoverResult.supportedVersions : protocolVersion ? [protocolVersion] : [];
	return {
		toolDetails,
		resourceDetails,
		resourceTemplateDetails,
		promptDetails,
		capabilities,
		serverInfo: {
			name: serverVersion?.name,
			title: serverVersion?.title,
			version: serverVersion?.version,
			description: serverVersion?.description,
			websiteUrl: serverVersion?.websiteUrl,
			icons: serverVersion?.icons,
			protocolVersion,
			supportedVersions
		},
		supportedVersions
	};
}
//#endregion
//#region lib/types/server/mcp/tester/stdio-runner.js
/**
* STDIO transport tester powered by official @modelcontextprotocol/client.
*/
/** Test an MCP server over STDIO transport */
async function testStdioConnection(server) {
	if (!server.command?.trim()) return {
		ok: false,
		message: "stdio 模式需要填写启动命令 (command)"
	};
	const connected = await connectMcpServer(server);
	if (!connected.ok) return {
		ok: false,
		message: connected.message
	};
	const { session } = connected;
	try {
		const timeoutMs = typeof server.toolCallTimeoutMs === "number" && server.toolCallTimeoutMs > 0 ? Math.max(server.toolCallTimeoutMs, 5e3) : 6e4;
		const discovery = await collectDiscovery(session.client, timeoutMs);
		const toolNames = discovery.toolDetails.map((tool) => tool.name);
		const count = toolNames.length;
		return {
			ok: true,
			count,
			tools: toolNames,
			toolDetails: discovery.toolDetails,
			resourceDetails: discovery.resourceDetails,
			resourceTemplateDetails: discovery.resourceTemplateDetails,
			promptDetails: discovery.promptDetails,
			capabilities: discovery.capabilities,
			serverInfo: discovery.serverInfo,
			supportedVersions: discovery.supportedVersions,
			detectedTransport: "stdio",
			message: count > 0 ? `成功获取到 ${count} 个工具` : "成功连接并完成 MCP 握手 (未声明可用工具)"
		};
	} catch (err) {
		return {
			ok: false,
			message: `STDIO 连接测试失败: ${err instanceof Error ? err.message : String(err)}${session.diagnostics()}`
		};
	} finally {
		await session.close();
	}
}
//#endregion
//#region lib/types/server/mcp/tester/http-runner.js
/**
* Streamable HTTP transport tester powered by official @modelcontextprotocol/client.
*/
/** Test an MCP server over Streamable HTTP transport */
async function testHttpConnection(server) {
	const urlStr = server.url?.trim();
	if (!urlStr) return {
		ok: false,
		message: "Streamable HTTP 模式需要填写服务器地址 (url)"
	};
	try {
		new URL(urlStr);
	} catch (err) {
		return {
			ok: false,
			message: `URL 格式不正确: ${err instanceof Error ? err.message : String(err)}`
		};
	}
	const connected = await connectMcpServer(server);
	if (!connected.ok) return {
		ok: false,
		message: connected.message
	};
	const { session } = connected;
	try {
		const timeoutMs = typeof server.toolCallTimeoutMs === "number" && server.toolCallTimeoutMs > 0 ? Math.max(server.toolCallTimeoutMs, 3e3) : 3e4;
		const discovery = await collectDiscovery(session.client, timeoutMs);
		const toolNames = discovery.toolDetails.map((tool) => tool.name);
		const count = toolNames.length;
		return {
			ok: true,
			count,
			tools: toolNames,
			toolDetails: discovery.toolDetails,
			resourceDetails: discovery.resourceDetails,
			resourceTemplateDetails: discovery.resourceTemplateDetails,
			promptDetails: discovery.promptDetails,
			capabilities: discovery.capabilities,
			serverInfo: discovery.serverInfo,
			supportedVersions: discovery.supportedVersions,
			detectedTransport: session.detectedTransport,
			message: count > 0 ? `成功获取到 ${count} 个工具` : "成功连接并完成 MCP 握手 (未声明可用工具)"
		};
	} catch (err) {
		return {
			ok: false,
			message: `HTTP 连接测试失败: ${err instanceof Error ? err.message : String(err)}`
		};
	} finally {
		await session.close();
	}
}
//#endregion
//#region lib/types/server/mcp/tester/read.js
/**
* On-demand resource reads and prompt fetches for the management panel.
*
* Both operations open their own short-lived connection, run one call, and
* close. They are GUI actions, not model-visible capabilities: nothing here is
* registered on `ctx.tools` or `ctx.mcpResources`, and nothing enters a session.
* The model-facing resource tools belong to `@deepseek-ai/dsh-mcp-resources` and
* are governed separately by the scope policy.
*/
/**
* Per-entry text ceiling, in characters.
*
* A resource is arbitrary server-authored content; a large one would otherwise
* be serialized into an HTTP response and held in browser state. 256 KiB is far
* beyond any read a human does in a preview pane while still bounding the
* response. Truncation is reported per entry AND on the result, so the UI can
* say so instead of silently showing a prefix.
*/
const MAX_TEXT_CHARS = 262144;
/** Truncate one string to the cap, reporting whether it was cut. */
function capText(text) {
	if (text.length <= MAX_TEXT_CHARS) return {
		text,
		truncated: false
	};
	return {
		text: text.slice(0, MAX_TEXT_CHARS),
		truncated: true
	};
}
/** Open a short-lived connection for one read, with read-flavoured diagnostics. */
async function openForRead(server) {
	const connected = await connectMcpServer(server, { failureLabel: "连接失败" });
	if (!connected.ok) return {
		ok: false,
		message: connected.message
	};
	return {
		ok: true,
		session: connected.session
	};
}
/**
* Resolve the addressing mode of one read into a concrete URI.
*
* Template form is expanded HERE rather than in the client for two reasons: the
* client half may not value-import `@modelcontextprotocol/client`, and
* `UriTemplate.expand` silently drops variables it has no value for —
* `db://{table}/{id}` with nothing filled yields the well-formed but wrong
* `"db:///"`. So every variable the template names is required to be present
* and non-blank BEFORE expanding, and a missing one fails the read with the
* exact names listed.
*/
function resolveUri(request) {
	const literal = request.uri?.trim();
	if (literal) return {
		ok: true,
		uri: literal
	};
	const template = request.uriTemplate?.trim();
	if (!template) return {
		ok: false,
		message: "需要提供资源 URI 或资源模板 (uri / uriTemplate)"
	};
	let parsed;
	try {
		parsed = new UriTemplate(template);
	} catch (err) {
		return {
			ok: false,
			message: `资源模板格式不正确: ${err instanceof Error ? err.message : String(err)}`
		};
	}
	const provided = request.variables ?? {};
	const missing = parsed.variableNames.filter((name) => {
		const value = provided[name];
		return typeof value !== "string" || value.trim().length === 0;
	});
	if (missing.length > 0) return {
		ok: false,
		message: `资源模板缺少变量值: ${missing.join(", ")}`
	};
	const scoped = {};
	for (const name of parsed.variableNames) scoped[name] = provided[name];
	return {
		ok: true,
		uri: parsed.expand(scoped)
	};
}
/**
* Read one resource by literal URI or by expanded template.
*
* @param request - addressing form plus the server to reach.
* @returns the resource contents, or a failure with a human-readable reason.
*/
async function readResource(request) {
	const resolved = resolveUri(request);
	if (!resolved.ok) return {
		ok: false,
		message: resolved.message
	};
	const opened = await openForRead(request.server);
	if (!opened.ok) return {
		ok: false,
		message: opened.message
	};
	try {
		const timeoutMs = typeof request.server.toolCallTimeoutMs === "number" && request.server.toolCallTimeoutMs > 0 ? Math.max(request.server.toolCallTimeoutMs, 3e3) : 3e4;
		const result = await opened.session.client.readResource({ uri: resolved.uri }, {
			timeout: timeoutMs,
			signal: AbortSignal.timeout(timeoutMs)
		});
		const contents = (Array.isArray(result?.contents) ? result.contents : []).map((entry) => {
			const item = entry ?? {};
			const uri = typeof item.uri === "string" ? item.uri : resolved.uri;
			const mimeType = typeof item.mimeType === "string" ? item.mimeType : void 0;
			if (typeof item.blob === "string") return {
				uri,
				mimeType,
				blobBytes: item.blob.length
			};
			if (typeof item.text === "string") {
				const capped = capText(item.text);
				return {
					uri,
					mimeType,
					text: capped.text,
					truncated: capped.truncated || void 0
				};
			}
			return {
				uri,
				mimeType
			};
		});
		const truncated = contents.some((entry) => entry.truncated === true);
		return {
			ok: true,
			uri: resolved.uri,
			contents,
			message: truncated ? `已读取资源（内容超过 ${Math.round(MAX_TEXT_CHARS / 1024)} KiB，已截断）` : "已读取资源"
		};
	} catch (err) {
		return {
			ok: false,
			message: `读取资源失败: ${err instanceof Error ? err.message : String(err)}${opened.session.diagnostics()}`
		};
	} finally {
		await opened.session.close();
	}
}
/**
* Reduce one prompt content block to what the panel can show.
*
* Text is preserved verbatim. Images and audio become a MIME-typed description,
* and embedded resources become their URI: this panel never feeds a session, so
* forwarding payload bytes to the browser would buy nothing.
*/
function mapPromptBlock(block) {
	const item = block ?? {};
	const type = typeof item.type === "string" ? item.type : "unknown";
	const mimeType = typeof item.mimeType === "string" ? item.mimeType : void 0;
	if (type === "text") {
		const capped = capText(typeof item.text === "string" ? item.text : "");
		return {
			type: "text",
			text: capped.text,
			mimeType,
			truncated: capped.truncated || void 0
		};
	}
	if (type === "image") return {
		type: "image",
		mimeType,
		description: "图片内容（未传输二进制数据）"
	};
	if (type === "audio") return {
		type: "audio",
		mimeType,
		description: "音频内容（未传输二进制数据）"
	};
	if (type === "resource" || type === "resource_link") {
		const resource = item.resource ?? item;
		const uri = typeof resource.uri === "string" ? resource.uri : void 0;
		return {
			type: "resource",
			mimeType,
			description: uri ? `嵌入资源: ${uri}` : "嵌入资源"
		};
	}
	return {
		type: "unknown",
		mimeType,
		description: `不支持的内容类型: ${type}`
	};
}
/**
* Project one prompt message, preserving its role and content block.
*
* `PromptMessage.content` is a SINGLE content block in the spec, not a list: a
* prompt that wants several blocks emits several messages. The SDK validates
* this, so a non-conformant server is rejected before reaching here and an
* array branch would be unreachable.
*/
function mapPromptMessage(message) {
	const item = message ?? {};
	return {
		role: item.role === "assistant" ? "assistant" : "user",
		blocks: [mapPromptBlock(item.content)]
	};
}
/**
* Render one prompt template by name with the caller's argument values.
*
* @param request - prompt name, argument values, and the server to reach.
* @returns role-tagged messages, or a failure with a human-readable reason.
*/
async function getPrompt(request) {
	const name = request.name?.trim();
	if (!name) return {
		ok: false,
		message: "需要提供提示词名称 (name)"
	};
	const opened = await openForRead(request.server);
	if (!opened.ok) return {
		ok: false,
		message: opened.message
	};
	try {
		const timeoutMs = typeof request.server.toolCallTimeoutMs === "number" && request.server.toolCallTimeoutMs > 0 ? Math.max(request.server.toolCallTimeoutMs, 3e3) : 3e4;
		const args = request.arguments ?? {};
		const result = await opened.session.client.getPrompt({
			name,
			...Object.keys(args).length > 0 ? { arguments: args } : {}
		}, {
			timeout: timeoutMs,
			signal: AbortSignal.timeout(timeoutMs)
		});
		const messages = (Array.isArray(result?.messages) ? result.messages : []).map(mapPromptMessage);
		const truncated = messages.some((message) => message.blocks.some((block) => block.truncated === true));
		return {
			ok: true,
			description: typeof result?.description === "string" ? result.description : void 0,
			messages,
			message: truncated ? `已获取提示词（内容超过 ${Math.round(MAX_TEXT_CHARS / 1024)} KiB，已截断）` : "已获取提示词"
		};
	} catch (err) {
		return {
			ok: false,
			message: `获取提示词失败: ${err instanceof Error ? err.message : String(err)}${opened.session.diagnostics()}`
		};
	} finally {
		await opened.session.close();
	}
}
//#endregion
//#region lib/types/server/mcp/tester/index.js
/** Test if an MCP server can be connected to and successfully list its tools via MCP JSON-RPC protocol */
async function testMcpConnection(server) {
	if (!server.transport) return {
		ok: false,
		message: "缺少传输协议类型 (transport)"
	};
	if (server.transport === "stdio") return testStdioConnection(server);
	return testHttpConnection(server);
}
//#endregion
//#region lib/types/server/common/http.js
/**
* Build a carrier-registered route from one contract endpoint.
*
* The path and the accepted methods are both read from `src/types.ts`, so a
* route can never disagree with what the client sends. Bodies are `buffered`, so
* the carrier reads and size-limits them before the handler runs.
*/
function toFetchRoute(spec) {
	return {
		path: API_ENDPOINTS[spec.endpoint],
		methods: [API_METHODS[spec.endpoint]],
		requestBody: "buffered",
		fetch: spec.handler
	};
}
/** JSON response with the plugin's standard content type. */
function jsonResponse(data, status = 200) {
	return Response.json(data, {
		status,
		headers: { "content-type": "application/json; charset=utf-8" }
	});
}
/** The plugin's uniform rejection for a request whose shape violates the contract. */
function badRequest(error) {
	return jsonResponse({
		ok: false,
		error
	}, 400);
}
/** Read and parse a buffered JSON body; `undefined` when it is absent or unparsable. */
async function readJsonBody(request) {
	try {
		const text = await request.text();
		if (!text.trim()) return void 0;
		const parsed = JSON.parse(text);
		return parsed && typeof parsed === "object" ? parsed : void 0;
	} catch {
		return;
	}
}
/** Query string of a read request. */
function requestQuery(request) {
	return new URL(request.url).searchParams;
}
//#endregion
//#region lib/types/server/mcp/routes.js
/**
* How long a manual refresh waits for the freshly mounted plug-in to activate
* before reading its runtime status. Bounded so the request stays snappy.
*/
const MCP_REFRESH_SETTLE_MS = 3e3;
/**
* Outcome text for a rebuild whose connection has not finished coming up.
* Reported as success: the instance exists and is working on it, so the caller
* can press the button again if it stalls.
*/
const STILL_STARTING = "The MCP client was rebuilt and is still connecting.";
function registerMcpRoutes(connection, registry) {
	const unregisterListRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersList",
		handler: async () => {
			try {
				return jsonResponse({
					ok: true,
					servers: registry.list()
				});
			} catch (err) {
				return jsonResponse({
					ok: false,
					error: err instanceof Error ? err.message : String(err)
				}, 500);
			}
		}
	}));
	const unregisterAddRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersAdd",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const incoming = parsed.server;
			if (!incoming || typeof incoming !== "object") return badRequest("A \"server\" payload is required");
			try {
				const result = await registry.upsert(incoming);
				if ("error" in result) return badRequest(result.error);
				return jsonResponse({
					ok: true,
					server: result.config
				});
			} catch (err) {
				return badRequest(err instanceof Error ? err.message : String(err));
			}
		}
	}));
	const unregisterEditRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersEdit",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const incoming = parsed.server;
			if (!incoming || typeof incoming !== "object") return badRequest("A \"server\" payload is required");
			const originalId = typeof parsed.originalId === "string" ? parsed.originalId.trim() : "";
			try {
				const result = await registry.upsert(incoming, originalId || void 0);
				if ("error" in result) return badRequest(result.error);
				return jsonResponse({
					ok: true,
					server: result.config
				});
			} catch (err) {
				return badRequest(err instanceof Error ? err.message : String(err));
			}
		}
	}));
	const unregisterRmRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersRm",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const targetId = (typeof parsed.id === "string" ? parsed.id : "").trim();
			if (!targetId) return badRequest("Server ID is required");
			try {
				await registry.remove(targetId);
				return jsonResponse({
					ok: true,
					id: targetId
				});
			} catch (err) {
				return badRequest(err instanceof Error ? err.message : String(err));
			}
		}
	}));
	const unregisterCacheRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersCache",
		handler: async (request) => {
			const targetId = (new URL(request.url).searchParams.get("id") || "").trim();
			const cached = targetId ? registry.cacheView(targetId) : void 0;
			if (!cached) return jsonResponse({
				ok: false,
				error: "Server not found"
			}, 404);
			return jsonResponse(cached);
		}
	}));
	const unregisterProbeRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersProbe",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const probePayload = parsed.server;
			if (!probePayload || typeof probePayload !== "object") return badRequest("A \"server\" payload is required");
			try {
				const targetId = (typeof probePayload.id === "string" ? probePayload.id : "").trim();
				const existing = targetId ? registry.raw(targetId) : void 0;
				const effectiveServer = existing ? {
					...existing,
					...probePayload
				} : probePayload;
				const startedAt = Date.now();
				const probe = await testMcpConnection(effectiveServer);
				if (targetId && probe.ok) registry.recordDiscovery(targetId, probe);
				let remount;
				if (parsed.remount === true) {
					if (!targetId) return badRequest("A \"server.id\" is required to remount");
					const target = registry.raw(targetId);
					if (!target) return jsonResponse({
						ok: false,
						error: `Unknown MCP server "${targetId}"`
					}, 404);
					const outcome = await registry.refreshClient(target, { settleMs: MCP_REFRESH_SETTLE_MS });
					const status = outcome?.status ?? { mounted: false };
					const remounted = outcome?.remounted ?? false;
					const state = status.connection?.state;
					const usable = remounted && state === "connected";
					const starting = remounted && (state === void 0 || state === "connecting" || state === "reconnecting");
					const ok = usable && !status.lastError;
					const connectionError = status.connection && "lastError" in status.connection ? status.connection.lastError : void 0;
					remount = {
						id: targetId,
						name: target.name,
						ok,
						message: ok ? "" : starting ? STILL_STARTING : status.lastError ?? connectionError ?? (remounted ? `The rebuilt MCP client is ${state ?? "not connected"}.` : probe.message),
						toolCount: probe.tools?.length ?? 0,
						durationMs: outcome?.durationMs ?? Date.now() - startedAt,
						remounted,
						status
					};
				}
				return jsonResponse({
					...probe,
					...remount ? { remount } : {},
					...targetId ? { server: registry.find(targetId) } : {}
				});
			} catch (err) {
				return badRequest(err instanceof Error ? err.message : String(err));
			}
		}
	}));
	const unregisterImportRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersImport",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			if (parsed.data === void 0) return badRequest("A \"data\" payload is required");
			try {
				const imported = await registry.importServers(parsed.data);
				if ("error" in imported) return jsonResponse({
					ok: false,
					message: imported.error
				}, 400);
				return jsonResponse({
					ok: true,
					count: imported.count,
					skipped: imported.skipped,
					overwritten: imported.overwritten,
					servers: registry.list()
				});
			} catch (err) {
				return jsonResponse({
					ok: false,
					message: err instanceof Error ? err.message : String(err)
				}, 400);
			}
		}
	}));
	const unregisterResourceReadRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersResourceRead",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const target = parsed.server;
			if (!target || typeof target !== "object") return badRequest("A \"server\" payload is required");
			const uri = typeof parsed.uri === "string" ? parsed.uri.trim() : "";
			const uriTemplate = typeof parsed.uriTemplate === "string" ? parsed.uriTemplate.trim() : "";
			if (!uri && !uriTemplate) return badRequest("Either \"uri\" or \"uriTemplate\" is required");
			const variables = parsed.variables && typeof parsed.variables === "object" ? Object.fromEntries(Object.entries(parsed.variables).filter((entry) => {
				return typeof entry[1] === "string";
			})) : void 0;
			return jsonResponse(await readResource({
				server: target,
				...uri ? { uri } : {},
				...uriTemplate ? { uriTemplate } : {},
				...variables ? { variables } : {}
			}));
		}
	}));
	const unregisterPromptGetRoute = connection.fetch.register(toFetchRoute({
		endpoint: "mcpServersPromptGet",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const target = parsed.server;
			if (!target || typeof target !== "object") return badRequest("A \"server\" payload is required");
			const name = typeof parsed.name === "string" ? parsed.name.trim() : "";
			if (!name) return badRequest("A \"name\" field is required");
			const args = parsed.arguments && typeof parsed.arguments === "object" ? Object.fromEntries(Object.entries(parsed.arguments).filter((entry) => {
				return typeof entry[1] === "string";
			})) : void 0;
			return jsonResponse(await getPrompt({
				server: target,
				name,
				...args ? { arguments: args } : {}
			}));
		}
	}));
	return async () => {
		await unregisterListRoute();
		await unregisterAddRoute();
		await unregisterEditRoute();
		await unregisterRmRoute();
		await unregisterCacheRoute();
		await unregisterProbeRoute();
		await unregisterImportRoute();
		await unregisterResourceReadRoute();
		await unregisterPromptGetRoute();
	};
}
//#endregion
//#region lib/types/server/session/resolution.js
/**
* Resolves the effective session ID from an Agent.
* If the agent belongs to a subagent session, returns the parent session ID so that
* the subagent inherits the root/parent session's configured overrides.
* Otherwise, returns the session ID or agent ID directly.
*/
function resolveAgentSessionId(agent, ctx) {
	if (!agent) return void 0;
	const session = agent.session;
	if (session?.header?.origin === "subagent" && session.header.parentSession) {
		let parentId = session.header.parentSession;
		if (ctx) try {
			const sessionsService = ctx.get("sessions");
			while (parentId) {
				const parentSession = sessionsService?.get(parentId);
				if (parentSession?.header?.origin === "subagent" && parentSession.header.parentSession) parentId = parentSession.header.parentSession;
				else break;
			}
		} catch {}
		return parentId;
	}
	return session?.id ?? agent.id;
}
/**
* Resolves the working directory (cwd) for a given session ID,
* checking live sessions first, then inspecting persistent session storage.
*/
async function resolveSessionCwd(ctx, sessionId) {
	if (!sessionId) return void 0;
	try {
		const liveSession = ctx.get("sessions")?.get(sessionId);
		if (liveSession?.header?.cwd) return liveSession.header.cwd;
		const persistence = ctx.get("sessionPersistence");
		if (persistence) {
			const stated = await persistence.stat(sessionId);
			if (stated?.header?.cwd) return stated.header.cwd;
		}
	} catch {}
}
/**
* Resolves the workspace ID associated with a given session ID.
*/
async function resolveWorkspaceForSession(ctx, sessionId) {
	if (!sessionId) return void 0;
	try {
		const workspaceRegistry = ctx.get("workspaceRegistry");
		if (workspaceRegistry) {
			const matched = workspaceRegistry.list().find((w) => Array.isArray(w.sessionIds) && w.sessionIds.includes(sessionId));
			if (matched?.id) return matched.id;
		}
		const rawCwd = await resolveSessionCwd(ctx, sessionId);
		if (rawCwd && workspaceRegistry) {
			const matchedWorkspace = await workspaceRegistry.resolveByPath(rawCwd);
			if (matchedWorkspace?.id) return matchedWorkspace.id;
		}
	} catch {}
}
//#endregion
//#region lib/types/server/skills/discovery.js
/**
* The filesystem-backed sources the skill registry declares.
*
* `SkillSource` is a closed set, and these four are the ones whose bodies live
* on disk for one project or one user. Everything else — `runtime`, `custom`,
* `bundled`, or an unknown provider string — ships with the composition and is
* listed after them.
*/
const FILESYSTEM_SKILL_SOURCES = /* @__PURE__ */ new Set([
	"project-dsh",
	"project-agents",
	"user-dsh",
	"user-agents"
]);
/**
* Whether a skill's body comes from a filesystem root.
*
* Compares whole source ids rather than substring-matching the string: a
* provider that names a custom root `my-project-tools` used to be classified as
* runtime by the `includes('project')` test, which put it in the group that
* cannot be disabled below session scope.
*/
function isFilesystemSkill(skill) {
	const source = (skill.source ?? "").toLowerCase();
	return FILESYSTEM_SKILL_SOURCES.has(source);
}
function compareSkills(a, b) {
	if (Boolean(a.isRuntime) !== Boolean(b.isRuntime)) return a.isRuntime ? 1 : -1;
	return a.name.localeCompare(b.name);
}
/** Durable preset id of a session, read from the header (live, then stored). */
async function resolvePresetId(ctx, sessionId) {
	if (!sessionId) return void 0;
	const live = ctx.get("sessions")?.get(sessionId);
	if (live?.header?.agentPreset) return live.header.agentPreset;
	const persistence = ctx.get("sessionPersistence");
	if (persistence) try {
		return (await persistence.stat(sessionId))?.header?.agentPreset;
	} catch {}
}
/**
* Resolve the skill-registry view scopes for a session's DISPLAY read.
*
* Enforcement lives in each agent's own scope layer, but a scoped read only
* traverses from its key UPWARD — so reading from a preset's generation scope
* can never observe an agent-layer shadow. Display therefore reads the base
* composition and applies the disable flags itself, keeping the GUI independent
* of the mechanism that enforces the policy.
*
* A live agent is used when present because its scope chain includes the
* composition; otherwise the preset registry lends a standing scope lease
* (preset providers register into that layer), which the caller must release.
*/
async function resolveScopes(ctx, sessionId) {
	const liveAgent = sessionId ? ctx.get("agents")?.get(sessionId) : void 0;
	if (liveAgent) return {
		scopes: [liveAgent],
		release: async () => {}
	};
	const presets = ctx.get("agentPresets");
	if (presets) try {
		const lease = await presets.acquireScope(await resolvePresetId(ctx, sessionId));
		return {
			scopes: [lease.key],
			release: async () => {
				try {
					await lease[Symbol.asyncDispose]?.();
				} catch {}
			}
		};
	} catch {}
	return {
		scopes: [void 0],
		release: async () => {}
	};
}
/**
* Per-session invocation policy to overlay onto a DISPLAY read.
*
* The registry read is invocation-neutral by design; consumers apply policy at
* their own boundary. Display does the same, so the flags shown in the GUI match
* what enforcement will do without the GUI reaching into a scope layer (a scoped
* read can never see a nearer scope's shadow).
*/
async function resolveDisplayPolicy(ctx, store, sessionId) {
	if (!store) return {
		disabledModel: /* @__PURE__ */ new Set(),
		disabledUser: /* @__PURE__ */ new Set()
	};
	const effective = resolveEffectiveSkills(store, sessionId, await resolveWorkspaceForSession(ctx, sessionId));
	return {
		disabledModel: new Set(effective.effectiveDisabledModelSkills ?? []),
		disabledUser: new Set(effective.effectiveDisabledUserSkills ?? [])
	};
}
/** The registry instance to read for one scope (agent-scoped when available). */
function skillRegistryFor(ctx, scope) {
	const presets = ctx.get("agentPresets");
	if (scope && typeof scope === "object" && "ctx" in scope && presets) try {
		const service = presets.serviceFor(scope, "skills");
		if (service) return service;
	} catch {}
	return ctx.get("skills");
}
async function getAvailableSkills(ctx, sessionId, store) {
	const cwd = await resolveSessionCwd(ctx, sessionId);
	const { scopes, release } = await resolveScopes(ctx, sessionId);
	const policy = await resolveDisplayPolicy(ctx, store, sessionId);
	const map = /* @__PURE__ */ new Map();
	try {
		for (const scope of scopes) {
			const registry = skillRegistryFor(ctx, scope);
			if (!registry) continue;
			try {
				const list = await registry.list({
					cwd,
					scope
				});
				for (const skill of list ?? []) {
					if (map.has(skill.name)) continue;
					const isRuntime = !isFilesystemSkill(skill);
					const source = (skill.source ?? "").toLowerCase() || "runtime";
					const modelInvocable = (skill.invocation?.modelInvocable ?? true) && !policy.disabledModel.has(skill.name);
					const userInvocable = (skill.invocation?.userInvocable ?? true) && !policy.disabledUser.has(skill.name);
					map.set(skill.name, {
						name: skill.name,
						description: skill.description ?? "",
						whenToUse: skill.whenToUse,
						provider: skill.provider || "skills-registry",
						source,
						modelInvocable,
						userInvocable,
						isRuntime
					});
				}
			} catch {}
		}
	} finally {
		await release();
	}
	return Array.from(map.values()).sort(compareSkills);
}
async function getSkillDetail(ctx, name, sessionId, store) {
	const cwd = await resolveSessionCwd(ctx, sessionId);
	const { scopes, release } = await resolveScopes(ctx, sessionId);
	const policy = await resolveDisplayPolicy(ctx, store, sessionId);
	try {
		for (const scope of scopes) {
			const registry = skillRegistryFor(ctx, scope);
			if (!registry) continue;
			try {
				const skill = await registry.get(name, {
					cwd,
					scope
				});
				if (!skill) continue;
				const isRuntime = !isFilesystemSkill(skill);
				const source = (skill.source ?? "").toLowerCase() || "runtime";
				return {
					name: skill.name,
					description: skill.description ?? "",
					whenToUse: skill.whenToUse,
					provider: skill.provider || "skills-registry",
					source,
					path: skill.path ?? skill.resourceBase?.path,
					content: skill.content,
					modelInvocable: (skill.invocation?.modelInvocable ?? true) && !policy.disabledModel.has(skill.name),
					userInvocable: (skill.invocation?.userInvocable ?? true) && !policy.disabledUser.has(skill.name),
					isRuntime
				};
			} catch {}
		}
	} finally {
		await release();
	}
	return null;
}
//#endregion
//#region lib/types/server/session/routes.js
/**
* Reject a save whose declared scope cannot be satisfied by its target.
*
* The scope is authoritative: a request that names `session` without a session
* id is an error rather than being silently retargeted, which is precisely how
* a New-Session save used to overwrite the global defaults.
*
* @returns an error message, or `undefined` when the target is satisfiable.
*/
function validateScopeTarget(scope, sessionId, workspaceId) {
	switch (scope) {
		case "session": return sessionId ? void 0 : "scope \"session\" requires a sessionId";
		case "workspace": return workspaceId ? void 0 : "scope \"workspace\" requires a workspaceId";
		case "global": return;
	}
}
/** The empty cross-scope view a response carries when a scope has no entry. */
function emptyWorkspaceConfig() {
	return {
		general: { mode: "global" },
		subagentModel: { mode: "global" },
		mcp: { mode: "global" },
		skills: { mode: "global" },
		sandbox: { mode: "global" }
	};
}
/** Read-only snapshot of DSH's `ctx.subagentModelSelection` config. */
function readOfficialSubagentModelSelection(ctx) {
	const service = ctx.get("subagentModelSelection");
	if (!service) return {
		available: false,
		enabled: false
	};
	let defaultRoute;
	try {
		defaultRoute = service.defaultRoute();
	} catch {
		defaultRoute = void 0;
	}
	try {
		const allowedRoutes = service.allowedRoutes();
		if (allowedRoutes === void 0) return {
			available: true,
			enabled: false,
			...defaultRoute ? { defaultRoute } : {}
		};
		return {
			available: true,
			enabled: true,
			...defaultRoute ? { defaultRoute } : {},
			allowedRoutes
		};
	} catch (err) {
		return {
			available: true,
			enabled: true,
			...defaultRoute ? { defaultRoute } : {},
			invalidSettingsError: err instanceof Error ? err.message : String(err)
		};
	}
}
function registerSessionSettingsRoutes(ctx, connection, getSessionSettingsStore, persistSessionSettings, invalidatePolicies, sandboxCapability, sandboxSkipped, skillsPolicyFailures) {
	const unregisterGetSettings = connection.fetch.register(toFetchRoute({
		endpoint: "getSettings",
		handler: async (request) => {
			const query = new URL(request.url).searchParams;
			const querySessionId = query.get("sessionId") || void 0;
			const queryWorkspaceId = await resolveWorkspaceForSession(ctx, querySessionId) ?? query.get("workspaceId") ?? void 0;
			try {
				const sessionSettingsStore = getSessionSettingsStore();
				const sessionEntry = querySessionId ? sessionSettingsStore.sessions[querySessionId] : void 0;
				const workspaceEntry = queryWorkspaceId ? sessionSettingsStore.workspaces?.[queryWorkspaceId] : void 0;
				return jsonResponse({
					ok: true,
					sessionId: querySessionId,
					workspaceId: queryWorkspaceId,
					sessionConfig: sessionEntry ?? structuredClone(DEFAULT_SESSION_SETTINGS),
					workspaceConfig: workspaceEntry ?? emptyWorkspaceConfig(),
					globalConfig: sessionSettingsStore.globalConfig,
					...sandboxCapability ? { sandboxCapability: sandboxCapability(querySessionId) } : {},
					...sandboxSkipped ? { sandboxSkipped: sandboxSkipped(querySessionId) } : {},
					...skillsPolicyFailures ? { skillsPolicyFailures: skillsPolicyFailures(querySessionId) } : {},
					officialSubagentModelSelection: readOfficialSubagentModelSelection(ctx)
				});
			} catch (err) {
				return jsonResponse({
					ok: false,
					error: err instanceof Error ? err.message : String(err)
				}, 500);
			}
		}
	}));
	const unregisterSaveSettings = connection.fetch.register(toFetchRoute({
		endpoint: "saveSettings",
		handler: async (request) => saveSettings(request)
	}));
	async function saveSettings(request) {
		const parsed = await readJsonBody(request);
		if (!parsed) return badRequest("A JSON request body is required");
		const scope = parsed.scope;
		if (!isSettingsScopeId(scope)) return badRequest("A valid \"scope\" is required (session, workspace, or global)");
		const targetSessionId = typeof parsed.sessionId === "string" && parsed.sessionId ? parsed.sessionId : void 0;
		const targetWorkspaceId = await resolveWorkspaceForSession(ctx, targetSessionId) ?? (typeof parsed.workspaceId === "string" && parsed.workspaceId ? parsed.workspaceId : void 0);
		const scopeProblem = validateScopeTarget(scope, targetSessionId, targetWorkspaceId);
		if (scopeProblem) return badRequest(scopeProblem);
		const isRestoringDefault = parsed.isRestoringDefault === true;
		let incomingConfig;
		if (!isRestoringDefault) {
			if (scope === "global") {
				if (parsed.globalConfig === void 0) return badRequest("scope \"global\" requires a globalConfig");
				incomingConfig = normalizeGlobalSettings(parsed.globalConfig);
			} else {
				if (parsed.config === void 0) return badRequest(`scope "${scope}" requires a config`);
				incomingConfig = normalizeSessionSettings(parsed.config, scope === "workspace" ? "workspace" : "session");
			}
		}
		if (incomingConfig?.subagentModel.mode === "custom" && !incomingConfig.subagentModel.inherit && (!incomingConfig.subagentModel.model?.provider || !incomingConfig.subagentModel.model?.model)) return badRequest("Subagent model custom mode requires provider and model");
		const sessionSettingsStore = getSessionSettingsStore();
		if (!sessionSettingsStore.workspaces) sessionSettingsStore.workspaces = {};
		/**
		* Runtime skills ship with the composition and cannot be disabled as a
		* default for anything narrower than a session.
		*/
		const withoutRuntimeSkills = async (config) => {
			try {
				const allSkills = await getAvailableSkills(ctx, void 0);
				const runtimeSkillNames = new Set(allSkills.filter((s) => s.isRuntime).map((s) => s.name));
				if (config.skills?.disabledModelSkills) config.skills.disabledModelSkills = config.skills.disabledModelSkills.filter((name) => !runtimeSkillNames.has(name));
				if (config.skills?.disabledUserSkills) config.skills.disabledUserSkills = config.skills.disabledUserSkills.filter((name) => !runtimeSkillNames.has(name));
			} catch {}
			return config;
		};
		switch (scope) {
			case "global":
				if (isRestoringDefault) sessionSettingsStore.globalConfig = structuredClone(DEFAULT_GLOBAL_SETTINGS);
				else if (incomingConfig) sessionSettingsStore.globalConfig = await withoutRuntimeSkills(incomingConfig);
				break;
			case "workspace": {
				const workspaceId = targetWorkspaceId;
				if (isRestoringDefault) delete sessionSettingsStore.workspaces[workspaceId];
				else if (incomingConfig) sessionSettingsStore.workspaces[workspaceId] = await withoutRuntimeSkills(incomingConfig);
				break;
			}
			case "session": {
				const sessionId = targetSessionId;
				if (isRestoringDefault) delete sessionSettingsStore.sessions[sessionId];
				else if (incomingConfig) {
					if (incomingConfig.general.mode === "workspace" && incomingConfig.subagentModel.mode === "workspace" && incomingConfig.subagentModel.allowAgentSelectModel === void 0 && incomingConfig.subagentModel.overrideForkModel === void 0 && incomingConfig.mcp.mode === "workspace" && incomingConfig.skills.mode === "workspace" && incomingConfig.sandbox.mode === "workspace") delete sessionSettingsStore.sessions[sessionId];
					else sessionSettingsStore.sessions[sessionId] = incomingConfig;
				}
				break;
			}
		}
		await persistSessionSettings();
		invalidatePolicies?.();
		const sessionEntry = targetSessionId ? sessionSettingsStore.sessions[targetSessionId] : void 0;
		const workspaceEntry = targetWorkspaceId ? sessionSettingsStore.workspaces?.[targetWorkspaceId] : void 0;
		return jsonResponse({
			ok: true,
			scope,
			sessionId: targetSessionId,
			workspaceId: targetWorkspaceId,
			sessionConfig: sessionEntry ?? incomingConfig,
			workspaceConfig: workspaceEntry ?? emptyWorkspaceConfig(),
			globalConfig: sessionSettingsStore.globalConfig,
			officialSubagentModelSelection: readOfficialSubagentModelSelection(ctx)
		});
	}
	return async () => {
		await unregisterGetSettings();
		await unregisterSaveSettings();
	};
}
//#endregion
//#region lib/types/server/session/fork-copy.js
const MAX_PENDING_FORK_SOURCES = 256;
const PENDING_FORK_SOURCE_TTL_MS = 3e5;
function extractChildId(firstArg) {
	if (typeof firstArg === "string") return firstArg || void 0;
	if (firstArg && typeof firstArg === "object" && "id" in firstArg && typeof firstArg.id === "string") return firstArg.id || void 0;
}
function extractCreateOptions(firstArg, secondArg, thirdArg) {
	const candidate = typeof firstArg === "string" ? thirdArg : secondArg;
	if (!candidate || typeof candidate !== "object") return void 0;
	return candidate;
}
/**
* Automatically copy explicit session settings when a session is forked.
*
* Ordinary UI forks leave `SessionHeader.parentSession` undefined, and the
* host does not emit a dedicated fork lifecycle event yet. We therefore
* observe `ctx.sessionData.create` in read-only passthrough mode to record
* `childId -> parentSource.sessionId`, then perform the copy once on the
* child's `agent/created` startup event before policy interceptors run.
*/
function registerForkConfigCopy(ctx, options) {
	const pendingForkSources = /* @__PURE__ */ new Map();
	const pruneExpired = (now) => {
		for (const [id, entry] of pendingForkSources.entries()) if (now - entry.createdAt >= PENDING_FORK_SOURCE_TTL_MS) pendingForkSources.delete(id);
	};
	const recordPendingForkSource = (childId, sourceId) => {
		const now = Date.now();
		pruneExpired(now);
		pendingForkSources.delete(childId);
		while (pendingForkSources.size >= MAX_PENDING_FORK_SOURCES) {
			const oldestKey = pendingForkSources.keys().next().value;
			if (oldestKey === void 0) break;
			pendingForkSources.delete(oldestKey);
		}
		pendingForkSources.set(childId, {
			sourceId,
			createdAt: now
		});
	};
	const deletePendingForkSource = (childId, expectedSourceId) => {
		if (pendingForkSources.get(childId)?.sourceId === expectedSourceId) pendingForkSources.delete(childId);
	};
	const consumePendingForkSource = (childId) => {
		const entry = pendingForkSources.get(childId);
		pendingForkSources.delete(childId);
		if (!entry) return void 0;
		if (Date.now() - entry.createdAt >= PENDING_FORK_SOURCE_TTL_MS) return;
		return entry.sourceId;
	};
	ctx.inject(["sessionData"], (innerCtx) => {
		innerCtx.effect(() => {
			const sessionData = innerCtx.sessionData;
			if (!sessionData) return () => {};
			const hadOwnCreate = Object.prototype.hasOwnProperty.call(sessionData, "create");
			const originalCreate = sessionData.create;
			const wrappedCreate = function(...args) {
				const childId = extractChildId(args[0]);
				const parentSessionId = extractCreateOptions(args[0], args[1], args[2])?.parentSource?.sessionId;
				const shouldTrack = Boolean(childId && parentSessionId && parentSessionId !== childId);
				if (shouldTrack && childId && parentSessionId) recordPendingForkSource(childId, parentSessionId);
				try {
					const result = Reflect.apply(originalCreate, this, args);
					if (shouldTrack && childId && parentSessionId && result && typeof result.then === "function") return result.then((value) => value, (err) => {
						deletePendingForkSource(childId, parentSessionId);
						throw err;
					});
					return result;
				} catch (err) {
					if (shouldTrack && childId && parentSessionId) deletePendingForkSource(childId, parentSessionId);
					throw err;
				}
			};
			try {
				sessionData.create = wrappedCreate;
			} catch (err) {
				innerCtx.logger.warn(`fork-config-copy: unable to observe sessionData.create: ${err instanceof Error ? err.message : String(err)}`);
				return () => {};
			}
			return () => {
				pendingForkSources.clear();
				try {
					if (sessionData.create === wrappedCreate) {
						if (hadOwnCreate) sessionData.create = originalCreate;
						else delete sessionData.create;
					}
				} catch {}
			};
		}, "session-settings: fork-source-observer");
	});
	ctx.on("agent/created", async (payload) => {
		try {
			const childId = payload?.agent?.session?.id ?? payload?.agent?.id;
			const header = payload?.agent?.session?.header;
			const pendingSourceId = childId ? consumePendingForkSource(childId) : void 0;
			if (!childId || !header || payload.source !== "startup" || header.isSeeded !== true || header.origin === "subagent") return;
			const sourceId = header.parentSession ?? pendingSourceId;
			if (!sourceId || sourceId === childId) return;
			const store = options.getSessionSettingsStore();
			if (!resolveEffectiveGeneralForSession(store, sourceId, await resolveWorkspaceForSession(ctx, sourceId)).copyConfigOnFork) return;
			const sourceConfig = store.sessions?.[sourceId];
			if (!sourceConfig) return;
			store.sessions[childId] = normalizeSessionSettings(structuredClone(sourceConfig), "session");
			await options.persistSessionSettings();
			options.invalidatePolicies?.();
		} catch (err) {
			ctx.logger.warn(`fork-config-copy: failed for session "${payload?.agent?.session?.id ?? payload?.agent?.id ?? "unknown"}": ${err instanceof Error ? err.message : String(err)}`);
		}
	});
}
//#endregion
//#region lib/types/server/skills/routes.js
function registerSkillsRoutes(ctx, connection, getSessionSettingsStore) {
	const unregisterSkills = connection.fetch.register(toFetchRoute({
		endpoint: "skills",
		handler: async (request) => {
			const reqSessionId = (new URL(request.url).searchParams.get("sessionId") || "").trim() || void 0;
			try {
				return jsonResponse({
					ok: true,
					skills: await getAvailableSkills(ctx, reqSessionId, getSessionSettingsStore?.())
				});
			} catch (err) {
				return jsonResponse({
					ok: false,
					error: err instanceof Error ? err.message : String(err)
				}, 500);
			}
		}
	}));
	const unregisterSkillContent = connection.fetch.register(toFetchRoute({
		endpoint: "skillsContent",
		handler: async (request) => {
			const query = new URL(request.url).searchParams;
			const skillName = (query.get("name") || "").trim();
			const reqSessionId = (query.get("sessionId") || "").trim() || void 0;
			if (!skillName) return badRequest("Skill name is required");
			try {
				const skill = await getSkillDetail(ctx, skillName, reqSessionId, getSessionSettingsStore?.());
				if (!skill) return jsonResponse({
					ok: false,
					error: `Skill "${skillName}" not found`
				}, 404);
				return jsonResponse({
					ok: true,
					skill
				});
			} catch (err) {
				return jsonResponse({
					ok: false,
					error: err instanceof Error ? err.message : String(err)
				}, 500);
			}
		}
	}));
	return async () => {
		await unregisterSkills();
		await unregisterSkillContent();
	};
}
//#endregion
//#region lib/types/server/subagent-model/interceptor.js
/**
* The route this child's direct parent is running, i.e. the route the child
* would have inherited had the delegation named nothing.
*
* This mirrors the host's own baseline, `parentAgentOptionsForDelegation`:
* prefer the parent Session's last request header and fall back to the live
* Agent's options. The DIRECT parent is the right reference — a delegation
* inherits from the agent that called it, not from the root Session whose
* settings `resolveAgentSessionId` resolves.
*/
function parentRoute(ctx, agent) {
	const parentId = agent?.session?.header?.parentSession;
	if (!parentId) return void 0;
	const parent = ctx.get("agents")?.get(parentId);
	if (!parent) return void 0;
	const logged = parent.session.requestHeader()?.config;
	if (logged?.provider && logged?.model) return {
		provider: logged.provider,
		model: logged.model,
		...logged.reasoningEffort ? { reasoningEffort: logged.reasoningEffort } : {}
	};
	const options = parent.options;
	if (!options?.provider || !options?.model) return void 0;
	return {
		provider: options.provider,
		model: options.model,
		...options.reasoningEffort ? { reasoningEffort: options.reasoningEffort } : {}
	};
}
/**
* Whether this child Agent actually chose its own LLM route.
*
* Having a route proves nothing: the host's `resolveChildAgentOptions` merges
* the parent's provider/model into EVERY child's `options`, so a plainly
* inherited child looks identical to one that named a route. An explicit
* choice is therefore exactly a route the child would NOT have inherited.
*
* When the parent cannot be resolved the route is treated as the child's own,
* which leaves it alone — the conservative direction, since overriding a
* deliberate choice is worse than missing one.
*
* This is also why the interceptor must never write `agent.options`: doing so
* would destroy the signal it depends on. It records a model selection instead.
*/
function hasExplicitChildModel(ctx, agent) {
	const options = agent?.options;
	if (!options?.provider || !options?.model) return false;
	const inherited = parentRoute(ctx, agent);
	if (inherited && options.provider === inherited.provider && options.model === inherited.model) return false;
	const hostDefault = ctx.get("subagentModelSelection")?.defaultRoute();
	if (hostDefault && options.provider === hostDefault.provider && options.model === hostDefault.model && options.reasoningEffort === void 0) return false;
	return true;
}
/**
* Whether this Session was produced by the fork provider. A forked child
* inherits a copy of its parent's event log, which the immutable Session header
* records as `isSeeded`.
*/
function isForkSubagent(agent) {
	const header = agent?.session?.header;
	return header?.origin === "subagent" && header.isSeeded === true;
}
/** Whether two routes name the same provider/model/effort. */
function sameSelection(a, b) {
	if (!a || !b) return false;
	return a.provider === b.provider && a.model === b.model && a.reasoningEffort === b.reasoningEffort;
}
/**
* Record a forced route as the child's next model selection.
*
* `agent.model.select()` is the host's only supported way to change a model
* route: it appends a durable `model/selection` event, and step preparation
* reads it before fixing the selection the request must match. Writing
* `agent.options` instead would corrupt the explicit-choice signal this module
* depends on, and rewriting the request waterfall is now a hard error.
*
* The selection is recorded only when it differs from what the child would use
* anyway, because `select()` appends an event and an unchanged route would add
* noise to the session log.
*/
function applyRoute(agent, target) {
	const current = agent.model?.current();
	const selection = {
		provider: target.provider,
		model: target.model,
		...target.reasoningEffort === void 0 ? {} : { reasoningEffort: target.reasoningEffort }
	};
	if (sameSelection(current, target)) return;
	agent.model?.select(selection);
}
function registerSubagentModelInterceptor(ctx, getSessionSettingsStore) {
	/** Effective subagent-model settings for the session an Agent belongs to. */
	const configFor = async (agent) => resolveEffectiveSubagentModel(getSessionSettingsStore(), resolveAgentSessionId(agent, ctx), await resolveWorkspaceForSession(ctx, resolveAgentSessionId(agent, ctx)));
	/**
	* The route this interceptor must force onto a child, or `undefined` to leave
	* the child's own configuration alone.
	*
	* A forked child preserves its inherited prefix (and the parent's KV cache)
	* unless the user opted in through `overrideForkModel`. In forced mode the
	* child's own choice is overridden; otherwise an explicit child route wins.
	*/
	const forcedRouteFor = async (agent) => {
		if (agent?.session?.header?.origin !== "subagent") return void 0;
		const config = await configFor(agent);
		if (isForkSubagent(agent) && config.overrideForkModel !== true) return;
		const target = config.inherit ? void 0 : config.model;
		if (!target) return void 0;
		if (config.allowAgentSelectModel !== false && hasExplicitChildModel(ctx, agent)) return;
		return target;
	};
	/** Record the forced route when the child has one. */
	const applyForcedRoute = async (agent) => {
		if (!agent) return;
		const target = await forcedRouteFor(agent);
		if (target) applyRoute(agent, target);
	};
	ctx.on("agent/created", async ({ agent }) => {
		if (!agent) return;
		await applyForcedRoute(agent);
		if ((await configFor(agent)).allowAgentSelectModel !== false) return;
		const tools = agent.ctx.get("tools");
		if (!tools) return;
		tools.restrict({ deny: ["list_subagent_models"] });
	});
	ctx.on("agent/pre-step", async ({ agent }, next) => {
		await applyForcedRoute(agent);
		return next();
	}, { prepend: true });
}
//#endregion
//#region lib/types/server/mcp/policy-projection.js
/**
* The three shared resource tools registered by `@deepseek-ai/dsh-mcp-resources`.
* They carry no `mcp__` prefix and are absent from the manager's tool metadata,
* so they must be recognised by name.
*/
const RESOURCE_TOOLS = /* @__PURE__ */ new Set([
	"list_mcp_resources",
	"list_mcp_resource_templates",
	"read_mcp_resource"
]);
/** Prompt section owned by `@deepseek-ai/dsh-mcp-resources` listing addressable servers. */
const RESOURCE_SERVERS_SECTION = "mcp-resource-servers";
/**
* How many times a session's workspace may be re-resolved before we accept that
* it has none. A session created before the workspace registry indexed it would
* otherwise stay pinned to the global layer for its whole life.
*/
const MAX_WORKSPACE_RESOLVE_RETRIES = 5;
/** Prompt section carrying one server's attributed instructions, owned by the official client. */
function instructionsSectionName(serverId) {
	return `mcp:${serverId}`;
}
/**
* Enforce the per-session MCP policy through scope-layer declarations instead of
* event interception.
*
* The official client is mounted once on the shared (root) layer, so its tools,
* resource providers, and prompt sections are inherited by every agent. Each
* agent then narrows that inherited surface on its own scope:
*
*  - `tools.restrict({deny})` removes disallowed tools from the agent's view.
*    `view()` feeds both presentation (`schemas()`) and dispatch
*    (`resolveExecution()`), so this single declaration covers both faces.
*    It only filters the INHERITED surface, which is why the mount must stay on
*    the shared layer.
*  - `systemPrompt.section()` shadows the official instruction and resource-list
*    sections by name; an empty text contributes nothing.
*  - A root `tools.guard()` resolves the policy from the caller and is the
*    monotonic backstop. It covers the window before `restrict()` lands and the
*    resource tools' `server` argument, which a name-based filter cannot express.
*/
var McpPolicyProjection = class {
	ctx;
	getMcpStore;
	getSessionSettingsStore;
	manager;
	/** sessionId -> resolved policy. Keyed by the ROOT session so children share it. */
	policies = /* @__PURE__ */ new Map();
	/**
	* sessionId -> the workspace its policy was resolved against.
	*
	* Kept OUTSIDE `policies` so dropping the cache recomputes with the SAME
	* workspace. `resolveWorkspaceForSession` is async while the execution guard
	* must read a policy synchronously, so the answer is remembered rather than
	* re-derived — re-deriving silently passed `undefined`, i.e. the global layer.
	*/
	policyWorkspace = /* @__PURE__ */ new Map();
	/** sessionId -> bounded re-resolution attempts for a not-yet-indexed workspace. */
	workspaceRetries = /* @__PURE__ */ new Map();
	projections = /* @__PURE__ */ new Map();
	/** Guards against re-entrancy while a repaint may itself emit `tools/change`. */
	repainting = false;
	constructor(ctx, getMcpStore, getSessionSettingsStore, manager) {
		this.ctx = ctx;
		this.getMcpStore = getMcpStore;
		this.getSessionSettingsStore = getSessionSettingsStore;
		this.manager = manager;
	}
	/** Install the monotonic execution guard and start observing tool-set changes. */
	start() {
		this.toolsService()?.guard(((exec) => {
			try {
				return this.executionDenial(exec);
			} catch (err) {
				console.warn("[session-settings] [MCP-POLICY] Policy evaluation failed; denying the call:", err instanceof Error ? err.message : String(err));
				return `unknown tool "${typeof exec?.name === "string" ? exec.name : "unknown"}"`;
			}
		}));
		this.ctx.on("tools/change", () => {
			this.repaint();
		});
	}
	/**
	* Apply the policy for one newly created agent.
	*
	* Awaited by the `agent/created` listener so the restriction and section
	* shadows exist before the agent's first prompt assembly. Mounting is
	* deliberately NOT awaited: a slow or unreachable stdio server must not delay
	* agent creation, and the `tools/change` repaint installs the restriction over
	* its tools as soon as they register.
	*/
	async applyToAgent(agent) {
		const sessionId = this.sessionIdOf(agent);
		const workspaceId = await resolveWorkspaceForSession(this.ctx, sessionId);
		if (sessionId) {
			this.policyWorkspace.set(sessionId, workspaceId);
			this.workspaceRetries.delete(sessionId);
			this.policies.set(sessionId, this.computePolicy(sessionId, workspaceId));
		}
		const policy = this.policyFor(sessionId);
		const tools = agent.ctx.get("tools");
		if (!tools) return;
		this.installRestriction(agent, tools, policy, this.registeredToolNames());
		this.syncSections(agent, policy);
		this.mountInBackground(policy);
	}
	/** Drop bookkeeping for a disposed agent; its scope declarations unwind with its context. */
	forget(agent) {
		this.projections.delete(agent);
		const sessionId = this.sessionIdOf(agent);
		if (!sessionId) return;
		for (const other of this.projections.keys()) if (this.sessionIdOf(other) === sessionId) return;
		this.policies.delete(sessionId);
		this.policyWorkspace.delete(sessionId);
		this.workspaceRetries.delete(sessionId);
	}
	/**
	* Make sure the servers this agent's session enables are mounted.
	*
	* Called from the prompt-assembly path so the first turn of a cold server
	* already sees its tools. This is a MOUNT TRIGGER only — the tool set is
	* narrowed by the scope declarations, never by this call, and it returns the
	* assembly untouched.
	*/
	async ensureMountedFor(agent) {
		const sessionId = this.sessionIdOf(agent);
		await this.retryWorkspaceResolution(sessionId);
		const policy = this.policyFor(sessionId);
		const ids = Array.from(policy.enabledServerIds);
		if (ids.length === 0) return;
		try {
			await this.manager.ensureServersMounted(ids);
		} catch {}
	}
	/**
	* Re-resolve a workspace that was not indexed when the agent was created.
	*
	* `agent/created` can run before `workspaceRegistry` knows the session, and a
	* policy computed then is pinned to the global layer forever. Bounded so a
	* session that genuinely has no workspace stops costing an async lookup.
	*/
	async retryWorkspaceResolution(sessionId) {
		if (!sessionId) return;
		if (this.policyWorkspace.get(sessionId) !== void 0) return;
		const attempts = this.workspaceRetries.get(sessionId) ?? 0;
		if (attempts >= MAX_WORKSPACE_RESOLVE_RETRIES) return;
		this.workspaceRetries.set(sessionId, attempts + 1);
		const workspaceId = await resolveWorkspaceForSession(this.ctx, sessionId);
		if (!workspaceId) return;
		this.policyWorkspace.set(sessionId, workspaceId);
		this.notifyPolicyChanged();
	}
	/**
	* Invalidate cached policies and re-apply every live agent.
	*
	* Called after settings or server edits so a change takes effect on the next
	* turn without a restart.
	*/
	notifyPolicyChanged() {
		this.policies.clear();
		this.repaint(true);
	}
	/** Re-resolve the policy for live agents and re-install their declarations. */
	repaint(force = false) {
		if (this.repainting) return;
		this.repainting = true;
		try {
			const registeredNames = this.registeredToolNames();
			for (const agent of Array.from(this.projections.keys())) {
				const sessionId = this.sessionIdOf(agent);
				const tools = agent.ctx.get("tools");
				if (!tools) continue;
				if (force && sessionId) this.policies.delete(sessionId);
				const policy = this.policyFor(sessionId);
				this.installRestriction(agent, tools, policy, registeredNames);
				this.syncSections(agent, policy);
				this.mountInBackground(policy);
			}
		} finally {
			this.repainting = false;
		}
	}
	/** Install or refresh the agent's tool restriction, skipping a no-op repaint. */
	installRestriction(agent, tools, policy, registeredNames) {
		const projection = this.projectionFor(agent);
		const deny = this.denySetFor(policy, registeredNames).sort();
		const denyKey = deny.length > 0 ? deny.join("\0") : void 0;
		if (denyKey === projection.denyKey) return;
		projection.disposeRestrict?.();
		projection.disposeRestrict = void 0;
		projection.denyKey = denyKey;
		if (deny.length === 0) return;
		try {
			projection.disposeRestrict = tools.restrict({ deny });
		} catch (err) {
			projection.denyKey = void 0;
			console.warn("[session-settings] [MCP-POLICY] restrict() rejected the deny set; falling back to the execution guard only:", err instanceof Error ? err.message : String(err));
		}
	}
	/**
	* Shadow the official MCP prompt sections for this agent.
	*
	* Both official sections are registered on the shared layer, where every agent
	* inherits them. Re-registering the same name on the agent's own scope wins the
	* name for that scope alone, and an empty text contributes nothing.
	*/
	syncSections(agent, policy) {
		const systemPrompt = agent.ctx.get("systemPrompt");
		if (!systemPrompt) return;
		const projection = this.projectionFor(agent);
		const desired = /* @__PURE__ */ new Map();
		for (const serverId of Object.keys(this.getMcpStore().servers)) if (!policy.enabledServerIds.has(serverId)) desired.set(instructionsSectionName(serverId), "");
		desired.set(RESOURCE_SERVERS_SECTION, this.resourceServersText(policy));
		for (const [name, text] of desired) {
			const installed = projection.sections.get(name);
			if (installed?.text === text) continue;
			installed?.dispose();
			projection.sections.delete(name);
			try {
				const order = systemPrompt.getSectionOrder("MCP_SERVERS");
				const dispose = systemPrompt.section({
					name,
					order,
					text
				});
				projection.sections.set(name, {
					text,
					dispose
				});
			} catch (err) {
				console.warn(`[session-settings] [MCP-POLICY] Failed to shadow prompt section "${name}":`, err instanceof Error ? err.message : String(err));
			}
		}
		for (const [name, installed] of Array.from(projection.sections)) {
			if (desired.has(name)) continue;
			installed.dispose();
			projection.sections.delete(name);
		}
	}
	/** Mirror the official resource-server section, restricted to this session's servers. */
	resourceServersText(policy) {
		const names = Object.keys(this.getMcpStore().servers).filter((serverId) => policy.enabledServerIds.has(serverId)).sort();
		if (names.length === 0) return "";
		return `## MCP resource servers\n\nUse list_mcp_resources, list_mcp_resource_templates, or read_mcp_resource with one of these names as the server argument: ${JSON.stringify(names)}.`;
	}
	/** Every registered name the agent would otherwise inherit, from the unscoped root view. */
	registeredToolNames() {
		const tools = this.toolsService();
		if (!tools) return [];
		try {
			return tools.getAll().map((tool) => tool.name);
		} catch {
			return [];
		}
	}
	/**
	* Enabled ids that actually name a configured server.
	*
	* A dangling id (its server was deleted while the config kept referencing it)
	* must not count as "something is enabled": the resource tools address a
	* server by name and there is nothing behind that name to reach.
	*/
	resolvableEnabled(policy) {
		const servers = this.getMcpStore().servers;
		const resolvable = /* @__PURE__ */ new Set();
		for (const serverId of policy.enabledServerIds) if (serverId in servers) resolvable.add(serverId);
		return resolvable;
	}
	/**
	* Names to deny.
	*
	* Intersected with the registry's own view so `restrict()` never sees an
	* unknown name: a server that failed to mount contributes no tools, and
	* denying a name that was never registered would throw.
	*/
	denySetFor(policy, registeredNames) {
		const deny = [];
		for (const name of registeredNames) {
			if (RESOURCE_TOOLS.has(name)) {
				if (this.resolvableEnabled(policy).size === 0) deny.push(name);
				continue;
			}
			if (!this.manager.isMcpTool(name)) continue;
			if (this.denyMcpToolName(name, policy) !== void 0) deny.push(name);
		}
		return deny;
	}
	/** Resolve the denial for one execution, reading the caller's policy. */
	executionDenial(exec) {
		const name = exec?.name;
		if (typeof name !== "string") return void 0;
		const isResourceTool = RESOURCE_TOOLS.has(name);
		if (!isResourceTool && !this.manager.isMcpTool(name)) return void 0;
		const policy = this.policyFor(this.sessionIdOf(exec.agent));
		if (isResourceTool) {
			const server = readServerArgument(exec.arguments);
			if (server === void 0) return `unknown tool "${name}"`;
			return this.resolvableEnabled(policy).has(server) ? void 0 : `unknown tool "${name}"`;
		}
		return this.denyMcpToolName(name, policy);
	}
	/** Denial reason for one already-registered MCP tool name, or undefined when allowed. */
	denyMcpToolName(name, policy) {
		const meta = this.manager.getToolMeta(name);
		const serverId = meta?.serverId ?? this.serverIdFromPrefix(name);
		if (serverId === void 0) return void 0;
		if (!policy.enabledServerIds.has(serverId)) return `unknown tool "${name}"`;
		const disabled = policy.disabledRawTools.get(serverId);
		if (!disabled || disabled.size === 0) return void 0;
		const rawName = meta?.rawName ?? name.slice(`mcp__${serverId}__`.length);
		return disabled.has(rawName) ? `unknown tool "${name}"` : void 0;
	}
	/** Match a `mcp__<serverId>__*` name against the configured servers. */
	serverIdFromPrefix(name) {
		if (!name.startsWith("mcp__")) return void 0;
		for (const serverId of Object.keys(this.getMcpStore().servers)) if (name.startsWith(`mcp__${serverId}__`)) return serverId;
	}
	/** Resolve a policy, falling back to the global scope when the session is unknown yet. */
	policyFor(sessionId) {
		if (!sessionId) return this.computePolicy(void 0, void 0);
		const cached = this.policies.get(sessionId);
		if (cached) return cached;
		return this.computePolicy(sessionId, this.policyWorkspace.get(sessionId));
	}
	computePolicy(sessionId, workspaceId) {
		const effective = resolveEffectiveMcp(this.getSessionSettingsStore(), this.getMcpStore(), sessionId, workspaceId);
		const disabledRawTools = /* @__PURE__ */ new Map();
		for (const [serverId, rawNames] of Object.entries(effective.effectiveDisabledTools)) if (rawNames.length > 0) disabledRawTools.set(serverId, new Set(rawNames));
		return {
			enabledServerIds: new Set(effective.enabledServerIds),
			disabledRawTools
		};
	}
	/**
	* Mount the session's servers without blocking agent creation.
	*
	* `agent/created` is awaited by the registry, so awaiting a network mount here
	* would delay the agent's first turn.
	*/
	mountInBackground(policy) {
		const ids = Array.from(policy.enabledServerIds);
		if (ids.length === 0) return;
		this.manager.ensureServersMounted(ids).catch(() => {});
	}
	projectionFor(agent) {
		let projection = this.projections.get(agent);
		if (!projection) {
			projection = {
				denyKey: void 0,
				disposeRestrict: void 0,
				sections: /* @__PURE__ */ new Map()
			};
			this.projections.set(agent, projection);
		}
		return projection;
	}
	sessionIdOf(agent) {
		if (!agent) return void 0;
		return resolveAgentSessionId(agent, this.ctx) ?? agent.session?.id ?? agent.id;
	}
	toolsService() {
		return this.ctx.get("tools");
	}
};
/** Read the `server` argument of a resource tool call. */
function readServerArgument(args) {
	if (!args || typeof args !== "object") return void 0;
	const server = args.server;
	return typeof server === "string" && server.length > 0 ? server : void 0;
}
//#endregion
//#region lib/types/server/mcp/interceptor.js
/**
* Wire the per-session MCP policy onto each agent's scope.
*
* This replaces the former event-interception approach. Enforcement now lives in
* the tool registry's own scope layers (`tools.restrict()` / `tools.guard()`)
* and in scoped prompt-section shadowing, so a new surface added by the Host is
* governed by the registry rather than by a listener that must know its name.
*
* `agent/created` is serial and holds queued input until every listener settles,
* so declarations installed here exist before the agent's first prompt assembly.
* A listener that throws FAILS agent creation, hence the blanket try/catch.
*/
function registerMcpPolicyProjection(ctx, getSessionSettingsStore, getMcpStore, mcpManager) {
	const projection = new McpPolicyProjection(ctx, getMcpStore, getSessionSettingsStore, mcpManager);
	projection.start();
	ctx.on("agent/created", async ({ agent }) => {
		try {
			await projection.applyToAgent(agent);
		} catch (err) {
			console.warn("[session-settings] [MCP-POLICY] Failed to install MCP policy for agent; continuing without it:", err instanceof Error ? err.message : String(err));
		}
	});
	ctx.on("agent/disposed", ({ agent }) => {
		try {
			projection.forget(agent);
		} catch {}
	});
	ctx.on("system-prompt/assemble", async (_assembly, context, next) => {
		try {
			await projection.ensureMountedFor(context?.agent);
		} catch {}
		return next();
	});
	return projection;
}
//#endregion
//#region lib/types/server/skills/policy-projection.js
/**
* Enforce per-session skill invocation policy through the skill registry's own
* scope layers.
*
* `ctx.skills.register()` files a runtime skill into the CALLING context's
* layer, and a nearer layer wins a duplicate name outright. Registering a
* same-name entry through `agent.ctx` therefore re-declares that one skill for
* exactly that agent with the invocation flags the session wants — the registry
* needs no rewriting, and `@deepseek-ai/dsh-tool-skill` enforces the result
* natively, because it filters the catalog and loads bodies through
* `invocation.modelInvocable` / `userInvocable`.
*
* Only names the session actually restricts are shadowed, so no body is loaded
* or duplicated for untouched skills.
*/
var SkillPolicyProjection = class {
	ctx;
	getSessionSettingsStore;
	/**
	* Every agent whose policy this projection owns.
	*
	* Kept separately from `installed`: an agent with nothing disabled has no
	* shadowing registrations, and iterating the registration map would then
	* skip it — so a later save that disables a skill would never reach the
	* agents that had no restriction at creation time.
	*/
	agents = /* @__PURE__ */ new Set();
	/** agent -> (skill name -> disposer of that agent's shadowing registration). */
	installed = /* @__PURE__ */ new Map();
	/** agent -> serialized disabled sets currently installed, for idempotence. */
	installedKeys = /* @__PURE__ */ new Map();
	/** agent -> policy entries the registry refused at the last refresh. */
	failures = /* @__PURE__ */ new Map();
	constructor(ctx, getSessionSettingsStore) {
		this.ctx = ctx;
		this.getSessionSettingsStore = getSessionSettingsStore;
	}
	/** Apply this agent's skill policy; awaited by the `agent/created` listener. */
	async applyToAgent(agent) {
		this.agents.add(agent);
		await this.refresh(agent);
	}
	/** Drop bookkeeping for a disposed agent; its scoped registrations unwind with its context. */
	forget(agent) {
		this.agents.delete(agent);
		this.installed.delete(agent);
		this.installedKeys.delete(agent);
		this.failures.delete(agent);
	}
	/** Re-apply every live agent after a settings change. */
	async notifyPolicyChanged() {
		await Promise.all(Array.from(this.agents).map(async (agent) => {
			try {
				await this.refresh(agent, true);
			} catch {}
		}));
	}
	/** Recompute and re-install one agent's shadows. */
	async refresh(agent, force = false) {
		const skills = agent.ctx.get("skills");
		if (!skills) return;
		const sessionId = resolveAgentSessionId(agent, this.ctx);
		const workspaceId = await resolveWorkspaceForSession(this.ctx, sessionId);
		const effective = resolveEffectiveSkills(this.getSessionSettingsStore(), sessionId, workspaceId);
		const disabledModel = new Set(effective.effectiveDisabledModelSkills ?? []);
		const disabledUser = new Set(effective.effectiveDisabledUserSkills ?? []);
		const key = `${[...disabledModel].sort().join("\0")}\u0001${[...disabledUser].sort().join("\0")}`;
		if (!force && this.installedKeys.get(agent) === key) return;
		this.clear(agent);
		this.installedKeys.set(agent, key);
		this.failures.set(agent, []);
		const wanted = /* @__PURE__ */ new Set([...disabledModel, ...disabledUser]);
		if (wanted.size === 0) return;
		for (const name of wanted) {
			const definition = await this.loadAsAgentSeesIt(agent, name);
			if (!definition) continue;
			const modelInvocable = !disabledModel.has(name);
			const userInvocable = !disabledUser.has(name);
			const current = definition.invocation;
			if (modelInvocable === (current?.modelInvocable ?? true) && userInvocable === (current?.userInvocable ?? true)) continue;
			try {
				const dispose = skills.register({
					name: definition.name,
					description: definition.description,
					content: definition.content,
					...definition.whenToUse !== void 0 ? { whenToUse: definition.whenToUse } : {},
					source: definition.source,
					...definition.path !== void 0 ? { path: definition.path } : {},
					...definition.provider !== void 0 ? { provider: definition.provider } : {},
					...definition.resourceBase !== void 0 ? { resourceBase: definition.resourceBase } : {},
					invocation: {
						modelInvocable,
						userInvocable
					}
				});
				this.mapFor(agent).set(name, dispose);
			} catch (err) {
				this.failuresFor(agent).push({
					name,
					reason: err instanceof Error ? err.message : String(err)
				});
				console.warn(`[session-settings] [SKILL-POLICY] Failed to shadow skill "${name}":`, err instanceof Error ? err.message : String(err));
			}
		}
	}
	/** Skill policy entries the registry refused for one agent's session. */
	failuresFor(agent) {
		let list = this.failures.get(agent);
		if (!list) {
			list = [];
			this.failures.set(agent, list);
		}
		return list;
	}
	/** Refusals recorded for the session an agent belongs to. */
	failuresForSession(sessionId) {
		if (!sessionId) return [];
		const out = [];
		for (const agent of this.agents) {
			if (resolveAgentSessionId(agent, this.ctx) !== sessionId) continue;
			out.push(...this.failures.get(agent) ?? []);
		}
		return out;
	}
	/**
	* Load one skill exactly as the agent would resolve it.
	*
	* An Agent's scope key is the Agent itself (`@deepseek-ai/dsh-scope`'s
	* `createScope(loopCtx, agent)`), and the registry resolves the scope chain
	* from that key, so passing the agent yields the nearest-wins view the model
	* would see. The agent's own layer was cleared immediately before this call.
	*/
	async loadAsAgentSeesIt(agent, name) {
		const registry = this.ctx.get("skills");
		if (!registry) return void 0;
		const cwd = agent.session?.header?.cwd;
		try {
			return await registry.get(name, {
				cwd,
				scope: agent
			});
		} catch {
			return;
		}
	}
	mapFor(agent) {
		let map = this.installed.get(agent);
		if (!map) {
			map = /* @__PURE__ */ new Map();
			this.installed.set(agent, map);
		}
		return map;
	}
	clear(agent) {
		const map = this.installed.get(agent);
		if (!map) return;
		for (const dispose of map.values()) try {
			dispose();
		} catch {}
		map.clear();
	}
};
//#endregion
//#region lib/types/server/skills/interceptor.js
/**
* Wire per-session skill invocation policy onto each agent's scope.
*
* This replaces the former approach of overwriting `snapshot()`/`get()` on the
* shared service instance. Enforcement now rides the skill registry's own
* layered registrations: a same-name runtime skill registered through
* `agent.ctx` shadows the inherited declaration for that agent alone, and
* `@deepseek-ai/dsh-tool-skill` already refuses a skill whose
* `invocation.modelInvocable` is false. The execution-time guard is therefore
* no longer needed — the registry reports the skill as unavailable.
*
* `agent/created` is serial and holds queued input until every listener settles,
* so a shadow exists before the agent's first catalog read. A listener that
* throws FAILS agent creation, hence the blanket try/catch.
*/
function registerSkillsInterceptors(ctx, getSessionSettingsStore) {
	const projection = new SkillPolicyProjection(ctx, getSessionSettingsStore);
	ctx.on("agent/created", async ({ agent }) => {
		try {
			await projection.applyToAgent(agent);
		} catch (err) {
			console.warn("[session-settings] [SKILL-POLICY] Failed to install skill policy for agent; continuing without it:", err instanceof Error ? err.message : String(err));
		}
	});
	ctx.on("agent/disposed", ({ agent }) => {
		try {
			projection.forget(agent);
		} catch {}
	});
	return projection;
}
//#endregion
//#region lib/types/server/sandbox/paths.js
/**
* Turning user-spelled allowed directories into the absolute paths an
* enforcement layer can compare.
*
* Two rules shape everything here:
*
* 1. **Spelling is the user's, comparison is absolute.** `.` means the session
*    workspace and `~` means the host home directory, because those are the
*    spellings someone reaches for; the provider only ever receives resolved
*    absolute paths.
* 2. **A root that does not exist is dropped, never passed through.** This is
*    the load-bearing one. Passing a missing root is harmless under Landlock
*    (it simply matches nothing) but FATAL under `bwrap`, whose `--bind` refuses
*    to build the profile at all — one stale cache path would fail every command
*    in the session with an error that reads nothing like a sandbox problem.
*    Dropping it keeps the failure local to the rule that caused it.
* 3. **The grant is the physical path.** The host's `additionalRoot()` rejects
*    any entry whose spelling differs from its `realpathSync.native()` result,
*    and it rejects it by THROWING on every confined call. A symlinked spelling
*    therefore has to be resolved here rather than forwarded; a symlink the user
*    meant is a directory they can still write to.
*
* @module session-settings/sandbox/paths
*/
/** Longest normalized path accepted; longer values cannot be real on any supported host. */
const MAX_PATH_CHARS = 4096;
/**
* Expand a leading `~` to the host home directory.
*
* Only a bare `~` or a `~/` prefix expands. `~user` is deliberately left alone:
* resolving another account's home would grant a path the configuring user did
* not necessarily mean, and returning it unresolved is the safe direction.
*
* @param raw - the configured path.
* @param home - the home directory to expand to.
* @returns the path with a leading `~` expanded.
*/
function expandHome(raw, home) {
	if (raw === "~") return home;
	if (raw.startsWith("~/")) return path.join(home, raw.slice(2));
	return raw;
}
/**
* Resolve one configured path to an absolute directory, or say why not.
*
* Relative paths resolve against the session workspace, which is what makes `.`
* mean "the workspace root" and `./vendor` mean one directory inside it.
*
* @param raw - the configured path.
* @param workspaceRoot - absolute session workspace, the base for relative paths.
* @param home - absolute home directory for `~` expansion.
* @returns the absolute path, or a rejection reason.
*/
function resolveAllowPath(raw, workspaceRoot, home) {
	const trimmed = raw.trim();
	if (!trimmed) return {
		ok: false,
		reason: "empty path"
	};
	if (trimmed.length > MAX_PATH_CHARS) return {
		ok: false,
		reason: "path is too long"
	};
	const expanded = expandHome(trimmed, home);
	return {
		ok: true,
		path: path.resolve(workspaceRoot, expanded)
	};
}
/**
* Resolve every configured entry for one session.
*
* Entries are deduplicated by resolved path: two spellings of one directory are
* one grant, and the first description wins so the text a user wrote against
* the entry they consider canonical is the one the model reads.
*
* @param entries - the configured allow list for the effective scope.
* @param workspaceRoot - absolute session workspace.
* @param home - absolute home directory; defaults to the process home.
* @returns the grantable roots and the rejected entries, both in configured order.
*/
function resolveAllowSet(entries, workspaceRoot, home = os.homedir()) {
	const roots = [];
	const rejected = [];
	const seen = /* @__PURE__ */ new Set();
	for (const entry of entries) {
		const resolved = resolveAllowPath(entry.path, workspaceRoot, home);
		if (!resolved.ok) {
			rejected.push({
				path: entry.path,
				reason: resolved.reason
			});
			continue;
		}
		let physical;
		let stats;
		try {
			physical = fs.realpathSync.native(resolved.path);
			stats = fs.statSync(physical);
		} catch {
			rejected.push({
				path: entry.path,
				reason: "directory does not exist"
			});
			continue;
		}
		if (!stats.isDirectory()) {
			rejected.push({
				path: entry.path,
				reason: "not a directory"
			});
			continue;
		}
		if (seen.has(physical)) continue;
		seen.add(physical);
		roots.push({
			path: physical,
			...entry.description ? { description: entry.description } : {}
		});
	}
	return {
		roots,
		rejected
	};
}
//#endregion
//#region lib/types/server/sandbox/interceptor.js
/**
* Owns the per-session writable-root registrations and the mode report the
* settings UI reads.
*/
var SandboxInterceptor = class {
	ctx;
	getSessionSettingsStore;
	/**
	* Live grants, keyed by the Session object the host will hand to `resolve()`.
	*
	* The key is the object because that is the host's own key: `registerWritableRoot`
	* stores grants in a `WeakMap<Session, …>` and `resolve({ session })` looks
	* them up by identity, so a registration made with one Session instance is
	* invisible to a lookup made with another one of the same id.
	*/
	grants = /* @__PURE__ */ new WeakMap();
	/**
	* The sessions currently holding grants.
	*
	* A WeakMap cannot be iterated, and every registration must be disposed
	* explicitly: `registerWritableRoot` creates its Cordis effect on the POLICY
	* SERVICE's context, not on this plugin's scope, so an unload of this plugin
	* does not unwind them. Dropping the strong references on release keeps the
	* set bounded by the number of live Agents.
	*/
	tracked = /* @__PURE__ */ new Set();
	/** The policy service, resolved once its injection scope is live. */
	service;
	constructor(ctx, getSessionSettingsStore) {
		this.ctx = ctx;
		this.getSessionSettingsStore = getSessionSettingsStore;
	}
	/**
	* Bind to the policy service.
	*
	* A composition that mounts this plugin without mounting `sandboxPolicy` has
	* no way to enforce anything, so the injection never fires and the plugin
	* simply contributes no grants — the panel reports the mode it can resolve.
	*/
	start() {
		this.ctx.inject(["sandboxPolicy"], (scope) => {
			this.service = scope.get("sandboxPolicy");
			this.applyToLiveSessions().catch(() => {});
			scope.effect(() => () => this.releaseAll(), "session-settings: sandbox writable roots");
		});
		this.registerPromptSection();
	}
	/**
	* Bring one Session's registrations in line with its settings.
	*
	* Idempotent and diff-based: a call whose resolved paths match what is already
	* registered does nothing, so the frequent caller (`agent/created` plus each
	* settings change) does not churn the host's registration store.
	*
	* @param session - the exact live Session the grants apply to.
	* @param workspaceRoot - the session's workspace boundary, for `.` resolution.
	*/
	async applyForSession(session, workspaceRoot) {
		if (!session) return;
		const service = this.service;
		if (!service) return;
		const sessionId = session.id;
		const workspaceId = await resolveWorkspaceForSession(this.ctx, sessionId);
		const { allow } = resolveEffectiveSandbox(this.getSessionSettingsStore(), sessionId, workspaceId);
		const { roots, rejected } = resolveAllowSet(allow, workspaceRoot, os.homedir());
		const skipped = rejected.map((entry) => ({
			path: entry.path,
			reason: entry.reason
		}));
		const current = this.grants.get(session);
		const nextPaths = new Set(roots.map((root) => root.path));
		if (current && samePathSet(current.paths, nextPaths)) {
			current.described = roots;
			current.skipped = skipped;
			return;
		}
		this.releaseSession(session);
		const next = {
			disposers: [],
			paths: nextPaths,
			described: roots,
			skipped
		};
		for (const root of roots) try {
			next.disposers.push(service.registerWritableRoot(session, root.path));
		} catch {
			nextPaths.delete(root.path);
			skipped.push({
				path: root.path,
				reason: "the sandbox policy rejected this directory"
			});
		}
		this.grants.set(session, next);
		this.tracked.add(session);
	}
	/** Drop every registration installed for one Session. */
	releaseSession(session) {
		const grants = this.grants.get(session);
		this.tracked.delete(session);
		if (!grants) return;
		this.grants.delete(session);
		for (const dispose of grants.disposers) try {
			dispose();
		} catch {}
	}
	/**
	* Drop every registration this plugin installed.
	*
	* Required on unload: the host's disposer belongs to the policy service's own
	* context, so without this an unloaded plugin would leave grants in force for
	* Sessions that outlive it.
	*/
	releaseAll() {
		for (const session of [...this.tracked]) this.releaseSession(session);
		this.tracked.clear();
	}
	/** The live Session with this id, when one is tracked. */
	trackedSession(sessionId) {
		for (const session of this.tracked) if (session.id === sessionId) return session;
	}
	/**
	* The target session's resolved sandbox facts, for the settings UI.
	*
	* @param sessionId - the session the panel is showing.
	* @returns the mode the session would run under.
	*/
	capabilityFor(sessionId) {
		return { effectiveMode: this.effectiveModeFor(sessionId) ?? this.service?.defaultMode ?? "workspace-write" };
	}
	/**
	* The session's effective file-effect mode, or `undefined` when unknown.
	*
	* Read from the host's policy owner — the session's `sandbox/mode` projection
	* is host state the browser cannot see. A missing session (a New-Session page)
	* falls back to the deployment default, which is what such a session would
	* actually start from.
	*
	* @param sessionId - the session whose mode is asked for.
	* @returns the mode, or undefined when no policy service is mounted.
	*/
	effectiveModeFor(sessionId) {
		const policy = this.service;
		if (!policy) return void 0;
		const session = sessionId ? this.trackedSession(sessionId) ?? this.sessionById(sessionId) : void 0;
		if (!session) return policy.defaultMode;
		try {
			return policy.overrideOf(session) ?? policy.defaultMode;
		} catch {
			return policy.defaultMode;
		}
	}
	/** The live Session with this id, from the host's own registry. */
	sessionById(sessionId) {
		return this.ctx.get("sessions")?.get(sessionId);
	}
	/** Configured entries dropped at the last installation for one session. */
	skippedFor(sessionId) {
		if (!sessionId) return [];
		const session = this.trackedSession(sessionId);
		if (!session) return [];
		return this.grants.get(session)?.skipped ?? [];
	}
	/** Re-apply grants for every live Session after a settings change. */
	notifyPolicyChanged() {
		return this.applyToLiveSessions();
	}
	/**
	* Re-apply grants for every live Session.
	*
	* Reads `ctx.sessions` rather than {@link tracked} so a Session that was
	* skipped earlier — created before the policy service activated, or before
	* this plugin mounted at all — is picked up instead of staying unenforced
	* forever. The store hands back the same Session objects its callers pass to
	* `resolve()`, which is the key the host registers against.
	*/
	async applyToLiveSessions() {
		const sessions = this.ctx.get("sessions");
		if (!sessions) return;
		for (const session of sessions.list()) {
			const workspaceRoot = session.header.cwd ?? process.cwd();
			try {
				await this.applyForSession(session, workspaceRoot);
			} catch {}
		}
	}
	/**
	* Contribute the granted directories to the model's runtime context.
	*
	* Registered as its OWN context entry immediately after the host's
	* `sandbox:policy` rather than by editing that text: the host's section is
	* written by `@deepseek-ai/dsh-sandbox-policy` and is not ours to reword. The
	* host already names the granted paths; this entry adds the one thing it
	* cannot know, which is what each directory is FOR.
	*/
	registerPromptSection() {
		this.ctx.inject(["systemPrompt"], (scope) => {
			const systemPrompt = scope.get("systemPrompt");
			if (!systemPrompt) return;
			const order = systemPrompt.getContextOrder("SANDBOX_POLICY") + 1;
			scope.effect(() => {
				const dispose = systemPrompt.context({
					name: "session-settings:sandbox-allow",
					order,
					text: (context) => {
						const session = context?.agent?.session;
						if (!session) return "";
						const grants = this.grants.get(session);
						return grants ? renderAllowContext(grants.described) : "";
					}
				});
				return () => dispose();
			}, "session-settings: sandbox allow context");
		});
	}
};
/** Whether two path sets hold the same directories. */
function samePathSet(left, right) {
	if (left.size !== right.size) return false;
	for (const value of left) if (!right.has(value)) return false;
	return true;
}
/**
* Render the granted-directory paragraph.
*
* The host's own `sandbox:policy` entry already lists the paths — that list is
* derived from the policy, which now includes these registrations. Repeating the
* paths here would say the same thing twice in one runtime-context snapshot, so
* this entry carries only the purpose text, which the host cannot know.
*
* @param roots - resolved, registered directories that have a description.
* @returns the context text, or an empty string when there is nothing to say.
*/
function renderAllowContext(roots) {
	const described = roots.filter((root) => root.description);
	if (described.length === 0) return "";
	return ["The session is additionally allowed to write these directories outside the session workspace, for the purposes stated:", ...described.map((root) => `- ${JSON.stringify(root.path)} — ${root.description}`)].join("\n");
}
/**
* Wire the sandbox allow-list onto the runtime.
*
* @param ctx - the plugin context.
* @param getSessionSettingsStore - lazily loaded settings store accessor.
* @returns the interceptor, so callers can re-apply after a save.
*/
function registerSandboxInterceptor(ctx, getSessionSettingsStore) {
	const interceptor = new SandboxInterceptor(ctx, getSessionSettingsStore);
	interceptor.start();
	ctx.on("agent/created", async ({ agent }) => {
		try {
			const workspaceRoot = agent.session.header.cwd ?? process.cwd();
			await interceptor.applyForSession(agent.session, workspaceRoot);
		} catch {}
	});
	ctx.on("agent/disposed", ({ agent }) => {
		interceptor.releaseSession(agent.session);
	});
	ctx.effect(() => () => interceptor.releaseAll(), "session-settings: sandbox allow interceptor");
	return interceptor;
}
//#endregion
//#region lib/types/server/sandbox/routes.js
/**
* The sandbox template routes.
*
* Three plain endpoints rather than a save-everything document: presets are
* edited one at a time from a modal that writes immediately, exactly like MCP
* servers, and a whole-document PUT would let one stale client clobber a preset
* another session added a second earlier.
*/
function registerSandboxTemplateRoutes(connection, registry, builtinNames) {
	const unregisterList = connection.fetch.register(toFetchRoute({
		endpoint: "sandboxTemplatesList",
		handler: async () => {
			try {
				return jsonResponse({
					ok: true,
					templates: registry.list()
				});
			} catch (err) {
				return jsonResponse({
					ok: false,
					error: err instanceof Error ? err.message : String(err)
				}, 500);
			}
		}
	}));
	const unregisterSave = connection.fetch.register(toFetchRoute({
		endpoint: "sandboxTemplatesSave",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const incoming = parsed.template;
			if (!incoming || typeof incoming !== "object") return badRequest("A \"template\" payload is required");
			try {
				const result = await registry.upsert(incoming, builtinNames());
				if ("error" in result) return badRequest(result.error);
				return jsonResponse({
					ok: true,
					template: result.template,
					templates: registry.list()
				});
			} catch (err) {
				return badRequest(err instanceof Error ? err.message : String(err));
			}
		}
	}));
	const unregisterRemove = connection.fetch.register(toFetchRoute({
		endpoint: "sandboxTemplatesRemove",
		handler: async (request) => {
			const parsed = await readJsonBody(request);
			if (!parsed) return badRequest("A JSON request body is required");
			const id = typeof parsed.id === "string" ? parsed.id.trim() : "";
			if (!id) return badRequest("An \"id\" is required");
			try {
				if (!await registry.remove(id)) return badRequest(`No template with id "${id}"`);
				return jsonResponse({
					ok: true,
					templates: registry.list()
				});
			} catch (err) {
				return badRequest(err instanceof Error ? err.message : String(err));
			}
		}
	}));
	return () => {
		unregisterList();
		unregisterSave();
		unregisterRemove();
	};
}
//#endregion
//#region lib/types/server/sandbox/templates.js
/**
* The sandbox panel's user-authored presets: validation, the one write path,
* and the wire result shapes.
*
* The built-in presets are not here and are not stored anywhere. They ship with
* the client bundle (see `client/session/sandboxTemplates.ts`) and stay
* read-only, so a path in them can be corrected by a plugin upgrade instead of
* being frozen by the first user who loaded the panel. This module owns only
* what a user authored.
*
* Validation is server-side because that is where every other write in this
* plugin is validated: the client may pre-filter for a friendlier message, but
* a value that reaches the store has passed through here.
*/
/** Longest label accepted; long enough for a stack name, short enough for a button. */
const MAX_TEMPLATE_NAME_CHARS = 40;
/** Paths per preset. The upper bound exists to keep one button's fill bounded. */
const MAX_TEMPLATE_ENTRIES = 50;
/** Normalize one allow entry, or say why it was refused. */
function normalizeEntry(raw, index) {
	if (!raw || typeof raw !== "object") return {
		where: `entry #${index + 1}`,
		reason: "not a path/description object"
	};
	const entry = raw;
	const path = typeof entry.path === "string" ? entry.path.trim() : "";
	if (!path) return {
		where: `entry #${index + 1}`,
		reason: "path is empty"
	};
	const description = typeof entry.description === "string" ? entry.description.trim() : "";
	return {
		path,
		...description ? { description: description.slice(0, 200) } : {}
	};
}
/**
* Normalize one incoming preset.
*
* @param incoming - the raw payload.
* @param id - the id this write targets; assigned by the caller when new.
* @returns the stored preset, or the reason it was refused.
*/
function normalizeTemplate(incoming, id) {
	const name = (typeof incoming.name === "string" ? incoming.name : "").trim();
	if (!name) return {
		where: id,
		reason: "name is required"
	};
	if (name.length > MAX_TEMPLATE_NAME_CHARS) return {
		where: name,
		reason: `name must be at most ${MAX_TEMPLATE_NAME_CHARS} characters`
	};
	const rawEntries = Array.isArray(incoming.entries) ? incoming.entries : [];
	if (rawEntries.length === 0) return {
		where: name,
		reason: "at least one directory is required"
	};
	if (rawEntries.length > MAX_TEMPLATE_ENTRIES) return {
		where: name,
		reason: `at most ${MAX_TEMPLATE_ENTRIES} directories are allowed`
	};
	const entries = [];
	const seen = /* @__PURE__ */ new Set();
	for (const [index, raw] of rawEntries.entries()) {
		const entry = normalizeEntry(raw, index);
		if ("reason" in entry) return {
			where: name,
			reason: entry.reason
		};
		if (seen.has(entry.path)) continue;
		seen.add(entry.path);
		entries.push(entry);
	}
	if (entries.length === 0) return {
		where: name,
		reason: "every directory was a duplicate"
	};
	return {
		id,
		name,
		entries,
		createdAt: typeof incoming.createdAt === "number" && Number.isFinite(incoming.createdAt) ? incoming.createdAt : Date.now()
	};
}
/** Ids assigned here so a caller never invents one that could collide. */
let templateSeq = 0;
function nextTemplateId() {
	templateSeq += 1;
	return `tpl-${Date.now().toString(36)}-${templateSeq.toString(36)}`;
}
/**
* The sandbox template store's single write path.
*
* Routes parse a body and map a result; naming, uniqueness, and the two
* reserved-name rules live here so an add and an edit cannot enforce different
* sets of them.
*/
var SandboxTemplateRegistry = class {
	deps;
	constructor(deps) {
		this.deps = deps;
	}
	current() {
		return this.deps.getStore();
	}
	/** Every stored preset, oldest first so the button row does not reshuffle. */
	list() {
		return Object.values(this.current().templates).sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0));
	}
	/**
	* Insert or replace one preset.
	*
	* @param incoming - the raw payload.
	* @param builtinNames - labels of the built-in presets in the active language.
	*   A user preset may not share one: the button row is the only thing a user
	*   sees, and two buttons reading "Android" is a plain interface defect.
	* @returns the stored preset, or the reason it was refused.
	*/
	async upsert(incoming, builtinNames) {
		const store = this.current();
		const requested = typeof incoming.id === "string" && incoming.id.trim() ? incoming.id.trim() : void 0;
		const existing = requested ? store.templates[requested] : void 0;
		const id = requested && existing ? requested : nextTemplateId();
		const normalized = normalizeTemplate(existing && incoming.createdAt === void 0 ? {
			...incoming,
			createdAt: existing.createdAt
		} : incoming, id);
		if ("reason" in normalized) return { error: `${normalized.where} — ${normalized.reason}` };
		if ((/* @__PURE__ */ new Set([...Object.values(store.templates).filter((t) => t.id !== id).map((t) => t.name), ...builtinNames])).has(normalized.name)) return { error: `A template named "${normalized.name}" already exists` };
		store.templates[id] = normalized;
		await this.deps.persist();
		return { template: normalized };
	}
	/** Remove one preset. */
	async remove(id) {
		const store = this.current();
		if (!store.templates[id]) return false;
		delete store.templates[id];
		await this.deps.persist();
		return true;
	}
};
//#endregion
//#region lib/types/shared/sandboxTemplateLabels.js
/**
* The built-in preset labels, in both languages.
*
* The client bundle owns the presets themselves (paths and descriptions live in
* `client/session/sandboxTemplates.ts`), but the server has to know what the
* buttons are called: a user preset may not take a built-in label, because the
* label is the only thing distinguishing two buttons on the same row.
*
* Kept as a plain table with no host imports so it can be read from either
* half without dragging a runtime dependency across the boundary.
*/
const BUILTIN_TEMPLATE_LABELS = {
	zh: [
		"Android",
		"Rust",
		"Python",
		"Node / 前端",
		"Go",
		"Java / Kotlin",
		"通用缓存"
	],
	en: [
		"Android",
		"Rust",
		"Python",
		"Node / frontend",
		"Go",
		"Java / Kotlin",
		"Shared caches"
	]
};
/** Every built-in label in every language, so a rename cannot open a gap. */
function builtinTemplateNames() {
	return [...BUILTIN_TEMPLATE_LABELS.zh, ...BUILTIN_TEMPLATE_LABELS.en];
}
//#endregion
//#region lib/types/server/common/policy-bus.js
var PolicyBus = class {
	subscribers = [];
	/**
	* Register one invalidator.
	*
	* @param name - diagnostic label used when the subscriber throws.
	* @param run - the invalidation work.
	* @returns the disposer removing this subscriber.
	*/
	subscribe(name, run) {
		const entry = {
			name,
			run
		};
		this.subscribers.push(entry);
		return () => {
			const index = this.subscribers.indexOf(entry);
			if (index >= 0) this.subscribers.splice(index, 1);
		};
	}
	/** Re-derive every policy surface, in registration order. */
	invalidate() {
		for (const { name, run } of [...this.subscribers]) try {
			run();
		} catch (err) {
			console.warn(`[session-settings] [POLICY] Invalidator "${name}" failed; continuing:`, err instanceof Error ? err.message : String(err));
		}
	}
};
//#endregion
//#region lib/types/server/index.js
const name = "session-settings";
const inject = ["connection", "mcpClientHost"];
function apply(ctx) {
	applyWithStores(ctx);
}
/**
* Wire the plugin once the two configuration domains are open.
*
* Opening is asynchronous and needs `ctx.storageDomain`, which may not be
* mounted when `apply` runs: composition row order carries no load semantics,
* so the work is deferred through `inject`. A domain that fails to open leaves
* the plugin unloaded, which is the loud failure the old file reader never had.
*/
function applyWithStores(ctx) {
	ctx.inject(["storageDomain"], async (scoped) => {
		mount(scoped, await openStores(scoped));
	});
}
function mount(ctx, stores) {
	const getMcpStore = () => stores.mcpServers;
	const getSessionSettingsStore = () => stores.sessionSettings;
	const policyBus = new PolicyBus();
	const invalidatePolicies = () => policyBus.invalidate();
	registerForkConfigCopy(ctx, {
		getSessionSettingsStore,
		persistSessionSettings: stores.persistSessionSettings,
		invalidatePolicies
	});
	const mcpManager = new McpManager(ctx, getMcpStore, getSessionSettingsStore);
	const mcpPolicyProjection = registerMcpPolicyProjection(ctx, getSessionSettingsStore, getMcpStore, mcpManager);
	const sandboxInterceptor = registerSandboxInterceptor(ctx, getSessionSettingsStore);
	const skillPolicyProjection = registerSkillsInterceptors(ctx, getSessionSettingsStore);
	policyBus.subscribe("mcp-manager", () => mcpManager.syncAll());
	policyBus.subscribe("mcp-projection", () => mcpPolicyProjection.notifyPolicyChanged());
	policyBus.subscribe("sandbox-projection", () => {
		sandboxInterceptor.notifyPolicyChanged().catch(() => {});
	});
	policyBus.subscribe("skill-projection", () => {
		skillPolicyProjection.notifyPolicyChanged().catch(() => {});
	});
	const connection = ctx.get("connection");
	if (connection) {
		const unregisterMcp = registerMcpRoutes(connection, new McpServerRegistry({
			getStore: getMcpStore,
			manager: mcpManager,
			getSessionSettingsStore,
			persistSessionSettings: stores.persistSessionSettings,
			persistMcpServers: stores.persistMcpServers,
			invalidate: invalidatePolicies
		}));
		const unregisterSessionSettings = registerSessionSettingsRoutes(ctx, connection, getSessionSettingsStore, stores.persistSessionSettings, invalidatePolicies, (sessionId) => sandboxInterceptor.capabilityFor(sessionId), (sessionId) => sandboxInterceptor.skippedFor(sessionId), (sessionId) => skillPolicyProjection.failuresForSession(sessionId));
		const unregisterSkills = registerSkillsRoutes(ctx, connection, getSessionSettingsStore);
		const unregisterSandboxTemplates = registerSandboxTemplateRoutes(connection, new SandboxTemplateRegistry({
			getStore: () => stores.sandboxTemplates,
			persist: stores.persistSandboxTemplates
		}), builtinTemplateNames);
		ctx.effect(() => {
			return async () => {
				await unregisterMcp();
				await unregisterSessionSettings();
				await unregisterSkills();
				await unregisterSandboxTemplates();
			};
		}, "session-settings: authenticated api routes");
	}
	ctx.effect(() => {
		return () => mcpManager.dispose();
	}, "session-settings: mcpManager");
	registerSubagentModelInterceptor(ctx, getSessionSettingsStore);
}
//#endregion
export { API_ENDPOINTS, API_METHODS, MAX_ALLOW_DESCRIPTION_CHARS, McpManager, McpServerRegistry, PolicyBus, SETTINGS_SCOPE_IDS, SandboxInterceptor, SandboxTemplateRegistry, apply, badRequest, collectDiscovery, connectMcpServer, getAvailableSkills, getPrompt, getSkillDetail, inject, isSettingsScopeId, jsonResponse, name, normalizeGlobalSettings, normalizeServer, normalizeSessionSettings, normalizeTemplate, openStores, publicToolName, readJsonBody, readResource, registerForkConfigCopy, registerMcpPolicyProjection, registerMcpRoutes, registerSandboxInterceptor, registerSandboxTemplateRoutes, registerSessionSettingsRoutes, registerSkillsInterceptors, registerSkillsRoutes, registerSubagentModelInterceptor, renameServerIdInSessionStore, renderAllowContext, requestQuery, resolveAllowPath, resolveAllowSet, resolveEffectiveGeneralForSession, resolveEffectiveMcp, resolveEffectiveSandbox, resolveEffectiveSkills, resolveEffectiveSubagentModel, testHttpConnection, testMcpConnection, testStdioConnection, toFetchRoute };
