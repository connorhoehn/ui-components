import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { n as r, t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./IconButton-DBa7thdk.js";
import { Y as o, g as s, h as c } from "./Icons-189DcrPS.js";
import { t as l } from "./imageMaxWidth-CoxKnqq_.js";
import { n as u } from "./InlinePlaceholder-DmBCrUDF.js";
import { useCallback as d, useEffect as f, useLayoutEffect as p, useRef as m, useState as h } from "react";
import { Fragment as ee, jsx as g, jsxs as _ } from "react/jsx-runtime";
import { createPortal as v } from "react-dom";
//#region src/components/shared/ImageFilmstrip.tsx
function y({ items: o, value: s, defaultValue: d, onValueChange: f, caption: p, aspect: m = "landscape", maxThumbs: ee = 6, onMore: v, label: y = "Views", maxWidth: b, navigation: x = !1, showPosition: S = !0, fill: C = !1, className: te, "data-testid": w = "image-filmstrip" }) {
	let [T, ne] = h(d);
	if (o.length === 0) return null;
	let re = s ?? T ?? o[0].id, E = o.find((e) => e.id === re) ?? o[0], D = o.slice(0, Math.max(1, ee)), O = o.length - D.length, k = (e) => {
		s === void 0 && ne(e), f?.(e);
	}, A = o.indexOf(E), j = (e) => {
		let t = o[A + e];
		t && k(t.id);
	};
	return /* @__PURE__ */ _(r, {
		gap: "sm",
		"data-image-filmstrip": "",
		"data-testid": w,
		"data-max-width": b,
		onKeyDown: x ? (e) => {
			e.altKey || e.ctrlKey || e.metaKey || (e.key === "ArrowLeft" ? (e.preventDefault(), j(-1)) : e.key === "ArrowRight" && (e.preventDefault(), j(1)));
		} : void 0,
		className: e("min-w-0", C && "h-full min-h-0", !C && b && e("w-full", l[b]), te),
		children: [
			p != null && /* @__PURE__ */ g(i, {
				gap: "xs",
				align: "center",
				children: /* @__PURE__ */ g(n, {
					size: "sm",
					tone: "neutral",
					children: p
				})
			}),
			C ? /* @__PURE__ */ g("span", {
				"data-image-fit": "contain",
				"data-testid": `${w}-current`,
				className: "block min-h-0 flex-1",
				children: /* @__PURE__ */ g("img", {
					src: E.src,
					alt: E.alt ?? E.label,
					referrerPolicy: "no-referrer",
					draggable: !1,
					className: "block h-full w-full object-contain"
				})
			}) : /* @__PURE__ */ g(u, {
				images: [{
					src: E.src,
					alt: E.alt,
					label: E.label,
					description: E.description
				}],
				aspect: m,
				fit: "contain",
				"data-testid": `${w}-current`
			}),
			x && o.length > 1 && /* @__PURE__ */ _(i, {
				gap: "xs",
				align: "center",
				justify: "between",
				wrap: !1,
				role: "group",
				"aria-label": `${y} navigation`,
				"data-testid": `${w}-nav`,
				children: [
					/* @__PURE__ */ g(a, {
						size: "sm",
						"aria-label": "Previous",
						icon: /* @__PURE__ */ g(c, { dir: "left" }),
						disabled: A <= 0,
						onClick: () => j(-1),
						"data-testid": `${w}-prev`
					}),
					/* @__PURE__ */ _("span", {
						className: "flex min-w-0 items-baseline gap-2 text-sm",
						children: [/* @__PURE__ */ g("span", {
							className: "truncate font-medium text-text-primary",
							"data-testid": `${w}-current-label`,
							children: E.label
						}), S && /* @__PURE__ */ _("span", {
							className: "shrink-0 text-xs text-text-secondary tabular-nums",
							"aria-live": "polite",
							"data-testid": `${w}-position`,
							children: [
								A + 1,
								" of ",
								o.length
							]
						})]
					}),
					/* @__PURE__ */ g(a, {
						size: "sm",
						"aria-label": "Next",
						icon: /* @__PURE__ */ g(c, { dir: "right" }),
						disabled: A >= o.length - 1,
						onClick: () => j(1),
						"data-testid": `${w}-next`
					})
				]
			}),
			o.length > 1 && /* @__PURE__ */ _(i, {
				gap: "xs",
				align: "center",
				wrap: !C,
				...C ? { className: "shrink-0 overflow-x-auto p-0.5 -m-0.5" } : {},
				role: "group",
				"aria-label": y,
				"data-testid": `${w}-thumbs`,
				children: [D.map((t) => {
					let n = t.id === E.id;
					return /* @__PURE__ */ g("button", {
						type: "button",
						"data-ui-part": "",
						"data-filmstrip-thumb": t.id,
						"aria-pressed": n,
						"aria-label": t.label,
						title: t.label,
						onClick: () => k(t.id),
						className: e("block h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-md border bg-surface-inset p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", n ? "border-primary ring-1 ring-primary" : "border-border hover:border-border-emphasis"),
						children: /* @__PURE__ */ g("span", {
							"data-ui-part": "",
							"data-image-fit": "contain",
							className: "block h-full w-full",
							children: /* @__PURE__ */ g("img", {
								"data-ui-part": "",
								src: t.src,
								...C ? { referrerPolicy: "no-referrer" } : {},
								alt: "",
								loading: "lazy",
								draggable: !1,
								className: "block h-full w-full object-contain"
							})
						})
					}, t.id);
				}), O > 0 && v && /* @__PURE__ */ _(t, {
					variant: "ghost",
					size: "sm",
					onClick: v,
					"data-testid": `${w}-more`,
					children: [
						"+",
						O,
						" more"
					]
				})]
			})
		]
	});
}
//#endregion
//#region src/components/shared/FloatingPanel.tsx
var b = [
	"top-left",
	"top-right",
	"left-center",
	"right-center",
	"bottom-left",
	"bottom-right"
], x = 2, S = 16, C = 24, te = 180, w = 12, T = 0;
function ne() {
	return T += 1, T;
}
function re() {
	return T;
}
function E(e) {
	return typeof e == "string" && b.includes(e);
}
function D(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function O(e) {
	if (typeof window > "u") return null;
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return null;
		let n = JSON.parse(t);
		return !n || typeof n != "object" ? null : n.v === 2 ? !E(n.anchor) || !D(n.dx) || !D(n.dy) ? null : {
			kind: "anchor",
			anchor: n.anchor,
			dx: n.dx,
			dy: n.dy
		} : n.v === 1 && D(n.x) && D(n.y) ? {
			kind: "raw",
			x: n.x,
			y: n.y
		} : null;
	} catch {
		return null;
	}
}
function k(e, t, n, r) {
	try {
		let i = {
			v: x,
			anchor: t,
			dx: Math.round(n),
			dy: Math.round(r)
		};
		window.localStorage.setItem(e, JSON.stringify(i));
	} catch {}
}
function A(e, t, n) {
	if (typeof window > "u") return {
		x: S,
		y: S
	};
	let r = Math.max(S, window.innerWidth - t - S), i = Math.max(S, window.innerHeight - n - S), a = Math.max(S, Math.round((window.innerHeight - n) / 2));
	switch (e) {
		case "top-left": return {
			x: S,
			y: S
		};
		case "top-right": return {
			x: r,
			y: S
		};
		case "left-center": return {
			x: S,
			y: a
		};
		case "right-center": return {
			x: r,
			y: a
		};
		case "bottom-left": return {
			x: S,
			y: i
		};
		default: return {
			x: r,
			y: i
		};
	}
}
function j(e, t, n, r) {
	let i = Math.max(S, window.innerWidth - n - S), a = Math.max(S, window.innerHeight - r - S);
	return {
		x: Math.min(Math.max(e, S), i),
		y: Math.min(Math.max(t, S), a)
	};
}
function ie(e, t, n, r, i, a) {
	let o = null, s = Infinity;
	for (let c of i) {
		let i = A(c, n, r), l = i.x - e, u = i.y - t;
		if (a !== void 0 && (Math.abs(l) > a || Math.abs(u) > a)) continue;
		let d = l * l + u * u;
		d < s && (s = d, o = c);
	}
	return o;
}
function ae({ open: t, onClose: n, title: r, children: i, defaultPosition: a = "right-center", persistKey: c, snapEnabled: l = !0, snapThreshold: u = C, snapAnchors: y = b, onSnap: x, baseZIndex: T = 9999, widthClassName: E = "w-80", heightClassName: D = "h-[28rem]", tone: ae = "dark", zIndexClassName: M = "z-[9999]", className: se, "data-testid": ce = "floating-panel", headerActions: le, closeLabel: ue = "Close", closeIcon: de = "close", minimized: N = !1, onMinimizedChange: P, minimizedLabel: fe, minimizedContent: pe }) {
	let F = ae === "dark", I = m(null), [L, R] = h(null), z = m(L);
	z.current = L;
	let [B, me] = h(!1), [V, he] = h(null), ge = m(null);
	ge.current = V;
	let [_e, H] = h(!1), U = m(null), [W, ve] = h(null), G = m(null);
	G.current = W;
	let K = m(null), ye = m(a);
	ye.current = a;
	let q = m(c);
	q.current = c;
	let J = m({
		snapEnabled: l,
		snapThreshold: u,
		snapAnchors: y,
		onSnap: x
	});
	J.current = {
		snapEnabled: l,
		snapThreshold: u,
		snapAnchors: y,
		onSnap: x
	};
	let Y = d((e, t, n, r) => {
		let i = q.current;
		if (!i) return;
		let a = ie(e, t, n, r, b) ?? "top-left", o = A(a, n, r);
		k(i, a, e - o.x, t - o.y);
	}, []), X = d(() => {
		(G.current === null || G.current !== re()) && ve(ne());
	}, []), Z = m(!1), Q = d((e, t) => {
		let n = q.current, r = n ? O(n) : null;
		if (r) {
			if (r.kind === "anchor") {
				let n = A(r.anchor, e, t);
				R(j(n.x + r.dx, n.y + r.dy, e, t));
				return;
			}
			let n = j(r.x, r.y, e, t);
			R(n), Y(n.x, n.y, e, t);
			return;
		}
		let i = ye.current;
		if (typeof i == "object") {
			R(j(i.x, i.y, e, t));
			return;
		}
		R(A(i, e, t));
	}, [Y]);
	p(() => {
		if (!t) return;
		let e = I.current;
		if (!e || typeof window > "u") return;
		Z.current = !1;
		let { width: n, height: r } = e.getBoundingClientRect();
		Q(n, r);
	}, [t, Q]), f(() => {
		if (!t || typeof window > "u") return;
		let e = () => {
			let e = I.current;
			if (!e) return;
			let { width: t, height: n } = e.getBoundingClientRect(), r = z.current;
			Z.current && r ? R(j(r.x, r.y, t, n)) : Q(t, n);
		};
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [t, Q]);
	let be = d((e) => {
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
			height: n.height
		}, H(!1), Z.current = !0, me(!0), e.preventDefault();
	}, []);
	f(() => {
		if (!B) return;
		let e = (e) => {
			let t = K.current;
			if (!t) return;
			let n = j(t.baseX + (e.clientX - t.pointerX), t.baseY + (e.clientY - t.pointerY), t.width, t.height);
			R(n);
			let { snapEnabled: r, snapThreshold: i, snapAnchors: a } = J.current;
			he(r ? ie(n.x, n.y, t.width, t.height, a, i) : null);
		}, t = () => {
			let e = K.current;
			K.current = null, me(!1);
			let t = ge.current;
			he(null);
			let n = e?.width ?? 0, r = e?.height ?? 0;
			if (t && e) {
				let e = A(t, n, r);
				R(e), H(!0), U.current && clearTimeout(U.current), U.current = setTimeout(() => H(!1), te);
				let i = q.current;
				i && k(i, t, 0, 0), J.current.onSnap?.(t);
				return;
			}
			let i = z.current;
			i && Y(i.x, i.y, n, r);
		};
		return document.addEventListener("pointermove", e), document.addEventListener("pointerup", t), () => {
			document.removeEventListener("pointermove", e), document.removeEventListener("pointerup", t);
		};
	}, [B, Y]), f(() => () => {
		U.current && clearTimeout(U.current);
	}, []);
	let xe = d((e) => {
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
		let i = n.getBoundingClientRect(), a = e.shiftKey ? 1 : w, o = j(r.x + t[0] * a, r.y + t[1] * a, i.width, i.height);
		R(o), Y(o.x, o.y, i.width, i.height);
	}, [Y]), Se = m(null);
	if (f(() => {
		if (!N) return;
		let e = typeof document > "u" ? null : document.activeElement;
		e && I.current?.contains(e) && Se.current?.focus();
	}, [N]), !t) return null;
	let Ce = (() => {
		if (!N) return null;
		let e = I.current, t = e?.offsetWidth ?? 0, n = e?.offsetHeight ?? 0, r = typeof window > "u" ? 0 : window.innerWidth, i = typeof window > "u" ? 0 : window.innerHeight, a = L ?? {
			x: r - t - S,
			y: i - n - S
		}, o = a.x + t / 2 > r / 2, s = a.y + n / 2 > i / 2;
		return {
			...o ? { right: Math.max(0, r - (a.x + t)) } : { left: Math.max(0, a.x) },
			...s ? { bottom: Math.max(0, i - (a.y + n)) } : { top: Math.max(0, a.y) }
		};
	})(), $ = V ? A(V, I.current?.offsetWidth ?? 0, I.current?.offsetHeight ?? 0) : null;
	return v(/* @__PURE__ */ _(ee, { children: [
		V && $ && /* @__PURE__ */ g("div", {
			"aria-hidden": "true",
			"data-testid": "floating-panel-snap-target",
			"data-anchor": V,
			className: e("fixed pointer-events-none rounded-2xl border-2 border-dashed", E, D, M, F ? "border-white/30 bg-white/5" : "border-border-focus bg-info-bg/40"),
			style: {
				left: $.x,
				top: $.y,
				zIndex: T - 1
			}
		}),
		/* @__PURE__ */ _("div", {
			ref: I,
			role: "dialog",
			"aria-label": r,
			"data-testid": ce,
			"data-snap-armed": V ?? void 0,
			"data-snapping": _e ? "true" : void 0,
			onPointerDownCapture: X,
			onFocusCapture: X,
			"aria-hidden": N || void 0,
			"data-minimized": N ? "true" : void 0,
			className: e("fixed flex flex-col rounded-2xl border overflow-hidden backdrop-blur-sm", N && "invisible pointer-events-none", E, D, M, _e && "transition-[left,top] duration-150 ease-out", F ? "bg-call-chrome border-call-chrome-border shadow-[0_8px_32px_rgba(0,0,0,0.4)]" : "bg-surface-panel border-border shadow-lg", se),
			style: {
				...L ? {
					left: L.x,
					top: L.y
				} : {
					left: -9999,
					top: -9999,
					visibility: "hidden"
				},
				...W === null ? null : { zIndex: T + W }
			},
			children: [/* @__PURE__ */ _("div", {
				"data-ui-part": "",
				"data-testid": "floating-panel-header",
				role: "button",
				tabIndex: 0,
				"aria-label": `Move ${r} panel`,
				onPointerDown: be,
				onKeyDown: xe,
				className: e("flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0 select-none touch-none", B ? "cursor-grabbing" : "cursor-grab", F ? "border-white/5" : "border-border"),
				children: [/* @__PURE__ */ g("span", {
					className: e("text-xs font-medium truncate", F ? "text-white/80" : "text-text-primary"),
					children: r
				}), /* @__PURE__ */ _("div", {
					"data-ui-part": "",
					"data-testid": "floating-panel-actions",
					className: "flex items-center gap-1 shrink-0",
					onPointerDown: (e) => e.stopPropagation(),
					onKeyDown: (e) => e.stopPropagation(),
					children: [
						le,
						P && de !== "minimize" && /* @__PURE__ */ g("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => P(!0),
							"aria-label": "Minimise",
							"data-testid": "floating-panel-minimize",
							className: oe(F),
							children: /* @__PURE__ */ g(o, {
								size: 12,
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ g("button", {
							"data-ui-part": "",
							type: "button",
							onClick: n,
							"aria-label": ue,
							"data-testid": "floating-panel-close",
							className: oe(F),
							children: g(de === "minimize" ? o : s, {
								size: 12,
								"aria-hidden": "true"
							})
						})
					]
				})]
			}), /* @__PURE__ */ g("div", {
				"data-testid": "floating-panel-body",
				className: "min-h-0 flex-1 overflow-hidden flex flex-col",
				children: i
			})]
		}),
		Ce && /* @__PURE__ */ _("button", {
			ref: Se,
			type: "button",
			"data-ui-part": "",
			"data-testid": "floating-panel-pill",
			"aria-label": `Show ${fe ?? r}`,
			onClick: () => P?.(!1),
			className: e("fixed flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer shadow-lg", M, F ? "bg-call-chrome border-call-chrome-border text-white/80 hover:text-white" : "bg-surface-panel border-border text-text-primary hover:bg-surface-hover"),
			style: {
				...Ce,
				...W === null ? null : { zIndex: T + W }
			},
			children: [/* @__PURE__ */ g("span", {
				className: "truncate max-w-[12rem]",
				children: fe ?? r
			}), pe]
		})
	] }), document.body);
}
function oe(t) {
	return e("w-5 h-5 flex items-center justify-center border-none bg-transparent cursor-pointer rounded transition-colors shrink-0", t ? "text-white/40 hover:text-white/80" : "text-text-tertiary hover:text-text-primary");
}
//#endregion
export { y as i, ae as n, A as r, b as t };
