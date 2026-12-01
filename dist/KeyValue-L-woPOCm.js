import { f as e } from "./Button-DwPf_9pb.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/shared/KeyValue.tsx
function r({ items: r, layout: i = "row", labelWidth: a = "w-28", divided: o = !1, responsive: s = !1, wrap: c = !1, className: l, "aria-label": u, "data-testid": d = "key-value" }) {
	if (r.length === 0) return null;
	let f = i === "row", p = i === "inline", m = i === "stacked-row", h = f && o;
	return /* @__PURE__ */ t("dl", {
		className: e("m-0 min-w-0", s && "@container/key-value", i === "grid" ? "grid grid-cols-2 gap-x-6 gap-y-3" : m ? "flex flex-wrap items-start gap-x-6 gap-y-3" : p ? "flex flex-wrap items-baseline gap-x-4 gap-y-1" : h ? "flex flex-col border-t border-border" : f ? "flex flex-col gap-2" : "flex flex-col gap-3", l),
		"data-layout": i,
		"data-divided": h || void 0,
		"data-testid": d,
		...u ? { "aria-label": u } : {},
		children: r.map((r, i) => /* @__PURE__ */ n("div", {
			className: e("min-w-0", s && h && "flex-wrap @lg/key-value:flex-nowrap", h ? "flex min-h-[38px] items-center gap-3 border-b border-border px-3 py-1.5" : f ? "flex items-baseline gap-3" : p ? "flex items-baseline gap-1" : "flex flex-col gap-1"),
			"data-testid": `${d}-item`,
			"data-key-value-row": "",
			children: [
				/* @__PURE__ */ t("dt", {
					className: e("m-0", s && h && "basis-full @lg/key-value:basis-auto", h ? e("shrink-0 text-sm text-text-primary", a) : "text-text-secondary", !h && (f ? e("shrink-0 text-xs", a) : p ? "shrink-0 text-xs" : "text-[12px]")),
					children: r.label
				}),
				/* @__PURE__ */ t("dd", {
					className: e("m-0 min-w-0", r.wrap ?? c ? "whitespace-normal break-words" : "truncate", "text-sm", r.muted ? "text-text-tertiary" : "text-text-primary", f && "flex-1", r.mono && "font-mono text-[12px]"),
					...r.title ? { title: r.title } : {},
					...r.wrap ?? c ? { "data-wrap": "" } : {},
					children: r.value
				}),
				f && r.action != null && r.action !== !1 && /* @__PURE__ */ t("dd", {
					className: "m-0 flex shrink-0 items-center",
					"data-testid": `${d}-action`,
					children: r.action
				})
			]
		}, `${r.label}-${i}`))
	});
}
//#endregion
export { r as t };
