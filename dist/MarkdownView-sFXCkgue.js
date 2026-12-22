import { f as e } from "./Button-CNs6s-fA.js";
import { n as t } from "./safeHref-dF2rw8EK.js";
import { Fragment as n, useCallback as r, useMemo as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import c from "react-markdown";
import l from "remark-gfm";
//#region src/components/shared/CodeBlock.tsx
var u = /* @__PURE__ */ "import.export.from.as.const.let.var.function.return.default.if.else.switch.case.break.new.typeof.instanceof.in.of.interface.type.extends.implements.class.async.await.true.false.null.undefined.this.super.try.catch.finally.throw.for.while.do.continue.public.private.protected.readonly.static.enum".split("."), d = [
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
], f = /* @__PURE__ */ "cd.ls.echo.cat.grep.sed.awk.find.cp.mv.rm.mkdir.rmdir.touch.chmod.chown.pwd.which.npm.yarn.pnpm.npx.git.node.curl.wget".split(".");
function p(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function m(e, t) {
	let n = new RegExp(t.map(([e]) => `(${e})`).join("|"), "g"), r = "", i = 0;
	for (let a of e.matchAll(n)) {
		let n = a.index ?? 0;
		if (!a[0]) continue;
		let o = a.slice(1).findIndex((e) => e !== void 0);
		r += p(e.slice(i, n)), r += `<span class="tok-${t[o][1]}">${p(a[0])}</span>`, i = n + a[0].length;
	}
	return r + p(e.slice(i));
}
var h = (e) => `\\b(?:${e.join("|")})\\b`;
function g(e) {
	return m(e, [
		["\\/\\/[^\\n]*", "comment"],
		["\\/\\*[\\s\\S]*?\\*\\/", "comment"],
		["\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`", "string"],
		[h(u), "keyword"],
		["\\b\\d+(?:\\.\\d+)?\\b", "number"]
	]);
}
function _(e) {
	return m(e, [
		["\"(?:[^\"\\\\]|\\\\.)*\"(?=\\s*:)", "property"],
		["\"(?:[^\"\\\\]|\\\\.)*\"", "string"],
		[h([
			"true",
			"false",
			"null"
		]), "keyword"],
		["-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b", "number"]
	]);
}
function v(e) {
	return m(e, [
		["(?<![\\w$])#[^\\n]*", "comment"],
		["\"(?:[^\"\\\\]|\\\\.)*\"|'[^']*'", "string"],
		["\\$\\w+|\\$\\{[^}]+\\}", "variable"],
		[h(d), "keyword"],
		[h(f), "builtin"]
	]);
}
function y(e) {
	return m(e, [["\\{\\{[^{}\\n]+\\}\\}", "variable"]]);
}
function b(e, t) {
	switch (t) {
		case "json": return _(e);
		case "bash":
		case "sh": return v(e);
		case "text": return p(e);
		case "template": return y(e);
		default: return g(e);
	}
}
function x({ code: t, language: c = "tsx", theme: l = "dark", copyButton: u = !0, showLineNumbers: d = !1, wrap: f = !1, className: p, style: m, "data-testid": h, ariaLabel: g }) {
	let [_, v] = a(!1), y = r(() => {
		typeof navigator > "u" || !navigator.clipboard || navigator.clipboard.writeText(t).then(() => {
			v(!0), setTimeout(() => v(!1), 1500);
		}).catch(() => {});
	}, [t]), x = l === "dark", S = l === "console", C = i(() => t.split("\n"), [t]), w = i(() => f ? "" : b(t, c), [
		t,
		c,
		f
	]), T = i(() => f ? C.map((e) => b(e, c)) : [], [
		C,
		c,
		f
	]);
	return /* @__PURE__ */ s("div", {
		"data-testid": h,
		"data-language": c,
		"data-theme": l,
		"data-code-palette": l,
		className: e("relative flex rounded-lg border overflow-hidden", S ? "bg-code-bg text-code-text border-code-border" : x ? "bg-surface-inverse text-text-inverse border-border-emphasis" : "bg-surface-panel text-text-primary border-border", p),
		style: m,
		"aria-label": g ?? `Code (${c})`,
		children: [u && /* @__PURE__ */ o("button", {
			"data-ui-part": "",
			type: "button",
			onClick: y,
			"aria-label": _ ? "Copied" : "Copy code",
			className: e("order-2 m-3 shrink-0 self-start font-[inherit] text-xs font-medium px-2 py-1 rounded border transition-opacity", S ? "bg-code-panel text-code-text border-code-border hover:bg-code-raised" : x ? "bg-surface-inverse text-text-inverse border-border-emphasis hover:bg-neutral" : "bg-surface text-text-primary border-border-emphasis hover:bg-surface-hover"),
			"data-copied": _ ? "true" : "false",
			children: _ ? "Copied" : "Copy"
		}), /* @__PURE__ */ o("pre", {
			className: e("m-0 min-w-0 flex-1 px-4 py-3 font-mono text-xs leading-relaxed", f ? "whitespace-pre-wrap break-words" : "overflow-x-auto"),
			children: f ? /* @__PURE__ */ o("code", {
				className: e("grid gap-x-3", d ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"),
				"data-wrap": "true",
				children: T.map((t, r) => /* @__PURE__ */ s(n, { children: [d && /* @__PURE__ */ o("span", {
					className: e("select-none text-right", S ? "text-code-comment" : x ? "text-neutral" : "text-text-tertiary"),
					"aria-hidden": "true",
					children: r + 1
				}), /* @__PURE__ */ o("span", {
					className: "min-w-0",
					dangerouslySetInnerHTML: { __html: t || " " }
				})] }, r))
			}) : d ? /* @__PURE__ */ s("div", {
				className: "flex",
				children: [/* @__PURE__ */ o("div", {
					className: e("select-none pr-3 text-right", S ? "text-code-comment" : x ? "text-neutral" : "text-text-tertiary"),
					"aria-hidden": "true",
					children: C.map((e, t) => /* @__PURE__ */ o("div", { children: t + 1 }, t))
				}), /* @__PURE__ */ o("code", {
					className: "flex-1 block",
					dangerouslySetInnerHTML: { __html: w }
				})]
			}) : /* @__PURE__ */ o("code", {
				className: "block",
				dangerouslySetInnerHTML: { __html: w }
			})
		})]
	});
}
//#endregion
//#region src/components/shared/MarkdownView.tsx
var S = [
	"tsx",
	"ts",
	"jsx",
	"js",
	"json",
	"bash",
	"sh",
	"text"
];
function C(e) {
	let t = /language-(\w+)/.exec(e ?? "")?.[1]?.toLowerCase();
	return S.includes(t ?? "") ? t : "text";
}
function w(e) {
	return typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(w).join("") : e && typeof e == "object" && "props" in e ? w(e.props?.children) : "";
}
var T = {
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
function E(e, t) {
	return `h${Math.min(6, Math.max(1, e + t))}`;
}
function D(n, r = 0) {
	let i = T[n], a = {
		table({ children: t }) {
			return /* @__PURE__ */ o("div", {
				"data-ui-part": "",
				className: "overflow-x-auto",
				children: /* @__PURE__ */ o("table", {
					"data-ui-part": "",
					className: e("w-full border-collapse", i.body),
					children: t
				})
			});
		},
		th({ children: t }) {
			return /* @__PURE__ */ o("th", {
				"data-ui-part": "",
				className: e("border-b border-border px-3 py-2 text-left font-semibold text-text-primary", i.tableHead),
				children: t
			});
		},
		td({ children: e }) {
			return /* @__PURE__ */ o("td", {
				"data-ui-part": "",
				className: "border-b border-border px-3 py-2 text-text-secondary",
				children: e
			});
		},
		a({ href: e, children: n }) {
			return /* @__PURE__ */ o("a", {
				"data-ui-part": "",
				href: t(e) ?? void 0,
				target: "_blank",
				rel: "noreferrer",
				className: "text-primary underline underline-offset-2 hover:text-primary-hover",
				children: n
			});
		},
		p({ children: t }) {
			return /* @__PURE__ */ o("p", {
				"data-ui-part": "",
				className: e("mb-3 leading-relaxed text-text-secondary last:mb-0", i.body),
				children: t
			});
		},
		ul({ children: t }) {
			return /* @__PURE__ */ o("ul", {
				"data-ui-part": "",
				className: e("mb-3 list-disc space-y-1 pl-6 text-text-secondary", i.body),
				children: t
			});
		},
		ol({ children: t }) {
			return /* @__PURE__ */ o("ol", {
				"data-ui-part": "",
				className: e("mb-3 list-decimal space-y-1 pl-6 text-text-secondary", i.body),
				children: t
			});
		},
		li({ children: e, className: t }) {
			return /* @__PURE__ */ o("li", {
				"data-ui-part": "",
				className: t,
				children: e
			});
		},
		blockquote({ children: t }) {
			return /* @__PURE__ */ o("blockquote", {
				"data-ui-part": "",
				className: e("mb-3 border-l-2 border-border pl-3 italic text-text-tertiary", i.body),
				children: t
			});
		},
		hr() {
			return /* @__PURE__ */ o("hr", {
				"data-ui-part": "",
				className: "my-4 border-border"
			});
		},
		pre({ children: e, className: t }) {
			return /* @__PURE__ */ o(k, {
				className: t,
				children: e
			});
		},
		code({ className: t, children: n }) {
			return t ? /* @__PURE__ */ o("code", {
				className: t,
				children: n
			}) : /* @__PURE__ */ o("code", {
				"data-ui-inline-code": "",
				"data-ui-part": "",
				className: e("rounded bg-surface-inset px-1 py-0 text-text-primary", i.inlineCode),
				children: n
			});
		}
	}, s = {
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
		let n = t <= 4 ? s[t] : "", i = E(t, r);
		a[`h${t}`] = ({ children: a }) => /* @__PURE__ */ o(i, {
			"data-ui-part": "",
			className: n ? e(n, "text-text-primary first:mt-0") : void 0,
			...r ? { "data-md-level": t } : {},
			children: a
		});
	}), a;
}
var O = {
	sm: D("sm"),
	md: D("md"),
	lg: D("lg")
};
function k({ children: e, className: t }) {
	let n = Array.isArray(e) ? e[0] : e, r = C(n && typeof n == "object" && "props" in n ? n.props?.className : void 0), i = w(e).replace(/\n$/, "");
	return /* @__PURE__ */ o(x, {
		code: i,
		language: r,
		className: "mb-3",
		copyButton: !0
	});
}
function A({ markdown: t, scale: n = "md", headingOffset: r = 0, images: a = !0, className: s, "data-testid": u = "markdown-view" }) {
	let d = Number.isFinite(r) ? Math.max(0, Math.min(5, Math.trunc(r))) : 0, f = T[n] ? n : "md", p = i(() => {
		let e = d ? D(f, d) : O[f];
		return a ? e : {
			...e,
			img: ({ alt: e }) => /* @__PURE__ */ o("span", {
				"data-ui-part": "",
				className: "text-text-tertiary",
				children: e ? `[image: ${e}]` : "[image]"
			})
		};
	}, [
		f,
		d,
		a
	]);
	return /* @__PURE__ */ o("div", {
		className: e("min-w-0", s),
		"data-scale": n,
		"data-heading-offset": d || void 0,
		"data-testid": u,
		children: /* @__PURE__ */ o(c, {
			remarkPlugins: [l],
			components: p,
			children: t
		})
	});
}
//#endregion
export { x as n, A as t };
