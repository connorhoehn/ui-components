import { f as e } from "./Button-DwPf_9pb.js";
import { t } from "./overlayStack-BFH9XXvN.js";
import { r as n } from "./focusTrap-CmWJlptm.js";
import { useEffect as r, useRef as i, useState as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { createPortal as l } from "react-dom";
//#region src/components/shared/ImageLightbox.tsx
var u = e("absolute top-1/2 -translate-y-1/2 flex items-center justify-center", "w-10 h-10 rounded-full bg-black/50 text-white text-xl leading-none", "hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80");
function d({ images: d, openIndex: f, onClose: p, onNavigate: m }) {
	let h = i(null), g = i(null), [_, v] = a(f);
	r(() => {
		v(f);
	}, [f]);
	let y = f !== null && d.length > 0, b = t(y), x = m ? f : _ ?? f, S = x === null ? 0 : Math.min(Math.max(x, 0), d.length - 1), C = (e) => {
		let t = d.length;
		if (t < 2) return;
		let n = (S + e + t) % t;
		m ? m(n) : v(n);
	};
	if (r(() => {
		if (y) return g.current = typeof document < "u" ? document.activeElement : null, h.current?.focus(), () => {
			let e = g.current;
			e && typeof e.focus == "function" && document.contains(e) && e.focus(), g.current = null;
		};
	}, [y]), r(() => {
		if (!y) return;
		let e = (e) => {
			b() && (e.key === "Tab" ? n(e, h.current) : e.key === "Escape" ? (e.stopPropagation(), p()) : e.key === "ArrowLeft" ? (e.preventDefault(), C(-1)) : e.key === "ArrowRight" && (e.preventDefault(), C(1)));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		y,
		S,
		d.length,
		p,
		m,
		b
	]), !y) return null;
	let w = d[S], T = d.length > 1;
	return l(/* @__PURE__ */ c("div", {
		ref: h,
		"data-testid": "image-lightbox",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": w.caption ?? w.alt ?? `Image ${S + 1} of ${d.length}`,
		tabIndex: -1,
		className: "fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 outline-none",
		onClick: p,
		children: [
			/* @__PURE__ */ c("div", {
				"data-testid": "image-lightbox-counter",
				className: "absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 font-mono text-xs text-white/90",
				children: [
					S + 1,
					" / ",
					d.length
				]
			}),
			/* @__PURE__ */ s("button", {
				"data-ui-part": "",
				type: "button",
				"aria-label": "Close",
				"data-testid": "image-lightbox-close",
				className: e("absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full", "bg-black/50 text-lg leading-none text-white hover:bg-black/70", "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"),
				onClick: (e) => {
					e.stopPropagation(), p();
				},
				children: "✕"
			}),
			/* @__PURE__ */ c("figure", {
				className: "flex max-h-[85vh] max-w-[85vw] flex-col items-center gap-2",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ s("img", {
					"data-testid": "image-lightbox-img",
					src: w.src,
					alt: w.alt ?? "",
					className: "max-h-[85vh] max-w-[85vw] rounded-md object-contain"
				}), w.caption && /* @__PURE__ */ s("figcaption", {
					"data-testid": "image-lightbox-caption",
					className: "max-w-[85vw] truncate rounded bg-black/60 px-3 py-1 text-center text-xs text-white/90",
					children: w.caption
				})]
			}),
			T && /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("button", {
				"data-ui-part": "",
				type: "button",
				"aria-label": "Previous image",
				"data-testid": "image-lightbox-prev",
				className: e(u, "left-3"),
				onClick: (e) => {
					e.stopPropagation(), C(-1);
				},
				children: "‹"
			}), /* @__PURE__ */ s("button", {
				"data-ui-part": "",
				type: "button",
				"aria-label": "Next image",
				"data-testid": "image-lightbox-next",
				className: e(u, "right-3"),
				onClick: (e) => {
					e.stopPropagation(), C(1);
				},
				children: "›"
			})] })
		]
	}), document.body);
}
//#endregion
//#region src/components/image/imageMaxWidth.ts
var f = {
	xs: "max-w-xs",
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg"
};
//#endregion
export { d as n, f as t };
