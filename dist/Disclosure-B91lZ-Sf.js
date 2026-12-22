import { f as e } from "./Button-CNs6s-fA.js";
import { c as t, l as n, m as r } from "./tones-B_gRap9d.js";
import { h as i } from "./Icons-CnBzfq1Z.js";
import { useEffect as a, useRef as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/Disclosure.tsx
function u({ summary: u, children: d, open: f, defaultOpen: p = !1, onToggle: m, tone: h, density: g = "default", variant: _ = "default", hint: v, size: y = "md", className: b, summaryClassName: x, bodyClassName: S, "data-testid": C = "disclosure" }) {
	let w = f !== void 0, [T, E] = s(p), D = w ? f : T, O = o(null);
	a(() => {
		let e = O.current;
		e && e.open !== D && (e.open = D);
	}, [D]);
	let k = (e) => {
		let t = e.currentTarget.open;
		w || E(t), m?.(t);
	}, A = h === void 0 ? void 0 : r(h), j = g === "compact", M = _ === "plain", N = y === "lg" && !j, P = v != null && v !== !1;
	return /* @__PURE__ */ l("details", {
		ref: O,
		open: D,
		onToggle: k,
		"data-testid": C,
		"data-size": N ? "lg" : void 0,
		className: e("group", !M && "rounded-md border overflow-hidden", j ? "text-xs" : "text-sm", !M && (A ? t[A] : "border-border"), b),
		children: [/* @__PURE__ */ l("summary", {
			"data-testid": `${C}-summary`,
			className: e("flex items-center gap-2 cursor-pointer select-none list-none marker:hidden [&::-webkit-details-marker]:hidden", j ? "px-3 py-1" : N ? M ? "gap-3 px-0 py-0.5" : "gap-3 px-3 py-2.5" : "px-3 py-2", M ? e("text-text-primary", !N && "hover:bg-surface-hover") : A ? n[A] : "bg-surface text-text-primary hover:bg-surface-hover", x),
			children: [/* @__PURE__ */ c(i, {
				size: j ? 11 : N ? 16 : 14,
				dir: "right",
				className: e("shrink-0 transition-transform duration-150 group-open:rotate-90", N && "text-text-secondary")
			}), P ? /* @__PURE__ */ l("span", {
				className: "flex min-w-0 flex-1 items-baseline gap-x-6",
				children: [/* @__PURE__ */ c("span", {
					className: e("min-w-0 shrink-0", N && "text-[19px] font-semibold leading-7"),
					children: u
				}), /* @__PURE__ */ c("span", {
					className: e("min-w-0 truncate text-text-tertiary", N ? "text-sm" : "text-xs"),
					"data-testid": `${C}-hint`,
					children: v
				})]
			}) : /* @__PURE__ */ c("span", {
				className: e("min-w-0 flex-1", N && "text-[19px] font-semibold leading-7"),
				children: u
			})]
		}), /* @__PURE__ */ c("div", {
			"data-testid": `${C}-body`,
			className: e(!M && "border-t", j ? "px-3 py-1" : "px-3 py-2", !M && (A ? t[A] : "border-border"), S),
			children: d
		})]
	});
}
//#endregion
export { u as t };
