import { t as e } from "./usePrefersReducedMotion-Cllucr7i.js";
import { f as t } from "./Button-CNs6s-fA.js";
import { a as n, i as r, o as i, r as a, s as o } from "./camera-CFzDfoOH.js";
import { useCallback as s, useEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { CaptureUpdateAction as m, Excalidraw as ee, Footer as h, reconcileElements as g } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import { useCollaborativeDiagram as _ } from "@connorhoehn/realtime-modules/adapters/excalidraw";
var v = .8, y = .94, b = 80, x = 84;
function S(e) {
	return e > 0 ? Math.min(1, e) : 0;
}
function C(e, t, n) {
	return [(t + e.scrollX) * e.zoom, (n + e.scrollY) * e.zoom];
}
function te(e) {
	let t = [], n = 0;
	return e.forEach(([r, i], a) => {
		a > 0 && (n += Math.hypot(r - e[a - 1][0], i - e[a - 1][1])), t.push(n);
	}), {
		points: e,
		upTo: t,
		length: n
	};
}
function w(e, t) {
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
function T(e) {
	let t = e.map((e) => e.points.join(" ")), n = /* @__PURE__ */ new Map();
	return e.forEach((e, r) => {
		if (S(e.rate) === 0) return;
		let i = n.get(t[r]) ?? /* @__PURE__ */ new Set();
		n.set(t[r], i.add(e.kind));
	}), e.map((e, r) => (n.get(t[r])?.size ?? 0) < 2 ? 0 : e.kind === "read" ? -1 : 1);
}
function E(e, t, n) {
	let r = w(e, t), i = w(e, n), a = e.points.filter((r, i) => e.upTo[i] > t * e.length && e.upTo[i] < n * e.length);
	return [
		[r.x, r.y],
		...a,
		[i.x, i.y]
	];
}
function D(e, t = 480) {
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
function O(e = 0) {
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
function A(e) {
	return !e.fails || e.at <= v ? 1 : S((y - e.at) / .1399999999999999);
}
//#endregion
//#region src/components/diagram/paintTraffic.ts
function ne(e) {
	let t = getComputedStyle(e), n = (e) => t.getPropertyValue(e).trim() || "currentColor", r = n("--color-danger"), i = n("--color-danger-fg");
	return {
		kind: {
			read: n("--color-info"),
			write: n("--color-accent")
		},
		failing: r,
		state: {
			ok: n("--color-success"),
			busy: n("--color-warning"),
			over: r,
			down: r
		},
		ink: {
			ok: n("--color-text-primary"),
			busy: n("--color-warning-fg"),
			over: i,
			down: i
		},
		surface: n("--color-surface"),
		track: n("--color-border-emphasis"),
		font: t.fontFamily || "sans-serif"
	};
}
var j = (e, t, n) => Math.min(n, Math.max(t, e)), M = {
	ok: 0,
	busy: 1,
	over: 2,
	down: 3
};
function N(e, t, n, { flow: r, line: i, side: a }, o) {
	let s = j(4.5 * t.zoom, 2.75, 7), c = a * (s + 1.5), l = (a) => {
		e.beginPath();
		for (let n of o) {
			if (!!n.fails !== a) continue;
			let o = w(i, n.at), [l, u] = C(t, o.x, o.y), d = l + o.nx * c, f = u + o.ny * c, p = s * A(n);
			r.kind === "write" ? e.rect(d - p * .9, f - p * .9, p * 1.8, p * 1.8) : (e.moveTo(d + p, f), e.arc(d, f, p, 0, Math.PI * 2));
		}
		e.strokeStyle = n.surface, e.lineWidth = 2, e.stroke(), e.fillStyle = a ? n.failing : n.kind[r.kind], e.fill();
	};
	l(!1), l(!0);
}
function P(e, t, n, { flow: r, line: i, side: a }) {
	let o = S(r.rate);
	if (o === 0 || i.length === 0) return;
	let s = 2 + 2 * o, c = a * (s / 2 + 1.5), l = S(r.failing), u = l === 0 ? 1 : 1 - j(l, .15, .94), d = (n, r, a) => {
		e.beginPath(), E(i, n, r).forEach((n, r, i) => {
			if (r === 0) return;
			let a = i[r - 1], o = Math.hypot(n[0] - a[0], n[1] - a[1]) || 1, s = (n[1] - a[1]) / o * c, l = (a[0] - n[0]) / o * c, [u, d] = C(t, a[0], a[1]), [f, p] = C(t, n[0], n[1]);
			r === 1 ? e.moveTo(u + s, d + l) : e.lineTo(u + s, d + l), e.lineTo(f + s, p + l);
		}), e.strokeStyle = a, e.lineWidth = s, e.stroke();
	};
	e.setLineDash(r.kind === "read" ? [9, 5] : [3, 4]), d(0, u, n.kind[r.kind]), u < 1 && d(u, 1, n.failing), e.setLineDash([]);
}
function F(e, t, n, r, i) {
	let a = j(8 * t.zoom, 3, 9), o = i.map((e) => {
		let [n, r] = C(t, e.box.x, e.box.y);
		return {
			node: e,
			x: n - a,
			y: r - a,
			width: e.box.width * t.zoom + a * 2,
			height: e.box.height * t.zoom + a * 2
		};
	}).filter((e) => e.x + e.width > -80 && e.y + e.height > -60 && e.x < n.width + 80 && e.y < n.height).sort((e, t) => M[e.node.state] - M[t.node.state]);
	for (let n of o) R(e, t, r, n);
	for (let n of o) z(e, t, r, n);
}
var I = {
	ok: {
		width: 1.25,
		alpha: .6,
		glow: .1
	},
	busy: {
		width: 2,
		alpha: 1,
		glow: .22
	},
	over: {
		width: 2.5,
		alpha: 1,
		glow: .28
	},
	down: {
		width: 2.5,
		alpha: 1,
		glow: .28
	}
}, L = (e) => j(6 * e, 4, 7);
function R(e, t, n, { node: r, x: i, y: a, width: o, height: s }) {
	let c = n.state[r.state], l = Math.min(j(12 * t.zoom, 5, 14), o / 2, s / 2);
	if (r.state === "down") {
		e.save(), e.beginPath(), e.roundRect(i, a, o, s, l), e.clip(), e.globalAlpha = .55, e.fillStyle = n.surface, e.fillRect(i, a, o, s), e.globalAlpha = .35, e.strokeStyle = c, e.lineWidth = 1.5, e.beginPath();
		for (let t = 0; t < o + s; t += 9) e.moveTo(i + t, a), e.lineTo(i + t - s, a + s);
		e.stroke(), e.restore();
	}
	let u = I[r.state];
	if (e.strokeStyle = c, e.beginPath(), e.roundRect(i, a, o, s, l), e.globalAlpha = u.glow, e.lineWidth = u.width + 6, e.stroke(), e.globalAlpha = u.alpha, e.lineWidth = u.width, e.stroke(), e.globalAlpha = 1, r.load === null) return;
	let d = L(t.zoom), f = a + s + 5, p = (t, n, r, i) => {
		e.beginPath(), e.roundRect(t - r, f - r, n + r * 2, d + r * 2, d / 2 + r), e.fillStyle = i, e.fill();
	};
	p(i, o, 1.5, n.surface), p(i, o, 0, n.track);
	let m = S(r.load) * o;
	m > 0 && p(i, Math.max(d, m), 0, c);
}
function z(e, t, n, { node: r, x: i, y: a, width: o, height: s }) {
	if (!r.text) return;
	let c = j(14 * t.zoom, 12, 18);
	e.font = `${r.state === "over" || r.state === "down" ? 600 : 500} ${c}px ${n.font}`, e.textAlign = "center", e.textBaseline = "middle";
	let l = Math.ceil(e.measureText(r.text).width / 8) * 8 + 10, u = c + 6, d = i + o / 2, f = a + s + (r.load === null ? 5 : 5 + L(t.zoom) + 4);
	e.globalAlpha = .92, e.fillStyle = n.surface, e.beginPath(), e.roundRect(d - l / 2, f, l, u, 4), e.fill(), e.globalAlpha = 1, e.fillStyle = n.ink[r.state], e.fillText(r.text, d, f + u / 2 + .5);
}
//#endregion
//#region src/components/diagram/DiagramTrafficLayer.tsx
var B = .1;
function V(e) {
	let t = e.flows.map((e) => te(e.points)), n = D(e.flows.map((e, n) => ({
		length: t[n].length,
		rate: e.rate
	}))), r = T(e.flows);
	return e.flows.map((e, i) => ({
		key: `${e.kind}:${e.id}`,
		flow: e,
		line: t[i],
		plan: n[i],
		side: r[i]
	}));
}
function re({ traffic: t, readCamera: n, theme: r }) {
	let i = u(null), a = e(), o = u(t);
	o.current = t;
	let s = u(null);
	return c(() => {
		let e = i.current?.parentElement;
		e && (s.current = ne(e));
	}, [r]), c(() => {
		let e = i.current, t = e?.getContext("2d");
		if (!e || !t) return;
		let r = {
			width: e.clientWidth,
			height: e.clientHeight
		}, c = new ResizeObserver(() => {
			r.width = e.clientWidth, r.height = e.clientHeight;
		});
		c.observe(e);
		let l = /* @__PURE__ */ new Map(), u = [], d = null, f = 0, p = null, m = [], ee = (i) => {
			f = requestAnimationFrame(ee);
			let c = p === null ? 0 : Math.min(B, Math.max(0, i - p) / 1e3);
			p = i;
			let h = o.current;
			if (h !== d) {
				u = V(h), d = h;
				let e = new Set(u.map((e) => e.key));
				for (let t of l.keys()) e.has(t) || l.delete(t);
			}
			let g = !1;
			if (!a) {
				let e = 0;
				for (let t of l.values()) e += t.dots.length;
				u.forEach(({ key: t, flow: n, line: r, plan: i }, a) => {
					let o = l.get(t);
					o || (o = O(a * .618 % 1), l.set(t, o));
					let s = o.dots.length;
					k(o, i, {
						length: r.length,
						failing: n.failing
					}, c, 480 - e + s), e += o.dots.length - s, i.perSecond > 0 && (g = !0);
				});
			}
			let _ = n(), v = s.current;
			if (!_ || !v || r.width === 0 || r.height === 0) return;
			let y = window.devicePixelRatio || 1, b = [
				h,
				v,
				_.scrollX,
				_.scrollY,
				_.zoom,
				r.width,
				r.height,
				y
			];
			if (!g && b.every((e, t) => e === m[t])) return;
			m = b;
			let x = Math.round(r.width * y), S = Math.round(r.height * y);
			e.width !== x && (e.width = x), e.height !== S && (e.height = S), t.setTransform(y, 0, 0, y, 0, 0), t.clearRect(0, 0, r.width, r.height);
			for (let e of u) a ? P(t, _, v, e) : N(t, _, v, e, l.get(e.key)?.dots ?? []);
			F(t, _, r, v, h.nodes);
		}, h = () => {
			cancelAnimationFrame(f), p = null, document.hidden || (f = requestAnimationFrame(ee));
		};
		return h(), document.addEventListener("visibilitychange", h), () => {
			cancelAnimationFrame(f), document.removeEventListener("visibilitychange", h), c.disconnect();
		};
	}, [a, n]), /* @__PURE__ */ f("canvas", {
		ref: i,
		"aria-hidden": "true",
		"data-testid": "diagram-traffic",
		className: "pointer-events-none absolute inset-0 z-[3] h-full w-full"
	});
}
//#endregion
//#region src/components/diagram/ExcalidrawCanvas.tsx
function ie(e, t) {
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
function H({ ydoc: e, awareness: v, blockId: y, user: b, editable: x = !0, className: S, assetPath: C, onSceneChange: te, followUserId: w = null, followFit: T = "mirror", onViewportInput: E, fitOnOpen: D = !1, fit: O = null, helpButton: k = "corner", onExcalidrawAPI: A, presenceActions: ne, traffic: j = null }) {
	let M = u(null), N = i(M), P = u(null), F = u(null), I = u(E);
	I.current = E;
	let L = u(te);
	L.current = te;
	let R = u(A);
	R.current = A;
	let z = u(D);
	z.current = D;
	let B = u(!1), V = u(!1), [H, ae] = d(!1);
	c(() => {
		!C || typeof window > "u" || (window.EXCALIDRAW_ASSET_PATH = C);
	}, [C]);
	let oe = s((e) => {
		let t = P.current;
		if (!t) return;
		let n = g(t.getSceneElementsIncludingDeleted(), e, t.getAppState());
		t.updateScene({
			elements: n,
			captureUpdate: m.NEVER
		});
	}, []), { ready: se, collaborators: ce, participants: U, commitLocal: le, publishPresence: W, readAll: ue } = _({
		ydoc: e,
		awareness: v,
		blockId: y,
		user: b,
		onRemoteElements: oe
	}), G = s((e) => {
		let t = P.current;
		t && (V.current = !0, t.updateScene({
			appState: {
				scrollX: e.scrollX,
				scrollY: e.scrollY,
				zoom: { value: e.zoom }
			},
			captureUpdate: m.NEVER
		}), setTimeout(() => {
			V.current = !1;
		}, 0));
	}, []), K = s(() => {
		let e = P.current?.getAppState(), t = e?.width ?? 0, n = e?.height ?? 0;
		return t > 0 && n > 0 ? {
			width: t,
			height: n
		} : null;
	}, []), q = s((e, t, n) => {
		let i = r(ie(e.getSceneElementsIncludingDeleted(), n));
		if (!i) return !1;
		let o = n === !0 ? {} : n;
		return G(a(i, t, {
			zoom: o.maxZoom ?? 1,
			minZoom: o.minZoom,
			margin: o.margin,
			overflow: "start"
		})), !0;
	}, [G]), J = s(() => {
		let e = z.current;
		if (!e || B.current) return;
		let t = P.current, n = K();
		if (t) {
			if (!n) {
				de.current++ < 20 && setTimeout(() => fe.current(), 100);
				return;
			}
			q(t, n, e) && (B.current = !0);
		}
	}, [K, q]), de = u(0), fe = u(J);
	fe.current = J;
	let Y = O?.key, pe = u(O);
	pe.current = O, c(() => {
		if (Y === void 0 || !H) return;
		let e = 0, t, n = () => {
			let r = pe.current, i = P.current;
			if (!r || r.key !== Y || !i) return;
			let a = K(), { key: o, ...s } = r;
			if (a && q(i, a, s)) {
				B.current = !0;
				return;
			}
			e++ < 20 && (t = setTimeout(n, 100));
		};
		return n(), () => {
			t !== void 0 && clearTimeout(t);
		};
	}, [
		Y,
		H,
		K,
		q
	]);
	let X = u(!1);
	c(() => {
		if (X.current || !H || !se) return;
		let e = !1, t = null, n = (r) => {
			if (e || X.current) return;
			let i = P.current, a = i ? ue() : [];
			if (i && i.getSceneElementsIncludingDeleted().length > 0) {
				X.current = !0, J();
				return;
			}
			i && a.length > 0 && i.updateScene({
				elements: a,
				captureUpdate: m.NEVER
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
		se,
		ue,
		J
	]);
	let me = s((e, t) => {
		if (!V.current) {
			let e = {
				scrollX: t.scrollX ?? 0,
				scrollY: t.scrollY ?? 0,
				zoom: t.zoom?.value ?? 1
			};
			t.width && t.height && (e.width = t.width, e.height = t.height);
			let n = F.current, r = !!n && (Math.abs(n.scrollX - e.scrollX) > .5 || Math.abs(n.scrollY - e.scrollY) > .5 || n.zoom !== e.zoom), i = !!n && (n.width !== e.width || n.height !== e.height);
			(!n || r || i) && (F.current = e, W({ viewport: e })), r && (B.current = !0, I.current?.());
		}
		x && (le(e), W({ selectedElementIds: t.selectedElementIds }), L.current?.(e.length));
	}, [
		le,
		W,
		x
	]), he = s((e) => {
		W({
			pointer: e.pointer,
			button: e.button
		});
	}, [W]);
	c(() => {
		let e = P.current;
		if (!e) return;
		let t = /* @__PURE__ */ new Map();
		for (let e of ce) t.set(e.clientId, {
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
	}, [ce, H]);
	let Z = l(() => w ? U.find((e) => !e.isSelf && (e.userId === w || e.clientId === w)) ?? null : null, [w, U])?.viewport, Q = Z?.scrollX, ge = Z?.scrollY, $ = Z?.zoom, _e = Z?.width, ve = Z?.height;
	c(() => {
		if (!P.current || Q === void 0 || ge === void 0 || $ === void 0) return;
		let e = {
			scrollX: Q,
			scrollY: ge,
			zoom: $
		}, t = T === "contain" ? K() : null;
		G(t && _e && ve ? a(n(e, {
			width: _e,
			height: ve
		}), t, {
			zoom: $,
			margin: 0
		}) : e);
	}, [
		Q,
		ge,
		$,
		_e,
		ve,
		T,
		H,
		G,
		K
	]);
	let ye = s(() => {
		let e = P.current?.getAppState();
		return e?.zoom ? {
			scrollX: e.scrollX ?? 0,
			scrollY: e.scrollY ?? 0,
			zoom: e.zoom.value
		} : null;
	}, []), be = l(() => /* @__PURE__ */ f(ee, {
		theme: N,
		viewModeEnabled: !x,
		isCollaborating: !0,
		excalidrawAPI: (e) => {
			P.current = e, ae(!0), R.current?.(e);
		},
		onChange: me,
		onPointerUpdate: he,
		UIOptions: { canvasActions: { toggleTheme: !1 } },
		children: k === "start" && /* @__PURE__ */ f(h, { children: /* @__PURE__ */ f("button", {
			type: "button",
			className: "help-icon",
			"data-ui-help": "",
			"aria-label": "Help",
			title: "Help — ?",
			onClick: () => P.current?.updateScene({ appState: { openDialog: { name: "help" } } }),
			children: /* @__PURE__ */ f("span", {
				"aria-hidden": "true",
				className: "text-sm font-semibold",
				children: "?"
			})
		}) })
	}), [
		N,
		x,
		k,
		me,
		he
	]);
	return /* @__PURE__ */ p("div", {
		ref: M,
		"data-testid": "excalidraw-canvas",
		"data-help-button": k,
		className: t("relative h-full w-full", k !== "corner" && "[&_.help-icon:not([data-ui-help])]:hidden!", S),
		children: [
			/* @__PURE__ */ f("div", {
				className: "pointer-events-none absolute right-2 top-20 z-[5] flex justify-end",
				children: /* @__PURE__ */ f(o, {
					participants: U,
					actions: ne,
					followingUserId: w
				})
			}),
			j && /* @__PURE__ */ f(re, {
				traffic: j,
				readCamera: ye,
				theme: N
			}),
			be
		]
	});
}
//#endregion
export { H as default };
