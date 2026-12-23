import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-CFzNSo6n.js";
import { h as r } from "./Icons-DxbpIG3P.js";
import { Fragment as i, useMemo as a, useRef as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/shared/DiffViewer.tsx
var u = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/;
function d(e) {
	let t = [], n = null, r = 0, i = 0;
	for (let a of e.split("\n")) {
		if (a.startsWith("diff --git ")) {
			let e = a.match(/^diff --git a\/(.*) b\/(.*)$/);
			n = {
				path: e?.[2] ?? a.slice(11),
				oldPath: e && e[1] !== e[2] ? e[1] : null,
				status: e && e[1] !== e[2] ? "renamed" : "modified",
				adds: 0,
				dels: 0,
				lines: [],
				binary: !1
			}, t.push(n);
			continue;
		}
		if (!n) continue;
		if (a.startsWith("new file mode")) {
			n.status = "added";
			continue;
		}
		if (a.startsWith("deleted file mode")) {
			n.status = "deleted";
			continue;
		}
		if (a.startsWith("Binary files ")) {
			n.binary = !0;
			continue;
		}
		if (a.startsWith("index ") || a.startsWith("--- ") || a.startsWith("+++ ") || a.startsWith("similarity index") || a.startsWith("rename from") || a.startsWith("rename to")) continue;
		let e = a.match(u);
		if (e) {
			r = parseInt(e[1], 10), i = parseInt(e[2], 10), n.lines.push({
				kind: "hunk",
				text: a,
				oldNo: null,
				newNo: null
			});
			continue;
		}
		if (n.lines.length !== 0) {
			if (a.startsWith("+")) n.lines.push({
				kind: "add",
				text: a.slice(1),
				oldNo: null,
				newNo: i++
			}), n.adds++;
			else if (a.startsWith("-")) n.lines.push({
				kind: "del",
				text: a.slice(1),
				oldNo: r++,
				newNo: null
			}), n.dels++;
			else if (a.startsWith("\\")) continue;
			else n.lines.push({
				kind: "ctx",
				text: a.startsWith(" ") ? a.slice(1) : a,
				oldNo: r++,
				newNo: i++
			});
		}
	}
	return t;
}
var f = {
	added: "success",
	deleted: "danger",
	renamed: "info",
	modified: "neutral"
}, p = {
	critical: "danger",
	warning: "warning",
	info: "info"
}, m = {
	add: "bg-success-bg/40",
	del: "bg-danger-bg/40",
	ctx: "",
	hunk: "bg-surface-hover"
};
function h({ a: e }) {
	return /* @__PURE__ */ l("div", {
		className: "flex items-start gap-2 px-3 py-2 font-sans border-y border-border bg-surface-panel",
		children: [/* @__PURE__ */ c(n, {
			tone: p[e.severity ?? "info"],
			size: "md",
			uppercase: !0,
			children: e.severity ?? "note"
		}), /* @__PURE__ */ l("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ c("span", {
				className: "text-[12px] text-text-primary leading-snug",
				children: e.note
			}), e.author && /* @__PURE__ */ l("span", {
				className: "ml-2 text-xs text-text-tertiary whitespace-nowrap",
				children: ["— ", e.author]
			})]
		})]
	});
}
var g = "w-[3.2em] px-1.5 text-right text-xs leading-[1.5] text-text-tertiary select-none align-top tabular-nums border-r border-border/60";
function _({ file: t, annotations: o, collapsed: s, onToggle: u, maxLines: d, bare: p, lineNumbers: _ }) {
	let { pinned: v, floating: y } = a(() => {
		let e = /* @__PURE__ */ new Map(), n = [], r = new Set(t.lines.filter((e) => e.newNo != null).map((e) => e.newNo));
		for (let t of o) if (t.line != null && r.has(t.line)) {
			let n = e.get(t.line) ?? [];
			n.push(t), e.set(t.line, n);
		} else n.push(t);
		return {
			pinned: e,
			floating: n
		};
	}, [t, o]), b = t.lines.slice(0, d), x = t.lines.length > d, S = {
		both: 3,
		new: 2,
		none: 1
	}[_];
	return /* @__PURE__ */ l("div", {
		className: e("overflow-hidden bg-surface", !p && "border border-border rounded-lg"),
		children: [!p && /* @__PURE__ */ l("button", {
			"data-ui-part": "",
			type: "button",
			onClick: u,
			"aria-expanded": !s,
			className: "w-full flex items-center gap-2 px-3 py-2 bg-surface-panel border-0 cursor-pointer text-left hover:bg-surface-hover min-w-0",
			children: [
				/* @__PURE__ */ c(r, {
					dir: s ? "right" : "down",
					size: 12,
					className: "shrink-0 text-text-tertiary"
				}),
				/* @__PURE__ */ c("span", {
					className: "text-[12px] font-mono font-semibold text-text-primary truncate",
					children: t.oldPath ? `${t.oldPath} → ${t.path}` : t.path
				}),
				/* @__PURE__ */ c(n, {
					tone: f[t.status],
					size: "md",
					children: t.status
				}),
				o.length > 0 && /* @__PURE__ */ l(n, {
					tone: "warning",
					size: "md",
					mono: !0,
					children: [
						o.length,
						" note",
						o.length === 1 ? "" : "s"
					]
				}),
				/* @__PURE__ */ c("span", { className: "flex-1" }),
				/* @__PURE__ */ l("span", {
					className: "text-xs font-mono tabular-nums whitespace-nowrap",
					children: [
						/* @__PURE__ */ l("span", {
							className: "text-success-fg",
							children: ["+", t.adds]
						}),
						" ",
						/* @__PURE__ */ l("span", {
							className: "text-danger-fg",
							children: ["−", t.dels]
						})
					]
				})
			]
		}), !s && /* @__PURE__ */ l("div", {
			"data-ui-diff-scroll": "",
			className: "overflow-x-auto",
			children: [y.map((e, t) => /* @__PURE__ */ c(h, { a: e }, `f${t}`)), t.binary ? /* @__PURE__ */ c("div", {
				className: "px-3 py-2 text-[12px] text-text-tertiary",
				children: "Binary file — no text diff."
			}) : /* @__PURE__ */ c("table", {
				"data-ui-part": "",
				"data-ui-table-rows": "code-diff",
				className: "w-full border-collapse font-mono text-xs leading-[1.5]",
				children: /* @__PURE__ */ l("tbody", { children: [b.map((t, n) => t.kind === "hunk" && p && n === 0 ? null : t.kind === "hunk" ? /* @__PURE__ */ c("tr", {
					className: m.hunk,
					children: /* @__PURE__ */ c("td", {
						colSpan: S,
						className: e("px-3 py-0.5 text-xs text-text-tertiary select-none", S < 3 && "h-2 p-0"),
						children: S < 3 ? null : t.text
					})
				}, n) : /* @__PURE__ */ l(i, { children: [/* @__PURE__ */ l("tr", {
					"data-diff-line": t.kind,
					className: m[t.kind],
					children: [
						_ === "both" && /* @__PURE__ */ c("td", {
							"data-diff-cell": "gutter",
							className: g,
							children: t.oldNo ?? ""
						}),
						_ !== "none" && /* @__PURE__ */ c("td", {
							"data-diff-cell": "gutter",
							className: g,
							children: t.newNo ?? ""
						}),
						/* @__PURE__ */ l("td", {
							"data-diff-cell": "code",
							className: e("px-2 whitespace-pre align-top", t.kind === "add" && "text-success-fg", t.kind === "del" && "text-danger-fg", t.kind === "ctx" && "text-text-secondary"),
							children: [/* @__PURE__ */ c("span", {
								className: "select-none inline-block w-[1ch] mr-1 text-text-tertiary",
								children: t.kind === "add" ? "+" : t.kind === "del" ? "-" : " "
							}), t.text || " "]
						})
					]
				}), t.newNo != null && v.get(t.newNo)?.map((e, t) => /* @__PURE__ */ c("tr", { children: /* @__PURE__ */ c("td", {
					colSpan: S,
					className: "p-0",
					children: /* @__PURE__ */ c(h, { a: e })
				}) }, `${n}-a${t}`))] }, n)), x && /* @__PURE__ */ c("tr", { children: /* @__PURE__ */ l("td", {
					colSpan: S,
					className: "px-3 py-1.5 text-xs text-text-tertiary",
					children: [
						"… ",
						t.lines.length - d,
						" more lines in this file not shown."
					]
				}) })] })
			})]
		})]
	});
}
function v({ diff: t, annotations: n = [], defaultCollapsed: r = !1, maxLinesPerFile: i = 800, truncatedNote: u, bare: f = !1, lineNumbers: p = "both", className: m, "data-testid": h }) {
	let g = a(() => d(t), [t]), [v, y] = s(() => r ? new Set(g.map((e) => e.path)) : /* @__PURE__ */ new Set()), b = o(/* @__PURE__ */ new Map()), x = a(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of n) {
			let n = e.get(t.file) ?? [];
			n.push(t), e.set(t.file, n);
		}
		return e;
	}, [n]);
	function S(e) {
		y((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}
	function C(e) {
		y((t) => {
			let n = new Set(t);
			return n.delete(e), n;
		}), requestAnimationFrame(() => {
			b.current.get(e)?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		});
	}
	if (g.length === 0) return /* @__PURE__ */ c("div", {
		"data-testid": h,
		className: e("text-[12px] text-text-tertiary", m),
		children: "No parseable diff."
	});
	let w = g.reduce((e, t) => e + t.adds, 0), T = g.reduce((e, t) => e + t.dels, 0);
	return /* @__PURE__ */ l("div", {
		"data-testid": h,
		className: e("flex flex-col gap-2 min-w-0", m),
		children: [
			!f && /* @__PURE__ */ l("div", {
				className: "flex items-center gap-1.5 flex-wrap",
				children: [/* @__PURE__ */ l("span", {
					className: "text-xs text-text-secondary font-medium whitespace-nowrap",
					children: [
						g.length,
						" file",
						g.length === 1 ? "" : "s",
						" ",
						/* @__PURE__ */ l("span", {
							className: "font-mono tabular-nums",
							children: [
								/* @__PURE__ */ l("span", {
									className: "text-success-fg",
									children: ["+", w]
								}),
								" ",
								/* @__PURE__ */ l("span", {
									className: "text-danger-fg",
									children: ["−", T]
								})
							]
						})
					]
				}), g.map((t) => /* @__PURE__ */ c("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => C(t.path),
					title: t.path,
					className: e("px-1.5 py-0.5 rounded border border-border bg-surface text-xs cursor-pointer", "text-text-secondary hover:border-border-emphasis hover:text-text-primary truncate max-w-[220px]", (x.get(t.path)?.length ?? 0) > 0 && "border-warning/60"),
					children: /* @__PURE__ */ c("code", {
						className: "font-mono",
						children: t.path.split("/").pop()
					})
				}, t.path))]
			}),
			u && /* @__PURE__ */ c("div", {
				className: "text-xs text-warning",
				children: u
			}),
			g.map((e) => /* @__PURE__ */ c("div", {
				ref: (t) => {
					b.current.set(e.path, t);
				},
				children: /* @__PURE__ */ c(_, {
					file: e,
					annotations: x.get(e.path) ?? [],
					collapsed: v.has(e.path),
					onToggle: () => S(e.path),
					maxLines: i,
					bare: f,
					lineNumbers: p
				})
			}, e.path))
		]
	});
}
//#endregion
//#region src/components/shared/ChatComposer.tsx
function y({ value: n, onChange: r, onSubmit: i, onStop: a, disabled: o = !1, multiline: s = !1, placeholder: u, submitLabel: d = "→", className: f, style: p, autoFocus: m, maxRows: h = 4, "aria-label": g = "Message", "aria-labelledby": _, submitAriaLabel: v = "Send" }) {
	let y = !o && n.trim().length > 0, b = typeof d == "string" && /\p{L}|\p{N}/u.test(d) ? void 0 : v, x = _ ? void 0 : g, S = () => {
		y && i();
	}, C = (e) => {
		if (e.key === "Enter") {
			if (s && e.shiftKey) return;
			e.preventDefault(), S();
		}
	}, w = e("flex-1 px-3 py-2 text-sm rounded-lg border border-[var(--color-border-field,#d1d5db)] bg-surface text-[var(--color-text-primary)]", "placeholder:text-[var(--color-text-placeholder,#556274)]", "focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent", "resize-none", o && "opacity-50 cursor-not-allowed bg-[var(--color-surface-hover)]");
	return /* @__PURE__ */ l("div", {
		className: e("flex items-end gap-2 p-3 border-t border-[var(--color-border)] bg-[var(--color-surface)]", f),
		style: p,
		children: [s ? /* @__PURE__ */ c("textarea", {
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
		}) : /* @__PURE__ */ c("input", {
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
		}), a ? /* @__PURE__ */ c(t, {
			variant: "danger",
			onClick: a,
			children: "Stop"
		}) : /* @__PURE__ */ c("button", {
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
function b(e) {
	return !Number.isFinite(e) || e <= 0 ? "none" : e <= 2 ? "low" : e <= 5 ? "medium" : "high";
}
function x(e) {
	let t = b(e);
	if (t === "none") return "No prior runs";
	let n = Math.floor(e);
	return `${t.charAt(0).toUpperCase() + t.slice(1)} confidence · Based on ${n} ${n === 1 ? "run" : "runs"}`;
}
function S(e) {
	return e > 0 && e < .01 ? "<$0.01" : `$${e.toFixed(2)}`;
}
function C(e) {
	return e.toFixed(1).replace(/\.0$/, "");
}
function w(e) {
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
function T(e, t) {
	let n = e / t.divisor;
	return t.suffix === "s" ? n > 0 && n < 1 ? "<1" : String(Math.round(n)) : n < 10 ? C(n) : String(Math.round(n));
}
function E(e) {
	let t = w(e);
	return `${T(e, t)} ${t.suffix}`;
}
function D(e) {
	if (e.kind === "loading") return "Estimating…";
	if (e.kind === "none") return e.reason;
	let { low: t, high: n } = e;
	if (![t, n].every((e) => Number.isFinite(e) && e >= 0)) return "Unavailable";
	if (t > n && ([t, n] = [n, t]), e.unit === "usd") {
		let e = S(t), r = S(n);
		return e === r ? e : `${e} – ${r}`;
	}
	let r = w(n), i = T(t, r), a = T(n, r);
	return i === a ? `${i} ${r.suffix}` : `${i} – ${a} ${r.suffix}`;
}
function O({ label: t, estimate: n, className: r, "data-testid": i }) {
	let a = n.kind === "range";
	return /* @__PURE__ */ l("div", {
		className: e("flex items-center justify-between gap-3 py-2.5 text-[14px]", r),
		"data-testid": i,
		"data-estimate-kind": n.kind,
		children: [/* @__PURE__ */ c("span", {
			className: "text-text-primary",
			children: t
		}), /* @__PURE__ */ c("span", {
			className: e("text-right tabular-nums", a ? "font-semibold text-text-primary" : "text-text-tertiary"),
			"aria-busy": n.kind === "loading" || void 0,
			children: D(n)
		})]
	});
}
//#endregion
export { D as a, v as c, E as i, d as l, x as n, S as o, b as r, y as s, O as t };
