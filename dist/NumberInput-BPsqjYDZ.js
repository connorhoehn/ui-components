import { f as e } from "./Button-CNs6s-fA.js";
import { t } from "./Input-CGBClXJ7.js";
import { t as n } from "./Textarea-6NQcyoDM.js";
import { forwardRef as r, useCallback as i, useEffect as a, useRef as o, useState as s } from "react";
import { jsx as c } from "react/jsx-runtime";
//#region src/components/forms/InlineEditableText.tsx
var l = {
	title: "text-[14px] font-semibold text-text-primary",
	muted: "text-[12px] text-text-secondary"
};
function u({ value: r, onCommit: i, label: u, placeholder: d, maxLength: f, required: p = !1, disabled: m = !1, size: h = "sm", tone: g = "title", fitContent: _ = !1, bare: v = !1, multiline: y = !1, rows: b = 3, className: x, "data-testid": S = "inline-editable-text" }) {
	let [C, w] = s(!1), [T, E] = s(r), D = o(null), O = o(null), k = o(null), A = o(!1);
	a(() => {
		C || E(r);
	}, [r, C]), a(() => {
		C ? (y ? O.current : D.current)?.select() : A.current && (A.current = !1, k.current?.focus());
	}, [C]);
	let j = () => {
		w(!1);
		let e = T.trim();
		if (p && !e) {
			E(r);
			return;
		}
		e !== r && i(e);
	};
	return C && y ? /* @__PURE__ */ c(n, {
		ref: O,
		rows: b,
		autoResize: !0,
		value: T,
		"aria-label": u,
		placeholder: d,
		maxLength: f,
		autoFocus: !0,
		onChange: (e) => E(e.target.value),
		onBlur: j,
		onKeyDown: (e) => {
			e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), A.current = !0, j()), e.key === "Escape" && (e.preventDefault(), A.current = !0, E(r), w(!1));
		},
		className: e("min-w-0", x),
		"data-testid": `${S}-input`,
		"data-multiline": ""
	}) : C ? /* @__PURE__ */ c(t, {
		ref: D,
		size: h,
		value: T,
		"aria-label": u,
		placeholder: d,
		maxLength: f,
		autoFocus: !0,
		onChange: (e) => E(e.target.value),
		onBlur: j,
		onKeyDown: (e) => {
			e.key === "Enter" && (e.preventDefault(), A.current = !0, j()), e.key === "Escape" && (e.preventDefault(), A.current = !0, E(r), w(!1));
		},
		className: e("min-w-0", (_ || v) && "w-auto min-w-[8ch] [field-sizing:content]", v && "h-auto max-w-full rounded-sm border-0 bg-surface-hover p-0 font-[inherit] focus:ring-0 shadow-[inset_0_-2px_0_var(--color-info)]", x),
		"data-testid": `${S}-input`,
		...v ? { "data-bare": "" } : {}
	}) : /* @__PURE__ */ c("button", {
		"data-ui-part": "",
		ref: k,
		type: "button",
		disabled: m,
		onClick: () => w(!0),
		"aria-label": `${u}: ${r || d || "empty"}. Click to edit.`,
		title: "Click to edit",
		"data-testid": S,
		...v ? { "data-bare": "" } : {},
		className: e("min-w-0 -mx-[5px] rounded border border-transparent bg-transparent px-1 py-0.5 text-left font-[inherit]", "hover:border-border hover:bg-surface-hover focus-visible:border-primary focus-visible:outline-none disabled:cursor-default disabled:hover:border-transparent disabled:hover:bg-transparent", y ? "whitespace-pre-wrap break-words" : "truncate", l[g], v && "mx-0 max-w-full rounded-sm border-0 p-0 align-bottom text-[length:inherit] font-[inherit] leading-[inherit] text-inherit focus-visible:underline focus-visible:decoration-primary focus-visible:decoration-2 focus-visible:underline-offset-4", !r && "italic text-text-tertiary", x),
		children: r || d
	});
}
//#endregion
//#region src/components/forms/NumberInput.tsx
var d = r(function({ value: e, onChange: n, onClear: r, min: a, max: o, step: s, unit: l, placeholder: u, invalid: d = !1, disabled: f = !1, size: p = "md", id: m, name: h, required: g, "aria-label": _, "aria-labelledby": v, "aria-describedby": y, "aria-invalid": b, "aria-required": x, "data-testid": S }, C) {
	let w = i((e) => {
		let t = e;
		return a !== void 0 && t < a && (t = a), o !== void 0 && t > o && (t = o), t;
	}, [a, o]), T = i((e) => {
		let t = e.target.value;
		if (t === "" && r) {
			r();
			return;
		}
		let i = parseFloat(t);
		Number.isNaN(i) || n(i);
	}, [n, r]), E = i((e) => {
		let t = parseFloat(e.target.value);
		if (!Number.isNaN(t)) {
			let e = w(t);
			e !== t && n(e);
		}
	}, [w, n]);
	return /* @__PURE__ */ c(t, {
		ref: C,
		type: "number",
		size: p,
		value: e ?? "",
		min: a,
		max: o,
		step: s,
		placeholder: u,
		invalid: d,
		disabled: f,
		suffix: l ? /* @__PURE__ */ c("span", {
			className: "text-text-tertiary font-sans text-[12px] select-none",
			children: l
		}) : void 0,
		id: m,
		name: h,
		required: g,
		"aria-label": _,
		"aria-labelledby": v,
		"aria-describedby": y,
		"aria-invalid": b,
		"aria-required": x,
		"data-testid": S,
		"data-ui-control": "number",
		onChange: T,
		onBlur: E
	});
});
//#endregion
export { u as n, d as t };
