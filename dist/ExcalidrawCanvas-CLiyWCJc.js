import { t as e } from "./usePrefersReducedMotion-Cllucr7i.js";
import { f as t } from "./Button-CNs6s-fA.js";
import { a as n, c as r, i, o as a, r as o, s } from "./camera-hv1UeVcU.js";
import { useCallback as c, useEffect as l, useMemo as u, useRef as d, useState as f } from "react";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
import { flushSync as ee } from "react-dom";
import { CaptureUpdateAction as h, Excalidraw as g, Footer as te, reconcileElements as _ } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import { useCollaborativeDiagram as v } from "@connorhoehn/realtime-modules/adapters/excalidraw";
var ne = .8, y = .94, b = 80, x = 84;
function S(e) {
	return e > 0 ? Math.min(1, e) : 0;
}
function C(e, t, n) {
	return [(t + e.scrollX) * e.zoom, (n + e.scrollY) * e.zoom];
}
function w(e) {
	let t = [], n = 0;
	return e.forEach(([r, i], a) => {
		a > 0 && (n += Math.hypot(r - e[a - 1][0], i - e[a - 1][1])), t.push(n);
	}), {
		points: e,
		upTo: t,
		length: n
	};
}
function T(e, t) {
	let { points: n, upTo: r, length: i } = e, a = S(t) * i, o = 1;
	for (; o < n.length - 1 && r[o] < a;) o += 1;
	let [s, c] = n[o - 1], [l, u] = n[o], d = r[o] - r[o - 1];
	if (d === 0) return {
		x: s,
		y: c,
		nx: 0,
		ny: 0
	};
	let f = (a - r[o - 1]) / d;
	return {
		x: s + (l - s) * f,
		y: c + (u - c) * f,
		nx: (u - c) / d,
		ny: (s - l) / d
	};
}
function E(e) {
	let t = e.map((e) => e.points.join(" ")), n = /* @__PURE__ */ new Map();
	return e.forEach((e, r) => {
		if (S(e.rate) === 0) return;
		let i = n.get(t[r]) ?? /* @__PURE__ */ new Set();
		n.set(t[r], i.add(e.kind));
	}), e.map((e, r) => (n.get(t[r])?.size ?? 0) < 2 ? 0 : e.kind === "read" ? -1 : 1);
}
function D(e, t, n) {
	let r = T(e, t), i = T(e, n), a = e.points.filter((r, i) => e.upTo[i] > t * e.length && e.upTo[i] < n * e.length);
	return [
		[r.x, r.y],
		...a,
		[i.x, i.y]
	];
}
function O(e, t = 480) {
	let n = 0, r = e.map(({ length: e, rate: t }) => {
		let r = S(t);
		if (r === 0 || !(e > 0)) return {
			speed: 0,
			perSecond: 0
		};
		let i = b + 140 * r, a = x + -66 * r;
		return n += e / a, {
			speed: i,
			perSecond: i / a
		};
	});
	return n <= t ? r : r.map((e) => ({
		...e,
		perSecond: e.perSecond * t / n
	}));
}
function re(e = 0) {
	return {
		dots: [],
		due: e,
		failDue: 0
	};
}
function k(e, t, n, r, i) {
	if (t.perSecond === 0) {
		e.dots = [];
		return;
	}
	let a = t.speed * r / n.length, o = S(n.failing);
	e.dots = e.dots.filter((t) => (t.at += a, t.fails === void 0 && t.at >= .06 && (e.failDue += o, t.fails = e.failDue >= 1 - 1e-9, t.fails && (e.failDue = Math.max(0, e.failDue - 1))), t.at < (t.fails ? y : 1))), e.due += t.perSecond * r;
	let s = i - e.dots.length;
	for (; e.due >= 1;) {
		--e.due;
		let r = e.due / t.perSecond * t.speed / n.length;
		s > 0 && r < .06 && (e.dots.push({ at: r }), --s);
	}
}
function ie(e) {
	return !e.fails || e.at <= ne ? 1 : S((y - e.at) / .1399999999999999);
}
function ae({ width: e, height: t, roundness: n }) {
	if (!n) return 0;
	let r = Math.min(Math.abs(e), Math.abs(t)) / 4;
	return n.type === 3 ? Math.min(r, n.value ?? 32) : r;
}
function oe(e, t) {
	let n = (e, t) => Math.abs(e - t) < 1, r = e.find((e) => !e.isDeleted && (e.type === "rectangle" || e.type === "ellipse" || e.type === "diamond") && n(e.x, t.x) && n(e.y, t.y) && n(e.width, t.width) && n(e.height, t.height));
	if (!r) return {
		shape: "rectangle",
		radius: 14,
		gap: 8
	};
	let i = r.roughness || r.type === "diamond" && r.roundness ? 7 : 0;
	return {
		shape: r.type,
		radius: ae(r) + i,
		gap: i
	};
}
var se = /* @__PURE__ */ new Set([
	"rectangle",
	"ellipse",
	"diamond"
]);
function ce(e, t, n) {
	let r = (t.elementIds ?? []).flatMap((t) => e.get(t) ?? []).filter((e) => !e.isDeleted), i = r.some((e) => se.has(e.type) && e.strokeColor !== "transparent"), a = r.flatMap((e) => {
		if (e.type !== "line" || !e.points || e.points.length < 2) return [];
		let t = e.points.map(([t, n]) => [e.x + t, e.y + n]), [n, r] = [t[0], t[t.length - 1]];
		return [{
			points: t,
			closed: Math.hypot(n[0] - r[0], n[1] - r[1]) < 1,
			width: e.strokeWidth ?? 1
		}];
	});
	return i || a.length === 0 ? {
		edge: oe([...e.values()], t.box),
		lines: [],
		words: []
	} : {
		edge: null,
		lines: a,
		words: r.flatMap((e) => {
			if (e.type !== "text" || !e.text) return [];
			let t = Math.min(e.width, Math.max(...e.text.split("\n").map((t) => n(t, e.fontSize ?? 16))));
			return [{
				x: e.textAlign === "center" ? e.x + (e.width - t) / 2 : e.x,
				y: e.y,
				width: t,
				height: e.height
			}];
		})
	};
}
function A(e) {
	return [...e.values()].flatMap((t) => {
		let n = t.type === "text" && !t.isDeleted && t.containerId ? e.get(t.containerId) : void 0;
		if (!n || n.isDeleted || n.type !== "arrow" && n.type !== "line") return [];
		let { width: r, height: i } = t, a = n.points ?? [], [o, s] = [a[Math.ceil(a.length / 2) - 1], a[Math.floor(a.length / 2)]];
		return !o || !s ? [{
			x: t.x,
			y: t.y,
			width: r,
			height: i
		}] : [{
			x: n.x + (o[0] + s[0] - r) / 2,
			y: n.y + (o[1] + s[1] - i) / 2,
			width: r,
			height: i
		}];
	});
}
function le(e, t, n) {
	return e?.state === t ? e : {
		state: t,
		since: n,
		from: e?.state ?? null
	};
}
var j = 1100, M = 700, N = 1100, P = N * 2, ue = 300, F = (e, t) => .5 - .5 * Math.cos(2 * Math.PI * e / t);
function de({ state: e, since: t, from: n }, r, i) {
	let a = r - t;
	return i ? {
		ok: 0,
		busy: .5,
		over: .75,
		down: .75
	}[e] : e === "ok" ? n !== "busy" && a < j ? .75 * Math.sin(Math.PI * Math.max(0, a) / j) : 0 : e === "down" ? .55 + .45 * Math.max(0, 1 - a / M) ** 2 : Math.min(1, a / ue) * (e === "over" ? .3 + .6 * F(r, N) : .15 + .55 * F(r, P));
}
function fe({ state: e, since: t, from: n }, r) {
	return e === "busy" || e === "over" || r - t < (e === "down" ? M : j) + 50 && (e !== "ok" || n !== "busy");
}
//#endregion
//#region src/components/diagram/paintTraffic.ts
function pe(e, t) {
	let n = getComputedStyle(e), r = (e) => n.getPropertyValue(e).trim() || "currentColor", i = r("--color-danger"), a = r("--color-danger-fg");
	return {
		kind: {
			read: r("--color-info"),
			write: r("--color-accent")
		},
		failing: i,
		state: {
			ok: r("--color-success"),
			busy: r("--color-warning"),
			over: i,
			down: i
		},
		ink: {
			ok: r("--color-text-primary"),
			busy: r("--color-warning-fg"),
			over: a,
			down: a
		},
		surface: t === "dark" ? "rgb(18 18 18)" : "white",
		track: r("--color-border-emphasis"),
		font: n.fontFamily || "sans-serif"
	};
}
var I = (e, t, n) => Math.min(n, Math.max(t, e)), L = {
	ok: 0,
	busy: 1,
	over: 2,
	down: 3
};
function R(e, t, n, { flow: r, line: i, side: a }, o) {
	let s = I(4.5 * t.zoom, 2.75, 7), c = a * (s + 1.5), l = (a) => {
		e.beginPath();
		for (let n of o) {
			if (!!n.fails !== a) continue;
			let o = T(i, n.at), [l, u] = C(t, o.x, o.y), d = l + o.nx * c, f = u + o.ny * c, p = s * ie(n);
			r.kind === "write" ? e.rect(d - p * .9, f - p * .9, p * 1.8, p * 1.8) : (e.moveTo(d + p, f), e.arc(d, f, p, 0, Math.PI * 2));
		}
		e.strokeStyle = n.surface, e.lineWidth = 2, e.stroke(), e.fillStyle = a ? n.failing : n.kind[r.kind], e.fill();
	};
	l(!1), l(!0);
}
function z(e, t, n, { flow: r, line: i, side: a }) {
	let o = S(r.rate);
	if (o === 0 || i.length === 0) return;
	let s = 2 + 2 * o, c = a * (s / 2 + 1.5), l = S(r.failing), u = l === 0 ? 1 : 1 - I(l, .15, .94), d = (n, r, a) => {
		e.beginPath(), D(i, n, r).forEach((n, r, i) => {
			if (r === 0) return;
			let a = i[r - 1], o = Math.hypot(n[0] - a[0], n[1] - a[1]) || 1, s = (n[1] - a[1]) / o * c, l = (a[0] - n[0]) / o * c, [u, d] = C(t, a[0], a[1]), [f, p] = C(t, n[0], n[1]);
			r === 1 ? e.moveTo(u + s, d + l) : e.lineTo(u + s, d + l), e.lineTo(f + s, p + l);
		}), e.strokeStyle = a, e.lineWidth = s, e.stroke();
	};
	e.setLineDash(r.kind === "read" ? [9, 5] : [3, 4]), d(0, u, n.kind[r.kind]), u < 1 && d(u, 1, n.failing), e.setLineDash([]);
}
function B(e, t, n, r) {
	for (let i of r) {
		let [r, a] = C(t, i.x, i.y);
		e.beginPath(), e.rect(0, 0, n.width, n.height), e.roundRect(r - 3, a - 1, i.width * t.zoom + 6, i.height * t.zoom + 2, 4), e.clip("evenodd");
	}
}
function V(e, t, n, r, i) {
	let a = i.map(({ node: e, form: n, glow: r }) => {
		let [i, a] = C(t, e.box.x, e.box.y), o = n.edge?.gap ? I(n.edge.gap * t.zoom, 3, 9) : 0;
		return {
			node: e,
			form: n,
			glow: r,
			x: i - o,
			y: a - o,
			width: e.box.width * t.zoom + o * 2,
			height: e.box.height * t.zoom + o * 2
		};
	}).filter((e) => e.x + e.width > -80 && e.y + e.height > -60 && e.x < n.width + 80 && e.y < n.height).sort((e, t) => L[e.node.state] - L[t.node.state]);
	for (let n of a) e.save(), e.lineJoin = "round", e.lineCap = "round", n.form.edge ? ge(e, t, r, n, n.form.edge) : G(e, t, r, n), e.restore(), K(e, t, r, n);
	for (let n of a) ve(e, t, r, n);
}
var H = 2e4;
function me(e, t, { spread: n, blur: r, alpha: i }, a) {
	let o = e.canvas.width / Math.max(1, e.canvas.clientWidth);
	e.save(), e.globalAlpha = i, e.strokeStyle = t, e.shadowColor = t, e.shadowBlur = r * o, e.shadowOffsetX = H * o, e.translate(-2e4, 0), e.lineWidth = n, a(), e.stroke(), e.restore();
}
function U(e, t, { x: n, y: r, width: i, height: a }, o) {
	if (e.beginPath(), t.shape === "ellipse") {
		e.ellipse(n + i / 2, r + a / 2, i / 2, a / 2, 0, 0, Math.PI * 2);
		return;
	}
	if (t.shape === "diamond") {
		e.moveTo(n + i / 2, r), e.lineTo(n + i, r + a / 2), e.lineTo(n + i / 2, r + a), e.lineTo(n, r + a / 2), e.closePath();
		return;
	}
	let s = Math.min(t.radius * o, i / 2, a / 2);
	e.moveTo(n + s, r), e.lineTo(n + i - s, r), e.quadraticCurveTo(n + i, r, n + i, r + s), e.lineTo(n + i, r + a - s), e.quadraticCurveTo(n + i, r + a, n + i - s, r + a), e.lineTo(n + s, r + a), e.quadraticCurveTo(n, r + a, n, r + a - s), e.lineTo(n, r + s), e.quadraticCurveTo(n, r, n + s, r), e.closePath();
}
var he = (e) => I(6 * e, 4, 7);
function W(e, t, n, { x: r, y: i, width: a, height: o }, s) {
	e.save(), e.clip(), e.globalAlpha = s, e.fillStyle = t.surface, e.fillRect(r, i, a, o), e.globalAlpha = .3, e.strokeStyle = n, e.lineWidth = 1.5, e.beginPath();
	for (let t = 0; t < a + o; t += 7) e.moveTo(r + t, i), e.lineTo(r + t - o, i + o);
	e.stroke(), e.restore();
}
function ge(e, t, n, r, i) {
	let { node: a, glow: o } = r, s = n.state[a.state];
	a.state === "down" && (U(e, i, r, t.zoom), W(e, n, s, r, .3)), !(o <= 0) && (me(e, s, {
		spread: 8 * t.zoom,
		blur: 16 * t.zoom,
		alpha: o
	}, () => U(e, i, r, t.zoom)), e.strokeStyle = s, U(e, i, r, t.zoom), e.globalAlpha = Math.min(1, o * 1.2), e.lineWidth = 2, e.stroke());
}
function G(e, t, n, r) {
	let { node: i, form: a, glow: o } = r, { zoom: s } = t, c = n.state[i.state], l = (n) => n.forEach(([n, r], i) => {
		let [a, o] = C(t, n, r);
		i === 0 ? e.moveTo(a, o) : e.lineTo(a, o);
	});
	if (e.strokeStyle = c, o > 0 && me(e, c, {
		spread: 12 * s,
		blur: 18 * s,
		alpha: o
	}, () => {
		e.beginPath();
		for (let t of a.lines) l(t.points), t.closed && e.closePath();
	}), i.state === "down") {
		e.beginPath();
		for (let e of a.lines) e.closed && l(e.points);
		W(e, n, c, r, .55);
	}
	let u = i.state === "down" ? 1 : Math.min(1, o * 1.3);
	if (!(u <= 0)) {
		e.globalAlpha = u;
		for (let t of a.lines) e.beginPath(), l(t.points), t.closed && e.closePath(), e.lineWidth = t.width * s, e.stroke();
	}
}
var _e = 88;
function K(e, t, n, { node: r, form: i, ...a }) {
	if (r.load === null) return;
	let o = i.edge ? a.width : Math.min(a.width, _e * t.zoom), s = a.x + (a.width - o) / 2, c = he(t.zoom), l = a.y + a.height + 5, u = (t, n, r, i) => {
		e.beginPath(), e.roundRect(t - r, l - r, n + r * 2, c + r * 2, c / 2 + r), e.fillStyle = i, e.fill();
	};
	u(s, o, 1.5, n.surface), u(s, o, 0, n.track);
	let d = S(r.load) * o;
	d > 0 && u(s, Math.max(c, d), 0, n.state[r.state]);
}
function ve(e, t, n, { node: r, x: i, y: a, width: o, height: s }) {
	if (!r.text) return;
	let c = I(14 * t.zoom, 12, 18);
	e.font = `${r.state === "over" || r.state === "down" ? 600 : 500} ${c}px ${n.font}`, e.textAlign = "center", e.textBaseline = "middle";
	let l = Math.ceil(e.measureText(r.text).width / 8) * 8 + 10, u = c + 6, d = i + o / 2, f = a + s + (r.load === null ? 5 : 5 + he(t.zoom) + 4);
	e.globalAlpha = .92, e.fillStyle = n.surface, e.beginPath();
	let p = r.load === null ? 0 : 4;
	e.roundRect(d - l / 2, f - p, l, u + p, 4), e.fill(), e.globalAlpha = 1, e.fillStyle = n.ink[r.state], e.fillText(r.text, d, f + u / 2 + .5);
}
//#endregion
//#region src/components/diagram/DiagramTrafficLayer.tsx
var q = .1;
function J(e) {
	let t = e.flows.map((e) => w(e.points)), n = O(e.flows.map((e, n) => ({
		length: t[n].length,
		rate: e.rate
	}))), r = E(e.flows);
	return e.flows.map((e, i) => ({
		key: `${e.kind}:${e.id}`,
		flow: e,
		line: t[i],
		plan: n[i],
		side: r[i]
	}));
}
function ye({ traffic: t, readCamera: n, readElements: r, theme: i }) {
	let a = d(null), o = e(), s = d(t);
	s.current = t;
	let c = d(null);
	return l(() => {
		let e = a.current?.parentElement;
		e && (c.current = pe(e, i));
	}, [i]), l(() => {
		let e = a.current, t = e?.getContext("2d");
		if (!e || !t) return;
		let i = {
			width: e.clientWidth,
			height: e.clientHeight
		}, l = new ResizeObserver(() => {
			i.width = e.clientWidth, i.height = e.clientHeight;
		});
		l.observe(e);
		let u = /* @__PURE__ */ new Map(), d = [], f = [], p = [], m = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), h = (e, n) => (t.font = `${n}px sans-serif`, t.measureText(e).width), g = null, te = null, _ = 0, v = null, ne = [], y = (a) => {
			_ = requestAnimationFrame(y);
			let l = v === null ? 0 : Math.min(q, Math.max(0, a - v) / 1e3);
			v = a;
			let b = s.current, x = r();
			if ((b !== te || x !== g) && (x !== g && (ee = new Map(x.map((e, t) => [e.id ?? String(t), e])), p = A(ee)), f = b.nodes.map((e) => ({
				node: e,
				form: ce(ee, e, h)
			})), m = new Map(b.nodes.map((e) => [e.id, le(m.get(e.id), e.state, a)])), g = x), b !== te) {
				d = J(b), te = b;
				let e = new Set(d.map((e) => e.key));
				for (let t of u.keys()) e.has(t) || u.delete(t);
			}
			let S = !1;
			if (!o) {
				let e = 0;
				for (let t of u.values()) e += t.dots.length;
				d.forEach(({ key: t, flow: n, line: r, plan: i }, a) => {
					let o = u.get(t);
					o || (o = re(a * .618 % 1), u.set(t, o));
					let s = o.dots.length;
					k(o, i, {
						length: r.length,
						failing: n.failing
					}, l, 480 - e + s), e += o.dots.length - s, i.perSecond > 0 && (S = !0);
				});
				for (let e of m.values()) fe(e, a) && (S = !0);
			}
			let C = n(), w = c.current;
			if (!C || !w || i.width === 0 || i.height === 0) return;
			let T = window.devicePixelRatio || 1, E = [
				b,
				f,
				w,
				C.scrollX,
				C.scrollY,
				C.zoom,
				i.width,
				i.height,
				T
			];
			if (!S && E.every((e, t) => e === ne[t])) return;
			ne = E;
			let D = Math.round(i.width * T), O = Math.round(i.height * T);
			e.width !== D && (e.width = D), e.height !== O && (e.height = O), t.setTransform(T, 0, 0, T, 0, 0), t.clearRect(0, 0, i.width, i.height), t.save(), B(t, C, i, [...p, ...f.flatMap(({ form: e }) => e.words)]);
			for (let e of d) o ? z(t, C, w, e) : R(t, C, w, e, u.get(e.key)?.dots ?? []);
			t.restore(), V(t, C, i, w, f.map((e) => {
				let t = m.get(e.node.id);
				return {
					...e,
					glow: t ? de(t, a, o) : 0
				};
			}));
		}, b = () => {
			cancelAnimationFrame(_), v = null, document.hidden || (_ = requestAnimationFrame(y));
		};
		return b(), document.addEventListener("visibilitychange", b), () => {
			cancelAnimationFrame(_), document.removeEventListener("visibilitychange", b), l.disconnect();
		};
	}, [
		o,
		n,
		r
	]), /* @__PURE__ */ p("canvas", {
		ref: a,
		"aria-hidden": "true",
		"data-testid": "diagram-traffic",
		className: "pointer-events-none absolute inset-0 z-[3] h-full w-full"
	});
}
//#endregion
//#region src/components/diagram/partName.ts
var Y = /* @__PURE__ */ new Set([
	"rectangle",
	"ellipse",
	"diamond"
]);
function be(e, t, n) {
	let r = e.filter((e) => !e.isDeleted), i = (e) => t >= e.x && t <= e.x + e.width && n >= e.y && n <= e.y + e.height, a = r.filter((e) => (Y.has(e.type) || e.type === "text") && i(e)).at(-1), o = a?.groupIds ?? [];
	if (o.length === 0) return null;
	let s = r.filter((e) => e.groupIds?.[0] === o[0]), c = new Set(s.filter((e) => Y.has(e.type)).map((e) => e.id));
	if (c.size === 0) return null;
	let l = s.filter((e) => e.type === "text" && (!e.containerId || c.has(e.containerId)));
	return l.length !== 1 || a?.type === "text" && a.id !== l[0].id ? null : {
		editId: l[0].containerId ?? l[0].id,
		groupId: o[o.length - 1]
	};
}
//#endregion
//#region src/components/diagram/place.ts
var X = 20, xe = 4e3, Se = (e, t, n) => e.x < t.x + t.width + n && t.x < e.x + e.width + n && e.y < t.y + t.height + n && t.y < e.y + e.height + n;
function Ce(e) {
	let t = e.points ?? [], n = [];
	for (let r = 1; r < t.length; r += 1) {
		let [i, a] = t[r - 1], [o, s] = t[r], c = Math.max(1, Math.ceil(Math.hypot(o - i, s - a) / X));
		for (let t = 0; t <= c; t += 1) n.push({
			x: e.x + i + (o - i) * t / c,
			y: e.y + a + (s - a) * t / c,
			width: 0,
			height: 0
		});
	}
	return n;
}
function we(e) {
	return e.flatMap((e) => e.isDeleted || e.type === "frame" || e.type === "magicframe" ? [] : e.type === "arrow" || e.type === "line" ? Ce(e) : [{
		x: Math.min(e.x, e.x + e.width),
		y: Math.min(e.y, e.y + e.height),
		width: Math.abs(e.width),
		height: Math.abs(e.height)
	}]);
}
function Te({ width: e, height: t }, n, r, a) {
	let o = {
		x: n.x + (n.width - e) / 2,
		y: n.y + (n.height - t) / 2,
		width: e,
		height: t
	}, s = (e) => Math.hypot(e.x - o.x, e.y - o.y), c = null;
	for (let e = 0; e * X <= xe; e += 1) {
		let t = [], l = (e, n) => t.push({
			...o,
			x: o.x + e * X,
			y: o.y + n * X
		});
		for (let t = -e; t <= e; t += 1) l(t, -e), e > 0 && l(t, e), Math.abs(t) < e && (l(-e, t), l(e, t));
		let u = t.filter((e) => !r.some((t) => Se(e, t, a))).sort((e, t) => s(e) - s(t)), d = u.find((e) => i(e, n));
		if (d) return d;
		if (c ??= u[0] ?? null, c && e * X > Math.max(n.width, n.height) / 2) break;
	}
	return c ?? o;
}
function Ee(e, t) {
	return e.filter((e) => e.type === "frame" && !e.isDeleted && i(t, e)).at(-1)?.id ?? null;
}
//#endregion
//#region src/components/diagram/ExcalidrawCanvas.tsx
var De = [], Oe = { appState: {
	currentItemRoughness: 0,
	currentItemStrokeWidth: 1,
	currentItemRoundness: "round",
	currentItemEndArrowhead: "triangle",
	currentItemFontFamily: 2,
	currentItemFontSize: 16,
	currentItemStrokeColor: "#334155"
} }, Z = {
	top: 72,
	bottom: 68
};
function ke({ scrollX: e, scrollY: t, zoom: n }, { width: r, height: i }) {
	return a({
		scrollX: e,
		scrollY: t - Z.top / n,
		zoom: n
	}, {
		width: r,
		height: Math.max(0, i - Z.top - Z.bottom)
	});
}
function Ae(e, { width: t, height: n }, r) {
	let i = o(e, {
		width: t,
		height: Math.max(1, n - Z.top - Z.bottom)
	}, {
		zoom: r,
		margin: .04
	});
	return {
		...i,
		scrollY: i.scrollY + Z.top / i.zoom
	};
}
var je = 150, Me = (e) => e.type === "rectangle" && e.strokeColor === "transparent", Ne = (e) => e.cursorButton === "down" || !!e.editingTextElement || !!e.newElement || !!e.multiElement;
function Pe(e, t) {
	let n = e.filter((e) => !e.isDeleted);
	if (t === !0) return n;
	if (t.elementIds?.length) {
		let e = new Set(t.elementIds);
		return n.filter((t) => t.id !== void 0 && e.has(t.id));
	}
	if (t.elementIdPrefix) {
		let e = t.elementIdPrefix;
		return n.filter((t) => t.id?.startsWith(e));
	}
	return n;
}
function Q({ ydoc: e, awareness: ne, blockId: y, user: b, editable: x = !0, className: S, assetPath: C, onSceneChange: w, followUserId: T = null, followFit: E = "mirror", onViewportInput: D, fitOnOpen: O = !1, fit: re = null, helpButton: k = "corner", drawingStyle: ie = "sketch", onExcalidrawAPI: ae, presenceActions: oe, traffic: se = null, toolbar: ce, place: A = null, keepInView: le = !1, topRight: j = !0 }) {
	let M = d(null), N = s(M), P = d(null), ue = d(null), F = d(D);
	F.current = D;
	let de = d(w);
	de.current = w;
	let fe = d(ae);
	fe.current = ae;
	let pe = d(O);
	pe.current = O;
	let I = d(!1), L = d(!1);
	L.current = le && !T;
	let R = d(null), z = d(void 0);
	l(() => () => clearTimeout(z.current), []);
	let B = d(null), V = d(!1), [H, me] = f(!1), [U] = f(() => ie === "clean" ? Oe : void 0);
	l(() => {
		!C || typeof window > "u" || (window.EXCALIDRAW_ASSET_PATH = C);
	}, [C]);
	let he = c((e) => {
		let t = P.current;
		if (!t) return;
		let n = _(t.getSceneElementsIncludingDeleted(), e, t.getAppState());
		t.updateScene({
			elements: n,
			captureUpdate: h.NEVER
		});
	}, []), { ready: W, collaborators: ge, participants: G, commitLocal: _e, publishPresence: K, readAll: ve } = v({
		ydoc: e,
		awareness: ne,
		blockId: y,
		user: b,
		onRemoteElements: he
	}), q = c((e) => {
		let t = P.current;
		t && (V.current = !0, t.updateScene({
			appState: {
				scrollX: e.scrollX,
				scrollY: e.scrollY,
				zoom: { value: e.zoom }
			},
			captureUpdate: h.NEVER
		}), setTimeout(() => {
			V.current = !1;
		}, 0));
	}, []), J = c(() => {
		let e = P.current?.getAppState(), t = e?.width ?? 0, n = e?.height ?? 0;
		return t > 0 && n > 0 ? {
			width: t,
			height: n
		} : null;
	}, []), Y = c((e, t, r) => {
		let i = n(Pe(e.getSceneElementsIncludingDeleted(), r));
		if (!i) return !1;
		let a = r === !0 ? {} : r;
		return q(o(i, t, {
			zoom: a.maxZoom ?? 1,
			minZoom: a.minZoom,
			margin: a.margin,
			overflow: "start"
		})), !0;
	}, [q]), X = c(() => {
		let e = pe.current;
		if (!e || I.current) return;
		let t = P.current, n = J();
		if (t) {
			if (!n) {
				xe.current++ < 20 && setTimeout(() => Se.current(), 100);
				return;
			}
			Y(t, n, e) && (I.current = !0);
		}
	}, [J, Y]), xe = d(0), Se = d(X);
	Se.current = X;
	let Ce = re?.key, Z = d(re);
	Z.current = re, l(() => {
		if (Ce === void 0 || !H) return;
		let e = 0, t, n = () => {
			let r = Z.current, i = P.current;
			if (!r || r.key !== Ce || !i) return;
			let a = J(), { key: o, ...s } = r;
			if (a && Y(i, a, s)) {
				I.current = !0;
				return;
			}
			e++ < 20 && (t = setTimeout(n, 100));
		};
		return n(), () => {
			t !== void 0 && clearTimeout(t);
		};
	}, [
		Ce,
		H,
		J,
		Y
	]);
	let Q = c(() => {
		let e = P.current?.getAppState();
		return e?.zoom ? {
			scrollX: e.scrollX ?? 0,
			scrollY: e.scrollY ?? 0,
			zoom: e.zoom.value
		} : null;
	}, []), Fe = d(() => void 0), Ie = d(null), Le = c(() => {
		let e = R.current;
		R.current = null;
		let t = P.current;
		P.current?.refresh?.(), Fe.current();
		let r = J(), o = Q();
		if (!L.current || !t || !r || !o || !e?.width || !e.height || Ne(t.getAppState())) return;
		let s = n(t.getSceneElementsIncludingDeleted());
		if (!s) return;
		let { had: c, took: l } = Ie.current ?? {}, u = !l || l.scrollX !== o.scrollX || l.scrollY !== o.scrollY || l.zoom !== o.zoom, d = u ? o : c;
		if (Ie.current = null, i(s, a(d, r))) u || q(d);
		else if (!u || i(s, a(e, {
			width: e.width,
			height: e.height
		}))) {
			let e = Ae(s, r, d.zoom);
			Ie.current = {
				had: d,
				took: e
			}, q(e);
		}
	}, [
		J,
		Q,
		q
	]), Re = A?.key, ze = d(A);
	ze.current = A;
	let Be = d(void 0);
	l(() => {
		let e = ze.current, t = P.current, r = J(), a = Q();
		if (!e || !t || !r || !a || !x || Be.current === Re) return;
		let o = e.elements, s = n(o);
		if (!s) return;
		Be.current = Re;
		let c = t.getSceneElementsIncludingDeleted(), l = c, u = ke(a, r), d = Te(s, u, we(l), e.clear ?? 24), f = Ee(l, d), p = o.map((e) => ({
			...e,
			x: e.x + d.x - s.x,
			y: e.y + d.y - s.y,
			frameId: f,
			updated: Date.now()
		}));
		if (t.updateScene({
			elements: [...c, ...p],
			appState: {
				selectedElementIds: Object.fromEntries(p.map((e) => [e.id, !0])),
				selectedGroupIds: Object.fromEntries(p.flatMap((e) => e.groupIds?.length ? [[e.groupIds[e.groupIds.length - 1], !0]] : [])),
				editingGroupId: null
			},
			captureUpdate: h.IMMEDIATELY
		}), !i(d, u)) {
			let [e, t] = [Math.max(u.x + u.width, d.x + d.width), Math.max(u.y + u.height, d.y + d.height)], [n, i] = [Math.min(u.x, d.x), Math.min(u.y, d.y)];
			q(Ae({
				x: n,
				y: i,
				width: e - n,
				height: t - i
			}, r, a.zoom));
		}
		M.current?.querySelector(".excalidraw-container")?.focus({ preventScroll: !0 });
	}, [
		Re,
		H,
		x,
		J,
		Q,
		q
	]), l(() => {
		let e = M.current;
		if (!e || !x) return;
		let t = (e) => {
			let t = P.current, n = Q();
			if (!t || !n || e.ctrlKey || e.metaKey || !(e.target instanceof HTMLCanvasElement) || t.getAppState().activeTool?.type !== "selection") return;
			let r = e.target.getBoundingClientRect(), i = be(t.getSceneElementsIncludingDeleted(), (e.clientX - r.left) / n.zoom - n.scrollX, (e.clientY - r.top) / n.zoom - n.scrollY);
			i && (B.current = {
				...i,
				begun: !1
			}, ee(() => t.updateScene({
				appState: {
					selectedElementIds: { [i.editId]: !0 },
					selectedGroupIds: {},
					editingGroupId: null
				},
				captureUpdate: h.NEVER
			})));
		};
		return e.addEventListener("dblclick", t, !0), () => e.removeEventListener("dblclick", t, !0);
	}, [x, Q]);
	let Ve = c((e, t) => {
		let n = P.current;
		if (!n || Object.keys(n.getAppState().selectedElementIds ?? {}).some((t) => t !== e)) return;
		let r = n.getSceneElementsIncludingDeleted().filter((e) => !e.isDeleted && e.groupIds?.includes(t));
		n.updateScene({
			appState: {
				selectedElementIds: Object.fromEntries(r.map((e) => [e.id, !0])),
				selectedGroupIds: { [t]: !0 },
				editingGroupId: null
			},
			captureUpdate: h.NEVER
		});
	}, []), He = d(!1);
	l(() => {
		if (He.current || !H || !W) return;
		let e = !1, t = null, n = (r) => {
			if (e || He.current) return;
			let i = P.current, a = i ? ve() : [];
			if (i && i.getSceneElementsIncludingDeleted().length > 0) {
				He.current = !0, X();
				return;
			}
			i && a.length > 0 && i.updateScene({
				elements: a,
				captureUpdate: h.NEVER
			});
			let [o, ...s] = r;
			o !== void 0 && (t = setTimeout(() => n(s), o));
		};
		return n([
			0,
			60,
			150,
			300,
			600,
			1e3,
			1500,
			1500
		]), () => {
			e = !0, t && clearTimeout(t);
		};
	}, [
		H,
		W,
		ve,
		X
	]);
	let Ue = c((e, t) => {
		let n = t.selectedElementIds ?? {};
		M.current?.toggleAttribute("data-part-selected", e.some((e) => n[e.id ?? ""] && !e.isDeleted && Me(e)));
		let r = B.current;
		if (r && t.editingTextElement ? r.begun = !0 : r?.begun && (B.current = null, setTimeout(() => Ve(r.editId, r.groupId), 50)), !V.current) {
			let e = {
				scrollX: t.scrollX ?? 0,
				scrollY: t.scrollY ?? 0,
				zoom: t.zoom?.value ?? 1
			};
			t.width && t.height && (e.width = t.width, e.height = t.height);
			let n = ue.current, r = !!n && (Math.abs(n.scrollX - e.scrollX) > .5 || Math.abs(n.scrollY - e.scrollY) > .5 || n.zoom !== e.zoom), i = !!n && (n.width !== e.width || n.height !== e.height);
			i && n && (R.current ??= n, clearTimeout(z.current), z.current = setTimeout(Le, je)), (!n || r || i) && (ue.current = e, K({ viewport: e })), r && (I.current = !0, F.current?.());
		}
		x && (_e(e), K({ selectedElementIds: t.selectedElementIds }), de.current?.(e.length));
	}, [
		_e,
		K,
		x,
		Ve,
		Le
	]), We = c((e) => {
		K({
			pointer: e.pointer,
			button: e.button
		});
	}, [K]);
	l(() => {
		let e = P.current;
		if (!e) return;
		let t = /* @__PURE__ */ new Map();
		for (let e of ge) t.set(e.clientId, {
			username: e.displayName,
			pointer: e.pointer,
			button: e.button,
			selectedElementIds: e.selectedElementIds,
			color: {
				background: e.color,
				stroke: e.color
			},
			id: e.userId ?? e.clientId
		});
		e.updateScene({ collaborators: t });
	}, [ge, H]);
	let $ = u(() => T ? G.find((e) => !e.isSelf && (e.userId === T || e.clientId === T)) ?? null : null, [T, G])?.viewport, Ge = $?.scrollX, Ke = $?.scrollY, qe = $?.zoom, Je = $?.width, Ye = $?.height, Xe = c(() => {
		if (!P.current || Ge === void 0 || Ke === void 0 || qe === void 0) return;
		let e = {
			scrollX: Ge,
			scrollY: Ke,
			zoom: qe
		}, t = E === "contain" ? J() : null;
		q(t && Je && Ye ? o(a(e, {
			width: Je,
			height: Ye
		}), t, {
			zoom: qe,
			margin: 0
		}) : e);
	}, [
		Ge,
		Ke,
		qe,
		Je,
		Ye,
		E,
		q,
		J
	]);
	l(() => {
		Fe.current = Xe, Xe();
	}, [Xe, H]);
	let Ze = c(() => P.current?.getSceneElementsIncludingDeleted() ?? De, []), Qe = u(() => /* @__PURE__ */ p(g, {
		theme: N,
		initialData: U,
		viewModeEnabled: !x,
		isCollaborating: !0,
		excalidrawAPI: (e) => {
			P.current = e, me(!0), fe.current?.(e);
		},
		onChange: Ue,
		onPointerUpdate: We,
		UIOptions: { canvasActions: { toggleTheme: !1 } },
		children: k === "start" && /* @__PURE__ */ p(te, { children: /* @__PURE__ */ p("button", {
			type: "button",
			className: "help-icon",
			"data-ui-help": "",
			"aria-label": "Help",
			title: "Help — ?",
			onClick: () => P.current?.updateScene({ appState: { openDialog: { name: "help" } } }),
			children: /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: "text-sm font-semibold",
				children: "?"
			})
		}) })
	}), [
		N,
		x,
		k,
		U,
		Ue,
		We
	]);
	return /* @__PURE__ */ m("div", {
		ref: M,
		"data-testid": "excalidraw-canvas",
		"data-help-button": k,
		className: t("relative h-full w-full", k !== "corner" && "[&_.help-icon:not([data-ui-help])]:hidden!", !j && "[&_.UserList]:hidden! [&_.default-sidebar-trigger]:hidden!", "[&[data-part-selected]_.selected-shape-actions]:hidden!", S),
		children: [
			j && /* @__PURE__ */ p("div", {
				className: "pointer-events-none absolute right-2 top-20 z-[5] flex justify-end",
				children: /* @__PURE__ */ p(r, {
					participants: G,
					actions: oe,
					followingUserId: T
				})
			}),
			ce && /* @__PURE__ */ p("div", {
				className: "@container pointer-events-none absolute inset-x-0 bottom-0 z-[5]",
				"data-testid": "diagram-toolbar",
				children: /* @__PURE__ */ p("div", {
					className: "flex justify-end ps-4 pe-[var(--diagram-toolbar-end,1rem)] pb-20 @min-[730px]:pb-4",
					children: /* @__PURE__ */ p("div", {
						className: "pointer-events-auto min-w-0 max-w-full rounded-lg bg-surface shadow-[0_0_1px_rgb(0_0_0/0.2),0_0_4px_rgb(0_0_0/0.08),0_6px_14px_rgb(0_0_0/0.06)] dark:ring-1 dark:ring-border-subtle",
						children: ce
					})
				})
			}),
			se && /* @__PURE__ */ p(ye, {
				traffic: se,
				readCamera: Q,
				readElements: Ze,
				theme: N
			}),
			Qe
		]
	});
}
//#endregion
export { Q as default };
