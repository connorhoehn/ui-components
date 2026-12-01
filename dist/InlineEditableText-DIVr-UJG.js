import { f as e } from "./Button-DwPf_9pb.js";
import { t } from "./Input-B5h9UXBs.js";
import { t as n } from "./Textarea-MJCZpfkl.js";
import { useEffect as r, useRef as i, useState as a } from "react";
import { jsx as o } from "react/jsx-runtime";
//#region src/components/forms/InlineEditableText.tsx
var s = {
	title: "text-[14px] font-semibold text-text-primary",
	muted: "text-[12px] text-text-secondary"
};
function c({ value: c, onCommit: l, label: u, placeholder: d, maxLength: f, required: p = !1, disabled: m = !1, size: h = "sm", tone: g = "title", fitContent: _ = !1, multiline: v = !1, rows: y = 3, className: b, "data-testid": x = "inline-editable-text" }) {
	let [S, C] = a(!1), [w, T] = a(c), E = i(null), D = i(null), O = i(null), k = i(!1);
	r(() => {
		S || T(c);
	}, [c, S]), r(() => {
		S ? (v ? D.current : E.current)?.select() : k.current && (k.current = !1, O.current?.focus());
	}, [S]);
	let A = () => {
		C(!1);
		let e = w.trim();
		if (p && !e) {
			T(c);
			return;
		}
		e !== c && l(e);
	};
	return S && v ? /* @__PURE__ */ o(n, {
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
			e.key === "Enter" && (e.metaKey || e.ctrlKey) && (e.preventDefault(), k.current = !0, A()), e.key === "Escape" && (e.preventDefault(), k.current = !0, T(c), C(!1));
		},
		className: e("min-w-0", b),
		"data-testid": `${x}-input`,
		"data-multiline": ""
	}) : S ? /* @__PURE__ */ o(t, {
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
			e.key === "Enter" && (e.preventDefault(), k.current = !0, A()), e.key === "Escape" && (e.preventDefault(), k.current = !0, T(c), C(!1));
		},
		className: e("min-w-0", _ && "w-auto min-w-[8ch] [field-sizing:content]", b),
		"data-testid": `${x}-input`
	}) : /* @__PURE__ */ o("button", {
		"data-ui-part": "",
		ref: O,
		type: "button",
		disabled: m,
		onClick: () => C(!0),
		"aria-label": `${u}: ${c || d || "empty"}. Click to edit.`,
		title: "Click to edit",
		"data-testid": x,
		className: e("min-w-0 rounded border border-transparent bg-transparent px-1 py-0.5 text-left font-[inherit]", "hover:border-border hover:bg-surface-hover focus-visible:border-primary focus-visible:outline-none disabled:cursor-default disabled:hover:border-transparent disabled:hover:bg-transparent", v ? "whitespace-pre-wrap break-words" : "truncate", s[g], !c && "italic text-text-tertiary", b),
		children: c || d
	});
}
//#endregion
export { c as t };
