import { createContext as e, useContext as t } from "react";
import { Fragment as n, jsx as r, jsxs as i } from "react/jsx-runtime";
import { clsx as a } from "clsx";
import { extendTailwindMerge as o } from "tailwind-merge";
//#region src/lib/cn.ts
var s = o({ extend: { classGroups: { "font-family": [{ font: ["[inherit]"] }] } } });
function c(...e) {
	return s(a(e));
}
//#endregion
//#region src/components/shared/Density.tsx
var l = ["comfortable", "compact"], u = e({
	scale: "comfortable",
	form: "comfortable"
});
function d({ density: e, value: n, children: i }) {
	let a = t(u), o = n ?? e ?? a.scale, s = n ?? a.form, c = o === a.scale && s === a.form ? a : {
		scale: o,
		form: s
	};
	return /* @__PURE__ */ r(u.Provider, {
		value: c,
		children: i
	});
}
function f(e) {
	let n = t(u);
	return e ?? n.scale;
}
function p(e) {
	let n = t(u);
	return e ?? n.form;
}
var m = /* @__PURE__ */ new Set();
function h(e, t) {
	process.env.NODE_ENV !== "production" && (m.has(e) || (m.add(e), console.warn(`[${e}] \`size="${t}"\` is deprecated (2.440.0): the compact density draws it. Set \`<DensityProvider density="compact">\` once at the shell and drop the prop; the explicit size stays an override until 2.441.`)));
}
function g(e, t, n) {
	let r = f();
	return t === void 0 ? n[r] : (t === n.compact && n.compact !== n.comfortable && h(e, t), t);
}
//#endregion
//#region src/components/shared/controlMetrics.ts
var _ = {
	sm: "h-[var(--ui-control-sm,1.75rem)]",
	md: "h-[var(--ui-control-md,2.25rem)]",
	lg: "h-[var(--ui-control-lg,2.5rem)]"
}, v = {
	sm: "w-[var(--ui-control-sm,1.75rem)]",
	md: "w-[var(--ui-control-md,2.25rem)]",
	lg: "w-[var(--ui-control-lg,2.5rem)]"
}, y = {
	sm: "max-sm:sr-only",
	md: "max-md:sr-only",
	lg: "max-lg:sr-only"
}, b = {
	primary: "bg-primary text-on-primary border-none hover:bg-primary-hover",
	secondary: "bg-primary/5 text-text-primary border border-primary/20 enabled:hover:bg-primary/12 enabled:hover:border-primary/30 aria-pressed:bg-primary/12 aria-pressed:text-primary",
	ghost: "bg-transparent text-text-primary border border-transparent enabled:hover:bg-primary/10 enabled:hover:text-primary aria-pressed:bg-primary/12 aria-pressed:text-primary",
	danger: "bg-transparent text-danger-fg border border-danger-border hover:bg-danger-bg",
	"danger-solid": "bg-danger text-on-danger border-none hover:bg-danger/90",
	success: "bg-transparent text-success-fg border border-success-border hover:bg-success-bg",
	info: "bg-info text-white border-none hover:bg-info/90",
	link: "bg-transparent text-primary border-none p-0 no-underline hover:underline"
}, x = {
	surface: b,
	code: {
		primary: "bg-code-blue text-code-bg border-none hover:bg-code-blue/90",
		secondary: "bg-code-surface text-code-text border border-code-border hover:bg-code-raised",
		ghost: "bg-transparent text-code-text border border-code-border hover:bg-code-surface",
		danger: "bg-transparent text-code-red border border-code-red/40 hover:bg-code-surface",
		"danger-solid": "bg-code-red text-code-bg border-none hover:bg-code-red/90",
		success: "bg-transparent text-code-green border border-code-green/40 hover:bg-code-surface",
		info: "bg-code-blue text-code-bg border-none hover:bg-code-blue/90",
		link: "bg-transparent text-code-blue border-none p-0 no-underline hover:underline"
	}
}, S = "font-semibold", C = {
	sm: `${_.sm} gap-1.5 px-2.5 text-xs`,
	md: `${_.md} gap-2 px-3 text-sm`,
	lg: `${_.lg} gap-2 px-4 text-sm`
}, w = {
	sm: "text-xs",
	md: "text-sm",
	lg: "text-sm"
};
function T({ variant: e = "primary", size: t = "md", tone: n = "surface", disabled: r = !1, fullWidth: i = !1, explicitSize: a = !0, className: o } = {}) {
	let s = e === "link";
	return c(s ? "font-[inherit] transition-colors duration-150 ease-in-out" : "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md font-[inherit] transition-colors duration-150 ease-in-out", S, n === "code" ? "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-code-blue" : "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", (x[n] ?? b)[e], !s && C[t], s && a && w[t], r && "opacity-50 cursor-not-allowed", !r && "cursor-pointer", i && "w-full", o);
}
function E({ variant: e = "primary", size: t, tone: a = "surface", disabled: o = !1, fullWidth: s = !1, icon: c, labelHiddenBelow: l, children: u, type: d = "button", className: p, ref: m, ...h }) {
	let g = f(), _ = t ?? (g === "compact" ? "sm" : "md");
	return /* @__PURE__ */ r("button", {
		ref: m,
		type: d,
		disabled: o,
		"data-variant": e,
		"data-size": e === "link" ? void 0 : _,
		className: T({
			variant: e,
			size: _,
			tone: a,
			disabled: o,
			fullWidth: s,
			explicitSize: !!t,
			className: p
		}),
		...h,
		children: c != null && c !== !1 ? /* @__PURE__ */ i(n, { children: [/* @__PURE__ */ r("span", {
			"aria-hidden": "true",
			className: "inline-flex shrink-0 items-center",
			"data-testid": "button-icon",
			children: c
		}), l ? /* @__PURE__ */ r("span", {
			className: y[l],
			"data-testid": "button-label",
			children: u
		}) : u] }) : u
	});
}
//#endregion
export { v as a, f as c, h as d, c as f, _ as i, p as l, E as n, l as o, T as r, d as s, S as t, g as u };
