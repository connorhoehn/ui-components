import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { n } from "./safeHref-dF2rw8EK.js";
import { Fragment as r, useCallback as i, useMemo as a, useState as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import l from "react-markdown";
import u from "remark-gfm";
//#region src/components/shared/CodeBlock.tsx
var d = /* @__PURE__ */ "import.export.from.as.const.let.var.function.return.default.if.else.switch.case.break.new.typeof.instanceof.in.of.interface.type.extends.implements.class.async.await.true.false.null.undefined.this.super.try.catch.finally.throw.for.while.do.continue.public.private.protected.readonly.static.enum".split("."), f = [
	"if",
	"then",
	"else",
	"fi",
	"for",
	"do",
	"done",
	"while",
	"case",
	"esac",
	"function",
	"return",
	"export",
	"local",
	"in"
], p = /* @__PURE__ */ "cd.ls.echo.cat.grep.sed.awk.find.cp.mv.rm.mkdir.rmdir.touch.chmod.chown.pwd.which.npm.yarn.pnpm.npx.git.node.curl.wget".split(".");
function m(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function h(e, t) {
	let n = new RegExp(t.map(([e]) => `(${e})`).join("|"), "g"), r = "", i = 0;
	for (let a of e.matchAll(n)) {
		let n = a.index ?? 0;
		if (!a[0]) continue;
		let o = a.slice(1).findIndex((e) => e !== void 0);
		r += m(e.slice(i, n)), r += `<span class="tok-${t[o][1]}">${m(a[0])}</span>`, i = n + a[0].length;
	}
	return r + m(e.slice(i));
}
var g = (e) => `\\b(?:${e.join("|")})\\b`;
function _(e) {
	return h(e, [
		["\\/\\/[^\\n]*", "comment"],
		["\\/\\*[\\s\\S]*?\\*\\/", "comment"],
		["\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`", "string"],
		[g(d), "keyword"],
		["\\b\\d+(?:\\.\\d+)?\\b", "number"]
	]);
}
function v(e) {
	return h(e, [
		["\"(?:[^\"\\\\]|\\\\.)*\"(?=\\s*:)", "property"],
		["\"(?:[^\"\\\\]|\\\\.)*\"", "string"],
		[g([
			"true",
			"false",
			"null"
		]), "keyword"],
		["-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b", "number"]
	]);
}
function y(e) {
	return h(e, [
		["(?<![\\w$])#[^\\n]*", "comment"],
		["\"(?:[^\"\\\\]|\\\\.)*\"|'[^']*'", "string"],
		["\\$\\w+|\\$\\{[^}]+\\}", "variable"],
		[g(f), "keyword"],
		[g(p), "builtin"]
	]);
}
function b(e) {
	return h(e, [["\\{\\{[^{}\\n]+\\}\\}", "variable"]]);
}
function x(e, t) {
	switch (t) {
		case "json": return v(e);
		case "bash":
		case "sh": return y(e);
		case "text": return m(e);
		case "template": return b(e);
		default: return _(e);
	}
}
function S({ code: t, language: n = "tsx", theme: l = "dark", copyButton: u = !0, showLineNumbers: d = !1, wrap: f = !1, className: p, style: m, "data-testid": h, ariaLabel: g }) {
	let [_, v] = o(!1), y = i(() => {
		typeof navigator > "u" || !navigator.clipboard || navigator.clipboard.writeText(t).then(() => {
			v(!0), setTimeout(() => v(!1), 1500);
		}).catch(() => {});
	}, [t]), b = l === "dark", S = l === "console", C = a(() => t.split("\n"), [t]), w = a(() => f ? "" : x(t, n), [
		t,
		n,
		f
	]), T = a(() => f ? C.map((e) => x(e, n)) : [], [
		C,
		n,
		f
	]);
	return /* @__PURE__ */ c("div", {
		"data-testid": h,
		"data-language": n,
		"data-theme": l,
		"data-code-palette": l,
		className: e("relative flex rounded-lg border overflow-hidden", S ? "bg-code-bg text-code-text border-code-border" : b ? "bg-surface-inverse text-text-inverse border-border-emphasis" : "bg-surface-panel text-text-primary border-border", p),
		style: m,
		"aria-label": g ?? `Code (${n})`,
		children: [u && /* @__PURE__ */ s("button", {
			"data-ui-part": "",
			type: "button",
			onClick: y,
			"aria-label": _ ? "Copied" : "Copy code",
			className: e("order-2 m-3 shrink-0 self-start font-[inherit] text-xs font-medium px-2 py-1 rounded border transition-opacity", S ? "bg-code-panel text-code-text border-code-border hover:bg-code-raised" : b ? "bg-surface-inverse text-text-inverse border-border-emphasis hover:bg-neutral" : "bg-surface text-text-primary border-border-emphasis hover:bg-surface-hover"),
			"data-copied": _ ? "true" : "false",
			children: _ ? "Copied" : "Copy"
		}), /* @__PURE__ */ s("pre", {
			className: e("m-0 min-w-0 flex-1 px-4 py-3 font-mono text-xs leading-relaxed", f ? "whitespace-pre-wrap break-words" : "overflow-x-auto"),
			children: f ? /* @__PURE__ */ s("code", {
				className: e("grid gap-x-3", d ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"),
				"data-wrap": "true",
				children: T.map((t, n) => /* @__PURE__ */ c(r, { children: [d && /* @__PURE__ */ s("span", {
					className: e("select-none text-right", S ? "text-code-comment" : b ? "text-neutral" : "text-text-tertiary"),
					"aria-hidden": "true",
					children: n + 1
				}), /* @__PURE__ */ s("span", {
					className: "min-w-0",
					dangerouslySetInnerHTML: { __html: t || " " }
				})] }, n))
			}) : d ? /* @__PURE__ */ c("div", {
				className: "flex",
				children: [/* @__PURE__ */ s("div", {
					className: e("select-none pr-3 text-right", S ? "text-code-comment" : b ? "text-neutral" : "text-text-tertiary"),
					"aria-hidden": "true",
					children: C.map((e, t) => /* @__PURE__ */ s("div", { children: t + 1 }, t))
				}), /* @__PURE__ */ s("code", {
					className: "flex-1 block",
					dangerouslySetInnerHTML: { __html: w }
				})]
			}) : /* @__PURE__ */ s("code", {
				className: "block",
				dangerouslySetInnerHTML: { __html: w }
			})
		})]
	});
}
//#endregion
//#region src/components/shared/ChatComposer.tsx
function C({ value: n, onChange: r, onSubmit: i, onStop: a, disabled: o = !1, multiline: l = !1, placeholder: u, submitLabel: d = "→", className: f, style: p, autoFocus: m, maxRows: h = 4, "aria-label": g = "Message", "aria-labelledby": _, submitAriaLabel: v = "Send" }) {
	let y = !o && n.trim().length > 0, b = typeof d == "string" && /\p{L}|\p{N}/u.test(d) ? void 0 : v, x = _ ? void 0 : g, S = () => {
		y && i();
	}, C = (e) => {
		if (e.key === "Enter") {
			if (l && e.shiftKey) return;
			e.preventDefault(), S();
		}
	}, w = e("flex-1 px-3 py-2 text-sm rounded-lg border border-[var(--color-border-field,#d1d5db)] bg-surface text-[var(--color-text-primary)]", "placeholder:text-[var(--color-text-placeholder,#556274)]", "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent", "resize-none", o && "opacity-50 cursor-not-allowed bg-[var(--color-surface-hover)]");
	return /* @__PURE__ */ c("div", {
		className: e("flex items-end gap-2 p-3 border-t border-[var(--color-border)] bg-[var(--color-surface)]", f),
		style: p,
		children: [l ? /* @__PURE__ */ s("textarea", {
			"data-ui-part": "",
			"aria-label": x,
			"aria-labelledby": _,
			className: w,
			value: n,
			onChange: (e) => r(e.target.value),
			onKeyDown: C,
			disabled: o,
			placeholder: u,
			autoFocus: m,
			rows: 2,
			style: {
				maxHeight: `${h * 1.5 + 1}rem`,
				overflowY: "auto"
			}
		}) : /* @__PURE__ */ s("input", {
			"data-ui-part": "",
			type: "text",
			"aria-label": x,
			"aria-labelledby": _,
			className: w,
			value: n,
			onChange: (e) => r(e.target.value),
			onKeyDown: C,
			disabled: o,
			placeholder: u,
			autoFocus: m
		}), a ? /* @__PURE__ */ s(t, {
			variant: "danger",
			onClick: a,
			children: "Stop"
		}) : /* @__PURE__ */ s("button", {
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
//#region src/components/shared/MarkdownView.tsx
var w = [
	"tsx",
	"ts",
	"jsx",
	"js",
	"json",
	"bash",
	"sh",
	"text"
];
function T(e) {
	let t = /language-(\w+)/.exec(e ?? "")?.[1]?.toLowerCase();
	return w.includes(t ?? "") ? t : "text";
}
function E(e) {
	return typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(E).join("") : e && typeof e == "object" && "props" in e ? E(e.props?.children) : "";
}
var D = {
	sm: {
		body: "text-sm",
		h1: "mb-2 mt-4 text-sm font-semibold",
		h2: "mb-2 mt-4 text-sm font-semibold",
		h3: "mb-2 mt-3 text-sm font-semibold",
		h4: "mb-1 mt-3 text-sm font-semibold",
		inlineCode: "text-[12px]",
		tableHead: "text-[12px]"
	},
	md: {
		body: "text-sm",
		h1: "mb-3 mt-6 text-sm font-semibold",
		h2: "mb-2 mt-4 text-sm font-semibold",
		h3: "mb-2 mt-4 text-sm font-semibold",
		h4: "",
		inlineCode: "text-[12px]",
		tableHead: "text-[12px]"
	},
	lg: {
		body: "text-base",
		h1: "mb-3 mt-8 text-xl font-semibold",
		h2: "mb-2 mt-6 text-base font-semibold",
		h3: "mb-2 mt-4 text-base font-semibold",
		h4: "mb-2 mt-4 text-sm font-semibold",
		inlineCode: "text-[14px]",
		tableHead: "text-sm"
	}
};
function O(e, t) {
	return `h${Math.min(6, Math.max(1, e + t))}`;
}
function k(t, r = 0) {
	let i = D[t], a = {
		table({ children: t }) {
			return /* @__PURE__ */ s("div", {
				"data-ui-part": "",
				className: "overflow-x-auto",
				children: /* @__PURE__ */ s("table", {
					"data-ui-part": "",
					className: e("w-full border-collapse", i.body),
					children: t
				})
			});
		},
		th({ children: t }) {
			return /* @__PURE__ */ s("th", {
				"data-ui-part": "",
				className: e("border-b border-border px-3 py-2 text-left font-semibold text-text-primary", i.tableHead),
				children: t
			});
		},
		td({ children: e }) {
			return /* @__PURE__ */ s("td", {
				"data-ui-part": "",
				className: "border-b border-border px-3 py-2 text-text-secondary",
				children: e
			});
		},
		a({ href: e, children: t }) {
			return /* @__PURE__ */ s("a", {
				"data-ui-part": "",
				href: n(e) ?? void 0,
				target: "_blank",
				rel: "noreferrer",
				className: "text-primary underline underline-offset-2 hover:text-primary-hover",
				children: t
			});
		},
		p({ children: t }) {
			return /* @__PURE__ */ s("p", {
				"data-ui-part": "",
				className: e("mb-3 leading-relaxed text-text-secondary last:mb-0", i.body),
				children: t
			});
		},
		ul({ children: t }) {
			return /* @__PURE__ */ s("ul", {
				"data-ui-part": "",
				className: e("mb-3 list-disc space-y-1 pl-6 text-text-secondary", i.body),
				children: t
			});
		},
		ol({ children: t }) {
			return /* @__PURE__ */ s("ol", {
				"data-ui-part": "",
				className: e("mb-3 list-decimal space-y-1 pl-6 text-text-secondary", i.body),
				children: t
			});
		},
		li({ children: e, className: t }) {
			return /* @__PURE__ */ s("li", {
				"data-ui-part": "",
				className: t,
				children: e
			});
		},
		blockquote({ children: t }) {
			return /* @__PURE__ */ s("blockquote", {
				"data-ui-part": "",
				className: e("mb-3 border-l-2 border-border pl-3 italic text-text-tertiary", i.body),
				children: t
			});
		},
		hr() {
			return /* @__PURE__ */ s("hr", {
				"data-ui-part": "",
				className: "my-4 border-border"
			});
		},
		pre({ children: e, className: t }) {
			return /* @__PURE__ */ s(j, {
				className: t,
				children: e
			});
		},
		code({ className: t, children: n }) {
			return t ? /* @__PURE__ */ s("code", {
				className: t,
				children: n
			}) : /* @__PURE__ */ s("code", {
				"data-ui-inline-code": "",
				"data-ui-part": "",
				className: e("rounded bg-surface-inset px-1 py-0 text-text-primary", i.inlineCode),
				children: n
			});
		}
	}, o = {
		1: i.h1,
		2: i.h2,
		3: i.h3,
		4: i.h4
	};
	return [
		1,
		2,
		3,
		4,
		5,
		6
	].forEach((t) => {
		let n = t <= 4 ? o[t] : "", i = O(t, r);
		a[`h${t}`] = ({ children: a }) => /* @__PURE__ */ s(i, {
			"data-ui-part": "",
			className: n ? e(n, "text-text-primary first:mt-0") : void 0,
			...r ? { "data-md-level": t } : {},
			children: a
		});
	}), a;
}
var A = {
	sm: k("sm"),
	md: k("md"),
	lg: k("lg")
};
function j({ children: e, className: t }) {
	let n = Array.isArray(e) ? e[0] : e, r = T(n && typeof n == "object" && "props" in n ? n.props?.className : void 0), i = E(e).replace(/\n$/, "");
	return /* @__PURE__ */ s(S, {
		code: i,
		language: r,
		className: "mb-3",
		copyButton: !0
	});
}
function M({ markdown: t, scale: n = "md", headingOffset: r = 0, className: i, "data-testid": o = "markdown-view" }) {
	let c = Number.isFinite(r) ? Math.max(0, Math.min(5, Math.trunc(r))) : 0, d = D[n] ? n : "md", f = a(() => c ? k(d, c) : A[d], [d, c]);
	return /* @__PURE__ */ s("div", {
		className: e("min-w-0", i),
		"data-scale": n,
		"data-heading-offset": c || void 0,
		"data-testid": o,
		children: /* @__PURE__ */ s(l, {
			remarkPlugins: [u],
			components: f,
			children: t
		})
	});
}
//#endregion
//#region src/components/work/EstimateRow.tsx
function N(e) {
	return !Number.isFinite(e) || e <= 0 ? "none" : e <= 2 ? "low" : e <= 5 ? "medium" : "high";
}
function P(e) {
	let t = N(e);
	if (t === "none") return "No prior runs";
	let n = Math.floor(e);
	return `${t.charAt(0).toUpperCase() + t.slice(1)} confidence · Based on ${n} ${n === 1 ? "run" : "runs"}`;
}
function F(e) {
	return e > 0 && e < .01 ? "<$0.01" : `$${e.toFixed(2)}`;
}
function I(e) {
	return e.toFixed(1).replace(/\.0$/, "");
}
function L(e) {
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
function R(e, t) {
	let n = e / t.divisor;
	return t.suffix === "s" ? n > 0 && n < 1 ? "<1" : String(Math.round(n)) : n < 10 ? I(n) : String(Math.round(n));
}
function z(e) {
	let t = L(e);
	return `${R(e, t)} ${t.suffix}`;
}
function B(e) {
	if (e.kind === "loading") return "Estimating…";
	if (e.kind === "none") return e.reason;
	let { low: t, high: n } = e;
	if (![t, n].every((e) => Number.isFinite(e) && e >= 0)) return "Unavailable";
	if (t > n && ([t, n] = [n, t]), e.unit === "usd") {
		let e = F(t), r = F(n);
		return e === r ? e : `${e} – ${r}`;
	}
	let r = L(n), i = R(t, r), a = R(n, r);
	return i === a ? `${i} ${r.suffix}` : `${i} – ${a} ${r.suffix}`;
}
function V({ label: t, estimate: n, className: r, "data-testid": i }) {
	let a = n.kind === "range";
	return /* @__PURE__ */ c("div", {
		className: e("flex items-center justify-between gap-3 py-2.5 text-[14px]", r),
		"data-testid": i,
		"data-estimate-kind": n.kind,
		children: [/* @__PURE__ */ s("span", {
			className: "text-text-primary",
			children: t
		}), /* @__PURE__ */ s("span", {
			className: e("text-right tabular-nums", a ? "font-semibold text-text-primary" : "text-text-tertiary"),
			"aria-busy": n.kind === "loading" || void 0,
			children: B(n)
		})]
	});
}
//#endregion
export { B as a, C as c, z as i, S as l, P as n, F as o, N as r, M as s, V as t };
