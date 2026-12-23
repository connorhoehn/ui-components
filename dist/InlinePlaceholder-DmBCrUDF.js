import { f as e } from "./Button-CNs6s-fA.js";
import { L as t } from "./Icons-189DcrPS.js";
import { n, t as r } from "./imageMaxWidth-CoxKnqq_.js";
import { useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/shared/ImageCompare.tsx
var s = {
	square: "aspect-square",
	landscape: "aspect-[4/3]",
	portrait: "aspect-[3/4]",
	wide: "aspect-video"
};
function c({ images: c, label: l = "Image comparison", aspect: u = "landscape", fit: d = "contain", zoomable: f = !0, maxWidth: p, className: m, "data-testid": h }) {
	let [g, _] = i(null), v = c.slice(0, 3);
	if (v.length === 0) return null;
	let y = e("block h-full w-full", d === "cover" ? "object-cover" : "object-contain"), b = v.flatMap((e, t) => e.src ? [t] : []);
	return /* @__PURE__ */ o("div", {
		className: e("@container", m),
		"data-testid": h,
		children: [/* @__PURE__ */ a("ul", {
			"aria-label": l,
			"data-ui-image-compare": v.length,
			className: e("m-0 grid list-none grid-cols-1 gap-3 p-0", v.length === 2 && "@md:grid-cols-2", v.length >= 3 && "@md:grid-cols-2 @2xl:grid-cols-3"),
			children: v.map((n, i) => {
				let c = !!n.src, l = /* @__PURE__ */ a("span", {
					"data-image-compare-frame": !0,
					"data-image-fit": d,
					...c ? {} : { "data-gallery-status": "placeholder" },
					"data-max-width": p,
					className: e("block w-full overflow-hidden rounded-lg bg-surface-inset", s[u], p && r[p]),
					children: c ? /* @__PURE__ */ a("img", {
						src: n.src,
						alt: n.alt ?? n.label,
						loading: "lazy",
						draggable: !1,
						className: y
					}) : /* @__PURE__ */ o("span", {
						"data-image-compare-placeholder": "",
						role: "img",
						"aria-label": `${n.label}: ${n.placeholder ?? "No image"}`,
						className: "flex h-full w-full flex-col items-center justify-center gap-1 px-3 text-center text-xs text-text-tertiary",
						children: [/* @__PURE__ */ a(t, {
							size: 24,
							"aria-hidden": !0
						}), /* @__PURE__ */ a("span", {
							className: "leading-tight",
							children: n.placeholder ?? "No image"
						})]
					})
				});
				return /* @__PURE__ */ a("li", {
					"data-image-compare-pane": i,
					className: "min-w-0",
					children: /* @__PURE__ */ o("figure", {
						className: "m-0 flex flex-col gap-1",
						children: [f && c ? /* @__PURE__ */ a("button", {
							type: "button",
							"aria-label": `Enlarge ${n.label}`,
							onClick: () => _(b.indexOf(i)),
							className: "block w-full cursor-zoom-in rounded-lg border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
							children: l
						}) : l, /* @__PURE__ */ o("figcaption", {
							className: "flex min-w-0 flex-col gap-1",
							children: [/* @__PURE__ */ o("span", {
								className: "flex min-w-0 items-center gap-2",
								children: [/* @__PURE__ */ a("span", {
									"data-image-compare-label": !0,
									className: "truncate text-sm font-medium text-text-primary",
									title: n.label,
									children: n.label
								}), n.meta != null && n.meta !== !1 && /* @__PURE__ */ a("span", {
									className: "shrink-0",
									children: n.meta
								})]
							}), n.description && /* @__PURE__ */ a("span", {
								className: "truncate text-xs text-text-secondary",
								title: n.description,
								children: n.description
							})]
						})]
					})
				}, `${i}-${n.src ?? "placeholder"}`);
			})
		}), f && b.length > 0 && /* @__PURE__ */ a(n, {
			images: b.map((e) => v[e]).map((e) => ({
				src: e.src,
				alt: e.alt ?? e.label,
				caption: e.description ? `${e.label} · ${e.description}` : e.label
			})),
			openIndex: g,
			onNavigate: _,
			onClose: () => _(null)
		})]
	});
}
//#endregion
//#region src/components/shared/InlinePlaceholder.tsx
var l = {
	xs: "text-[12px] gap-2",
	sm: "text-[14px] gap-3"
}, u = {
	start: "justify-start text-left",
	center: "justify-center text-center"
}, d = {
	surface: "text-text-tertiary",
	code: "text-code-raised"
};
function f({ children: t, action: n, size: r = "xs", align: i = "start", tone: s = "surface", className: c, "data-testid": f = "inline-placeholder" }) {
	return /* @__PURE__ */ o("div", {
		"data-testid": f,
		className: e("flex items-center flex-wrap leading-normal", l[r] ?? l.xs, u[i] ?? u.start, d[s] ?? d.surface, c),
		children: [/* @__PURE__ */ a("span", { children: t }), n != null && /* @__PURE__ */ a("span", {
			className: "shrink-0",
			children: n
		})]
	});
}
//#endregion
export { c as n, f as t };
