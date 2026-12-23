import { f as e } from "./Button-CNs6s-fA.js";
import { Y as t, g as n } from "./Icons-DxbpIG3P.js";
import { useCallback as r, useEffect as i, useLayoutEffect as a, useRef as o, useState as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
import { createPortal as d } from "react-dom";
//#region src/components/shared/FloatingPanel.tsx
var f = [
	"top-left",
	"top-right",
	"left-center",
	"right-center",
	"bottom-left",
	"bottom-right"
], p = 2, m = 16, ee = 8, te = 24, ne = 180, re = 12, ie = 4, h = 0;
function ae() {
	return h += 1, h;
}
function oe() {
	return h;
}
function g(e) {
	return typeof e == "string" && f.includes(e);
}
function _(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function se(e) {
	if (typeof window > "u") return null;
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return null;
		let n = JSON.parse(t);
		return !n || typeof n != "object" ? null : n.v === 2 ? !g(n.anchor) || !_(n.dx) || !_(n.dy) ? null : {
			kind: "anchor",
			anchor: n.anchor,
			dx: n.dx,
			dy: n.dy
		} : n.v === 1 && _(n.x) && _(n.y) ? {
			kind: "raw",
			x: n.x,
			y: n.y
		} : null;
	} catch {
		return null;
	}
}
function ce(e, t, n, r) {
	try {
		let i = {
			v: p,
			anchor: t,
			dx: Math.round(n),
			dy: Math.round(r)
		};
		window.localStorage.setItem(e, JSON.stringify(i));
	} catch {}
}
var v = (e = m) => ({
	left: m,
	top: e,
	right: window.innerWidth - m,
	bottom: window.innerHeight - m
});
function le(e, t) {
	let n = e?.getBoundingClientRect();
	return !n || n.width === 0 || n.height === 0 ? v(t) : {
		left: n.left + m,
		top: n.top + m,
		right: n.right - m,
		bottom: n.bottom - m
	};
}
function y(e, t, n, r = m) {
	return typeof window > "u" ? {
		x: m,
		y: r
	} : b(v(r), e, t, n);
}
function b(e, t, n, r) {
	let i = Math.max(e.left, e.right - n), a = Math.max(e.top, e.bottom - r), o = Math.max(e.top, Math.round((e.top + e.bottom - r) / 2));
	switch (t) {
		case "top-left": return {
			x: e.left,
			y: e.top
		};
		case "top-right": return {
			x: i,
			y: e.top
		};
		case "left-center": return {
			x: e.left,
			y: o
		};
		case "right-center": return {
			x: i,
			y: o
		};
		case "bottom-left": return {
			x: e.left,
			y: a
		};
		default: return {
			x: i,
			y: a
		};
	}
}
function x(e, t, n, r, i) {
	return {
		x: Math.min(Math.max(t, e.left), Math.max(e.left, e.right - r)),
		y: Math.min(Math.max(n, e.top), Math.max(e.top, e.bottom - i))
	};
}
function ue(e, t, n, r, i, a, o) {
	let s = null, c = Infinity;
	for (let l of i) {
		let i = b(a, l, n, r), u = i.x - e, d = i.y - t;
		if (o !== void 0 && (Math.abs(u) > o || Math.abs(d) > o)) continue;
		let f = u * u + d * d;
		f < c && (c = f, s = l);
	}
	return s;
}
function S({ open: p, onClose: h, title: g, children: _, defaultPosition: y = "right-center", persistKey: S, snapEnabled: fe = !0, snapThreshold: pe = te, snapAnchors: me = f, onSnap: he, baseZIndex: C = 9999, widthClassName: w = "w-80", heightClassName: T = "h-[28rem]", tone: ge = "dark", zIndexClassName: E = "z-[9999]", className: _e, "data-testid": ve = "floating-panel", headerActions: ye, closeLabel: be = "Close", closeIcon: xe = "close", minimized: D = !1, onMinimizedChange: O, minimizedLabel: Se, minimizedContent: Ce, bare: k = !1, topInset: we = 0, within: A, pressable: j = !1, onDragStart: Te }) {
	let Ee = we > 0 ? we + ee : m, M = o(() => v());
	M.current = () => le(A?.(), Ee);
	let N = o(A);
	N.current = A;
	let P = o(Te);
	P.current = Te;
	let F = ge === "dark", I = o(null), [L, R] = s(null), z = o(L);
	z.current = L;
	let [B, De] = s(!1), [V, Oe] = s(null), ke = o(null);
	ke.current = V;
	let [Ae, H] = s(!1), U = o(null), [W, je] = s(null), G = o(null);
	G.current = W;
	let K = o(null), q = o(!1), Me = o(y);
	Me.current = y;
	let J = o(S);
	J.current = S;
	let Y = o({
		snapEnabled: fe,
		snapThreshold: pe,
		snapAnchors: me,
		onSnap: he
	});
	Y.current = {
		snapEnabled: fe && !k,
		snapThreshold: pe,
		snapAnchors: me,
		onSnap: he
	};
	let X = r((e, t, n, r) => {
		let i = J.current;
		if (!i) return;
		let a = M.current(), o = ue(e, t, n, r, f, a) ?? "top-left", s = b(a, o, n, r);
		ce(i, o, e - s.x, t - s.y);
	}, []), Ne = r(() => {
		(G.current === null || G.current !== oe()) && je(ae());
	}, []), Z = o(!1), Q = r((e, t) => {
		let n = J.current, r = n ? se(n) : null, i = M.current();
		if (r) {
			if (r.kind === "anchor") {
				let n = b(i, r.anchor, e, t);
				R(x(i, n.x + r.dx, n.y + r.dy, e, t));
				return;
			}
			let n = x(i, r.x, r.y, e, t);
			R(n), X(n.x, n.y, e, t);
			return;
		}
		let a = Me.current;
		if (typeof a == "object") {
			R(x(i, a.x, a.y, e, t));
			return;
		}
		R(b(i, a, e, t));
	}, [X]);
	a(() => {
		if (!p) return;
		let e = I.current;
		if (!e || typeof window > "u") return;
		Z.current = !1;
		let { width: t, height: n } = e.getBoundingClientRect();
		Q(t, n);
	}, [p, Q]), i(() => {
		if (!p || typeof window > "u") return;
		let e = () => {
			let e = I.current;
			if (!e) return;
			let { width: t, height: n } = e.getBoundingClientRect(), r = z.current, i = !!N.current && !!J.current && !K.current;
			Z.current && r && !i ? R(x(M.current(), r.x, r.y, t, n)) : Q(t, n);
		};
		window.addEventListener("resize", e);
		let t = k && typeof ResizeObserver < "u" ? new ResizeObserver(e) : null;
		I.current && t?.observe(I.current);
		let n = N.current?.();
		return n && t?.observe(n), () => {
			window.removeEventListener("resize", e), t?.disconnect();
		};
	}, [
		p,
		Q,
		k,
		A
	]);
	let Pe = r((e) => {
		if (e.pointerType === "mouse" && e.button !== 0) return;
		let t = I.current;
		if (!t) return;
		let n = t.getBoundingClientRect(), r = z.current ?? {
			x: n.left,
			y: n.top
		};
		K.current = {
			pointerX: e.clientX,
			pointerY: e.clientY,
			baseX: r.x,
			baseY: r.y,
			width: n.width,
			height: n.height,
			resting: j
		}, q.current = !1, H(!1), De(!0), (j && e.target instanceof Element ? e.target : e.currentTarget).setPointerCapture?.(e.pointerId), !j && (Z.current = !0, P.current?.(), e.preventDefault());
	}, [j]);
	i(() => {
		if (!B) return;
		let e = (e) => {
			let t = K.current;
			if (!t) return;
			if (t.resting) {
				if (Math.hypot(e.clientX - t.pointerX, e.clientY - t.pointerY) < ie) return;
				t.resting = !1, q.current = !0, Z.current = !0, P.current?.();
			}
			let n = M.current(), r = x(n, t.baseX + (e.clientX - t.pointerX), t.baseY + (e.clientY - t.pointerY), t.width, t.height);
			R(r);
			let { snapEnabled: i, snapThreshold: a, snapAnchors: o } = Y.current;
			Oe(i ? ue(r.x, r.y, t.width, t.height, o, n, a) : null);
		}, t = () => {
			let e = K.current;
			K.current = null, De(!1);
			let t = ke.current;
			if (Oe(null), e?.resting) return;
			let n = e?.width ?? 0, r = e?.height ?? 0;
			if (t && e) {
				let e = b(M.current(), t, n, r);
				R(e), H(!0), U.current && clearTimeout(U.current), U.current = setTimeout(() => H(!1), ne);
				let i = J.current;
				i && ce(i, t, 0, 0), Y.current.onSnap?.(t);
				return;
			}
			let i = z.current;
			i && X(i.x, i.y, n, r);
		};
		return document.addEventListener("pointermove", e), document.addEventListener("pointerup", t), () => {
			document.removeEventListener("pointermove", e), document.removeEventListener("pointerup", t);
		};
	}, [B, X]), i(() => () => {
		U.current && clearTimeout(U.current);
	}, []);
	let Fe = r((e) => {
		let t = {
			ArrowLeft: [-1, 0],
			ArrowRight: [1, 0],
			ArrowUp: [0, -1],
			ArrowDown: [0, 1]
		}[e.key];
		if (!t) return;
		let n = I.current, r = z.current;
		if (!n || !r) return;
		e.preventDefault(), Z.current = !0;
		let i = n.getBoundingClientRect(), a = e.shiftKey ? 1 : re, o = x(M.current(), r.x + t[0] * a, r.y + t[1] * a, i.width, i.height);
		R(o), X(o.x, o.y, i.width, i.height);
	}, [X]), Ie = o(null);
	if (i(() => {
		if (!D) return;
		let e = typeof document > "u" ? null : document.activeElement;
		e && I.current?.contains(e) && Ie.current?.focus();
	}, [D]), !p) return null;
	if (k) return d(/* @__PURE__ */ l("div", {
		ref: I,
		"data-ui-part": "",
		...j ? {} : {
			role: "group",
			tabIndex: D ? -1 : 0,
			"aria-label": `${g}. Drag it, or move it with the arrow keys`
		},
		"aria-hidden": D || void 0,
		"data-testid": ve,
		"data-minimized": D ? "true" : void 0,
		onPointerDown: Pe,
		onKeyDown: Fe,
		onClickCapture: (e) => {
			q.current && e.detail > 0 && (q.current = !1, e.stopPropagation(), e.preventDefault());
		},
		className: e("fixed select-none touch-none rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", j ? "" : B ? "cursor-grabbing" : "cursor-grab", D && "invisible pointer-events-none", w, E, _e),
		style: L ? {
			left: L.x,
			top: L.y
		} : {
			left: -9999,
			top: -9999
		},
		children: _
	}), document.body);
	let Le = (() => {
		if (!D) return null;
		let e = I.current, t = e?.offsetWidth ?? 0, n = e?.offsetHeight ?? 0, r = typeof window > "u" ? 0 : window.innerWidth, i = typeof window > "u" ? 0 : window.innerHeight, a = L ?? {
			x: r - t - m,
			y: i - n - m
		}, o = a.x + t / 2 > r / 2, s = a.y + n / 2 > i / 2;
		return {
			...o ? { right: Math.max(0, r - (a.x + t)) } : { left: Math.max(0, a.x) },
			...s ? { bottom: Math.max(0, i - (a.y + n)) } : { top: Math.max(0, a.y) }
		};
	})(), $ = V ? b(M.current(), V, I.current?.offsetWidth ?? 0, I.current?.offsetHeight ?? 0) : null;
	return d(/* @__PURE__ */ u(c, { children: [
		V && $ && /* @__PURE__ */ l("div", {
			"aria-hidden": "true",
			"data-testid": "floating-panel-snap-target",
			"data-anchor": V,
			className: e("fixed pointer-events-none rounded-2xl border-2 border-dashed", w, T, E, F ? "border-white/30 bg-white/5" : "border-border-focus bg-info-bg/40"),
			style: {
				left: $.x,
				top: $.y,
				zIndex: C - 1
			}
		}),
		/* @__PURE__ */ u("div", {
			ref: I,
			role: "dialog",
			"aria-label": g,
			"data-testid": ve,
			"data-snap-armed": V ?? void 0,
			"data-snapping": Ae ? "true" : void 0,
			onPointerDownCapture: Ne,
			onFocusCapture: Ne,
			"aria-hidden": D || void 0,
			"data-minimized": D ? "true" : void 0,
			className: e("fixed flex flex-col rounded-2xl border overflow-hidden backdrop-blur-sm", D && "invisible pointer-events-none", w, T, E, Ae && "transition-[left,top] duration-150 ease-out", F ? "bg-call-chrome border-call-chrome-border shadow-[0_8px_32px_rgba(0,0,0,0.4)]" : "bg-surface-panel border-border shadow-lg", _e),
			style: {
				...L ? {
					left: L.x,
					top: L.y
				} : {
					left: -9999,
					top: -9999,
					visibility: "hidden"
				},
				...W === null ? null : { zIndex: C + W }
			},
			children: [/* @__PURE__ */ u("div", {
				"data-ui-part": "",
				"data-testid": "floating-panel-header",
				role: "button",
				tabIndex: 0,
				"aria-label": `Move ${g} panel`,
				onPointerDown: Pe,
				onKeyDown: Fe,
				className: e("flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0 select-none touch-none", B ? "cursor-grabbing" : "cursor-grab", F ? "border-white/5" : "border-border"),
				children: [/* @__PURE__ */ l("span", {
					className: e("text-xs font-medium truncate", F ? "text-white/80" : "text-text-primary"),
					children: g
				}), /* @__PURE__ */ u("div", {
					"data-ui-part": "",
					"data-testid": "floating-panel-actions",
					className: "flex items-center gap-1 shrink-0",
					onPointerDown: (e) => e.stopPropagation(),
					onKeyDown: (e) => e.stopPropagation(),
					children: [
						ye,
						O && xe !== "minimize" && /* @__PURE__ */ l("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => O(!0),
							"aria-label": "Minimise",
							"data-testid": "floating-panel-minimize",
							className: de(F),
							children: /* @__PURE__ */ l(t, {
								size: 12,
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ l("button", {
							"data-ui-part": "",
							type: "button",
							onClick: h,
							"aria-label": be,
							"data-testid": "floating-panel-close",
							className: de(F),
							children: l(xe === "minimize" ? t : n, {
								size: 12,
								"aria-hidden": "true"
							})
						})
					]
				})]
			}), /* @__PURE__ */ l("div", {
				"data-testid": "floating-panel-body",
				className: "min-h-0 flex-1 overflow-hidden flex flex-col",
				children: _
			})]
		}),
		Le && /* @__PURE__ */ u("button", {
			ref: Ie,
			type: "button",
			"data-ui-part": "",
			"data-testid": "floating-panel-pill",
			"aria-label": `Show ${Se ?? g}`,
			onClick: () => O?.(!1),
			className: e("fixed flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer shadow-lg", E, F ? "bg-call-chrome border-call-chrome-border text-white/80 hover:text-white" : "bg-surface-panel border-border text-text-primary hover:bg-surface-hover"),
			style: {
				...Le,
				...W === null ? null : { zIndex: C + W }
			},
			children: [/* @__PURE__ */ l("span", {
				className: "truncate max-w-[12rem]",
				children: Se ?? g
			}), Ce]
		})
	] }), document.body);
}
function de(t) {
	return e("w-5 h-5 flex items-center justify-center border-none bg-transparent cursor-pointer rounded transition-colors shrink-0", t ? "text-white/40 hover:text-white/80" : "text-text-tertiary hover:text-text-primary");
}
//#endregion
export { S as n, y as r, f as t };
