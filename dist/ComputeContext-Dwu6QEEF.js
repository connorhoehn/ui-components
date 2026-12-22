import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { S as r, b as i, ht as a, s as o, t as s } from "./Icons-DlKPtH0n.js";
import { t as c } from "./SearchInput-1acRYODq.js";
import { t as l } from "./DropdownMenu-DIfbQBJz.js";
import { t as u } from "./Link-Ck34hHmc.js";
import { t as d } from "./StatusDot-Bewx0y-8.js";
import { t as f } from "./InlineAlert-B5_UBjJE.js";
import { t as p } from "./LogStream-D9wW0f7_.js";
import { t as m } from "./RisingParticles-DwZukVgb.js";
import { i as h, r as g } from "./useComputeProjects-ZSazDRet.js";
import { a as _, s as v } from "./PaneStatusLine-BBCWpzyK.js";
import { createContext as y, forwardRef as b, useCallback as x, useContext as S, useEffect as C, useImperativeHandle as w, useLayoutEffect as T, useMemo as E, useRef as D, useState as O } from "react";
import { Fragment as k, jsx as A, jsxs as j } from "react/jsx-runtime";
import { Terminal as M } from "@xterm/xterm";
import { FitAddon as ee } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
//#region src/components/compute/lib/computeClient.ts
async function N(e) {
	let t = `HTTP ${e.status}`;
	try {
		let n = await e.json();
		t = n.error ?? n.message ?? t;
	} catch {}
	return Error(t);
}
function P(e = {}) {
	let { baseUrl: t = "/api/devbox", headers: n = {}, credentials: r = "include", fetchImpl: i } = e, a = (e, t) => (i ?? globalThis.fetch)(e, t), o = async (e, i) => {
		let o = await a(`${t}${e}`, {
			credentials: r,
			...i,
			headers: {
				...n,
				...i?.body ? { "Content-Type": "application/json" } : {},
				...i?.headers
			}
		});
		if (!o.ok) throw await N(o);
		return await o.json();
	}, s = async (e, i) => {
		let o = await a(`${t}${e}`, {
			credentials: r,
			...i,
			headers: {
				...n,
				...i.body ? { "Content-Type": "application/json" } : {},
				...i.headers
			}
		});
		if (!o.ok) throw await N(o);
	}, c = async (e, i, o, s) => {
		let c = await a(`${t}${e}`, {
			method: "POST",
			credentials: r,
			headers: {
				"Content-Type": "application/json",
				Accept: "text/event-stream",
				...n
			},
			body: JSON.stringify(i),
			...s ? { signal: s } : {}
		});
		if (!c.ok) throw await N(c);
		if (!c.body) throw Error("empty response body");
		let l = c.body.getReader(), u = new TextDecoder(), d = "";
		for (;;) {
			let { done: e, value: t } = await l.read();
			if (e) break;
			d += u.decode(t, { stream: !0 });
			let n = d.split("\n\n");
			d = n.pop() ?? "";
			for (let e of n) {
				let t = e.trim();
				if (t.startsWith("data:")) try {
					o(JSON.parse(t.slice(5).trim()));
				} catch {}
			}
		}
	};
	return {
		getStatus: (e) => o("/status", e ? { signal: e } : {}),
		listComputers: async (e) => {
			let { boxes: t } = await o("/boxes", e ? { signal: e } : {});
			return t;
		},
		createComputer: (e) => o("/boxes", {
			method: "POST",
			body: JSON.stringify(e ?? {})
		}),
		listProjects: async (e) => {
			let t = await o("/projects", e ? { signal: e } : {});
			return Array.isArray(t) ? t : t.projects;
		},
		adoptComputer: (e) => s("/boxes", {
			method: "POST",
			body: JSON.stringify(e)
		}),
		renameComputer: (e, t) => s(`/boxes/${encodeURIComponent(e)}`, {
			method: "PATCH",
			body: JSON.stringify({ label: t })
		}),
		removeComputer: (e) => s(`/boxes/${encodeURIComponent(e)}`, { method: "DELETE" }),
		stopSession: (e) => s(`/${encodeURIComponent(e)}`, { method: "DELETE" }),
		runTask: (e, t, n, r) => c(`/${encodeURIComponent(e)}/task`, t, n, r),
		runCommand: (e, t, n, r) => c(`/${encodeURIComponent(e)}/command`, t, n, r),
		getShellUrl: (e, t) => o(`/${encodeURIComponent(e)}/shell-url`, {
			method: "POST",
			body: JSON.stringify(t ? { shellId: t } : {})
		}),
		tail: (e) => ({
			url: `${t}/boxes/${encodeURIComponent(e)}/tail`,
			withCredentials: r === "include",
			headers: n
		})
	};
}
//#endregion
//#region src/components/compute/lib/storage.ts
var F = "ui-components.computeDock.v1", I = "ui-components.computeFleet.v1", L = "ui-components.computerLab.v1", R = [
	F,
	I,
	L
];
function z() {
	for (let e of R) try {
		globalThis.localStorage?.removeItem(e);
	} catch {}
}
//#endregion
//#region src/components/compute/hooks/useComputeFleet.ts
function B() {
	try {
		let e = globalThis.localStorage?.getItem(I);
		return e ? JSON.parse(e) : [];
	} catch {
		return [];
	}
}
function V(e) {
	try {
		globalThis.localStorage?.setItem(I, JSON.stringify(e));
	} catch {}
}
function H({ client: e, pollIntervalMs: t = 5e3, computers: n, fixtures: r, enabled: i = !0, readopt: a = !0 }) {
	let [o, s] = O(() => n ?? (B().length > 0 ? B() : r ?? [])), [c, l] = O(n ? "provided" : B().length > 0 ? "remote" : r?.length ? "fixture" : "remote"), [u, d] = O(!n), [f, p] = O(null), m = D(0), h = D(!1), g = x(async () => {
		if (n || !i) return;
		let t = ++m.current, r = () => m.current === t;
		try {
			let t = await e.listComputers();
			if (a && t.length === 0) {
				let n = B();
				n.length > 0 && (await Promise.all(n.map((t) => e.adoptComputer({
					sessionId: t.sessionId,
					label: t.label,
					createdAt: t.createdAt
				}).catch(() => {}))), t = await e.listComputers());
			}
			if (!r()) return;
			s(t), l("remote"), p(null), V(t);
		} catch (e) {
			r() && p(e instanceof Error ? e.message : "Failed to list computers");
		} finally {
			r() && (h.current = !0, d(!1));
		}
	}, [
		e,
		n,
		a,
		i
	]);
	return C(() => {
		if (n) {
			s(n), l("provided"), d(!1);
			return;
		}
		if (!i) {
			d(!1);
			return;
		}
		if (g(), t <= 0) return;
		let e = setInterval(() => void g(), t);
		return () => {
			clearInterval(e), m.current += 1;
		};
	}, [
		g,
		t,
		n,
		i
	]), {
		computers: o,
		source: c,
		isLoading: u,
		error: f,
		refresh: g,
		create: x(async (t) => {
			let n = await e.createComputer(t);
			return V([...B().filter((e) => e.id !== n.id), n]), await g(), n;
		}, [e, g]),
		rename: x(async (t, n) => {
			await e.renameComputer(t, n), await g();
		}, [e, g]),
		remove: x(async (t) => {
			await e.removeComputer(t), V(B().filter((e) => e.id !== t)), await g();
		}, [e, g]),
		stop: x(async (t) => {
			await e.stopSession(t), await g();
		}, [e, g])
	};
}
//#endregion
//#region src/components/compute/lib/dockStore.ts
var U = "output:", W = 8, G = {
	x: 120,
	y: 120,
	width: 860,
	height: 480,
	dockHeight: 360
};
function te() {
	let e = {
		mode: "hidden",
		shells: [],
		activeId: null,
		geometry: G
	};
	try {
		let t = globalThis.localStorage?.getItem(F);
		if (!t) return e;
		let n = JSON.parse(t);
		return {
			mode: "hidden",
			shells: (Array.isArray(n.shells) ? n.shells : []).filter((e) => !!e && typeof e.sessionId == "string" && e.kind !== "output").map((e) => ({
				...e,
				status: "connecting",
				unread: !1
			})).slice(0, 8),
			activeId: n.activeId ?? null,
			geometry: {
				...G,
				...n.geometry ?? {}
			}
		};
	} catch {
		return e;
	}
}
var K = te(), q = /* @__PURE__ */ new Set();
function ne() {
	try {
		globalThis.localStorage?.setItem(F, JSON.stringify({
			shells: K.shells.filter((e) => e.kind !== "output"),
			activeId: K.activeId,
			geometry: K.geometry
		}));
	} catch {}
	for (let e of q) e();
}
function J(e) {
	K = {
		...K,
		...e
	}, ne();
}
function re(e) {
	return q.add(e), () => {
		q.delete(e);
	};
}
function ie() {
	return K;
}
function ae(e) {
	let t = new Set(e), n = K.shells.filter((e) => e.kind === "output" || t.has(e.sessionId));
	n.length !== K.shells.length && J({
		shells: n,
		activeId: n.some((e) => e.id === K.activeId) ? K.activeId : n[n.length - 1]?.id ?? null,
		mode: n.length === 0 ? "hidden" : K.mode
	});
}
function oe(e) {
	let t = K.shells.find((t) => t.kind !== "output" && t.sessionId === e.sessionId);
	if (t) return J({
		activeId: t.id,
		mode: K.mode === "hidden" ? "docked" : K.mode,
		...e.cwd && e.cwd !== t.cwd ? { shells: K.shells.map((n) => n.kind !== "output" && n.id === t.id ? {
			...n,
			cwd: e.cwd
		} : n) } : {}
	}), {
		ok: !0,
		id: t.id
	};
	if (K.shells.length >= 8) return J({ mode: K.mode === "hidden" ? "docked" : K.mode }), {
		ok: !1,
		reason: "at-capacity"
	};
	let n = {
		id: `dock-${e.id}-${Date.now().toString(36)}`,
		sessionId: e.sessionId,
		label: e.label,
		...e.cwd ? { cwd: e.cwd } : {},
		status: "connecting",
		unread: !1
	};
	return J({
		shells: [...K.shells, n],
		activeId: n.id,
		mode: K.mode === "hidden" ? "docked" : K.mode
	}), {
		ok: !0,
		id: n.id
	};
}
function se(e) {
	let t = e.id.startsWith("output:") ? e.id : `${U}${e.id}`, n = {
		command: e.command,
		lines: e.lines,
		running: e.running ?? !1,
		...e.exitCode === void 0 ? {} : { exitCode: e.exitCode },
		...e.onOpenShell ? { onOpenShell: e.onOpenShell } : {}
	}, r = K.mode === "hidden" ? "docked" : K.mode, i = K.shells.find((e) => e.kind === "output" && e.id === t);
	if (i) return J({
		activeId: i.id,
		mode: r,
		shells: K.shells.map((t) => t.kind === "output" && t.id === i.id ? {
			...t,
			label: e.label,
			output: n,
			status: n.running ? "busy" : "ready",
			unread: !1
		} : t)
	}), {
		ok: !0,
		id: i.id
	};
	if (K.shells.length >= 8) return J({ mode: r }), {
		ok: !1,
		reason: "at-capacity"
	};
	let a = {
		id: t,
		kind: "output",
		output: n,
		sessionId: "",
		label: e.label,
		status: n.running ? "busy" : "ready",
		unread: !1
	};
	return J({
		shells: [...K.shells, a],
		activeId: a.id,
		mode: r
	}), {
		ok: !0,
		id: a.id
	};
}
function ce(e) {
	let t = K.shells.filter((t) => t.id !== e);
	J({
		shells: t,
		activeId: K.activeId === e ? t[t.length - 1]?.id ?? null : K.activeId,
		mode: t.length === 0 ? "hidden" : K.mode
	});
}
function le(e) {
	J({
		activeId: e,
		shells: K.shells.map((t) => t.id === e ? {
			...t,
			unread: !1
		} : t)
	});
}
function ue(e, t, n = !1) {
	let r = !1, i = K.shells.map((i) => {
		if (i.kind === "output" || i.id !== e) return i;
		let a = n && K.activeId !== e ? !0 : i.unread;
		return i.status === t && i.unread === a ? i : (r = !0, {
			...i,
			status: t,
			unread: a
		});
	});
	r && J({ shells: i });
}
function de(e) {
	if (K.shells.length < 2) return;
	let t = K.shells.findIndex((e) => e.id === K.activeId), n = K.shells[(t + e + K.shells.length) % K.shells.length];
	n && le(n.id);
}
function fe(e) {
	let t = K.shells[e];
	t && le(t.id);
}
function pe(e) {
	J({ mode: e });
}
function me(e) {
	J({ mode: e ? K.mode === "hidden" ? "docked" : K.mode : "hidden" });
}
function he() {
	J({ mode: K.mode === "floating" ? "docked" : "floating" });
}
function ge() {
	let e = [
		"docked",
		"grid",
		"stack",
		"floating"
	];
	J({ mode: e[(e.indexOf(K.mode) + 1) % e.length] ?? "docked" });
}
function _e(e) {
	return e === "grid" || e === "stack";
}
function ve(e) {
	J({ geometry: {
		...K.geometry,
		...e
	} });
}
//#endregion
//#region src/components/compute/fixtures/computeFixture.ts
var Y = (e) => `demo-session-${e}-0000000000000000`.slice(0, 40), ye = [
	{
		id: "demo-1",
		label: "demo-alpha",
		sessionId: Y("alpha"),
		createdAt: "2026-08-26T14:02:00.000Z",
		status: "running",
		projectId: "proj-auth",
		project: "Auth migration",
		spendUsd: 12.4,
		tokensUsed: 41e3,
		currentTask: "Scaffold the FastAPI service and commit it",
		lastActivityAt: "2026-08-26T14:31:00.000Z",
		stopsInMs: 246e4
	},
	{
		id: "demo-2",
		label: "demo-bravo",
		sessionId: Y("bravo"),
		createdAt: "2026-08-26T13:10:00.000Z",
		status: "waiting",
		projectId: "proj-auth",
		project: "Auth migration",
		spendUsd: 4.1,
		tokensUsed: 12800,
		currentTask: "Which migration tool should this use?",
		lastActivityAt: "2026-08-26T14:20:00.000Z",
		stopsInMs: 24e4,
		lastResult: {
			subtype: "success",
			turns: 11,
			durationMs: 214e3,
			costUsd: .0431
		}
	},
	{
		id: "demo-3",
		label: "demo-charlie",
		sessionId: Y("charlie"),
		createdAt: "2026-08-26T09:44:00.000Z",
		status: "idle",
		projectId: "proj-search",
		project: "Search relevance",
		spendUsd: 61.2,
		tokensUsed: 902e3,
		lastActivityAt: "2026-08-26T12:02:00.000Z",
		stopsInMs: 312e4,
		lastResult: {
			subtype: "success",
			turns: 4,
			durationMs: 61e3,
			costUsd: .0072
		}
	},
	{
		id: "demo-4",
		label: "demo-delta",
		sessionId: Y("delta"),
		createdAt: "2026-08-25T18:20:00.000Z",
		status: "stopped"
	}
], be = {
	deployed: !0,
	runtimeName: "demo-devbox",
	runtimeArn: null,
	commandAllowlist: [
		"ls",
		"cat",
		"git",
		"find",
		"grep"
	],
	fullExecEnabled: !0,
	perTaskModel: !0,
	defaultModel: "us.anthropic.claude-haiku-4-5-20251001-v1:0",
	allowedModels: [
		"us.anthropic.claude-haiku-4-5-20251001-v1:0",
		"us.anthropic.claude-sonnet-5",
		"us.anthropic.claude-opus-4-8"
	]
}, xe = [
	{
		id: "us.anthropic.claude-haiku-4-5-20251001-v1:0",
		label: "Haiku",
		hint: "default · cheapest · fine for most tasks"
	},
	{
		id: "us.anthropic.claude-sonnet-5",
		label: "Sonnet",
		hint: "harder multi-step work"
	},
	{
		id: "us.anthropic.claude-opus-4-8",
		label: "Opus",
		hint: "the expensive one — reach for it deliberately"
	}
], Se = [{
	id: "demo-machine-1",
	label: "demo-macbook",
	status: "connected",
	platform: "darwin/arm64",
	sessions: [{
		id: Y("local-a"),
		harness: "claude-code",
		projectId: "proj-auth",
		projectName: "Auth migration",
		branch: "feat/oidc-callback",
		worktree: "~/dev/auth/.claude/worktrees/oidc-callback",
		intent: "wire the OIDC callback to the session mint",
		modelProvider: "bedrock",
		model: "us.anthropic.claude-sonnet-5",
		contextUsed: .42,
		memory: {
			mode: "synced",
			pullCursorAgeS: 12
		}
	}, {
		id: Y("local-b"),
		harness: "claude-code",
		projectId: "proj-search",
		projectName: "Search relevance",
		branch: "main",
		intent: "nightly re-embedding batch over the corpus",
		modelProvider: "ollama",
		model: "qwen2.5-coder:14b",
		contextUsed: .87,
		memory: {
			mode: "pending",
			pendingOps: 14
		}
	}]
}, {
	id: "demo-machine-2",
	label: "demo-workstation",
	status: "stale",
	platform: "linux/x86_64",
	sessions: [{
		id: Y("local-c"),
		harness: "claude-code",
		projectName: "Platform upkeep",
		branch: "main",
		intent: "consolidation pass over duplicate findings",
		modelProvider: "ollama",
		model: "qwen2.5-coder:32b",
		memory: {
			mode: "offline",
			pendingOps: 203
		}
	}]
}], Ce = {
	truncated: !1,
	git: [
		"a1b2c3d scaffold service",
		"e4f5a6b add tests",
		" M src/main.py"
	],
	tree: [
		{
			name: "src",
			path: "src",
			kind: "dir",
			children: [{
				name: "main.py",
				path: "src/main.py",
				kind: "file",
				children: []
			}, {
				name: "models.py",
				path: "src/models.py",
				kind: "file",
				children: []
			}]
		},
		{
			name: "tests",
			path: "tests",
			kind: "dir",
			children: [{
				name: "test_main.py",
				path: "tests/test_main.py",
				kind: "file",
				children: []
			}]
		},
		{
			name: ".git",
			path: ".git",
			kind: "dir",
			pruned: !0,
			children: []
		},
		{
			name: "node_modules",
			path: "node_modules",
			kind: "dir",
			pruned: !0,
			children: []
		},
		{
			name: "README.md",
			path: "README.md",
			kind: "file",
			children: []
		},
		{
			name: "pyproject.toml",
			path: "pyproject.toml",
			kind: "file",
			children: []
		}
	]
}, we = /* @__PURE__ */ new Set([
	"pending",
	"in_progress",
	"completed"
]);
function Te(e) {
	let t = e.todos;
	if (!Array.isArray(t)) return null;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") continue;
		let t = e, r = typeof t.content == "string" ? t.content.trim() : "";
		if (!r) continue;
		let i = we.has(t.status) ? t.status : "pending", a = typeof t.activeForm == "string" && t.activeForm.trim() ? t.activeForm.trim() : void 0;
		n.push({
			content: r,
			status: i,
			...a ? { activeForm: a } : {}
		});
	}
	return n;
}
function Ee(e, t) {
	if (e === "TodoWrite") {
		let n = Te(t);
		if (n) return {
			kind: "tool",
			tool: e,
			text: `plan · ${n.filter((e) => e.status === "completed").length} of ${n.length} done`,
			plan: n
		};
	}
	return {
		kind: "tool",
		tool: e,
		text: ke(e, t)
	};
}
var X = (e) => typeof e == "string" && e.trim() ? e.trim() : void 0;
function De(e) {
	let t = {
		gate: X(e.gate) ?? "budget",
		error: X(e.error) ?? "the dispatch was refused",
		...X(e.confirmFlag) ? { confirmFlag: X(e.confirmFlag) } : {},
		...X(e.workItemId) ? { workItemId: X(e.workItemId) } : {},
		...X(e.workItemTitle) ? { workItemTitle: X(e.workItemTitle) } : {}
	}, n = [`Held at the ${t.gate} gate`, t.error];
	return t.confirmFlag && n.push(`needs ${t.confirmFlag}`), {
		kind: "gate",
		text: n.join(" · "),
		gate: t
	};
}
function Oe(e) {
	let t = typeof e.prNumber == "number" && Number.isFinite(e.prNumber) ? e.prNumber : void 0, n = {
		title: X(e.title) ?? "Change captured",
		...X(e.workItemId) ? { workItemId: X(e.workItemId) } : {},
		...X(e.branch) ? { branch: X(e.branch) } : {},
		...X(e.commitSha) ? { commitSha: X(e.commitSha) } : {},
		...X(e.prUrl) ? { prUrl: X(e.prUrl) } : {},
		...t === void 0 ? {} : { prNumber: t },
		...X(e.captureId) ? { captureId: X(e.captureId) } : {}
	}, r = ["Change posted for review", n.title];
	return n.commitSha && r.push(n.commitSha.slice(0, 7)), n.prNumber === void 0 ? n.prUrl && r.push(n.prUrl) : r.push(`PR #${n.prNumber}`), {
		kind: "delivery",
		text: r.join(" · "),
		delivery: n
	};
}
function ke(e, t) {
	let n = (...e) => {
		for (let n of e) {
			let e = t[n];
			if (typeof e == "string" && e.length > 0) return e;
		}
		return null;
	}, r = (n("file_path", "path", "notebook_path", "command", "pattern", "url", "query", "prompt") ?? n("description") ?? "").replace(/\s+/g, " ").trim();
	return r ? r.length > 96 ? `${r.slice(0, 95)}…` : r : e;
}
function Ae({ client: e, maxSteps: t = 400, onEvent: n }) {
	let [r, i] = O([]), [a, o] = O(!1), [s, c] = O(0), [l, u] = O(null), [d, f] = O(null), p = D(null), m = D(n);
	m.current = n;
	let h = x((e) => {
		i((n) => {
			let r = [...n, {
				...e,
				at: Date.now()
			}];
			return r.length > t ? r.slice(r.length - t) : r;
		});
	}, [t]), g = x(() => {
		i([]), u(null), f(null), c(0);
	}, []), _ = x(() => {
		p.current?.abort(), p.current = null, o(!1);
	}, []);
	return {
		steps: r,
		isRunning: a,
		toolCount: s,
		result: l,
		error: d,
		run: x(async (t, n) => {
			if (p.current) return;
			let r = new AbortController();
			p.current = r, o(!0), f(null), u(null), c(0), h({
				kind: "meta",
				text: n.prompt
			});
			let i = null;
			try {
				await e.runTask(t, n, (e) => {
					m.current?.(e);
					let t = e.type;
					if (t === "assistant") {
						let t = e.message?.content ?? [];
						for (let e of t) if (e.type === "tool_use") {
							let t = String(e.name ?? "tool");
							h(Ee(t, e.input ?? {})), c((e) => e + 1);
						} else if (e.type === "text") {
							let t = String(e.text ?? "").trim();
							t && h({
								kind: "text",
								text: t
							});
						}
						return;
					}
					if (t === "devbox_start") {
						let t = e.model;
						typeof t == "string" && t && h({
							kind: "meta",
							text: `model: ${t}`
						});
						return;
					}
					if (t === "devbox_raw") {
						let t = String(e.text ?? "").trim();
						t && h({
							kind: "text",
							text: t
						});
						return;
					}
					if (t === "devbox_error") {
						let t = String(e.error ?? "the box reported an error");
						i = t, h({
							kind: "error",
							text: t
						});
						return;
					}
					if (t === "devbox_end") {
						let t = e.timed_out === !0, n = Number(e.exit_code ?? 0), r = String(e.stderr ?? "").trim();
						t ? (i = "timed out — the container killed the run", h({
							kind: "error",
							text: i
						})) : n !== 0 && (i = `exited ${n}`, h({
							kind: "error",
							text: i
						})), r && (t || n !== 0) && h({
							kind: "text",
							text: r
						});
						return;
					}
					if (t === "result") {
						let t = {
							subtype: String(e.subtype ?? "success"),
							turns: Number(e.num_turns ?? 0),
							durationMs: Number(e.duration_ms ?? 0),
							costUsd: Number(e.total_cost_usd ?? 0)
						};
						u(t);
						let n = typeof e.result == "string" ? e.result.trim() : "";
						h({
							kind: "result",
							text: `${t.turns} turns · ${(t.durationMs / 1e3).toFixed(0)}s · $${t.costUsd.toFixed(4)}`,
							result: t,
							...n ? { summary: n } : {}
						});
					}
				}, r.signal), i && f(i);
			} catch (e) {
				if (r.signal.aborted) return;
				let t = e instanceof Error ? e.message : "Task failed";
				f(t), h({
					kind: "error",
					text: t
				});
			} finally {
				p.current === r && (p.current = null), o(!1);
			}
		}, [e, h]),
		cancel: _,
		clear: g,
		push: h
	};
}
//#endregion
//#region src/components/compute/hooks/useComputeTail.ts
function je(e) {
	let t = e.type;
	if (t === "job_started") {
		let t = String(e.title ?? "job started"), n = e.kind;
		return {
			steps: [{
				kind: "job",
				text: t,
				jobKind: typeof n == "string" && n ? n : void 0
			}],
			running: !0
		};
	}
	if (t === "job_finished") {
		let t = e.ok !== !1;
		return {
			steps: [{
				kind: "job_end",
				text: t ? "job finished" : "job failed",
				jobOk: t
			}],
			running: !1
		};
	}
	if (t === "task_started") return {
		steps: [{
			kind: "meta",
			text: String(e.prompt ?? "run started")
		}],
		running: !0
	};
	if (t === "devbox_start") {
		let t = e.model;
		return {
			steps: typeof t == "string" && t ? [{
				kind: "meta",
				text: `model: ${t}`
			}] : [],
			running: !0
		};
	}
	if (t === "assistant") {
		let t = e.message?.content ?? [], n = [];
		for (let e of t) if (e.type === "tool_use") {
			let t = String(e.name ?? "tool");
			n.push(Ee(t, e.input ?? {}));
		} else if (e.type === "text") {
			let t = String(e.text ?? "").trim();
			t && n.push({
				kind: "text",
				text: t
			});
		}
		return {
			steps: n,
			running: !0
		};
	}
	if (t === "devbox_raw") {
		let t = String(e.text ?? "").trim();
		return { steps: t ? [{
			kind: "text",
			text: t
		}] : [] };
	}
	if (t === "gate_refused") return {
		steps: [De(e)],
		running: !1
	};
	if (t === "delivery") return { steps: [Oe(e)] };
	if (t === "devbox_error") {
		let t = String(e.error ?? "the box reported an error");
		return {
			steps: [{
				kind: "error",
				text: t
			}],
			running: !1,
			error: t
		};
	}
	if (t === "devbox_end") {
		let t = e.timed_out === !0, n = Number(e.exit_code ?? 0), r = String(e.stderr ?? "").trim();
		if (t || n !== 0) {
			let e = t ? "timed out — the container killed the run" : `exited ${n}`, i = [{
				kind: "error",
				text: e
			}];
			return r && i.push({
				kind: "text",
				text: r
			}), {
				steps: i,
				running: !1,
				error: e
			};
		}
		return {
			steps: [],
			running: !1
		};
	}
	if (t === "result") {
		let t = {
			subtype: String(e.subtype ?? "success"),
			turns: Number(e.num_turns ?? 0),
			durationMs: Number(e.duration_ms ?? 0),
			costUsd: Number(e.total_cost_usd ?? 0)
		}, n = typeof e.result == "string" ? e.result.trim() : "";
		return {
			steps: [{
				kind: "result",
				text: `${t.turns} turns · ${(t.durationMs / 1e3).toFixed(0)}s · $${t.costUsd.toFixed(4)}`,
				result: t,
				...n ? { summary: n } : {}
			}],
			result: t,
			running: !1
		};
	}
	if (t === "agent_state") {
		let t = String(e.state ?? "");
		return t === "failed" ? {
			steps: [{
				kind: "error",
				text: "failed"
			}],
			running: !1
		} : t === "stopped" ? {
			steps: [{
				kind: "meta",
				text: "stopped"
			}],
			running: !1
		} : {
			steps: [],
			running: t === "running"
		};
	}
	return { steps: [] };
}
var Me = 2e4, Ne = (e) => e.length > Me ? `${e.slice(0, Me)}\n…` : e;
function Pe(e) {
	return typeof e == "string" ? e : Array.isArray(e) ? e.map((e) => typeof e?.text == "string" ? e.text : "").filter(Boolean).join("\n") : "";
}
var Fe = (e) => {
	let t = e.message?.content;
	return Array.isArray(t) ? t : [];
};
function Ie(e) {
	for (let t of [
		"file_path",
		"path",
		"notebook_path",
		"command",
		"pattern",
		"url",
		"query",
		"prompt",
		"description"
	]) {
		let n = e[t];
		if (typeof n == "string" && n.trim()) return Ne(n.trim());
	}
	return "";
}
function Le(e, t, n) {
	if (t.type === "user") {
		let r = null;
		for (let i of Fe(t)) {
			if (i.type !== "tool_result") continue;
			let t = i.tool_use_id, a = i.tool_name, o = r ?? [...e], s = (e) => e.kind === "tool" && !e.outcome, c = typeof t == "string" ? o.findIndex((e) => s(e) && e.callId === t) : -1;
			c < 0 && typeof t != "string" && (c = o.findIndex((e) => s(e) && (typeof a != "string" || e.tool === a))), !(c < 0) && (o[c] = {
				...o[c],
				outcome: {
					ok: i.is_error !== !0,
					text: Ne(Pe(i.content).trim()),
					at: n
				}
			}, r = o);
		}
		return r ?? [...e];
	}
	let r = je(t).steps.map((e) => ({
		...e,
		at: n
	}));
	if (t.type === "assistant") {
		let e = Fe(t).filter((e) => e.type === "tool_use"), n = 0;
		for (let t of r) {
			if (t.kind !== "tool") continue;
			let r = e[n++], i = Ie(r?.input ?? {});
			i && (t.full = i), typeof r?.id == "string" && (t.callId = r.id);
		}
	}
	for (let e of r) e.kind !== "result" || !e.result || typeof t.total_cost_usd == "number" || (e.text = `${e.result.turns} turns · ${(e.result.durationMs / 1e3).toFixed(0)}s`);
	return [...e, ...r];
}
function Re({ client: e, boxId: t, maxSteps: n = 300, enabled: r = !0, source: i, results: a = !1 }) {
	let [o, s] = O([]), [c, l] = O(!1), [u, d] = O(!1), [f, p] = O(null), [m, h] = O(null), g = D(n);
	g.current = n;
	let _ = D(i);
	_.current = i;
	let v = i?.id ?? null;
	return C(() => {
		if (!r || !t && v == null) {
			l(!1);
			return;
		}
		s([]), p(null), h(null), d(!1);
		let n = (e) => e.length > g.current ? e.slice(e.length - g.current) : e, i = (e) => {
			let t = Date.parse(String(e.ts ?? ""));
			return Number.isFinite(t) ? t : Date.now();
		}, o = (e) => {
			let t = e.map((e) => ({
				frame: e,
				at: i(e),
				reduced: je(e)
			}));
			a ? s((e) => n(t.reduce((e, t) => Le(e, t.frame, t.at), e))) : t.some((e) => e.reduced.steps.length > 0) && s((e) => n([...e, ...t.flatMap((e) => e.reduced.steps.map((t) => ({
				...t,
				at: e.at
			})))]));
			for (let { reduced: e } of t) e.running !== void 0 && d(e.running), e.result && p(e.result), e.error && h(e.error);
		}, c = _.current;
		if (c) {
			let e = !0, t = c.subscribe({
				connected: (t) => {
					e && l(t);
				},
				frames: (t) => {
					e && o(t);
				},
				error: (t) => {
					e && h(t);
				}
			});
			return () => {
				e = !1, t(), l(!1);
			};
		}
		let u = e.tail(t);
		if (typeof EventSource != "function") {
			h("live tail unavailable in this environment");
			return;
		}
		let f = new EventSource(u.url, { withCredentials: u.withCredentials });
		return f.onopen = () => l(!0), f.onmessage = (e) => {
			let t;
			try {
				t = JSON.parse(e.data);
			} catch {
				return;
			}
			o([t]);
		}, f.onerror = () => l(!1), () => {
			f.close(), l(!1);
		};
	}, [
		e,
		t,
		r,
		v,
		a
	]), {
		steps: o,
		connected: c,
		running: u,
		result: f,
		error: m
	};
}
//#endregion
//#region src/components/compute/lib/outputLines.ts
var ze = (e) => e.replace(/\u001b\[[0-9;?]*[a-zA-Z]/g, "").replace(/\r\n?/g, "\n");
function Be(e) {
	return ze(e.text).split("\n").map((e) => e.trimEnd()).filter((e) => e.trim());
}
function Ve(e, t, n) {
	return e.length <= n ? e : t ? e.slice(-n) : e.slice(0, n);
}
var He = 8;
function Ue(e) {
	return e.some((e) => e.outcome?.text) ? e.flatMap((e) => {
		if (!e.outcome?.text) return [e];
		let { ok: t, at: n } = e.outcome, r = Be(e.outcome), i = Ve(r, !t, He), a = r.length > i.length ? [`… ${r.length - i.length} more lines`] : [];
		return [e, {
			kind: "text",
			text: (t ? [...i, ...a] : [...a, ...i]).join("\n"),
			at: n,
			output: t ? "ok" : "failed"
		}];
	}) : e;
}
//#endregion
//#region src/components/compute/components/TailPane.tsx
var We = {
	meta: "text-code-blue",
	text: "text-code-subtle",
	tool: "text-code-green",
	result: "text-code-mauve",
	error: "text-code-red",
	job: "text-code-blue",
	job_end: "text-code-green",
	gate: "text-code-peach",
	delivery: "text-code-green"
}, Ge = {
	meta: "›",
	text: "·",
	tool: "⚙",
	result: "✓",
	error: "✗",
	job: "▶",
	job_end: "✓",
	gate: "⚠",
	delivery: "⇪"
}, Ke = 200;
function qe(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function Je({ computer: t, registerPane: r, events: i, log: a = "steps", className: o }) {
	let { client: s } = $(), c = Re({
		client: s,
		boxId: t.id,
		source: i,
		results: a === "results"
	}), l = E(() => Ue(c.steps), [c.steps]), d = {
		...c,
		steps: l
	}, f = D(null), p = D(!0), h = D(0), [g, _] = O(!0), [y, b] = O(0);
	function x() {
		let e = f.current;
		e && (e.scrollTop = e.scrollHeight), p.current = !0, _(!0), b(0);
	}
	C(() => {
		if (r) return r({ focus: () => f.current?.focus() }), () => r(null);
	}, [r]), T(() => {
		let e = f.current, t = d.steps.length - h.current;
		h.current = d.steps.length, e && (p.current ? (e.scrollTop = e.scrollHeight, y !== 0 && b(0)) : t > 0 && b((e) => e + t));
	}, [d.steps]);
	let S = Math.max(0, d.steps.length - Ke), w = S > 0 ? d.steps.slice(-200) : d.steps, k = v(t) === "running";
	return /* @__PURE__ */ j(m, {
		active: k,
		intensity: "low",
		seed: qe(t.id),
		className: e("flex flex-col h-full min-h-0 bg-code-bg", o),
		"data-testid": "tail-pane-particles",
		children: [/* @__PURE__ */ j("div", {
			className: "shrink-0 flex items-center gap-2 px-2 py-1 border-b border-code-border",
			children: [
				/* @__PURE__ */ A(n, {
					size: "xs",
					mono: !0,
					tone: d.connected ? "success" : "neutral",
					dot: "static",
					children: d.connected ? "tailing" : "not connected"
				}),
				d.running && /* @__PURE__ */ A(n, {
					size: "xs",
					mono: !0,
					tone: "info",
					dot: "pulse",
					children: "running"
				}),
				/* @__PURE__ */ A("span", { className: "flex-1" }),
				/* @__PURE__ */ A("span", {
					className: "text-[10px] font-mono text-code-raised",
					children: "read-only"
				})
			]
		}), /* @__PURE__ */ j("div", {
			className: "relative flex-1 min-h-0",
			children: [/* @__PURE__ */ j("div", {
				ref: f,
				onScroll: (e) => {
					let t = e.currentTarget, n = t.scrollHeight - t.scrollTop - t.clientHeight < 32;
					p.current = n, _(n);
				},
				onKeyDown: (e) => {
					e.key === "End" && (e.preventDefault(), x());
				},
				tabIndex: 0,
				role: "log",
				"aria-label": `Activity on ${t.label}`,
				"data-testid": "tail-pane-log",
				className: "relative h-full overflow-y-auto px-2 py-1.5 font-mono text-[11px] leading-[1.5] flex flex-col gap-0.5 outline-none focus-visible:ring-1 focus-visible:ring-code-blue focus-visible:ring-inset",
				children: [
					S > 0 && /* @__PURE__ */ j("div", {
						"data-testid": "tail-pane-trimmed",
						className: "text-center text-code-raised py-0.5",
						children: [
							"· earlier steps trimmed (",
							S,
							") ·"
						]
					}),
					d.error && /* @__PURE__ */ A("div", {
						className: "text-code-red",
						children: d.error
					}),
					d.steps.length === 0 && !d.error ? /* @__PURE__ */ A("div", {
						className: "text-code-raised",
						children: t.currentTask ? `waiting for output · ${t.currentTask}` : "nothing running on this box — open a terminal pane to start something"
					}) : w.map((t, r) => {
						if (t.kind === "job") return /* @__PURE__ */ j("div", {
							"data-testid": "tail-banner-job",
							className: "my-0.5 flex items-center gap-2 rounded border border-code-blue/40 bg-code-blue/10 px-2 py-1",
							children: [
								/* @__PURE__ */ A("span", {
									"aria-hidden": "true",
									className: "text-code-blue",
									children: "▶"
								}),
								/* @__PURE__ */ A("span", {
									className: "font-semibold text-code-blue break-words min-w-0",
									children: t.text
								}),
								t.jobKind && /* @__PURE__ */ A("span", {
									className: "ml-auto shrink-0 text-code-comment",
									children: t.jobKind
								})
							]
						}, r);
						if (t.kind === "job_end") {
							let n = t.jobOk !== !1;
							return /* @__PURE__ */ j("div", {
								"data-testid": "tail-banner-job-end",
								"data-ok": n,
								className: e("my-0.5 flex items-center gap-2 rounded border px-2 py-1 font-semibold", n ? "border-code-green/40 bg-code-green/10 text-code-green" : "border-code-red/40 bg-code-red/10 text-code-red"),
								children: [/* @__PURE__ */ A("span", {
									"aria-hidden": "true",
									children: n ? "✓" : "✗"
								}), /* @__PURE__ */ A("span", { children: t.text })]
							}, r);
						}
						if (t.kind === "error") return /* @__PURE__ */ j("div", {
							"data-testid": "tail-banner-error",
							className: "my-0.5 flex items-start gap-2 rounded border border-code-red/50 bg-code-red/15 px-2 py-1",
							children: [/* @__PURE__ */ A("span", {
								"aria-hidden": "true",
								className: "shrink-0 text-code-red",
								children: "✗"
							}), /* @__PURE__ */ A("span", {
								className: "min-w-0 break-words font-semibold text-code-red",
								children: t.text
							})]
						}, r);
						if (t.kind === "gate" && t.gate) return /* @__PURE__ */ j("div", {
							"data-testid": "tail-banner-gate",
							className: "my-0.5 flex items-start gap-2 rounded border border-code-peach/50 bg-code-peach/10 px-2 py-1",
							children: [/* @__PURE__ */ A("span", {
								"aria-hidden": "true",
								className: "shrink-0 text-code-peach",
								children: Ge.gate
							}), /* @__PURE__ */ j("span", {
								className: "min-w-0 break-words text-code-peach",
								children: [
									/* @__PURE__ */ j("span", {
										className: "font-semibold",
										children: [
											"Held at the ",
											t.gate.gate,
											" gate"
										]
									}),
									t.gate.workItemTitle && /* @__PURE__ */ j("span", {
										className: "text-code-subtle",
										children: [" · ", t.gate.workItemTitle]
									}),
									/* @__PURE__ */ A("span", {
										className: "block text-code-subtle",
										children: t.gate.error
									}),
									t.gate.confirmFlag && /* @__PURE__ */ j("span", {
										className: "block text-code-comment",
										children: ["needs ", t.gate.confirmFlag]
									})
								]
							})]
						}, r);
						if (t.kind === "delivery" && t.delivery) {
							let e = t.delivery;
							return /* @__PURE__ */ j("div", {
								"data-testid": "tail-banner-delivery",
								className: "my-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded border border-code-green/40 bg-code-green/10 px-2 py-1",
								children: [
									/* @__PURE__ */ A("span", {
										"aria-hidden": "true",
										className: "shrink-0 text-code-green",
										children: Ge.delivery
									}),
									/* @__PURE__ */ A("span", {
										className: "font-semibold text-code-green",
										children: "Change posted for review"
									}),
									/* @__PURE__ */ A("span", {
										className: "min-w-0 break-words text-code-subtle",
										children: e.title
									}),
									e.commitSha && /* @__PURE__ */ A(n, {
										size: "xs",
										mono: !0,
										palette: "code",
										tone: "neutral",
										children: e.commitSha.slice(0, 7)
									}),
									e.prUrl ? /* @__PURE__ */ A(u, {
										href: e.prUrl,
										external: !0,
										className: "text-code-blue",
										children: e.prNumber === void 0 ? "Open PR" : `PR #${e.prNumber}`
									}) : e.prNumber === void 0 ? null : /* @__PURE__ */ j("span", {
										className: "text-code-comment",
										children: ["PR #", e.prNumber]
									})
								]
							}, r);
						}
						if (t.kind === "result" && t.result) {
							let { turns: i, durationMs: o, costUsd: s } = t.result;
							return /* @__PURE__ */ j("div", {
								"data-testid": "tail-result-chips",
								className: "my-0.5 flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ A("span", {
										"aria-hidden": "true",
										className: e("shrink-0 w-3", We.result),
										children: Ge.result
									}),
									/* @__PURE__ */ j(n, {
										size: "xs",
										mono: !0,
										palette: "code",
										tone: "neutral",
										className: "tabular-nums",
										children: [
											i,
											" turn",
											i === 1 ? "" : "s"
										]
									}),
									/* @__PURE__ */ j(n, {
										size: "xs",
										mono: !0,
										palette: "code",
										tone: "neutral",
										className: "tabular-nums",
										children: [(o / 1e3).toFixed(0), "s"]
									}),
									(a !== "results" || s > 0) && /* @__PURE__ */ j(n, {
										size: "xs",
										mono: !0,
										palette: "code",
										tone: "accent",
										className: "tabular-nums",
										children: ["$", s.toFixed(4)]
									})
								]
							}, r);
						}
						return /* @__PURE__ */ j("div", {
							className: "flex gap-1.5 min-w-0",
							children: [
								/* @__PURE__ */ A("span", {
									"aria-hidden": "true",
									className: e("shrink-0 w-3", We[t.kind]),
									children: Ge[t.kind]
								}),
								t.tool && /* @__PURE__ */ A("span", {
									className: "shrink-0 text-code-comment",
									children: t.tool
								}),
								/* @__PURE__ */ A("span", {
									className: e("min-w-0 break-words", t.output && "whitespace-pre-wrap", t.output === "failed" ? "text-code-red" : We[t.kind]),
									children: t.text
								})
							]
						}, r);
					})
				]
			}), g ? /* @__PURE__ */ A("div", {
				"aria-hidden": "true",
				"data-testid": "tail-pane-following",
				className: "pointer-events-none absolute bottom-1.5 right-2 text-[10px] font-mono text-code-raised",
				children: "following"
			}) : y > 0 ? /* @__PURE__ */ j("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": "tail-pane-jump",
				onClick: x,
				className: "absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border border-code-blue/40 bg-code-blue/20 px-2.5 py-1 text-[10px] font-mono text-code-blue shadow-sm hover:bg-code-blue/30",
				children: [y, " new ↓"]
			}) : null]
		})]
	});
}
//#endregion
//#region src/components/compute/lib/fleetSummary.ts
var Ye = [
	"running",
	"waiting",
	"error"
];
function Xe(e) {
	return Ye.includes(v(e));
}
function Ze(e) {
	let t = 0, n = 0, r = 0, i = 0, a = 0;
	for (let o of e) {
		let e = v(o);
		Xe(o) && (t += 1), e === "waiting" ? n += 1 : e === "running" ? r += 1 : e === "error" ? i += 1 : e === "provisioning" && (a += 1);
	}
	return {
		computers: e.length,
		agents: t,
		needsYou: n,
		running: r,
		error: i,
		provisioning: a
	};
}
var Qe = {
	waiting: 0,
	error: 1,
	running: 2,
	provisioning: 3,
	idle: 4,
	stopped: 5
};
function $e(e, t) {
	return Qe[v(e)] - Qe[v(t)];
}
function et(e, t) {
	let n = t.toLowerCase().split(/\s+/).filter(Boolean);
	if (n.length === 0) return !0;
	let r = [
		e.label,
		e.project,
		e.currentTask,
		e.id
	].filter(Boolean).join(" ").toLowerCase();
	return n.every((e) => r.includes(e));
}
function tt(e) {
	return e.kind === "local";
}
//#endregion
//#region src/components/compute/context/LabInstructContext.ts
async function nt(e, t, n, r = 1500) {
	let i = n.filter((e) => !tt(e)), a = n.length - i.length, o = (await Promise.all(i.map((n) => {
		let i = e.runTask(n.sessionId, {
			prompt: t,
			resume: !0
		}, () => {});
		return Promise.race([i.then(() => !0, () => !1), new Promise((e) => {
			setTimeout(() => e(!0), r);
		})]);
	}))).filter(Boolean).length, s = [];
	return o < i.length && s.push(`${i.length - o} refused`), a > 0 && s.push(`${a} ${a === 1 ? "laptop" : "laptops"} skipped — no runtime session`), {
		delivered: o,
		...s.length ? { detail: s.join(" · ") } : {}
	};
}
var rt = y(null);
function it() {
	return S(rt);
}
//#endregion
//#region src/components/compute/lib/agentRun.ts
function at(e) {
	let t = e.at, n = e.callId;
	switch (e.kind) {
		case "tool": {
			let r = typeof e.input == "string" ? { command: e.input } : e.input ?? {};
			return {
				ts: t,
				type: "assistant",
				message: { content: [{
					type: "tool_use",
					...n ? { id: n } : {},
					name: e.tool ?? "tool",
					input: r
				}] }
			};
		}
		case "result": return {
			ts: t,
			type: "user",
			message: { content: [{
				type: "tool_result",
				...n ? { tool_use_id: n } : {},
				...e.tool ? { tool_name: e.tool } : {},
				content: e.text ?? "",
				is_error: e.ok === !1
			}] }
		};
		case "state": return {
			ts: t,
			type: "agent_state",
			state: e.text ?? ""
		};
		default: return {
			ts: t,
			type: "assistant",
			message: { content: [{
				type: "text",
				text: e.text ?? ""
			}] }
		};
	}
}
function ot(e, t) {
	return {
		id: e,
		subscribe: (e) => {
			let n = -Infinity;
			return t({
				connected: e.connected,
				error: (t) => e.error?.(t),
				events: (t) => {
					let r = [];
					for (let e of [...t].sort((e, t) => e.seq - t.seq)) e.seq <= n || (n = e.seq, r.push(at(e)));
					r.length && e.frames(r);
				}
			});
		}
	};
}
var st = {
	queued: "provisioning",
	running: "running",
	waiting: "waiting",
	done: "idle",
	failed: "error",
	stopped: "stopped"
};
function ct(e, t) {
	let n = new Set(e.map((e) => e.id)), r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = t.parentId != null && t.parentId !== t.id && n.has(t.parentId) ? t.parentId : null, i = r.get(e);
		i ? i.push(t) : r.set(e, [t]);
	}
	let i = [], a = /* @__PURE__ */ new Set(), o = (e, n, s) => {
		let c = (r.get(e) ?? []).filter((e) => !a.has(e.id));
		c.forEach((e, l) => {
			a.add(e.id);
			let u = l === c.length - 1, d = (r.get(e.id)?.length ?? 0) > 0;
			if (i.push({
				node: e,
				depth: n,
				lines: s,
				last: u,
				hasChildren: d
			}), d && !t?.has(e.id)) o(e.id, n + 1, n === 0 ? [] : [...s, !u]);
			else if (d) for (let t of lt(e.id, r)) a.add(t);
		});
	};
	o(null, 0, []);
	for (let t of e) a.has(t.id) || i.push({
		node: t,
		depth: 0,
		lines: [],
		last: !0,
		hasChildren: !1
	});
	return i;
}
function lt(e, t) {
	let n = /* @__PURE__ */ new Set(), r = [e];
	for (; r.length;) for (let e of t.get(r.pop()) ?? []) n.has(e.id) || (n.add(e.id), r.push(e.id));
	return n;
}
function ut(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), n = (e) => String(e).padStart(2, "0");
	return t < 60 ? `${t}s` : t < 3600 ? `${Math.floor(t / 60)}m ${n(t % 60)}s` : `${Math.floor(t / 3600)}h ${n(Math.floor(t % 3600 / 60))}m`;
}
function dt(e) {
	return e >= 999950 ? `${(e / 1e6).toFixed(2)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}k` : String(Math.round(e));
}
function ft(e, t) {
	let n = Date.parse(e.startedAt ?? "");
	if (!Number.isFinite(n)) return null;
	let r = Date.parse(e.endedAt ?? "");
	return Number.isFinite(r) ? Math.max(0, r - n) : e.state === "done" || e.state === "failed" || e.state === "stopped" ? null : Math.max(0, t - n);
}
//#endregion
//#region src/components/compute/components/AgentLogRow.tsx
var pt = 4, mt = {
	running: {
		glyph: "◌",
		className: "text-code-blue animate-pulse motion-reduce:animate-none",
		word: "running"
	},
	done: {
		glyph: "✓",
		className: "text-code-green",
		word: "done"
	},
	failed: {
		glyph: "✗",
		className: "text-code-red",
		word: "failed"
	},
	unknown: {
		glyph: "·",
		className: "text-code-muted",
		word: "no result"
	}
}, ht = "shrink-0 text-code-muted tabular-nums";
function gt({ step: t, state: n, time: r }) {
	let [i, a] = O(!1), o = mt[n], s = t.full ?? t.text, c = s.replace(/\s+/g, " "), l = t.outcome ? Be(t.outcome) : [], u = n === "failed", d = Math.max(0, l.length - pt), f = i ? l : Ve(l, u, pt), p = d > 0 && !i && /* @__PURE__ */ j("span", {
		className: "text-code-muted",
		children: [
			"… ",
			d,
			" more ",
			d === 1 ? "line" : "lines"
		]
	});
	return /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ j("button", {
		"data-ui-part": "",
		type: "button",
		"aria-expanded": i,
		onClick: () => {
			globalThis.getSelection?.()?.toString() || a((e) => !e);
		},
		className: "flex gap-2 w-full min-w-0 p-0 m-0 bg-transparent border-none text-left font-[inherit] text-[length:inherit] leading-[inherit] cursor-pointer select-text rounded-sm hover:bg-code-surface/50 focus-visible:outline-1 focus-visible:outline-code-blue",
		children: [
			/* @__PURE__ */ A("span", {
				className: ht,
				children: r(t.at)
			}),
			/* @__PURE__ */ A("span", {
				"aria-hidden": "true",
				className: e("shrink-0 w-3", o.className),
				children: o.glyph
			}),
			/* @__PURE__ */ j("span", {
				className: "sr-only",
				children: [o.word, ": "]
			}),
			/* @__PURE__ */ A("span", {
				className: "shrink-0 text-code-text",
				children: t.tool
			}),
			/* @__PURE__ */ A("span", {
				className: e("min-w-0 text-code-subtle", i ? "whitespace-pre-wrap break-words" : "truncate"),
				children: i ? s : c
			})
		]
	}), t.outcome && f.length > 0 && /* @__PURE__ */ j("div", {
		"data-testid": "agent-log-output",
		"data-ok": t.outcome.ok,
		className: "flex gap-2 min-w-0 pt-1",
		children: [
			/* @__PURE__ */ A("span", {
				className: ht,
				children: r(t.outcome.at)
			}),
			/* @__PURE__ */ A("span", {
				"aria-hidden": "true",
				className: "shrink-0 w-3 text-code-muted",
				children: "·"
			}),
			/* @__PURE__ */ j("div", {
				className: e("min-w-0 flex-1 flex flex-col gap-0.5", u ? "text-code-red" : "text-code-subtle"),
				children: [
					u && p,
					f.map((e, t) => /* @__PURE__ */ A("span", {
						className: i ? "whitespace-pre-wrap break-words" : "truncate whitespace-pre",
						children: e
					}, t)),
					!u && p
				]
			})
		]
	})] });
}
//#endregion
//#region src/components/compute/components/WorkspacePanes.tsx
function _t(e) {
	let t = new Date(e), n = (e) => String(e).padStart(2, "0");
	return `${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`;
}
function vt(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = (e) => String(e).padStart(2, "0");
	return n > 0 ? `${n}:${a(r)}:${a(i)}` : `${r}:${a(i)}`;
}
function yt(e) {
	return e.kind === "error" || e.output === "failed" ? "error" : e.kind === "job_end" ? e.jobOk === !1 ? "error" : "info" : e.kind === "meta" ? "debug" : e.kind === "gate" || e.kind === "text" && /\b(warn|warning|retry|retrying|timed out|slow)\b/i.test(e.text) ? "warn" : "info";
}
function bt(e) {
	return e.kind === "tool" ? e.tool ?? "tool" : e.kind === "job" || e.kind === "job_end" ? e.jobKind ?? "dispatcher" : e.kind === "meta" ? "runtime" : e.kind === "result" ? "result" : e.kind === "error" ? "error" : e.kind === "gate" ? "gate" : e.kind === "delivery" ? "delivery" : "agent";
}
function xt(e, t, n = 1e4) {
	let r = 0;
	for (let i = e.length - 1; i >= 0; --i) {
		let a = e[i];
		if (t - a.at > n) break;
		r += a.text.length + (a.tool?.length ?? 0);
	}
	return r / (n / 1e3);
}
function St(e) {
	return e >= 1024 ? `${(e / 1024).toFixed(1)} KB/s` : `${Math.round(e)} B/s`;
}
function Ct(e, t = 1e3) {
	let [n, r] = O(() => Date.now());
	return C(() => {
		if (!e) return;
		r(Date.now());
		let n = setInterval(() => r(Date.now()), t);
		return () => clearInterval(n);
	}, [e, t]), n;
}
var wt = "";
function Tt({ computer: t, registerPane: n, events: r, log: i = "steps", className: o }) {
	let { client: s } = $(), u = Re({
		client: s,
		boxId: t.id,
		source: r,
		results: i === "results"
	}), f = E(() => ({
		...u,
		steps: Ue(u.steps)
	}), [u]), [m, h] = O(!1), [g, _] = O(null), [v, y] = O(wt), [b, x] = O(""), [S, w] = O(!1), T = D(null), k = Ct(f.connected && !m);
	C(() => {
		if (n) return n({ focus: () => T.current?.querySelector("[role=\"log\"]")?.focus() }), () => n(null);
	}, [n]);
	let M = g == null ? f.steps : f.steps.slice(0, g), ee = g == null ? 0 : f.steps.length - g, N = E(() => [...new Set(f.steps.map(bt))].sort(), [f.steps]), P = E(() => {
		let e = b.trim().toLowerCase();
		return M.map((e, t) => ({
			step: e,
			index: t
		})).filter(({ step: e }) => !v || bt(e) === v).filter(({ step: t }) => !e || `${t.tool ?? ""} ${t.text}`.toLowerCase().includes(e)).map(({ step: e, index: t }) => ({
			id: `${t}`,
			timestamp: _t(e.at),
			level: yt(e),
			source: bt(e),
			message: e.text
		}));
	}, [
		M,
		v,
		b
	]), F = () => {
		m ? (h(!1), _(null)) : (h(!0), _(f.steps.length));
	}, I = xt(f.steps, k);
	return /* @__PURE__ */ j("div", {
		ref: T,
		"data-testid": "logs-pane",
		className: e("@container flex flex-col h-full min-h-0 bg-code-bg", o),
		children: [
			/* @__PURE__ */ j("div", {
				className: "shrink-0 flex items-center gap-2 px-2 py-1 border-b border-code-border text-[11px] font-mono",
				children: [
					/* @__PURE__ */ A(l, {
						trigger: /* @__PURE__ */ j("span", {
							className: "text-[11px] font-mono whitespace-nowrap",
							children: [v || "all sources", " ▾"]
						}),
						triggerLabel: "Log source",
						triggerVariant: "link",
						sections: [{ items: [{
							label: "All sources",
							active: !v,
							onSelect: () => y(wt)
						}, ...N.map((e) => ({
							label: e,
							active: e === v,
							onSelect: () => y(e)
						}))] }]
					}),
					S ? /* @__PURE__ */ A(c, {
						value: b,
						onChange: x,
						onClear: () => {
							x(""), w(!1);
						},
						placeholder: "Filter lines…",
						className: "w-40"
					}) : /* @__PURE__ */ A("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => w(!0),
						"aria-label": "Search the log",
						title: "Search the log",
						className: "inline-flex bg-transparent border-none cursor-pointer text-code-muted hover:text-code-text p-0",
						children: /* @__PURE__ */ A(a, { size: 13 })
					}),
					/* @__PURE__ */ A("span", { className: "flex-1" }),
					/* @__PURE__ */ j("span", {
						"data-testid": "logs-pane-following",
						className: "hidden @[16rem]:inline-flex items-center gap-1 text-code-muted whitespace-nowrap",
						children: [/* @__PURE__ */ A(d, {
							size: "xs",
							color: m ? "var(--color-text-tertiary)" : "var(--color-success)",
							pulse: !m && f.running
						}), m ? `Paused${ee > 0 ? ` · ${ee} new` : ""}` : f.connected ? "Following live" : "Not connected"]
					})
				]
			}),
			/* @__PURE__ */ A(p, {
				lines: P,
				follow: !m,
				title: null,
				tone: "transparent",
				showSource: !0,
				className: "flex-1 min-h-0 rounded-none border-0 shadow-none",
				emptyMessage: f.error ?? (t.currentTask ? `waiting for output · ${t.currentTask}` : "Nothing has been logged on this computer yet."),
				"data-testid": "logs-pane-stream"
			}),
			/* @__PURE__ */ j("div", {
				className: "shrink-0 flex items-center gap-2 px-2 py-1 border-t border-code-border text-[11px] font-mono text-code-muted",
				children: [
					/* @__PURE__ */ A(d, {
						size: "xs",
						color: m ? "var(--color-text-tertiary)" : "var(--color-success)"
					}),
					/* @__PURE__ */ j("span", {
						"data-testid": "logs-pane-rate",
						className: "tabular-nums",
						children: [
							m ? "Paused" : "Following",
							" · ",
							St(I)
						]
					}),
					/* @__PURE__ */ A("span", { className: "flex-1" }),
					/* @__PURE__ */ A("button", {
						"data-ui-part": "",
						type: "button",
						onClick: F,
						"aria-pressed": m,
						"data-testid": "logs-pane-pause",
						className: "bg-transparent border border-code-border rounded px-1.5 py-0.5 cursor-pointer text-code-text hover:bg-code-surface",
						children: m ? "▶ Resume" : "⏸ Pause"
					})
				]
			})
		]
	});
}
function Et(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t].kind === "job") return e.slice(t);
	return [...e];
}
function Dt(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t].plan;
		if (n) return n;
	}
	return null;
}
function Ot(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t];
		if (n.kind === "result" && n.summary) return n.summary;
		if (n.kind === "text" && n.text) return n.text;
		if (n.kind === "meta" && !n.text.startsWith("model: ")) return null;
	}
	return null;
}
var kt = {
	tool: "✓",
	result: "✓",
	job_end: "✓",
	error: "✗",
	job: "▶",
	meta: "›",
	text: "·",
	gate: "⚠",
	delivery: "⇪"
}, At = {
	completed: {
		glyph: "✓",
		className: "text-code-green",
		word: "done"
	},
	in_progress: {
		glyph: "◌",
		className: "text-code-blue animate-pulse motion-reduce:animate-none",
		word: "in progress"
	},
	pending: {
		glyph: "○",
		className: "text-code-muted",
		word: "pending"
	}
};
function jt({ plan: t }) {
	let n = t.filter((e) => e.status === "completed").length;
	return /* @__PURE__ */ j("section", {
		"data-ui-part": "",
		"data-testid": "agent-pane-plan",
		"aria-label": "Plan",
		className: "shrink-0 px-3 py-2 border-b border-code-border",
		children: [/* @__PURE__ */ j("div", {
			className: "flex items-center gap-2 text-[11px] text-code-muted",
			children: [/* @__PURE__ */ A("span", {
				className: "font-semibold text-code-text",
				children: "Plan"
			}), /* @__PURE__ */ j("span", {
				"data-testid": "agent-pane-plan-tally",
				className: "tabular-nums",
				children: [
					n,
					" of ",
					t.length,
					" done"
				]
			})]
		}), /* @__PURE__ */ A("ol", {
			className: "m-0 mt-1 p-0 list-none flex flex-col gap-0.5",
			children: t.map((t, n) => {
				let r = At[t.status];
				return /* @__PURE__ */ j("li", {
					"data-plan-status": t.status,
					className: "flex gap-2 min-w-0",
					children: [
						/* @__PURE__ */ A("span", {
							"aria-hidden": "true",
							className: e("shrink-0 w-3", r.className),
							children: r.glyph
						}),
						/* @__PURE__ */ j("span", {
							className: "sr-only",
							children: [r.word, ": "]
						}),
						/* @__PURE__ */ A("span", {
							className: e("min-w-0 break-words", t.status === "completed" ? "text-code-muted line-through" : t.status === "in_progress" ? "text-code-text" : "text-code-subtle"),
							children: t.status === "in_progress" && t.activeForm ? t.activeForm : t.content
						})
					]
				}, `${n}-${t.content}`);
			})
		})]
	});
}
function Mt({ computer: e, question: n, paneId: r, viaHost: i = !1 }) {
	let { client: a, notify: o } = $(), s = it(), [c, l] = O(""), [u, d] = O(!1), [p, m] = O(null), h = tt(e) && !(i && s), g = async (t) => {
		t?.preventDefault();
		let n = c.trim();
		if (!(!n || u || h)) {
			d(!0), m(null);
			try {
				let t = s ? await (i && r ? s(n, [e], r) : s(n, [e])) : await nt(a, n, [e]);
				(t?.delivered ?? 1) > 0 ? (l(""), o({
					tone: "success",
					title: `Reply sent to ${e.label}`
				})) : m(t?.detail ?? `${e.label} did not take the reply.`);
			} catch (e) {
				m(e instanceof Error ? e.message : "The reply was not sent.");
			} finally {
				d(!1);
			}
		}
	};
	return /* @__PURE__ */ j("div", {
		"data-testid": "agent-pane-question",
		className: "shrink-0 px-3 py-2 border-t border-code-border flex flex-col gap-1.5",
		children: [
			/* @__PURE__ */ j(f, {
				tone: "warning",
				palette: "code",
				className: "text-[12px]",
				children: [/* @__PURE__ */ A("span", {
					className: "block font-semibold",
					children: "Needs you"
				}), /* @__PURE__ */ A("span", {
					"data-testid": "agent-pane-question-text",
					className: "block break-words text-code-text",
					children: n
				})]
			}),
			h ? /* @__PURE__ */ A("span", {
				className: "text-[11px] text-code-muted",
				children: "This laptop has no runtime session to resume — answer it from its own terminal."
			}) : /* @__PURE__ */ j("form", {
				onSubmit: (e) => void g(e),
				className: "flex items-end gap-2",
				children: [/* @__PURE__ */ A("textarea", {
					"data-ui-part": "",
					"data-testid": "agent-pane-reply",
					"aria-label": `Reply to ${e.label}`,
					rows: 2,
					value: c,
					disabled: u,
					onChange: (e) => l(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && !e.shiftKey && (e.preventDefault(), g());
					},
					placeholder: "Answer the agent — ⏎ to send",
					className: "flex-1 min-w-0 resize-none rounded border border-code-border bg-code-surface px-2 py-1 text-[12px] text-code-text caret-code-blue placeholder:text-code-raised outline-none focus-visible:ring-1 focus-visible:ring-code-blue disabled:opacity-60"
				}), /* @__PURE__ */ A(t, {
					type: "submit",
					size: "sm",
					tone: "code",
					variant: "primary",
					disabled: u || !c.trim(),
					"data-testid": "agent-pane-reply-send",
					children: u ? "Sending…" : "Reply"
				})]
			}),
			p && /* @__PURE__ */ A(f, {
				tone: "error",
				palette: "code",
				className: "text-[12px]",
				"data-testid": "agent-pane-reply-error",
				children: p
			})
		]
	});
}
function Nt({ step: e }) {
	let t = e.gate;
	return /* @__PURE__ */ j("div", {
		className: "min-w-0 flex-1 rounded border border-code-peach/50 bg-code-peach/10 px-2 py-1 text-code-peach",
		children: [
			/* @__PURE__ */ j("span", {
				className: "font-semibold",
				children: [
					"Held at the ",
					t.gate,
					" gate"
				]
			}),
			t.workItemTitle && /* @__PURE__ */ j("span", {
				className: "text-code-subtle",
				children: [" · ", t.workItemTitle]
			}),
			/* @__PURE__ */ A("span", {
				className: "block break-words text-code-subtle",
				children: t.error
			}),
			t.confirmFlag && /* @__PURE__ */ j("span", {
				className: "block text-code-muted",
				children: ["needs ", t.confirmFlag]
			})
		]
	});
}
function Pt({ step: e }) {
	let t = e.delivery;
	return /* @__PURE__ */ j("div", {
		className: "min-w-0 flex-1 flex flex-wrap items-center gap-x-2 gap-y-1 rounded border border-code-green/40 bg-code-green/10 px-2 py-1",
		children: [
			/* @__PURE__ */ A("span", {
				className: "font-semibold text-code-green",
				children: "Change posted for review"
			}),
			/* @__PURE__ */ A("span", {
				className: "min-w-0 break-words text-code-subtle",
				children: t.title
			}),
			t.commitSha && /* @__PURE__ */ A(n, {
				size: "xs",
				mono: !0,
				palette: "code",
				tone: "neutral",
				children: t.commitSha.slice(0, 7)
			}),
			t.prUrl ? /* @__PURE__ */ A(u, {
				href: t.prUrl,
				external: !0,
				className: "text-code-blue",
				"data-testid": "agent-pane-pr-link",
				children: t.prNumber === void 0 ? "Open PR" : `PR #${t.prNumber}`
			}) : t.prNumber === void 0 ? null : /* @__PURE__ */ j("span", {
				className: "text-code-muted",
				children: ["PR #", t.prNumber]
			})
		]
	});
}
function Ft({ computer: t, registerPane: n, events: r, log: i = "steps", subject: a, paneId: o, className: s }) {
	let { client: c } = $(), l = i === "results", u = Re({
		client: c,
		boxId: t.id,
		source: r,
		results: l,
		...l ? { maxSteps: 600 } : {}
	}), d = D(null), f = v(t), p = a?.state ? a.state === "running" : u.running || f === "running", m = Ct(p || a?.state === "waiting"), h = D(!0);
	C(() => {
		if (n) return n({ focus: () => d.current?.focus() }), () => n(null);
	}, [n]);
	let g = Et(u.steps), _ = Dt(g), y = g.filter((e) => !e.plan);
	C(() => {
		let e = d.current;
		e && (!l || h.current) && (e.scrollTop = e.scrollHeight);
	}, [
		y.length,
		l,
		l ? u.steps : null
	]);
	let b = y.filter((e) => e.kind === "tool"), x = p ? y.map((e) => e.kind).lastIndexOf("tool") : -1, S = l && y.some((e) => e.outcome), w = (e, t) => e.outcome ? e.outcome.ok ? "done" : "failed" : p && (S || t === x) ? "running" : S ? "unknown" : "done", T = S ? b.filter((e) => !e.outcome).length * +!!p : +(x >= 0), E = Math.max(b.length, a?.toolCalls ?? 0), O = ((e) => {
		let t = Date.parse(e ?? "");
		return Number.isFinite(t) ? t : null;
	})(a?.startedAt) ?? g[0]?.at ?? null, M = g.reduce((e, t) => Math.max(e, t.outcome?.at ?? t.at), 0), ee = a?.state ? ft({
		state: a.state,
		startedAt: a.startedAt ?? null,
		endedAt: a.endedAt ?? null
	}, m) : null, N = g.some((e) => e.kind === "error"), P = g.some((e) => e.kind === "gate"), F = f === "waiting" ? Ot(u.steps) ?? t.currentTask ?? null : null;
	return /* @__PURE__ */ j("div", {
		"data-testid": "agent-pane",
		className: e("flex flex-col h-full min-h-0 bg-code-bg font-mono text-[12px]", s),
		children: [
			t.currentTask && /* @__PURE__ */ A("div", {
				className: "shrink-0 px-3 py-1.5 border-b border-code-border text-code-subtle truncate",
				title: t.currentTask,
				children: t.currentTask
			}),
			_ && _.length > 0 && /* @__PURE__ */ A(jt, { plan: _ }),
			/* @__PURE__ */ j("ol", {
				ref: d,
				tabIndex: 0,
				...l ? { onScroll: (e) => {
					let t = e.currentTarget;
					h.current = t.scrollHeight - t.scrollTop - t.clientHeight < 32;
				} } : {},
				"aria-label": `Agent steps on ${t.label}`,
				className: "relative flex-1 min-h-0 overflow-y-auto m-0 px-3 py-2 list-none flex flex-col gap-1 outline-none focus-visible:ring-1 focus-visible:ring-code-blue focus-visible:ring-inset",
				children: [y.length === 0 && /* @__PURE__ */ A("li", {
					className: "text-code-muted",
					children: u.error ?? (a ? a.state === "queued" ? "Not started yet." : "Nothing recorded yet." : f === "provisioning" ? "Starting the computer — the agent’s steps appear once it is up." : t.currentTask ? "Waiting for the agent’s first step…" : "No agent run on this computer yet.")
				}), y.map((t, n) => {
					if (l && t.kind === "tool") {
						let e = w(t, n);
						return /* @__PURE__ */ A("li", {
							"data-step-kind": "tool",
							"data-call-state": e,
							className: "min-w-0",
							children: /* @__PURE__ */ A(gt, {
								step: t,
								state: e,
								time: _t
							})
						}, t.callId ?? `${t.at}-${n}`);
					}
					let r = n === x;
					return /* @__PURE__ */ j("li", {
						"data-step-kind": t.kind,
						className: "flex gap-2 min-w-0",
						children: [
							/* @__PURE__ */ A("span", {
								className: "shrink-0 text-code-muted tabular-nums",
								children: _t(t.at)
							}),
							/* @__PURE__ */ A("span", {
								"aria-hidden": "true",
								className: e("shrink-0 w-3", r ? "text-code-blue animate-pulse" : t.kind === "error" ? "text-code-red" : t.kind === "gate" ? "text-code-peach" : t.kind === "tool" || t.kind === "result" || t.kind === "delivery" ? "text-code-green" : "text-code-muted"),
								children: r ? "◌" : kt[t.kind] ?? "·"
							}),
							t.kind === "gate" && t.gate ? /* @__PURE__ */ A(Nt, { step: t }) : t.kind === "delivery" && t.delivery ? /* @__PURE__ */ A(Pt, { step: t }) : /* @__PURE__ */ j(k, { children: [t.tool && /* @__PURE__ */ A("span", {
								className: "shrink-0 text-code-text",
								children: t.tool
							}), /* @__PURE__ */ A("span", {
								className: e("min-w-0 break-words", t.kind === "error" ? "text-code-red" : "text-code-subtle"),
								children: t.text
							})] })
						]
					}, `${t.at}-${n}`);
				})]
			}),
			F && /* @__PURE__ */ A(Mt, {
				computer: t,
				question: F,
				paneId: o,
				viaHost: !!a
			}),
			/* @__PURE__ */ j("div", {
				className: "shrink-0 flex items-center gap-2 px-3 py-1 border-t border-code-border text-[11px] text-code-muted",
				children: [
					/* @__PURE__ */ j("span", {
						"data-testid": "agent-pane-tally",
						className: "tabular-nums",
						children: [
							E - T,
							" done",
							T > 0 && ` · ${T} running`,
							P && " · held at a gate",
							N && " · failed"
						]
					}),
					/* @__PURE__ */ A("span", { className: "flex-1" }),
					O != null && /* @__PURE__ */ j("span", {
						className: "tabular-nums",
						title: "Since this run's first step",
						children: [p ? "⟳ " : "", vt(ee ?? (p ? m : M) - O)]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/components/compute/lib/shellProtocol.ts
var Z = {
	STDIN: 0,
	STDOUT: 1,
	STDERR: 2,
	STATUS: 3,
	RESIZE: 4,
	HEARTBEAT: 5,
	CLOSE: 255
}, It = 65536, Lt = 29, Rt = 3e4, zt = 5;
function Q(e, t) {
	let n = t ?? /* @__PURE__ */ new Uint8Array(), r = new Uint8Array(n.length + 1);
	return r[0] = e, r.set(n, 1), r;
}
function Bt(e, t) {
	return Q(Z.RESIZE, new TextEncoder().encode(JSON.stringify({
		width: e,
		height: t
	})));
}
function Vt(e) {
	switch (e) {
		case 1e3: return {
			retry: !1,
			text: "shell exited"
		};
		case 1001: return {
			retry: !0,
			text: "server going away — reconnecting"
		};
		case 1003: return {
			retry: !1,
			text: "protocol error (binary frames only)"
		};
		case 1006: return {
			retry: !0,
			text: "connection lost — reconnecting"
		};
		case 1008: return {
			retry: !0,
			text: "session limit reached — reconnecting"
		};
		case 1009: return {
			retry: !1,
			text: "frame too large — paste under 64 KB"
		};
		case 1011: return {
			retry: !0,
			text: "server error — reconnecting"
		};
		case 4e3: return {
			retry: !1,
			text: "attached from another client"
		};
		default: return {
			retry: !1,
			text: `closed (${e})`
		};
	}
}
function Ht(e, t) {
	return e === 1006 && t >= 5 ? "could not connect — the runtime may already hold 10 shells; close one and retry" : null;
}
function Ut(e) {
	let t = (e.details?.causes ?? []).find((e) => e.reason === "ExitCode")?.message;
	if (t == null) return null;
	let n = Number.parseInt(t, 10);
	return Number.isNaN(n) ? null : n;
}
//#endregion
//#region src/components/compute/components/ShellTerminal.tsx
function Wt(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function Gt(e) {
	e && (e.onopen = null, e.onmessage = null, e.onclose = null, e.onerror = null, e.close());
}
function Kt(e, t) {
	let n = {
		background: "#1e1e2e",
		foreground: "#cdd6f4",
		cursor: "#a6e3a1",
		selectionBackground: "#45475a"
	};
	if (typeof globalThis.getComputedStyle != "function" || typeof document > "u") return e ? {
		...n,
		background: e
	} : n;
	let r = globalThis.getComputedStyle(t ?? document.documentElement), i = (e, t) => r.getPropertyValue(e).trim() || t;
	return {
		background: e ?? i("--color-terminal-bg", n.background),
		foreground: i("--color-terminal-fg", n.foreground),
		cursor: i("--color-terminal-cursor", n.cursor),
		selectionBackground: i("--color-terminal-selection", n.selectionBackground)
	};
}
var qt = b(function({ sessionId: t, shellId: n, label: r, cwd: i, onExit: a, height: o = 460, chrome: s = !0, fillHeight: c = !1, autoConnect: l = !1, onStatus: u, background: d, className: f }, p) {
	let { client: h, computers: g } = $(), y = D(null);
	C(() => {
		let e = () => b.current, t = () => {
			let t = e();
			t && (t.options.theme = Kt(d, y.current));
		}, n = typeof MutationObserver == "function" ? new MutationObserver(t) : null;
		n?.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme", "class"]
		});
		let r = typeof globalThis.matchMedia == "function" ? globalThis.matchMedia("(prefers-color-scheme: dark)") : null;
		return r?.addEventListener?.("change", t), () => {
			n?.disconnect(), r?.removeEventListener?.("change", t);
		};
	}, [d]);
	let b = D(null), S = D(null), T = D(null), E = D(n), N = D(a);
	N.current = a;
	let P = D(u);
	P.current = u;
	let F = D(null), I = D(0), L = D(!1), R = D(null), z = D(!1), [B, V] = O("idle"), [H, U] = O(""), W = x(async () => {
		let e = b.current;
		if (!e || z.current) return;
		R.current &&= (clearTimeout(R.current), null), V("connecting"), U(""), P.current?.("connecting");
		let n;
		try {
			let e = await h.getShellUrl(t, E.current);
			n = e.url, e.shellId && (E.current = e.shellId);
		} catch (e) {
			V("error"), U(e instanceof Error ? e.message : "could not mint a shell URL"), P.current?.("error");
			return;
		}
		if (z.current) return;
		Gt(T.current), T.current = null;
		let r = new WebSocket(n);
		r.binaryType = "arraybuffer", T.current = r, r.onopen = () => {
			I.current = 0, L.current = !1, V("live"), P.current?.("ready");
			let t = S.current;
			t && (t.fit(), r.send(Bt(e.cols, e.rows))), i && r.send(Q(Z.STDIN, new TextEncoder().encode(`cd ${i} 2>/dev/null || true\n`))), e.focus();
		}, r.onmessage = (t) => {
			let n = new Uint8Array(t.data);
			if (n.length === 0) return;
			let i = n[0], a = n.subarray(1);
			if (i === Z.STDOUT || i === Z.STDERR) {
				e.write(a), P.current?.("busy", !0), F.current && clearTimeout(F.current), F.current = setTimeout(() => P.current?.("ready"), 700);
				return;
			}
			if (i === Z.STATUS) {
				try {
					let e = JSON.parse(new TextDecoder().decode(a));
					if (e.metadata?.shellId) {
						E.current = e.metadata.shellId;
						let t = e.metadata.bytesDropped;
						U(e.metadata.reconnected ? `reattached${t ? ` · ${t} bytes lost while away` : ""}` : "new shell");
						return;
					}
					N.current?.(Ut(e));
				} catch {}
				return;
			}
			i === Z.CLOSE && r.close();
		}, r.onclose = (e) => {
			if (T.current = null, L.current) {
				V("detached"), U("detached — shell still running"), P.current?.("detached");
				return;
			}
			let t = Vt(e.code);
			if (U(t.text), t.retry && I.current < 5 && !z.current) {
				I.current += 1, V("connecting"), R.current = setTimeout(() => void W(), Math.min(500 * 2 ** I.current, 8e3));
				return;
			}
			V(e.code === 1e3 ? "closed" : "error"), P.current?.(e.code === 1e3 ? "detached" : "error");
			let n = Ht(e.code, I.current);
			n && U(n);
		}, r.onerror = () => {};
	}, [
		h,
		t,
		i
	]);
	C(() => {
		if (!y.current) return;
		z.current = !1;
		let e = new M({
			convertEol: !1,
			cursorBlink: !0,
			fontSize: 12,
			fontFamily: "\"Fira Code\", ui-monospace, SFMono-Regular, Menlo, monospace",
			theme: Kt(d, y.current),
			scrollback: 5e3
		}), t = new ee();
		e.loadAddon(t), e.open(y.current), t.fit(), b.current = e, S.current = t;
		let n = e.onData((t) => {
			let n = T.current;
			if (!n || n.readyState !== WebSocket.OPEN) return;
			let r = new TextEncoder().encode(t);
			if (r.length === 1 && r[0] === 29) {
				L.current = !0, n.close();
				return;
			}
			if (r.length > 65536) {
				e.write("\r\n\x1B[33m[paste too large — split into chunks under 64 KB]\x1B[0m\r\n");
				return;
			}
			n.send(Q(Z.STDIN, r));
		}), r = e.onResize(({ cols: e, rows: t }) => {
			let n = T.current;
			n?.readyState === WebSocket.OPEN && n.send(Bt(e, t));
		}), i = () => t.fit();
		globalThis.addEventListener("resize", i);
		let a = typeof ResizeObserver == "function" ? new ResizeObserver(() => t.fit()) : null;
		a && y.current && a.observe(y.current);
		let o = setInterval(() => {
			let e = T.current;
			e?.readyState === WebSocket.OPEN && e.send(Q(Z.HEARTBEAT));
		}, Rt);
		return () => {
			z.current = !0, R.current && clearTimeout(R.current), F.current && clearTimeout(F.current), clearInterval(o), globalThis.removeEventListener("resize", i), a?.disconnect(), n.dispose(), r.dispose(), Gt(T.current), T.current = null, e.dispose(), b.current = null;
		};
	}, []), C(() => {
		l && B === "idle" && W();
	}, [
		l,
		B,
		W
	]);
	let G = x(() => {
		L.current = !0, T.current?.close();
	}, []), te = x(() => {
		let e = T.current;
		e?.readyState === WebSocket.OPEN && e.send(Q(Z.CLOSE));
	}, []);
	w(p, () => ({
		send: (e) => {
			let t = T.current;
			if (!t || t.readyState !== WebSocket.OPEN) return !1;
			let n = new TextEncoder().encode(e);
			return n.length > 65536 ? !1 : (t.send(Q(Z.STDIN, n)), !0);
		},
		detach: G,
		kill: te,
		focus: () => b.current?.focus(),
		refit: () => S.current?.fit(),
		connect: () => void W()
	}), [
		W,
		G,
		te
	]);
	let K = B === "live", q = v(g.find((e) => e.sessionId === t)) === "running" && !!g.find((e) => e.sessionId === t), ne = _[K ? "ready" : B === "error" ? "error" : B === "detached" || B === "closed" ? "detached" : "connecting"];
	return /* @__PURE__ */ j("div", {
		style: d ? { background: d } : void 0,
		className: e("flex flex-col", d ? "" : "bg-terminal-bg", c ? "h-full min-h-0" : "rounded-lg overflow-hidden border border-code-border", f),
		children: [
			s && /* @__PURE__ */ j(m, {
				active: q,
				intensity: "low",
				seed: Wt(t),
				className: "flex items-center gap-2 px-3 py-2 border-b border-code-border shrink-0",
				"data-testid": "shell-terminal-particles",
				children: [
					/* @__PURE__ */ A("span", {
						className: "text-[11px] font-semibold text-code-text",
						children: r ?? "terminal"
					}),
					/* @__PURE__ */ j("span", {
						className: e("text-[10px]", K ? "text-code-green" : B === "error" ? "text-code-red" : "text-code-muted"),
						title: ne.help,
						children: [B, H ? ` · ${H}` : ""]
					}),
					/* @__PURE__ */ A("span", { className: "flex-1" }),
					E.current && /* @__PURE__ */ A("span", {
						className: "text-[9.5px] text-code-muted font-mono hidden md:inline",
						children: E.current
					}),
					K ? /* @__PURE__ */ j(k, { children: [/* @__PURE__ */ A("button", {
						"data-ui-part": "",
						type: "button",
						onClick: G,
						title: "Leave the shell running (Ctrl-])",
						className: "text-[10px] px-2 py-0.5 rounded border border-code-border text-code-muted hover:text-code-text cursor-pointer bg-transparent",
						children: "detach"
					}), /* @__PURE__ */ A("button", {
						"data-ui-part": "",
						type: "button",
						onClick: te,
						title: "Kill the shell — it cannot be reattached",
						className: "text-[10px] px-2 py-0.5 rounded border border-code-border text-code-muted hover:text-code-red cursor-pointer bg-transparent",
						children: "kill"
					})] }) : /* @__PURE__ */ A("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => void W(),
						disabled: B === "connecting",
						className: "text-[10px] px-2 py-0.5 rounded border border-code-border text-code-green hover:bg-code-panel cursor-pointer bg-transparent disabled:cursor-not-allowed disabled:opacity-50",
						children: B === "connecting" ? "connecting" : B === "detached" || B === "closed" ? "reattach" : "connect"
					})
				]
			}),
			!s && B !== "live" && /* @__PURE__ */ j("div", {
				className: "px-3 py-1 text-[10px] border-b border-code-border flex items-center gap-2 shrink-0",
				children: [/* @__PURE__ */ j("span", {
					className: B === "error" ? "text-code-red" : "text-code-subtle",
					children: [B, H ? ` · ${H}` : ""]
				}), B !== "connecting" && /* @__PURE__ */ A("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => void W(),
					className: "text-code-green bg-transparent border-none cursor-pointer p-0 hover:underline",
					children: B === "idle" ? "connect" : "reattach"
				})]
			}),
			/* @__PURE__ */ A("div", {
				ref: y,
				"data-ui-code-surface": "terminal",
				style: c ? void 0 : { height: o },
				className: e("px-2 py-1", c && "flex-1 min-h-0")
			})
		]
	});
}), Jt = {
	id: "shell",
	label: "shell",
	description: "A real terminal on this computer.",
	quota: "shell",
	inputSuffix: "\n",
	statusMode: "pty",
	icon: /* @__PURE__ */ A(i, { size: 14 }),
	title: "Shell",
	appliesTo: (e) => !tt(e),
	render: (e) => /* @__PURE__ */ A($t, { ...e })
}, Yt = {
	id: "tail",
	label: "tail",
	description: "Watch what is running here, including runs started elsewhere. Costs no shell slot.",
	statusMode: "read-only",
	icon: /* @__PURE__ */ A(s, { size: 14 }),
	title: "Activity",
	render: ({ computer: e, registerPane: t, events: n, log: r }) => /* @__PURE__ */ A(Je, {
		computer: e,
		registerPane: t,
		events: n,
		log: r
	})
}, Xt = {
	id: "logs",
	label: "logs",
	title: "Bot logs",
	description: "Follow this computer’s output as log lines. Pause, filter and search. Costs no shell slot.",
	statusMode: "read-only",
	icon: /* @__PURE__ */ A(r, { size: 14 }),
	render: ({ computer: e, registerPane: t, events: n, log: r }) => /* @__PURE__ */ A(Tt, {
		computer: e,
		registerPane: t,
		events: n,
		log: r
	})
}, Zt = {
	id: "agent",
	label: "agent",
	title: "Agent",
	description: "Watch the agent’s current run step by step. Costs no shell slot.",
	statusMode: "watching",
	icon: /* @__PURE__ */ A(o, { size: 14 }),
	render: ({ computer: e, registerPane: t, events: n, log: r, subject: i, paneId: a }) => /* @__PURE__ */ A(Ft, {
		computer: e,
		registerPane: t,
		events: n,
		log: r,
		subject: i,
		paneId: a
	})
}, Qt = [
	Jt,
	Yt,
	Xt,
	Zt
];
function $t({ computer: e, paneId: t, registerPane: n }) {
	let r = D(null);
	return C(() => (n({
		send: (e) => r.current?.send(e) ?? !1,
		focus: () => r.current?.focus()
	}), () => n(null)), [n]), /* @__PURE__ */ A(qt, {
		ref: r,
		sessionId: e.sessionId,
		shellId: t,
		label: e.label,
		chrome: !1,
		fillHeight: !0,
		autoConnect: !0
	});
}
//#endregion
//#region src/components/compute/context/ComputeContext.tsx
var en = y(null);
function tn({ children: e, client: t, clientOptions: n, computers: r, useFixtures: i = !0, pollIntervalMs: a = 5e3, canManage: o = !1, enabled: s = !0, models: c, projects: l, paneKinds: u = Qt, onNotify: d }) {
	let f = E(() => t ?? P(n), [t, n]), p = H({
		client: f,
		pollIntervalMs: s ? a : 0,
		enabled: s,
		...r ? { computers: r } : {},
		...i ? { fixtures: ye } : {}
	}), m = h({
		client: f,
		enabled: s,
		...l ? { projects: l } : {}
	}), _ = E(() => g(m.projects, p.computers), [m.projects, p.computers]), [v, y] = O(null), [b, x] = O(null);
	C(() => {
		if (!s) {
			y(null), x(null);
			return;
		}
		let e = !1;
		return f.getStatus().then((t) => {
			e || (y(t), x(null));
		}).catch((t) => {
			e || (x(t instanceof Error ? t.message : "Runtime status unavailable"), i && y(be));
		}), () => {
			e = !0;
		};
	}, [
		f,
		i,
		s
	]), C(() => {
		p.source === "fixture" || p.isLoading || ae(p.computers.map((e) => e.sessionId));
	}, [
		p.computers,
		p.source,
		p.isLoading
	]);
	let S = c ?? xe, w = E(() => {
		let e = v?.allowedModels;
		return !e || e.length === 0 ? S : S.filter((t) => e.includes(t.id));
	}, [S, v?.allowedModels]), T = E(() => ({
		client: f,
		computers: p.computers,
		source: p.source,
		isLoading: p.isLoading,
		error: p.error,
		runtime: v,
		runtimeError: b,
		models: w,
		projects: _,
		projectsAbsent: m.absent,
		canManage: o,
		paneKinds: u,
		refresh: p.refresh,
		create: p.create,
		rename: p.rename,
		remove: p.remove,
		stop: p.stop,
		notify: d ?? (() => {})
	}), [
		f,
		p,
		v,
		b,
		w,
		_,
		m.absent,
		o,
		u,
		d
	]);
	return /* @__PURE__ */ A(en.Provider, {
		value: T,
		children: e
	});
}
function $() {
	let e = S(en);
	if (!e) throw Error("useCompute must be used within a ComputeProvider");
	return e;
}
function nn() {
	return S(en);
}
//#endregion
export { De as $, bt as A, L as At, it as B, _t as C, _e as Ct, Dt as D, R as Dt, St as E, H as Et, ct as F, tt as G, Qe as H, ut as I, Je as J, et as K, dt as L, ft as M, P as Mt, ot as N, Ot as O, F as Ot, at as P, Oe as Q, rt as R, xt as S, pe as St, vt as T, he as Tt, $e as U, Ye as V, Xe as W, je as X, Le as Y, Re as Z, Bt as _, ae as _t, Qt as a, Se as at, Ft as b, me as bt, Yt as c, Ce as ct, Rt as d, ge as dt, Te as et, It as f, de as ft, Q as g, oe as gt, Vt as h, se as ht, Zt as i, ye as it, st as j, z as jt, yt as k, I as kt, qt as l, W as lt, Z as m, ie as mt, $ as n, Ee as nt, Xt as o, xe as ot, zt as p, le as pt, Ze as q, nn as r, Ae as rt, Jt as s, be as st, tn as t, ke as tt, Lt as u, ce as ut, Ht as v, ue as vt, Et as w, re as wt, Tt as x, ve as xt, Ut as y, fe as yt, nt as z };
