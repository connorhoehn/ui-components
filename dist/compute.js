import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { t as r } from "./Stack-BH1bSV8v.js";
import { t as i } from "./Text-CNzUNZwm.js";
import { O as a, R as o, St as s, V as c, W as l, Y as u, b as d, et as f, f as p, h as m, m as h, ot as g, st as _, z as v } from "./Icons-DlKPtH0n.js";
import { t as y } from "./SectionLabel-BcmPjgwG.js";
import { t as b } from "./InlinePopover-DdtJXDV7.js";
import { t as x } from "./SearchInput-1acRYODq.js";
import { t as S } from "./DropdownMenu-DIfbQBJz.js";
import { t as C } from "./TitledFrame-Bi35FF7j.js";
import { t as w } from "./DotMeter-DmKV4V_H.js";
import { t as T } from "./StatusDot-Bewx0y-8.js";
import { t as ee } from "./LogStream-D9wW0f7_.js";
import { t as te } from "./InlinePlaceholder-CXgfNNGz.js";
import { n as E } from "./FloatingPanel-DCa0kgSF.js";
import { a as D, i as ne, n as re, r as O, t as ie } from "./useComputeProjects-ZSazDRet.js";
import { a as k, i as A, n as ae, o as j, r as M, s as N, t as oe } from "./PaneStatusLine-BBCWpzyK.js";
import { $ as P, A as F, At as se, B as ce, C as le, Ct as ue, D as de, Dt as fe, E as I, Et as pe, F as me, G as he, H as ge, I as _e, J as ve, K as ye, L as be, M as xe, Mt as Se, N as Ce, O as we, Ot as Te, P as Ee, Q as De, R as Oe, S as ke, St as Ae, T as je, Tt as Me, U as Ne, V as Pe, W as Fe, X as L, Y as R, Z as Ie, _ as Le, _t as Re, a as ze, at as Be, b as Ve, bt as He, c as Ue, ct as We, d as Ge, dt as Ke, et as qe, f as Je, ft as Ye, g as Xe, gt as Ze, h as Qe, ht as $e, i as et, it as tt, j as nt, jt as z, k as rt, kt as it, l as B, lt as at, m as V, mt as ot, n as st, nt as ct, o as lt, ot as ut, p as dt, pt as ft, q as pt, r as mt, rt as ht, s as gt, st as _t, t as H, tt as vt, u as yt, ut as bt, v as xt, vt as St, w as Ct, wt, x as Tt, xt as Et, y as Dt, yt as Ot, z as kt } from "./ComputeContext-Dwu6QEEF.js";
import { Fragment as At, useCallback as U, useEffect as W, useMemo as G, useRef as K, useState as q, useSyncExternalStore as jt } from "react";
import { Fragment as Mt, jsx as J, jsxs as Y } from "react/jsx-runtime";
//#region src/components/compute/lib/paneTree.ts
var Nt = .1, Pt = .9;
function Ft(e, t, n) {
	return {
		kind: "leaf",
		id: e,
		computerId: t,
		kindId: n
	};
}
function X(e) {
	return e.kind === "leaf" ? [e] : [...X(e.a), ...X(e.b)];
}
function It(e, t) {
	return X(e).find((e) => e.id === t) ?? null;
}
function Lt(e) {
	return X(e).length;
}
function Rt(e, t, n, r, i) {
	let a = (e) => e.kind === "leaf" ? e.id === t ? {
		kind: "split",
		id: i,
		direction: n,
		ratio: .5,
		a: e,
		b: r
	} : e : {
		...e,
		a: a(e.a),
		b: a(e.b)
	};
	return a(e);
}
function zt(e, t) {
	if (e.kind === "leaf") return e;
	let n = (e) => {
		if (e.kind === "leaf") return e.id === t ? null : e;
		let r = n(e.a), i = n(e.b);
		return r === null ? i : i === null ? r : r === e.a && i === e.b ? e : {
			...e,
			a: r,
			b: i
		};
	};
	return n(e) ?? e;
}
function Bt(e, t, n) {
	let r = Math.min(Pt, Math.max(Nt, n)), i = (e) => e.kind === "leaf" ? e : e.id === t ? {
		...e,
		ratio: r
	} : {
		...e,
		a: i(e.a),
		b: i(e.b)
	};
	return i(e);
}
function Vt(e, t, n) {
	let r = (e) => e.kind === "leaf" ? e.id === t ? {
		...e,
		...n
	} : e : {
		...e,
		a: r(e.a),
		b: r(e.b)
	};
	return r(e);
}
function Ht(e, t = {
	x: 0,
	y: 0,
	width: 1,
	height: 1
}) {
	if (e.kind === "leaf") return [{
		id: e.id,
		...t
	}];
	let { direction: n, ratio: r } = e;
	if (n === "row") {
		let n = t.width * r;
		return [...Ht(e.a, {
			...t,
			width: n
		}), ...Ht(e.b, {
			...t,
			x: t.x + n,
			width: t.width - n
		})];
	}
	let i = t.height * r;
	return [...Ht(e.a, {
		...t,
		height: i
	}), ...Ht(e.b, {
		...t,
		y: t.y + i,
		height: t.height - i
	})];
}
function Ut(e, t = {
	x: 0,
	y: 0,
	width: 1,
	height: 1
}) {
	if (e.kind === "leaf") return [];
	let { direction: n, ratio: r } = e, i = n === "row", a = (i ? t.width : t.height) * r, o = i ? {
		...t,
		width: a
	} : {
		...t,
		height: a
	}, s = i ? {
		...t,
		x: t.x + a,
		width: t.width - a
	} : {
		...t,
		y: t.y + a,
		height: t.height - a
	};
	return [
		{
			id: e.id,
			direction: n,
			ratio: r,
			...t
		},
		...Ut(e.a, o),
		...Ut(e.b, s)
	];
}
function Wt(e, t, n) {
	let r = Ht(e), i = r.find((e) => e.id === t);
	if (!i) return null;
	let a = {
		x: i.x + i.width / 2,
		y: i.y + i.height / 2
	}, o = n === "left" || n === "right", s = r.filter((e) => {
		if (e.id === t || !(o ? e.y < i.y + i.height && e.y + e.height > i.y : e.x < i.x + i.width && e.x + e.width > i.x)) return !1;
		switch (n) {
			case "left": return e.x + e.width <= i.x + 1e-6;
			case "right": return e.x >= i.x + i.width - 1e-6;
			case "up": return e.y + e.height <= i.y + 1e-6;
			case "down": return e.y >= i.y + i.height - 1e-6;
		}
	});
	if (s.length === 0) return null;
	let c = (e) => {
		let t = o ? n === "left" ? i.x - (e.x + e.width) : e.x - (i.x + i.width) : n === "up" ? i.y - (e.y + e.height) : e.y - (i.y + i.height), r = Math.abs(o ? e.y + e.height / 2 - a.y : e.x + e.width / 2 - a.x);
		return t * 2 + r;
	};
	return s.reduce((e, t) => c(t) < c(e) ? t : e).id;
}
function Gt(e, t, n) {
	let r = Ht(e);
	if (r.length < 2) return null;
	let i = r.findIndex((e) => e.id === t);
	return i < 0 ? r[0]?.id ?? null : r[(i + n + r.length) % r.length]?.id ?? null;
}
function Kt(e, t, n) {
	let r = null, i = (e, a) => {
		if (e.kind === "leaf") {
			e.id === t && (r = a);
			return;
		}
		let o = e.direction === n;
		i(e.a, o ? {
			splitId: e.id,
			onA: !0
		} : a), i(e.b, o ? {
			splitId: e.id,
			onA: !1
		} : a);
	};
	return i(e, null), r;
}
function qt(e, t) {
	return e.kind === "leaf" ? null : e.id === t ? e.ratio : qt(e.a, t) ?? qt(e.b, t);
}
function Jt(e, t, n) {
	let [r, ...i] = e;
	if (!r) throw Error("chain() needs at least one pane");
	if (i.length === 0) return r;
	let a = Math.min(Pt, Math.max(Nt, 1 / e.length));
	return {
		kind: "split",
		id: n(),
		direction: t,
		ratio: a,
		a: r,
		b: Jt(i, t, n)
	};
}
function Yt(e, t, n) {
	let r = X(e);
	if (r.length < 2) return e;
	if (t === "rows") return Jt(r, "column", n);
	if (t === "columns") return Jt(r, "row", n);
	if (t === "grid") {
		let e = [];
		for (let t = 0; t < r.length; t += 2) e.push(Jt(r.slice(t, t + 2), "row", n));
		return Jt(e, "column", n);
	}
	let [i, ...a] = r;
	return {
		kind: "split",
		id: n(),
		direction: "row",
		ratio: .5,
		a: i,
		b: Jt(a, "column", n)
	};
}
//#endregion
//#region src/components/compute/lib/labView.ts
function Xt(e, t = {}) {
	return {
		id: e.id,
		computerId: e.machineId ?? null,
		kindId: t.kindId ?? "agent",
		subject: {
			name: e.name,
			state: e.state,
			model: e.model ?? null,
			costUsd: e.costUsd ?? null,
			startedAt: e.startedAt ?? null,
			endedAt: e.endedAt ?? null,
			toolCalls: e.toolCalls ?? null
		},
		...t.events ? { events: t.events } : {}
	};
}
function Zt(e, t) {
	let n = e.panes.filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t).map((e) => Ft(e.id, e.computerId ?? "", e.kindId ?? "")), r = n[0];
	if (!r) return null;
	let i = e.arrangement ?? "grid", a = t ? X(t.root).map((e) => e.id) : [], o = a.length === n.length && n.every((e) => a.includes(e.id)), s = null;
	if (t && t.arrangement === i && o) s = t.root;
	else if (t && i === "custom") {
		s = t.root;
		for (let e of a) !n.some((t) => t.id === e) && X(s).length > 1 && (s = zt(s, e));
		n.some((e) => It(s, e.id)) || (s = r);
		for (let e of n) {
			if (It(s, e.id)) continue;
			let t = X(s);
			s = Rt(s, t[t.length - 1].id, t.length % 2 ? "row" : "column", e, `split-${e.id}`);
		}
	} else {
		let e = n.slice(1).reduce((e, t, n) => ({
			kind: "split",
			id: `line-${n}`,
			direction: "row",
			ratio: .5,
			a: e,
			b: t
		}), r), t = 0;
		s = Yt(e, i === "custom" ? "grid" : i, () => `view-${i}-${t++}`);
	}
	for (let e of n) s = Vt(s, e.id, {
		computerId: e.computerId,
		kindId: e.kindId
	});
	return s;
}
function Qt(e, t) {
	return e === "rows" ? t : e === "columns" ? 1 : e === "main" ? Math.max(1, t - 1) : Math.ceil(t / 2);
}
//#endregion
//#region src/components/compute/hooks/useLabLayout.ts
var $t = 0, en = (e) => `${e}-${($t += 1).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
function tn() {
	let e = {
		windows: [],
		activeWindowId: null,
		activePaneId: null,
		zoomedPaneId: null
	};
	try {
		let t = globalThis.localStorage?.getItem(se);
		if (!t) return e;
		let n = JSON.parse(t);
		return Array.isArray(n.windows) ? {
			...e,
			...n,
			zoomedPaneId: null
		} : e;
	} catch {
		return e;
	}
}
function nn(e, t) {
	let n = Zt(e, t);
	if (!n) return {
		windows: [],
		activeWindowId: null,
		activePaneId: null,
		zoomedPaneId: null
	};
	let r = X(n).map((e) => e.id), i = (e) => e != null && r.includes(e) ? e : null;
	return {
		windows: [{
			id: "view",
			root: n
		}],
		activeWindowId: "view",
		activePaneId: i(e.focusedPaneId) ?? e.panes[0]?.id ?? null,
		zoomedPaneId: i(e.expandedPaneId)
	};
}
function rn(e, t, n, r) {
	let i = new Map(n.panes.map((e) => [e.id, e])), a = n.panes.find((e) => e.id === t.activePaneId), o = e.windows.flatMap((e) => X(e.root)), s = (e) => {
		let t = i.get(e.id), n = t ?? a;
		return t && (t.computerId ?? "") === e.computerId && (t.kindId ?? "") === e.kindId ? t : n && (n.computerId ?? "") === e.computerId ? {
			...n,
			id: e.id,
			kindId: e.kindId
		} : {
			id: e.id,
			computerId: e.computerId,
			kindId: e.kindId
		};
	}, c = new Map(n.panes.map((e, t) => [e.id, t])), l = o.map(s);
	return r !== "custom" && l.sort((e, t) => (c.get(e.id) ?? Infinity) - (c.get(t.id) ?? Infinity) || 0), {
		...n,
		panes: l,
		focusedPaneId: e.activePaneId,
		expandedPaneId: e.zoomedPaneId,
		arrangement: r
	};
}
function an(e) {
	let [t, n] = q(tn), [r, i] = q(null), a = e?.view, o = G(() => a ? nn(a, r) : t, [
		a,
		r,
		t
	]), s = K({
		layout: o,
		view: a,
		onViewChange: e?.onViewChange
	});
	s.current = {
		layout: o,
		view: a,
		onViewChange: e?.onViewChange
	};
	let c = U((e, t, r) => {
		let a = s.current;
		if (!a.view) {
			n(e);
			return;
		}
		if (t === "ignore") return;
		let o = a.layout, c = e(o), l = a.view.arrangement ?? "grid", u = r ?? l, d = c.windows[0]?.root;
		if (t === "resize") {
			d && (s.current = {
				...a,
				layout: c
			}, i({
				root: d,
				arrangement: l
			}));
			return;
		}
		if (c === o) return;
		d && (u === "custom" || t === "arrange") && i({
			root: d,
			arrangement: u
		});
		let f = rn(c, o, a.view, u);
		s.current = {
			...a,
			layout: c,
			view: f
		};
		let p = a.view.panes.find((e) => !f.panes.some((t) => t.id === e.id));
		a.onViewChange?.(f, {
			reason: t,
			paneId: t === "close" ? p?.id ?? null : c.activePaneId
		});
	}, []);
	W(() => {
		if (!a) try {
			globalThis.localStorage?.setItem(se, JSON.stringify(o));
		} catch {}
	}, [o, a]);
	let l = G(() => o.windows.find((e) => e.id === o.activeWindowId) ?? o.windows[0] ?? null, [o.windows, o.activeWindowId]), u = G(() => l ? X(l.root) : [], [l]), d = G(() => [...new Set(u.map((e) => e.computerId))], [u]), f = U((e, t, n, r) => {
		c((t) => {
			let r = t.windows.find((e) => e.id === t.activeWindowId) ?? t.windows[0];
			if (!r) return t;
			let i = e(r.root);
			return {
				...t,
				windows: t.windows.map((e) => e.id === r.id ? {
					...e,
					root: i
				} : e),
				...n?.(i) ?? {}
			};
		}, t, r);
	}, [c]), p = U((e) => {
		c((t) => ({
			...t,
			activePaneId: e
		}), "focus");
	}, [c]), m = U((e, t, n) => {
		let r = Ft(en("pane"), t, n);
		f((t) => {
			let n = o.activePaneId && It(t, o.activePaneId) ? o.activePaneId : X(t)[0]?.id;
			return n ? Rt(t, n, e, r, en("split")) : t;
		}, "add", () => ({
			activePaneId: r.id,
			zoomedPaneId: null
		}), "custom");
	}, [f, o.activePaneId]), h = U(() => {
		c((e) => {
			let t = e.windows.find((t) => t.id === e.activeWindowId) ?? e.windows[0];
			if (!t || !e.activePaneId) return e;
			if (Lt(t.root) <= 1) {
				let n = e.windows.filter((e) => e.id !== t.id), r = n[0] ?? null;
				return {
					windows: n,
					activeWindowId: r?.id ?? null,
					activePaneId: r ? X(r.root)[0]?.id ?? null : null,
					zoomedPaneId: null
				};
			}
			let n = zt(t.root, e.activePaneId), r = X(n);
			return {
				...e,
				windows: e.windows.map((e) => e.id === t.id ? {
					...e,
					root: n
				} : e),
				activePaneId: r[r.length - 1]?.id ?? null,
				zoomedPaneId: null
			};
		}, "close");
	}, [c]), g = U((e, t) => f((n) => Vt(n, e, { computerId: t }), "computer"), [f]), _ = U((e, t) => f((n) => Vt(n, e, { kindId: t }), "kind"), [f]), v = U((e, t) => f((n) => Bt(n, e, t), "resize"), [f]), y = U((e) => {
		c((t) => {
			let n = t.windows.find((e) => e.id === t.activeWindowId) ?? t.windows[0];
			if (!n || !t.activePaneId) return t;
			let r = Wt(n.root, t.activePaneId, e);
			return r ? {
				...t,
				activePaneId: r,
				zoomedPaneId: null
			} : t;
		}, "focus");
	}, [c]), b = U((e) => {
		c((t) => {
			let n = t.windows.find((e) => e.id === t.activeWindowId) ?? t.windows[0];
			if (!n || !t.activePaneId) return t;
			let r = Gt(n.root, t.activePaneId, e);
			return r ? {
				...t,
				activePaneId: r,
				zoomedPaneId: null
			} : t;
		}, "focus");
	}, [c]), x = U(() => {
		c((e) => ({
			...e,
			zoomedPaneId: e.zoomedPaneId ? null : e.activePaneId
		}), "expand");
	}, [c]), S = U((e) => f((t) => Yt(t, e, () => en("split")), "arrange", () => ({ zoomedPaneId: null }), e), [f]), C = U((e, t) => {
		let n = Ft(en("pane"), e, t), r = {
			id: en("win"),
			root: n
		};
		c((e) => ({
			windows: [...e.windows, r],
			activeWindowId: r.id,
			activePaneId: n.id,
			zoomedPaneId: null
		}), "add");
	}, [c]), w = U((e) => {
		c((t) => {
			let n = t.windows.filter((t) => t.id !== e);
			if (t.activeWindowId !== e) return {
				...t,
				windows: n
			};
			let r = n[0] ?? null;
			return {
				windows: n,
				activeWindowId: r?.id ?? null,
				activePaneId: r ? X(r.root)[0]?.id ?? null : null,
				zoomedPaneId: null
			};
		}, "ignore");
	}, [c]), T = U((e) => {
		c((t) => {
			let n = t.windows.find((t) => t.id === e);
			return n ? {
				...t,
				activeWindowId: e,
				activePaneId: X(n.root)[0]?.id ?? null,
				zoomedPaneId: null
			} : t;
		}, "ignore");
	}, [c]), ee = U((e) => {
		c((t) => {
			if (t.windows.length < 2) return t;
			let n = t.windows.findIndex((e) => e.id === t.activeWindowId), r = t.windows[(n + e + t.windows.length) % t.windows.length];
			return r ? {
				...t,
				activeWindowId: r.id,
				activePaneId: X(r.root)[0]?.id ?? null,
				zoomedPaneId: null
			} : t;
		}, "ignore");
	}, [c]), te = U((e, t) => {
		e && c((n) => {
			if (n.windows.length > 0) {
				if (n.activePaneId) return n;
				let e = n.windows.find((e) => e.id === n.activeWindowId) ?? n.windows[0];
				return e ? {
					...n,
					activeWindowId: e.id,
					activePaneId: X(e.root)[0]?.id ?? null
				} : n;
			}
			let r = Ft(en("pane"), e, t), i = {
				id: en("win"),
				root: r
			};
			return {
				windows: [i],
				activeWindowId: i.id,
				activePaneId: r.id,
				zoomedPaneId: null
			};
		}, "ignore");
	}, [c]), E = U((e) => {
		let t = new Set(e);
		c((e) => {
			let n = !1, r = [];
			for (let i of e.windows) {
				let e = i.root;
				for (let r of X(i.root)) t.has(r.computerId) || (n = !0, e = Lt(e) <= 1 ? e : zt(e, r.id));
				if (Lt(e) === 1 && !t.has(X(e)[0].computerId)) {
					n = !0;
					continue;
				}
				r.push(e === i.root ? i : {
					...i,
					root: e
				});
			}
			if (!n) return e;
			let i = r.find((t) => t.id === e.activeWindowId) ?? r[0] ?? null, a = i ? X(i.root) : [];
			return {
				windows: r,
				activeWindowId: i?.id ?? null,
				activePaneId: a.some((t) => t.id === e.activePaneId) ? e.activePaneId : a[0]?.id ?? null,
				zoomedPaneId: null
			};
		}, "ignore");
	}, [c]);
	return {
		windows: o.windows,
		activeWindow: l,
		activePaneId: o.activePaneId,
		zoomedPaneId: o.zoomedPaneId,
		panes: u,
		openComputerIds: d,
		focusPane: p,
		split: m,
		closeActivePane: h,
		setPaneComputer: g,
		setPaneKind: _,
		resize: v,
		move: y,
		cycle: b,
		toggleZoom: x,
		arrange: S,
		newWindow: C,
		closeWindow: w,
		selectWindow: T,
		stepWindow: ee,
		ensureSeeded: te,
		reconcile: E
	};
}
//#endregion
//#region src/components/compute/lib/paneKinds.ts
function on(e, t) {
	return e.find((e) => e.id === t) ?? e[0] ?? null;
}
function sn(e, t) {
	return t ? e.filter((e) => !e.appliesTo || e.appliesTo(t)) : [...e];
}
function cn(e, t) {
	return sn(e, t)[0] ?? e[0] ?? null;
}
function ln(e, t, n) {
	let r = n ? sn(e, n) : e;
	return r.length === 0 ? null : r[(r.findIndex((e) => e.id === t) + 1) % r.length] ?? null;
}
function un(e, t, n) {
	return t.filter((t) => on(e, t)?.quota === n).length;
}
//#endregion
//#region src/components/compute/components/LabFleetRail.tsx
var dn = {
	provisioning: "text-info",
	waiting: "text-warning",
	running: "text-primary",
	error: "text-danger",
	idle: "text-success",
	stopped: "text-text-tertiary"
};
function fn(e, t) {
	return t || !Number.isInteger(e) ? `$${e.toFixed(2)}` : `$${e.toFixed(0)}`;
}
function pn(e, t) {
	let n = [`${t} ${t === 1 ? "computer" : "computers"}`], r = e.spentUsd ?? e.liveSpendUsd;
	return typeof e.budgetUsd == "number" && e.budgetUsd > 0 ? n.push(`${fn(r, !0)} / ${fn(e.budgetUsd, !1)}`) : r > 0 && n.push(fn(r, !0)), e.botCount && n.push(`${e.botCount} ${e.botCount === 1 ? "bot" : "bots"}`), n.join(" · ");
}
function mn({ computers: t, activeComputerId: n, openComputerIds: r, selectedIds: i, onSelect: o, onOpenInPane: s, statusFilter: c = null, onStatusFilterChange: l, tab: u, onTabChange: p, onCreate: m, className: g }) {
	let [_, v] = q("computers"), y = u ?? _, b = (e) => {
		v(e), p?.(e);
	}, [C, w] = q(""), [T, ee] = q(/* @__PURE__ */ new Set()), te = G(() => new Set(r), [r]), E = mt(), D = E?.projects ?? [], ne = E?.projectsAbsent ?? !0, re = G(() => {
		let e = D.filter((e) => e.id !== "__unassigned__" && e.computers.length > 0);
		if (ne || e.length === 0) return [{
			id: "__all",
			name: "",
			quickLine: "",
			computers: t
		}];
		let n = e.map((e) => ({
			id: e.id,
			name: e.name,
			quickLine: pn(e, e.computers.length),
			computers: e.computers
		})), r = new Set(n.flatMap((e) => e.computers.map((e) => e.id))), i = t.filter((e) => !r.has(e.id));
		if (i.length > 0) {
			let e = D.find((e) => e.id === ie);
			n.push({
				id: ie,
				name: "Unassigned",
				quickLine: pn({
					budgetUsd: void 0,
					spentUsd: void 0,
					liveSpendUsd: 0,
					botCount: e?.botCount
				}, i.length),
				computers: i
			});
		}
		return n;
	}, [
		D,
		ne,
		t
	]), O = G(() => {
		let e = /* @__PURE__ */ new Map(), t = 0;
		for (let n of re) for (let r of n.computers) e.set(r.id, t += 1);
		return e;
	}, [re]), k = U((e) => ye(e, C) && (!c || N(e) === c), [C, c]), ae = G(() => t.filter(Fe).sort(Ne), [t]), j = [{
		label: "Show",
		items: [{
			label: "Every status",
			checked: !c,
			onSelect: () => l?.(null)
		}, ...[
			"waiting",
			"running",
			"provisioning",
			"error",
			"idle",
			"stopped"
		].map((e) => ({
			label: A[e].label,
			checked: c === e,
			onSelect: () => l?.(c === e ? null : e)
		}))]
	}], M = t.length === 0, oe = /* @__PURE__ */ Y("div", {
		"data-testid": "lab-fleet-empty",
		className: "px-3 py-4 flex flex-col items-start gap-2",
		children: [
			/* @__PURE__ */ J("div", {
				className: "text-[13px] font-semibold text-text-primary",
				children: "No computers in the lab"
			}),
			/* @__PURE__ */ J("div", {
				className: "text-[12px] text-text-secondary",
				children: m ? "Start a computer and it opens here in a pane." : "Nothing in the fleet is shared with you yet."
			}),
			m && /* @__PURE__ */ J("button", {
				"data-ui-part": "",
				type: "button",
				onClick: m,
				"data-testid": "lab-fleet-empty-create",
				className: "text-[12px] font-semibold rounded-md px-3 py-1 cursor-pointer border border-primary text-primary bg-transparent hover:bg-surface-hover",
				children: "+ New computer"
			})
		]
	});
	return /* @__PURE__ */ Y("div", {
		"data-testid": "lab-fleet-rail",
		className: e("flex flex-col h-full min-h-0 border-r border-border bg-surface", g),
		children: [
			/* @__PURE__ */ Y("div", {
				role: "tablist",
				"aria-label": "Fleet",
				className: "flex shrink-0 border-b border-border",
				children: [/* @__PURE__ */ J(hn, {
					selected: y === "computers",
					onSelect: () => b("computers"),
					icon: /* @__PURE__ */ J(d, { size: 14 }),
					label: "Computers",
					count: t.length
				}), /* @__PURE__ */ J(hn, {
					selected: y === "agents",
					onSelect: () => b("agents"),
					icon: /* @__PURE__ */ J(f, { size: 14 }),
					label: "Agents",
					count: ae.length
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "flex items-center gap-1.5 px-2 py-2 shrink-0",
				children: [/* @__PURE__ */ J(x, {
					value: C,
					onChange: w,
					onClear: () => w(""),
					placeholder: "Find computer or agent…",
					className: "flex-1 min-w-0"
				}), l && /* @__PURE__ */ J(S, {
					trigger: /* @__PURE__ */ J(a, { size: 14 }),
					triggerLabel: "Filter by status",
					triggerTitle: c ? `Showing ${A[c].label}` : "Filter by status",
					triggerClassName: e(c && "text-primary border-primary"),
					align: "end",
					sections: j,
					"data-testid": "lab-fleet-filter"
				})]
			}),
			y === "computers" ? /* @__PURE__ */ J(gn, {
				label: "computers",
				emptyState: M ? oe : void 0,
				children: re.map((t) => {
					let r = t.computers.filter(k);
					if (r.length === 0) return null;
					let a = T.has(t.id) && !C;
					return /* @__PURE__ */ Y("div", {
						role: "presentation",
						children: [t.name && /* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							tabIndex: -1,
							"aria-expanded": !a,
							onClick: () => ee((e) => {
								let n = new Set(e);
								return n.has(t.id) ? n.delete(t.id) : n.add(t.id), n;
							}),
							"data-testid": "lab-fleet-group",
							className: "w-full flex items-start gap-1.5 px-2 pt-2.5 pb-1 text-left bg-transparent border-none cursor-pointer hover:bg-surface-hover",
							children: [/* @__PURE__ */ J(h, {
								size: 12,
								className: e("mt-0.5 shrink-0 text-text-tertiary transition-transform", a && "-rotate-90")
							}), /* @__PURE__ */ Y("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ J("span", {
									className: "block text-sm font-semibold text-text-primary truncate",
									children: t.name
								}), /* @__PURE__ */ J("span", {
									className: "block text-xs text-text-tertiary truncate tabular-nums",
									children: t.quickLine
								})]
							})]
						}), !a && r.map((e) => /* @__PURE__ */ J(_n, {
							computer: e,
							number: O.get(e.id) ?? 0,
							active: e.id === n,
							selected: i?.has(e.id) ?? !1,
							open: te.has(e.id),
							onSelect: o,
							onOpenInPane: s
						}, e.id))]
					}, t.id);
				})
			}) : /* @__PURE__ */ J(gn, {
				label: "agents",
				children: ae.filter(k).map((e) => /* @__PURE__ */ J(_n, {
					computer: e,
					number: O.get(e.id) ?? 0,
					active: e.id === n,
					selected: i?.has(e.id) ?? !1,
					open: te.has(e.id),
					onSelect: o,
					onOpenInPane: s,
					showTask: !0
				}, e.id))
			})
		]
	});
}
function hn({ selected: t, onSelect: n, icon: r, label: i, count: a }) {
	return /* @__PURE__ */ Y("button", {
		"data-ui-part": "",
		type: "button",
		role: "tab",
		"aria-selected": t,
		onClick: n,
		className: e("flex-1 inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[12px] bg-transparent border-0 border-b-2 cursor-pointer transition-colors", t ? "border-primary text-text-primary font-semibold" : "border-transparent text-text-secondary hover:text-text-primary"),
		children: [
			r,
			i,
			/* @__PURE__ */ J("span", {
				className: "text-xs font-normal text-text-tertiary tabular-nums",
				children: a
			})
		]
	});
}
function gn({ label: e, children: t, emptyState: n }) {
	let r = K(null), i = U((e) => {
		if (![
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(e.key)) return;
		let t = Array.from(r.current?.querySelectorAll("[data-rail-row]") ?? []);
		if (t.length === 0) return;
		e.preventDefault();
		let n = t.findIndex((e) => e === document.activeElement);
		t[e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : n < 0 ? 0 : (n + (e.key === "ArrowDown" ? 1 : -1) + t.length) % t.length]?.focus();
	}, []), a = Array.isArray(t) ? t.every((e) => !e) : !t;
	return /* @__PURE__ */ J("div", {
		ref: r,
		role: "listbox",
		"data-ui-listbox": "lab-fleet",
		"aria-label": e,
		onKeyDown: i,
		className: "flex-1 min-h-0 overflow-y-auto pb-2",
		children: a ? n ?? /* @__PURE__ */ J("div", {
			className: "px-3 py-2 text-[12px] text-text-tertiary",
			children: "Nothing matches."
		}) : t
	});
}
function _n({ computer: t, number: n, active: r, selected: i, open: a, onSelect: o, onOpenInPane: s, showTask: c = !1 }) {
	let l = N(t), u = A[l], d = he(t);
	return /* @__PURE__ */ Y("div", {
		role: "presentation",
		className: e("group relative flex items-stretch", r ? "bg-primary-bg" : i ? "bg-surface-hover" : "hover:bg-surface-hover"),
		children: [/* @__PURE__ */ Y("button", {
			"data-ui-part": "",
			"data-rail-row": !0,
			type: "button",
			role: "option",
			"aria-selected": r,
			tabIndex: r ? 0 : -1,
			"data-selected": i || void 0,
			title: `${t.label} — ${u.label}${t.currentTask ? ` · ${t.currentTask}` : ""}`,
			onClick: (e) => o(t, { toggle: e.metaKey || e.ctrlKey }),
			onAuxClick: (e) => {
				e.button === 1 && s && (e.preventDefault(), s(t));
			},
			onKeyDown: (e) => {
				e.key === "Enter" && (e.metaKey || e.ctrlKey) && s && (e.preventDefault(), s(t));
			},
			className: e("min-w-0 flex-1 text-left flex items-start gap-2 pl-2 pr-1 py-1.5 border-l-2 cursor-pointer bg-transparent border-y-0 border-r-0", "focus:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-inset", r ? "border-primary" : i ? "border-border-emphasis" : "border-transparent"),
			children: [
				/* @__PURE__ */ J("span", {
					className: "w-5 shrink-0 text-right text-xs text-text-tertiary tabular-nums leading-5",
					children: n
				}),
				/* @__PURE__ */ J("span", {
					className: "w-3.5 shrink-0 flex justify-center leading-5 pt-[5px]",
					children: d ? /* @__PURE__ */ J(v, {
						size: 14,
						"aria-label": `laptop · ${u.label}`,
						className: e("-mt-[2px]", dn[l])
					}) : /* @__PURE__ */ J(T, {
						size: "xs",
						color: u.color,
						pulse: u.pulse,
						"aria-label": u.label
					})
				}),
				/* @__PURE__ */ Y("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ J("span", {
						className: e("block text-sm leading-5 truncate font-mono", r ? "text-text-primary font-semibold" : "text-text-secondary"),
						children: t.label
					}), c && /* @__PURE__ */ Y("span", {
						className: "block text-xs text-text-tertiary truncate",
						children: [/* @__PURE__ */ J("span", {
							className: e("font-semibold", dn[l]),
							children: u.label
						}), t.currentTask ? ` · ${t.currentTask}` : ""]
					})]
				}),
				i && /* @__PURE__ */ J("span", {
					"aria-label": "selected as a target",
					className: "text-xs text-primary leading-5",
					children: "✓"
				}),
				a && /* @__PURE__ */ J("span", {
					"aria-label": "open in a pane",
					title: "Open in a pane",
					className: "text-xs text-primary leading-5",
					children: "▣"
				})
			]
		}), s && /* @__PURE__ */ J("button", {
			"data-ui-part": "",
			type: "button",
			tabIndex: -1,
			onClick: () => s(t),
			"aria-label": `Open ${t.label} in a new pane`,
			title: "Open in a new pane",
			className: e("px-2 shrink-0 bg-transparent border-none cursor-pointer text-text-tertiary hover:text-primary", r ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"),
			children: /* @__PURE__ */ J(_, { size: 13 })
		})]
	});
}
//#endregion
//#region src/components/compute/components/LabWorkspaceChrome.tsx
var vn = [
	{
		status: "waiting",
		word: (e) => e === 1 ? "needs you" : "need you",
		tone: "warning",
		hint: "Show only computers waiting on an answer"
	},
	{
		status: "running",
		word: () => "running",
		tone: "info",
		hint: "Show only computers with a run in flight"
	},
	{
		status: "provisioning",
		word: () => "provisioning",
		tone: "info",
		hint: "Show only computers still starting up",
		onlyWhenPresent: !0
	},
	{
		status: "error",
		word: (e) => e === 1 ? "error" : "errors",
		tone: "danger",
		hint: "Show only computers whose last run failed"
	}
], yn = {
	waiting: "needsYou",
	running: "running",
	provisioning: "provisioning",
	error: "error"
};
function bn({ title: r, summary: i, statusFilter: a, onStatusFilter: s, canCreate: c, onCreate: l, onKeys: u, keysOpen: d, keysChord: f, actions: p, leaderLabel: m }) {
	return /* @__PURE__ */ Y("div", {
		"data-testid": "lab-header",
		className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 shrink-0 border-b border-border bg-surface",
		children: [
			/* @__PURE__ */ Y("div", {
				className: "flex items-baseline gap-2 min-w-0",
				children: [r !== null && /* @__PURE__ */ J("span", {
					className: "text-[14px] font-semibold text-text-primary truncate",
					children: r
				}), /* @__PURE__ */ Y("span", {
					"data-testid": "lab-summary",
					className: "text-[12px] text-text-tertiary tabular-nums whitespace-nowrap",
					children: [
						r !== null && /* @__PURE__ */ J("span", {
							"aria-hidden": "true",
							children: "· "
						}),
						i.computers,
						" ",
						i.computers === 1 ? "computer" : "computers",
						" · ",
						i.agents,
						" ",
						i.agents === 1 ? "agent" : "agents"
					]
				})]
			}),
			/* @__PURE__ */ J("span", { className: "flex-1" }),
			/* @__PURE__ */ J("div", {
				role: "group",
				"aria-label": "Fleet status",
				className: "flex items-center gap-1.5",
				children: vn.map(({ status: t, word: r, tone: o, hint: c, onlyWhenPresent: l }) => {
					let u = i[yn[t]] ?? 0, d = a === t;
					return l && u === 0 && !d ? null : /* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						"aria-pressed": d,
						onClick: () => s(d ? null : t),
						title: d ? "Show every computer" : c,
						"data-testid": `lab-pill-${t}`,
						className: e("rounded-full p-0 bg-transparent border-none cursor-pointer", "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary", u === 0 && !d && "opacity-60"),
						children: /* @__PURE__ */ Y(n, {
							size: "md",
							tone: o,
							dot: "static",
							outline: d ? void 0 : "soft",
							solid: d,
							className: "px-2 tabular-nums",
							children: [
								u,
								" ",
								r(u)
							]
						})
					}, t);
				})
			}),
			m && /* @__PURE__ */ J("span", {
				"data-testid": "leader-armed",
				className: "animate-pulse",
				children: /* @__PURE__ */ Y(n, {
					size: "sm",
					tone: "caution",
					children: [m, " …"]
				})
			}),
			c && /* @__PURE__ */ Y(t, {
				size: "sm",
				variant: "primary",
				onClick: l,
				"data-testid": "lab-create",
				children: [/* @__PURE__ */ J(g, { size: 14 }), " Computer"]
			}),
			/* @__PURE__ */ Y(t, {
				size: "sm",
				variant: "secondary",
				onClick: u,
				"aria-pressed": d,
				title: `Keyboard shortcuts${f ? ` · ${f}` : ""}`,
				"data-testid": "lab-keys",
				children: [/* @__PURE__ */ J(o, { size: 14 }), " Keys"]
			}),
			p
		]
	});
}
function xn({ label: t, onClick: n, pressed: r, disabled: i, children: a, testId: o }) {
	return /* @__PURE__ */ J("button", {
		"data-ui-part": "",
		type: "button",
		onClick: n,
		"aria-label": t,
		title: t,
		"aria-pressed": r,
		disabled: i,
		"data-testid": o,
		className: e("h-6.5 w-6.5 inline-flex items-center justify-center rounded-md border border-border bg-transparent cursor-pointer", "text-text-secondary hover:bg-surface-hover hover:text-text-primary disabled:opacity-40 disabled:cursor-not-allowed", r && "bg-surface-hover text-text-primary"),
		children: a
	});
}
function Sn({ panes: t, onFocusPane: n, onAddPane: r, canAddPane: i, shellsOpen: a, maxShells: o, onArrange: d, zoomed: f, onToggleZoom: p, moreSections: m }) {
	return /* @__PURE__ */ Y("div", {
		"data-testid": "lab-pane-toolbar",
		className: "flex items-center gap-1.5 px-2 py-1.5 shrink-0",
		children: [
			/* @__PURE__ */ J(S, {
				trigger: /* @__PURE__ */ Y("span", {
					className: "text-[12px]",
					children: [
						t.length,
						" ",
						t.length === 1 ? "pane" : "panes",
						" ▾"
					]
				}),
				triggerLabel: "Panes",
				triggerTestId: "lab-panes-menu",
				sections: [{
					label: "Panes in this window",
					items: t.map((e, t) => ({
						label: `${t + 1}. ${e.label}`,
						trailing: e.kind,
						active: e.active,
						onSelect: () => n(e.id)
					}))
				}]
			}),
			/* @__PURE__ */ J(xn, {
				label: "Add a pane",
				onClick: r,
				disabled: !i,
				testId: "lab-add-pane",
				children: /* @__PURE__ */ J(g, { size: 14 })
			}),
			/* @__PURE__ */ J("span", { className: "flex-1" }),
			/* @__PURE__ */ Y("span", {
				"data-testid": "lab-shell-count",
				title: "Open terminals hold a real shell against the runtime's limit",
				className: e("text-[12px] tabular-nums", a >= o ? "text-warning" : "text-text-tertiary"),
				children: [
					a,
					" / ",
					o,
					" shells"
				]
			}),
			/* @__PURE__ */ J(xn, {
				label: "Arrange as a list",
				onClick: () => d("rows"),
				testId: "lab-arrange-rows",
				children: /* @__PURE__ */ J(c, { size: 14 })
			}),
			/* @__PURE__ */ J(xn, {
				label: "Arrange as a split",
				onClick: () => d("main"),
				testId: "lab-arrange-main",
				children: /* @__PURE__ */ J(s, { size: 14 })
			}),
			/* @__PURE__ */ J(xn, {
				label: f ? "Restore panes" : "Expand the focused pane",
				onClick: p,
				pressed: f,
				testId: "lab-zoom",
				children: /* @__PURE__ */ J(l, { size: 14 })
			}),
			/* @__PURE__ */ J(S, {
				trigger: /* @__PURE__ */ J(u, { size: 14 }),
				triggerLabel: "More lab commands",
				align: "end",
				sections: m,
				"data-testid": "lab-more-menu"
			})
		]
	});
}
var Cn = {
	provisioning: {
		label: "Provisioning",
		tone: "info"
	},
	waiting: {
		label: "Needs you",
		tone: "warning"
	},
	running: {
		label: "Running",
		tone: "info"
	},
	error: {
		label: "Error",
		tone: "danger"
	},
	idle: {
		label: "Idle",
		tone: "success"
	},
	stopped: {
		label: "Stopped",
		tone: "neutral"
	}
}, wn = {
	queued: {
		label: "Queued",
		tone: "neutral"
	},
	running: Cn.running,
	waiting: Cn.waiting,
	done: {
		label: "Done",
		tone: "success"
	},
	failed: {
		label: "Failed",
		tone: "danger"
	},
	stopped: Cn.stopped
};
function Tn({ computer: t, kind: r, kinds: i, onSwitchKind: a, active: o, zoomed: s, broadcasting: c, models: d, onFocus: f, onClose: p, onToggleZoom: h, moreSections: g, state: _, showUnknown: v = !0, mode: y, children: b }) {
	let x = N(t), C = A[x], w = _ ? wn[_] : Cn[x];
	return /* @__PURE__ */ Y("section", {
		"data-ui-part": "",
		"aria-label": `${r.title ?? r.label} · ${t.label}`,
		"data-testid": "lab-pane",
		"data-active": o || void 0,
		onMouseDown: f,
		onFocusCapture: f,
		className: e("@container flex flex-col flex-1 min-w-0 min-h-0 h-full rounded-lg border overflow-hidden bg-surface", o ? "border-primary" : "border-border"),
		children: [/* @__PURE__ */ Y("header", {
			className: "shrink-0 flex flex-col gap-0.5 px-2.5 py-1.5 border-b border-border",
			children: [/* @__PURE__ */ Y("div", {
				className: "flex items-center gap-1.5 min-w-0",
				children: [
					/* @__PURE__ */ J(S, {
						trigger: /* @__PURE__ */ Y("span", {
							className: "inline-flex items-center gap-1 text-[12px] font-semibold text-text-primary whitespace-nowrap",
							children: [
								r.icon,
								/* @__PURE__ */ J("span", {
									className: "hidden @[18rem]:inline",
									children: r.title ?? r.label
								}),
								" ▾"
							]
						}),
						triggerLabel: "Pane kind",
						triggerVariant: "link",
						triggerTestId: "lab-pane-kind",
						sections: [{
							label: "Show this computer as",
							items: i.map((e) => ({
								label: e.title ?? e.label,
								icon: e.icon,
								description: e.description,
								active: e.id === r.id,
								onSelect: () => a(e)
							}))
						}]
					}),
					/* @__PURE__ */ J("span", {
						"aria-hidden": "true",
						className: "text-xs text-text-tertiary",
						children: "·"
					}),
					/* @__PURE__ */ J(T, {
						size: "xs",
						color: _ === "queued" ? "var(--color-text-tertiary)" : C.color,
						pulse: _ !== "queued" && C.pulse,
						"aria-label": _ ? w.label : C.label
					}),
					/* @__PURE__ */ J("span", {
						className: "min-w-[3rem] text-[12px] font-mono text-text-primary truncate",
						title: t.project ?? t.label,
						children: t.label
					}),
					/* @__PURE__ */ J("span", {
						className: "hidden @[20rem]:inline-flex shrink-0",
						"data-testid": "lab-pane-status",
						children: /* @__PURE__ */ J(n, {
							size: "xs",
							tone: w.tone,
							outline: "soft",
							children: w.label
						})
					}),
					s && /* @__PURE__ */ J("span", {
						className: "text-[11px] text-text-tertiary",
						children: "expanded"
					}),
					/* @__PURE__ */ J("span", { className: "flex-1" }),
					/* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: h,
						"aria-label": s ? `Restore ${t.label}` : `Expand ${t.label}`,
						title: s ? "Restore" : "Expand",
						className: "hidden @[16rem]:inline-flex p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-text-primary hover:bg-surface-hover",
						children: /* @__PURE__ */ J(l, { size: 13 })
					}),
					/* @__PURE__ */ J(S, {
						trigger: /* @__PURE__ */ J(u, { size: 13 }),
						triggerLabel: `More for ${t.label}`,
						triggerVariant: "link",
						align: "end",
						sections: g
					}),
					/* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: p,
						"aria-label": `Close pane ${t.label}`,
						title: "Close pane",
						className: "p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-danger hover:bg-surface-hover",
						children: /* @__PURE__ */ J(m, { size: 13 })
					})
				]
			}), /* @__PURE__ */ J(ae, {
				variant: "meta",
				computer: t,
				models: d,
				broadcasting: c,
				showUnknown: v,
				mode: y === null ? "" : y ?? r.statusMode ?? r.label,
				"data-testid": "lab-pane-meta"
			})]
		}), /* @__PURE__ */ J("div", {
			className: "flex-1 min-h-0 flex flex-col",
			children: b
		})]
	});
}
//#endregion
//#region src/components/compute/lib/keymap.ts
var En = {
	key: "b",
	ctrl: !0,
	label: "⌃B"
}, Dn = [
	{
		command: "focus-left",
		leaderKey: "h",
		key: "ArrowLeft",
		meta: !0,
		shift: !0,
		label: "⌘⇧←",
		description: "Focus the pane to the left",
		group: "navigate"
	},
	{
		command: "focus-right",
		leaderKey: "l",
		key: "ArrowRight",
		meta: !0,
		shift: !0,
		label: "⌘⇧→",
		description: "Focus the pane to the right",
		group: "navigate"
	},
	{
		command: "focus-up",
		leaderKey: "k",
		key: "ArrowUp",
		meta: !0,
		shift: !0,
		label: "⌘⇧↑",
		description: "Focus the pane above",
		group: "navigate"
	},
	{
		command: "focus-down",
		leaderKey: "j",
		key: "ArrowDown",
		meta: !0,
		shift: !0,
		label: "⌘⇧↓",
		description: "Focus the pane below",
		group: "navigate"
	},
	{
		command: "split-right",
		leaderKey: "|",
		key: "Enter",
		meta: !0,
		label: "⌘⏎",
		description: "New pane beside this one",
		group: "panes"
	},
	{
		command: "split-down",
		leaderKey: "-",
		key: "Enter",
		meta: !0,
		shift: !0,
		label: "⌘⇧⏎",
		description: "New pane below this one",
		group: "panes"
	},
	{
		command: "close-pane",
		leaderKey: "x",
		key: "Backspace",
		meta: !0,
		label: "⌘⌫",
		description: "Close the focused pane",
		group: "panes"
	},
	{
		command: "zoom-pane",
		leaderKey: "z",
		key: "f",
		meta: !0,
		shift: !0,
		label: "⌘⇧F",
		description: "Zoom the focused pane to fill the lab",
		group: "panes"
	},
	{
		command: "next-kind",
		leaderKey: "e",
		key: "e",
		meta: !0,
		shift: !0,
		label: "⌘⇧E",
		description: "Switch this pane between shell, agent and anything else registered",
		group: "panes"
	},
	{
		command: "jump",
		leaderKey: "w",
		key: "k",
		meta: !0,
		label: "⌘K",
		description: "Jump to a computer or pane by name",
		group: "navigate"
	},
	{
		command: "focus-composer",
		leaderKey: ":",
		key: "l",
		meta: !0,
		shift: !0,
		label: "⌘⇧L",
		description: "Jump to the prompt bar",
		group: "navigate"
	},
	{
		command: "focus-rail",
		leaderKey: "r",
		key: "u",
		meta: !0,
		shift: !0,
		label: "⌘⇧U",
		description: "Focus the rail — again for the agents list, again back to the panes",
		group: "navigate"
	},
	{
		command: "leave-pane",
		leaderKey: "q",
		key: "Escape",
		shift: !0,
		label: "⇧esc",
		description: "Leave the focused pane for the prompt bar — the keyboard way out of a terminal",
		group: "navigate"
	},
	{
		command: "toggle-broadcast",
		leaderKey: "s",
		key: "b",
		meta: !0,
		shift: !0,
		label: "⌘⇧B",
		description: "Send the prompt bar to every pane at once",
		group: "lab"
	},
	{
		command: "help",
		leaderKey: "?",
		key: "/",
		meta: !0,
		label: "⌘/",
		description: "Show these shortcuts",
		group: "lab"
	},
	{
		command: "exit",
		leaderKey: "d",
		key: "Escape",
		label: "esc",
		description: "Leave the lab",
		group: "lab"
	}
];
function On(e, t) {
	return !e || e.key.toLowerCase() !== t.key.toLowerCase() ? !1 : !!e.ctrl === t.ctrlKey && !!e.meta === t.metaKey && !!e.alt === t.altKey;
}
function kn(e, t) {
	let n = t.key.toLowerCase();
	return e.find((e) => e.leaderKey && e.leaderKey.toLowerCase() === n)?.command ?? null;
}
function An(e, t) {
	let n = t.metaKey || t.ctrlKey;
	for (let r of e) if (r.key.toLowerCase() === t.key.toLowerCase() && !!(r.meta || r.ctrl) === n && !!r.shift === t.shiftKey && !!r.alt === t.altKey) return r.command;
	return null;
}
function jn(e) {
	return [
		"panes",
		"navigate",
		"lab"
	].map((t) => ({
		group: t,
		bindings: e.filter((e) => e.group === t)
	})).filter((e) => e.bindings.length > 0);
}
function Mn(e, t) {
	return e.find((e) => e.command === t)?.label ?? null;
}
//#endregion
//#region src/components/compute/lib/chromeTokens.ts
var Nn = {
	"--color-code-bg": "var(--color-surface)",
	"--color-code-panel": "var(--color-surface-panel)",
	"--color-code-surface": "var(--color-surface-hover)",
	"--color-code-border": "var(--color-border)",
	"--color-code-text": "var(--color-text-primary)",
	"--color-code-subtle": "var(--color-text-secondary)",
	"--color-code-muted": "var(--color-text-secondary)",
	"--color-code-comment": "var(--color-text-tertiary)",
	"--color-code-raised": "var(--color-text-tertiary)",
	"--color-code-green": "var(--color-success)",
	"--color-code-red": "var(--color-danger)",
	"--color-code-blue": "var(--color-info)",
	"--color-code-peach": "var(--color-caution)",
	"--color-code-mauve": "var(--color-primary)",
	"--color-code-yellow": "var(--color-warning)"
};
function Pn(e) {
	return e === "app" ? Nn : void 0;
}
//#endregion
//#region src/components/compute/components/PaneField.tsx
var Fn = 4, In = 17, Ln = 10, Rn = (e) => `${Math.round(e * 1e5) / 1e3}%`;
function zn({ node: t, expandedPaneId: n = null, renderLeaf: r, onRatioChange: i, rows: a = 1, className: o }) {
	let s = K(null), c = new Map(X(t).map((e) => [e.id, e])), l = Ht(t).sort((e, t) => e.id < t.id ? -1 : 1), u = n != null && c.has(n) ? n : null, d = U((e, t) => {
		e.preventDefault();
		let n = t.direction === "row", r = (e) => {
			let r = s.current?.getBoundingClientRect();
			if (!r?.width || !r.height) return;
			let a = n ? (e.clientX - r.left) / r.width - t.x : (e.clientY - r.top) / r.height - t.y;
			i(t.id, Math.min(Pt, Math.max(Nt, a / (n ? t.width : t.height))));
		}, a = () => {
			globalThis.removeEventListener("pointermove", r), globalThis.removeEventListener("pointerup", a), globalThis.removeEventListener("pointercancel", a);
		};
		globalThis.addEventListener("pointermove", r), globalThis.addEventListener("pointerup", a), globalThis.addEventListener("pointercancel", a);
	}, [i]), f = a > 2 && !u;
	return /* @__PURE__ */ J("div", {
		"data-testid": "lab-pane-field",
		className: e("min-h-0 min-w-0 overflow-x-hidden", f ? "overflow-y-auto" : "overflow-hidden", o),
		children: /* @__PURE__ */ Y("div", {
			ref: s,
			className: "relative w-full",
			style: { height: f ? `max(100%, ${a * (a > 3 ? In : Ln)}rem)` : "100%" },
			children: [l.map((t) => {
				let n = t.id === u, i = u != null && !n, a = (e, t) => {
					let n = e > 1e-6 ? Fn : 0, r = e + t < 1 - 1e-6 ? Fn : 0;
					return {
						start: `calc(${Rn(e)} + ${n}px)`,
						size: `calc(${Rn(t)} - ${n + r}px)`
					};
				}, o = a(t.x, t.width), s = a(t.y, t.height);
				return /* @__PURE__ */ J("div", {
					className: e("absolute flex", i && "invisible"),
					style: n ? { inset: 0 } : {
						left: o.start,
						width: o.size,
						top: s.start,
						height: s.size
					},
					children: r(c.get(t.id))
				}, t.id);
			}), !u && Ut(t).map((t) => {
				let n = t.direction === "row", r = Math.round(t.ratio * 1e3) / 10;
				return /* @__PURE__ */ J("div", {
					role: "separator",
					"aria-orientation": n ? "vertical" : "horizontal",
					"aria-label": `Resize ${n ? "columns" : "rows"}`,
					"aria-valuenow": r,
					"aria-valuemin": 10,
					"aria-valuemax": 90,
					tabIndex: 0,
					onPointerDown: (e) => d(e, t),
					onKeyDown: (e) => {
						let r = n ? "ArrowLeft" : "ArrowUp", a = n ? "ArrowRight" : "ArrowDown";
						if (e.key !== r && e.key !== a) return;
						e.preventDefault();
						let o = (e.shiftKey ? .1 : .02) * (e.key === a ? 1 : -1);
						i(t.id, Math.min(.9, Math.max(.1, t.ratio + o)));
					},
					className: e("absolute rounded-sm bg-transparent hover:bg-primary/40 focus-visible:bg-primary/60 focus:outline-none transition-colors", n ? "w-2 cursor-col-resize" : "h-2 cursor-row-resize"),
					style: n ? {
						left: `calc(${Rn(t.x + t.width * t.ratio)} - ${Fn}px)`,
						top: Rn(t.y),
						height: Rn(t.height)
					} : {
						top: `calc(${Rn(t.y + t.height * t.ratio)} - ${Fn}px)`,
						left: Rn(t.x),
						width: Rn(t.width)
					}
				}, t.id);
			})]
		})
	});
}
//#endregion
//#region src/components/compute/components/ProjectSummary.tsx
function Bn(e) {
	let t = Math.max(0, Math.round(e / 6e4));
	return t < 60 ? `${t}m` : `${Math.floor(t / 60)}h ${String(t % 60).padStart(2, "0")}m`;
}
function Vn({ project: t, showMeter: r = !0, className: i, "data-testid": a }) {
	let { budgetUsd: o, spentUsd: s, maintenanceUsd: c, tokensUsed: l, tokenBudget: u } = t, d = typeof o == "number" && o > 0, f = s ?? t.liveSpendUsd, p = d ? f / o : 0, m = d && c ? c / o : null, h = t.computers.length, g = t.id === ie;
	return /* @__PURE__ */ Y("div", {
		"data-testid": a,
		className: e("flex flex-col gap-1 font-mono min-w-0", i),
		children: [
			/* @__PURE__ */ Y("div", {
				className: "flex items-center gap-2 text-[10px] leading-none min-w-0 flex-wrap",
				children: [
					d ? /* @__PURE__ */ Y("span", {
						className: "text-code-subtle tabular-nums shrink-0",
						children: [
							"$",
							f.toFixed(2),
							/* @__PURE__ */ Y("span", {
								className: "text-code-muted",
								children: [" / $", o.toFixed(0)]
							})
						]
					}) : /* @__PURE__ */ J("span", {
						className: "text-code-subtle tabular-nums shrink-0",
						children: f > 0 ? `$${f.toFixed(2)}` : "$—"
					}),
					l != null && /* @__PURE__ */ Y(Mt, { children: [/* @__PURE__ */ J("span", {
						"aria-hidden": "true",
						className: "text-code-raised",
						children: "│"
					}), /* @__PURE__ */ Y("span", {
						className: "text-code-muted tabular-nums shrink-0",
						title: u ? `${l} of ${u} tokens` : `${l} tokens`,
						children: [
							re(l),
							u ? /* @__PURE__ */ Y("span", {
								className: "text-code-raised",
								children: ["/", re(u)]
							}) : null,
							" tok"
						]
					})] }),
					/* @__PURE__ */ J("span", { className: "flex-1 min-w-0" }),
					t.botCount != null && t.botCount > 0 && /* @__PURE__ */ Y(n, {
						size: "xs",
						mono: !0,
						tone: "neutral",
						title: "Automations attached to this project",
						children: [
							t.botCount,
							" ",
							t.botCount === 1 ? "bot" : "bots"
						]
					}),
					h > 0 && /* @__PURE__ */ Y(n, {
						size: "xs",
						mono: !0,
						tone: t.activeCount > 0 ? "info" : "neutral",
						...t.activeCount > 0 ? { dot: "pulse" } : {},
						title: t.activeCount > 0 ? `${t.activeCount} of ${h} doing something right now` : `${h} idle`,
						children: [t.activeCount > 0 ? `${t.activeCount}/${h}` : h, " ▣"]
					}),
					t.soonestExpiryMs != null && /* @__PURE__ */ Y(n, {
						size: "xs",
						mono: !0,
						tone: t.soonestExpiryMs < 3e5 ? "warning" : "neutral",
						title: "Time until the first of these computers stops on its own",
						children: ["⟳ ", Bn(t.soonestExpiryMs)]
					})
				]
			}),
			r && d && /* @__PURE__ */ J(w, {
				label: "budget",
				value: p,
				note: m == null ? t.periodResetsAt ? `⟳ ${new Date(t.periodResetsAt).toLocaleDateString()}` : void 0 : `${Math.round(m * 100)}% is upkeep`,
				tone: "code"
			}),
			g && /* @__PURE__ */ J("span", {
				className: "text-[10px] text-code-raised",
				children: "not charged to any project"
			})
		]
	});
}
//#endregion
//#region src/components/compute/components/LabRail.tsx
var Hn = {
	waiting: 0,
	error: 1,
	running: 2,
	idle: 3,
	stopped: 4
};
function Un({ computers: t, activeComputerId: r, openComputerIds: i, onSelect: a, onOpenInPane: o, onWatch: s, onCreate: c, onOpenMenu: l, showAllActivity: u, onToggleShowAll: d, canManage: f = !1, models: p = [], className: m }) {
	let h = new Set(i), g = t.filter((e) => {
		let t = N(e);
		return t === "running" || t === "waiting" || t === "error" || t === "provisioning";
	}), _ = [...u ? t : g].sort((e, t) => (Hn[N(e)] ?? 9) - (Hn[N(t)] ?? 9)), v = mt(), y = v?.projects ?? [], b = v?.projectsAbsent ?? !0, x = y.filter((e) => e.id !== "__unassigned__" && e.computers.length > 0), S = y.find((e) => e.id === ie), C = !b && x.length > 0 ? [...x.map((e) => ({
		id: e.id,
		computers: e.computers,
		heading: /* @__PURE__ */ Y("div", {
			role: "presentation",
			className: "px-3 pt-2 pb-1 border-t border-code-border first:border-t-0 first:pt-1",
			children: [/* @__PURE__ */ J("span", {
				className: "block text-[11px] font-mono text-code-subtle truncate",
				children: e.name
			}), /* @__PURE__ */ J(Vn, {
				project: e,
				showMeter: !1,
				className: "mt-0.5"
			})]
		})
	})), ...S && S.computers.length > 0 ? [{
		id: ie,
		computers: S.computers,
		heading: /* @__PURE__ */ J("div", {
			role: "presentation",
			className: "px-3 pt-2 pb-1 text-[10px] font-mono text-code-raised lowercase tracking-wide border-t border-code-border",
			children: "unassigned"
		})
	}] : []] : null;
	return /* @__PURE__ */ Y("div", {
		className: e("flex flex-col h-full min-h-0 bg-code-panel border-r border-code-border", m),
		children: [
			/* @__PURE__ */ J(Wn, {
				title: "computers",
				count: t.length,
				rows: t,
				groups: C,
				activeId: r,
				onSelect: a,
				onOpenInPane: o ?? null,
				open: h,
				renderSub: null
			}),
			/* @__PURE__ */ Y("div", {
				className: "flex items-center px-3 py-1.5 border-y border-code-border shrink-0",
				children: [
					f && c ? /* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: c,
						className: "text-[11px] font-mono text-code-green bg-transparent border-none cursor-pointer p-0 hover:underline",
						children: "new"
					}) : /* @__PURE__ */ J("span", {
						className: "text-[11px] font-mono text-code-raised",
						children: "new"
					}),
					/* @__PURE__ */ J("span", { className: "flex-1" }),
					/* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: l,
						"aria-label": "Keyboard shortcuts",
						title: "Keyboard shortcuts",
						className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer p-0 hover:text-code-text",
						children: "keys"
					})
				]
			}),
			/* @__PURE__ */ J(Wn, {
				title: "agents",
				count: g.length,
				rows: _,
				activeId: r,
				onSelect: a,
				onOpenInPane: o ?? null,
				open: h,
				action: /* @__PURE__ */ J("button", {
					"data-ui-part": "",
					type: "button",
					onClick: d,
					"aria-pressed": u,
					title: u ? "Show only boxes doing something" : "Show every box",
					className: e("text-[11px] font-mono bg-transparent border-none cursor-pointer p-0", u ? "text-code-blue" : "text-code-muted hover:text-code-text"),
					children: "all"
				}),
				onWatch: s ?? null,
				renderSub: (e) => {
					let t = N(e), r = e.lastResult ? M(null, p) : null;
					return /* @__PURE__ */ Y("span", {
						className: "flex items-center gap-1 truncate",
						children: [
							/* @__PURE__ */ J(n, {
								size: "xs",
								mono: !0,
								tone: A[t].tone,
								className: "bg-transparent px-0",
								children: A[t].label
							}),
							e.currentTask && /* @__PURE__ */ Y(Mt, { children: [/* @__PURE__ */ J("span", {
								"aria-hidden": "true",
								className: "text-code-raised",
								children: "·"
							}), /* @__PURE__ */ J("span", {
								className: "truncate text-code-comment",
								children: e.currentTask
							})] }),
							!e.currentTask && r && /* @__PURE__ */ Y(Mt, { children: [/* @__PURE__ */ J("span", {
								"aria-hidden": "true",
								className: "text-code-raised",
								children: "·"
							}), /* @__PURE__ */ J("span", {
								className: "text-code-comment",
								children: r
							})] })
						]
					});
				}
			})
		]
	});
}
function Wn({ title: t, count: n, rows: r, activeId: i, open: a, onSelect: o, onOpenInPane: s, action: c, renderSub: l, onWatch: u = null, groups: d = null }) {
	let f = K(null), p = U((e) => {
		if (![
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(e.key)) return;
		let t = Array.from(f.current?.querySelectorAll("[data-rail-row]") ?? []);
		if (t.length === 0) return;
		let n = t.findIndex((e) => e === document.activeElement);
		e.preventDefault(), t[e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : n < 0 ? 0 : (n + (e.key === "ArrowDown" ? 1 : -1) + t.length) % t.length]?.focus();
	}, []);
	return /* @__PURE__ */ Y("div", {
		className: "flex flex-col min-h-0 flex-1",
		children: [/* @__PURE__ */ Y("div", {
			className: "flex items-center gap-2 px-3 py-2 shrink-0",
			children: [
				/* @__PURE__ */ J("span", {
					className: "text-[11px] font-mono text-code-subtle lowercase tracking-wide",
					children: t
				}),
				/* @__PURE__ */ J("span", {
					className: "text-[10px] font-mono text-code-raised tabular-nums",
					children: n
				}),
				/* @__PURE__ */ J("span", { className: "flex-1" }),
				c
			]
		}), r.length === 0 ? /* @__PURE__ */ J("div", {
			className: "px-3 pb-3 text-[11px] font-mono text-code-raised",
			children: "nothing here"
		}) : /* @__PURE__ */ J("div", {
			ref: f,
			role: "listbox",
			"data-ui-listbox": "lab-rail",
			"aria-label": t,
			onKeyDown: p,
			className: "flex-1 min-h-0 overflow-y-auto pb-1",
			children: d ? d.map((e) => /* @__PURE__ */ Y("div", {
				role: "presentation",
				children: [e.heading, e.computers.map(m)]
			}, e.id)) : r.map(m)
		})]
	});
	function m(t) {
		let n = N(t), r = A[n], c = t.id === i;
		return /* @__PURE__ */ Y("div", {
			role: "presentation",
			className: e("group relative flex items-stretch", c ? "bg-code-surface" : "hover:bg-code-surface/60"),
			children: [/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				"data-rail-row": !0,
				type: "button",
				role: "option",
				"aria-selected": c,
				tabIndex: c ? 0 : -1,
				title: `${r.label} — ${r.help}`,
				onClick: () => o(t),
				onAuxClick: (e) => {
					e.button === 1 && s && (e.preventDefault(), s(t));
				},
				onKeyDown: (e) => {
					e.key === "Enter" && (e.metaKey || e.ctrlKey) && s && (e.preventDefault(), s(t));
				},
				className: e("min-w-0 flex-1 text-left flex items-start gap-2 px-3 py-1.5 border-l-2 cursor-pointer bg-transparent transition-colors", "focus:outline-none focus-visible:ring-1 focus-visible:ring-code-blue focus-visible:ring-inset", c ? "border-code-blue" : "border-transparent"),
				children: [
					/* @__PURE__ */ J(T, {
						size: "xs",
						color: r.color,
						pulse: r.pulse,
						className: "mt-[5px]",
						"aria-label": r.label
					}),
					/* @__PURE__ */ Y("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ J("span", {
							className: e("block text-[12px] font-mono truncate", c ? "text-code-text" : "text-code-subtle"),
							children: t.label
						}), l && /* @__PURE__ */ J("span", {
							className: "block text-[10px] font-mono truncate",
							children: l(t)
						})]
					}),
					a.has(t.id) && /* @__PURE__ */ J("span", {
						"aria-label": "open in a pane",
						title: "Open in a pane",
						className: "mt-[3px] text-[9px] font-mono text-code-blue shrink-0",
						children: "▣"
					})
				]
			}), u && /* @__PURE__ */ J("button", {
				"data-ui-part": "",
				type: "button",
				tabIndex: -1,
				onClick: () => u(t),
				"aria-label": `Watch ${t.label}`,
				title: `Watch ${t.label} — read-only, costs no shell`,
				className: e("px-2 text-[10px] font-mono cursor-pointer bg-transparent border-none shrink-0", "text-code-muted hover:text-code-blue", "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"),
				children: "tail"
			})]
		}, t.id);
	}
}
//#endregion
//#region src/components/compute/components/LabChooser.tsx
function Gn(e, t) {
	if (!t) return 0;
	let n = e.toLowerCase(), r = t.toLowerCase(), i = 0, a = 0, o = -1;
	for (let e of r) {
		let t = n.indexOf(e, i);
		if (t < 0) return null;
		a += o >= 0 ? t - o - 1 : t, o = t, i = t + 1;
	}
	return a;
}
function Kn({ open: t, onClose: r, computers: i, panes: a, onJumpToPane: o, onRetarget: s, onOpenInSplit: c, projects: l = [], onSelectProject: u, chrome: d = "code" }) {
	let [f, p] = q(""), [m, h] = q(0), g = K(null), _ = K(null), v = G(() => new Map(i.map((e) => [e.id, e])), [i]), y = G(() => {
		let e = [];
		for (let t of a) {
			let n = v.get(t.computerId);
			if (!n) continue;
			let r = Gn(`${n.label} ${t.kindId}`, f);
			r != null && e.push({
				row: {
					kind: "pane",
					id: `pane:${t.id}`,
					pane: t,
					computer: n
				},
				score: r
			});
		}
		let t = new Set(a.map((e) => e.computerId)), n = [];
		for (let e of i) {
			if (t.has(e.id)) continue;
			let r = Gn(`${e.label} ${e.sessionId}`, f);
			r != null && n.push({
				row: {
					kind: "computer",
					id: `box:${e.id}`,
					computer: e
				},
				score: r
			});
		}
		let r = [];
		if (u && f.trim()) for (let e of l) {
			let t = Gn(e.name, f);
			t != null && r.push({
				row: {
					kind: "project",
					id: `proj:${e.id}`,
					project: e
				},
				score: t
			});
		}
		let o = (e, t) => e.score - t.score;
		return [
			...e.sort(o),
			...n.sort(o),
			...r.sort(o)
		].map((e) => e.row);
	}, [
		a,
		i,
		v,
		f,
		l,
		u
	]);
	if (W(() => {
		if (t) {
			p(""), h(0);
			let e = setTimeout(() => g.current?.focus(), 0);
			return () => clearTimeout(e);
		}
	}, [t]), W(() => {
		h((e) => Math.min(e, Math.max(0, y.length - 1)));
	}, [y.length]), W(() => {
		_.current?.querySelector("[data-highlighted=\"true\"]")?.scrollIntoView({ block: "nearest" });
	}, [m]), !t) return null;
	let b = (e, t) => {
		e && (e.kind === "project" ? u?.(e.project) : e.kind === "pane" ? o(e.pane.id) : t ? c(e.computer) : s(e.computer), r());
	};
	return /* @__PURE__ */ J("div", {
		className: "absolute inset-0 z-20 flex items-start justify-center pt-[12vh] bg-code-bg/70",
		onClick: r,
		children: /* @__PURE__ */ Y("div", {
			style: Pn(d),
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-label": "Jump to a computer, pane or project",
			className: "w-[480px] max-w-[92vw] rounded-lg border border-code-border bg-code-panel overflow-hidden font-mono shadow-2xl",
			children: [/* @__PURE__ */ Y("div", {
				className: "flex items-center gap-2 px-3 py-2 border-b border-code-border",
				children: [
					/* @__PURE__ */ J("span", {
						"aria-hidden": "true",
						className: "text-code-green text-[12px]",
						children: "/"
					}),
					/* @__PURE__ */ J("input", {
						"data-ui-part": "",
						ref: g,
						value: f,
						onChange: (e) => {
							p(e.target.value), h(0);
						},
						onKeyDown: (e) => {
							e.key === "ArrowDown" || e.key === "n" && e.ctrlKey ? (e.preventDefault(), h((e) => y.length ? (e + 1) % y.length : 0)) : e.key === "ArrowUp" || e.key === "p" && e.ctrlKey ? (e.preventDefault(), h((e) => y.length ? (e - 1 + y.length) % y.length : 0)) : e.key === "Enter" ? (e.preventDefault(), b(y[m], e.shiftKey)) : e.key === "Escape" && (e.preventDefault(), r());
						},
						placeholder: "jump to a computer, pane or project…",
						"aria-label": "Filter computers, panes and projects",
						className: "flex-1 min-w-0 bg-transparent border-none outline-none text-[12px] text-code-text placeholder:text-code-raised"
					}),
					/* @__PURE__ */ J("span", {
						className: "text-[10px] text-code-raised shrink-0 hidden sm:inline",
						children: "⏎ jump · ⇧⏎ split"
					})
				]
			}), /* @__PURE__ */ J("div", {
				ref: _,
				role: "listbox",
				"data-ui-listbox": "lab-chooser",
				"aria-label": "Results",
				className: "max-h-[46vh] overflow-y-auto",
				children: y.length === 0 ? /* @__PURE__ */ Y("div", {
					className: "px-3 py-4 text-[11px] text-code-raised",
					children: [
						"nothing matches “",
						f,
						"”"
					]
				}) : y.map((t, r) => {
					let i = r === m;
					if (t.kind === "project") return /* @__PURE__ */ Y("div", {
						role: "option",
						"aria-selected": i,
						"data-highlighted": i,
						onMouseEnter: () => h(r),
						onClick: () => b(t, !1),
						className: e("flex flex-col gap-0.5 px-3 py-1.5 cursor-pointer border-l-2", i ? "bg-code-surface border-code-mauve" : "bg-transparent border-transparent"),
						children: [/* @__PURE__ */ Y("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ J(n, {
								size: "xs",
								mono: !0,
								tone: "accent",
								className: "shrink-0",
								children: "project"
							}), /* @__PURE__ */ J("span", {
								className: e("text-[12px] truncate", i ? "text-code-text" : "text-code-subtle"),
								children: t.project.name
							})]
						}), /* @__PURE__ */ J(Vn, {
							project: t.project,
							showMeter: !1,
							className: "pl-1"
						})]
					}, t.id);
					let a = N(t.computer), o = A[a];
					return /* @__PURE__ */ Y("div", {
						role: "option",
						"aria-selected": i,
						"data-highlighted": i,
						onMouseEnter: () => h(r),
						onClick: (e) => b(t, e.shiftKey),
						className: e("flex items-center gap-2 px-3 py-1.5 cursor-pointer border-l-2", i ? "bg-code-surface border-code-blue" : "bg-transparent border-transparent"),
						children: [
							/* @__PURE__ */ J(T, {
								size: "xs",
								color: o.color,
								pulse: o.pulse,
								"aria-label": o.label
							}),
							/* @__PURE__ */ J("span", {
								className: e("text-[12px] truncate", i ? "text-code-text" : "text-code-subtle"),
								children: t.computer.label
							}),
							/* @__PURE__ */ J("span", { className: "flex-1" }),
							t.kind === "pane" ? /* @__PURE__ */ Y(n, {
								size: "xs",
								mono: !0,
								tone: "info",
								className: "shrink-0",
								children: ["on screen · ", t.pane.kindId]
							}) : /* @__PURE__ */ J(n, {
								size: "xs",
								mono: !0,
								tone: o.tone,
								className: "bg-transparent px-0 shrink-0",
								children: o.label
							})
						]
					}, t.id);
				})
			})]
		})
	});
}
//#endregion
//#region src/components/compute/components/PaneTreeView.tsx
function qn({ node: t, activePaneId: n, zoomedPaneId: r = null, renderLeaf: i, onRatioChange: a, gutter: o = "tight", className: s }) {
	if (r) {
		let n = Jn(t, r);
		if (n) return /* @__PURE__ */ J("div", {
			className: e("flex min-h-0 min-w-0", s),
			children: i(n)
		});
	}
	return /* @__PURE__ */ J("div", {
		className: e("flex min-h-0 min-w-0", s),
		children: /* @__PURE__ */ J(Yn, {
			node: t,
			activePaneId: n,
			renderLeaf: i,
			onRatioChange: a,
			gutter: o
		})
	});
}
function Jn(e, t) {
	return e.kind === "leaf" ? e.id === t ? e : null : Jn(e.a, t) ?? Jn(e.b, t);
}
function Yn({ node: t, activePaneId: n, renderLeaf: r, onRatioChange: i, gutter: a }) {
	let o = K(null), s = U((e) => {
		if (t.kind !== "split") return;
		let n = o.current;
		if (!n) return;
		e.preventDefault();
		let r = t.direction === "row", a = (e) => {
			let a = n.getBoundingClientRect(), o = r ? a.width : a.height;
			if (o <= 0) return;
			let s = r ? e.clientX - a.left : e.clientY - a.top;
			i(t.id, Math.min(Pt, Math.max(Nt, s / o)));
		}, s = () => {
			globalThis.removeEventListener("pointermove", a), globalThis.removeEventListener("pointerup", s), globalThis.removeEventListener("pointercancel", s);
		};
		globalThis.addEventListener("pointermove", a), globalThis.addEventListener("pointerup", s), globalThis.addEventListener("pointercancel", s);
	}, [t, i]), c = U((e) => {
		if (t.kind !== "split") return;
		let n = t.direction === "row", r = n ? "ArrowLeft" : "ArrowUp", a = n ? "ArrowRight" : "ArrowDown";
		if (e.key !== r && e.key !== a) return;
		e.preventDefault();
		let o = e.shiftKey ? .1 : .02;
		i(t.id, t.ratio + (e.key === a ? o : -o));
	}, [t, i]);
	if (t.kind === "leaf") return /* @__PURE__ */ J("div", {
		className: "flex-1 min-w-0 min-h-0 flex",
		children: r(t)
	});
	let l = t.direction === "row", u = Math.round(t.ratio * 1e3) / 10;
	return /* @__PURE__ */ Y("div", {
		ref: o,
		className: e("flex flex-1 min-w-0 min-h-0", l ? "flex-row" : "flex-col"),
		children: [
			/* @__PURE__ */ J("div", {
				className: "flex min-w-0 min-h-0",
				style: {
					flexBasis: `${u}%`,
					flexGrow: 0,
					flexShrink: 0
				},
				children: /* @__PURE__ */ J(Yn, {
					node: t.a,
					activePaneId: n,
					renderLeaf: r,
					onRatioChange: i,
					gutter: a
				})
			}),
			/* @__PURE__ */ J("div", {
				role: "separator",
				"aria-orientation": l ? "vertical" : "horizontal",
				"aria-label": `Resize ${l ? "columns" : "rows"}`,
				"aria-valuenow": u,
				"aria-valuemin": Nt * 100,
				"aria-valuemax": Pt * 100,
				tabIndex: 0,
				onPointerDown: s,
				onKeyDown: c,
				className: e("shrink-0 bg-transparent hover:bg-code-blue/40 focus-visible:bg-code-blue/60 focus:outline-none transition-colors", l ? e(a === "roomy" ? "w-2" : "w-1", "cursor-col-resize my-0.5") : e(a === "roomy" ? "h-2" : "h-1", "cursor-row-resize mx-0.5"))
			}),
			/* @__PURE__ */ J("div", {
				className: "flex flex-1 min-w-0 min-h-0",
				children: /* @__PURE__ */ J(Yn, {
					node: t.b,
					activePaneId: n,
					renderLeaf: r,
					onRatioChange: i,
					gutter: a
				})
			})
		]
	});
}
//#endregion
//#region src/components/compute/components/ComputerLab.tsx
function Xn({ open: t, onClose: n, focusComputerId: r = null, variant: i = "overlay", chrome: a = "app", keymap: o = Dn, leader: s = null, idleWindowMs: c = oe, appearance: l = "classic", title: u = "Computer Lab", headerActions: d, onInstruct: f, single: p = !1, view: m, onViewChange: h, emptyPanes: g, agentLog: _ = "steps", showUnknownFacts: v = !0, showPaneMode: y = !0, instructionAccessory: b, instructionText: x, onInstructionTextChange: C, instructionTarget: T = null, className: ee }) {
	let { client: te, computers: E, canManage: D, create: ne, models: re, notify: O, refresh: ie, paneKinds: k, projects: A } = st(), ae = k[0]?.id ?? "agent", j = U((e) => cn(k, e)?.id ?? ae, [k, ae]), M = l === "workspace", P = M ? m : void 0, F = an(P ? {
		view: P,
		onViewChange: h
	} : void 0), [se, ce] = q(null), [le, ue] = q(() => /* @__PURE__ */ new Set()), [de, fe] = q("nudge"), [I, pe] = q("focused"), [me, he] = q(!1), [ge, _e] = q(!1), [ve, ye] = q(""), be = x ?? ve, xe = U((e) => {
		ye(e), C?.(e);
	}, [C]), [Se, Ce] = q(!1), [we, Te] = q(!1), [Ee, De] = q(!1), [ke, Ae] = q(!1), je = K(/* @__PURE__ */ new Map()), Me = K(null), Ne = K(null), Pe = K(null), Fe = K(!1), L = G(() => new Map(E.map((e) => [e.id, e])), [E]), R = F.panes.find((e) => e.id === F.activePaneId) ?? F.panes[0] ?? null, Ie = G(() => new Map((P?.panes ?? []).map((e) => [e.id, e])), [P]), Le = U((e) => {
		let t = L.get(e.computerId) ?? null, n = Ie.get(e.id)?.subject;
		return n ? {
			id: t?.id ?? e.id,
			sessionId: t?.sessionId ?? "",
			createdAt: n.startedAt ?? t?.createdAt ?? "",
			kind: t ? t.kind ?? "microvm" : "local",
			label: n.name,
			status: n.state ? nt[n.state] : t ? N(t) : "idle",
			...n.model ? { activeModel: n.model } : {},
			...n.costUsd == null ? {} : { spendUsd: n.costUsd },
			...n.task ? { currentTask: n.task } : {}
		} : t;
	}, [L, Ie]), Re = R ? Le(R) : null, ze = R ? L.get(R.computerId) ?? null : null, Be = (e) => {
		let t = Le(e), n = P && !e.kindId ? cn(k, t) : on(k, e.kindId);
		return n && t && n.appliesTo && !n.appliesTo(t) ? cn(k, t) : n;
	}, Ve = un(k, F.panes.map((e) => P ? Be(e)?.id ?? e.kindId : e.kindId), "shell"), He = F.windows.length > 0, Ue = r && L.has(r) ? r : null, We = Ue ?? E[0]?.id ?? null, Ge = j(We ? L.get(We) : null);
	W(() => {
		!t || P || He || !We || F.ensureSeeded(We, Ge);
	}, [
		t,
		P,
		He,
		We,
		Ge,
		F.ensureSeeded
	]);
	let Ke = K(null), { focusPane: qe, setPaneComputer: Je, panes: Ye, activePaneId: Xe } = F;
	W(() => {
		if (!t || P || !Ue || Ke.current === Ue) return;
		let e = Ye.find((e) => e.computerId === Ue);
		if (e) qe(e.id);
		else if (Xe) Je(Xe, Ue);
		else return;
		Ke.current = Ue;
	}, [
		t,
		P,
		Ue,
		Ye,
		Xe,
		qe,
		Je
	]), W(() => {
		t || (Ke.current = null);
	}, [t]);
	let Ze = F.reconcile, Qe = G(() => E.map((e) => e.id), [E]);
	W(() => {
		!t || Qe.length === 0 || Ze(Qe);
	}, [
		t,
		Qe,
		Ze
	]);
	let $e = U((e, t) => {
		let n = F.panes.find((t) => t.id === e);
		F.setPaneComputer(e, t.id);
		let r = n ? on(k, n.kindId) : null;
		r?.appliesTo && !r.appliesTo(t) && F.setPaneKind(e, j(t));
	}, [
		F,
		k,
		j
	]), et = U((e) => {
		let t = R ? on(k, R.kindId) : null;
		return t && e && (!t.appliesTo || t.appliesTo(e)) ? t.id : j(e);
	}, [
		R,
		k,
		j
	]), tt = U((e, t, n) => {
		n ? je.current.set(e, {
			handle: n,
			kind: t
		}) : je.current.delete(e);
	}, []), z = ge ? F.panes : R ? [R] : [], rt = U((e, t) => {
		let n = 0;
		for (let r of t) {
			let t = je.current.get(r.id);
			t?.handle.send && t.handle.send(`${e}${t.kind.inputSuffix ?? ""}`) && (n += 1);
		}
		return n;
	}, []), it = U(() => {
		let e = be.trim();
		if (!e || z.length === 0) return;
		let t = rt(e, z);
		if (t === 0) {
			O({
				tone: "error",
				title: "Nothing received that",
				detail: "No pane was ready to accept input."
			});
			return;
		}
		xe(""), t < z.length && O({
			tone: "info",
			title: `Sent to ${t} of ${z.length} panes`,
			detail: "The rest were not connected."
		});
	}, [
		be,
		xe,
		z,
		O,
		rt
	]), B = G(() => I === "all" ? E : I === "selected" ? E.filter((e) => le.has(e.id)) : T ? [] : ze ? [ze] : [], [
		I,
		E,
		le,
		ze,
		T
	]), at = G(() => {
		if (I === "focused") return R ? [R] : [];
		let e = new Set(B.map((e) => e.id));
		return F.panes.filter((t) => e.has(t.computerId));
	}, [
		I,
		R,
		B,
		F.panes
	]), V = U((e, t) => kt(te, e, t), [te]), ot = U((e, t, n) => {
		if (!f) return V(e, t);
		let r = n ? Ie.get(n) : void 0, i = r ? L.get(r.computerId ?? "") : void 0;
		return f({
			text: e,
			computers: r ? i ? [i] : [] : [...t],
			scope: "focused",
			...r ? { pane: r } : {}
		});
	}, [
		f,
		V,
		Ie,
		L
	]), ct = I === "focused" && R ? Ie.get(R.id) : void 0, lt = I === "focused" ? T?.label ?? ct?.subject?.name ?? null : null, ut = de === "type" && !(I === "focused" && T), dt = U(async () => {
		let e = be.trim();
		if (!(!e || me)) {
			if (ut) {
				if (at.length === 0) {
					O({
						tone: "info",
						title: "No open pane to type into",
						detail: "Open a pane on one of these computers first."
					});
					return;
				}
				let t = rt(e, at);
				if (t === 0) {
					O({
						tone: "error",
						title: "Nothing received that",
						detail: "No pane was ready to accept input."
					});
					return;
				}
				xe(""), t < at.length && O({
					tone: "info",
					title: `Typed into ${t} of ${at.length} panes`,
					detail: "The rest do not take input."
				});
				return;
			}
			if (B.length !== 0 || lt != null) {
				he(!0);
				try {
					let t = f ? await f({
						text: e,
						computers: B,
						scope: I,
						...I === "focused" && T ? { target: T } : ct ? { pane: ct } : {}
					}) : await V(e, B), n = t?.delivered ?? (lt == null ? B.length : 1);
					if (n > 0 && xe(""), t?.announced) return;
					O({
						tone: n > 0 ? "success" : "error",
						title: lt == null ? n > 0 ? `Sent to ${n} of ${B.length} ${B.length === 1 ? "computer" : "computers"}` : "No computer took that" : n > 0 ? `Sent to ${lt}` : `${lt} did not take that`,
						...t?.detail ? { detail: t.detail } : {}
					});
				} catch (e) {
					O({
						tone: "error",
						title: "Instruction not sent",
						detail: e instanceof Error ? e.message : void 0
					});
				} finally {
					he(!1);
				}
			}
		}
	}, [
		be,
		xe,
		me,
		ut,
		at,
		B,
		I,
		f,
		V,
		rt,
		O,
		lt,
		T,
		ct
	]), ft = U((e) => {
		let t = R?.computerId ?? E[0]?.id;
		t && F.split(e, t, R?.kindId ?? j(L.get(t)));
	}, [
		R,
		E,
		F,
		j,
		L
	]), mt = U((e, t, n) => {
		if (!n || n.id === t) return;
		let r = on(k, t);
		if (n.quota === "shell" && r?.quota !== "shell" && Ve >= 8) {
			O({
				tone: "error",
				title: "No shell slots left",
				detail: "8 open terminals is the limit here. Close one, or use a pane kind that costs nothing."
			});
			return;
		}
		F.setPaneKind(e, n.id);
	}, [
		F,
		k,
		Ve,
		O
	]), ht = U(() => {
		R && mt(R.id, R.kindId, ln(k, R.kindId, L.get(R.computerId)));
	}, [
		R,
		k,
		mt,
		L
	]), gt = U((e) => {
		ne(e ? { projectId: e } : void 0).then((e) => {
			F.newWindow(e.id, j(e)), O({
				tone: "success",
				title: `${e.label} ready`,
				detail: "microVM session live · workspace persists"
			});
		}).catch((e) => {
			O({
				tone: "error",
				title: "Provisioning failed",
				detail: e instanceof Error ? e.message : void 0
			});
		});
	}, [
		ne,
		F,
		O,
		j
	]);
	W(() => {
		if (!t || !F.activePaneId || Ee || we || P && !Fe.current) return;
		Fe.current = !1;
		let e = F.activePaneId, n = requestAnimationFrame(() => je.current.get(e)?.handle.focus?.());
		return () => cancelAnimationFrame(n);
	}, [
		t,
		F.activePaneId,
		F.zoomedPaneId,
		Ee,
		we
	]);
	let _t = U((e) => {
		Fe.current = !0;
		let t = {
			"focus-left": "left",
			"focus-right": "right",
			"focus-up": "up",
			"focus-down": "down"
		}[e];
		if (t) {
			F.move(t);
			return;
		}
		switch (e) {
			case "split-right":
				ft("row");
				return;
			case "split-down":
				ft("column");
				return;
			case "close-pane":
				F.closeActivePane();
				return;
			case "zoom-pane":
				F.toggleZoom();
				return;
			case "next-kind":
				ht();
				return;
			case "jump":
				De(!0);
				return;
			case "focus-composer":
				Me.current?.focus();
				return;
			case "leave-pane":
				Me.current?.focus();
				return;
			case "focus-rail": {
				let e = Ne.current;
				if (!e) return;
				let t = (t) => e.querySelector(`[role="listbox"][aria-label="${t}"] [data-rail-row][tabindex="0"]`) ?? e.querySelector(`[role="listbox"][aria-label="${t}"] [data-rail-row]`), n = document.activeElement, r = (t) => !!n && !!e.querySelector(`[role="listbox"][aria-label="${t}"]`)?.contains(n);
				if (r("computers")) {
					let e = t("agents");
					e ? e.focus() : R && je.current.get(R.id)?.handle.focus?.();
					return;
				}
				if (r("agents")) {
					R && je.current.get(R.id)?.handle.focus?.();
					return;
				}
				(t("computers") ?? t("agents"))?.focus();
				return;
			}
			case "toggle-broadcast":
				M ? p || pe((e) => e === "all" ? "focused" : "all") : _e((e) => !e);
				return;
			case "help":
				Te((e) => !e);
				return;
			case "exit":
				if (Ne.current?.contains(document.activeElement)) {
					R && je.current.get(R.id)?.handle.focus?.();
					return;
				}
				i === "overlay" && n();
				return;
		}
	}, [
		F,
		ft,
		ht,
		n,
		i,
		R,
		M
	]);
	if (W(() => {
		if (!t) return;
		let e = (e) => {
			if (ke) {
				e.preventDefault(), e.stopPropagation(), Ae(!1);
				let t = kn(o, e);
				t && _t(t);
				return;
			}
			if (On(s, e)) {
				e.preventDefault(), e.stopPropagation(), Ae(!0);
				return;
			}
			let t = An(o, e);
			if (t) {
				if (t === "exit") {
					let t = e.target;
					if (t?.closest?.(".xterm")) return;
					if (t === Me.current) {
						Me.current?.blur(), e.preventDefault();
						return;
					}
					if (Ee || we) {
						De(!1), Te(!1), e.preventDefault();
						return;
					}
				}
				e.preventDefault(), e.stopPropagation(), _t(t);
			}
		};
		return globalThis.addEventListener("keydown", e, !0), () => globalThis.removeEventListener("keydown", e, !0);
	}, [
		t,
		o,
		s,
		ke,
		_t,
		Ee,
		we
	]), W(() => {
		if (!ke) return;
		let e = setTimeout(() => Ae(!1), s?.timeoutMs ?? 3e3);
		return () => clearTimeout(e);
	}, [ke, s?.timeoutMs]), !t) return null;
	let H = (e) => Mn(o, e), vt = Pn(a), yt = a === "app", bt = i === "inline", xt = ut ? `Type into ${at.length} ${at.length === 1 ? "pane" : "panes"} — ⏎ to send` : I === "focused" ? `Instruction for ${lt ?? Re?.label ?? "the focused computer"} — ⏎ to send` : `Instruction for ${B.length} ${B.length === 1 ? "computer" : "computers"} — ⏎ to send`, St = /* @__PURE__ */ J("textarea", {
		"data-ui-part": "",
		ref: Me,
		rows: 1,
		value: be,
		onChange: (e) => xe(e.target.value),
		onKeyDown: (e) => {
			e.key === "Enter" && !e.shiftKey && (e.preventDefault(), M ? dt() : it()), e.key === "Escape" && e.currentTarget.blur();
		},
		placeholder: M ? xt : ge ? `instruction for all ${z.length} panes — ⏎ to send` : `instruction for ${Re?.label ?? "the focused pane"} — ⏎ to send`,
		"aria-label": M ? "Instruction" : "Broadcast instruction",
		disabled: M && me,
		className: e("flex-1 min-w-0 resize-none bg-transparent border-none outline-none text-[12px] leading-6", M ? "font-[inherit] text-text-primary caret-primary placeholder:text-text-tertiary disabled:opacity-60" : "text-code-text caret-code-blue placeholder:text-code-raised")
	});
	if (M) {
		let t = pt(E), r = [...P ? [] : [{
			label: "Windows",
			items: [...F.windows.map((e, t) => ({
				label: e.name ?? `Window ${t + 1}`,
				active: e.id === F.activeWindow?.id,
				onSelect: () => F.selectWindow(e.id)
			})), {
				label: "New window",
				disabled: !R,
				onSelect: () => {
					R && F.newWindow(R.computerId, j(L.get(R.computerId)));
				}
			}]
		}], { items: [
			...P && F.panes.length > 1 ? [{
				label: "Arrange as a grid",
				onSelect: () => F.arrange("grid")
			}] : [],
			...p ? [] : [{
				label: "Jump to a computer…",
				trailing: H("jump") ?? void 0,
				onSelect: () => De(!0)
			}],
			{
				label: "Arrange side by side",
				onSelect: () => F.arrange("columns")
			},
			{
				label: "Keyboard shortcuts",
				trailing: H("help") ?? void 0,
				onSelect: () => Te(!0)
			}
		] }], c = {
			focused: "Focused pane",
			selected: "Selected",
			all: "All computers"
		}, l = {
			focused: +!!Re,
			selected: le.size,
			all: E.length
		}, m = ut ? at.length : lt == null ? B.length : 1, h = new Set(B.map((e) => e.id)), x = (e) => {
			let t = Le(e), n = Be(e), r = e.id === F.activePaneId && !(I === "focused" && T), i = Ie.get(e.id);
			return !t || !n ? /* @__PURE__ */ J("div", {
				className: "flex-1 flex items-center justify-center rounded-lg border border-border bg-surface text-[12px] text-text-tertiary",
				children: t ? "No pane kind is registered." : "This computer is gone."
			}) : /* @__PURE__ */ J(Tn, {
				computer: t,
				kind: n,
				kinds: sn(k, t),
				onSwitchKind: (t) => {
					F.activePaneId !== e.id && F.focusPane(e.id), mt(e.id, n.id, t);
				},
				active: r,
				zoomed: F.zoomedPaneId === e.id,
				broadcasting: I !== "focused" && h.has(t.id),
				models: re,
				onFocus: () => {
					r || F.focusPane(e.id);
				},
				onClose: () => {
					F.activePaneId !== e.id && F.focusPane(e.id), F.closeActivePane();
				},
				onToggleZoom: () => {
					F.activePaneId !== e.id && F.focusPane(e.id), F.toggleZoom();
				},
				moreSections: [{ items: [
					{
						label: "Split right",
						onSelect: () => F.split("row", e.computerId, n.id)
					},
					{
						label: "Split down",
						onSelect: () => F.split("column", e.computerId, n.id)
					},
					...P ? [] : [{
						label: "Open in a new window",
						onSelect: () => F.newWindow(e.computerId, n.id)
					}]
				] }],
				state: i?.subject?.state,
				showUnknown: v,
				mode: y || n.quota ? void 0 : null,
				children: /* @__PURE__ */ J(Qn, {
					kind: n,
					paneId: e.id,
					computer: t,
					active: r,
					onRegisterPane: tt,
					onSettled: () => void ie(),
					events: i?.events,
					subject: i?.subject,
					log: _
				})
			}, e.id);
		};
		return /* @__PURE__ */ J(Oe.Provider, {
			value: ot,
			children: /* @__PURE__ */ Y("div", {
				ref: Pe,
				...i === "overlay" ? {
					role: "dialog",
					"aria-modal": !0
				} : { role: "region" },
				"aria-label": "Computer Lab",
				"data-appearance": "workspace",
				"data-lab-chrome": a,
				...p ? { "data-single": "" } : {},
				style: vt,
				className: e("flex flex-col bg-surface text-text-primary", i === "overlay" ? "fixed inset-0 z-[150]" : "relative h-full min-h-0 w-full rounded-lg border border-border overflow-hidden", ee),
				children: [
					!p && /* @__PURE__ */ J(bn, {
						title: u,
						summary: t,
						statusFilter: se,
						onStatusFilter: ce,
						canCreate: D,
						onCreate: () => gt(),
						onKeys: () => Te((e) => !e),
						keysOpen: we,
						keysChord: H("help"),
						actions: /* @__PURE__ */ Y(Mt, { children: [d, i === "overlay" && /* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: n,
							title: `Leave the lab${H("exit") ? ` · ${H("exit")}` : ""}`,
							className: "text-[12px] text-text-tertiary bg-transparent border-none cursor-pointer hover:text-danger",
							children: "✕"
						})] }),
						leaderLabel: ke && s ? s.label : null
					}),
					/* @__PURE__ */ Y("div", {
						className: "flex flex-1 min-h-0",
						children: [!p && /* @__PURE__ */ J("div", {
							ref: Ne,
							className: "contents",
							children: /* @__PURE__ */ J(mn, {
								className: "w-[224px] xl:w-[300px] shrink-0",
								computers: E,
								activeComputerId: Re?.id ?? null,
								openComputerIds: F.openComputerIds,
								selectedIds: le,
								statusFilter: se,
								onStatusFilterChange: ce,
								onCreate: D ? () => gt() : void 0,
								onSelect: (e, { toggle: t }) => {
									if (t) {
										ue((t) => {
											let n = new Set(t);
											return n.has(e.id) ? n.delete(e.id) : n.add(e.id), n;
										});
										return;
									}
									let n = F.panes.find((t) => t.computerId === e.id);
									if (n) {
										F.focusPane(n.id);
										return;
									}
									R && $e(R.id, e);
								},
								onOpenInPane: (e) => F.split("row", e.id, et(e))
							})
						}), /* @__PURE__ */ Y("div", {
							className: "flex flex-col flex-1 min-w-0 min-h-0 bg-surface-inset",
							children: [
								/* @__PURE__ */ J(Sn, {
									panes: F.panes.map((e) => ({
										id: e.id,
										label: Le(e)?.label ?? "gone",
										kind: Be(e)?.title ?? Be(e)?.label ?? e.kindId,
										active: e.id === F.activePaneId
									})),
									onFocusPane: F.focusPane,
									onAddPane: () => {
										P && R ? F.newWindow(R.computerId, R.kindId) : ft(F.panes.length % 2 == 1 ? "row" : "column");
									},
									canAddPane: !!R,
									shellsOpen: Ve,
									maxShells: 8,
									onArrange: F.arrange,
									zoomed: !!F.zoomedPaneId,
									onToggleZoom: F.toggleZoom,
									moreSections: r
								}),
								/* @__PURE__ */ J("div", {
									className: "flex-1 min-h-0 flex px-2 pb-2",
									children: F.activeWindow && R ? P ? /* @__PURE__ */ J(zn, {
										className: "flex-1 h-full",
										node: F.activeWindow.root,
										expandedPaneId: F.zoomedPaneId,
										rows: Qt(P.arrangement ?? "grid", F.panes.length),
										onRatioChange: F.resize,
										renderLeaf: x
									}) : /* @__PURE__ */ J(qn, {
										className: "flex-1 h-full",
										gutter: "roomy",
										node: F.activeWindow.root,
										activePaneId: F.activePaneId,
										zoomedPaneId: F.zoomedPaneId,
										onRatioChange: F.resize,
										renderLeaf: x
									}) : P && g != null ? g : /* @__PURE__ */ Y("div", {
										className: "flex-1 flex flex-col items-center justify-center gap-3 text-center rounded-lg border border-dashed border-border",
										children: [/* @__PURE__ */ J("div", {
											className: "text-[14px] font-semibold text-text-primary",
											children: P ? "No pane open" : "No computers in the lab"
										}), /* @__PURE__ */ J("div", {
											className: "text-[12px] text-text-secondary max-w-sm",
											children: P ? "What you open appears here." : D ? "Start a computer and it opens here in a pane." : "Nothing in the fleet is shared with you yet."
										})]
									})
								}),
								/* @__PURE__ */ Y("div", {
									"data-testid": "lab-instruction-bar",
									className: "shrink-0 border-t border-border bg-surface px-2 pt-1.5 pb-1",
									children: [/* @__PURE__ */ Y("div", {
										className: "flex items-center gap-1.5 rounded-lg border border-border bg-surface px-1.5 py-1 focus-within:border-primary",
										children: [
											/* @__PURE__ */ J(S, {
												trigger: /* @__PURE__ */ Y("span", {
													className: "text-[12px] font-semibold",
													children: [de === "nudge" ? "Nudge" : "Type", " ▾"]
												}),
												triggerLabel: "Instruction mode",
												triggerVariant: "link",
												triggerTestId: "lab-instruct-mode",
												sections: [{ items: [{
													label: "Nudge",
													description: "An instruction for each computer's agent",
													active: de === "nudge",
													disabled: !D && !f,
													disabledReason: "Needs permission to run work on these computers",
													onSelect: () => fe("nudge")
												}, {
													label: "Type",
													description: "Keystrokes into the panes open on them",
													active: de === "type",
													onSelect: () => fe("type")
												}] }]
											}),
											!p && /* @__PURE__ */ Y(Mt, { children: [/* @__PURE__ */ J("span", {
												"aria-hidden": "true",
												className: "h-4 w-px bg-border"
											}), /* @__PURE__ */ J(S, {
												trigger: /* @__PURE__ */ Y("span", {
													className: "text-[12px] tabular-nums",
													children: [
														c[I],
														" · ",
														l[I],
														" ▾"
													]
												}),
												triggerLabel: "Instruction targets",
												triggerVariant: "link",
												triggerTestId: "lab-instruct-scope",
												sections: [{
													label: "Send to",
													items: [
														"focused",
														"selected",
														"all"
													].map((e) => ({
														label: `${c[e]} · ${l[e]}`,
														active: I === e,
														...e === "selected" && le.size === 0 ? {
															disabled: !0,
															disabledReason: "⌘-click computers in the rail to select them"
														} : {},
														onSelect: () => pe(e)
													}))
												}]
											})] }),
											/* @__PURE__ */ J("span", {
												"aria-hidden": "true",
												className: "font-mono text-[12px] text-text-tertiary pl-1",
												children: ">"
											}),
											St,
											b,
											/* @__PURE__ */ J("button", {
												"data-ui-part": "",
												type: "button",
												onClick: () => void dt(),
												disabled: !be.trim() || m === 0 || me,
												"aria-label": "Send instruction",
												title: "Send · ⏎",
												className: "shrink-0 h-6.5 px-2 rounded-md border-none bg-primary text-on-primary text-[12px] cursor-pointer hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed",
												children: "⏎"
											})
										]
									}), /* @__PURE__ */ Y("div", {
										"data-testid": "lab-instruction-caption",
										className: "px-1 pt-0.5 text-xs text-text-tertiary tabular-nums",
										children: [
											ut ? "Shell input" : "Agent instruction",
											" · ",
											m,
											" ",
											m === 1 ? "target" : "targets",
											me && " · sending…"
										]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ J(Kn, {
						open: Ee,
						onClose: () => De(!1),
						chrome: a,
						computers: E,
						panes: F.panes,
						onJumpToPane: F.focusPane,
						onRetarget: (e) => {
							R && $e(R.id, e);
						},
						onOpenInSplit: (e) => F.split("row", e.id, et(e)),
						projects: A,
						onSelectProject: (e) => {
							let t = e.computers[0];
							if (t) {
								R && $e(R.id, t);
								return;
							}
							D && gt(e.id);
						}
					}),
					we && /* @__PURE__ */ J($n, {
						keymap: o,
						leader: s,
						chrome: a,
						onClose: () => Te(!1)
					})
				]
			})
		});
	}
	return /* @__PURE__ */ J(Oe.Provider, {
		value: ot,
		children: /* @__PURE__ */ Y("div", {
			ref: Pe,
			...i === "overlay" ? {
				role: "dialog",
				"aria-modal": !0
			} : { role: "region" },
			"aria-label": "Computer Lab",
			"data-lab-chrome": a,
			style: vt,
			className: e("flex flex-col", yt ? "bg-surface text-text-primary" : "bg-code-bg text-code-text", i === "overlay" ? "fixed inset-0 z-[150]" : e("relative h-full min-h-0 w-full", yt && "rounded-lg border border-border overflow-hidden"), ee),
			children: [
				/* @__PURE__ */ Y("div", {
					className: e("flex items-center gap-3 px-3 shrink-0 border-b border-code-border bg-code-panel", bt ? "h-9" : "h-10"),
					children: [
						/* @__PURE__ */ J("span", {
							className: "text-[11px] font-mono font-semibold tracking-wide text-code-mauve select-none",
							children: "LAB"
						}),
						/* @__PURE__ */ Y("span", {
							"data-testid": "lab-summary",
							className: "text-[10px] font-mono text-code-muted tabular-nums",
							children: [
								E.length,
								" ",
								E.length === 1 ? "computer" : "computers",
								" · ",
								F.panes.length,
								" ",
								F.panes.length === 1 ? "pane" : "panes"
							]
						}),
						/* @__PURE__ */ Y("div", {
							className: "flex items-center gap-1 ml-2",
							children: [F.windows.map((t, n) => {
								let r = t.id === F.activeWindow?.id;
								return /* @__PURE__ */ J("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => F.selectWindow(t.id),
									title: `Window ${n + 1}`,
									"aria-current": r ? "true" : void 0,
									className: e("px-2 py-0.5 rounded-sm text-[11px] font-mono cursor-pointer border-none transition-colors", r ? "bg-code-blue text-code-bg font-semibold" : "bg-code-surface text-code-muted hover:text-code-text"),
									children: t.name ?? n + 1
								}, t.id);
							}), /* @__PURE__ */ J("button", {
								"data-ui-part": "",
								type: "button",
								onClick: () => R && F.newWindow(R.computerId, j(L.get(R.computerId))),
								disabled: !R,
								title: "New window",
								"aria-label": "New window",
								className: "px-1.5 py-0.5 text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text disabled:opacity-40 disabled:cursor-not-allowed",
								children: "+"
							})]
						}),
						/* @__PURE__ */ J("span", { className: "flex-1" }),
						/* @__PURE__ */ J(w, {
							label: "shells",
							value: Ve / 8,
							segments: 8,
							showPercent: !1,
							note: `${Ve} of 8 open`,
							warnAbove: .74,
							tone: yt ? "surface" : "code",
							className: "hidden md:flex"
						}),
						ke && s && /* @__PURE__ */ Y("span", {
							"data-testid": "leader-armed",
							className: "px-2 py-0.5 rounded-sm text-[10px] font-mono font-semibold bg-code-peach text-code-bg animate-pulse",
							children: [s.label, " …"]
						}),
						/* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => Te((e) => !e),
							"aria-pressed": we,
							title: `Shortcuts${H("help") ? ` · ${H("help")}` : ""}`,
							className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text",
							children: "?"
						}),
						i === "overlay" && /* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: n,
							title: `Leave the lab${H("exit") ? ` · ${H("exit")}` : ""}`,
							className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-red",
							children: "✕"
						})
					]
				}),
				/* @__PURE__ */ Y("div", {
					className: "flex flex-1 min-h-0",
					children: [/* @__PURE__ */ J("div", {
						ref: Ne,
						className: "contents",
						children: /* @__PURE__ */ J(Un, {
							className: "w-[210px] shrink-0",
							computers: E,
							activeComputerId: Re?.id ?? null,
							openComputerIds: F.openComputerIds,
							showAllActivity: Se,
							onToggleShowAll: () => Ce((e) => !e),
							canManage: D,
							models: re,
							onCreate: () => gt(),
							onOpenMenu: () => Te((e) => !e),
							onSelect: (e) => {
								R && $e(R.id, e);
							},
							onOpenInPane: (e) => F.split("row", e.id, et(e)),
							onWatch: (e) => {
								let t = k.find((e) => e.id === "tail");
								if (!t) {
									R && $e(R.id, e);
									return;
								}
								let n = F.panes.find((n) => n.computerId === e.id && n.kindId === t.id);
								if (n) {
									F.focusPane(n.id);
									return;
								}
								F.split("row", e.id, t.id);
							}
						})
					}), /* @__PURE__ */ J("div", {
						className: e("flex-1 min-w-0 min-h-0", bt ? "p-1.5" : "p-2", yt ? "bg-surface" : "bg-code-bg"),
						children: F.activeWindow && R ? /* @__PURE__ */ J(qn, {
							className: "flex-1 h-full",
							node: F.activeWindow.root,
							activePaneId: F.activePaneId,
							zoomedPaneId: F.zoomedPaneId,
							onRatioChange: F.resize,
							renderLeaf: (e) => {
								let t = L.get(e.computerId), n = e.id === F.activePaneId;
								return /* @__PURE__ */ J(Zn, {
									pane: e,
									computer: t ?? null,
									active: n,
									broadcasting: ge,
									idleWindowMs: c,
									zoomed: F.zoomedPaneId === e.id,
									onFocus: () => F.focusPane(e.id),
									onClose: () => {
										F.focusPane(e.id), F.closeActivePane();
									},
									kinds: k,
									onToggleKind: () => {
										F.focusPane(e.id), mt(e.id, e.kindId, ln(k, e.kindId, t));
									},
									onRegisterPane: tt,
									onSettled: () => void ie()
								}, e.id);
							}
						}) : /* @__PURE__ */ Y("div", {
							className: "h-full flex flex-col items-center justify-center gap-3 text-center",
							children: [
								/* @__PURE__ */ J("div", {
									className: "text-[13px] font-mono text-code-subtle",
									children: "No computers to lab"
								}),
								/* @__PURE__ */ J("div", {
									className: "text-[11px] font-mono text-code-muted max-w-sm",
									children: "Computer Lab multiplexes a fleet. Provision at least one computer and it will open in a pane."
								}),
								D && /* @__PURE__ */ J("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => gt(),
									className: "text-[11px] font-mono rounded px-3 py-1 cursor-pointer border border-code-green/60 bg-code-green/15 text-code-green hover:bg-code-green/30",
									children: "+ new computer"
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ Y("div", {
					className: e("flex items-center gap-2 px-3 shrink-0 border-t font-mono transition-colors", bt ? "py-1" : "py-1.5", ge ? "border-code-peach bg-code-peach/10" : "border-code-border bg-code-panel focus-within:border-code-blue"),
					children: [
						/* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => _e((e) => !e),
							"aria-pressed": ge,
							title: `Send the prompt to every pane${H("toggle-broadcast") ? ` · ${H("toggle-broadcast")}` : ""}`,
							className: e("text-[10px] px-1.5 py-0.5 rounded-sm cursor-pointer border transition-colors shrink-0", ge ? "border-code-peach bg-code-peach/25 text-code-peach font-semibold" : "border-code-border text-code-muted bg-transparent hover:text-code-text"),
							children: ge ? "▶▶ all panes" : "▶ focused pane"
						}),
						/* @__PURE__ */ Y("span", {
							className: "text-[10px] text-code-muted tabular-nums shrink-0 hidden sm:inline",
							children: [
								z.length,
								" ",
								z.length === 1 ? "target" : "targets"
							]
						}),
						St,
						/* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: it,
							disabled: !be.trim() || z.length === 0,
							className: e("shrink-0 text-[11px] px-2 py-0.5 rounded-sm border cursor-pointer transition-colors", "border-code-green/60 bg-code-green/15 text-code-green hover:bg-code-green/30", "disabled:border-code-border disabled:bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"),
							children: "send"
						})
					]
				}),
				/* @__PURE__ */ J(Kn, {
					open: Ee,
					onClose: () => De(!1),
					chrome: a,
					computers: E,
					panes: F.panes,
					onJumpToPane: F.focusPane,
					onRetarget: (e) => {
						R && $e(R.id, e);
					},
					onOpenInSplit: (e) => F.split("row", e.id, et(e)),
					projects: A,
					onSelectProject: (e) => {
						let t = e.computers[0];
						if (t) {
							R && $e(R.id, t);
							return;
						}
						if (!D) {
							O({
								tone: "info",
								title: `${e.name} has no computers`,
								detail: "You do not have permission to start one."
							});
							return;
						}
						gt(e.id);
					}
				}),
				we && /* @__PURE__ */ J($n, {
					keymap: o,
					leader: s,
					chrome: a,
					onClose: () => Te(!1)
				})
			]
		})
	});
}
function Zn({ pane: e, computer: t, active: n, broadcasting: r, zoomed: i, idleWindowMs: a, kinds: o, onFocus: s, onClose: c, onToggleKind: l, onRegisterPane: u, onSettled: d }) {
	let f = on(o, e.kindId), p = f && t && f.appliesTo && !f.appliesTo(t) ? cn(o, t) : f, m = U((t) => {
		p && u(e.id, p, t);
	}, [
		u,
		e.id,
		p
	]);
	if (!t || !p) return /* @__PURE__ */ J(C, {
		title: "unbound",
		active: n,
		className: "flex-1 min-w-0",
		onActivate: s,
		children: /* @__PURE__ */ J("div", {
			className: "h-full flex items-center justify-center text-[11px] font-mono text-code-subtle",
			children: t ? "no pane kind registered" : "this computer is gone"
		})
	});
	let h = N(t), g = A[h];
	return /* @__PURE__ */ Y(C, {
		active: n,
		onActivate: s,
		className: "flex-1 min-w-0",
		bodyClassName: "flex flex-col min-h-0",
		title: /* @__PURE__ */ Y("span", {
			className: "inline-flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ J(T, {
					size: "xs",
					color: g.color,
					pulse: g.pulse,
					"aria-label": g.label
				}),
				t.label,
				i && /* @__PURE__ */ J("span", {
					className: "text-code-peach",
					title: "Zoomed",
					children: "⤢"
				})
			]
		}),
		titleAction: /* @__PURE__ */ Y("span", {
			className: "inline-flex items-center gap-1.5",
			children: [/* @__PURE__ */ J("button", {
				"data-ui-part": "",
				type: "button",
				onClick: l,
				title: ln(o, e.kindId)?.description ?? "Switch pane kind",
				className: "text-[9px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text",
				children: p.label
			}), /* @__PURE__ */ J("button", {
				"data-ui-part": "",
				type: "button",
				onClick: c,
				"aria-label": `Close pane ${t.label}`,
				className: "text-[10px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-red leading-none",
				children: "×"
			})]
		}),
		children: [/* @__PURE__ */ J("div", {
			className: "flex-1 min-h-0",
			children: p.render({
				computer: t,
				paneId: e.id,
				active: n,
				registerPane: m,
				onSettled: d
			})
		}), /* @__PURE__ */ J(ae, {
			className: "rounded-b-[3px]",
			computer: t,
			idleWindowMs: a,
			broadcasting: r,
			mode: p.statusMode ?? p.label
		})]
	});
}
function Qn({ kind: e, paneId: t, computer: n, active: r, onRegisterPane: i, onSettled: a, events: o, subject: s, log: c }) {
	let l = U((n) => i(t, e, n), [
		i,
		t,
		e
	]);
	return /* @__PURE__ */ J(Mt, { children: e.render({
		computer: n,
		paneId: t,
		active: r,
		registerPane: l,
		onSettled: a,
		events: o,
		subject: s,
		log: c
	}) });
}
function $n({ keymap: e, leader: t, chrome: n = "app", onClose: r }) {
	let i = {
		panes: "Panes",
		navigate: "Getting around",
		lab: "The lab"
	};
	return /* @__PURE__ */ J("div", {
		role: "dialog",
		"aria-label": "Keyboard shortcuts",
		className: "absolute inset-0 z-10 flex items-center justify-center bg-code-bg/80",
		onClick: r,
		children: /* @__PURE__ */ Y("div", {
			style: Pn(n),
			onClick: (e) => e.stopPropagation(),
			className: "w-[560px] max-w-[92vw] max-h-[80vh] overflow-y-auto rounded-lg border border-code-border bg-code-panel p-5 shadow-2xl",
			children: [
				/* @__PURE__ */ Y("div", {
					className: "flex items-baseline gap-2 mb-4",
					children: [
						/* @__PURE__ */ J("span", {
							className: "text-[13px] font-semibold text-code-text",
							children: "Keyboard shortcuts"
						}),
						t && /* @__PURE__ */ Y("span", {
							className: "text-[10px] font-mono text-code-muted",
							children: [t.label, " prefix is on"]
						}),
						/* @__PURE__ */ J("span", { className: "flex-1" }),
						/* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: r,
							className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text",
							children: "esc"
						})
					]
				}),
				/* @__PURE__ */ J("div", {
					className: "flex flex-col gap-4",
					children: jn(e).map(({ group: e, bindings: n }) => /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ J("div", {
						className: "text-[10px] uppercase tracking-wide text-code-mauve mb-1.5",
						children: i[e]
					}), /* @__PURE__ */ J("dl", {
						className: "grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 m-0",
						children: n.map((e) => /* @__PURE__ */ Y(At, { children: [/* @__PURE__ */ Y("dt", {
							className: "m-0 font-mono text-[11px] text-code-green whitespace-nowrap",
							children: [e.label, t && e.leaderKey && /* @__PURE__ */ Y("span", {
								className: "text-code-muted",
								children: [
									" or ",
									t.label,
									" ",
									e.leaderKey
								]
							})]
						}), /* @__PURE__ */ J("dd", {
							className: "m-0 text-[11px] text-code-subtle",
							children: e.description
						})] }, `${e.command}-${e.label}`))
					})] }, e))
				}),
				/* @__PURE__ */ Y("div", {
					className: "mt-4 pt-3 border-t border-code-border text-[10px] text-code-muted leading-relaxed",
					children: [
						"⌘T, ⌘N and ⌘W are not available — the browser keeps those for its own tabs and windows, and never forwards them to a page. Agent panes stream over SSE and are free to keep open; terminal panes hold a real shell against the runtime's limit of ",
						8,
						", which is the meter in the top bar."
					]
				})
			]
		})
	});
}
//#endregion
//#region src/components/compute/components/AgentRunTree.tsx
var er = {
	queued: "queued",
	running: "running",
	waiting: "needs you",
	done: "done",
	failed: "failed",
	stopped: "stopped"
};
function tr({ state: t }) {
	let n = {
		running: /* @__PURE__ */ J(T, {
			size: "md",
			pulse: !0,
			color: "var(--color-primary)"
		}),
		waiting: /* @__PURE__ */ J(T, {
			size: "md",
			color: "var(--color-warning)"
		}),
		queued: /* @__PURE__ */ J("span", { className: "h-2 w-2 rounded-full border border-text-tertiary" }),
		stopped: /* @__PURE__ */ J("span", { className: "h-2 w-2 rounded-[1px] bg-text-tertiary" }),
		done: /* @__PURE__ */ J(p, { size: 14 }),
		failed: /* @__PURE__ */ J(m, { size: 14 })
	};
	return /* @__PURE__ */ J("span", {
		"aria-hidden": "true",
		title: er[t],
		className: e("w-4 shrink-0 inline-flex items-center justify-center", t === "done" && "text-success", t === "failed" && "text-danger"),
		children: n[t]
	});
}
function nr(e, t) {
	let [n, r] = q(() => Date.now());
	return W(() => {
		if (e !== void 0 || !t) return;
		r(Date.now());
		let n = setInterval(() => r(Date.now()), 1e3);
		return () => clearInterval(n);
	}, [e, t]), e ?? n;
}
function rr({ nodes: t, selectedId: n = null, openIds: r, onSelect: i, density: a = "auto", now: o, rowActions: c, label: l = "Agents", className: u, "data-testid": d = "agent-run-tree" }) {
	let [f, p] = q(() => /* @__PURE__ */ new Set()), [m, h] = q(null), g = K(null), _ = G(() => me(t, f), [t, f]), v = G(() => new Set(r), [r]), y = nr(o, t.some((e) => xe(e, 0) != null && !e.endedAt)), b = (e) => e != null && _.some((t) => t.node.id === e), x = b(m) ? m : b(n) ? n : _[0]?.node.id ?? null, S = (e) => {
		let t = _[Math.max(0, Math.min(_.length - 1, e))];
		t && (h(t.node.id), g.current?.querySelectorAll("[role=\"treeitem\"]")[_.indexOf(t)]?.focus());
	}, C = (e, t) => p((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	}), w = (e, t) => {
		if (e.target !== e.currentTarget) return;
		let n = _[t], r = f.has(n.node.id);
		switch (e.key) {
			case "ArrowDown":
				S(t + 1);
				break;
			case "ArrowUp":
				S(t - 1);
				break;
			case "Home":
				S(0);
				break;
			case "End":
				S(_.length - 1);
				break;
			case "ArrowRight":
				n.hasChildren && r ? C(n.node.id, !1) : n.hasChildren && S(t + 1);
				break;
			case "ArrowLeft":
				if (n.hasChildren && !r) C(n.node.id, !0);
				else {
					let e = _.findIndex((e) => e.node.id === n.node.parentId);
					e >= 0 && S(e);
				}
				break;
			case "Enter":
			case " ":
				i?.(n.node, { toggle: e.metaKey || e.ctrlKey });
				break;
			default: return;
		}
		e.preventDefault(), e.stopPropagation();
	}, T = a === "full" ? "flex" : a === "narrow" ? "hidden" : "hidden @[32rem]:flex", ee = a === "narrow" ? "flex-1" : a === "full" ? "w-44" : "flex-1 @[32rem]:flex-none @[32rem]:w-44";
	return /* @__PURE__ */ J("div", {
		ref: g,
		role: "tree",
		"aria-label": l,
		"data-testid": d,
		className: e("@container flex flex-col w-full min-w-0 text-sm", u),
		children: _.map((r, o) => {
			let { node: l, depth: u } = r, d = l.id === n, p = xe(l, y), m = p == null ? null : _e(p), g = l.tokens == null ? null : be(l.tokens), _ = v.has(l.id);
			return /* @__PURE__ */ Y("div", {
				role: "treeitem",
				"aria-level": u + 1,
				"aria-selected": d,
				...r.hasChildren ? { "aria-expanded": !f.has(l.id) } : {},
				"aria-label": [
					l.name,
					er[l.state],
					l.task,
					m,
					g && `${g} tokens`,
					_ && "open beside"
				].filter(Boolean).join(", "),
				"data-state": l.state,
				"data-open": _ || void 0,
				tabIndex: l.id === x ? 0 : -1,
				onFocus: (e) => {
					e.target === e.currentTarget && h(l.id);
				},
				onClick: (e) => i?.(l, { toggle: e.metaKey || e.ctrlKey }),
				onKeyDown: (e) => w(e, o),
				className: e("group flex items-center h-9 px-2 rounded-md cursor-pointer select-none outline-none", "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary", d ? "bg-primary-bg" : "hover:bg-surface-hover"),
				children: [
					r.lines.map((t, n) => /* @__PURE__ */ J("span", {
						"aria-hidden": "true",
						className: "w-6 h-full shrink-0 pl-2",
						children: /* @__PURE__ */ J("span", { className: e("block h-full", t && "border-l border-border-field") })
					}, n)),
					u > 0 && /* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						className: "w-6 h-full shrink-0 pl-2 flex flex-col",
						children: [/* @__PURE__ */ J("span", { className: "h-1/2 border-l border-b border-border-field" }), /* @__PURE__ */ J("span", { className: e("h-1/2", !r.last && "border-l border-border-field") })]
					}),
					/* @__PURE__ */ J(tr, { state: l.state }),
					/* @__PURE__ */ Y("span", {
						title: l.name,
						className: e("pl-2 min-w-0 shrink truncate font-medium text-text-primary", ee, u === 0 && a !== "narrow" && (a === "full" ? "w-50" : "@[32rem]:w-50")),
						children: [l.name, f.has(l.id) && /* @__PURE__ */ Y("span", {
							className: "text-text-tertiary",
							children: [" +", ir(t, l.id)]
						})]
					}),
					/* @__PURE__ */ J("span", {
						className: e("flex-1 min-w-0 pl-2", T),
						children: /* @__PURE__ */ J("span", {
							title: l.task ?? void 0,
							className: "truncate text-text-secondary",
							children: l.task
						})
					}),
					c && /* @__PURE__ */ J("span", {
						onClick: (e) => e.stopPropagation(),
						className: "shrink-0 hidden group-hover:inline-flex group-focus-within:inline-flex items-center gap-1 pl-2",
						children: c(l)
					}),
					_ && /* @__PURE__ */ J("span", {
						"aria-hidden": "true",
						title: "Open beside",
						className: e("shrink-0 pl-2 inline-flex", d ? "text-text-primary" : "text-text-tertiary"),
						children: /* @__PURE__ */ J(s, { size: 14 })
					}),
					/* @__PURE__ */ J("span", {
						className: "w-18 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary",
						children: m
					}),
					/* @__PURE__ */ J("span", {
						className: e("w-18 shrink-0 justify-end whitespace-nowrap tabular-nums text-text-secondary", T),
						children: g
					})
				]
			}, l.id);
		})
	});
}
function ir(e, t) {
	return me(e).reduce((e, { node: n, depth: r }) => n.id === t ? {
		...e,
		at: r
	} : e.at != null && !e.over ? r > e.at ? {
		...e,
		count: e.count + 1
	} : {
		...e,
		over: !0
	} : e, {
		at: null,
		over: !1,
		count: 0
	}).count;
}
//#endregion
//#region src/components/compute/components/ComputerWorkspace.tsx
var ar = {
	sm: "h-[min(24rem,70vh)]",
	md: "h-[min(34rem,75vh)]",
	lg: "h-[min(44rem,80vh)]"
};
function or({ computerId: t, onInstruct: n, size: r = "md", keymap: i, leader: a, idleWindowMs: o, chrome: s = "app", className: c }) {
	return /* @__PURE__ */ J(Xn, {
		open: !0,
		onClose: () => {},
		variant: "inline",
		appearance: "workspace",
		single: !0,
		title: null,
		chrome: s,
		focusComputerId: t,
		...n ? { onInstruct: n } : {},
		...i ? { keymap: i } : {},
		...a === void 0 ? {} : { leader: a },
		...o == null ? {} : { idleWindowMs: o },
		className: e(ar[r], c)
	});
}
//#endregion
//#region src/components/compute/components/MachinePresenceMenu.tsx
var sr = {
	connected: "success",
	stale: "caution",
	offline: "neutral"
}, cr = {
	connected: "connected",
	stale: "stale",
	offline: "offline"
};
function lr(e) {
	return !e || e.mode === "disabled" ? "— sync off" : e.mode === "offline" ? "○ offline — queuing" : e.mode === "pending" ? `◐ ${e.pendingOps ?? "?"} pending` : "● synced";
}
function ur(e, t = []) {
	let n = e.modelProvider === "bedrock" ? M(e.model, t) : e.model ?? "—";
	return e.modelProvider ? `${e.modelProvider} · ${n}` : n;
}
function dr(e) {
	return e.reduce((e, t) => e + t.sessions.length, 0);
}
function fr({ session: e, models: t }) {
	let r = e.projectName ?? e.projectId ?? e.repo ?? "—", i = e.branch ? `${r} · ${e.branch}` : r, a = e.modelProvider != null && e.modelProvider !== "bedrock";
	return /* @__PURE__ */ Y("li", {
		"data-testid": "machine-session-row",
		className: "flex flex-col gap-1 rounded-md px-2 py-1.5 hover:bg-surface-hover",
		children: [
			/* @__PURE__ */ Y("div", {
				className: "flex items-center gap-2 min-w-0",
				children: [
					/* @__PURE__ */ J("span", {
						className: "text-xs font-medium text-text-primary truncate",
						title: e.worktree ?? i,
						children: i
					}),
					/* @__PURE__ */ J("span", { className: "flex-1" }),
					/* @__PURE__ */ J(n, {
						size: "xs",
						mono: !0,
						tone: a ? "accent" : "neutral",
						className: "shrink-0",
						children: ur(e, t)
					})
				]
			}),
			e.intent && /* @__PURE__ */ J("div", {
				className: "text-[11px] text-text-tertiary truncate",
				title: e.intent,
				children: e.intent
			}),
			/* @__PURE__ */ Y("div", {
				className: "flex items-center gap-3 min-w-0",
				children: [e.contextUsed != null && /* @__PURE__ */ J(w, {
					label: "ctx",
					value: e.contextUsed,
					tone: "surface",
					segments: 8,
					className: "shrink-0"
				}), /* @__PURE__ */ J("span", {
					className: "text-[10px] font-mono text-text-tertiary truncate",
					title: e.memory?.pullCursorAgeS == null ? void 0 : `read replica ${e.memory.pullCursorAgeS}s behind the mesh`,
					children: lr(e.memory)
				})]
			})
		]
	});
}
function pr({ nodes: t, models: r = [], onOpenLab: i, onManage: a, className: o, "data-testid": s = "machine-presence-menu" }) {
	let c = K(null), [l, u] = q(!1);
	if (t.length === 0) return null;
	let d = dr(t), f = t.some((e) => e.status === "connected") ? "connected" : t.some((e) => e.status === "stale") ? "stale" : "offline", p = t.length === 1 ? t[0].label : `${t.length} machines`, m = f === "connected" && d > 0;
	return /* @__PURE__ */ Y(Mt, { children: [/* @__PURE__ */ J("button", {
		"data-ui-part": "",
		ref: c,
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": l,
		"aria-label": `Local machines: ${p}, ${d} active session${d === 1 ? "" : "s"}, ${cr[f]}`,
		title: `${p} — ${cr[f]}`,
		onClick: () => u((e) => !e),
		"data-testid": s,
		className: e("inline-flex items-center cursor-pointer rounded-md border border-border px-2 py-1", "bg-transparent hover:bg-surface-hover transition-colors duration-100", l && "bg-surface-hover", o),
		children: /* @__PURE__ */ J(n, {
			size: "xs",
			mono: !0,
			tone: sr[f],
			dot: m ? "pulse" : "static",
			className: "bg-transparent px-0",
			children: d === 0 ? `⌂ ${p}` : `⌂ ${p} · ${d}`
		})
	}), /* @__PURE__ */ J(b, {
		trigger: c,
		open: l,
		onClose: () => u(!1),
		placement: "bottom-end",
		"aria-label": "Local machine sessions",
		className: "w-[320px] p-2",
		"data-testid": `${s}-panel`,
		children: /* @__PURE__ */ Y("div", {
			className: "flex flex-col gap-2",
			children: [t.map((e) => /* @__PURE__ */ Y("div", {
				className: "flex flex-col gap-1",
				children: [/* @__PURE__ */ Y("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ J(y, { children: e.label }),
						e.platform && /* @__PURE__ */ J("span", {
							className: "text-[10px] font-mono text-text-tertiary",
							children: e.platform
						}),
						/* @__PURE__ */ J("span", { className: "flex-1" }),
						/* @__PURE__ */ J(n, {
							size: "xs",
							uppercase: !0,
							tone: sr[e.status],
							dot: "static",
							children: cr[e.status]
						})
					]
				}), e.sessions.length > 0 ? /* @__PURE__ */ J("ul", {
					className: "flex flex-col",
					children: e.sessions.map((e) => /* @__PURE__ */ J(fr, {
						session: e,
						models: r
					}, e.id))
				}) : /* @__PURE__ */ J(te, {
					"data-testid": "machine-no-sessions",
					children: e.status === "offline" ? "machine offline" : "no active sessions"
				})]
			}, e.id)), (i || a) && /* @__PURE__ */ Y("div", {
				className: "flex items-center gap-2 border-t border-border pt-2",
				children: [
					i && /* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => {
							u(!1), i();
						},
						className: "text-[11px] font-medium text-primary hover:underline cursor-pointer bg-transparent border-0 p-0",
						children: "Open Computer Lab"
					}),
					/* @__PURE__ */ J("span", { className: "flex-1" }),
					a && /* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => {
							u(!1), a();
						},
						className: "text-[11px] text-text-secondary hover:underline cursor-pointer bg-transparent border-0 p-0",
						children: "Manage machines"
					})
				]
			})]
		})
	})] });
}
//#endregion
//#region src/components/compute/components/CommandOutputPane.tsx
function mr({ command: a, lines: o, running: s = !1, exitCode: c, onOpenShell: l, id: u, className: d, "data-testid": f = u ? `command-output-${u}` : "command-output" }) {
	let p = null;
	s ? p = /* @__PURE__ */ J(n, {
		tone: "info",
		size: "sm",
		"data-testid": `${f}-running`,
		children: "running"
	}) : c !== void 0 && (p = /* @__PURE__ */ Y(n, {
		tone: c === 0 ? "success" : "danger",
		size: "sm",
		"data-testid": `${f}-exit`,
		children: ["exit ", c]
	}));
	let m = /* @__PURE__ */ Y(r, {
		wrap: !1,
		gap: "sm",
		children: [
			/* @__PURE__ */ Y(i, {
				size: "xs",
				tone: "tertiary",
				children: [
					o.length,
					" ",
					o.length === 1 ? "line" : "lines"
				]
			}),
			p,
			l && /* @__PURE__ */ J(t, {
				size: "sm",
				variant: "ghost",
				onClick: l,
				"data-testid": `${f}-open-shell`,
				children: "Open shell"
			})
		]
	});
	return /* @__PURE__ */ J(ee, {
		lines: o,
		title: `$ ${a}`,
		headerSlot: m,
		showLevel: !1,
		showSource: !1,
		showTimestamp: !1,
		follow: s,
		emptyMessage: s ? "Waiting for output…" : "No output.",
		className: e("min-h-0", d),
		"data-testid": f
	});
}
//#endregion
//#region src/components/compute/components/ComputeDock.tsx
var hr = {
	docked: "▭",
	grid: "▦",
	stack: "▤",
	floating: "▢"
};
function gr(e) {
	W(() => {
		if (!e) return;
		let t = (e) => {
			let t = e.metaKey || e.ctrlKey;
			if (t && (e.key === "'" || e.key === "\"")) {
				e.preventDefault(), e.stopPropagation(), e.shiftKey ? Ke() : He(ot().mode === "hidden");
				return;
			}
			if (ot().mode !== "hidden") {
				if (e.altKey && !t && /^[1-9]$/.test(e.key)) {
					e.preventDefault(), e.stopPropagation(), Ot(Number(e.key) - 1);
					return;
				}
				e.ctrlKey && e.key === "Tab" && (e.preventDefault(), e.stopPropagation(), Ye(e.shiftKey ? -1 : 1));
			}
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]);
}
function _r({ status: e }) {
	let t = k[e];
	return /* @__PURE__ */ J("span", {
		"aria-hidden": "true",
		title: t.help,
		className: `w-1.5 h-1.5 rounded-full shrink-0 ${t.pulse ? "animate-pulse" : ""}`,
		style: { background: t.color }
	});
}
function vr({ shell: e, active: t, labelled: n }) {
	return /* @__PURE__ */ Y("div", {
		className: "flex flex-col min-h-0 h-full",
		children: [n && /* @__PURE__ */ Y("div", {
			className: "flex items-center gap-1.5 px-2 py-1 border-b shrink-0 bg-code-surface border-code-border",
			children: [
				/* @__PURE__ */ J(_r, { status: e.status }),
				/* @__PURE__ */ J("span", {
					className: "text-[10px] font-mono text-code-muted",
					children: e.label
				}),
				/* @__PURE__ */ J("div", { className: "flex-1" }),
				/* @__PURE__ */ J("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => bt(e.id),
					"aria-label": `Close ${e.label}`,
					className: "text-[10px] bg-transparent border-none cursor-pointer px-1 leading-none text-code-muted hover:text-code-red",
					children: "×"
				})
			]
		}), /* @__PURE__ */ J("div", {
			className: "flex-1 min-h-0",
			children: e.kind === "output" && e.output ? /* @__PURE__ */ J(mr, {
				id: e.id,
				command: e.output.command,
				lines: e.output.lines,
				running: e.output.running,
				...e.output.exitCode === void 0 ? {} : { exitCode: e.output.exitCode },
				...e.output.onOpenShell ? { onOpenShell: e.output.onOpenShell } : {},
				className: "h-full"
			}) : /* @__PURE__ */ J(B, {
				sessionId: e.sessionId,
				shellId: e.id,
				label: e.label,
				...e.cwd ? { cwd: e.cwd } : {},
				chrome: !1,
				fillHeight: !0,
				autoConnect: t,
				onStatus: (t, n) => St(e.id, t, n)
			})
		})]
	});
}
function yr({ hotkeys: e = !0, reconcile: t = !0, className: n = "" }) {
	let r = jt(wt, ot, ot), i = mt();
	gr(e);
	let a = G(() => (i?.computers ?? []).map((e) => e.sessionId), [i?.computers]);
	if (W(() => {
		!t || a.length === 0 || Re(a);
	}, [t, a]), r.mode === "hidden" || r.shells.length === 0) return null;
	let o = ue(r.mode), s = /* @__PURE__ */ Y("div", {
		style: Nn,
		className: "flex flex-col h-full min-h-0",
		children: [/* @__PURE__ */ Y("div", {
			className: "flex items-center gap-1 px-1.5 py-1 border-b shrink-0 overflow-x-auto bg-terminal-bg border-code-border",
			children: [
				r.shells.map((e, t) => {
					let n = e.id === r.activeId;
					return /* @__PURE__ */ Y("div", {
						className: `group flex items-center gap-1.5 pl-2 pr-1 py-1 rounded shrink-0 ${n ? "bg-code-surface" : "bg-transparent hover:bg-code-surface/60"}`,
						children: [/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => ft(e.id),
							title: `${e.label} · ⌥${t + 1}`,
							"aria-current": n ? "true" : void 0,
							className: `flex items-center gap-1.5 text-[11px] font-mono cursor-pointer border-none bg-transparent p-0 ${n ? "text-code-text" : "text-code-muted hover:text-code-text"}`,
							children: [
								/* @__PURE__ */ J(_r, { status: e.status }),
								e.label,
								e.unread && !n && /* @__PURE__ */ J("span", {
									className: "w-1 h-1 rounded-full bg-code-blue",
									title: "new output while you were away"
								})
							]
						}), /* @__PURE__ */ J("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => bt(e.id),
							"aria-label": `Close ${e.label}`,
							title: `Close ${e.label} — the shell is killed`,
							className: "opacity-0 group-hover:opacity-100 focus:opacity-100 bg-transparent border-none cursor-pointer px-1 leading-none text-code-muted hover:text-code-red",
							children: "×"
						})]
					}, e.id);
				}),
				/* @__PURE__ */ J("div", { className: "flex-1" }),
				r.shells.length >= 8 && /* @__PURE__ */ J("span", {
					className: "text-[10px] mr-1 shrink-0 text-code-peach",
					title: "AgentCore allows 10 shells per runtime",
					children: "max shells"
				}),
				/* @__PURE__ */ J("div", {
					className: "flex rounded border overflow-hidden mr-1 shrink-0 border-code-border",
					children: Object.keys(hr).map((e) => /* @__PURE__ */ J("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => Ae(e),
						title: `${e} layout — ⌘⇧' cycles`,
						"aria-pressed": r.mode === e,
						className: `px-1.5 py-0.5 text-[10px] cursor-pointer border-none ${r.mode === e ? "bg-code-border text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`,
						children: hr[e]
					}, e))
				}),
				/* @__PURE__ */ J("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => He(!1),
					title: "Hide — ⌘'. The shells keep running.",
					className: "text-[11px] px-1.5 py-0.5 bg-transparent border-none cursor-pointer shrink-0 text-code-muted hover:text-code-text",
					children: "▾"
				})
			]
		}), /* @__PURE__ */ J("div", {
			className: `flex-1 min-h-0 ${o ? `p-1.5 gap-1.5 overflow-auto ${r.mode === "grid" ? "grid grid-cols-1 md:grid-cols-2 auto-rows-fr" : "flex flex-col"}` : "relative"}`,
			children: r.shells.map((e) => {
				let t = e.id === r.activeId;
				return /* @__PURE__ */ J("div", {
					onMouseDown: () => ft(e.id),
					"aria-hidden": !o && !t,
					className: o ? `min-h-[160px] rounded border overflow-hidden flex flex-col ${t ? "border-code-green/50" : "border-code-border"}` : "absolute inset-0",
					style: o ? void 0 : { visibility: t ? "visible" : "hidden" },
					children: /* @__PURE__ */ J(vr, {
						shell: e,
						active: o || t,
						labelled: o
					})
				}, e.id);
			})
		})]
	});
	if (r.mode === "floating") return /* @__PURE__ */ J(E, {
		open: !0,
		onClose: () => He(!1),
		title: "Terminals",
		defaultPosition: "bottom-right",
		persistKey: "ui-components.computeDock.anchor.v1",
		widthClassName: "w-[46rem] max-w-[92vw]",
		heightClassName: "h-[26rem]",
		tone: "dark",
		className: n,
		"data-testid": "compute-dock-floating",
		children: s
	});
	let c = r.mode === "stack" ? "fixed top-0 right-0 bottom-0 w-[26rem] max-w-[92vw] border-l" : "fixed left-0 right-0 bottom-0 border-t";
	return /* @__PURE__ */ J("div", {
		"data-testid": "compute-dock",
		className: `${c} z-[120] flex flex-col bg-terminal-bg border-code-border ${n}`,
		style: r.mode === "stack" ? Nn : {
			...Nn,
			height: r.geometry.dockHeight
		},
		children: s
	});
}
//#endregion
//#region src/components/compute/lib/workspaceTree.ts
var br = String.raw`find . -maxdepth 3 \( -name .git -o -name node_modules -o -name .venv -o -name __pycache__ -o -name dist \) -prune -printf "p %p\n" -o -printf "%y %p\n" 2>/dev/null | head -400`, xr = "git log --oneline -3 2>/dev/null; git status --short 2>/dev/null | head -5", Sr = 400;
function Cr(e) {
	let t = [], n = /* @__PURE__ */ new Map(), r = (e) => {
		if (!e) return null;
		let i = n.get(e);
		if (i) return i;
		let a = e.lastIndexOf("/"), o = {
			name: e.slice(a + 1),
			path: e,
			kind: "dir",
			children: []
		};
		n.set(e, o);
		let s = a >= 0 ? r(e.slice(0, a)) : null;
		return (s ? s.children : t).push(o), o;
	};
	for (let i of e) {
		let e = i.indexOf(" ");
		if (e < 1) continue;
		let a = i.slice(0, e), o = i.slice(e + 1);
		if (o.startsWith("./") && (o = o.slice(2)), !o || o === ".") continue;
		if (a === "d" || a === "p") {
			let e = r(o);
			e && a === "p" && (e.pruned = !0);
			continue;
		}
		let s = o.lastIndexOf("/"), c = s >= 0 ? r(o.slice(0, s)) : null, l = {
			name: o.slice(s + 1),
			path: o,
			kind: "file",
			children: []
		};
		n.set(o, l), (c ? c.children : t).push(l);
	}
	return wr(t), t;
}
function wr(e) {
	e.sort((e, t) => e.kind === t.kind ? e.name.localeCompare(t.name) : e.kind === "dir" ? -1 : 1);
	for (let t of e) wr(t.children);
}
function Tr(e) {
	return e.children.reduce((e, t) => e + 1 + Tr(t), 0);
}
function Er(e, t, n = 0) {
	let r = [];
	for (let i of e) r.push({
		node: i,
		depth: n
	}), i.kind === "dir" && !i.pruned && t.has(i.path) && r.push(...Er(i.children, t, n + 1));
	return r;
}
//#endregion
//#region src/components/compute/fixtures/mockShell.ts
var Dr = "mock-shell:", Z = "/mnt/workspace", Or = "bedrock_agentcore", Q = {
	reset: "\x1B[0m",
	bold: "\x1B[1m",
	dim: "\x1B[2m",
	red: "\x1B[31m",
	green: "\x1B[32m",
	yellow: "\x1B[33m",
	blue: "\x1B[34m",
	magenta: "\x1B[35m",
	cyan: "\x1B[36m",
	clear: "\x1B[2J\x1B[H"
}, kr = {
	[Z]: [
		".git/",
		"README.md",
		"src/",
		"tests/",
		"logs/"
	],
	[`${Z}/src`]: ["main.py"],
	[`${Z}/tests`]: ["test_main.py"],
	[`${Z}/logs`]: [
		"agent.log",
		"tools.log",
		"runtime.log"
	],
	[`${Z}/.git`]: [
		"HEAD",
		"config",
		"objects/",
		"refs/"
	]
}, Ar = {
	[`${Z}/README.md`]: [
		"# workspace",
		"",
		"One agent computer: a Firecracker microVM with this directory",
		"mounted persistently. Everything under /mnt/workspace survives a",
		"session stop; everything outside it does not.",
		"",
		"Treat it as a cache, not a durable store — a runtime version update",
		"wipes it."
	].join("\n"),
	[`${Z}/src/main.py`]: [
		"\"\"\"Ingest entrypoint the agent has been editing.\"\"\"",
		"",
		"",
		"def handler(event, context):",
		"    body = event.get(\"body\") or {}",
		"    return {\"statusCode\": 200, \"body\": body}"
	].join("\n"),
	[`${Z}/tests/test_main.py`]: [
		"from src.main import handler",
		"",
		"",
		"def test_handler_echoes_body():",
		"    assert handler({\"body\": {\"a\": 1}}, None)[\"body\"] == {\"a\": 1}"
	].join("\n"),
	[`${Z}/logs/agent.log`]: [
		"08:08:12 INFO  session resumed · model haiku-4.5",
		"08:08:14 INFO  read_file src/main.py",
		"08:08:21 INFO  grep \"def handler\" · 1 file",
		"08:08:29 WARN  context at 61% — summarising earlier turns",
		"08:08:33 INFO  edit_file src/main.py · +1 -1",
		"08:08:41 INFO  run_tests pytest -q · 4 passed in 0.62s",
		"08:08:44 INFO  turn complete · waiting for the next instruction"
	].join("\n"),
	[`${Z}/logs/tools.log`]: [
		"08:08:14 read_file   src/main.py            ok   3ms",
		"08:08:21 grep        def handler            ok  11ms",
		"08:08:33 edit_file   src/main.py            ok   5ms",
		"08:08:41 run_tests   pytest -q              ok 620ms"
	].join("\n"),
	[`${Z}/logs/runtime.log`]: [
		"08:00:02 INFO  microVM up · /mnt/workspace mounted",
		"08:00:03 INFO  shell slots 1/10",
		"08:07:58 WARN  idle 7m · auto-stop in 13m"
	].join("\n"),
	[`${Z}/.git/HEAD`]: "ref: refs/heads/main",
	[`${Z}/.git/config`]: [
		"[core]",
		"	repositoryformatversion = 0",
		"[remote \"origin\"]",
		"	url = git@github.com:acme/ingest.git"
	].join("\n")
}, jr = [
	["Read", "src/main.py"],
	["Grep", "\"def handler\" (1 file)"],
	["Edit", "src/main.py · +1 -1"],
	["Bash", "pytest -q → 4 passed in 0.62s"]
], Mr = [
	"This computer understands:",
	"",
	"  help                  this list",
	"  ls [path]             list the workspace",
	"  pwd                   where you are",
	"  cd <path>             move",
	"  cat <file>            print a file",
	"  head|tail [-n N] <f>  the start or end of a file",
	"  git status            what changed",
	"  git log --oneline     recent commits",
	"  claude \"<prompt>\"     run an agent turn here",
	"  clear                 clear the screen",
	"  exit                  end the shell"
], Nr = /* @__PURE__ */ new Map();
function Pr(e, t) {
	let n = t ?? `mock-${Math.random().toString(36).slice(2, 8)}`;
	return {
		url: `${Dr}//${e}?shell=${encodeURIComponent(n)}`,
		shellId: n
	};
}
function Fr(e) {
	let t = [], n = /"([^"]*)"|'([^']*)'|(\S+)/g, r = n.exec(e);
	for (; r;) t.push(r[1] ?? r[2] ?? r[3] ?? ""), r = n.exec(e);
	return t;
}
function Ir(e, t) {
	let n = t === "~" ? Z : t.startsWith("~/") ? `${Z}/${t.slice(2)}` : t, r = n.startsWith("/") ? "" : e, i = [];
	for (let e of `${r}/${n}`.split("/")) if (e !== "" && e !== ".") {
		if (e === "..") {
			i.pop();
			continue;
		}
		i.push(e);
	}
	return `/${i.join("/")}`;
}
function Lr(e) {
	return e.endsWith("/") ? `${Q.bold}${Q.blue}${e.slice(0, -1)}${Q.reset}` : e;
}
var Rr = class extends EventTarget {
	static CONNECTING = 0;
	static OPEN = 1;
	static CLOSING = 2;
	static CLOSED = 3;
	CONNECTING = 0;
	OPEN = 1;
	CLOSING = 2;
	CLOSED = 3;
	url;
	protocol = "";
	extensions = "";
	bufferedAmount = 0;
	binaryType = "blob";
	readyState = 0;
	onopen = null;
	onclose = null;
	onerror = null;
	onmessage = null;
	shellId;
	session;
	encoder = new TextEncoder();
	decoder = new TextDecoder();
	timers = /* @__PURE__ */ new Set();
	line = "";
	busy = !1;
	cancelled = !1;
	constructor(e) {
		super(), this.url = e;
		let t = e.indexOf("?");
		this.shellId = new URLSearchParams(t < 0 ? "" : e.slice(t + 1)).get("shell") ?? "mock-shell", this.session = Nr.get(this.shellId) ?? {
			cwd: Z,
			attached: !1
		}, Nr.set(this.shellId, this.session), this.later(() => this.handshake(), 60);
	}
	send(e) {
		if (this.readyState !== this.OPEN) return;
		let t = zr(e);
		if (!t || t.length === 0) return;
		let n = t[0];
		if (n === V.CLOSE) {
			this.exit(0);
			return;
		}
		n === V.STDIN && this.feed(this.decoder.decode(t.subarray(1)));
	}
	close(e = 1e3, t = "") {
		if (this.readyState !== this.CLOSED) {
			this.readyState = this.CLOSED;
			for (let e of this.timers) clearTimeout(e);
			this.timers.clear(), this.cancelled = !0, setTimeout(() => {
				let n = new CloseEvent("close", {
					code: e,
					reason: t,
					wasClean: !0
				});
				this.onclose?.(n), this.dispatchEvent(n);
			}, 0);
		}
	}
	handshake() {
		this.readyState = this.OPEN, this.frame(V.STATUS, JSON.stringify({ metadata: {
			shellId: this.shellId,
			reconnected: this.session.attached
		} })), this.write(this.session.attached ? `${Q.dim}reattached to ${this.shellId}${Q.reset}\r\n` : [
			`${Q.green}${Hr.title}${Q.reset} ${Q.dim}· ${Hr.detail}${Q.reset}`,
			`${Q.dim}Type ${Q.reset}help${Q.dim} for what this computer understands.${Q.reset}`,
			""
		].join("\r\n")), this.session.attached = !0, this.prompt();
		let e = new Event("open");
		this.onopen?.(e), this.dispatchEvent(e);
	}
	frame(e, t) {
		if (this.readyState !== this.OPEN) return;
		let n = this.encoder.encode(t), r = new Uint8Array(n.length + 1);
		r[0] = e, r.set(n, 1);
		let i = new MessageEvent("message", { data: r.buffer });
		this.onmessage?.(i), this.dispatchEvent(i);
	}
	write(e) {
		this.frame(V.STDOUT, e);
	}
	fail(e) {
		this.frame(V.STDERR, `${Q.red}${e}${Q.reset}\r\n`);
	}
	prompt() {
		this.write(`${Q.green}${Or}${Q.reset}:${Q.bold}${Q.blue}${this.session.cwd}${Q.reset}$ `);
	}
	later(e, t) {
		let n = setTimeout(() => {
			this.timers.delete(n), e();
		}, t);
		this.timers.add(n);
	}
	wait(e) {
		return new Promise((t) => this.later(t, e));
	}
	exit(e) {
		this.frame(V.STATUS, JSON.stringify({ details: { causes: [{
			reason: "ExitCode",
			message: String(e)
		}] } })), Nr.delete(this.shellId), this.close(1e3, "shell exited");
	}
	feed(e) {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			if (n === "\x1B") {
				for (; t + 1 < e.length && !/[a-zA-Z~]/.test(e[t + 1]);) t += 1;
				t += 1;
				continue;
			}
			if (n === "") {
				this.write("^C\r\n"), this.cancelled = !0, this.line = "", this.busy || this.prompt();
				continue;
			}
			if (!this.busy) {
				if (n === "\r" || n === "\n") {
					this.write("\r\n");
					let e = this.line;
					this.line = "", this.run(e);
					continue;
				}
				if (n === "") {
					this.line.length > 0 && (this.line = this.line.slice(0, -1), this.write("\b \b"));
					continue;
				}
				if (n === "\f") {
					this.write(Q.clear), this.prompt(), this.write(this.line);
					continue;
				}
				n < " " || (this.line += n, this.write(n));
			}
		}
	}
	async run(e) {
		let t = e.trim();
		if (t === "") {
			this.prompt();
			return;
		}
		this.busy = !0, this.cancelled = !1;
		try {
			await this.dispatch(Fr(t));
		} finally {
			this.busy = !1, this.readyState === this.OPEN && this.prompt();
		}
	}
	async dispatch(e) {
		let [t, ...n] = e;
		switch (t) {
			case "help":
				this.write(`${Mr.join("\r\n")}\r\n`);
				return;
			case "clear":
				this.write(Q.clear);
				return;
			case "pwd":
				this.write(`${this.session.cwd}\r\n`);
				return;
			case "ls":
				this.list(n);
				return;
			case "cd":
				this.chdir(n);
				return;
			case "cat":
				this.cat(n);
				return;
			case "head":
			case "tail":
				this.slice(t, n);
				return;
			case "git":
				this.git(n);
				return;
			case "claude":
				await this.claude(n);
				return;
			case "exit":
			case "logout":
				this.write("logout\r\n"), this.exit(0);
				return;
			default: this.fail(`bash: ${t}: command not found`), this.write(`${Q.dim}exit 127${Q.reset}\r\n`);
		}
	}
	list(e) {
		let t = Ir(this.session.cwd, e.find((e) => !e.startsWith("-")) ?? "."), n = kr[t];
		if (!n) {
			if (Ar[t] !== void 0) {
				this.write(`${t}\r\n`);
				return;
			}
			this.fail(`ls: cannot access '${t}': No such file or directory`);
			return;
		}
		let r = e.some((e) => e.startsWith("-") && e.includes("a")) ? n : n.filter((e) => !e.startsWith("."));
		this.write(`${r.map(Lr).join("  ")}\r\n`);
	}
	chdir(e) {
		let t = Ir(this.session.cwd, e[0] ?? "~");
		if (!kr[t]) {
			this.fail(`cd: ${e[0] ?? t}: No such file or directory`);
			return;
		}
		this.session.cwd = t;
	}
	cat(e) {
		if (e.length === 0) {
			this.fail("cat: missing operand");
			return;
		}
		for (let t of e) {
			let e = Ir(this.session.cwd, t), n = Ar[e];
			if (n === void 0) {
				this.fail(kr[e] ? `cat: ${t}: Is a directory` : `cat: ${t}: No such file or directory`);
				continue;
			}
			this.write(`${n.replace(/\n/g, "\r\n")}\r\n`);
		}
	}
	slice(e, t) {
		let n = 10, r = [];
		for (let e = 0; e < t.length; e += 1) {
			let i = t[e];
			if (i === "-n") {
				n = Number(t[e += 1] ?? 10);
				continue;
			}
			if (/^-\d+$/.test(i)) {
				n = Number(i.slice(1));
				continue;
			}
			i !== "-f" && r.push(i);
		}
		if (r.length === 0) {
			this.fail(`${e}: missing operand`);
			return;
		}
		for (let t of r) {
			let r = Ir(this.session.cwd, t), i = Ar[r];
			if (i === void 0) {
				this.fail(`${e}: cannot open '${t}' for reading: ${kr[r] ? "Is a directory" : "No such file or directory"}`);
				continue;
			}
			let a = i.split("\n"), o = e === "head" ? a.slice(0, n) : a.slice(Math.max(0, a.length - n));
			this.write(`${o.join("\r\n")}\r\n`);
		}
	}
	git(e) {
		if (e[0] === "status") {
			this.write([
				"On branch main",
				"Your branch is up to date with 'origin/main'.",
				"",
				"Changes not staged for commit:",
				`  ${Q.dim}(use "git add <file>..." to update what will be committed)${Q.reset}`,
				`\t${Q.red}modified:   src/main.py${Q.reset}`,
				"",
				"no changes added to commit",
				""
			].join("\r\n"));
			return;
		}
		if (e[0] === "log") {
			this.write([
				`${Q.yellow}9f2c1ab${Q.reset} wire up the ingest handler`,
				`${Q.yellow}3ad77e0${Q.reset} cover the empty-body case`,
				`${Q.yellow}b41e902${Q.reset} scaffold the service`,
				""
			].join("\r\n"));
			return;
		}
		this.fail(`git: '${e[0] ?? ""}' is not simulated here — try status or log --oneline`);
	}
	async claude(e) {
		let t = e.find((e) => !e.startsWith("-"));
		if (!t) {
			this.fail("claude: expected a prompt, e.g. claude \"fix the handler\"");
			return;
		}
		this.write(`${Q.magenta}✻${Q.reset} ${Q.dim}${t}${Q.reset}\r\n`);
		for (let [e, t] of jr) {
			if (await this.wait(520), this.cancelled || this.readyState !== this.OPEN) return;
			this.write(`  ${Q.cyan}⏺${Q.reset} ${Q.bold}${e}${Q.reset}(${t})\r\n`);
		}
		await this.wait(420), !(this.cancelled || this.readyState !== this.OPEN) && this.write(`${Q.green}✓${Q.reset} done · ${jr.length + 1} turns · 6.4s · ${Q.yellow}$0.0184${Q.reset}\r\n`);
	}
};
function zr(e) {
	return ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e instanceof ArrayBuffer ? new Uint8Array(e) : null;
}
var Br = null, Vr = {
	title: "Simulated computer shell",
	detail: "no computer attached"
}, Hr = Vr;
function Ur(e = {}) {
	let t = e.scheme ?? "mock-shell:";
	e.banner && (Hr = {
		...Vr,
		...e.banner
	});
	let n = globalThis.WebSocket;
	if (typeof n != "function") return () => {};
	if (Br) Br.count += 1;
	else {
		class e extends n {
			constructor(e, n) {
				let r = typeof e == "string" ? e : e.href;
				if (r.startsWith(t)) return new Rr(r);
				super(e, n);
			}
		}
		globalThis.WebSocket = e, Br = {
			native: n,
			count: 1
		};
	}
	let r = !1;
	return () => {
		r || !Br || (r = !0, --Br.count, !(Br.count > 0) && (globalThis.WebSocket = Br.native, Br = null, Hr = Vr, Nr.clear()));
	};
}
//#endregion
//#region src/components/compute/fixtures/mockTail.ts
var Wr = "mock-tail:", Gr = (e) => ({
	type: "assistant",
	message: { content: [{
		type: "text",
		text: e
	}] }
}), $ = (e, t) => ({
	type: "assistant",
	message: { content: [{
		type: "tool_use",
		name: e,
		input: t
	}] }
}), Kr = [
	{
		id: "nightly-dependency-audit",
		label: "nightly-dependency-audit",
		frames: [
			{
				afterMs: 400,
				data: {
					type: "job_started",
					title: "nightly-dependency-audit",
					kind: "devbox:task"
				}
			},
			{
				afterMs: 200,
				data: {
					type: "task_started",
					prompt: "Audit dependencies for advisories and open a change request for anything critical."
				}
			},
			{
				afterMs: 900,
				data: Gr("Reading the lockfile and resolving the dependency graph.")
			},
			{
				afterMs: 1300,
				data: $("Bash", { command: "npm audit --json" })
			},
			{
				afterMs: 2100,
				data: Gr("3 advisories: 1 high, 2 moderate. Checking whether the high one is reachable.")
			},
			{
				afterMs: 1700,
				data: $("Grep", { pattern: "serialize-javascript" })
			},
			{
				afterMs: 2400,
				data: Gr("Reachable from the report renderer only. Bumping it and pinning the transitive.")
			},
			{
				afterMs: 1400,
				data: $("Edit", { file: "package.json" })
			},
			{
				afterMs: 2200,
				data: {
					type: "result",
					subtype: "success",
					num_turns: 6,
					duration_ms: 12800,
					total_cost_usd: .0412,
					result: "Bumped serialize-javascript to 6.0.2; the two moderates are dev-only and left alone."
				}
			},
			{
				afterMs: 300,
				data: { type: "devbox_end" }
			},
			{
				afterMs: 200,
				data: {
					type: "job_finished",
					ok: !0
				}
			}
		]
	},
	{
		id: "flaky-test-triage",
		label: "flaky-test-triage",
		frames: [
			{
				afterMs: 400,
				data: {
					type: "job_started",
					title: "flaky-test-triage",
					kind: "devbox:task"
				}
			},
			{
				afterMs: 200,
				data: {
					type: "task_started",
					prompt: "Find tests that failed intermittently this week and say why."
				}
			},
			{
				afterMs: 800,
				data: Gr("Pulling the last 40 CI runs.")
			},
			{
				afterMs: 1500,
				data: $("Bash", { command: "gh run list --limit 40" })
			},
			{
				afterMs: 2300,
				data: Gr("Two suites flap: session-epoch and the canary rollup. Both look time-dependent.")
			},
			{
				afterMs: 1900,
				data: $("Read", { file: "src/lib/__tests__/session-epoch.test.ts" })
			},
			{
				afterMs: 2600,
				data: {
					type: "result",
					subtype: "success",
					num_turns: 5,
					duration_ms: 11200,
					total_cost_usd: .0298,
					result: "Both flakes are clock-boundary, not ordering. Want me to pin the clock in the fixtures?"
				}
			},
			{
				afterMs: 300,
				data: { type: "devbox_end" }
			},
			{
				afterMs: 200,
				data: {
					type: "job_finished",
					ok: !0
				}
			}
		]
	},
	{
		id: "schema-drift-check",
		label: "schema-drift-check",
		frames: [
			{
				afterMs: 400,
				data: {
					type: "job_started",
					title: "schema-drift-check",
					kind: "devbox:task"
				}
			},
			{
				afterMs: 200,
				data: {
					type: "task_started",
					prompt: "Compare the deployed schema against schema/*.sql and report drift."
				}
			},
			{
				afterMs: 900,
				data: Gr("Dumping the live schema.")
			},
			{
				afterMs: 1600,
				data: $("Bash", { command: "psql -c \"\\d+ public.*\"" })
			},
			{
				afterMs: 2400,
				data: Gr("One table differs: environments has a column the checked-in DDL does not.")
			},
			{
				afterMs: 2e3,
				data: {
					type: "devbox_error",
					error: "connection reset while reading pg_catalog — the cluster scaled down mid-query"
				}
			},
			{
				afterMs: 200,
				data: {
					type: "job_finished",
					ok: !1
				}
			}
		]
	}
], qr = (...e) => $("TodoWrite", { todos: e.map(([e, t, n]) => ({
	content: e,
	status: t,
	...n ? { activeForm: n } : {}
})) }), Jr = [
	{
		id: "lab-demo-delivery",
		label: "lab-demo-delivery",
		frames: [
			{
				afterMs: 400,
				data: {
					type: "job_started",
					title: "Add rate limiting to the login route",
					kind: "devbox:task"
				}
			},
			{
				afterMs: 200,
				data: {
					type: "task_started",
					prompt: "Add rate limiting to POST /login and open a PR."
				}
			},
			{
				afterMs: 700,
				data: qr([
					"Read the login route",
					"in_progress",
					"Reading the login route"
				], ["Add a limiter middleware", "pending"], ["Write tests", "pending"], ["Open a pull request", "pending"])
			},
			{
				afterMs: 900,
				data: $("Read", { file_path: "src/routes/login.ts" })
			},
			{
				afterMs: 1100,
				data: qr(["Read the login route", "completed"], [
					"Add a limiter middleware",
					"in_progress",
					"Adding the limiter middleware"
				], ["Write tests", "pending"], ["Open a pull request", "pending"])
			},
			{
				afterMs: 1300,
				data: $("Edit", { file_path: "src/routes/login.ts" })
			},
			{
				afterMs: 1200,
				data: $("Bash", { command: "npm test -- login" })
			},
			{
				afterMs: 1400,
				data: qr(["Read the login route", "completed"], ["Add a limiter middleware", "completed"], ["Write tests", "completed"], [
					"Open a pull request",
					"in_progress",
					"Opening the pull request"
				])
			},
			{
				afterMs: 900,
				data: {
					type: "delivery",
					workItemId: "wi-demo-1",
					title: "Rate-limit POST /login",
					branch: "demo/rate-limit-login",
					commitSha: "4f2c9a1e7b3d",
					prUrl: "https://example.com/demo/pull/42",
					prNumber: 42
				}
			},
			{
				afterMs: 400,
				data: {
					type: "result",
					subtype: "success",
					num_turns: 9,
					duration_ms: 14100,
					total_cost_usd: .0517,
					result: "Limiter added at 5 attempts per minute per IP; PR #42 is up."
				}
			},
			{
				afterMs: 300,
				data: { type: "devbox_end" }
			},
			{
				afterMs: 200,
				data: {
					type: "job_finished",
					ok: !0
				}
			}
		]
	},
	{
		id: "lab-demo-gate-held",
		label: "lab-demo-gate-held",
		frames: [{
			afterMs: 400,
			data: {
				type: "gate_refused",
				status: 409,
				gate: "envelope",
				confirmFlag: "confirmOverEnvelope",
				error: "This run would take the sprint envelope past its $40.00 grant ($38.20 spent).",
				workItemId: "wi-demo-2",
				workItemTitle: "Migrate session store to Redis"
			}
		}]
	},
	{
		id: "lab-demo-provisioning",
		label: "lab-demo-provisioning",
		frames: []
	}
];
function Yr(e, t) {
	return `${Wr}//${e}${t ? `?script=${encodeURIComponent(t)}` : ""}`;
}
function Xr(e) {
	let t = /script=([^&]+)/.exec(e)?.[1];
	if (t) {
		let e = [...Kr, ...Jr].find((e) => e.id === decodeURIComponent(t));
		if (e) return e;
	}
	let n = e.slice(10).replace(/^\/+/, "").split("?")[0] ?? "", r = 0;
	for (let e of n) r = r * 31 + e.charCodeAt(0) >>> 0;
	return Kr[r % Kr.length];
}
var Zr = class {
	static CONNECTING = 0;
	static OPEN = 1;
	static CLOSED = 2;
	url;
	withCredentials;
	readyState = 0;
	onmessage = null;
	onerror = null;
	onopen = null;
	listeners = /* @__PURE__ */ new Map();
	timers = [];
	closed = !1;
	constructor(e, t) {
		this.url = e, this.withCredentials = !!t?.withCredentials;
		let n = Xr(e), r = 0;
		this.schedule(0, () => {
			this.readyState = 1;
			let e = new Event("open");
			this.onopen?.(e), this.emit("open", e);
		});
		for (let e of n.frames) r += e.afterMs, this.schedule(r, () => this.deliver(e.data));
	}
	schedule(e, t) {
		this.timers.push(setTimeout(() => {
			this.closed || t();
		}, e));
	}
	deliver(e) {
		let t = new MessageEvent("message", { data: JSON.stringify({
			...e,
			ts: (/* @__PURE__ */ new Date()).toISOString()
		}) });
		this.onmessage?.(t), this.emit("message", t);
	}
	emit(e, t) {
		for (let n of this.listeners.get(e) ?? []) try {
			n(t);
		} catch {}
	}
	addEventListener(e, t) {
		let n = this.listeners.get(e) ?? /* @__PURE__ */ new Set();
		n.add(t), this.listeners.set(e, n);
	}
	removeEventListener(e, t) {
		this.listeners.get(e)?.delete(t);
	}
	close() {
		this.closed = !0, this.readyState = 2;
		for (let e of this.timers) clearTimeout(e);
		this.timers = [];
	}
}, Qr = null;
function $r(e = {}) {
	let t = e.scheme ?? "mock-tail:", n = globalThis.EventSource;
	if (Qr) Qr.count += 1;
	else {
		Qr = {
			native: n,
			count: 1
		};
		let e = function(e, r) {
			if (typeof e == "string" && e.startsWith(t)) return new Zr(e, r);
			if (typeof n != "function") throw TypeError("EventSource is not available in this environment");
			return new n(e, r);
		};
		Object.assign(e, {
			CONNECTING: 0,
			OPEN: 1,
			CLOSED: 2
		}), globalThis.EventSource = e;
	}
	return () => {
		Qr && (--Qr.count, !(Qr.count > 0) && (Qr.native ? globalThis.EventSource = Qr.native : delete globalThis.EventSource, Qr = null));
	};
}
//#endregion
export { et as AGENT_PANE_KIND, Pe as AGENT_STATUSES, ge as ATTENTION_ORDER, Ve as AgentPane, rr as AgentRunTree, A as COMPUTE_STATUS, fe as COMPUTE_STORAGE_KEYS, mr as CommandOutputPane, yr as ComputeDock, H as ComputeProvider, Xn as ComputerLab, or as ComputerWorkspace, oe as DEFAULT_IDLE_WINDOW_MS, Dn as DEFAULT_KEYMAP, ze as DEFAULT_PANE_KINDS, yt as DETACH_BYTE, Te as DOCK_STORAGE_KEY, it as FLEET_STORAGE_KEY, Ge as HEARTBEAT_MS, se as LAB_LAYOUT_STORAGE_KEY, lt as LOGS_PANE_KIND, Kn as LabChooser, mn as LabFleetRail, bn as LabHeader, Oe as LabInstructContext, Sn as LabPaneToolbar, Un as LabRail, Tt as LogsPane, Je as MAX_FRAME_BYTES, Pt as MAX_RATIO, dt as MAX_RETRIES, at as MAX_SHELLS, Nt as MIN_RATIO, Dr as MOCK_SHELL_SCHEME, Jr as MOCK_TAIL_DEMO_SCRIPTS, Wr as MOCK_TAIL_SCHEME, Kr as MOCK_TAIL_SCRIPTS, pr as MachinePresenceMenu, ae as PaneStatusLine, qn as PaneTreeView, Vn as ProjectSummary, V as SHELL_CHANNEL, gt as SHELL_PANE_KIND, k as SHELL_STATUS, B as ShellTerminal, Ue as TAIL_PANE_KIND, En as TMUX_LEADER, ve as TailPane, ie as UNASSIGNED_PROJECT_ID, Sr as WORKSPACE_ENTRY_CAP, br as WORKSPACE_FIND_COMMAND, xr as WORKSPACE_GIT_COMMAND, Tn as WorkspacePane, xe as agentElapsedMs, Ce as agentRunEventSource, Ee as agentRunFrame, Xt as agentRunPane, me as agentRunRows, R as appendTailFrame, Yt as arrangePanes, Cr as buildWorkspaceTree, Ne as byAttention, ke as byteRate, z as clearComputeStorage, le as clockTime, Qe as closeAdvice, zt as closePane, bt as closeShell, Tr as countDescendants, Lt as countPanes, Se as createComputeClient, Ct as currentRun, Ke as cycleLayout, Gt as cyclePane, Ye as cycleShell, cn as defaultKindFor, De as deliveryStep, je as elapsed, Kt as enclosingSplit, Xe as encodeFrame, Le as encodeResize, xt as exhaustedAdvice, Dt as exitCodeOf, j as expiryPressure, It as findLeaf, tt as fixtureComputers, Be as fixtureMachines, ut as fixtureModels, _t as fixtureRuntimeStatus, We as fixtureWorkspace, ft as focusShell, _e as formatAgentElapsed, be as formatAgentTokens, I as formatRate, re as formatTokens, Gn as fuzzyScore, P as gateStep, ot as getDock, jn as groupBindings, pn as groupQuickLine, Fe as hasAgent, Ur as installMockShellSocket, $r as installMockTailSource, On as isLeaderKey, he as isLocalComputer, sn as kindsFor, Mn as labelFor, de as latestPlan, Ht as layoutRects, X as listLeaves, Ft as makeLeaf, An as matchBinding, kn as matchLeaderBinding, ye as matchesQuery, lr as memorySummary, Pr as mockShellUrl, Yr as mockTailUrl, Wt as neighborPane, ln as nextKind, $e as openOutputTab, Ze as openShell, qe as parsePlan, we as pendingQuestion, ur as providerSummary, un as quotaUsage, qt as ratioOf, Re as reconcileDock, L as reduceTailFrame, St as reportShellStatus, on as resolveKind, O as rollUpProjects, kt as runInstructionAsTasks, Ot as selectShellByIndex, He as setDockVisible, Et as setGeometry, Ae as setMode, Bt as setRatio, M as shortModelName, ue as showsAllPanes, Rt as splitPane, N as statusOf, rt as stepLevel, F as stepSource, wt as subscribeDock, pt as summarizeFleet, vt as summarizeTool, Me as toggleFloating, ct as toolStep, Vt as updateLeaf, st as useCompute, pe as useComputeFleet, mt as useComputeOptional, ne as useComputeProjects, Ie as useComputeTail, ht as useComputeTask, ce as useLabInstruct, an as useLabLayout, D as useProjectRollups, Er as visibleRows };
