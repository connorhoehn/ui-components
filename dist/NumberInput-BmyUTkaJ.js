import { f as e } from "./Button-DwPf_9pb.js";
import { t } from "./Input-B5h9UXBs.js";
import { t as n } from "./Textarea-MJCZpfkl.js";
import { forwardRef as r, useCallback as i, useEffect as a, useRef as o, useState as s } from "react";
import { jsx as c } from "react/jsx-runtime";
//#region src/components/forms/InlineEditableText.tsx
var l = {
	title: "text-[14px] font-semibold text-text-primary",
	muted: "text-[12px] text-text-secondary"
};
function u({ value: r, onCommit: i, label: u, placeholder: d, maxLength: f, required: p = !1, disabled: m = !1, size: h = "sm", tone: g = "title", fitContent: _ = !1, multiline: v = !1, rows: y = 3, className: b, "data-testid": x = "inline-editable-text" }) {
	let [S, C] = s(!1), [w, T] = s(r), E = o(null), D = o(null), O = o(null), k = o(!1);
	a(() => {
		S || T(r);
	}, [r, S]), a(() => {
		S ? (v ? D.current : E.current)?.select() : k.current && (k.current = !1, O.current?.focus());
	}, [S]);
	let A = () => {
		C(!1);
		let e = w.trim();
		if (p && !e) {
			T(r);
			return;
		}
		e !== r && i(e);
	};
	return S && v ? /* @__PURE__ */ c(n, {
		ref: D,
		rows: y,
		autoResize: !0,
		value: w,
		"aria-label": u,
		placeholder: d,
		maxLength: f,
		autoFocus: !0,
		onChange: (e) => T(e.target.value),
		onBlur: A,
		onKeyDown: (e) => {
			e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), k.current = !0, A()), e.key === "Escape" && (e.preventDefault(), k.current = !0, T(r), C(!1));
		},
		className: e("min-w-0", b),
		"data-testid": `${x}-input`,
		"data-multiline": ""
	}) : S ? /* @__PURE__ */ c(t, {
		ref: E,
		size: h,
		value: w,
		"aria-label": u,
		placeholder: d,
		maxLength: f,
		autoFocus: !0,
		onChange: (e) => T(e.target.value),
		onBlur: A,
		onKeyDown: (e) => {
			e.key === "Enter" && (e.preventDefault(), k.current = !0, A()), e.key === "Escape" && (e.preventDefault(), k.current = !0, T(r), C(!1));
		},
		className: e("min-w-0", _ && "w-auto min-w-[8ch] [field-sizing:content]", b),
		"data-testid": `${x}-input`
	}) : /* @__PURE__ */ c("button", {
		"data-ui-part": "",
		ref: O,
		type: "button",
		disabled: m,
		onClick: () => C(!0),
		"aria-label": `${u}: ${r || d || "empty"}. Click to edit.`,
		title: "Click to edit",
		"data-testid": x,
		className: e("min-w-0 rounded border border-transparent bg-transparent px-1 py-0.5 text-left font-[inherit]", "hover:border-border hover:bg-surface-hover focus-visible:border-primary focus-visible:outline-none disabled:cursor-default disabled:hover:border-transparent disabled:hover:bg-transparent", v ? "whitespace-pre-wrap break-words" : "truncate", l[g], !r && "italic text-text-tertiary", b),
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
