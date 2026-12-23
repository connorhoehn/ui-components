import { t as e } from "./usePrefersReducedMotion-Cllucr7i.js";
import { f as t, n, s as r } from "./Button-CNs6s-fA.js";
import { d as i, f as a, h as o } from "./tones-B_gRap9d.js";
import { t as s } from "./Chip-BiUAnVG4.js";
import { n as c, t as l } from "./Stack-BH1bSV8v.js";
import { n as u, t as d } from "./Text-CNzUNZwm.js";
import { t as f } from "./Card-BIPp59Bx.js";
import { t as p } from "./IconButton-DBa7thdk.js";
import { A as m, C as h, E as g, N as _, Pt as v, T as y, c as b, f as x, g as S, h as C, l as w, m as T, ot as E, p as D, t as O, wt as k } from "./Icons-189DcrPS.js";
import { t as A } from "./Tooltip-Bx4hHU7Y.js";
import { t as j } from "./SectionLabel-BcmPjgwG.js";
import { t as M } from "./Input-CGBClXJ7.js";
import { t as N } from "./Select-BaRPIyTU.js";
import { t as P } from "./DropdownMenu-Dxx8j9z4.js";
import { t as F } from "./EmptyState-_WDGFWXI.js";
import { t as I } from "./Link-Ck34hHmc.js";
import { t as L } from "./Spinner-Ty671vKo.js";
import { t as R } from "./LoadingState-C5N6X2jX.js";
import { t as ee } from "./SegmentedControl-D7-TfTie.js";
import { t as z } from "./StatusPill-BP2K7-iT.js";
import { n as te } from "./ChatSidePanelRegistry-DMbcGdlR.js";
import { n as ne, t as B } from "./Tabs-KWykO3Ei.js";
import { n as V } from "./Avatar-DbK3VfHy.js";
import { n as H, t as U } from "./FilterChip-BErHRkDQ.js";
import { t as re } from "./SkeletonCard-BwQQFU7N.js";
import { t as ie } from "./TitledFrame-Bi35FF7j.js";
import { t as ae } from "./StatusDot-Bewx0y-8.js";
import { t as oe } from "./InlineAlert-B5_UBjJE.js";
import { t as se } from "./CardHeader-D0uTaChf.js";
import { t as ce } from "./LogStream-D9wW0f7_.js";
import { a as le, o as W, s as ue } from "./backdropTone-CkHppJGf.js";
import { a as de, i as fe, n as pe, o as me, r as he, s as ge } from "./canvasPaneInset-CYNZYQM-.js";
import { t as _e } from "./useMeasuredWidth-BjgtXU_R.js";
import { t as ve } from "./MetaLine-DXvSUI51.js";
import { t as ye } from "./Checkbox-d83oaTYq.js";
import { n as be } from "./useComputeProjects-ZSazDRet.js";
import { t as xe } from "./formatBytes-05ivRSJY.js";
import { n as Se, r as Ce } from "./PaneStatusLine-BBCWpzyK.js";
/* empty css               */
import { n as we, t as Te } from "./WorkInspector-B7cERWZ7.js";
import { t as Ee } from "./AnimatedEdge-R2YGdzVd.js";
import { Suspense as De, createContext as Oe, lazy as ke, useCallback as G, useContext as Ae, useEffect as K, useId as je, useImperativeHandle as Me, useMemo as q, useRef as J, useState as Y } from "react";
import { Fragment as Ne, jsx as X, jsxs as Z } from "react/jsx-runtime";
import { Background as Pe, BaseEdge as Fe, Controls as Ie, EdgeLabelRenderer as Le, Handle as Q, MarkerType as Re, Position as $, ReactFlow as ze, ReactFlowProvider as Be, getBezierPath as Ve, getSmoothStepPath as He, useReactFlow as Ue, useStore as We, useViewport as Ge } from "@xyflow/react";
import { forceCenter as Ke, forceCollide as qe, forceLink as Je, forceManyBody as Ye, forceSimulation as Xe, forceX as Ze, forceY as Qe } from "d3-force";
//#region src/components/graph/layout.ts
function $e(e, t = 11) {
	return e ? Math.ceil(e.length * t * .6) : 0;
}
function et(e) {
	let t = e.find((e) => e.group === "center");
	if (t) return t;
	let n = null, r = !1;
	for (let t of e) typeof t.weight == "number" && (!n || t.weight > n.weight ? (n = t, r = !1) : t.weight === n.weight && (r = !0));
	return n && !r ? n : null;
}
function tt(e) {
	let t = [];
	for (let n of e) {
		let e = n.group ?? "";
		e !== "center" && (t.includes(e) || t.push(e));
	}
	return t;
}
function nt(e, t, n, r, i = {}) {
	if (e.length === 0) return /* @__PURE__ */ new Map();
	switch (n) {
		case "grid": return it(e, r);
		case "flow": return ot(e, t, r, i.direction ?? "down");
		case "force": return at(e, t, r);
		default: return rt(e, r);
	}
}
function rt(e, { width: t, height: n, padding: r = 40 }) {
	let i = /* @__PURE__ */ new Map(), a = t / 2, o = n / 2, s = et(e), c = e.filter((e) => e !== s);
	if (s && i.set(s.id, {
		x: a,
		y: o
	}), c.length === 0) return i;
	let l = tt(c), u = /* @__PURE__ */ new Map();
	for (let e of c) {
		let t = e.group ?? "", n = u.get(t) ?? [];
		n.push(e), u.set(t, n);
	}
	let d = Math.max(24, Math.min(t, n) / 2 - r), f = l.length > 1 ? Math.max(24, d * .45) : d;
	return l.forEach((e, t) => {
		let n = u.get(e) ?? [], r = l.length > 1 ? f + (d - f) * t / (l.length - 1) : d, s = 2 * Math.PI / n.length, c = -Math.PI / 2 + t * s / 2;
		n.forEach((e, t) => {
			let n = c + t * s;
			i.set(e.id, {
				x: ft(a + r * Math.cos(n)),
				y: ft(o + r * Math.sin(n))
			});
		});
	}), i;
}
function it(e, { width: t, height: n, padding: r = 40 }) {
	let i = /* @__PURE__ */ new Map(), a = [];
	for (let t of e) {
		let e = t.group ?? "";
		a.includes(e) || a.push(e);
	}
	a.sort((e, t) => e === "center" ? -1 : +(t === "center"));
	let o = Math.max(1, t - r * 2), s = Math.max(1, n - r * 2);
	return a.forEach((t, c) => {
		let l = e.filter((e) => (e.group ?? "") === t), u = a.length === 1 ? n / 2 : r + s * c / (a.length - 1);
		l.forEach((e, t) => {
			let n = r + o * (t + .5) / l.length;
			i.set(e.id, {
				x: ft(n),
				y: ft(u)
			});
		});
	}), i;
}
function at(e, t, { width: n, height: r, padding: i = 40 }) {
	let a = e.length, o = new Map(e.map((e, t) => [e.id, t])), s = new Float64Array(a), c = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = 2 * Math.PI * e / a;
		s[e] = Math.cos(t) * 100, c[e] = Math.sin(t) * 100;
	}
	if (a === 1) return /* @__PURE__ */ new Map([[e[0].id, {
		x: n / 2,
		y: r / 2
	}]]);
	let l = [];
	for (let e of t) {
		let t = o.get(e.from), n = o.get(e.to);
		t !== void 0 && n !== void 0 && t !== n && l.push([
			t,
			n,
			Math.max(.25, e.weight ?? 1)
		]);
	}
	let u = Math.sqrt(9e4 / a), d = new Float64Array(a), f = new Float64Array(a);
	for (let e = 0; e < 120; e++) {
		let t = 60 * (1 - e / 120) + .5;
		d.fill(0), f.fill(0);
		for (let e = 0; e < a; e++) for (let t = e + 1; t < a; t++) {
			let n = s[e] - s[t], r = c[e] - c[t], i = Math.hypot(n, r);
			i < .01 && (n = .01 * (e - t), r = .01, i = Math.hypot(n, r));
			let a = u * u / i;
			d[e] += n / i * a, f[e] += r / i * a, d[t] -= n / i * a, f[t] -= r / i * a;
		}
		for (let [e, t, n] of l) {
			let r = s[e] - s[t], i = c[e] - c[t], a = Math.hypot(r, i) || .01, o = a * a / u * n;
			d[e] -= r / a * o, f[e] -= i / a * o, d[t] += r / a * o, f[t] += i / a * o;
		}
		for (let e = 0; e < a; e++) {
			d[e] -= s[e] * .05, f[e] -= c[e] * .05;
			let n = Math.hypot(d[e], f[e]) || 1, r = Math.min(n, t);
			s[e] += d[e] / n * r, c[e] += f[e] / n * r;
		}
	}
	let p = Infinity, m = -Infinity, h = Infinity, g = -Infinity;
	for (let e = 0; e < a; e++) p = Math.min(p, s[e]), m = Math.max(m, s[e]), h = Math.min(h, c[e]), g = Math.max(g, c[e]);
	let _ = Math.max(1, m - p), v = Math.max(1, g - h), y = Math.min((n - i * 2) / _, (r - i * 2) / v), b = (n - _ * y) / 2, x = (r - v * y) / 2, S = /* @__PURE__ */ new Map();
	return e.forEach((e, t) => {
		S.set(e.id, {
			x: ft(b + (s[t] - p) * y),
			y: ft(x + (c[t] - h) * y)
		});
	}), S;
}
function ot(e, t, n, r = "down", i = {}) {
	return st(e, t, n, r, i).positions;
}
function st(e, t, { width: n, height: r, padding: i = 40 }, a = "down", o = {}) {
	let s = e.length;
	if (s === 0) return {
		positions: /* @__PURE__ */ new Map(),
		width: n,
		height: r,
		rows: 1
	};
	let c = new Map(e.map((e, t) => [e.id, t])), l = /* @__PURE__ */ new Map(), u = [];
	for (let e of t) {
		let t = c.get(e.from), n = c.get(e.to);
		if (t === void 0 || n === void 0 || t === n) continue;
		let r = l.get(t) ?? /* @__PURE__ */ new Set();
		r.has(n) || (r.add(n), l.set(t, r), u.push([t, n]));
	}
	let d = new Uint8Array(s), f = /* @__PURE__ */ new Set();
	for (let e = 0; e < s; e++) {
		if (d[e]) continue;
		let t = [[e, [...l.get(e) ?? []]]];
		for (d[e] = 1; t.length;) {
			let e = t[t.length - 1], n = e[1].shift();
			if (n === void 0) {
				d[e[0]] = 2, t.pop();
				continue;
			}
			d[n] === 1 ? f.add(`${e[0]}>${n}`) : d[n] === 0 && (d[n] = 1, t.push([n, [...l.get(n) ?? []]]));
		}
	}
	let p = [], m = /* @__PURE__ */ new Set();
	for (let [e, t] of u) {
		let [n, r] = f.has(`${e}>${t}`) ? [t, e] : [e, t], i = `${n}>${r}`;
		m.has(i) || (m.add(i), p.push([n, r]));
	}
	let h = Array.from({ length: s }, () => []), g = Array.from({ length: s }, () => []), _ = Array(s).fill(0);
	for (let [e, t] of p) h[e].push(t), g[t].push(e), _[t]++;
	let v = Array(s).fill(0), y = [];
	for (let e = 0; e < s; e++) _[e] === 0 && y.push(e);
	for (let e = 0; e < y.length; e++) {
		let t = y[e];
		for (let e of h[t]) v[e] = Math.max(v[e], v[t] + 1), --_[e] === 0 && y.push(e);
	}
	let b = Math.max(...v) + 1, x = Array.from({ length: b }, () => []);
	for (let e = 0; e < s; e++) x[v[e]].push(e);
	let S = new Float64Array(s), C = (e) => e.forEach((e) => e.forEach((t, n) => {
		S[t] = (n + .5) / e.length;
	})), w = (e) => {
		C(e);
		let t = 0;
		for (let e = 0; e < p.length; e++) for (let n = e + 1; n < p.length; n++) {
			let [r, i] = p[e], [a, o] = p[n];
			v[r] === v[a] && v[i] === v[o] && (S[r] - S[a]) * (S[i] - S[o]) < 0 && t++;
		}
		return t;
	}, T = x.map((e) => [...e]), E = w(T);
	for (let e = 0; e < 8 && E > 0; e++) {
		let t = e % 2 == 0, n = t ? [...x.keys()].slice(1) : [...x.keys()].reverse().slice(1);
		for (let e of n) {
			C(x);
			let n = x[e].map((e, n) => {
				let r = t ? g[e] : h[e];
				return {
					v: e,
					bary: r.length ? r.reduce((e, t) => e + S[t], 0) / r.length : S[e],
					i: n
				};
			});
			n.sort((e, t) => e.bary - t.bary || e.i - t.i), x[e] = n.map((e) => e.v);
		}
		let r = w(x);
		r < E && (E = r, T = x.map((e) => [...e]));
	}
	if (x = T, a === "right") {
		let t = ut(e, x, {
			width: n,
			height: r,
			padding: i
		}, o);
		if (t) return t;
	}
	let D = a === "right" ? n : r, O = a === "right" ? r : n, k = Math.max(1, D - i * 2), A = Math.max(1, O - i * 2) / Math.max(...x.map((e) => e.length)), j = /* @__PURE__ */ new Map();
	return x.forEach((t, n) => {
		let r = b === 1 ? D / 2 : i + k * n / (b - 1), o = O / 2 - A * t.length / 2;
		t.forEach((t, n) => {
			let i = o + A * (n + .5);
			j.set(e[t].id, a === "right" ? {
				x: ft(r),
				y: ft(i)
			} : {
				x: ft(i),
				y: ft(r)
			});
		});
	}), {
		positions: j,
		width: n,
		height: r,
		rows: 1
	};
}
var ct = 12, lt = 8;
function ut(e, t, { width: n, height: r, padding: i }, { labelWidth: a, nodeRadius: o = 16 }) {
	let s = a ?? dt, c = o, l = t.map((t) => Math.max(2 * c, ...t.map((t) => s(e[t])))), u = (e) => (l[e] + l[e + 1]) / 2 + ct, d = t.length, f = 2 * c + 32, p = Math.max(...t.map((e) => e.length)), m = Math.max(1, r - i * 2), h = d > 1 ? (n - i * 2) / (d - 1) : Infinity, g = l[0] / 2 <= i && l[d - 1] / 2 <= i && m / p >= f;
	d === 1 && (g = l[0] / 2 <= n / 2 && m / p >= f);
	for (let e = 0; g && e < d - 1; e++) h < u(e) && (g = !1);
	if (g) return null;
	let _ = d > 1 ? Math.max(...l.slice(0, -1).map((e, t) => u(t))) : 0, v = Math.max(...l), y = Math.max(n, Math.ceil(v + 8)), b = Math.max(Math.min(i, y / 2), v / 2 + 4), x = Math.max(0, y - b * 2), S = _ > 0 ? Math.max(1, Math.min(d, Math.floor(x / _) + 1)) : 1, C = S > 1 ? x / (S - 1) : 0, w = Math.ceil(d / S), T = [];
	for (let e = 0; e < w; e++) {
		let n = t.slice(e * S, (e + 1) * S);
		T.push(Math.max(...n.map((e) => e.length)) * f);
	}
	let E = T.reduce((e, t) => e + t, 0) + lt * (w - 1), D = Math.max(r, Math.ceil(E + i * 2)), O = (D - E) / 2, k = /* @__PURE__ */ new Map();
	for (let n = 0; n < w; n++) {
		let r = n % 2 == 0;
		for (let i = 0; i < S; i++) {
			let a = n * S + i;
			if (a >= d) break;
			let o = r ? i : S - 1 - i, s = S > 1 ? b + C * o : y / 2, l = t[a], u = O + (T[n] - f * l.length) / 2;
			l.forEach((t, n) => k.set(e[t].id, {
				x: ft(s),
				y: ft(u + f * n + c + 4)
			}));
		}
		O += T[n] + lt;
	}
	return {
		positions: k,
		width: y,
		height: D,
		rows: w
	};
}
function dt(e) {
	let t = $e(e.label, 11);
	return e.group === "center" && e.sublabel ? Math.max(t, $e(e.sublabel, 10)) : t;
}
function ft(e) {
	return Math.round(e * 100) / 100;
}
//#endregion
//#region src/components/graph/NodeGraph.tsx
var pt = 480, mt = [
	{
		fill: "fill-info",
		bg: "bg-info"
	},
	{
		fill: "fill-success",
		bg: "bg-success"
	},
	{
		fill: "fill-warning",
		bg: "bg-warning"
	},
	{
		fill: "fill-accent",
		bg: "bg-accent"
	},
	{
		fill: "fill-caution",
		bg: "bg-caution"
	},
	{
		fill: "fill-danger",
		bg: "bg-danger"
	},
	{
		fill: "fill-neutral",
		bg: "bg-neutral"
	}
], ht = {
	fill: "fill-primary",
	bg: "bg-primary"
};
function gt(e, t) {
	if (e === "center") return ht;
	let n = t.indexOf(e ?? "");
	return mt[(n < 0 ? 0 : n) % mt.length];
}
var _t = .5, vt = 4, yt = {
	x: 0,
	y: 0,
	k: 1
};
function bt({ nodes: e, edges: n, layout: r = "radial", direction: i = "down", selectedId: a = null, onSelect: o, height: s = 320, className: c, "data-testid": l = "node-graph" }) {
	let u = q(() => tt(e), [e]), d = q(() => et(e), [e]), f = q(() => St(e, d), [e, d]), m = J(null), h = xt(m, r === "flow"), g = q(() => {
		if (r !== "flow") return {
			positions: nt(e, n, r, {
				width: 480,
				height: s
			}, { direction: i }),
			width: 480,
			height: s
		};
		let t = Math.max(16, ...f.values());
		return st(e, n, {
			width: h || 480,
			height: s
		}, i, {
			labelWidth: (e) => Math.max($e(e.label, 11), e === d && e.sublabel ? $e(e.sublabel, 10) : 0),
			nodeRadius: t
		});
	}, [
		e,
		n,
		r,
		i,
		s,
		h,
		f,
		d
	]), { positions: _, width: v } = g, y = h && v > h ? Math.ceil(g.height * h / v) : g.height, [b, x] = Y(yt), [S, C] = Y(null), w = J(null), T = J(null), [E, D] = Y(!1), O = () => {
		let e = w.current?.getBoundingClientRect();
		return e && e.width > 0 ? v / e.width : 1;
	};
	K(() => {
		let e = w.current;
		if (!e) return;
		let t = (t) => {
			t.preventDefault();
			let n = e.getBoundingClientRect(), r = n.width > 0 ? v / n.width : 1, i = (t.clientX - n.left) * r, a = (t.clientY - n.top) * r;
			x((e) => {
				let n = wt(e.k * (t.deltaY < 0 ? 1.1 : 1 / 1.1), _t, vt), r = n / e.k;
				return {
					k: n,
					x: i - (i - e.x) * r,
					y: a - (a - e.y) * r
				};
			});
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, [v]);
	let k = (e) => {
		e.button === 0 && (T.current = {
			startX: e.clientX,
			startY: e.clientY,
			originX: b.x,
			originY: b.y
		}, D(!0));
	};
	K(() => {
		if (!E) return;
		let e = (e) => {
			let t = T.current;
			if (!t) return;
			let n = O();
			x((r) => ({
				...r,
				x: t.originX + (e.clientX - t.startX) * n,
				y: t.originY + (e.clientY - t.startY) * n
			}));
		}, t = () => {
			T.current = null, D(!1);
		};
		return window.addEventListener("mousemove", e), window.addEventListener("mouseup", t), () => {
			window.removeEventListener("mousemove", e), window.removeEventListener("mouseup", t);
		};
	}, [E]);
	let A = (e) => o?.(e), j = (e, t) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), A(t));
	}, M = b.x === 0 && b.y === 0 && b.k === 1, N = q(() => new Map(e.map((e) => [e.id, e])), [e]);
	return /* @__PURE__ */ Z("div", {
		ref: m,
		className: t("relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface", c),
		"data-testid": l,
		children: [
			/* @__PURE__ */ X("svg", {
				ref: w,
				role: "img",
				"aria-label": `Graph of ${e.length} nodes`,
				viewBox: `0 0 ${v} ${g.height}`,
				width: "100%",
				height: y,
				className: t("block select-none touch-none", E ? "cursor-grabbing" : "cursor-grab"),
				onMouseDown: k,
				"data-testid": `${l}-svg`,
				children: /* @__PURE__ */ Z("g", {
					transform: `translate(${b.x} ${b.y}) scale(${b.k})`,
					"data-testid": `${l}-viewport`,
					children: [n.map((e, t) => {
						let n = _.get(e.from), r = _.get(e.to);
						if (!n || !r) return null;
						let i = a !== null && (e.from === a || e.to === a);
						return /* @__PURE__ */ Z("g", {
							"data-testid": `${l}-edge-${e.from}-${e.to}`,
							children: [/* @__PURE__ */ X("line", {
								x1: n.x,
								y1: n.y,
								x2: r.x,
								y2: r.y,
								strokeWidth: Ct(e.weight),
								className: i ? "stroke-primary" : "stroke-border-emphasis"
							}), e.label && /* @__PURE__ */ X("text", {
								x: (n.x + r.x) / 2,
								y: (n.y + r.y) / 2 - 4,
								textAnchor: "middle",
								className: "fill-text-tertiary text-[10px]",
								"data-testid": `${l}-edge-label-${e.from}-${e.to}`,
								children: e.label
							})]
						}, `${e.from}->${e.to}#${t}`);
					}), e.map((e) => {
						let n = _.get(e.id);
						if (!n) return null;
						let r = f.get(e.id) ?? 16, i = e.id === a, o = gt(e.group, u), s = `${l}-clip-${e.id}`;
						return /* @__PURE__ */ Z("g", {
							"data-ui-part": "",
							role: "button",
							tabIndex: 0,
							"aria-label": e.sublabel ? `${e.label}, ${e.sublabel}` : e.label,
							"aria-pressed": i,
							transform: `translate(${n.x} ${n.y})`,
							className: "cursor-pointer outline-none",
							onClick: (t) => {
								t.stopPropagation(), A(e);
							},
							onMouseDown: (e) => e.stopPropagation(),
							onKeyDown: (t) => j(t, e),
							onFocus: () => C(e.id),
							onBlur: () => C((t) => t === e.id ? null : t),
							"data-testid": `${l}-node-${e.id}`,
							"data-selected": i || void 0,
							children: [
								/* @__PURE__ */ X("title", { children: e.sublabel ?? e.label }),
								(i || S === e.id) && /* @__PURE__ */ X("circle", {
									r: r + 4,
									className: t("fill-none", i ? "stroke-primary" : "stroke-border-emphasis"),
									strokeWidth: 2,
									strokeDasharray: i ? void 0 : "3 3"
								}),
								e.avatarUrl ? /* @__PURE__ */ Z(Ne, { children: [
									/* @__PURE__ */ X("clipPath", {
										id: s,
										children: /* @__PURE__ */ X("circle", { r })
									}),
									/* @__PURE__ */ X("circle", {
										r,
										className: t("stroke-surface", o.fill),
										strokeWidth: 2
									}),
									/* @__PURE__ */ X("image", {
										href: e.avatarUrl,
										x: -r,
										y: -r,
										width: r * 2,
										height: r * 2,
										clipPath: `url(#${s})`,
										preserveAspectRatio: "xMidYMid slice"
									})
								] }) : /* @__PURE__ */ X("circle", {
									r,
									fill: e.color,
									className: t("stroke-surface", !e.color && o.fill),
									strokeWidth: 2
								}),
								!e.avatarUrl && /* @__PURE__ */ X("text", {
									y: 1,
									textAnchor: "middle",
									dominantBaseline: "middle",
									className: "pointer-events-none fill-white text-[10px] font-semibold",
									children: Tt(e.label)
								}),
								/* @__PURE__ */ X("text", {
									y: r + 12,
									textAnchor: "middle",
									className: "pointer-events-none fill-text-primary text-[11px]",
									children: e.label
								}),
								e === d && e.sublabel && /* @__PURE__ */ X("text", {
									y: r + 24,
									textAnchor: "middle",
									className: "pointer-events-none fill-text-tertiary text-[10px]",
									children: e.sublabel
								})
							]
						}, e.id);
					})]
				})
			}),
			/* @__PURE__ */ Z("div", {
				className: "pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2",
				children: [u.length > 0 && (u.length > 1 || u[0] !== "") ? /* @__PURE__ */ X("ul", {
					"aria-label": "Legend",
					className: "pointer-events-auto flex flex-wrap gap-x-3 gap-y-1 rounded-md bg-surface/85 px-2 py-1 text-[11px] text-text-secondary",
					"data-testid": `${l}-legend`,
					children: u.map((e) => /* @__PURE__ */ Z("li", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ X("span", {
							"aria-hidden": !0,
							className: t("inline-block h-2 w-2 rounded-full", gt(e, u).bg)
						}), e || "Other"]
					}, e || "(none)"))
				}) : /* @__PURE__ */ X("span", {}), /* @__PURE__ */ X(p, {
					size: "sm",
					"aria-label": "Reset view",
					title: "Reset view",
					disabled: M,
					onClick: () => x(yt),
					className: "pointer-events-auto bg-surface/85",
					"data-testid": `${l}-reset`,
					children: "⟲"
				})]
			}),
			a && N.get(a) && /* @__PURE__ */ Z("span", {
				className: "sr-only",
				"aria-live": "polite",
				children: ["Selected ", N.get(a).label]
			})
		]
	});
}
function xt(e, t) {
	let [n, r] = Y(0);
	return K(() => {
		let n = e.current;
		if (!t || !n) return;
		let i = () => r(Math.round(n.clientWidth));
		if (i(), typeof ResizeObserver > "u") return;
		let a = new ResizeObserver(i);
		return a.observe(n), () => a.disconnect();
	}, [e, t]), n;
}
function St(e, t) {
	let n = e.map((e) => e.weight).filter((e) => typeof e == "number"), r = Math.min(...n), i = Math.max(...n), a = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n === t) {
			a.set(n.id, 22);
			continue;
		}
		typeof n.weight == "number" && i > r ? a.set(n.id, Math.round(14 + 10 * (n.weight - r) / (i - r))) : a.set(n.id, 16);
	}
	return a;
}
function Ct(e) {
	return typeof e == "number" ? wt(1 + e * 1.5, 1, 5) : 1.5;
}
function wt(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function Tt(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "" : t.length === 1 ? t[0].slice(0, 2).toUpperCase() : (t[0][0] + t[t.length - 1][0]).toUpperCase();
}
//#endregion
//#region src/components/graph/PeopleGraph.tsx
var Et = "__query__";
function Dt(e, t) {
	let n = e.tags ?? [];
	if (n.length === 0) return;
	let r = (t ?? "").trim().toLowerCase();
	if (r) {
		let e = n.find((e) => {
			let t = e.toLowerCase();
			return r.includes(t) || t.includes(r);
		});
		if (e) return e;
	}
	return n[0];
}
function Ot(e, t) {
	let n = [{
		id: Et,
		label: t?.trim() || "Everyone",
		sublabel: `${e.length} ${e.length === 1 ? "person" : "people"}`,
		group: "center"
	}], r = [];
	for (let i of e) {
		let e = Dt(i, t);
		n.push({
			id: i.id,
			label: i.name,
			sublabel: i.title,
			group: e,
			weight: i.score,
			avatarUrl: i.avatarUrl
		}), r.push({
			from: Et,
			to: i.id,
			label: e,
			weight: i.score
		});
	}
	return {
		nodes: n,
		edges: r
	};
}
function kt({ people: e, query: i, onOpenPerson: a, onMessagePerson: o, graphHeight: c = 300, className: l, "data-testid": u = "people-graph" }) {
	let [d, p] = Y(null), { nodes: m, edges: h } = q(() => Ot(e, i), [e, i]), g = q(() => tt(m), [m]);
	return e.length === 0 ? /* @__PURE__ */ X(r, {
		density: "compact",
		children: /* @__PURE__ */ X(F, {
			icon: "🕸️",
			title: "No people found",
			body: i ? `Nothing matched “${i}”.` : "There is nobody to show yet.",
			testId: `${u}-empty`,
			className: l
		})
	}) : /* @__PURE__ */ X("div", {
		className: t("@container flex min-h-0 flex-col gap-3 p-3", l),
		"data-testid": u,
		children: /* @__PURE__ */ Z("div", {
			className: "flex min-h-0 flex-col gap-3 @lg:flex-row",
			children: [/* @__PURE__ */ X(bt, {
				nodes: m,
				edges: h,
				layout: "radial",
				height: c,
				selectedId: d,
				onSelect: (e) => p(e.id === "__query__" ? null : e.id),
				className: "@lg:flex-1",
				"data-testid": `${u}-graph`
			}), /* @__PURE__ */ X("ul", {
				className: "flex min-w-0 flex-col gap-2 @lg:w-[260px] @lg:shrink-0",
				"aria-label": "People",
				"data-testid": `${u}-list`,
				children: e.map((e) => {
					let r = Dt(e, i), c = e.id === d;
					return /* @__PURE__ */ X("li", { children: /* @__PURE__ */ Z(f, {
						padding: "none",
						className: t("flex cursor-pointer items-center gap-3 p-2", c && "ring-2 ring-primary"),
						onClick: () => p(c ? null : e.id),
						"data-testid": `${u}-row-${e.id}`,
						"data-selected": c || void 0,
						children: [
							/* @__PURE__ */ X("span", {
								className: t("h-2 w-2 shrink-0 rounded-full", gt(r, g).bg),
								"aria-hidden": !0
							}),
							/* @__PURE__ */ X(V, {
								name: e.name,
								src: e.avatarUrl,
								size: 28
							}),
							/* @__PURE__ */ Z("span", {
								className: "flex min-w-0 flex-1 flex-col",
								children: [
									/* @__PURE__ */ X("span", {
										className: "truncate text-[13px] font-medium text-text-primary",
										children: e.name
									}),
									e.title && /* @__PURE__ */ X("span", {
										className: "truncate text-[11px] text-text-tertiary",
										children: e.title
									}),
									r && /* @__PURE__ */ X("span", {
										className: "mt-0.5",
										children: /* @__PURE__ */ X(s, {
											size: "xs",
											children: r
										})
									})
								]
							}),
							/* @__PURE__ */ Z("span", {
								className: "flex shrink-0 items-center gap-1",
								children: [o && /* @__PURE__ */ X(n, {
									size: "sm",
									variant: "secondary",
									onClick: (t) => {
										t.stopPropagation(), o(e.id);
									},
									"data-testid": `${u}-message-${e.id}`,
									children: "Message"
								}), a && /* @__PURE__ */ X(n, {
									size: "sm",
									variant: "ghost",
									onClick: (t) => {
										t.stopPropagation(), a(e.id);
									},
									"data-testid": `${u}-open-${e.id}`,
									children: "Open"
								})]
							})
						]
					}) }, e.id);
				})
			})]
		})
	});
}
//#endregion
//#region src/components/graph/graphPanelRenderer.tsx
function At(e) {
	return Array.isArray(e.people);
}
function jt(e) {
	return (t, n) => /* @__PURE__ */ X(Mt, {
		panel: t,
		api: n,
		options: e
	});
}
function Mt({ panel: e, api: t, options: r }) {
	let { load: i, onOpenPerson: a, onMessagePerson: o, onSelectNode: s, graphHeight: c = 300, "data-testid": l = "graph-panel" } = r, [u, d] = Y({ status: "loading" }), [f, p] = Y(0), [m, h] = Y(null);
	K(() => {
		let n = !1;
		return d({ status: "loading" }), i(e).then((e) => {
			n || (d({
				status: "ready",
				data: e
			}), e.title && t.setTitle(e.title));
		}, (e) => {
			n || d({
				status: "error",
				message: e instanceof Error ? e.message : String(e)
			});
		}), () => {
			n = !0;
		};
	}, [
		e.kind,
		e.id,
		f
	]);
	let g = G(() => p((e) => e + 1), []), _ = {
		panel: e,
		api: t
	};
	if (u.status === "loading") return /* @__PURE__ */ Z("div", {
		className: "relative flex flex-col gap-3 p-3",
		"data-testid": `${l}-loading`,
		"aria-busy": "true",
		children: [
			/* @__PURE__ */ X(re, {
				height: c,
				rounded: "lg"
			}),
			/* @__PURE__ */ X(re, { height: 44 }),
			/* @__PURE__ */ X(re, { height: 44 }),
			/* @__PURE__ */ X("div", {
				className: "absolute inset-0 flex items-center justify-center",
				children: /* @__PURE__ */ X(L, {
					size: "md",
					"aria-label": "Loading graph"
				})
			})
		]
	});
	if (u.status === "error") return /* @__PURE__ */ Z("div", {
		className: "flex flex-col gap-2 p-3",
		"data-testid": `${l}-error`,
		children: [/* @__PURE__ */ Z(oe, {
			tone: "error",
			children: ["Could not load this graph: ", u.message]
		}), /* @__PURE__ */ X(n, {
			size: "sm",
			variant: "secondary",
			onClick: g,
			className: "self-start",
			"data-testid": `${l}-retry`,
			children: "Try again"
		})]
	});
	let { data: v } = u;
	return At(v) ? /* @__PURE__ */ X(kt, {
		people: v.people,
		query: v.query ?? e.params?.q ?? e.params?.query,
		graphHeight: c,
		onOpenPerson: a ? (e) => a(e, _) : void 0,
		onMessagePerson: o ? (e) => o(e, _) : void 0,
		"data-testid": `${l}-people`
	}) : /* @__PURE__ */ X("div", {
		className: "p-3",
		"data-testid": `${l}-nodes`,
		children: /* @__PURE__ */ X(bt, {
			nodes: v.nodes,
			edges: v.edges,
			layout: v.layout ?? "force",
			height: c,
			selectedId: m,
			onSelect: (e) => {
				h(e.id), s?.(e, _);
			},
			"data-testid": `${l}-graph`
		})
	});
}
//#endregion
//#region src/components/graph/CanvasZoomControls.tsx
function Nt() {
	return /* @__PURE__ */ X("svg", {
		"aria-hidden": "true",
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinecap: "round",
		children: /* @__PURE__ */ X("path", { d: "M1.5 5 V1.5 H5 M9 1.5 H12.5 V5 M12.5 9 V12.5 H9 M5 12.5 H1.5 V9" })
	});
}
function Pt({ zoom: e, onZoomIn: n, onZoomOut: r, onFit: i, minZoom: a, maxZoom: o, className: s, "aria-label": c = "Zoom", "data-testid": l = "canvas-zoom-controls" }) {
	let u = .001, d = e !== void 0 && a !== void 0 && e <= a + u, f = e !== void 0 && o !== void 0 && e >= o - u, m = e !== void 0 && Number.isFinite(e) ? `${Math.round(e * 100)}%` : null;
	return /* @__PURE__ */ Z("div", {
		role: "toolbar",
		"aria-label": c,
		className: t("inline-flex items-center gap-1.5", s),
		"data-testid": l,
		children: [/* @__PURE__ */ Z("div", {
			className: "inline-flex items-center rounded-md border border-border bg-surface",
			children: [
				/* @__PURE__ */ X(p, {
					size: "md",
					"aria-label": "Zoom out",
					onClick: r,
					disabled: d,
					className: "rounded-r-none",
					children: /* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: "text-sm leading-none text-text-secondary",
						children: "−"
					})
				}),
				m && /* @__PURE__ */ X("span", {
					className: "min-w-[3.25rem] border-x border-border px-1 text-center text-[12px] tabular-nums text-text-secondary",
					"aria-label": `Zoom ${m}`,
					"data-testid": `${l}-percent`,
					children: m
				}),
				/* @__PURE__ */ X(p, {
					size: "md",
					"aria-label": "Zoom in",
					onClick: n,
					disabled: f,
					className: "rounded-l-none",
					children: /* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: "text-sm leading-none text-text-secondary",
						children: "+"
					})
				})
			]
		}), i && /* @__PURE__ */ X(p, {
			size: "md",
			variant: "outline",
			"aria-label": "Fit to view",
			onClick: i,
			children: /* @__PURE__ */ X(Nt, {})
		})]
	});
}
//#endregion
//#region src/components/graph/TypedNodeCanvas.tsx
var Ft = 224, It = 168;
function Lt(e, t) {
	let n = new Set(e.map((e) => e.id)), r = new Map(e.map((e) => [e.id, 0])), i = new Map(e.map((e) => [e.id, []]));
	for (let e of t) !n.has(e.from) || !n.has(e.to) || e.from === e.to || (i.get(e.from).push(e.to), r.set(e.to, (r.get(e.to) ?? 0) + 1));
	let a = /* @__PURE__ */ new Map(), o = e.filter((e) => r.get(e.id) === 0).map((e) => e.id);
	for (let e of o) a.set(e, 0);
	for (let e = 0; e < o.length; e += 1) {
		let t = o[e];
		for (let e of i.get(t)) a.set(e, Math.max(a.get(e) ?? 0, (a.get(t) ?? 0) + 1)), r.set(e, r.get(e) - 1), r.get(e) === 0 && o.push(e);
	}
	for (let t of e) typeof t.rank == "number" && Number.isFinite(t.rank) ? a.set(t.id, t.rank) : a.has(t.id) || a.set(t.id, 0);
	return a;
}
function Rt(e, t, n = {}) {
	let { layout: r = "ltr", nodeWidth: i = Ft, nodeHeight: a = It, columnGap: o = 144, rowGap: s = 32 } = n, c = /* @__PURE__ */ new Map();
	if (r === "manual") {
		for (let t of e) c.set(t.id, {
			x: t.x ?? 0,
			y: t.y ?? 0
		});
		return c;
	}
	let l = Lt(e, t), u = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = l.get(t.id) ?? 0, n = u.get(e) ?? 0, r = typeof t.x == "number" && typeof t.y == "number";
		r || u.set(e, n + 1), c.set(t.id, r ? {
			x: t.x,
			y: t.y
		} : {
			x: e * (i + o),
			y: n * (a + s)
		});
	}
	return c;
}
function zt(e, t, n) {
	return t.x >= e.x + n / 2 ? ["r", "l"] : t.x + n / 2 <= e.x ? ["l", "r"] : t.y >= e.y ? ["b", "t"] : ["t", "b"];
}
$.Left, $.Right, $.Top, $.Bottom;
function Bt({ data: e }) {
	return /* @__PURE__ */ Z("div", {
		role: "group",
		tabIndex: 0,
		"aria-label": e.label,
		"aria-current": e.selected ? "true" : void 0,
		"data-canvas-node": "",
		"data-selected": e.selected ? "true" : "false",
		onClick: (t) => {
			t.target.closest("a,button,input,select,textarea") || e.onSelect?.();
		},
		onKeyDown: (t) => {
			t.target === t.currentTarget && (t.key === "Enter" || t.key === " ") && (t.preventDefault(), e.onSelect?.());
		},
		className: t("nodrag relative w-full rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2", e.onSelect && "cursor-pointer"),
		children: [
			/* @__PURE__ */ X(Q, {
				id: "l",
				type: "target",
				position: $.Left,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(Q, {
				id: "t",
				type: "target",
				position: $.Top,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(Q, {
				id: "rt",
				type: "target",
				position: $.Right,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(Q, {
				id: "bt",
				type: "target",
				position: $.Bottom,
				isConnectable: !1,
				className: "opacity-0"
			}),
			e.content,
			/* @__PURE__ */ X(Q, {
				id: "r",
				type: "source",
				position: $.Right,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(Q, {
				id: "b",
				type: "source",
				position: $.Bottom,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(Q, {
				id: "ls",
				type: "source",
				position: $.Left,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(Q, {
				id: "ts",
				type: "source",
				position: $.Top,
				isConnectable: !1,
				className: "opacity-0"
			})
		]
	});
}
function Vt(e, t, n) {
	switch (n) {
		case $.Left: return `M${e - 7} ${t - 4} L${e} ${t} L${e - 7} ${t + 4} Z`;
		case $.Right: return `M${e + 7} ${t - 4} L${e} ${t} L${e + 7} ${t + 4} Z`;
		case $.Top: return `M${e - 4} ${t - 7} L${e} ${t} L${e + 4} ${t - 7} Z`;
		default: return `M${e - 4} ${t + 7} L${e} ${t} L${e + 4} ${t + 7} Z`;
	}
}
function Ht({ sourceX: e, sourceY: n, targetX: r, targetY: s, sourcePosition: c, targetPosition: l, data: u }) {
	let [d, f, p] = He({
		sourceX: e,
		sourceY: n,
		targetX: r,
		targetY: s,
		sourcePosition: c,
		targetPosition: l,
		borderRadius: 10
	});
	if (!u) return null;
	let { entity: m, selected: h, reducedMotion: g, onSelect: _ } = u, v = m.tone ? o(m.tone) : "var(--color-primary)", y = !!m.label || m.detail != null || !!m.marker;
	return /* @__PURE__ */ Z("g", {
		"data-edge-id": m.id,
		"data-selected": h ? "true" : "false",
		children: [
			/* @__PURE__ */ X("path", {
				d,
				fill: "none",
				stroke: v,
				strokeWidth: h ? 2.25 : 1.5
			}),
			/* @__PURE__ */ X("path", {
				d: Vt(r, s, l),
				fill: v
			}),
			/* @__PURE__ */ X("path", {
				d,
				fill: "none",
				stroke: v,
				strokeOpacity: 0,
				strokeWidth: 20,
				className: _ ? "cursor-pointer" : void 0
			}),
			m.animated && !g ? /* @__PURE__ */ X("circle", {
				r: "4",
				fill: v,
				"aria-hidden": "true",
				"data-testid": `typed-edge-motion-${m.id}`,
				children: /* @__PURE__ */ X("animateMotion", {
					dur: "2s",
					repeatCount: "indefinite",
					path: d
				})
			}) : null,
			y ? /* @__PURE__ */ X("foreignObject", {
				x: f - 90,
				y: p - 30,
				width: "180",
				height: "76",
				className: "overflow-visible",
				children: /* @__PURE__ */ Z("div", {
					className: "nodrag nopan pointer-events-none flex h-full flex-col items-center text-center",
					"data-typed-edge-label": m.id,
					children: [
						/* @__PURE__ */ X("span", {
							className: t("h-5 whitespace-nowrap text-[13px] font-medium leading-5", m.tone ? a[m.tone] : "text-primary"),
							children: m.label ?? ""
						}),
						/* @__PURE__ */ X("span", {
							className: "flex h-5 items-center justify-center",
							children: m.marker ? /* @__PURE__ */ X("button", {
								"data-ui-part": "",
								type: "button",
								"aria-label": m.marker.label,
								"aria-pressed": h,
								onClick: (e) => {
									e.stopPropagation(), _?.();
								},
								disabled: !_,
								className: t("pointer-events-auto h-3 w-3 rounded-full border-none p-0 ring-2 ring-surface", i[m.marker.tone ?? m.tone ?? "info"], _ ? "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" : "cursor-default", h && "outline-2 outline-offset-2 outline-primary"),
								"data-testid": `typed-edge-marker-${m.id}`
							}) : null
						}),
						m.detail != null && /* @__PURE__ */ X("span", {
							className: "text-[12px] leading-4 text-text-tertiary",
							children: m.detail
						})
					]
				})
			}) : null
		]
	});
}
var Ut = { typed: Bt }, Wt = { typed: Ht };
function Gt({ controls: e, caption: t, minZoom: n, maxZoom: r, fitKey: i, reducedMotion: a, userMoved: o }) {
	let s = Ue(), { zoom: c } = Ge(), l = a ? 0 : 200, u = G(() => {
		o.current = !1, s.fitView({
			padding: .15,
			maxZoom: 1,
			duration: l
		});
	}, [
		s,
		l,
		o
	]), d = We((e) => e.width), f = We((e) => e.height), p = J(null);
	K(() => {
		if (!d || !f) return;
		let e = p.current;
		p.current = {
			w: d,
			h: f
		}, !(!e || o.current) && (Math.abs(e.w - d) < 8 && Math.abs(e.h - f) < 8 || s.fitView({
			padding: .15,
			maxZoom: 1,
			duration: 0
		}));
	}, [
		d,
		f,
		s,
		o
	]);
	let m = J(!0);
	return K(() => {
		if (m.current) {
			m.current = !1;
			return;
		}
		let e = typeof requestAnimationFrame == "function" ? requestAnimationFrame(u) : void 0;
		return () => {
			e !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(e);
		};
	}, [i, u]), !e && t == null ? null : /* @__PURE__ */ Z("div", {
		className: "pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center gap-4",
		children: [e && /* @__PURE__ */ X(Pt, {
			className: "pointer-events-auto",
			zoom: c,
			minZoom: n,
			maxZoom: r,
			onZoomIn: () => {
				o.current = !0, s.zoomIn({ duration: l });
			},
			onZoomOut: () => {
				o.current = !0, s.zoomOut({ duration: l });
			},
			onFit: u
		}), t != null && /* @__PURE__ */ X("p", {
			className: "m-0 min-w-0 flex-1 truncate text-center text-[12px] text-text-tertiary",
			children: t
		})]
	});
}
function Kt({ nodes: e, edges: n, order: r, selectedId: i, onSelectNode: a, onSelectEdge: o, renderListItem: s, ariaLabel: c, testId: l, className: u }) {
	let d = new Map(e.map((e) => [e.id, e])), f = [...e].sort((e, t) => (r.get(e.id) ?? 0) - (r.get(t.id) ?? 0));
	return /* @__PURE__ */ X("ol", {
		"aria-label": c,
		className: t("m-0 flex list-none flex-col divide-y divide-border p-0", u),
		"data-testid": `${l}-list`,
		children: f.map((e) => {
			let r = i === e.id, c = e.label ?? e.id, u = n.filter((t) => t.from === e.id && d.has(t.to)), f = s ? s(e) : /* @__PURE__ */ Z("span", {
				className: "flex min-w-0 items-baseline gap-2",
				children: [/* @__PURE__ */ X("span", {
					className: "truncate text-[13px] font-medium text-text-primary",
					children: c
				}), /* @__PURE__ */ X("span", {
					className: "text-[12px] text-text-tertiary",
					children: e.kind
				})]
			});
			return /* @__PURE__ */ Z("li", {
				className: t("flex min-w-0 flex-col gap-1 px-3 py-2.5", r && "bg-surface-hover"),
				"data-testid": `${l}-list-node-${e.id}`,
				children: [a ? /* @__PURE__ */ X("button", {
					"data-ui-part": "",
					type: "button",
					"aria-label": c,
					"aria-current": r ? "true" : void 0,
					onClick: () => a(e.id),
					className: "min-w-0 cursor-pointer border-none bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
					children: f
				}) : f, u.length > 0 && /* @__PURE__ */ X("ul", {
					className: "m-0 flex list-none flex-col gap-0.5 p-0 pl-3",
					children: u.map((e) => {
						let t = `${e.label ? `${e.label} ` : ""}→ ${d.get(e.to).label ?? e.to}`;
						return /* @__PURE__ */ Z("li", {
							className: "flex min-w-0 flex-wrap items-baseline gap-x-2 text-[12px] text-text-secondary",
							children: [
								o ? /* @__PURE__ */ X("button", {
									"data-ui-part": "",
									type: "button",
									onClick: () => o(e.id),
									"aria-current": i === e.id ? "true" : void 0,
									className: "cursor-pointer border-none bg-transparent p-0 text-left text-[12px] text-primary hover:underline",
									children: t
								}) : /* @__PURE__ */ X("span", { children: t }),
								e.detail != null && /* @__PURE__ */ X("span", {
									className: "text-text-tertiary",
									children: e.detail
								}),
								e.marker && /* @__PURE__ */ Z("span", {
									className: "text-text-tertiary",
									children: ["· ", e.marker.label]
								})
							]
						}, e.id);
					})
				})]
			}, e.id);
		})
	});
}
function qt({ nodes: n, edges: r, renderNode: i, layout: a = "ltr", onSelectNode: o, onSelectEdge: s, selectedId: c = null, listFallback: l = !1, renderListItem: u, nodeWidth: d = Ft, nodeHeight: f = It, columnGap: p = 144, rowGap: m = 32, controls: h = !0, caption: g, minZoom: _ = .3, maxZoom: v = 2, onViewportChange: y, emptyLabel: b = "Nothing to draw yet", className: x, "aria-label": S = "Graph", "data-testid": C = "typed-node-canvas" }) {
	let w = e(), T = J(null), E = J(!1), D = q(() => Rt(n, r, {
		layout: a,
		nodeWidth: d,
		nodeHeight: f,
		columnGap: p,
		rowGap: m
	}), [
		n,
		r,
		a,
		d,
		f,
		p,
		m
	]), O = q(() => {
		let e = [...n].sort((e, t) => {
			let n = D.get(e.id), r = D.get(t.id);
			return n.x - r.x || n.y - r.y;
		});
		return new Map(e.map((e, t) => [e.id, t]));
	}, [n, D]), k = q(() => new Set(n.map((e) => e.id)), [n]), A = q(() => r.filter((e) => k.has(e.from) && k.has(e.to) && e.from !== e.to), [r, k]), j = q(() => [...k].sort().join("|"), [k]);
	if (n.length === 0) return /* @__PURE__ */ X("div", {
		className: t("flex min-h-40 items-center justify-center text-[13px] text-text-tertiary", x),
		"data-testid": `${C}-empty`,
		children: b
	});
	if (l) return /* @__PURE__ */ X(Kt, {
		nodes: n,
		edges: A,
		order: O,
		selectedId: c,
		onSelectNode: o,
		onSelectEdge: s,
		renderListItem: u,
		ariaLabel: S,
		testId: C,
		className: x
	});
	let M = [...n].sort((e, t) => O.get(e.id) - O.get(t.id)).map((e) => {
		let t = c === e.id;
		return {
			id: e.id,
			type: "typed",
			position: D.get(e.id),
			draggable: !1,
			connectable: !1,
			selectable: !1,
			focusable: !1,
			width: d,
			data: {
				content: i(e, { selected: t }),
				label: e.label ?? e.id,
				selected: t,
				width: d,
				onSelect: o ? () => o(e.id) : void 0
			}
		};
	}), N = A.map((e) => {
		let [t, n] = zt(D.get(e.from), D.get(e.to), d), r = t === "r" ? "r" : t === "b" ? "b" : t === "l" ? "ls" : "ts", i = n === "l" ? "l" : n === "t" ? "t" : n === "r" ? "rt" : "bt";
		return {
			id: e.id,
			type: "typed",
			source: e.from,
			target: e.to,
			sourceHandle: r,
			targetHandle: i,
			focusable: !1,
			selectable: !1,
			data: {
				entity: e,
				selected: c === e.id,
				reducedMotion: w,
				onSelect: s ? () => s(e.id) : void 0
			}
		};
	});
	return /* @__PURE__ */ X("div", {
		ref: T,
		role: "region",
		"aria-label": S,
		className: t("relative isolate min-h-64 min-w-0 overflow-hidden", x),
		onKeyDown: (e) => {
			if (![
				"ArrowRight",
				"ArrowDown",
				"ArrowLeft",
				"ArrowUp",
				"Home",
				"End"
			].includes(e.key)) return;
			let t = e.target;
			if (!t.matches("[data-canvas-node]")) return;
			let n = Array.from(T.current?.querySelectorAll("[data-canvas-node]") ?? []), r = n.indexOf(t);
			r < 0 || (e.preventDefault(), n[e.key === "Home" ? 0 : e.key === "End" ? n.length - 1 : e.key === "ArrowRight" || e.key === "ArrowDown" ? Math.min(n.length - 1, r + 1) : Math.max(0, r - 1)]?.focus());
		},
		"data-testid": C,
		"data-reduced-motion": w ? "true" : "false",
		children: /* @__PURE__ */ X(ze, {
			nodes: M,
			edges: N,
			nodeTypes: Ut,
			edgeTypes: Wt,
			fitView: !0,
			fitViewOptions: {
				padding: .15,
				maxZoom: 1
			},
			minZoom: _,
			maxZoom: v,
			onEdgeClick: s ? (e, t) => s(t.id) : void 0,
			onViewportChange: y,
			onMoveStart: (e) => {
				e && (E.current = !0);
			},
			nodesDraggable: !1,
			nodesConnectable: !1,
			nodesFocusable: !1,
			edgesFocusable: !1,
			elementsSelectable: !1,
			zoomOnScroll: !1,
			preventScrolling: !1,
			deleteKeyCode: null,
			disableKeyboardA11y: !0,
			proOptions: { hideAttribution: !0 },
			children: /* @__PURE__ */ X(Gt, {
				controls: h,
				caption: g,
				minZoom: _,
				maxZoom: v,
				fitKey: j,
				reducedMotion: w,
				userMoved: E
			})
		})
	});
}
//#endregion
//#region src/components/graph/work/WorkStatus.tsx
var Jt = {
	idle: {
		label: "Idle",
		icon: "○",
		tone: "text-text-secondary"
	},
	running: {
		label: "Running",
		icon: "▶",
		tone: "text-info-fg"
	},
	waiting: {
		label: "Waiting",
		icon: "⏸",
		tone: "text-warning-fg"
	},
	completed: {
		label: "Completed",
		icon: "✓",
		tone: "text-success-fg"
	},
	error: {
		label: "Error",
		icon: "!",
		tone: "text-danger-fg"
	},
	stopped: {
		label: "Stopped",
		icon: "■",
		tone: "text-text-tertiary"
	},
	stale: {
		label: "Stale",
		icon: "◌",
		tone: "text-warning-fg"
	}
};
function Yt(e, t) {
	if (!(e !== "waiting" || !t)) return t.reason === "awaiting_approval" ? "Needs approval" : t.step ? `Paused at ${t.step}` : "Paused";
}
function Xt({ status: n, sharingFresh: r = !1, label: i, className: a }) {
	let o = e(), s = Jt[n], c = i ?? s.label, l = n === "running" && r && !o;
	return /* @__PURE__ */ Z("span", {
		role: "status",
		"aria-label": i ? `${s.label}: ${i}` : s.label,
		"data-status": n,
		"data-sharing-fresh": r ? "true" : "false",
		className: t("inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium", s.tone, a),
		children: [/* @__PURE__ */ X("span", {
			"aria-hidden": "true",
			className: t("inline-flex h-4 w-4 items-center justify-center rounded-full border border-current text-[10px] leading-none", l && "animate-pulse"),
			children: s.icon
		}), /* @__PURE__ */ X("span", { children: c })]
	});
}
//#endregion
//#region src/components/graph/work/workKinds.ts
var Zt = Oe(void 0);
function Qt() {
	return Ae(Zt);
}
var $t = {
	project: "▱",
	terminal: "⌘",
	agent: "✦",
	run: "▶",
	document: "▤",
	change: "⌥",
	conversation: "◌",
	meeting: "◉",
	transcript: "▤",
	task: "☑"
}, en = {
	meeting: {
		bar: "bg-cat-human",
		chip: "bg-cat-human/10 text-cat-human"
	},
	conversation: {
		bar: "bg-cat-human",
		chip: "bg-cat-human/10 text-cat-human"
	},
	transcript: {
		bar: "bg-cat-sink",
		chip: "bg-cat-sink/10 text-cat-sink"
	},
	terminal: {
		bar: "bg-cat-sink",
		chip: "bg-cat-sink/10 text-cat-sink"
	},
	document: {
		bar: "bg-cat-source",
		chip: "bg-cat-source/10 text-cat-source"
	},
	project: {
		bar: "bg-cat-source",
		chip: "bg-cat-source/10 text-cat-source"
	},
	task: {
		bar: "bg-cat-source",
		chip: "bg-cat-source/10 text-cat-source"
	},
	run: {
		bar: "bg-cat-ai",
		chip: "bg-cat-ai/10 text-cat-ai"
	},
	agent: {
		bar: "bg-cat-ai",
		chip: "bg-cat-ai/10 text-cat-ai"
	},
	change: {
		bar: "bg-cat-transform",
		chip: "bg-cat-transform/10 text-cat-transform"
	}
}, tn = {
	project: "Project",
	task: "Task",
	run: "Run",
	agent: "Agent",
	change: "Change",
	document: "Document",
	conversation: "Conversation",
	meeting: "Meeting",
	transcript: "Transcript",
	terminal: "Terminal"
};
function nn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.kind, (t.get(n.kind) ?? 0) + 1);
	return Object.keys(tn).filter((e) => t.has(e)).map((e) => ({
		kind: e,
		count: t.get(e)
	}));
}
//#endregion
//#region src/components/graph/work/WorkNode.tsx
var rn = {
	project: "Project",
	terminal: "Terminal",
	agent: "Agent",
	run: "Run",
	document: "Document",
	change: "Change",
	conversation: "Chat",
	meeting: "Meeting",
	transcript: "Transcript",
	task: "Task"
}, an = {
	terminal: "observe-terminal",
	document: "view-document",
	conversation: "join-conversation",
	meeting: "join-meeting",
	transcript: "view-transcript",
	run: "view-run"
}, on = {
	terminal: "Observe",
	document: "View",
	conversation: "Open chat",
	meeting: "Join",
	transcript: "View",
	run: "View"
};
function sn(e) {
	if (!e) return null;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? null : t.toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function cn(e, t) {
	return e.locked ? "Restricted work item" : e.title.trim() || `${t} (untitled)`;
}
function ln({ node: e, selected: r = !1, sharingFresh: i = !1, onSelect: a, onOpen: o }) {
	let s = Qt()?.[e.kind] ?? rn[e.kind], c = cn(e, s), l = an[e.kind], u = l !== void 0 && e.capabilities.includes(l), d = on[e.kind] ?? "Open", f = sn(e.updatedAt), p = sn(e.startedAt), m = sn(e.endedAt), h = () => a?.(e.id);
	return /* @__PURE__ */ Z("article", {
		role: "group",
		tabIndex: 0,
		"aria-label": `${s}: ${c}`,
		"aria-current": r ? "true" : void 0,
		"data-testid": `work-node-${e.id}`,
		"data-kind": e.kind,
		"data-locked": e.locked ? "true" : "false",
		onClick: h,
		onKeyDown: (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), h());
		},
		className: t("flex min-w-0 flex-col gap-3 rounded-lg border bg-surface p-3 text-left transition-colors", r ? "border-primary ring-2 ring-primary/20" : "border-border hover:bg-surface-hover", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"),
		children: [
			/* @__PURE__ */ Z("div", {
				className: "flex min-w-0 items-start gap-2",
				children: [
					/* @__PURE__ */ X(V, {
						name: e.locked ? "Restricted work item" : c,
						...!e.locked && e.avatarUrl ? { src: e.avatarUrl } : {},
						size: 32
					}),
					/* @__PURE__ */ Z("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ X("div", {
							className: "mb-1 text-[11px] font-medium uppercase tracking-wide text-text-tertiary",
							children: s
						}), /* @__PURE__ */ X("h3", {
							className: "break-words line-clamp-2 text-sm font-semibold text-text-primary",
							"data-testid": "work-node-title",
							children: c
						})]
					}),
					r && /* @__PURE__ */ X("span", {
						className: "sr-only",
						children: "Selected"
					})
				]
			}),
			e.kind === "conversation" && e.status === "completed" ? /* @__PURE__ */ X("span", {
				role: "status",
				className: "text-xs font-medium text-text-secondary",
				children: "Recent activity"
			}) : /* @__PURE__ */ X(Xt, {
				status: e.status,
				sharingFresh: i
			}),
			!e.locked && e.description && /* @__PURE__ */ X("p", {
				className: "break-words line-clamp-3 text-xs text-text-secondary",
				children: e.description
			}),
			/* @__PURE__ */ Z("dl", {
				className: "grid min-w-0 gap-1 text-[11px] text-text-tertiary",
				children: [
					p && /* @__PURE__ */ Z("div", { children: [/* @__PURE__ */ X("dt", {
						className: "inline font-medium",
						children: e.kind === "conversation" ? "First activity: " : "Started: "
					}), /* @__PURE__ */ X("dd", {
						className: "inline",
						children: p
					})] }),
					/* @__PURE__ */ Z("div", { children: [/* @__PURE__ */ X("dt", {
						className: "inline font-medium",
						children: e.kind === "conversation" ? "Last activity: " : "Updated: "
					}), /* @__PURE__ */ X("dd", {
						className: "inline",
						children: f ?? "Unknown"
					})] }),
					m && /* @__PURE__ */ Z("div", { children: [/* @__PURE__ */ X("dt", {
						className: "inline font-medium",
						children: "Ended: "
					}), /* @__PURE__ */ X("dd", {
						className: "inline",
						children: m
					})] })
				]
			}),
			u && l && /* @__PURE__ */ X(n, {
				size: "sm",
				variant: "secondary",
				disabled: !u || !o,
				"data-capability": l,
				"aria-label": `${d} ${s.toLowerCase()}`,
				onClick: (t) => {
					t.stopPropagation(), u && o?.(e.id);
				},
				children: d
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkEdge.tsx
var un = {
	"works-on": "Works on",
	"runs-in": "Runs in",
	"operates-on": "Operates on",
	produced: "Produced",
	edited: "Edited",
	attended: "Attended",
	discussed: "Discussed",
	"derived-from": "Derived from"
};
function dn({ edge: e, selected: n = !1, reducedMotion: r = !1, fromLabel: i, toLabel: a, onSelect: o }) {
	let s = un[e.relation], c = e.disclosure === "existence", l = c ? "Shared connection" : e.label?.trim() || s;
	return /* @__PURE__ */ Z("button", {
		"data-ui-part": "",
		type: "button",
		"aria-label": `${i}: ${s.toLowerCase()} ${a}${c ? ", details restricted" : ""}`,
		"aria-pressed": n,
		"data-testid": `work-edge-${e.id}`,
		"data-relation": e.relation,
		"data-status": e.status,
		"data-disclosure": e.disclosure,
		"data-reduced-motion": r ? "true" : "false",
		onClick: () => o?.(e.id),
		className: t("group flex w-full min-w-0 items-center gap-2 rounded-md border bg-surface px-3 py-2 text-left", !r && "transition-colors duration-150", n ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50 hover:bg-surface-hover", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"),
		children: [
			/* @__PURE__ */ X("span", {
				"aria-hidden": "true",
				className: t("h-px min-w-4 flex-1 bg-border", n ? "bg-primary" : "group-hover:bg-primary/50")
			}),
			/* @__PURE__ */ Z("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ X("span", {
					className: "block truncate text-xs font-medium text-text-primary",
					children: l
				}), /* @__PURE__ */ Z("span", {
					className: "block truncate text-[11px] text-text-tertiary",
					children: [
						i,
						" → ",
						a
					]
				})]
			}),
			/* @__PURE__ */ X(Xt, { status: e.status }),
			/* @__PURE__ */ X("span", {
				"aria-hidden": "true",
				className: t("h-px min-w-4 flex-1 bg-border", n ? "bg-primary" : "group-hover:bg-primary/50")
			}),
			n && /* @__PURE__ */ X("span", {
				className: "sr-only",
				children: "Selected"
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkSharingControls.tsx
var fn = [
	{
		value: "existence",
		label: "Existence only"
	},
	{
		value: "summary",
		label: "Summary"
	},
	{
		value: "details",
		label: "Details"
	}
];
function pn(e) {
	return e.locked ? "Restricted work item" : e.title.trim() || "Untitled work item";
}
function mn(e) {
	return e.label?.trim() || `${e.relation} relationship`;
}
function hn(e, t, n, r) {
	let i = e[t];
	return {
		...e,
		[t]: r ? i.includes(n) ? i : [...i, n] : i.filter((e) => e !== n)
	};
}
function gn(e) {
	return e.audience.kind === "organization" ? ["Everyone in your organization"] : e.audience.kind === "people" ? e.audience.personIds : e.audience.conversationIds;
}
var _n = 8;
function vn({ legend: e, empty: t, saving: n, idPrefix: r, items: i, selected: a, onToggle: o }) {
	let [s, c] = Y(""), l = s.trim().toLowerCase(), u = l ? i.filter((e) => `${e.label} ${e.meta}`.toLowerCase().includes(l)) : i, d = i.filter((e) => a.includes(e.id)).length;
	return /* @__PURE__ */ Z("fieldset", {
		disabled: n,
		className: "space-y-2",
		"data-testid": `work-sharing-${e.toLowerCase().replace(/\s+/g, "-")}`,
		children: [/* @__PURE__ */ Z("legend", {
			className: "text-sm font-semibold text-text-primary",
			children: [e, i.length > 0 && /* @__PURE__ */ Z("span", {
				className: "ml-2 text-xs font-normal text-text-tertiary",
				children: [
					d,
					" of ",
					i.length,
					" selected"
				]
			})]
		}), i.length === 0 ? /* @__PURE__ */ X("p", {
			className: "text-sm text-text-secondary",
			children: t
		}) : /* @__PURE__ */ Z(Ne, { children: [i.length > _n && /* @__PURE__ */ X(M, {
			type: "search",
			value: s,
			placeholder: `Filter ${e.toLowerCase()}`,
			"aria-label": `Filter ${e.toLowerCase()}`,
			onChange: (e) => c(e.target.value)
		}), /* @__PURE__ */ Z("div", {
			className: "max-h-72 space-y-2 overflow-y-auto pr-1",
			"data-testid": "work-sharing-checklist",
			children: [u.length === 0 && /* @__PURE__ */ X("p", {
				className: "text-sm text-text-secondary",
				children: "Nothing matches."
			}), u.map((e) => {
				let t = `${r}-${e.id}`;
				return /* @__PURE__ */ Z("label", {
					htmlFor: t,
					className: "flex items-start gap-2 rounded-md border border-border px-3 py-2 text-sm text-text-primary",
					children: [/* @__PURE__ */ X(ye, {
						id: t,
						checked: a.includes(e.id),
						disabled: n,
						onChange: (t) => o(e.id, t)
					}), /* @__PURE__ */ Z("span", {
						className: "min-w-0 break-words",
						children: [/* @__PURE__ */ X("span", {
							className: "block font-medium",
							children: e.label
						}), /* @__PURE__ */ X("span", {
							className: "text-xs text-text-tertiary",
							children: e.meta
						})]
					})]
				}, e.id);
			})]
		})] })]
	});
}
function yn({ state: e, value: t, availableNodes: r, availableEdges: i, saving: a = !1, error: o, conflict: s = !1, onChange: c, onStart: l, onPause: u, onResume: d, onStop: f }) {
	let p = je(), m = gn(t), h = e === "off" ? "Off" : e.charAt(0).toUpperCase() + e.slice(1);
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		"aria-labelledby": "work-sharing-heading",
		className: "space-y-5 rounded-lg border border-border bg-surface p-4",
		children: [
			/* @__PURE__ */ Z("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ Z("div", { children: [/* @__PURE__ */ X("h3", {
					id: "work-sharing-heading",
					className: "text-base font-semibold text-text-primary",
					children: "Share work activity"
				}), /* @__PURE__ */ X("p", {
					className: "mt-1 text-sm text-text-secondary",
					children: "Sharing is voluntary. Only the audience, work, relationships, and detail selected here are shared."
				})] }), /* @__PURE__ */ X("span", {
					className: "rounded-full border border-border bg-surface-inset px-2.5 py-1 text-xs font-medium text-text-secondary",
					children: h
				})]
			}),
			o ? /* @__PURE__ */ X(oe, {
				tone: "error",
				children: o
			}) : null,
			s ? /* @__PURE__ */ X(oe, {
				tone: "warning",
				children: "Sharing changed elsewhere. Review the current settings before trying again."
			}) : null,
			a ? /* @__PURE__ */ X("p", {
				role: "status",
				"aria-live": "polite",
				className: "text-sm text-text-secondary",
				children: "Saving sharing settings…"
			}) : null,
			/* @__PURE__ */ Z("fieldset", {
				disabled: a,
				className: "space-y-2",
				children: [
					/* @__PURE__ */ X("legend", {
						className: "text-sm font-semibold text-text-primary",
						children: "Audience"
					}),
					/* @__PURE__ */ X("p", {
						className: "text-xs text-text-tertiary",
						children: t.audience.kind === "people" ? "Selected people" : t.audience.kind === "conversation" ? "Selected conversations" : "Organization"
					}),
					m.length > 0 ? /* @__PURE__ */ X("ul", {
						"aria-label": "Current sharing audience",
						className: "flex flex-wrap gap-2",
						children: m.map((e) => /* @__PURE__ */ X("li", {
							className: "max-w-full break-all rounded-md border border-border bg-surface-inset px-2 py-1 text-xs text-text-secondary",
							children: e
						}, e))
					}) : /* @__PURE__ */ X("p", {
						className: "text-sm text-text-secondary",
						children: "No audience selected."
					}),
					/* @__PURE__ */ X("p", {
						className: "text-xs text-text-tertiary",
						children: "Audience choices are provided by the host application."
					})
				]
			}),
			/* @__PURE__ */ X(vn, {
				legend: "Work items",
				empty: "No work items are available.",
				saving: a,
				idPrefix: `${p}-node`,
				items: r.map((e) => ({
					id: e.id,
					label: pn(e),
					meta: e.kind
				})),
				selected: t.selectedNodeIds,
				onToggle: (e, n) => c(hn(t, "selectedNodeIds", e, n))
			}),
			/* @__PURE__ */ X(vn, {
				legend: "Relationships",
				empty: "No relationships are available.",
				saving: a,
				idPrefix: `${p}-edge`,
				items: i.map((e) => ({
					id: e.id,
					label: mn(e),
					meta: e.relation
				})),
				selected: t.selectedEdgeIds,
				onToggle: (e, n) => c(hn(t, "selectedEdgeIds", e, n))
			}),
			/* @__PURE__ */ Z("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ Z("div", {
					className: "flex flex-col gap-1 text-sm font-medium text-text-primary",
					children: [/* @__PURE__ */ X("label", {
						htmlFor: `${p}-disclosure`,
						children: "Detail shared"
					}), /* @__PURE__ */ X(N, {
						id: `${p}-disclosure`,
						size: "md",
						value: t.disclosure,
						disabled: a,
						onChange: (e) => c({
							...t,
							disclosure: e.target.value
						}),
						options: fn.map((e) => ({
							value: e.value,
							label: e.label
						}))
					})]
				}), /* @__PURE__ */ Z("label", {
					className: "space-y-1 text-sm font-medium text-text-primary",
					children: [/* @__PURE__ */ X("span", { children: "Live sharing expires" }), /* @__PURE__ */ X(M, {
						type: "datetime-local",
						value: t.expiresAt,
						disabled: a,
						onChange: (e) => c({
							...t,
							expiresAt: e.target.value
						})
					})]
				})]
			}),
			/* @__PURE__ */ Z("fieldset", {
				disabled: a,
				className: "space-y-3 rounded-md border border-border p-3",
				children: [
					/* @__PURE__ */ X("legend", {
						className: "px-1 text-sm font-semibold text-text-primary",
						children: "Earlier work"
					}),
					/* @__PURE__ */ Z("label", {
						htmlFor: `${p}-history`,
						className: "flex items-start gap-2 text-sm text-text-primary",
						children: [/* @__PURE__ */ X(ye, {
							id: `${p}-history`,
							checked: t.history !== void 0,
							disabled: a,
							onChange: (e) => c({
								...t,
								history: e ? {
									dayFrom: "",
									dayThrough: "",
									expiresAt: t.expiresAt
								} : void 0
							})
						}), /* @__PURE__ */ Z("span", { children: [/* @__PURE__ */ X("span", {
							className: "block font-medium",
							children: "Share selected history"
						}), /* @__PURE__ */ X("span", {
							className: "block text-xs text-text-tertiary",
							children: "Historical work is never included unless you select this option."
						})] })]
					}),
					t.history ? /* @__PURE__ */ Z("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ Z("label", {
								className: "space-y-1 text-sm font-medium text-text-primary",
								children: [/* @__PURE__ */ X("span", { children: "First day" }), /* @__PURE__ */ X(M, {
									type: "date",
									value: t.history.dayFrom,
									disabled: a,
									onChange: (e) => c({
										...t,
										history: {
											...t.history,
											dayFrom: e.target.value
										}
									})
								})]
							}),
							/* @__PURE__ */ Z("label", {
								className: "space-y-1 text-sm font-medium text-text-primary",
								children: [/* @__PURE__ */ X("span", { children: "Last day" }), /* @__PURE__ */ X(M, {
									type: "date",
									value: t.history.dayThrough,
									disabled: a,
									onChange: (e) => c({
										...t,
										history: {
											...t.history,
											dayThrough: e.target.value
										}
									})
								})]
							}),
							/* @__PURE__ */ Z("label", {
								className: "space-y-1 text-sm font-medium text-text-primary",
								children: [/* @__PURE__ */ X("span", { children: "History access expires" }), /* @__PURE__ */ X(M, {
									type: "datetime-local",
									value: t.history.expiresAt,
									disabled: a,
									onChange: (e) => c({
										...t,
										history: {
											...t.history,
											expiresAt: e.target.value
										}
									})
								})]
							})
						]
					}) : null
				]
			}),
			/* @__PURE__ */ Z("div", {
				className: "flex flex-wrap gap-2",
				children: [
					e === "off" || e === "stopped" || e === "expired" ? /* @__PURE__ */ X(n, {
						disabled: a,
						onClick: l,
						children: e === "off" ? "Start sharing" : "Start sharing again"
					}) : null,
					e === "active" ? /* @__PURE__ */ X(n, {
						variant: "secondary",
						disabled: a,
						onClick: u,
						children: "Pause sharing"
					}) : null,
					e === "paused" ? /* @__PURE__ */ X(n, {
						disabled: a,
						onClick: d,
						children: "Resume sharing"
					}) : null,
					e === "active" || e === "paused" ? /* @__PURE__ */ X(n, {
						variant: "danger",
						disabled: a,
						onClick: f,
						children: "Stop sharing"
					}) : null
				]
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkReferenceCard.tsx
var bn = /* @__PURE__ */ new Set([
	"view-document",
	"edit-document",
	"join-conversation",
	"join-meeting",
	"observe-terminal",
	"control-terminal",
	"view-transcript",
	"view-run"
]);
function xn({ target: e, state: t, node: r, edge: i, unavailableLabel: a, onSelect: o, onOpen: s }) {
	let c = e?.kind === "node" ? r : e?.kind === "edge" ? i : void 0;
	if (t === "loading") return /* @__PURE__ */ X("article", {
		"aria-label": "Shared work reference",
		"aria-busy": "true",
		className: "rounded-lg border border-border bg-surface p-3",
		children: /* @__PURE__ */ X("p", {
			role: "status",
			className: "text-sm text-text-secondary",
			children: "Loading shared work…"
		})
	});
	if (t === "unavailable" || !e || !c) return /* @__PURE__ */ X("article", {
		"aria-label": "Shared work reference",
		className: "rounded-lg border border-border bg-surface p-3",
		children: /* @__PURE__ */ X("p", {
			className: "text-sm text-text-secondary",
			children: a ?? "This work item is unavailable."
		})
	});
	let l = e.kind === "node" ? r?.locked ? "Restricted work item" : r?.title : i?.label?.trim() || `${i?.relation ?? "Shared"} relationship`, u = (e.kind === "node" ? r?.capabilities ?? [] : i?.capabilities ?? []).some((e) => bn.has(e)), d = e;
	return /* @__PURE__ */ Z("article", {
		"aria-label": "Shared work reference",
		className: "space-y-3 rounded-lg border border-border bg-surface p-3",
		children: [/* @__PURE__ */ Z("button", {
			"data-ui-part": "",
			type: "button",
			"aria-label": `Select reference: ${l}`,
			disabled: !o,
			onClick: () => o?.(d),
			className: "block w-full rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-default",
			children: [
				/* @__PURE__ */ X("span", {
					className: "block text-xs font-medium uppercase tracking-wide text-text-tertiary",
					children: e.kind === "node" ? r?.kind : "Relationship"
				}),
				/* @__PURE__ */ X("span", {
					className: "block break-words text-sm font-semibold text-text-primary",
					children: l
				}),
				/* @__PURE__ */ X("span", {
					className: "block text-xs text-text-secondary",
					children: c.status
				})
			]
		}), u && s ? /* @__PURE__ */ X(n, {
			size: "sm",
			variant: "secondary",
			onClick: () => s(d),
			children: "Open shared work"
		}) : null]
	});
}
//#endregion
//#region src/components/graph/work/WorkActivityTimeline.tsx
function Sn(e, t) {
	let n = new Intl.DateTimeFormat("en-US", {
		timeZone: t,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(e), r = (e) => n.find((t) => t.type === e)?.value ?? "00";
	return {
		day: `${r("year")}-${r("month")}-${r("day")}`,
		minute: Number(r("hour")) * 60 + Number(r("minute")),
		time: `${r("hour")}:${r("minute")}`
	};
}
function Cn(e, t, n, r, i) {
	let a = t.updatedAt || t.startedAt;
	if (!a) return null;
	let o = new Date(a);
	if (Number.isNaN(o.getTime())) return null;
	let s = Sn(o, i);
	return s.day === r ? {
		key: `${e}:${t.id}`,
		selection: {
			kind: e,
			id: t.id
		},
		label: n,
		minute: s.minute,
		time: s.time,
		live: t.status === "running" && !t.endedAt
	} : null;
}
function wn({ day: e, timezone: t, nodes: n, edges: r, selection: i, onSelectionChange: a }) {
	let [o, s] = Y(() => /* @__PURE__ */ new Date());
	K(() => {
		let e = window.setInterval(() => s(/* @__PURE__ */ new Date()), 6e4);
		return () => window.clearInterval(e);
	}, []);
	let c = q(() => {
		let i = new Map(n.map((e) => [e.id, e.locked ? "Restricted work item" : e.title.trim() || "Untitled work item"]));
		return [...n.map((n) => Cn("node", n, i.get(n.id), e, t)), ...r.map((n) => Cn("edge", n, `${i.get(n.fromId) ?? "Work item"} → ${i.get(n.toId) ?? "Work item"}`, e, t))].filter((e) => e !== null).sort((e, t) => e.minute - t.minute || e.key.localeCompare(t.key));
	}, [
		e,
		t,
		n,
		r
	]), l = /* @__PURE__ */ new Map();
	for (let e of c) {
		let t = Math.floor(e.minute / 60), n = l.get(t) ?? [];
		n.push(e), l.set(t, n);
	}
	let u = Sn(o, t), d = u.day === e;
	return /* @__PURE__ */ Z("div", {
		className: "rounded-lg border border-border bg-surface px-4 py-3",
		"aria-label": `Activity on ${e}`,
		"data-testid": "work-activity-timeline",
		children: [
			/* @__PURE__ */ Z("div", {
				className: "mb-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ Z("div", { children: [/* @__PURE__ */ X("h2", {
					className: "text-sm font-semibold text-text-primary",
					children: "Activity over the day"
				}), /* @__PURE__ */ X("p", {
					className: "text-xs text-text-secondary",
					children: "Select a time to inspect visible work and its branches."
				})] }), /* @__PURE__ */ X("span", {
					className: "shrink-0 text-xs text-text-secondary",
					children: t
				})]
			}),
			/* @__PURE__ */ Z("div", {
				className: "relative h-10 border-b border-border",
				children: [
					[
						0,
						6,
						12,
						18,
						24
					].map((e) => /* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: "absolute bottom-0 h-2 border-l border-border",
						style: { left: `${e / 24 * 100}%` }
					}, e)),
					Array.from(l, ([e, t]) => {
						let n = t.some((e) => i?.kind === e.selection.kind && i.id === e.selection.id), r = t.some((e) => e.live);
						return /* @__PURE__ */ X("button", {
							"data-ui-part": "",
							type: "button",
							"aria-label": `${t.length} visible ${t.length === 1 ? "item" : "items"} around ${String(e).padStart(2, "0")}:00. Select latest.`,
							onClick: () => a(t[t.length - 1].selection),
							className: `absolute bottom-1 h-6 min-w-6 rounded-full ${n ? "bg-primary" : r ? "bg-success" : "bg-border-emphasis"}`,
							style: {
								left: `${(e + .5) / 24 * 100}%`,
								transform: "translateX(-50%)"
							}
						}, e);
					}),
					d ? /* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute bottom-0 top-0 border-l-2 border-primary",
						style: { left: `${u.minute / 1440 * 100}%` }
					}) : null
				]
			}),
			/* @__PURE__ */ Z("div", {
				className: "mt-1 flex justify-between text-[11px] text-text-secondary",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ X("span", { children: "12 AM" }),
					/* @__PURE__ */ X("span", { children: "6 AM" }),
					/* @__PURE__ */ X("span", { children: "12 PM" }),
					/* @__PURE__ */ X("span", { children: "6 PM" }),
					/* @__PURE__ */ X("span", { children: "12 AM" })
				]
			}),
			/* @__PURE__ */ Z("p", {
				className: "mt-2 text-xs text-text-secondary",
				children: [c.length === 0 ? "No visible activity recorded for this day." : `${c.length} visible work ${c.length === 1 ? "item" : "items"} across ${l.size} ${l.size === 1 ? "hour" : "hours"}.`, d ? ` Now ${u.time}.` : ""]
			}),
			c.length > 0 ? /* @__PURE__ */ Z("details", {
				className: "mt-2 text-xs",
				children: [/* @__PURE__ */ X("summary", {
					className: "cursor-pointer text-primary",
					children: "Browse activity"
				}), /* @__PURE__ */ X("ol", {
					className: "mt-2 max-h-36 space-y-1 overflow-y-auto",
					children: c.map((e) => /* @__PURE__ */ X("li", { children: /* @__PURE__ */ Z("button", {
						"data-ui-part": "",
						type: "button",
						className: `w-full rounded px-2 py-1 text-left hover:bg-surface-hover ${i?.kind === e.selection.kind && i.id === e.selection.id ? "font-semibold text-primary" : "text-text-primary"}`,
						onClick: () => a(e.selection),
						"aria-current": i?.kind === e.selection.kind && i.id === e.selection.id ? "true" : void 0,
						children: [
							/* @__PURE__ */ X("time", { children: e.time }),
							" · ",
							e.label,
							e.live ? " · active" : ""
						]
					}) }, e.key))
				})]
			}) : null
		]
	});
}
//#endregion
//#region src/components/graph/work/effortLayout.ts
var Tn = .4, En = .1, Dn = Tn, On = .8, kn = 2, An = 0, jn = (e, t, n) => JSON.stringify([
	e,
	t,
	n
]);
function Mn(e) {
	if (!e) return 0;
	let t = Date.parse(e);
	return Number.isNaN(t) ? 0 : t;
}
var Nn = /* @__PURE__ */ new Set(["document"]);
function Pn(e, t, n = {}) {
	let r = n.max ?? 2;
	if (!Number.isFinite(r) || r <= 0 || e.length <= r) return [...e];
	let i = new Map(t.map((e) => [e.id, Math.max(Mn(e.updatedAt), Mn(e.startedAt))])), a = e.map((e, t) => ({
		index: t,
		recency: Math.max(0, ...e.nodeIds.map((e) => i.get(e) ?? 0))
	})).sort((e, t) => t.recency - e.recency || e.index - t.index), o = a.slice(0, r), s = new Map(t.map((e) => [e.id, e.kind])), c = (t) => e[t].nodeIds.some((e) => Nn.has(s.get(e)));
	if (n.keepLatestMade !== !1 && !o.some((e) => c(e.index))) {
		let e = a.find((e) => c(e.index));
		e && (o[o.length - 1] = e);
	}
	let l = new Set(o.map((e) => e.index)), u = n.keepEffortId ? e.findIndex((e) => e.id === n.keepEffortId) : -1;
	if (u >= 0 && !l.has(u)) {
		let e = [...o].reverse().find((e) => !c(e.index) || r === 1) ?? o[o.length - 1];
		l.delete(e.index), l.add(u);
	}
	return e.filter((e, t) => l.has(t));
}
function Fn(e, t, n, r) {
	let i = new Map(e.map((e) => [e.id, e])), a = new Map(t.map((e) => [e.id, e])), o = new Set(r.expandedSourceEfforts), s = new Set(r.reversedEdgeIds), c = r.full ? 28 : 20, l = r.full ? 64 : 36, u = Math.max(240, r.width - 32), d = n.length >= 3 && !r.focusedEffortId, f = r.focusedEffortId ? n.filter((e) => e.id === r.focusedEffortId) : n, p = [];
	for (let e of f) {
		let t = [...new Set(e.nodeIds)].filter((e) => i.has(e)), n = new Set(t), l = new Set(e.contextNodeIds?.filter((e) => n.has(e))), u = (d || r.foldedForHeight?.includes(e.id)) && !o.has(e.id) && l.size < t.length ? t.filter((e) => !l.has(e)) : t;
		if (!u.length) continue;
		let f = new Set(u), m = [...new Set(e.edgeIds)].flatMap((e) => {
			let t = a.get(e);
			return !t || !f.has(t.fromId) || !f.has(t.toId) || t.fromId === t.toId ? [] : [{
				id: e,
				from: s.has(e) ? t.toId : t.fromId,
				to: s.has(e) ? t.fromId : t.toId
			}];
		}), h = new Map(u.map((e) => [e, 0])), g = new Map(u.map((e) => [e, []]));
		for (let e of m) h.set(e.to, h.get(e.to) + 1), g.get(e.from).push(e.to);
		let _ = u.filter((e) => h.get(e) === 0).sort(), v = new Map(_.map((e) => [e, 0]));
		for (let e = 0; e < _.length; e++) {
			let t = _[e];
			for (let e of g.get(t).sort()) v.set(e, Math.max(v.get(e) ?? 0, v.get(t) + 1)), h.set(e, h.get(e) - 1), h.get(e) || _.push(e);
		}
		let y = u.filter((e) => !_.includes(e));
		for (let e of y) v.set(e, 0);
		let b = /* @__PURE__ */ new Map();
		for (let e of u) {
			let t = v.get(e);
			b.set(t, [...b.get(t) ?? [], e]);
		}
		let x = (e) => r.measurements?.get(e) ?? {
			width: 200,
			height: 112
		}, S = u.filter((e) => l.has(e)), C = u.filter((e) => !l.has(e)), w = (C.length ? C : u).slice().sort((e, t) => v.get(e) - v.get(t) || (e < t ? -1 : 1)), T = C.length ? S : [], E = new Map(w.map((e, t) => [e, t])), D = (e) => {
			let t = m.filter((t) => t.from === e).map((e) => E.get(e.to)).filter((e) => e !== void 0);
			return t.length ? Math.min(...t) : void 0;
		}, O = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Map(), A = w.length;
		for (let e of T.slice().sort((e, t) => v.get(e) - v.get(t) || (e < t ? -1 : 1))) {
			let t = D(e), n = t;
			if (n === void 0 || O.has(n)) {
				let e = t === void 0 ? [] : [...Array(w.length).keys()].filter((e) => !O.has(e));
				n = e.length ? e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e) : A++;
			}
			O.add(n), k.set(e, n);
		}
		let j = Math.max(w.length, ...[...k.values()].map((e) => e + 1), 1), M = r.labelledEdgeIds?.some((e) => m.some((t) => t.id === e && k.has(t.from))) ? 132 : 56, N = T.length ? Math.max(...T.map((e) => x(e).width)) : 0, P = c + (N ? N + M : 0), F = (e) => [...w.filter((t) => E.get(t) === e), ...[...k].filter(([, t]) => t === e).map(([e]) => e)], I = [...Array(j).keys()].map((e) => Math.max(0, ...F(e).map((e) => x(e).height))), L = [...Array(j).keys()].map((e) => 32 + Math.max(1, ...F(e).map((e) => m.filter((t) => t.to === e).length)) * 24), R = I.reduce((e, t, n) => e + t + (n ? L[n] : 0), 56 + c), ee = T.length === 0 && r.height && R > r.height && j > 2 ? I.reduce((e, t, n) => {
			let r = e.run + t + (n ? L[n] : 0);
			return r < R / 2 ? {
				row: n + 1,
				run: r
			} : e;
		}, {
			row: 0,
			run: 56
		}).row || Math.ceil(j / 2) : j, z = (e) => e < ee ? 0 : 1, te = I.reduce((e, t, n) => [...e, n === 0 || z(n) !== z(n - 1) ? 56 : e[n - 1] + I[n - 1] + L[n]], []), ne = Math.max(0, ...w.map((e) => x(e).width)), B = (e) => P + z(e) * (ne + Math.max(96, M)), V = [];
		for (let t of w) V.push({
			id: jn(e.id, "node", t),
			entityId: t,
			x: B(E.get(t)),
			y: te[E.get(t)],
			...x(t)
		});
		for (let [t, n] of k) V.push({
			id: jn(e.id, "node", t),
			entityId: t,
			x: c,
			y: te[n],
			...x(t)
		});
		let H = T.length === 0, U = new Map(V.map((e) => [e.entityId, e])), re = /* @__PURE__ */ new Map();
		p.push({
			id: e.id,
			title: e.title,
			subtitle: e.subtitle,
			x: 0,
			y: 0,
			width: Math.max(...V.map((e) => e.x + e.width)) + c,
			height: Math.max(...V.map((e) => e.y + e.height)) + c,
			collapsedSourceCount: t.length - u.length,
			sourceCount: l.size,
			vertical: H,
			cyclicNodeIds: y,
			nodes: V,
			edges: m.map((t) => {
				let n = re.get(t.to) ?? 0;
				re.set(t.to, n + 1);
				let r = U.get(t.from), i = U.get(t.to), a = r.x !== i.x, o = a ? "out-right" : "out-bottom", s = a ? "in-left" : "in-top";
				return {
					id: jn(e.id, "edge", t.id),
					entityId: t.id,
					source: jn(e.id, "node", t.from),
					target: jn(e.id, "node", t.to),
					sourceHandle: o,
					targetHandle: s,
					labelX: a ? (r.x + r.width + i.x) / 2 : i.x + i.width / 2 + 44,
					labelY: i.y - 26 - n * 24
				};
			})
		});
	}
	let m = (e) => {
		let t = [], n = 16, i = 24, a = 0;
		for (let r of p) e && n > 16 && n + r.width > u && (n = 16, i += a + l, a = 0), t.push({
			x: n,
			y: i
		}), n += r.width + l, a = Math.max(a, r.height);
		let o = Math.max(1, ...t.map((e, t) => e.x + p[t].width)), s = Math.max(1, ...t.map((e, t) => e.y + p[t].height));
		return {
			places: t,
			zoom: Math.min((r.width - 48) / o, ((r.height ?? s + 48) - 48) / s)
		};
	}, h = m(!1), g = m(!0), _ = p.length <= 1 || g.zoom <= h.zoom * 1.25 ? h : g;
	if (r.height && !r.focusedEffortId && _.zoom < .4) {
		let i = p.filter((e) => e.sourceCount > 0 && e.sourceCount < e.nodes.length && e.collapsedSourceCount === 0 && !o.has(e.id) && !r.foldedForHeight?.includes(e.id));
		if (i.length) return Fn(e, t, n, {
			...r,
			foldedForHeight: [...r.foldedForHeight ?? [], ...i.map((e) => e.id)]
		});
	}
	for (let [e, t] of p.entries()) t.x = _.places[e].x, t.y = _.places[e].y;
	return p;
}
//#endregion
//#region src/components/graph/work/WorkActivityNode.tsx
var In = "flex items-center justify-center [&>*]:h-full [&>*]:w-full [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_svg]:h-full [&_svg]:w-full", Ln = {
	idle: "bg-border-emphasis",
	running: "bg-info",
	waiting: "bg-caution",
	completed: "bg-success",
	error: "bg-danger",
	stopped: "bg-border-emphasis",
	stale: "bg-border-emphasis"
};
function Rn({ node: e, detail: n, selected: r, selectedRevisionId: i, live: a, onSelect: o, onFeedback: s }) {
	let c = e.locked || e.disclosure === "existence" ? void 0 : n, l = i ? c?.artifact?.revisions.find((e) => e.id === i) : c?.artifact?.revisions.at(-1), u = c?.artifact?.pending, d = e.locked ? "Restricted work item" : e.title, f = a && c?.fresh === !0, m = c?.emphasis === "earlier" || c?.emphasis === "input", h = u?.status === "generating", g = !!c?.artifact?.revisions.length && e.status !== "running" && !h, _ = en[e.kind], v = e.status === "error", y = c?.emphasis === "current" || !m && e.status === "running" && f, b = e.status === "running" && a && !f, S = Yt(e.status, c?.pause), C = b ? "Running · updates delayed" : S ?? e.status, w = c?.lines?.length ? b ? [...c.lines, "Updates delayed"] : c.lines : [C], T = u?.status === "generating" ? `${u.label} generating` : u?.status === "failed" ? `${u.label} generation failed` : e.status === "running" && !f ? "running, updates delayed" : S ? `waiting, ${S}` : e.status, E = {
		kind: "node",
		id: e.id,
		...l ? { revisionId: l.id } : {}
	}, D = () => o(E);
	return /* @__PURE__ */ Z("div", {
		className: "pointer-events-auto relative w-[200px]",
		"data-emphasis": c?.emphasis ?? "current",
		"data-work-node": e.id,
		onClick: D,
		children: [
			/* @__PURE__ */ Z("article", {
				"data-ui-part": "",
				role: "button",
				tabIndex: 0,
				"aria-label": `${d}, ${T}`,
				"aria-pressed": r,
				"data-work-card": e.id,
				onKeyDown: (e) => {
					(e.key === "Enter" || e.key === " ") && (e.preventDefault(), D());
				},
				className: t("relative overflow-hidden rounded-lg border bg-surface text-left shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", v ? "border-danger" : y ? "border-info" : g ? "border-success" : "border-border", v || y || g ? "border-2" : "", g && "bg-success-bg/40", m && "opacity-80", r && "ring-2 ring-primary/30"),
				children: [
					/* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: t("absolute inset-y-0 left-0 w-[3px]", v ? "bg-danger" : g ? "bg-success" : y ? "bg-info" : _.bar)
					}),
					/* @__PURE__ */ Z("header", {
						className: "flex items-center gap-2 border-b border-border bg-surface-panel py-1.5 pl-3.5 pr-2.5",
						children: [
							/* @__PURE__ */ X("span", {
								"aria-hidden": "true",
								className: t("flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs leading-none", _.chip),
								children: $t[e.kind]
							}),
							/* @__PURE__ */ X("span", {
								title: d,
								className: t("min-w-0 flex-1 truncate text-[12px] font-semibold", m ? "text-text-secondary" : "text-text-primary"),
								children: d
							}),
							/* @__PURE__ */ X("span", {
								"aria-hidden": "true",
								className: t("h-2 w-2 shrink-0 rounded-full", m ? "bg-border-emphasis" : Ln[e.status])
							})
						]
					}),
					/* @__PURE__ */ Z("div", {
						className: t("space-y-1.5 py-2 pl-3.5 pr-2.5 text-xs leading-snug", m ? "text-text-tertiary" : "text-text-secondary"),
						children: [
							w.map((n, r) => /* @__PURE__ */ Z("div", {
								className: "flex flex-col items-start gap-1.5",
								children: [
									/* @__PURE__ */ X("span", {
										"data-ui-text": "graph-detail",
										className: "min-w-0",
										children: n
									}),
									r === 0 && c?.badge && c.badge.trim() !== n.trim() && /* @__PURE__ */ X("span", {
										"data-ui-text": "graph-metadata",
										className: t("shrink-0 rounded px-1.5 py-px text-xs font-semibold", e.status === "running" ? "border border-info-border text-info-fg" : "bg-info-bg text-info-fg"),
										children: c.badge
									}),
									r === 0 && !c?.badge && S && n !== S && /* @__PURE__ */ X("span", {
										"data-ui-text": "graph-metadata",
										"data-testid": "work-card-pause",
										className: "shrink-0 rounded bg-warning-bg px-1.5 py-px text-xs font-semibold text-warning-fg",
										children: S
									})
								]
							}, `${r}-${n}`)),
							!!c?.participants?.length && /* @__PURE__ */ Z("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ X("span", {
									className: "flex -space-x-1.5",
									children: c.participants.slice(0, 3).map((e) => /* @__PURE__ */ X(V, {
										name: e.label,
										src: e.avatarUrl,
										size: 18,
										className: "ring-1 ring-surface"
									}, e.id))
								}), /* @__PURE__ */ Z("span", {
									"data-ui-text": "graph-metadata",
									className: "min-w-0 truncate text-xs",
									children: [c.participants.map((e) => e.label).slice(0, 2).join(", "), c.participants.length > 2 ? ` +${c.participants.length - 2}` : ""]
								})]
							}),
							c?.excerpt && /* @__PURE__ */ X("p", {
								"data-ui-text": "graph-detail",
								className: t("text-xs italic", m ? "text-text-secondary" : "text-text-primary"),
								children: `“${c.excerpt}”`
							}),
							c?.attentionLabel && /* @__PURE__ */ X("p", {
								"data-ui-text": "graph-detail",
								className: "font-medium text-text-primary",
								children: c.attentionLabel
							}),
							l?.preview && /* @__PURE__ */ X("div", {
								className: t("aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface", "flex items-center justify-center [&>*]:h-full [&>*]:w-full [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_svg]:h-full [&_svg]:w-full"),
								"aria-label": `${d} ${l.label} preview`,
								children: l.preview
							}),
							!!c?.artifact?.revisions.length && /* @__PURE__ */ Z("div", {
								className: "flex flex-wrap items-center gap-1 text-xs",
								"aria-label": `${d} revisions`,
								children: [c.artifact.revisions.map((e) => /* @__PURE__ */ X("span", {
									"data-ui-text": "graph-metadata",
									className: t("rounded px-1.5 py-0.5", e.id === l?.id ? "bg-info-bg font-medium text-info-fg" : "text-text-tertiary"),
									children: e.label
								}, e.id)), u?.status === "generating" && /* @__PURE__ */ Z("span", {
									"data-ui-text": "graph-metadata",
									className: "rounded px-1.5 py-0.5 text-info-fg",
									children: [u.label, " generating"]
								})]
							}),
							u?.status === "failed" && !c?.lines?.length && /* @__PURE__ */ Z("p", {
								"data-ui-text": "graph-detail",
								className: "text-danger-fg",
								children: [u.label, " generation failed"]
							})
						]
					}),
					c?.footer && /* @__PURE__ */ Z("div", {
						className: "flex items-center justify-between gap-2 border-t border-border py-1.5 pl-3.5 pr-2.5 text-xs text-text-tertiary",
						children: [/* @__PURE__ */ X("span", {
							"data-ui-text": "graph-metadata",
							className: "truncate",
							children: c.footer.label
						}), c.footer.note && /* @__PURE__ */ X("span", {
							"data-ui-text": "graph-metadata",
							className: "shrink-0",
							children: c.footer.note
						})]
					})
				]
			}),
			!!c?.tools?.length && /* @__PURE__ */ Z("div", {
				className: "flex flex-wrap items-center gap-1.5 pl-1 pt-1 text-xs text-text-tertiary",
				children: [/* @__PURE__ */ X("span", {
					"data-ui-text": "graph-metadata",
					children: "Tools"
				}), c.tools.map((e) => /* @__PURE__ */ X("span", {
					"data-ui-text": "graph-metadata",
					className: "rounded bg-surface-panel px-1.5 py-0.5 font-semibold text-text-secondary",
					children: e
				}, e))]
			}),
			!!c?.feedbackCount && s && (!i || l) && /* @__PURE__ */ Z(p, {
				size: "sm",
				className: "nodrag nopan absolute -right-2 -top-3 h-7 w-7 rounded-full border border-border bg-surface shadow-sm",
				"aria-label": `${c.feedbackCount} comments on ${d}`,
				onClick: (e) => {
					e.stopPropagation(), s(E);
				},
				children: [/* @__PURE__ */ X(x, { size: 14 }), /* @__PURE__ */ X("span", {
					"data-ui-text": "graph-metadata",
					className: "absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-0.5 text-xs leading-none text-white",
					children: c.feedbackCount
				})]
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkOmittedGroup.tsx
var zn = {
	run: "Run",
	agent: "Agent",
	document: "Document",
	change: "Revision",
	conversation: "Chat",
	meeting: "Meeting",
	transcript: "Transcript",
	terminal: "Workspace",
	project: "Project",
	task: "Work item"
};
function Bn(e, t) {
	let n = new Date(e);
	if (Number.isNaN(n.getTime())) return "";
	try {
		return new Intl.DateTimeFormat(void 0, {
			hour: "numeric",
			minute: "2-digit",
			...t ? { timeZone: t } : {}
		}).format(n);
	} catch {
		return new Intl.DateTimeFormat(void 0, {
			hour: "numeric",
			minute: "2-digit"
		}).format(n);
	}
}
function Vn({ omitted: e, timezone: r, className: i }) {
	let { count: a, expanded: o, items: s, loading: c, error: l, hasMore: u, onExpand: d, onCollapse: f, onLoadMore: p } = e, m = a.toLocaleString(), h = Qt();
	if (!o) return /* @__PURE__ */ Z("div", {
		className: t("flex items-center gap-2 rounded-xl border border-dashed border-border bg-surface/90 px-3 py-1.5 shadow-sm", i),
		"data-testid": "work-omitted-group",
		"data-expanded": "false",
		children: [/* @__PURE__ */ Z("span", {
			className: "text-[12px] font-semibold text-text-secondary",
			children: [m, " more earlier"]
		}), /* @__PURE__ */ X(n, {
			size: "sm",
			variant: "link",
			"aria-expanded": !1,
			"aria-label": `Show ${m} earlier items held back from the graph`,
			onClick: d,
			children: "Show"
		})]
	});
	let g = Math.max(0, a - s.length);
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		"aria-label": `${m} earlier items`,
		className: t("flex max-h-full w-[min(22rem,calc(100vw-2rem))] min-h-0 flex-col rounded-xl border border-dashed border-border bg-surface shadow-md", i),
		"data-testid": "work-omitted-group",
		"data-expanded": "true",
		children: [
			/* @__PURE__ */ Z("header", {
				className: "flex items-center justify-between gap-2 border-b border-border-subtle px-3 py-1.5",
				children: [/* @__PURE__ */ Z("span", {
					className: "min-w-0 truncate text-[12px] font-semibold text-text-secondary",
					children: [m, " more earlier · newest first"]
				}), /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "link",
					"aria-expanded": !0,
					onClick: f,
					children: "Collapse"
				})]
			}),
			/* @__PURE__ */ Z("ul", {
				className: "min-h-0 flex-1 divide-y divide-border-subtle overflow-auto",
				"data-testid": "work-omitted-items",
				children: [s.map((e) => /* @__PURE__ */ Z("li", {
					className: "flex items-center gap-2 px-3 py-1.5",
					"data-work-omitted-item": e.id,
					children: [/* @__PURE__ */ Z("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ X("span", {
							className: "block truncate text-xs font-medium text-text-primary",
							title: e.title,
							children: e.locked ? "Restricted work item" : e.title.trim() || "Untitled work item"
						}), /* @__PURE__ */ Z("span", {
							className: "block text-[12px] text-text-tertiary",
							children: [
								h?.[e.kind] ?? zn[e.kind] ?? e.kind,
								" · ",
								Bn(e.updatedAt, r)
							]
						})]
					}), /* @__PURE__ */ X(Xt, {
						status: e.status,
						className: "shrink-0 text-[12px]"
					})]
				}, e.id)), s.length === 0 && !c && !l && /* @__PURE__ */ X("li", {
					className: "px-3 py-2 text-xs text-text-tertiary",
					children: "Nothing to show yet."
				})]
			}),
			l && /* @__PURE__ */ X(oe, {
				tone: "error",
				className: "mx-2 my-1 text-[12px]",
				children: l
			}),
			/* @__PURE__ */ Z("footer", {
				className: "flex items-center justify-between gap-2 border-t border-border-subtle px-3 py-1.5 text-[12px] text-text-tertiary",
				children: [/* @__PURE__ */ Z("span", { children: [
					s.length.toLocaleString(),
					" of ",
					m,
					" shown"
				] }), (u || c) && /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "secondary",
					disabled: c,
					onClick: p,
					children: c ? "Loading…" : `Load ${Math.min(g, e.pageSize ?? 25).toLocaleString()} more`
				})]
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkActivityCanvas.tsx
var Hn = 24, Un = 56, Wn = "!h-1.5 !w-1.5 !min-h-0 !min-w-0 !border-0 !bg-border-emphasis";
function Gn({ data: e, selected: t }) {
	return /* @__PURE__ */ Z(Ne, { children: [
		/* @__PURE__ */ X(Q, {
			type: "target",
			id: "in-left",
			position: $.Left,
			isConnectable: !1,
			className: Wn
		}),
		/* @__PURE__ */ X(Q, {
			type: "target",
			id: "in-top",
			position: $.Top,
			isConnectable: !1,
			className: Wn
		}),
		/* @__PURE__ */ X(Rn, {
			node: e.entity,
			detail: e.detail,
			live: e.live,
			selected: !!t,
			selectedRevisionId: e.revisionId,
			onSelect: e.onSelect,
			onFeedback: e.onFeedback
		}),
		/* @__PURE__ */ X(Q, {
			type: "source",
			id: "out-right",
			position: $.Right,
			isConnectable: !1,
			className: Wn
		}),
		/* @__PURE__ */ X(Q, {
			type: "source",
			id: "out-bottom",
			position: $.Bottom,
			isConnectable: !1,
			className: Wn
		})
	] });
}
function Kn({ data: e }) {
	return /* @__PURE__ */ X(ie, {
		tone: "surface",
		titleText: e.title,
		title: /* @__PURE__ */ Z("span", {
			className: "flex min-w-0 max-w-full items-center gap-1.5 font-sans text-[12px] leading-4 font-semibold text-text-secondary",
			children: [e.live && /* @__PURE__ */ X("span", {
				"aria-hidden": "true",
				className: "inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50"
			}), /* @__PURE__ */ X("span", {
				className: "truncate",
				"data-work-effort-title": "",
				children: e.title
			})]
		}),
		className: "pointer-events-none h-full w-full rounded-xl border-dashed border-border-subtle bg-surface/60",
		"data-testid": "work-effort",
		children: /* @__PURE__ */ Z("div", {
			className: "flex min-w-0 items-center gap-2 px-4 pt-1 text-[12px] leading-4 text-text-tertiary",
			children: [/* @__PURE__ */ Z("span", {
				className: "min-w-0 flex-1 truncate",
				title: e.subtitle,
				children: [e.subtitle, e.cycle && /* @__PURE__ */ X("span", {
					role: "status",
					className: "ml-2 text-warning-fg",
					children: "Relationship order unavailable"
				})]
			}), /* @__PURE__ */ Z("span", {
				className: "pointer-events-auto flex shrink-0 items-center gap-2 text-xs",
				children: [e.sources > 0 && /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "link",
					className: "nodrag nopan",
					"aria-label": `${e.expanded ? "Hide" : "Show"} ${e.sources} sources for ${e.title}`,
					onClick: e.onSources,
					children: e.expanded ? "Hide sources" : `+ ${e.sources} sources`
				}), /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "link",
					className: "nodrag nopan",
					"aria-label": e.focused ? "Show all activities" : `Focus on ${e.title}`,
					onClick: e.onFocus,
					children: e.focused ? "All activities" : "Focus"
				})]
			})]
		})
	});
}
function qn(e) {
	let n = e.data;
	return n ? /* @__PURE__ */ Z(Ne, { children: [/* @__PURE__ */ X(Ee, {
		...e,
		data: { state: n.failed ? "traversed-failure" : n.active ? "active" : "default" }
	}), /* @__PURE__ */ X(Le, { children: /* @__PURE__ */ X("button", {
		"data-ui-part": "",
		type: "button",
		className: t("nodrag nopan pointer-events-auto absolute z-10 flex items-center justify-center rounded-full text-xs font-medium leading-none focus-visible:outline-2 focus-visible:outline-primary", n.pill ? t("h-5 max-w-28 border bg-surface px-2 shadow-sm", n.failed ? "border-danger text-danger-fg" : n.active ? "border-info text-info-fg" : "border-border-emphasis text-text-secondary") : "h-3 w-3 border border-transparent bg-transparent text-transparent focus-visible:border-border focus-visible:bg-surface"),
		style: { transform: `translate(-50%, -50%) translate(${n.labelX}px, ${n.labelY}px)` },
		onClick: n.onSelect,
		"aria-label": `${n.label}${n.failed ? ", failed" : n.active ? ", active" : ""}`,
		title: n.label,
		"data-work-edge-label": n.canonicalId,
		children: n.pill ? /* @__PURE__ */ X("span", {
			className: "truncate",
			children: n.pill
		}) : /* @__PURE__ */ X("span", {
			className: "sr-only",
			children: n.label
		})
	}) })] }) : null;
}
var Jn = {
	activity: Gn,
	effort: Kn
}, Yn = { activity: qn }, Xn = {
	ArrowRight: [1, 0],
	ArrowLeft: [-1, 0],
	ArrowDown: [0, 1],
	ArrowUp: [0, -1]
};
function Zn(e, t, [n, r]) {
	let i = e.left + e.width / 2, a = e.top + e.height / 2, o = null;
	for (let { element: e, rect: s } of t) {
		let t = s.left + s.width / 2 - i, c = s.top + s.height / 2 - a, l = t * n + c * r;
		if (l <= 4) continue;
		let u = l + Math.abs(n ? c : t) * 2;
		(!o || u < o.score) && (o = {
			element: e,
			score: u
		});
	}
	return o?.element ?? null;
}
function Qn(e) {
	let { activity: t, nodes: r, edges: i, selection: a, viewport: o, onViewportChange: s, onSelectionChange: c, background: l = "ripple-grid", onViewAsList: u, maxEfforts: d = 2 } = e, f = J(null), [m, h] = Y({
		width: 640,
		height: 480
	}), [g, _] = Y(/* @__PURE__ */ new Map()), v = J(/* @__PURE__ */ new Map()), y = J(null), b = J(void 0), x = J(t.view.focusedEffortId), { view: S, onViewChange: C } = t, w = pe().right;
	K(() => {
		let e = f.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(([e]) => {
			let { width: t, height: n } = e.contentRect;
			t > 0 && n > 0 && h((e) => e.width === t && e.height === n ? e : {
				width: t,
				height: n
			});
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let T = [...Object.keys(t.edgeLabels ?? {}), ...t.failedEdgeIds ?? []].sort().join("\0"), E = a?.kind === "node" ? a.id : void 0, D = S.focusedEffortId ?? (E ? t.efforts.find((e) => e.nodeIds.includes(E))?.id ?? null : null), O = q(() => Pn(t.efforts, r, {
		max: d,
		keepEffortId: D
	}), [
		t.efforts,
		r,
		d,
		D
	]), k = q(() => Fn(r, i, O, {
		width: m.width,
		height: m.height,
		full: t.mode === "full",
		focusedEffortId: S.focusedEffortId,
		expandedSourceEfforts: S.expandedSourceEfforts,
		reversedEdgeIds: t.reversedEdgeIds,
		labelledEdgeIds: T.split("\0").filter(Boolean),
		measurements: g
	}), [
		r,
		i,
		O,
		t.mode,
		t.reversedEdgeIds,
		T,
		S.focusedEffortId,
		S.expandedSourceEfforts,
		m,
		g
	]), A = q(() => {
		let e = Math.min(0, ...k.map((e) => e.x)), t = Math.min(0, ...k.map((e) => e.y));
		return {
			left: e,
			top: t,
			width: Math.max(1, ...k.map((e) => e.x + e.width)) - e,
			height: Math.max(1, ...k.map((e) => e.y + e.height)) - t
		};
	}, [k]), j = G((e, t) => e <= m.width - 48 ? (m.width - e) / 2 - t : 24 - t, [m]), M = G(() => {
		let { left: e, top: t, width: n, height: r } = A, i = Math.max(1, m.height - Hn - Un), a = Math.max(En, Math.min(1.2, (m.width - 48) / n, i / r));
		return {
			x: j(n * a, e * a),
			y: Hn + Math.max(0, (i - r * a) / 2) - t * a,
			zoom: a
		};
	}, [
		A,
		m,
		j
	]), N = d !== 0, P = G(() => {
		let e = M();
		if (!N) return e;
		let { left: t, top: n, width: r } = A, i = Math.max(e.zoom, Math.min(On, (m.width - 48) / r));
		return i <= e.zoom ? e : {
			x: j(r * i, t * i),
			y: Hn - n * i,
			zoom: i
		};
	}, [
		M,
		N,
		A,
		m,
		j
	]), F = q(() => {
		if (!E) return null;
		for (let e of k) {
			let t = e.nodes.find((e) => e.entityId === E);
			if (t) return {
				x: e.x + t.x,
				y: e.y + t.y,
				width: t.width,
				height: t.height
			};
		}
		return null;
	}, [k, E]), I = Math.max(1, m.width - w), L = G((e) => {
		if (!F) return e;
		let t = Math.max(e.zoom, Math.min(On, (I - 48) / F.width));
		return {
			x: I / 2 - (F.x + F.width / 2) * t,
			y: m.height / 2 - (F.y + F.height / 2) * t,
			zoom: t
		};
	}, [
		F,
		m,
		I
	]), R = JSON.stringify([
		m,
		t.mode,
		S.focusedEffortId,
		S.expandedSourceEfforts,
		k.map((e) => [
			e.id,
			e.nodes.map((e) => e.id),
			e.edges.map((e) => e.id)
		]),
		k.every((e) => e.nodes.every((e) => g.has(e.entityId)))
	]);
	K(() => {
		if (y.current === R) return;
		let e = y.current === null;
		y.current = R;
		let t = x.current && !S.focusedEffortId && S.overviewViewport;
		if (x.current = S.focusedEffortId, t) {
			s(t);
			return;
		}
		e && S.canvasInitialized || (s(L(P())), b.current = E ? `${E}\u0000${w}` : void 0, S.canvasInitialized || C({
			...S,
			canvasInitialized: !0
		}));
	}, [
		R,
		P,
		L,
		S,
		C,
		s,
		E,
		w
	]), K(() => {
		if (!E) {
			b.current = void 0;
			return;
		}
		let e = `${E}\u0000${w}`;
		if (b.current === e || !F || y.current === null) return;
		b.current = e;
		let t = F.x * o.zoom + o.x, n = F.y * o.zoom + o.y;
		t >= 0 && n >= 0 && t + F.width * o.zoom <= I && n + F.height * o.zoom <= m.height || s(L(o));
	}, [
		E,
		F,
		o,
		m,
		I,
		w,
		L,
		s
	]);
	let ee = (e) => C({
		...S,
		focusedEffortId: S.focusedEffortId === e ? null : e,
		overviewViewport: S.focusedEffortId ? S.overviewViewport : o
	}), z = new Map(r.map((e) => [e.id, e])), te = new Map(i.map((e) => [e.id, e])), ne = t.window.following, B = new Set(ne ? t.activeEdgeIds : []), V = new Set(t.failedEdgeIds ?? []), H = [], U = [];
	for (let e of k) {
		let n = JSON.stringify(["effort", e.id]), r = S.expandedSourceEfforts.includes(e.id);
		H.push({
			id: n,
			type: "effort",
			position: {
				x: e.x,
				y: e.y
			},
			measured: v.current.get(n),
			style: {
				width: e.width,
				height: e.height
			},
			selectable: !1,
			focusable: !1,
			data: {
				title: e.title,
				subtitle: e.subtitle,
				live: ne && e.nodes.some((e) => z.get(e.entityId)?.status === "running"),
				sources: !S.focusedEffortId && (e.collapsedSourceCount > 0 || r) ? e.sourceCount : 0,
				expanded: r,
				focused: S.focusedEffortId === e.id,
				cycle: e.cyclicNodeIds.length > 0,
				onFocus: () => ee(e.id),
				onSources: () => C({
					...S,
					expandedSourceEfforts: r ? S.expandedSourceEfforts.filter((t) => t !== e.id) : [...S.expandedSourceEfforts, e.id]
				})
			}
		});
		for (let r of e.nodes) H.push({
			id: r.id,
			type: "activity",
			parentId: n,
			extent: "parent",
			position: {
				x: r.x,
				y: r.y
			},
			measured: v.current.get(r.id),
			selected: a?.kind === "node" && a.id === r.entityId,
			focusable: !1,
			data: {
				entity: z.get(r.entityId),
				detail: t.details?.[r.entityId],
				revisionId: a?.kind === "node" && a.id === r.entityId ? a.revisionId : void 0,
				live: ne,
				onSelect: c,
				onFeedback: t.onFeedback
			}
		});
		for (let n of e.edges) {
			let r = te.get(n.entityId), i = e.x + n.labelX, o = e.y + n.labelY, s = B.has(r.id) && r.status === "running" && !r.endedAt, l = V.has(r.id), u = r.label || r.relation.replaceAll("-", " "), d = t.edgeLabels?.[r.id] ?? (l ? "failed" : void 0);
			U.push({
				id: n.id,
				type: "activity",
				source: n.source,
				target: n.target,
				sourceHandle: n.sourceHandle,
				targetHandle: n.targetHandle,
				selected: a?.kind === "edge" && a.id === r.id,
				focusable: !1,
				markerEnd: {
					type: Re.ArrowClosed,
					color: l ? "var(--color-danger)" : "var(--color-border-emphasis)"
				},
				data: {
					canonicalId: r.id,
					label: u,
					pill: d,
					active: s,
					failed: l,
					labelX: i,
					labelY: o,
					onSelect: () => c({
						kind: "edge",
						id: r.id
					})
				}
			});
		}
	}
	let re = new Map(H.filter((e) => e.type === "activity").map((e) => [e.id, e.data.entity.id])), ie = Math.min(Tn, o.zoom), ae = (e) => s({
		...o,
		zoom: Math.max(ie, Math.min(2.5, o.zoom * e))
	}), se = o.zoom < Dn, ce = (e) => {
		let t = Xn[e.key], n = t && e.target instanceof HTMLElement ? e.target.closest("[data-work-card]") : null, r = f.current;
		if (!t || !n || !r || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
		e.preventDefault(), e.stopPropagation();
		let i = [...r.querySelectorAll("[data-work-card]")].filter((e) => e !== n).map((e) => ({
			element: e,
			rect: e.getBoundingClientRect()
		})), a = Zn(n.getBoundingClientRect(), i, t);
		if (!a) return;
		a.focus({ preventScroll: !0 });
		let c = r.getBoundingClientRect(), l = a.getBoundingClientRect(), u = c.right - w;
		l.left >= c.left && l.top >= c.top && l.right <= u && l.bottom <= c.bottom || s({
			...o,
			x: o.x + (c.left + (u - c.left) / 2) - (l.left + l.width / 2),
			y: o.y + (c.top + c.height / 2) - (l.top + l.height / 2)
		});
	}, W = l === "ripple-grid", ue = le(f, "auto", W);
	return /* @__PURE__ */ Z("div", {
		ref: f,
		className: "relative isolate min-h-40 min-w-0 flex-1 overflow-hidden",
		"data-testid": "work-activity-canvas",
		onKeyDown: ce,
		"data-background": l,
		"data-backdrop-ink": W ? ue === "night" ? "dark" : "light" : void 0,
		children: [
			W && /* @__PURE__ */ X(ge, {
				...ue === "night" ? me : de,
				className: "absolute inset-0 -z-10",
				"data-testid": "work-activity-ripple"
			}),
			/* @__PURE__ */ X(ze, {
				nodes: H,
				edges: U,
				nodeTypes: Jn,
				edgeTypes: Yn,
				viewport: o,
				onViewportChange: s,
				onPaneClick: () => c(null),
				onEdgeClick: (e, t) => t.data?.onSelect(),
				minZoom: ie,
				maxZoom: 2.5,
				nodesDraggable: !1,
				nodesConnectable: !1,
				elementsSelectable: !1,
				deleteKeyCode: null,
				proOptions: { hideAttribution: !0 },
				onNodesChange: (e) => {
					let t = e.filter((e) => e.type === "dimensions");
					if (t.length) {
						for (let e of t) e.dimensions && v.current.set(e.id, e.dimensions);
						_((e) => {
							let n = new Map(e), r = !1;
							for (let i of t) {
								let t = re.get(i.id);
								if (!t || !i.dimensions) continue;
								let a = e.get(t), o = {
									width: Math.max(a?.width ?? 0, i.dimensions.width),
									height: Math.max(a?.height ?? 0, i.dimensions.height)
								};
								(a?.width !== o.width || a?.height !== o.height) && (n.set(t, o), r = !0);
							}
							return r ? n : e;
						});
					}
				},
				children: !W && /* @__PURE__ */ X(Pe, {
					gap: 20,
					size: 1,
					color: "var(--color-border)"
				})
			}),
			(se || t.omitted) && /* @__PURE__ */ Z("div", {
				className: "pointer-events-none absolute left-3 top-3 z-10 flex max-h-[calc(100%-4.5rem)] min-h-0 max-w-[calc(100%-1.5rem)] flex-col items-start gap-2",
				"data-testid": "work-activity-top-left",
				children: [se && /* @__PURE__ */ Z(oe, {
					tone: "info",
					className: "pointer-events-auto max-w-[min(26rem,100%)] text-[12px]",
					"data-testid": "work-activity-zoom-hint",
					children: [/* @__PURE__ */ Z("span", { children: ["The whole graph is in view, but too small to read.", u && " "] }), u && /* @__PURE__ */ X(n, {
						size: "sm",
						variant: "link",
						onClick: u,
						"data-testid": "work-activity-zoom-hint-list",
						children: "View as accessible list"
					})]
				}), t.omitted && /* @__PURE__ */ X(Vn, {
					omitted: t.omitted,
					timezone: e.timezone,
					className: "pointer-events-auto nodrag nopan"
				})]
			}),
			/* @__PURE__ */ Z("div", {
				className: "absolute z-10 bottom-3 left-3 flex items-center gap-1 rounded-md border border-border bg-surface p-1",
				"data-testid": "work-activity-controls",
				children: [
					/* @__PURE__ */ X(p, {
						size: "sm",
						"aria-label": "Zoom in",
						onClick: () => ae(1.2),
						children: "+"
					}),
					/* @__PURE__ */ X(p, {
						size: "sm",
						"aria-label": "Zoom out",
						onClick: () => ae(1 / 1.2),
						children: "−"
					}),
					/* @__PURE__ */ X(n, {
						size: "sm",
						variant: "secondary",
						onClick: () => s(M()),
						children: "Fit graph"
					})
				]
			})
		]
	});
}
function $n({ live: e }) {
	return /* @__PURE__ */ X("ul", {
		"aria-label": "Activity emphasis legend",
		className: "hidden items-center gap-2 text-xs text-text-tertiary @xl:flex",
		"data-testid": "work-activity-legend",
		children: [
			[
				"earlier",
				"Earlier",
				"border-border bg-surface-inset opacity-70"
			],
			[
				"input",
				"Input",
				"border-border-emphasis bg-surface-inset"
			],
			[
				"active",
				e ? "Active" : "Active then",
				"border-info bg-info"
			]
		].map(([e, n, r]) => /* @__PURE__ */ Z("li", {
			className: "flex items-center gap-1",
			children: [/* @__PURE__ */ X("span", {
				"aria-hidden": "true",
				className: t("inline-block h-2 w-2 rounded-sm border", r)
			}), n]
		}, e))
	});
}
//#endregion
//#region src/components/graph/work/WorkActivityHeader.tsx
var er = [{
	id: "activity",
	label: "Activity"
}, {
	id: "lab",
	label: "Computer Lab"
}], tr = [
	1,
	2,
	3,
	5
], nr = "all";
function rr({ title: e, subtitle: n, expanded: r = !1, onExpand: i, onPopOut: a, onClose: o, actions: s, view: c = "activity", onViewChange: l, viewNote: u, effortCount: d = 0, maxEfforts: f, onMaxEffortsChange: m, className: h, "data-testid": g = "work-activity-header" }) {
	let _ = !!m && d > 1, v = f ?? 0, y = Number.isFinite(v) && v > 0 && v < d, b = [...[.../* @__PURE__ */ new Set([...tr, ...y ? [v] : []])].filter((e) => e < d).sort((e, t) => e - t).map((e) => ({
		value: String(e),
		label: `Show ${e} of ${d} activities`
	})), {
		value: nr,
		label: `All ${d} activities`
	}], x = /* @__PURE__ */ Z("header", {
		"data-testid": g,
		className: t("@container flex shrink-0 items-center justify-between gap-2 border-b border-border bg-surface px-3 py-1.5", h),
		children: [/* @__PURE__ */ Z("span", {
			className: "flex min-w-0 flex-col",
			children: [/* @__PURE__ */ X("span", {
				className: "truncate text-[12px] font-semibold text-text-secondary",
				"data-testid": `${g}-title`,
				children: e
			}), n && /* @__PURE__ */ X("span", {
				className: "truncate text-[12px] text-text-tertiary",
				"data-testid": `${g}-subtitle`,
				children: n
			})]
		}), /* @__PURE__ */ Z("span", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				s,
				i && /* @__PURE__ */ X(A, {
					content: r ? "Show chat" : "Expand activity",
					placement: "bottom",
					children: /* @__PURE__ */ X(p, {
						size: "md",
						"aria-label": r ? "Show chat" : "Expand activity",
						"aria-pressed": r,
						onClick: i,
						"data-testid": `${g}-expand`,
						children: /* @__PURE__ */ X("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 16 16",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.5",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							"aria-hidden": "true",
							children: r ? /* @__PURE__ */ Z(Ne, { children: [/* @__PURE__ */ X("rect", {
								x: "2",
								y: "2.5",
								width: "12",
								height: "11",
								rx: "1.5"
							}), /* @__PURE__ */ X("path", { d: "M6 2.5v11" })] }) : /* @__PURE__ */ X("path", { d: "M6 2H2v4M10 2h4v4M14 10v4h-4M6 14H2v-4" })
						})
					})
				}),
				a && /* @__PURE__ */ X(A, {
					content: "Open activity in its own page",
					placement: "bottom",
					children: /* @__PURE__ */ X(p, {
						size: "md",
						"aria-label": "Open activity in its own page",
						onClick: a,
						"data-testid": `${g}-pop-out`,
						children: /* @__PURE__ */ X("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 16 16",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.5",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							"aria-hidden": "true",
							children: /* @__PURE__ */ X("path", { d: "M9 2h5v5M14 2 7 9M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3" })
						})
					})
				}),
				o && /* @__PURE__ */ X(A, {
					content: "Close activity",
					placement: "bottom",
					children: /* @__PURE__ */ X(p, {
						size: "md",
						"aria-label": "Close activity",
						onClick: o,
						"data-testid": `${g}-close`,
						children: /* @__PURE__ */ X(S, {})
					})
				})
			]
		})]
	});
	return !l && !_ ? x : /* @__PURE__ */ Z("div", {
		className: "flex shrink-0 flex-col",
		children: [x, /* @__PURE__ */ Z("div", {
			"data-testid": `${g}-views`,
			className: "@container flex shrink-0 items-center gap-2.5 border-b border-border bg-surface px-3 py-1.5",
			children: [
				l && /* @__PURE__ */ X(ne, {
					items: er,
					value: c,
					onValueChange: (e) => l(e),
					variant: "segmented",
					size: "sm",
					"aria-label": "Side panel content",
					idPrefix: `${g}-view`
				}),
				_ && /* @__PURE__ */ X(N, {
					size: "sm",
					variant: "pill",
					className: "max-w-52 truncate normal-case",
					"aria-label": "Activities shown",
					"data-testid": `${g}-max-efforts`,
					options: b,
					value: y ? String(v) : nr,
					onChange: (e) => m(e.target.value === nr ? 0 : Number(e.target.value))
				}),
				u && /* @__PURE__ */ X("span", {
					className: "hidden min-w-0 truncate text-[12px] text-text-tertiary @lg:inline",
					"data-testid": `${g}-view-note`,
					children: u
				})
			]
		})]
	});
}
//#endregion
//#region src/components/graph/work/WorkKindLegend.tsx
var ir = (e, t, n) => `${e} ${e === 1 ? t : n}`;
function ar({ nodes: e, edges: n, kindLabels: r, className: i, "data-testid": a = "work-kind-legend" }) {
	let o = nn(e), s = Qt(), c = (e) => r?.[e] ?? s?.[e] ?? tn[e];
	return /* @__PURE__ */ Z("span", {
		className: t("flex min-w-0 items-center gap-3 text-[12px] text-text-tertiary", i),
		"data-testid": a,
		children: [/* @__PURE__ */ X("ul", {
			"aria-label": "Kinds of work shown",
			className: "flex min-w-0 items-center gap-2",
			children: o.map(({ kind: e, count: n }) => {
				let r = `${n} ${c(e)}`;
				return /* @__PURE__ */ Z("li", {
					className: "flex shrink-0 items-center gap-1",
					title: r,
					"aria-label": r,
					"data-kind": e,
					"data-count": n,
					"data-testid": `${a}-kind`,
					children: [
						/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: t("flex h-4 w-4 items-center justify-center rounded text-[10px] leading-none", en[e].chip),
							children: $t[e]
						}),
						/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: "hidden @3xl:inline",
							children: c(e)
						}),
						/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: "tabular-nums",
							children: n
						})
					]
				}, e);
			})
		}), /* @__PURE__ */ Z("span", {
			className: "shrink-0 tabular-nums text-text-secondary",
			"data-testid": `${a}-counts`,
			"data-nodes": e.length,
			"data-edges": n.length,
			children: [
				ir(e.length, "item", "items"),
				" · ",
				ir(n.length, "link", "links")
			]
		})]
	});
}
//#endregion
//#region src/components/graph/work/WorkArtifactInspector.tsx
function or(e, t) {
	let n = t.revisionId ? e.revisions.find((e) => e.id === t.revisionId) : e.revisions.at(-1), r = n?.slides ?? [];
	return {
		revision: n,
		slides: r,
		slide: r.find((e) => e.id === t.anchorId) ?? r.find((e) => e.id === n?.anchorId) ?? r[0]
	};
}
function sr({ node: e, artifact: r, selection: i, onSelectionChange: a, onOpen: o, onReference: s, quiet: c = !1 }) {
	let l = je(), { revision: u, slides: d, slide: f } = or(r, i), m = f ? d.indexOf(f) : -1, h = {
		...i,
		revisionId: u?.id,
		anchorId: f?.id ?? u?.anchorId
	}, g = e.capabilities.includes("view-document") || e.capabilities.includes("edit-document"), _ = r.pending, v = (t) => a({
		kind: "node",
		id: e.id,
		revisionId: u?.id,
		anchorId: t
	}), y = [...r.revisions.map((e) => ({
		id: e.id,
		label: e.label
	})), ..._?.status === "generating" ? [{
		id: _.id,
		label: `${_.label} · Generating`,
		disabled: !0
	}] : []];
	return /* @__PURE__ */ Z("div", {
		className: "space-y-3",
		children: [
			r.revisions.length > 0 && /* @__PURE__ */ Z("section", {
				"data-ui-part": "",
				className: "space-y-1.5",
				children: [/* @__PURE__ */ X("h3", {
					className: "text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
					children: "Revisions"
				}), /* @__PURE__ */ X(ne, {
					idPrefix: l,
					"aria-label": "Available revisions",
					variant: "segmented",
					size: "sm",
					className: "w-full [&>button]:flex-1",
					items: y,
					value: u?.id ?? "",
					onValueChange: (t) => {
						t !== _?.id && a({
							kind: "node",
							id: e.id,
							revisionId: t
						});
					}
				})]
			}),
			_?.status === "generating" && !c && /* @__PURE__ */ Z("p", {
				role: "status",
				className: "text-xs text-text-secondary",
				children: [
					_.label,
					" is generating. You can review available revisions.",
					_.message ? ` ${_.message}` : ""
				]
			}),
			_?.status === "failed" && !c && /* @__PURE__ */ Z("p", {
				role: "status",
				className: "text-xs text-danger-fg",
				children: [
					_.label,
					" could not be generated.",
					_.message ? ` ${_.message}` : ""
				]
			}),
			u ? /* @__PURE__ */ Z(B, {
				idPrefix: l,
				id: u.id,
				when: u.id,
				className: "space-y-2",
				children: [
					/* @__PURE__ */ X("div", {
						"aria-label": `${u.label} preview`,
						className: t("aspect-video overflow-hidden rounded-lg border border-border bg-surface", In),
						children: f?.preview ?? u.preview ?? /* @__PURE__ */ X("span", {
							className: "flex h-full items-center justify-center text-sm text-text-secondary",
							children: "Preview unavailable"
						})
					}),
					d.length > 0 && f && /* @__PURE__ */ Z("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ X(p, {
								size: "sm",
								"aria-label": "Previous slide",
								disabled: m <= 0,
								onClick: () => v(d[m - 1].id),
								children: "‹"
							}),
							/* @__PURE__ */ Z("span", {
								className: "flex-1 text-center text-xs text-text-secondary",
								children: [
									"Slide ",
									f.index,
									" of ",
									d.length
								]
							}),
							/* @__PURE__ */ X(p, {
								size: "sm",
								"aria-label": "Next slide",
								disabled: m >= d.length - 1,
								onClick: () => v(d[m + 1].id),
								children: "›"
							}),
							/* @__PURE__ */ X(N, {
								size: "sm",
								"aria-label": "Slide",
								className: "w-32",
								value: f.id,
								options: d.map((e) => ({
									value: e.id,
									label: `${e.index}. ${e.title}`
								})),
								onChange: (e) => v(e.target.value)
							})
						]
					}),
					r.onOpenPreview && /* @__PURE__ */ X(n, {
						size: "sm",
						variant: "secondary",
						fullWidth: !0,
						onClick: () => r.onOpenPreview(u.id, f?.id ?? u.anchorId),
						children: "Open larger preview"
					}),
					!f && /* @__PURE__ */ X("p", {
						className: "text-xs text-text-secondary",
						children: u.anchorLabel ?? u.label
					})
				]
			}) : /* @__PURE__ */ X("p", {
				className: "text-sm text-text-secondary",
				children: i.revisionId ? "The selected revision is unavailable." : "No revision is available yet."
			}),
			/* @__PURE__ */ Z("div", {
				className: "flex flex-wrap gap-2",
				children: [g && o && u && /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "secondary",
					onClick: () => o(h),
					children: "Open presentation"
				}), s && u && /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "secondary",
					onClick: () => s(h),
					children: "Reference in chat"
				})]
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkComputePane.tsx
var cr = ke(() => import("./ChatLabTerminal-BrQZIyXZ.js")), lr = {
	planning: {
		label: "PLANNING",
		pill: "info",
		box: "running",
		busy: !0,
		tone: "info"
	},
	starting: {
		label: "QUEUED",
		pill: "pending",
		box: "running",
		busy: !0,
		tone: "info"
	},
	running: {
		label: "RUNNING",
		pill: "info",
		box: "running",
		busy: !0,
		tone: "info"
	},
	waiting: {
		label: "NEEDS YOU",
		pill: "warning",
		box: "waiting",
		busy: !1,
		tone: "info"
	},
	done: {
		label: "DONE",
		pill: "success",
		box: "idle",
		busy: !1,
		tone: "success"
	},
	failed: {
		label: "FAILED",
		pill: "error",
		box: "error",
		busy: !1,
		tone: "error"
	},
	stopped: {
		label: "STOPPED",
		pill: "neutral",
		box: "stopped",
		busy: !1,
		tone: "info"
	},
	budget: {
		label: "BUDGET",
		pill: "warning",
		box: "stopped",
		busy: !1,
		tone: "info"
	}
}, ur = {
	pending: {
		dot: "bg-border-emphasis",
		text: "text-text-tertiary",
		word: "Queued"
	},
	running: {
		dot: "bg-info animate-pulse motion-reduce:animate-none",
		text: "text-text-primary",
		word: "Running"
	},
	done: {
		dot: "bg-success",
		text: "text-text-secondary",
		word: "Completed"
	},
	failed: {
		dot: "bg-danger",
		text: "text-danger-fg",
		word: "Failed"
	},
	skipped: {
		dot: "bg-border-emphasis",
		text: "text-text-tertiary line-through",
		word: "Skipped"
	}
}, dr = {
	prompt: {
		glyph: "$",
		text: "text-code-green"
	},
	step: {
		glyph: "▶",
		text: "text-code-blue"
	},
	done: {
		glyph: "✓",
		text: "text-code-green"
	},
	pending: {
		glyph: "○",
		text: "text-code-muted"
	},
	text: {
		glyph: "·",
		text: "text-code-subtle"
	}
}, fr = {
	command: {
		glyph: "$",
		text: "text-code-mauve"
	},
	text: {
		glyph: "·",
		text: "text-code-text"
	},
	tool: {
		glyph: "⚙",
		text: "text-code-blue"
	},
	result: {
		glyph: "✓",
		text: "text-code-green"
	},
	error: {
		glyph: "✗",
		text: "text-code-red"
	},
	status: {
		glyph: "›",
		text: "text-code-subtle"
	},
	iteration: {
		glyph: "⟳",
		text: "text-code-yellow"
	}
};
function pr(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function mr(e) {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleTimeString([], { hour12: !1 });
}
function hr(e) {
	if (e == null || !Number.isFinite(e) || e < 0) return "";
	let t = Math.round(e / 1e3);
	if (t < 60) return `${t}s`;
	let n = Math.floor(t / 60);
	return n < 60 ? t % 60 ? `${n}m ${t % 60}s` : `${n}m` : `${Math.floor(n / 60)}h ${String(n % 60).padStart(2, "0")}m`;
}
function gr(e) {
	let t = ur[e.status].word, n = hr(e.elapsedMs);
	return n ? e.status === "running" ? `${t} · ${n} elapsed` : `${t} · ${n}` : t;
}
function _r(e) {
	let { metrics: t, task: n } = e, r = t.contextBudgetTokens;
	return {
		id: e.label,
		label: e.label,
		sessionId: e.shell?.sessionId ?? "",
		createdAt: n.startedAt ?? "",
		status: lr[e.status].box,
		...e.project ? { project: e.project } : {},
		...e.stopsInMs == null ? {} : { stopsInMs: e.stopsInMs },
		...r ? { contextUsed: Math.min(1, Math.max(0, t.contextTokens / r)) } : {},
		...t.model ? { activeModel: t.model } : {},
		...t.costUsd == null ? {} : {
			spendUsd: t.costUsd,
			lastResult: {
				subtype: "success",
				turns: 0,
				durationMs: n.elapsedMs ?? 0,
				costUsd: t.costUsd
			}
		},
		currentTask: e.workItem ? `${e.workItem.key} · ${n.title}` : n.title
	};
}
function vr({ label: e, value: t, title: n }) {
	return /* @__PURE__ */ Z("div", {
		className: "min-w-0 rounded-md border border-border bg-surface-inset px-2 py-1.5",
		children: [/* @__PURE__ */ X("span", {
			className: "block text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
			children: e
		}), /* @__PURE__ */ X("span", {
			className: "block truncate font-mono text-[12px] text-text-primary",
			title: n,
			children: t
		})]
	});
}
function yr({ label: e, trailing: t, children: n }) {
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		className: "space-y-1.5 rounded-md border border-border p-2.5",
		children: [/* @__PURE__ */ Z("h4", {
			className: "flex items-baseline gap-2 text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
			children: [/* @__PURE__ */ X("span", {
				className: "min-w-0 truncate",
				children: e
			}), t && /* @__PURE__ */ X("span", {
				className: "ml-auto shrink-0 normal-case tracking-normal text-text-tertiary",
				children: t
			})]
		}), n]
	});
}
function br({ lines: e, running: n, label: r, environment: i, seed: a, testId: o }) {
	return /* @__PURE__ */ Z("div", {
		"data-testid": o,
		className: "overflow-hidden rounded-md border border-code-border bg-code-bg font-mono text-[11px] leading-relaxed",
		children: [/* @__PURE__ */ Z("div", {
			className: t("flex items-center gap-2 border-b border-code-border px-2 py-1", n ? "bg-transparent" : "bg-code-panel"),
			children: [
				/* @__PURE__ */ X("span", {
					"aria-hidden": "true",
					className: "text-code-green",
					children: "$"
				}),
				/* @__PURE__ */ X("span", {
					className: "min-w-0 truncate text-code-text",
					children: r
				}),
				/* @__PURE__ */ X("span", {
					className: "ml-auto shrink-0 text-code-blue",
					children: i
				})
			]
		}), /* @__PURE__ */ Z(ue, {
			active: n,
			particleCount: 90,
			speed: .1,
			alphaParticles: !0,
			particleColors: W,
			fallbackIntensity: "low",
			seed: a,
			className: "space-y-0.5 px-2 py-1.5",
			"data-testid": `${o}-particles`,
			children: [
				e.map((e, n) => {
					let r = dr[e.glyph] ?? dr.text;
					return /* @__PURE__ */ Z("p", {
						className: "flex gap-1.5",
						children: [/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: t("shrink-0", r.text),
							children: r.glyph
						}), /* @__PURE__ */ X("span", {
							className: "min-w-0 whitespace-pre-wrap break-words text-code-subtle",
							children: e.text
						})]
					}, `${n}-${e.text}`);
				}),
				!e.length && /* @__PURE__ */ X("p", {
					className: "text-code-muted",
					children: "No output yet."
				}),
				n && /* @__PURE__ */ X("p", {
					"aria-hidden": "true",
					className: "text-code-green",
					children: /* @__PURE__ */ X("span", {
						className: "inline-block animate-pulse motion-reduce:animate-none",
						children: "▌"
					})
				})
			]
		})]
	});
}
function xr({ compute: e, banner: r, className: i, "data-testid": a = "work-compute-pane" }) {
	let [o, c] = Y("activity"), [l, u] = Y([]), d = lr[e.status] ?? lr.running, { metrics: f, task: p } = e, m = e.runtime === "agentcore-microvm" ? "AgentCore microVM" : "Local runtime", h = q(() => _r(e), [e]), g = q(() => pr(e.shell?.sessionId ?? e.label), [e.shell?.sessionId, e.label]), _ = f.contextBudgetTokens, v = _ ? `${Math.round(f.contextTokens / _ * 100)}% (${be(_)})` : be(f.contextTokens), y = q(() => e.events.map((e) => {
		let n = l.includes(e.id), r = fr[e.kind] ?? fr.text;
		return {
			id: e.id,
			timestamp: mr(e.at),
			...e.kind === "error" ? { level: "error" } : {},
			message: /* @__PURE__ */ Z("span", {
				className: "flex flex-wrap items-baseline gap-1.5",
				children: [
					/* @__PURE__ */ X("span", {
						"aria-hidden": "true",
						className: t("shrink-0", r.text),
						children: r.glyph
					}),
					/* @__PURE__ */ X("span", {
						className: t("whitespace-pre-wrap break-words", r.text),
						children: e.text
					}),
					e.mock && /* @__PURE__ */ X(s, {
						size: "xs",
						mono: !0,
						uppercase: !0,
						palette: "code",
						tone: "caution",
						title: "Produced by a mock runtime, not a real box",
						children: "mock"
					}),
					e.detail && /* @__PURE__ */ X("button", {
						"data-ui-part": "",
						type: "button",
						"aria-expanded": n,
						onClick: () => u((t) => t.includes(e.id) ? t.filter((t) => t !== e.id) : [...t, e.id]),
						className: "cursor-pointer border-none bg-transparent p-0 text-[10px] uppercase tracking-wide text-code-muted hover:text-code-text",
						children: n ? "− hide" : "+ detail"
					}),
					e.detail && n && /* @__PURE__ */ X("span", {
						className: "mt-1 block w-full whitespace-pre-wrap break-words rounded border border-code-border bg-code-bg px-2 py-1 text-[11px] text-code-subtle",
						children: e.detail
					})
				]
			})
		};
	}), [e.events, l]), b = r ?? {
		tone: d.tone,
		title: p.title,
		description: [
			e.label,
			m,
			p.startedAt ? `started ${p.startedAt}` : null,
			e.shared ? "Shared with you" : "Yours"
		].filter(Boolean).join(" · ")
	}, x = b.tone === "error" ? {
		card: "border-danger-border bg-danger-bg",
		dot: "bg-danger",
		title: "text-danger-fg"
	} : b.tone === "success" ? {
		card: "border-success-border bg-success-bg",
		dot: "bg-success",
		title: "text-success-fg"
	} : {
		card: "border-info-border bg-info-bg",
		dot: "bg-info",
		title: "text-info-fg"
	}, S = () => {
		c("shell"), e.onOpenShell?.();
	}, C = [
		{
			id: "activity",
			label: "Activity"
		},
		...e.shell ? [{
			id: "shell",
			label: "Shell"
		}] : [],
		{
			id: "workspace",
			label: "Workspace"
		}
	], w = o === "shell" && !e.shell ? "activity" : o;
	return /* @__PURE__ */ Z("div", {
		"data-testid": a,
		"data-status": e.status,
		className: t("space-y-3", i),
		children: [
			/* @__PURE__ */ Z("div", {
				role: "status",
				"data-testid": `${a}-card`,
				"data-tone": b.tone,
				className: t("flex gap-2 rounded-md border p-2.5", x.card),
				children: [/* @__PURE__ */ X("span", {
					"aria-hidden": "true",
					className: t("mt-1.5 h-2 w-2 shrink-0 rounded-full", x.dot, d.busy && "animate-pulse motion-reduce:animate-none")
				}), /* @__PURE__ */ Z("span", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ X("span", {
							className: t("block text-[13px] font-semibold", x.title),
							children: b.title
						}),
						b.description && /* @__PURE__ */ X("span", {
							className: "block text-xs text-text-secondary",
							children: b.description
						}),
						p.description && /* @__PURE__ */ X("span", {
							className: "mt-1 block text-xs text-text-secondary",
							children: p.description
						})
					]
				})]
			}),
			e.notice && /* @__PURE__ */ X("p", {
				role: "status",
				"data-testid": `${a}-notice`,
				className: "rounded-md border border-warning-border bg-warning-bg px-2 py-1 text-[11px] text-warning-fg",
				children: e.notice
			}),
			/* @__PURE__ */ Z("div", {
				className: "flex items-center gap-2",
				"data-testid": `${a}-owner`,
				children: [
					/* @__PURE__ */ X(V, {
						name: e.owner.name,
						size: 22,
						...e.owner.avatarUrl ? { src: e.owner.avatarUrl } : {}
					}),
					/* @__PURE__ */ Z("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ X("span", {
							className: "block truncate text-[13px] text-text-primary",
							children: e.owner.name
						}), /* @__PURE__ */ X("span", {
							className: "block truncate text-[11px] text-text-tertiary",
							children: e.shared ? "Shared with you" : "Yours"
						})]
					}),
					/* @__PURE__ */ X(z, {
						state: d.pill,
						label: d.label,
						size: "sm",
						"data-testid": `${a}-status`
					})
				]
			}),
			/* @__PURE__ */ Z("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					e.shell && /* @__PURE__ */ Z(n, {
						size: "sm",
						variant: "primary",
						onClick: S,
						"data-testid": `${a}-open-shell`,
						children: [/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: "font-mono",
							children: ">_"
						}), " Open shell"]
					}),
					e.onOpenLab && /* @__PURE__ */ X(n, {
						size: "sm",
						variant: "secondary",
						onClick: e.onOpenLab,
						"data-testid": `${a}-open-lab`,
						children: "Open in Computer Lab"
					}),
					!!e.moreActions?.length && /* @__PURE__ */ X(P, {
						trigger: /* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							children: "…"
						}),
						triggerLabel: "More session actions",
						align: "end",
						triggerTestId: `${a}-more`,
						"data-testid": `${a}-more-menu`,
						sections: [{ items: e.moreActions.map((e) => ({
							label: e.label,
							...e.onSelect ? { onSelect: e.onSelect } : {}
						})) }]
					})
				]
			}),
			/* @__PURE__ */ X("div", {
				className: "overflow-hidden rounded-md border border-border bg-code-bg",
				children: /* @__PURE__ */ X(Se, {
					computer: h,
					modelId: f.model,
					...e.idleWindowMs ? { idleWindowMs: e.idleWindowMs } : {},
					className: "border-t-0",
					"data-testid": `${a}-gauges`
				})
			}),
			/* @__PURE__ */ Z("div", {
				className: "grid grid-cols-2 gap-2",
				"data-testid": `${a}-metrics`,
				children: [
					/* @__PURE__ */ X(vr, {
						label: "Model",
						value: Ce(f.model),
						title: f.model
					}),
					/* @__PURE__ */ X(vr, {
						label: "Cost",
						value: f.costUsd == null ? "—" : `$${f.costUsd.toFixed(4)}`
					}),
					/* @__PURE__ */ X(vr, {
						label: "Context",
						value: v,
						title: `${f.contextTokens} tokens used`
					}),
					/* @__PURE__ */ X(vr, {
						label: "Environment",
						value: p.environment
					})
				]
			}),
			/* @__PURE__ */ X("div", { children: /* @__PURE__ */ X(ne, {
				items: C,
				value: w,
				onValueChange: (e) => c(e),
				variant: "underline",
				size: "sm",
				idPrefix: `${a}-tab`,
				"aria-label": "Cloud session view"
			}) }),
			/* @__PURE__ */ X(B, {
				idPrefix: `${a}-tab`,
				id: "activity",
				when: w,
				className: "space-y-2",
				children: /* @__PURE__ */ Z(ue, {
					active: d.busy,
					particleCount: 200,
					speed: .14,
					alphaParticles: !0,
					moveParticlesOnHover: !0,
					particleHoverFactor: .6,
					particleColors: W,
					fallbackIntensity: "medium",
					seed: g,
					className: "overflow-hidden rounded-md border border-code-border bg-code-bg",
					"data-testid": `${a}-tail`,
					children: [
						/* @__PURE__ */ Z("div", {
							className: t("flex items-center gap-2 border-b border-code-border px-2 py-1", d.busy ? "bg-transparent" : "bg-code-panel"),
							children: [
								/* @__PURE__ */ X(s, {
									size: "xs",
									mono: !0,
									palette: "code",
									tone: e.terminalPreview.running ? "success" : "neutral",
									dot: "static",
									children: e.terminalPreview.running ? "tailing" : "idle"
								}),
								d.busy && /* @__PURE__ */ X(s, {
									size: "xs",
									mono: !0,
									palette: "code",
									tone: "info",
									dot: "pulse",
									children: "running"
								}),
								/* @__PURE__ */ X("span", {
									className: "ml-auto shrink-0 font-mono text-[10px] text-code-muted",
									children: "read-only"
								}),
								e.onOpenInNew && /* @__PURE__ */ X(n, {
									tone: "code",
									variant: "ghost",
									size: "sm",
									onClick: e.onOpenInNew,
									"data-testid": `${a}-open-in-new`,
									children: "Open in new"
								})
							]
						}),
						/* @__PURE__ */ Z("div", {
							className: "flex items-center gap-2 border-b border-code-border px-2 py-1 font-mono text-[11px]",
							children: [
								/* @__PURE__ */ X("span", {
									"aria-hidden": "true",
									className: "text-code-green",
									children: "▶"
								}),
								/* @__PURE__ */ X("span", {
									className: "min-w-0 truncate text-code-text",
									children: e.label
								}),
								/* @__PURE__ */ X("span", {
									className: "ml-auto shrink-0 text-code-blue",
									children: p.environment
								})
							]
						}),
						/* @__PURE__ */ X(ce, {
							lines: y,
							title: null,
							showLevel: !1,
							showSource: !1,
							maxHeight: "16rem",
							emptyMessage: "No output yet.",
							tone: d.busy ? "transparent" : "code",
							className: "rounded-none border-none",
							"data-testid": `${a}-stream`
						})
					]
				})
			}),
			e.shell && /* @__PURE__ */ X(B, {
				idPrefix: `${a}-tab`,
				id: "shell",
				when: w,
				children: /* @__PURE__ */ X(ue, {
					active: d.busy,
					particleCount: 90,
					speed: .1,
					alphaParticles: !0,
					particleColors: W,
					fallbackIntensity: "low",
					seed: g,
					className: "space-y-2 rounded-md",
					"data-testid": `${a}-shell-particles`,
					children: e.shell.shellUrl ? /* @__PURE__ */ X(De, {
						fallback: /* @__PURE__ */ X("p", {
							className: "rounded-md border border-code-border bg-code-bg px-2 py-6 text-center font-mono text-[11px] text-code-muted",
							children: "Loading terminal…"
						}),
						children: /* @__PURE__ */ X(cr, {
							sessionId: e.shell.sessionId,
							shellUrl: e.shell.shellUrl,
							className: "flex h-72 min-h-0 flex-col overflow-hidden rounded-md border border-code-border",
							"data-testid": `${a}-terminal`
						})
					}) : /* @__PURE__ */ Z(Ne, { children: [
						/* @__PURE__ */ X(br, {
							lines: e.terminalPreview.lines,
							running: e.terminalPreview.running,
							label: e.label,
							environment: p.environment,
							seed: g,
							testId: `${a}-preview`
						}),
						/* @__PURE__ */ X("p", {
							className: "text-xs text-text-secondary",
							children: "The agent is working in a cloud computer. Open a shell to look around its workspace — the same PTY, the same files."
						}),
						/* @__PURE__ */ Z(n, {
							size: "sm",
							variant: "primary",
							fullWidth: !0,
							onClick: S,
							disabled: !e.onOpenShell,
							"data-testid": `${a}-connect`,
							children: [/* @__PURE__ */ X("span", {
								"aria-hidden": "true",
								className: "font-mono",
								children: ">_"
							}), " Open shell"]
						})
					] })
				})
			}),
			/* @__PURE__ */ Z(B, {
				idPrefix: `${a}-tab`,
				id: "workspace",
				when: w,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ X(yr, {
						label: "Progress",
						trailing: `${e.progress.length} ${e.progress.length === 1 ? "step" : "steps"}`,
						children: e.progress.length ? /* @__PURE__ */ X("ol", {
							className: "space-y-1.5",
							"data-testid": `${a}-progress`,
							children: e.progress.map((e) => {
								let n = ur[e.status];
								return /* @__PURE__ */ Z("li", {
									"data-state": e.status,
									className: "flex items-baseline gap-2 text-[12px]",
									children: [
										/* @__PURE__ */ X("span", {
											"aria-hidden": "true",
											className: t("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", n.dot)
										}),
										/* @__PURE__ */ X("span", {
											className: t("min-w-0 flex-1 truncate", n.text),
											title: e.title,
											children: e.title
										}),
										/* @__PURE__ */ X("span", {
											className: "shrink-0 text-[11px] tabular-nums text-text-tertiary",
											children: gr(e)
										})
									]
								}, e.id);
							})
						}) : /* @__PURE__ */ X("p", {
							className: "text-xs text-text-secondary",
							children: "No plan was recorded for this session."
						})
					}),
					/* @__PURE__ */ X(yr, {
						label: "Artifacts",
						trailing: `${e.artifacts.length} ${e.artifacts.length === 1 ? "file" : "files"}`,
						children: e.artifacts.length ? /* @__PURE__ */ X("ul", {
							className: "space-y-1",
							"data-testid": `${a}-artifacts`,
							children: e.artifacts.map((e) => /* @__PURE__ */ Z("li", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ Z("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ X("span", {
										className: "block truncate font-mono text-[12px] text-text-primary",
										children: e.name
									}), /* @__PURE__ */ X("span", {
										className: "block truncate text-[11px] text-text-tertiary",
										children: [e.sizeBytes == null ? null : xe(e.sizeBytes), e.updatedAt].filter(Boolean).join(" · ")
									})]
								}), e.onDownload && /* @__PURE__ */ X(n, {
									size: "sm",
									variant: "ghost",
									onClick: e.onDownload,
									children: "Download"
								})]
							}, e.id))
						}) : /* @__PURE__ */ X("p", {
							className: "text-xs text-text-secondary",
							children: "This session has not written a file you can see."
						})
					}),
					e.workItem && /* @__PURE__ */ X(yr, {
						label: "Work item",
						children: (() => {
							let t = e.workItem, n = /* @__PURE__ */ Z(Ne, { children: [/* @__PURE__ */ Z("span", {
								className: "flex min-w-0 flex-1 flex-col text-left",
								children: [/* @__PURE__ */ Z("span", {
									className: "flex items-baseline gap-2",
									children: [/* @__PURE__ */ X("span", {
										className: "font-mono text-[12px] font-semibold text-text-primary",
										children: t.key
									}), /* @__PURE__ */ X(s, {
										size: "xs",
										children: t.status
									})]
								}), /* @__PURE__ */ X("span", {
									className: "truncate text-[12px] text-text-secondary",
									children: t.title
								})]
							}), t.onOpen && /* @__PURE__ */ X("span", {
								"aria-hidden": "true",
								className: "shrink-0 text-text-tertiary",
								children: "↗"
							})] });
							return /* @__PURE__ */ Z(Ne, { children: [t.onOpen ? /* @__PURE__ */ X("button", {
								"data-ui-part": "",
								type: "button",
								onClick: t.onOpen,
								"data-testid": `${a}-work-item`,
								className: "flex w-full items-center gap-2 rounded-md border border-border p-2 text-left hover:border-border-emphasis focus-visible:outline-2 focus-visible:outline-primary",
								children: n
							}) : /* @__PURE__ */ X("div", {
								"data-testid": `${a}-work-item`,
								className: "flex items-center gap-2 rounded-md border border-border p-2",
								children: n
							}), !!t.tags.length && /* @__PURE__ */ X("div", {
								className: "flex flex-wrap gap-1.5",
								children: t.tags.map((e) => /* @__PURE__ */ X(s, {
									size: "xs",
									tone: "info",
									children: e
								}, e))
							})] });
						})()
					})
				]
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkNodePane.tsx
var Sr = {
	info: {
		card: "border-info-border bg-info-bg",
		dot: "bg-info",
		title: "text-info-fg"
	},
	success: {
		card: "border-success-border bg-success-bg",
		dot: "bg-success",
		title: "text-success-fg"
	},
	error: {
		card: "border-danger-border bg-danger-bg",
		dot: "bg-danger",
		title: "text-danger-fg"
	}
};
function Cr({ banner: e }) {
	let n = Sr[e.tone];
	return /* @__PURE__ */ Z("div", {
		role: "status",
		className: t("flex gap-2 rounded-md border p-2.5", n.card),
		"data-testid": "work-pane-banner",
		"data-tone": e.tone,
		children: [/* @__PURE__ */ X("span", {
			"aria-hidden": "true",
			className: t("mt-1.5 h-2 w-2 shrink-0 rounded-full", n.dot)
		}), /* @__PURE__ */ Z("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ X("span", {
				className: t("block text-[13px] font-semibold", n.title),
				children: e.title
			}), e.description && /* @__PURE__ */ X("span", {
				className: "block text-xs text-text-secondary",
				children: e.description
			})]
		})]
	});
}
function wr({ label: e, children: t }) {
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		className: "space-y-1.5",
		children: [/* @__PURE__ */ X("h3", {
			className: "text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
			children: e
		}), t]
	});
}
function Tr({ item: e, onSelect: t }) {
	let n = /* @__PURE__ */ Z(Ne, { children: [
		/* @__PURE__ */ X("span", {
			"aria-hidden": "true",
			className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-info-bg text-[11px] text-info-fg",
			children: "▤"
		}),
		/* @__PURE__ */ Z("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ X("span", {
				className: "block truncate text-[13px] font-medium text-text-primary",
				children: e.title
			}), e.meta && /* @__PURE__ */ X("span", {
				className: "block truncate text-xs text-text-tertiary",
				children: e.meta
			})]
		}),
		e.selection && t && /* @__PURE__ */ X("span", {
			"aria-hidden": "true",
			className: "shrink-0 text-text-tertiary",
			children: "↗"
		})
	] });
	return !e.selection || !t ? /* @__PURE__ */ X("div", {
		className: "flex gap-2 rounded-md border border-border p-2",
		children: n
	}) : /* @__PURE__ */ X("button", {
		"data-ui-part": "",
		type: "button",
		className: "flex w-full gap-2 rounded-md border border-border p-2 text-left hover:border-border-emphasis focus-visible:outline-2 focus-visible:outline-primary",
		onClick: () => t(e.selection),
		children: n
	});
}
function Er({ transcript: e, onSelect: t }) {
	let n = je(), [r, i] = Y("transcript"), a = e.ask;
	return /* @__PURE__ */ Z("div", {
		className: "space-y-3",
		"data-testid": "work-transcript-panel",
		children: [
			/* @__PURE__ */ X(ne, {
				idPrefix: n,
				"aria-label": "Transcript views",
				variant: "underline",
				size: "sm",
				value: r,
				onValueChange: i,
				items: [{
					id: "transcript",
					label: "Transcript"
				}, ...a ? [{
					id: "ask",
					label: "Ask"
				}] : []]
			}),
			/* @__PURE__ */ Z(B, {
				idPrefix: n,
				id: "transcript",
				when: r,
				className: "space-y-3",
				children: [e.segments.map((e) => /* @__PURE__ */ Z("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ Z("p", {
						className: "flex items-baseline gap-2 text-xs",
						children: [/* @__PURE__ */ X("span", {
							className: "tabular-nums text-text-tertiary",
							children: e.at
						}), /* @__PURE__ */ X("span", {
							className: "font-semibold text-text-primary",
							children: e.speaker
						})]
					}), /* @__PURE__ */ X("p", {
						className: "text-[13px] leading-snug text-text-secondary",
						children: e.text
					})]
				}, e.id)), !e.segments.length && /* @__PURE__ */ X("p", {
					className: "text-sm text-text-secondary",
					children: "No transcript rows are shared with you."
				})]
			}),
			a && /* @__PURE__ */ X(B, {
				idPrefix: n,
				id: "ask",
				when: r,
				children: /* @__PURE__ */ X(Dr, {
					ask: a,
					onSelect: t
				})
			})
		]
	});
}
function Dr({ ask: e, onSelect: t }) {
	let [r, i] = Y(""), [a, o] = Y(null), [s, c] = Y(null), [l, u] = Y(!1);
	if (!e.enabled) return /* @__PURE__ */ X("p", {
		className: "text-sm text-text-secondary",
		children: e.unavailableLabel ?? "Ask is unavailable for this transcript."
	});
	let d = async () => {
		if (!(!r.trim() || l)) {
			u(!0), c(null);
			try {
				o(await e.onAsk(r.trim()));
			} catch {
				o(null), c("That question could not be answered right now.");
			} finally {
				u(!1);
			}
		}
	};
	return /* @__PURE__ */ Z("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ X("label", {
				className: "block text-xs text-text-secondary",
				htmlFor: "work-ask-input",
				children: "Ask this transcript"
			}),
			/* @__PURE__ */ Z("div", {
				className: "flex gap-1.5",
				children: [/* @__PURE__ */ X(M, {
					id: "work-ask-input",
					size: "sm",
					className: "flex-1",
					placeholder: e.placeholder ?? "Anything for me?",
					value: r,
					onChange: (e) => i(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && d();
					}
				}), /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "primary",
					disabled: l || !r.trim(),
					onClick: () => void d(),
					children: "Ask"
				})]
			}),
			s && /* @__PURE__ */ X("p", {
				role: "status",
				className: "text-xs text-danger-fg",
				children: s
			}),
			a && /* @__PURE__ */ Z("div", {
				className: "space-y-2 rounded-md border border-border p-2.5",
				"data-testid": "work-ask-answer",
				children: [
					/* @__PURE__ */ X("p", {
						className: "text-[13px] leading-snug text-text-primary",
						children: a.text
					}),
					!!a.citations?.length && /* @__PURE__ */ X("div", {
						className: "flex flex-wrap gap-1.5",
						children: a.citations.map((e) => e.selection && t ? /* @__PURE__ */ Z(n, {
							size: "sm",
							variant: "secondary",
							onClick: () => t(e.selection),
							children: [e.label, " ↗"]
						}, e.id) : /* @__PURE__ */ X(Ar, { children: e.label }, e.id))
					}),
					a.note && /* @__PURE__ */ X("p", {
						className: "text-[11px] text-text-tertiary",
						children: a.note
					})
				]
			})
		]
	});
}
function Or(e) {
	return e.replace(/\s+/g, " ").trim().toLowerCase();
}
function kr(e, t) {
	let n = Or(e);
	return !n || t.some((e) => !!e && (Or(e) === n || n.length >= 8 && Or(e).includes(n)));
}
function Ar({ children: e, title: t, tone: n }) {
	return /* @__PURE__ */ X(s, {
		size: "sm",
		className: "max-w-full min-w-0",
		...t ? { title: t } : {},
		...n ? { tone: n } : {},
		children: /* @__PURE__ */ X("span", {
			className: "min-w-0 truncate",
			children: e
		})
	});
}
function jr({ node: e, detail: r, selection: i, onSelectionChange: a, onClose: o, onOpen: s, onReference: c, live: l, headerAccessory: u, className: d, "data-testid": f = "activity-inspector" }) {
	let m = e.locked || e.disclosure === "existence", h = m ? void 0 : r, g = e.locked ? "Restricted work item" : e.title, _ = h?.sections, v = h?.artifact ? or(h.artifact, i) : void 0, y = v?.revision ? {
		...i,
		revisionId: v.revision.id,
		anchorId: v.slide?.id ?? i.anchorId ?? v.revision.anchorId
	} : { ...i }, b = h?.compute, x = h?.banner?.description && kr(h.banner.description, [g, h.subtitle]) ? {
		tone: h.banner.tone,
		title: h.banner.title
	} : h?.banner, C = x && kr(x.title, [g]) ? x.description ? {
		tone: x.tone,
		title: x.description
	} : void 0 : x, w = !m && !!l && e.status === "running" && h?.fresh !== !0, T = w ? h?.subtitle ? `${h.subtitle} · updates delayed` : "Running · updates delayed" : h?.subtitle, E = !!b || !!h?.artifact || !!h?.transcript, D = [
		C?.title,
		C?.description,
		_?.description,
		h?.subtitle,
		h?.excerpt
	], O = E ? [] : (h?.lines ?? []).filter((e, t, n) => n.indexOf(e) === t && !kr(e, D)), k = E ? void 0 : h?.excerpt, A = h?.actions ?? [], j = !!s && !!v?.revision && (e.capabilities.includes("view-document") || e.capabilities.includes("edit-document")), M = !b && !C && !h?.artifact && !h?.transcript && !_ && !h?.note && !h?.actions?.length && !k && O.length === 0;
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		"aria-label": g,
		"data-testid": f,
		className: t("flex h-full min-h-0 flex-col border-l border-border bg-surface", d),
		onKeyDown: (e) => {
			e.key === "Escape" && !e.defaultPrevented && (e.stopPropagation(), o());
		},
		children: [
			/* @__PURE__ */ Z("header", {
				className: "flex shrink-0 items-start justify-between gap-2 border-b border-border px-3 py-2",
				children: [/* @__PURE__ */ Z("span", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ X("span", {
						className: "truncate text-sm font-semibold text-text-primary",
						"data-testid": `${f}-title`,
						children: g
					}), T && /* @__PURE__ */ X("span", {
						className: "truncate text-xs text-text-tertiary",
						"data-testid": `${f}-subtitle`,
						...w ? { "data-delayed": "true" } : {},
						children: T
					})]
				}), /* @__PURE__ */ Z("span", {
					className: "flex shrink-0 items-center gap-2",
					children: [u != null && /* @__PURE__ */ X("span", {
						className: "flex items-center",
						"data-testid": `${f}-accessory`,
						children: u
					}), /* @__PURE__ */ X(p, {
						size: "md",
						"aria-label": "Close details",
						onClick: o,
						"data-testid": `${f}-close`,
						className: "shrink-0",
						children: /* @__PURE__ */ X(S, {})
					})]
				})]
			}),
			/* @__PURE__ */ Z("div", {
				className: "min-h-0 flex-1 space-y-4 overflow-auto p-3",
				children: [
					!b && C && /* @__PURE__ */ X(Cr, { banner: C }),
					b && /* @__PURE__ */ X(xr, {
						compute: b,
						...C ? { banner: C } : {}
					}),
					k && /* @__PURE__ */ X("p", {
						className: "text-[13px] italic leading-snug text-text-primary",
						"data-testid": `${f}-excerpt`,
						children: `“${k}”`
					}),
					O.length > 0 && /* @__PURE__ */ X("ul", {
						className: "space-y-0.5 text-[13px] leading-snug text-text-secondary",
						"data-testid": `${f}-lines`,
						children: O.map((e, t) => /* @__PURE__ */ X("li", { children: e }, `${t}-${e}`))
					}),
					_?.description && /* @__PURE__ */ X("p", {
						className: "text-[13px] leading-snug text-text-secondary",
						children: _.description
					}),
					h?.artifact && /* @__PURE__ */ X(sr, {
						node: e,
						artifact: h.artifact,
						selection: i,
						onSelectionChange: a,
						quiet: !!h.banner
					}),
					h?.transcript && /* @__PURE__ */ X(Er, {
						transcript: h.transcript,
						onSelect: a
					}),
					!!_?.inputs?.length && /* @__PURE__ */ X(wr, {
						label: "Inputs",
						children: /* @__PURE__ */ X("div", {
							className: "flex flex-wrap gap-1.5",
							children: _.inputs.map((e, t) => typeof e == "string" ? /* @__PURE__ */ X(Ar, { children: e }, `${t}-${e}`) : /* @__PURE__ */ X(Ar, {
								title: e.meta,
								children: e.title
							}, e.id))
						})
					}),
					!!_?.tools?.length && /* @__PURE__ */ X(wr, {
						label: "Tools in this run",
						children: /* @__PURE__ */ X("div", {
							className: "flex flex-wrap gap-1.5",
							children: _.tools.map((e, t) => /* @__PURE__ */ X(Ar, {
								tone: "info",
								children: e
							}, `${t}-${e}`))
						})
					}),
					!!_?.sources?.length && /* @__PURE__ */ X(wr, {
						label: "Sources used",
						children: /* @__PURE__ */ X("div", {
							className: "space-y-1.5",
							children: _.sources.map((e) => /* @__PURE__ */ X(Tr, {
								item: e,
								onSelect: a
							}, e.id))
						})
					}),
					_?.workItem && /* @__PURE__ */ X(wr, {
						label: "Work item",
						children: /* @__PURE__ */ X(Tr, {
							item: _.workItem,
							onSelect: a
						})
					}),
					h?.note && /* @__PURE__ */ X("p", {
						className: "text-xs leading-snug text-text-tertiary",
						children: h.note
					}),
					M && /* @__PURE__ */ X("p", {
						className: "text-sm text-text-secondary",
						children: m ? "Only the existence of this work is shared with you." : "No further detail is shared with you."
					})
				]
			}),
			(j || A.length > 0 || c && !m) && /* @__PURE__ */ Z("div", {
				className: "shrink-0 space-y-2 border-t border-border p-2",
				"data-testid": `${f}-footer`,
				children: [(j || A.length > 0) && /* @__PURE__ */ Z("div", {
					className: "grid gap-2",
					"data-testid": `${f}-actions`,
					children: [j && /* @__PURE__ */ X(n, {
						size: "sm",
						variant: "primary",
						fullWidth: !0,
						onClick: () => s(y),
						children: "Open presentation"
					}), A.map((e) => /* @__PURE__ */ X(n, {
						size: "sm",
						variant: "secondary",
						fullWidth: !0,
						onClick: () => {
							e.onSelect?.(), e.selection && a(e.selection);
						},
						children: e.label
					}, e.id))]
				}), c && !m && /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "secondary",
					fullWidth: !0,
					onClick: () => c(y),
					children: "Reference in chat"
				})]
			})
		]
	});
}
//#endregion
//#region src/components/forms/RangeSlider.tsx
function Mr({ value: e, min: n, max: r, step: i = 1, minDistance: a = i, labels: o, formatValue: s, onChange: c, className: l }) {
	let u = je(), d = Math.max(1, r - n), f = (e) => Math.max(n, Math.min(r, e)), p = f(e[0]), m = Math.max(p, f(e[1])), h = Math.min(a, r - n);
	return /* @__PURE__ */ Z("div", {
		className: t("relative h-7 min-w-0", l),
		children: [
			/* @__PURE__ */ X("div", { className: "absolute inset-x-0 top-3 h-1 rounded-full bg-surface-inset" }),
			/* @__PURE__ */ X("div", {
				className: "absolute top-3 h-1 rounded-full bg-primary/30",
				style: {
					left: `${(p - n) / d * 100}%`,
					right: `${(r - m) / d * 100}%`
				}
			}),
			[0, 1].map((e) => /* @__PURE__ */ X("input", {
				"data-ui-part": "",
				id: `${u}-${e}`,
				type: "range",
				min: n,
				max: r,
				step: i,
				value: e === 0 ? p : m,
				disabled: r <= n,
				"aria-label": o[e],
				"aria-valuemin": e === 0 ? n : Math.min(r, p + h),
				"aria-valuemax": e === 0 ? Math.max(n, m - h) : r,
				"aria-valuetext": s?.(e === 0 ? p : m),
				onChange: (t) => {
					let n = f(Number(t.target.value));
					c(e === 0 ? [Math.min(n, m - h), m] : [p, Math.max(n, p + h)]);
				},
				className: "pointer-events-none absolute inset-0 m-0 h-7 w-full appearance-none bg-transparent accent-primary focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-ew-resize [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-surface [&::-webkit-slider-thumb]:bg-primary [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:cursor-ew-resize [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-surface [&::-moz-range-thumb]:bg-primary"
			}, e))
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkTimeWindow.tsx
var Nr = 6e4, Pr = 60 * Nr, Fr = [
	[2 * Pr, 30 * Nr],
	[6 * Pr, Pr],
	[12 * Pr, 2 * Pr],
	[Infinity, 3 * Pr]
], Ir = 80, Lr = 44, Rr = {
	earliest: "No earlier work in this window",
	newest: "Already at the newest work",
	following: "Already following the newest work"
};
function zr(e) {
	return {
		previous: e.start <= e.boundsStart ? Rr.earliest : null,
		next: e.end >= e.liveEnd ? Rr.newest : null,
		follow: e.following ? Rr.following : null
	};
}
function Br(e, t) {
	return e ? {
		title: e,
		"aria-describedby": t
	} : {};
}
function Vr({ activity: e, timezone: r = "UTC" }) {
	let { bounds: i, window: a, onWindowChange: o } = e, s = Math.max(Nr, a.end - a.start), c = new Intl.DateTimeFormat(void 0, {
		timeZone: r,
		hour: "numeric",
		minute: "2-digit"
	}), l = (e) => c.format(e), d = new Intl.DateTimeFormat("en-GB", {
		timeZone: r,
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}), f = (e) => {
		let t = d.formatToParts(e), n = t.find((e) => e.type === "hour")?.value ?? "0", r = t.find((e) => e.type === "minute")?.value ?? "00";
		return `${Number(n)}:${r}`;
	}, m = e.now ?? (a.following ? a.end : Date.now()), h = e.temporalMode === "recent" || a.following ? Math.min(i.end, Math.max(i.start + Nr, m)) : i.end, g = Math.max(1, h - i.start), _ = (e) => Math.min(100, Math.max(0, (e - i.start) / g * 100)), v = (e, t, n = s) => {
		let r = Math.max(i.start + Math.min(n, g), Math.min(h, e));
		o({
			start: Math.max(i.start, r - n),
			end: r,
			following: t
		});
	}, y = [
		15,
		30,
		60
	].find((e) => s === e * Nr), b = a.start === i.start && a.end >= h, x = a.end >= h, S = zr({
		start: a.start,
		end: a.end,
		following: a.following,
		boundsStart: i.start,
		liveEnd: h
	}), C = je(), w = [Math.min(Math.max(a.start, i.start), h), Math.min(Math.max(a.end, i.start), h)], T = Fr.find(([e]) => g <= e)[1], E = _e(), D = E.width ?? 0, O = [];
	for (let e = Math.ceil(i.start / T) * T; e <= h; e += T) {
		let t = (e - i.start) / g;
		if (!(t >= .82)) {
			if (D > 0) {
				if ((1 - t) * D < Ir) continue;
				let n = O[O.length - 1];
				if (n !== void 0 && (e - n) / g * D < Lr) continue;
			}
			O.push(e);
		}
	}
	return /* @__PURE__ */ Z("div", {
		className: "shrink-0 border-b border-border bg-surface px-3 pb-3 pt-2",
		"aria-label": "Work time window",
		children: [
			/* @__PURE__ */ Z("div", {
				className: "flex flex-wrap items-center gap-1.5 text-xs text-text-secondary",
				children: [
					/* @__PURE__ */ Z("strong", {
						"aria-live": "polite",
						title: r,
						className: "tabular-nums font-semibold text-text-primary",
						children: [
							f(w[0]),
							" – ",
							x ? "Now" : f(w[1])
						]
					}),
					/* @__PURE__ */ X("span", { className: "flex-1" }),
					/* @__PURE__ */ X(p, {
						size: "sm",
						"aria-label": "Previous interval",
						disabled: !!S.previous,
						...Br(S.previous, `${C}-previous`),
						onClick: () => v(a.end - s, !1),
						children: "‹"
					}),
					/* @__PURE__ */ X(p, {
						size: "sm",
						"aria-label": "Next interval",
						disabled: !!S.next,
						...Br(S.next, `${C}-next`),
						onClick: () => v(a.end + s, !1),
						children: "›"
					}),
					/* @__PURE__ */ Z(n, {
						size: "sm",
						variant: "secondary",
						disabled: !!S.follow,
						...Br(S.follow, `${C}-follow`),
						onClick: () => v(h, !0),
						children: [/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: t("mr-1 inline-block h-1.5 w-1.5 rounded-full align-middle", a.following ? "bg-success" : "bg-border-emphasis")
						}), a.following ? "Following now" : "Back to now"]
					}),
					[
						"previous",
						"next",
						"follow"
					].map((e) => S[e] && /* @__PURE__ */ X(u, {
						id: `${C}-${e}`,
						className: "sr-only",
						"data-testid": `work-time-window-${e}-reason`,
						children: S[e]
					}, e)),
					/* @__PURE__ */ X(N, {
						"aria-label": "Interval duration",
						value: b ? "day" : y ? String(y) : "custom",
						size: "sm",
						className: "w-auto",
						options: [
							...!y && !b ? [{
								value: "custom",
								label: "Custom"
							}] : [],
							{
								value: "15",
								label: "15 min"
							},
							{
								value: "30",
								label: "30 min"
							},
							{
								value: "60",
								label: "1 hour"
							},
							{
								value: "day",
								label: "Full day"
							}
						],
						onChange: (e) => v(a.end, a.following, e.target.value === "day" ? g : Number(e.target.value) * Nr)
					})
				]
			}),
			/* @__PURE__ */ Z("div", {
				ref: E.ref,
				className: "relative mx-1 mt-2 h-4 text-[12px] text-text-tertiary",
				"aria-hidden": "true",
				"data-testid": "work-time-ruler",
				children: [O.map((e) => /* @__PURE__ */ X("span", {
					className: "absolute top-0 -translate-x-1/2 first:translate-x-0 tabular-nums",
					style: { left: `${_(e)}%` },
					children: f(e)
				}, e)), /* @__PURE__ */ Z("span", {
					className: "absolute right-0 top-0 font-semibold tabular-nums text-text-secondary",
					children: ["Now ", f(h)]
				})]
			}),
			/* @__PURE__ */ X("div", {
				className: "relative mx-1 h-3 border-b border-border",
				"aria-label": "Activity markers",
				children: e.events?.filter((e) => e.at >= i.start && e.at <= h && e.count > 0).map((e) => {
					let n = e.at >= w[0] && e.at <= w[1];
					return /* @__PURE__ */ X("button", {
						"data-ui-part": "",
						type: "button",
						"aria-label": `${e.count} ${e.count === 1 ? "event" : "events"} at ${l(e.at)}`,
						title: `${e.count} ${e.count === 1 ? "event" : "events"} at ${l(e.at)}`,
						className: t("absolute bottom-0.5 h-2 w-2 -translate-x-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-primary", n ? "bg-primary ring-2 ring-primary/20" : "bg-primary/40"),
						style: {
							left: `${_(e.at)}%`,
							opacity: Math.min(1, .45 + Math.log2(e.count + 1) / 5)
						},
						onClick: () => v(e.at, !1)
					}, e.at);
				})
			}),
			/* @__PURE__ */ X(Mr, {
				className: "mx-1",
				value: w,
				min: i.start,
				max: h,
				step: Nr,
				labels: ["Interval start", "Interval end"],
				formatValue: l,
				onChange: ([e, t]) => o({
					start: e,
					end: t,
					following: !1
				})
			}),
			!a.following && e.temporalMode === "recent" && /* @__PURE__ */ X("p", {
				className: "text-xs text-text-secondary",
				children: "Recent work · statuses reflect the latest available state"
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkActivityGraph.tsx
var Hr = 820, Ur = 720;
function Wr(e) {
	let { nodes: r, edges: i, selection: a, activity: o, onSelectionChange: s, onMaxEffortsChange: c } = e, l = J(null), d = J(null), f = J(null), [p, m] = Y(!1), [h, g] = Y(!0), [_, v] = Y(!1), [y, b] = Y(null), [x, S] = Y(e.maxEfforts ?? 2), C = c ? e.maxEfforts ?? 2 : x, w = (e) => {
		if (!c) {
			S(e);
			return;
		}
		c(e);
	}, T = a?.kind === "node" ? a.id : null, E = o.view.focusedEffortId ?? null, D = E ?? (T ? o.efforts.find((e) => e.nodeIds.includes(T))?.id ?? null : null), O = Pn(o.efforts, r, {
		max: C,
		keepEffortId: D
	}), k = O.length, A = E ? O.filter((e) => e.id === E) : O, j = o.efforts.length === 0 ? void 0 : A.map((e) => ({
		id: e.id,
		title: e.title,
		subtitle: e.subtitle,
		nodeIds: [.../* @__PURE__ */ new Set([...e.nodeIds, ...e.contextNodeIds ?? []])]
	}));
	j && T && r.some((e) => e.id === T) && !j.some((e) => e.nodeIds.includes(T)) && j.unshift({
		id: "__selected",
		title: "Selected",
		nodeIds: [T]
	});
	let M = j ? new Set(A.flatMap((e) => e.edgeIds)) : null;
	M && a?.kind === "edge" && M.add(a.id);
	let N = M ? i.filter((e) => M.has(e.id)) : i, P = (E ? 0 : o.efforts.length - k) > 0 ? /* @__PURE__ */ Z("div", {
		className: "flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 text-xs text-text-tertiary",
		"data-testid": "work-activity-list-more",
		children: [/* @__PURE__ */ Z("span", { children: [
			"Showing ",
			k,
			" of ",
			o.efforts.length,
			" activities · Newest work first"
		] }), /* @__PURE__ */ Z(n, {
			size: "sm",
			variant: "secondary",
			onClick: () => w(0),
			children: [
				"Show all ",
				o.efforts.length,
				" activities"
			]
		})]
	}) : void 0, F = (e) => Yt(e.status, o.details?.[e.id]?.pause), I = /* @__PURE__ */ X(we, {
		...e,
		edges: N,
		groups: j,
		footer: P,
		statusLabelOf: F
	}), L = a?.kind === "node" ? r.find((e) => e.id === a.id) : void 0, R = a?.kind === "edge" ? i.find((e) => e.id === a.id && r.some((t) => t.id === e.fromId) && r.some((t) => t.id === e.toId)) : void 0, ee = !!(L || R), { window: z, bounds: ne, onWindowChange: B, onEarlier: V } = o, H = o.detailsPlacement ?? "auto", U = H === "overlay" || H === "auto" && !h;
	K(() => {
		a && !ee && s(null);
	}, [
		a,
		ee,
		s
	]), K(() => {
		a && l.current?.contains(document.activeElement) && document.activeElement instanceof HTMLElement && !document.activeElement.closest("[data-testid=\"activity-inspector\"]") && (f.current = document.activeElement);
	}, [a]);
	let re = J(!1);
	K(() => {
		if (a) {
			re.current = !0;
			return;
		}
		if (!re.current) return;
		re.current = !1;
		let e = f.current;
		e && requestAnimationFrame(() => {
			let t = document.activeElement;
			e.isConnected && (!t || t === document.body) && e.focus({ preventScroll: !0 });
		});
	}, [a]), K(() => {
		let e = d.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(([e]) => g(e.contentRect.width >= Hr));
		return t.observe(e), () => t.disconnect();
	}, []), K(() => {
		let e = l.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(([e]) => v(e.contentRect.height < Ur));
		return t.observe(e), () => t.disconnect();
	}, []);
	let ie = () => {
		s(null), requestAnimationFrame(() => {
			f.current?.isConnected && f.current.focus();
		});
	}, ae = () => {
		if (V) {
			V();
			return;
		}
		let e = Math.max(6e4, z.end - z.start), t = Math.max(ne.start, z.start - e);
		B({
			start: t,
			end: t + e,
			following: !1
		});
	}, oe = ee, se = a ? `${a.kind}:${a.id}` : null, ce = oe && e.viewport.zoom < .4 && y !== se, le = ce || p && _, W = p && !le, ue = le || W, de = () => {
		if (!ue) {
			m(!0);
			return;
		}
		m(!1), ce && b(se);
	}, fe = pe().right, me = z.start <= ne.start ? Rr.earliest : null, he = `${je()}-earlier-reason`, ge = fe > 0 ? { paddingRight: fe } : void 0, _e = U ? "absolute inset-y-0 right-0 z-10 w-[min(340px,85%)] shadow-lg" : "w-[340px] max-w-[45%] shrink-0";
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		ref: l,
		"aria-label": "Shared work graph",
		className: t("flex h-full min-h-0 min-w-0 flex-col bg-surface", e.className),
		onKeyDown: (e) => {
			e.key === "Escape" && a && (e.stopPropagation(), ie());
		},
		children: [
			o.title && /* @__PURE__ */ X(rr, {
				title: o.title,
				subtitle: o.subtitle,
				expanded: o.expanded ?? o.mode === "full",
				onExpand: o.onExpand,
				onPopOut: o.onPopOut,
				onClose: o.onClose,
				effortCount: o.efforts.length,
				maxEfforts: C,
				onMaxEffortsChange: w,
				viewNote: o.viewNote,
				actions: o.headerActions || o.kindLegend ? /* @__PURE__ */ Z(Ne, { children: [o.headerActions, o.kindLegend && /* @__PURE__ */ X(ar, {
					nodes: r,
					edges: i
				})] }) : void 0
			}),
			e.state === "partial" && /* @__PURE__ */ X("p", {
				role: "status",
				className: "border-b border-warning-border bg-warning-bg px-3 py-1 text-xs text-warning-fg",
				children: "Some work sources are delayed or unavailable."
			}),
			/* @__PURE__ */ Z("div", {
				ref: d,
				className: "relative flex min-h-0 min-w-0 flex-1",
				children: [/* @__PURE__ */ Z("div", {
					className: "flex min-h-0 min-w-0 flex-1 flex-col",
					children: [
						/* @__PURE__ */ X("div", {
							style: ge,
							"data-testid": "work-activity-time-window-frame",
							children: /* @__PURE__ */ X(Vr, {
								activity: o,
								timezone: e.timezone
							})
						}),
						/* @__PURE__ */ Z("div", {
							className: "relative flex min-h-0 flex-1 flex-col overflow-hidden",
							"data-testid": "work-activity-region",
							"data-list": le ? "region" : void 0,
							children: [/* @__PURE__ */ X("div", {
								className: t("flex min-h-0 flex-1 flex-col", le && "invisible"),
								"aria-hidden": le || void 0,
								inert: le || void 0,
								children: /* @__PURE__ */ X(Qn, {
									...e,
									maxEfforts: C,
									onViewAsList: () => m(!0)
								})
							}), le && /* @__PURE__ */ X("div", {
								className: "absolute inset-0 overflow-auto bg-surface p-3",
								"data-testid": "work-activity-list-region",
								children: I
							})]
						}),
						/* @__PURE__ */ Z("div", {
							className: "@container flex h-9 shrink-0 items-center justify-between gap-2 border-t border-border px-4 text-[12px] text-text-tertiary",
							style: fe > 0 ? { paddingRight: fe + 16 } : void 0,
							"data-testid": "work-activity-footer",
							children: [o.view.focusedEffortId ? /* @__PURE__ */ X(n, {
								size: "sm",
								variant: "ghost",
								onClick: () => o.onViewChange({
									...o.view,
									focusedEffortId: null
								}),
								children: "← All activities"
							}) : /* @__PURE__ */ Z("span", { children: [k < o.efforts.length ? `Showing ${k} of ${o.efforts.length} parallel activities` : `${o.efforts.length} parallel activities`, " · Newest work first"] }), /* @__PURE__ */ Z("span", {
								className: "ml-auto flex items-center gap-3",
								children: [
									!le && /* @__PURE__ */ X($n, { live: o.window.following }),
									/* @__PURE__ */ X(n, {
										size: "sm",
										variant: "ghost",
										disabled: !!me,
										...Br(me, he),
										onClick: ae,
										children: "← Earlier work"
									}),
									me && /* @__PURE__ */ X(u, {
										id: he,
										className: "sr-only",
										"data-testid": "work-activity-earlier-reason",
										children: me
									})
								]
							})]
						})
					]
				}), H !== "none" && ee && (L && a?.kind === "node" ? /* @__PURE__ */ X(jr, {
					node: L,
					detail: o.details?.[L.id],
					selection: a,
					onSelectionChange: s,
					onClose: ie,
					onOpen: e.onOpen,
					onReference: e.onReference,
					className: _e
				}) : /* @__PURE__ */ X(te, {
					title: R?.label || "Relationship",
					onClose: ie,
					className: _e,
					"data-testid": "activity-inspector",
					children: /* @__PURE__ */ X(Te, { ...e })
				}))]
			}),
			/* @__PURE__ */ X("div", {
				className: "shrink-0 border-t border-border px-2 py-1",
				children: /* @__PURE__ */ X(n, {
					size: "sm",
					variant: "ghost",
					"aria-expanded": ue,
					onClick: de,
					"data-testid": "work-activity-list-toggle",
					children: ce ? "Show the graph" : ue ? "Hide accessible list" : "View as accessible list"
				})
			}),
			W && /* @__PURE__ */ X("div", {
				className: "max-h-60 min-h-0 shrink-0 overflow-auto border-t border-border p-3",
				"data-testid": "work-activity-list-below",
				children: I
			})
		]
	});
}
//#endregion
//#region src/components/graph/work/WorkGraph.tsx
var Gr = 328, Kr = 224, qr = {
	project: 0,
	terminal: 1,
	agent: 2,
	run: 3,
	document: 4,
	change: 5,
	task: 6,
	conversation: 7,
	meeting: 8,
	transcript: 9
};
function Jr(e) {
	return e.locked ? "Restricted work item" : e.title.trim() || "Untitled work item";
}
function Yr({ data: e }) {
	return /* @__PURE__ */ Z("div", {
		className: "w-[248px]",
		children: [
			/* @__PURE__ */ X(Q, {
				type: "target",
				position: $.Left,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ X(ln, {
				node: e.entity,
				selected: e.selected,
				onSelect: e.onSelect,
				onOpen: e.onOpen
			}),
			/* @__PURE__ */ X(Q, {
				type: "source",
				position: $.Right,
				isConnectable: !1,
				className: "opacity-0"
			})
		]
	});
}
function Xr({ id: t, sourceX: n, sourceY: r, targetX: i, targetY: a, sourcePosition: o, targetPosition: s, markerEnd: c, data: l }) {
	let u = e(), [d, f, p] = Ve({
		sourceX: n,
		sourceY: r,
		targetX: i,
		targetY: a,
		sourcePosition: o,
		targetPosition: s
	});
	if (!l) return null;
	let m = l.entity.status === "running" && !l.entity.endedAt;
	return /* @__PURE__ */ Z(Ne, { children: [
		/* @__PURE__ */ X(Fe, {
			id: t,
			path: d,
			markerEnd: c,
			interactionWidth: 24,
			className: l.selected ? "stroke-primary" : "stroke-border-emphasis"
		}),
		m && !u ? /* @__PURE__ */ X("circle", {
			r: "4",
			className: "fill-primary",
			"aria-hidden": "true",
			"data-testid": `work-edge-motion-${l.entity.id}`,
			children: /* @__PURE__ */ X("animateMotion", {
				dur: "2s",
				repeatCount: "indefinite",
				path: d
			})
		}) : null,
		/* @__PURE__ */ X("foreignObject", {
			x: f - 104,
			y: p - 40,
			width: "208",
			height: "80",
			className: "overflow-visible",
			children: /* @__PURE__ */ X("div", {
				className: "nodrag nopan w-52",
				"data-work-edge-label": l.entity.id,
				children: /* @__PURE__ */ X(dn, {
					edge: l.entity,
					selected: l.selected,
					reducedMotion: u,
					fromLabel: l.fromLabel,
					toLabel: l.toLabel,
					onSelect: l.onSelect
				})
			})
		})
	] });
}
var Zr = { work: Yr }, Qr = { work: Xr };
function $r(e, t) {
	let n = new Set(e.map((e) => e.id)), r = new Map(e.map((e) => [e.id, 0])), i = new Map(e.map((e) => [e.id, []]));
	for (let e of t) !n.has(e.fromId) || !n.has(e.toId) || e.fromId === e.toId || (i.get(e.fromId)?.push(e.toId), r.set(e.toId, (r.get(e.toId) ?? 0) + 1));
	let a = /* @__PURE__ */ new Map(), o = e.filter((e) => r.get(e.id) === 0).sort(ei).map((e) => e.id);
	for (let e of o) a.set(e, 0);
	for (let e = 0; e < o.length; e += 1) {
		let t = o[e], n = (a.get(t) ?? 0) + 1;
		for (let e of (i.get(t) ?? []).sort()) a.set(e, Math.max(a.get(e) ?? 0, n)), r.set(e, (r.get(e) ?? 1) - 1), r.get(e) === 0 && o.push(e);
	}
	for (let t of [...e].sort(ei)) a.has(t.id) || a.set(t.id, qr[t.kind] % 4);
	let s = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = a.get(t.id) ?? 0, n = s.get(e) ?? [];
		n.push(t), s.set(e, n);
	}
	let c = /* @__PURE__ */ new Map(), l = new Map(e.map((e) => [e.id, []]));
	for (let e of t) l.get(e.toId)?.push(e.fromId);
	let u = /* @__PURE__ */ new Map();
	for (let e of [...s.keys()].sort((e, t) => e - t)) {
		let t = s.get(e);
		t.sort((e, t) => {
			let n = (e) => {
				let t = (l.get(e) ?? []).map((e) => u.get(e)).filter((e) => e !== void 0);
				return t.length ? t.reduce((e, t) => e + t, 0) / t.length : Infinity;
			};
			return n(e.id) - n(t.id) || ei(e, t);
		}), t.forEach((t, n) => {
			u.set(t.id, n), c.set(t.id, {
				x: 48 + e * Gr,
				y: 48 + n * Kr
			});
		});
	}
	return c;
}
function ei(e, t) {
	return qr[e.kind] - qr[t.kind] || e.id.localeCompare(t.id);
}
function ti(e, t, n) {
	return e ? e.kind === "node" ? t.some((t) => t.id === e.id) : n.some((t) => t.id === e.id) : !1;
}
function ni({ state: e, errorMessage: t, onRetry: r }) {
	return e === "loading" ? /* @__PURE__ */ X("div", {
		role: "status",
		"data-testid": "work-graph-loading",
		className: "flex min-h-[22rem] items-center justify-center rounded-lg border border-border bg-surface text-sm text-text-secondary",
		children: "Loading shared work…"
	}) : e === "error" ? /* @__PURE__ */ X(F, {
		testId: "work-graph-error",
		icon: "!",
		title: "Shared work is unavailable",
		description: t || "The work graph could not be loaded.",
		action: r ? /* @__PURE__ */ X(n, {
			onClick: r,
			children: "Try again"
		}) : void 0
	}) : /* @__PURE__ */ X(F, {
		testId: "work-graph-empty",
		icon: "○",
		title: "No shared work",
		description: "There is no shared work available for this day."
	});
}
function ri({ nodes: e, edges: n, selection: r, viewport: i, day: a, timezone: o, sources: s = [], state: c = "ready", errorMessage: l, className: u, onSelectionChange: d, onViewportChange: f, onRetry: p, onOpen: m, onReference: h, onRequestCollaboration: g }) {
	let _ = q(() => new Set(e.map((e) => e.id)), [e]), v = q(() => n.filter((e) => _.has(e.fromId) && _.has(e.toId)), [n, _]), y = ti(r, e, v) ? r : null;
	K(() => {
		r && !y && d(null);
	}, [
		y,
		d,
		r
	]);
	let b = $r(e.map((e) => ({
		id: e.id,
		kind: e.kind
	})), v), x = new Map(e.map((e) => [e.id, e])), S = e.map((e) => ({
		id: e.id,
		type: "work",
		position: b.get(e.id) ?? {
			x: 0,
			y: 0
		},
		selected: y?.kind === "node" && y.id === e.id,
		draggable: !1,
		connectable: !1,
		data: {
			entity: e,
			selected: y?.kind === "node" && y.id === e.id,
			onSelect: (e) => d({
				kind: "node",
				id: e
			}),
			onOpen: m ? (e) => m({
				kind: "node",
				id: e
			}) : void 0
		}
	})), C = v.map((e) => ({
		id: e.id,
		type: "work",
		source: e.fromId,
		target: e.toId,
		selected: y?.kind === "edge" && y.id === e.id,
		focusable: !1,
		data: {
			entity: e,
			selected: y?.kind === "edge" && y.id === e.id,
			fromLabel: Jr(x.get(e.fromId)),
			toLabel: Jr(x.get(e.toId)),
			onSelect: (e) => d({
				kind: "edge",
				id: e
			})
		}
	}));
	if (c === "loading" || c === "error" || c === "empty" || e.length === 0) return /* @__PURE__ */ X("section", {
		"data-ui-part": "",
		"aria-label": "Shared work graph",
		className: t("min-w-0", u),
		children: /* @__PURE__ */ X(ni, {
			state: c === "ready" ? "empty" : c,
			errorMessage: l,
			onRetry: p
		})
	});
	let w = s.filter((e) => e.health !== "available");
	return /* @__PURE__ */ Z("section", {
		"data-ui-part": "",
		"aria-label": "Shared work graph",
		className: t("min-w-0 space-y-4", u),
		"data-state": c,
		children: [
			c === "partial" ? /* @__PURE__ */ Z("div", {
				role: "status",
				"data-testid": "work-graph-partial",
				className: "rounded-lg border border-warning-border bg-warning-bg px-3 py-2 text-sm text-warning-fg",
				children: [/* @__PURE__ */ X("p", {
					className: "font-medium",
					children: "Some work sources are unavailable or delayed."
				}), w.length > 0 ? /* @__PURE__ */ X("ul", {
					className: "mt-1 list-disc pl-5 text-xs",
					children: w.map((e) => /* @__PURE__ */ X("li", { children: e.message || `${e.source} is ${e.health}.` }, e.source))
				}) : null]
			}) : null,
			a ? /* @__PURE__ */ X(wn, {
				day: a,
				timezone: o || "UTC",
				nodes: e,
				edges: v,
				selection: y,
				onSelectionChange: d
			}) : null,
			/* @__PURE__ */ Z("div", {
				className: "grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]",
				"data-testid": "work-graph-layout",
				children: [/* @__PURE__ */ X("div", {
					className: "relative h-[clamp(22rem,55vh,42rem)] min-w-0 overflow-hidden rounded-lg border border-border bg-surface",
					"data-testid": "work-graph-canvas",
					children: /* @__PURE__ */ Z(ze, {
						nodes: S,
						edges: C,
						nodeTypes: Zr,
						edgeTypes: Qr,
						viewport: i,
						onViewportChange: f,
						onPaneClick: () => d(null),
						minZoom: .35,
						maxZoom: 2.5,
						nodesDraggable: !1,
						nodesConnectable: !1,
						elementsSelectable: !1,
						onlyRenderVisibleElements: !0,
						proOptions: { hideAttribution: !0 },
						children: [/* @__PURE__ */ X(Pe, {
							gap: 20,
							size: 1,
							color: "var(--color-border)"
						}), /* @__PURE__ */ X(Ie, { showInteractive: !1 })]
					})
				}), /* @__PURE__ */ X(Te, {
					nodes: e,
					edges: v,
					selection: y,
					onSelectionChange: d,
					onOpen: m,
					onReference: h,
					onRequestCollaboration: g
				})]
			}),
			/* @__PURE__ */ X(we, {
				nodes: e,
				edges: v,
				selection: y,
				onSelectionChange: d,
				onOpen: m,
				onReference: h,
				onRequestCollaboration: g
			})
		]
	});
}
function ii(e) {
	let t = e.activity && e.nodes.length > 0 && e.state !== "loading" && e.state !== "error" && e.state !== "empty" ? /* @__PURE__ */ X(Wr, {
		...e,
		activity: e.activity
	}) : /* @__PURE__ */ X(ri, { ...e });
	return e.kindLabels ? /* @__PURE__ */ X(Zt.Provider, {
		value: e.kindLabels,
		children: t
	}) : t;
}
var ai = 40, oi = 16 / 9, si = (e, t, n) => Math.min(n, Math.max(t, e));
function ci(e, t, n) {
	let r = Math.max(1, e), i = Math.max(1, t), a = Math.max(1, n), o = Math.sqrt(i * a / r), s = si(o * .7, 60, 240), c = -si(o * o / 70, 150, 1500);
	if (r > ai) {
		let e = i / a / oi;
		return {
			linkDistance: s,
			linkStiffness: .3,
			charge: c,
			collidePadding: 6,
			xStrength: si(.1 / e, .03, .2),
			yStrength: si(.1 * e, .03, .3),
			jitter: 50
		};
	}
	let l = .09, u = i / a;
	return {
		linkDistance: s,
		linkStiffness: .03,
		charge: c,
		collidePadding: 18,
		xStrength: si(l / u, .01, .3),
		yStrength: si(l * u, .01, .3),
		jitter: Math.min(s, 150)
	};
}
function li(e, t) {
	let n = (2166136261 ^ t) >>> 0;
	for (let t = 0; t < e.length; t++) n = Math.imul(n ^ e.charCodeAt(t), 16777619) >>> 0;
	return n ^= n >>> 16, n = Math.imul(n, 2246822507) >>> 0, n ^= n >>> 13, n = Math.imul(n, 3266489909) >>> 0, n ^= n >>> 16, (n >>> 0) / 4294967296;
}
var ui = (e) => 15 + e.influenceScore * 20;
function di({ people: e, relationships: t, departments: n, width: r, height: i, nodeRadiusOf: a = ui }) {
	let o = ci(e.length, r, i), s = fi(n.map((e) => e.name), r, i), c = e.map((e) => {
		let t = s.get(e.department) ?? {
			x: r / 2,
			y: i / 2
		};
		return {
			...e,
			x: t.x + (li(e.id, 0) - .5) * 2 * o.jitter,
			y: t.y + (li(e.id, 1) - .5) * 2 * o.jitter
		};
	}), l = new Set(e.map((e) => e.id)), u = t.filter((e) => l.has(e.source) && l.has(e.target)).map((e) => ({
		source: e.source,
		target: e.target,
		type: e.type,
		strength: e.strength
	}));
	return {
		sim: Xe(c).force("link", Je(u).id((e) => e.id).distance(o.linkDistance).strength((e) => e.strength * o.linkStiffness)).force("charge", Ye().strength(o.charge)).force("center", Ke(r / 2, i / 2)).force("collide", qe().radius((e) => a(e) + o.collidePadding).iterations(2)).force("x", Ze().x((e) => s.get(e.department)?.x ?? r / 2).strength(o.xStrength)).force("y", Qe().y((e) => s.get(e.department)?.y ?? i / 2).strength(o.yStrength)).alpha(1).alphaDecay(.02),
		simNodes: c,
		simLinks: u,
		params: o
	};
}
function fi(e, t, n) {
	let r = e.length, i = Math.max(1, t), a = Math.max(1, n), o = si(Math.round(Math.sqrt(i / a * r)), 1, Math.max(1, r)), s = Math.max(1, Math.ceil(r / o)), c = /* @__PURE__ */ new Map();
	return e.forEach((e, t) => {
		let n = Math.floor(t / o), l = n === s - 1 ? r - n * o : o, u = t % o;
		c.set(e, {
			x: (u + .5 + (o - l) / 2) * (i / o),
			y: (n + .5) * (a / s)
		});
	}), c;
}
function pi(e, t) {
	let n = [];
	for (let r of e) {
		let e = t.get(r.source), i = t.get(r.target);
		e && i && n.push({
			source: e,
			target: i,
			type: r.type,
			strength: r.strength
		});
	}
	return n;
}
function mi(e, t) {
	return Math.PI * (3 * (e + t) - Math.sqrt((3 * e + t) * (e + 3 * t)));
}
function hi(e, t, n, r) {
	let i = (n) => {
		let r = n * 2 * Math.PI / 720 - Math.PI / 2;
		return {
			x: Math.cos(r) * e,
			y: Math.sin(r) * t
		};
	}, a = [0];
	for (let e = 1; e <= 720; e++) {
		let t = i(e - 1), n = i(e);
		a.push(a[e - 1] + Math.hypot(n.x - t.x, n.y - t.y));
	}
	let o = a[720], s = [], c = 0;
	for (let e = 0; e < n; e++) {
		let t = (e + r) / n % 1 * o;
		for (; c < 720 && a[c + 1] < t;) c++;
		s.push(i(c));
	}
	return s;
}
function gi(e, t, n, r = {}) {
	let i = Math.max(0, e - 1), a = r.maxRadius ?? 30, o = Math.max(1, t / 2 - Math.max(a, 40)), s = Math.max(1, n / 2 - (a + 18)), c = si(o / s, .25, 6), l = Math.max(76, 2 * a + 18), u = Math.max(2 * a + 18 + 4, 76 / c), d = (e, t) => {
		let n = [];
		for (let r = 1; r <= e; r++) n.push(Math.max(1, Math.floor(mi(r * t * c, r * t) / l)));
		return n;
	}, f = (e) => e.reduce((e, t) => e + t, 0), p = (e) => {
		let t = f(e), n = e.map((e) => Math.min(e, Math.floor(i * e / t))), r = i - f(n);
		for (let t = e.length - 1; r > 0; t = (t - 1 + e.length) % e.length) n[t] < e[t] && (n[t]++, r--);
		return n;
	};
	if (i === 0) return {
		rings: 0,
		stepX: 0,
		stepY: 0,
		counts: [],
		fits: !0
	};
	let m = Math.max(u, 130);
	for (let e = 1; s / e >= u; e++) {
		let t = Math.min(m, s / e), n = d(e, t);
		if (f(n) >= i) return {
			rings: e,
			stepX: t * c,
			stepY: t,
			counts: p(n),
			fits: !0
		};
	}
	let h = null;
	for (let e = 1; e <= 12; e++) {
		let t = u, n = d(e, t);
		for (; f(n) < i;) t *= 1.03, n = d(e, t);
		(!h || e * t < h.rings * h.stepY) && (h = {
			rings: e,
			stepX: t * c,
			stepY: t,
			counts: p(n),
			fits: !1
		});
	}
	return h;
}
function _i(e, t, n, r) {
	if (e.length === 0) return [];
	let i = [...e].sort((e, t) => t.influenceScore - e.influenceScore), a = t / 2, o = n / 2, s = Math.max(...e.map(r)), { stepX: c, stepY: l, counts: u } = gi(e.length, t, n, { maxRadius: s }), d = [{
		...i[0],
		x: a,
		y: o
	}], f = 1;
	return u.forEach((e, t) => {
		let n = t + 1;
		hi(n * c, n * l, e, n % 2 ? 0 : .5).forEach((e) => {
			d.push({
				...i[f++],
				x: a + e.x,
				y: o + e.y
			});
		});
	}), d;
}
function vi({ people: e, relationships: t, departments: n, width: r, height: i, layout: a = "force", nodeRadiusOf: o }) {
	let [s, c] = Y([]), [l, u] = Y([]), [d, f] = Y(!1), [p, m] = Y(!1), h = J(null), g = J(o);
	return g.current = o, K(() => {
		if (!e.length || !r || !i) return;
		if (h.current?.stop(), h.current = null, a === "radial") {
			let n = _i(e, r, i, g.current ?? ui), a = new Map(n.map((e) => [e.id, e]));
			c(n), u(pi(t, a)), f(!0), m(!0);
			return;
		}
		f(!1), m(!1);
		let { sim: o, simNodes: s, simLinks: l } = di({
			people: e,
			relationships: t,
			departments: n,
			width: r,
			height: i,
			nodeRadiusOf: g.current
		});
		return o.on("tick", () => {
			o.alpha() < .05 && m(!0), c([...s]), u(l.map((e) => ({
				source: e.source,
				target: e.target,
				type: e.type,
				strength: e.strength
			})));
		}), o.on("end", () => {
			m(!0), f(!0);
		}), h.current = o, () => {
			o.stop();
		};
	}, [
		e,
		t,
		n,
		r,
		i,
		a
	]), {
		nodes: s,
		links: l,
		isDone: d,
		isSettled: p
	};
}
//#endregion
//#region src/components/graph/org/fitTransform.ts
var yi = .9, bi = .3, xi = {
	width: 172,
	height: 48
};
function Si(e, t, n) {
	if (e.right >= n.width || e.bottom >= n.height) return e;
	let r = Math.max(1, t.width - e.left - e.right), i = Math.max(1, t.height - e.top - e.bottom);
	return (n.height - e.bottom) / i <= (n.width - e.right) / r ? {
		...e,
		bottom: n.height
	} : {
		...e,
		right: n.width
	};
}
function Ci(e, t, n, r, i = 0, a = {}) {
	let o = Math.max(0, a.left ?? 0), s = Math.max(0, a.right ?? 0), c = Math.max(0, a.top ?? 0), l = Math.max(0, a.bottom ?? 0), u = Math.max(0, e.maxX - e.minX), d = Math.max(0, e.maxY - e.minY), f = Math.max(1, t.width - o - s - 2 * n), p = Math.max(1, t.height - c - l - 2 * n), m = [u > 0 ? f / u : Infinity, d > 0 ? p / d : Infinity], h = Math.max(i, Math.min(r, ...m)), g = (e.minX + e.maxX) / 2, _ = (e.minY + e.maxY) / 2;
	return {
		x: u * h > f + .5 ? o + n - e.minX * h : o + (t.width - o - s) / 2 - g * h,
		y: d * h > p + .5 ? c + n - e.minY * h : c + (t.height - c - l) / 2 - _ * h,
		scale: h
	};
}
function wi(e) {
	return Math.ceil(e.length * 6 + 10);
}
function Ti(e, t, n) {
	return e.map((e) => {
		let r = t(e.id), i = n?.has(e.id) ?? !1, a = i ? e.name : e.name.split(" ")[0] ?? "", o = Math.max(r, wi(a) / 2);
		return {
			id: e.id,
			minX: e.x - o,
			maxX: e.x + o,
			minY: e.y - r - (i ? 18 : 0),
			maxY: e.y + r + 18
		};
	});
}
function Ei(e) {
	if (e.length === 0) return null;
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
	for (let a of e) t = Math.min(t, a.minX), r = Math.max(r, a.maxX), n = Math.min(n, a.minY), i = Math.max(i, a.maxY);
	return {
		minX: t,
		minY: n,
		maxX: r,
		maxY: i
	};
}
function Di(e, t, n) {
	let { width: r, height: i } = e, a = [];
	return (t.left ?? 0) > 0 && a.push({
		left: 0,
		top: 0,
		right: t.left,
		bottom: i
	}), (t.right ?? 0) > 0 && a.push({
		left: r - t.right,
		top: 0,
		right: r,
		bottom: i
	}), (t.top ?? 0) > 0 && a.push({
		left: 0,
		top: 0,
		right: r,
		bottom: t.top
	}), (t.bottom ?? 0) > 0 && a.push({
		left: 0,
		top: i - t.bottom,
		right: r,
		bottom: i
	}), n && a.push({
		left: r - n.width,
		top: i - n.height,
		right: r,
		bottom: i
	}), a;
}
function Oi(e, t) {
	return {
		left: e.minX * t.scale + t.x,
		right: e.maxX * t.scale + t.x,
		top: e.minY * t.scale + t.y,
		bottom: e.maxY * t.scale + t.y
	};
}
function ki(e, t) {
	return e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top;
}
function Ai(e, t, n, r) {
	let i = {
		left: 0,
		top: 0,
		right: r.width,
		bottom: r.height
	};
	return e.filter((e) => {
		let r = Oi(e, t);
		return ki(r, i) && n.some((e) => ki(r, e));
	});
}
function ji(e, t, n, r, i) {
	if (n.length === 0 || t.length === 0) return e;
	let a = i.keep ?? [], o = (e) => a.every((t) => {
		let n = Oi(t, e);
		return n.left >= 0 && n.top >= 0 && n.right <= r.width && n.bottom <= r.height;
	}), s = (e) => Ai(t, e, n, r).length, c = s(e);
	if (c === 0 && o(e) || !i.axes.x && !i.axes.y) return e;
	o(e) || (c = Infinity);
	let l = Math.max(1, i.step ?? 4), u = 0, d = 0;
	for (let n of t) u = Math.max(u, (n.maxX - n.minX) * e.scale), d = Math.max(d, (n.maxY - n.minY) * e.scale);
	let f = 0, p = 0;
	for (let e of n) {
		let t = e.right - e.left, n = e.bottom - e.top;
		t < r.width && (f = Math.max(f, t)), n < r.height && (p = Math.max(p, n));
	}
	let m = i.axes.x ? f + u : 0, h = i.axes.y ? p + d : 0, g = (e) => {
		let t = [0];
		for (let n = l; n <= e; n += l) t.push(-n, n);
		return t;
	}, _ = [];
	for (let e of g(m)) for (let t of g(h)) (e || t) && _.push([e, t]);
	_.sort((e, t) => Math.hypot(e[0], e[1]) - Math.hypot(t[0], t[1]));
	let v = e;
	for (let [t, n] of _) {
		let r = {
			x: e.x + t,
			y: e.y + n,
			scale: e.scale
		};
		if (!o(r)) continue;
		let i = s(r);
		if (i === 0) return r;
		i < c && (c = i, v = r);
	}
	return v;
}
function Mi(e) {
	let t = e.padding ?? 32, n = e.maxZoom ?? 1.25, r = Math.max(bi, e.floor ?? .9), i = Ti(e.nodes, e.radiusOf, e.focus), a = Ei(i);
	if (!a) return null;
	let o = e.mode === "all" || e.layout === "radial" && e.focus.size === 0, s = Ci(a, e.size, t, n, o ? bi : r, e.inset), c = Math.max(0, e.inset.left ?? 0), l = Math.max(0, e.inset.right ?? 0), u = Math.max(0, e.inset.top ?? 0), d = Math.max(0, e.inset.bottom ?? 0), f = Math.max(1, e.size.width - c - l - 2 * t), p = Math.max(1, e.size.height - u - d - 2 * t), m = (a.maxX - a.minX) * s.scale > f + .5, h = (a.maxY - a.minY) * s.scale > p + .5;
	if (!m && !h) return s;
	let g = i.filter((t) => e.focus.has(t.id)), _ = Ei(g);
	if (!o && _) {
		let n = s.scale;
		if (m) {
			let r = c + t - a.minX * n, i = e.size.width - l - t - a.maxX * n, o = c + (e.size.width - c - l) / 2 - (_.minX + _.maxX) / 2 * n;
			s = {
				...s,
				x: Math.min(r, Math.max(i, o))
			};
		}
		if (h) {
			let r = u + t - a.minY * n, i = e.size.height - d - t - a.maxY * n, o = u + (e.size.height - u - d) / 2 - (_.minY + _.maxY) / 2 * n;
			s = {
				...s,
				y: Math.min(r, Math.max(i, o))
			};
		}
	}
	return ji(s, i, e.overlays, e.size, {
		axes: {
			x: m,
			y: h
		},
		keep: g
	});
}
//#endregion
//#region src/components/graph/recordGraphLayout.ts
var Ni = 140, Pi = 104, Fi = .8, Ii = 1, Li = .7, Ri = .02, zi = .6, Bi = .4, Vi = 24, Hi = 56;
function Ui(e, t) {
	return {
		width: Math.max(1, e - 48) / Li * .98,
		height: Math.max(1, t - Vi - Hi) / Li * .98
	};
}
var Wi = {
	width: 1160,
	height: 420
}, Gi = {
	person: 0,
	initiative: 1,
	work: 2,
	decision: 2,
	knowledge: 2,
	recording: 2,
	asset: 2,
	run: 2,
	proposal: 2
}, Ki = (e, t, n) => Math.min(n, Math.max(t, e));
function qi(e, t) {
	return Math.max(1, e) / Math.max(1, t) * (104 / 140);
}
function Ji(e, t = Wi.width, n = Wi.height) {
	let r = Math.max(1, e), i = Math.max(1, t) / Fi, a = Math.max(1, n) / Fi, o = Math.sqrt(i * a / r), s = qi(t, n), c = Ki((r * 172 * 128 / (i * a) - .35) / .35, 0, 1), l = .2 + .1 * c, u = s ** +(1 + c);
	return {
		linkDistance: Ki(o * .75, 130, 240),
		charge: -Ki(o * o / 60, 300, 1200),
		collide: 90,
		xStrength: Ki(l / u, .005, 1),
		yStrength: Ki(l * u, .005, 1)
	};
}
function Yi(e, t, n) {
	let r = new Set(e), i = new Set((n ?? []).filter((e) => r.has(e)));
	if (!i.size) return [];
	let a = new Set(i);
	return t.forEach((e) => {
		!r.has(e.source) || !r.has(e.target) || (i.has(e.source) && a.add(e.target), i.has(e.target) && a.add(e.source));
	}), e.filter((e) => a.has(e));
}
var Xi = [
	{
		value: "person",
		label: "People"
	},
	{
		value: "initiative",
		label: "Initiatives"
	},
	{
		value: "work",
		label: "Work"
	},
	{
		value: "decision",
		label: "Decisions"
	},
	{
		value: "knowledge",
		label: "Knowledge"
	},
	{
		value: "recording",
		label: "Recordings"
	},
	{
		value: "asset",
		label: "Agent library"
	},
	{
		value: "run",
		label: "Runs"
	},
	{
		value: "proposal",
		label: "Runbook proposals"
	}
];
function Zi(e) {
	return `${e.type}:${e.id}`;
}
function Qi(e, t, n) {
	let r = [...new Map(e.filter((e) => n === "all" || e.type === n).map((e) => [Zi(e), e])).values()], i = new Set(r.map(Zi));
	return {
		records: r,
		edges: [...new Map(t.filter((e) => i.has(e.source) && i.has(e.target)).map((e) => [e.id, e])).values()]
	};
}
var $i = 124;
function ea(e, t) {
	let n = new Map(e.map((e) => [e, []]));
	t.forEach((e) => {
		e.source !== e.target && n.get(e.source).push(e.target);
	});
	let r = /* @__PURE__ */ new Map(), i = new Map(e.map((e) => [e, []])), a = [], o = (e) => {
		if (r.has(e)) return;
		let t = [{
			id: e,
			next: 0
		}];
		for (r.set(e, 1); t.length;) {
			let e = t[t.length - 1], o = n.get(e.id);
			if (e.next < o.length) {
				let n = o[e.next++], a = r.get(n);
				if (a === 1) continue;
				i.get(e.id).push(n), a || (r.set(n, 1), t.push({
					id: n,
					next: 0
				}));
			} else r.set(e.id, 2), a.push(e.id), t.pop();
		}
	}, s = new Set(t.map((e) => e.target));
	e.filter((e) => !s.has(e)).forEach(o), e.forEach(o);
	let c = new Map(e.map((e) => [e, 0]));
	for (let e = a.length - 1; e >= 0; e--) {
		let t = a[e];
		i.get(t).forEach((e) => c.set(e, Math.max(c.get(e), c.get(t) + 1)));
	}
	return c;
}
function ta(e, t, n, r, i) {
	let a = ea(t, n);
	if (Math.max(...a.values()) === 0) {
		let n = new Map(e.map((e) => [Zi(e), e.type])), r = [...new Set(t.map((e) => Gi[n.get(e)]))].sort((e, t) => e - t);
		a = new Map(t.map((e) => [e, r.indexOf(Gi[n.get(e)])]));
	}
	let o = Ui(r, i), s = Ki(Math.floor((o.height - 104) / 116) + 1, 3, 12), c = Ki((o.height - 104) / Math.max(1, s - 1), 116, $i), l = /* @__PURE__ */ new Map();
	t.forEach((e) => {
		let t = a.get(e);
		l.set(t, [...l.get(t) ?? [], e]);
	});
	let u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	n.forEach((e) => d.set(e.target, [...d.get(e.target) ?? [], e.source]));
	let f = [...l.keys()].sort((e, t) => e - t), p = (e) => Math.ceil(l.get(e).length / s), m = f.reduce((e, t) => e + p(t), 0), h = m - f.length, g = f.length - 1, _ = h * 36 + g * 132, v = m * 140 + _ > Math.max(1, r - 48) ? o.width : Math.max(1, r - 48), y = _ > 0 ? Ki((v - m * 140) / _, 0, 2) : 1, b = Math.max(16, 36 * y), x = Math.max(48, 132 * y), S = /* @__PURE__ */ new Map(), C = 0;
	f.forEach((e) => {
		let t = l.get(e), n = (e) => {
			let t = (d.get(e) ?? []).filter((e) => u.has(e));
			return t.length ? t.reduce((e, t) => e + u.get(t), 0) / t.length : Infinity;
		}, r = e === 0 ? t : [...t].sort((e, t) => n(e) - n(t));
		r.forEach((e, t) => u.set(e, t));
		let i = p(e), a = Math.ceil(r.length / i);
		r.forEach((e, t) => {
			let n = Math.floor(t / a), i = t % a, o = Math.min(a, r.length - n * a);
			S.set(e, {
				x: C + n * (140 + b),
				y: (i - (o - 1) / 2) * c
			});
		}), C += i * 140 + (i - 1) * b + x;
	});
	let w = C - x;
	return S.forEach((e) => {
		e.x -= w / 2;
	}), S;
}
function na(e, t) {
	return Math.PI * (3 * (e + t) - Math.sqrt((3 * e + t) * (e + 3 * t)));
}
function ra(e, t, n, r) {
	let i = (n) => {
		let r = n * 2 * Math.PI / 720 - Math.PI / 2;
		return {
			x: Math.cos(r) * e,
			y: Math.sin(r) * t
		};
	}, a = [0];
	for (let e = 1; e <= 720; e++) {
		let t = i(e - 1), n = i(e);
		a.push(a[e - 1] + Math.hypot(n.x - t.x, n.y - t.y));
	}
	let o = a[720], s = [], c = 0;
	for (let e = 0; e < n; e++) {
		let t = (e + r) / n * o;
		for (; c < 720 && a[c + 1] < t;) c++;
		s.push(i(c));
	}
	return s;
}
var ia = 170;
function aa(e, t, n, r = ca) {
	let i = Math.max(0, e - 1);
	if (!i) return [{
		rings: 0,
		stepX: 0,
		stepY: 0,
		counts: [],
		fits: !0
	}];
	let a = Ui(t, n), o = Math.max(70, (a.width - 140) / 2), s = Math.max(52, (a.height - 104) / 2), c = Ki(t / n, 1, 2.4), l = Math.max(ia, 128 * c), u = (e, t, n) => Array.from({ length: e }, (e, r) => Math.max(1, Math.floor(na((r + 1) * t, (r + 1) * n) / ia))), d = (e) => e.reduce((e, t) => e + t, 0), f = (e) => {
		let t = d(e), n = e.map((e) => Math.min(e, Math.floor(i * e / t))), r = i - d(n);
		for (let t = e.length - 1; r > 0; t = (t - 1 + e.length) % e.length) n[t] < e[t] && (n[t]++, r--);
		return n;
	}, p = [];
	for (let e of [!1, !0]) for (let t = 1; t <= 6 && o / t >= ia / 2; t++) {
		let n = Math.min(128, s / t), r = e ? o / t : Math.min(l, o / t), a = u(t, r, n);
		d(a) >= i && p.push({
			rings: t,
			stepX: r,
			stepY: n,
			counts: f(a),
			fits: !0
		});
	}
	p.push(...da(i, t, n, r, u, f));
	let m = 1;
	for (; d(u(m, l, 128)) < i;) m++;
	return p.push({
		rings: m,
		stepX: l,
		stepY: 128,
		counts: f(u(m, l, 128)),
		fits: !1
	}), p;
}
var oa = 150, sa = 110, ca = [
	"People",
	"Initiatives",
	"Work",
	"Decisions",
	"Knowledge"
], la = .01, ua = 12;
function da(e, t, n, r, i, a) {
	let o = Ta({
		width: t,
		height: n
	}, {
		legend: r.length ? wa(r, t) : null,
		controls: va
	}), s = (e) => e > 0 ? Math.max(Vi, e + ya) : Vi, c = Math.max(1, t - s(o.left) - s(o.right)), l = Math.max(1, n - s(o.top) - s(o.bottom)), u = (e) => e.reduce((e, t) => e + t, 0), d = [];
	for (let t = Li; t >= .099999999; t -= la) {
		let n = (c / t - 140) / 2, r = (l / t - 104) / 2;
		if (!(n <= 0 || r <= 0) && !((2 * n / oa + 1) * (2 * r / sa + 1) < e + 1)) for (let t = 1; t <= ua && n / t >= ia / 2; t++) {
			let o = n / t, s = r / t, c = i(t, o, s);
			if (!(u(c) < e)) {
				d.push({
					rings: t,
					stepX: o,
					stepY: s,
					counts: a(c),
					fits: !1,
					shaped: !0
				});
				break;
			}
		}
	}
	return d;
}
function fa(e, t, n, r) {
	let i = pa(aa(e.length, t, n, r));
	return i ? new Map(e.map((e, t) => [e, i.points[t]])) : /* @__PURE__ */ new Map();
}
function pa(e) {
	for (let t = 0; t < e.length; t++) {
		if (!e[t].shaped) {
			let n = ma(e[t]);
			if (n) return {
				plan: e[t],
				points: n
			};
			continue;
		}
		let n = t;
		for (; n < e.length && e[n].shaped;) n++;
		let r = ma(e[n - 1]);
		if (r) {
			let i = t, a = n - 1, o = {
				plan: e[a],
				points: r
			};
			for (; i < a;) {
				let t = Math.floor((i + a) / 2), n = ma(e[t]);
				n ? (o = {
					plan: e[t],
					points: n
				}, a = t) : i = t + 1;
			}
			return o;
		}
		t = n - 1;
	}
	return null;
}
function ma(e) {
	let t = [{
		x: 0,
		y: 0
	}];
	if (e.counts.forEach((n, r) => {
		let i = r + 1;
		t.push(...ra(i * e.stepX, i * e.stepY, n, i % 2 ? .25 : .75));
	}), (e.fits || e.shaped) && e.rings > 0) {
		let n = e.rings * e.stepX, r = e.rings * e.stepY, i = oa, a = sa, o = [t[0]], s = (e, t) => o.every((n) => Math.abs(n.x - e) >= i || Math.abs(n.y - t) >= a), c = Math.max(4, Math.sqrt(4 * n * r / 2e4));
		for (let e = 1; e < t.length; e++) {
			let l = t[e], u = s(l.x, l.y) ? l : null, d = 0;
			if (!u) for (let e = -r; e <= r + .01; e += c) for (let t = -n; t <= n + .01; t += c) {
				let n = ((t - l.x) / i) ** 2 + ((e - l.y) / a) ** 2;
				u && n >= d || s(t, e) && (u = {
					x: t,
					y: e
				}, d = n);
			}
			if (!u) return null;
			t[e] = u, o.push(u);
		}
	}
	return t;
}
function ha(e, t, n, r = {}) {
	let i = r.width && r.width > 0 ? r.width : Wi.width, a = r.height && r.height > 0 ? r.height : Wi.height, o = e.map(Zi);
	if (!o.length) return /* @__PURE__ */ new Map();
	let s = new Map(o.map((e) => [e, 0])), c = t.filter((e) => s.has(e.source) && s.has(e.target));
	c.forEach((e) => {
		s.set(e.source, s.get(e.source) + 1), s.set(e.target, s.get(e.target) + 1);
	});
	let l = [...o].sort((e, t) => s.get(t) - s.get(e) || e.localeCompare(t)), u = /* @__PURE__ */ new Map();
	if (n === "radial") return fa(l, i, a, Xi.filter((t) => e.some((e) => e.type === t.value)).map((e) => e.label));
	if (n === "hierarchy") return ta(e, l, c, i, a);
	let d = Ji(o.length, i, a), f = d.linkDistance, p = qi(i, a), m = l.map((e, t) => {
		let n = f * Math.sqrt((t + .5) / l.length) * 1.5;
		return {
			id: e,
			x: Math.cos(t * 2.4) * n * p,
			y: Math.sin(t * 2.4) * n / p
		};
	}), h = Xe(m).force("link", Je(c.map((e) => ({
		source: e.source,
		target: e.target
	}))).id((e) => e.id).distance(d.linkDistance).strength(.1)).force("charge", Ye().strength(d.charge)).force("collide", qe(d.collide).iterations(3)).force("x", Ze(0).strength(d.xStrength)).force("y", Qe(0).strength(d.yStrength)).force("center", Ke(0, 0)).stop();
	h.tick(300), h.force("link", null).force("charge", null).force("x", null).force("y", null).force("center", null), h.tick(80);
	let g = m.map((e) => e.y * .7428571428571429), _ = Math.max(...g) - Math.min(...g) + 104, v = (Ui(i, a).height - 104) / (_ - 104), y = 1;
	if (v < 1 && v >= .85) {
		let e = (e) => {
			let t = 0;
			for (let n = 0; n < m.length; n++) for (let r = n + 1; r < m.length; r++) Math.abs(m[n].x - m[r].x) < 140 && Math.abs(g[n] - g[r]) * e < 104 && t++;
			return t;
		};
		e(v) <= e(1) && (y = v);
	}
	return m.forEach((e, t) => u.set(e.id, {
		x: e.x,
		y: g[t] * y
	})), u;
}
var ga = .25, _a = .1, va = {
	width: 212,
	height: 48
}, ya = 8, ba = 16, xa = 260, Sa = .4, Ca = .6;
function wa(e, t) {
	if (!e.length) return {
		width: 0,
		height: 0
	};
	let n = 22 + e.map((e) => 14 + Math.ceil(e.length * 5.6)).reduce((e, t) => e + t, 0) + 12 * (e.length - 1), r = Math.max(120, t - 288), i = Math.max(1, Math.ceil(n / r));
	return {
		width: Math.min(n, r) + 12,
		height: 14 + i * 16 + (i - 1) * 4 + 12
	};
}
function Ta(e, t) {
	let n = {
		left: 0,
		right: 0,
		top: 0,
		bottom: 0
	}, { legend: r, controls: i } = t;
	if (r && r.width > 0 && i && i.width > 0) {
		let t = e.height - 48, a = r.height + i.height + 16;
		if (t < xa && a > Sa * t) return r.width + i.width + 16 <= Ca * e.width ? {
			...n,
			left: r.width,
			right: i.width
		} : {
			...n,
			bottom: Math.max(r.height, i.height)
		};
	}
	if (t.controls && t.controls.width > 0 && (n = Si(n, e, t.controls)), t.legend && t.legend.width > 0) {
		let r = Si({
			...n,
			left: n.right,
			right: n.left
		}, e, t.legend);
		n = {
			...r,
			left: r.right,
			right: r.left
		};
	}
	return n;
}
function Ea(e, t) {
	let n = [], { legend: r, controls: i } = t ?? {};
	return r && r.width > 0 && r.height > 0 && n.push({
		left: 0,
		top: e.height - r.height,
		right: r.width,
		bottom: e.height
	}), i && i.width > 0 && i.height > 0 && n.push({
		left: e.width - i.width,
		top: e.height - i.height,
		right: e.width,
		bottom: e.height
	}), n;
}
var Da = {
	x0: 0,
	y0: 0,
	x1: 140,
	y1: 104
}, Oa = {
	x0: 40,
	y0: -2,
	x1: 100,
	y1: 58
};
function ka(e, t, n = Da) {
	let r = null;
	for (let i of t) {
		let t = e.get(i);
		if (!t) continue;
		let a = t.x + n.x0, o = t.y + n.y0, s = t.x + n.x1, c = t.y + n.y1;
		r = r ? {
			x0: Math.min(r.x0, a),
			y0: Math.min(r.y0, o),
			x1: Math.max(r.x1, s),
			y1: Math.max(r.y1, c)
		} : {
			x0: a,
			y0: o,
			x1: s,
			y1: c
		};
	}
	return r;
}
function Aa(e, t, n) {
	let { minZoom: r = Fi, maxZoom: i = 1, inset: a = {}, readableZoom: o = Li, neighbourhoodZoom: s = zi, focusMinZoom: c = Bi } = n, l = Math.max(ba, n.padding ?? 24), u = ka(e, e.keys());
	if (!u || t.width <= 0 || t.height <= 0) return null;
	let d = (e) => e && e > 0 ? Math.max(l, e + ya) : l, f = {
		x0: d(a.left),
		x1: t.width - d(a.right),
		y0: d(a.top),
		y1: t.height - d(a.bottom)
	}, p = Math.max(1, f.x1 - f.x0), m = Math.max(1, f.y1 - f.y0), h = (e) => Math.min(p / (e.x1 - e.x0), m / (e.y1 - e.y0)), g = (e) => ({
		x: (f.x0 + f.x1) / 2 - (u.x0 + u.x1) / 2 * e,
		y: (f.y0 + f.y1) / 2 - (u.y0 + u.y1) / 2 * e,
		zoom: e
	}), _ = o - Ri;
	if (n.mode === "auto" && h(u) >= _ - 1e-9) return g(Math.min(h(u), i));
	if (n.mode === "auto" && !ka(e, n.focusKeys ?? [])) {
		let i = Math.min(r, n.fitAllMinZoom ?? .25);
		return Aa(e, t, {
			...n,
			mode: "all",
			minZoom: i
		});
	}
	if (n.mode === "all" && h(u) < r && r <= .25 && t.height - 2 * l < 300 && !ka(e, n.focusKeys ?? [])) return g(Math.max(_a, Math.min(h(u), i)));
	if (n.mode === "all" && h(u) >= r) return g(Math.min(h(u), i));
	let v = ka(e, n.focusKeys ?? []), y = v ? ka(e, n.focusKeys ?? [], Oa) : null, b = v && y ? {
		x0: Math.min(v.x0, y.x0),
		y0: Math.min(v.y0, y.y0),
		x1: Math.max(v.x1, y.x1),
		y1: Math.max(v.y1, y.y1)
	} : null, x = v ? ka(e, n.fitKeys?.length ? n.fitKeys : n.focusKeys ?? []) : null, S = (e, n) => {
		let r = (t, r, i, a, o) => {
			for (let o of n) if ((o[r] - o[t]) * e <= a - i + .5) return (i + a) / 2 - (o[t] + o[r]) / 2 * e;
			if (v && y && b) {
				let n = (i + a) / 2 - (v[t] + v[r]) / 2 * e, s = [ba, o - ba], c = [
					[
						b,
						i,
						a
					],
					[b, ...s],
					[
						y,
						i,
						a
					],
					[y, ...s]
				];
				for (let [i, a, o] of c) {
					let s = a - i[t] * e, c = o - i[r] * e;
					if (s <= c + .5) return Ki(n, s, Math.max(s, c));
				}
				return ba - y[t] * e;
			}
			return i - n[n.length - 1][t] * e;
		};
		return {
			x: r("x0", "x1", f.x0, f.x1, t.width),
			y: r("y0", "y1", f.y0, f.y1, t.height),
			zoom: e
		};
	};
	if (n.mode !== "all" && v && b && x) {
		let e = h(x), t = n.mode === "auto" ? Math.min(s, r) : r, a = n.mode === "auto" && e < _ && h(u) >= e - 1e-9, o = Math.min(p / (b.x1 - b.x0), m / (b.y1 - b.y0)), l = Math.min(r, Math.max(c, o)), d = n.mode === "auto" && e < _ ? w() : null, f = n.mode === "auto" && e < _ && (l >= _ - 1e-9 || d !== null);
		return e >= t && !a && !f ? T(S(Math.min(e, i), [x])) : d || T(S(l, [
			u,
			x,
			v
		]));
	}
	let C = S(Ki(h(u), r, i), v ? [u, v] : [u]);
	return v ? T(C) : C;
	function w() {
		if (!b || !v) return null;
		let a = Ea(t, n.overlays), o = ba, s = Math.max(1, t.width - 32 - 1), c = Math.max(1, t.height - 32 - 1), l = Math.min(r, i, s / (b.x1 - b.x0), c / (b.y1 - b.y0));
		if (l < _ - 1e-9) return null;
		let u = (n.focusKeys ?? []).flatMap((t) => {
			let n = ka(e, [t]), r = ka(e, [t], Oa);
			return n ? [{
				x0: Math.min(n.x0, r?.x0 ?? n.x0),
				y0: Math.min(n.y0, r?.y0 ?? n.y0),
				x1: Math.max(n.x1, r?.x1 ?? n.x1),
				y1: Math.max(n.y1, r?.y1 ?? n.y1)
			}] : [];
		});
		if (u.length === 0) return null;
		let d = (e, n, r) => u.every((i) => {
			let s = {
				left: i.x0 * e + n,
				top: i.y0 * e + r,
				right: i.x1 * e + n,
				bottom: i.y1 * e + r
			};
			return s.left < 15.5 || s.top < 15.5 || s.right > t.width - o + .5 || s.bottom > t.height - o + .5 ? !1 : !a.some((e) => s.left < e.right && s.right > e.left && s.top < e.bottom && s.bottom > e.top);
		});
		for (let e = l; e >= _ - 1e-9; e -= .01) {
			let n = o - b.x0 * e, r = t.width - o - b.x1 * e, i = o - b.y0 * e, a = t.height - o - b.y1 * e;
			if (n > r + .5 || i > a + .5) continue;
			let s = Ki((t.width - (b.x0 + b.x1) * e) / 2, n, Math.max(n, r)), c = Ki((t.height - (b.y0 + b.y1) * e) / 2, i, Math.max(i, a)), l = Math.ceil(Math.max(r - n, a - i) / 8);
			for (let t = 0; t <= l; t++) for (let o = -t; o <= t; o++) for (let l = -t; l <= t; l++) {
				if (Math.max(Math.abs(l), Math.abs(o)) !== t) continue;
				let u = Ki(s + l * 8, n, Math.max(n, r)), f = Ki(c + o * 8, i, Math.max(i, a));
				if (d(e, u, f)) return {
					x: u,
					y: f,
					zoom: e
				};
			}
		}
		return null;
	}
	function T(r) {
		if (!b || t.height - 2 * l < 300) return r;
		let i = Ea(t, n.overlays);
		if (!i.length) return r;
		let a = [];
		for (let t of e.values()) a.push({
			minX: t.x,
			minY: t.y,
			maxX: t.x + 140,
			maxY: t.y + 104
		});
		let o = [{
			minX: b.x0,
			minY: b.y0,
			maxX: b.x1,
			maxY: b.y1
		}], s = r.zoom, c = {
			x: u.x0 * s + r.x < f.x0 - .5 || u.x1 * s + r.x > f.x1 + .5,
			y: u.y0 * s + r.y < f.y0 - .5 || u.y1 * s + r.y > f.y1 + .5
		}, d = ji({
			x: r.x,
			y: r.y,
			scale: s
		}, a, i, t, {
			axes: c,
			keep: o
		});
		return {
			x: d.x,
			y: d.y,
			zoom: s
		};
	}
}
//#endregion
//#region src/components/graph/RecordGraph.tsx
var ja = "No recorded connections — search, or select related records", Ma = {
	person: "Person",
	initiative: "Initiative",
	work: "Work",
	decision: "Decision",
	knowledge: "Knowledge",
	recording: "Recording",
	asset: "Agent library",
	run: "Run",
	proposal: "Runbook proposal"
}, Na = {
	person: {
		bg: "var(--color-primary-bg)",
		fg: "var(--color-primary-fg)",
		swatch: "var(--color-primary)"
	},
	initiative: {
		bg: "var(--color-accent-bg)",
		fg: "var(--color-accent-fg)",
		swatch: "var(--color-accent)"
	},
	work: {
		bg: "var(--color-success-bg)",
		fg: "var(--color-success-fg)",
		swatch: "var(--color-success)"
	},
	decision: {
		bg: "var(--color-warning-bg)",
		fg: "var(--color-warning-fg)",
		swatch: "var(--color-warning)"
	},
	knowledge: {
		bg: "var(--color-info-bg)",
		fg: "var(--color-info-fg)",
		swatch: "var(--color-info)"
	},
	recording: {
		bg: "var(--color-info-bg)",
		fg: "var(--color-info-fg)",
		swatch: "var(--color-info)"
	},
	asset: {
		bg: "var(--color-neutral-bg)",
		fg: "var(--color-neutral-fg)",
		swatch: "var(--color-neutral)"
	},
	run: {
		bg: "var(--color-success-bg)",
		fg: "var(--color-success-fg)",
		swatch: "var(--color-success)"
	},
	proposal: {
		bg: "var(--color-caution-bg)",
		fg: "var(--color-caution-fg)",
		swatch: "var(--color-caution)"
	}
}, Pa = {
	bg: "var(--color-danger-bg)",
	fg: "var(--color-danger-fg)",
	swatch: "var(--color-danger)"
}, Fa = /* @__PURE__ */ new Set([
	"blocked",
	"failed",
	"at_risk",
	"error",
	"cancelled",
	"canceled"
]), Ia = /* @__PURE__ */ new Set([
	"open",
	"in_progress",
	"active",
	"published",
	"running",
	"todo"
]);
function La(e) {
	return (e ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_");
}
function Ra(e) {
	let t = e.replace(/[_-]+/g, " ").trim();
	return t.charAt(0).toUpperCase() + t.slice(1);
}
var za = /related (result|match)/i, Ba = 48, Va = 28, Ha = 28, Ua = 30, Wa = {
	padding: .12,
	minZoom: Fi,
	maxZoom: 1
}, Ga = 16, Ka = 40;
function qa({ data: e }) {
	let { record: n, selected: r, onToggle: i } = e, a = Fa.has(La(n.status)), o = a && n.type !== "person" ? Pa : Na[n.type], s = n.type === "person" ? void 0 : a ? /* @__PURE__ */ X(v, { size: 22 }) : n.type === "asset" ? /* @__PURE__ */ X(k, { size: 22 }) : n.type === "recording" ? /* @__PURE__ */ X(E, { size: 22 }) : n.type === "run" ? /* @__PURE__ */ X(O, { size: 22 }) : n.type === "proposal" ? /* @__PURE__ */ X(y, { size: 22 }) : /* @__PURE__ */ X(h, { size: 22 }), c = n.status ? Ra(n.status) : n.subtitle || Ma[n.type], l = !!n.status && (n.type === "work" || n.type === "decision");
	return /* @__PURE__ */ Z("div", {
		className: "relative flex h-[104px] w-[140px] flex-col items-center",
		"data-record-key": Zi(n),
		children: [
			/* @__PURE__ */ X(Q, {
				type: "target",
				position: $.Left,
				isConnectable: !1,
				className: "opacity-0"
			}),
			/* @__PURE__ */ Z("button", {
				"data-ui-part": "",
				type: "button",
				onClick: i,
				"aria-pressed": r,
				"aria-label": `${Ma[n.type]}: ${n.title}${n.status ? `, ${Ra(n.status)}` : ""}`,
				title: n.description ?? n.title,
				className: t("nodrag nopan pointer-events-auto flex h-full w-full cursor-pointer flex-col items-center gap-1 rounded-lg border-none bg-transparent px-2 pb-1 pt-1 text-center", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"),
				children: [
					/* @__PURE__ */ Z("span", {
						className: "relative inline-flex shrink-0",
						children: [/* @__PURE__ */ X(V, {
							name: n.title,
							src: n.type === "person" ? n.avatarUrl : void 0,
							size: Ba,
							color: o.bg,
							foreground: o.fg,
							icon: s,
							showTitle: !1,
							className: t("border border-current", r && "ring-2 ring-primary ring-offset-2 ring-offset-surface")
						}), r && /* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							"data-testid": "record-graph-check",
							className: "absolute -right-1 -top-1 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-primary text-on-primary ring-2 ring-surface",
							children: /* @__PURE__ */ X(D, { size: 11 })
						})]
					}),
					/* @__PURE__ */ X("span", {
						"data-testid": r ? "record-graph-selected-title" : void 0,
						className: t("rounded-sm bg-surface px-1 text-xs font-medium leading-tight text-text-primary", r ? "relative z-10 w-max max-w-[220px] break-words shadow-sm" : "line-clamp-2"),
						children: n.title
					}),
					l ? /* @__PURE__ */ X(ae, {
						size: "xs",
						color: a ? "var(--color-danger)" : Ia.has(La(n.status)) ? "var(--color-success)" : "var(--color-text-tertiary)",
						label: c,
						className: "max-w-full truncate rounded-sm bg-surface px-1 text-xs text-text-secondary"
					}) : /* @__PURE__ */ X("span", {
						className: t("max-w-full truncate rounded-sm bg-surface px-1 text-xs", n.status ? "text-primary" : "text-text-secondary"),
						children: c
					})
				]
			}),
			/* @__PURE__ */ X(Q, {
				type: "source",
				position: $.Right,
				isConnectable: !1,
				className: "opacity-0"
			})
		]
	});
}
function Ja({ id: e, data: n }) {
	if (!n) return null;
	let { from: r, to: i, label: a, related: o, labelShown: s } = n, c = i.x - r.x, l = i.y - r.y, u = Math.hypot(c, l);
	if (u < 62) return null;
	let d = c / u, f = l / u, p = r.x + d * Ha, m = r.y + f * Ha, h = i.x - d * Ua, g = i.y - f * Ua, _ = Math.min(40, u * .08), v = (p + h) / 2 - f * _, y = (m + g) / 2 + d * _, b = h - v, x = g - y, S = Math.hypot(b, x) || 1, C = b / S, w = x / S, T = `M${h} ${g} L${h - C * 8 - w * 4} ${g - w * 8 + C * 4} L${h - C * 8 + w * 4} ${g - w * 8 - C * 4} Z`, E = .25 * p + .5 * v + .25 * h, D = .25 * m + .5 * y + .25 * g, O = "var(--color-text-tertiary)";
	return /* @__PURE__ */ Z("g", {
		"data-edge-id": e,
		"data-related": o ? "true" : "false",
		className: "group",
		children: [
			/* @__PURE__ */ X("path", {
				d: `M${p} ${m} Q${v} ${y} ${h} ${g}`,
				fill: "none",
				stroke: "transparent",
				strokeWidth: 12,
				className: "[pointer-events:stroke]"
			}),
			/* @__PURE__ */ X("path", {
				d: `M${p} ${m} Q${v} ${y} ${h} ${g}`,
				fill: "none",
				stroke: O,
				strokeWidth: 1,
				strokeDasharray: o ? "4 4" : void 0
			}),
			/* @__PURE__ */ X("path", {
				d: T,
				fill: O
			}),
			a && /* @__PURE__ */ X("text", {
				"data-edge-label": s ? "shown" : "hover",
				x: E,
				y: D,
				textAnchor: "middle",
				dominantBaseline: "central",
				fontSize: 11,
				fill: "var(--color-text-secondary)",
				stroke: "var(--color-surface)",
				strokeWidth: 4,
				strokeLinejoin: "round",
				paintOrder: "stroke",
				className: t("pointer-events-none select-none", !s && "opacity-0 transition-opacity group-hover:opacity-100"),
				children: a
			})
		]
	});
}
var Ya = { record: qa }, Xa = { record: Ja };
function Za({ exit: e }) {
	return /* @__PURE__ */ X("svg", {
		"aria-hidden": "true",
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinecap: "round",
		children: e ? /* @__PURE__ */ X("path", { d: "M5 1.5 V5 H1.5 M9 1.5 V5 H12.5 M12.5 9 H9 V12.5 M1.5 9 H5 V12.5" }) : /* @__PURE__ */ X("path", { d: "M1.5 5 V1.5 H5 M9 1.5 H12.5 V5 M12.5 9 V12.5 H9 M5 12.5 H1.5 V9" })
	});
}
function Qa({ graphKey: e, positions: t, focusKeys: n, fitKeys: r, canvasRef: i, apiRef: a, legend: o, fullscreen: s, onFullscreen: c, testId: u }) {
	let d = Ue(), { zoom: f } = Ge(), m = o.map((e) => e.label), h = J({
		positions: t,
		focusKeys: n,
		fitKeys: r,
		legendLabels: m
	});
	h.current = {
		positions: t,
		focusKeys: n,
		fitKeys: r,
		legendLabels: m
	};
	let g = G((e, t = !1) => {
		let n = i.current?.getBoundingClientRect();
		if (!n) return null;
		let { positions: r, focusKeys: a, fitKeys: o, legendLabels: s } = h.current, c = {
			width: n.width,
			height: n.height
		}, l = {
			legend: s.length ? wa(s, c.width) : null,
			controls: va
		}, u = Ta(c, l);
		return Aa(r, c, {
			mode: a.length || e === "auto" ? e : "all",
			focusKeys: a,
			fitKeys: o,
			inset: u,
			overlays: l,
			minZoom: t && e === "all" ? ga : Wa.minZoom,
			maxZoom: Wa.maxZoom
		});
	}, [i]), _ = G((e, t = !1) => {
		let n = g(e, t);
		if (n) {
			d.setViewport(n, t ? { duration: 200 } : void 0);
			return;
		}
		let r = h.current.fitKeys;
		d.fitView(e !== "all" && r.length ? {
			...Wa,
			nodes: r.map((e) => ({ id: e }))
		} : Wa);
	}, [d, g]), v = G(() => _("auto"), [_]), y = G(() => _("all", !0), [_]);
	return K(() => (a.current = {
		fitToFocus: () => _("focus", !0),
		fitAll: () => _("all", !0)
	}, () => {
		a.current = null;
	}), [a, _]), K(() => {
		if (typeof requestAnimationFrame != "function") return;
		let e = requestAnimationFrame(v);
		return () => cancelAnimationFrame(e);
	}, [e, v]), K(() => {
		let e = i.current;
		if (!e || typeof ResizeObserver > "u" || typeof requestAnimationFrame != "function") return;
		let t = null, n = 0, r = new ResizeObserver((e) => {
			let r = e[0]?.contentRect;
			if (!r || r.width <= 0 || r.height <= 0 || t && Math.abs(t.width - r.width) < 1 && Math.abs(t.height - r.height) < 1) return;
			let i = !t;
			t = {
				width: r.width,
				height: r.height
			}, !i && (cancelAnimationFrame(n), n = requestAnimationFrame(v));
		});
		return r.observe(e), () => {
			r.disconnect(), cancelAnimationFrame(n);
		};
	}, [i, v]), /* @__PURE__ */ Z(Ne, { children: [o.length > 0 && /* @__PURE__ */ X("ul", {
		"aria-label": "Record types",
		"data-testid": `${u}-legend`,
		className: "absolute bottom-3 left-3 z-10 m-0 flex max-w-[calc(100%-18rem)] list-none flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs text-text-secondary max-md:hidden",
		children: o.map((e) => /* @__PURE__ */ X("li", {
			className: "inline-flex items-center",
			children: /* @__PURE__ */ X(ae, {
				color: Na[e.value].swatch,
				size: "sm",
				label: e.label
			})
		}, e.value))
	}), /* @__PURE__ */ Z(l, {
		gap: "xs",
		wrap: !1,
		className: "absolute bottom-3 right-3 z-10",
		children: [/* @__PURE__ */ X(Pt, {
			zoom: f,
			minZoom: .15,
			maxZoom: 2,
			onZoomIn: () => void d.zoomIn(),
			onZoomOut: () => void d.zoomOut(),
			onFit: y,
			"data-testid": `${u}-zoom`
		}), /* @__PURE__ */ X(p, {
			size: "md",
			variant: "outline",
			"aria-label": s ? "Exit full screen" : "Full screen connections",
			"aria-pressed": s,
			onClick: c,
			children: /* @__PURE__ */ X(Za, { exit: s })
		})]
	})] });
}
function $a({ records: e, edges: i, selectedKeys: a, onSelectionChange: o, onAskSelection: s, onOpenRecord: u, layout: f, onLayoutChange: p, typeFilter: m, onTypeFilterChange: h, typeLabels: g, className: _, "data-testid": v = "record-graph", "aria-label": y = "Record connections", emptyLabel: b = ja, showIsolated: x = !1, focusKeys: S, ref: C }) {
	let [w, T] = Y("force"), [E, D] = Y("all"), [O, k] = Y(!1), [A, j] = Y(!1), M = J(null), P = J(null), I = J(null);
	Me(C, () => ({
		fitToFocus: () => I.current?.fitToFocus(),
		fitAll: () => I.current?.fitAll()
	}), []);
	let [L, R] = Y(null), z = f ?? w, te = m ?? E, ne = q(() => Xi.map((e) => ({
		value: e.value,
		label: g?.[e.value] ?? e.label
	})), [g]), B = q(() => Qi(e, i, te), [
		e,
		i,
		te
	]), V = q(() => ha(B.records, B.edges, z, L ?? void 0), [
		B,
		z,
		L
	]), H = q(() => new Set(a), [a]), U = e.filter((e) => H.has(Zi(e))), re = G((e) => {
		o(H.has(e) ? a.filter((t) => t !== e) : [...a, e]);
	}, [
		o,
		H,
		a
	]), ie = B.records.map((e) => {
		let t = Zi(e);
		return {
			id: t,
			type: "record",
			position: V.get(t),
			initialWidth: 140,
			initialHeight: 104,
			draggable: !1,
			connectable: !1,
			selectable: !1,
			focusable: !1,
			zIndex: +!!H.has(t),
			data: {
				record: e,
				selected: H.has(t),
				onToggle: () => re(t)
			}
		};
	}), ae = /* @__PURE__ */ new Set([...S ?? [], ...a]), oe = !ae.size && B.edges.length <= Ga, se = (e) => {
		let t = V.get(e);
		return {
			x: t.x + 70,
			y: t.y + Va
		};
	}, ce = B.edges.filter((e) => e.source !== e.target).map((e) => ({
		id: e.id,
		type: "record",
		source: e.source,
		target: e.target,
		focusable: !1,
		selectable: !1,
		data: {
			from: se(e.source),
			to: se(e.target),
			label: e.label,
			related: za.test(e.label),
			labelShown: oe || ae.has(e.source) || ae.has(e.target)
		}
	})), le = `${z}:${L ? `${L.width}x${L.height}` : ""}:${B.records.map(Zi).join("|")}:${B.edges.map((e) => e.id).join("|")}`, W = q(() => Yi(B.records.map(Zi), B.edges, S), [B, S]), ue = q(() => {
		let e = new Set(W);
		return (S ?? []).filter((t) => e.has(t));
	}, [W, S]), de = B.records.length > 0 && (ce.length > 0 || x);
	K(() => {
		let e = P.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver((e) => {
			let t = e[0]?.contentRect;
			if (!t || t.width <= 0 || t.height <= 0) return;
			let n = {
				width: Math.round(t.width / Ka) * Ka,
				height: Math.round(t.height / Ka) * Ka
			};
			R((e) => e && e.width === n.width && e.height === n.height ? e : n);
		});
		return t.observe(e), () => t.disconnect();
	}, [de]);
	let fe = ne.filter((e) => B.records.some((t) => t.type === e.value));
	K(() => {
		if (typeof document > "u") return;
		let e = () => k(document.fullscreenElement === M.current);
		return document.addEventListener("fullscreenchange", e), () => document.removeEventListener("fullscreenchange", e);
	}, []);
	let pe = async () => {
		try {
			j(!1), document.fullscreenElement === M.current ? await document.exitFullscreen() : M.current?.requestFullscreen ? await M.current.requestFullscreen() : j(!0);
		} catch {
			j(!0);
		}
	};
	return /* @__PURE__ */ Z(c, {
		ref: M,
		gap: "none",
		"data-testid": v,
		className: t("min-h-0 flex-1 bg-surface [&:fullscreen]:h-full [&:fullscreen]:p-4", _),
		children: [
			/* @__PURE__ */ Z(l, {
				gap: "sm",
				align: "center",
				className: "shrink-0 border-b border-border px-1 py-2",
				"data-testid": `${v}-toolbar`,
				children: [
					/* @__PURE__ */ X(r, {
						density: "compact",
						children: /* @__PURE__ */ X(ee, {
							"aria-label": "Connection layout",
							value: z,
							options: [
								{
									value: "force",
									label: "Force"
								},
								{
									value: "radial",
									label: "Radial"
								},
								{
									value: "hierarchy",
									label: "Hierarchy"
								}
							],
							onChange: (e) => {
								T(e), p?.(e);
							}
						})
					}),
					/* @__PURE__ */ X(N, {
						"aria-label": "Connection record type",
						size: "sm",
						className: "w-auto min-w-28",
						value: te,
						options: [{
							value: "all",
							label: "All types"
						}, ...ne],
						onChange: (e) => {
							let t = e.target.value;
							D(t), h?.(t);
						}
					}),
					/* @__PURE__ */ Z(d, {
						className: "text-xs text-text-secondary",
						"data-testid": `${v}-counts`,
						children: [
							B.records.length,
							" records · ",
							B.edges.length,
							" connections"
						]
					}),
					/* @__PURE__ */ Z(l, {
						gap: "xs",
						align: "center",
						className: "ml-auto",
						children: [
							/* @__PURE__ */ Z(d, {
								className: "text-xs text-primary",
								"aria-label": `${a.length} selected`,
								children: [a.length, " selected"]
							}),
							U.length === 1 && u && /* @__PURE__ */ X(n, {
								size: "sm",
								variant: "secondary",
								onClick: () => u(U[0]),
								children: "Open record ↗"
							}),
							/* @__PURE__ */ X(n, {
								size: "sm",
								variant: "secondary",
								disabled: !a.length,
								onClick: () => o([]),
								children: "Clear"
							}),
							s && /* @__PURE__ */ X(n, {
								size: "sm",
								disabled: !U.length,
								onClick: s,
								children: "Ask about selection →"
							})
						]
					})
				]
			}),
			A && /* @__PURE__ */ X(d, {
				role: "status",
				className: "px-2 py-1 text-xs text-text-secondary",
				children: "Full screen is unavailable in this browser."
			}),
			B.records.length ? !ce.length && !x ? /* @__PURE__ */ X(F, {
				title: b,
				testId: `${v}-unconnected`
			}) : /* @__PURE__ */ X(c, {
				ref: P,
				gap: "none",
				className: "relative min-h-40 flex-1 [--xy-background-color:var(--color-surface)]",
				children: /* @__PURE__ */ X(Be, { children: /* @__PURE__ */ Z(ze, {
					nodes: ie,
					edges: ce,
					nodeTypes: Ya,
					edgeTypes: Xa,
					minZoom: .15,
					maxZoom: 2,
					nodesDraggable: !1,
					nodesConnectable: !1,
					nodesFocusable: !1,
					edgesFocusable: !1,
					elementsSelectable: !1,
					onlyRenderVisibleElements: !0,
					proOptions: { hideAttribution: !0 },
					"aria-label": y,
					children: [/* @__PURE__ */ X(Pe, {
						color: "var(--color-border)",
						gap: 22,
						size: 1
					}), /* @__PURE__ */ X(Qa, {
						graphKey: le,
						positions: V,
						focusKeys: ue,
						fitKeys: W,
						canvasRef: P,
						apiRef: I,
						legend: fe,
						fullscreen: O,
						onFullscreen: () => void pe(),
						testId: v
					})]
				}) })
			}) : /* @__PURE__ */ X(F, {
				title: "No connections to show",
				description: "Choose another record type or search for records.",
				testId: `${v}-empty`
			})
		]
	});
}
//#endregion
//#region src/components/graph/org/graphInsights.ts
var eo = {
	collaborates: "collaborates",
	mentors: "mentors",
	reports_to: "reports to",
	expert_in_common: "shared expertise"
}, to = 2, no = 2, ro = {
	personMatches: [],
	skillMatches: []
};
function io(e, t) {
	let n = t.trim().toLowerCase();
	if (n.length < no) return ro;
	let r = e.filter((e) => e.name.toLowerCase().includes(n) || e.title.toLowerCase().includes(n) || e.department.toLowerCase().includes(n)).slice(0, 6), i = /* @__PURE__ */ new Map();
	for (let t of e) for (let e of t.skills) {
		if (!e.toLowerCase().includes(n)) continue;
		let r = i.get(e);
		r ? r.push(t.id) : i.set(e, [t.id]);
	}
	return {
		personMatches: r,
		skillMatches: [...i.entries()].map(([e, t]) => ({
			skill: e,
			personIds: t
		})).sort((e, t) => t.personIds.length - e.personIds.length).slice(0, 4)
	};
}
function ao(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.department);
		e ? e.push(n.id) : t.set(n.department, [n.id]);
	}
	return t;
}
function oo(e, t) {
	let n = e.filter((e) => e.department === t), r = /* @__PURE__ */ new Map();
	for (let e of n) for (let t of e.skills) r.set(t, (r.get(t) ?? 0) + 1);
	let i = [...r.entries()].sort((e, t) => t[1] - e[1]).slice(0, 6), a = /* @__PURE__ */ new Map();
	for (let t of e) for (let e of t.skills) {
		let n = a.get(e);
		n ? n.push(t) : a.set(e, [t]);
	}
	return {
		members: n,
		topSkills: i,
		atRisk: [...a.entries()].filter(([, e]) => e.length <= 2 && e.some((e) => e.department === t)).map(([e, n]) => ({
			skill: e,
			holder: n.find((e) => e.department === t),
			holderCount: n.length
		})).sort((e, t) => e.holderCount - t.holderCount).slice(0, 8)
	};
}
function so(e) {
	return e.split(" ")[0] ?? e;
}
function co(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean) : [];
}
function lo(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) for (let e of n.skills) {
		let r = t.get(e);
		r ? r.push(n) : t.set(e, [n]);
	}
	return { atRisk: [...t.entries()].filter(([, e]) => e.length <= 2).flatMap(([e, t]) => t.map((n) => ({
		skill: e,
		holder: n,
		holderCount: t.length
	}))).sort((e, t) => e.holderCount - t.holderCount || e.skill.localeCompare(t.skill)).slice(0, 16) };
}
var uo = "bus_factor", fo = "/iq/work/findings";
function po(e, t, n = fo) {
	return `${n}?${(t ? new URLSearchParams({
		sweep: uo,
		finding: t
	}) : new URLSearchParams({
		sweep: uo,
		q: e
	})).toString()}`;
}
function mo(e) {
	let t = e.indexOf(":");
	return t <= 0 || !e.slice(t + 1).trim().toLowerCase().includes("holder") ? null : e.slice(0, t).trim().toLowerCase();
}
function ho(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.sweep !== "bus_factor" || n.entityType !== "skill") continue;
		let e = mo(n.title);
		!e || t.has(e) || t.set(e, n);
	}
	return t;
}
function go(e, t) {
	return e.get(t.trim().toLowerCase()) ?? null;
}
var _o = 12, vo = 18;
function yo(e) {
	return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0;
}
function bo(e, t, n, r) {
	return _o + (e ? yo(t) : r > 0 ? yo(n / r) : 0) * vo;
}
function xo(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => t.set(e, (t.get(e) ?? 0) + 1);
	for (let t of e) n(t.source), t.target !== t.source && n(t.target);
	return t;
}
function So(e) {
	let t = 0;
	for (let n of e.values()) n > t && (t = n);
	return t;
}
//#endregion
//#region src/components/graph/org/presence.ts
var Co = {
	office: {
		fill: o("success"),
		stroke: "var(--color-surface)",
		label: "In office"
	},
	wfh: {
		fill: o("info"),
		stroke: "var(--color-surface)",
		label: "Remote"
	},
	travel: {
		fill: o("warning"),
		stroke: "var(--color-surface)",
		label: "Traveling"
	},
	pto: {
		fill: o("caution"),
		stroke: "var(--color-surface)",
		label: "PTO"
	},
	vacation: {
		fill: o("accent"),
		stroke: "var(--color-surface)",
		label: "Vacation"
	},
	sick: {
		fill: o("danger"),
		stroke: "var(--color-surface)",
		label: "Out sick"
	},
	unknown: {
		fill: "var(--color-border-emphasis)",
		stroke: "var(--color-border)",
		label: "No check-in"
	}
}, wo = [
	"pto",
	"vacation",
	"sick"
];
function To(e, t) {
	return t ? t === "office" ? e === "office" : t === "remote" ? e === "wfh" || e === "travel" : wo.includes(e) : !0;
}
var Eo = {
	collaborates: {
		color: "var(--color-text-tertiary)",
		label: "Collaborates"
	},
	mentors: {
		color: "var(--color-primary)",
		label: "Mentors",
		dash: "6 3"
	},
	reports_to: {
		color: "var(--color-border-emphasis)",
		label: "Reports To"
	},
	expert_in_common: {
		color: o("warning"),
		label: "Shared Expertise"
	}
};
//#endregion
//#region src/components/graph/org/OrgGraphNode.tsx
function Do({ node: e, departments: t, isSelected: n, isHighlighted: r, onSelect: i, onHover: a, presenceFilter: o, showInfluence: s, degree: c, maxDegree: l, showLabel: u = !0 }) {
	let d = t.find((t) => t.name === e.department)?.color ?? "var(--color-text-tertiary)", f = bo(s, e.influenceScore, c, l), p = e.name.split(" ")[0] ?? e.name, m = e.presence ?? "unknown", h = Co[m], g = r || n ? 1 : .3, _ = To(m, o) ? g : .15, v = Math.max(2, f * .14), y = Math.PI * .25, b = (f - v * .4) * Math.cos(y), x = (f - v * .4) * Math.sin(y);
	function S(t) {
		(t.key === "Enter" || t.key === " " || t.key === "Spacebar") && (t.preventDefault(), i(e.id));
	}
	return /* @__PURE__ */ Z("g", {
		"data-ui-part": "",
		transform: `translate(${e.x}, ${e.y})`,
		onClick: () => i(e.id),
		onMouseEnter: () => a(e.id),
		onMouseLeave: () => a(null),
		onFocus: () => a(e.id),
		onBlur: () => a(null),
		onKeyDown: S,
		tabIndex: 0,
		role: "button",
		"aria-label": `${e.name} · ${e.title} · ${e.department}`,
		"aria-pressed": n,
		opacity: _,
		"data-person-id": e.id,
		className: "cursor-pointer outline-none [&:focus-visible>circle.org-node-main]:stroke-[3]",
		children: [
			m === "wfh" && /* @__PURE__ */ X("circle", {
				r: f + 3,
				fill: "none",
				stroke: Co.wfh.fill,
				strokeWidth: 1.5,
				strokeDasharray: "4 3",
				opacity: .5
			}),
			/* @__PURE__ */ X("circle", {
				className: "org-node-main",
				r: f,
				fill: d,
				fillOpacity: n ? 1 : .125,
				stroke: d,
				strokeWidth: n ? 3 : 2
			}),
			u && /* @__PURE__ */ Z("g", {
				className: "pointer-events-none select-none",
				"data-org-label": "",
				children: [/* @__PURE__ */ X("rect", {
					x: -wi(p) / 2,
					y: f + 4,
					width: wi(p),
					height: 14,
					rx: 7,
					fill: "var(--color-surface)",
					fillOpacity: .85
				}), /* @__PURE__ */ X("text", {
					y: f + 14,
					textAnchor: "middle",
					fontSize: 10,
					fill: "var(--color-text-secondary)",
					children: p
				})]
			}),
			n && /* @__PURE__ */ X("rect", {
				x: -wi(e.name) * .55,
				y: -f - 19,
				width: wi(e.name) * 1.1,
				height: 16,
				rx: 8,
				fill: "var(--color-surface)",
				fillOpacity: .85,
				className: "pointer-events-none"
			}),
			n && /* @__PURE__ */ X("text", {
				y: -f - 6,
				textAnchor: "middle",
				fontSize: 11,
				fontWeight: 600,
				fill: "var(--color-text-primary)",
				className: "pointer-events-none",
				children: e.name
			}),
			m !== "unknown" && /* @__PURE__ */ Z("g", {
				transform: `translate(${b}, ${x})`,
				children: [/* @__PURE__ */ X("circle", {
					r: v,
					fill: h.stroke
				}), /* @__PURE__ */ X("circle", {
					r: v - 1,
					fill: h.fill
				})]
			})
		]
	});
}
//#endregion
//#region src/components/graph/org/OrgGraphEdge.tsx
function Oo({ source: e, target: t, type: n, strength: r, isHighlighted: i, targetRadius: a, arrowMarkerId: o }) {
	let s = Eo[n], c = s?.color ?? "var(--color-border-emphasis)", l = i ? .8 : .2, u = n === "reports_to" ? 1.5 : 1 + r * 1.5, d = t.x ?? 0, f = t.y ?? 0;
	if (n === "reports_to") {
		let n = (a ?? 12 + (t.influenceScore ?? 0) * 18) + 15 + 2, r = (t.x ?? 0) - (e.x ?? 0), i = (t.y ?? 0) - (e.y ?? 0), o = Math.sqrt(r * r + i * i);
		o > n && (d = (t.x ?? 0) - r / o * n, f = (t.y ?? 0) - i / o * n);
	}
	return /* @__PURE__ */ X("line", {
		x1: e.x,
		y1: e.y,
		x2: d,
		y2: f,
		stroke: c,
		strokeWidth: u,
		strokeDasharray: s?.dash,
		opacity: l,
		markerEnd: n === "reports_to" ? `url(#${o})` : void 0,
		"data-relationship": n,
		className: "pointer-events-none"
	});
}
//#endregion
//#region src/components/graph/org/OrgGraphTooltip.tsx
var ko = 220;
function Ao({ node: e, departments: t, x: n, y: r, containerWidth: i, showInfluence: a }) {
	let o = t.find((t) => t.name === e.department), c = Math.max(8, Math.min(n + 20, i - ko - 20)), u = Math.max(r - 40, 10);
	return /* @__PURE__ */ Z(f, {
		role: "tooltip",
		className: "pointer-events-none absolute z-[100] w-[220px] px-4 py-3 shadow-md",
		style: {
			left: c,
			top: u
		},
		"data-testid": "org-graph-tooltip",
		children: [
			/* @__PURE__ */ X(l, {
				as: "div",
				gap: "none",
				className: "mb-0.5 text-sm font-semibold text-text-primary",
				children: e.name
			}),
			/* @__PURE__ */ X(l, {
				as: "div",
				gap: "none",
				className: "text-xs text-text-secondary",
				children: e.title
			}),
			/* @__PURE__ */ X(l, {
				as: "div",
				gap: "none",
				className: "mt-1 text-[11px] font-medium text-text-secondary",
				children: /* @__PURE__ */ X(ae, {
					color: o?.color,
					size: "xs",
					label: e.department
				})
			}),
			e.skills.length > 0 && /* @__PURE__ */ X(l, {
				gap: "xs",
				wrap: !0,
				className: "mt-2",
				children: e.skills.slice(0, 4).map((e) => /* @__PURE__ */ X(s, {
					tone: "neutral",
					size: "xs",
					children: e
				}, e))
			}),
			a && /* @__PURE__ */ Z(l, {
				gap: "sm",
				justify: "between",
				wrap: !1,
				className: "mt-2 text-[11px]",
				children: [/* @__PURE__ */ X(l, {
					as: "span",
					gap: "none",
					className: "text-text-tertiary",
					children: "Influence"
				}), /* @__PURE__ */ Z(l, {
					as: "span",
					gap: "none",
					className: "font-semibold",
					children: [Math.round(e.influenceScore * 100), "/100"]
				})]
			})
		]
	});
}
//#endregion
//#region src/components/graph/org/OrgGraphLegend.tsx
var jo = [
	"office",
	"wfh",
	"travel",
	"pto",
	"vacation",
	"sick"
], Mo = 200;
function No({ departments: e, filter: r, onFilter: i, presenceFilter: a, pinned: o = !1, className: s, "data-testid": u = "org-graph-legend" }) {
	let [d, p] = Y(!1);
	return /* @__PURE__ */ Z(f, {
		onMouseEnter: () => p(!0),
		onMouseLeave: () => p(!1),
		"data-testid": u,
		"aria-label": "Graph legend",
		role: "group",
		className: t("absolute left-3 top-3 z-10 w-44 overflow-hidden border border-border bg-surface px-4 py-3 text-[11px] text-text-secondary shadow-sm", "transition-[max-height] duration-300 ease-out focus-within:max-h-[800px]", o || d ? "max-h-[800px]" : "max-h-40", s),
		children: [
			/* @__PURE__ */ X(l, {
				as: "div",
				gap: "none",
				className: "mb-2 text-xs font-semibold text-text-primary",
				children: "Departments"
			}),
			/* @__PURE__ */ X(c, {
				as: "ul",
				gap: "none",
				className: "m-0 list-none p-0",
				children: e.map((e) => {
					let n = r === e.name;
					return /* @__PURE__ */ X("li", { children: /* @__PURE__ */ Z("button", {
						"data-ui-part": "",
						type: "button",
						"aria-pressed": n,
						onClick: () => i(n ? null : e.name),
						className: t("mb-1 flex cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-left text-[11px] text-text-secondary", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", r && !n && "opacity-40"),
						children: [/* @__PURE__ */ X(ae, {
							color: e.color,
							size: "sm"
						}), /* @__PURE__ */ X("span", { children: e.name })]
					}) }, e.id);
				})
			}),
			/* @__PURE__ */ Z(c, {
				gap: "none",
				className: "mt-2 border-t border-border pt-2",
				children: [/* @__PURE__ */ X(l, {
					as: "div",
					gap: "none",
					className: "mb-1.5 text-xs font-semibold text-text-primary",
					children: "Relationships"
				}), Object.entries(Eo).map(([e, t]) => /* @__PURE__ */ Z(l, {
					gap: "xs",
					wrap: !1,
					className: "mb-[3px]",
					"data-legend-relationship": e,
					children: [/* @__PURE__ */ X("svg", {
						width: 20,
						height: 8,
						"aria-hidden": "true",
						children: /* @__PURE__ */ X("line", {
							x1: 0,
							y1: 4,
							x2: 20,
							y2: 4,
							stroke: t.color,
							strokeWidth: 2,
							strokeDasharray: t.dash ? "4 2" : void 0
						})
					}), /* @__PURE__ */ X("span", { children: t.label })]
				}, e))]
			}),
			r && /* @__PURE__ */ X(n, {
				variant: "secondary",
				size: "sm",
				fullWidth: !0,
				className: "mt-2",
				onClick: () => i(null),
				children: "Clear Filter"
			}),
			a && /* @__PURE__ */ Z(c, {
				gap: "none",
				className: "mt-2 border-t border-border pt-2",
				children: [
					/* @__PURE__ */ X(l, {
						as: "div",
						gap: "none",
						className: "mb-[5px] text-xs font-semibold text-text-primary",
						children: "Presence today"
					}),
					jo.map((e) => /* @__PURE__ */ Z(l, {
						gap: "xs",
						wrap: !1,
						className: "mb-[3px]",
						children: [/* @__PURE__ */ X(ae, {
							color: Co[e].fill,
							size: "xs"
						}), /* @__PURE__ */ X("span", { children: Co[e].label })]
					}, e)),
					/* @__PURE__ */ Z(l, {
						gap: "xs",
						wrap: !1,
						className: "mb-0.5",
						children: [/* @__PURE__ */ X("span", {
							"aria-hidden": "true",
							className: "box-border h-2 w-2 shrink-0 rounded-full bg-info outline-2 outline-offset-[3px] outline-dashed outline-info"
						}), /* @__PURE__ */ X("span", {
							className: "text-text-tertiary",
							children: "WFH ring"
						})]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/components/graph/org/focusOrgGraph.ts
function Po(e, t) {
	let n = [...e].sort((e, t) => t.strength - e.strength), r = /* @__PURE__ */ new Map(), i = [];
	for (let e of n) {
		let n = r.get(e.source) ?? 0, a = r.get(e.target) ?? 0;
		n >= t && a >= t || (i.push(e), r.set(e.source, n + 1), r.set(e.target, a + 1));
	}
	return i;
}
function Fo(e, t, n, { hops: r = 1, minStrength: i = 0, topK: a } = {}) {
	let o = new Set(e.map((e) => e.id)), s = t.filter((e) => e.strength >= i && o.has(e.source) && o.has(e.target));
	a !== void 0 && (s = Po(s, a));
	let c = [...n ?? []].filter((e) => o.has(e));
	if (c.length === 0) {
		let n = new Set(s);
		return {
			people: [...e],
			relationships: t.filter((e) => n.has(e))
		};
	}
	let l = new Set(c), u = new Set(c);
	for (let e = 0; e < r && u.size > 0; e++) {
		let e = /* @__PURE__ */ new Set();
		for (let t of s) u.has(t.source) && !l.has(t.target) && e.add(t.target), u.has(t.target) && !l.has(t.source) && e.add(t.source);
		e.forEach((e) => l.add(e)), u = e;
	}
	let d = new Set(s.filter((e) => l.has(e.source) && l.has(e.target)));
	return {
		people: e.filter((e) => l.has(e.id)),
		relationships: t.filter((e) => d.has(e))
	};
}
//#endregion
//#region src/components/graph/org/OrgGraph.tsx
var Io = .3, Lo = 3, Ro = 1.25, zo = 32, Bo = 40;
function Vo(e, t) {
	let n = xo(e);
	if (t.size === 0) return n;
	let r = 0;
	return n.forEach((e, n) => {
		t.has(n) || (r = Math.max(r, e));
	}), r === 0 || t.forEach((e) => {
		n.has(e) && n.set(e, Math.min(n.get(e) ?? 0, r));
	}), n;
}
function Ho({ people: e, relationships: n, departments: r, onPersonSelect: i, multiSelectIds: a, onToggleMultiSelect: o, spotlightIds: s, layout: l, presenceFilter: u, showInfluence: d = !1, legend: f = !0, controls: p = !0, focusIds: m, focusHops: h = 1, pruneToFocus: g = !0, fitInset: _, minFitZoom: v = yi, ref: y, className: b, "aria-label": x = "Org graph", "data-testid": S = "org-graph" }) {
	let C = J(null), w = `org-arrow-${je().replace(/:/g, "")}`, [T, E] = Y({
		width: 800,
		height: 600
	}), [D, O] = Y(null), [k, A] = Y(null), [j, M] = Y(null), [N, P] = Y({
		x: 0,
		y: 0,
		scale: 1
	}), [F, I] = Y(!1), L = J({
		x: 0,
		y: 0
	});
	K(() => {
		let e = C.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver((e) => {
			let t = e[0];
			t && t.contentRect.width > 0 && t.contentRect.height > 0 && E({
				width: t.contentRect.width,
				height: t.contentRect.height
			});
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let R = m ? [...m].sort().join("\0") : "", ee = q(() => R && g ? Fo(e, n, R.split("\0"), { hops: h }) : {
		people: e,
		relationships: n
	}, [
		e,
		n,
		R,
		h,
		g
	]), z = q(() => new Set(R ? R.split("\0").filter((e) => ee.people.some((t) => t.id === e)) : []), [R, ee]), te = q(() => j ? ee.people.filter((e) => e.department === j) : ee.people, [ee, j]), ne = q(() => {
		if (!j) return ee.relationships;
		let e = new Set(te.map((e) => e.id));
		return ee.relationships.filter((t) => e.has(t.source) && e.has(t.target));
	}, [
		ee,
		te,
		j
	]), B = q(() => {
		let e = new Set(te.map((e) => e.id));
		return Vo(ne.filter((t) => e.has(t.source) && e.has(t.target)), z);
	}, [
		te,
		ne,
		z
	]), V = q(() => So(B), [B]), H = q(() => ({
		left: _?.left ?? (f ? 200 : 0),
		right: _?.right ?? 0,
		top: _?.top ?? 0,
		bottom: _?.bottom ?? 0
	}), [
		_?.left,
		_?.right,
		_?.top,
		_?.bottom,
		f
	]), U = q(() => p ? Si(H, T, xi) : H, [
		H,
		p,
		T
	]), re = q(() => Di(T, H, p ? xi : null), [
		T,
		H,
		p
	]), ie = Math.max(bi, v), ae = q(() => ({
		width: Math.max(160, (T.width - U.left - U.right - 64) / ie),
		height: Math.max(120, (T.height - U.top - U.bottom - 64) / ie)
	}), [
		T,
		U,
		ie
	]), { nodes: oe, links: se, isSettled: ce, isDone: le } = vi({
		people: te,
		relationships: ne,
		departments: r,
		width: ae.width,
		height: ae.height,
		layout: l,
		nodeRadiusOf: (e) => bo(d, e.influenceScore, B.get(e.id) ?? 0, V)
	}), W = J(!0), ue = J(!1), de = q(() => te.map((e) => e.id).sort().join("\0"), [te]), fe = q(() => oe.map((e) => e.id).sort().join("\0"), [oe]), pe = J(de);
	K(() => {
		pe.current !== de && (pe.current = de, W.current = !0, ue.current = !1, P({
			x: 0,
			y: 0,
			scale: 1
		}));
	}, [de]);
	let me = G((e) => {
		let t = new Map(oe.map((e) => [e.id, e]));
		return Mi({
			nodes: oe,
			radiusOf: (e) => bo(d, t.get(e)?.influenceScore ?? 0, B.get(e) ?? 0, V),
			focus: z,
			size: T,
			inset: U,
			overlays: re,
			layout: l ?? "force",
			mode: e ? "all" : "auto",
			floor: ie,
			padding: zo,
			maxZoom: Ro
		});
	}, [
		oe,
		d,
		B,
		V,
		z,
		T,
		U,
		re,
		l,
		ie
	]);
	K(() => {
		if (!W.current || !ce || fe !== de) return;
		let e = me(ue.current);
		e && P((t) => Math.abs(t.x - e.x) < .5 && Math.abs(t.y - e.y) < .5 && Math.abs(t.scale - e.scale) < .001 ? t : e);
	}, [
		me,
		ce,
		le,
		fe,
		de
	]);
	let he = G(() => {
		let e = me(!0);
		e && (W.current = !0, ue.current = !0, P(e));
	}, [me]);
	Me(y, () => ({ fitAll: he }), [he]);
	let ge = G((e) => {
		if (!e) return /* @__PURE__ */ new Set();
		let t = /* @__PURE__ */ new Set([e]);
		return se.forEach((n) => {
			n.source.id === e && t.add(n.target.id), n.target.id === e && t.add(n.source.id);
		}), t;
	}, [se]), _e = k ?? D, ve = z.size > 0 ? /* @__PURE__ */ new Set([...s ?? [], ...z]) : s, ye = !!ve && ve.size > 0, be = ye ? /* @__PURE__ */ new Set([...ve ?? [], ...Array.from(ge(_e))]) : ge(_e), xe = G((t) => {
		if (o) {
			o(t);
			return;
		}
		let n = D === t ? null : t;
		O(n);
		let r = e.find((e) => e.id === n);
		i?.(r ?? null);
	}, [
		D,
		e,
		i,
		o
	]), Se = G((e) => {
		W.current = !1;
		let t = e.deltaY > 0 ? .9 : 1.1;
		P((e) => Uo(e, Math.max(Io, Math.min(Lo, e.scale * t)), T));
	}, [T]), Ce = G((e) => {
		(e.target === e.currentTarget || e.target.tagName === "svg") && (I(!0), W.current = !1, L.current = {
			x: e.clientX - N.x,
			y: e.clientY - N.y
		});
	}, [N]), we = G((e) => {
		F && P((t) => ({
			...t,
			x: e.clientX - L.current.x,
			y: e.clientY - L.current.y
		}));
	}, [F]), Te = G(() => I(!1), []), Ee = k ? oe.find((e) => e.id === k) : null, De = (e, t) => bo(d, t, B.get(e) ?? 0, V);
	return /* @__PURE__ */ Z(c, {
		ref: C,
		gap: "none",
		"data-testid": S,
		className: t("relative h-full w-full overflow-hidden bg-surface", b),
		children: [
			/* @__PURE__ */ Z("svg", {
				width: T.width,
				height: T.height,
				role: "group",
				"aria-label": x,
				onWheel: Se,
				onMouseDown: Ce,
				onMouseMove: we,
				onMouseUp: Te,
				onMouseLeave: Te,
				className: F ? "cursor-grabbing" : "cursor-grab",
				children: [/* @__PURE__ */ X("defs", { children: /* @__PURE__ */ X("marker", {
					id: w,
					markerWidth: "14",
					markerHeight: "10",
					refX: "13",
					refY: "5",
					orient: "auto",
					markerUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ X("path", {
						d: "M0,0 L14,5 L0,10 Z",
						fill: "var(--color-text-tertiary)"
					})
				}) }), /* @__PURE__ */ Z("g", {
					transform: `translate(${N.x}, ${N.y}) scale(${N.scale})`,
					children: [se.map((e) => /* @__PURE__ */ X(Oo, {
						source: e.source,
						target: e.target,
						type: e.type,
						strength: e.strength,
						targetRadius: De(e.target.id, e.target.influenceScore),
						arrowMarkerId: w,
						isHighlighted: !_e || be.has(e.source.id) && be.has(e.target.id)
					}, `${e.source.id}-${e.target.id}-${e.type}`)), oe.map((e) => {
						let t = a ? a.has(e.id) : D === e.id, n = ye ? be.has(e.id) : !_e || be.has(e.id), i = n || t || oe.length <= Bo;
						return /* @__PURE__ */ X(Do, {
							node: e,
							departments: r,
							isSelected: t,
							isHighlighted: n,
							onSelect: xe,
							onHover: A,
							presenceFilter: u,
							showInfluence: d,
							degree: B.get(e.id) ?? 0,
							maxDegree: V,
							showLabel: i
						}, e.id);
					})]
				})]
			}),
			f && /* @__PURE__ */ X(No, {
				departments: r,
				filter: j,
				onFilter: M,
				presenceFilter: u
			}),
			Ee && /* @__PURE__ */ X(Ao, {
				node: Ee,
				departments: r,
				x: Ee.x * N.scale + N.x,
				y: Ee.y * N.scale + N.y,
				containerWidth: T.width,
				showInfluence: d
			}),
			p && /* @__PURE__ */ X(Pt, {
				className: "absolute bottom-3 right-3",
				zoom: N.scale,
				minZoom: Io,
				maxZoom: Lo,
				onZoomIn: () => {
					W.current = !1, P((e) => Uo(e, Math.min(Lo, e.scale * 1.2), T));
				},
				onZoomOut: () => {
					W.current = !1, P((e) => Uo(e, Math.max(Io, e.scale * .8), T));
				},
				onFit: he,
				"data-testid": `${S}-zoom`
			})
		]
	});
}
function Uo(e, t, n) {
	let r = n.width / 2, i = n.height / 2, a = t / e.scale;
	return {
		x: r - (r - e.x) * a,
		y: i - (i - e.y) * a,
		scale: t
	};
}
//#endregion
//#region src/components/graph/org/graphOverlay.tsx
function Wo({ children: e, "aria-label": t, "data-testid": n }) {
	return /* @__PURE__ */ X(l, {
		gap: "md",
		align: "center",
		wrap: !0,
		role: "region",
		"aria-label": t,
		"data-testid": n,
		className: "border-b border-border bg-primary-bg px-3 py-1.5 text-[12px] text-text-primary",
		children: e
	});
}
function Go({ children: e, tone: n = "default", className: r }) {
	return /* @__PURE__ */ X(j, {
		className: t("whitespace-nowrap", n === "warning" && "text-warning", r),
		children: e
	});
}
//#endregion
//#region src/components/graph/org/GraphSearchBox.tsx
function Ko({ people: e, onPickPerson: n, onPickSkill: i, placeholder: a = "Find a person or skill…", className: o }) {
	let [s, l] = Y(""), [u, d] = Y(!1), [f, p] = Y(0), m = J(null), h = `graph-search-${je().replace(/:/g, "")}`;
	K(() => {
		if (!u) return;
		let e = (e) => {
			m.current && !m.current.contains(e.target) && d(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, [u]);
	let { personMatches: g, skillMatches: _ } = q(() => io(e, s), [s, e]), v = g.length + _.length, y = s.trim().length > 0;
	function b(e) {
		if (e < g.length) {
			let t = g[e];
			if (!t) return;
			n(t.id);
		} else {
			let t = _[e - g.length];
			if (!t) return;
			i(t.skill, t.personIds);
		}
		l(""), d(!1), p(0);
	}
	let x = u && y && v > 0;
	return /* @__PURE__ */ Z(c, {
		ref: m,
		gap: "none",
		className: t("relative", o),
		"data-testid": "graph-search-box",
		children: [
			/* @__PURE__ */ X(M, {
				type: "search",
				role: "combobox",
				"aria-expanded": x,
				"aria-controls": x ? h : void 0,
				"aria-activedescendant": x ? `${h}-${f}` : void 0,
				"aria-autocomplete": "list",
				"aria-label": "Find a person or skill",
				placeholder: a,
				value: s,
				className: "w-[210px] rounded-full",
				onChange: (e) => {
					l(e.target.value), d(!0), p(0);
				},
				onFocus: () => d(!0),
				onKeyDown: (e) => {
					e.key === "ArrowDown" ? (e.preventDefault(), p((e) => Math.min(e + 1, v - 1))) : e.key === "ArrowUp" ? (e.preventDefault(), p((e) => Math.max(e - 1, 0))) : e.key === "Enter" && v > 0 ? (e.preventDefault(), b(f)) : e.key === "Escape" && (d(!1), l(""));
				}
			}),
			x && /* @__PURE__ */ Z(c, {
				gap: "none",
				role: "listbox",
				"data-ui-listbox": "graph-search",
				id: h,
				"aria-label": "Matches",
				className: "absolute left-0 top-[calc(100%+6px)] z-[120] max-h-[340px] w-[290px] overflow-y-auto rounded-lg border border-border bg-surface py-1 shadow-md",
				children: [
					g.map((e, t) => /* @__PURE__ */ X(fe, {
						id: `${h}-${t}`,
						active: f === t,
						onHighlight: () => p(t),
						onPick: () => b(t),
						primary: e.name,
						secondary: `${e.title} · ${e.department}`
					}, e.id)),
					_.length > 0 && /* @__PURE__ */ X(c, {
						gap: "none",
						className: "px-3 pb-1 pt-1.5",
						role: "presentation",
						children: /* @__PURE__ */ X(Go, { children: "Skills" })
					}),
					_.map((e, t) => {
						let n = g.length + t;
						return /* @__PURE__ */ X(fe, {
							id: `${h}-${n}`,
							active: f === n,
							onHighlight: () => p(n),
							onPick: () => b(n),
							primary: e.skill,
							secondary: `${e.personIds.length} people`
						}, e.skill);
					})
				]
			}),
			u && y && v === 0 && /* @__PURE__ */ X(c, {
				role: "status",
				className: "absolute left-0 top-[calc(100%+6px)] z-[120] w-[290px] rounded-lg border border-border bg-surface shadow-md",
				children: /* @__PURE__ */ X(r, {
					density: "compact",
					children: /* @__PURE__ */ X(F, {
						title: `No matches for "${s}"`,
						body: "Try a different name, title, department, or skill.",
						actionLabel: "Clear search",
						onAction: () => {
							l(""), d(!1);
						}
					})
				})
			})
		]
	});
}
//#endregion
//#region src/components/graph/org/PersonDetailCard.tsx
function qo(e) {
	let t = Date.parse(e);
	if (Number.isNaN(t)) return e;
	let n = Math.max(0, (Date.now() - t) / 1e3);
	return n < 60 ? "just now" : n < 3600 ? `${Math.floor(n / 60)}m ago` : n < 86400 ? `${Math.floor(n / 3600)}h ago` : n < 604800 ? `${Math.floor(n / 86400)}d ago` : new Date(t).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
function Jo({ person: e, evidence: r = [], loading: i = !1, error: a, onClose: o, onFocusPerson: u, onAsk: d, showInfluence: m = !1, formatTime: h = qo, askLabel: g = (e) => `Ask agent about ${so(e.name)} →`, className: _, "data-testid": v = "person-detail-card" }) {
	let y = q(() => e ? [...e.connections].filter((e) => e.otherPerson).sort((e, t) => t.strength - e.strength).slice(0, 8) : [], [e]), b = Math.max(...y.map((e) => e.strength), .001);
	return /* @__PURE__ */ X(f, {
		padding: "md",
		"data-testid": v,
		"aria-label": e ? `${e.name} details` : "Person details",
		role: "region",
		className: t("absolute right-3 top-3 z-[60] max-h-[calc(100%-24px)] w-[300px] overflow-y-auto shadow-lg", _),
		children: /* @__PURE__ */ Z(c, {
			gap: "md",
			children: [/* @__PURE__ */ Z(l, {
				gap: "sm",
				justify: "between",
				align: "start",
				wrap: !1,
				children: [/* @__PURE__ */ Z(c, {
					gap: "none",
					className: "min-w-0 flex-1",
					children: [
						i && !e && /* @__PURE__ */ X(R, {
							label: "Loading…",
							spinnerSize: "sm"
						}),
						a && /* @__PURE__ */ X(oe, {
							tone: "error",
							children: a
						}),
						e && /* @__PURE__ */ X(se, {
							title: e.name,
							subtitle: e.department ? `${e.title} · ${e.department}` : e.title
						})
					]
				}), /* @__PURE__ */ X(p, {
					"aria-label": "Close details",
					size: "sm",
					variant: "ghost",
					onClick: o,
					children: /* @__PURE__ */ X(S, { size: 14 })
				})]
			}), e && /* @__PURE__ */ Z(Ne, { children: [
				/* @__PURE__ */ X(ve, {
					size: "sm",
					items: [
						m && `influence ${e.influenceScore.toFixed(2)}`,
						`${e.connections.length} connections`,
						m && e.scoredAt ? `scored ${e.scoredAt.slice(0, 10)}` : null
					]
				}),
				e.skills.length > 0 && /* @__PURE__ */ Z(c, {
					gap: "xs",
					children: [/* @__PURE__ */ X(se, { title: "Skills" }), /* @__PURE__ */ X(l, {
						gap: "xs",
						wrap: !0,
						children: e.skills.map((e) => /* @__PURE__ */ X(s, {
							tone: "info",
							size: "xs",
							children: e
						}, e))
					})]
				}),
				y.length > 0 && /* @__PURE__ */ Z(c, {
					gap: "xs",
					children: [/* @__PURE__ */ X(se, { title: "Strongest connections" }), /* @__PURE__ */ X(c, {
						gap: "none",
						children: y.map((e, t) => {
							let n = e.otherPerson;
							return /* @__PURE__ */ X(he, {
								onClick: () => u(n.id),
								title: `Add ${n.name} to selection`,
								label: n.name,
								note: eo[e.type] ?? e.type,
								meter: /* @__PURE__ */ X(H, {
									value: e.strength / b,
									tone: "info",
									size: "sm",
									showLabel: !1,
									ariaLabel: `Connection strength ${e.strength.toFixed(2)}`
								})
							}, `${n.id}-${e.type}-${t}`);
						})
					})]
				}),
				r.length > 0 && /* @__PURE__ */ Z(c, {
					gap: "xs",
					children: [/* @__PURE__ */ X(se, {
						title: "Evidence",
						subtitle: `${r.length} documents`
					}), /* @__PURE__ */ X(c, {
						gap: "xs",
						children: r.slice(0, 6).map((e) => /* @__PURE__ */ Z(c, {
							gap: "none",
							className: "min-w-0",
							children: [/* @__PURE__ */ Z(l, {
								gap: "xs",
								align: "center",
								wrap: !1,
								children: [
									/* @__PURE__ */ X(s, {
										size: "xs",
										uppercase: !0,
										children: e.source || "doc"
									}),
									/* @__PURE__ */ X("span", {
										title: e.title,
										className: "min-w-0 flex-1 truncate text-[11px] text-text-primary",
										children: e.title
									}),
									e.mentionCount > 1 && /* @__PURE__ */ Z("span", {
										className: "shrink-0 text-[10px] tabular-nums text-text-tertiary",
										children: ["×", e.mentionCount]
									})
								]
							}), /* @__PURE__ */ X(ve, {
								size: "xs",
								items: [e.ingestedAt ? h(e.ingestedAt) : null]
							})]
						}, e.id))
					})]
				}),
				/* @__PURE__ */ X(n, {
					variant: "primary",
					size: "sm",
					fullWidth: !0,
					onClick: () => d(e.id),
					children: g(e)
				})
			] })]
		})
	});
}
//#endregion
//#region src/components/graph/org/connectionPath.ts
var Yo = {
	collaborates: "collaborates with",
	mentors: "mentors",
	reports_to: "reports to",
	expert_in_common: "shares expertise with"
};
function Xo(e, t, n, r) {
	if (n === r) return null;
	let i = new Map(e.map((e) => [e.id, e]));
	if (!i.has(n) || !i.has(r)) return null;
	let a = /* @__PURE__ */ new Map(), o = (e, t, n) => {
		let r = a.get(e);
		r ? r.push({
			other: t,
			type: n
		}) : a.set(e, [{
			other: t,
			type: n
		}]);
	};
	for (let e of t) o(e.source, e.target, e.type), o(e.target, e.source, e.type);
	let s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set([n]), l = [n], u = !1;
	for (; l.length > 0 && !u;) {
		let e = [];
		for (let t of l) {
			for (let { other: n, type: i } of a.get(t) ?? []) if (!c.has(n)) {
				if (c.add(n), s.set(n, {
					from: t,
					type: i
				}), n === r) {
					u = !0;
					break;
				}
				e.push(n);
			}
			if (u) break;
		}
		l = e;
	}
	if (!u) return null;
	let d = [], f = r;
	for (; f !== n;) {
		let e = s.get(f);
		d.unshift({
			person: i.get(f),
			viaType: e.type
		}), f = e.from;
	}
	return d.unshift({
		person: i.get(n),
		viaType: ""
	}), d;
}
//#endregion
//#region src/components/graph/org/ConnectionPathStrip.tsx
function Zo({ path: e, onHighlightPath: t }) {
	let r = e.length - 2;
	return /* @__PURE__ */ Z(Wo, {
		"aria-label": "Connection path",
		"data-testid": "connection-path-strip",
		children: [
			/* @__PURE__ */ X("span", {
				className: "whitespace-nowrap font-semibold text-primary",
				children: r === 0 ? "Directly connected" : `Connected via ${r} ${r === 1 ? "person" : "people"}`
			}),
			/* @__PURE__ */ X(l, {
				gap: "xs",
				align: "center",
				wrap: !0,
				className: "min-w-0",
				children: e.map((t, n) => /* @__PURE__ */ Z(l, {
					gap: "xs",
					align: "center",
					wrap: !1,
					as: "span",
					children: [n > 0 && /* @__PURE__ */ Z("span", {
						className: "whitespace-nowrap text-[10px] text-text-tertiary",
						children: [
							"—",
							Yo[t.viaType] ?? t.viaType,
							"→"
						]
					}), /* @__PURE__ */ X("span", {
						className: n === 0 || n === e.length - 1 ? "whitespace-nowrap font-bold" : "whitespace-nowrap font-medium",
						children: t.person.name
					})]
				}, t.person.id))
			}),
			r > 0 && /* @__PURE__ */ X("span", {
				className: "ml-auto",
				children: /* @__PURE__ */ X(n, {
					variant: "primary",
					size: "sm",
					onClick: () => t(e.map((e) => e.person.id)),
					children: "Show path on graph"
				})
			})
		]
	});
}
//#endregion
//#region src/components/graph/org/DepartmentChips.tsx
function Qo({ departments: e, people: t, activeDepartment: n, onToggle: r, className: i }) {
	let a = q(() => ao(t), [t]);
	return /* @__PURE__ */ X(l, {
		gap: "xs",
		align: "center",
		wrap: !0,
		as: "span",
		className: i,
		"data-testid": "department-chips",
		children: e.map((e) => {
			let t = a.get(e.name) ?? [];
			if (t.length === 0) return null;
			let i = n === e.name;
			return /* @__PURE__ */ Z(U, {
				active: i,
				color: e.color,
				dot: !0,
				size: "sm",
				onClick: () => r(i ? null : e.name, t),
				children: [e.name, /* @__PURE__ */ X("span", {
					className: "ml-1 text-[10px] tabular-nums text-text-tertiary",
					children: t.length
				})]
			}, e.id);
		})
	});
}
//#endregion
//#region src/components/graph/org/DepartmentInsightStrip.tsx
function $o({ department: e, people: t, onFocusPerson: r, busFactorFindings: i, busFactorFindingsUnavailable: a, findingHref: o = po, onNavigate: s }) {
	let { members: c, topSkills: u, atRisk: d } = q(() => e ? oo(t, e) : {
		members: t,
		topSkills: [],
		...lo(t)
	}, [e, t]), f = (e) => (t) => {
		!s || t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || (t.preventDefault(), s(e, t));
	};
	return /* @__PURE__ */ Z(Wo, {
		"aria-label": e ? `${e} insight` : "Org-wide rare skills",
		"data-testid": "department-insight-strip",
		children: [
			/* @__PURE__ */ X("span", {
				className: "whitespace-nowrap font-bold",
				children: e ? /* @__PURE__ */ Z(Ne, { children: [
					e,
					" · ",
					c.length,
					" people"
				] }) : "Rare skills · org-wide"
			}),
			u.length > 0 && /* @__PURE__ */ Z(l, {
				gap: "xs",
				align: "center",
				wrap: !0,
				as: "span",
				className: "text-text-secondary",
				children: [/* @__PURE__ */ X(Go, { children: "Top skills" }), u.map(([e, t]) => /* @__PURE__ */ Z("span", {
					className: "whitespace-nowrap",
					children: [
						e,
						" ",
						/* @__PURE__ */ Z("span", {
							className: "text-[10px] tabular-nums text-text-tertiary",
							children: [
								"(",
								t,
								")"
							]
						})
					]
				}, e))]
			}),
			d.length > 0 && /* @__PURE__ */ Z(l, {
				gap: "xs",
				align: "center",
				wrap: !0,
				as: "span",
				children: [/* @__PURE__ */ X(Go, {
					tone: "warning",
					children: "⚠ rare skills"
				}), d.map(({ skill: e, holder: t, holderCount: a }) => {
					let s = i ? go(i, e) : void 0, c = s !== null, u = c ? o(e, s?.id) : "";
					return /* @__PURE__ */ Z(l, {
						gap: "none",
						align: "center",
						as: "span",
						className: "whitespace-nowrap",
						children: [/* @__PURE__ */ Z(n, {
							variant: "ghost",
							size: "sm",
							className: "text-warning",
							title: `${e} — only ${a} ${a === 1 ? "person" : "people"} org-wide. Click to focus ${t.name}.`,
							onClick: () => r(t.id),
							children: [
								e,
								" · ",
								so(t.name)
							]
						}), c ? /* @__PURE__ */ X(I, {
							href: u,
							onClick: f(u),
							title: s ? `Open the bus-factor finding the sweep filed for ${e}` : `See the bus-factor finding for ${e}`,
							className: "text-[11px]",
							children: "finding →"
						}) : /* @__PURE__ */ X("span", {
							className: "text-[11px] italic text-text-tertiary",
							title: `The scheduled bus-factor sweep hasn't flagged ${e} — this read is live from the graph, the sweep runs on a schedule, and they can disagree.`,
							children: "not on the sweep yet"
						})]
					}, `${e}-${t.id}`);
				})]
			}),
			d.length > 0 && a && /* @__PURE__ */ X(ve, {
				size: "xs",
				tone: "secondary",
				items: ["Could not read the bus-factor sweep — showing every rare skill from the live graph instead."]
			})
		]
	});
}
//#endregion
//#region src/components/search/recordMarks.tsx
var es = (e) => `${e.type}:${e.id}`, ts = {
	person: "People",
	initiative: "Initiatives",
	work: "Work",
	decision: "Decisions",
	knowledge: "Knowledge",
	recording: "Recordings",
	asset: "Agent library",
	run: "Runs",
	proposal: "Runbook proposals",
	bot: "Bots",
	message: "Messages"
}, ns = /* @__PURE__ */ new Set([
	"blocked",
	"failed",
	"at_risk",
	"error",
	"cancelled",
	"canceled"
]), rs = /* @__PURE__ */ new Set([
	"open",
	"in_progress",
	"active",
	"published",
	"running",
	"todo"
]);
function is(e) {
	let t = (e ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_");
	return ns.has(t) ? "danger" : rs.has(t) ? "success" : "neutral";
}
function as(e) {
	let t = e.replace(/[_-]+/g, " ").trim();
	return t.charAt(0).toUpperCase() + t.slice(1);
}
var os = {
	initiative: {
		tone: "info",
		icon: (e) => /* @__PURE__ */ X(m, { size: e })
	},
	work: {
		tone: "info",
		icon: (e) => /* @__PURE__ */ X(T, { size: e })
	},
	decision: {
		tone: "warning",
		icon: (e) => /* @__PURE__ */ X(w, { size: e })
	},
	knowledge: {
		tone: "accent",
		icon: (e) => /* @__PURE__ */ X(h, { size: e })
	},
	recording: {
		tone: "info",
		icon: (e) => /* @__PURE__ */ X(E, { size: e })
	},
	asset: {
		tone: "success",
		icon: (e) => /* @__PURE__ */ X(k, { size: e })
	},
	run: {
		tone: "success",
		icon: (e) => /* @__PURE__ */ X(O, { size: e })
	},
	proposal: {
		tone: "caution",
		icon: (e) => /* @__PURE__ */ X(y, { size: e })
	},
	bot: {
		tone: "accent",
		icon: (e) => /* @__PURE__ */ X(b, { size: e })
	},
	message: {
		tone: "neutral",
		icon: (e) => /* @__PURE__ */ X(x, { size: e })
	}
}, ss = {
	tone: "neutral",
	icon: (e) => /* @__PURE__ */ X(h, { size: e })
};
function cs(e) {
	return (Object.prototype.hasOwnProperty.call(os, e) ? os[e] : void 0) ?? ss;
}
function ls({ record: e, size: t = 32 }) {
	if (e.type === "person") return /* @__PURE__ */ X("span", {
		"aria-hidden": !0,
		className: "inline-flex shrink-0",
		children: /* @__PURE__ */ X(V, {
			name: e.title,
			src: e.avatarUrl,
			size: t,
			showTitle: !1
		})
	});
	let n = cs(e.type), r = e.type === "work" && is(e.status) === "danger", i = Math.round(t / 2);
	return /* @__PURE__ */ X("span", {
		"aria-hidden": !0,
		className: "inline-flex shrink-0",
		"data-record-mark": e.type,
		children: /* @__PURE__ */ X(V, {
			name: e.title,
			size: t,
			tone: r ? "danger" : n.tone,
			icon: r ? /* @__PURE__ */ X(v, { size: i }) : n.icon(i),
			showTitle: !1
		})
	});
}
function us({ status: e, className: t }) {
	let n = is(e);
	return /* @__PURE__ */ X("span", {
		className: t,
		"data-testid": "record-status",
		"data-tone": n,
		children: /* @__PURE__ */ X(ae, {
			color: o(n),
			label: as(e),
			className: "whitespace-nowrap"
		})
	});
}
//#endregion
//#region src/components/search/RecordGraphCard.tsx
var ds = 6, fs = (e, t, n) => `${e} ${e === 1 ? t : n}`;
function ps(e, t) {
	return `${fs(e, "record", "records")} · ${fs(t, "connection", "connections")}`;
}
function ms({ records: e, edges: r, selectedKeys: i, title: a = "Connections", summary: o, expanded: s, onToggleExpanded: c, onOpen: u, onSelectionChange: p, onOpenRecord: m, onAskSelection: h, height: v = 320, className: y, "data-testid": b = "record-graph-card" }) {
	let [x, S] = Y(!1), [w, T] = Y([]), E = s ?? x, D = i ?? w, O = q(() => new Map(e.map((e) => [Zi(e), e])), [e]), k = q(() => r.filter((e) => O.has(e.source) && O.has(e.target)), [r, O]), A = k.length > 0, j = q(() => {
		let e = D.map((e) => O.get(e)).filter((e) => !!e);
		if (e.length) return e;
		let t = /* @__PURE__ */ new Map();
		for (let e of k) t.set(e.source, (t.get(e.source) ?? 0) + 1), t.set(e.target, (t.get(e.target) ?? 0) + 1);
		return [...t.entries()].sort((e, t) => t[1] - e[1]).map(([e]) => O.get(e)).filter(Boolean);
	}, [
		D,
		O,
		k
	]), M = j.slice(0, ds), N = j.length - M.length, P = () => {
		let e = !E;
		s === void 0 && S(e), c?.(e);
	}, F = (e) => {
		i === void 0 && T(e), p?.(e);
	}, I = A ? o ?? ps(e.length, k.length) : "No recorded connections", L = E && A, R = { height: v };
	return /* @__PURE__ */ Z(f, {
		"data-testid": b,
		"data-expanded": L ? "true" : "false",
		role: "region",
		"aria-label": a,
		className: t("flex min-w-0 flex-col", y),
		children: [/* @__PURE__ */ Z(l, {
			gap: "sm",
			align: "center",
			wrap: !1,
			className: "min-h-12 px-3 py-2",
			"data-testid": `${b}-header`,
			children: [
				/* @__PURE__ */ X("span", {
					"aria-hidden": "true",
					className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary-bg text-primary",
					children: /* @__PURE__ */ X(_, { size: 16 })
				}),
				/* @__PURE__ */ X(d, {
					as: "span",
					className: "shrink-0 text-sm font-semibold text-text-primary",
					children: a
				}),
				/* @__PURE__ */ X(d, {
					as: "span",
					className: "min-w-0 flex-1 truncate text-xs text-text-secondary",
					"data-testid": `${b}-summary`,
					children: I
				}),
				A && M.length > 0 && /* @__PURE__ */ Z(l, {
					gap: "none",
					align: "center",
					wrap: !1,
					className: "relative shrink-0 -space-x-1.5",
					role: "list",
					"aria-label": D.length ? "Selected records" : "Most connected records",
					"data-testid": `${b}-marks`,
					children: [M.map((e) => /* @__PURE__ */ Z("span", {
						role: "listitem",
						title: e.title,
						className: "relative inline-flex rounded-full ring-2 ring-surface",
						children: [/* @__PURE__ */ X(ls, {
							record: e,
							size: 22
						}), /* @__PURE__ */ X("span", {
							className: "sr-only",
							children: e.title
						})]
					}, Zi(e))), N > 0 && /* @__PURE__ */ Z(d, {
						as: "span",
						className: "pl-2.5 text-xs text-text-tertiary",
						children: ["+", N]
					})]
				}),
				/* @__PURE__ */ Z(l, {
					gap: "xs",
					align: "center",
					wrap: !1,
					className: "ml-auto shrink-0",
					children: [A && /* @__PURE__ */ Z(n, {
						size: "sm",
						variant: "ghost",
						className: "inline-flex shrink-0 items-center gap-1 whitespace-nowrap",
						"aria-expanded": L,
						onClick: P,
						"data-testid": `${b}-toggle`,
						children: [L ? "Collapse" : "Expand", /* @__PURE__ */ X(C, {
							size: 14,
							dir: L ? "up" : "down",
							"aria-hidden": "true"
						})]
					}), u && /* @__PURE__ */ Z(n, {
						size: "sm",
						variant: "secondary",
						className: "inline-flex shrink-0 items-center gap-1 whitespace-nowrap",
						onClick: u,
						"data-testid": `${b}-open`,
						children: ["Open graph", /* @__PURE__ */ X(g, {
							size: 14,
							"aria-hidden": "true"
						})]
					})]
				})
			]
		}), L && /* @__PURE__ */ X("div", {
			className: "flex min-h-0 flex-col border-t border-border px-2",
			style: R,
			"data-testid": `${b}-canvas`,
			children: /* @__PURE__ */ X($a, {
				records: e,
				edges: r,
				selectedKeys: D,
				focusKeys: D,
				onSelectionChange: F,
				...h ? { onAskSelection: h } : {},
				...m ? { onOpenRecord: m } : {},
				"aria-label": `${a} graph`,
				"data-testid": `${b}-graph`
			})
		})]
	});
}
//#endregion
export { Ci as $, so as A, Mt as At, Ii as B, $e as Bt, eo as C, nn as Ct, xo as D, Rt as Dt, to as E, qt as Et, lo as F, Dt as Ft, Qi as G, st as Gt, Pi as H, tt as Ht, co as I, Ot as It, Yi as J, ha as K, po as L, pt as Lt, So as M, At as Mt, ao as N, Et as Nt, oo as O, Lt as Ot, bo as P, kt as Pt, yi as Q, io as R, bt as Rt, To as S, Qt as St, uo as T, Yt as Tt, Ni as U, ot as Ut, Fi as V, et as Vt, Xi as W, nt as Wt, xi as X, Zi as Y, bi as Z, Fo as _, yn as _t, us as a, jr as at, Co as b, tn as bt, is as c, xr as ct, Zo as d, rr as dt, ci as et, Yo as f, Vn as ft, Ho as g, xn as gt, Ko as h, Pn as ht, ls as i, Mr as it, ho as j, jt, go as k, Pt as kt, $o as l, sr as lt, Jo as m, kn as mt, ps as n, vi as nt, es as o, Cr as ot, Xo as p, An as pt, Ji as q, ts as r, ii as rt, as as s, Er as st, ms as t, fi as tt, Qo as u, ar as ut, Mo as v, dn as vt, fo as w, Xt as wt, Eo as x, Zt as xt, No as y, ln as yt, $a as z, gt as zt };
