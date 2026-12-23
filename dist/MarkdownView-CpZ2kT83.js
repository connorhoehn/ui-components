import { f as e } from "./Button-CNs6s-fA.js";
import { n as t } from "./safeHref-dF2rw8EK.js";
import { b as n, p as r } from "./Icons-DxbpIG3P.js";
import { Fragment as i, useCallback as a, useMemo as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import u from "react-markdown";
import d from "remark-gfm";
//#region src/components/shared/CodeBlock.tsx
var f = /* @__PURE__ */ "import.export.from.as.const.let.var.function.return.default.if.else.switch.case.break.new.typeof.instanceof.in.of.interface.type.extends.implements.class.async.await.true.false.null.undefined.this.super.try.catch.finally.throw.for.while.do.continue.public.private.protected.readonly.static.enum".split("."), p = [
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
], m = /* @__PURE__ */ "cd.ls.echo.cat.grep.sed.awk.find.cp.mv.rm.mkdir.rmdir.touch.chmod.chown.pwd.which.npm.yarn.pnpm.npx.git.node.curl.wget".split("."), h = /* @__PURE__ */ "import.from.as.def.class.return.yield.lambda.if.elif.else.for.while.break.continue.pass.with.try.except.finally.raise.assert.in.is.not.and.or.del.global.nonlocal.async.await.True.False.None".split(".");
function g(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function _(e, t) {
	let n = new RegExp(t.map(([e]) => `(${e})`).join("|"), "g"), r = "", i = 0;
	for (let a of e.matchAll(n)) {
		let n = a.index ?? 0;
		if (!a[0]) continue;
		let o = a.slice(1).findIndex((e) => e !== void 0);
		r += g(e.slice(i, n)), r += `<span class="tok-${t[o][1]}">${g(a[0])}</span>`, i = n + a[0].length;
	}
	return r + g(e.slice(i));
}
var v = (e) => `\\b(?:${e.join("|")})\\b`;
function y(e) {
	return _(e, [
		["\\/\\/[^\\n]*", "comment"],
		["\\/\\*[\\s\\S]*?\\*\\/", "comment"],
		["\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`", "string"],
		[v(f), "keyword"],
		["\\b\\d+(?:\\.\\d+)?\\b", "number"]
	]);
}
function b(e) {
	return _(e, [
		["\"(?:[^\"\\\\]|\\\\.)*\"(?=\\s*:)", "property"],
		["\"(?:[^\"\\\\]|\\\\.)*\"", "string"],
		[v([
			"true",
			"false",
			"null"
		]), "keyword"],
		["-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b", "number"]
	]);
}
function x(e) {
	return _(e, [
		["(?<![\\w$])#[^\\n]*", "comment"],
		["\"(?:[^\"\\\\]|\\\\.)*\"|'[^']*'", "string"],
		["\\$\\w+|\\$\\{[^}]+\\}", "variable"],
		[v(p), "keyword"],
		[v(m), "builtin"]
	]);
}
function S(e) {
	return _(e, [
		["#[^\\n]*", "comment"],
		["\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''|\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'", "string"],
		[v(h), "keyword"],
		["\\b\\d+(?:\\.\\d+)?\\b", "number"]
	]);
}
function C(e) {
	return _(e, [["\\{\\{[^{}\\n]+\\}\\}", "variable"]]);
}
function w(e, t) {
	switch (t) {
		case "json": return b(e);
		case "bash":
		case "sh": return x(e);
		case "python": return S(e);
		case "text": return g(e);
		case "template": return C(e);
		default: return y(e);
	}
}
function T({ code: t, language: u = "tsx", theme: d = "dark", copyButton: f = !0, showLineNumbers: p = !1, wrap: m = !1, title: h, className: g, style: _, "data-testid": v, ariaLabel: y }) {
	let [b, x] = s(!1), S = a(() => {
		typeof navigator > "u" || !navigator.clipboard || navigator.clipboard.writeText(t).then(() => {
			x(!0), setTimeout(() => x(!1), 1500);
		}).catch(() => {});
	}, [t]), C = d === "dark", T = d === "console", E = o(() => t.split("\n"), [t]), D = o(() => m ? "" : w(t, u), [
		t,
		u,
		m
	]), O = o(() => m ? E.map((e) => w(e, u)) : [], [
		E,
		u,
		m
	]);
	return /* @__PURE__ */ l("div", {
		"data-testid": v,
		"data-language": u,
		"data-theme": d,
		"data-code-palette": d,
		className: e("relative flex rounded-lg border overflow-hidden", h !== void 0 && "flex-col", T ? "bg-code-bg text-code-text border-code-border" : C ? "bg-surface-inverse text-text-inverse border-border-emphasis" : "bg-surface-panel text-text-primary border-border", g),
		style: _,
		"aria-label": y ?? `Code (${u})`,
		children: [
			h !== void 0 && /* @__PURE__ */ l("div", {
				className: e("flex h-7 shrink-0 items-center justify-between border-b pl-3 pr-1 text-xs", T ? "border-code-border text-code-subtle" : C ? "border-border-emphasis" : "border-border text-text-tertiary"),
				children: [/* @__PURE__ */ c("span", {
					className: "min-w-0 truncate",
					children: h
				}), f && /* @__PURE__ */ c("button", {
					"data-ui-part": "",
					type: "button",
					onClick: S,
					"aria-label": b ? "Copied" : "Copy code",
					title: b ? "Copied" : "Copy",
					"data-copied": b ? "true" : "false",
					className: "grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded border-0 bg-transparent text-inherit hover:bg-current/10",
					children: c(b ? r : n, { size: 13 })
				})]
			}),
			f && h === void 0 && /* @__PURE__ */ c("button", {
				"data-ui-part": "",
				type: "button",
				onClick: S,
				"aria-label": b ? "Copied" : "Copy code",
				className: e("order-2 m-3 shrink-0 self-start font-[inherit] text-xs font-medium px-2 py-1 rounded border transition-opacity", T ? "bg-code-panel text-code-text border-code-border hover:bg-code-raised" : C ? "bg-surface-inverse text-text-inverse border-border-emphasis hover:bg-neutral" : "bg-surface text-text-primary border-border-emphasis hover:bg-surface-hover"),
				"data-copied": b ? "true" : "false",
				children: b ? "Copied" : "Copy"
			}),
			/* @__PURE__ */ c("pre", {
				className: e("m-0 min-w-0 flex-1 px-4 py-3 font-mono text-xs leading-relaxed", m ? "whitespace-pre-wrap break-words" : "overflow-x-auto"),
				children: m ? /* @__PURE__ */ c("code", {
					className: e("grid gap-x-3", p ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"),
					"data-wrap": "true",
					children: O.map((t, n) => /* @__PURE__ */ l(i, { children: [p && /* @__PURE__ */ c("span", {
						className: e("select-none text-right", T ? "text-code-comment" : C ? "text-neutral" : "text-text-tertiary"),
						"aria-hidden": "true",
						children: n + 1
					}), /* @__PURE__ */ c("span", {
						className: "min-w-0",
						dangerouslySetInnerHTML: { __html: t || " " }
					})] }, n))
				}) : p ? /* @__PURE__ */ l("div", {
					className: "flex",
					children: [/* @__PURE__ */ c("div", {
						className: e("select-none pr-3 text-right", T ? "text-code-comment" : C ? "text-neutral" : "text-text-tertiary"),
						"aria-hidden": "true",
						children: E.map((e, t) => /* @__PURE__ */ c("div", { children: t + 1 }, t))
					}), /* @__PURE__ */ c("code", {
						className: "flex-1 block",
						dangerouslySetInnerHTML: { __html: D }
					})]
				}) : /* @__PURE__ */ c("code", {
					className: "block",
					dangerouslySetInnerHTML: { __html: D }
				})
			})
		]
	});
}
//#endregion
//#region src/components/shared/MarkdownView.tsx
var E = [
	"tsx",
	"ts",
	"jsx",
	"js",
	"json",
	"bash",
	"sh",
	"python",
	"text"
];
function D(e) {
	let t = /language-(\w+)/.exec(e ?? "")?.[1]?.toLowerCase(), n = t === "py" ? "python" : t;
	return E.includes(n ?? "") ? n : "text";
}
function O(e) {
	return typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(O).join("") : e && typeof e == "object" && "props" in e ? O(e.props?.children) : "";
}
var k = {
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
function A(e, t) {
	return `h${Math.min(6, Math.max(1, e + t))}`;
}
function j(n, r = 0) {
	let i = k[n], a = {
		table({ children: t }) {
			return /* @__PURE__ */ c("div", {
				"data-ui-part": "",
				className: "overflow-x-auto",
				children: /* @__PURE__ */ c("table", {
					"data-ui-part": "",
					className: e("w-full border-collapse", i.body),
					children: t
				})
			});
		},
		th({ children: t }) {
			return /* @__PURE__ */ c("th", {
				"data-ui-part": "",
				className: e("border-b border-border px-3 py-2 text-left font-semibold text-text-primary", i.tableHead),
				children: t
			});
		},
		td({ children: e }) {
			return /* @__PURE__ */ c("td", {
				"data-ui-part": "",
				className: "border-b border-border px-3 py-2 text-text-secondary",
				children: e
			});
		},
		a({ href: e, children: n }) {
			return /* @__PURE__ */ c("a", {
				"data-ui-part": "",
				href: t(e) ?? void 0,
				target: "_blank",
				rel: "noreferrer",
				className: "text-primary underline underline-offset-2 hover:text-primary-hover",
				children: n
			});
		},
		p({ children: t }) {
			return /* @__PURE__ */ c("p", {
				"data-ui-part": "",
				className: e("mb-3 leading-relaxed text-text-secondary last:mb-0", i.body),
				children: t
			});
		},
		ul({ children: t }) {
			return /* @__PURE__ */ c("ul", {
				"data-ui-part": "",
				className: e("mb-3 list-disc space-y-1 pl-6 text-text-secondary", i.body),
				children: t
			});
		},
		ol({ children: t }) {
			return /* @__PURE__ */ c("ol", {
				"data-ui-part": "",
				className: e("mb-3 list-decimal space-y-1 pl-6 text-text-secondary", i.body),
				children: t
			});
		},
		li({ children: e, className: t }) {
			return /* @__PURE__ */ c("li", {
				"data-ui-part": "",
				className: t,
				children: e
			});
		},
		blockquote({ children: t }) {
			return /* @__PURE__ */ c("blockquote", {
				"data-ui-part": "",
				className: e("mb-3 border-l-2 border-border pl-3 italic text-text-tertiary", i.body),
				children: t
			});
		},
		hr() {
			return /* @__PURE__ */ c("hr", {
				"data-ui-part": "",
				className: "my-4 border-border"
			});
		},
		pre({ children: e, className: t }) {
			return /* @__PURE__ */ c(N, {
				className: t,
				children: e
			});
		},
		code({ className: t, children: n }) {
			return t ? /* @__PURE__ */ c("code", {
				className: t,
				children: n
			}) : /* @__PURE__ */ c("code", {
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
		let n = t <= 4 ? o[t] : "", i = A(t, r);
		a[`h${t}`] = ({ children: a }) => /* @__PURE__ */ c(i, {
			"data-ui-part": "",
			className: n ? e(n, "text-text-primary first:mt-0") : void 0,
			...r ? { "data-md-level": t } : {},
			children: a
		});
	}), a;
}
var M = {
	sm: j("sm"),
	md: j("md"),
	lg: j("lg")
};
function N({ children: e, className: t, titled: n = !1 }) {
	let r = Array.isArray(e) ? e[0] : e, i = r && typeof r == "object" && "props" in r ? r.props?.className : void 0, a = D(i), o = O(e).replace(/\n$/, "");
	return n ? /* @__PURE__ */ c(T, {
		code: o,
		language: a,
		theme: "light",
		title: /language-([\w+#.-]+)/.exec(i ?? "")?.[1] ?? "text",
		className: "mb-3"
	}) : /* @__PURE__ */ c(T, {
		code: o,
		language: a,
		className: "mb-3",
		copyButton: !0
	});
}
function P({ markdown: t, scale: n = "md", headingOffset: r = 0, images: i = !0, codeBlocks: a = "inverse", className: s, "data-testid": l = "markdown-view" }) {
	let f = Number.isFinite(r) ? Math.max(0, Math.min(5, Math.trunc(r))) : 0, p = k[n] ? n : "md", m = o(() => {
		let e = f ? j(p, f) : M[p], t = a === "titled" ? {
			...e,
			pre: ({ children: e }) => /* @__PURE__ */ c(N, {
				titled: !0,
				children: e
			})
		} : e;
		return i ? t : {
			...t,
			img: ({ alt: e }) => /* @__PURE__ */ c("span", {
				"data-ui-part": "",
				className: "text-text-tertiary",
				children: e ? `[image: ${e}]` : "[image]"
			})
		};
	}, [
		p,
		f,
		i,
		a
	]);
	return /* @__PURE__ */ c("div", {
		className: e("min-w-0", s),
		"data-scale": n,
		"data-heading-offset": f || void 0,
		"data-testid": l,
		children: /* @__PURE__ */ c(u, {
			remarkPlugins: [d],
			components: m,
			children: t
		})
	});
}
//#endregion
export { T as n, P as t };
