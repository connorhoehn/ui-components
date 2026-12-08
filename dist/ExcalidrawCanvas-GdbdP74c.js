import { f as e } from "./Button-CNs6s-fA.js";
import { a as t, i as n, o as r, r as i, s as a } from "./camera-CEGBYN_L.js";
import { useCallback as o, useEffect as s, useMemo as ee, useRef as c, useState as te } from "react";
import { jsx as l, jsxs as ne } from "react/jsx-runtime";
import { CaptureUpdateAction as u, Excalidraw as d, Footer as f, reconcileElements as p } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import { useCollaborativeDiagram as re } from "@connorhoehn/realtime-modules/adapters/excalidraw";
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
function m({ ydoc: m, awareness: ae, blockId: oe, user: se, editable: h = !0, className: ce, assetPath: g, onSceneChange: _, followUserId: v = null, followFit: y = "mirror", onViewportInput: b, fitOnOpen: x = !1, fit: S = null, helpButton: C = "corner", onExcalidrawAPI: le, presenceActions: ue }) {
	let w = c(null), T = r(w), E = c(null), D = c(null), O = c(b);
	O.current = b;
	let k = c(x);
	k.current = x;
	let A = c(!1), j = c(!1), [M, de] = te(!1);
	s(() => {
		!g || typeof window > "u" || (window.EXCALIDRAW_ASSET_PATH = g);
	}, [g]);
	let N = o((e) => {
		let t = E.current;
		if (!t) return;
		let n = p(t.getSceneElementsIncludingDeleted(), e, t.getAppState());
		t.updateScene({
			elements: n,
			captureUpdate: u.NEVER
		});
	}, []), { ready: P, collaborators: F, participants: I, commitLocal: L, publishPresence: R, readAll: z } = re({
		ydoc: m,
		awareness: ae,
		blockId: oe,
		user: se,
		onRemoteElements: N
	}), B = o((e) => {
		let t = E.current;
		t && (j.current = !0, t.updateScene({
			appState: {
				scrollX: e.scrollX,
				scrollY: e.scrollY,
				zoom: { value: e.zoom }
			},
			captureUpdate: u.NEVER
		}), setTimeout(() => {
			j.current = !1;
		}, 0));
	}, []), V = o(() => {
		let e = E.current?.getAppState(), t = e?.width ?? 0, n = e?.height ?? 0;
		return t > 0 && n > 0 ? {
			width: t,
			height: n
		} : null;
	}, []), H = o((e, t, r) => {
		let a = n(ie(e.getSceneElementsIncludingDeleted(), r));
		if (!a) return !1;
		let o = r === !0 ? {} : r;
		return B(i(a, t, {
			zoom: o.maxZoom ?? 1,
			minZoom: o.minZoom,
			margin: o.margin,
			overflow: "start"
		})), !0;
	}, [B]), U = o(() => {
		let e = k.current;
		if (!e || A.current) return;
		let t = E.current, n = V();
		if (t) {
			if (!n) {
				fe.current++ < 20 && setTimeout(() => W.current(), 100);
				return;
			}
			H(t, n, e) && (A.current = !0);
		}
	}, [V, H]), fe = c(0), W = c(U);
	W.current = U;
	let G = S?.key, K = c(S);
	K.current = S, s(() => {
		if (G === void 0 || !M) return;
		let e = 0, t, n = () => {
			let r = K.current, i = E.current;
			if (!r || r.key !== G || !i) return;
			let a = V(), { key: o, ...s } = r;
			if (a && H(i, a, s)) {
				A.current = !0;
				return;
			}
			e++ < 20 && (t = setTimeout(n, 100));
		};
		return n(), () => {
			t !== void 0 && clearTimeout(t);
		};
	}, [
		G,
		M,
		V,
		H
	]);
	let q = c(!1);
	s(() => {
		if (q.current || !M || !P) return;
		let e = !1, t = null, n = (r) => {
			if (e || q.current) return;
			let i = E.current, a = i ? z() : [];
			if (i && i.getSceneElementsIncludingDeleted().length > 0) {
				q.current = !0, U();
				return;
			}
			i && a.length > 0 && i.updateScene({
				elements: a,
				captureUpdate: u.NEVER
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
		M,
		P,
		z,
		U
	]);
	let pe = o((e, t) => {
		if (!j.current) {
			let e = {
				scrollX: t.scrollX ?? 0,
				scrollY: t.scrollY ?? 0,
				zoom: t.zoom?.value ?? 1
			};
			t.width && t.height && (e.width = t.width, e.height = t.height);
			let n = D.current, r = !!n && (Math.abs(n.scrollX - e.scrollX) > .5 || Math.abs(n.scrollY - e.scrollY) > .5 || n.zoom !== e.zoom), i = !!n && (n.width !== e.width || n.height !== e.height);
			(!n || r || i) && (D.current = e, R({ viewport: e })), r && (A.current = !0, O.current?.());
		}
		h && (L(e), R({ selectedElementIds: t.selectedElementIds }), _?.(e.length));
	}, [
		L,
		R,
		h,
		_
	]), me = o((e) => {
		R({
			pointer: e.pointer,
			button: e.button
		});
	}, [R]);
	s(() => {
		let e = E.current;
		if (!e) return;
		let t = /* @__PURE__ */ new Map();
		for (let e of F) t.set(e.clientId, {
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
	}, [F, M]);
	let J = ee(() => v ? I.find((e) => !e.isSelf && (e.userId === v || e.clientId === v)) ?? null : null, [v, I])?.viewport, Y = J?.scrollX, X = J?.scrollY, Z = J?.zoom, Q = J?.width, $ = J?.height;
	return s(() => {
		if (!E.current || Y === void 0 || X === void 0 || Z === void 0) return;
		let e = {
			scrollX: Y,
			scrollY: X,
			zoom: Z
		}, n = y === "contain" ? V() : null;
		B(n && Q && $ ? i(t(e, {
			width: Q,
			height: $
		}), n, {
			zoom: Z,
			margin: 0
		}) : e);
	}, [
		Y,
		X,
		Z,
		Q,
		$,
		y,
		M,
		B,
		V
	]), /* @__PURE__ */ ne("div", {
		ref: w,
		"data-testid": "excalidraw-canvas",
		"data-help-button": C,
		className: e("relative h-full w-full", C !== "corner" && "[&_.help-icon:not([data-ui-help])]:hidden!", ce),
		children: [/* @__PURE__ */ l("div", {
			className: "pointer-events-none absolute right-2 top-20 z-[5] flex justify-end",
			children: /* @__PURE__ */ l(a, {
				participants: I,
				actions: ue,
				followingUserId: v
			})
		}), /* @__PURE__ */ l(d, {
			theme: T,
			viewModeEnabled: !h,
			isCollaborating: !0,
			excalidrawAPI: (e) => {
				E.current = e, de(!0), le?.(e);
			},
			onChange: pe,
			onPointerUpdate: me,
			UIOptions: { canvasActions: { toggleTheme: !1 } },
			children: C === "start" && /* @__PURE__ */ l(f, { children: /* @__PURE__ */ l("button", {
				type: "button",
				className: "help-icon",
				"data-ui-help": "",
				"aria-label": "Help",
				title: "Help — ?",
				onClick: () => E.current?.updateScene({ appState: { openDialog: { name: "help" } } }),
				children: /* @__PURE__ */ l("span", {
					"aria-hidden": "true",
					className: "text-sm font-semibold",
					children: "?"
				})
			}) })
		})]
	});
}
//#endregion
export { m as default };
