import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/shared/ChatComposer.tsx
function i({ value: i, onChange: a, onSubmit: o, onStop: s, disabled: c = !1, multiline: l = !1, placeholder: u, submitLabel: d = "→", className: f, style: p, autoFocus: m, maxRows: h = 4, "aria-label": g = "Message", "aria-labelledby": _, submitAriaLabel: v = "Send" }) {
	let y = !c && i.trim().length > 0, b = typeof d == "string" && /\p{L}|\p{N}/u.test(d) ? void 0 : v, x = _ ? void 0 : g, S = () => {
		y && o();
	}, C = (e) => {
		if (e.key === "Enter") {
			if (l && e.shiftKey) return;
			e.preventDefault(), S();
		}
	}, w = e("flex-1 px-3 py-2 text-sm rounded-lg border border-[var(--color-border-field,#d1d5db)] bg-surface text-[var(--color-text-primary)]", "placeholder:text-[var(--color-text-placeholder,#556274)]", "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent", "resize-none", c && "opacity-50 cursor-not-allowed bg-[var(--color-surface-hover)]");
	return /* @__PURE__ */ r("div", {
		className: e("flex items-end gap-2 p-3 border-t border-[var(--color-border)] bg-[var(--color-surface)]", f),
		style: p,
		children: [l ? /* @__PURE__ */ n("textarea", {
			"data-ui-part": "",
			"aria-label": x,
			"aria-labelledby": _,
			className: w,
			value: i,
			onChange: (e) => a(e.target.value),
			onKeyDown: C,
			disabled: c,
			placeholder: u,
			autoFocus: m,
			rows: 2,
			style: {
				maxHeight: `${h * 1.5 + 1}rem`,
				overflowY: "auto"
			}
		}) : /* @__PURE__ */ n("input", {
			"data-ui-part": "",
			type: "text",
			"aria-label": x,
			"aria-labelledby": _,
			className: w,
			value: i,
			onChange: (e) => a(e.target.value),
			onKeyDown: C,
			disabled: c,
			placeholder: u,
			autoFocus: m
		}), s ? /* @__PURE__ */ n(t, {
			variant: "danger",
			onClick: s,
			children: "Stop"
		}) : /* @__PURE__ */ n("button", {
			"data-ui-part": "",
			type: "button",
			"aria-label": b,
			onClick: S,
			disabled: !y,
			className: e("px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex-shrink-0", y ? "bg-[var(--color-primary)] text-white hover:opacity-90" : "bg-[var(--color-surface-hover)] text-[var(--color-text-tertiary)] cursor-not-allowed"),
			children: d
		})]
	});
}
//#endregion
//#region src/components/work/EstimateRow.tsx
function a(e) {
	return !Number.isFinite(e) || e <= 0 ? "none" : e <= 2 ? "low" : e <= 5 ? "medium" : "high";
}
function o(e) {
	let t = a(e);
	if (t === "none") return "No prior runs";
	let n = Math.floor(e);
	return `${t.charAt(0).toUpperCase() + t.slice(1)} confidence · Based on ${n} ${n === 1 ? "run" : "runs"}`;
}
function s(e) {
	return e > 0 && e < .01 ? "<$0.01" : `$${e.toFixed(2)}`;
}
function c(e) {
	return e.toFixed(1).replace(/\.0$/, "");
}
function l(e) {
	return e < 6e4 ? {
		divisor: 1e3,
		suffix: "s"
	} : e <= 54e5 ? {
		divisor: 6e4,
		suffix: "min"
	} : {
		divisor: 36e5,
		suffix: "h"
	};
}
function u(e, t) {
	let n = e / t.divisor;
	return t.suffix === "s" ? n > 0 && n < 1 ? "<1" : String(Math.round(n)) : n < 10 ? c(n) : String(Math.round(n));
}
function d(e) {
	let t = l(e);
	return `${u(e, t)} ${t.suffix}`;
}
function f(e) {
	if (e.kind === "loading") return "Estimating…";
	if (e.kind === "none") return e.reason;
	let { low: t, high: n } = e;
	if (![t, n].every((e) => Number.isFinite(e) && e >= 0)) return "Unavailable";
	if (t > n && ([t, n] = [n, t]), e.unit === "usd") {
		let e = s(t), r = s(n);
		return e === r ? e : `${e} – ${r}`;
	}
	let r = l(n), i = u(t, r), a = u(n, r);
	return i === a ? `${i} ${r.suffix}` : `${i} – ${a} ${r.suffix}`;
}
function p({ label: t, estimate: i, className: a, "data-testid": o }) {
	let s = i.kind === "range";
	return /* @__PURE__ */ r("div", {
		className: e("flex items-center justify-between gap-3 py-2.5 text-[14px]", a),
		"data-testid": o,
		"data-estimate-kind": i.kind,
		children: [/* @__PURE__ */ n("span", {
			className: "text-text-primary",
			children: t
		}), /* @__PURE__ */ n("span", {
			className: e("text-right tabular-nums", s ? "font-semibold text-text-primary" : "text-text-tertiary"),
			"aria-busy": i.kind === "loading" || void 0,
			children: f(i)
		})]
	});
}
//#endregion
export { f as a, d as i, o as n, s as o, a as r, i as s, p as t };
