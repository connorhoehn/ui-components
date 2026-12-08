import { f as e, n as t, s as n } from "./Button-DwPf_9pb.js";
import { r } from "./ToastProvider-DB7sO94Y.js";
import { t as i } from "./Chip-DVGdTxaN.js";
import { n as a, t as o } from "./Stack-BPtkNzDm.js";
import { n as s } from "./Text-DyujO08i.js";
import { n as c } from "./safeHref-dF2rw8EK.js";
import { t as l } from "./Card-B4INuMUn.js";
import { t as u } from "./IconButton-BmDqeC-b.js";
import { F as d, m as f, t as p } from "./Icons-DmqMEcux.js";
import { t as m } from "./Disclosure-DHnsuLR0.js";
import { t as h } from "./Tooltip-BaCci7O5.js";
import { t as g } from "./Input-BQkB3poA.js";
import { t as _ } from "./KeyValue-L-woPOCm.js";
import { t as v } from "./EmptyState-BUeW7XOr.js";
import { t as y } from "./ErrorState-Cfh63LhO.js";
import { t as b } from "./LoadingState-D19sK4DN.js";
import { n as x, t as S } from "./imageMaxWidth-Ww93Qo4o.js";
import { a as C, c as w, d as T, i as E, l as D, n as O, o as k, r as A } from "./railType-DDG1ak8-.js";
import { n as j } from "./ChatSidePanelRegistry-DUYRiTBd.js";
import { n as M } from "./Tabs-DPr4d6MR.js";
import { n as N } from "./Avatar-BWzSZ73h.js";
import { t as P } from "./StatusDot-BE5sqjcB.js";
import { i as F } from "./ChoiceList-CUqpUbVG.js";
import { createContext as I, useCallback as L, useContext as R, useEffect as z, useId as B, useLayoutEffect as V, useMemo as H, useRef as U, useState as W } from "react";
import { Fragment as G, jsx as K, jsxs as q } from "react/jsx-runtime";
import { createPortal as ee } from "react-dom";
//#region src/components/shared/ImageCompare.tsx
var te = {
	square: "aspect-square",
	landscape: "aspect-[4/3]",
	portrait: "aspect-[3/4]",
	wide: "aspect-video"
};
function J({ images: t, label: n = "Image comparison", aspect: r = "landscape", fit: i = "contain", zoomable: a = !0, maxWidth: o, className: s, "data-testid": c }) {
	let [l, u] = W(null), f = t.slice(0, 3);
	if (f.length === 0) return null;
	let p = e("block h-full w-full", i === "cover" ? "object-cover" : "object-contain"), m = f.flatMap((e, t) => e.src ? [t] : []);
	return /* @__PURE__ */ q("div", {
		className: e("@container", s),
		"data-testid": c,
		children: [/* @__PURE__ */ K("ul", {
			"aria-label": n,
			"data-ui-image-compare": f.length,
			className: e("m-0 grid list-none grid-cols-1 gap-3 p-0", f.length === 2 && "@md:grid-cols-2", f.length >= 3 && "@md:grid-cols-2 @2xl:grid-cols-3"),
			children: f.map((t, n) => {
				let s = !!t.src, c = /* @__PURE__ */ K("span", {
					"data-image-compare-frame": !0,
					"data-image-fit": i,
					...s ? {} : { "data-gallery-status": "placeholder" },
					"data-max-width": o,
					className: e("block w-full overflow-hidden rounded-lg bg-surface-inset", te[r], o && S[o]),
					children: s ? /* @__PURE__ */ K("img", {
						src: t.src,
						alt: t.alt ?? t.label,
						loading: "lazy",
						draggable: !1,
						className: p
					}) : /* @__PURE__ */ q("span", {
						"data-image-compare-placeholder": "",
						role: "img",
						"aria-label": `${t.label}: ${t.placeholder ?? "No image"}`,
						className: "flex h-full w-full flex-col items-center justify-center gap-1 px-3 text-center text-xs text-text-tertiary",
						children: [/* @__PURE__ */ K(d, {
							size: 24,
							"aria-hidden": !0
						}), /* @__PURE__ */ K("span", {
							className: "leading-tight",
							children: t.placeholder ?? "No image"
						})]
					})
				});
				return /* @__PURE__ */ K("li", {
					"data-image-compare-pane": n,
					className: "min-w-0",
					children: /* @__PURE__ */ q("figure", {
						className: "m-0 flex flex-col gap-1",
						children: [a && s ? /* @__PURE__ */ K("button", {
							type: "button",
							"aria-label": `Enlarge ${t.label}`,
							onClick: () => u(m.indexOf(n)),
							className: "block w-full cursor-zoom-in rounded-lg border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
							children: c
						}) : c, /* @__PURE__ */ q("figcaption", {
							className: "flex min-w-0 flex-col gap-1",
							children: [/* @__PURE__ */ q("span", {
								className: "flex min-w-0 items-center gap-2",
								children: [/* @__PURE__ */ K("span", {
									"data-image-compare-label": !0,
									className: "truncate text-sm font-medium text-text-primary",
									title: t.label,
									children: t.label
								}), t.meta != null && t.meta !== !1 && /* @__PURE__ */ K("span", {
									className: "shrink-0",
									children: t.meta
								})]
							}), t.description && /* @__PURE__ */ K("span", {
								className: "truncate text-xs text-text-secondary",
								title: t.description,
								children: t.description
							})]
						})]
					})
				}, `${n}-${t.src ?? "placeholder"}`);
			})
		}), a && m.length > 0 && /* @__PURE__ */ K(x, {
			images: m.map((e) => f[e]).map((e) => ({
				src: e.src,
				alt: e.alt ?? e.label,
				caption: e.description ? `${e.label} · ${e.description}` : e.label
			})),
			openIndex: l,
			onNavigate: u,
			onClose: () => u(null)
		})]
	});
}
//#endregion
//#region src/components/layout/SplitPane.tsx
var ne = (e, t, n) => Math.min(n, Math.max(t, e));
function re({ primary: t, secondary: n, defaultRatio: r = .55, ratio: i, onRatioChange: a, minPrimaryPx: o = 280, minSecondaryPx: s = 360, dividerLabel: c = "Resize panes", onDividerActivate: l, resizable: u = !0, primaryHidden: d = !1, orientation: f = "horizontal", reclampOnResize: p = !0, className: m, "data-testid": h = "split-pane" }) {
	let g = U(null), [_, v] = W(r), y = i ?? _, b = U(!1), x = f === "vertical", S = L((e) => {
		let t = g.current?.getBoundingClientRect(), n = (x ? t?.height : t?.width) ?? 0, r = n > 0 ? o / n : .15, c = n > 0 ? 1 - s / n : .85, l = Math.round(ne(e, Math.min(r, c), Math.max(r, c)) * 1e6) / 1e6;
		i === void 0 && v(l), a?.(l);
	}, [
		i,
		o,
		s,
		a,
		x
	]), C = (e) => {
		b.current = !0, e.currentTarget.setPointerCapture(e.pointerId), e.preventDefault();
	}, w = (e) => {
		if (!b.current) return;
		let t = g.current?.getBoundingClientRect();
		if (t) {
			if (x) {
				if (t.height === 0) return;
				S((e.clientY - t.top) / t.height);
				return;
			}
			t.width !== 0 && S((e.clientX - t.left) / t.width);
		}
	}, T = (e) => {
		if (b.current) {
			b.current = !1;
			try {
				e.currentTarget.releasePointerCapture(e.pointerId);
			} catch {}
		}
	}, E = (e) => {
		let t = e.shiftKey ? .1 : .02, n = x ? "ArrowUp" : "ArrowLeft", r = x ? "ArrowDown" : "ArrowRight";
		e.key === n ? (e.preventDefault(), S(y - t)) : e.key === r ? (e.preventDefault(), S(y + t)) : e.key === "Home" ? (e.preventDefault(), S(0)) : e.key === "End" ? (e.preventDefault(), S(1)) : (e.key === "Enter" || e.key === " ") && l && (e.preventDefault(), l());
	}, D = n != null;
	if (z(() => {
		if (!u || !D || !p) return;
		let e = () => {
			let e = g.current?.getBoundingClientRect(), t = (x ? e?.height : e?.width) ?? 0;
			if (t <= 0) return;
			let n = o / t, r = 1 - s / t, i = .002;
			(y < Math.min(n, r) - i || y > Math.max(n, r) + i) && S(y);
		};
		window.addEventListener("resize", e);
		let t = g.current, n = t && typeof ResizeObserver < "u" ? new ResizeObserver(e) : null;
		return t && n?.observe(t), () => {
			window.removeEventListener("resize", e), n?.disconnect();
		};
	}, [
		y,
		S,
		u,
		D,
		p,
		o,
		s,
		x
	]), n == null) return /* @__PURE__ */ K("div", {
		ref: g,
		"data-testid": h,
		"data-orientation": x ? "vertical" : void 0,
		className: e("flex h-full min-h-0 min-w-0", x && "flex-col", m),
		children: /* @__PURE__ */ K("div", {
			"data-testid": `${h}-primary`,
			className: "flex min-h-0 min-w-0 flex-1 flex-col",
			children: t
		})
	});
	let O = Math.round(y * 1e6) / 1e4;
	return /* @__PURE__ */ q("div", {
		ref: g,
		"data-testid": h,
		"data-orientation": x ? "vertical" : void 0,
		className: e("flex h-full min-h-0 min-w-0", x && "flex-col", m),
		children: [
			/* @__PURE__ */ K("div", {
				"data-testid": `${h}-primary`,
				hidden: d,
				className: e("min-h-0 min-w-0 flex-col", d ? "hidden" : "flex"),
				style: {
					flexBasis: `${O}%`,
					flexGrow: 0,
					flexShrink: 0
				},
				children: t
			}),
			u && /* @__PURE__ */ K("div", {
				role: "separator",
				"aria-orientation": x ? "horizontal" : "vertical",
				"aria-label": c,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": Math.round(O),
				tabIndex: 0,
				"data-testid": `${h}-divider`,
				onPointerDown: C,
				onPointerMove: w,
				onPointerUp: T,
				onPointerCancel: T,
				onKeyDown: E,
				className: x ? "group relative z-10 -my-1 h-2 shrink-0 cursor-row-resize select-none touch-none bg-transparent outline-none focus-visible:bg-primary/20" : "group relative z-10 -mx-1 w-2 shrink-0 cursor-col-resize select-none touch-none bg-transparent outline-none focus-visible:bg-primary/20",
				children: /* @__PURE__ */ K("div", { className: x ? "absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary" : "absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary" })
			}),
			/* @__PURE__ */ K("div", {
				"data-testid": `${h}-secondary`,
				className: "flex min-h-0 min-w-0 flex-1 flex-col",
				children: n
			})
		]
	});
}
//#endregion
//#region src/components/layout/SidePane.tsx
var Y = {
	defaultRatio: .72,
	ratioMin: .4,
	ratioMax: .85,
	minPrimaryPx: 520,
	minSecondaryPx: 320,
	fitPrimaryPx: 840
};
function ie(e, t = Y) {
	let n = e == null || e === "" ? NaN : Number(e);
	return Number.isFinite(n) ? Math.min(t.ratioMax, Math.max(t.ratioMin, n)) : t.defaultRatio;
}
function ae(e, t = !0) {
	return e === "1" || e !== "0" && t;
}
function oe(e, t = Y) {
	return e == null || e >= t.fitPrimaryPx + t.minSecondaryPx;
}
function se(e, t, n) {
	return !n || t == null || t <= 0 ? e : 1 - Math.min(n.max, Math.max(n.min, (1 - e) * t)) / t;
}
var X = I(null);
function Z(e) {
	return e.registration?.presentation === "document" && e.width != null && e.width < Math.max(640, e.bounds.minPrimaryPx) + 600;
}
function ce(e) {
	return Math.max(e.bounds.minSecondaryPx, e.registration?.widthPx?.min ?? 0);
}
function le(e) {
	if (Z(e)) return 0;
	let t = e.sized ? e.ratio : se(e.ratio, e.width, e.registration?.widthPx), n = e.registration?.presentation === "document", r = n ? Math.max(640, e.bounds.minPrimaryPx) : e.bounds.minPrimaryPx;
	return ue(n && e.width ? Math.max(r / e.width, t) : t, e.width, ce(e), r);
}
function ue(e, t, n, r) {
	if (t == null || t <= 0) return e;
	let i = r / t, a = 1 - n / t;
	return Math.min(Math.max(i, a), Math.max(Math.min(i, a), e));
}
function Q(e) {
	if (typeof window > "u") return null;
	try {
		return window.localStorage.getItem(e);
	} catch {
		return null;
	}
}
function $(e, t) {
	try {
		window.localStorage.setItem(e, t);
	} catch {}
}
function de({ storageKey: e = "uic.side-pane", defaultOpen: t = !0, bounds: n, children: r }) {
	let i = `${e}.open`, a = `${e}.folded`, o = (t) => t === "page" ? `${e}.ratio` : `${e}.ratio.${t}`, s = H(() => ({
		...Y,
		...n ?? {}
	}), [
		n?.defaultRatio,
		n?.ratioMin,
		n?.ratioMax,
		n?.minPrimaryPx,
		n?.minSecondaryPx,
		n?.fitPrimaryPx
	]), [c] = W(() => {
		if (typeof document > "u") return null;
		let e = document.createElement("div");
		return e.className = "flex h-full min-h-0 flex-col", e;
	}), [l] = W(() => {
		if (typeof document > "u") return null;
		let e = document.createElement("span");
		return e.className = "flex items-center gap-1", e.setAttribute("data-testid", "side-pane-actions"), e;
	}), [u, d] = W(null), f = L((e) => (d(e), () => d((t) => t === e ? null : t)), []), [p, m] = W(() => ae(Q(i), t)), [h, g] = W(() => Q(a) === "1"), _ = u?.paneId ?? "page", [v, y] = W({}), b = _ in v ? null : Q(o(_)), x = _ in v ? v[_] : b == null || b === "" ? null : ie(b, s), S = x != null, C = x ?? s.defaultRatio, [w, T] = W(!1), [E, D] = W(null), O = oe(E, s);
	z(() => {
		T(!1);
	}, [O]);
	let k = !!u?.onClose, A = u?.presentation === "document", j = !!u && (p || k) && (O || w || A), M = U(null), N = U(A);
	N.current = A;
	let P = L(() => {
		document.activeElement instanceof HTMLElement && (M.current = document.activeElement), m(!0), $(i, "1"), T(!0), g(!1), $(a, "0");
	}, [i, a]), F = L(() => {
		m(!1), $(i, "0"), T(!1), N.current && requestAnimationFrame(() => {
			M.current?.isConnected && M.current.focus({ preventScroll: !0 });
		});
	}, [i]), I = L(() => g((e) => ($(a, e ? "0" : "1"), !e)), [a]), R = L((e) => {
		let t = Math.min(s.ratioMax, Math.max(s.ratioMin, e));
		y((e) => ({
			...e,
			[_]: t
		})), $(o(_), String(t));
	}, [
		s.ratioMax,
		s.ratioMin,
		_,
		e
	]), B = H(() => ({
		node: c,
		actionsNode: l,
		registration: u,
		register: f,
		open: p || k,
		shown: j,
		fits: O,
		ratio: C,
		width: E,
		bounds: s,
		sized: S,
		folded: h,
		setWidth: D,
		setRatio: R,
		reveal: P,
		collapse: F,
		toggleFolded: I
	}), [
		c,
		l,
		u,
		f,
		p,
		k,
		j,
		O,
		C,
		E,
		s,
		S,
		h,
		R,
		P,
		F,
		I
	]);
	return /* @__PURE__ */ K(X.Provider, {
		value: B,
		children: r
	});
}
var fe = {
	fits: !0,
	registered: !1,
	asked: !1,
	shown: !1,
	explored: !1,
	reveal: () => {},
	collapse: () => {},
	folded: !1,
	toggleFolded: () => {},
	paneWidthPx: 0
};
function pe() {
	let e = R(X);
	return H(() => {
		if (!e) return fe;
		let t = !!e.registration, n = t && e.open, r = le(e), i = !e.shown || e.folded ? 0 : e.width == null ? null : Math.round((1 - r) * e.width);
		return {
			fits: e.fits,
			registered: t,
			asked: n,
			shown: e.shown,
			explored: n && !!e.registration?.explores,
			reveal: e.reveal,
			collapse: e.collapse,
			folded: e.folded,
			toggleFolded: e.toggleFolded,
			paneWidthPx: i
		};
	}, [e]);
}
function me() {
	return R(X) != null;
}
function he() {
	let e = R(X), t = e?.node ?? null, n = !!e?.shown, r = e?.reveal;
	return H(() => ({
		visible: n,
		reveal: r ?? (() => {}),
		attached: () => !!t?.isConnected
	}), [
		n,
		r,
		t
	]);
}
function ge({ children: t, before: r, after: i, paneTestId: a = "side-pane", dividerLabel: o = "Resize page and pane", className: s, "data-testid": c = "side-pane-split" }) {
	let l = R(X), [d, p] = W(null), m = l.setWidth;
	V(() => {
		if (!d) return;
		let e = () => {
			let e = d.getBoundingClientRect().width;
			m(e > 0 ? e : null);
		};
		e(), window.addEventListener("resize", e);
		let t = typeof ResizeObserver > "u" ? null : new ResizeObserver(e);
		return t?.observe(d), () => {
			window.removeEventListener("resize", e), t?.disconnect();
		};
	}, [d, m]);
	let [g, _] = W(null), [v, y] = W(null), { node: b, registration: x, actionsNode: S } = l;
	V(() => {
		S && (v ? S.parentElement !== v && v.appendChild(S) : S.remove());
	}, [S, v]);
	let C = l.shown;
	V(() => {
		b && (C && g ? b.parentElement !== g && g.appendChild(b) : b.remove());
	}, [
		b,
		g,
		C
	]);
	let w = r != null || i != null, T = x?.title ?? "", E = C && x ? /* @__PURE__ */ K(n, {
		density: "compact",
		children: /* @__PURE__ */ K(j, {
			titleAs: Z(l) ? "h1" : void 0,
			title: x.title,
			...x.subtitle ? { subtitle: x.subtitle } : {},
			closeLabel: x.closeLabel ?? `Collapse ${x.title.toLowerCase()}`,
			onClose: x.onClose ?? l.collapse,
			actions: /* @__PURE__ */ q(G, { children: [/* @__PURE__ */ K("span", {
				ref: y,
				className: "contents",
				"data-testid": `${a}-actions-slot`
			}), /* @__PURE__ */ K(h, {
				content: `Minimize ${T.toLowerCase()} to the edge`,
				placement: "bottom",
				children: /* @__PURE__ */ K(u, {
					"aria-label": `Minimize ${T.toLowerCase()}`,
					"aria-expanded": !0,
					onClick: l.toggleFolded,
					icon: /* @__PURE__ */ K(f, {
						dir: "right",
						size: 14
					}),
					"data-testid": `${a}-minimize`
				})
			})] }),
			className: "min-h-0 flex-1 border-l border-border bg-surface",
			"data-testid": a,
			children: /* @__PURE__ */ K("div", {
				ref: _,
				className: "flex h-full min-h-0 flex-col",
				"data-testid": `${a}-slot`
			})
		})
	}) : null, D = l.folded && (C || w), O = D ? null : E || w ? E && !w ? E : /* @__PURE__ */ q("div", {
		className: "flex h-full min-h-0 flex-col bg-surface",
		"data-testid": `${c}-stack`,
		children: [
			r,
			E,
			i
		]
	}) : null, k = C && !D && Z(l), A = C ? le(l) : l.ratio;
	return /* @__PURE__ */ q("div", {
		ref: p,
		className: e("flex h-full min-h-0 min-w-0 flex-row", s),
		children: [/* @__PURE__ */ K("div", {
			className: "flex h-full min-h-0 min-w-0 flex-1 flex-col",
			children: /* @__PURE__ */ K(re, {
				primary: t,
				secondary: O,
				ratio: A,
				onRatioChange: l.setRatio,
				primaryHidden: k,
				resizable: !k,
				reclampOnResize: !1,
				onDividerActivate: l.toggleFolded,
				minPrimaryPx: l.bounds.minPrimaryPx,
				minSecondaryPx: ce(l),
				dividerLabel: o,
				className: "h-full min-h-0",
				"data-testid": c
			})
		}), D && /* @__PURE__ */ K("aside", {
			"aria-label": `${T || "Side pane"} (minimized)`,
			className: "flex w-11 min-w-11 shrink-0 flex-col items-center border-l border-border bg-surface py-1.5",
			"data-testid": `${a}-strip`,
			children: /* @__PURE__ */ K(h, {
				content: `Restore ${T.toLowerCase() || "the pane"}`,
				placement: "left",
				children: /* @__PURE__ */ K(u, {
					variant: "ghost",
					"aria-label": `Restore ${T.toLowerCase() || "the pane"}`,
					"aria-expanded": !1,
					onClick: l.toggleFolded,
					icon: /* @__PURE__ */ K(f, {
						dir: "left",
						size: 14
					}),
					"data-testid": `${a}-restore`
				})
			})
		})]
	});
}
function _e(e) {
	return R(X) ? /* @__PURE__ */ K(ge, { ...e }) : /* @__PURE__ */ K(de, { children: /* @__PURE__ */ K(ge, { ...e }) });
}
function ve({ tabs: e, value: t, onValueChange: n, trailing: r, label: i = "Pane sections", overflow: a = "menu", "data-testid": o = "pane-header" }) {
	return /* @__PURE__ */ q("div", {
		className: "flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 min-h-11 py-1 border-b border-border pl-1 pr-[var(--ui-content-gutter,1rem)]",
		"data-testid": o,
		children: [/* @__PURE__ */ K(M, {
			size: "md",
			variant: "underline",
			indicator: "bar",
			"aria-label": i,
			className: "min-w-0 max-w-full shrink-0 after:hidden",
			...a === "menu" ? { overflowBelow: 360 } : {},
			items: [...e],
			value: t,
			onValueChange: n
		}), r && /* @__PURE__ */ K("div", {
			className: "ml-auto flex min-h-12 min-w-0 flex-wrap items-center justify-end gap-1 py-1",
			"data-testid": `${o}-actions`,
			children: r
		})]
	});
}
function ye({ title: e, subtitle: t, closeLabel: r, onClose: i, widthPx: a, paneId: o, explores: s = !1, presentation: c, tabs: l, value: u, onValueChange: d, trailing: f, actions: p, tabsOverflow: m, footer: h, density: g = "compact", children: _, "data-testid": v = "side-pane-content" }) {
	let y = R(X), b = y?.register, x = U(i);
	x.current = i;
	let S = !!i, C = a?.min, w = a?.max;
	if (z(() => b?.({
		title: e,
		...t ? { subtitle: t } : {},
		...r ? { closeLabel: r } : {},
		...o ? { paneId: o } : {},
		explores: s,
		presentation: c,
		...S ? { onClose: () => x.current?.() } : {},
		...C != null && w != null ? { widthPx: {
			min: C,
			max: w
		} } : {}
	}), [
		b,
		e,
		t,
		r,
		o,
		s,
		c,
		S,
		C,
		w
	]), !y?.node) return null;
	let T = l && l.length > 0 && u != null && d ? /* @__PURE__ */ K(ve, {
		tabs: l.map((e) => ({
			...e,
			testId: e.testId ?? `${v}-tab-${e.id}`
		})),
		value: u,
		onValueChange: d,
		...f ? { trailing: f } : {},
		...m ? { overflow: m } : {},
		"data-testid": `${v}-header-row`
	}) : null;
	return ee(/* @__PURE__ */ q(n, {
		value: g,
		children: [p != null && y.actionsNode && ee(p, y.actionsNode), /* @__PURE__ */ q("div", {
			className: "flex h-full min-h-0 min-w-0 flex-col",
			"data-ui-pane": "side",
			"data-testid": v,
			children: [
				T,
				/* @__PURE__ */ K("div", {
					className: "flex min-h-0 min-w-0 flex-1 flex-col",
					children: _
				}),
				h != null && /* @__PURE__ */ K("div", {
					className: "shrink-0 min-w-0",
					"data-testid": `${v}-footer`,
					children: h
				})
			]
		})]
	}), y.node);
}
//#endregion
//#region src/components/shared/SubjectFrame.tsx
var be = 8;
function xe({ content: t, aspect: n = "landscape", actions: r, className: i, "data-testid": s = "subject-hero" }) {
	let c;
	return c = t.kind === "image" ? /* @__PURE__ */ K(J, {
		images: [{
			src: t.src,
			alt: t.alt,
			label: t.label ?? "Current",
			description: t.description,
			meta: t.meta
		}],
		aspect: n,
		fit: "contain",
		"data-testid": `${s}-image`
	}) : t.kind === "placeholder" ? /* @__PURE__ */ K(J, {
		images: [{
			placeholder: t.text,
			label: t.label ?? "Current"
		}],
		aspect: n,
		fit: "contain",
		"data-testid": `${s}-image`
	}) : t.content, /* @__PURE__ */ q(a, {
		gap: "sm",
		"data-subject-hero": "",
		"data-subject-state": t.kind,
		"data-testid": s,
		className: e("min-w-0", i),
		children: [c, r != null && /* @__PURE__ */ K(o, {
			gap: "sm",
			align: "center",
			wrap: !0,
			"data-testid": `${s}-actions`,
			children: r
		})]
	});
}
function Se({ title: t, titleHidden: n = !1, subtitle: r, badges: c, headerActions: l, tabs: u, hero: d, heroAspect: f, heroActions: p, facts: h = [], factsLabel: g = "Facts", disclosures: v = [], children: y, className: b, "data-testid": x = "subject-frame" }) {
	let S = B(), C = h.length > 8 ? h.length : 0;
	z(() => {
		C && typeof process < "u" && process.env.NODE_ENV !== "production" && console.warn(`SubjectFrame: ${C} facts given; the frame draws at most 8. Move the rest into a disclosure.`);
	}, [C]);
	let w = h.slice(0, 8);
	return /* @__PURE__ */ q("section", {
		"aria-labelledby": S,
		"data-subject-frame": "",
		"data-testid": x,
		className: e("flex min-w-0 flex-col", b),
		children: [
			n && /* @__PURE__ */ K("h2", {
				id: S,
				className: "sr-only",
				"data-subject-title-hidden": "",
				children: t
			}),
			(!n || r != null || c != null || l != null) && /* @__PURE__ */ q("div", {
				"data-ui-part": "",
				"data-subject-part": "title",
				className: "flex min-w-0 items-start justify-between gap-3 px-4 pb-2 pt-3",
				children: [/* @__PURE__ */ q(a, {
					gap: "none",
					className: "min-w-0",
					children: [/* @__PURE__ */ q(o, {
						gap: "sm",
						align: "center",
						className: "min-w-0",
						children: [!n && /* @__PURE__ */ K("h2", {
							id: S,
							className: "m-0 truncate text-base font-semibold text-text-primary",
							children: t
						}), c]
					}), r != null && /* @__PURE__ */ K(s, {
						as: "span",
						size: "xs",
						tone: "secondary",
						className: "truncate",
						children: r
					})]
				}), l != null && /* @__PURE__ */ K(o, {
					gap: "xs",
					align: "center",
					wrap: !1,
					className: "shrink-0",
					children: l
				})]
			}),
			u && /* @__PURE__ */ K("div", {
				"data-ui-part": "",
				"data-subject-part": "tabs",
				children: /* @__PURE__ */ K(ve, {
					tabs: u.items,
					value: u.value,
					onValueChange: u.onValueChange,
					label: u.label ?? "Record sections",
					overflow: u.overflow ?? "scroll",
					"data-testid": `${x}-tabs`
				})
			}),
			y == null ? /* @__PURE__ */ q(a, {
				gap: "lg",
				className: "min-w-0 px-4 py-3",
				children: [
					d && /* @__PURE__ */ K("div", {
						"data-ui-part": "",
						"data-subject-part": "hero",
						children: /* @__PURE__ */ K(xe, {
							content: d,
							aspect: f,
							actions: p,
							"data-testid": `${x}-hero`
						})
					}),
					w.length > 0 && /* @__PURE__ */ K("div", {
						"data-ui-part": "",
						"data-subject-part": "facts",
						"data-subject-facts": w.length,
						children: /* @__PURE__ */ K(_, {
							items: w,
							layout: "row",
							divided: !0,
							"aria-label": g,
							"data-testid": `${x}-facts`
						})
					}),
					v.length > 0 && /* @__PURE__ */ K("div", {
						"data-ui-part": "",
						"data-subject-part": "disclosures",
						children: /* @__PURE__ */ K(a, {
							gap: "sm",
							children: v.map((e) => /* @__PURE__ */ K(m, {
								variant: "plain",
								defaultOpen: e.defaultOpen,
								"data-testid": e["data-testid"] ?? `${x}-disclosure-${e.id}`,
								summary: /* @__PURE__ */ q(o, {
									gap: "sm",
									align: "center",
									justify: "between",
									wrap: !1,
									className: "w-full min-w-0",
									children: [/* @__PURE__ */ q(o, {
										gap: "xs",
										align: "center",
										wrap: !1,
										className: "min-w-0",
										children: [/* @__PURE__ */ K(s, {
											as: "span",
											size: "sm",
											weight: "medium",
											tone: "primary",
											className: "truncate",
											children: e.title
										}), e.count != null && /* @__PURE__ */ K(i, {
											size: "xs",
											tone: "neutral",
											children: e.count
										})]
									}), e.action != null && /* @__PURE__ */ K("span", {
										"data-ui-part": "",
										className: "shrink-0",
										onClick: (e) => e.preventDefault(),
										children: e.action
									})]
								}),
								children: e.children
							}, e.id))
						})
					})
				]
			}) : /* @__PURE__ */ K("div", {
				"data-ui-part": "",
				"data-subject-part": "body",
				className: "min-w-0 px-4 py-3",
				children: y
			})
		]
	});
}
//#endregion
//#region src/components/shared/SubNavLayout.tsx
function Ce(e) {
	let t = [], n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = r.group ?? null;
		if (e === null) {
			(t.length === 0 || t[0].name !== null) && (t.unshift({
				name: null,
				items: []
			}), n.forEach((e, t) => n.set(t, e + 1))), t[0].items.push(r);
			continue;
		}
		let i = n.get(e);
		i === void 0 && (i = t.length, n.set(e, i), t.push({
			name: e,
			items: []
		})), t[i].items.push(r);
	}
	return t;
}
function we({ items: e, storageKey: t, title: n, renderNavItem: r, railLabel: i }) {
	let a = H(() => Ce(e), [e]), o = a.some((e) => e.name !== null);
	return /* @__PURE__ */ K("nav", {
		"aria-label": i,
		className: "flex-1 overflow-y-auto py-1",
		children: o ? a.map((e) => e.name === null ? /* @__PURE__ */ K(Oe, {
			items: e.items,
			renderNavItem: r
		}, "__ungrouped") : /* @__PURE__ */ K(ke, {
			name: e.name,
			items: e.items,
			storageKey: `${t}.${n}.${e.name}`,
			renderNavItem: r
		}, e.name)) : /* @__PURE__ */ K(Oe, {
			items: e,
			renderNavItem: r
		})
	});
}
function Te({ title: t, items: n, compactHeader: r = !1, railContent: i, contentPadding: a = "default", titleAction: o, railHeader: s, railWidth: c = 220, storageKey: l = "subnav", secondaryTitle: u, secondaryItems: d, secondaryStorageKey: f, secondaryRailWidth: p = 200, renderNavItem: m, railLabel: h, contentAs: g = "main", contentLabel: _, collapsed: v = !1, narrow: y = !1, stripActions: b, children: x }) {
	let S = g, C = d && d.length > 0, w = y && !i, [T, E] = W(0), D = L((e) => e ? (E((e) => e + 1), () => E((e) => e - 1)) : () => {}, []), O = v && T > 0, k = /* @__PURE__ */ q("div", {
		className: e("flex h-full min-h-0", w && "[--ui-subnav-layout:rail] @max-[40rem]:flex-col @max-[40rem]:[--ui-subnav-layout:strip]"),
		...w ? { "data-subnav-narrow": "" } : {},
		children: [
			w && /* @__PURE__ */ q("nav", {
				"aria-label": `${h ?? `${t} navigation`} (compact)`,
				className: e("flex shrink-0 overflow-x-auto overflow-y-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] px-2 @min-[40rem]:hidden", "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden", "[&>*]:shrink-0 [&_a]:whitespace-nowrap [&_a]:border-l-0 [&_a]:border-b-[3px] [&_button]:whitespace-nowrap [&_button]:border-l-0"),
				"data-subnav-strip": "",
				children: [/* @__PURE__ */ K(Oe, {
					items: [...n, ...d ?? []],
					renderNavItem: m
				}), b != null && b !== !1 && /* @__PURE__ */ K("div", {
					className: "sticky right-0 ml-auto flex shrink-0 items-center gap-1 bg-[var(--color-surface)] py-1 pl-2",
					"data-subnav-strip-actions": "",
					children: b
				})]
			}),
			/* @__PURE__ */ q("aside", {
				"aria-label": h ?? `${t} navigation`,
				className: e("flex-none border-r border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col overflow-hidden", v && "w-11 min-w-11", w && "@max-[40rem]:hidden"),
				style: v ? void 0 : { width: c },
				"data-collapsed": v ? "true" : void 0,
				children: [
					/* @__PURE__ */ q("div", {
						className: e("flex flex-none items-center border-b border-[var(--color-border)]", v ? "justify-center px-0" : "justify-between px-4", O ? "h-9 py-0" : r ? "py-2.5" : "py-[14px]"),
						children: [!v && /* @__PURE__ */ K("span", {
							className: e("font-semibold text-[var(--color-text-tertiary)] uppercase tracking-[0.05em]", r ? "text-[11px]" : "text-[12px]"),
							children: t
						}), o]
					}),
					s && !v && /* @__PURE__ */ K("div", {
						className: "px-3 py-2 border-b border-[var(--color-border)]",
						children: s
					}),
					!v && (i ? /* @__PURE__ */ K("div", {
						className: "min-h-0 flex-1 overflow-auto",
						"data-subnav-explorer": !0,
						children: i
					}) : /* @__PURE__ */ K(we, {
						items: n,
						storageKey: l,
						title: t,
						renderNavItem: m,
						railLabel: h
					}))
				]
			}),
			C && /* @__PURE__ */ q("aside", {
				"aria-label": `${u ?? t} sections`,
				className: e("flex-none border-r border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col overflow-hidden", w && "@max-[40rem]:hidden"),
				style: { width: p },
				children: [/* @__PURE__ */ K("div", {
					className: "flex items-center justify-between px-4 py-[14px] border-b border-[var(--color-border)]",
					children: /* @__PURE__ */ K("span", {
						className: "text-[12px] font-semibold text-[var(--color-text-tertiary)] uppercase tracking-[0.05em]",
						children: u ?? ""
					})
				}), /* @__PURE__ */ K(we, {
					items: d,
					storageKey: f ?? `${l}.secondary`,
					title: u ?? "secondary",
					renderNavItem: m
				})]
			}),
			/* @__PURE__ */ K(S, {
				"aria-label": _,
				"data-subnav-content": !0,
				className: e("flex-1 min-w-0 min-h-0 overflow-auto", a === "none" ? "p-0" : "p-[var(--ui-page-gutter,1.5rem)]"),
				children: /* @__PURE__ */ K(Ee.Provider, {
					value: D,
					children: x
				})
			})
		]
	});
	return w ? /* @__PURE__ */ K("div", {
		className: "@container flex h-full min-h-0 min-w-0 flex-col",
		"data-subnav-container": "",
		children: k
	}) : k;
}
var Ee = I(null);
function De(e) {
	let t = R(Ee);
	V(() => t ? t(e) : void 0, [t, e]);
}
function Oe({ items: e, renderNavItem: t }) {
	return /* @__PURE__ */ K(G, { children: e.map((e) => /* @__PURE__ */ K(Ae, {
		item: e,
		renderNavItem: t
	}, e.path)) });
}
function ke({ name: t, items: n, storageKey: r, renderNavItem: i }) {
	let [a, o] = W(() => typeof window > "u" ? !1 : window.localStorage?.getItem(r) === "1");
	z(() => {
		typeof window > "u" || (a ? window.localStorage?.setItem(r, "1") : window.localStorage?.removeItem(r));
	}, [a, r]);
	let s = B(), c = U(null), l = U(null), u = () => {
		if (!a) {
			let e = typeof document > "u" ? null : document.activeElement;
			e && l.current?.contains(e) && c.current?.focus();
		}
		o((e) => !e);
	}, d = n.find((e) => e.groupScrollAfter)?.groupScrollAfter, f = d ? {
		maxHeight: d * 36,
		overflowY: "auto"
	} : void 0;
	return /* @__PURE__ */ q("section", {
		"data-ui-part": "",
		className: "border-b border-[var(--color-border)]",
		children: [/* @__PURE__ */ q("button", {
			"data-ui-part": "",
			type: "button",
			ref: c,
			onClick: u,
			className: e("flex items-center gap-1.5 w-full px-2 bg-transparent border-none cursor-pointer text-left hover:bg-surface-hover", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary", k, E, C),
			"aria-expanded": !a,
			"aria-controls": s,
			"data-testid": "subnav-group-header",
			children: [
				/* @__PURE__ */ K("span", {
					className: "grid h-5 w-5 shrink-0 place-items-center",
					"aria-hidden": "true",
					children: /* @__PURE__ */ K(T, { open: !a })
				}),
				/* @__PURE__ */ K("span", {
					className: "min-w-0 flex-1 truncate",
					children: t
				}),
				/* @__PURE__ */ K("span", {
					className: e("shrink-0 pr-1", A),
					"aria-label": `${n.length} items`,
					"data-testid": "subnav-group-count",
					children: n.length
				})
			]
		}), !a && /* @__PURE__ */ K("div", {
			id: s,
			ref: l,
			style: f,
			children: n.map((e) => /* @__PURE__ */ K(Ae, {
				item: e,
				renderNavItem: i
			}, e.path))
		})]
	});
}
function Ae({ item: t, renderNavItem: n }) {
	let r = t.accent === "danger" ? "var(--color-danger)" : t.accent === "warning" ? "var(--color-warning)" : t.accent === "success" ? "var(--color-success)" : void 0, i = /* @__PURE__ */ q(G, { children: [/* @__PURE__ */ q("div", {
		className: "flex min-w-0 items-center justify-between gap-2",
		children: [
			/* @__PURE__ */ K("span", {
				className: e("min-w-0 truncate", w),
				style: r ? { color: r } : void 0,
				"data-testid": "subnav-item-label",
				"data-ui-text": "rail-item",
				children: t.label
			}),
			t.activity && /* @__PURE__ */ K("span", {
				className: "ml-auto shrink-0 text-primary",
				role: "img",
				"aria-label": t.activity.label,
				title: t.activity.label,
				"data-testid": "subnav-item-activity",
				children: /* @__PURE__ */ K(p, { size: 13 })
			}),
			t.count !== void 0 && /* @__PURE__ */ K("span", {
				className: e("shrink-0", "text-[12px] font-medium leading-4 tabular-nums text-text-secondary"),
				"data-testid": "subnav-item-count",
				children: t.count
			})
		]
	}), t.hint && /* @__PURE__ */ K("div", {
		className: "text-[12px] leading-4 text-[var(--color-text-tertiary)] mt-0.5",
		children: t.hint
	})] });
	return t.onClick ? /* @__PURE__ */ K("button", {
		"data-ui-part": "",
		type: "button",
		onClick: t.onClick,
		className: e("block w-full px-[14px] border-l-[3px] border-transparent border-t-0 border-r-0 border-b-0 bg-transparent text-text-primary text-left cursor-pointer font-[inherit] hover:bg-surface-hover", D),
		children: i
	}) : n ? /* @__PURE__ */ K(G, { children: n(t, i, {
		display: "block",
		padding: "9px 14px",
		borderLeft: "3px solid transparent",
		color: "var(--color-text-primary)",
		textDecoration: "none",
		cursor: "pointer"
	}) }) : /* @__PURE__ */ K("a", {
		href: c(t.path) ?? void 0,
		className: Me,
		children: i
	});
}
var je = {
	borderLeft: "3px solid var(--color-primary)",
	background: "color-mix(in srgb, var(--color-primary) 8%, transparent)",
	color: "var(--color-text-primary)"
}, Me = `block px-[14px] ${D} border-l-[3px] border-transparent text-text-primary no-underline cursor-pointer hover:bg-surface-hover`, Ne = `block px-[14px] ${D} border-l-[3px] border-primary ${O} text-text-primary no-underline cursor-pointer`, Pe = e("inline-flex items-center gap-1 rounded border-0 bg-transparent p-0 text-[13px] font-medium text-primary no-underline", "cursor-pointer hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary");
function Fe({ title: t, label: n, actions: r, header: a, footer: o, children: s, width: l = "md", count: d, heading: p = "compact", countStyle: m = "chip", back: h, collapsed: g = !1, collapsedContent: _, onToggle: v, toggleLabel: y, toggleTestId: b, className: x, "data-testid": S = "workspace-rail" }) {
	let C = m === "plain" || p === "label", w = !!(t || r || v);
	De(w && p === "compact");
	let T = y ?? `${g ? "Show" : "Hide"} ${n ?? t ?? "the list"}`;
	return /* @__PURE__ */ q("nav", {
		"aria-label": n ?? t ?? "Workspace",
		"data-testid": S,
		"data-collapsed": g,
		className: e("flex h-full min-h-0 shrink-0 flex-col border-r border-border bg-surface-panel", g ? "w-9" : l === "xs" ? "w-[220px]" : l === "sm" ? "w-[240px]" : l === "ms" ? "w-[264px]" : l === "lg" ? "w-[368px]" : l === "ml" ? "w-[320px]" : "w-[300px]", x),
		children: [
			h && !g && /* @__PURE__ */ K("div", {
				className: e("flex shrink-0 items-center pt-4", p === "compact" ? "px-3" : "px-4"),
				"data-testid": `${S}-back-row`,
				children: h.href ? /* @__PURE__ */ q("a", {
					href: c(h.href) ?? void 0,
					onClick: h.onClick,
					className: Pe,
					"data-testid": `${S}-back`,
					children: [/* @__PURE__ */ K(f, {
						dir: "left",
						size: 14
					}), h.label]
				}) : /* @__PURE__ */ q("button", {
					"data-ui-part": "",
					type: "button",
					onClick: h.onClick,
					className: Pe,
					"data-testid": `${S}-back`,
					children: [/* @__PURE__ */ K(f, {
						dir: "left",
						size: 14
					}), h.label]
				})
			}),
			w && /* @__PURE__ */ q("div", {
				className: e("flex shrink-0 items-center gap-1", p === "compact" ? "h-9 border-b border-border" : "h-14", g ? "justify-center" : p === "compact" ? "pl-3 pr-2" : "pl-4 pr-3"),
				"data-testid": `${S}-header`,
				"data-rail-inset": p === "compact" ? 12 : 16,
				children: [
					!g && (t ? /* @__PURE__ */ q("h2", {
						className: e("m-0 flex min-w-0 flex-1 items-center gap-2 text-text-primary", p === "prominent" ? "text-[18px] font-semibold" : p === "label" ? e("text-[12px] font-semibold uppercase leading-4 tracking-wide", "text-text-secondary") : p === "caption" ? "text-[12px] font-semibold uppercase tracking-[0.06em]" : "text-[12px] font-semibold"),
						"data-testid": `${S}-title`,
						children: [
							/* @__PURE__ */ K("span", {
								className: "min-w-0 truncate",
								children: t
							}),
							typeof d == "number" && C && /* @__PURE__ */ K("span", {
								className: e("shrink-0", p === "label" ? "text-[12px] font-medium leading-4 normal-case tracking-normal tabular-nums text-text-tertiary" : "text-xs font-medium text-text-secondary"),
								"aria-label": `${d} items`,
								"data-testid": `${S}-count`,
								"data-count-style": "plain",
								children: d
							}),
							typeof d == "number" && !C && /* @__PURE__ */ K(i, {
								size: p === "prominent" ? "md" : p === "caption" ? "sm" : "xs",
								tone: "neutral",
								className: e("shrink-0", p === "caption" && "py-1"),
								"aria-label": `${d} items`,
								"data-testid": `${S}-count`,
								children: d
							})
						]
					}) : /* @__PURE__ */ K("span", { className: "flex-1" })),
					!g && r != null && /* @__PURE__ */ K("div", {
						className: "flex shrink-0 items-center gap-1",
						"data-testid": `${S}-actions`,
						children: r
					}),
					v && /* @__PURE__ */ K(u, {
						size: "sm",
						variant: "ghost",
						"aria-label": T,
						title: T,
						"aria-expanded": !g,
						onClick: v,
						icon: /* @__PURE__ */ K(f, {
							dir: g ? "right" : "left",
							size: 14
						}),
						"data-testid": b ?? `${S}-${g ? "unfold" : "fold"}`
					})
				]
			}),
			!g && a && /* @__PURE__ */ K("div", {
				className: e("shrink-0 py-3", p === "compact" ? "px-3" : "px-4 pt-0"),
				"data-rail-header-slot": "",
				children: a
			}),
			/* @__PURE__ */ K("div", {
				className: "min-h-0 flex-1 overflow-y-auto overflow-x-hidden",
				"data-testid": `${S}-scroll`,
				children: g ? _ : s
			}),
			!g && o && /* @__PURE__ */ K("div", {
				className: "shrink-0 border-t border-border px-3 py-2",
				children: o
			})
		]
	});
}
//#endregion
//#region src/components/hangout/InviteCandidateList.tsx
function Ie({ candidates: n, onInvite: r, loading: i = !1, resetKey: a, children: o, tone: s = "light", searchable: c = !1, grouped: l = !1, selectMode: u = "multi", onPick: d, confirmLabel: f = "Invite", confirmLoadingLabel: p = "Inviting…", confirmCountLabel: m, className: h, "data-testid": _ }) {
	let v = s === "dark", y = u === "single", [b, x] = W(() => /* @__PURE__ */ new Set()), [S, C] = W("");
	z(() => {
		x(/* @__PURE__ */ new Set()), C("");
	}, [a]);
	let w = H(() => n.filter((e) => !e.alreadyInCall), [n]);
	z(() => {
		x((e) => {
			if (e.size === 0) return e;
			let t = new Set(w.map((e) => e.userId)), n = !1, r = /* @__PURE__ */ new Set();
			for (let i of e) t.has(i) ? r.add(i) : n = !0;
			return n ? r : e;
		});
	}, [w]);
	let T = H(() => {
		let e = S.trim().toLowerCase();
		return !c || !e ? n : n.filter((t) => t.name.toLowerCase().includes(e) || t.userId.toLowerCase().includes(e));
	}, [
		n,
		c,
		S
	]), E = (e) => {
		x((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, D = b.size, O = (t) => {
		let n = !!t.alreadyInCall || !!t.disabled || i, r = !y && b.has(t.userId);
		return /* @__PURE__ */ K("li", { children: /* @__PURE__ */ q("button", {
			"data-ui-part": "",
			type: "button",
			disabled: n,
			"aria-pressed": y ? void 0 : r,
			onClick: () => {
				y ? d?.(t.userId) : E(t.userId);
			},
			"data-testid": "invite-candidate",
			"data-user-id": t.userId,
			"data-selected": r ? "true" : "false",
			"data-already-in-call": t.alreadyInCall ? "true" : "false",
			"data-disabled": n ? "true" : "false",
			className: e("flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left", n ? "opacity-50 cursor-not-allowed" : e("cursor-pointer", v ? "hover:bg-white/10" : "hover:bg-surface-hover"), r && (v ? "bg-white/10" : "bg-surface-hover")),
			children: [
				/* @__PURE__ */ q("span", {
					className: "relative inline-flex shrink-0",
					children: [/* @__PURE__ */ K(N, {
						name: t.name,
						src: t.avatarUrl,
						color: t.color,
						size: 24
					}), t.online !== void 0 && /* @__PURE__ */ K(F, {
						state: t.online ? "online" : "offline",
						pulse: !1,
						size: "xs",
						className: e("absolute -bottom-0.5 -right-0.5 rounded-full ring-2", v ? "ring-call-chrome" : "ring-surface")
					})]
				}),
				/* @__PURE__ */ K("span", {
					className: e("flex-1 truncate text-[13px]", v ? "text-white" : "text-text-primary"),
					children: t.name
				}),
				t.online === !1 && t.lastSeenLabel && /* @__PURE__ */ K("span", {
					"data-testid": "invite-candidate-last-seen",
					className: e("shrink-0 text-[11px]", v ? "text-white/50" : "text-neutral"),
					children: t.lastSeenLabel
				}),
				t.statusLabel && !t.alreadyInCall && !t.pending && /* @__PURE__ */ K("span", {
					"data-testid": "invite-candidate-status",
					className: e("shrink-0 text-[11px]", v ? "text-white/50" : "text-neutral"),
					children: t.statusLabel
				}),
				t.alreadyInCall ? /* @__PURE__ */ K("span", {
					className: e("text-[11px]", v ? "text-white/50" : "text-neutral"),
					children: "In call"
				}) : t.pending ? /* @__PURE__ */ K("span", {
					className: e("text-[11px]", v ? "text-white/50" : "text-neutral"),
					children: "Ringing…"
				}) : y || t.disabled ? null : /* @__PURE__ */ K("span", {
					"aria-hidden": "true",
					className: e("grid h-4 w-4 place-items-center rounded border text-[10px]", r ? "border-transparent bg-primary text-on-primary" : e("text-transparent", v ? "border-white/30" : "border-border")),
					children: "✓"
				})
			]
		}) }, t.userId);
	}, k = (t, n) => /* @__PURE__ */ K("li", {
		"data-testid": `people-group-${n}`,
		"aria-hidden": "true",
		className: e("px-2 pb-0.5 pt-2 text-[11px] font-semibold uppercase tracking-wide first:pt-0", v ? "text-white/40" : "text-text-tertiary"),
		children: t
	}, `section-${n}`), A = l ? T.filter((e) => e.online === !0) : [], j = l ? T.filter((e) => e.online !== !0) : [], M = /* @__PURE__ */ q(G, { children: [c && /* @__PURE__ */ K(g, {
		type: "search",
		size: "sm",
		value: S,
		onChange: (e) => C(e.target.value),
		placeholder: "Search people",
		"aria-label": "Search people",
		"data-testid": "people-search",
		className: e("mb-1", v && "border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:border-white/40 focus:bg-white/10 focus:ring-white/20")
	}), n.length === 0 ? /* @__PURE__ */ K("p", {
		className: e("m-0 text-[13px]", v ? "text-white/60" : "text-text-secondary"),
		"data-testid": "invite-to-call-empty",
		children: l ? "No one to show yet." : "Nobody else is online right now."
	}) : w.length === 0 ? /* @__PURE__ */ K("p", {
		className: e("m-0 text-[13px]", v ? "text-white/60" : "text-text-secondary"),
		"data-testid": "invite-to-call-everyone-here",
		children: "Everyone who's online is already on this call."
	}) : T.length === 0 ? /* @__PURE__ */ q("p", {
		className: e("m-0 text-[13px]", v ? "text-white/60" : "text-text-secondary"),
		"data-testid": "people-search-empty",
		children: [
			"No one matches “",
			S.trim(),
			"”."
		]
	}) : /* @__PURE__ */ K("ul", {
		className: "flex flex-col gap-1 m-0 p-0 list-none max-h-[min(55vh,480px)] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-gutter:stable]",
		"aria-label": "People you can invite",
		children: l ? /* @__PURE__ */ q(G, { children: [
			A.length > 0 && k("Online", "online"),
			A.map(O),
			j.length > 0 && k("Offline", "offline"),
			j.map(O)
		] }) : T.map(O)
	})] }), P = y ? null : /* @__PURE__ */ K(t, {
		variant: "primary",
		size: "md",
		onClick: () => {
			let e = [...b];
			x(/* @__PURE__ */ new Set()), r(e);
		},
		disabled: i || D === 0,
		"data-autofocus": !0,
		"data-testid": _ ? `${_}-confirm` : "invite-to-call-confirm",
		children: i ? p : D === 0 ? f : m ? m(D) : `${f} ${D} ${D === 1 ? "person" : "people"}`
	});
	return o ? /* @__PURE__ */ K(G, { children: o({
		list: M,
		confirm: P
	}) }) : /* @__PURE__ */ q("div", {
		className: e("flex flex-col gap-3", h),
		"data-testid": _,
		children: [M, P && /* @__PURE__ */ K("div", {
			className: "flex justify-end",
			children: P
		})]
	});
}
//#endregion
//#region src/components/social/ActivityPanel.tsx
function Le() {
	return "";
}
var Re = 50;
function ze(e) {
	let t = e.detail;
	switch (e.eventType) {
		case "social.room.join": return {
			icon: "🚪",
			text: `Joined room ${t.roomId?.slice(0, 8) ?? ""}`
		};
		case "social.room.leave": return {
			icon: "🚪",
			text: `Left room ${t.roomId?.slice(0, 8) ?? ""}`
		};
		case "social.follow": return {
			icon: "👥",
			text: `Followed @${t.followeeId?.slice(0, 8) ?? ""}`
		};
		case "social.unfollow": return {
			icon: "👥",
			text: `Unfollowed @${t.followeeId?.slice(0, 8) ?? ""}`
		};
		case "social.like": return {
			icon: "❤️",
			text: `Liked ${t.contentId?.slice(0, 8) ?? "content"}`
		};
		case "social.reaction": return {
			icon: t.emoji ?? "😀",
			text: `Reacted to ${t.contentId?.slice(0, 8) ?? "content"}`
		};
		case "social.post.created": return {
			icon: "📝",
			text: `Posted in room ${t.roomId?.slice(0, 8) ?? ""}`
		};
		case "social.comment.created": return {
			icon: "💬",
			text: `Commented in room ${t.roomId?.slice(0, 8) ?? ""}`
		};
		case "pipeline.run.started": {
			let e = t.pipelineId ?? "";
			return {
				icon: "▶",
				text: e ? `Triggered pipeline ${e}` : "Triggered pipeline"
			};
		}
		case "pipeline.run.completed": return {
			icon: "✓",
			text: typeof t.durationMs == "number" ? `Pipeline run completed in ${t.durationMs}ms` : "Pipeline run completed"
		};
		case "pipeline.run.failed": return {
			icon: "✕",
			text: `Pipeline run failed: ${t.error ?? "unknown error"}`
		};
		case "pipeline.approval.requested": return {
			icon: "✋",
			text: "Approval requested"
		};
		default: return {
			icon: "ℹ️",
			text: e.eventType
		};
	}
}
function Be(e) {
	let t = Date.now() - new Date(e).getTime(), n = Math.floor(t / 1e3);
	return n < 60 ? "just now" : n < 3600 ? `${Math.floor(n / 60)}m ago` : e.slice(0, 10);
}
function Ve(e) {
	if (!e) return null;
	try {
		return JSON.parse(atob(e.split(".")[1])).sub;
	} catch {
		return null;
	}
}
function He({ idToken: e, sendMessage: t, onMessage: n, connectionState: i, baseUrl: a, fetchActivity: o, onError: s }) {
	let [c, l] = W([]), [u, d] = W(!0), [f, p] = W(!1), [m, h] = W(null), [g, _] = W(0), v = U(t);
	z(() => {
		v.current = t;
	}, [t]);
	let { toast: y } = r(), b = U(s);
	z(() => {
		b.current = s;
	}, [s]);
	let x = Ve(e), S = L(() => _((e) => e + 1), []);
	return z(() => {
		if (o) {
			let t = !1;
			return d(!0), h(null), Promise.resolve(o({
				idToken: e,
				limit: 20
			})).then((e) => {
				t || (l(e?.items ?? []), h(null));
			}).catch((e) => {
				if (t) return;
				let n = e instanceof Error ? e : Error(String(e));
				console.error("[activity] fetch failed:", e), h(n.message), y("Couldn't load activity feed", { type: "error" }), b.current?.(n);
			}).finally(() => {
				t || d(!1);
			}), () => {
				t = !0;
			};
		}
		let t = a ?? Le();
		if (!e || !t) {
			d(!1);
			return;
		}
		let n = !1;
		return d(!0), h(null), fetch(`${t}/api/activity?limit=20`, { headers: { Authorization: `Bearer ${e}` } }).then((e) => {
			if (!e.ok) throw Error(`HTTP ${e.status}`);
			return e.json();
		}).then((e) => {
			!n && e?.items && (l(e.items), h(null));
		}).catch((e) => {
			if (n) return;
			let t = e instanceof Error ? e : Error(String(e));
			console.error("[activity] fetch failed:", e), h(t.message), y("Couldn't load activity feed", { type: "error" }), b.current?.(t);
		}).finally(() => {
			n || d(!1);
		}), () => {
			n = !0;
		};
	}, [
		e,
		g,
		y,
		a,
		o
	]), z(() => {
		if (i !== "connected" || !x) {
			p(!1);
			return;
		}
		let e = `activity:${x}`;
		return v.current({
			service: "activity",
			action: "subscribe",
			channelId: e
		}), p(!0), () => {
			v.current({
				service: "activity",
				action: "unsubscribe",
				channelId: e
			}), p(!1);
		};
	}, [i, x]), z(() => n((e) => {
		if (e.type !== "activity:event") return;
		let t = e.payload;
		t && l((e) => e.length > 0 && e[0].timestamp === t.timestamp && e[0].eventType === t.eventType ? e : [{
			eventType: t.eventType,
			timestamp: t.timestamp,
			detail: t.detail
		}, ...e].slice(0, Re));
	}), [n]), {
		items: c,
		loading: u,
		isLive: f,
		error: m,
		retry: S
	};
}
function Ue({ idToken: n, sendMessage: r, onMessage: i, connectionState: s, baseUrl: c, fetchActivity: u, onError: d }) {
	let { items: f, loading: p, isLive: m, error: h, retry: g } = He({
		idToken: n,
		sendMessage: r,
		onMessage: i,
		connectionState: s,
		baseUrl: c,
		fetchActivity: u,
		onError: d
	});
	return /* @__PURE__ */ q(l, {
		padding: "md",
		children: [/* @__PURE__ */ q(o, {
			gap: "sm",
			align: "center",
			className: "mb-3",
			children: [/* @__PURE__ */ K("h2", {
				className: "text-xs font-semibold uppercase tracking-wide text-text-secondary m-0",
				children: "Activity"
			}), m && /* @__PURE__ */ K(P, {
				color: "var(--color-success)",
				size: "xs",
				title: "Live",
				"aria-label": "Live"
			})]
		}), p ? /* @__PURE__ */ K(b, { label: "Loading..." }) : h && f.length === 0 ? /* @__PURE__ */ K(y, {
			title: "Couldn't load activity",
			body: h,
			action: /* @__PURE__ */ K(t, {
				variant: "secondary",
				size: "sm",
				onClick: g,
				children: "Retry"
			})
		}) : f.length === 0 ? /* @__PURE__ */ K(v, { title: "No activity yet" }) : /* @__PURE__ */ K(a, {
			gap: "none",
			children: f.map((t, n) => {
				let { icon: r, text: i } = ze(t);
				return /* @__PURE__ */ q(o, {
					gap: "sm",
					align: "center",
					className: e("py-2", n < f.length - 1 && "border-b border-surface-hover"),
					children: [
						/* @__PURE__ */ K("span", {
							className: "w-6 shrink-0 text-center",
							children: r
						}),
						/* @__PURE__ */ K("span", {
							className: "flex-1 text-sm text-text-primary",
							children: i
						}),
						/* @__PURE__ */ K("span", {
							className: "text-xs text-text-tertiary shrink-0",
							children: Be(t.timestamp)
						})
					]
				}, n);
			})
		})]
	});
}
//#endregion
export { he as C, J as E, me as S, re as T, se as _, Te as a, ie as b, Me as c, xe as d, ve as f, _e as g, de as h, Fe as i, be as l, ye as m, Ie as n, Ne as o, Y as p, Pe as r, je as s, Ue as t, Se as u, ue as v, pe as w, oe as x, ae as y };
