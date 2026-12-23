import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { t as r } from "./ProgressBar-CDn7np23.js";
import { t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./Text-CNzUNZwm.js";
import { n as o, t as s } from "./safeHref-dF2rw8EK.js";
import { B as c, E as l, J as u, K as d, M as f, Tt as p, U as m, V as h, Z as g, ct as _, g as v, h as y, k as b, lt as x, mt as S, nt as C, p as w, x as ee } from "./Icons-189DcrPS.js";
import { t as te } from "./SectionLabel-BcmPjgwG.js";
import { t as ne } from "./MarkdownView-sFXCkgue.js";
import { t as T } from "./InlinePopover-DdtJXDV7.js";
import { t as re } from "./SearchInput-eFNVpwVZ.js";
import { t as ie } from "./DropdownMenu-Dxx8j9z4.js";
import { t as E } from "./InlinePlaceholder-DmBCrUDF.js";
import { t as D } from "./ImageFilmstrip-Bqb1rlNR.js";
import { t as O } from "./TitledFrame-Bi35FF7j.js";
import { t as ae } from "./DotMeter-DmKV4V_H.js";
import { t as k } from "./StatusDot-Bewx0y-8.js";
import { t as A } from "./LogStream-D9wW0f7_.js";
import { n as oe } from "./FloatingPanel-CkVGW316.js";
import { a as se, i as j, n as ce, r as M, t as le } from "./useComputeProjects-ZSazDRet.js";
import { a as ue, i as N, n as P, o as F, r as de, s as I, t as fe } from "./PaneStatusLine-BBCWpzyK.js";
import { $ as L, A as pe, At as me, B as he, Bt as ge, C as _e, Ct as ve, D as R, Dt as ye, E as be, Et as xe, F as Se, Ft as Ce, G as we, H as Te, Ht as Ee, I as De, It as Oe, J as ke, K as Ae, L as z, Lt as je, M as Me, Mt as Ne, N as Pe, Nt as Fe, O as Ie, Ot as Le, P as Re, Pt as ze, Q as Be, R as Ve, Rt as He, S as Ue, St as We, T as Ge, Tt as Ke, U as qe, V as Je, Vt as Ye, W as Xe, X as Ze, Y as Qe, Z as $e, _ as B, _t as V, a as et, at as tt, b as nt, bt as rt, c as it, ct as at, d as ot, dt as st, et as ct, f as lt, ft as ut, g as dt, gt as ft, h as pt, ht as mt, i as ht, it as gt, j as _t, jt as vt, k as yt, kt as bt, l as xt, lt as St, m as H, mt as Ct, n as wt, nt as Tt, o as Et, ot as Dt, p as Ot, pt as kt, q as At, r as jt, rt as Mt, s as Nt, st as Pt, t as Ft, tt as It, u as Lt, ut as Rt, v as zt, vt as U, w as Bt, wt as Vt, x as Ht, xt as Ut, y as Wt, yt as Gt, z as Kt, zt as qt } from "./ComputeContext-Ddk1av5l.js";
import { Fragment as Jt, memo as Yt, useCallback as W, useEffect as G, useMemo as K, useRef as q, useState as J, useSyncExternalStore as Xt } from "react";
import { Fragment as Zt, jsx as Y, jsxs as X } from "react/jsx-runtime";
//#region src/components/compute/lib/paneTree.ts
var Qt = .1, $t = .9;
function en(e, t, n) {
	return {
		kind: "leaf",
		id: e,
		computerId: t,
		kindId: n
	};
}
function Z(e) {
	return e.kind === "leaf" ? [e] : [...Z(e.a), ...Z(e.b)];
}
function tn(e, t) {
	return Z(e).find((e) => e.id === t) ?? null;
}
function nn(e) {
	return Z(e).length;
}
function rn(e, t, n, r, i) {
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
function an(e, t) {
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
function on(e, t, n) {
	let r = Math.min($t, Math.max(Qt, n)), i = (e) => e.kind === "leaf" ? e : e.id === t ? {
		...e,
		ratio: r
	} : {
		...e,
		a: i(e.a),
		b: i(e.b)
	};
	return i(e);
}
function sn(e, t, n) {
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
function cn(e, t = {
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
		return [...cn(e.a, {
			...t,
			width: n
		}), ...cn(e.b, {
			...t,
			x: t.x + n,
			width: t.width - n
		})];
	}
	let i = t.height * r;
	return [...cn(e.a, {
		...t,
		height: i
	}), ...cn(e.b, {
		...t,
		y: t.y + i,
		height: t.height - i
	})];
}
function ln(e, t = {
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
		...ln(e.a, o),
		...ln(e.b, s)
	];
}
function un(e, t, n) {
	let r = cn(e), i = r.find((e) => e.id === t);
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
function dn(e, t, n) {
	let r = cn(e);
	if (r.length < 2) return null;
	let i = r.findIndex((e) => e.id === t);
	return i < 0 ? r[0]?.id ?? null : r[(i + n + r.length) % r.length]?.id ?? null;
}
function fn(e, t, n) {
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
function pn(e, t) {
	return e.kind === "leaf" ? null : e.id === t ? e.ratio : pn(e.a, t) ?? pn(e.b, t);
}
var mn = .42, hn = 4;
function gn(e, t) {
	let n = e.slice(1), r = new Set(n.map((e) => e.id)), i = (e) => {
		let n = t?.get(e);
		return n !== void 0 && n !== e && r.has(n) && !r.has(t?.get(n) ?? "") ? n : null;
	}, a = n.filter((e) => i(e.id) === null).map((e) => [e, ...n.filter((t) => i(t.id) === e.id)]), o = a.filter((e) => e.length === 1).length > hn ? 2 : 1, s = [];
	for (let e of a) {
		let t = s[s.length - 1];
		e.length > 1 ? s.push({
			panes: e,
			weight: 2
		}) : t && t.weight === 1 && t.panes.length < o ? t.panes.push(e[0]) : s.push({
			panes: e,
			weight: 1
		});
	}
	return s;
}
function _n(e, t, n) {
	let r = (e) => Math.min($t, Math.max(Qt, e)), i = gn(e, n).map(({ panes: e, weight: n }) => {
		let [i, ...a] = e;
		return {
			node: n === 1 ? vn(e, "row", t) : {
				kind: "split",
				id: t(),
				direction: "row",
				ratio: r(.84 / e.length),
				a: i,
				b: vn(a, "row", t)
			},
			weight: n
		};
	}), a = (e) => {
		let n = i[e];
		if (e === i.length - 1) return n.node;
		let o = i.slice(e).reduce((e, t) => e + t.weight, 0);
		return {
			kind: "split",
			id: t(),
			direction: "column",
			ratio: r(n.weight / o),
			a: n.node,
			b: a(e + 1)
		};
	};
	return {
		kind: "split",
		id: t(),
		direction: "row",
		ratio: mn,
		a: e[0],
		b: a(0)
	};
}
function vn(e, t, n) {
	let [r, ...i] = e;
	if (!r) throw Error("chain() needs at least one pane");
	if (i.length === 0) return r;
	let a = Math.min($t, Math.max(Qt, 1 / e.length));
	return {
		kind: "split",
		id: n(),
		direction: t,
		ratio: a,
		a: r,
		b: vn(i, t, n)
	};
}
function yn(e, t, n, r) {
	let i = Z(e);
	if (i.length < 2) return e;
	if (t === "lead") return _n(i, n, r);
	if (t === "rows") return vn(i, "column", n);
	if (t === "columns") return vn(i, "row", n);
	if (t === "grid") {
		let e = [];
		for (let t = 0; t < i.length; t += 2) e.push(vn(i.slice(t, t + 2), "row", n));
		return vn(e, "column", n);
	}
	let [a, ...o] = i;
	return {
		kind: "split",
		id: n(),
		direction: "row",
		ratio: .5,
		a,
		b: vn(o, "column", n)
	};
}
//#endregion
//#region src/components/compute/lib/labView.ts
function bn(e, t) {
	let n = At(e.outputs, e.kind), r = e.outputId === void 0 ? t : e.outputId;
	return n.find((e) => e.id === r) ?? n[0] ?? null;
}
function xn(e, t = {}) {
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
			toolCalls: e.toolCalls ?? null,
			...e.waiting ? { waiting: e.waiting } : {}
		},
		...e.number == null ? {} : { number: e.number },
		...t.context?.length ? { context: t.context } : {},
		...t.events ? { events: t.events } : {},
		...t.prompt ? { prompt: !0 } : {},
		...e.outputs?.length ? { outputs: e.outputs } : {}
	};
}
function Sn(e, t, n = {}) {
	let r = {
		kind: t,
		outputs: e.outputs ?? [],
		...n
	};
	return {
		id: `${e.id}:${t}`,
		computerId: e.machineId ?? null,
		kindId: "preview",
		subject: { name: bn(r, null)?.title ?? e.name },
		...e.number == null ? {} : { number: e.number },
		context: [e.name],
		overlay: null,
		beside: e.id,
		preview: r
	};
}
function Cn(e, t) {
	let n = {
		...e,
		focusedPaneId: t.id,
		expandedPaneId: e.expandedPaneId === t.id ? t.id : null
	};
	if (e.panes.some((e) => e.id === t.id)) return n;
	let r = e.panes.findIndex((e) => e.id === t.beside), i = [...e.panes];
	return i.splice(r < 0 ? i.length : r + 1, 0, t), {
		...n,
		panes: i
	};
}
var wn = (e) => new Map(e.panes.flatMap((e) => e.beside ? [[e.id, e.beside]] : []));
function Tn(e, t) {
	let n = e.panes.filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t).map((e) => en(e.id, e.computerId ?? "", e.kindId ?? "")), r = n[0];
	if (!r) return null;
	let i = e.arrangement ?? "grid", a = t ? Z(t.root).map((e) => e.id) : [], o = a.length === n.length && n.every((e) => a.includes(e.id)), s = null;
	if (t && t.arrangement === i && o) s = t.root;
	else if (t && i === "custom") {
		s = t.root;
		for (let e of a) !n.some((t) => t.id === e) && Z(s).length > 1 && (s = an(s, e));
		n.some((e) => tn(s, e.id)) || (s = r);
		for (let e of n) {
			if (tn(s, e.id)) continue;
			let t = Z(s);
			s = rn(s, t[t.length - 1].id, t.length % 2 ? "row" : "column", e, `split-${e.id}`);
		}
	} else {
		let t = n.slice(1).reduce((e, t, n) => ({
			kind: "split",
			id: `line-${n}`,
			direction: "row",
			ratio: .5,
			a: e,
			b: t
		}), r), a = 0;
		s = yn(t, i === "custom" ? "grid" : i, () => `view-${i}-${a++}`, wn(e));
	}
	for (let e of n) s = sn(s, e.id, {
		computerId: e.computerId,
		kindId: e.kindId
	});
	return s;
}
function En(e, t, n) {
	return e === "lead" ? n ? Math.max(1, gn(n.panes, wn(n)).reduce((e, t) => e + t.weight, 0)) : Math.max(1, t - 1) : e === "rows" ? t : e === "columns" ? 1 : e === "main" ? Math.max(1, t - 1) : Math.ceil(t / 2);
}
//#endregion
//#region src/components/compute/hooks/useLabLayout.ts
var Dn = 0, On = (e) => `${e}-${(Dn += 1).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
function kn() {
	let e = {
		windows: [],
		activeWindowId: null,
		activePaneId: null,
		zoomedPaneId: null
	};
	try {
		let t = globalThis.localStorage?.getItem(ge);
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
function An(e, t) {
	let n = Tn(e, t);
	if (!n) return {
		windows: [],
		activeWindowId: null,
		activePaneId: null,
		zoomedPaneId: null
	};
	let r = Z(n).map((e) => e.id), i = (e) => e != null && r.includes(e) ? e : null;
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
function jn(e, t, n, r) {
	let i = new Map(n.panes.map((e) => [e.id, e])), a = n.panes.find((e) => e.id === t.activePaneId), o = e.windows.flatMap((e) => Z(e.root)), s = (e) => {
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
function Mn(e) {
	let [t, n] = J(kn), [r, i] = J(null), a = e?.view, o = K(() => a ? An(a, r) : t, [
		a,
		r,
		t
	]), s = q({
		layout: o,
		view: a,
		onViewChange: e?.onViewChange
	});
	s.current = {
		layout: o,
		view: a,
		onViewChange: e?.onViewChange
	};
	let c = W((e, t, r) => {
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
		t === "arrange" && u === "lead" ? i(null) : d && (u === "custom" || t === "arrange") && i({
			root: d,
			arrangement: u
		});
		let f = jn(c, o, a.view, u);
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
	G(() => {
		if (!a) try {
			globalThis.localStorage?.setItem(ge, JSON.stringify(o));
		} catch {}
	}, [o, a]);
	let l = K(() => o.windows.find((e) => e.id === o.activeWindowId) ?? o.windows[0] ?? null, [o.windows, o.activeWindowId]), u = K(() => l ? Z(l.root) : [], [l]), d = K(() => [...new Set(u.map((e) => e.computerId))], [u]), f = W((e, t, n, r) => {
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
	}, [c]), p = W((e) => {
		c((t) => ({
			...t,
			activePaneId: e
		}), "focus");
	}, [c]), m = W((e, t, n) => {
		let r = en(On("pane"), t, n);
		f((t) => {
			let n = o.activePaneId && tn(t, o.activePaneId) ? o.activePaneId : Z(t)[0]?.id;
			return n ? rn(t, n, e, r, On("split")) : t;
		}, "add", () => ({
			activePaneId: r.id,
			zoomedPaneId: null
		}), "custom");
	}, [f, o.activePaneId]), h = W(() => {
		c((e) => {
			let t = e.windows.find((t) => t.id === e.activeWindowId) ?? e.windows[0];
			if (!t || !e.activePaneId) return e;
			if (nn(t.root) <= 1) {
				let n = e.windows.filter((e) => e.id !== t.id), r = n[0] ?? null;
				return {
					windows: n,
					activeWindowId: r?.id ?? null,
					activePaneId: r ? Z(r.root)[0]?.id ?? null : null,
					zoomedPaneId: null
				};
			}
			let n = an(t.root, e.activePaneId), r = Z(n);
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
	}, [c]), g = W((e, t) => f((n) => sn(n, e, { computerId: t }), "computer"), [f]), _ = W((e, t) => f((n) => sn(n, e, { kindId: t }), "kind"), [f]), v = W((e, t) => f((n) => on(n, e, t), "resize"), [f]), y = W((e) => {
		c((t) => {
			let n = t.windows.find((e) => e.id === t.activeWindowId) ?? t.windows[0];
			if (!n || !t.activePaneId) return t;
			let r = un(n.root, t.activePaneId, e);
			return r ? {
				...t,
				activePaneId: r,
				zoomedPaneId: null
			} : t;
		}, "focus");
	}, [c]), b = W((e) => {
		c((t) => {
			let n = t.windows.find((e) => e.id === t.activeWindowId) ?? t.windows[0];
			if (!n || !t.activePaneId) return t;
			let r = dn(n.root, t.activePaneId, e);
			return r ? {
				...t,
				activePaneId: r,
				zoomedPaneId: null
			} : t;
		}, "focus");
	}, [c]), x = W(() => {
		c((e) => ({
			...e,
			zoomedPaneId: e.zoomedPaneId ? null : e.activePaneId
		}), "expand");
	}, [c]), S = W((e) => f((t) => yn(t, e, () => On("split")), "arrange", () => ({ zoomedPaneId: null }), e), [f]), C = W((e, t) => {
		let n = en(On("pane"), e, t), r = {
			id: On("win"),
			root: n
		};
		c((e) => ({
			windows: [...e.windows, r],
			activeWindowId: r.id,
			activePaneId: n.id,
			zoomedPaneId: null
		}), "add");
	}, [c]), w = W((e) => {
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
				activePaneId: r ? Z(r.root)[0]?.id ?? null : null,
				zoomedPaneId: null
			};
		}, "ignore");
	}, [c]), ee = W((e) => {
		c((t) => {
			let n = t.windows.find((t) => t.id === e);
			return n ? {
				...t,
				activeWindowId: e,
				activePaneId: Z(n.root)[0]?.id ?? null,
				zoomedPaneId: null
			} : t;
		}, "ignore");
	}, [c]), te = W((e) => {
		c((t) => {
			if (t.windows.length < 2) return t;
			let n = t.windows.findIndex((e) => e.id === t.activeWindowId), r = t.windows[(n + e + t.windows.length) % t.windows.length];
			return r ? {
				...t,
				activeWindowId: r.id,
				activePaneId: Z(r.root)[0]?.id ?? null,
				zoomedPaneId: null
			} : t;
		}, "ignore");
	}, [c]), ne = W((e, t) => {
		e && c((n) => {
			if (n.windows.length > 0) {
				if (n.activePaneId) return n;
				let e = n.windows.find((e) => e.id === n.activeWindowId) ?? n.windows[0];
				return e ? {
					...n,
					activeWindowId: e.id,
					activePaneId: Z(e.root)[0]?.id ?? null
				} : n;
			}
			let r = en(On("pane"), e, t), i = {
				id: On("win"),
				root: r
			};
			return {
				windows: [i],
				activeWindowId: i.id,
				activePaneId: r.id,
				zoomedPaneId: null
			};
		}, "ignore");
	}, [c]), T = W((e) => {
		let t = new Set(e);
		c((e) => {
			let n = !1, r = [];
			for (let i of e.windows) {
				let e = i.root;
				for (let r of Z(i.root)) t.has(r.computerId) || (n = !0, e = nn(e) <= 1 ? e : an(e, r.id));
				if (nn(e) === 1 && !t.has(Z(e)[0].computerId)) {
					n = !0;
					continue;
				}
				r.push(e === i.root ? i : {
					...i,
					root: e
				});
			}
			if (!n) return e;
			let i = r.find((t) => t.id === e.activeWindowId) ?? r[0] ?? null, a = i ? Z(i.root) : [];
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
		selectWindow: ee,
		stepWindow: te,
		ensureSeeded: ne,
		reconcile: T
	};
}
//#endregion
//#region src/components/compute/lib/paneKinds.ts
function Nn(e, t) {
	return e.find((e) => e.id === t) ?? e[0] ?? null;
}
function Pn(e, t) {
	return t ? e.filter((e) => !e.appliesTo || e.appliesTo(t)) : [...e];
}
function Fn(e, t) {
	return Pn(e, t)[0] ?? e[0] ?? null;
}
function In(e, t, n) {
	let r = n ? Pn(e, n) : e;
	return r.length === 0 ? null : r[(r.findIndex((e) => e.id === t) + 1) % r.length] ?? null;
}
function Ln(e, t, n) {
	return t.filter((t) => Nn(e, t)?.quota === n).length;
}
//#endregion
//#region src/components/compute/components/LabFleetRail.tsx
var Rn = {
	provisioning: "text-info",
	waiting: "text-warning",
	running: "text-primary",
	error: "text-danger",
	idle: "text-success",
	stopped: "text-text-tertiary"
};
function zn(e, t) {
	return t || !Number.isInteger(e) ? `$${e.toFixed(2)}` : `$${e.toFixed(0)}`;
}
function Bn(e, t) {
	let n = [`${t} ${t === 1 ? "computer" : "computers"}`], r = e.spentUsd ?? e.liveSpendUsd;
	return typeof e.budgetUsd == "number" && e.budgetUsd > 0 ? n.push(`${zn(r, !0)} / ${zn(e.budgetUsd, !1)}`) : r > 0 && n.push(zn(r, !0)), e.botCount && n.push(`${e.botCount} ${e.botCount === 1 ? "bot" : "bots"}`), n.join(" · ");
}
function Vn({ computers: t, activeComputerId: n, openComputerIds: r, selectedIds: i, onSelect: a, onOpenInPane: o, statusFilter: s = null, onStatusFilterChange: c, tab: l, onTabChange: u, onCreate: d, className: f }) {
	let [p, m] = J("computers"), h = l ?? p, g = (e) => {
		m(e), u?.(e);
	}, [_, v] = J(""), [x, S] = J(/* @__PURE__ */ new Set()), w = K(() => new Set(r), [r]), te = jt(), ne = te?.projects ?? [], T = te?.projectsAbsent ?? !0, E = K(() => {
		let e = ne.filter((e) => e.id !== "__unassigned__" && e.computers.length > 0);
		if (T || e.length === 0) return [{
			id: "__all",
			name: "",
			quickLine: "",
			computers: t
		}];
		let n = e.map((e) => ({
			id: e.id,
			name: e.name,
			quickLine: Bn(e, e.computers.length),
			computers: e.computers
		})), r = new Set(n.flatMap((e) => e.computers.map((e) => e.id))), i = t.filter((e) => !r.has(e.id));
		if (i.length > 0) {
			let e = ne.find((e) => e.id === le);
			n.push({
				id: le,
				name: "Unassigned",
				quickLine: Bn({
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
		ne,
		T,
		t
	]), D = K(() => {
		let e = /* @__PURE__ */ new Map(), t = 0;
		for (let n of E) for (let r of n.computers) e.set(r.id, t += 1);
		return e;
	}, [E]), O = W((e) => Tt(e, _) && (!s || I(e) === s), [_, s]), ae = K(() => t.filter(ct).sort(L), [t]), k = [{
		label: "Show",
		items: [{
			label: "Every status",
			checked: !s,
			onSelect: () => c?.(null)
		}, ...[
			"waiting",
			"running",
			"provisioning",
			"error",
			"idle",
			"stopped"
		].map((e) => ({
			label: N[e].label,
			checked: s === e,
			onSelect: () => c?.(s === e ? null : e)
		}))]
	}], A = t.length === 0, oe = /* @__PURE__ */ X("div", {
		"data-testid": "lab-fleet-empty",
		className: "px-3 py-4 flex flex-col items-start gap-2",
		children: [
			/* @__PURE__ */ Y("div", {
				className: "text-[13px] font-semibold text-text-primary",
				children: "No computers in the lab"
			}),
			/* @__PURE__ */ Y("div", {
				className: "text-[12px] text-text-secondary",
				children: d ? "Start a computer and it opens here in a pane." : "Nothing in the fleet is shared with you yet."
			}),
			d && /* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: d,
				"data-testid": "lab-fleet-empty-create",
				className: "text-[12px] font-semibold rounded-md px-3 py-1 cursor-pointer border border-primary text-primary bg-transparent hover:bg-surface-hover",
				children: "+ New computer"
			})
		]
	});
	return /* @__PURE__ */ X("div", {
		"data-testid": "lab-fleet-rail",
		className: e("flex flex-col h-full min-h-0 border-r border-border bg-surface", f),
		children: [
			/* @__PURE__ */ X("div", {
				role: "tablist",
				"aria-label": "Fleet",
				className: "flex shrink-0 border-b border-border",
				children: [/* @__PURE__ */ Y(Hn, {
					selected: h === "computers",
					onSelect: () => g("computers"),
					icon: /* @__PURE__ */ Y(ee, { size: 14 }),
					label: "Computers",
					count: t.length
				}), /* @__PURE__ */ Y(Hn, {
					selected: h === "agents",
					onSelect: () => g("agents"),
					icon: /* @__PURE__ */ Y(C, { size: 14 }),
					label: "Agents",
					count: ae.length
				})]
			}),
			/* @__PURE__ */ X("div", {
				className: "flex items-center gap-1.5 px-2 py-2 shrink-0",
				children: [/* @__PURE__ */ Y(re, {
					value: _,
					onChange: v,
					onClear: () => v(""),
					placeholder: "Find computer or agent…",
					className: "flex-1 min-w-0"
				}), c && /* @__PURE__ */ Y(ie, {
					trigger: /* @__PURE__ */ Y(b, { size: 14 }),
					triggerLabel: "Filter by status",
					triggerTitle: s ? `Showing ${N[s].label}` : "Filter by status",
					triggerClassName: e(s && "text-primary border-primary"),
					align: "end",
					sections: k,
					"data-testid": "lab-fleet-filter"
				})]
			}),
			h === "computers" ? /* @__PURE__ */ Y(Un, {
				label: "computers",
				emptyState: A ? oe : void 0,
				children: E.map((t) => {
					let r = t.computers.filter(O);
					if (r.length === 0) return null;
					let s = x.has(t.id) && !_;
					return /* @__PURE__ */ X("div", {
						role: "presentation",
						children: [t.name && /* @__PURE__ */ X("button", {
							"data-ui-part": "",
							type: "button",
							tabIndex: -1,
							"aria-expanded": !s,
							onClick: () => S((e) => {
								let n = new Set(e);
								return n.has(t.id) ? n.delete(t.id) : n.add(t.id), n;
							}),
							"data-testid": "lab-fleet-group",
							className: "w-full flex items-start gap-1.5 px-2 pt-2.5 pb-1 text-left bg-transparent border-none cursor-pointer hover:bg-surface-hover",
							children: [/* @__PURE__ */ Y(y, {
								size: 12,
								className: e("mt-0.5 shrink-0 text-text-tertiary transition-transform", s && "-rotate-90")
							}), /* @__PURE__ */ X("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ Y("span", {
									className: "block text-sm font-semibold text-text-primary truncate",
									children: t.name
								}), /* @__PURE__ */ Y("span", {
									className: "block text-xs text-text-tertiary truncate tabular-nums",
									children: t.quickLine
								})]
							})]
						}), !s && r.map((e) => /* @__PURE__ */ Y(Wn, {
							computer: e,
							number: D.get(e.id) ?? 0,
							active: e.id === n,
							selected: i?.has(e.id) ?? !1,
							open: w.has(e.id),
							onSelect: a,
							onOpenInPane: o
						}, e.id))]
					}, t.id);
				})
			}) : /* @__PURE__ */ Y(Un, {
				label: "agents",
				children: ae.filter(O).map((e) => /* @__PURE__ */ Y(Wn, {
					computer: e,
					number: D.get(e.id) ?? 0,
					active: e.id === n,
					selected: i?.has(e.id) ?? !1,
					open: w.has(e.id),
					onSelect: a,
					onOpenInPane: o,
					showTask: !0
				}, e.id))
			})
		]
	});
}
function Hn({ selected: t, onSelect: n, icon: r, label: i, count: a }) {
	return /* @__PURE__ */ X("button", {
		"data-ui-part": "",
		type: "button",
		role: "tab",
		"aria-selected": t,
		onClick: n,
		className: e("flex-1 inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[12px] bg-transparent border-0 border-b-2 cursor-pointer transition-colors", t ? "border-primary text-text-primary font-semibold" : "border-transparent text-text-secondary hover:text-text-primary"),
		children: [
			r,
			i,
			/* @__PURE__ */ Y("span", {
				className: "text-xs font-normal text-text-tertiary tabular-nums",
				children: a
			})
		]
	});
}
function Un({ label: e, children: t, emptyState: n }) {
	let r = q(null), i = W((e) => {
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
	return /* @__PURE__ */ Y("div", {
		ref: r,
		role: "listbox",
		"data-ui-listbox": "lab-fleet",
		"aria-label": e,
		onKeyDown: i,
		className: "flex-1 min-h-0 overflow-y-auto pb-2",
		children: a ? n ?? /* @__PURE__ */ Y("div", {
			className: "px-3 py-2 text-[12px] text-text-tertiary",
			children: "Nothing matches."
		}) : t
	});
}
function Wn({ computer: t, number: n, active: r, selected: i, open: a, onSelect: o, onOpenInPane: s, showTask: c = !1 }) {
	let l = I(t), u = N[l], d = It(t);
	return /* @__PURE__ */ X("div", {
		role: "presentation",
		className: e("group relative flex items-stretch", r ? "bg-primary-bg" : i ? "bg-surface-hover" : "hover:bg-surface-hover"),
		children: [/* @__PURE__ */ X("button", {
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
				/* @__PURE__ */ Y("span", {
					className: "w-5 shrink-0 text-right text-xs text-text-tertiary tabular-nums leading-5",
					children: n
				}),
				/* @__PURE__ */ Y("span", {
					className: "w-3.5 shrink-0 flex justify-center leading-5 pt-[5px]",
					children: d ? /* @__PURE__ */ Y(h, {
						size: 14,
						"aria-label": `laptop · ${u.label}`,
						className: e("-mt-[2px]", Rn[l])
					}) : /* @__PURE__ */ Y(k, {
						size: "xs",
						color: u.color,
						pulse: u.pulse,
						"aria-label": u.label
					})
				}),
				/* @__PURE__ */ X("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ Y("span", {
						className: e("block text-sm leading-5 truncate font-mono", r ? "text-text-primary font-semibold" : "text-text-secondary"),
						children: t.label
					}), c && /* @__PURE__ */ X("span", {
						className: "block text-xs text-text-tertiary truncate",
						children: [/* @__PURE__ */ Y("span", {
							className: e("font-semibold", Rn[l]),
							children: u.label
						}), t.currentTask ? ` · ${t.currentTask}` : ""]
					})]
				}),
				i && /* @__PURE__ */ Y("span", {
					"aria-label": "selected as a target",
					className: "text-xs text-primary leading-5",
					children: "✓"
				}),
				a && /* @__PURE__ */ Y("span", {
					"aria-label": "open in a pane",
					title: "Open in a pane",
					className: "text-xs text-primary leading-5",
					children: "▣"
				})
			]
		}), s && /* @__PURE__ */ Y("button", {
			"data-ui-part": "",
			type: "button",
			tabIndex: -1,
			onClick: () => s(t),
			"aria-label": `Open ${t.label} in a new pane`,
			title: "Open in a new pane",
			className: e("px-2 shrink-0 bg-transparent border-none cursor-pointer text-text-tertiary hover:text-primary", r ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"),
			children: /* @__PURE__ */ Y(x, { size: 13 })
		})]
	});
}
//#endregion
//#region src/components/compute/components/LabWorkspaceChrome.tsx
var Gn = [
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
], Kn = {
	waiting: "needsYou",
	running: "running",
	provisioning: "provisioning",
	error: "error"
};
function qn({ title: r, summary: i, statusFilter: a, onStatusFilter: o, canCreate: s, onCreate: l, onKeys: u, keysOpen: d, keysChord: f, actions: p, leaderLabel: m }) {
	return /* @__PURE__ */ X("div", {
		"data-testid": "lab-header",
		className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 shrink-0 border-b border-border bg-surface",
		children: [
			/* @__PURE__ */ X("div", {
				className: "flex items-baseline gap-2 min-w-0",
				children: [r !== null && /* @__PURE__ */ Y("span", {
					className: "text-[14px] font-semibold text-text-primary truncate",
					children: r
				}), /* @__PURE__ */ X("span", {
					"data-testid": "lab-summary",
					className: "text-[12px] text-text-tertiary tabular-nums whitespace-nowrap",
					children: [
						r !== null && /* @__PURE__ */ Y("span", {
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
			/* @__PURE__ */ Y("span", { className: "flex-1" }),
			/* @__PURE__ */ Y("div", {
				role: "group",
				"aria-label": "Fleet status",
				className: "flex items-center gap-1.5",
				children: Gn.map(({ status: t, word: r, tone: s, hint: c, onlyWhenPresent: l }) => {
					let u = i[Kn[t]] ?? 0, d = a === t;
					return l && u === 0 && !d ? null : /* @__PURE__ */ Y("button", {
						"data-ui-part": "",
						type: "button",
						"aria-pressed": d,
						onClick: () => o(d ? null : t),
						title: d ? "Show every computer" : c,
						"data-testid": `lab-pill-${t}`,
						className: e("rounded-full p-0 bg-transparent border-none cursor-pointer", "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary", u === 0 && !d && "opacity-60"),
						children: /* @__PURE__ */ X(n, {
							size: "md",
							tone: s,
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
			m && /* @__PURE__ */ Y("span", {
				"data-testid": "leader-armed",
				className: "animate-pulse",
				children: /* @__PURE__ */ X(n, {
					size: "sm",
					tone: "caution",
					children: [m, " …"]
				})
			}),
			s && /* @__PURE__ */ X(t, {
				size: "sm",
				variant: "primary",
				onClick: l,
				"data-testid": "lab-create",
				children: [/* @__PURE__ */ Y(_, { size: 14 }), " Computer"]
			}),
			/* @__PURE__ */ X(t, {
				size: "sm",
				variant: "secondary",
				onClick: u,
				"aria-pressed": d,
				title: `Keyboard shortcuts${f ? ` · ${f}` : ""}`,
				"data-testid": "lab-keys",
				children: [/* @__PURE__ */ Y(c, { size: 14 }), " Keys"]
			}),
			p
		]
	});
}
function Jn({ label: t, onClick: n, pressed: r, disabled: i, children: a, testId: o }) {
	return /* @__PURE__ */ Y("button", {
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
function Yn({ panes: t, onFocusPane: n, onAddPane: r, canAddPane: i, shellsOpen: a, maxShells: o, onArrange: s, zoomed: l, onToggleZoom: u, moreSections: f, field: h, quiet: v = !1 }) {
	return /* @__PURE__ */ X("div", {
		"data-testid": "lab-pane-toolbar",
		className: "flex items-center gap-1.5 px-2 py-1.5 shrink-0",
		children: [
			/* @__PURE__ */ Y(ie, {
				trigger: /* @__PURE__ */ X("span", {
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
						label: `${e.number ?? t + 1}. ${e.label}`,
						trailing: e.kind,
						active: e.active,
						onSelect: () => n(e.id)
					}))
				}]
			}),
			/* @__PURE__ */ Y(Jn, {
				label: "Add a pane",
				onClick: r,
				disabled: !i,
				testId: "lab-add-pane",
				children: /* @__PURE__ */ Y(_, { size: 14 })
			}),
			h?.open ? /* @__PURE__ */ Y("div", {
				"data-testid": "lab-instruction-field",
				className: "flex-1 min-w-0 h-6.5 flex items-center gap-1.5 px-2 rounded-md border border-border bg-surface focus-within:border-primary",
				children: h.content
			}) : /* @__PURE__ */ Y("span", { className: "flex-1" }),
			h && /* @__PURE__ */ Y(Jn, {
				label: "Type an instruction ( / )",
				onClick: h.onToggle,
				pressed: h.open,
				testId: "lab-instruction-toggle",
				children: /* @__PURE__ */ Y(c, { size: 14 })
			}),
			(!h && !v || a > 0) && /* @__PURE__ */ X("span", {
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
			/* @__PURE__ */ Y(Jn, {
				label: "Arrange as a list",
				onClick: () => s("rows"),
				testId: "lab-arrange-rows",
				children: /* @__PURE__ */ Y(m, { size: 14 })
			}),
			/* @__PURE__ */ Y(Jn, {
				label: "Arrange as a split",
				onClick: () => s("main"),
				testId: "lab-arrange-main",
				children: /* @__PURE__ */ Y(p, { size: 14 })
			}),
			/* @__PURE__ */ Y(Jn, {
				label: l ? "Restore panes" : "Expand the focused pane",
				onClick: u,
				pressed: l,
				testId: "lab-zoom",
				children: /* @__PURE__ */ Y(d, { size: 14 })
			}),
			/* @__PURE__ */ Y(ie, {
				trigger: /* @__PURE__ */ Y(g, { size: 14 }),
				triggerLabel: "More lab commands",
				align: "end",
				sections: f,
				"data-testid": "lab-more-menu"
			})
		]
	});
}
var Xn = {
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
}, Zn = {
	queued: {
		label: "Queued",
		tone: "neutral"
	},
	running: Xn.running,
	waiting: Xn.waiting,
	done: {
		label: "Done",
		tone: "success"
	},
	failed: {
		label: "Failed",
		tone: "danger"
	},
	stopped: Xn.stopped
}, Qn = {
	queued: "text-code-comment",
	running: "text-code-blue",
	waiting: "text-code-peach",
	done: "text-code-green",
	failed: "text-code-red",
	stopped: "text-code-comment"
}, $n = {
	provisioning: "queued",
	running: "running",
	waiting: "waiting",
	idle: "done",
	error: "failed",
	stopped: "stopped"
}, er = "h-6 w-6 inline-flex items-center justify-center rounded bg-transparent border-none cursor-pointer text-code-comment hover:text-code-text hover:bg-code-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-code-blue";
function tr({ state: e, startedAt: t, endedAt: n }) {
	let r = _t(!n), i = Kt({
		state: e,
		startedAt: t,
		endedAt: n
	}, r);
	return i == null ? null : /* @__PURE__ */ Y("span", {
		"data-testid": "lab-pane-time",
		className: "tabular-nums text-code-subtle",
		children: Xe(i)
	});
}
function nr({ parts: e }) {
	let [t, ...n] = e;
	return t === void 0 ? null : /* @__PURE__ */ X("span", {
		className: "grow basis-20 min-w-0 h-7 flex flex-wrap content-start overflow-hidden text-code-comment",
		children: [/* @__PURE__ */ X("span", {
			"data-testid": "lab-pane-context",
			className: "min-w-0 max-w-full truncate",
			children: [/* @__PURE__ */ Y("span", {
				"aria-hidden": "true",
				className: "px-2",
				children: "·"
			}), t]
		}), /* @__PURE__ */ Y(nr, { parts: n })]
	});
}
function rr({ at: e }) {
	let t = _t(!0, 1e4), n = Date.parse(e);
	if (!Number.isFinite(n)) return null;
	let r = Math.max(0, t - n);
	return /* @__PURE__ */ Y("span", {
		"data-testid": "lab-preview-updated",
		title: "Last changed",
		className: "shrink-0 pl-2 pr-1 tabular-nums text-code-subtle @max-[16rem]:hidden",
		children: r < 6e4 ? "now" : `${we(r)} ago`
	});
}
function ir({ name: t, number: n, active: r, zoomed: i, context: a = [], onClose: s, onToggleZoom: c, preview: f }) {
	let { output: p, outputs: m, onPick: h, onReload: g } = f, _ = De(f.kind), y = o(p?.openUrl);
	return /* @__PURE__ */ X("header", {
		"data-testid": "lab-pane-header",
		title: [t, ...a].join(" · "),
		className: "relative shrink-0 h-7 flex items-center pl-2 pr-0.5 border-b border-code-border bg-code-panel text-[12px] leading-none whitespace-nowrap",
		children: [
			n != null && /* @__PURE__ */ Y(Me, {
				value: n,
				active: r,
				tone: "code"
			}),
			/* @__PURE__ */ Y(_, {
				size: 13,
				className: "shrink-0 ml-2 text-code-subtle"
			}),
			/* @__PURE__ */ Y("span", {
				className: "min-w-0 truncate leading-5 ml-1.5 font-semibold text-code-text",
				children: t
			}),
			/* @__PURE__ */ X("span", {
				className: "flex-1 min-w-0 h-7 flex flex-wrap content-start overflow-hidden leading-7",
				children: [/* @__PURE__ */ Y("span", {
					"aria-hidden": "true",
					className: "w-0 h-7"
				}), /* @__PURE__ */ Y(nr, { parts: a })]
			}),
			m.length > 1 && f.kind !== "image" && /* @__PURE__ */ Y(ie, {
				trigger: /* @__PURE__ */ X("span", {
					className: "tabular-nums",
					children: [
						Math.max(0, m.findIndex((e) => e.id === p?.id)) + 1,
						" of ",
						m.length,
						" ▾"
					]
				}),
				triggerLabel: `Pick another ${f.kind}`,
				triggerVariant: "link",
				triggerClassName: e(er, "w-auto px-1.5 text-[12px]"),
				align: "end",
				sections: [{ items: m.map((e, t) => ({
					label: e.title,
					active: e.id === p?.id,
					onSelect: () => h(t === 0 ? null : e.id)
				})) }]
			}),
			p?.updatedAt && /* @__PURE__ */ Y(rr, { at: p.updatedAt }),
			/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: c,
				className: e(er, "shrink-0"),
				"aria-label": i ? `Restore ${t}` : `Expand ${t}`,
				title: i ? "Restore" : "Expand",
				children: Y(i ? u : d, { size: 13 })
			}),
			/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: g,
				className: e(er, "shrink-0"),
				"aria-label": `Reload ${t}`,
				title: "Reload",
				children: /* @__PURE__ */ Y(S, { size: 13 })
			}),
			y && /* @__PURE__ */ Y("a", {
				"data-ui-part": "",
				href: y,
				target: "_blank",
				rel: "noopener noreferrer",
				className: e(er, "shrink-0"),
				"aria-label": `Open ${t} in a browser tab`,
				title: "Open in a browser tab",
				children: /* @__PURE__ */ Y(l, { size: 13 })
			}),
			/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: s,
				className: e(er, "shrink-0"),
				"aria-label": `Close ${t}`,
				title: `Close ${t}`,
				children: /* @__PURE__ */ Y(v, { size: 13 })
			})
		]
	});
}
function ar({ computer: t, kind: n, kinds: r, onSwitchKind: i, active: a, zoomed: o, onClose: s, onToggleZoom: c, moreSections: l, state: f, badge: p, number: m, context: h = [], actions: _, outputs: y, startedAt: b, endedAt: x, stuck: S = !1 }) {
	let C = S ? "Stuck" : p, w = S ? "text-code-peach" : Qn[f];
	return /* @__PURE__ */ X("header", {
		"data-testid": "lab-pane-header",
		title: [
			t.label,
			C,
			...h
		].join(" · "),
		className: "relative shrink-0 h-7 flex items-center pl-2 pr-0.5 border-b border-code-border bg-code-panel text-[12px] leading-none whitespace-nowrap",
		children: [
			m != null && /* @__PURE__ */ Y(Me, {
				value: m,
				active: a,
				tone: "code"
			}),
			/* @__PURE__ */ Y("span", {
				className: "min-w-0 truncate leading-5 mx-2 font-semibold text-code-text",
				children: t.label
			}),
			/* @__PURE__ */ Y("span", {
				"aria-hidden": "true",
				className: e("shrink-0 h-1.5 w-1.5 rounded-full bg-current", w, f === "running" && !S && "animate-pulse motion-reduce:animate-none")
			}),
			/* @__PURE__ */ X("span", {
				className: "flex-1 min-w-0 h-7 flex flex-wrap content-start overflow-hidden leading-7",
				children: [
					/* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						className: "w-0 h-7"
					}),
					/* @__PURE__ */ Y("span", {
						"data-testid": "lab-pane-status",
						className: e("shrink-0 pl-1.5", w),
						children: C
					}),
					/* @__PURE__ */ Y(nr, { parts: h })
				]
			}),
			/* @__PURE__ */ X("span", {
				className: "relative shrink-0 inline-flex items-center pl-2",
				children: [
					/* @__PURE__ */ X("span", {
						className: e("shrink-0 inline-flex items-center rounded bg-code-panel transition-opacity duration-100", "[@media(hover:hover)]:absolute [@media(hover:hover)]:right-full [@media(hover:hover)]:-mr-2 [@media(hover:hover)]:px-1 [@media(hover:hover)]:opacity-0", "[@media(hover:hover)]:group-hover/pane:opacity-100 [@media(hover:hover)]:focus-within:opacity-100 [@media(hover:hover)]:has-[[aria-expanded=true]]:opacity-100"),
						children: [/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: c,
							className: er,
							"aria-label": o ? `Restore ${t.label}` : `Expand ${t.label}`,
							title: o ? "Restore" : "Expand",
							children: Y(o ? u : d, { size: 13 })
						}), /* @__PURE__ */ Y(ie, {
							trigger: /* @__PURE__ */ Y(g, { size: 13 }),
							triggerLabel: `More for ${t.label}`,
							triggerVariant: "link",
							triggerClassName: er,
							align: "end",
							sections: [{
								label: "Show as",
								items: r.map((e) => ({
									label: e.title ?? e.label,
									icon: e.icon,
									active: e.id === n.id,
									onSelect: () => i(e)
								}))
							}, ...l]
						})]
					}),
					y,
					_ != null && _ !== !1 && /* @__PURE__ */ Y("span", {
						className: "inline-flex items-center pr-1.5 text-code-comment [&_button]:h-6 [&_button]:w-6 [&_button]:min-h-0 [&_svg]:size-3.5",
						children: _
					}),
					b && /* @__PURE__ */ Y("span", {
						className: e(y != null && "@max-[18rem]:hidden"),
						children: /* @__PURE__ */ Y(tr, {
							state: f,
							startedAt: b,
							endedAt: x ?? null
						})
					})
				]
			}),
			/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: s,
				className: e(er, "shrink-0 ml-1"),
				"aria-label": `Close ${t.label}`,
				title: `Close ${t.label}`,
				children: /* @__PURE__ */ Y(v, { size: 13 })
			})
		]
	});
}
function or({ children: e }) {
	let t = q(null);
	return G(() => {
		let e = t.current, n = e?.parentElement;
		if (!e || !n || typeof MutationObserver > "u") return;
		let r = 0, i = () => {
			r = 0;
			let t = n.querySelector("ol, [role=\"log\"]")?.lastElementChild, i = !1;
			if (t) {
				let n = e.getBoundingClientRect();
				if (t.getBoundingClientRect().top < n.bottom) {
					let e = document.createRange();
					e.selectNodeContents(t), i = [...e.getClientRects()].some((e) => e.top < n.bottom && e.bottom > n.top && e.right > n.left);
				}
			}
			e.toggleAttribute("data-under-text", i);
		}, a = () => {
			r ||= requestAnimationFrame(i);
		}, o = new MutationObserver(a);
		o.observe(n, {
			childList: !0,
			subtree: !0
		}), n.addEventListener("scroll", a, !0);
		let s = typeof ResizeObserver > "u" ? null : new ResizeObserver(a);
		return s?.observe(n), a(), () => {
			o.disconnect(), s?.disconnect(), n.removeEventListener("scroll", a, !0), cancelAnimationFrame(r);
		};
	}, []), /* @__PURE__ */ Y("span", {
		ref: t,
		"data-testid": "lab-pane-overlay",
		className: "absolute top-1 right-3 z-1 pointer-events-none rounded px-1.5 leading-4.5 text-[11px] font-mono text-code-comment bg-code-bg/85 @max-[24rem]:hidden transition-opacity duration-150 data-under-text:opacity-0",
		children: e
	});
}
function sr({ computer: t, kind: r, kinds: i, onSwitchKind: a, active: o, zoomed: s, broadcasting: c, models: l, onFocus: u, onClose: f, onToggleZoom: p, moreSections: m, state: h, showUnknown: _ = !0, mode: y, compact: b = !1, graphite: x = !1, number: S, context: C, actions: w, outputs: ee, preview: te, startedAt: ne, endedAt: T, stuck: re, overlay: E, pulse: D, waiting: O, onDecide: ae, children: A }) {
	let oe = I(t), se = N[oe], j = h ? Zn[h] : Xn[oe];
	return /* @__PURE__ */ X("section", {
		"data-ui-part": "",
		"aria-label": [
			r.title ?? r.label,
			t.label,
			...b ? C ?? [] : []
		].join(" · "),
		"data-testid": "lab-pane",
		"data-active": o || void 0,
		...x ? { "data-terminal-tone": "graphite" } : {},
		onMouseDown: u,
		onFocusCapture: u,
		className: e("@container flex flex-col flex-1 min-w-0 min-h-0 h-full rounded-lg border overflow-hidden bg-surface", o ? "border-primary" : "border-border", (b || te || D) && "group/pane relative", (b || x) && "bg-code-bg"),
		children: [
			te ? /* @__PURE__ */ Y(ir, {
				number: S,
				active: o,
				zoomed: s,
				context: C,
				onClose: f,
				onToggleZoom: p,
				preview: te,
				name: t.label
			}) : b ? /* @__PURE__ */ Y(ar, {
				computer: t,
				kind: r,
				kinds: i,
				onSwitchKind: a,
				active: o,
				zoomed: s,
				onClose: f,
				onToggleZoom: p,
				moreSections: m,
				number: S,
				context: C,
				actions: w,
				outputs: ee,
				startedAt: ne,
				endedAt: T,
				stuck: re,
				state: h ?? $n[oe],
				badge: j.label
			}) : /* @__PURE__ */ X("header", {
				className: "shrink-0 flex flex-col gap-0.5 px-2.5 py-1.5 border-b border-border",
				children: [/* @__PURE__ */ X("div", {
					className: "flex items-center gap-1.5 min-w-0",
					children: [
						/* @__PURE__ */ Y(ie, {
							trigger: /* @__PURE__ */ X("span", {
								className: "inline-flex items-center gap-1 text-[12px] font-semibold text-text-primary whitespace-nowrap",
								children: [
									r.icon,
									/* @__PURE__ */ Y("span", {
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
						/* @__PURE__ */ Y("span", {
							"aria-hidden": "true",
							className: "text-xs text-text-tertiary",
							children: "·"
						}),
						/* @__PURE__ */ Y(k, {
							size: "xs",
							color: h === "queued" ? "var(--color-text-tertiary)" : se.color,
							pulse: h !== "queued" && se.pulse,
							"aria-label": h ? j.label : se.label
						}),
						/* @__PURE__ */ Y("span", {
							className: "min-w-[3rem] text-[12px] font-mono text-text-primary truncate",
							title: t.project ?? t.label,
							children: t.label
						}),
						/* @__PURE__ */ Y("span", {
							className: "hidden @[20rem]:inline-flex shrink-0",
							"data-testid": "lab-pane-status",
							children: /* @__PURE__ */ Y(n, {
								size: "xs",
								tone: j.tone,
								outline: "soft",
								children: j.label
							})
						}),
						s && /* @__PURE__ */ Y("span", {
							className: "text-[11px] text-text-tertiary",
							children: "expanded"
						}),
						/* @__PURE__ */ Y("span", { className: "flex-1" }),
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: p,
							"aria-label": s ? `Restore ${t.label}` : `Expand ${t.label}`,
							title: s ? "Restore" : "Expand",
							className: "hidden @[16rem]:inline-flex p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-text-primary hover:bg-surface-hover",
							children: /* @__PURE__ */ Y(d, { size: 13 })
						}),
						/* @__PURE__ */ Y(ie, {
							trigger: /* @__PURE__ */ Y(g, { size: 13 }),
							triggerLabel: `More for ${t.label}`,
							triggerVariant: "link",
							align: "end",
							sections: m
						}),
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: f,
							"aria-label": `Close pane ${t.label}`,
							title: "Close pane",
							className: "p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-danger hover:bg-surface-hover",
							children: /* @__PURE__ */ Y(v, { size: 13 })
						})
					]
				}), /* @__PURE__ */ Y(P, {
					variant: "meta",
					computer: t,
					models: l,
					broadcasting: c,
					showUnknown: _,
					mode: y === null ? "" : y ?? r.statusMode ?? r.label,
					"data-testid": "lab-pane-meta"
				})]
			}),
			/* @__PURE__ */ X("div", {
				className: e("flex-1 min-h-0 flex flex-col", b && "relative"),
				children: [A, b && E != null && E !== !1 && /* @__PURE__ */ Y(or, { children: E })]
			}),
			O && /* @__PURE__ */ Y(Se, {
				waiting: O,
				name: t.label,
				onDecide: ae
			}),
			/* @__PURE__ */ Y(Re, { pulse: D })
		]
	});
}
//#endregion
//#region src/components/compute/lib/keymap.ts
var cr = {
	key: "b",
	ctrl: !0,
	label: "⌃B"
}, lr = [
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
function ur(e, t) {
	return !e || e.key.toLowerCase() !== t.key.toLowerCase() ? !1 : !!e.ctrl === t.ctrlKey && !!e.meta === t.metaKey && !!e.alt === t.altKey;
}
function dr(e, t) {
	let n = t.key.toLowerCase();
	return e.find((e) => e.leaderKey && e.leaderKey.toLowerCase() === n)?.command ?? null;
}
function fr(e, t) {
	let n = t.metaKey || t.ctrlKey;
	for (let r of e) if (r.key.toLowerCase() === t.key.toLowerCase() && !!(r.meta || r.ctrl) === n && !!r.shift === t.shiftKey && !!r.alt === t.altKey) return r.command;
	return null;
}
function pr(e) {
	return [
		"panes",
		"navigate",
		"lab"
	].map((t) => ({
		group: t,
		bindings: e.filter((e) => e.group === t)
	})).filter((e) => e.bindings.length > 0);
}
function mr(e, t) {
	return e.find((e) => e.command === t)?.label ?? null;
}
//#endregion
//#region src/components/compute/lib/chromeTokens.ts
var hr = {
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
function gr(e) {
	return e === "app" ? hr : void 0;
}
//#endregion
//#region src/components/compute/components/PreviewPane.tsx
var _r = "allow-scripts";
function vr({ children: e, alert: t = !1 }) {
	return /* @__PURE__ */ Y("p", {
		role: t ? "alert" : "status",
		className: "m-0 p-4 text-sm text-text-secondary",
		children: e
	});
}
function yr({ output: t, reloads: n }) {
	let r = o(t.url), i = `${r}|${t.version ?? ""}|${n}`, [a, s] = J(null), [c, l] = J(null);
	if (G(() => {
		r && !c && a?.key !== i && l({
			key: i,
			src: r
		});
	}, [
		r,
		i,
		a,
		c
	]), !r) return /* @__PURE__ */ Y(vr, { children: "No page to show yet." });
	let u = [a, c].filter((e) => e !== null);
	return /* @__PURE__ */ Y("div", {
		className: "relative h-full bg-white",
		children: u.map((n) => {
			let r = n === c;
			return /* @__PURE__ */ Y("iframe", {
				title: r && a ? `${t.title}, loading` : t.title,
				src: o(n.src) ?? void 0,
				sandbox: _r,
				allow: "",
				referrerPolicy: "no-referrer",
				"data-testid": "preview-page",
				"data-loading": r || void 0,
				...r ? {
					"aria-hidden": !0,
					tabIndex: -1
				} : {},
				onLoad: () => {
					r && (s(n), l(null));
				},
				className: e("absolute inset-0 block h-full w-full border-0", r && "invisible")
			}, n.key);
		})
	});
}
var br = (e) => {
	let t = new Date(e ?? "");
	return Number.isNaN(t.getTime()) ? null : t.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
};
function xr({ output: e, outputs: t, reloads: n, onPick: r }) {
	let i = t.flatMap((e) => {
		let t = s(e.url);
		return t ? [{
			id: e.id,
			src: t,
			label: [e.title, br(e.updatedAt)].filter(Boolean).join(", "),
			alt: e.title
		}] : [];
	});
	return i.length ? /* @__PURE__ */ Y(D, {
		fill: !0,
		label: "Images, newest first",
		maxThumbs: i.length,
		items: i,
		value: e.id,
		onValueChange: (e) => r(e === t[0]?.id ? null : e),
		className: "p-3",
		"data-testid": "preview-image"
	}, n) : /* @__PURE__ */ Y(vr, { children: "No image to show yet." });
}
function Sr({ output: e, reloads: t, load: n }) {
	let [r, i] = J(null), [a, o] = J(!1), s = q({
		load: n,
		output: e
	});
	s.current = {
		load: n,
		output: e
	};
	let c = !!n;
	return G(() => {
		let { load: e, output: t } = s.current;
		if (!e) return;
		let n = new AbortController();
		return Promise.resolve().then(() => e(t, n.signal)).then((e) => {
			n.signal.aborted || (i(e), o(!1));
		}, () => {
			n.signal.aborted || o(!0);
		}), () => n.abort();
	}, [
		e.version,
		t,
		c
	]), c ? /* @__PURE__ */ X("div", {
		tabIndex: 0,
		role: "document",
		"aria-label": e.title,
		"data-testid": "preview-report",
		className: "h-full overflow-y-auto outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-border-field",
		children: [a && /* @__PURE__ */ Y(vr, {
			alert: !0,
			children: r === null ? "The report did not load." : "The newer version did not load."
		}), r === null ? !a && /* @__PURE__ */ Y(vr, { children: "Loading the report" }) : /* @__PURE__ */ Y(ne, {
			markdown: r,
			images: !1,
			headingOffset: 1,
			className: "max-w-[72ch] px-5 py-4"
		})]
	}) : /* @__PURE__ */ Y(vr, { children: "No report to show yet." });
}
function Cr({ preview: e, output: t, reloads: n, onPick: r }) {
	let i;
	return i = t ? e.kind === "page" ? /* @__PURE__ */ Y(yr, {
		output: t,
		reloads: n
	}, t.id) : e.kind === "image" ? /* @__PURE__ */ Y(xr, {
		output: t,
		outputs: At(e.outputs, "image"),
		reloads: n,
		onPick: r
	}) : /* @__PURE__ */ Y(Sr, {
		output: t,
		reloads: n,
		load: e.load
	}, t.id) : /* @__PURE__ */ Y(vr, { children: "Nothing to show yet." }), /* @__PURE__ */ Y("div", {
		"data-testid": "preview-pane",
		"data-preview": e.kind,
		className: "h-full min-h-0 overflow-hidden bg-surface text-text-primary",
		children: i
	});
}
var wr = {
	id: "preview",
	label: "preview",
	title: "Preview",
	description: "What an agent made.",
	statusMode: "read-only",
	icon: /* @__PURE__ */ Y(f, { size: 14 }),
	render: () => null
}, Tr = 4, Er = 17, Dr = 10, Or = (e) => `${Math.round(e * 1e5) / 1e3}%`;
function kr({ node: t, expandedPaneId: n = null, renderLeaf: r, onRatioChange: i, rows: a = 1, dense: o = !1, pinnedPaneId: s = null, className: c }) {
	let l = q(null), u = new Map(Z(t).map((e) => [e.id, e])), d = cn(t).sort((e, t) => e.id < t.id ? -1 : 1), f = n != null && u.has(n) ? n : null, p = W((e, t) => {
		e.preventDefault();
		let n = t.direction === "row", r = (e) => {
			let r = l.current?.getBoundingClientRect();
			if (!r?.width || !r.height) return;
			let a = n ? (e.clientX - r.left) / r.width - t.x : (e.clientY - r.top) / r.height - t.y;
			i(t.id, Math.min($t, Math.max(Qt, a / (n ? t.width : t.height))));
		}, a = () => {
			globalThis.removeEventListener("pointermove", r), globalThis.removeEventListener("pointerup", a), globalThis.removeEventListener("pointercancel", a);
		};
		globalThis.addEventListener("pointermove", r), globalThis.addEventListener("pointerup", a), globalThis.addEventListener("pointercancel", a);
	}, [i]), m = a > 2 && !f, h = m ? s : null;
	return /* @__PURE__ */ Y("div", {
		"data-testid": "lab-pane-field",
		className: e("min-h-0 min-w-0 overflow-x-hidden", m ? "overflow-y-auto" : "overflow-hidden", h != null && "[container-type:size]", c),
		children: /* @__PURE__ */ X("div", {
			ref: l,
			className: "relative w-full",
			style: { height: m ? `max(100%, ${a * (a > 3 && !o ? Er : Dr)}rem)` : "100%" },
			children: [d.map((t) => {
				let n = t.id === f, i = f != null && !n, a = (e, t) => {
					let n = e > 1e-6 ? Tr : 0, r = e + t < 1 - 1e-6 ? Tr : 0;
					return {
						start: `calc(${Or(e)} + ${n}px)`,
						size: `calc(${Or(t)} - ${n + r}px)`
					};
				}, o = a(t.x, t.width), s = a(t.y, t.height);
				return /* @__PURE__ */ Y("div", {
					className: e("flex", t.id === h ? "sticky" : "absolute", i && "invisible"),
					style: t.id === h ? {
						left: 0,
						top: 0,
						width: o.size,
						height: "100cqh"
					} : n ? { inset: 0 } : {
						left: o.start,
						width: o.size,
						top: s.start,
						height: s.size
					},
					children: r(u.get(t.id))
				}, t.id);
			}), !f && ln(t).map((t) => {
				let n = t.direction === "row", r = Math.round(t.ratio * 1e3) / 10;
				return /* @__PURE__ */ Y("div", {
					role: "separator",
					"aria-orientation": n ? "vertical" : "horizontal",
					"aria-label": `Resize ${n ? "columns" : "rows"}`,
					"aria-valuenow": r,
					"aria-valuemin": 10,
					"aria-valuemax": 90,
					tabIndex: 0,
					onPointerDown: (e) => p(e, t),
					onKeyDown: (e) => {
						let r = n ? "ArrowLeft" : "ArrowUp", a = n ? "ArrowRight" : "ArrowDown";
						if (e.key !== r && e.key !== a) return;
						e.preventDefault();
						let o = (e.shiftKey ? .1 : .02) * (e.key === a ? 1 : -1);
						i(t.id, Math.min(.9, Math.max(.1, t.ratio + o)));
					},
					className: e("absolute rounded-sm bg-transparent hover:bg-primary/40 focus-visible:bg-primary/60 focus:outline-none transition-colors", n ? "w-2 cursor-col-resize" : "h-2 cursor-row-resize"),
					style: n ? {
						left: `calc(${Or(t.x + t.width * t.ratio)} - ${Tr}px)`,
						top: Or(t.y),
						height: Or(t.height)
					} : {
						top: `calc(${Or(t.y + t.height * t.ratio)} - ${Tr}px)`,
						left: Or(t.x),
						width: Or(t.width)
					}
				}, t.id);
			})]
		})
	});
}
//#endregion
//#region src/components/compute/components/ProjectSummary.tsx
function Ar(e) {
	let t = Math.max(0, Math.round(e / 6e4));
	return t < 60 ? `${t}m` : `${Math.floor(t / 60)}h ${String(t % 60).padStart(2, "0")}m`;
}
function jr({ project: t, showMeter: r = !0, className: i, "data-testid": a }) {
	let { budgetUsd: o, spentUsd: s, maintenanceUsd: c, tokensUsed: l, tokenBudget: u } = t, d = typeof o == "number" && o > 0, f = s ?? t.liveSpendUsd, p = d ? f / o : 0, m = d && c ? c / o : null, h = t.computers.length, g = t.id === le;
	return /* @__PURE__ */ X("div", {
		"data-testid": a,
		className: e("flex flex-col gap-1 font-mono min-w-0", i),
		children: [
			/* @__PURE__ */ X("div", {
				className: "flex items-center gap-2 text-[10px] leading-none min-w-0 flex-wrap",
				children: [
					d ? /* @__PURE__ */ X("span", {
						className: "text-code-subtle tabular-nums shrink-0",
						children: [
							"$",
							f.toFixed(2),
							/* @__PURE__ */ X("span", {
								className: "text-code-muted",
								children: [" / $", o.toFixed(0)]
							})
						]
					}) : /* @__PURE__ */ Y("span", {
						className: "text-code-subtle tabular-nums shrink-0",
						children: f > 0 ? `$${f.toFixed(2)}` : "$—"
					}),
					l != null && /* @__PURE__ */ X(Zt, { children: [/* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						className: "text-code-raised",
						children: "│"
					}), /* @__PURE__ */ X("span", {
						className: "text-code-muted tabular-nums shrink-0",
						title: u ? `${l} of ${u} tokens` : `${l} tokens`,
						children: [
							ce(l),
							u ? /* @__PURE__ */ X("span", {
								className: "text-code-raised",
								children: ["/", ce(u)]
							}) : null,
							" tok"
						]
					})] }),
					/* @__PURE__ */ Y("span", { className: "flex-1 min-w-0" }),
					t.botCount != null && t.botCount > 0 && /* @__PURE__ */ X(n, {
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
					h > 0 && /* @__PURE__ */ X(n, {
						size: "xs",
						mono: !0,
						tone: t.activeCount > 0 ? "info" : "neutral",
						...t.activeCount > 0 ? { dot: "pulse" } : {},
						title: t.activeCount > 0 ? `${t.activeCount} of ${h} doing something right now` : `${h} idle`,
						children: [t.activeCount > 0 ? `${t.activeCount}/${h}` : h, " ▣"]
					}),
					t.soonestExpiryMs != null && /* @__PURE__ */ X(n, {
						size: "xs",
						mono: !0,
						tone: t.soonestExpiryMs < 3e5 ? "warning" : "neutral",
						title: "Time until the first of these computers stops on its own",
						children: ["⟳ ", Ar(t.soonestExpiryMs)]
					})
				]
			}),
			r && d && /* @__PURE__ */ Y(ae, {
				label: "budget",
				value: p,
				note: m == null ? t.periodResetsAt ? `⟳ ${new Date(t.periodResetsAt).toLocaleDateString()}` : void 0 : `${Math.round(m * 100)}% is upkeep`,
				tone: "code"
			}),
			g && /* @__PURE__ */ Y("span", {
				className: "text-[10px] text-code-raised",
				children: "not charged to any project"
			})
		]
	});
}
//#endregion
//#region src/components/compute/components/LabRail.tsx
var Mr = {
	waiting: 0,
	error: 1,
	running: 2,
	idle: 3,
	stopped: 4
};
function Nr({ computers: t, activeComputerId: r, openComputerIds: i, onSelect: a, onOpenInPane: o, onWatch: s, onCreate: c, onOpenMenu: l, showAllActivity: u, onToggleShowAll: d, canManage: f = !1, models: p = [], className: m }) {
	let h = new Set(i), g = t.filter((e) => {
		let t = I(e);
		return t === "running" || t === "waiting" || t === "error" || t === "provisioning";
	}), _ = [...u ? t : g].sort((e, t) => (Mr[I(e)] ?? 9) - (Mr[I(t)] ?? 9)), v = jt(), y = v?.projects ?? [], b = v?.projectsAbsent ?? !0, x = y.filter((e) => e.id !== "__unassigned__" && e.computers.length > 0), S = y.find((e) => e.id === le), C = !b && x.length > 0 ? [...x.map((e) => ({
		id: e.id,
		computers: e.computers,
		heading: /* @__PURE__ */ X("div", {
			role: "presentation",
			className: "px-3 pt-2 pb-1 border-t border-code-border first:border-t-0 first:pt-1",
			children: [/* @__PURE__ */ Y("span", {
				className: "block text-[11px] font-mono text-code-subtle truncate",
				children: e.name
			}), /* @__PURE__ */ Y(jr, {
				project: e,
				showMeter: !1,
				className: "mt-0.5"
			})]
		})
	})), ...S && S.computers.length > 0 ? [{
		id: le,
		computers: S.computers,
		heading: /* @__PURE__ */ Y("div", {
			role: "presentation",
			className: "px-3 pt-2 pb-1 text-[10px] font-mono text-code-raised lowercase tracking-wide border-t border-code-border",
			children: "unassigned"
		})
	}] : []] : null;
	return /* @__PURE__ */ X("div", {
		className: e("flex flex-col h-full min-h-0 bg-code-panel border-r border-code-border", m),
		children: [
			/* @__PURE__ */ Y(Pr, {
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
			/* @__PURE__ */ X("div", {
				className: "flex items-center px-3 py-1.5 border-y border-code-border shrink-0",
				children: [
					f && c ? /* @__PURE__ */ Y("button", {
						"data-ui-part": "",
						type: "button",
						onClick: c,
						className: "text-[11px] font-mono text-code-green bg-transparent border-none cursor-pointer p-0 hover:underline",
						children: "new"
					}) : /* @__PURE__ */ Y("span", {
						className: "text-[11px] font-mono text-code-raised",
						children: "new"
					}),
					/* @__PURE__ */ Y("span", { className: "flex-1" }),
					/* @__PURE__ */ Y("button", {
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
			/* @__PURE__ */ Y(Pr, {
				title: "agents",
				count: g.length,
				rows: _,
				activeId: r,
				onSelect: a,
				onOpenInPane: o ?? null,
				open: h,
				action: /* @__PURE__ */ Y("button", {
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
					let t = I(e), r = e.lastResult ? de(null, p) : null;
					return /* @__PURE__ */ X("span", {
						className: "flex items-center gap-1 truncate",
						children: [
							/* @__PURE__ */ Y(n, {
								size: "xs",
								mono: !0,
								tone: N[t].tone,
								className: "bg-transparent px-0",
								children: N[t].label
							}),
							e.currentTask && /* @__PURE__ */ X(Zt, { children: [/* @__PURE__ */ Y("span", {
								"aria-hidden": "true",
								className: "text-code-raised",
								children: "·"
							}), /* @__PURE__ */ Y("span", {
								className: "truncate text-code-comment",
								children: e.currentTask
							})] }),
							!e.currentTask && r && /* @__PURE__ */ X(Zt, { children: [/* @__PURE__ */ Y("span", {
								"aria-hidden": "true",
								className: "text-code-raised",
								children: "·"
							}), /* @__PURE__ */ Y("span", {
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
function Pr({ title: t, count: n, rows: r, activeId: i, open: a, onSelect: o, onOpenInPane: s, action: c, renderSub: l, onWatch: u = null, groups: d = null }) {
	let f = q(null), p = W((e) => {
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
	return /* @__PURE__ */ X("div", {
		className: "flex flex-col min-h-0 flex-1",
		children: [/* @__PURE__ */ X("div", {
			className: "flex items-center gap-2 px-3 py-2 shrink-0",
			children: [
				/* @__PURE__ */ Y("span", {
					className: "text-[11px] font-mono text-code-subtle lowercase tracking-wide",
					children: t
				}),
				/* @__PURE__ */ Y("span", {
					className: "text-[10px] font-mono text-code-raised tabular-nums",
					children: n
				}),
				/* @__PURE__ */ Y("span", { className: "flex-1" }),
				c
			]
		}), r.length === 0 ? /* @__PURE__ */ Y("div", {
			className: "px-3 pb-3 text-[11px] font-mono text-code-raised",
			children: "nothing here"
		}) : /* @__PURE__ */ Y("div", {
			ref: f,
			role: "listbox",
			"data-ui-listbox": "lab-rail",
			"aria-label": t,
			onKeyDown: p,
			className: "flex-1 min-h-0 overflow-y-auto pb-1",
			children: d ? d.map((e) => /* @__PURE__ */ X("div", {
				role: "presentation",
				children: [e.heading, e.computers.map(m)]
			}, e.id)) : r.map(m)
		})]
	});
	function m(t) {
		let n = I(t), r = N[n], c = t.id === i;
		return /* @__PURE__ */ X("div", {
			role: "presentation",
			className: e("group relative flex items-stretch", c ? "bg-code-surface" : "hover:bg-code-surface/60"),
			children: [/* @__PURE__ */ X("button", {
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
					/* @__PURE__ */ Y(k, {
						size: "xs",
						color: r.color,
						pulse: r.pulse,
						className: "mt-[5px]",
						"aria-label": r.label
					}),
					/* @__PURE__ */ X("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ Y("span", {
							className: e("block text-[12px] font-mono truncate", c ? "text-code-text" : "text-code-subtle"),
							children: t.label
						}), l && /* @__PURE__ */ Y("span", {
							className: "block text-[10px] font-mono truncate",
							children: l(t)
						})]
					}),
					a.has(t.id) && /* @__PURE__ */ Y("span", {
						"aria-label": "open in a pane",
						title: "Open in a pane",
						className: "mt-[3px] text-[9px] font-mono text-code-blue shrink-0",
						children: "▣"
					})
				]
			}), u && /* @__PURE__ */ Y("button", {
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
function Fr(e, t) {
	if (!t) return 0;
	let n = e.toLowerCase(), r = t.toLowerCase(), i = 0, a = 0, o = -1;
	for (let e of r) {
		let t = n.indexOf(e, i);
		if (t < 0) return null;
		a += o >= 0 ? t - o - 1 : t, o = t, i = t + 1;
	}
	return a;
}
function Ir({ open: t, onClose: r, computers: i, panes: a, onJumpToPane: o, onRetarget: s, onOpenInSplit: c, projects: l = [], onSelectProject: u, chrome: d = "code" }) {
	let [f, p] = J(""), [m, h] = J(0), g = q(null), _ = q(null), v = K(() => new Map(i.map((e) => [e.id, e])), [i]), y = K(() => {
		let e = [];
		for (let t of a) {
			let n = v.get(t.computerId);
			if (!n) continue;
			let r = Fr(`${n.label} ${t.kindId}`, f);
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
			let r = Fr(`${e.label} ${e.sessionId}`, f);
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
			let t = Fr(e.name, f);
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
	if (G(() => {
		if (t) {
			p(""), h(0);
			let e = setTimeout(() => g.current?.focus(), 0);
			return () => clearTimeout(e);
		}
	}, [t]), G(() => {
		h((e) => Math.min(e, Math.max(0, y.length - 1)));
	}, [y.length]), G(() => {
		_.current?.querySelector("[data-highlighted=\"true\"]")?.scrollIntoView({ block: "nearest" });
	}, [m]), !t) return null;
	let b = (e, t) => {
		e && (e.kind === "project" ? u?.(e.project) : e.kind === "pane" ? o(e.pane.id) : t ? c(e.computer) : s(e.computer), r());
	};
	return /* @__PURE__ */ Y("div", {
		className: "absolute inset-0 z-20 flex items-start justify-center pt-[12vh] bg-code-bg/70",
		onClick: r,
		children: /* @__PURE__ */ X("div", {
			style: gr(d),
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-label": "Jump to a computer, pane or project",
			className: "w-[480px] max-w-[92vw] rounded-lg border border-code-border bg-code-panel overflow-hidden font-mono shadow-2xl",
			children: [/* @__PURE__ */ X("div", {
				className: "flex items-center gap-2 px-3 py-2 border-b border-code-border",
				children: [
					/* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						className: "text-code-green text-[12px]",
						children: "/"
					}),
					/* @__PURE__ */ Y("input", {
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
					/* @__PURE__ */ Y("span", {
						className: "text-[10px] text-code-raised shrink-0 hidden sm:inline",
						children: "⏎ jump · ⇧⏎ split"
					})
				]
			}), /* @__PURE__ */ Y("div", {
				ref: _,
				role: "listbox",
				"data-ui-listbox": "lab-chooser",
				"aria-label": "Results",
				className: "max-h-[46vh] overflow-y-auto",
				children: y.length === 0 ? /* @__PURE__ */ X("div", {
					className: "px-3 py-4 text-[11px] text-code-raised",
					children: [
						"nothing matches “",
						f,
						"”"
					]
				}) : y.map((t, r) => {
					let i = r === m;
					if (t.kind === "project") return /* @__PURE__ */ X("div", {
						role: "option",
						"aria-selected": i,
						"data-highlighted": i,
						onMouseEnter: () => h(r),
						onClick: () => b(t, !1),
						className: e("flex flex-col gap-0.5 px-3 py-1.5 cursor-pointer border-l-2", i ? "bg-code-surface border-code-mauve" : "bg-transparent border-transparent"),
						children: [/* @__PURE__ */ X("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ Y(n, {
								size: "xs",
								mono: !0,
								tone: "accent",
								className: "shrink-0",
								children: "project"
							}), /* @__PURE__ */ Y("span", {
								className: e("text-[12px] truncate", i ? "text-code-text" : "text-code-subtle"),
								children: t.project.name
							})]
						}), /* @__PURE__ */ Y(jr, {
							project: t.project,
							showMeter: !1,
							className: "pl-1"
						})]
					}, t.id);
					let a = I(t.computer), o = N[a];
					return /* @__PURE__ */ X("div", {
						role: "option",
						"aria-selected": i,
						"data-highlighted": i,
						onMouseEnter: () => h(r),
						onClick: (e) => b(t, e.shiftKey),
						className: e("flex items-center gap-2 px-3 py-1.5 cursor-pointer border-l-2", i ? "bg-code-surface border-code-blue" : "bg-transparent border-transparent"),
						children: [
							/* @__PURE__ */ Y(k, {
								size: "xs",
								color: o.color,
								pulse: o.pulse,
								"aria-label": o.label
							}),
							/* @__PURE__ */ Y("span", {
								className: e("text-[12px] truncate", i ? "text-code-text" : "text-code-subtle"),
								children: t.computer.label
							}),
							/* @__PURE__ */ Y("span", { className: "flex-1" }),
							t.kind === "pane" ? /* @__PURE__ */ X(n, {
								size: "xs",
								mono: !0,
								tone: "info",
								className: "shrink-0",
								children: ["on screen · ", t.pane.kindId]
							}) : /* @__PURE__ */ Y(n, {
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
function Lr({ node: t, activePaneId: n, zoomedPaneId: r = null, renderLeaf: i, onRatioChange: a, gutter: o = "tight", className: s }) {
	if (r) {
		let n = Rr(t, r);
		if (n) return /* @__PURE__ */ Y("div", {
			className: e("flex min-h-0 min-w-0", s),
			children: i(n)
		});
	}
	return /* @__PURE__ */ Y("div", {
		className: e("flex min-h-0 min-w-0", s),
		children: /* @__PURE__ */ Y(zr, {
			node: t,
			activePaneId: n,
			renderLeaf: i,
			onRatioChange: a,
			gutter: o
		})
	});
}
function Rr(e, t) {
	return e.kind === "leaf" ? e.id === t ? e : null : Rr(e.a, t) ?? Rr(e.b, t);
}
function zr({ node: t, activePaneId: n, renderLeaf: r, onRatioChange: i, gutter: a }) {
	let o = q(null), s = W((e) => {
		if (t.kind !== "split") return;
		let n = o.current;
		if (!n) return;
		e.preventDefault();
		let r = t.direction === "row", a = (e) => {
			let a = n.getBoundingClientRect(), o = r ? a.width : a.height;
			if (o <= 0) return;
			let s = r ? e.clientX - a.left : e.clientY - a.top;
			i(t.id, Math.min($t, Math.max(Qt, s / o)));
		}, s = () => {
			globalThis.removeEventListener("pointermove", a), globalThis.removeEventListener("pointerup", s), globalThis.removeEventListener("pointercancel", s);
		};
		globalThis.addEventListener("pointermove", a), globalThis.addEventListener("pointerup", s), globalThis.addEventListener("pointercancel", s);
	}, [t, i]), c = W((e) => {
		if (t.kind !== "split") return;
		let n = t.direction === "row", r = n ? "ArrowLeft" : "ArrowUp", a = n ? "ArrowRight" : "ArrowDown";
		if (e.key !== r && e.key !== a) return;
		e.preventDefault();
		let o = e.shiftKey ? .1 : .02;
		i(t.id, t.ratio + (e.key === a ? o : -o));
	}, [t, i]);
	if (t.kind === "leaf") return /* @__PURE__ */ Y("div", {
		className: "flex-1 min-w-0 min-h-0 flex",
		children: r(t)
	});
	let l = t.direction === "row", u = Math.round(t.ratio * 1e3) / 10;
	return /* @__PURE__ */ X("div", {
		ref: o,
		className: e("flex flex-1 min-w-0 min-h-0", l ? "flex-row" : "flex-col"),
		children: [
			/* @__PURE__ */ Y("div", {
				className: "flex min-w-0 min-h-0",
				style: {
					flexBasis: `${u}%`,
					flexGrow: 0,
					flexShrink: 0
				},
				children: /* @__PURE__ */ Y(zr, {
					node: t.a,
					activePaneId: n,
					renderLeaf: r,
					onRatioChange: i,
					gutter: a
				})
			}),
			/* @__PURE__ */ Y("div", {
				role: "separator",
				"aria-orientation": l ? "vertical" : "horizontal",
				"aria-label": `Resize ${l ? "columns" : "rows"}`,
				"aria-valuenow": u,
				"aria-valuemin": Qt * 100,
				"aria-valuemax": $t * 100,
				tabIndex: 0,
				onPointerDown: s,
				onKeyDown: c,
				className: e("shrink-0 bg-transparent hover:bg-code-blue/40 focus-visible:bg-code-blue/60 focus:outline-none transition-colors", l ? e(a === "roomy" ? "w-2" : "w-1", "cursor-col-resize my-0.5") : e(a === "roomy" ? "h-2" : "h-1", "cursor-row-resize mx-0.5"))
			}),
			/* @__PURE__ */ Y("div", {
				className: "flex flex-1 min-w-0 min-h-0",
				children: /* @__PURE__ */ Y(zr, {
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
function Br({ open: t, onClose: n, focusComputerId: r = null, variant: i = "overlay", chrome: a = "app", keymap: o = lr, leader: s = null, idleWindowMs: c = fe, appearance: l = "classic", title: u = "Computer Lab", headerActions: d, onInstruct: f, single: p = !1, view: m, onViewChange: h, emptyPanes: g, agentLog: _ = "steps", showUnknownFacts: v = !0, showPaneMode: y = !0, instructionAccessory: b, instructionText: x, onInstructionTextChange: S, instructionTarget: C = null, paneHeader: w = "full", terminalTone: ee = "theme", instructionBar: te = !0, panePulse: ne, onDecide: T, paneActions: re, onOpenOutput: E, className: D }) {
	let { client: O, computers: k, canManage: A, create: oe, models: se, notify: j, refresh: ce, paneKinds: M, projects: le } = wt(), ue = M[0]?.id ?? "agent", N = W((e) => Fn(M, e)?.id ?? ue, [M, ue]), P = l === "workspace", F = P ? m : void 0, L = Mn(F ? {
		view: F,
		onViewChange: h
	} : void 0), [pe, me] = J(null), [he, ge] = J(() => /* @__PURE__ */ new Set()), [_e, ve] = J("nudge"), [R, ye] = J("focused"), [be, xe] = J(!1), [Se, Ce] = J(!1), [we, Te] = J(""), Ee = x ?? we, De = W((e) => {
		Te(e), S?.(e);
	}, [S]), [Oe, Ae] = J(!1), [z, je] = J(!1), [Me, Ne] = J(!1), [Fe, Ie] = J(!1), [Le, Re] = J(!1), { zoomedPaneId: ze, toggleZoom: Be } = L, He = W(() => {
		for (let [e, { handle: t }] of Je.current) if (t.prompt) {
			ze && ze !== e ? (Be(), requestAnimationFrame(() => Je.current.get(e)?.handle.prompt?.())) : t.prompt();
			return;
		}
		Re(!0), Ye.current && Ye.current.focus();
	}, [ze, Be]), [Ue, We] = J({}), [Ge, Ke] = J({}), qe = P && !te;
	G(() => {
		qe && Le && Ye.current?.focus();
	}, [qe, Le]), G(() => {
		if (!t || !qe) return;
		let e = (e) => {
			e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || (e.target instanceof Element ? e.target : null)?.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"], .xterm") || (e.preventDefault(), He());
		};
		return globalThis.addEventListener("keydown", e), () => globalThis.removeEventListener("keydown", e);
	}, [
		t,
		qe,
		He
	]);
	let Je = q(/* @__PURE__ */ new Map()), Ye = q(null), Xe = q(null), Ze = q(null), $e = q(!1), B = K(() => new Map(k.map((e) => [e.id, e])), [k]), V = L.panes.find((e) => e.id === L.activePaneId) ?? L.panes[0] ?? null, et = K(() => new Map((F?.panes ?? []).map((e) => [e.id, e])), [F]), tt = W((e) => {
		let t = B.get(e.computerId) ?? null, n = et.get(e.id)?.subject;
		return n ? {
			id: t?.id ?? e.id,
			sessionId: t?.sessionId ?? "",
			createdAt: n.startedAt ?? t?.createdAt ?? "",
			kind: t ? t.kind ?? "microvm" : "local",
			label: n.name,
			status: n.state ? Ve[n.state] : t ? I(t) : "idle",
			...n.model ? { activeModel: n.model } : {},
			...n.costUsd == null ? {} : { spendUsd: n.costUsd },
			...n.task ? { currentTask: n.task } : {}
		} : t;
	}, [B, et]), nt = V ? tt(V) : null, rt = V ? B.get(V.computerId) ?? null : null, it = (e) => {
		if (et.get(e.id)?.preview) return wr;
		let t = tt(e), n = F && !e.kindId ? Fn(M, t) : Nn(M, e.kindId);
		return n && t && n.appliesTo && !n.appliesTo(t) ? Fn(M, t) : n;
	}, at = Ln(M, L.panes.filter((e) => !et.get(e.id)?.preview).map((e) => F ? it(e)?.id ?? e.kindId : e.kindId), "shell"), ot = L.windows.length > 0, st = r && B.has(r) ? r : null, ct = st ?? k[0]?.id ?? null, lt = N(ct ? B.get(ct) : null);
	G(() => {
		!t || F || ot || !ct || L.ensureSeeded(ct, lt);
	}, [
		t,
		F,
		ot,
		ct,
		lt,
		L.ensureSeeded
	]);
	let ut = q(null), { focusPane: dt, setPaneComputer: ft, panes: pt, activePaneId: mt } = L;
	G(() => {
		if (!t || F || !st || ut.current === st) return;
		let e = pt.find((e) => e.computerId === st);
		if (e) dt(e.id);
		else if (mt) ft(mt, st);
		else return;
		ut.current = st;
	}, [
		t,
		F,
		st,
		pt,
		mt,
		dt,
		ft
	]), G(() => {
		t || (ut.current = null);
	}, [t]);
	let ht = L.reconcile, gt = K(() => k.map((e) => e.id), [k]);
	G(() => {
		!t || gt.length === 0 || ht(gt);
	}, [
		t,
		gt,
		ht
	]);
	let _t = W((e, t) => {
		let n = L.panes.find((t) => t.id === e);
		L.setPaneComputer(e, t.id);
		let r = n ? Nn(M, n.kindId) : null;
		r?.appliesTo && !r.appliesTo(t) && L.setPaneKind(e, N(t));
	}, [
		L,
		M,
		N
	]), vt = W((e) => {
		let t = V ? Nn(M, V.kindId) : null;
		return t && e && (!t.appliesTo || t.appliesTo(e)) ? t.id : N(e);
	}, [
		V,
		M,
		N
	]), yt = W((e, t, n) => {
		n ? Je.current.set(e, {
			handle: n,
			kind: t
		}) : Je.current.delete(e);
	}, []), bt = Se ? L.panes : V ? [V] : [], xt = W((e, t) => {
		let n = 0;
		for (let r of t) {
			let t = Je.current.get(r.id);
			t?.handle.send && t.handle.send(`${e}${t.kind.inputSuffix ?? ""}`) && (n += 1);
		}
		return n;
	}, []), St = W(() => {
		let e = Ee.trim();
		if (!e || bt.length === 0) return;
		let t = xt(e, bt);
		if (t === 0) {
			j({
				tone: "error",
				title: "Nothing received that",
				detail: "No pane was ready to accept input."
			});
			return;
		}
		De(""), t < bt.length && j({
			tone: "info",
			title: `Sent to ${t} of ${bt.length} panes`,
			detail: "The rest were not connected."
		});
	}, [
		Ee,
		De,
		bt,
		j,
		xt
	]), H = K(() => R === "all" ? k : R === "selected" ? k.filter((e) => he.has(e.id)) : C ? [] : rt ? [rt] : [], [
		R,
		k,
		he,
		rt,
		C
	]), Ct = K(() => {
		if (R === "focused") return V ? [V] : [];
		let e = new Set(H.map((e) => e.id));
		return L.panes.filter((t) => e.has(t.computerId));
	}, [
		R,
		V,
		H,
		L.panes
	]), Tt = W((e, t) => Qe(O, e, t), [O]), Et = W((e, t, n) => {
		if (!f) return Tt(e, t);
		let r = n ? et.get(n) : void 0, i = r ? B.get(r.computerId ?? "") : void 0;
		return f({
			text: e,
			computers: r ? i ? [i] : [] : [...t],
			scope: "focused",
			...r ? { pane: r } : {}
		});
	}, [
		f,
		Tt,
		et,
		B
	]), Dt = R === "focused" && V ? et.get(V.id) : void 0, Ot = R === "focused" ? C?.label ?? Dt?.subject?.name ?? null : null, kt = _e === "type" && !(R === "focused" && C), jt = W(async () => {
		let e = Ee.trim();
		if (!(!e || be)) {
			if (kt) {
				if (Ct.length === 0) {
					j({
						tone: "info",
						title: "No open pane to type into",
						detail: "Open a pane on one of these computers first."
					});
					return;
				}
				let t = xt(e, Ct);
				if (t === 0) {
					j({
						tone: "error",
						title: "Nothing received that",
						detail: "No pane was ready to accept input."
					});
					return;
				}
				De(""), t < Ct.length && j({
					tone: "info",
					title: `Typed into ${t} of ${Ct.length} panes`,
					detail: "The rest do not take input."
				});
				return;
			}
			if (H.length !== 0 || Ot != null) {
				xe(!0);
				try {
					let t = f ? await f({
						text: e,
						computers: H,
						scope: R,
						...R === "focused" && C ? { target: C } : Dt ? { pane: Dt } : {}
					}) : await Tt(e, H), n = t?.delivered ?? (Ot == null ? H.length : 1);
					if (n > 0 && (De(""), Re(!1)), t?.announced) return;
					j({
						tone: n > 0 ? "success" : "error",
						title: Ot == null ? n > 0 ? `Sent to ${n} of ${H.length} ${H.length === 1 ? "computer" : "computers"}` : "No computer took that" : n > 0 ? `Sent to ${Ot}` : `${Ot} did not take that`,
						...t?.detail ? { detail: t.detail } : {}
					});
				} catch (e) {
					j({
						tone: "error",
						title: "Instruction not sent",
						detail: e instanceof Error ? e.message : void 0
					});
				} finally {
					xe(!1);
				}
			}
		}
	}, [
		Ee,
		De,
		be,
		kt,
		Ct,
		H,
		R,
		f,
		Tt,
		xt,
		j,
		Ot,
		C,
		Dt
	]), Nt = q(ce);
	Nt.current = ce;
	let Pt = W(() => void Nt.current(), []), Ft = W((e) => {
		let t = V?.computerId ?? k[0]?.id;
		t && L.split(e, t, V?.kindId ?? N(B.get(t)));
	}, [
		V,
		k,
		L,
		N,
		B
	]), It = W((e, t, n) => {
		if (!n || n.id === t) return;
		let r = Nn(M, t);
		if (n.quota === "shell" && r?.quota !== "shell" && at >= 8) {
			j({
				tone: "error",
				title: "No shell slots left",
				detail: "8 open terminals is the limit here. Close one, or use a pane kind that costs nothing."
			});
			return;
		}
		L.setPaneKind(e, n.id);
	}, [
		L,
		M,
		at,
		j
	]), Lt = W(() => {
		V && It(V.id, V.kindId, In(M, V.kindId, B.get(V.computerId)));
	}, [
		V,
		M,
		It,
		B
	]), Rt = W((e) => {
		oe(e ? { projectId: e } : void 0).then((e) => {
			L.newWindow(e.id, N(e)), j({
				tone: "success",
				title: `${e.label} ready`,
				detail: "microVM session live · workspace persists"
			});
		}).catch((e) => {
			j({
				tone: "error",
				title: "Provisioning failed",
				detail: e instanceof Error ? e.message : void 0
			});
		});
	}, [
		oe,
		L,
		j,
		N
	]);
	G(() => {
		if (!t || !L.activePaneId || Me || z || F && !$e.current) return;
		$e.current = !1;
		let e = L.activePaneId, n = requestAnimationFrame(() => Je.current.get(e)?.handle.focus?.());
		return () => cancelAnimationFrame(n);
	}, [
		t,
		L.activePaneId,
		L.zoomedPaneId,
		Me,
		z
	]);
	let zt = W((e) => {
		$e.current = !0;
		let t = {
			"focus-left": "left",
			"focus-right": "right",
			"focus-up": "up",
			"focus-down": "down"
		}[e];
		if (t) {
			L.move(t);
			return;
		}
		switch (e) {
			case "split-right":
				Ft("row");
				return;
			case "split-down":
				Ft("column");
				return;
			case "close-pane":
				L.closeActivePane();
				return;
			case "zoom-pane":
				L.toggleZoom();
				return;
			case "next-kind":
				Lt();
				return;
			case "jump":
				Ne(!0);
				return;
			case "focus-composer":
				He();
				return;
			case "leave-pane":
				He();
				return;
			case "focus-rail": {
				let e = Xe.current;
				if (!e) return;
				let t = (t) => e.querySelector(`[role="listbox"][aria-label="${t}"] [data-rail-row][tabindex="0"]`) ?? e.querySelector(`[role="listbox"][aria-label="${t}"] [data-rail-row]`), n = document.activeElement, r = (t) => !!n && !!e.querySelector(`[role="listbox"][aria-label="${t}"]`)?.contains(n);
				if (r("computers")) {
					let e = t("agents");
					e ? e.focus() : V && Je.current.get(V.id)?.handle.focus?.();
					return;
				}
				if (r("agents")) {
					V && Je.current.get(V.id)?.handle.focus?.();
					return;
				}
				(t("computers") ?? t("agents"))?.focus();
				return;
			}
			case "toggle-broadcast":
				P ? p || ye((e) => e === "all" ? "focused" : "all") : Ce((e) => !e);
				return;
			case "help":
				je((e) => !e);
				return;
			case "exit":
				if (Xe.current?.contains(document.activeElement)) {
					V && Je.current.get(V.id)?.handle.focus?.();
					return;
				}
				i === "overlay" && n();
				return;
		}
	}, [
		L,
		Ft,
		Lt,
		n,
		i,
		V,
		P,
		He
	]);
	if (G(() => {
		if (!t) return;
		let e = (e) => {
			if (Fe) {
				e.preventDefault(), e.stopPropagation(), Ie(!1);
				let t = dr(o, e);
				t && zt(t);
				return;
			}
			if (ur(s, e)) {
				e.preventDefault(), e.stopPropagation(), Ie(!0);
				return;
			}
			let t = fr(o, e);
			if (t) {
				if (t === "exit") {
					let t = e.target;
					if (t?.closest?.(".xterm") || t?.closest?.("[data-takes-escape]")) return;
					if (t && t === Ye.current) {
						Ye.current.blur(), Re(!1), e.preventDefault();
						return;
					}
					if (Me || z) {
						Ne(!1), je(!1), e.preventDefault();
						return;
					}
				}
				e.preventDefault(), e.stopPropagation(), zt(t);
			}
		};
		return globalThis.addEventListener("keydown", e, !0), () => globalThis.removeEventListener("keydown", e, !0);
	}, [
		t,
		o,
		s,
		Fe,
		zt,
		Me,
		z
	]), G(() => {
		if (!Fe) return;
		let e = setTimeout(() => Ie(!1), s?.timeoutMs ?? 3e3);
		return () => clearTimeout(e);
	}, [Fe, s?.timeoutMs]), !t) return null;
	let U = (e) => mr(o, e), Bt = gr(a), Vt = a === "app", Ht = i === "inline", Ut = kt ? `Type into ${Ct.length} ${Ct.length === 1 ? "pane" : "panes"} — ⏎ to send` : R === "focused" ? `Instruction for ${Ot ?? nt?.label ?? "the focused computer"} — ⏎ to send` : `Instruction for ${H.length} ${H.length === 1 ? "computer" : "computers"} — ⏎ to send`, Wt = /* @__PURE__ */ Y("textarea", {
		"data-ui-part": "",
		ref: Ye,
		rows: 1,
		value: Ee,
		onChange: (e) => De(e.target.value),
		onKeyDown: (e) => {
			e.key === "Enter" && !e.shiftKey && (e.preventDefault(), P ? jt() : St()), e.key === "Escape" && (e.currentTarget.blur(), Re(!1));
		},
		placeholder: P ? Ut : Se ? `instruction for all ${bt.length} panes — ⏎ to send` : `instruction for ${nt?.label ?? "the focused pane"} — ⏎ to send`,
		"aria-label": P ? "Instruction" : "Broadcast instruction",
		disabled: P && be,
		className: e("flex-1 min-w-0 resize-none bg-transparent border-none outline-none text-[12px] leading-6", P ? "font-[inherit] text-text-primary caret-primary placeholder:text-text-tertiary disabled:opacity-60" : "text-code-text caret-code-blue placeholder:text-code-raised")
	});
	if (P) {
		let t = Mt(k), r = [...F ? [] : [{
			label: "Windows",
			items: [...L.windows.map((e, t) => ({
				label: e.name ?? `Window ${t + 1}`,
				active: e.id === L.activeWindow?.id,
				onSelect: () => L.selectWindow(e.id)
			})), {
				label: "New window",
				disabled: !V,
				onSelect: () => {
					V && L.newWindow(V.computerId, N(B.get(V.computerId)));
				}
			}]
		}], { items: [
			...F && L.panes.length > 1 ? [{
				label: "Arrange as a grid",
				onSelect: () => L.arrange("grid")
			}, {
				label: "Arrange with the first pane large",
				onSelect: () => L.arrange("lead")
			}] : [],
			...p ? [] : [{
				label: "Jump to a computer…",
				trailing: U("jump") ?? void 0,
				onSelect: () => Ne(!0)
			}],
			{
				label: "Arrange side by side",
				onSelect: () => L.arrange("columns")
			},
			{
				label: "Keyboard shortcuts",
				trailing: U("help") ?? void 0,
				onSelect: () => je(!0)
			}
		] }], c = {
			focused: "Focused pane",
			selected: "Selected",
			all: "All computers"
		}, l = {
			focused: +!!nt,
			selected: he.size,
			all: k.length
		}, m = kt ? Ct.length : Ot == null ? H.length : 1, h = new Set(H.map((e) => e.id)), x = w === "compact", S = ee === "graphite", te = L.panes.some((e) => et.get(e.id)?.prompt && it(e)?.id === "agent"), O = (e) => {
			let t = tt(e), n = it(e), r = e.id === L.activePaneId && !(R === "focused" && C), i = et.get(e.id);
			if (!t || !n) return /* @__PURE__ */ Y("div", {
				className: "flex-1 flex items-center justify-center rounded-lg border border-border bg-surface text-[12px] text-text-tertiary",
				children: t ? "No pane kind is registered." : "This computer is gone."
			});
			let a = i?.preview, o = a ? bn(a, Ue[e.id]) : null, s = (t) => {
				We((n) => ({
					...n,
					[e.id]: t
				})), a?.onOutputChange?.(t);
			};
			return /* @__PURE__ */ Y(sr, {
				computer: o ? {
					...t,
					label: o.title
				} : t,
				kind: n,
				kinds: Pn(M, t),
				onSwitchKind: (t) => {
					L.activePaneId !== e.id && L.focusPane(e.id), It(e.id, n.id, t);
				},
				active: r,
				zoomed: L.zoomedPaneId === e.id,
				broadcasting: R !== "focused" && h.has(t.id),
				models: se,
				onFocus: () => {
					r || L.focusPane(e.id);
				},
				onClose: () => {
					L.activePaneId !== e.id && L.focusPane(e.id), L.closeActivePane();
				},
				onToggleZoom: () => {
					L.activePaneId !== e.id && L.focusPane(e.id), L.toggleZoom();
				},
				moreSections: [{ items: [
					{
						label: "Split right",
						onSelect: () => L.split("row", e.computerId, n.id)
					},
					{
						label: "Split down",
						onSelect: () => L.split("column", e.computerId, n.id)
					},
					...F ? [] : [{
						label: "Open in a new window",
						onSelect: () => L.newWindow(e.computerId, n.id)
					}]
				] }],
				state: i?.subject?.state,
				stuck: ne?.[e.id]?.kind === "stuck" && !i?.subject?.waiting,
				context: i?.context,
				actions: i && !a && re?.(i),
				outputs: i?.outputs?.length ? /* @__PURE__ */ Y(Pe, {
					tone: "code",
					outputs: i.outputs,
					name: t.label,
					onOpen: E && ((e) => E(i, e))
				}) : void 0,
				preview: a && {
					kind: a.kind,
					output: o,
					outputs: At(a.outputs, a.kind),
					onPick: s,
					onReload: () => Ke((t) => ({
						...t,
						[e.id]: (t[e.id] ?? 0) + 1
					}))
				},
				startedAt: i?.subject?.startedAt,
				endedAt: i?.subject?.endedAt,
				showUnknown: v,
				mode: y || n.quota ? void 0 : null,
				compact: x,
				graphite: S,
				number: i?.number,
				overlay: i?.overlay === void 0 ? n.quota || i?.prompt || !t.activeModel ? null : de(t.activeModel).replace(/^claude-/, "") : i.overlay,
				pulse: ne?.[e.id],
				waiting: i?.subject?.waiting && (i.subject.waiting.kind === "approval" || qe) ? i.subject.waiting : null,
				onDecide: i && T ? async (e) => {
					try {
						await T(i, e);
					} catch (t) {
						j({
							tone: "error",
							title: e === "approve" ? "Not approved" : "Not rejected",
							detail: t instanceof Error ? t.message : void 0
						});
					}
				} : void 0,
				children: a ? /* @__PURE__ */ Y(Cr, {
					preview: a,
					output: o,
					reloads: Ge[e.id] ?? 0,
					onPick: s
				}) : /* @__PURE__ */ Y(Wr, {
					kind: n,
					paneId: e.id,
					computer: t,
					active: r,
					onRegisterPane: yt,
					onSettled: Pt,
					events: i?.events,
					subject: i?.subject,
					log: _,
					colored: S,
					bare: x,
					reply: !qe,
					prompt: !!i?.prompt,
					held: !!F
				})
			}, e.id);
		};
		return /* @__PURE__ */ Y(ke.Provider, {
			value: Et,
			children: /* @__PURE__ */ X("div", {
				ref: Ze,
				...i === "overlay" ? {
					role: "dialog",
					"aria-modal": !0
				} : { role: "region" },
				"aria-label": "Computer Lab",
				"data-appearance": "workspace",
				"data-lab-chrome": a,
				...p ? { "data-single": "" } : {},
				style: Bt,
				className: e("flex flex-col bg-surface text-text-primary", i === "overlay" ? "fixed inset-0 z-[150]" : "relative h-full min-h-0 w-full rounded-lg border border-border overflow-hidden", D),
				children: [
					!p && /* @__PURE__ */ Y(qn, {
						title: u,
						summary: t,
						statusFilter: pe,
						onStatusFilter: me,
						canCreate: A,
						onCreate: () => Rt(),
						onKeys: () => je((e) => !e),
						keysOpen: z,
						keysChord: U("help"),
						actions: /* @__PURE__ */ X(Zt, { children: [d, i === "overlay" && /* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: n,
							title: `Leave the lab${U("exit") ? ` · ${U("exit")}` : ""}`,
							className: "text-[12px] text-text-tertiary bg-transparent border-none cursor-pointer hover:text-danger",
							children: "✕"
						})] }),
						leaderLabel: Fe && s ? s.label : null
					}),
					/* @__PURE__ */ X("div", {
						className: "flex flex-1 min-h-0",
						children: [!p && /* @__PURE__ */ Y("div", {
							ref: Xe,
							className: "contents",
							children: /* @__PURE__ */ Y(Vn, {
								className: "w-[224px] xl:w-[300px] shrink-0",
								computers: k,
								activeComputerId: nt?.id ?? null,
								openComputerIds: L.openComputerIds,
								selectedIds: he,
								statusFilter: pe,
								onStatusFilterChange: me,
								onCreate: A ? () => Rt() : void 0,
								onSelect: (e, { toggle: t }) => {
									if (t) {
										ge((t) => {
											let n = new Set(t);
											return n.has(e.id) ? n.delete(e.id) : n.add(e.id), n;
										});
										return;
									}
									let n = L.panes.find((t) => t.computerId === e.id);
									if (n) {
										L.focusPane(n.id);
										return;
									}
									V && _t(V.id, e);
								},
								onOpenInPane: (e) => L.split("row", e.id, vt(e))
							})
						}), /* @__PURE__ */ X("div", {
							className: "flex flex-col flex-1 min-w-0 min-h-0 bg-surface-inset",
							children: [
								/* @__PURE__ */ Y(Yn, {
									panes: L.panes.map((e) => ({
										id: e.id,
										number: x ? et.get(e.id)?.number ?? null : null,
										label: tt(e)?.label ?? "gone",
										kind: it(e)?.title ?? it(e)?.label ?? e.kindId,
										active: e.id === L.activePaneId
									})),
									onFocusPane: L.focusPane,
									onAddPane: () => {
										F && V ? L.newWindow(V.computerId, V.kindId) : Ft(L.panes.length % 2 == 1 ? "row" : "column");
									},
									canAddPane: !!V,
									shellsOpen: at,
									maxShells: 8,
									onArrange: L.arrange,
									zoomed: !!L.zoomedPaneId,
									onToggleZoom: L.toggleZoom,
									moreSections: r,
									...qe && te ? { quiet: !0 } : qe ? { field: {
										open: Le,
										onToggle: () => Re((e) => !e),
										content: /* @__PURE__ */ X(Zt, { children: [Wt, b] })
									} } : {}
								}),
								/* @__PURE__ */ Y("div", {
									className: "flex-1 min-h-0 flex px-2 pb-2",
									children: L.activeWindow && V ? F ? /* @__PURE__ */ Y(kr, {
										className: "flex-1 h-full",
										node: L.activeWindow.root,
										expandedPaneId: L.zoomedPaneId,
										rows: En(F.arrangement ?? "grid", L.panes.length, F),
										dense: F.arrangement === "lead",
										pinnedPaneId: F.arrangement === "lead" ? F.panes[0]?.id ?? null : null,
										onRatioChange: L.resize,
										renderLeaf: O
									}) : /* @__PURE__ */ Y(Lr, {
										className: "flex-1 h-full",
										gutter: "roomy",
										node: L.activeWindow.root,
										activePaneId: L.activePaneId,
										zoomedPaneId: L.zoomedPaneId,
										onRatioChange: L.resize,
										renderLeaf: O
									}) : F && g != null ? g : /* @__PURE__ */ X("div", {
										className: "flex-1 flex flex-col items-center justify-center gap-3 text-center rounded-lg border border-dashed border-border",
										children: [/* @__PURE__ */ Y("div", {
											className: "text-[14px] font-semibold text-text-primary",
											children: F ? "No pane open" : "No computers in the lab"
										}), /* @__PURE__ */ Y("div", {
											className: "text-[12px] text-text-secondary max-w-sm",
											children: F ? "What you open appears here." : A ? "Start a computer and it opens here in a pane." : "Nothing in the fleet is shared with you yet."
										})]
									})
								}),
								!qe && /* @__PURE__ */ X("div", {
									"data-testid": "lab-instruction-bar",
									className: "shrink-0 border-t border-border bg-surface px-2 pt-1.5 pb-1",
									children: [/* @__PURE__ */ X("div", {
										className: "flex items-center gap-1.5 rounded-lg border border-border bg-surface px-1.5 py-1 focus-within:border-primary",
										children: [
											/* @__PURE__ */ Y(ie, {
												trigger: /* @__PURE__ */ X("span", {
													className: "text-[12px] font-semibold",
													children: [_e === "nudge" ? "Nudge" : "Type", " ▾"]
												}),
												triggerLabel: "Instruction mode",
												triggerVariant: "link",
												triggerTestId: "lab-instruct-mode",
												sections: [{ items: [{
													label: "Nudge",
													description: "An instruction for each computer's agent",
													active: _e === "nudge",
													disabled: !A && !f,
													disabledReason: "Needs permission to run work on these computers",
													onSelect: () => ve("nudge")
												}, {
													label: "Type",
													description: "Keystrokes into the panes open on them",
													active: _e === "type",
													onSelect: () => ve("type")
												}] }]
											}),
											!p && /* @__PURE__ */ X(Zt, { children: [/* @__PURE__ */ Y("span", {
												"aria-hidden": "true",
												className: "h-4 w-px bg-border"
											}), /* @__PURE__ */ Y(ie, {
												trigger: /* @__PURE__ */ X("span", {
													className: "text-[12px] tabular-nums",
													children: [
														c[R],
														" · ",
														l[R],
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
														active: R === e,
														...e === "selected" && he.size === 0 ? {
															disabled: !0,
															disabledReason: "⌘-click computers in the rail to select them"
														} : {},
														onSelect: () => ye(e)
													}))
												}]
											})] }),
											/* @__PURE__ */ Y("span", {
												"aria-hidden": "true",
												className: "font-mono text-[12px] text-text-tertiary pl-1",
												children: ">"
											}),
											Wt,
											b,
											/* @__PURE__ */ Y("button", {
												"data-ui-part": "",
												type: "button",
												onClick: () => void jt(),
												disabled: !Ee.trim() || m === 0 || be,
												"aria-label": "Send instruction",
												title: "Send · ⏎",
												className: "shrink-0 h-6.5 px-2 rounded-md border-none bg-primary text-on-primary text-[12px] cursor-pointer hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed",
												children: "⏎"
											})
										]
									}), /* @__PURE__ */ X("div", {
										"data-testid": "lab-instruction-caption",
										className: "px-1 pt-0.5 text-xs text-text-tertiary tabular-nums",
										children: [
											kt ? "Shell input" : "Agent instruction",
											" · ",
											m,
											" ",
											m === 1 ? "target" : "targets",
											be && " · sending…"
										]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ Y(Ir, {
						open: Me,
						onClose: () => Ne(!1),
						chrome: a,
						computers: k,
						panes: L.panes,
						onJumpToPane: L.focusPane,
						onRetarget: (e) => {
							V && _t(V.id, e);
						},
						onOpenInSplit: (e) => L.split("row", e.id, vt(e)),
						projects: le,
						onSelectProject: (e) => {
							let t = e.computers[0];
							if (t) {
								V && _t(V.id, t);
								return;
							}
							A && Rt(e.id);
						}
					}),
					z && /* @__PURE__ */ Y(Gr, {
						keymap: o,
						leader: s,
						chrome: a,
						onClose: () => je(!1)
					})
				]
			})
		});
	}
	return /* @__PURE__ */ Y(ke.Provider, {
		value: Et,
		children: /* @__PURE__ */ X("div", {
			ref: Ze,
			...i === "overlay" ? {
				role: "dialog",
				"aria-modal": !0
			} : { role: "region" },
			"aria-label": "Computer Lab",
			"data-lab-chrome": a,
			style: Bt,
			className: e("flex flex-col", Vt ? "bg-surface text-text-primary" : "bg-code-bg text-code-text", i === "overlay" ? "fixed inset-0 z-[150]" : e("relative h-full min-h-0 w-full", Vt && "rounded-lg border border-border overflow-hidden"), D),
			children: [
				/* @__PURE__ */ X("div", {
					className: e("flex items-center gap-3 px-3 shrink-0 border-b border-code-border bg-code-panel", Ht ? "h-9" : "h-10"),
					children: [
						/* @__PURE__ */ Y("span", {
							className: "text-[11px] font-mono font-semibold tracking-wide text-code-mauve select-none",
							children: "LAB"
						}),
						/* @__PURE__ */ X("span", {
							"data-testid": "lab-summary",
							className: "text-[10px] font-mono text-code-muted tabular-nums",
							children: [
								k.length,
								" ",
								k.length === 1 ? "computer" : "computers",
								" · ",
								L.panes.length,
								" ",
								L.panes.length === 1 ? "pane" : "panes"
							]
						}),
						/* @__PURE__ */ X("div", {
							className: "flex items-center gap-1 ml-2",
							children: [L.windows.map((t, n) => {
								let r = t.id === L.activeWindow?.id;
								return /* @__PURE__ */ Y("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => L.selectWindow(t.id),
									title: `Window ${n + 1}`,
									"aria-current": r ? "true" : void 0,
									className: e("px-2 py-0.5 rounded-sm text-[11px] font-mono cursor-pointer border-none transition-colors", r ? "bg-code-blue text-code-bg font-semibold" : "bg-code-surface text-code-muted hover:text-code-text"),
									children: t.name ?? n + 1
								}, t.id);
							}), /* @__PURE__ */ Y("button", {
								"data-ui-part": "",
								type: "button",
								onClick: () => V && L.newWindow(V.computerId, N(B.get(V.computerId))),
								disabled: !V,
								title: "New window",
								"aria-label": "New window",
								className: "px-1.5 py-0.5 text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text disabled:opacity-40 disabled:cursor-not-allowed",
								children: "+"
							})]
						}),
						/* @__PURE__ */ Y("span", { className: "flex-1" }),
						/* @__PURE__ */ Y(ae, {
							label: "shells",
							value: at / 8,
							segments: 8,
							showPercent: !1,
							note: `${at} of 8 open`,
							warnAbove: .74,
							tone: Vt ? "surface" : "code",
							className: "hidden md:flex"
						}),
						Fe && s && /* @__PURE__ */ X("span", {
							"data-testid": "leader-armed",
							className: "px-2 py-0.5 rounded-sm text-[10px] font-mono font-semibold bg-code-peach text-code-bg animate-pulse",
							children: [s.label, " …"]
						}),
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => je((e) => !e),
							"aria-pressed": z,
							title: `Shortcuts${U("help") ? ` · ${U("help")}` : ""}`,
							className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text",
							children: "?"
						}),
						i === "overlay" && /* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: n,
							title: `Leave the lab${U("exit") ? ` · ${U("exit")}` : ""}`,
							className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-red",
							children: "✕"
						})
					]
				}),
				/* @__PURE__ */ X("div", {
					className: "flex flex-1 min-h-0",
					children: [/* @__PURE__ */ Y("div", {
						ref: Xe,
						className: "contents",
						children: /* @__PURE__ */ Y(Nr, {
							className: "w-[210px] shrink-0",
							computers: k,
							activeComputerId: nt?.id ?? null,
							openComputerIds: L.openComputerIds,
							showAllActivity: Oe,
							onToggleShowAll: () => Ae((e) => !e),
							canManage: A,
							models: se,
							onCreate: () => Rt(),
							onOpenMenu: () => je((e) => !e),
							onSelect: (e) => {
								V && _t(V.id, e);
							},
							onOpenInPane: (e) => L.split("row", e.id, vt(e)),
							onWatch: (e) => {
								let t = M.find((e) => e.id === "tail");
								if (!t) {
									V && _t(V.id, e);
									return;
								}
								let n = L.panes.find((n) => n.computerId === e.id && n.kindId === t.id);
								if (n) {
									L.focusPane(n.id);
									return;
								}
								L.split("row", e.id, t.id);
							}
						})
					}), /* @__PURE__ */ Y("div", {
						className: e("flex-1 min-w-0 min-h-0", Ht ? "p-1.5" : "p-2", Vt ? "bg-surface" : "bg-code-bg"),
						children: L.activeWindow && V ? /* @__PURE__ */ Y(Lr, {
							className: "flex-1 h-full",
							node: L.activeWindow.root,
							activePaneId: L.activePaneId,
							zoomedPaneId: L.zoomedPaneId,
							onRatioChange: L.resize,
							renderLeaf: (e) => {
								let t = B.get(e.computerId), n = e.id === L.activePaneId;
								return /* @__PURE__ */ Y(Vr, {
									pane: e,
									computer: t ?? null,
									active: n,
									broadcasting: Se,
									idleWindowMs: c,
									zoomed: L.zoomedPaneId === e.id,
									onFocus: () => L.focusPane(e.id),
									onClose: () => {
										L.focusPane(e.id), L.closeActivePane();
									},
									kinds: M,
									onToggleKind: () => {
										L.focusPane(e.id), It(e.id, e.kindId, In(M, e.kindId, t));
									},
									onRegisterPane: yt,
									onSettled: () => void ce()
								}, e.id);
							}
						}) : /* @__PURE__ */ X("div", {
							className: "h-full flex flex-col items-center justify-center gap-3 text-center",
							children: [
								/* @__PURE__ */ Y("div", {
									className: "text-[13px] font-mono text-code-subtle",
									children: "No computers to lab"
								}),
								/* @__PURE__ */ Y("div", {
									className: "text-[11px] font-mono text-code-muted max-w-sm",
									children: "Computer Lab multiplexes a fleet. Provision at least one computer and it will open in a pane."
								}),
								A && /* @__PURE__ */ Y("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => Rt(),
									className: "text-[11px] font-mono rounded px-3 py-1 cursor-pointer border border-code-green/60 bg-code-green/15 text-code-green hover:bg-code-green/30",
									children: "+ new computer"
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ X("div", {
					className: e("flex items-center gap-2 px-3 shrink-0 border-t font-mono transition-colors", Ht ? "py-1" : "py-1.5", Se ? "border-code-peach bg-code-peach/10" : "border-code-border bg-code-panel focus-within:border-code-blue"),
					children: [
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => Ce((e) => !e),
							"aria-pressed": Se,
							title: `Send the prompt to every pane${U("toggle-broadcast") ? ` · ${U("toggle-broadcast")}` : ""}`,
							className: e("text-[10px] px-1.5 py-0.5 rounded-sm cursor-pointer border transition-colors shrink-0", Se ? "border-code-peach bg-code-peach/25 text-code-peach font-semibold" : "border-code-border text-code-muted bg-transparent hover:text-code-text"),
							children: Se ? "▶▶ all panes" : "▶ focused pane"
						}),
						/* @__PURE__ */ X("span", {
							className: "text-[10px] text-code-muted tabular-nums shrink-0 hidden sm:inline",
							children: [
								bt.length,
								" ",
								bt.length === 1 ? "target" : "targets"
							]
						}),
						Wt,
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: St,
							disabled: !Ee.trim() || bt.length === 0,
							className: e("shrink-0 text-[11px] px-2 py-0.5 rounded-sm border cursor-pointer transition-colors", "border-code-green/60 bg-code-green/15 text-code-green hover:bg-code-green/30", "disabled:border-code-border disabled:bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"),
							children: "send"
						})
					]
				}),
				/* @__PURE__ */ Y(Ir, {
					open: Me,
					onClose: () => Ne(!1),
					chrome: a,
					computers: k,
					panes: L.panes,
					onJumpToPane: L.focusPane,
					onRetarget: (e) => {
						V && _t(V.id, e);
					},
					onOpenInSplit: (e) => L.split("row", e.id, vt(e)),
					projects: le,
					onSelectProject: (e) => {
						let t = e.computers[0];
						if (t) {
							V && _t(V.id, t);
							return;
						}
						if (!A) {
							j({
								tone: "info",
								title: `${e.name} has no computers`,
								detail: "You do not have permission to start one."
							});
							return;
						}
						Rt(e.id);
					}
				}),
				z && /* @__PURE__ */ Y(Gr, {
					keymap: o,
					leader: s,
					chrome: a,
					onClose: () => je(!1)
				})
			]
		})
	});
}
function Vr({ pane: e, computer: t, active: n, broadcasting: r, zoomed: i, idleWindowMs: a, kinds: o, onFocus: s, onClose: c, onToggleKind: l, onRegisterPane: u, onSettled: d }) {
	let f = Nn(o, e.kindId), p = f && t && f.appliesTo && !f.appliesTo(t) ? Fn(o, t) : f, m = W((t) => {
		p && u(e.id, p, t);
	}, [
		u,
		e.id,
		p
	]);
	if (!t || !p) return /* @__PURE__ */ Y(O, {
		title: "unbound",
		active: n,
		className: "flex-1 min-w-0",
		onActivate: s,
		children: /* @__PURE__ */ Y("div", {
			className: "h-full flex items-center justify-center text-[11px] font-mono text-code-subtle",
			children: t ? "no pane kind registered" : "this computer is gone"
		})
	});
	let h = I(t), g = N[h];
	return /* @__PURE__ */ X(O, {
		active: n,
		onActivate: s,
		className: "flex-1 min-w-0",
		bodyClassName: "flex flex-col min-h-0",
		title: /* @__PURE__ */ X("span", {
			className: "inline-flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ Y(k, {
					size: "xs",
					color: g.color,
					pulse: g.pulse,
					"aria-label": g.label
				}),
				t.label,
				i && /* @__PURE__ */ Y("span", {
					className: "text-code-peach",
					title: "Zoomed",
					children: "⤢"
				})
			]
		}),
		titleAction: /* @__PURE__ */ X("span", {
			className: "inline-flex items-center gap-1.5",
			children: [/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: l,
				title: In(o, e.kindId)?.description ?? "Switch pane kind",
				className: "text-[9px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text",
				children: p.label
			}), /* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: c,
				"aria-label": `Close pane ${t.label}`,
				className: "text-[10px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-red leading-none",
				children: "×"
			})]
		}),
		children: [/* @__PURE__ */ Y("div", {
			className: "flex-1 min-h-0",
			children: p.render({
				computer: t,
				paneId: e.id,
				active: n,
				registerPane: m,
				onSettled: d
			})
		}), /* @__PURE__ */ Y(P, {
			className: "rounded-b-[3px]",
			computer: t,
			idleWindowMs: a,
			broadcasting: r,
			mode: p.statusMode ?? p.label
		})]
	});
}
var Hr = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let [n, r] = [e, t];
	return Object.keys({
		...e,
		...t
	}).every((e) => n[e] === r[e] || e === "waiting" && Hr(n[e], r[e]));
};
function Ur(e, t) {
	if (!e.held || !t.held) return !1;
	let { computer: n, subject: r, events: i, ...a } = e, { computer: o, subject: s, events: c, ...l } = t;
	return i?.id === c?.id && Hr(n, o) && Hr(r, s) && Hr(a, l);
}
var Wr = Yt(function({ kind: e, paneId: t, computer: n, active: r, onRegisterPane: i, onSettled: a, events: o, subject: s, log: c, colored: l, bare: u, reply: d, prompt: f }) {
	let p = W((n) => i(t, e, n), [
		i,
		t,
		e
	]);
	return /* @__PURE__ */ Y(Zt, { children: e.render({
		computer: n,
		paneId: t,
		active: r,
		registerPane: p,
		onSettled: a,
		events: o,
		subject: s,
		log: c,
		colored: l,
		bare: u,
		reply: d,
		prompt: f
	}) });
}, Ur);
function Gr({ keymap: e, leader: t, chrome: n = "app", onClose: r }) {
	let i = {
		panes: "Panes",
		navigate: "Getting around",
		lab: "The lab"
	};
	return /* @__PURE__ */ Y("div", {
		role: "dialog",
		"aria-label": "Keyboard shortcuts",
		className: "absolute inset-0 z-10 flex items-center justify-center bg-code-bg/80",
		onClick: r,
		children: /* @__PURE__ */ X("div", {
			style: gr(n),
			onClick: (e) => e.stopPropagation(),
			className: "w-[560px] max-w-[92vw] max-h-[80vh] overflow-y-auto rounded-lg border border-code-border bg-code-panel p-5 shadow-2xl",
			children: [
				/* @__PURE__ */ X("div", {
					className: "flex items-baseline gap-2 mb-4",
					children: [
						/* @__PURE__ */ Y("span", {
							className: "text-[13px] font-semibold text-code-text",
							children: "Keyboard shortcuts"
						}),
						t && /* @__PURE__ */ X("span", {
							className: "text-[10px] font-mono text-code-muted",
							children: [t.label, " prefix is on"]
						}),
						/* @__PURE__ */ Y("span", { className: "flex-1" }),
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: r,
							className: "text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text",
							children: "esc"
						})
					]
				}),
				/* @__PURE__ */ Y("div", {
					className: "flex flex-col gap-4",
					children: pr(e).map(({ group: e, bindings: n }) => /* @__PURE__ */ X("div", { children: [/* @__PURE__ */ Y("div", {
						className: "text-[10px] uppercase tracking-wide text-code-mauve mb-1.5",
						children: i[e]
					}), /* @__PURE__ */ Y("dl", {
						className: "grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 m-0",
						children: n.map((e) => /* @__PURE__ */ X(Jt, { children: [/* @__PURE__ */ X("dt", {
							className: "m-0 font-mono text-[11px] text-code-green whitespace-nowrap",
							children: [e.label, t && e.leaderKey && /* @__PURE__ */ X("span", {
								className: "text-code-muted",
								children: [
									" or ",
									t.label,
									" ",
									e.leaderKey
								]
							})]
						}), /* @__PURE__ */ Y("dd", {
							className: "m-0 text-[11px] text-code-subtle",
							children: e.description
						})] }, `${e.command}-${e.label}`))
					})] }, e))
				}),
				/* @__PURE__ */ X("div", {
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
//#region src/components/compute/components/AgentCriteriaTree.tsx
var Kr = {
	done: "done",
	running: "running",
	waiting: "needs you",
	stuck: "stuck",
	failed: "failed",
	stopped: "stopped"
};
function qr({ mark: t }) {
	return t ? t === "done" ? /* @__PURE__ */ Y(w, {
		size: 14,
		"aria-hidden": "true",
		className: "text-text-secondary"
	}) : t === "running" ? /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		className: "uic-agent-breath h-1.5 w-1.5 m-1 rounded-full bg-text-secondary"
	}) : /* @__PURE__ */ Y("span", {
		className: e("text-xs font-medium whitespace-nowrap", t === "waiting" || t === "stuck" ? "text-warning-fg" : t === "failed" ? "text-danger-fg" : "text-text-secondary"),
		children: Kr[t]
	}) : null;
}
var Jr = "hidden group-hover:inline-flex group-focus-within:inline-flex [@media(hover:none)]:inline-flex", Yr = "w-14 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary";
function Xr(e, t, n) {
	let r = new Set(t.map((e) => e.id));
	return [...t.map((t) => ({
		id: t.id,
		criterion: t,
		agents: e.filter((e) => e !== n && e.criterionId === t.id),
		steps: qe(t)
	})), ...e.filter((e) => e !== n && !(e.criterionId != null && r.has(e.criterionId))).map((e) => ({
		id: `agent:${e.id}`,
		criterion: null,
		agents: [e],
		steps: []
	}))];
}
var Zr = /* @__PURE__ */ new Set([
	"done",
	"failed",
	"stopped"
]);
function Qr(e, t, n) {
	return t?.state === "met" ? "done" : e?.waiting || e?.state === "waiting" ? "waiting" : n ? "stuck" : e?.state === "failed" || t?.state === "failed" && (!e || Zr.has(e.state)) ? "failed" : e?.state === "running" ? "running" : e?.state === "done" ? t ? null : "done" : e?.state === "stopped" ? "stopped" : null;
}
var $r = (e) => e.replace(/^(?:node|npx|bash|sh|python3?)\s+/, "").replace(/^\S*\//, "");
function ei(e, t, n) {
	if (n === "done") return null;
	if (!t) return "not started";
	if (t.waiting) return t.waiting.kind === "approval" ? `wants to run ${$r(t.waiting.text)}` : t.waiting.text;
	let r = e.steps.find((e) => e.state === "current" || e.state === "failed");
	return [r?.label, t.fact ?? r?.detail].filter(Boolean).join(" · ") || t.task || (t.state === "queued" ? "not started" : null);
}
function ti({ nodes: t, criteria: n, pulse: r, selectedId: i = null, openIds: a, onSelect: o, now: s, rowActions: c, criterionActions: l, onOpenOutput: u, label: d = "Agents", className: f, "data-testid": m = "agent-run-tree" }) {
	let h = t.find((e) => e.kind === "coordinator"), g = K(() => Xr(t, n, h), [
		t,
		n,
		h
	]), _ = (e) => g.find((t) => t.agents.some((t) => t.id === e))?.id ?? null, v = K(() => new Set(a), [a]), b = ci(s, t.some((e) => Kt(e, 0) != null && !e.endedAt)), x = q(null), [S, C] = J(null), [w, ee] = J(() => _(i)), [te, ne] = J(i);
	te !== i && (ne(i), ee(_(i)));
	let T = [...h ? [h.id] : [], ...g.map((e) => e.id)], re = h && i === h.id ? h.id : _(i), ie = S != null && T.includes(S) ? S : re ?? T[0], E = (e) => {
		let t = Math.max(0, Math.min(T.length - 1, e));
		C(T[t] ?? null), x.current?.querySelectorAll("[role=\"treeitem\"]")[t]?.focus();
	}, D = (e) => e.steps.length > 0 || e.agents.length > 1, O = (e, t) => {
		let n = e.agents.find((e) => e.id === i) ?? e.agents[0];
		n && o?.(n, { toggle: t }), !t && D(e) && ee(e.id);
	}, ae = (e, t, n) => {
		if (e.target !== e.currentTarget) return;
		let r = T.indexOf(t);
		switch (e.key) {
			case "ArrowDown":
				E(r + 1);
				break;
			case "ArrowUp":
				E(r - 1);
				break;
			case "Home":
				E(0);
				break;
			case "End":
				E(T.length - 1);
				break;
			case "ArrowRight":
				n && D(n) ? ee(n.id) : n || E(r + 1);
				break;
			case "ArrowLeft":
				n && w === n.id ? ee(null) : n && E(0);
				break;
			case "Enter":
			case " ": {
				let t = e.metaKey || e.ctrlKey;
				n ? O(n, t) : h && o?.(h, { toggle: t });
				break;
			}
			default: return;
		}
		e.preventDefault(), e.stopPropagation();
	}, k = (t, n) => ({
		role: "treeitem",
		tabIndex: t === ie ? 0 : -1,
		"aria-selected": t === re,
		onFocus: (e) => {
			e.target === e.currentTarget && C(t);
		},
		onKeyDown: (e) => ae(e, t, n),
		className: e("group relative px-2 rounded-md cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-field", t === re ? "bg-text-primary/5" : "hover:bg-text-primary/3")
	}), A = (e) => {
		let t = e ? Kt(e, b) : null;
		return t == null ? null : we(t);
	}, oe = (e) => /* @__PURE__ */ Y(Pe, {
		outputs: e.outputs,
		name: e.name,
		onOpen: u && ((t) => u(e, t))
	}), se = h ? Qr(h, null, r?.[h.id]?.kind === "stuck") : null;
	return /* @__PURE__ */ X("div", {
		ref: x,
		role: "tree",
		"aria-label": d,
		"data-testid": m,
		className: e("flex flex-col w-full min-w-0 text-sm", f),
		children: [h && /* @__PURE__ */ X("div", {
			...k(h.id, null),
			"aria-level": 1,
			"aria-label": [
				h.name,
				se && Kr[se],
				z(h.outputs),
				A(h)
			].filter(Boolean).join(", "),
			onClick: (e) => o?.(h, { toggle: e.metaKey || e.ctrlKey }),
			children: [/* @__PURE__ */ Y(Re, {
				pulse: r?.[h.id],
				className: "uic-agent-pulse-quiet"
			}), /* @__PURE__ */ X("span", {
				className: "flex items-center h-8",
				children: [
					/* @__PURE__ */ Y("span", {
						className: "flex-1 min-w-0 truncate text-text-secondary",
						children: h.name
					}),
					/* @__PURE__ */ Y(ni, {
						always: re === h.id,
						children: c?.(h)
					}),
					oe(h),
					se !== "running" && /* @__PURE__ */ Y(qr, { mark: se }),
					/* @__PURE__ */ Y("span", {
						className: Yr,
						children: A(h)
					})
				]
			})]
		}), g.map((t) => {
			let n = t.agents.find((e) => e.id === i) ?? t.agents.find((e) => e.waiting) ?? t.agents.find((e) => !Zr.has(e.state)) ?? t.agents[0], a = t.agents.map((e) => r?.[e.id]).find((e) => e?.kind === "stuck") ?? (n && r?.[n.id]), s = Qr(n, t.criterion, a?.kind === "stuck"), u = t.criterion?.title ?? n?.name ?? "", d = w === t.id && D(t), f = ei(t, n, s), m = A(n), g = t.agents.length > 1, _ = g ? null : n?.number, x = t.agents.some((e) => v.has(e.id));
			return /* @__PURE__ */ X("div", {
				...k(t.id, t),
				"aria-level": h ? 2 : 1,
				...D(t) ? { "aria-expanded": d } : {},
				"aria-label": [
					_ != null && String(_),
					u,
					s && Kr[s],
					f,
					t.criterion && t.agents.map((e) => e.name).join(" and "),
					z(n?.outputs),
					m,
					x && "open beside"
				].filter(Boolean).join(", "),
				title: [u, ...t.agents.map((e) => e.name)].filter((e, t, n) => n.indexOf(e) === t).join(" · "),
				"data-state": s ?? "open",
				...t.criterion ? { "data-criterion": t.criterion.id } : {},
				onClick: (e) => O(t, e.metaKey || e.ctrlKey),
				children: [
					/* @__PURE__ */ Y(Re, {
						pulse: a,
						className: "uic-agent-pulse-quiet"
					}),
					/* @__PURE__ */ X("span", {
						className: e("flex", d ? "min-h-8 py-1.5 items-start" : f ? "h-7 items-start pt-1.5" : "h-8 items-center"),
						children: [
							/* @__PURE__ */ Y("span", {
								className: "w-7 shrink-0 h-5 inline-flex items-center",
								children: _ != null && /* @__PURE__ */ Y(Me, {
									value: _,
									active: t.id === re
								})
							}),
							/* @__PURE__ */ Y("span", {
								className: "flex-1 min-w-0",
								children: /* @__PURE__ */ Y("span", {
									className: e("leading-5 text-text-primary", d ? "line-clamp-3" : "block truncate"),
									children: u
								})
							}),
							/* @__PURE__ */ Y(ni, {
								always: t.id === re,
								children: n ? c?.(n) : t.criterion && l?.(t.criterion)
							}),
							/* @__PURE__ */ X("span", {
								className: e("items-center gap-1 h-5 pl-1.5 text-text-secondary", Jr),
								children: [x && /* @__PURE__ */ Y("span", {
									"aria-hidden": "true",
									title: "Open beside",
									children: /* @__PURE__ */ Y(p, { size: 13 })
								}), D(t) && /* @__PURE__ */ Y("button", {
									"data-ui-part": "",
									type: "button",
									tabIndex: -1,
									"aria-label": `${d ? "Close" : "Open"} ${u}`,
									onClick: (e) => {
										ri(e), ee(d ? null : t.id);
									},
									className: "h-5 w-5 inline-flex items-center justify-center rounded border-none bg-transparent cursor-pointer text-inherit hover:text-text-primary",
									children: /* @__PURE__ */ Y(y, {
										size: 13,
										dir: d ? "down" : "right"
									})
								})]
							}),
							n?.outputs?.length ? /* @__PURE__ */ Y("span", {
								className: "h-5 pl-1.5 inline-flex items-center",
								children: oe(n)
							}) : null,
							/* @__PURE__ */ Y("span", {
								className: "h-5 pl-1.5 inline-flex items-center",
								children: /* @__PURE__ */ Y(qr, { mark: s })
							}),
							/* @__PURE__ */ Y("span", {
								className: e(Yr, "leading-5"),
								children: m
							})
						]
					}),
					f && !d && /* @__PURE__ */ Y("span", {
						"data-testid": "agent-row-now",
						className: "block truncate h-5 pl-7 pr-1 leading-4 text-xs text-text-secondary",
						children: f
					}),
					d && /* @__PURE__ */ Y(ai, {
						row: t,
						now: b,
						several: g,
						selectedId: i,
						onSelect: o,
						timeOf: A
					})
				]
			}, t.id);
		})]
	});
}
function ni({ always: t, children: n }) {
	return n == null || n === !1 ? null : /* @__PURE__ */ Y("span", {
		onClick: ri,
		className: e("items-center h-5 pl-2 text-text-secondary [&_button]:h-6 [&_button]:w-6 [&_button]:min-h-0 [&_svg]:size-3.5", t ? "inline-flex" : Jr),
		children: n
	});
}
var ri = (e) => e.stopPropagation(), ii = {
	done: "text-text-secondary",
	current: "text-text-primary",
	failed: "text-text-primary",
	todo: "text-text-secondary opacity-85"
};
function ai({ row: t, now: n, several: r, selectedId: i, onSelect: a, timeOf: o }) {
	let s = t.agents[0];
	return /* @__PURE__ */ X("div", {
		"data-testid": "agent-row-steps",
		className: "pl-7 pb-2 text-xs",
		children: [t.steps.length > 0 && /* @__PURE__ */ Y("ol", {
			"aria-label": "Steps",
			className: "m-0 p-0 list-none",
			children: t.steps.map((t) => {
				let r = t.startedAt ? Kt({
					state: t.state === "current" ? "running" : "done",
					startedAt: t.startedAt,
					endedAt: t.endedAt ?? null
				}, n) : null;
				return /* @__PURE__ */ X("li", {
					"data-state": t.state,
					...t.state === "current" ? { "aria-current": "step" } : {},
					className: e("flex items-center h-6", ii[t.state]),
					children: [
						/* @__PURE__ */ Y("span", {
							className: "w-16 shrink-0",
							children: t.label
						}),
						/* @__PURE__ */ Y("span", {
							title: t.detail ?? void 0,
							className: "flex-1 min-w-0 truncate",
							children: t.state === "todo" ? null : t.detail
						}),
						/* @__PURE__ */ Y("span", {
							className: "pl-1.5 inline-flex items-center",
							children: /* @__PURE__ */ Y(qr, { mark: t.state === "done" ? "done" : t.state === "current" ? "running" : t.state === "failed" ? "failed" : null })
						}),
						/* @__PURE__ */ Y("span", {
							className: Yr,
							children: r == null ? null : we(r)
						})
					]
				}, t.id);
			})
		}), r ? /* @__PURE__ */ Y("div", {
			role: "group",
			"aria-label": "Agents",
			className: "pt-1",
			children: t.agents.map((e) => /* @__PURE__ */ X("button", {
				"data-ui-part": "",
				type: "button",
				"aria-pressed": e.id === i,
				onClick: (t) => {
					ri(t), a?.(e, { toggle: t.metaKey || t.ctrlKey });
				},
				className: "flex items-center w-full h-6 p-0 border-none bg-transparent cursor-pointer text-left text-xs text-text-secondary hover:text-text-primary",
				children: [
					e.number != null && /* @__PURE__ */ Y("span", {
						className: "w-7 shrink-0",
						children: /* @__PURE__ */ Y(Me, {
							value: e.number,
							active: e.id === i
						})
					}),
					/* @__PURE__ */ Y("span", {
						className: "flex-1 min-w-0 truncate",
						children: [e.name, e.fact].filter(Boolean).join(" · ")
					}),
					/* @__PURE__ */ Y("span", {
						className: "pl-1.5 inline-flex items-center",
						children: /* @__PURE__ */ Y(qr, { mark: Qr(e, null, !1) })
					}),
					/* @__PURE__ */ Y("span", {
						className: Yr,
						children: o(e)
					})
				]
			}, e.id))
		}) : s && /* @__PURE__ */ Y("p", {
			"data-testid": "agent-row-who",
			className: "m-0 pt-1 truncate leading-5 text-[11px] text-text-secondary",
			children: [s.name, s.model && de(s.model).replace(/^claude-/, "")].filter(Boolean).join(" · ")
		})]
	});
}
//#endregion
//#region src/components/compute/components/AgentRunTree.tsx
var oi = {
	queued: "queued",
	running: "running",
	waiting: "needs you",
	done: "done",
	failed: "failed",
	stopped: "stopped"
};
function si({ state: t }) {
	let n = {
		running: /* @__PURE__ */ Y(k, {
			size: "md",
			pulse: !0,
			color: "var(--color-primary)"
		}),
		waiting: /* @__PURE__ */ Y(k, {
			size: "md",
			color: "var(--color-warning)"
		}),
		queued: /* @__PURE__ */ Y("span", { className: "h-2 w-2 rounded-full border border-text-tertiary" }),
		stopped: /* @__PURE__ */ Y("span", { className: "h-2 w-2 rounded-[1px] bg-text-tertiary" }),
		done: /* @__PURE__ */ Y(w, { size: 14 }),
		failed: /* @__PURE__ */ Y(v, { size: 14 })
	};
	return /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		title: oi[t],
		className: e("w-4 shrink-0 inline-flex items-center justify-center", t === "done" && "text-success", t === "failed" && "text-danger"),
		children: n[t]
	});
}
function ci(e, t) {
	let [n, r] = J(() => Date.now());
	return G(() => {
		if (e !== void 0 || !t) return;
		r(Date.now());
		let n = setInterval(() => r(Date.now()), 1e3);
		return () => clearInterval(n);
	}, [e, t]), e ?? n;
}
function li(e) {
	return e.criteria?.length ? /* @__PURE__ */ Y(ti, {
		...e,
		criteria: e.criteria
	}) : /* @__PURE__ */ Y(ui, { ...e });
}
function ui({ nodes: t, pulse: n, selectedId: r = null, openIds: i, onSelect: a, density: o = "auto", now: s, rowActions: c, onOpenOutput: l, label: u = "Agents", className: d, "data-testid": f = "agent-run-tree" }) {
	let [m, h] = J(() => /* @__PURE__ */ new Set()), [g, _] = J(null), v = q(null), y = K(() => Te(t, m), [t, m]), b = K(() => new Set(i), [i]), x = ci(s, t.some((e) => Kt(e, 0) != null && !e.endedAt)), S = (e) => e != null && y.some((t) => t.node.id === e), C = S(g) ? g : S(r) ? r : y[0]?.node.id ?? null, w = (e) => {
		let t = y[Math.max(0, Math.min(y.length - 1, e))];
		t && (_(t.node.id), v.current?.querySelectorAll("[role=\"treeitem\"]")[y.indexOf(t)]?.focus());
	}, ee = (e, t) => h((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	}), te = (e, t) => {
		if (e.target !== e.currentTarget) return;
		let n = y[t], r = m.has(n.node.id);
		switch (e.key) {
			case "ArrowDown":
				w(t + 1);
				break;
			case "ArrowUp":
				w(t - 1);
				break;
			case "Home":
				w(0);
				break;
			case "End":
				w(y.length - 1);
				break;
			case "ArrowRight":
				n.hasChildren && r ? ee(n.node.id, !1) : n.hasChildren && w(t + 1);
				break;
			case "ArrowLeft":
				if (n.hasChildren && !r) ee(n.node.id, !0);
				else {
					let e = y.findIndex((e) => e.node.id === n.node.parentId);
					e >= 0 && w(e);
				}
				break;
			case "Enter":
			case " ":
				a?.(n.node, { toggle: e.metaKey || e.ctrlKey });
				break;
			default: return;
		}
		e.preventDefault(), e.stopPropagation();
	}, ne = o === "full" ? "flex" : o === "narrow" ? "hidden" : "hidden @[32rem]:flex", T = o === "narrow" ? "flex-1" : o === "full" ? "w-44" : "flex-1 @[32rem]:flex-none @[32rem]:w-44";
	return /* @__PURE__ */ Y("div", {
		ref: v,
		role: "tree",
		"aria-label": u,
		"data-testid": f,
		className: e("@container flex flex-col w-full min-w-0 text-sm", d),
		children: y.map((i, s) => {
			let { node: u, depth: d } = i, f = u.id === r, h = Kt(u, x), g = h == null ? null : Xe(h), v = u.tokens == null ? null : Ae(u.tokens), y = b.has(u.id);
			return /* @__PURE__ */ X("div", {
				role: "treeitem",
				"aria-level": d + 1,
				"aria-selected": f,
				...i.hasChildren ? { "aria-expanded": !m.has(u.id) } : {},
				"aria-label": [
					u.number != null && String(u.number),
					u.name,
					!u.waiting && n?.[u.id]?.kind === "stuck" ? "stuck" : oi[u.state],
					u.waiting?.text,
					u.task,
					z(u.outputs),
					g,
					v && `${v} tokens`,
					y && "open beside"
				].filter(Boolean).join(", "),
				"data-state": u.state,
				"data-open": y || void 0,
				tabIndex: u.id === C ? 0 : -1,
				onFocus: (e) => {
					e.target === e.currentTarget && _(u.id);
				},
				onClick: (e) => a?.(u, { toggle: e.metaKey || e.ctrlKey }),
				onKeyDown: (e) => te(e, s),
				className: e("group relative flex items-center h-9 px-2 rounded-md cursor-pointer select-none outline-none", "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary", f ? "bg-primary-bg" : "hover:bg-surface-hover"),
				children: [
					/* @__PURE__ */ Y(Re, { pulse: n?.[u.id] }),
					i.lines.map((t, n) => /* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						className: "w-6 h-full shrink-0 pl-2",
						children: /* @__PURE__ */ Y("span", { className: e("block h-full", t && "border-l border-border-field") })
					}, n)),
					d > 0 && /* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: "w-6 h-full shrink-0 pl-2 flex flex-col",
						children: [/* @__PURE__ */ Y("span", { className: "h-1/2 border-l border-b border-border-field" }), /* @__PURE__ */ Y("span", { className: e("h-1/2", !i.last && "border-l border-border-field") })]
					}),
					/* @__PURE__ */ Y(si, { state: u.state }),
					u.number != null && /* @__PURE__ */ Y("span", {
						className: "pl-1.5 inline-flex",
						children: /* @__PURE__ */ Y(Me, {
							value: u.number,
							active: f
						})
					}),
					/* @__PURE__ */ X("span", {
						title: u.name,
						className: e("pl-2 min-w-0 shrink truncate font-medium text-text-primary", T, d === 0 && o !== "narrow" && (o === "full" ? "w-50" : "@[32rem]:w-50")),
						children: [u.name, m.has(u.id) && /* @__PURE__ */ X("span", {
							className: "text-text-tertiary",
							children: [" +", di(t, u.id)]
						})]
					}),
					/* @__PURE__ */ Y("span", {
						className: e("flex-1 min-w-0 pl-2", ne),
						children: /* @__PURE__ */ Y("span", {
							title: u.task ?? void 0,
							className: "truncate text-text-secondary",
							children: u.task
						})
					}),
					c && /* @__PURE__ */ Y("span", {
						onClick: (e) => e.stopPropagation(),
						className: "shrink-0 hidden group-hover:inline-flex group-focus-within:inline-flex items-center gap-1 pl-2",
						children: c(u)
					}),
					u.outputs?.length ? /* @__PURE__ */ Y("span", {
						className: "shrink-0 pl-2 inline-flex",
						children: /* @__PURE__ */ Y(Pe, {
							outputs: u.outputs,
							name: u.name,
							onOpen: l && ((e) => l(u, e))
						})
					}) : null,
					(u.waiting || n?.[u.id]?.kind === "stuck") && /* @__PURE__ */ Y("span", {
						className: "shrink-0 pl-2 text-xs font-medium text-warning-fg",
						children: u.waiting ? "needs you" : "stuck"
					}),
					y && /* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						title: "Open beside",
						className: e("shrink-0 pl-2 inline-flex", f ? "text-text-primary" : "text-text-tertiary"),
						children: /* @__PURE__ */ Y(p, { size: 14 })
					}),
					/* @__PURE__ */ Y("span", {
						className: "w-18 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary",
						children: g
					}),
					/* @__PURE__ */ Y("span", {
						className: e("w-18 shrink-0 justify-end whitespace-nowrap tabular-nums text-text-secondary", ne),
						children: v
					})
				]
			}, u.id);
		})
	});
}
function di(e, t) {
	return Te(e).reduce((e, { node: n, depth: r }) => n.id === t ? {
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
var fi = {
	sm: "h-[min(24rem,70vh)]",
	md: "h-[min(34rem,75vh)]",
	lg: "h-[min(44rem,80vh)]"
};
function pi({ computerId: t, onInstruct: n, size: r = "md", keymap: i, leader: a, idleWindowMs: o, chrome: s = "app", className: c }) {
	return /* @__PURE__ */ Y(Br, {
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
		className: e(fi[r], c)
	});
}
//#endregion
//#region src/components/compute/components/MachinePresenceMenu.tsx
var mi = {
	connected: "success",
	stale: "caution",
	offline: "neutral"
}, hi = {
	connected: "connected",
	stale: "stale",
	offline: "offline"
};
function gi(e) {
	return !e || e.mode === "disabled" ? "— sync off" : e.mode === "offline" ? "○ offline — queuing" : e.mode === "pending" ? `◐ ${e.pendingOps ?? "?"} pending` : "● synced";
}
function _i(e, t = []) {
	let n = e.modelProvider === "bedrock" ? de(e.model, t) : e.model ?? "—";
	return e.modelProvider ? `${e.modelProvider} · ${n}` : n;
}
function vi(e) {
	return e.reduce((e, t) => e + t.sessions.length, 0);
}
function yi({ session: e, models: t }) {
	let r = e.projectName ?? e.projectId ?? e.repo ?? "—", i = e.branch ? `${r} · ${e.branch}` : r, a = e.modelProvider != null && e.modelProvider !== "bedrock";
	return /* @__PURE__ */ X("li", {
		"data-testid": "machine-session-row",
		className: "flex flex-col gap-1 rounded-md px-2 py-1.5 hover:bg-surface-hover",
		children: [
			/* @__PURE__ */ X("div", {
				className: "flex items-center gap-2 min-w-0",
				children: [
					/* @__PURE__ */ Y("span", {
						className: "text-xs font-medium text-text-primary truncate",
						title: e.worktree ?? i,
						children: i
					}),
					/* @__PURE__ */ Y("span", { className: "flex-1" }),
					/* @__PURE__ */ Y(n, {
						size: "xs",
						mono: !0,
						tone: a ? "accent" : "neutral",
						className: "shrink-0",
						children: _i(e, t)
					})
				]
			}),
			e.intent && /* @__PURE__ */ Y("div", {
				className: "text-[11px] text-text-tertiary truncate",
				title: e.intent,
				children: e.intent
			}),
			/* @__PURE__ */ X("div", {
				className: "flex items-center gap-3 min-w-0",
				children: [e.contextUsed != null && /* @__PURE__ */ Y(ae, {
					label: "ctx",
					value: e.contextUsed,
					tone: "surface",
					segments: 8,
					className: "shrink-0"
				}), /* @__PURE__ */ Y("span", {
					className: "text-[10px] font-mono text-text-tertiary truncate",
					title: e.memory?.pullCursorAgeS == null ? void 0 : `read replica ${e.memory.pullCursorAgeS}s behind the mesh`,
					children: gi(e.memory)
				})]
			})
		]
	});
}
function bi({ nodes: t, models: r = [], onOpenLab: i, onManage: a, className: o, "data-testid": s = "machine-presence-menu" }) {
	let c = q(null), [l, u] = J(!1);
	if (t.length === 0) return null;
	let d = vi(t), f = t.some((e) => e.status === "connected") ? "connected" : t.some((e) => e.status === "stale") ? "stale" : "offline", p = t.length === 1 ? t[0].label : `${t.length} machines`, m = f === "connected" && d > 0;
	return /* @__PURE__ */ X(Zt, { children: [/* @__PURE__ */ Y("button", {
		"data-ui-part": "",
		ref: c,
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": l,
		"aria-label": `Local machines: ${p}, ${d} active session${d === 1 ? "" : "s"}, ${hi[f]}`,
		title: `${p} — ${hi[f]}`,
		onClick: () => u((e) => !e),
		"data-testid": s,
		className: e("inline-flex items-center cursor-pointer rounded-md border border-border px-2 py-1", "bg-transparent hover:bg-surface-hover transition-colors duration-100", l && "bg-surface-hover", o),
		children: /* @__PURE__ */ Y(n, {
			size: "xs",
			mono: !0,
			tone: mi[f],
			dot: m ? "pulse" : "static",
			className: "bg-transparent px-0",
			children: d === 0 ? `⌂ ${p}` : `⌂ ${p} · ${d}`
		})
	}), /* @__PURE__ */ Y(T, {
		trigger: c,
		open: l,
		onClose: () => u(!1),
		placement: "bottom-end",
		"aria-label": "Local machine sessions",
		className: "w-[320px] p-2",
		"data-testid": `${s}-panel`,
		children: /* @__PURE__ */ X("div", {
			className: "flex flex-col gap-2",
			children: [t.map((e) => /* @__PURE__ */ X("div", {
				className: "flex flex-col gap-1",
				children: [/* @__PURE__ */ X("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ Y(te, { children: e.label }),
						e.platform && /* @__PURE__ */ Y("span", {
							className: "text-[10px] font-mono text-text-tertiary",
							children: e.platform
						}),
						/* @__PURE__ */ Y("span", { className: "flex-1" }),
						/* @__PURE__ */ Y(n, {
							size: "xs",
							uppercase: !0,
							tone: mi[e.status],
							dot: "static",
							children: hi[e.status]
						})
					]
				}), e.sessions.length > 0 ? /* @__PURE__ */ Y("ul", {
					className: "flex flex-col",
					children: e.sessions.map((e) => /* @__PURE__ */ Y(yi, {
						session: e,
						models: r
					}, e.id))
				}) : /* @__PURE__ */ Y(E, {
					"data-testid": "machine-no-sessions",
					children: e.status === "offline" ? "machine offline" : "no active sessions"
				})]
			}, e.id)), (i || a) && /* @__PURE__ */ X("div", {
				className: "flex items-center gap-2 border-t border-border pt-2",
				children: [
					i && /* @__PURE__ */ Y("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => {
							u(!1), i();
						},
						className: "text-[11px] font-medium text-primary hover:underline cursor-pointer bg-transparent border-0 p-0",
						children: "Open Computer Lab"
					}),
					/* @__PURE__ */ Y("span", { className: "flex-1" }),
					a && /* @__PURE__ */ Y("button", {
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
function xi({ command: r, lines: o, running: s = !1, exitCode: c, onOpenShell: l, id: u, className: d, "data-testid": f = u ? `command-output-${u}` : "command-output" }) {
	let p = null;
	s ? p = /* @__PURE__ */ Y(n, {
		tone: "info",
		size: "sm",
		"data-testid": `${f}-running`,
		children: "running"
	}) : c !== void 0 && (p = /* @__PURE__ */ X(n, {
		tone: c === 0 ? "success" : "danger",
		size: "sm",
		"data-testid": `${f}-exit`,
		children: ["exit ", c]
	}));
	let m = /* @__PURE__ */ X(i, {
		wrap: !1,
		gap: "sm",
		children: [
			/* @__PURE__ */ X(a, {
				size: "xs",
				tone: "tertiary",
				children: [
					o.length,
					" ",
					o.length === 1 ? "line" : "lines"
				]
			}),
			p,
			l && /* @__PURE__ */ Y(t, {
				size: "sm",
				variant: "ghost",
				onClick: l,
				"data-testid": `${f}-open-shell`,
				children: "Open shell"
			})
		]
	});
	return /* @__PURE__ */ Y(A, {
		lines: o,
		title: `$ ${r}`,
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
var Si = {
	docked: "▭",
	grid: "▦",
	stack: "▤",
	floating: "▢"
};
function Ci(e) {
	G(() => {
		if (!e) return;
		let t = (e) => {
			let t = e.metaKey || e.ctrlKey;
			if (t && (e.key === "'" || e.key === "\"")) {
				e.preventDefault(), e.stopPropagation(), e.shiftKey ? Ut() : me(Vt().mode === "hidden");
				return;
			}
			if (Vt().mode !== "hidden") {
				if (e.altKey && !t && /^[1-9]$/.test(e.key)) {
					e.preventDefault(), e.stopPropagation(), bt(Number(e.key) - 1);
					return;
				}
				e.ctrlKey && e.key === "Tab" && (e.preventDefault(), e.stopPropagation(), We(e.shiftKey ? -1 : 1));
			}
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]);
}
function wi({ status: e }) {
	let t = ue[e];
	return /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		title: t.help,
		className: `w-1.5 h-1.5 rounded-full shrink-0 ${t.pulse ? "animate-pulse" : ""}`,
		style: { background: t.color }
	});
}
function Ti({ shell: e, active: t, labelled: n }) {
	return /* @__PURE__ */ X("div", {
		className: "flex flex-col min-h-0 h-full",
		children: [n && /* @__PURE__ */ X("div", {
			className: "flex items-center gap-1.5 px-2 py-1 border-b shrink-0 bg-code-surface border-code-border",
			children: [
				/* @__PURE__ */ Y(wi, { status: e.status }),
				/* @__PURE__ */ Y("span", {
					className: "text-[10px] font-mono text-code-muted",
					children: e.label
				}),
				/* @__PURE__ */ Y("div", { className: "flex-1" }),
				/* @__PURE__ */ Y("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => rt(e.id),
					"aria-label": `Close ${e.label}`,
					className: "text-[10px] bg-transparent border-none cursor-pointer px-1 leading-none text-code-muted hover:text-code-red",
					children: "×"
				})
			]
		}), /* @__PURE__ */ Y("div", {
			className: "flex-1 min-h-0",
			children: e.kind === "output" && e.output ? /* @__PURE__ */ Y(xi, {
				id: e.id,
				command: e.output.command,
				lines: e.output.lines,
				running: e.output.running,
				...e.output.exitCode === void 0 ? {} : { exitCode: e.output.exitCode },
				...e.output.onOpenShell ? { onOpenShell: e.output.onOpenShell } : {},
				className: "h-full"
			}) : /* @__PURE__ */ Y(xt, {
				sessionId: e.sessionId,
				shellId: e.id,
				label: e.label,
				...e.cwd ? { cwd: e.cwd } : {},
				chrome: !1,
				fillHeight: !0,
				autoConnect: t,
				onStatus: (t, n) => Le(e.id, t, n)
			})
		})]
	});
}
function Ei({ hotkeys: e = !0, reconcile: t = !0, className: n = "" }) {
	let r = Xt(ze, Vt, Vt), i = jt();
	Ci(e);
	let a = K(() => (i?.computers ?? []).map((e) => e.sessionId), [i?.computers]);
	if (G(() => {
		!t || a.length === 0 || ye(a);
	}, [t, a]), r.mode === "hidden" || r.shells.length === 0) return null;
	let o = Fe(r.mode), s = /* @__PURE__ */ X("div", {
		style: hr,
		className: "flex flex-col h-full min-h-0",
		children: [/* @__PURE__ */ X("div", {
			className: "flex items-center gap-1 px-1.5 py-1 border-b shrink-0 overflow-x-auto bg-terminal-bg border-code-border",
			children: [
				r.shells.map((e, t) => {
					let n = e.id === r.activeId;
					return /* @__PURE__ */ X("div", {
						className: `group flex items-center gap-1.5 pl-2 pr-1 py-1 rounded shrink-0 ${n ? "bg-code-surface" : "bg-transparent hover:bg-code-surface/60"}`,
						children: [/* @__PURE__ */ X("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => ve(e.id),
							title: `${e.label} · ⌥${t + 1}`,
							"aria-current": n ? "true" : void 0,
							className: `flex items-center gap-1.5 text-[11px] font-mono cursor-pointer border-none bg-transparent p-0 ${n ? "text-code-text" : "text-code-muted hover:text-code-text"}`,
							children: [
								/* @__PURE__ */ Y(wi, { status: e.status }),
								e.label,
								e.unread && !n && /* @__PURE__ */ Y("span", {
									className: "w-1 h-1 rounded-full bg-code-blue",
									title: "new output while you were away"
								})
							]
						}), /* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => rt(e.id),
							"aria-label": `Close ${e.label}`,
							title: `Close ${e.label} — the shell is killed`,
							className: "opacity-0 group-hover:opacity-100 focus:opacity-100 bg-transparent border-none cursor-pointer px-1 leading-none text-code-muted hover:text-code-red",
							children: "×"
						})]
					}, e.id);
				}),
				/* @__PURE__ */ Y("div", { className: "flex-1" }),
				r.shells.length >= 8 && /* @__PURE__ */ Y("span", {
					className: "text-[10px] mr-1 shrink-0 text-code-peach",
					title: "AgentCore allows 10 shells per runtime",
					children: "max shells"
				}),
				/* @__PURE__ */ Y("div", {
					className: "flex rounded border overflow-hidden mr-1 shrink-0 border-code-border",
					children: Object.keys(Si).map((e) => /* @__PURE__ */ Y("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => Ne(e),
						title: `${e} layout — ⌘⇧' cycles`,
						"aria-pressed": r.mode === e,
						className: `px-1.5 py-0.5 text-[10px] cursor-pointer border-none ${r.mode === e ? "bg-code-border text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`,
						children: Si[e]
					}, e))
				}),
				/* @__PURE__ */ Y("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => me(!1),
					title: "Hide — ⌘'. The shells keep running.",
					className: "text-[11px] px-1.5 py-0.5 bg-transparent border-none cursor-pointer shrink-0 text-code-muted hover:text-code-text",
					children: "▾"
				})
			]
		}), /* @__PURE__ */ Y("div", {
			className: `flex-1 min-h-0 ${o ? `p-1.5 gap-1.5 overflow-auto ${r.mode === "grid" ? "grid grid-cols-1 md:grid-cols-2 auto-rows-fr" : "flex flex-col"}` : "relative"}`,
			children: r.shells.map((e) => {
				let t = e.id === r.activeId;
				return /* @__PURE__ */ Y("div", {
					onMouseDown: () => ve(e.id),
					"aria-hidden": !o && !t,
					className: o ? `min-h-[160px] rounded border overflow-hidden flex flex-col ${t ? "border-code-green/50" : "border-code-border"}` : "absolute inset-0",
					style: o ? void 0 : { visibility: t ? "visible" : "hidden" },
					children: /* @__PURE__ */ Y(Ti, {
						shell: e,
						active: o || t,
						labelled: o
					})
				}, e.id);
			})
		})]
	});
	if (r.mode === "floating") return /* @__PURE__ */ Y(oe, {
		open: !0,
		onClose: () => me(!1),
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
	return /* @__PURE__ */ Y("div", {
		"data-testid": "compute-dock",
		className: `${c} z-[120] flex flex-col bg-terminal-bg border-code-border ${n}`,
		style: r.mode === "stack" ? hr : {
			...hr,
			height: r.geometry.dockHeight
		},
		children: s
	});
}
//#endregion
//#region src/components/compute/components/AgentRunProgress.tsx
function Di({ criteria: t, className: n, "data-testid": i = "agent-run-progress" }) {
	let a = t.filter((e) => e.state === "met").length;
	return /* @__PURE__ */ X("div", {
		"data-testid": i,
		className: e("flex items-center gap-4 h-7 w-full min-w-0 whitespace-nowrap text-xs", n),
		children: [/* @__PURE__ */ X("span", {
			className: "tabular-nums text-text-secondary",
			children: [/* @__PURE__ */ X("span", {
				className: "font-medium text-text-primary",
				children: [
					a,
					" of ",
					t.length
				]
			}), " criteria met"]
		}), /* @__PURE__ */ Y("span", {
			"aria-hidden": "true",
			className: "flex-1 min-w-0",
			children: /* @__PURE__ */ Y(r, {
				value: a,
				max: Math.max(1, t.length),
				size: "sm",
				color: "var(--color-text-tertiary)",
				className: "[&_[role=progressbar]]:h-0.5"
			})
		})]
	});
}
//#endregion
//#region src/components/compute/lib/workspaceTree.ts
var Oi = String.raw`find . -maxdepth 3 \( -name .git -o -name node_modules -o -name .venv -o -name __pycache__ -o -name dist \) -prune -printf "p %p\n" -o -printf "%y %p\n" 2>/dev/null | head -400`, ki = "git log --oneline -3 2>/dev/null; git status --short 2>/dev/null | head -5", Ai = 400;
function ji(e) {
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
	return Mi(t), t;
}
function Mi(e) {
	e.sort((e, t) => e.kind === t.kind ? e.name.localeCompare(t.name) : e.kind === "dir" ? -1 : 1);
	for (let t of e) Mi(t.children);
}
function Ni(e) {
	return e.children.reduce((e, t) => e + 1 + Ni(t), 0);
}
function Pi(e, t, n = 0) {
	let r = [];
	for (let i of e) r.push({
		node: i,
		depth: n
	}), i.kind === "dir" && !i.pruned && t.has(i.path) && r.push(...Pi(i.children, t, n + 1));
	return r;
}
//#endregion
//#region src/components/compute/fixtures/mockShell.ts
var Fi = "mock-shell:", Q = "/mnt/workspace", Ii = "bedrock_agentcore", $ = {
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
}, Li = {
	[Q]: [
		".git/",
		"README.md",
		"src/",
		"tests/",
		"logs/"
	],
	[`${Q}/src`]: ["main.py"],
	[`${Q}/tests`]: ["test_main.py"],
	[`${Q}/logs`]: [
		"agent.log",
		"tools.log",
		"runtime.log"
	],
	[`${Q}/.git`]: [
		"HEAD",
		"config",
		"objects/",
		"refs/"
	]
}, Ri = {
	[`${Q}/README.md`]: [
		"# workspace",
		"",
		"One agent computer: a Firecracker microVM with this directory",
		"mounted persistently. Everything under /mnt/workspace survives a",
		"session stop; everything outside it does not.",
		"",
		"Treat it as a cache, not a durable store — a runtime version update",
		"wipes it."
	].join("\n"),
	[`${Q}/src/main.py`]: [
		"\"\"\"Ingest entrypoint the agent has been editing.\"\"\"",
		"",
		"",
		"def handler(event, context):",
		"    body = event.get(\"body\") or {}",
		"    return {\"statusCode\": 200, \"body\": body}"
	].join("\n"),
	[`${Q}/tests/test_main.py`]: [
		"from src.main import handler",
		"",
		"",
		"def test_handler_echoes_body():",
		"    assert handler({\"body\": {\"a\": 1}}, None)[\"body\"] == {\"a\": 1}"
	].join("\n"),
	[`${Q}/logs/agent.log`]: [
		"08:08:12 INFO  session resumed · model haiku-4.5",
		"08:08:14 INFO  read_file src/main.py",
		"08:08:21 INFO  grep \"def handler\" · 1 file",
		"08:08:29 WARN  context at 61% — summarising earlier turns",
		"08:08:33 INFO  edit_file src/main.py · +1 -1",
		"08:08:41 INFO  run_tests pytest -q · 4 passed in 0.62s",
		"08:08:44 INFO  turn complete · waiting for the next instruction"
	].join("\n"),
	[`${Q}/logs/tools.log`]: [
		"08:08:14 read_file   src/main.py            ok   3ms",
		"08:08:21 grep        def handler            ok  11ms",
		"08:08:33 edit_file   src/main.py            ok   5ms",
		"08:08:41 run_tests   pytest -q              ok 620ms"
	].join("\n"),
	[`${Q}/logs/runtime.log`]: [
		"08:00:02 INFO  microVM up · /mnt/workspace mounted",
		"08:00:03 INFO  shell slots 1/10",
		"08:07:58 WARN  idle 7m · auto-stop in 13m"
	].join("\n"),
	[`${Q}/.git/HEAD`]: "ref: refs/heads/main",
	[`${Q}/.git/config`]: [
		"[core]",
		"	repositoryformatversion = 0",
		"[remote \"origin\"]",
		"	url = git@github.com:acme/ingest.git"
	].join("\n")
}, zi = [
	["Read", "src/main.py"],
	["Grep", "\"def handler\" (1 file)"],
	["Edit", "src/main.py · +1 -1"],
	["Bash", "pytest -q → 4 passed in 0.62s"]
], Bi = [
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
], Vi = /* @__PURE__ */ new Map();
function Hi(e, t) {
	let n = t ?? `mock-${Math.random().toString(36).slice(2, 8)}`;
	return {
		url: `${Fi}//${e}?shell=${encodeURIComponent(n)}`,
		shellId: n
	};
}
function Ui(e) {
	let t = [], n = /"([^"]*)"|'([^']*)'|(\S+)/g, r = n.exec(e);
	for (; r;) t.push(r[1] ?? r[2] ?? r[3] ?? ""), r = n.exec(e);
	return t;
}
function Wi(e, t) {
	let n = t === "~" ? Q : t.startsWith("~/") ? `${Q}/${t.slice(2)}` : t, r = n.startsWith("/") ? "" : e, i = [];
	for (let e of `${r}/${n}`.split("/")) if (e !== "" && e !== ".") {
		if (e === "..") {
			i.pop();
			continue;
		}
		i.push(e);
	}
	return `/${i.join("/")}`;
}
function Gi(e) {
	return e.endsWith("/") ? `${$.bold}${$.blue}${e.slice(0, -1)}${$.reset}` : e;
}
var Ki = class extends EventTarget {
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
		this.shellId = new URLSearchParams(t < 0 ? "" : e.slice(t + 1)).get("shell") ?? "mock-shell", this.session = Vi.get(this.shellId) ?? {
			cwd: Q,
			attached: !1
		}, Vi.set(this.shellId, this.session), this.later(() => this.handshake(), 60);
	}
	send(e) {
		if (this.readyState !== this.OPEN) return;
		let t = qi(e);
		if (!t || t.length === 0) return;
		let n = t[0];
		if (n === H.CLOSE) {
			this.exit(0);
			return;
		}
		n === H.STDIN && this.feed(this.decoder.decode(t.subarray(1)));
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
		this.readyState = this.OPEN, this.frame(H.STATUS, JSON.stringify({ metadata: {
			shellId: this.shellId,
			reconnected: this.session.attached
		} })), this.write(this.session.attached ? `${$.dim}reattached to ${this.shellId}${$.reset}\r\n` : [
			`${$.green}${Xi.title}${$.reset} ${$.dim}· ${Xi.detail}${$.reset}`,
			`${$.dim}Type ${$.reset}help${$.dim} for what this computer understands.${$.reset}`,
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
		this.frame(H.STDOUT, e);
	}
	fail(e) {
		this.frame(H.STDERR, `${$.red}${e}${$.reset}\r\n`);
	}
	prompt() {
		this.write(`${$.green}${Ii}${$.reset}:${$.bold}${$.blue}${this.session.cwd}${$.reset}$ `);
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
		this.frame(H.STATUS, JSON.stringify({ details: { causes: [{
			reason: "ExitCode",
			message: String(e)
		}] } })), Vi.delete(this.shellId), this.close(1e3, "shell exited");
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
					this.write($.clear), this.prompt(), this.write(this.line);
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
			await this.dispatch(Ui(t));
		} finally {
			this.busy = !1, this.readyState === this.OPEN && this.prompt();
		}
	}
	async dispatch(e) {
		let [t, ...n] = e;
		switch (t) {
			case "help":
				this.write(`${Bi.join("\r\n")}\r\n`);
				return;
			case "clear":
				this.write($.clear);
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
			default: this.fail(`bash: ${t}: command not found`), this.write(`${$.dim}exit 127${$.reset}\r\n`);
		}
	}
	list(e) {
		let t = Wi(this.session.cwd, e.find((e) => !e.startsWith("-")) ?? "."), n = Li[t];
		if (!n) {
			if (Ri[t] !== void 0) {
				this.write(`${t}\r\n`);
				return;
			}
			this.fail(`ls: cannot access '${t}': No such file or directory`);
			return;
		}
		let r = e.some((e) => e.startsWith("-") && e.includes("a")) ? n : n.filter((e) => !e.startsWith("."));
		this.write(`${r.map(Gi).join("  ")}\r\n`);
	}
	chdir(e) {
		let t = Wi(this.session.cwd, e[0] ?? "~");
		if (!Li[t]) {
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
			let e = Wi(this.session.cwd, t), n = Ri[e];
			if (n === void 0) {
				this.fail(Li[e] ? `cat: ${t}: Is a directory` : `cat: ${t}: No such file or directory`);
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
			let r = Wi(this.session.cwd, t), i = Ri[r];
			if (i === void 0) {
				this.fail(`${e}: cannot open '${t}' for reading: ${Li[r] ? "Is a directory" : "No such file or directory"}`);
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
				`  ${$.dim}(use "git add <file>..." to update what will be committed)${$.reset}`,
				`\t${$.red}modified:   src/main.py${$.reset}`,
				"",
				"no changes added to commit",
				""
			].join("\r\n"));
			return;
		}
		if (e[0] === "log") {
			this.write([
				`${$.yellow}9f2c1ab${$.reset} wire up the ingest handler`,
				`${$.yellow}3ad77e0${$.reset} cover the empty-body case`,
				`${$.yellow}b41e902${$.reset} scaffold the service`,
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
		this.write(`${$.magenta}✻${$.reset} ${$.dim}${t}${$.reset}\r\n`);
		for (let [e, t] of zi) {
			if (await this.wait(520), this.cancelled || this.readyState !== this.OPEN) return;
			this.write(`  ${$.cyan}⏺${$.reset} ${$.bold}${e}${$.reset}(${t})\r\n`);
		}
		await this.wait(420), !(this.cancelled || this.readyState !== this.OPEN) && this.write(`${$.green}✓${$.reset} done · ${zi.length + 1} turns · 6.4s · ${$.yellow}$0.0184${$.reset}\r\n`);
	}
};
function qi(e) {
	return ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e instanceof ArrayBuffer ? new Uint8Array(e) : null;
}
var Ji = null, Yi = {
	title: "Simulated computer shell",
	detail: "no computer attached"
}, Xi = Yi;
function Zi(e = {}) {
	let t = e.scheme ?? "mock-shell:";
	e.banner && (Xi = {
		...Yi,
		...e.banner
	});
	let n = globalThis.WebSocket;
	if (typeof n != "function") return () => {};
	if (Ji) Ji.count += 1;
	else {
		class e extends n {
			constructor(e, n) {
				let r = typeof e == "string" ? e : e.href;
				if (r.startsWith(t)) return new Ki(r);
				super(e, n);
			}
		}
		globalThis.WebSocket = e, Ji = {
			native: n,
			count: 1
		};
	}
	let r = !1;
	return () => {
		r || !Ji || (r = !0, --Ji.count, !(Ji.count > 0) && (globalThis.WebSocket = Ji.native, Ji = null, Xi = Yi, Vi.clear()));
	};
}
//#endregion
//#region src/components/compute/fixtures/mockTail.ts
var Qi = "mock-tail:", $i = (e) => ({
	type: "assistant",
	message: { content: [{
		type: "text",
		text: e
	}] }
}), ea = (e, t) => ({
	type: "assistant",
	message: { content: [{
		type: "tool_use",
		name: e,
		input: t
	}] }
}), ta = [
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
				data: $i("Reading the lockfile and resolving the dependency graph.")
			},
			{
				afterMs: 1300,
				data: ea("Bash", { command: "npm audit --json" })
			},
			{
				afterMs: 2100,
				data: $i("3 advisories: 1 high, 2 moderate. Checking whether the high one is reachable.")
			},
			{
				afterMs: 1700,
				data: ea("Grep", { pattern: "serialize-javascript" })
			},
			{
				afterMs: 2400,
				data: $i("Reachable from the report renderer only. Bumping it and pinning the transitive.")
			},
			{
				afterMs: 1400,
				data: ea("Edit", { file: "package.json" })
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
				data: $i("Pulling the last 40 CI runs.")
			},
			{
				afterMs: 1500,
				data: ea("Bash", { command: "gh run list --limit 40" })
			},
			{
				afterMs: 2300,
				data: $i("Two suites flap: session-epoch and the canary rollup. Both look time-dependent.")
			},
			{
				afterMs: 1900,
				data: ea("Read", { file: "src/lib/__tests__/session-epoch.test.ts" })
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
				data: $i("Dumping the live schema.")
			},
			{
				afterMs: 1600,
				data: ea("Bash", { command: "psql -c \"\\d+ public.*\"" })
			},
			{
				afterMs: 2400,
				data: $i("One table differs: environments has a column the checked-in DDL does not.")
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
], na = (...e) => ea("TodoWrite", { todos: e.map(([e, t, n]) => ({
	content: e,
	status: t,
	...n ? { activeForm: n } : {}
})) }), ra = [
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
				data: na([
					"Read the login route",
					"in_progress",
					"Reading the login route"
				], ["Add a limiter middleware", "pending"], ["Write tests", "pending"], ["Open a pull request", "pending"])
			},
			{
				afterMs: 900,
				data: ea("Read", { file_path: "src/routes/login.ts" })
			},
			{
				afterMs: 1100,
				data: na(["Read the login route", "completed"], [
					"Add a limiter middleware",
					"in_progress",
					"Adding the limiter middleware"
				], ["Write tests", "pending"], ["Open a pull request", "pending"])
			},
			{
				afterMs: 1300,
				data: ea("Edit", { file_path: "src/routes/login.ts" })
			},
			{
				afterMs: 1200,
				data: ea("Bash", { command: "npm test -- login" })
			},
			{
				afterMs: 1400,
				data: na(["Read the login route", "completed"], ["Add a limiter middleware", "completed"], ["Write tests", "completed"], [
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
function ia(e, t) {
	return `${Qi}//${e}${t ? `?script=${encodeURIComponent(t)}` : ""}`;
}
function aa(e) {
	let t = /script=([^&]+)/.exec(e)?.[1];
	if (t) {
		let e = [...ta, ...ra].find((e) => e.id === decodeURIComponent(t));
		if (e) return e;
	}
	let n = e.slice(10).replace(/^\/+/, "").split("?")[0] ?? "", r = 0;
	for (let e of n) r = r * 31 + e.charCodeAt(0) >>> 0;
	return ta[r % ta.length];
}
var oa = class {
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
		let n = aa(e), r = 0;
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
}, sa = null;
function ca(e = {}) {
	let t = e.scheme ?? "mock-tail:", n = globalThis.EventSource;
	if (sa) sa.count += 1;
	else {
		sa = {
			native: n,
			count: 1
		};
		let e = function(e, r) {
			if (typeof e == "string" && e.startsWith(t)) return new oa(e, r);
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
		sa && (--sa.count, !(sa.count > 0) && (sa.native ? globalThis.EventSource = sa.native : delete globalThis.EventSource, sa = null));
	};
}
//#endregion
export { ht as AGENT_PANE_KIND, $e as AGENT_STATUSES, Be as ATTENTION_ORDER, nt as AgentPane, Di as AgentRunProgress, li as AgentRunTree, N as COMPUTE_STATUS, je as COMPUTE_STORAGE_KEYS, xi as CommandOutputPane, Ei as ComputeDock, Ft as ComputeProvider, Br as ComputerLab, pi as ComputerWorkspace, fe as DEFAULT_IDLE_WINDOW_MS, lr as DEFAULT_KEYMAP, et as DEFAULT_PANE_KINDS, Lt as DETACH_BYTE, He as DOCK_STORAGE_KEY, qt as FLEET_STORAGE_KEY, ot as HEARTBEAT_MS, ge as LAB_LAYOUT_STORAGE_KEY, Et as LOGS_PANE_KIND, Ir as LabChooser, Vn as LabFleetRail, qn as LabHeader, ke as LabInstructContext, Yn as LabPaneToolbar, Nr as LabRail, Ht as LogsPane, lt as MAX_FRAME_BYTES, $t as MAX_RATIO, Ot as MAX_RETRIES, Gt as MAX_SHELLS, Qt as MIN_RATIO, Fi as MOCK_SHELL_SCHEME, ra as MOCK_TAIL_DEMO_SCRIPTS, Qi as MOCK_TAIL_SCHEME, ta as MOCK_TAIL_SCRIPTS, bi as MachinePresenceMenu, wr as PREVIEW_PANE_KIND, P as PaneStatusLine, Lr as PaneTreeView, jr as ProjectSummary, H as SHELL_CHANNEL, Nt as SHELL_PANE_KIND, ue as SHELL_STATUS, xt as ShellTerminal, it as TAIL_PANE_KIND, cr as TMUX_LEADER, gt as TailPane, le as UNASSIGNED_PROJECT_ID, Ai as WORKSPACE_ENTRY_CAP, Oi as WORKSPACE_FIND_COMMAND, ki as WORKSPACE_GIT_COMMAND, sr as WorkspacePane, Kt as agentElapsedMs, Sn as agentOutputPane, he as agentRunEventSource, Je as agentRunFrame, xn as agentRunPane, Te as agentRunRows, tt as appendTailFrame, yn as arrangePanes, ji as buildWorkspaceTree, L as byAttention, Ue as byteRate, Ye as clearComputeStorage, _e as clockTime, pt as closeAdvice, an as closePane, rt as closeShell, Ni as countDescendants, nn as countPanes, Ee as createComputeClient, Bt as currentRun, Ut as cycleLayout, dn as cyclePane, We as cycleShell, Fn as defaultKindFor, at as deliveryStep, Ge as elapsed, fn as enclosingSplit, dt as encodeFrame, B as encodeResize, zt as exhaustedAdvice, Wt as exitCodeOf, F as expiryPressure, tn as findLeaf, Ct as fixtureComputers, mt as fixtureMachines, ft as fixtureModels, V as fixtureRuntimeStatus, U as fixtureWorkspace, ve as focusShell, Xe as formatAgentElapsed, Ae as formatAgentTokens, be as formatRate, ce as formatTokens, Fr as fuzzyScore, St as gateStep, Vt as getDock, pr as groupBindings, Bn as groupQuickLine, ct as hasAgent, Zi as installMockShellSocket, ca as installMockTailSource, ur as isLeaderKey, It as isLocalComputer, Pn as kindsFor, mr as labelFor, R as latestPlan, cn as layoutRects, Z as listLeaves, en as makeLeaf, fr as matchBinding, dr as matchLeaderBinding, Tt as matchesQuery, gi as memorySummary, Hi as mockShellUrl, ia as mockTailUrl, un as neighborPane, In as nextKind, Cn as openBeside, Ke as openOutputTab, xe as openShell, Rt as parsePlan, Ie as pendingQuestion, _i as providerSummary, Ln as quotaUsage, pn as ratioOf, ye as reconcileDock, Dt as reduceTailFrame, Le as reportShellStatus, Nn as resolveKind, M as rollUpProjects, Qe as runInstructionAsTasks, bt as selectShellByIndex, me as setDockVisible, vt as setGeometry, Ne as setMode, on as setRatio, de as shortModelName, Fe as showsAllPanes, rn as splitPane, I as statusOf, yt as stepLevel, pe as stepSource, ze as subscribeDock, Mt as summarizeFleet, st as summarizeTool, Ce as toggleFloating, ut as toolStep, sn as updateLeaf, wt as useCompute, Oe as useComputeFleet, jt as useComputeOptional, j as useComputeProjects, Pt as useComputeTail, kt as useComputeTask, Ze as useLabInstruct, Mn as useLabLayout, se as useProjectRollups, Pi as visibleRows };
