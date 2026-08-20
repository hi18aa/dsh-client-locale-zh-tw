window.__ModuleLoader__.load({
  id: "dsh-client-locale-zh-tw",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
let react = require("react");
let react_jsx_runtime = require("react/jsx-runtime");
//#region src/client/LanguageRow.tsx
/** 設定頁面的語言選擇列。 */
const rowStyle = {
	alignItems: "center",
	display: "flex",
	justifyContent: "space-between",
	minHeight: 40,
	width: "100%"
};
const selectStyle = {
	background: "var(--dsh-color-bg-secondary, transparent)",
	border: "1px solid var(--dsh-color-border, #d6d6d6)",
	borderRadius: 8,
	color: "inherit",
	cursor: "pointer",
	font: "inherit",
	padding: "6px 10px"
};
function LanguageRow({ t, getSnapshot, subscribe, setLocale }) {
	const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		style: rowStyle,
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("language.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
			"aria-label": t("language.title"),
			style: selectStyle,
			value: snapshot.active,
			onChange: (event) => {
				setLocale(event.currentTarget.value);
			},
			children: snapshot.locales.map((locale) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
				value: locale.id,
				children: locale.label
			}, locale.id))
		})]
	});
}
//#endregion
//#region src/client/base-translations.ts
/** 替換官方語言提供者時仍需提供的簡體中文與英文字典。 */
const BASE_TRANSLATIONS = {
	common: {
		zh: {
			"ok": "确定",
			"cancel": "取消",
			"close": "关闭",
			"copy": "复制",
			"copied": "复制成功",
			"retry": "重试",
			"loading": "加载中…",
			"load.failed": "加载失败",
			"submit": "提交",
			"submitting": "正在提交…",
			"next": "下一步",
			"previous": "上一步",
			"skip": "跳过",
			"delete": "删除",
			"edit": "编辑",
			"save": "保存",
			"search": "搜索",
			"more": "更多",
			"collapse": "收起",
			"expand": "展开",
			"back": "返回",
			"unknown": "未知",
			"none": "无",
			"truncated": "已截断"
		},
		en: {
			"ok": "OK",
			"cancel": "Cancel",
			"close": "Close",
			"copy": "Copy",
			"copied": "Copied",
			"retry": "Retry",
			"loading": "Loading…",
			"load.failed": "Failed to load",
			"submit": "Submit",
			"submitting": "Submitting…",
			"next": "Next",
			"previous": "Previous",
			"skip": "Skip",
			"delete": "Delete",
			"edit": "Edit",
			"save": "Save",
			"search": "Search",
			"more": "More",
			"collapse": "Collapse",
			"expand": "Expand",
			"back": "Back",
			"unknown": "Unknown",
			"none": "None",
			"truncated": "Truncated"
		}
	},
	"settings.locale": {
		zh: { "language.title": "语言" },
		en: { "language.title": "Language" }
	}
};
//#endregion
//#region src/client/locale-runtime.ts
const LOCALE_IDS = [
	"zh",
	"zh-TW",
	"en"
];
const FALLBACK_LOCALE = "en";
const STORAGE_KEY = "dsh-client-locale-zh-tw.preference.v1";
const LOCALES = Object.freeze([
	Object.freeze({
		id: "zh",
		label: "简体中文",
		documentLanguage: "zh-CN",
		browserLanguages: Object.freeze([
			"zh-Hans",
			"zh-CN",
			"zh-SG",
			"zh"
		])
	}),
	Object.freeze({
		id: "zh-TW",
		label: "繁體中文（臺灣）",
		documentLanguage: "zh-TW",
		browserLanguages: Object.freeze([
			"zh-TW",
			"zh-Hant",
			"zh-HK",
			"zh-MO"
		])
	}),
	Object.freeze({
		id: "en",
		label: "English",
		documentLanguage: "en",
		browserLanguages: Object.freeze(["en"])
	})
]);
function isLocaleId(value) {
	return typeof value === "string" && LOCALE_IDS.includes(value);
}
function readStoredLocale() {
	if (typeof window === "undefined") return void 0;
	try {
		const value = window.localStorage.getItem(STORAGE_KEY);
		return isLocaleId(value) ? value : void 0;
	} catch {
		return;
	}
}
function writeStoredLocale(locale) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY, locale);
	} catch {}
}
function browserLanguageTags() {
	if (typeof window === "undefined") return [];
	return [...navigator.languages ?? [], navigator.language].filter(Boolean);
}
function detectBrowserLocale(tags = browserLanguageTags()) {
	const candidates = LOCALES.flatMap((locale) => locale.browserLanguages.map((range) => ({
		locale,
		range
	}))).sort((left, right) => right.range.length - left.range.length);
	for (const rawTag of tags) {
		const tag = rawTag.toLowerCase();
		const match = candidates.find(({ range }) => {
			const normalized = range.toLowerCase();
			return tag === normalized || tag.startsWith(`${normalized}-`);
		});
		if (match !== void 0) return match.locale.id;
	}
}
function syncDocumentLanguage(snapshot) {
	if (typeof document === "undefined") return;
	const definition = snapshot.locales.find((locale) => locale.id === snapshot.active);
	if (definition !== void 0) document.documentElement.lang = definition.documentLanguage;
}
var LocaleRuntime = class {
	ctx;
	dicts = /* @__PURE__ */ new Map();
	bound = /* @__PURE__ */ new Map();
	listeners = /* @__PURE__ */ new Set();
	snapshot;
	constructor(ctx) {
		this.ctx = ctx;
		const active = readStoredLocale() ?? detectBrowserLocale() ?? FALLBACK_LOCALE;
		this.snapshot = Object.freeze({
			active,
			locales: LOCALES,
			revision: 0
		});
	}
	getLocale() {
		return this.snapshot;
	}
	getSnapshot = () => this.snapshot;
	subscribe = (listener) => {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	};
	setLocale(id) {
		if (!isLocaleId(id)) throw new Error(`locale "${id}" is not registered`);
		writeStoredLocale(id);
		if (this.snapshot.active !== id) this.publish(id, true);
	}
	register(ns, localeOrDicts, dict) {
		const pairs = typeof localeOrDicts === "string" ? [[localeOrDicts, dict]] : Object.entries(localeOrDicts);
		let locales = this.dicts.get(ns);
		if (locales === void 0) {
			locales = /* @__PURE__ */ new Map();
			this.dicts.set(ns, locales);
		}
		for (const [locale] of pairs) if (locales.has(locale)) throw new Error(`locale namespace "${ns}" already has locale "${locale}"`);
		for (const [locale, entries] of pairs) locales.set(locale, entries);
		this.publish(this.snapshot.active, false);
		return () => {
			const owner = this.dicts.get(ns);
			if (owner === void 0) return;
			let removed = false;
			for (const [locale, entries] of pairs) if (owner.get(locale) === entries) {
				owner.delete(locale);
				removed = true;
			}
			if (removed) this.publish(this.snapshot.active, false);
		};
	}
	bind(ns) {
		const current = this.bound.get(ns);
		if (current !== void 0) return current;
		const translate = (key, params) => {
			const template = this.lookup(ns, key) ?? (ns === "common" ? void 0 : this.lookup("common", key)) ?? key;
			if (params === void 0) return template;
			return template.replace(/\{(\w+)\}/g, (match, name) => name in params ? String(params[name]) : match);
		};
		this.bound.set(ns, translate);
		return translate;
	}
	lookup(ns, key) {
		const locales = this.dicts.get(ns);
		return locales?.get(this.snapshot.active)?.[key] ?? locales?.get(FALLBACK_LOCALE)?.[key];
	}
	publish(active, localeChanged) {
		this.snapshot = Object.freeze({
			active,
			locales: LOCALES,
			revision: this.snapshot.revision + 1
		});
		if (localeChanged) this.ctx.emit("locale/change", this.snapshot);
		for (const listener of [...this.listeners]) try {
			listener();
		} catch (error) {
			console.error("locale subscriber crashed:", error);
		}
	}
};
//#endregion
//#region src/client/translations.ts
/** Complete namespace catalog registered while the language plugin is active. */
const ZH_TW_TRANSLATIONS = {
	"common": {
		"ok": "確定",
		"cancel": "取消",
		"close": "關閉",
		"copy": "複製",
		"copied": "複製成功",
		"retry": "重試",
		"loading": "載入中…",
		"load.failed": "載入失敗",
		"submit": "送出",
		"submitting": "正在送出…",
		"next": "下一步",
		"previous": "上一步",
		"skip": "略過",
		"delete": "刪除",
		"edit": "編輯",
		"save": "儲存",
		"search": "搜尋",
		"more": "更多",
		"collapse": "收合",
		"expand": "展開",
		"back": "返回",
		"unknown": "未知",
		"none": "無",
		"truncated": "已截斷"
	},
	"settings.locale": { "language.title": "語言" },
	"settings.agentPreset": {
		"title": "Agent 預設",
		"description": "套用到你之後建立的工作階段。執行中的工作階段會保留開始時使用的預設。",
		"loading": "正在載入預設…",
		"error": "無法載入 Agent 預設。",
		"userTrust": "自訂",
		"seatHint": "即將開始的工作階段所使用的 Agent 預設",
		"headerHint": "此工作階段使用的 Agent 預設，開始時便已固定",
		"nav": "Agent 預設",
		"sectionIntro": "預設會決定單一工作階段的 agent 所執行的外掛程式組合，包括工具、提示詞與功能。複製既有預設再自行調整，或使用「建立者模式」讓 agent 為你建立草稿。",
		"builtIn": "內建",
		"setDefault": "設為預設值",
		"view": "檢視",
		"presetStandardName": "標準模式",
		"presetStandardDescription": "功能完整的 coding agent，支援編輯檔案、Shell、檔案與網頁搜尋、skill、規劃、目標、subagent 與工作流程。",
		"presetCodeName": "PTC 模式",
		"presetCodeDescription": "具備標準模式的所有功能，並透過 Code Mode SDK 提供工具，讓模型以單一 TypeScript 程式組合多步驟操作。",
		"presetMinimalName": "精簡模式",
		"presetMinimalDescription": "只提供持久化 bash 與 str_replace_editor 兩項工具的 coding agent。",
		"presetCordisName": "建立者模式",
		"presetCordisDescription": "用於建立自訂 Agent 預設；除了標準模式的所有功能，也提供執行階段檢查、外掛程式實驗與預設編寫指引。",
		"duplicate": "複製",
		"duplicateUnavailable": "此部署沒有可寫入的預設目錄",
		"delete": "刪除",
		"presetId": "識別碼",
		"presetIdPlaceholder": "my-agent",
		"displayName": "顯示名稱",
		"displayNamePlaceholder": "顯示在選擇器中；留空則使用識別碼",
		"inUse": "使用中",
		"builtInGroup": "內建",
		"customGroup": "自訂",
		"noDescription": "沒有說明。",
		"brokenBadge": "載入失敗",
		"brokenNoCopy": "無法複製載入失敗的預設",
		"copyOf": "複製來源",
		"composition": "組合（agent.cordis.yml）",
		"cancel": "取消",
		"close": "關閉",
		"retry": "重試",
		"copyTitle": "複製預設",
		"copyIntro": "完整預設會複製到這臺電腦。識別碼會成為目錄名稱，之後無法變更；其他內容可直接在該預設的檔案中編輯。",
		"create": "建立",
		"creating": "正在建立…",
		"creatorDraft": "使用「建立者模式」撰寫自訂預設草稿",
		"openLocation": "開啟資料夾",
		"showLocation": "顯示位置",
		"revealedPathLabel": "預設檔案：",
		"idRequired": "請輸入預設識別碼。",
		"idInvalid": "只能使用小寫英文字母、數字與連字號，且開頭須為英文字母或數字。",
		"idTaken": "已有預設使用此識別碼。",
		"deleteTitle": "要刪除此預設嗎？",
		"deleteDescription": "預設目錄將被刪除。已使用此預設執行的工作階段會繼續運作；新工作階段將無法選擇它。",
		"deleteConfirm": "刪除",
		"deleting": "正在刪除…"
	},
	"command": {
		"search.placeholder": "搜尋…",
		"search.aria": "篩選選項",
		"status.loading": "正在載入選項…",
		"status.applying": "正在套用…",
		"status.empty": "沒有選項",
		"overlay.aria": "/{command} 選項",
		"listbox.aria": "/{command} 相符項目",
		"notice.imagesUnsupported": "/{command} 不接受圖片附件，請先移除圖片"
	},
	"conversation": {
		"view.chat": "對話",
		"hint.plan": "描述你的工作以產生計畫",
		"hint.goal": "輸入目標，agent 會持續執行",
		"hint.goal.active": "目前有進行中的目標。可輸入 edit 編輯、pause 暫停、resume 繼續或 clear 清除",
		"placeholder.plan": "描述你的工作以產生計畫",
		"placeholder.default": "傳訊息給 agent",
		"placeholder.unavailable": "工作階段無法使用",
		"placeholder.parentOffline": "上層工作階段已離線，無法繼續傳送訊息；你仍可停止目前的執行",
		"placeholder.hero": "描述你想建立的內容",
		"placeholder.workspace": "選擇工作區以開始",
		"input.commands": "指令",
		"input.stop": "停止產生內容",
		"input.send": "傳送訊息",
		"placeholder.steerQueue": "Cmd/Ctrl+Enter 會將所有排隊訊息作為中途引導傳送",
		"input.accessMode": "存取模式，目前為：{name}",
		"image.dropTitle": "將圖片拖曳到這裡即可新增",
		"image.dropDesc": "最多 {count} 張，每張上限 {size}",
		"image.dropBlocked": "目前無法新增圖片",
		"image.pending": "待傳送圖片",
		"image.openOriginal": "檢視原始圖片",
		"image.openOriginalLabel": "{label}，點選即可檢視原始圖片",
		"image.remove": "移除圖片 {name}",
		"image.scrollLeft": "向左捲動圖片",
		"image.scrollRight": "向右捲動圖片",
		"image.original": "原始圖片",
		"image.label": "圖片",
		"image.loadFailed": "圖片載入失敗，點選即可重試",
		"image.loading": "正在載入圖片…",
		"image.preview": "原始圖片預覽",
		"image.closePreview": "關閉原始圖片預覽",
		"image.serviceUnavailable": "圖片讀取服務無法使用",
		"image.unsupportedType": "僅支援 PNG、JPG、WebP 與 GIF 圖片",
		"image.tooMany": "每則訊息最多可新增 {count} 張圖片",
		"image.fileTooLarge": "每張圖片必須小於 {size}",
		"image.totalTooLarge": "圖片總大小超過 {size}，請移除部分圖片後再試",
		"image.tooManyPixels": "圖片解析度過高，請壓縮後再試",
		"image.dimensionTooLarge": "圖片寬高不得超過 {size}px，請縮小後再試",
		"image.modelUnsupported": "目前模型不支援圖片，請切換至支援圖片的模型",
		"image.subagentUnsupported": "subagent 工作階段目前不支援圖片",
		"image.sendFailed": "圖片傳送失敗（{reason}），請重新新增圖片後再試",
		"context.aria": "已使用 {percent} 的上下文",
		"context.used": "已使用上下文",
		"context.system": "系統提示詞",
		"context.tools": "工具",
		"context.messages": "對話訊息",
		"stats.counts": "{turns} 個輪次 · {steps} 個步驟",
		"stats.llm": "LLM {duration}",
		"stats.toolCall": "工具呼叫 {duration}",
		"stats.ttftAverage": "第一個 token 平均 {duration}",
		"stats.tokensPerSecond": "{throughput} tok/s",
		"stats.cacheHit": "快取命中 {percent}%",
		"stats.tokens": "輸入 {input} tok · 輸出 {output} tok",
		"settings.enter.title": "忙碌時的 Enter 鍵行為",
		"settings.enter.description": "只在 agent 執行時生效；Cmd/Ctrl+Enter 會使用另一種行為",
		"settings.enter.queue": "排入佇列",
		"settings.enter.steer": "中途引導",
		"access.confirm.title": "要啟用 Full access 嗎？",
		"access.confirm.description": "啟用 Full access 後，agent 會減少確認步驟，並可直接執行更多操作，包括敏感操作、修改檔案或執行外部指令。只有在你信任目前工作時才建議使用。",
		"access.confirm.acknowledge": "我瞭解風險並要繼續",
		"access.confirm.cancel": "取消",
		"access.confirm.enable": "啟用 Full access",
		"hero.headline": "探索未知之境",
		"hero.preview": "預覽版",
		"hero.chooseWorkspace": "選擇工作區",
		"session.hierarchy": "工作階段階層",
		"details.title": "詳細資料",
		"details.close": "關閉詳細資料",
		"details.empty": "點選訊息串中的工具列即可檢視詳細資料",
		"details.notInWindow": "此呼叫不在目前的視窗內",
		"details.input": "輸入",
		"details.output": "輸出",
		"details.running": "執行中…",
		"todo.title": "待辦事項",
		"todo.progress.done": "{done} 個已完成",
		"todo.progress.active": "{active} 個進行中",
		"todo.progress.pending": "{pending} 個待處理",
		"todo.rowTitle": "更新待辦清單",
		"todo.completed": "{done}/{total} 個已完成",
		"chat.loadingHistory": "正在載入記錄…",
		"chat.loadError": "無法載入記錄：{message}（{code}）",
		"chat.loadOlder": "載入較早內容",
		"chat.toBottom": "回到底部",
		"fileOpen.title": "無法開啟檔案",
		"fileOpen.unknown": "無法開啟此檔案",
		"fileOpen.folderTitle": "無法開啟資料夾",
		"fileOpen.folderUnknown": "無法開啟此資料夾",
		"message.extraBlock": "額外內容區塊",
		"message.contextInjection": "上下文注入",
		"message.contextRecall": "跨工作階段回想",
		"message.referenceSummary": "參照的工作階段 · {labels}",
		"message.referenceSeparator": "、",
		"message.context.instructions.loaded": "已載入",
		"message.context.instructions.added": "已新增",
		"message.context.instructions.updated": "已更新",
		"message.context.instructions.removed": "已移除",
		"message.context.catalog.replaced": "替代目錄",
		"message.context.catalog.more": "…還有 {count} 筆",
		"message.context.snapshot.supersedes": "取代較早的快照",
		"message.context.relay.from": "來自工作階段 {session}",
		"message.context.recall.counts": "保留 {retained} 筆 · 略過 {omitted} 筆",
		"message.context.recall.truncated": "已截斷",
		"message.compaction": "上下文已壓縮",
		"message.compaction.running": "正在壓縮上下文…",
		"message.compaction.completed": "已壓縮 {items} 筆記錄（約 {tokens} 個 token）",
		"message.compaction.expand": "檢視壓縮摘要",
		"message.compaction.unavailable": "無法使用壓縮摘要",
		"message.unknownSurface": "未知的 surface 事件：{type}",
		"message.unknownBlock": "未知內容區塊",
		"message.stopped": "已停止",
		"message.branch": "建立新對話分支",
		"message.branchUnavailable": "只能從已完成輪次的最後一則訊息建立分支",
		"message.retry.active": "正在重試模型要求",
		"message.retry.cancelled": "已取消重試模型要求",
		"message.retry.started": "已重試模型要求",
		"message.retry.scheduled": "等待重試模型要求",
		"message.retry.status": "{label}（{retry}/{maximum}） · {seconds}s",
		"message.retry.delay": "重試延遲：",
		"message.retry.failure": "失敗原因：",
		"message.turnError": "此輪次執行失敗",
		"message.maxTokens": "已達輸出 token 上限",
		"message.maxTokens.hint": "回答已截斷，先前的輸出會保留在對話中。傳送「繼續」即可讓模型接續輸出。",
		"message.ranFor": "執行時間 {duration}",
		"message.ttft": "第一個 token {seconds}秒",
		"message.tokensPerSecond": "{tps} tok/s",
		"duration.seconds": "{seconds}秒",
		"duration.minutes": "{minutes}分{seconds}秒",
		"command.running": "執行中…",
		"command.failed": "指令執行失敗",
		"command.done": "已完成",
		"command.title": "指令",
		"command.imagesUnsupported": "/{command} 不接受圖片附件，請先移除圖片",
		"approval.waiting": "等待核准",
		"approval.detail.aria": "核准詳細資料",
		"approval.escalation": "工具 {toolName} 要求提高權限執行",
		"approval.reject": "拒絕",
		"approval.allowOnce": "允許一次",
		"ask.rowTitle": "提問",
		"ask.waiting": "等待回答",
		"ask.cancelled": "已取消",
		"ask.interrupted": "已中斷",
		"ask.answered": "{answered}/{total} 個已回答",
		"bash.running": "執行中",
		"bash.failed": "失敗",
		"bash.stopped": "已停止",
		"row.running": "執行中",
		"row.failed": "失敗",
		"row.stopped": "已停止",
		"queue.count": "{n} 則排隊訊息",
		"queue.edit": "編輯排隊訊息",
		"queue.edit.unsupported": "包含非文字內容，目前不支援編輯",
		"queue.save": "儲存排隊訊息",
		"queue.cancelEdit": "取消編輯",
		"queue.remove": "移除排隊訊息",
		"queue.steer": "作為中途引導傳送",
		"queue.steer.unavailable": "只能在 agent 執行時傳送中途引導",
		"queue.editFailed": "編輯失敗：此訊息可能已開始傳送。",
		"queue.removeFailed": "移除失敗：此訊息可能已開始傳送。",
		"queue.steerFailed": "無法傳送中途引導，請再試一次。",
		"terminal.signal": "訊號 {signal}",
		"terminal.exitCode": "結束代碼 {code}",
		"terminal.running": "執行中",
		"terminal.failed": "失敗",
		"terminal.done": "已完成",
		"terminal.noOutput": "沒有輸出",
		"terminal.collapseAria": "收合輸出",
		"terminal.expandAria": "展開其餘 {n} 行輸出",
		"terminal.expandRest": "…其餘 {n} 行",
		"json.truncated": "…已截斷，共 {total} 個字元",
		"clock.md": "{m}月{d}日",
		"clock.ymd": "{y}年{m}月{d}日"
	},
	"deliverables": {
		"produced.label": "產出",
		"produced.moreOne": "+ 1 個檔案",
		"produced.more": "+ {count} 個檔案",
		"produced.open": "開啟 {name}",
		"produced.showInFolder": "在資料夾中顯示"
	},
	"goal": {
		"phase.active": "進行中的目標",
		"phase.paused": "已暫停的目標",
		"phase.blocked": "受阻的目標",
		"objective.aria": "目標內容",
		"commandInput.aria": "指令輸入",
		"action.save": "儲存目標",
		"action.cancel": "取消編輯",
		"action.pause": "暫停目標",
		"action.resume": "繼續目標",
		"action.edit": "編輯目標",
		"action.clear": "清除目標"
	},
	"slash.menu": {
		"command": "指令",
		"skill": "技能",
		"subagent": "subagent",
		"loading": "正在載入…",
		"suggestions.aria": "觸發建議"
	},
	"job": {
		"count.live.one": "{count} 個背景工作執行中",
		"count.live.other": "{count} 個背景工作執行中",
		"count.idle.one": "{count} 個背景工作",
		"count.idle.other": "{count} 個背景工作",
		"list.aria": "背景工作",
		"status.running": "執行中",
		"status.stopping": "正在停止",
		"status.completed": "已完成",
		"status.killed": "已取消",
		"status.failed": "失敗",
		"duration.seconds": "{seconds}秒",
		"duration.minutes": "{minutes}分{seconds}秒",
		"duration.hours": "{hours}小時{minutes}分",
		"duration.title.live": "已執行 {duration}",
		"duration.title.done": "耗時 {duration}"
	},
	"feedback": {
		"action.like": "好回答",
		"action.likeActive": "取消評分",
		"action.dislike": "有問題的回答",
		"action.dislikeActive": "取消評分",
		"note.open": "補充說明",
		"note.dialog": "意見回饋",
		"note.placeholder": "這則回答哪裡好，或哪裡有問題？（選填）",
		"note.save": "儲存",
		"note.cancel": "取消",
		"note.aria": "意見回饋說明",
		"error.conflict": "這則意見回饋已在其他地方變更，已顯示最新狀態",
		"error.load": "無法載入意見回饋狀態",
		"error.generic": "無法儲存意見回饋"
	},
	"model": {
		"command.description": "選擇這個對話使用的模型",
		"option.loadError": "模型目錄載入失敗：{message}",
		"trigger.fallback": "選擇模型",
		"trigger.selectAria": "選擇模型",
		"trigger.aria": "選擇模型，目前為 {model}",
		"trigger.ariaEffort": "選擇模型，目前為 {model}，推理強度為 {effort}",
		"menu.aria": "模型與推理強度",
		"menu.model": "模型",
		"menu.effort": "推理強度",
		"effort.providerDefault": "預設",
		"status.loading": "正在更新模型清單…",
		"error.action": "模型操作失敗：{message}",
		"action.reload": "重新載入",
		"warning.groupLoad": "{name} 載入失敗：{message}",
		"empty.models": "沒有可用的模型。",
		"blocked.composer": "目前模型無法使用，請先選擇其他模型",
		"empty.efforts": "目前模型未提供推理強度選項。"
	},
	"settings.permission": {
		"title": "權限",
		"description": "選擇新對話的預設權限模式",
		"loading": "載入中",
		"unavailable": "無法使用",
		"confirm.title": "要啟用 Full access 嗎？",
		"confirm.description": "啟用 Full access 後，新對話會減少確認步驟，並可直接執行更多操作，包括敏感操作、修改檔案或執行外部指令。只有在你信任後續工作時才建議使用。",
		"confirm.acknowledge": "我瞭解風險並要繼續",
		"confirm.cancel": "取消",
		"confirm.enable": "啟用 Full access"
	},
	"permission.access": {
		"confirm.title": "要啟用 Full access 嗎？",
		"confirm.description": "啟用 Full access 後，agent 會減少確認步驟，並可直接執行更多操作，包括敏感操作、修改檔案或執行外部指令。只有在你信任目前工作時才建議使用。",
		"confirm.acknowledge": "我瞭解風險並要繼續",
		"confirm.cancel": "取消",
		"confirm.enable": "啟用 Full access"
	},
	"plan": {
		"chip.on.aria": "規劃模式已開啟，按下即可關閉",
		"chip.on.title": "規劃模式已開啟，點選即可關閉（/plan off）",
		"chip.off.aria": "規劃模式已關閉，按下即可開啟",
		"chip.off.title": "規劃模式已關閉，點選即可開啟（/plan）"
	},
	"reference": {
		"section.files": "檔案與資料夾",
		"section.sessions": "工作階段對話",
		"candidate.file": "檔案",
		"candidate.folder": "資料夾",
		"candidate.session": "工作階段",
		"candidate.noCwd": "（無工作目錄）"
	},
	"settings": {
		"trigger": "設定",
		"title": "設定",
		"close": "關閉",
		"openDocument": "開啟設定檔",
		"openDocument.error": "無法開啟設定檔",
		"general.nav": "一般設定"
	},
	"settings.models": {
		"nav": "模型",
		"title": "模型",
		"intro": "輸入各提供方的 API 金鑰，即可使用其模型。",
		"edit": "編輯",
		"editProvider": "編輯 {provider}",
		"remove": "刪除",
		"removeProvider": "刪除 {provider}",
		"deleteTitle": "要刪除 {provider} 嗎？",
		"deleteDescription": "刪除 {provider} 會移除其設定。它使用的憑證由其他位置管理，因此會保留。",
		"deleteDescriptionWithCredential": "刪除 {provider} 會移除其設定與已儲存的 API 金鑰。",
		"deleteConfirm": "刪除 {provider}",
		"deleting": "正在刪除 {provider}…",
		"add": "新增提供方",
		"provider": "提供方",
		"close": "關閉",
		"cancel": "取消",
		"apply": "套用",
		"applying": "正在套用…",
		"savedProvider": "已儲存 {provider}。",
		"credentialConfigured": "已設定 API 金鑰",
		"credentialMissing": "缺少 API 金鑰",
		"readOnly": "此部署的設定檔為唯讀。",
		"loadFailed": "無法載入提供方目錄",
		"conflict": "這張卡片開啟期間，其他地方已變更這些設定。請關閉後重新開啟，再編輯目前的值。",
		"retry": "重試",
		"keyInput": "API 金鑰",
		"keyPlaceholder": "輸入 API 金鑰",
		"keyPlaceholderNative": "輸入 API 金鑰，或留空以使用環境驗證",
		"keyStored": "已設定；輸入新值即可取代",
		"keyEnvLocked": "由啟動環境提供（唯讀）",
		"customized": "自訂設定",
		"baseUrl": "Base URL",
		"baseUrlDefault": "提供方預設值",
		"models": "模型清單",
		"modelsInherited": "使用適配器的預設模型",
		"modelsCustomized": "自訂模型清單",
		"resetModels": "還原預設模型",
		"model": "模型",
		"modelId": "模型 ID",
		"modelName": "顯示名稱",
		"modelNamePlaceholder": "留空時使用模型 ID",
		"contextWindow": "上下文視窗",
		"contextWindowPlaceholder": "使用提供方預設值",
		"maxTokens": "輸出 token 上限",
		"maxTokensPlaceholder": "使用提供方預設值",
		"modelAdvanced": "容量",
		"addModel": "新增模型",
		"removeModel": "刪除模型",
		"modelsEmpty": "模型選擇器不會顯示任何模型；仍可直接傳送未列出的 ID。",
		"keyBlank": "請輸入 API 金鑰，或留空以保留已儲存的金鑰。",
		"keyBlankNew": "請輸入 API 金鑰；如果此提供方使用其他驗證方式，也可以留空。",
		"keyIllegalCharacters": "此 API 金鑰格式無效，請檢查。",
		"modelIdRequired": "必須輸入模型 ID。",
		"modelIdDuplicate": "模型 ID 不得重複。",
		"modelNameInvalid": "顯示名稱不得為空白。",
		"modelContextInvalid": "上下文視窗必須是正數，例如 131072、256K 或 1M。",
		"modelMaxTokensInvalid": "輸出 token 上限必須是正數，例如 8192、64K 或 1M。",
		"advancedHint": "其他欄位位於 settings.yaml，請直接編輯對應區段。",
		"modelCapacityInvalid": "容量必須是數字，可以加上 K 或 M 後綴。",
		"modelDuplicate": "每個模型 ID 只能出現一次。",
		"modelContextWindow": "上下文視窗",
		"modelMaxTokens": "輸出 token 上限",
		"fetchModels": "取得可用模型",
		"fetching": "正在向提供方查詢…",
		"fetchNeedsBaseUrl": "請先輸入 Base URL，再取得模型。",
		"fetchEmpty": "提供方未列出任何模型，請手動新增。",
		"fetchTitle": "選擇要新增的模型",
		"fetchDescription": "以下是此提供方可用的模型，請選擇要新增的項目。",
		"fetchSelectAll": "全選",
		"fetchDeselectAll": "全部取消選取",
		"fetchAdopt": "新增選取項目",
		"customAdd": "新增自訂提供方",
		"customTitle": "自訂提供方",
		"customTag": "自訂",
		"customRoute": "提供方 ID",
		"customRouteHint": "以小寫英文字母開頭的識別碼，用來在要求中唯一識別此提供方，也會作為其憑證名稱。",
		"customRouteInvalid": "須以小寫英文字母開頭，之後可使用小寫英文字母、數字與連字號。",
		"customRouteTaken": "已有提供方使用此 ID。",
		"customDisplayName": "顯示名稱",
		"customApi": "API 通訊協定",
		"customApiUnset": "尚未選擇",
		"customNeedsBaseUrl": "自訂提供方必須設定 Base URL。",
		"customNeedsModels": "自訂提供方至少需要一個模型。",
		"create": "建立提供方",
		"creating": "正在建立…",
		"welcomeTitle": "內部測試聲明",
		"welcomeBody": "DeepSeek Harness 目前的 0.1 版本仍處於供 Harness 開發者測試的階段，還有許多地方需要持續改進與琢磨，我們期待收到開發者社群的意見回饋。DeepSeek Harness 的核心外掛程式與基礎 API 預計會在接下來一段時間快速迭代並持續演進。\n\n我們期待與全球開發者一起，在開源、開放、可重複使用且可組合的基礎設施上，共同探索智慧的上限。歡迎全球 Harness 開發者加入 DSH 外掛程式生態系。",
		"welcomeContinue": "繼續",
		"welcomeError": "無法儲存確認狀態，請再試一次。",
		"onboardingTitle": "新增 API 金鑰即可開始使用",
		"onboardingDescription": "設定 DeepSeek 官方提供方，開始建立你的內容。",
		"onboardingLater": "稍後設定",
		"onboardingSave": "儲存並繼續",
		"onboardingSaving": "儲存中…",
		"keyRequired": "請輸入 API 金鑰後再繼續。"
	},
	"settings.pluginInventory": {
		"tab": "外掛程式清單",
		"loading": "正在讀取外掛程式…",
		"error": "目前無法讀取外掛程式。",
		"retry": "重試",
		"search": "搜尋外掛程式",
		"catalog": "外掛程式清單",
		"empty": "目前沒有外掛程式。",
		"emptySearch": "沒有相符的外掛程式。",
		"enabledTag": "已啟用",
		"disabledTag": "已停用",
		"configuration": "設定狀態",
		"cordis": "Cordis 狀態",
		"unobserved": "未掛載",
		"pending": "等待相依項目",
		"loadingPhase": "載入中",
		"active": "已掛載",
		"failed": "掛載失敗",
		"unloading": "卸載中"
	},
	"settings.plugins": {
		"nav": "外掛程式",
		"title": "外掛程式",
		"intro": "設定並檢視此部署中已安裝的外掛程式。",
		"tabs": "外掛程式檢視",
		"configurableTab": "外掛程式設定",
		"empty": "此部署未提供任何外掛程式設定。",
		"overridden": "已覆寫",
		"reset": "重設為預設值",
		"readOnly": "此部署的設定為唯讀。",
		"expand": "顯示設定",
		"collapse": "隱藏設定",
		"save": "儲存",
		"saving": "儲存中…",
		"discard": "捨棄變更",
		"unsaved": "尚未儲存",
		"saveFailed": "此部署未接受這些值；內容已保留，請修正後再試。",
		"invalidNumber": "請輸入數字，或留空以使用預設值。",
		"bashTitle": "Shell",
		"bashDescription": "限制 agent 執行的每一個指令。",
		"bashTimeoutMs": "指令逾時（毫秒）",
		"bashTimeoutMsHint": "單一指令可執行的時間，超過後便會終止。",
		"bashMaxOutputBytes": "每個串流的輸出上限（位元組）",
		"bashMaxOutputBytesHint": "超出上限的輸出會寫入暫存檔，不會遺失。",
		"agentLoopTitle": "agent loop",
		"agentLoopDescription": "agent 分派工具呼叫的方式。",
		"agentLoopMaxParallel": "平行工具呼叫數",
		"agentLoopMaxParallelHint": "同一步驟內可同時執行的平行安全呼叫上限。",
		"webSearchTitle": "網頁搜尋",
		"webSearchDescription": "DeepSeek 搜尋提供方。",
		"webSearchApiKey": "API 金鑰",
		"webSearchApiKeyHint": "儲存在設定檔以外的位置。留空可保留目前的金鑰。",
		"webSearchApiKeySet": "已設定金鑰。",
		"webSearchApiKeyUnset": "尚未設定金鑰；設定前無法使用搜尋。",
		"webSearchBaseUrl": "端點",
		"webSearchBaseUrlHint": "留空可使用提供方的預設值。",
		"webSearchMaxUses": "每個要求的搜尋次數上限",
		"webSearchMaxUsesHint": "單一要求在必須作答前可搜尋的次數。"
	},
	"sidebar": {
		"session.new": "新對話",
		"session.new.label": "新增對話",
		"toggle.open": "開啟側邊欄",
		"toggle.collapse": "收合側邊欄"
	},
	"skill": {
		"row.running": "正在載入 skill",
		"row.failed": "skill 載入失敗",
		"row.stopped": "skill 載入已停止",
		"row.instructions": "說明",
		"menu.userOnly": "僅限使用者"
	},
	"subagent": {
		"diagnostic.corrupt": "工作階段記錄損毀",
		"diagnostic.unsupported": "不支援的 subagent 記錄版本",
		"diagnostic.unavailable": "暫時無法使用工作階段記錄",
		"duration.seconds": "{seconds}秒",
		"duration.minutes": "{minutes}分{seconds}秒",
		"duration.hours": "{hours}小時{minutes}分{seconds}秒",
		"duration.days": "{days}天",
		"duration.daysHours": "{days}天{hours}小時",
		"duration.months": "約 {months} 個月",
		"duration.monthsDays": "約 {months} 個月 {days} 天",
		"duration.years": "約 {years} 年",
		"duration.yearsMonths": "約 {years} 年 {months} 個月",
		"duration.exactDays": "{days}天{hours}小時{minutes}分{seconds}秒",
		"duration.exactTitle": "總活動時間：{duration}",
		"loading.label": "正在載入 subagent…",
		"loading.aria": "正在載入 subagent",
		"load.error": "無法載入 subagent",
		"retry": "重試",
		"mode.oneShot": "單次",
		"mode.continuable": "可繼續",
		"activity.running": "執行中",
		"activity.inactive": "目前未執行",
		"branch.collapse": "收合 {label} 的下層 subagent",
		"branch.expand": "展開 {label} 的下層 subagent",
		"count.total.one": "{count} 個 subagent",
		"count.total.other": "{count} 個 subagent",
		"count.running.one": "{count} 個 subagent 執行中",
		"count.running.other": "{count} 個 subagent 執行中",
		"tree.aria": "subagent 工作階段",
		"readonly.oneShot.title": "單次 subagent 記錄",
		"readonly.title": "此 subagent 目前為唯讀",
		"readonly.oneShot.body": "單次工作不接受後續訊息，你可以在這裡查看完整的執行記錄。",
		"readonly.body": "上層工作階段目前離線；重新開啟後即可繼續傳送訊息。"
	},
	"settings.theme": {
		"appearance.title": "外觀",
		"appearance.light": "淺色",
		"appearance.dark": "深色",
		"appearance.system": "跟隨系統"
	},
	"trajectory": {
		"view.trajectory": "軌跡",
		"toolbar.aria": "軌跡工具列",
		"toolbar.duration": "持續時間",
		"toolbar.useActualDuration": "使用實際持續時間",
		"toolbar.useEqualWidth": "使用等寬操作",
		"toolbar.actualTime": "實際時間",
		"toolbar.turns": "輪次",
		"toolbar.expandTurns": "展開輪次",
		"toolbar.collapseTurns": "收合輪次",
		"toolbar.calls": "呼叫",
		"toolbar.expandCalls": "展開呼叫",
		"toolbar.collapseCalls": "收合呼叫",
		"toolbar.search": "搜尋軌跡",
		"toolbar.searchPlaceholder": "搜尋"
	},
	"question": {
		"error.incomplete": "請先完成這個問題。",
		"error.unanswered": "請選擇一個選項或輸入自訂答案。",
		"nav.prev": "上一題",
		"nav.next": "下一題",
		"nav.minimize": "收合問題卡片",
		"nav.maximize": "展開問題卡片",
		"nav.cancel": "取消整組問題",
		"option.recommended": "建議",
		"custom.placeholder": "輸入你的答案",
		"action.skip": "略過這一題",
		"action.next": "下一題",
		"plan.header": "計畫審查",
		"plan.approve": "核准執行",
		"plan.decline": "拒絕",
		"plan.discuss": "前往對話討論"
	},
	"workflowRun": {
		"run.title": "{name}",
		"run.members.one": "{count} 個成員",
		"run.members.other": "{count} 個成員",
		"run.empty": "沒有啟動任何成員",
		"phase.unassigned": "未分階段",
		"phase.empty": "階段名稱空白",
		"statusCount.running": "執行中 {count}",
		"statusCount.completed": "已完成 {count}",
		"statusCount.failed": "失敗 {count}",
		"statusCount.cancelled": "已取消 {count}",
		"statusCount.interrupted": "已中斷 {count}",
		"member.empty": "成員名稱空白",
		"member.open": "開啟 {name}",
		"status.running": "執行中",
		"status.completed": "已完成",
		"status.failed": "失敗",
		"status.cancelled": "已取消",
		"status.interrupted": "已中斷"
	},
	"workspace": {
		"group.ungrouped": "未分組",
		"session.new": "新對話",
		"section.workspaces": "工作區",
		"section.sessions": "對話",
		"viewOptions.label": "檢視選項",
		"groupBy.label": "分組依據",
		"groupBy.workspace": "依工作區",
		"groupBy.flat": "單一清單",
		"orderBy.label": "排序依據",
		"orderBy.manual": "手動排序",
		"orderBy.updated": "最近更新",
		"sessions.expand": "再顯示 {n} 個對話",
		"sessions.collapse": "顯示較少",
		"empty.none": "目前沒有對話",
		"empty.noMatches": "沒有相符結果",
		"workspace.add": "新增工作區",
		"search.sessions.aria": "搜尋對話",
		"search.placeholder": "搜尋對話…",
		"search.clear": "清除搜尋",
		"search.results.aria": "搜尋結果",
		"search.pending": "正在搜尋對話記錄…",
		"search.unavailable": "目前無法搜尋內容，僅顯示名稱相符的項目。",
		"search.noMatches": "沒有相符的對話",
		"search.hasMore": "僅顯示前 {n} 筆結果，請縮小搜尋範圍。",
		"menu.addWorkspace": "新增工作區…",
		"picker.loading": "正在載入工作區…",
		"conflict.named": "已有名為「{name}」的工作區。",
		"folderError.title": "無法開啟資料夾",
		"folderError.retry": "重新選擇",
		"rename": "重新命名",
		"rename.workspace.title": "重新命名工作區",
		"rename.session.title": "重新命名對話",
		"field.workspaceName": "工作區名稱",
		"field.sessionName": "對話名稱",
		"delete.workspace": "刪除工作區",
		"delete.desc": "這會將「{name}」從工作區清單中移除。資料夾與對話記錄會保留，其對話將顯示在「未分組」中。",
		"delete.pending": "正在刪除工作區…",
		"menu.fork": "建立對話分支",
		"menu.archiveSession": "封存對話",
		"sessions.count.one": "{n} 個對話",
		"sessions.count.other": "{n} 個對話",
		"actions.workspace.aria": "工作區「{name}」的操作",
		"actions.session.aria": "對話「{name}」的操作",
		"actions.newSession.aria": "在「{name}」中新增對話",
		"status.running": "執行中",
		"status.subagentsRunning.one": "{n} 個 subagent 執行中",
		"status.subagentsRunning.other": "{n} 個 subagent 執行中",
		"status.idle": "閒置",
		"status.waitingApproval": "等待核准",
		"status.planReview": "計畫待審",
		"status.waitingAnswer": "等待回答",
		"status.completed": "已完成",
		"hover.created": "建立於 {time}",
		"hover.copied": "已複製",
		"date.ymd": "{y}年{m}月{d}日",
		"time.now": "剛剛",
		"time.minutes": "{n}分鐘",
		"time.hours": "{n}小時",
		"time.days": "{n}天",
		"time.months": "{n}個月",
		"time.years": "{n}年",
		"time.ago": "{t}前"
	},
	"cordis": {
		"row.defineTitle": "註冊 Cordis 外掛程式",
		"row.runTitle": "執行 Cordis 外掛程式",
		"row.updateTitle": "更新 Cordis 外掛程式",
		"row.stopTitle": "停止 Cordis 外掛程式",
		"row.removeTitle": "移除 Cordis 外掛程式",
		"purpose.missing": "（未填寫用途）",
		"status.idle": "準備啟用",
		"status.awaitingApproval": "等待核准",
		"status.failed": "執行失敗",
		"status.clientPending": "Client 等待啟用",
		"status.running": "執行中",
		"status.removed": "已移除",
		"status.superseded": "已有較新的執行項目",
		"run.removed": "此套件已不存在",
		"run.superseded": "下方已有較新的執行卡片",
		"panel.hint": "執行控制位於左下角「設定」上方的 Cordis 面板",
		"panel.plugins.aria": "Cordis 外掛程式",
		"panel.approvals.aria": "Cordis 核准項目",
		"panel.trigger": "Cordis 外掛程式",
		"panel.runningCount": "{count} 個執行中",
		"panel.title": "Cordis 外掛程式",
		"panel.empty": "尚未定義任何外掛程式",
		"panel.loading": "正在讀取…",
		"panel.readFailed": "無法讀取外掛程式清單：{message}",
		"panel.group.current": "目前工作階段",
		"panel.group.others": "其他工作階段",
		"panel.version": "版本",
		"panel.current": "目前：{packageId}",
		"panel.next": "下一個：{packageId}",
		"action.approve": "允許",
		"action.approveOnce": "僅允許此版本",
		"action.approvePlugin": "允許此外掛程式的後續版本",
		"action.decline": "拒絕",
		"action.run": "執行",
		"action.stop": "停止",
		"action.remove": "移除",
		"action.retry": "重試",
		"action.rollback": "復原",
		"render.failedAbdicated": "{slot} 呈現失敗，已還原預設介面：",
		"render.failedHeld": "{slot} 呈現失敗：",
		"a11y.defining": "正在定義外掛程式",
		"a11y.failed": "定義失敗",
		"a11y.stopped": "定義已中斷",
		"body.source": "外掛程式原始碼",
		"body.hostCode": "Host",
		"body.clientCode": "Client",
		"body.output": "結果",
		"body.copy": "複製",
		"body.copied": "已複製"
	},
	"session-log-download": {
		"dialog.preparingTitle": "正在匯出工作階段",
		"dialog.preparingDescription": "正在準備包含目前工作階段、子工作階段與附件的 ZIP 檔案。",
		"dialog.successTitle": "工作階段匯出內容已開始下載",
		"dialog.successDescription": "瀏覽器正在下載工作階段 ZIP 檔案。",
		"dialog.errorTitle": "無法匯出工作階段",
		"dialog.close": "關閉",
		"dialog.commandFailed": "無法開始匯出工作階段。"
	},
	"directory-browser": {
		"browser.title": "選擇工作區資料夾",
		"browser.home": "主目錄",
		"browser.newFolder": "新增資料夾",
		"browser.folderName": "資料夾名稱",
		"browser.createIn": "在「{name}」中新增資料夾",
		"browser.untitledFolder": "未命名資料夾",
		"browser.create": "建立",
		"browser.cancel": "取消",
		"browser.open": "開啟",
		"browser.editPath": "編輯路徑",
		"browser.loading": "載入中…",
		"browser.truncated": "資料夾太多，僅顯示前段項目。",
		"browser.showHidden": "顯示隱藏檔案"
	}
};
//#endregion
//#region src/client/index.tsx
/** 臺灣繁體中文替換式 locale 瀏覽器外掛。 */
const inject = ["slots"];
function apply(ctx) {
	const locale = new LocaleRuntime(ctx);
	for (const [namespace, dictionaries] of Object.entries(BASE_TRANSLATIONS)) locale.register(namespace, dictionaries);
	for (const [namespace, dictionary] of Object.entries(ZH_TW_TRANSLATIONS)) locale.register(namespace, "zh-TW", dictionary);
	ctx.provide("locale", locale);
	ctx.slots.installLocale(locale);
	ctx.on("locale/change", syncDocumentLanguage);
	syncDocumentLanguage(locale.getSnapshot());
	const injected = {
		getSnapshot: locale.getSnapshot,
		subscribe: locale.subscribe,
		setLocale: (id) => {
			locale.setLocale(id);
		}
	};
	ctx.slots.inject("settings.general.item", () => ctx.slots.register({
		name: "settings.general.item",
		id: "language",
		order: 0,
		locale: "settings.locale",
		inject: () => injected
	}, LanguageRow));
}
//#endregion
exports.LocaleRuntime = LocaleRuntime;
exports.apply = apply;
exports.inject = inject;

    return module.exports;
  }
});
