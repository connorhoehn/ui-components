import { f as e } from "./Button-CNs6s-fA.js";
import { l as t, p as n } from "./Chip-CFzNSo6n.js";
import { n as r } from "./luminance-BflDzj1L.js";
import { useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/shared/Avatar.tsx
var s = [
	"#2563eb",
	"#15803d",
	"#b45309",
	"#dc2626",
	"#9333ea",
	"#0f766e",
	"#0369a1",
	"#c2410c"
];
function c(e) {
	let t = typeof e == "string" ? e : "", n = 5381;
	for (let e = 0; e < t.length; e++) n = n * 33 ^ t.charCodeAt(e);
	return s[Math.abs(n) % s.length];
}
function l(e) {
	let t = r(e);
	return t === null ? null : t > .6 ? "var(--color-text-primary)" : "#fff";
}
function u(e) {
	let t = (typeof e == "string" ? e : "").trim();
	if (!t) return "?";
	let n = t.split(/\s+/);
	if (n.length >= 2) return (n[0][0] + n[1][0]).toUpperCase();
	let r = n[0];
	return r.length >= 2 ? r[0].toUpperCase() + r[1].toLowerCase() : r[0].toUpperCase();
}
function d(e) {
	return e < 24 ? 11 : e < 36 ? 12 : e < 48 ? 14 : 16;
}
function f({ name: r, size: o = 28, initials: s, color: f, src: p, imagePosition: m, icon: h, glyph: g, foreground: _, tone: v, autoContrast: y = !1, className: b, style: x, title: S, showTitle: C = !0 }) {
	let w = f || c(r), T = v ? t[n(v)] : void 0, E = _ ?? (y ? l(w) ?? "#fff" : "#fff"), D = !C || S === null ? void 0 : S ?? r, O = s ?? u(r), [k, A] = i(null), j = !!p && p !== k, M = !j && (h !== void 0 || !!g);
	return /* @__PURE__ */ a("div", {
		title: D,
		"data-ui-text": "avatar",
		className: e("inline-flex items-center justify-center rounded-full flex-shrink-0 font-semibold select-none overflow-hidden", T, b),
		style: {
			width: o,
			height: o,
			background: T ? void 0 : w,
			color: T ? void 0 : E,
			fontSize: M ? Math.max(9, o * .5) : d(o),
			...x
		},
		children: j ? /* @__PURE__ */ a("img", {
			src: p,
			alt: r,
			width: o,
			height: o,
			onError: () => A(p ?? null),
			className: "w-full h-full object-cover",
			...m ? { style: { objectPosition: m } } : {}
		}) : h === void 0 ? g ? /* @__PURE__ */ a("span", {
			className: "leading-none",
			"aria-hidden": "true",
			children: g
		}) : O : /* @__PURE__ */ a("span", {
			className: "inline-flex items-center justify-center leading-none",
			"aria-hidden": "true",
			children: h
		})
	});
}
function p({ names: t, items: n, maxVisible: r = 5, size: i = 28, className: s, total: c }) {
	let l = n ?? (t ?? []).map((e) => ({ name: e })), u = l.slice(0, r), p = (c ?? l.length) - u.length, m = -(i * .3);
	return /* @__PURE__ */ o("div", {
		className: e("inline-flex items-center", s),
		children: [u.map((e, t) => /* @__PURE__ */ a(f, {
			name: e.name,
			initials: e.initials,
			color: e.color,
			src: e.src,
			imagePosition: e.imagePosition,
			size: i,
			className: "border-2 border-surface",
			style: { marginLeft: t > 0 ? m : 0 }
		}, `${e.name}-${t}`)), p > 0 && /* @__PURE__ */ o("div", {
			"data-ui-text": "avatar",
			className: "inline-flex items-center justify-center rounded-full flex-shrink-0 font-semibold select-none bg-surface-emphasis text-text-secondary border-2 border-surface",
			style: {
				width: i,
				height: i,
				fontSize: d(i),
				marginLeft: m
			},
			title: `+${p} more`,
			children: ["+", p]
		})]
	});
}
//#endregion
export { u as a, c as i, f as n, l as o, p as r, s as t };
