import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { t as r } from "./ProgressBar-CDn7np23.js";
import { t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./Text-CNzUNZwm.js";
import { B as o, Ct as s, G as c, H as l, X as u, ct as d, g as f, h as p, k as m, p as h, q as g, st as _, tt as v, x as y, z as b } from "./Icons-CnBzfq1Z.js";
import { t as x } from "./SectionLabel-BcmPjgwG.js";
import { t as S } from "./InlinePopover-DdtJXDV7.js";
import { t as C } from "./SearchInput-OINATXPH.js";
import { t as w } from "./DropdownMenu-g9hDTieS.js";
import { t as ee } from "./TitledFrame-Bi35FF7j.js";
import { t as te } from "./DotMeter-DmKV4V_H.js";
import { t as T } from "./StatusDot-Bewx0y-8.js";
import { t as ne } from "./LogStream-D9wW0f7_.js";
import { t as re } from "./InlinePlaceholder-CXgfNNGz.js";
import { n as E } from "./FloatingPanel-DMzrngfC.js";
import { a as ie, i as ae, n as oe, r as D, t as O } from "./useComputeProjects-ZSazDRet.js";
import { a as k, i as A, n as j, o as se, r as ce, s as M, t as le } from "./PaneStatusLine-BBCWpzyK.js";
import { $ as ue, A as N, At as de, B as fe, C as pe, Ct as me, D as P, Dt as F, E as he, Et as ge, F as _e, Ft as ve, G as ye, H as be, I as xe, It as Se, J as I, K as Ce, L as we, Lt as Te, M as Ee, Mt as De, N as Oe, Nt as ke, O as Ae, Ot as je, P as Me, Pt as Ne, Q as Pe, R as Fe, Rt as Ie, S as Le, St as Re, T as ze, Tt as Be, U as Ve, V as He, W as Ue, X as We, Y as Ge, Z as Ke, _ as qe, _t as Je, a as Ye, at as L, b as R, bt as z, c as Xe, ct as Ze, d as Qe, dt as $e, et, f as tt, ft as nt, g as rt, gt as it, h as at, ht as ot, i as st, it as ct, j as lt, jt as ut, k as dt, kt as ft, l as pt, lt as mt, m as B, mt as ht, n as gt, nt as _t, o as V, ot as vt, p as yt, pt as bt, q as xt, r as H, rt as St, s as Ct, st as wt, t as Tt, tt as Et, u as Dt, ut as Ot, v as kt, vt as At, w as U, wt as jt, x as Mt, xt as Nt, y as Pt, yt as Ft, z as It } from "./ComputeContext-BR95WvbO.js";
import { Fragment as Lt, memo as Rt, useCallback as W, useEffect as G, useMemo as K, useRef as q, useState as J, useSyncExternalStore as zt } from "react";
import { Fragment as Bt, jsx as Y, jsxs as X } from "react/jsx-runtime";
//#region src/components/compute/lib/paneTree.ts
var Vt = .1, Ht = .9;
function Ut(e, t, n) {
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
function Wt(e, t) {
	return Z(e).find((e) => e.id === t) ?? null;
}
function Gt(e) {
	return Z(e).length;
}
function Kt(e, t, n, r, i) {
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
function qt(e, t) {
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
function Jt(e, t, n) {
	let r = Math.min(Ht, Math.max(Vt, n)), i = (e) => e.kind === "leaf" ? e : e.id === t ? {
		...e,
		ratio: r
	} : {
		...e,
		a: i(e.a),
		b: i(e.b)
	};
	return i(e);
}
function Yt(e, t, n) {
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
function Xt(e, t = {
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
		return [...Xt(e.a, {
			...t,
			width: n
		}), ...Xt(e.b, {
			...t,
			x: t.x + n,
			width: t.width - n
		})];
	}
	let i = t.height * r;
	return [...Xt(e.a, {
		...t,
		height: i
	}), ...Xt(e.b, {
		...t,
		y: t.y + i,
		height: t.height - i
	})];
}
function Zt(e, t = {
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
		...Zt(e.a, o),
		...Zt(e.b, s)
	];
}
function Qt(e, t, n) {
	let r = Xt(e), i = r.find((e) => e.id === t);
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
function $t(e, t, n) {
	let r = Xt(e);
	if (r.length < 2) return null;
	let i = r.findIndex((e) => e.id === t);
	return i < 0 ? r[0]?.id ?? null : r[(i + n + r.length) % r.length]?.id ?? null;
}
function en(e, t, n) {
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
function tn(e, t) {
	return e.kind === "leaf" ? null : e.id === t ? e.ratio : tn(e.a, t) ?? tn(e.b, t);
}
function nn(e, t, n) {
	let [r, ...i] = e;
	if (!r) throw Error("chain() needs at least one pane");
	if (i.length === 0) return r;
	let a = Math.min(Ht, Math.max(Vt, 1 / e.length));
	return {
		kind: "split",
		id: n(),
		direction: t,
		ratio: a,
		a: r,
		b: nn(i, t, n)
	};
}
function rn(e, t, n) {
	let r = Z(e);
	if (r.length < 2) return e;
	if (t === "rows") return nn(r, "column", n);
	if (t === "columns") return nn(r, "row", n);
	if (t === "grid") {
		let e = [];
		for (let t = 0; t < r.length; t += 2) e.push(nn(r.slice(t, t + 2), "row", n));
		return nn(e, "column", n);
	}
	let [i, ...a] = r;
	return {
		kind: "split",
		id: n(),
		direction: "row",
		ratio: .5,
		a: i,
		b: nn(a, "column", n)
	};
}
//#endregion
//#region src/components/compute/lib/labView.ts
function an(e, t = {}) {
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
		...t.events ? { events: t.events } : {}
	};
}
function on(e, t) {
	let n = e.panes.filter((e, t, n) => n.findIndex((t) => t.id === e.id) === t).map((e) => Ut(e.id, e.computerId ?? "", e.kindId ?? "")), r = n[0];
	if (!r) return null;
	let i = e.arrangement ?? "grid", a = t ? Z(t.root).map((e) => e.id) : [], o = a.length === n.length && n.every((e) => a.includes(e.id)), s = null;
	if (t && t.arrangement === i && o) s = t.root;
	else if (t && i === "custom") {
		s = t.root;
		for (let e of a) !n.some((t) => t.id === e) && Z(s).length > 1 && (s = qt(s, e));
		n.some((e) => Wt(s, e.id)) || (s = r);
		for (let e of n) {
			if (Wt(s, e.id)) continue;
			let t = Z(s);
			s = Kt(s, t[t.length - 1].id, t.length % 2 ? "row" : "column", e, `split-${e.id}`);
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
		s = rn(e, i === "custom" ? "grid" : i, () => `view-${i}-${t++}`);
	}
	for (let e of n) s = Yt(s, e.id, {
		computerId: e.computerId,
		kindId: e.kindId
	});
	return s;
}
function sn(e, t) {
	return e === "rows" ? t : e === "columns" ? 1 : e === "main" ? Math.max(1, t - 1) : Math.ceil(t / 2);
}
//#endregion
//#region src/components/compute/hooks/useLabLayout.ts
var cn = 0, ln = (e) => `${e}-${(cn += 1).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
function un() {
	let e = {
		windows: [],
		activeWindowId: null,
		activePaneId: null,
		zoomedPaneId: null
	};
	try {
		let t = globalThis.localStorage?.getItem(Se);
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
function dn(e, t) {
	let n = on(e, t);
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
function fn(e, t, n, r) {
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
function pn(e) {
	let [t, n] = J(un), [r, i] = J(null), a = e?.view, o = K(() => a ? dn(a, r) : t, [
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
		d && (u === "custom" || t === "arrange") && i({
			root: d,
			arrangement: u
		});
		let f = fn(c, o, a.view, u);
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
			globalThis.localStorage?.setItem(Se, JSON.stringify(o));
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
		let r = Ut(ln("pane"), t, n);
		f((t) => {
			let n = o.activePaneId && Wt(t, o.activePaneId) ? o.activePaneId : Z(t)[0]?.id;
			return n ? Kt(t, n, e, r, ln("split")) : t;
		}, "add", () => ({
			activePaneId: r.id,
			zoomedPaneId: null
		}), "custom");
	}, [f, o.activePaneId]), h = W(() => {
		c((e) => {
			let t = e.windows.find((t) => t.id === e.activeWindowId) ?? e.windows[0];
			if (!t || !e.activePaneId) return e;
			if (Gt(t.root) <= 1) {
				let n = e.windows.filter((e) => e.id !== t.id), r = n[0] ?? null;
				return {
					windows: n,
					activeWindowId: r?.id ?? null,
					activePaneId: r ? Z(r.root)[0]?.id ?? null : null,
					zoomedPaneId: null
				};
			}
			let n = qt(t.root, e.activePaneId), r = Z(n);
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
	}, [c]), g = W((e, t) => f((n) => Yt(n, e, { computerId: t }), "computer"), [f]), _ = W((e, t) => f((n) => Yt(n, e, { kindId: t }), "kind"), [f]), v = W((e, t) => f((n) => Jt(n, e, t), "resize"), [f]), y = W((e) => {
		c((t) => {
			let n = t.windows.find((e) => e.id === t.activeWindowId) ?? t.windows[0];
			if (!n || !t.activePaneId) return t;
			let r = Qt(n.root, t.activePaneId, e);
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
			let r = $t(n.root, t.activePaneId, e);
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
	}, [c]), S = W((e) => f((t) => rn(t, e, () => ln("split")), "arrange", () => ({ zoomedPaneId: null }), e), [f]), C = W((e, t) => {
		let n = Ut(ln("pane"), e, t), r = {
			id: ln("win"),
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
	}, [c]), T = W((e, t) => {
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
			let r = Ut(ln("pane"), e, t), i = {
				id: ln("win"),
				root: r
			};
			return {
				windows: [i],
				activeWindowId: i.id,
				activePaneId: r.id,
				zoomedPaneId: null
			};
		}, "ignore");
	}, [c]), ne = W((e) => {
		let t = new Set(e);
		c((e) => {
			let n = !1, r = [];
			for (let i of e.windows) {
				let e = i.root;
				for (let r of Z(i.root)) t.has(r.computerId) || (n = !0, e = Gt(e) <= 1 ? e : qt(e, r.id));
				if (Gt(e) === 1 && !t.has(Z(e)[0].computerId)) {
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
		ensureSeeded: T,
		reconcile: ne
	};
}
//#endregion
//#region src/components/compute/lib/paneKinds.ts
function mn(e, t) {
	return e.find((e) => e.id === t) ?? e[0] ?? null;
}
function hn(e, t) {
	return t ? e.filter((e) => !e.appliesTo || e.appliesTo(t)) : [...e];
}
function gn(e, t) {
	return hn(e, t)[0] ?? e[0] ?? null;
}
function _n(e, t, n) {
	let r = n ? hn(e, n) : e;
	return r.length === 0 ? null : r[(r.findIndex((e) => e.id === t) + 1) % r.length] ?? null;
}
function vn(e, t, n) {
	return t.filter((t) => mn(e, t)?.quota === n).length;
}
//#endregion
//#region src/components/compute/components/LabFleetRail.tsx
var yn = {
	provisioning: "text-info",
	waiting: "text-warning",
	running: "text-primary",
	error: "text-danger",
	idle: "text-success",
	stopped: "text-text-tertiary"
};
function bn(e, t) {
	return t || !Number.isInteger(e) ? `$${e.toFixed(2)}` : `$${e.toFixed(0)}`;
}
function xn(e, t) {
	let n = [`${t} ${t === 1 ? "computer" : "computers"}`], r = e.spentUsd ?? e.liveSpendUsd;
	return typeof e.budgetUsd == "number" && e.budgetUsd > 0 ? n.push(`${bn(r, !0)} / ${bn(e.budgetUsd, !1)}`) : r > 0 && n.push(bn(r, !0)), e.botCount && n.push(`${e.botCount} ${e.botCount === 1 ? "bot" : "bots"}`), n.join(" · ");
}
function Sn({ computers: t, activeComputerId: n, openComputerIds: r, selectedIds: i, onSelect: a, onOpenInPane: o, statusFilter: s = null, onStatusFilterChange: c, tab: l, onTabChange: u, onCreate: d, className: f }) {
	let [h, g] = J("computers"), _ = l ?? h, b = (e) => {
		g(e), u?.(e);
	}, [x, S] = J(""), [ee, te] = J(/* @__PURE__ */ new Set()), T = K(() => new Set(r), [r]), ne = H(), re = ne?.projects ?? [], E = ne?.projectsAbsent ?? !0, ie = K(() => {
		let e = re.filter((e) => e.id !== "__unassigned__" && e.computers.length > 0);
		if (E || e.length === 0) return [{
			id: "__all",
			name: "",
			quickLine: "",
			computers: t
		}];
		let n = e.map((e) => ({
			id: e.id,
			name: e.name,
			quickLine: xn(e, e.computers.length),
			computers: e.computers
		})), r = new Set(n.flatMap((e) => e.computers.map((e) => e.id))), i = t.filter((e) => !r.has(e.id));
		if (i.length > 0) {
			let e = re.find((e) => e.id === O);
			n.push({
				id: O,
				name: "Unassigned",
				quickLine: xn({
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
		re,
		E,
		t
	]), ae = K(() => {
		let e = /* @__PURE__ */ new Map(), t = 0;
		for (let n of ie) for (let r of n.computers) e.set(r.id, t += 1);
		return e;
	}, [ie]), oe = W((e) => Pe(e, x) && (!s || M(e) === s), [x, s]), D = K(() => t.filter(We).sort(Ge), [t]), k = [{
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
			label: A[e].label,
			checked: s === e,
			onSelect: () => c?.(s === e ? null : e)
		}))]
	}], j = t.length === 0, se = /* @__PURE__ */ X("div", {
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
				children: [/* @__PURE__ */ Y(Cn, {
					selected: _ === "computers",
					onSelect: () => b("computers"),
					icon: /* @__PURE__ */ Y(y, { size: 14 }),
					label: "Computers",
					count: t.length
				}), /* @__PURE__ */ Y(Cn, {
					selected: _ === "agents",
					onSelect: () => b("agents"),
					icon: /* @__PURE__ */ Y(v, { size: 14 }),
					label: "Agents",
					count: D.length
				})]
			}),
			/* @__PURE__ */ X("div", {
				className: "flex items-center gap-1.5 px-2 py-2 shrink-0",
				children: [/* @__PURE__ */ Y(C, {
					value: x,
					onChange: S,
					onClear: () => S(""),
					placeholder: "Find computer or agent…",
					className: "flex-1 min-w-0"
				}), c && /* @__PURE__ */ Y(w, {
					trigger: /* @__PURE__ */ Y(m, { size: 14 }),
					triggerLabel: "Filter by status",
					triggerTitle: s ? `Showing ${A[s].label}` : "Filter by status",
					triggerClassName: e(s && "text-primary border-primary"),
					align: "end",
					sections: k,
					"data-testid": "lab-fleet-filter"
				})]
			}),
			_ === "computers" ? /* @__PURE__ */ Y(wn, {
				label: "computers",
				emptyState: j ? se : void 0,
				children: ie.map((t) => {
					let r = t.computers.filter(oe);
					if (r.length === 0) return null;
					let s = ee.has(t.id) && !x;
					return /* @__PURE__ */ X("div", {
						role: "presentation",
						children: [t.name && /* @__PURE__ */ X("button", {
							"data-ui-part": "",
							type: "button",
							tabIndex: -1,
							"aria-expanded": !s,
							onClick: () => te((e) => {
								let n = new Set(e);
								return n.has(t.id) ? n.delete(t.id) : n.add(t.id), n;
							}),
							"data-testid": "lab-fleet-group",
							className: "w-full flex items-start gap-1.5 px-2 pt-2.5 pb-1 text-left bg-transparent border-none cursor-pointer hover:bg-surface-hover",
							children: [/* @__PURE__ */ Y(p, {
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
						}), !s && r.map((e) => /* @__PURE__ */ Y(Tn, {
							computer: e,
							number: ae.get(e.id) ?? 0,
							active: e.id === n,
							selected: i?.has(e.id) ?? !1,
							open: T.has(e.id),
							onSelect: a,
							onOpenInPane: o
						}, e.id))]
					}, t.id);
				})
			}) : /* @__PURE__ */ Y(wn, {
				label: "agents",
				children: D.filter(oe).map((e) => /* @__PURE__ */ Y(Tn, {
					computer: e,
					number: ae.get(e.id) ?? 0,
					active: e.id === n,
					selected: i?.has(e.id) ?? !1,
					open: T.has(e.id),
					onSelect: a,
					onOpenInPane: o,
					showTask: !0
				}, e.id))
			})
		]
	});
}
function Cn({ selected: t, onSelect: n, icon: r, label: i, count: a }) {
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
function wn({ label: e, children: t, emptyState: n }) {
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
function Tn({ computer: t, number: n, active: r, selected: i, open: a, onSelect: s, onOpenInPane: c, showTask: l = !1 }) {
	let u = M(t), f = A[u], p = Ke(t);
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
			title: `${t.label} — ${f.label}${t.currentTask ? ` · ${t.currentTask}` : ""}`,
			onClick: (e) => s(t, { toggle: e.metaKey || e.ctrlKey }),
			onAuxClick: (e) => {
				e.button === 1 && c && (e.preventDefault(), c(t));
			},
			onKeyDown: (e) => {
				e.key === "Enter" && (e.metaKey || e.ctrlKey) && c && (e.preventDefault(), c(t));
			},
			className: e("min-w-0 flex-1 text-left flex items-start gap-2 pl-2 pr-1 py-1.5 border-l-2 cursor-pointer bg-transparent border-y-0 border-r-0", "focus:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-inset", r ? "border-primary" : i ? "border-border-emphasis" : "border-transparent"),
			children: [
				/* @__PURE__ */ Y("span", {
					className: "w-5 shrink-0 text-right text-xs text-text-tertiary tabular-nums leading-5",
					children: n
				}),
				/* @__PURE__ */ Y("span", {
					className: "w-3.5 shrink-0 flex justify-center leading-5 pt-[5px]",
					children: p ? /* @__PURE__ */ Y(o, {
						size: 14,
						"aria-label": `laptop · ${f.label}`,
						className: e("-mt-[2px]", yn[u])
					}) : /* @__PURE__ */ Y(T, {
						size: "xs",
						color: f.color,
						pulse: f.pulse,
						"aria-label": f.label
					})
				}),
				/* @__PURE__ */ X("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ Y("span", {
						className: e("block text-sm leading-5 truncate font-mono", r ? "text-text-primary font-semibold" : "text-text-secondary"),
						children: t.label
					}), l && /* @__PURE__ */ X("span", {
						className: "block text-xs text-text-tertiary truncate",
						children: [/* @__PURE__ */ Y("span", {
							className: e("font-semibold", yn[u]),
							children: f.label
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
		}), c && /* @__PURE__ */ Y("button", {
			"data-ui-part": "",
			type: "button",
			tabIndex: -1,
			onClick: () => c(t),
			"aria-label": `Open ${t.label} in a new pane`,
			title: "Open in a new pane",
			className: e("px-2 shrink-0 bg-transparent border-none cursor-pointer text-text-tertiary hover:text-primary", r ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"),
			children: /* @__PURE__ */ Y(d, { size: 13 })
		})]
	});
}
//#endregion
//#region src/components/compute/components/LabWorkspaceChrome.tsx
var En = [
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
], Dn = {
	waiting: "needsYou",
	running: "running",
	provisioning: "provisioning",
	error: "error"
};
function On({ title: r, summary: i, statusFilter: a, onStatusFilter: o, canCreate: s, onCreate: c, onKeys: l, keysOpen: u, keysChord: d, actions: f, leaderLabel: p }) {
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
				children: En.map(({ status: t, word: r, tone: s, hint: c, onlyWhenPresent: l }) => {
					let u = i[Dn[t]] ?? 0, d = a === t;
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
			p && /* @__PURE__ */ Y("span", {
				"data-testid": "leader-armed",
				className: "animate-pulse",
				children: /* @__PURE__ */ X(n, {
					size: "sm",
					tone: "caution",
					children: [p, " …"]
				})
			}),
			s && /* @__PURE__ */ X(t, {
				size: "sm",
				variant: "primary",
				onClick: c,
				"data-testid": "lab-create",
				children: [/* @__PURE__ */ Y(_, { size: 14 }), " Computer"]
			}),
			/* @__PURE__ */ X(t, {
				size: "sm",
				variant: "secondary",
				onClick: l,
				"aria-pressed": u,
				title: `Keyboard shortcuts${d ? ` · ${d}` : ""}`,
				"data-testid": "lab-keys",
				children: [/* @__PURE__ */ Y(b, { size: 14 }), " Keys"]
			}),
			f
		]
	});
}
function kn({ label: t, onClick: n, pressed: r, disabled: i, children: a, testId: o }) {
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
function An({ panes: t, onFocusPane: n, onAddPane: r, canAddPane: i, shellsOpen: a, maxShells: o, onArrange: d, zoomed: f, onToggleZoom: p, moreSections: m, field: h }) {
	return /* @__PURE__ */ X("div", {
		"data-testid": "lab-pane-toolbar",
		className: "flex items-center gap-1.5 px-2 py-1.5 shrink-0",
		children: [
			/* @__PURE__ */ Y(w, {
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
			/* @__PURE__ */ Y(kn, {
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
			h && /* @__PURE__ */ Y(kn, {
				label: "Type an instruction ( / )",
				onClick: h.onToggle,
				pressed: h.open,
				testId: "lab-instruction-toggle",
				children: /* @__PURE__ */ Y(b, { size: 14 })
			}),
			(!h || a > 0) && /* @__PURE__ */ X("span", {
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
			/* @__PURE__ */ Y(kn, {
				label: "Arrange as a list",
				onClick: () => d("rows"),
				testId: "lab-arrange-rows",
				children: /* @__PURE__ */ Y(l, { size: 14 })
			}),
			/* @__PURE__ */ Y(kn, {
				label: "Arrange as a split",
				onClick: () => d("main"),
				testId: "lab-arrange-main",
				children: /* @__PURE__ */ Y(s, { size: 14 })
			}),
			/* @__PURE__ */ Y(kn, {
				label: f ? "Restore panes" : "Expand the focused pane",
				onClick: p,
				pressed: f,
				testId: "lab-zoom",
				children: /* @__PURE__ */ Y(c, { size: 14 })
			}),
			/* @__PURE__ */ Y(w, {
				trigger: /* @__PURE__ */ Y(u, { size: 14 }),
				triggerLabel: "More lab commands",
				align: "end",
				sections: m,
				"data-testid": "lab-more-menu"
			})
		]
	});
}
var jn = {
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
}, Mn = {
	queued: {
		label: "Queued",
		tone: "neutral"
	},
	running: jn.running,
	waiting: jn.waiting,
	done: {
		label: "Done",
		tone: "success"
	},
	failed: {
		label: "Failed",
		tone: "danger"
	},
	stopped: jn.stopped
}, Nn = {
	queued: "text-code-comment",
	running: "text-code-blue",
	waiting: "text-code-peach",
	done: "text-code-green",
	failed: "text-code-red",
	stopped: "text-code-comment"
}, Pn = {
	provisioning: "queued",
	running: "running",
	waiting: "waiting",
	idle: "done",
	error: "failed",
	stopped: "stopped"
}, Fn = "h-6 w-6 inline-flex items-center justify-center rounded bg-transparent border-none cursor-pointer text-code-comment hover:text-code-text hover:bg-code-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-code-blue";
function In({ state: e, startedAt: t, endedAt: n }) {
	let r = lt(!n), i = xe({
		state: e,
		startedAt: t,
		endedAt: n
	}, r);
	return i == null ? null : /* @__PURE__ */ Y("span", {
		"data-testid": "lab-pane-time",
		className: "tabular-nums text-code-subtle",
		children: He(i)
	});
}
function Ln({ parts: e }) {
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
		}), /* @__PURE__ */ Y(Ln, { parts: n })]
	});
}
function Rn({ computer: t, kind: n, kinds: r, onSwitchKind: i, active: a, zoomed: o, onClose: s, onToggleZoom: l, moreSections: d, state: p, badge: m, number: h, context: _ = [], actions: v, startedAt: y, endedAt: b, stuck: x = !1 }) {
	let S = x ? "Stuck" : m, C = x ? "text-code-peach" : Nn[p];
	return /* @__PURE__ */ X("header", {
		"data-testid": "lab-pane-header",
		title: [
			t.label,
			S,
			..._
		].join(" · "),
		className: "relative shrink-0 h-7 flex items-center pl-2 pr-0.5 border-b border-code-border bg-code-panel text-[12px] leading-none whitespace-nowrap",
		children: [
			h != null && /* @__PURE__ */ Y(Ee, {
				value: h,
				active: a,
				tone: "code"
			}),
			/* @__PURE__ */ Y("span", {
				className: "min-w-0 truncate leading-5 mx-2 font-semibold text-code-text",
				children: t.label
			}),
			/* @__PURE__ */ Y("span", {
				"aria-hidden": "true",
				className: e("shrink-0 h-1.5 w-1.5 rounded-full bg-current", C, p === "running" && !x && "animate-pulse motion-reduce:animate-none")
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
						className: e("shrink-0 pl-1.5", C),
						children: S
					}),
					/* @__PURE__ */ Y(Ln, { parts: _ })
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
							onClick: l,
							className: Fn,
							"aria-label": o ? `Restore ${t.label}` : `Expand ${t.label}`,
							title: o ? "Restore" : "Expand",
							children: Y(o ? g : c, { size: 13 })
						}), /* @__PURE__ */ Y(w, {
							trigger: /* @__PURE__ */ Y(u, { size: 13 }),
							triggerLabel: `More for ${t.label}`,
							triggerVariant: "link",
							triggerClassName: Fn,
							align: "end",
							sections: [{
								label: "Show as",
								items: r.map((e) => ({
									label: e.title ?? e.label,
									icon: e.icon,
									active: e.id === n.id,
									onSelect: () => i(e)
								}))
							}, ...d]
						})]
					}),
					v != null && v !== !1 && /* @__PURE__ */ Y("span", {
						className: "inline-flex items-center pr-1.5 text-code-comment [&_button]:h-6 [&_button]:w-6 [&_button]:min-h-0 [&_svg]:size-3.5",
						children: v
					}),
					y && /* @__PURE__ */ Y(In, {
						state: p,
						startedAt: y,
						endedAt: b ?? null
					})
				]
			}),
			/* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: s,
				className: e(Fn, "shrink-0 ml-1"),
				"aria-label": `Close ${t.label}`,
				title: `Close ${t.label}`,
				children: /* @__PURE__ */ Y(f, { size: 13 })
			})
		]
	});
}
function zn({ children: e }) {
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
function Bn({ computer: t, kind: r, kinds: i, onSwitchKind: a, active: o, zoomed: s, broadcasting: l, models: d, onFocus: p, onClose: m, onToggleZoom: h, moreSections: g, state: _, showUnknown: v = !0, mode: y, compact: b = !1, graphite: x = !1, number: S, context: C, actions: ee, startedAt: te, endedAt: ne, stuck: re, overlay: E, pulse: ie, waiting: ae, onDecide: oe, children: D }) {
	let O = M(t), k = A[O], se = _ ? Mn[_] : jn[O];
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
		onMouseDown: p,
		onFocusCapture: p,
		className: e("@container flex flex-col flex-1 min-w-0 min-h-0 h-full rounded-lg border overflow-hidden bg-surface", o ? "border-primary" : "border-border", (b || ie) && "group/pane relative", (b || x) && "bg-code-bg"),
		children: [
			b ? /* @__PURE__ */ Y(Rn, {
				computer: t,
				kind: r,
				kinds: i,
				onSwitchKind: a,
				active: o,
				zoomed: s,
				onClose: m,
				onToggleZoom: h,
				moreSections: g,
				number: S,
				context: C,
				actions: ee,
				startedAt: te,
				endedAt: ne,
				stuck: re,
				state: _ ?? Pn[O],
				badge: se.label
			}) : /* @__PURE__ */ X("header", {
				className: "shrink-0 flex flex-col gap-0.5 px-2.5 py-1.5 border-b border-border",
				children: [/* @__PURE__ */ X("div", {
					className: "flex items-center gap-1.5 min-w-0",
					children: [
						/* @__PURE__ */ Y(w, {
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
						/* @__PURE__ */ Y(T, {
							size: "xs",
							color: _ === "queued" ? "var(--color-text-tertiary)" : k.color,
							pulse: _ !== "queued" && k.pulse,
							"aria-label": _ ? se.label : k.label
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
								tone: se.tone,
								outline: "soft",
								children: se.label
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
							onClick: h,
							"aria-label": s ? `Restore ${t.label}` : `Expand ${t.label}`,
							title: s ? "Restore" : "Expand",
							className: "hidden @[16rem]:inline-flex p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-text-primary hover:bg-surface-hover",
							children: /* @__PURE__ */ Y(c, { size: 13 })
						}),
						/* @__PURE__ */ Y(w, {
							trigger: /* @__PURE__ */ Y(u, { size: 13 }),
							triggerLabel: `More for ${t.label}`,
							triggerVariant: "link",
							align: "end",
							sections: g
						}),
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: m,
							"aria-label": `Close pane ${t.label}`,
							title: "Close pane",
							className: "p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-danger hover:bg-surface-hover",
							children: /* @__PURE__ */ Y(f, { size: 13 })
						})
					]
				}), /* @__PURE__ */ Y(j, {
					variant: "meta",
					computer: t,
					models: d,
					broadcasting: l,
					showUnknown: v,
					mode: y === null ? "" : y ?? r.statusMode ?? r.label,
					"data-testid": "lab-pane-meta"
				})]
			}),
			/* @__PURE__ */ X("div", {
				className: e("flex-1 min-h-0 flex flex-col", b && "relative"),
				children: [D, b && E != null && E !== !1 && /* @__PURE__ */ Y(zn, { children: E })]
			}),
			ae && /* @__PURE__ */ Y(Me, {
				waiting: ae,
				name: t.label,
				onDecide: oe
			}),
			/* @__PURE__ */ Y(Oe, { pulse: ie })
		]
	});
}
//#endregion
//#region src/components/compute/lib/keymap.ts
var Vn = {
	key: "b",
	ctrl: !0,
	label: "⌃B"
}, Hn = [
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
function Un(e, t) {
	return !e || e.key.toLowerCase() !== t.key.toLowerCase() ? !1 : !!e.ctrl === t.ctrlKey && !!e.meta === t.metaKey && !!e.alt === t.altKey;
}
function Wn(e, t) {
	let n = t.key.toLowerCase();
	return e.find((e) => e.leaderKey && e.leaderKey.toLowerCase() === n)?.command ?? null;
}
function Gn(e, t) {
	let n = t.metaKey || t.ctrlKey;
	for (let r of e) if (r.key.toLowerCase() === t.key.toLowerCase() && !!(r.meta || r.ctrl) === n && !!r.shift === t.shiftKey && !!r.alt === t.altKey) return r.command;
	return null;
}
function Kn(e) {
	return [
		"panes",
		"navigate",
		"lab"
	].map((t) => ({
		group: t,
		bindings: e.filter((e) => e.group === t)
	})).filter((e) => e.bindings.length > 0);
}
function qn(e, t) {
	return e.find((e) => e.command === t)?.label ?? null;
}
//#endregion
//#region src/components/compute/lib/chromeTokens.ts
var Jn = {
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
function Yn(e) {
	return e === "app" ? Jn : void 0;
}
//#endregion
//#region src/components/compute/components/PaneField.tsx
var Xn = 4, Zn = 17, Qn = 10, $n = (e) => `${Math.round(e * 1e5) / 1e3}%`;
function er({ node: t, expandedPaneId: n = null, renderLeaf: r, onRatioChange: i, rows: a = 1, className: o }) {
	let s = q(null), c = new Map(Z(t).map((e) => [e.id, e])), l = Xt(t).sort((e, t) => e.id < t.id ? -1 : 1), u = n != null && c.has(n) ? n : null, d = W((e, t) => {
		e.preventDefault();
		let n = t.direction === "row", r = (e) => {
			let r = s.current?.getBoundingClientRect();
			if (!r?.width || !r.height) return;
			let a = n ? (e.clientX - r.left) / r.width - t.x : (e.clientY - r.top) / r.height - t.y;
			i(t.id, Math.min(Ht, Math.max(Vt, a / (n ? t.width : t.height))));
		}, a = () => {
			globalThis.removeEventListener("pointermove", r), globalThis.removeEventListener("pointerup", a), globalThis.removeEventListener("pointercancel", a);
		};
		globalThis.addEventListener("pointermove", r), globalThis.addEventListener("pointerup", a), globalThis.addEventListener("pointercancel", a);
	}, [i]), f = a > 2 && !u;
	return /* @__PURE__ */ Y("div", {
		"data-testid": "lab-pane-field",
		className: e("min-h-0 min-w-0 overflow-x-hidden", f ? "overflow-y-auto" : "overflow-hidden", o),
		children: /* @__PURE__ */ X("div", {
			ref: s,
			className: "relative w-full",
			style: { height: f ? `max(100%, ${a * (a > 3 ? Zn : Qn)}rem)` : "100%" },
			children: [l.map((t) => {
				let n = t.id === u, i = u != null && !n, a = (e, t) => {
					let n = e > 1e-6 ? Xn : 0, r = e + t < 1 - 1e-6 ? Xn : 0;
					return {
						start: `calc(${$n(e)} + ${n}px)`,
						size: `calc(${$n(t)} - ${n + r}px)`
					};
				}, o = a(t.x, t.width), s = a(t.y, t.height);
				return /* @__PURE__ */ Y("div", {
					className: e("absolute flex", i && "invisible"),
					style: n ? { inset: 0 } : {
						left: o.start,
						width: o.size,
						top: s.start,
						height: s.size
					},
					children: r(c.get(t.id))
				}, t.id);
			}), !u && Zt(t).map((t) => {
				let n = t.direction === "row", r = Math.round(t.ratio * 1e3) / 10;
				return /* @__PURE__ */ Y("div", {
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
						left: `calc(${$n(t.x + t.width * t.ratio)} - ${Xn}px)`,
						top: $n(t.y),
						height: $n(t.height)
					} : {
						top: `calc(${$n(t.y + t.height * t.ratio)} - ${Xn}px)`,
						left: $n(t.x),
						width: $n(t.width)
					}
				}, t.id);
			})]
		})
	});
}
//#endregion
//#region src/components/compute/components/ProjectSummary.tsx
function tr(e) {
	let t = Math.max(0, Math.round(e / 6e4));
	return t < 60 ? `${t}m` : `${Math.floor(t / 60)}h ${String(t % 60).padStart(2, "0")}m`;
}
function nr({ project: t, showMeter: r = !0, className: i, "data-testid": a }) {
	let { budgetUsd: o, spentUsd: s, maintenanceUsd: c, tokensUsed: l, tokenBudget: u } = t, d = typeof o == "number" && o > 0, f = s ?? t.liveSpendUsd, p = d ? f / o : 0, m = d && c ? c / o : null, h = t.computers.length, g = t.id === O;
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
					l != null && /* @__PURE__ */ X(Bt, { children: [/* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						className: "text-code-raised",
						children: "│"
					}), /* @__PURE__ */ X("span", {
						className: "text-code-muted tabular-nums shrink-0",
						title: u ? `${l} of ${u} tokens` : `${l} tokens`,
						children: [
							oe(l),
							u ? /* @__PURE__ */ X("span", {
								className: "text-code-raised",
								children: ["/", oe(u)]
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
						children: ["⟳ ", tr(t.soonestExpiryMs)]
					})
				]
			}),
			r && d && /* @__PURE__ */ Y(te, {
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
var rr = {
	waiting: 0,
	error: 1,
	running: 2,
	idle: 3,
	stopped: 4
};
function ir({ computers: t, activeComputerId: r, openComputerIds: i, onSelect: a, onOpenInPane: o, onWatch: s, onCreate: c, onOpenMenu: l, showAllActivity: u, onToggleShowAll: d, canManage: f = !1, models: p = [], className: m }) {
	let h = new Set(i), g = t.filter((e) => {
		let t = M(e);
		return t === "running" || t === "waiting" || t === "error" || t === "provisioning";
	}), _ = [...u ? t : g].sort((e, t) => (rr[M(e)] ?? 9) - (rr[M(t)] ?? 9)), v = H(), y = v?.projects ?? [], b = v?.projectsAbsent ?? !0, x = y.filter((e) => e.id !== "__unassigned__" && e.computers.length > 0), S = y.find((e) => e.id === O), C = !b && x.length > 0 ? [...x.map((e) => ({
		id: e.id,
		computers: e.computers,
		heading: /* @__PURE__ */ X("div", {
			role: "presentation",
			className: "px-3 pt-2 pb-1 border-t border-code-border first:border-t-0 first:pt-1",
			children: [/* @__PURE__ */ Y("span", {
				className: "block text-[11px] font-mono text-code-subtle truncate",
				children: e.name
			}), /* @__PURE__ */ Y(nr, {
				project: e,
				showMeter: !1,
				className: "mt-0.5"
			})]
		})
	})), ...S && S.computers.length > 0 ? [{
		id: O,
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
			/* @__PURE__ */ Y(ar, {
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
			/* @__PURE__ */ Y(ar, {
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
					let t = M(e), r = e.lastResult ? ce(null, p) : null;
					return /* @__PURE__ */ X("span", {
						className: "flex items-center gap-1 truncate",
						children: [
							/* @__PURE__ */ Y(n, {
								size: "xs",
								mono: !0,
								tone: A[t].tone,
								className: "bg-transparent px-0",
								children: A[t].label
							}),
							e.currentTask && /* @__PURE__ */ X(Bt, { children: [/* @__PURE__ */ Y("span", {
								"aria-hidden": "true",
								className: "text-code-raised",
								children: "·"
							}), /* @__PURE__ */ Y("span", {
								className: "truncate text-code-comment",
								children: e.currentTask
							})] }),
							!e.currentTask && r && /* @__PURE__ */ X(Bt, { children: [/* @__PURE__ */ Y("span", {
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
function ar({ title: t, count: n, rows: r, activeId: i, open: a, onSelect: o, onOpenInPane: s, action: c, renderSub: l, onWatch: u = null, groups: d = null }) {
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
		let n = M(t), r = A[n], c = t.id === i;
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
					/* @__PURE__ */ Y(T, {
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
function or(e, t) {
	if (!t) return 0;
	let n = e.toLowerCase(), r = t.toLowerCase(), i = 0, a = 0, o = -1;
	for (let e of r) {
		let t = n.indexOf(e, i);
		if (t < 0) return null;
		a += o >= 0 ? t - o - 1 : t, o = t, i = t + 1;
	}
	return a;
}
function sr({ open: t, onClose: r, computers: i, panes: a, onJumpToPane: o, onRetarget: s, onOpenInSplit: c, projects: l = [], onSelectProject: u, chrome: d = "code" }) {
	let [f, p] = J(""), [m, h] = J(0), g = q(null), _ = q(null), v = K(() => new Map(i.map((e) => [e.id, e])), [i]), y = K(() => {
		let e = [];
		for (let t of a) {
			let n = v.get(t.computerId);
			if (!n) continue;
			let r = or(`${n.label} ${t.kindId}`, f);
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
			let r = or(`${e.label} ${e.sessionId}`, f);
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
			let t = or(e.name, f);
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
			style: Yn(d),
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
						}), /* @__PURE__ */ Y(nr, {
							project: t.project,
							showMeter: !1,
							className: "pl-1"
						})]
					}, t.id);
					let a = M(t.computer), o = A[a];
					return /* @__PURE__ */ X("div", {
						role: "option",
						"aria-selected": i,
						"data-highlighted": i,
						onMouseEnter: () => h(r),
						onClick: (e) => b(t, e.shiftKey),
						className: e("flex items-center gap-2 px-3 py-1.5 cursor-pointer border-l-2", i ? "bg-code-surface border-code-blue" : "bg-transparent border-transparent"),
						children: [
							/* @__PURE__ */ Y(T, {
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
function cr({ node: t, activePaneId: n, zoomedPaneId: r = null, renderLeaf: i, onRatioChange: a, gutter: o = "tight", className: s }) {
	if (r) {
		let n = lr(t, r);
		if (n) return /* @__PURE__ */ Y("div", {
			className: e("flex min-h-0 min-w-0", s),
			children: i(n)
		});
	}
	return /* @__PURE__ */ Y("div", {
		className: e("flex min-h-0 min-w-0", s),
		children: /* @__PURE__ */ Y(ur, {
			node: t,
			activePaneId: n,
			renderLeaf: i,
			onRatioChange: a,
			gutter: o
		})
	});
}
function lr(e, t) {
	return e.kind === "leaf" ? e.id === t ? e : null : lr(e.a, t) ?? lr(e.b, t);
}
function ur({ node: t, activePaneId: n, renderLeaf: r, onRatioChange: i, gutter: a }) {
	let o = q(null), s = W((e) => {
		if (t.kind !== "split") return;
		let n = o.current;
		if (!n) return;
		e.preventDefault();
		let r = t.direction === "row", a = (e) => {
			let a = n.getBoundingClientRect(), o = r ? a.width : a.height;
			if (o <= 0) return;
			let s = r ? e.clientX - a.left : e.clientY - a.top;
			i(t.id, Math.min(Ht, Math.max(Vt, s / o)));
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
				children: /* @__PURE__ */ Y(ur, {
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
				"aria-valuemin": Vt * 100,
				"aria-valuemax": Ht * 100,
				tabIndex: 0,
				onPointerDown: s,
				onKeyDown: c,
				className: e("shrink-0 bg-transparent hover:bg-code-blue/40 focus-visible:bg-code-blue/60 focus:outline-none transition-colors", l ? e(a === "roomy" ? "w-2" : "w-1", "cursor-col-resize my-0.5") : e(a === "roomy" ? "h-2" : "h-1", "cursor-row-resize mx-0.5"))
			}),
			/* @__PURE__ */ Y("div", {
				className: "flex flex-1 min-w-0 min-h-0",
				children: /* @__PURE__ */ Y(ur, {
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
function dr({ open: t, onClose: n, focusComputerId: r = null, variant: i = "overlay", chrome: a = "app", keymap: o = Hn, leader: s = null, idleWindowMs: c = le, appearance: l = "classic", title: u = "Computer Lab", headerActions: d, onInstruct: f, single: p = !1, view: m, onViewChange: h, emptyPanes: g, agentLog: _ = "steps", showUnknownFacts: v = !0, showPaneMode: y = !0, instructionAccessory: b, instructionText: x, onInstructionTextChange: S, instructionTarget: C = null, paneHeader: ee = "full", terminalTone: T = "theme", instructionBar: ne = !0, panePulse: re, onDecide: E, paneActions: ie, className: ae }) {
	let { client: oe, computers: D, canManage: O, create: k, models: A, notify: j, refresh: se, paneKinds: N, projects: de } = gt(), fe = N[0]?.id ?? "agent", pe = W((e) => gn(N, e)?.id ?? fe, [N, fe]), me = l === "workspace", P = me ? m : void 0, F = pn(P ? {
		view: P,
		onViewChange: h
	} : void 0), [he, ge] = J(null), [ve, be] = J(() => /* @__PURE__ */ new Set()), [xe, Se] = J("nudge"), [I, Ce] = J("focused"), [we, Te] = J(!1), [Ee, De] = J(!1), [Oe, ke] = J(""), Ae = x ?? Oe, je = W((e) => {
		ke(e), S?.(e);
	}, [S]), [Me, Ne] = J(!1), [Pe, Fe] = J(!1), [Ie, Le] = J(!1), [Re, ze] = J(!1), [Be, Ve] = J(!1), He = W(() => {
		Ve(!0), Ke.current && Ke.current.focus();
	}, []), We = me && !ne;
	G(() => {
		We && Be && Ke.current?.focus();
	}, [We, Be]), G(() => {
		if (!t || !We) return;
		let e = (e) => {
			e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || (e.target instanceof Element ? e.target : null)?.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"], .xterm") || (e.preventDefault(), He());
		};
		return globalThis.addEventListener("keydown", e), () => globalThis.removeEventListener("keydown", e);
	}, [
		t,
		We,
		He
	]);
	let Ge = q(/* @__PURE__ */ new Map()), Ke = q(null), qe = q(null), Je = q(null), Ye = q(!1), L = K(() => new Map(D.map((e) => [e.id, e])), [D]), R = F.panes.find((e) => e.id === F.activePaneId) ?? F.panes[0] ?? null, z = K(() => new Map((P?.panes ?? []).map((e) => [e.id, e])), [P]), Xe = W((e) => {
		let t = L.get(e.computerId) ?? null, n = z.get(e.id)?.subject;
		return n ? {
			id: t?.id ?? e.id,
			sessionId: t?.sessionId ?? "",
			createdAt: n.startedAt ?? t?.createdAt ?? "",
			kind: t ? t.kind ?? "microvm" : "local",
			label: n.name,
			status: n.state ? _e[n.state] : t ? M(t) : "idle",
			...n.model ? { activeModel: n.model } : {},
			...n.costUsd == null ? {} : { spendUsd: n.costUsd },
			...n.task ? { currentTask: n.task } : {}
		} : t;
	}, [L, z]), Ze = R ? Xe(R) : null, Qe = R ? L.get(R.computerId) ?? null : null, $e = (e) => {
		let t = Xe(e), n = P && !e.kindId ? gn(N, t) : mn(N, e.kindId);
		return n && t && n.appliesTo && !n.appliesTo(t) ? gn(N, t) : n;
	}, et = vn(N, F.panes.map((e) => P ? $e(e)?.id ?? e.kindId : e.kindId), "shell"), tt = F.windows.length > 0, nt = r && L.has(r) ? r : null, rt = nt ?? D[0]?.id ?? null, it = pe(rt ? L.get(rt) : null);
	G(() => {
		!t || P || tt || !rt || F.ensureSeeded(rt, it);
	}, [
		t,
		P,
		tt,
		rt,
		it,
		F.ensureSeeded
	]);
	let at = q(null), { focusPane: ot, setPaneComputer: st, panes: ct, activePaneId: lt } = F;
	G(() => {
		if (!t || P || !nt || at.current === nt) return;
		let e = ct.find((e) => e.computerId === nt);
		if (e) ot(e.id);
		else if (lt) st(lt, nt);
		else return;
		at.current = nt;
	}, [
		t,
		P,
		nt,
		ct,
		lt,
		ot,
		st
	]), G(() => {
		t || (at.current = null);
	}, [t]);
	let ut = F.reconcile, dt = K(() => D.map((e) => e.id), [D]);
	G(() => {
		!t || dt.length === 0 || ut(dt);
	}, [
		t,
		dt,
		ut
	]);
	let ft = W((e, t) => {
		let n = F.panes.find((t) => t.id === e);
		F.setPaneComputer(e, t.id);
		let r = n ? mn(N, n.kindId) : null;
		r?.appliesTo && !r.appliesTo(t) && F.setPaneKind(e, pe(t));
	}, [
		F,
		N,
		pe
	]), pt = W((e) => {
		let t = R ? mn(N, R.kindId) : null;
		return t && e && (!t.appliesTo || t.appliesTo(e)) ? t.id : pe(e);
	}, [
		R,
		N,
		pe
	]), mt = W((e, t, n) => {
		n ? Ge.current.set(e, {
			handle: n,
			kind: t
		}) : Ge.current.delete(e);
	}, []), B = Ee ? F.panes : R ? [R] : [], ht = W((e, t) => {
		let n = 0;
		for (let r of t) {
			let t = Ge.current.get(r.id);
			t?.handle.send && t.handle.send(`${e}${t.kind.inputSuffix ?? ""}`) && (n += 1);
		}
		return n;
	}, []), _t = W(() => {
		let e = Ae.trim();
		if (!e || B.length === 0) return;
		let t = ht(e, B);
		if (t === 0) {
			j({
				tone: "error",
				title: "Nothing received that",
				detail: "No pane was ready to accept input."
			});
			return;
		}
		je(""), t < B.length && j({
			tone: "info",
			title: `Sent to ${t} of ${B.length} panes`,
			detail: "The rest were not connected."
		});
	}, [
		Ae,
		je,
		B,
		j,
		ht
	]), V = K(() => I === "all" ? D : I === "selected" ? D.filter((e) => ve.has(e.id)) : C ? [] : Qe ? [Qe] : [], [
		I,
		D,
		ve,
		Qe,
		C
	]), vt = K(() => {
		if (I === "focused") return R ? [R] : [];
		let e = new Set(V.map((e) => e.id));
		return F.panes.filter((t) => e.has(t.computerId));
	}, [
		I,
		R,
		V,
		F.panes
	]), yt = W((e, t) => ye(oe, e, t), [oe]), bt = W((e, t, n) => {
		if (!f) return yt(e, t);
		let r = n ? z.get(n) : void 0, i = r ? L.get(r.computerId ?? "") : void 0;
		return f({
			text: e,
			computers: r ? i ? [i] : [] : [...t],
			scope: "focused",
			...r ? { pane: r } : {}
		});
	}, [
		f,
		yt,
		z,
		L
	]), xt = I === "focused" && R ? z.get(R.id) : void 0, H = I === "focused" ? C?.label ?? xt?.subject?.name ?? null : null, St = xe === "type" && !(I === "focused" && C), Ct = W(async () => {
		let e = Ae.trim();
		if (!(!e || we)) {
			if (St) {
				if (vt.length === 0) {
					j({
						tone: "info",
						title: "No open pane to type into",
						detail: "Open a pane on one of these computers first."
					});
					return;
				}
				let t = ht(e, vt);
				if (t === 0) {
					j({
						tone: "error",
						title: "Nothing received that",
						detail: "No pane was ready to accept input."
					});
					return;
				}
				je(""), t < vt.length && j({
					tone: "info",
					title: `Typed into ${t} of ${vt.length} panes`,
					detail: "The rest do not take input."
				});
				return;
			}
			if (V.length !== 0 || H != null) {
				Te(!0);
				try {
					let t = f ? await f({
						text: e,
						computers: V,
						scope: I,
						...I === "focused" && C ? { target: C } : xt ? { pane: xt } : {}
					}) : await yt(e, V), n = t?.delivered ?? (H == null ? V.length : 1);
					if (n > 0 && (je(""), Ve(!1)), t?.announced) return;
					j({
						tone: n > 0 ? "success" : "error",
						title: H == null ? n > 0 ? `Sent to ${n} of ${V.length} ${V.length === 1 ? "computer" : "computers"}` : "No computer took that" : n > 0 ? `Sent to ${H}` : `${H} did not take that`,
						...t?.detail ? { detail: t.detail } : {}
					});
				} catch (e) {
					j({
						tone: "error",
						title: "Instruction not sent",
						detail: e instanceof Error ? e.message : void 0
					});
				} finally {
					Te(!1);
				}
			}
		}
	}, [
		Ae,
		je,
		we,
		St,
		vt,
		V,
		I,
		f,
		yt,
		ht,
		j,
		H,
		C,
		xt
	]), wt = q(se);
	wt.current = se;
	let Tt = W(() => void wt.current(), []), Et = W((e) => {
		let t = R?.computerId ?? D[0]?.id;
		t && F.split(e, t, R?.kindId ?? pe(L.get(t)));
	}, [
		R,
		D,
		F,
		pe,
		L
	]), Dt = W((e, t, n) => {
		if (!n || n.id === t) return;
		let r = mn(N, t);
		if (n.quota === "shell" && r?.quota !== "shell" && et >= 8) {
			j({
				tone: "error",
				title: "No shell slots left",
				detail: "8 open terminals is the limit here. Close one, or use a pane kind that costs nothing."
			});
			return;
		}
		F.setPaneKind(e, n.id);
	}, [
		F,
		N,
		et,
		j
	]), Ot = W(() => {
		R && Dt(R.id, R.kindId, _n(N, R.kindId, L.get(R.computerId)));
	}, [
		R,
		N,
		Dt,
		L
	]), kt = W((e) => {
		k(e ? { projectId: e } : void 0).then((e) => {
			F.newWindow(e.id, pe(e)), j({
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
		k,
		F,
		j,
		pe
	]);
	G(() => {
		if (!t || !F.activePaneId || Ie || Pe || P && !Ye.current) return;
		Ye.current = !1;
		let e = F.activePaneId, n = requestAnimationFrame(() => Ge.current.get(e)?.handle.focus?.());
		return () => cancelAnimationFrame(n);
	}, [
		t,
		F.activePaneId,
		F.zoomedPaneId,
		Ie,
		Pe
	]);
	let At = W((e) => {
		Ye.current = !0;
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
				Et("row");
				return;
			case "split-down":
				Et("column");
				return;
			case "close-pane":
				F.closeActivePane();
				return;
			case "zoom-pane":
				F.toggleZoom();
				return;
			case "next-kind":
				Ot();
				return;
			case "jump":
				Le(!0);
				return;
			case "focus-composer":
				He();
				return;
			case "leave-pane":
				He();
				return;
			case "focus-rail": {
				let e = qe.current;
				if (!e) return;
				let t = (t) => e.querySelector(`[role="listbox"][aria-label="${t}"] [data-rail-row][tabindex="0"]`) ?? e.querySelector(`[role="listbox"][aria-label="${t}"] [data-rail-row]`), n = document.activeElement, r = (t) => !!n && !!e.querySelector(`[role="listbox"][aria-label="${t}"]`)?.contains(n);
				if (r("computers")) {
					let e = t("agents");
					e ? e.focus() : R && Ge.current.get(R.id)?.handle.focus?.();
					return;
				}
				if (r("agents")) {
					R && Ge.current.get(R.id)?.handle.focus?.();
					return;
				}
				(t("computers") ?? t("agents"))?.focus();
				return;
			}
			case "toggle-broadcast":
				me ? p || Ce((e) => e === "all" ? "focused" : "all") : De((e) => !e);
				return;
			case "help":
				Fe((e) => !e);
				return;
			case "exit":
				if (qe.current?.contains(document.activeElement)) {
					R && Ge.current.get(R.id)?.handle.focus?.();
					return;
				}
				i === "overlay" && n();
				return;
		}
	}, [
		F,
		Et,
		Ot,
		n,
		i,
		R,
		me,
		He
	]);
	if (G(() => {
		if (!t) return;
		let e = (e) => {
			if (Re) {
				e.preventDefault(), e.stopPropagation(), ze(!1);
				let t = Wn(o, e);
				t && At(t);
				return;
			}
			if (Un(s, e)) {
				e.preventDefault(), e.stopPropagation(), ze(!0);
				return;
			}
			let t = Gn(o, e);
			if (t) {
				if (t === "exit") {
					let t = e.target;
					if (t?.closest?.(".xterm")) return;
					if (t && t === Ke.current) {
						Ke.current.blur(), Ve(!1), e.preventDefault();
						return;
					}
					if (Ie || Pe) {
						Le(!1), Fe(!1), e.preventDefault();
						return;
					}
				}
				e.preventDefault(), e.stopPropagation(), At(t);
			}
		};
		return globalThis.addEventListener("keydown", e, !0), () => globalThis.removeEventListener("keydown", e, !0);
	}, [
		t,
		o,
		s,
		Re,
		At,
		Ie,
		Pe
	]), G(() => {
		if (!Re) return;
		let e = setTimeout(() => ze(!1), s?.timeoutMs ?? 3e3);
		return () => clearTimeout(e);
	}, [Re, s?.timeoutMs]), !t) return null;
	let U = (e) => qn(o, e), jt = Yn(a), Mt = a === "app", Nt = i === "inline", Pt = St ? `Type into ${vt.length} ${vt.length === 1 ? "pane" : "panes"} — ⏎ to send` : I === "focused" ? `Instruction for ${H ?? Ze?.label ?? "the focused computer"} — ⏎ to send` : `Instruction for ${V.length} ${V.length === 1 ? "computer" : "computers"} — ⏎ to send`, Ft = /* @__PURE__ */ Y("textarea", {
		"data-ui-part": "",
		ref: Ke,
		rows: 1,
		value: Ae,
		onChange: (e) => je(e.target.value),
		onKeyDown: (e) => {
			e.key === "Enter" && !e.shiftKey && (e.preventDefault(), me ? Ct() : _t()), e.key === "Escape" && (e.currentTarget.blur(), Ve(!1));
		},
		placeholder: me ? Pt : Ee ? `instruction for all ${B.length} panes — ⏎ to send` : `instruction for ${Ze?.label ?? "the focused pane"} — ⏎ to send`,
		"aria-label": me ? "Instruction" : "Broadcast instruction",
		disabled: me && we,
		className: e("flex-1 min-w-0 resize-none bg-transparent border-none outline-none text-[12px] leading-6", me ? "font-[inherit] text-text-primary caret-primary placeholder:text-text-tertiary disabled:opacity-60" : "text-code-text caret-code-blue placeholder:text-code-raised")
	});
	if (me) {
		let t = ue(D), r = [...P ? [] : [{
			label: "Windows",
			items: [...F.windows.map((e, t) => ({
				label: e.name ?? `Window ${t + 1}`,
				active: e.id === F.activeWindow?.id,
				onSelect: () => F.selectWindow(e.id)
			})), {
				label: "New window",
				disabled: !R,
				onSelect: () => {
					R && F.newWindow(R.computerId, pe(L.get(R.computerId)));
				}
			}]
		}], { items: [
			...P && F.panes.length > 1 ? [{
				label: "Arrange as a grid",
				onSelect: () => F.arrange("grid")
			}] : [],
			...p ? [] : [{
				label: "Jump to a computer…",
				trailing: U("jump") ?? void 0,
				onSelect: () => Le(!0)
			}],
			{
				label: "Arrange side by side",
				onSelect: () => F.arrange("columns")
			},
			{
				label: "Keyboard shortcuts",
				trailing: U("help") ?? void 0,
				onSelect: () => Fe(!0)
			}
		] }], c = {
			focused: "Focused pane",
			selected: "Selected",
			all: "All computers"
		}, l = {
			focused: +!!Ze,
			selected: ve.size,
			all: D.length
		}, m = St ? vt.length : H == null ? V.length : 1, h = new Set(V.map((e) => e.id)), x = ee === "compact", S = T === "graphite", te = (e) => {
			let t = Xe(e), n = $e(e), r = e.id === F.activePaneId && !(I === "focused" && C), i = z.get(e.id);
			return !t || !n ? /* @__PURE__ */ Y("div", {
				className: "flex-1 flex items-center justify-center rounded-lg border border-border bg-surface text-[12px] text-text-tertiary",
				children: t ? "No pane kind is registered." : "This computer is gone."
			}) : /* @__PURE__ */ Y(Bn, {
				computer: t,
				kind: n,
				kinds: hn(N, t),
				onSwitchKind: (t) => {
					F.activePaneId !== e.id && F.focusPane(e.id), Dt(e.id, n.id, t);
				},
				active: r,
				zoomed: F.zoomedPaneId === e.id,
				broadcasting: I !== "focused" && h.has(t.id),
				models: A,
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
				stuck: re?.[e.id]?.kind === "stuck" && !i?.subject?.waiting,
				context: i?.context,
				actions: i && ie?.(i),
				startedAt: i?.subject?.startedAt,
				endedAt: i?.subject?.endedAt,
				showUnknown: v,
				mode: y || n.quota ? void 0 : null,
				compact: x,
				graphite: S,
				number: i?.number,
				overlay: i?.overlay === void 0 ? n.quota || !t.activeModel ? null : ce(t.activeModel).replace(/^claude-/, "") : i.overlay,
				pulse: re?.[e.id],
				waiting: i?.subject?.waiting && (i.subject.waiting.kind === "approval" || We) ? i.subject.waiting : null,
				onDecide: i && E ? async (e) => {
					try {
						await E(i, e);
					} catch (t) {
						j({
							tone: "error",
							title: e === "approve" ? "Not approved" : "Not rejected",
							detail: t instanceof Error ? t.message : void 0
						});
					}
				} : void 0,
				children: /* @__PURE__ */ Y(hr, {
					kind: n,
					paneId: e.id,
					computer: t,
					active: r,
					onRegisterPane: mt,
					onSettled: Tt,
					events: i?.events,
					subject: i?.subject,
					log: _,
					colored: S,
					bare: x,
					reply: !We,
					held: !!P
				})
			}, e.id);
		};
		return /* @__PURE__ */ Y(Ue.Provider, {
			value: bt,
			children: /* @__PURE__ */ X("div", {
				ref: Je,
				...i === "overlay" ? {
					role: "dialog",
					"aria-modal": !0
				} : { role: "region" },
				"aria-label": "Computer Lab",
				"data-appearance": "workspace",
				"data-lab-chrome": a,
				...p ? { "data-single": "" } : {},
				style: jt,
				className: e("flex flex-col bg-surface text-text-primary", i === "overlay" ? "fixed inset-0 z-[150]" : "relative h-full min-h-0 w-full rounded-lg border border-border overflow-hidden", ae),
				children: [
					!p && /* @__PURE__ */ Y(On, {
						title: u,
						summary: t,
						statusFilter: he,
						onStatusFilter: ge,
						canCreate: O,
						onCreate: () => kt(),
						onKeys: () => Fe((e) => !e),
						keysOpen: Pe,
						keysChord: U("help"),
						actions: /* @__PURE__ */ X(Bt, { children: [d, i === "overlay" && /* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: n,
							title: `Leave the lab${U("exit") ? ` · ${U("exit")}` : ""}`,
							className: "text-[12px] text-text-tertiary bg-transparent border-none cursor-pointer hover:text-danger",
							children: "✕"
						})] }),
						leaderLabel: Re && s ? s.label : null
					}),
					/* @__PURE__ */ X("div", {
						className: "flex flex-1 min-h-0",
						children: [!p && /* @__PURE__ */ Y("div", {
							ref: qe,
							className: "contents",
							children: /* @__PURE__ */ Y(Sn, {
								className: "w-[224px] xl:w-[300px] shrink-0",
								computers: D,
								activeComputerId: Ze?.id ?? null,
								openComputerIds: F.openComputerIds,
								selectedIds: ve,
								statusFilter: he,
								onStatusFilterChange: ge,
								onCreate: O ? () => kt() : void 0,
								onSelect: (e, { toggle: t }) => {
									if (t) {
										be((t) => {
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
									R && ft(R.id, e);
								},
								onOpenInPane: (e) => F.split("row", e.id, pt(e))
							})
						}), /* @__PURE__ */ X("div", {
							className: "flex flex-col flex-1 min-w-0 min-h-0 bg-surface-inset",
							children: [
								/* @__PURE__ */ Y(An, {
									panes: F.panes.map((e) => ({
										id: e.id,
										number: x ? z.get(e.id)?.number ?? null : null,
										label: Xe(e)?.label ?? "gone",
										kind: $e(e)?.title ?? $e(e)?.label ?? e.kindId,
										active: e.id === F.activePaneId
									})),
									onFocusPane: F.focusPane,
									onAddPane: () => {
										P && R ? F.newWindow(R.computerId, R.kindId) : Et(F.panes.length % 2 == 1 ? "row" : "column");
									},
									canAddPane: !!R,
									shellsOpen: et,
									maxShells: 8,
									onArrange: F.arrange,
									zoomed: !!F.zoomedPaneId,
									onToggleZoom: F.toggleZoom,
									moreSections: r,
									...We ? { field: {
										open: Be,
										onToggle: () => Ve((e) => !e),
										content: /* @__PURE__ */ X(Bt, { children: [Ft, b] })
									} } : {}
								}),
								/* @__PURE__ */ Y("div", {
									className: "flex-1 min-h-0 flex px-2 pb-2",
									children: F.activeWindow && R ? P ? /* @__PURE__ */ Y(er, {
										className: "flex-1 h-full",
										node: F.activeWindow.root,
										expandedPaneId: F.zoomedPaneId,
										rows: sn(P.arrangement ?? "grid", F.panes.length),
										onRatioChange: F.resize,
										renderLeaf: te
									}) : /* @__PURE__ */ Y(cr, {
										className: "flex-1 h-full",
										gutter: "roomy",
										node: F.activeWindow.root,
										activePaneId: F.activePaneId,
										zoomedPaneId: F.zoomedPaneId,
										onRatioChange: F.resize,
										renderLeaf: te
									}) : P && g != null ? g : /* @__PURE__ */ X("div", {
										className: "flex-1 flex flex-col items-center justify-center gap-3 text-center rounded-lg border border-dashed border-border",
										children: [/* @__PURE__ */ Y("div", {
											className: "text-[14px] font-semibold text-text-primary",
											children: P ? "No pane open" : "No computers in the lab"
										}), /* @__PURE__ */ Y("div", {
											className: "text-[12px] text-text-secondary max-w-sm",
											children: P ? "What you open appears here." : O ? "Start a computer and it opens here in a pane." : "Nothing in the fleet is shared with you yet."
										})]
									})
								}),
								!We && /* @__PURE__ */ X("div", {
									"data-testid": "lab-instruction-bar",
									className: "shrink-0 border-t border-border bg-surface px-2 pt-1.5 pb-1",
									children: [/* @__PURE__ */ X("div", {
										className: "flex items-center gap-1.5 rounded-lg border border-border bg-surface px-1.5 py-1 focus-within:border-primary",
										children: [
											/* @__PURE__ */ Y(w, {
												trigger: /* @__PURE__ */ X("span", {
													className: "text-[12px] font-semibold",
													children: [xe === "nudge" ? "Nudge" : "Type", " ▾"]
												}),
												triggerLabel: "Instruction mode",
												triggerVariant: "link",
												triggerTestId: "lab-instruct-mode",
												sections: [{ items: [{
													label: "Nudge",
													description: "An instruction for each computer's agent",
													active: xe === "nudge",
													disabled: !O && !f,
													disabledReason: "Needs permission to run work on these computers",
													onSelect: () => Se("nudge")
												}, {
													label: "Type",
													description: "Keystrokes into the panes open on them",
													active: xe === "type",
													onSelect: () => Se("type")
												}] }]
											}),
											!p && /* @__PURE__ */ X(Bt, { children: [/* @__PURE__ */ Y("span", {
												"aria-hidden": "true",
												className: "h-4 w-px bg-border"
											}), /* @__PURE__ */ Y(w, {
												trigger: /* @__PURE__ */ X("span", {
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
														...e === "selected" && ve.size === 0 ? {
															disabled: !0,
															disabledReason: "⌘-click computers in the rail to select them"
														} : {},
														onSelect: () => Ce(e)
													}))
												}]
											})] }),
											/* @__PURE__ */ Y("span", {
												"aria-hidden": "true",
												className: "font-mono text-[12px] text-text-tertiary pl-1",
												children: ">"
											}),
											Ft,
											b,
											/* @__PURE__ */ Y("button", {
												"data-ui-part": "",
												type: "button",
												onClick: () => void Ct(),
												disabled: !Ae.trim() || m === 0 || we,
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
											St ? "Shell input" : "Agent instruction",
											" · ",
											m,
											" ",
											m === 1 ? "target" : "targets",
											we && " · sending…"
										]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ Y(sr, {
						open: Ie,
						onClose: () => Le(!1),
						chrome: a,
						computers: D,
						panes: F.panes,
						onJumpToPane: F.focusPane,
						onRetarget: (e) => {
							R && ft(R.id, e);
						},
						onOpenInSplit: (e) => F.split("row", e.id, pt(e)),
						projects: de,
						onSelectProject: (e) => {
							let t = e.computers[0];
							if (t) {
								R && ft(R.id, t);
								return;
							}
							O && kt(e.id);
						}
					}),
					Pe && /* @__PURE__ */ Y(gr, {
						keymap: o,
						leader: s,
						chrome: a,
						onClose: () => Fe(!1)
					})
				]
			})
		});
	}
	return /* @__PURE__ */ Y(Ue.Provider, {
		value: bt,
		children: /* @__PURE__ */ X("div", {
			ref: Je,
			...i === "overlay" ? {
				role: "dialog",
				"aria-modal": !0
			} : { role: "region" },
			"aria-label": "Computer Lab",
			"data-lab-chrome": a,
			style: jt,
			className: e("flex flex-col", Mt ? "bg-surface text-text-primary" : "bg-code-bg text-code-text", i === "overlay" ? "fixed inset-0 z-[150]" : e("relative h-full min-h-0 w-full", Mt && "rounded-lg border border-border overflow-hidden"), ae),
			children: [
				/* @__PURE__ */ X("div", {
					className: e("flex items-center gap-3 px-3 shrink-0 border-b border-code-border bg-code-panel", Nt ? "h-9" : "h-10"),
					children: [
						/* @__PURE__ */ Y("span", {
							className: "text-[11px] font-mono font-semibold tracking-wide text-code-mauve select-none",
							children: "LAB"
						}),
						/* @__PURE__ */ X("span", {
							"data-testid": "lab-summary",
							className: "text-[10px] font-mono text-code-muted tabular-nums",
							children: [
								D.length,
								" ",
								D.length === 1 ? "computer" : "computers",
								" · ",
								F.panes.length,
								" ",
								F.panes.length === 1 ? "pane" : "panes"
							]
						}),
						/* @__PURE__ */ X("div", {
							className: "flex items-center gap-1 ml-2",
							children: [F.windows.map((t, n) => {
								let r = t.id === F.activeWindow?.id;
								return /* @__PURE__ */ Y("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => F.selectWindow(t.id),
									title: `Window ${n + 1}`,
									"aria-current": r ? "true" : void 0,
									className: e("px-2 py-0.5 rounded-sm text-[11px] font-mono cursor-pointer border-none transition-colors", r ? "bg-code-blue text-code-bg font-semibold" : "bg-code-surface text-code-muted hover:text-code-text"),
									children: t.name ?? n + 1
								}, t.id);
							}), /* @__PURE__ */ Y("button", {
								"data-ui-part": "",
								type: "button",
								onClick: () => R && F.newWindow(R.computerId, pe(L.get(R.computerId))),
								disabled: !R,
								title: "New window",
								"aria-label": "New window",
								className: "px-1.5 py-0.5 text-[11px] font-mono text-code-muted bg-transparent border-none cursor-pointer hover:text-code-text disabled:opacity-40 disabled:cursor-not-allowed",
								children: "+"
							})]
						}),
						/* @__PURE__ */ Y("span", { className: "flex-1" }),
						/* @__PURE__ */ Y(te, {
							label: "shells",
							value: et / 8,
							segments: 8,
							showPercent: !1,
							note: `${et} of 8 open`,
							warnAbove: .74,
							tone: Mt ? "surface" : "code",
							className: "hidden md:flex"
						}),
						Re && s && /* @__PURE__ */ X("span", {
							"data-testid": "leader-armed",
							className: "px-2 py-0.5 rounded-sm text-[10px] font-mono font-semibold bg-code-peach text-code-bg animate-pulse",
							children: [s.label, " …"]
						}),
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => Fe((e) => !e),
							"aria-pressed": Pe,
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
						ref: qe,
						className: "contents",
						children: /* @__PURE__ */ Y(ir, {
							className: "w-[210px] shrink-0",
							computers: D,
							activeComputerId: Ze?.id ?? null,
							openComputerIds: F.openComputerIds,
							showAllActivity: Me,
							onToggleShowAll: () => Ne((e) => !e),
							canManage: O,
							models: A,
							onCreate: () => kt(),
							onOpenMenu: () => Fe((e) => !e),
							onSelect: (e) => {
								R && ft(R.id, e);
							},
							onOpenInPane: (e) => F.split("row", e.id, pt(e)),
							onWatch: (e) => {
								let t = N.find((e) => e.id === "tail");
								if (!t) {
									R && ft(R.id, e);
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
					}), /* @__PURE__ */ Y("div", {
						className: e("flex-1 min-w-0 min-h-0", Nt ? "p-1.5" : "p-2", Mt ? "bg-surface" : "bg-code-bg"),
						children: F.activeWindow && R ? /* @__PURE__ */ Y(cr, {
							className: "flex-1 h-full",
							node: F.activeWindow.root,
							activePaneId: F.activePaneId,
							zoomedPaneId: F.zoomedPaneId,
							onRatioChange: F.resize,
							renderLeaf: (e) => {
								let t = L.get(e.computerId), n = e.id === F.activePaneId;
								return /* @__PURE__ */ Y(fr, {
									pane: e,
									computer: t ?? null,
									active: n,
									broadcasting: Ee,
									idleWindowMs: c,
									zoomed: F.zoomedPaneId === e.id,
									onFocus: () => F.focusPane(e.id),
									onClose: () => {
										F.focusPane(e.id), F.closeActivePane();
									},
									kinds: N,
									onToggleKind: () => {
										F.focusPane(e.id), Dt(e.id, e.kindId, _n(N, e.kindId, t));
									},
									onRegisterPane: mt,
									onSettled: () => void se()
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
								O && /* @__PURE__ */ Y("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => kt(),
									className: "text-[11px] font-mono rounded px-3 py-1 cursor-pointer border border-code-green/60 bg-code-green/15 text-code-green hover:bg-code-green/30",
									children: "+ new computer"
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ X("div", {
					className: e("flex items-center gap-2 px-3 shrink-0 border-t font-mono transition-colors", Nt ? "py-1" : "py-1.5", Ee ? "border-code-peach bg-code-peach/10" : "border-code-border bg-code-panel focus-within:border-code-blue"),
					children: [
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => De((e) => !e),
							"aria-pressed": Ee,
							title: `Send the prompt to every pane${U("toggle-broadcast") ? ` · ${U("toggle-broadcast")}` : ""}`,
							className: e("text-[10px] px-1.5 py-0.5 rounded-sm cursor-pointer border transition-colors shrink-0", Ee ? "border-code-peach bg-code-peach/25 text-code-peach font-semibold" : "border-code-border text-code-muted bg-transparent hover:text-code-text"),
							children: Ee ? "▶▶ all panes" : "▶ focused pane"
						}),
						/* @__PURE__ */ X("span", {
							className: "text-[10px] text-code-muted tabular-nums shrink-0 hidden sm:inline",
							children: [
								B.length,
								" ",
								B.length === 1 ? "target" : "targets"
							]
						}),
						Ft,
						/* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: _t,
							disabled: !Ae.trim() || B.length === 0,
							className: e("shrink-0 text-[11px] px-2 py-0.5 rounded-sm border cursor-pointer transition-colors", "border-code-green/60 bg-code-green/15 text-code-green hover:bg-code-green/30", "disabled:border-code-border disabled:bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"),
							children: "send"
						})
					]
				}),
				/* @__PURE__ */ Y(sr, {
					open: Ie,
					onClose: () => Le(!1),
					chrome: a,
					computers: D,
					panes: F.panes,
					onJumpToPane: F.focusPane,
					onRetarget: (e) => {
						R && ft(R.id, e);
					},
					onOpenInSplit: (e) => F.split("row", e.id, pt(e)),
					projects: de,
					onSelectProject: (e) => {
						let t = e.computers[0];
						if (t) {
							R && ft(R.id, t);
							return;
						}
						if (!O) {
							j({
								tone: "info",
								title: `${e.name} has no computers`,
								detail: "You do not have permission to start one."
							});
							return;
						}
						kt(e.id);
					}
				}),
				Pe && /* @__PURE__ */ Y(gr, {
					keymap: o,
					leader: s,
					chrome: a,
					onClose: () => Fe(!1)
				})
			]
		})
	});
}
function fr({ pane: e, computer: t, active: n, broadcasting: r, zoomed: i, idleWindowMs: a, kinds: o, onFocus: s, onClose: c, onToggleKind: l, onRegisterPane: u, onSettled: d }) {
	let f = mn(o, e.kindId), p = f && t && f.appliesTo && !f.appliesTo(t) ? gn(o, t) : f, m = W((t) => {
		p && u(e.id, p, t);
	}, [
		u,
		e.id,
		p
	]);
	if (!t || !p) return /* @__PURE__ */ Y(ee, {
		title: "unbound",
		active: n,
		className: "flex-1 min-w-0",
		onActivate: s,
		children: /* @__PURE__ */ Y("div", {
			className: "h-full flex items-center justify-center text-[11px] font-mono text-code-subtle",
			children: t ? "no pane kind registered" : "this computer is gone"
		})
	});
	let h = M(t), g = A[h];
	return /* @__PURE__ */ X(ee, {
		active: n,
		onActivate: s,
		className: "flex-1 min-w-0",
		bodyClassName: "flex flex-col min-h-0",
		title: /* @__PURE__ */ X("span", {
			className: "inline-flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ Y(T, {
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
				title: _n(o, e.kindId)?.description ?? "Switch pane kind",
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
		}), /* @__PURE__ */ Y(j, {
			className: "rounded-b-[3px]",
			computer: t,
			idleWindowMs: a,
			broadcasting: r,
			mode: p.statusMode ?? p.label
		})]
	});
}
var pr = (e, t) => {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let [n, r] = [e, t];
	return Object.keys({
		...e,
		...t
	}).every((e) => n[e] === r[e] || e === "waiting" && pr(n[e], r[e]));
};
function mr(e, t) {
	if (!e.held || !t.held) return !1;
	let { computer: n, subject: r, events: i, ...a } = e, { computer: o, subject: s, events: c, ...l } = t;
	return i?.id === c?.id && pr(n, o) && pr(r, s) && pr(a, l);
}
var hr = Rt(function({ kind: e, paneId: t, computer: n, active: r, onRegisterPane: i, onSettled: a, events: o, subject: s, log: c, colored: l, bare: u, reply: d }) {
	let f = W((n) => i(t, e, n), [
		i,
		t,
		e
	]);
	return /* @__PURE__ */ Y(Bt, { children: e.render({
		computer: n,
		paneId: t,
		active: r,
		registerPane: f,
		onSettled: a,
		events: o,
		subject: s,
		log: c,
		colored: l,
		bare: u,
		reply: d
	}) });
}, mr);
function gr({ keymap: e, leader: t, chrome: n = "app", onClose: r }) {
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
			style: Yn(n),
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
					children: Kn(e).map(({ group: e, bindings: n }) => /* @__PURE__ */ X("div", { children: [/* @__PURE__ */ Y("div", {
						className: "text-[10px] uppercase tracking-wide text-code-mauve mb-1.5",
						children: i[e]
					}), /* @__PURE__ */ Y("dl", {
						className: "grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 m-0",
						children: n.map((e) => /* @__PURE__ */ X(Lt, { children: [/* @__PURE__ */ X("dt", {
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
var _r = {
	done: "done",
	running: "running",
	waiting: "needs you",
	stuck: "stuck",
	failed: "failed",
	stopped: "stopped"
};
function vr({ mark: t }) {
	return t ? t === "done" ? /* @__PURE__ */ Y(h, {
		size: 14,
		"aria-hidden": "true",
		className: "text-text-secondary"
	}) : t === "running" ? /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		className: "uic-agent-breath h-1.5 w-1.5 m-1 rounded-full bg-text-secondary"
	}) : /* @__PURE__ */ Y("span", {
		className: e("text-xs font-medium whitespace-nowrap", t === "waiting" || t === "stuck" ? "text-warning-fg" : t === "failed" ? "text-danger-fg" : "text-text-secondary"),
		children: _r[t]
	}) : null;
}
var yr = "hidden group-hover:inline-flex group-focus-within:inline-flex [@media(hover:none)]:inline-flex", br = "w-14 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary";
function xr(e, t, n) {
	let r = new Set(t.map((e) => e.id));
	return [...t.map((t) => ({
		id: t.id,
		criterion: t,
		agents: e.filter((e) => e !== n && e.criterionId === t.id),
		steps: fe(t)
	})), ...e.filter((e) => e !== n && !(e.criterionId != null && r.has(e.criterionId))).map((e) => ({
		id: `agent:${e.id}`,
		criterion: null,
		agents: [e],
		steps: []
	}))];
}
var Sr = /* @__PURE__ */ new Set([
	"done",
	"failed",
	"stopped"
]);
function Cr(e, t, n) {
	return t?.state === "met" ? "done" : e?.waiting || e?.state === "waiting" ? "waiting" : n ? "stuck" : e?.state === "failed" || t?.state === "failed" && (!e || Sr.has(e.state)) ? "failed" : e?.state === "running" ? "running" : e?.state === "done" ? t ? null : "done" : e?.state === "stopped" ? "stopped" : null;
}
var wr = (e) => e.replace(/^(?:node|npx|bash|sh|python3?)\s+/, "").replace(/^\S*\//, "");
function Tr(e, t, n) {
	if (n === "done") return null;
	if (!t) return "not started";
	if (t.waiting) return t.waiting.kind === "approval" ? `wants to run ${wr(t.waiting.text)}` : t.waiting.text;
	let r = e.steps.find((e) => e.state === "current" || e.state === "failed");
	return [r?.label, t.fact ?? r?.detail].filter(Boolean).join(" · ") || t.task || (t.state === "queued" ? "not started" : null);
}
function Er({ nodes: t, criteria: n, pulse: r, selectedId: i = null, openIds: a, onSelect: o, now: c, rowActions: l, criterionActions: u, label: d = "Agents", className: f, "data-testid": m = "agent-run-tree" }) {
	let h = t.find((e) => e.kind === "coordinator"), g = K(() => xr(t, n, h), [
		t,
		n,
		h
	]), _ = (e) => g.find((t) => t.agents.some((t) => t.id === e))?.id ?? null, v = K(() => new Set(a), [a]), y = Nr(c, t.some((e) => xe(e, 0) != null && !e.endedAt)), b = q(null), [x, S] = J(null), [C, w] = J(() => _(i)), [ee, te] = J(i);
	ee !== i && (te(i), w(_(i)));
	let T = [...h ? [h.id] : [], ...g.map((e) => e.id)], ne = h && i === h.id ? h.id : _(i), re = x != null && T.includes(x) ? x : ne ?? T[0], E = (e) => {
		let t = Math.max(0, Math.min(T.length - 1, e));
		S(T[t] ?? null), b.current?.querySelectorAll("[role=\"treeitem\"]")[t]?.focus();
	}, ie = (e) => e.steps.length > 0 || e.agents.length > 1, ae = (e, t) => {
		let n = e.agents.find((e) => e.id === i) ?? e.agents[0];
		n && o?.(n, { toggle: t }), !t && ie(e) && w(e.id);
	}, oe = (e, t, n) => {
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
				n && ie(n) ? w(n.id) : n || E(r + 1);
				break;
			case "ArrowLeft":
				n && C === n.id ? w(null) : n && E(0);
				break;
			case "Enter":
			case " ": {
				let t = e.metaKey || e.ctrlKey;
				n ? ae(n, t) : h && o?.(h, { toggle: t });
				break;
			}
			default: return;
		}
		e.preventDefault(), e.stopPropagation();
	}, D = (t, n) => ({
		role: "treeitem",
		tabIndex: t === re ? 0 : -1,
		"aria-selected": t === ne,
		onFocus: (e) => {
			e.target === e.currentTarget && S(t);
		},
		onKeyDown: (e) => oe(e, t, n),
		className: e("group relative px-2 rounded-md cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-field", t === ne ? "bg-text-primary/5" : "hover:bg-text-primary/3")
	}), O = (e) => {
		let t = e ? xe(e, y) : null;
		return t == null ? null : be(t);
	}, k = h ? Cr(h, null, r?.[h.id]?.kind === "stuck") : null;
	return /* @__PURE__ */ X("div", {
		ref: b,
		role: "tree",
		"aria-label": d,
		"data-testid": m,
		className: e("flex flex-col w-full min-w-0 text-sm", f),
		children: [h && /* @__PURE__ */ X("div", {
			...D(h.id, null),
			"aria-level": 1,
			"aria-label": [
				h.name,
				k && _r[k],
				O(h)
			].filter(Boolean).join(", "),
			onClick: (e) => o?.(h, { toggle: e.metaKey || e.ctrlKey }),
			children: [/* @__PURE__ */ Y(Oe, {
				pulse: r?.[h.id],
				className: "uic-agent-pulse-quiet"
			}), /* @__PURE__ */ X("span", {
				className: "flex items-center h-8",
				children: [
					/* @__PURE__ */ Y("span", {
						className: "flex-1 min-w-0 truncate text-text-secondary",
						children: h.name
					}),
					/* @__PURE__ */ Y(Dr, {
						always: ne === h.id,
						children: l?.(h)
					}),
					k !== "running" && /* @__PURE__ */ Y(vr, { mark: k }),
					/* @__PURE__ */ Y("span", {
						className: br,
						children: O(h)
					})
				]
			})]
		}), g.map((t) => {
			let n = t.agents.find((e) => e.id === i) ?? t.agents.find((e) => e.waiting) ?? t.agents.find((e) => !Sr.has(e.state)) ?? t.agents[0], a = t.agents.map((e) => r?.[e.id]).find((e) => e?.kind === "stuck") ?? (n && r?.[n.id]), c = Cr(n, t.criterion, a?.kind === "stuck"), d = t.criterion?.title ?? n?.name ?? "", f = C === t.id && ie(t), m = Tr(t, n, c), g = O(n), _ = t.agents.length > 1, b = _ ? null : n?.number, x = t.agents.some((e) => v.has(e.id));
			return /* @__PURE__ */ X("div", {
				...D(t.id, t),
				"aria-level": h ? 2 : 1,
				...ie(t) ? { "aria-expanded": f } : {},
				"aria-label": [
					b != null && String(b),
					d,
					c && _r[c],
					m,
					t.criterion && t.agents.map((e) => e.name).join(" and "),
					g,
					x && "open beside"
				].filter(Boolean).join(", "),
				title: [d, ...t.agents.map((e) => e.name)].filter((e, t, n) => n.indexOf(e) === t).join(" · "),
				"data-state": c ?? "open",
				...t.criterion ? { "data-criterion": t.criterion.id } : {},
				onClick: (e) => ae(t, e.metaKey || e.ctrlKey),
				children: [
					/* @__PURE__ */ Y(Oe, {
						pulse: a,
						className: "uic-agent-pulse-quiet"
					}),
					/* @__PURE__ */ X("span", {
						className: e("flex", f ? "min-h-8 py-1.5 items-start" : m ? "h-7 items-start pt-1.5" : "h-8 items-center"),
						children: [
							/* @__PURE__ */ Y("span", {
								className: "w-7 shrink-0 h-5 inline-flex items-center",
								children: b != null && /* @__PURE__ */ Y(Ee, {
									value: b,
									active: t.id === ne
								})
							}),
							/* @__PURE__ */ Y("span", {
								className: "flex-1 min-w-0",
								children: /* @__PURE__ */ Y("span", {
									className: e("leading-5 text-text-primary", f ? "line-clamp-3" : "block truncate"),
									children: d
								})
							}),
							/* @__PURE__ */ Y(Dr, {
								always: t.id === ne,
								children: n ? l?.(n) : t.criterion && u?.(t.criterion)
							}),
							/* @__PURE__ */ X("span", {
								className: e("items-center gap-1 h-5 pl-1.5 text-text-secondary", yr),
								children: [x && /* @__PURE__ */ Y("span", {
									"aria-hidden": "true",
									title: "Open beside",
									children: /* @__PURE__ */ Y(s, { size: 13 })
								}), ie(t) && /* @__PURE__ */ Y("button", {
									"data-ui-part": "",
									type: "button",
									tabIndex: -1,
									"aria-label": `${f ? "Close" : "Open"} ${d}`,
									onClick: (e) => {
										Or(e), w(f ? null : t.id);
									},
									className: "h-5 w-5 inline-flex items-center justify-center rounded border-none bg-transparent cursor-pointer text-inherit hover:text-text-primary",
									children: /* @__PURE__ */ Y(p, {
										size: 13,
										dir: f ? "down" : "right"
									})
								})]
							}),
							/* @__PURE__ */ Y("span", {
								className: "h-5 pl-1.5 inline-flex items-center",
								children: /* @__PURE__ */ Y(vr, { mark: c })
							}),
							/* @__PURE__ */ Y("span", {
								className: e(br, "leading-5"),
								children: g
							})
						]
					}),
					m && !f && /* @__PURE__ */ Y("span", {
						"data-testid": "agent-row-now",
						className: "block truncate h-5 pl-7 pr-1 leading-4 text-xs text-text-secondary",
						children: m
					}),
					f && /* @__PURE__ */ Y(Ar, {
						row: t,
						now: y,
						several: _,
						selectedId: i,
						onSelect: o,
						timeOf: O
					})
				]
			}, t.id);
		})]
	});
}
function Dr({ always: t, children: n }) {
	return n == null || n === !1 ? null : /* @__PURE__ */ Y("span", {
		onClick: Or,
		className: e("items-center h-5 pl-2 text-text-secondary [&_button]:h-6 [&_button]:w-6 [&_button]:min-h-0 [&_svg]:size-3.5", t ? "inline-flex" : yr),
		children: n
	});
}
var Or = (e) => e.stopPropagation(), kr = {
	done: "text-text-secondary",
	current: "text-text-primary",
	failed: "text-text-primary",
	todo: "text-text-secondary opacity-85"
};
function Ar({ row: t, now: n, several: r, selectedId: i, onSelect: a, timeOf: o }) {
	let s = t.agents[0];
	return /* @__PURE__ */ X("div", {
		"data-testid": "agent-row-steps",
		className: "pl-7 pb-2 text-xs",
		children: [t.steps.length > 0 && /* @__PURE__ */ Y("ol", {
			"aria-label": "Steps",
			className: "m-0 p-0 list-none",
			children: t.steps.map((t) => {
				let r = t.startedAt ? xe({
					state: t.state === "current" ? "running" : "done",
					startedAt: t.startedAt,
					endedAt: t.endedAt ?? null
				}, n) : null;
				return /* @__PURE__ */ X("li", {
					"data-state": t.state,
					...t.state === "current" ? { "aria-current": "step" } : {},
					className: e("flex items-center h-6", kr[t.state]),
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
							children: /* @__PURE__ */ Y(vr, { mark: t.state === "done" ? "done" : t.state === "current" ? "running" : t.state === "failed" ? "failed" : null })
						}),
						/* @__PURE__ */ Y("span", {
							className: br,
							children: r == null ? null : be(r)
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
					Or(t), a?.(e, { toggle: t.metaKey || t.ctrlKey });
				},
				className: "flex items-center w-full h-6 p-0 border-none bg-transparent cursor-pointer text-left text-xs text-text-secondary hover:text-text-primary",
				children: [
					e.number != null && /* @__PURE__ */ Y("span", {
						className: "w-7 shrink-0",
						children: /* @__PURE__ */ Y(Ee, {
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
						children: /* @__PURE__ */ Y(vr, { mark: Cr(e, null, !1) })
					}),
					/* @__PURE__ */ Y("span", {
						className: br,
						children: o(e)
					})
				]
			}, e.id))
		}) : s && /* @__PURE__ */ Y("p", {
			"data-testid": "agent-row-who",
			className: "m-0 pt-1 truncate leading-5 text-[11px] text-text-secondary",
			children: [s.name, s.model && ce(s.model).replace(/^claude-/, "")].filter(Boolean).join(" · ")
		})]
	});
}
//#endregion
//#region src/components/compute/components/AgentRunTree.tsx
var jr = {
	queued: "queued",
	running: "running",
	waiting: "needs you",
	done: "done",
	failed: "failed",
	stopped: "stopped"
};
function Mr({ state: t }) {
	let n = {
		running: /* @__PURE__ */ Y(T, {
			size: "md",
			pulse: !0,
			color: "var(--color-primary)"
		}),
		waiting: /* @__PURE__ */ Y(T, {
			size: "md",
			color: "var(--color-warning)"
		}),
		queued: /* @__PURE__ */ Y("span", { className: "h-2 w-2 rounded-full border border-text-tertiary" }),
		stopped: /* @__PURE__ */ Y("span", { className: "h-2 w-2 rounded-[1px] bg-text-tertiary" }),
		done: /* @__PURE__ */ Y(h, { size: 14 }),
		failed: /* @__PURE__ */ Y(f, { size: 14 })
	};
	return /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		title: jr[t],
		className: e("w-4 shrink-0 inline-flex items-center justify-center", t === "done" && "text-success", t === "failed" && "text-danger"),
		children: n[t]
	});
}
function Nr(e, t) {
	let [n, r] = J(() => Date.now());
	return G(() => {
		if (e !== void 0 || !t) return;
		r(Date.now());
		let n = setInterval(() => r(Date.now()), 1e3);
		return () => clearInterval(n);
	}, [e, t]), e ?? n;
}
function Pr(e) {
	return e.criteria?.length ? /* @__PURE__ */ Y(Er, {
		...e,
		criteria: e.criteria
	}) : /* @__PURE__ */ Y(Fr, { ...e });
}
function Fr({ nodes: t, pulse: n, selectedId: r = null, openIds: i, onSelect: a, density: o = "auto", now: c, rowActions: l, label: u = "Agents", className: d, "data-testid": f = "agent-run-tree" }) {
	let [p, m] = J(() => /* @__PURE__ */ new Set()), [h, g] = J(null), _ = q(null), v = K(() => It(t, p), [t, p]), y = K(() => new Set(i), [i]), b = Nr(c, t.some((e) => xe(e, 0) != null && !e.endedAt)), x = (e) => e != null && v.some((t) => t.node.id === e), S = x(h) ? h : x(r) ? r : v[0]?.node.id ?? null, C = (e) => {
		let t = v[Math.max(0, Math.min(v.length - 1, e))];
		t && (g(t.node.id), _.current?.querySelectorAll("[role=\"treeitem\"]")[v.indexOf(t)]?.focus());
	}, w = (e, t) => m((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	}), ee = (e, t) => {
		if (e.target !== e.currentTarget) return;
		let n = v[t], r = p.has(n.node.id);
		switch (e.key) {
			case "ArrowDown":
				C(t + 1);
				break;
			case "ArrowUp":
				C(t - 1);
				break;
			case "Home":
				C(0);
				break;
			case "End":
				C(v.length - 1);
				break;
			case "ArrowRight":
				n.hasChildren && r ? w(n.node.id, !1) : n.hasChildren && C(t + 1);
				break;
			case "ArrowLeft":
				if (n.hasChildren && !r) w(n.node.id, !0);
				else {
					let e = v.findIndex((e) => e.node.id === n.node.parentId);
					e >= 0 && C(e);
				}
				break;
			case "Enter":
			case " ":
				a?.(n.node, { toggle: e.metaKey || e.ctrlKey });
				break;
			default: return;
		}
		e.preventDefault(), e.stopPropagation();
	}, te = o === "full" ? "flex" : o === "narrow" ? "hidden" : "hidden @[32rem]:flex", T = o === "narrow" ? "flex-1" : o === "full" ? "w-44" : "flex-1 @[32rem]:flex-none @[32rem]:w-44";
	return /* @__PURE__ */ Y("div", {
		ref: _,
		role: "tree",
		"aria-label": u,
		"data-testid": f,
		className: e("@container flex flex-col w-full min-w-0 text-sm", d),
		children: v.map((i, c) => {
			let { node: u, depth: d } = i, f = u.id === r, m = xe(u, b), h = m == null ? null : He(m), _ = u.tokens == null ? null : Ve(u.tokens), v = y.has(u.id);
			return /* @__PURE__ */ X("div", {
				role: "treeitem",
				"aria-level": d + 1,
				"aria-selected": f,
				...i.hasChildren ? { "aria-expanded": !p.has(u.id) } : {},
				"aria-label": [
					u.number != null && String(u.number),
					u.name,
					!u.waiting && n?.[u.id]?.kind === "stuck" ? "stuck" : jr[u.state],
					u.waiting?.text,
					u.task,
					h,
					_ && `${_} tokens`,
					v && "open beside"
				].filter(Boolean).join(", "),
				"data-state": u.state,
				"data-open": v || void 0,
				tabIndex: u.id === S ? 0 : -1,
				onFocus: (e) => {
					e.target === e.currentTarget && g(u.id);
				},
				onClick: (e) => a?.(u, { toggle: e.metaKey || e.ctrlKey }),
				onKeyDown: (e) => ee(e, c),
				className: e("group relative flex items-center h-9 px-2 rounded-md cursor-pointer select-none outline-none", "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary", f ? "bg-primary-bg" : "hover:bg-surface-hover"),
				children: [
					/* @__PURE__ */ Y(Oe, { pulse: n?.[u.id] }),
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
					/* @__PURE__ */ Y(Mr, { state: u.state }),
					u.number != null && /* @__PURE__ */ Y("span", {
						className: "pl-1.5 inline-flex",
						children: /* @__PURE__ */ Y(Ee, {
							value: u.number,
							active: f
						})
					}),
					/* @__PURE__ */ X("span", {
						title: u.name,
						className: e("pl-2 min-w-0 shrink truncate font-medium text-text-primary", T, d === 0 && o !== "narrow" && (o === "full" ? "w-50" : "@[32rem]:w-50")),
						children: [u.name, p.has(u.id) && /* @__PURE__ */ X("span", {
							className: "text-text-tertiary",
							children: [" +", Ir(t, u.id)]
						})]
					}),
					/* @__PURE__ */ Y("span", {
						className: e("flex-1 min-w-0 pl-2", te),
						children: /* @__PURE__ */ Y("span", {
							title: u.task ?? void 0,
							className: "truncate text-text-secondary",
							children: u.task
						})
					}),
					l && /* @__PURE__ */ Y("span", {
						onClick: (e) => e.stopPropagation(),
						className: "shrink-0 hidden group-hover:inline-flex group-focus-within:inline-flex items-center gap-1 pl-2",
						children: l(u)
					}),
					(u.waiting || n?.[u.id]?.kind === "stuck") && /* @__PURE__ */ Y("span", {
						className: "shrink-0 pl-2 text-xs font-medium text-warning-fg",
						children: u.waiting ? "needs you" : "stuck"
					}),
					v && /* @__PURE__ */ Y("span", {
						"aria-hidden": "true",
						title: "Open beside",
						className: e("shrink-0 pl-2 inline-flex", f ? "text-text-primary" : "text-text-tertiary"),
						children: /* @__PURE__ */ Y(s, { size: 14 })
					}),
					/* @__PURE__ */ Y("span", {
						className: "w-18 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary",
						children: h
					}),
					/* @__PURE__ */ Y("span", {
						className: e("w-18 shrink-0 justify-end whitespace-nowrap tabular-nums text-text-secondary", te),
						children: _
					})
				]
			}, u.id);
		})
	});
}
function Ir(e, t) {
	return It(e).reduce((e, { node: n, depth: r }) => n.id === t ? {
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
var Lr = {
	sm: "h-[min(24rem,70vh)]",
	md: "h-[min(34rem,75vh)]",
	lg: "h-[min(44rem,80vh)]"
};
function Rr({ computerId: t, onInstruct: n, size: r = "md", keymap: i, leader: a, idleWindowMs: o, chrome: s = "app", className: c }) {
	return /* @__PURE__ */ Y(dr, {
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
		className: e(Lr[r], c)
	});
}
//#endregion
//#region src/components/compute/components/MachinePresenceMenu.tsx
var zr = {
	connected: "success",
	stale: "caution",
	offline: "neutral"
}, Br = {
	connected: "connected",
	stale: "stale",
	offline: "offline"
};
function Vr(e) {
	return !e || e.mode === "disabled" ? "— sync off" : e.mode === "offline" ? "○ offline — queuing" : e.mode === "pending" ? `◐ ${e.pendingOps ?? "?"} pending` : "● synced";
}
function Hr(e, t = []) {
	let n = e.modelProvider === "bedrock" ? ce(e.model, t) : e.model ?? "—";
	return e.modelProvider ? `${e.modelProvider} · ${n}` : n;
}
function Ur(e) {
	return e.reduce((e, t) => e + t.sessions.length, 0);
}
function Wr({ session: e, models: t }) {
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
						children: Hr(e, t)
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
				children: [e.contextUsed != null && /* @__PURE__ */ Y(te, {
					label: "ctx",
					value: e.contextUsed,
					tone: "surface",
					segments: 8,
					className: "shrink-0"
				}), /* @__PURE__ */ Y("span", {
					className: "text-[10px] font-mono text-text-tertiary truncate",
					title: e.memory?.pullCursorAgeS == null ? void 0 : `read replica ${e.memory.pullCursorAgeS}s behind the mesh`,
					children: Vr(e.memory)
				})]
			})
		]
	});
}
function Gr({ nodes: t, models: r = [], onOpenLab: i, onManage: a, className: o, "data-testid": s = "machine-presence-menu" }) {
	let c = q(null), [l, u] = J(!1);
	if (t.length === 0) return null;
	let d = Ur(t), f = t.some((e) => e.status === "connected") ? "connected" : t.some((e) => e.status === "stale") ? "stale" : "offline", p = t.length === 1 ? t[0].label : `${t.length} machines`, m = f === "connected" && d > 0;
	return /* @__PURE__ */ X(Bt, { children: [/* @__PURE__ */ Y("button", {
		"data-ui-part": "",
		ref: c,
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": l,
		"aria-label": `Local machines: ${p}, ${d} active session${d === 1 ? "" : "s"}, ${Br[f]}`,
		title: `${p} — ${Br[f]}`,
		onClick: () => u((e) => !e),
		"data-testid": s,
		className: e("inline-flex items-center cursor-pointer rounded-md border border-border px-2 py-1", "bg-transparent hover:bg-surface-hover transition-colors duration-100", l && "bg-surface-hover", o),
		children: /* @__PURE__ */ Y(n, {
			size: "xs",
			mono: !0,
			tone: zr[f],
			dot: m ? "pulse" : "static",
			className: "bg-transparent px-0",
			children: d === 0 ? `⌂ ${p}` : `⌂ ${p} · ${d}`
		})
	}), /* @__PURE__ */ Y(S, {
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
						/* @__PURE__ */ Y(x, { children: e.label }),
						e.platform && /* @__PURE__ */ Y("span", {
							className: "text-[10px] font-mono text-text-tertiary",
							children: e.platform
						}),
						/* @__PURE__ */ Y("span", { className: "flex-1" }),
						/* @__PURE__ */ Y(n, {
							size: "xs",
							uppercase: !0,
							tone: zr[e.status],
							dot: "static",
							children: Br[e.status]
						})
					]
				}), e.sessions.length > 0 ? /* @__PURE__ */ Y("ul", {
					className: "flex flex-col",
					children: e.sessions.map((e) => /* @__PURE__ */ Y(Wr, {
						session: e,
						models: r
					}, e.id))
				}) : /* @__PURE__ */ Y(re, {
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
function Kr({ command: r, lines: o, running: s = !1, exitCode: c, onOpenShell: l, id: u, className: d, "data-testid": f = u ? `command-output-${u}` : "command-output" }) {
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
	return /* @__PURE__ */ Y(ne, {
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
var qr = {
	docked: "▭",
	grid: "▦",
	stack: "▤",
	floating: "▢"
};
function Jr(e) {
	G(() => {
		if (!e) return;
		let t = (e) => {
			let t = e.metaKey || e.ctrlKey;
			if (t && (e.key === "'" || e.key === "\"")) {
				e.preventDefault(), e.stopPropagation(), e.shiftKey ? Je() : ge(z().mode === "hidden");
				return;
			}
			if (z().mode !== "hidden") {
				if (e.altKey && !t && /^[1-9]$/.test(e.key)) {
					e.preventDefault(), e.stopPropagation(), Be(Number(e.key) - 1);
					return;
				}
				e.ctrlKey && e.key === "Tab" && (e.preventDefault(), e.stopPropagation(), At(e.shiftKey ? -1 : 1));
			}
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]);
}
function Yr({ status: e }) {
	let t = k[e];
	return /* @__PURE__ */ Y("span", {
		"aria-hidden": "true",
		title: t.help,
		className: `w-1.5 h-1.5 rounded-full shrink-0 ${t.pulse ? "animate-pulse" : ""}`,
		style: { background: t.color }
	});
}
function Xr({ shell: e, active: t, labelled: n }) {
	return /* @__PURE__ */ X("div", {
		className: "flex flex-col min-h-0 h-full",
		children: [n && /* @__PURE__ */ X("div", {
			className: "flex items-center gap-1.5 px-2 py-1 border-b shrink-0 bg-code-surface border-code-border",
			children: [
				/* @__PURE__ */ Y(Yr, { status: e.status }),
				/* @__PURE__ */ Y("span", {
					className: "text-[10px] font-mono text-code-muted",
					children: e.label
				}),
				/* @__PURE__ */ Y("div", { className: "flex-1" }),
				/* @__PURE__ */ Y("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => it(e.id),
					"aria-label": `Close ${e.label}`,
					className: "text-[10px] bg-transparent border-none cursor-pointer px-1 leading-none text-code-muted hover:text-code-red",
					children: "×"
				})
			]
		}), /* @__PURE__ */ Y("div", {
			className: "flex-1 min-h-0",
			children: e.kind === "output" && e.output ? /* @__PURE__ */ Y(Kr, {
				id: e.id,
				command: e.output.command,
				lines: e.output.lines,
				running: e.output.running,
				...e.output.exitCode === void 0 ? {} : { exitCode: e.output.exitCode },
				...e.output.onOpenShell ? { onOpenShell: e.output.onOpenShell } : {},
				className: "h-full"
			}) : /* @__PURE__ */ Y(pt, {
				sessionId: e.sessionId,
				shellId: e.id,
				label: e.label,
				...e.cwd ? { cwd: e.cwd } : {},
				chrome: !1,
				fillHeight: !0,
				autoConnect: t,
				onStatus: (t, n) => jt(e.id, t, n)
			})
		})]
	});
}
function Zr({ hotkeys: e = !0, reconcile: t = !0, className: n = "" }) {
	let r = zt(de, z, z), i = H();
	Jr(e);
	let a = K(() => (i?.computers ?? []).map((e) => e.sessionId), [i?.computers]);
	if (G(() => {
		!t || a.length === 0 || me(a);
	}, [t, a]), r.mode === "hidden" || r.shells.length === 0) return null;
	let o = ft(r.mode), s = /* @__PURE__ */ X("div", {
		style: Jn,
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
							onClick: () => Ft(e.id),
							title: `${e.label} · ⌥${t + 1}`,
							"aria-current": n ? "true" : void 0,
							className: `flex items-center gap-1.5 text-[11px] font-mono cursor-pointer border-none bg-transparent p-0 ${n ? "text-code-text" : "text-code-muted hover:text-code-text"}`,
							children: [
								/* @__PURE__ */ Y(Yr, { status: e.status }),
								e.label,
								e.unread && !n && /* @__PURE__ */ Y("span", {
									className: "w-1 h-1 rounded-full bg-code-blue",
									title: "new output while you were away"
								})
							]
						}), /* @__PURE__ */ Y("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => it(e.id),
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
					children: Object.keys(qr).map((e) => /* @__PURE__ */ Y("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => je(e),
						title: `${e} layout — ⌘⇧' cycles`,
						"aria-pressed": r.mode === e,
						className: `px-1.5 py-0.5 text-[10px] cursor-pointer border-none ${r.mode === e ? "bg-code-border text-code-text" : "bg-transparent text-code-muted hover:text-code-text"}`,
						children: qr[e]
					}, e))
				}),
				/* @__PURE__ */ Y("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => ge(!1),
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
					onMouseDown: () => Ft(e.id),
					"aria-hidden": !o && !t,
					className: o ? `min-h-[160px] rounded border overflow-hidden flex flex-col ${t ? "border-code-green/50" : "border-code-border"}` : "absolute inset-0",
					style: o ? void 0 : { visibility: t ? "visible" : "hidden" },
					children: /* @__PURE__ */ Y(Xr, {
						shell: e,
						active: o || t,
						labelled: o
					})
				}, e.id);
			})
		})]
	});
	if (r.mode === "floating") return /* @__PURE__ */ Y(E, {
		open: !0,
		onClose: () => ge(!1),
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
		style: r.mode === "stack" ? Jn : {
			...Jn,
			height: r.geometry.dockHeight
		},
		children: s
	});
}
//#endregion
//#region src/components/compute/components/AgentRunProgress.tsx
function Qr({ criteria: t, className: n, "data-testid": i = "agent-run-progress" }) {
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
var $r = String.raw`find . -maxdepth 3 \( -name .git -o -name node_modules -o -name .venv -o -name __pycache__ -o -name dist \) -prune -printf "p %p\n" -o -printf "%y %p\n" 2>/dev/null | head -400`, ei = "git log --oneline -3 2>/dev/null; git status --short 2>/dev/null | head -5", ti = 400;
function ni(e) {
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
	return ri(t), t;
}
function ri(e) {
	e.sort((e, t) => e.kind === t.kind ? e.name.localeCompare(t.name) : e.kind === "dir" ? -1 : 1);
	for (let t of e) ri(t.children);
}
function ii(e) {
	return e.children.reduce((e, t) => e + 1 + ii(t), 0);
}
function ai(e, t, n = 0) {
	let r = [];
	for (let i of e) r.push({
		node: i,
		depth: n
	}), i.kind === "dir" && !i.pruned && t.has(i.path) && r.push(...ai(i.children, t, n + 1));
	return r;
}
//#endregion
//#region src/components/compute/fixtures/mockShell.ts
var oi = "mock-shell:", Q = "/mnt/workspace", si = "bedrock_agentcore", $ = {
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
}, ci = {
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
}, li = {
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
}, ui = [
	["Read", "src/main.py"],
	["Grep", "\"def handler\" (1 file)"],
	["Edit", "src/main.py · +1 -1"],
	["Bash", "pytest -q → 4 passed in 0.62s"]
], di = [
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
], fi = /* @__PURE__ */ new Map();
function pi(e, t) {
	let n = t ?? `mock-${Math.random().toString(36).slice(2, 8)}`;
	return {
		url: `${oi}//${e}?shell=${encodeURIComponent(n)}`,
		shellId: n
	};
}
function mi(e) {
	let t = [], n = /"([^"]*)"|'([^']*)'|(\S+)/g, r = n.exec(e);
	for (; r;) t.push(r[1] ?? r[2] ?? r[3] ?? ""), r = n.exec(e);
	return t;
}
function hi(e, t) {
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
function gi(e) {
	return e.endsWith("/") ? `${$.bold}${$.blue}${e.slice(0, -1)}${$.reset}` : e;
}
var _i = class extends EventTarget {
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
		this.shellId = new URLSearchParams(t < 0 ? "" : e.slice(t + 1)).get("shell") ?? "mock-shell", this.session = fi.get(this.shellId) ?? {
			cwd: Q,
			attached: !1
		}, fi.set(this.shellId, this.session), this.later(() => this.handshake(), 60);
	}
	send(e) {
		if (this.readyState !== this.OPEN) return;
		let t = vi(e);
		if (!t || t.length === 0) return;
		let n = t[0];
		if (n === B.CLOSE) {
			this.exit(0);
			return;
		}
		n === B.STDIN && this.feed(this.decoder.decode(t.subarray(1)));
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
		this.readyState = this.OPEN, this.frame(B.STATUS, JSON.stringify({ metadata: {
			shellId: this.shellId,
			reconnected: this.session.attached
		} })), this.write(this.session.attached ? `${$.dim}reattached to ${this.shellId}${$.reset}\r\n` : [
			`${$.green}${xi.title}${$.reset} ${$.dim}· ${xi.detail}${$.reset}`,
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
		this.frame(B.STDOUT, e);
	}
	fail(e) {
		this.frame(B.STDERR, `${$.red}${e}${$.reset}\r\n`);
	}
	prompt() {
		this.write(`${$.green}${si}${$.reset}:${$.bold}${$.blue}${this.session.cwd}${$.reset}$ `);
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
		this.frame(B.STATUS, JSON.stringify({ details: { causes: [{
			reason: "ExitCode",
			message: String(e)
		}] } })), fi.delete(this.shellId), this.close(1e3, "shell exited");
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
			await this.dispatch(mi(t));
		} finally {
			this.busy = !1, this.readyState === this.OPEN && this.prompt();
		}
	}
	async dispatch(e) {
		let [t, ...n] = e;
		switch (t) {
			case "help":
				this.write(`${di.join("\r\n")}\r\n`);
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
		let t = hi(this.session.cwd, e.find((e) => !e.startsWith("-")) ?? "."), n = ci[t];
		if (!n) {
			if (li[t] !== void 0) {
				this.write(`${t}\r\n`);
				return;
			}
			this.fail(`ls: cannot access '${t}': No such file or directory`);
			return;
		}
		let r = e.some((e) => e.startsWith("-") && e.includes("a")) ? n : n.filter((e) => !e.startsWith("."));
		this.write(`${r.map(gi).join("  ")}\r\n`);
	}
	chdir(e) {
		let t = hi(this.session.cwd, e[0] ?? "~");
		if (!ci[t]) {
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
			let e = hi(this.session.cwd, t), n = li[e];
			if (n === void 0) {
				this.fail(ci[e] ? `cat: ${t}: Is a directory` : `cat: ${t}: No such file or directory`);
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
			let r = hi(this.session.cwd, t), i = li[r];
			if (i === void 0) {
				this.fail(`${e}: cannot open '${t}' for reading: ${ci[r] ? "Is a directory" : "No such file or directory"}`);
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
		for (let [e, t] of ui) {
			if (await this.wait(520), this.cancelled || this.readyState !== this.OPEN) return;
			this.write(`  ${$.cyan}⏺${$.reset} ${$.bold}${e}${$.reset}(${t})\r\n`);
		}
		await this.wait(420), !(this.cancelled || this.readyState !== this.OPEN) && this.write(`${$.green}✓${$.reset} done · ${ui.length + 1} turns · 6.4s · ${$.yellow}$0.0184${$.reset}\r\n`);
	}
};
function vi(e) {
	return ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e instanceof ArrayBuffer ? new Uint8Array(e) : null;
}
var yi = null, bi = {
	title: "Simulated computer shell",
	detail: "no computer attached"
}, xi = bi;
function Si(e = {}) {
	let t = e.scheme ?? "mock-shell:";
	e.banner && (xi = {
		...bi,
		...e.banner
	});
	let n = globalThis.WebSocket;
	if (typeof n != "function") return () => {};
	if (yi) yi.count += 1;
	else {
		class e extends n {
			constructor(e, n) {
				let r = typeof e == "string" ? e : e.href;
				if (r.startsWith(t)) return new _i(r);
				super(e, n);
			}
		}
		globalThis.WebSocket = e, yi = {
			native: n,
			count: 1
		};
	}
	let r = !1;
	return () => {
		r || !yi || (r = !0, --yi.count, !(yi.count > 0) && (globalThis.WebSocket = yi.native, yi = null, xi = bi, fi.clear()));
	};
}
//#endregion
//#region src/components/compute/fixtures/mockTail.ts
var Ci = "mock-tail:", wi = (e) => ({
	type: "assistant",
	message: { content: [{
		type: "text",
		text: e
	}] }
}), Ti = (e, t) => ({
	type: "assistant",
	message: { content: [{
		type: "tool_use",
		name: e,
		input: t
	}] }
}), Ei = [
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
				data: wi("Reading the lockfile and resolving the dependency graph.")
			},
			{
				afterMs: 1300,
				data: Ti("Bash", { command: "npm audit --json" })
			},
			{
				afterMs: 2100,
				data: wi("3 advisories: 1 high, 2 moderate. Checking whether the high one is reachable.")
			},
			{
				afterMs: 1700,
				data: Ti("Grep", { pattern: "serialize-javascript" })
			},
			{
				afterMs: 2400,
				data: wi("Reachable from the report renderer only. Bumping it and pinning the transitive.")
			},
			{
				afterMs: 1400,
				data: Ti("Edit", { file: "package.json" })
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
				data: wi("Pulling the last 40 CI runs.")
			},
			{
				afterMs: 1500,
				data: Ti("Bash", { command: "gh run list --limit 40" })
			},
			{
				afterMs: 2300,
				data: wi("Two suites flap: session-epoch and the canary rollup. Both look time-dependent.")
			},
			{
				afterMs: 1900,
				data: Ti("Read", { file: "src/lib/__tests__/session-epoch.test.ts" })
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
				data: wi("Dumping the live schema.")
			},
			{
				afterMs: 1600,
				data: Ti("Bash", { command: "psql -c \"\\d+ public.*\"" })
			},
			{
				afterMs: 2400,
				data: wi("One table differs: environments has a column the checked-in DDL does not.")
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
], Di = (...e) => Ti("TodoWrite", { todos: e.map(([e, t, n]) => ({
	content: e,
	status: t,
	...n ? { activeForm: n } : {}
})) }), Oi = [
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
				data: Di([
					"Read the login route",
					"in_progress",
					"Reading the login route"
				], ["Add a limiter middleware", "pending"], ["Write tests", "pending"], ["Open a pull request", "pending"])
			},
			{
				afterMs: 900,
				data: Ti("Read", { file_path: "src/routes/login.ts" })
			},
			{
				afterMs: 1100,
				data: Di(["Read the login route", "completed"], [
					"Add a limiter middleware",
					"in_progress",
					"Adding the limiter middleware"
				], ["Write tests", "pending"], ["Open a pull request", "pending"])
			},
			{
				afterMs: 1300,
				data: Ti("Edit", { file_path: "src/routes/login.ts" })
			},
			{
				afterMs: 1200,
				data: Ti("Bash", { command: "npm test -- login" })
			},
			{
				afterMs: 1400,
				data: Di(["Read the login route", "completed"], ["Add a limiter middleware", "completed"], ["Write tests", "completed"], [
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
function ki(e, t) {
	return `${Ci}//${e}${t ? `?script=${encodeURIComponent(t)}` : ""}`;
}
function Ai(e) {
	let t = /script=([^&]+)/.exec(e)?.[1];
	if (t) {
		let e = [...Ei, ...Oi].find((e) => e.id === decodeURIComponent(t));
		if (e) return e;
	}
	let n = e.slice(10).replace(/^\/+/, "").split("?")[0] ?? "", r = 0;
	for (let e of n) r = r * 31 + e.charCodeAt(0) >>> 0;
	return Ei[r % Ei.length];
}
var ji = class {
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
		let n = Ai(e), r = 0;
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
}, Mi = null;
function Ni(e = {}) {
	let t = e.scheme ?? "mock-tail:", n = globalThis.EventSource;
	if (Mi) Mi.count += 1;
	else {
		Mi = {
			native: n,
			count: 1
		};
		let e = function(e, r) {
			if (typeof e == "string" && e.startsWith(t)) return new ji(e, r);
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
		Mi && (--Mi.count, !(Mi.count > 0) && (Mi.native ? globalThis.EventSource = Mi.native : delete globalThis.EventSource, Mi = null));
	};
}
//#endregion
export { st as AGENT_PANE_KIND, xt as AGENT_STATUSES, I as ATTENTION_ORDER, R as AgentPane, Qr as AgentRunProgress, Pr as AgentRunTree, A as COMPUTE_STATUS, ke as COMPUTE_STORAGE_KEYS, Kr as CommandOutputPane, Zr as ComputeDock, Tt as ComputeProvider, dr as ComputerLab, Rr as ComputerWorkspace, le as DEFAULT_IDLE_WINDOW_MS, Hn as DEFAULT_KEYMAP, Ye as DEFAULT_PANE_KINDS, Dt as DETACH_BYTE, Ne as DOCK_STORAGE_KEY, ve as FLEET_STORAGE_KEY, Qe as HEARTBEAT_MS, Se as LAB_LAYOUT_STORAGE_KEY, V as LOGS_PANE_KIND, sr as LabChooser, Sn as LabFleetRail, On as LabHeader, Ue as LabInstructContext, An as LabPaneToolbar, ir as LabRail, Mt as LogsPane, tt as MAX_FRAME_BYTES, Ht as MAX_RATIO, yt as MAX_RETRIES, ot as MAX_SHELLS, Vt as MIN_RATIO, oi as MOCK_SHELL_SCHEME, Oi as MOCK_TAIL_DEMO_SCRIPTS, Ci as MOCK_TAIL_SCHEME, Ei as MOCK_TAIL_SCRIPTS, Gr as MachinePresenceMenu, j as PaneStatusLine, cr as PaneTreeView, nr as ProjectSummary, B as SHELL_CHANNEL, Ct as SHELL_PANE_KIND, k as SHELL_STATUS, pt as ShellTerminal, Xe as TAIL_PANE_KIND, Vn as TMUX_LEADER, et as TailPane, O as UNASSIGNED_PROJECT_ID, ti as WORKSPACE_ENTRY_CAP, $r as WORKSPACE_FIND_COMMAND, ei as WORKSPACE_GIT_COMMAND, Bn as WorkspacePane, xe as agentElapsedMs, we as agentRunEventSource, Fe as agentRunFrame, an as agentRunPane, It as agentRunRows, Et as appendTailFrame, rn as arrangePanes, ni as buildWorkspaceTree, Ge as byAttention, Le as byteRate, Te as clearComputeStorage, pe as clockTime, at as closeAdvice, qt as closePane, it as closeShell, ii as countDescendants, Gt as countPanes, Ie as createComputeClient, U as currentRun, Je as cycleLayout, $t as cyclePane, At as cycleShell, gn as defaultKindFor, ct as deliveryStep, ze as elapsed, en as enclosingSplit, rt as encodeFrame, qe as encodeResize, kt as exhaustedAdvice, Pt as exitCodeOf, se as expiryPressure, Wt as findLeaf, Ot as fixtureComputers, $e as fixtureMachines, nt as fixtureModels, bt as fixtureRuntimeStatus, ht as fixtureWorkspace, Ft as focusShell, He as formatAgentElapsed, Ve as formatAgentTokens, he as formatRate, oe as formatTokens, or as fuzzyScore, L as gateStep, z as getDock, Kn as groupBindings, xn as groupQuickLine, We as hasAgent, Si as installMockShellSocket, Ni as installMockTailSource, Un as isLeaderKey, Ke as isLocalComputer, hn as kindsFor, qn as labelFor, P as latestPlan, Xt as layoutRects, Z as listLeaves, Ut as makeLeaf, Gn as matchBinding, Wn as matchLeaderBinding, Pe as matchesQuery, Vr as memorySummary, pi as mockShellUrl, ki as mockTailUrl, Qt as neighborPane, _n as nextKind, Nt as openOutputTab, Re as openShell, vt as parsePlan, Ae as pendingQuestion, Hr as providerSummary, vn as quotaUsage, tn as ratioOf, me as reconcileDock, _t as reduceTailFrame, jt as reportShellStatus, mn as resolveKind, D as rollUpProjects, ye as runInstructionAsTasks, Be as selectShellByIndex, ge as setDockVisible, F as setGeometry, je as setMode, Jt as setRatio, ce as shortModelName, ft as showsAllPanes, Kt as splitPane, M as statusOf, dt as stepLevel, N as stepSource, de as subscribeDock, ue as summarizeFleet, wt as summarizeTool, ut as toggleFloating, Ze as toolStep, Yt as updateLeaf, gt as useCompute, De as useComputeFleet, H as useComputeOptional, ae as useComputeProjects, St as useComputeTail, mt as useComputeTask, Ce as useLabInstruct, pn as useLabLayout, ie as useProjectRollups, ai as visibleRows };
