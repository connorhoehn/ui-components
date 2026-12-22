import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { C as r, c as i, gt as a, t as o, x as s } from "./Icons-CnBzfq1Z.js";
import { t as c } from "./SearchInput-OINATXPH.js";
import { t as l } from "./DropdownMenu-g9hDTieS.js";
import { t as u } from "./Link-Ck34hHmc.js";
import { t as d } from "./StatusDot-Bewx0y-8.js";
import { t as f } from "./InlineAlert-B5_UBjJE.js";
import { t as p } from "./LogStream-D9wW0f7_.js";
import { t as m } from "./RisingParticles-DwZukVgb.js";
import { i as h, r as g } from "./useComputeProjects-ZSazDRet.js";
import { a as _, s as v } from "./PaneStatusLine-BBCWpzyK.js";
import { Fragment as y, createContext as b, forwardRef as x, memo as S, useCallback as C, useContext as w, useEffect as T, useImperativeHandle as ee, useLayoutEffect as E, useMemo as D, useRef as O, useState as k } from "react";
import { Fragment as A, jsx as j, jsxs as M } from "react/jsx-runtime";
import { Terminal as te } from "@xterm/xterm";
import { FitAddon as ne } from "@xterm/addon-fit";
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
	let [o, s] = k(() => n ?? (B().length > 0 ? B() : r ?? [])), [c, l] = k(n ? "provided" : B().length > 0 ? "remote" : r?.length ? "fixture" : "remote"), [u, d] = k(!n), [f, p] = k(null), m = O(0), h = O(!1), g = C(async () => {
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
	return T(() => {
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
		create: C(async (t) => {
			let n = await e.createComputer(t);
			return V([...B().filter((e) => e.id !== n.id), n]), await g(), n;
		}, [e, g]),
		rename: C(async (t, n) => {
			await e.renameComputer(t, n), await g();
		}, [e, g]),
		remove: C(async (t) => {
			await e.removeComputer(t), V(B().filter((e) => e.id !== t)), await g();
		}, [e, g]),
		stop: C(async (t) => {
			await e.stopSession(t), await g();
		}, [e, g])
	};
}
//#endregion
//#region src/components/compute/lib/dockStore.ts
var U = "output:", re = 8, W = {
	x: 120,
	y: 120,
	width: 860,
	height: 480,
	dockHeight: 360
};
function ie() {
	let e = {
		mode: "hidden",
		shells: [],
		activeId: null,
		geometry: W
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
				...W,
				...n.geometry ?? {}
			}
		};
	} catch {
		return e;
	}
}
var G = ie(), ae = /* @__PURE__ */ new Set();
function oe() {
	try {
		globalThis.localStorage?.setItem(F, JSON.stringify({
			shells: G.shells.filter((e) => e.kind !== "output"),
			activeId: G.activeId,
			geometry: G.geometry
		}));
	} catch {}
	for (let e of ae) e();
}
function K(e) {
	G = {
		...G,
		...e
	}, oe();
}
function se(e) {
	return ae.add(e), () => {
		ae.delete(e);
	};
}
function ce() {
	return G;
}
function le(e) {
	let t = new Set(e), n = G.shells.filter((e) => e.kind === "output" || t.has(e.sessionId));
	n.length !== G.shells.length && K({
		shells: n,
		activeId: n.some((e) => e.id === G.activeId) ? G.activeId : n[n.length - 1]?.id ?? null,
		mode: n.length === 0 ? "hidden" : G.mode
	});
}
function ue(e) {
	let t = G.shells.find((t) => t.kind !== "output" && t.sessionId === e.sessionId);
	if (t) return K({
		activeId: t.id,
		mode: G.mode === "hidden" ? "docked" : G.mode,
		...e.cwd && e.cwd !== t.cwd ? { shells: G.shells.map((n) => n.kind !== "output" && n.id === t.id ? {
			...n,
			cwd: e.cwd
		} : n) } : {}
	}), {
		ok: !0,
		id: t.id
	};
	if (G.shells.length >= 8) return K({ mode: G.mode === "hidden" ? "docked" : G.mode }), {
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
	return K({
		shells: [...G.shells, n],
		activeId: n.id,
		mode: G.mode === "hidden" ? "docked" : G.mode
	}), {
		ok: !0,
		id: n.id
	};
}
function de(e) {
	let t = e.id.startsWith("output:") ? e.id : `${U}${e.id}`, n = {
		command: e.command,
		lines: e.lines,
		running: e.running ?? !1,
		...e.exitCode === void 0 ? {} : { exitCode: e.exitCode },
		...e.onOpenShell ? { onOpenShell: e.onOpenShell } : {}
	}, r = G.mode === "hidden" ? "docked" : G.mode, i = G.shells.find((e) => e.kind === "output" && e.id === t);
	if (i) return K({
		activeId: i.id,
		mode: r,
		shells: G.shells.map((t) => t.kind === "output" && t.id === i.id ? {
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
	if (G.shells.length >= 8) return K({ mode: r }), {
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
	return K({
		shells: [...G.shells, a],
		activeId: a.id,
		mode: r
	}), {
		ok: !0,
		id: a.id
	};
}
function fe(e) {
	let t = G.shells.filter((t) => t.id !== e);
	K({
		shells: t,
		activeId: G.activeId === e ? t[t.length - 1]?.id ?? null : G.activeId,
		mode: t.length === 0 ? "hidden" : G.mode
	});
}
function pe(e) {
	K({
		activeId: e,
		shells: G.shells.map((t) => t.id === e ? {
			...t,
			unread: !1
		} : t)
	});
}
function me(e, t, n = !1) {
	let r = !1, i = G.shells.map((i) => {
		if (i.kind === "output" || i.id !== e) return i;
		let a = n && G.activeId !== e ? !0 : i.unread;
		return i.status === t && i.unread === a ? i : (r = !0, {
			...i,
			status: t,
			unread: a
		});
	});
	r && K({ shells: i });
}
function he(e) {
	if (G.shells.length < 2) return;
	let t = G.shells.findIndex((e) => e.id === G.activeId), n = G.shells[(t + e + G.shells.length) % G.shells.length];
	n && pe(n.id);
}
function ge(e) {
	let t = G.shells[e];
	t && pe(t.id);
}
function _e(e) {
	K({ mode: e });
}
function ve(e) {
	K({ mode: e ? G.mode === "hidden" ? "docked" : G.mode : "hidden" });
}
function ye() {
	K({ mode: G.mode === "floating" ? "docked" : "floating" });
}
function be() {
	let e = [
		"docked",
		"grid",
		"stack",
		"floating"
	];
	K({ mode: e[(e.indexOf(G.mode) + 1) % e.length] ?? "docked" });
}
function xe(e) {
	return e === "grid" || e === "stack";
}
function Se(e) {
	K({ geometry: {
		...G.geometry,
		...e
	} });
}
//#endregion
//#region src/components/compute/fixtures/computeFixture.ts
var q = (e) => `demo-session-${e}-0000000000000000`.slice(0, 40), Ce = [
	{
		id: "demo-1",
		label: "demo-alpha",
		sessionId: q("alpha"),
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
		sessionId: q("bravo"),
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
		sessionId: q("charlie"),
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
		sessionId: q("delta"),
		createdAt: "2026-08-25T18:20:00.000Z",
		status: "stopped"
	}
], we = {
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
}, Te = [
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
], Ee = [{
	id: "demo-machine-1",
	label: "demo-macbook",
	status: "connected",
	platform: "darwin/arm64",
	sessions: [{
		id: q("local-a"),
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
		id: q("local-b"),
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
		id: q("local-c"),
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
}], De = {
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
}, Oe = /* @__PURE__ */ new Set([
	"pending",
	"in_progress",
	"completed"
]);
function ke(e) {
	let t = e.todos;
	if (!Array.isArray(t)) return null;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") continue;
		let t = e, r = typeof t.content == "string" ? t.content.trim() : "";
		if (!r) continue;
		let i = Oe.has(t.status) ? t.status : "pending", a = typeof t.activeForm == "string" && t.activeForm.trim() ? t.activeForm.trim() : void 0;
		n.push({
			content: r,
			status: i,
			...a ? { activeForm: a } : {}
		});
	}
	return n;
}
function Ae(e, t) {
	if (e === "TodoWrite") {
		let n = ke(t);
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
		text: Ne(e, t)
	};
}
var J = (e) => typeof e == "string" && e.trim() ? e.trim() : void 0;
function je(e) {
	let t = {
		gate: J(e.gate) ?? "budget",
		error: J(e.error) ?? "the dispatch was refused",
		...J(e.confirmFlag) ? { confirmFlag: J(e.confirmFlag) } : {},
		...J(e.workItemId) ? { workItemId: J(e.workItemId) } : {},
		...J(e.workItemTitle) ? { workItemTitle: J(e.workItemTitle) } : {}
	}, n = [`Held at the ${t.gate} gate`, t.error];
	return t.confirmFlag && n.push(`needs ${t.confirmFlag}`), {
		kind: "gate",
		text: n.join(" · "),
		gate: t
	};
}
function Me(e) {
	let t = typeof e.prNumber == "number" && Number.isFinite(e.prNumber) ? e.prNumber : void 0, n = {
		title: J(e.title) ?? "Change captured",
		...J(e.workItemId) ? { workItemId: J(e.workItemId) } : {},
		...J(e.branch) ? { branch: J(e.branch) } : {},
		...J(e.commitSha) ? { commitSha: J(e.commitSha) } : {},
		...J(e.prUrl) ? { prUrl: J(e.prUrl) } : {},
		...t === void 0 ? {} : { prNumber: t },
		...J(e.captureId) ? { captureId: J(e.captureId) } : {}
	}, r = ["Change posted for review", n.title];
	return n.commitSha && r.push(n.commitSha.slice(0, 7)), n.prNumber === void 0 ? n.prUrl && r.push(n.prUrl) : r.push(`PR #${n.prNumber}`), {
		kind: "delivery",
		text: r.join(" · "),
		delivery: n
	};
}
function Ne(e, t) {
	let n = (...e) => {
		for (let n of e) {
			let e = t[n];
			if (typeof e == "string" && e.length > 0) return e;
		}
		return null;
	}, r = (n("file_path", "path", "notebook_path", "command", "pattern", "url", "query", "prompt") ?? n("description") ?? "").replace(/\s+/g, " ").trim();
	return r ? r.length > 96 ? `${r.slice(0, 95)}…` : r : e;
}
function Pe({ client: e, maxSteps: t = 400, onEvent: n }) {
	let [r, i] = k([]), [a, o] = k(!1), [s, c] = k(0), [l, u] = k(null), [d, f] = k(null), p = O(null), m = O(n);
	m.current = n;
	let h = C((e) => {
		i((n) => {
			let r = [...n, {
				...e,
				at: Date.now()
			}];
			return r.length > t ? r.slice(r.length - t) : r;
		});
	}, [t]), g = C(() => {
		i([]), u(null), f(null), c(0);
	}, []), _ = C(() => {
		p.current?.abort(), p.current = null, o(!1);
	}, []);
	return {
		steps: r,
		isRunning: a,
		toolCount: s,
		result: l,
		error: d,
		run: C(async (t, n) => {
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
							h(Ae(t, e.input ?? {})), c((e) => e + 1);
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
function Fe(e) {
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
			n.push(Ae(t, e.input ?? {}));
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
		steps: [je(e)],
		running: !1
	};
	if (t === "delivery") return { steps: [Me(e)] };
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
var Ie = 2e4, Le = (e) => e.length > Ie ? `${e.slice(0, Ie)}\n…` : e;
function Re(e) {
	return typeof e == "string" ? e : Array.isArray(e) ? e.map((e) => typeof e?.text == "string" ? e.text : "").filter(Boolean).join("\n") : "";
}
var ze = (e) => {
	let t = e.message?.content;
	return Array.isArray(t) ? t : [];
};
function Be(e) {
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
		if (typeof n == "string" && n.trim()) return Le(n.trim());
	}
	return "";
}
function Ve(e, t, n) {
	if (t.type === "user") {
		let r = null;
		for (let i of ze(t)) {
			if (i.type !== "tool_result") continue;
			let t = i.tool_use_id, a = i.tool_name, o = r ?? [...e], s = (e) => e.kind === "tool" && !e.outcome, c = typeof t == "string" ? o.findIndex((e) => s(e) && e.callId === t) : -1;
			c < 0 && typeof t != "string" && (c = o.findIndex((e) => s(e) && (typeof a != "string" || e.tool === a))), !(c < 0) && (o[c] = {
				...o[c],
				outcome: {
					ok: i.is_error !== !0,
					text: Le(Re(i.content).trim()),
					at: n
				}
			}, r = o);
		}
		return r ?? [...e];
	}
	let r = Fe(t).steps.map((e) => ({
		...e,
		at: n
	}));
	if (t.type === "assistant") {
		let e = ze(t).filter((e) => e.type === "tool_use"), n = 0;
		for (let t of r) {
			if (t.kind !== "tool") continue;
			let r = e[n++], i = Be(r?.input ?? {});
			i && (t.full = i), typeof r?.id == "string" && (t.callId = r.id);
		}
	}
	for (let e of r) e.kind !== "result" || !e.result || typeof t.total_cost_usd == "number" || (e.text = `${e.result.turns} turns · ${(e.result.durationMs / 1e3).toFixed(0)}s`);
	return [...e, ...r];
}
function Y({ client: e, boxId: t, maxSteps: n = 300, enabled: r = !0, source: i, results: a = !1 }) {
	let [o, s] = k([]), [c, l] = k(!1), [u, d] = k(!1), [f, p] = k(null), [m, h] = k(null), g = O(n);
	g.current = n;
	let _ = O(i);
	_.current = i;
	let v = i?.id ?? null;
	return T(() => {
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
				reduced: Fe(e)
			}));
			a ? s((e) => n(t.reduce((e, t) => Ve(e, t.frame, t.at), e))) : t.some((e) => e.reduced.steps.length > 0) && s((e) => n([...e, ...t.flatMap((e) => e.reduced.steps.map((t) => ({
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
var He = (e) => e.replace(/\u001b\[[0-9;?]*[a-zA-Z]/g, "").replace(/\r\n?/g, "\n");
function Ue(e) {
	return He(e.text).split("\n").map((e) => e.trimEnd()).filter((e) => e.trim());
}
function We(e, t, n) {
	return e.length <= n ? e : t ? e.slice(-n) : e.slice(0, n);
}
var Ge = 8;
function Ke(e) {
	return e.some((e) => e.outcome?.text) ? e.flatMap((e) => {
		if (!e.outcome?.text) return [e];
		let { ok: t, at: n } = e.outcome, r = Ue(e.outcome), i = We(r, !t, Ge), a = r.length > i.length ? [`… ${r.length - i.length} more lines`] : [];
		return [e, {
			kind: "text",
			text: (t ? [...i, ...a] : [...a, ...i]).join("\n"),
			at: n,
			output: t ? "ok" : "failed"
		}];
	}) : e;
}
//#endregion
//#region src/components/compute/components/LogText.tsx
var qe = new RegExp([
	"(?<path>(?:[\\w@.*-]*/)*[\\w@.*-]+\\.(?:tsx?|jsx?|mjs|cjs|json|mdx?|py|go|rs|sql|css|html|ya?ml|toml|sh|txt|log|snap)\\b(?::\\d+(?::\\d+)?)?|(?:\\.{0,2}/)?(?:[\\w@.-]+/){2,}[\\w@.*-]*|(?:\\./|\\.\\./)[\\w@.*/-]+|\\b(?:src|test|tests|lib|docs|scripts)/[\\w@.*/-]*)",
	"(?<fail>\\bFAIL(?:ED)?\\b|[×✗]|\\b[1-9]\\d* (?:failed|failing|failures?|errors?)\\b|\\bfail [1-9]\\d*|\\b(?:[A-Z]\\w*)?Error\\b|\\bExit code [1-9]\\d*)",
	"(?<pass>\\bPASS(?:ED)?\\b|✓|\\b\\d+ (?:passed|passing)\\b|\\bpass [1-9]\\d*|\\b0 (?:failed|failures|errors)\\b)",
	"(?<unit>\\b\\d[\\d.,]*(?:ms|s|m|%|k|x| ?[KMG]B)(?![\\w]))",
	"(?<flag>(?:^|\\s)--?[a-zA-Z][\\w-]*)"
].join("|"), "g"), Je = {
	path: "text-code-blue",
	fail: "text-code-red",
	pass: "text-code-green",
	unit: "text-code-yellow",
	flag: "text-code-peach"
}, Ye = S(function({ text: e }) {
	let t = [], n = 0;
	for (let r of e.matchAll(qe)) {
		let i = Object.entries(r.groups ?? {}).find(([, e]) => e !== void 0)?.[0];
		!i || !r[0] || (r.index > n && t.push(/* @__PURE__ */ j(y, { children: e.slice(n, r.index) }, n)), t.push(/* @__PURE__ */ j("span", {
			"data-log-token": i,
			className: Je[i],
			children: r[0]
		}, `${r.index}t`)), n = r.index + r[0].length);
	}
	return n === 0 ? /* @__PURE__ */ j(A, { children: e }) : /* @__PURE__ */ M(A, { children: [t, e.slice(n)] });
}), Xe = {
	meta: "text-code-blue",
	text: "text-code-subtle",
	tool: "text-code-green",
	result: "text-code-mauve",
	error: "text-code-red",
	job: "text-code-blue",
	job_end: "text-code-green",
	gate: "text-code-peach",
	delivery: "text-code-green"
}, Ze = {
	meta: "›",
	text: "·",
	tool: "⚙",
	result: "✓",
	error: "✗",
	job: "▶",
	job_end: "✓",
	gate: "⚠",
	delivery: "⇪"
}, Qe = 200;
function $e(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function et({ computer: t, registerPane: r, events: i, log: a = "steps", colored: o = !1, bare: s = !1, className: c }) {
	let { client: l } = $(), d = Y({
		client: l,
		boxId: t.id,
		source: i,
		results: a === "results"
	}), f = D(() => Ke(d.steps), [d.steps]), p = {
		...d,
		steps: f
	}, h = O(null), g = O(!0), _ = O(0), [y, b] = k(!0), [x, S] = k(0);
	function C() {
		let e = h.current;
		e && (e.scrollTop = e.scrollHeight), g.current = !0, b(!0), S(0);
	}
	T(() => {
		if (r) return r({ focus: () => h.current?.focus() }), () => r(null);
	}, [r]), E(() => {
		let e = h.current, t = p.steps.length - _.current;
		_.current = p.steps.length, e && (g.current ? (e.scrollTop = e.scrollHeight, x !== 0 && S(0)) : t > 0 && S((e) => e + t));
	}, [p.steps]);
	let w = Math.max(0, p.steps.length - Qe), ee = w > 0 ? p.steps.slice(-200) : p.steps, A = v(t) === "running";
	return /* @__PURE__ */ M(m, {
		active: A,
		intensity: "low",
		seed: $e(t.id),
		className: e("flex flex-col h-full min-h-0 bg-code-bg", c),
		"data-testid": "tail-pane-particles",
		children: [!s && /* @__PURE__ */ M("div", {
			className: "shrink-0 flex items-center gap-2 px-2 py-1 border-b border-code-border",
			children: [
				/* @__PURE__ */ j(n, {
					size: "xs",
					mono: !0,
					tone: p.connected ? "success" : "neutral",
					dot: "static",
					children: p.connected ? "tailing" : "not connected"
				}),
				p.running && /* @__PURE__ */ j(n, {
					size: "xs",
					mono: !0,
					tone: "info",
					dot: "pulse",
					children: "running"
				}),
				/* @__PURE__ */ j("span", { className: "flex-1" }),
				/* @__PURE__ */ j("span", {
					className: "text-[10px] font-mono text-code-raised",
					children: "read-only"
				})
			]
		}), /* @__PURE__ */ M("div", {
			className: "relative flex-1 min-h-0",
			children: [/* @__PURE__ */ M("div", {
				ref: h,
				onScroll: (e) => {
					let t = e.currentTarget, n = t.scrollHeight - t.scrollTop - t.clientHeight < 32;
					g.current = n, b(n);
				},
				onKeyDown: (e) => {
					e.key === "End" && (e.preventDefault(), C());
				},
				tabIndex: 0,
				role: "log",
				"aria-label": `Activity on ${t.label}`,
				"data-testid": "tail-pane-log",
				className: "relative h-full overflow-y-auto px-2 py-1.5 font-mono text-[11px] leading-[1.5] flex flex-col gap-0.5 outline-none focus-visible:ring-1 focus-visible:ring-code-blue focus-visible:ring-inset",
				children: [
					w > 0 && /* @__PURE__ */ M("div", {
						"data-testid": "tail-pane-trimmed",
						className: "text-center text-code-raised py-0.5",
						children: [
							"· earlier steps trimmed (",
							w,
							") ·"
						]
					}),
					p.error && /* @__PURE__ */ j("div", {
						className: "text-code-red",
						children: p.error
					}),
					p.steps.length === 0 && !p.error ? /* @__PURE__ */ j("div", {
						className: "text-code-raised",
						children: t.currentTask ? `waiting for output · ${t.currentTask}` : "nothing running on this box — open a terminal pane to start something"
					}) : ee.map((t, r) => {
						if (t.kind === "job") return /* @__PURE__ */ M("div", {
							"data-testid": "tail-banner-job",
							className: "my-0.5 flex items-center gap-2 rounded border border-code-blue/40 bg-code-blue/10 px-2 py-1",
							children: [
								/* @__PURE__ */ j("span", {
									"aria-hidden": "true",
									className: "text-code-blue",
									children: "▶"
								}),
								/* @__PURE__ */ j("span", {
									className: "font-semibold text-code-blue break-words min-w-0",
									children: t.text
								}),
								t.jobKind && /* @__PURE__ */ j("span", {
									className: "ml-auto shrink-0 text-code-comment",
									children: t.jobKind
								})
							]
						}, r);
						if (t.kind === "job_end") {
							let n = t.jobOk !== !1;
							return /* @__PURE__ */ M("div", {
								"data-testid": "tail-banner-job-end",
								"data-ok": n,
								className: e("my-0.5 flex items-center gap-2 rounded border px-2 py-1 font-semibold", n ? "border-code-green/40 bg-code-green/10 text-code-green" : "border-code-red/40 bg-code-red/10 text-code-red"),
								children: [/* @__PURE__ */ j("span", {
									"aria-hidden": "true",
									children: n ? "✓" : "✗"
								}), /* @__PURE__ */ j("span", { children: t.text })]
							}, r);
						}
						if (t.kind === "error") return /* @__PURE__ */ M("div", {
							"data-testid": "tail-banner-error",
							className: "my-0.5 flex items-start gap-2 rounded border border-code-red/50 bg-code-red/15 px-2 py-1",
							children: [/* @__PURE__ */ j("span", {
								"aria-hidden": "true",
								className: "shrink-0 text-code-red",
								children: "✗"
							}), /* @__PURE__ */ j("span", {
								className: "min-w-0 break-words font-semibold text-code-red",
								children: t.text
							})]
						}, r);
						if (t.kind === "gate" && t.gate) return /* @__PURE__ */ M("div", {
							"data-testid": "tail-banner-gate",
							className: "my-0.5 flex items-start gap-2 rounded border border-code-peach/50 bg-code-peach/10 px-2 py-1",
							children: [/* @__PURE__ */ j("span", {
								"aria-hidden": "true",
								className: "shrink-0 text-code-peach",
								children: Ze.gate
							}), /* @__PURE__ */ M("span", {
								className: "min-w-0 break-words text-code-peach",
								children: [
									/* @__PURE__ */ M("span", {
										className: "font-semibold",
										children: [
											"Held at the ",
											t.gate.gate,
											" gate"
										]
									}),
									t.gate.workItemTitle && /* @__PURE__ */ M("span", {
										className: "text-code-subtle",
										children: [" · ", t.gate.workItemTitle]
									}),
									/* @__PURE__ */ j("span", {
										className: "block text-code-subtle",
										children: t.gate.error
									}),
									t.gate.confirmFlag && /* @__PURE__ */ M("span", {
										className: "block text-code-comment",
										children: ["needs ", t.gate.confirmFlag]
									})
								]
							})]
						}, r);
						if (t.kind === "delivery" && t.delivery) {
							let e = t.delivery;
							return /* @__PURE__ */ M("div", {
								"data-testid": "tail-banner-delivery",
								className: "my-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded border border-code-green/40 bg-code-green/10 px-2 py-1",
								children: [
									/* @__PURE__ */ j("span", {
										"aria-hidden": "true",
										className: "shrink-0 text-code-green",
										children: Ze.delivery
									}),
									/* @__PURE__ */ j("span", {
										className: "font-semibold text-code-green",
										children: "Change posted for review"
									}),
									/* @__PURE__ */ j("span", {
										className: "min-w-0 break-words text-code-subtle",
										children: e.title
									}),
									e.commitSha && /* @__PURE__ */ j(n, {
										size: "xs",
										mono: !0,
										palette: "code",
										tone: "neutral",
										children: e.commitSha.slice(0, 7)
									}),
									e.prUrl ? /* @__PURE__ */ j(u, {
										href: e.prUrl,
										external: !0,
										className: "text-code-blue",
										children: e.prNumber === void 0 ? "Open PR" : `PR #${e.prNumber}`
									}) : e.prNumber === void 0 ? null : /* @__PURE__ */ M("span", {
										className: "text-code-comment",
										children: ["PR #", e.prNumber]
									})
								]
							}, r);
						}
						if (t.kind === "result" && t.result) {
							let { turns: i, durationMs: o, costUsd: s } = t.result;
							return /* @__PURE__ */ M("div", {
								"data-testid": "tail-result-chips",
								className: "my-0.5 flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ j("span", {
										"aria-hidden": "true",
										className: e("shrink-0 w-3", Xe.result),
										children: Ze.result
									}),
									/* @__PURE__ */ M(n, {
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
									/* @__PURE__ */ M(n, {
										size: "xs",
										mono: !0,
										palette: "code",
										tone: "neutral",
										className: "tabular-nums",
										children: [(o / 1e3).toFixed(0), "s"]
									}),
									(a !== "results" || s > 0) && /* @__PURE__ */ M(n, {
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
						return /* @__PURE__ */ M("div", {
							className: "flex gap-1.5 min-w-0",
							children: [
								/* @__PURE__ */ j("span", {
									"aria-hidden": "true",
									className: e("shrink-0 w-3", Xe[t.kind]),
									children: Ze[t.kind]
								}),
								t.tool && /* @__PURE__ */ j("span", {
									className: e("shrink-0", o ? "text-code-mauve" : "text-code-comment"),
									children: t.tool
								}),
								/* @__PURE__ */ j("span", {
									className: e("min-w-0 break-words", t.output && "whitespace-pre-wrap", t.output === "failed" && !o ? "text-code-red" : o ? t.output || t.tool ? "text-code-subtle" : "text-code-text" : Xe[t.kind]),
									children: o ? /* @__PURE__ */ j(Ye, { text: t.text }) : t.text
								})
							]
						}, r);
					})
				]
			}), y ? /* @__PURE__ */ j("div", {
				"aria-hidden": "true",
				"data-testid": "tail-pane-following",
				className: "pointer-events-none absolute bottom-1.5 right-2 text-[10px] font-mono text-code-raised",
				children: "following"
			}) : x > 0 ? /* @__PURE__ */ M("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": "tail-pane-jump",
				onClick: C,
				className: "absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border border-code-blue/40 bg-code-blue/20 px-2.5 py-1 text-[10px] font-mono text-code-blue shadow-sm hover:bg-code-blue/30",
				children: [x, " new ↓"]
			}) : null]
		})]
	});
}
//#endregion
//#region src/components/compute/lib/fleetSummary.ts
var tt = [
	"running",
	"waiting",
	"error"
];
function nt(e) {
	return tt.includes(v(e));
}
function rt(e) {
	let t = 0, n = 0, r = 0, i = 0, a = 0;
	for (let o of e) {
		let e = v(o);
		nt(o) && (t += 1), e === "waiting" ? n += 1 : e === "running" ? r += 1 : e === "error" ? i += 1 : e === "provisioning" && (a += 1);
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
var it = {
	waiting: 0,
	error: 1,
	running: 2,
	provisioning: 3,
	idle: 4,
	stopped: 5
};
function at(e, t) {
	return it[v(e)] - it[v(t)];
}
function ot(e, t) {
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
function st(e) {
	return e.kind === "local";
}
//#endregion
//#region src/components/compute/context/LabInstructContext.ts
async function ct(e, t, n, r = 1500) {
	let i = n.filter((e) => !st(e)), a = n.length - i.length, o = (await Promise.all(i.map((n) => {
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
var lt = b(null);
function ut() {
	return w(lt);
}
//#endregion
//#region src/components/compute/lib/agentRun.ts
function dt(e) {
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
function ft(e, t) {
	return {
		id: e,
		subscribe: (e) => {
			let n = -Infinity;
			return t({
				connected: e.connected,
				error: (t) => e.error?.(t),
				events: (t) => {
					let r = [];
					for (let e of [...t].sort((e, t) => e.seq - t.seq)) e.seq <= n || (n = e.seq, r.push(dt(e)));
					r.length && e.frames(r);
				}
			});
		}
	};
}
var pt = {
	queued: "provisioning",
	running: "running",
	waiting: "waiting",
	done: "idle",
	failed: "error",
	stopped: "stopped"
};
function mt(e, t) {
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
			else if (d) for (let t of ht(e.id, r)) a.add(t);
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
function ht(e, t) {
	let n = /* @__PURE__ */ new Set(), r = [e];
	for (; r.length;) for (let e of t.get(r.pop()) ?? []) n.has(e.id) || (n.add(e.id), r.push(e.id));
	return n;
}
var gt = [
	{
		id: "design",
		label: "Design"
	},
	{
		id: "develop",
		label: "Develop"
	},
	{
		id: "test",
		label: "Test"
	},
	{
		id: "finish",
		label: "Finish"
	}
];
function _t(e) {
	if (e.steps?.length) return e.steps;
	let t = gt.findIndex((t) => t.id === e.step), n = e.state === "met";
	return t < 0 && !n ? [] : gt.map((e, r) => ({
		...e,
		state: n || r < t ? "done" : r === t ? "current" : "todo"
	}));
}
function vt(e) {
	let t = Math.floor(e / 6e4);
	return t < 1 ? `${Math.max(0, Math.floor(e / 1e3))}s` : t < 60 ? `${t}m` : `${Math.floor(t / 60)}h ${String(t % 60).padStart(2, "0")}m`;
}
function yt(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), n = (e) => String(e).padStart(2, "0");
	return t < 60 ? `${t}s` : t < 3600 ? `${Math.floor(t / 60)}m ${n(t % 60)}s` : `${Math.floor(t / 3600)}h ${n(Math.floor(t % 3600 / 60))}m`;
}
function bt(e) {
	return e >= 999950 ? `${(e / 1e6).toFixed(2)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}k` : String(Math.round(e));
}
function xt(e, t) {
	let n = Date.parse(e.startedAt ?? "");
	if (!Number.isFinite(n)) return null;
	let r = Date.parse(e.endedAt ?? "");
	return Number.isFinite(r) ? Math.max(0, r - n) : e.state === "done" || e.state === "failed" || e.state === "stopped" ? null : Math.max(0, t - n);
}
//#endregion
//#region src/components/compute/components/AgentLogRow.tsx
var St = 4, Ct = {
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
}, wt = "shrink-0 text-code-muted tabular-nums", Tt = S(function({ step: t, state: n, time: r, colored: i = !1 }) {
	let [a, o] = k(!1), s = Ct[n], c = t.full ?? t.text, l = c.replace(/\s+/g, " "), u = t.outcome ? Ue(t.outcome) : [], d = n === "failed", f = Math.max(0, u.length - St), p = a ? u : We(u, d, St), m = f > 0 && !a && /* @__PURE__ */ M("span", {
		className: "text-code-muted",
		children: [
			"… ",
			f,
			" more ",
			f === 1 ? "line" : "lines"
		]
	});
	return /* @__PURE__ */ M(A, { children: [/* @__PURE__ */ M("button", {
		"data-ui-part": "",
		type: "button",
		"aria-expanded": a,
		onClick: () => {
			globalThis.getSelection?.()?.toString() || o((e) => !e);
		},
		className: "flex gap-2 w-full min-w-0 p-0 m-0 bg-transparent border-none text-left font-[inherit] text-[length:inherit] leading-[inherit] cursor-pointer select-text rounded-sm hover:bg-code-surface/50 focus-visible:outline-1 focus-visible:outline-code-blue",
		children: [
			/* @__PURE__ */ j("span", {
				className: wt,
				children: r(t.at)
			}),
			/* @__PURE__ */ j("span", {
				"aria-hidden": "true",
				className: e("shrink-0 w-3", s.className),
				children: s.glyph
			}),
			/* @__PURE__ */ M("span", {
				className: "sr-only",
				children: [s.word, ": "]
			}),
			/* @__PURE__ */ j("span", {
				className: e("shrink-0", i ? "text-code-mauve" : "text-code-text"),
				children: t.tool
			}),
			/* @__PURE__ */ j("span", {
				className: e("min-w-0 text-code-subtle", a ? "whitespace-pre-wrap break-words" : "truncate"),
				children: i ? /* @__PURE__ */ j(Ye, { text: a ? c : l }) : a ? c : l
			})
		]
	}), t.outcome && p.length > 0 && /* @__PURE__ */ M("div", {
		"data-testid": "agent-log-output",
		"data-ok": t.outcome.ok,
		className: "flex gap-2 min-w-0 pt-1",
		children: [
			/* @__PURE__ */ j("span", {
				className: wt,
				children: r(t.outcome.at)
			}),
			/* @__PURE__ */ j("span", {
				"aria-hidden": "true",
				className: "shrink-0 w-3 text-code-muted",
				children: "·"
			}),
			/* @__PURE__ */ M("div", {
				className: e("min-w-0 flex-1 flex flex-col gap-0.5", d && !i ? "text-code-red" : "text-code-subtle"),
				children: [
					d && m,
					p.map((e, t) => /* @__PURE__ */ j("span", {
						className: a ? "whitespace-pre-wrap break-words" : "truncate whitespace-pre",
						children: i ? /* @__PURE__ */ j(Ye, { text: e }) : e
					}, t)),
					!d && m
				]
			})
		]
	})] });
});
//#endregion
//#region src/components/compute/components/AgentMarks.tsx
function Et({ value: t, active: n = !1, tone: r = "surface" }) {
	return /* @__PURE__ */ j("span", {
		"data-testid": "agent-number",
		className: e("shrink-0 inline-flex items-center justify-center h-4.5 min-w-4.5 px-1 rounded text-[11px] leading-none font-semibold tabular-nums", r === "code" ? n ? "bg-code-subtle text-code-bg" : "bg-code-raised text-code-text" : n ? "bg-text-secondary text-surface" : "bg-text-primary/8 text-text-secondary"),
		children: t
	});
}
var Dt = 1e3, Ot = 3e3;
function kt({ pulse: t, className: n }) {
	let [r, i] = k(null), a = O(0), o = t?.kind, s = t?.at;
	return T(() => {
		if (!o || s === void 0) {
			i(null);
			return;
		}
		if (o !== "stuck") {
			let e = Date.now();
			if (e - s > Ot) {
				i(null);
				return;
			}
			if (e - a.current < Dt) return;
			a.current = e;
		}
		i({
			kind: o,
			at: s
		});
	}, [o, s]), r ? /* @__PURE__ */ j("span", {
		"aria-hidden": "true",
		"data-testid": "agent-pulse",
		"data-pulse": r.kind,
		className: e("uic-agent-pulse absolute inset-0 pointer-events-none rounded-[inherit]", n)
	}, r.kind === "stuck" ? "stuck" : `${r.kind}-${r.at}`) : null;
}
function At({ waiting: n, name: r, onDecide: i }) {
	let [a, o] = k(!1), s = n.kind === "approval", c = async (e) => {
		o(!0);
		try {
			await i?.(e);
		} finally {
			o(!1);
		}
	};
	return /* @__PURE__ */ M("div", {
		role: "group",
		"aria-label": `${r} ${s ? "needs approval" : "has a question"}`,
		"data-testid": "lab-pane-waiting",
		"data-waiting": n.kind,
		className: "shrink-0 flex flex-wrap items-center gap-x-2 gap-y-1.5 px-2.5 py-1.5 border-t border-code-peach/40 bg-code-peach/10 text-[12px]",
		children: [/* @__PURE__ */ M("span", {
			className: "flex gap-2 min-w-0 grow basis-40 leading-5",
			children: [/* @__PURE__ */ j("span", {
				"aria-hidden": "true",
				className: "shrink-0 font-mono font-semibold text-code-peach",
				children: s ? "$" : "?"
			}), /* @__PURE__ */ j("span", {
				className: e("min-w-0 flex-1 max-h-24 overflow-y-auto break-words text-code-text", s && "font-mono"),
				children: s ? n.text.split(/(\s+)/).map((e, t) => t % 2 ? e : /* @__PURE__ */ j("span", {
					className: "inline-block max-w-full break-words",
					children: e
				}, t)) : n.text
			})]
		}), s && i && /* @__PURE__ */ M("span", {
			className: "shrink-0 inline-flex gap-1.5",
			children: [/* @__PURE__ */ j(t, {
				size: "sm",
				tone: "code",
				variant: "primary",
				disabled: a,
				"aria-label": `Approve for ${r}`,
				onClick: () => void c("approve"),
				children: "Approve"
			}), /* @__PURE__ */ j(t, {
				size: "sm",
				tone: "code",
				variant: "secondary",
				disabled: a,
				"aria-label": `Reject for ${r}`,
				onClick: () => void c("reject"),
				children: "Reject"
			})]
		})]
	});
}
//#endregion
//#region src/components/compute/components/WorkspacePanes.tsx
function jt(e) {
	let t = new Date(e), n = (e) => String(e).padStart(2, "0");
	return `${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`;
}
function Mt(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = (e) => String(e).padStart(2, "0");
	return n > 0 ? `${n}:${a(r)}:${a(i)}` : `${r}:${a(i)}`;
}
function Nt(e) {
	return e.kind === "error" || e.output === "failed" ? "error" : e.kind === "job_end" ? e.jobOk === !1 ? "error" : "info" : e.kind === "meta" ? "debug" : e.kind === "gate" || e.kind === "text" && /\b(warn|warning|retry|retrying|timed out|slow)\b/i.test(e.text) ? "warn" : "info";
}
function X(e) {
	return e.kind === "tool" ? e.tool ?? "tool" : e.kind === "job" || e.kind === "job_end" ? e.jobKind ?? "dispatcher" : e.kind === "meta" ? "runtime" : e.kind === "result" ? "result" : e.kind === "error" ? "error" : e.kind === "gate" ? "gate" : e.kind === "delivery" ? "delivery" : "agent";
}
function Pt(e, t, n = 1e4) {
	let r = 0;
	for (let i = e.length - 1; i >= 0; --i) {
		let a = e[i];
		if (t - a.at > n) break;
		r += a.text.length + (a.tool?.length ?? 0);
	}
	return r / (n / 1e3);
}
function Ft(e) {
	return e >= 1024 ? `${(e / 1024).toFixed(1)} KB/s` : `${Math.round(e)} B/s`;
}
function It(e, t = 1e3) {
	let [n, r] = k(() => Date.now());
	return T(() => {
		if (!e) return;
		r(Date.now());
		let n = setInterval(() => r(Date.now()), t);
		return () => clearInterval(n);
	}, [e, t]), n;
}
var Lt = "";
function Rt({ computer: t, registerPane: n, events: r, log: i = "steps", className: o }) {
	let { client: s } = $(), u = Y({
		client: s,
		boxId: t.id,
		source: r,
		results: i === "results"
	}), f = D(() => ({
		...u,
		steps: Ke(u.steps)
	}), [u]), [m, h] = k(!1), [g, _] = k(null), [v, y] = k(Lt), [b, x] = k(""), [S, C] = k(!1), w = O(null), ee = It(f.connected && !m);
	T(() => {
		if (n) return n({ focus: () => w.current?.querySelector("[role=\"log\"]")?.focus() }), () => n(null);
	}, [n]);
	let E = g == null ? f.steps : f.steps.slice(0, g), A = g == null ? 0 : f.steps.length - g, te = D(() => [...new Set(f.steps.map(X))].sort(), [f.steps]), ne = D(() => {
		let e = b.trim().toLowerCase();
		return E.map((e, t) => ({
			step: e,
			index: t
		})).filter(({ step: e }) => !v || X(e) === v).filter(({ step: t }) => !e || `${t.tool ?? ""} ${t.text}`.toLowerCase().includes(e)).map(({ step: e, index: t }) => ({
			id: `${t}`,
			timestamp: jt(e.at),
			level: Nt(e),
			source: X(e),
			message: e.text
		}));
	}, [
		E,
		v,
		b
	]), N = () => {
		m ? (h(!1), _(null)) : (h(!0), _(f.steps.length));
	}, P = Pt(f.steps, ee);
	return /* @__PURE__ */ M("div", {
		ref: w,
		"data-testid": "logs-pane",
		className: e("@container flex flex-col h-full min-h-0 bg-code-bg", o),
		children: [
			/* @__PURE__ */ M("div", {
				className: "shrink-0 flex items-center gap-2 px-2 py-1 border-b border-code-border text-[11px] font-mono",
				children: [
					/* @__PURE__ */ j(l, {
						trigger: /* @__PURE__ */ M("span", {
							className: "text-[11px] font-mono whitespace-nowrap",
							children: [v || "all sources", " ▾"]
						}),
						triggerLabel: "Log source",
						triggerVariant: "link",
						sections: [{ items: [{
							label: "All sources",
							active: !v,
							onSelect: () => y(Lt)
						}, ...te.map((e) => ({
							label: e,
							active: e === v,
							onSelect: () => y(e)
						}))] }]
					}),
					S ? /* @__PURE__ */ j(c, {
						value: b,
						onChange: x,
						onClear: () => {
							x(""), C(!1);
						},
						placeholder: "Filter lines…",
						className: "w-40"
					}) : /* @__PURE__ */ j("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => C(!0),
						"aria-label": "Search the log",
						title: "Search the log",
						className: "inline-flex bg-transparent border-none cursor-pointer text-code-muted hover:text-code-text p-0",
						children: /* @__PURE__ */ j(a, { size: 13 })
					}),
					/* @__PURE__ */ j("span", { className: "flex-1" }),
					/* @__PURE__ */ M("span", {
						"data-testid": "logs-pane-following",
						className: "hidden @[16rem]:inline-flex items-center gap-1 text-code-muted whitespace-nowrap",
						children: [/* @__PURE__ */ j(d, {
							size: "xs",
							color: m ? "var(--color-text-tertiary)" : "var(--color-success)",
							pulse: !m && f.running
						}), m ? `Paused${A > 0 ? ` · ${A} new` : ""}` : f.connected ? "Following live" : "Not connected"]
					})
				]
			}),
			/* @__PURE__ */ j(p, {
				lines: ne,
				follow: !m,
				title: null,
				tone: "transparent",
				showSource: !0,
				className: "flex-1 min-h-0 rounded-none border-0 shadow-none",
				emptyMessage: f.error ?? (t.currentTask ? `waiting for output · ${t.currentTask}` : "Nothing has been logged on this computer yet."),
				"data-testid": "logs-pane-stream"
			}),
			/* @__PURE__ */ M("div", {
				className: "shrink-0 flex items-center gap-2 px-2 py-1 border-t border-code-border text-[11px] font-mono text-code-muted",
				children: [
					/* @__PURE__ */ j(d, {
						size: "xs",
						color: m ? "var(--color-text-tertiary)" : "var(--color-success)"
					}),
					/* @__PURE__ */ M("span", {
						"data-testid": "logs-pane-rate",
						className: "tabular-nums",
						children: [
							m ? "Paused" : "Following",
							" · ",
							Ft(P)
						]
					}),
					/* @__PURE__ */ j("span", { className: "flex-1" }),
					/* @__PURE__ */ j("button", {
						"data-ui-part": "",
						type: "button",
						onClick: N,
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
function zt(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t].kind === "job") return e.slice(t);
	return [...e];
}
function Bt(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t].plan;
		if (n) return n;
	}
	return null;
}
function Vt(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t];
		if (n.kind === "result" && n.summary) return n.summary;
		if (n.kind === "text" && n.text) return n.text;
		if (n.kind === "meta" && !n.text.startsWith("model: ")) return null;
	}
	return null;
}
var Ht = {
	tool: "✓",
	result: "✓",
	job_end: "✓",
	error: "✗",
	job: "▶",
	meta: "›",
	text: "·",
	gate: "⚠",
	delivery: "⇪"
}, Ut = {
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
function Wt({ plan: t }) {
	let n = t.filter((e) => e.status === "completed").length;
	return /* @__PURE__ */ M("section", {
		"data-ui-part": "",
		"data-testid": "agent-pane-plan",
		"aria-label": "Plan",
		className: "shrink-0 px-3 py-2 border-b border-code-border",
		children: [/* @__PURE__ */ M("div", {
			className: "flex items-center gap-2 text-[11px] text-code-muted",
			children: [/* @__PURE__ */ j("span", {
				className: "font-semibold text-code-text",
				children: "Plan"
			}), /* @__PURE__ */ M("span", {
				"data-testid": "agent-pane-plan-tally",
				className: "tabular-nums",
				children: [
					n,
					" of ",
					t.length,
					" done"
				]
			})]
		}), /* @__PURE__ */ j("ol", {
			className: "m-0 mt-1 p-0 list-none flex flex-col gap-0.5",
			children: t.map((t, n) => {
				let r = Ut[t.status];
				return /* @__PURE__ */ M("li", {
					"data-plan-status": t.status,
					className: "flex gap-2 min-w-0",
					children: [
						/* @__PURE__ */ j("span", {
							"aria-hidden": "true",
							className: e("shrink-0 w-3", r.className),
							children: r.glyph
						}),
						/* @__PURE__ */ M("span", {
							className: "sr-only",
							children: [r.word, ": "]
						}),
						/* @__PURE__ */ j("span", {
							className: e("min-w-0 break-words", t.status === "completed" ? "text-code-muted line-through" : t.status === "in_progress" ? "text-code-text" : "text-code-subtle"),
							children: t.status === "in_progress" && t.activeForm ? t.activeForm : t.content
						})
					]
				}, `${n}-${t.content}`);
			})
		})]
	});
}
function Gt({ computer: e, question: n, paneId: r, viaHost: i = !1 }) {
	let { client: a, notify: o } = $(), s = ut(), [c, l] = k(""), [u, d] = k(!1), [p, m] = k(null), h = st(e) && !(i && s), g = async (t) => {
		t?.preventDefault();
		let n = c.trim();
		if (!(!n || u || h)) {
			d(!0), m(null);
			try {
				let t = s ? await (i && r ? s(n, [e], r) : s(n, [e])) : await ct(a, n, [e]);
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
	return /* @__PURE__ */ M("div", {
		"data-testid": "agent-pane-question",
		className: "shrink-0 px-3 py-2 border-t border-code-border flex flex-col gap-1.5",
		children: [
			/* @__PURE__ */ M(f, {
				tone: "warning",
				palette: "code",
				className: "text-[12px]",
				children: [/* @__PURE__ */ j("span", {
					className: "block font-semibold",
					children: "Needs you"
				}), /* @__PURE__ */ j("span", {
					"data-testid": "agent-pane-question-text",
					className: "block break-words text-code-text",
					children: n
				})]
			}),
			h ? /* @__PURE__ */ j("span", {
				className: "text-[11px] text-code-muted",
				children: "This laptop has no runtime session to resume — answer it from its own terminal."
			}) : /* @__PURE__ */ M("form", {
				onSubmit: (e) => void g(e),
				className: "flex items-end gap-2",
				children: [/* @__PURE__ */ j("textarea", {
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
				}), /* @__PURE__ */ j(t, {
					type: "submit",
					size: "sm",
					tone: "code",
					variant: "primary",
					disabled: u || !c.trim(),
					"data-testid": "agent-pane-reply-send",
					children: u ? "Sending…" : "Reply"
				})]
			}),
			p && /* @__PURE__ */ j(f, {
				tone: "error",
				palette: "code",
				className: "text-[12px]",
				"data-testid": "agent-pane-reply-error",
				children: p
			})
		]
	});
}
function Kt({ step: e }) {
	let t = e.gate;
	return /* @__PURE__ */ M("div", {
		className: "min-w-0 flex-1 rounded border border-code-peach/50 bg-code-peach/10 px-2 py-1 text-code-peach",
		children: [
			/* @__PURE__ */ M("span", {
				className: "font-semibold",
				children: [
					"Held at the ",
					t.gate,
					" gate"
				]
			}),
			t.workItemTitle && /* @__PURE__ */ M("span", {
				className: "text-code-subtle",
				children: [" · ", t.workItemTitle]
			}),
			/* @__PURE__ */ j("span", {
				className: "block break-words text-code-subtle",
				children: t.error
			}),
			t.confirmFlag && /* @__PURE__ */ M("span", {
				className: "block text-code-muted",
				children: ["needs ", t.confirmFlag]
			})
		]
	});
}
function qt({ step: e }) {
	let t = e.delivery;
	return /* @__PURE__ */ M("div", {
		className: "min-w-0 flex-1 flex flex-wrap items-center gap-x-2 gap-y-1 rounded border border-code-green/40 bg-code-green/10 px-2 py-1",
		children: [
			/* @__PURE__ */ j("span", {
				className: "font-semibold text-code-green",
				children: "Change posted for review"
			}),
			/* @__PURE__ */ j("span", {
				className: "min-w-0 break-words text-code-subtle",
				children: t.title
			}),
			t.commitSha && /* @__PURE__ */ j(n, {
				size: "xs",
				mono: !0,
				palette: "code",
				tone: "neutral",
				children: t.commitSha.slice(0, 7)
			}),
			t.prUrl ? /* @__PURE__ */ j(u, {
				href: t.prUrl,
				external: !0,
				className: "text-code-blue",
				"data-testid": "agent-pane-pr-link",
				children: t.prNumber === void 0 ? "Open PR" : `PR #${t.prNumber}`
			}) : t.prNumber === void 0 ? null : /* @__PURE__ */ M("span", {
				className: "text-code-muted",
				children: ["PR #", t.prNumber]
			})
		]
	});
}
function Jt({ running: e, subject: t, started: n, lastAt: r }) {
	let i = It(e || t?.state === "waiting"), a = t?.state ? xt({
		state: t.state,
		startedAt: t.startedAt ?? null,
		endedAt: t.endedAt ?? null
	}, i) : null;
	return /* @__PURE__ */ M("span", {
		className: "tabular-nums",
		title: "Since this run's first step",
		children: [e ? "⟳ " : "", Mt(a ?? (e ? i : r) - n)]
	});
}
function Yt({ computer: t, registerPane: n, events: r, log: i = "steps", subject: a, paneId: o, colored: s = !1, bare: c = !1, reply: l = !0, className: u }) {
	let { client: d } = $(), f = i === "results", p = Y({
		client: d,
		boxId: t.id,
		source: r,
		results: f,
		...f ? { maxSteps: 600 } : {}
	}), m = O(null), h = v(t), g = a?.state ? a.state === "running" : p.running || h === "running", _ = O(!0);
	T(() => {
		if (n) return n({ focus: () => m.current?.focus() }), () => n(null);
	}, [n]);
	let y = zt(p.steps), b = Bt(y), x = y.filter((e) => !e.plan);
	T(() => {
		let e = m.current;
		e && (!f || _.current) && (e.scrollTop = e.scrollHeight);
	}, [
		x.length,
		f,
		f ? p.steps : null
	]);
	let S = x.filter((e) => e.kind === "tool"), C = g ? x.map((e) => e.kind).lastIndexOf("tool") : -1, w = f && x.some((e) => e.outcome), ee = (e, t) => e.outcome ? e.outcome.ok ? "done" : "failed" : g && (w || t === C) ? "running" : w ? "unknown" : "done", E = w ? S.filter((e) => !e.outcome).length * +!!g : +(C >= 0), D = Math.max(S.length, a?.toolCalls ?? 0), k = ((e) => {
		let t = Date.parse(e ?? "");
		return Number.isFinite(t) ? t : null;
	})(a?.startedAt) ?? y[0]?.at ?? null, te = y.reduce((e, t) => Math.max(e, t.outcome?.at ?? t.at), 0), ne = y.some((e) => e.kind === "error"), N = y.some((e) => e.kind === "gate"), P = h === "waiting" ? a?.waiting?.text ?? Vt(p.steps) ?? t.currentTask ?? null : null;
	return /* @__PURE__ */ M("div", {
		"data-testid": "agent-pane",
		className: e("flex flex-col h-full min-h-0 bg-code-bg font-mono text-[12px]", u),
		children: [
			t.currentTask && /* @__PURE__ */ j("div", {
				className: "shrink-0 px-3 py-1.5 border-b border-code-border text-code-subtle truncate",
				title: t.currentTask,
				children: t.currentTask
			}),
			b && b.length > 0 && /* @__PURE__ */ j(Wt, { plan: b }),
			/* @__PURE__ */ M("ol", {
				ref: m,
				tabIndex: 0,
				...f ? { onScroll: (e) => {
					let t = e.currentTarget;
					_.current = t.scrollHeight - t.scrollTop - t.clientHeight < 32;
				} } : {},
				"aria-label": `Agent steps on ${t.label}`,
				className: "relative flex-1 min-h-0 overflow-y-auto m-0 px-3 py-2 list-none flex flex-col gap-1 outline-none focus-visible:ring-1 focus-visible:ring-code-blue focus-visible:ring-inset",
				children: [x.length === 0 && /* @__PURE__ */ j("li", {
					className: "text-code-muted",
					children: p.error ?? (a ? a.state === "queued" ? "Not started yet." : "Nothing recorded yet." : h === "provisioning" ? "Starting the computer — the agent’s steps appear once it is up." : t.currentTask ? "Waiting for the agent’s first step…" : "No agent run on this computer yet.")
				}), x.map((t, n) => {
					if (f && t.kind === "tool") {
						let e = ee(t, n);
						return /* @__PURE__ */ j("li", {
							"data-step-kind": "tool",
							"data-call-state": e,
							className: "min-w-0",
							children: /* @__PURE__ */ j(Tt, {
								step: t,
								state: e,
								time: jt,
								colored: s
							})
						}, t.callId ?? `${t.at}-${n}`);
					}
					let r = n === C;
					return /* @__PURE__ */ M("li", {
						"data-step-kind": t.kind,
						className: "flex gap-2 min-w-0",
						children: [
							/* @__PURE__ */ j("span", {
								className: "shrink-0 text-code-muted tabular-nums",
								children: jt(t.at)
							}),
							/* @__PURE__ */ j("span", {
								"aria-hidden": "true",
								className: e("shrink-0 w-3", r ? "text-code-blue animate-pulse" : t.kind === "error" ? "text-code-red" : t.kind === "gate" ? "text-code-peach" : t.kind === "tool" || t.kind === "result" || t.kind === "delivery" ? "text-code-green" : "text-code-muted"),
								children: r ? "◌" : Ht[t.kind] ?? "·"
							}),
							t.kind === "gate" && t.gate ? /* @__PURE__ */ j(Kt, { step: t }) : t.kind === "delivery" && t.delivery ? /* @__PURE__ */ j(qt, { step: t }) : /* @__PURE__ */ M(A, { children: [t.tool && /* @__PURE__ */ j("span", {
								className: e("shrink-0", s ? "text-code-mauve" : "text-code-text"),
								children: t.tool
							}), /* @__PURE__ */ j("span", {
								className: e("min-w-0 break-words", t.kind === "error" ? "text-code-red" : s && !t.tool ? "text-code-text" : "text-code-subtle"),
								children: s && t.kind !== "error" ? /* @__PURE__ */ j(Ye, { text: t.text }) : t.text
							})] })
						]
					}, `${t.at}-${n}`);
				})]
			}),
			P && l && a?.waiting?.kind !== "approval" && /* @__PURE__ */ j(Gt, {
				computer: t,
				question: P,
				paneId: o,
				viaHost: !!a
			}),
			P && !l && !a?.waiting && /* @__PURE__ */ j(At, {
				waiting: {
					kind: "question",
					text: P
				},
				name: t.label
			}),
			!c && /* @__PURE__ */ M("div", {
				className: "shrink-0 flex items-center gap-2 px-3 py-1 border-t border-code-border text-[11px] text-code-muted",
				children: [
					/* @__PURE__ */ M("span", {
						"data-testid": "agent-pane-tally",
						className: "tabular-nums",
						children: [
							D - E,
							" done",
							E > 0 && ` · ${E} running`,
							N && " · held at a gate",
							ne && " · failed"
						]
					}),
					/* @__PURE__ */ j("span", { className: "flex-1" }),
					k != null && /* @__PURE__ */ j(Jt, {
						running: g,
						subject: a,
						started: k,
						lastAt: te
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
}, Xt = 65536, Zt = 29, Qt = 3e4, $t = 5;
function Q(e, t) {
	let n = t ?? /* @__PURE__ */ new Uint8Array(), r = new Uint8Array(n.length + 1);
	return r[0] = e, r.set(n, 1), r;
}
function en(e, t) {
	return Q(Z.RESIZE, new TextEncoder().encode(JSON.stringify({
		width: e,
		height: t
	})));
}
function tn(e) {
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
function nn(e, t) {
	return e === 1006 && t >= 5 ? "could not connect — the runtime may already hold 10 shells; close one and retry" : null;
}
function rn(e) {
	let t = (e.details?.causes ?? []).find((e) => e.reason === "ExitCode")?.message;
	if (t == null) return null;
	let n = Number.parseInt(t, 10);
	return Number.isNaN(n) ? null : n;
}
//#endregion
//#region src/components/compute/components/ShellTerminal.tsx
function an(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function on(e) {
	e && (e.onopen = null, e.onmessage = null, e.onclose = null, e.onerror = null, e.close());
}
var sn = [
	"red",
	"green",
	"yellow",
	"blue",
	"magenta",
	"cyan",
	"brightBlack",
	"brightRed",
	"brightGreen",
	"brightYellow",
	"brightBlue",
	"brightMagenta",
	"brightCyan"
];
function cn(e, t) {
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
		selectionBackground: i("--color-terminal-selection", n.selectionBackground),
		...Object.fromEntries(sn.map((e) => [e, i(`--color-terminal-ansi-${e.toLowerCase()}`, "")]).filter(([, e]) => e))
	};
}
var ln = x(function({ sessionId: t, shellId: n, label: r, cwd: i, onExit: a, height: o = 460, chrome: s = !0, fillHeight: c = !1, autoConnect: l = !1, onStatus: u, background: d, className: f }, p) {
	let { client: h, computers: g } = $(), y = O(null);
	T(() => {
		let e = () => b.current, t = () => {
			let t = e();
			t && (t.options.theme = cn(d, y.current));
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
	let b = O(null), x = O(null), S = O(null), w = O(n), E = O(a);
	E.current = a;
	let D = O(u);
	D.current = u;
	let N = O(null), P = O(0), F = O(!1), I = O(null), L = O(!1), [R, z] = k("idle"), [B, V] = k(""), H = C(async () => {
		let e = b.current;
		if (!e || L.current) return;
		I.current &&= (clearTimeout(I.current), null), z("connecting"), V(""), D.current?.("connecting");
		let n;
		try {
			let e = await h.getShellUrl(t, w.current);
			n = e.url, e.shellId && (w.current = e.shellId);
		} catch (e) {
			z("error"), V(e instanceof Error ? e.message : "could not mint a shell URL"), D.current?.("error");
			return;
		}
		if (L.current) return;
		on(S.current), S.current = null;
		let r = new WebSocket(n);
		r.binaryType = "arraybuffer", S.current = r, r.onopen = () => {
			P.current = 0, F.current = !1, z("live"), D.current?.("ready");
			let t = x.current;
			t && (t.fit(), r.send(en(e.cols, e.rows))), i && r.send(Q(Z.STDIN, new TextEncoder().encode(`cd ${i} 2>/dev/null || true\n`))), e.focus();
		}, r.onmessage = (t) => {
			let n = new Uint8Array(t.data);
			if (n.length === 0) return;
			let i = n[0], a = n.subarray(1);
			if (i === Z.STDOUT || i === Z.STDERR) {
				e.write(a), D.current?.("busy", !0), N.current && clearTimeout(N.current), N.current = setTimeout(() => D.current?.("ready"), 700);
				return;
			}
			if (i === Z.STATUS) {
				try {
					let e = JSON.parse(new TextDecoder().decode(a));
					if (e.metadata?.shellId) {
						w.current = e.metadata.shellId;
						let t = e.metadata.bytesDropped;
						V(e.metadata.reconnected ? `reattached${t ? ` · ${t} bytes lost while away` : ""}` : "new shell");
						return;
					}
					E.current?.(rn(e));
				} catch {}
				return;
			}
			i === Z.CLOSE && r.close();
		}, r.onclose = (e) => {
			if (S.current = null, F.current) {
				z("detached"), V("detached — shell still running"), D.current?.("detached");
				return;
			}
			let t = tn(e.code);
			if (V(t.text), t.retry && P.current < 5 && !L.current) {
				P.current += 1, z("connecting"), I.current = setTimeout(() => void H(), Math.min(500 * 2 ** P.current, 8e3));
				return;
			}
			z(e.code === 1e3 ? "closed" : "error"), D.current?.(e.code === 1e3 ? "detached" : "error");
			let n = nn(e.code, P.current);
			n && V(n);
		}, r.onerror = () => {};
	}, [
		h,
		t,
		i
	]);
	T(() => {
		if (!y.current) return;
		L.current = !1;
		let e = new te({
			convertEol: !1,
			cursorBlink: !0,
			fontSize: 12,
			fontFamily: "\"Fira Code\", ui-monospace, SFMono-Regular, Menlo, monospace",
			theme: cn(d, y.current),
			scrollback: 5e3
		}), t = new ne();
		e.loadAddon(t), e.open(y.current), t.fit(), b.current = e, x.current = t;
		let n = e.onData((t) => {
			let n = S.current;
			if (!n || n.readyState !== WebSocket.OPEN) return;
			let r = new TextEncoder().encode(t);
			if (r.length === 1 && r[0] === 29) {
				F.current = !0, n.close();
				return;
			}
			if (r.length > 65536) {
				e.write("\r\n\x1B[33m[paste too large — split into chunks under 64 KB]\x1B[0m\r\n");
				return;
			}
			n.send(Q(Z.STDIN, r));
		}), r = e.onResize(({ cols: e, rows: t }) => {
			let n = S.current;
			n?.readyState === WebSocket.OPEN && n.send(en(e, t));
		}), i = () => t.fit();
		globalThis.addEventListener("resize", i);
		let a = typeof ResizeObserver == "function" ? new ResizeObserver(() => t.fit()) : null;
		a && y.current && a.observe(y.current);
		let o = setInterval(() => {
			let e = S.current;
			e?.readyState === WebSocket.OPEN && e.send(Q(Z.HEARTBEAT));
		}, Qt);
		return () => {
			L.current = !0, I.current && clearTimeout(I.current), N.current && clearTimeout(N.current), clearInterval(o), globalThis.removeEventListener("resize", i), a?.disconnect(), n.dispose(), r.dispose(), on(S.current), S.current = null, e.dispose(), b.current = null;
		};
	}, []), T(() => {
		l && R === "idle" && H();
	}, [
		l,
		R,
		H
	]);
	let U = C(() => {
		F.current = !0, S.current?.close();
	}, []), re = C(() => {
		let e = S.current;
		e?.readyState === WebSocket.OPEN && e.send(Q(Z.CLOSE));
	}, []);
	ee(p, () => ({
		send: (e) => {
			let t = S.current;
			if (!t || t.readyState !== WebSocket.OPEN) return !1;
			let n = new TextEncoder().encode(e);
			return n.length > 65536 ? !1 : (t.send(Q(Z.STDIN, n)), !0);
		},
		detach: U,
		kill: re,
		focus: () => b.current?.focus(),
		refit: () => x.current?.fit(),
		connect: () => void H()
	}), [
		H,
		U,
		re
	]);
	let W = R === "live", ie = v(g.find((e) => e.sessionId === t)) === "running" && !!g.find((e) => e.sessionId === t), G = _[W ? "ready" : R === "error" ? "error" : R === "detached" || R === "closed" ? "detached" : "connecting"];
	return /* @__PURE__ */ M("div", {
		style: d ? { background: d } : void 0,
		className: e("flex flex-col", d ? "" : "bg-terminal-bg", c ? "h-full min-h-0" : "rounded-lg overflow-hidden border border-code-border", f),
		children: [
			s && /* @__PURE__ */ M(m, {
				active: ie,
				intensity: "low",
				seed: an(t),
				className: "flex items-center gap-2 px-3 py-2 border-b border-code-border shrink-0",
				"data-testid": "shell-terminal-particles",
				children: [
					/* @__PURE__ */ j("span", {
						className: "text-[11px] font-semibold text-code-text",
						children: r ?? "terminal"
					}),
					/* @__PURE__ */ M("span", {
						className: e("text-[10px]", W ? "text-code-green" : R === "error" ? "text-code-red" : "text-code-muted"),
						title: G.help,
						children: [R, B ? ` · ${B}` : ""]
					}),
					/* @__PURE__ */ j("span", { className: "flex-1" }),
					w.current && /* @__PURE__ */ j("span", {
						className: "text-[9.5px] text-code-muted font-mono hidden md:inline",
						children: w.current
					}),
					W ? /* @__PURE__ */ M(A, { children: [/* @__PURE__ */ j("button", {
						"data-ui-part": "",
						type: "button",
						onClick: U,
						title: "Leave the shell running (Ctrl-])",
						className: "text-[10px] px-2 py-0.5 rounded border border-code-border text-code-muted hover:text-code-text cursor-pointer bg-transparent",
						children: "detach"
					}), /* @__PURE__ */ j("button", {
						"data-ui-part": "",
						type: "button",
						onClick: re,
						title: "Kill the shell — it cannot be reattached",
						className: "text-[10px] px-2 py-0.5 rounded border border-code-border text-code-muted hover:text-code-red cursor-pointer bg-transparent",
						children: "kill"
					})] }) : /* @__PURE__ */ j("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => void H(),
						disabled: R === "connecting",
						className: "text-[10px] px-2 py-0.5 rounded border border-code-border text-code-green hover:bg-code-panel cursor-pointer bg-transparent disabled:cursor-not-allowed disabled:opacity-50",
						children: R === "connecting" ? "connecting" : R === "detached" || R === "closed" ? "reattach" : "connect"
					})
				]
			}),
			!s && R !== "live" && /* @__PURE__ */ M("div", {
				className: "px-3 py-1 text-[10px] border-b border-code-border flex items-center gap-2 shrink-0",
				children: [/* @__PURE__ */ M("span", {
					className: R === "error" ? "text-code-red" : "text-code-subtle",
					children: [R, B ? ` · ${B}` : ""]
				}), R !== "connecting" && /* @__PURE__ */ j("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => void H(),
					className: "text-code-green bg-transparent border-none cursor-pointer p-0 hover:underline",
					children: R === "idle" ? "connect" : "reattach"
				})]
			}),
			/* @__PURE__ */ j("div", {
				ref: y,
				"data-ui-code-surface": "terminal",
				style: c ? void 0 : { height: o },
				className: e("px-2 py-1", c && "flex-1 min-h-0")
			})
		]
	});
}), un = {
	id: "shell",
	label: "shell",
	description: "A real terminal on this computer.",
	quota: "shell",
	inputSuffix: "\n",
	statusMode: "pty",
	icon: /* @__PURE__ */ j(s, { size: 14 }),
	title: "Shell",
	appliesTo: (e) => !st(e),
	render: (e) => /* @__PURE__ */ j(hn, { ...e })
}, dn = {
	id: "tail",
	label: "tail",
	description: "Watch what is running here, including runs started elsewhere. Costs no shell slot.",
	statusMode: "read-only",
	icon: /* @__PURE__ */ j(o, { size: 14 }),
	title: "Activity",
	render: ({ computer: e, registerPane: t, events: n, log: r, colored: i, bare: a }) => /* @__PURE__ */ j(et, {
		computer: e,
		registerPane: t,
		events: n,
		log: r,
		colored: i,
		bare: a
	})
}, fn = {
	id: "logs",
	label: "logs",
	title: "Bot logs",
	description: "Follow this computer’s output as log lines. Pause, filter and search. Costs no shell slot.",
	statusMode: "read-only",
	icon: /* @__PURE__ */ j(r, { size: 14 }),
	render: ({ computer: e, registerPane: t, events: n, log: r }) => /* @__PURE__ */ j(Rt, {
		computer: e,
		registerPane: t,
		events: n,
		log: r
	})
}, pn = {
	id: "agent",
	label: "agent",
	title: "Agent",
	description: "Watch the agent’s current run step by step. Costs no shell slot.",
	statusMode: "watching",
	icon: /* @__PURE__ */ j(i, { size: 14 }),
	render: ({ computer: e, registerPane: t, events: n, log: r, subject: i, paneId: a, colored: o, bare: s, reply: c }) => /* @__PURE__ */ j(Yt, {
		computer: e,
		registerPane: t,
		events: n,
		log: r,
		subject: i,
		paneId: a,
		colored: o,
		bare: s,
		reply: c
	})
}, mn = [
	un,
	dn,
	fn,
	pn
];
function hn({ computer: e, paneId: t, registerPane: n }) {
	let r = O(null);
	return T(() => (n({
		send: (e) => r.current?.send(e) ?? !1,
		focus: () => r.current?.focus()
	}), () => n(null)), [n]), /* @__PURE__ */ j(ln, {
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
var gn = b(null);
function _n({ children: e, client: t, clientOptions: n, computers: r, useFixtures: i = !0, pollIntervalMs: a = 5e3, canManage: o = !1, enabled: s = !0, models: c, projects: l, paneKinds: u = mn, onNotify: d }) {
	let f = D(() => t ?? P(n), [t, n]), p = H({
		client: f,
		pollIntervalMs: s ? a : 0,
		enabled: s,
		...r ? { computers: r } : {},
		...i ? { fixtures: Ce } : {}
	}), m = h({
		client: f,
		enabled: s,
		...l ? { projects: l } : {}
	}), _ = D(() => g(m.projects, p.computers), [m.projects, p.computers]), [v, y] = k(null), [b, x] = k(null);
	T(() => {
		if (!s) {
			y(null), x(null);
			return;
		}
		let e = !1;
		return f.getStatus().then((t) => {
			e || (y(t), x(null));
		}).catch((t) => {
			e || (x(t instanceof Error ? t.message : "Runtime status unavailable"), i && y(we));
		}), () => {
			e = !0;
		};
	}, [
		f,
		i,
		s
	]), T(() => {
		p.source === "fixture" || p.isLoading || le(p.computers.map((e) => e.sessionId));
	}, [
		p.computers,
		p.source,
		p.isLoading
	]);
	let S = c ?? Te, C = D(() => {
		let e = v?.allowedModels;
		return !e || e.length === 0 ? S : S.filter((t) => e.includes(t.id));
	}, [S, v?.allowedModels]), w = D(() => ({
		client: f,
		computers: p.computers,
		source: p.source,
		isLoading: p.isLoading,
		error: p.error,
		runtime: v,
		runtimeError: b,
		models: C,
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
		C,
		_,
		m.absent,
		o,
		u,
		d
	]);
	return /* @__PURE__ */ j(gn.Provider, {
		value: w,
		children: e
	});
}
function $() {
	let e = w(gn);
	if (!e) throw Error("useCompute must be used within a ComputeProvider");
	return e;
}
function vn() {
	return w(gn);
}
//#endregion
export { rt as $, X as A, se as At, _t as B, jt as C, le as Ct, Bt as D, Se as Dt, Ft as E, ve as Et, pt as F, I as Ft, ct as G, vt as H, xt as I, L as It, it as J, ut as K, ft as L, z as Lt, Et as M, H as Mt, kt as N, R as Nt, Vt as O, _e as Ot, At as P, F as Pt, ot as Q, dt as R, P as Rt, Pt as S, ue as St, Mt as T, ge as Tt, bt as U, yt as V, lt as W, nt as X, at as Y, st as Z, en as _, be as _t, mn as a, je as at, Yt as b, ce as bt, dn as c, Ae as ct, Qt as d, Ee as dt, et, Xt as f, Te as ft, Q as g, fe as gt, tn as h, re as ht, pn as i, Me as it, It as j, ye as jt, Nt as k, xe as kt, ln as l, Pe as lt, Z as m, De as mt, $ as n, Fe as nt, fn as o, ke as ot, $t as p, we as pt, tt as q, vn as r, Y as rt, un as s, Ne as st, _n as t, Ve as tt, Zt as u, Ce as ut, nn as v, he as vt, zt as w, me as wt, Rt as x, de as xt, rn as y, pe as yt, mt as z };
