import { useMemo as e, useRef as t, useState as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/shared/TagEditor.tsx
function a(e, t) {
	let n = e.trim();
	return t ? n.toLowerCase() : n;
}
function o({ "aria-label": o, value: s, onChange: c, placeholder: l = "add tag...", suggestions: u, lowercase: d = !0 }) {
	let [f, p] = n(""), [m, h] = n(!1), g = t(null), _ = (e) => {
		let t = a(e, d);
		if (t) {
			if (s.includes(t)) {
				p("");
				return;
			}
			c([...s, t]), p("");
		}
	}, v = (e) => {
		c(s.filter((t) => t !== e));
	}, y = (e) => {
		if (e.key === "Enter") {
			e.preventDefault(), _(f);
			return;
		}
		e.key === "Backspace" && f === "" && s.length > 0 && (e.preventDefault(), v(s[s.length - 1]));
	}, b = e(() => {
		if (!u || u.length === 0) return [];
		let e = f.trim().toLowerCase(), t = new Set(s.map((e) => e.toLowerCase()));
		return u.map((e) => e.trim().toLowerCase()).filter((e) => e.length > 0 && !t.has(e)).filter((t) => !e || t.includes(e)).slice(0, 12);
	}, [
		u,
		s,
		f
	]), x = m && b.length > 0;
	return /* @__PURE__ */ i("div", {
		className: "relative flex flex-wrap items-center gap-1.5",
		"data-testid": "tag-editor",
		children: [s.map((e) => /* @__PURE__ */ i("span", {
			className: "inline-block rounded px-2 py-0.5 text-[11px] font-semibold bg-surface-hover text-text-secondary",
			"data-testid": `tag-chip-${e}`,
			children: [e, /* @__PURE__ */ r("button", {
				"data-ui-part": "",
				type: "button",
				"aria-label": `Remove tag ${e}`,
				onClick: () => v(e),
				className: "ml-1 bg-transparent border-none text-inherit cursor-pointer text-xs leading-none p-0 font-[inherit]",
				children: "×"
			})]
		}, e)), /* @__PURE__ */ i("div", {
			className: "relative",
			children: [/* @__PURE__ */ r("input", {
				"data-ui-part": "",
				ref: g,
				"data-testid": "tag-editor-input",
				type: "text",
				value: f,
				onChange: (e) => p(e.target.value),
				onKeyDown: y,
				onFocus: () => h(!0),
				onBlur: () => {
					setTimeout(() => h(!1), 120);
				},
				"aria-label": o ?? (l || "Add tag"),
				placeholder: l,
				className: "border border-border-emphasis rounded-md px-2.5 py-1.5 text-xs bg-surface-panel w-[140px] min-w-[120px] outline-none font-[inherit] text-text-primary"
			}), x ? /* @__PURE__ */ r("div", {
				className: "absolute top-full mt-1 bg-surface border border-border rounded-md shadow-lg p-1.5 flex flex-wrap gap-1 max-w-xs z-30",
				"data-testid": "tag-suggestions",
				children: b.map((e) => /* @__PURE__ */ i("button", {
					"data-ui-part": "",
					type: "button",
					onMouseDown: (e) => {
						e.preventDefault();
					},
					onClick: () => _(e),
					className: "inline-block rounded px-2 py-0.5 text-[11px] font-semibold bg-surface-hover text-text-secondary cursor-pointer border border-dashed border-border-emphasis",
					children: ["+ ", e]
				}, e))
			}) : null]
		})]
	});
}
//#endregion
export { o as t };
