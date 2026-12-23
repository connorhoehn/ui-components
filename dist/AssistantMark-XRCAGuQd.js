import { f as e } from "./Button-CNs6s-fA.js";
import { c as t } from "./Icons-189DcrPS.js";
import { createContext as n, useContext as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/components/shared/DockedPanelContext.tsx
var a = n(null);
function o() {
	return r(a);
}
function s({ hasHeader: e = !0, fillsHeight: t = !0, children: n }) {
	return /* @__PURE__ */ i(a.Provider, {
		value: {
			hasHeader: e,
			fillsHeight: t
		},
		children: n
	});
}
//#endregion
//#region src/components/social/AssistantMark.tsx
var c = {
	16: "h-4 w-4 rounded",
	20: "h-5 w-5 rounded-md",
	24: "h-6 w-6 rounded-md",
	32: "h-8 w-8 rounded-lg",
	40: "h-10 w-10 rounded-xl",
	64: "h-16 w-16 rounded-2xl"
}, l = {
	16: 12,
	20: 14,
	24: 16,
	32: 18,
	40: 22,
	64: 32
};
function u({ icon: n, size: r = 20, label: a, className: o }) {
	return /* @__PURE__ */ i("span", {
		"data-testid": "assistant-mark",
		...a ? {
			role: "img",
			"aria-label": a
		} : { "aria-hidden": !0 },
		className: e("inline-grid shrink-0 place-items-center border border-accent-border bg-accent-bg text-accent-fg", c[r], o),
		children: n ?? /* @__PURE__ */ i(t, { size: l[r] })
	});
}
//#endregion
export { s as n, o as r, u as t };
