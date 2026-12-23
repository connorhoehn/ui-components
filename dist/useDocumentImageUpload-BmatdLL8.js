import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { t as r } from "./IconButton-DBa7thdk.js";
import { $ as i, F as a, H as o, L as s, W as c, Y as l, Z as u, h as d, jt as f, m as p, pt as m, u as h, v as g, z as _ } from "./Icons-189DcrPS.js";
import { t as ee } from "./Banner-D4D3oJmY.js";
import { t as te } from "./Input-CGBClXJ7.js";
import { t as v } from "./Select-BaRPIyTU.js";
import { t as y } from "./InlinePopover-DdtJXDV7.js";
import { t as b } from "./EmptyState-_WDGFWXI.js";
import { n as ne } from "./RovingToolbar-B_x_AoRy.js";
import { t as re } from "./useMeasuredWidth-BjgtXU_R.js";
import { a as x, c as ie, d as S, i as ae, n as oe, o as se, t as ce, u as le } from "./TiptapEditor-B3eouukH.js";
import { createContext as ue, useCallback as C, useContext as w, useEffect as T, useId as de, useLayoutEffect as fe, useMemo as pe, useRef as E, useState as D } from "react";
import { Fragment as O, jsx as k, jsxs as A } from "react/jsx-runtime";
import { createPortal as me } from "react-dom";
import { NodeViewWrapper as he, ReactNodeViewRenderer as j, useEditorState as ge } from "@tiptap/react";
import { Extension as _e } from "@tiptap/core";
import { Plugin as ve, PluginKey as ye } from "@tiptap/pm/state";
import { Decoration as M, DecorationSet as N } from "@tiptap/pm/view";
//#region src/components/doc-editor/DocumentRuler.tsx
var P = 96, F = 8;
function be(e, t, n = 1) {
	let r = [], i = 12 * n >= F;
	for (let a = 0; a <= e + .5; a += 12) {
		let e = (a - t) / 96, o = Math.round(e * 8) / 8, s = Number.isInteger(o), c = !s && Math.abs(o * 2 - Math.round(o * 2)) < 1e-9;
		!s && !c && !i || r.push({
			x: a * n,
			kind: s ? "inch" : c ? "half" : "minor",
			label: s && o !== 0 ? String(Math.abs(o)) : void 0
		});
	}
	return r;
}
function xe({ pageWidth: t = 816, marginLeft: n = 96, marginRight: r = 96, zoom: i = 1, className: a, style: o, "data-testid": s = "document-ruler" }) {
	let c = t * i, l = n * i, u = r * i, d = be(t, n, i);
	return /* @__PURE__ */ k("div", {
		"data-testid": s,
		"aria-hidden": "true",
		className: e("flex select-none", a),
		style: o,
		children: /* @__PURE__ */ A("div", {
			className: "relative h-6 shrink-0 mx-auto",
			style: { width: c },
			"data-testid": `${s}-track`,
			children: [
				/* @__PURE__ */ k("div", { className: "absolute inset-0 rounded-sm bg-workspace" }),
				/* @__PURE__ */ k("div", {
					"data-testid": `${s}-text-area`,
					className: "absolute inset-y-0 bg-paper",
					style: {
						left: l,
						right: u
					}
				}),
				d.map((t, n) => /* @__PURE__ */ k("div", {
					className: e("absolute w-px bg-text-tertiary", t.kind === "inch" ? "opacity-0" : t.kind === "half" ? "opacity-60" : "opacity-30"),
					style: {
						left: t.x,
						top: t.kind === "half" ? 8 : 10,
						height: t.kind === "half" ? 8 : 4
					}
				}, n)),
				d.filter((e) => e.label).map((e) => /* @__PURE__ */ k("span", {
					"data-testid": `${s}-label`,
					className: "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] leading-none text-text-secondary",
					style: { left: e.x },
					children: e.label
				}, `l${e.x}`)),
				[l, c - u].map((e, t) => /* @__PURE__ */ k("div", {
					"data-testid": `${s}-margin-marker`,
					className: "absolute inset-y-1 w-px bg-primary opacity-70",
					style: { left: e }
				}, `m${t}`))
			]
		})
	});
}
//#endregion
//#region src/components/doc-editor/DocumentOutline.tsx
function Se(e, t) {
	return Math.min(e - t, 3) * 12;
}
function Ce({ entries: n, presentation: i = "outline", onContents: a, compact: o = !1, activeId: s, onSelect: c, emptyLabel: l = "Headings you add will appear here", className: u, wrap: f = !1, "data-testid": p = "document-outline", "aria-label": m = "Document outline" }) {
	let h = n.length > 0 ? Math.min(...n.map((e) => e.level)) : 1;
	if (i === "controls") {
		let i = n.findIndex((e) => e.id === s), l = n[i - 1], f = n[i + 1];
		return /* @__PURE__ */ A("nav", {
			"aria-label": m,
			"data-testid": p,
			className: e("flex min-w-0 items-center justify-center gap-1", u),
			children: [
				/* @__PURE__ */ k(r, {
					size: "sm",
					variant: "ghost",
					"aria-label": "Previous section",
					title: l ? l.text : "At the first section",
					disabled: !l,
					onClick: () => l && c?.(l.id),
					icon: /* @__PURE__ */ k(d, {
						dir: "up",
						size: 16
					}),
					"data-testid": `${p}-previous`
				}),
				/* @__PURE__ */ k(t, {
					size: "sm",
					variant: "ghost",
					onClick: a,
					"aria-label": "Back to contents",
					"data-testid": `${p}-contents`,
					children: o ? "Contents" : "Back to contents"
				}),
				/* @__PURE__ */ k("span", {
					className: "shrink-0 text-xs tabular-nums text-text-secondary",
					"aria-live": "polite",
					"aria-label": i < 0 ? "Contents" : `Section ${i + 1} of ${n.length}`,
					children: i < 0 ? `— / ${n.length}` : `${i + 1} / ${n.length}`
				}),
				/* @__PURE__ */ k(r, {
					size: "sm",
					variant: "ghost",
					"aria-label": "Next section",
					title: f ? f.text : "At the last section",
					disabled: !f,
					onClick: () => f && c?.(f.id),
					icon: /* @__PURE__ */ k(d, {
						dir: "down",
						size: 16
					}),
					"data-testid": `${p}-next`
				})
			]
		});
	}
	return /* @__PURE__ */ k("nav", {
		"data-testid": p,
		"aria-label": m,
		className: e("flex flex-col gap-0.5 text-sm", u),
		children: n.length === 0 ? /* @__PURE__ */ k("p", {
			"data-testid": `${p}-empty`,
			className: "px-2 py-1.5 text-xs text-text-tertiary",
			children: l
		}) : n.map((t) => {
			let n = !!s && t.id === s;
			return /* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${p}-entry`,
				"data-level": t.level,
				"data-active": n ? "true" : "false",
				"aria-current": n ? "location" : void 0,
				onClick: () => c?.(t.id),
				style: { paddingLeft: 12 + Se(t.level, h) },
				className: e("rounded py-1 pr-3 text-left transition-colors", f ? "whitespace-normal break-words" : "truncate", "hover:bg-surface-hover", n ? "bg-surface-inset font-medium text-text-primary" : "text-text-secondary"),
				title: t.text,
				children: t.text || "Untitled heading"
			}, t.id);
		})
	});
}
//#endregion
//#region src/components/doc-editor/DocumentStatusBar.tsx
var we = [
	.5,
	.75,
	.9,
	1,
	1.25,
	1.5,
	2
], I = "fit";
function Te({ wordCount: t = null, zoom: n = 1, onZoomChange: r, fitActive: i = !1, onFitWidth: a, children: o, className: s, "data-testid": c = "document-status-bar" }) {
	let l = i || we.includes(n) ? we : [...we, n].sort((e, t) => e - t);
	return /* @__PURE__ */ A("div", {
		"data-testid": c,
		className: e("flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border bg-surface-panel px-3 py-1 text-xs text-text-tertiary", s),
		children: [
			t !== null && /* @__PURE__ */ k("span", {
				"data-testid": `${c}-word-count`,
				className: "tabular-nums",
				children: t === 1 ? "1 word" : `${t.toLocaleString()} words`
			}),
			o,
			r && /* @__PURE__ */ k(v, {
				size: "sm",
				variant: "ghost",
				"data-testid": `${c}-zoom`,
				"aria-label": "Zoom",
				title: "Zoom",
				className: "ml-auto",
				value: i ? "fit" : String(n),
				onChange: (e) => {
					e.target.value === "fit" ? a?.() : r(Number(e.target.value));
				},
				options: [...a ? [{
					value: "fit",
					label: "Fit width"
				}] : [], ...l.map((e) => ({
					value: String(e),
					label: `${Math.round(e * 100)}%`
				}))]
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/useDocumentOutline.ts
function Ee(e) {
	let t = e?.state?.doc?.descendants;
	if (!e || typeof t != "function") return [];
	let n = [];
	return e.state.doc.descendants((e, t) => {
		if (e.type?.name !== "heading") return;
		let r = e.attrs?.level;
		n.push({
			id: String(t),
			text: (e.textContent ?? "").trim(),
			level: typeof r == "number" ? r : 1
		});
	}), n;
}
function L(e, t) {
	if (!e) return null;
	let n = Number(t);
	if (!Number.isFinite(n) || typeof e.view?.domAtPos != "function") return null;
	try {
		let { node: t } = e.view.domAtPos(n + 1), r = t.nodeType === Node.ELEMENT_NODE ? t : t.parentElement;
		return r?.closest("h1,h2,h3,h4,h5,h6") ?? r;
	} catch {
		return null;
	}
}
function R(e) {
	let [t, n] = D(() => Ee(e)), [r, i] = D(null);
	return T(() => {
		if (!e) {
			n([]);
			return;
		}
		let t = () => n(Ee(e));
		if (t(), typeof e.on == "function" && typeof e.off == "function") return e.on("update", t), () => e.off("update", t);
	}, [e]), {
		entries: t,
		activeId: r,
		goTo: C((t) => {
			let n = L(e, t);
			n && (n.scrollIntoView({
				behavior: "smooth",
				block: "start"
			}), i(t));
		}, [e])
	};
}
function z(e) {
	let t = e?.state?.doc;
	if (!t) return null;
	let n = "";
	return typeof e.state?.doc?.descendants == "function" ? e.state.doc.descendants((e) => {
		let t = e.text;
		typeof t == "string" && (n += `${t} `);
	}) : typeof t.textContent == "string" && (n = t.textContent), n.trim().split(/\s+/).filter(Boolean).length;
}
function De(e) {
	let [t, n] = D(() => z(e));
	return T(() => {
		if (!e) {
			n(null);
			return;
		}
		let t = () => n(z(e));
		if (t(), typeof e.on == "function" && typeof e.off == "function") return e.on("update", t), () => e.off("update", t);
	}, [e]), t;
}
//#endregion
//#region src/components/doc-editor/LinkPopover.tsx
function Oe(e) {
	let t = e.trim().replace(/[ -\s]/g, "").toLowerCase();
	return !/^(javascript|data|vbscript):/.test(t) && t.length > 0;
}
function ke(e) {
	let t = e.trim();
	return t ? /^([a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(t) ? t : `https://${t}` : "";
}
function Ae({ trigger: e, open: n, onClose: r, initialHref: i = "", onSubmit: a, onRemove: o, "data-testid": s = "link-popover" }) {
	let [c, l] = D(i), [u, d] = D(null), f = E(null);
	T(() => {
		if (!n) return;
		l(i), d(null);
		let e = setTimeout(() => f.current?.focus(), 20);
		return () => clearTimeout(e);
	}, [n, i]);
	let p = () => {
		let e = ke(c);
		if (!e) {
			d("Enter a URL.");
			return;
		}
		if (!Oe(e)) {
			d("That link scheme is not allowed.");
			return;
		}
		a(e), r();
	};
	return /* @__PURE__ */ k(y, {
		trigger: e,
		open: n,
		onClose: r,
		"data-testid": s,
		"aria-label": "Edit link",
		className: "w-[320px] p-2",
		children: /* @__PURE__ */ A("div", {
			className: "flex flex-col gap-2",
			children: [
				/* @__PURE__ */ k(te, {
					ref: f,
					size: "sm",
					type: "url",
					"aria-label": "Link URL",
					placeholder: "https://example.dev",
					"data-testid": `${s}-input`,
					value: c,
					onChange: (e) => {
						l(e.target.value), d(null);
					},
					onKeyDown: (e) => {
						e.key === "Enter" && (e.preventDefault(), p());
					}
				}),
				u && /* @__PURE__ */ k("div", {
					role: "alert",
					"data-testid": `${s}-error`,
					className: "text-[11px] text-danger-fg",
					children: u
				}),
				/* @__PURE__ */ A("div", {
					className: "flex items-center justify-end gap-1.5",
					children: [o && /* @__PURE__ */ k(t, {
						variant: "ghost",
						size: "sm",
						"data-testid": `${s}-remove`,
						onClick: () => {
							o(), r();
						},
						children: "Remove"
					}), /* @__PURE__ */ k(t, {
						size: "sm",
						"data-testid": `${s}-apply`,
						onClick: p,
						children: "Apply"
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/components/doc-editor/DocumentToolbar.tsx
var je = {
	narrow: 840,
	wide: 1240
};
function B(e) {
	return e == null ? "wide" : e < je.narrow ? "narrow" : e < je.wide ? "medium" : "wide";
}
var Me = ue("wide"), Ne = ue(!1), Pe = ue(!1), V = "h-9 min-w-8 px-1.5 rounded-md text-sm", Fe = "h-7 min-w-7 px-1.5 rounded text-xs", H = "h-7 min-w-7 px-1 rounded-md text-sm", Ie = () => {
	let e = w(Ne), t = w(Pe);
	return e ? 18 : t ? 16 : 14;
};
function Le() {
	return w(Me);
}
var Re = [
	"selects",
	"marksExtra",
	"listsExtra",
	"indent",
	"colour",
	"shape",
	"insert",
	"image",
	"clear"
], ze = [
	"clear",
	"shape",
	"insert",
	"indent",
	"colour",
	"image",
	"listsExtra",
	"marksExtra",
	"selects"
], Be = /* @__PURE__ */ new Set([
	"indent",
	"shape",
	"insert",
	"clear"
]), Ve = [
	"image",
	"colour",
	"listsExtra",
	"marksExtra",
	"selects"
], He = [
	"clear",
	"indent",
	"shape",
	"image",
	"colour",
	"listsExtra",
	"marksExtra",
	"insert",
	"selects"
], Ue = {
	wide: new Set(Re),
	medium: /* @__PURE__ */ new Set(["selects"]),
	narrow: /* @__PURE__ */ new Set([])
}, We = /* @__PURE__ */ new Set(["strike", "code"]), Ge = /* @__PURE__ */ new Set(["taskList"]), Ke = [
	{
		value: "",
		label: "Default"
	},
	{
		value: "Arial, Helvetica, sans-serif",
		label: "Arial"
	},
	{
		value: "Georgia, \"Times New Roman\", serif",
		label: "Georgia"
	},
	{
		value: "\"Times New Roman\", Times, serif",
		label: "Times New Roman"
	},
	{
		value: "\"Courier New\", Courier, monospace",
		label: "Courier New"
	},
	{
		value: "Verdana, Geneva, sans-serif",
		label: "Verdana"
	}
], qe = [{
	value: "",
	label: "Size"
}, ...[
	8,
	9,
	10,
	11,
	12,
	14,
	18,
	24,
	30,
	36
].map((e) => ({
	value: `${e}pt`,
	label: String(e)
}))], Je = [
	{
		value: "paragraph",
		label: "Normal text"
	},
	{
		value: "heading1",
		label: "Heading 1"
	},
	{
		value: "heading2",
		label: "Heading 2"
	},
	{
		value: "heading3",
		label: "Heading 3"
	},
	{
		value: "blockquote",
		label: "Quote"
	},
	{
		value: "codeBlock",
		label: "Code block"
	}
];
function Ye(e) {
	let t = (e.split(",")[0] ?? "").trim().replace(/^["']|["']$/g, "");
	return /^(ui-|system-ui|-apple-system|BlinkMacSystemFont|sans-serif$)/i.test(t) ? "System font" : t;
}
function Xe(e) {
	let t = Number.parseFloat(e);
	return Number.isFinite(t) && t > 0 ? String(Number((t * .75).toFixed(1))) : "";
}
function Ze(e) {
	try {
		let { node: t } = e.view.domAtPos(e.state.selection.from), n = t instanceof Element ? t : t.parentElement, r = n?.closest("p, h1, h2, h3, h4, h5, h6, pre, blockquote, li, td, th") ?? n;
		if (!r) return null;
		let i = getComputedStyle(r);
		return {
			face: Ye(i.fontFamily),
			points: Xe(i.fontSize)
		};
	} catch {
		return null;
	}
}
function Qe(e, t, n, r) {
	if (!t && !n) return [...e];
	let i = e.filter((e) => e.value !== ""), a = t ? {
		value: "",
		label: t,
		description: "Default"
	} : e[0], o = i.findIndex((e) => e.label === t && e.value !== n), s = o < 0 ? [a, ...i] : i.map((e, t) => t === o ? a : e);
	return n && !i.some((e) => e.value === n) ? [...s, {
		value: n,
		label: r(n)
	}] : s;
}
var U = (e) => /pt$/.test(e) ? String(Number.parseFloat(e)) : /px$/.test(e) ? Xe(e) : e;
function $e(e) {
	return e.isActive("heading", { level: 1 }) ? "heading1" : e.isActive("heading", { level: 2 }) ? "heading2" : e.isActive("heading", { level: 3 }) ? "heading3" : e.isActive("blockquote") ? "blockquote" : e.isActive("codeBlock") ? "codeBlock" : "paragraph";
}
function W(e, t) {
	if (e.isDestroyed) return !1;
	try {
		return typeof e.commands[t] == "function";
	} catch {
		return !1;
	}
}
var G = ({ size: e = 16, children: t }) => /* @__PURE__ */ k("svg", {
	width: e,
	height: e,
	viewBox: "0 0 16 16",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.4",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": "true",
	focusable: "false",
	children: t
}), et = ({ size: e }) => /* @__PURE__ */ A(G, {
	size: e,
	children: [/* @__PURE__ */ k("rect", {
		x: "2",
		y: "2.75",
		width: "12",
		height: "10.5",
		rx: "1.25"
	}), /* @__PURE__ */ k("path", { d: "M2 6.25h12M2 9.75h12M8 6.25v7" })]
}), tt = ({ size: e }) => /* @__PURE__ */ k(G, {
	size: e,
	children: /* @__PURE__ */ k("path", { d: "M2.5 3.5h11M7.5 8h6M2.5 12.5h11M2.5 6l2 2-2 2" })
}), nt = ({ size: e }) => /* @__PURE__ */ k(G, {
	size: e,
	children: /* @__PURE__ */ k("path", { d: "M2.5 3.5h11M7.5 8h6M2.5 12.5h11M4.5 6l-2 2 2 2" })
}), rt = ({ size: e }) => /* @__PURE__ */ k(G, {
	size: e,
	children: /* @__PURE__ */ k("path", { d: "M3.5 3.5h9M8 3.5 6.5 12.5M4.5 12.5h4M10.5 9.5l3 3M13.5 9.5l-3 3" })
});
function it() {
	return w(Pe) ? /* @__PURE__ */ k(d, {
		size: 10,
		"aria-hidden": "true"
	}) : /* @__PURE__ */ k("span", {
		"aria-hidden": !0,
		className: "text-[8px] leading-none",
		children: "▾"
	});
}
function K({ icon: e }) {
	let t = Ie();
	return /* @__PURE__ */ k(e, { size: t });
}
var at = [
	{
		key: "bold",
		label: /* @__PURE__ */ k("span", {
			className: "font-bold",
			children: "B"
		}),
		hint: "Bold  **text**",
		run: (e) => {
			e.chain().focus().toggleBold().run();
		},
		active: (e) => e.isActive("bold")
	},
	{
		key: "italic",
		label: /* @__PURE__ */ k(K, { icon: _ }),
		hint: "Italic  *text*",
		run: (e) => {
			e.chain().focus().toggleItalic().run();
		},
		active: (e) => e.isActive("italic")
	},
	{
		key: "underline",
		label: /* @__PURE__ */ k("span", {
			className: "underline underline-offset-2",
			children: "U"
		}),
		hint: "Underline",
		run: (e) => {
			e.chain().focus().toggleUnderline().run();
		},
		active: (e) => e.isActive("underline")
	},
	{
		key: "strike",
		label: /* @__PURE__ */ k("span", {
			className: "line-through",
			children: "S"
		}),
		hint: "Strikethrough  ~~text~~",
		run: (e) => {
			e.chain().focus().toggleStrike().run();
		},
		active: (e) => e.isActive("strike")
	},
	{
		key: "code",
		label: /* @__PURE__ */ k(K, { icon: g }),
		hint: "Inline code  `text`",
		run: (e) => {
			e.chain().focus().toggleCode().run();
		},
		active: (e) => e.isActive("code")
	}
], ot = [
	{
		key: "bulletList",
		label: /* @__PURE__ */ k(K, { icon: h }),
		hint: "Bulleted list  - item",
		run: (e) => {
			e.chain().focus().toggleBulletList().run();
		},
		active: (e) => e.isActive("bulletList")
	},
	{
		key: "orderedList",
		label: /* @__PURE__ */ k(K, { icon: i }),
		hint: "Numbered list  1. item",
		run: (e) => {
			e.chain().focus().toggleOrderedList().run();
		},
		active: (e) => e.isActive("orderedList")
	},
	{
		key: "taskList",
		label: /* @__PURE__ */ k(K, { icon: p }),
		hint: "Task list  - [ ] item",
		run: (e) => {
			e.chain().focus().toggleTaskList().run();
		},
		active: (e) => e.isActive("taskList")
	}
];
function q(e) {
	return {
		onMouseDown: (t) => {
			t.preventDefault(), e();
		},
		onClick: (t) => {
			t.detail === 0 && e();
		}
	};
}
var J = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
function Y({ btn: t, editor: n, testId: r, active: i }) {
	let a = w(Ne), o = w(Pe);
	return /* @__PURE__ */ k("button", {
		"data-ui-part": "",
		type: "button",
		"data-testid": r,
		title: t.hint,
		"aria-label": t.hint.split("  ")[0],
		"aria-pressed": i,
		...q(() => t.run(n)),
		className: e("inline-flex items-center justify-center font-semibold cursor-pointer border-none", a ? V : o ? H : Fe, i ? o ? "bg-primary-bg text-primary-fg" : "bg-primary text-on-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
		children: t.label
	});
}
var st = [
	"left",
	"center",
	"right",
	"justify"
];
function ct(e) {
	return e === "justify" ? "Justify" : `Align ${e}`;
}
var X = 700;
function Z() {
	let [e, t] = D(!1), n = E(null), r = E(null), i = E(null), a = de(), [o, s] = D(null), [c, l] = D(null), u = E({
		buf: "",
		at: 0
	}), d = C(() => i.current ? Array.from(i.current.querySelectorAll("[role^=\"menuitem\"]")) : [], []), f = C((e) => {
		t(!1), s(null), l(null), e && r.current?.focus();
	}, []), p = C(() => {
		f(!!(document.activeElement && n.current?.contains(document.activeElement)));
	}, [f]);
	T(() => {
		if (!e) return;
		let t = (e) => !!(e && n.current?.contains(e)), r = (e) => {
			t(e.target) || f(!1);
		}, i = (e) => {
			e.key === "Escape" && f(t(document.activeElement));
		}, a = (e) => {
			t(e.target) || f(!1);
		};
		return document.addEventListener("mousedown", r), document.addEventListener("keydown", i), document.addEventListener("focusin", a), () => {
			document.removeEventListener("mousedown", r), document.removeEventListener("keydown", i), document.removeEventListener("focusin", a);
		};
	}, [e, f]), fe(() => {
		if (!e || c === null) return;
		let t = d();
		if (t.length === 0) return;
		let n = t.find((e) => e.getAttribute("aria-checked") === "true"), r = c === "last" ? t[t.length - 1] : n ?? t[0];
		s(r?.id ?? null), l(null);
	}, [
		e,
		c,
		d
	]), T(() => {
		!e || !o || document.getElementById(o)?.focus();
	}, [e, o]);
	let m = C((e) => {
		let t = d();
		if (t.length === 0) return;
		let n = t.findIndex((e) => e.id === o), i = (n) => {
			e.preventDefault();
			let r = t[(n + t.length) % t.length];
			r && s(r.id);
		};
		switch (e.key) {
			case "ArrowDown":
			case "ArrowRight": return i(n < 0 ? 0 : n + 1);
			case "ArrowUp":
			case "ArrowLeft": return i(n < 0 ? t.length - 1 : n - 1);
			case "Home": return i(0);
			case "End": return i(t.length - 1);
			case "Tab":
				r.current?.focus(), f(!1);
				return;
			case "Enter":
			case " ": return;
		}
		if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
		let a = Date.now(), c = (a - u.current.at < X ? u.current.buf : "") + e.key.toLowerCase();
		u.current = {
			buf: c,
			at: a
		};
		let l = (e) => (e.getAttribute("aria-label") || e.textContent || "").trim().toLowerCase(), p = [...t.slice(n + 1), ...t.slice(0, n + 1)].find((e) => l(e).startsWith(c));
		p && (e.preventDefault(), s(p.id));
	}, [
		o,
		d,
		f
	]), h = C((n) => {
		if (e) {
			m(n);
			return;
		}
		if (n.key === "ArrowDown") {
			n.preventDefault(), t(!0), l("first");
			return;
		}
		n.key === "ArrowUp" && (n.preventDefault(), t(!0), l("last"));
	}, [e, m]);
	return {
		open: e,
		close: p,
		wrapRef: n,
		triggerProps: {
			ref: r,
			"aria-haspopup": "menu",
			"aria-expanded": e,
			...e ? { "aria-controls": a } : {},
			onMouseDown: (e) => {
				e.preventDefault(), t((e) => !e), s(null);
			},
			onClick: (e) => {
				e.detail === 0 && t((e) => e ? (s(null), !1) : (l("first"), !0));
			},
			onKeyDown: h
		},
		menuProps: {
			ref: (e) => {
				i.current = e;
			},
			id: a,
			role: "menu",
			tabIndex: -1,
			...o ? { "aria-activedescendant": o } : {},
			onKeyDown: m
		},
		itemProps: (e) => {
			let t = `${a}${e}`;
			return {
				id: t,
				tabIndex: o === t ? 0 : -1
			};
		}
	};
}
var lt = [
	{
		value: "#202124",
		label: "Black"
	},
	{
		value: "#5f6368",
		label: "Grey"
	},
	{
		value: "#c5221f",
		label: "Red"
	},
	{
		value: "#e8710a",
		label: "Orange"
	},
	{
		value: "#188038",
		label: "Green"
	},
	{
		value: "#1967d2",
		label: "Blue"
	},
	{
		value: "#8430ce",
		label: "Purple"
	}
], ut = [
	{
		value: "#fff475",
		label: "Yellow"
	},
	{
		value: "#ccff90",
		label: "Green"
	},
	{
		value: "#a7ffeb",
		label: "Teal"
	},
	{
		value: "#cbf0f8",
		label: "Blue"
	},
	{
		value: "#fdcfe8",
		label: "Pink"
	},
	{
		value: "#e6c9a8",
		label: "Brown"
	}
];
function Q({ editor: t, current: n, swatches: r, setCmd: i, unsetCmd: a, glyph: o, title: s, testId: c }) {
	let { open: l, close: u, wrapRef: f, triggerProps: p, menuProps: m, itemProps: h } = Z(), g = w(Ne), _ = w(Pe), ee = (e) => {
		let n = t.chain().focus();
		e ? n[i](e).run() : n[a]().run(), u();
	};
	return /* @__PURE__ */ A("span", {
		ref: f,
		className: "relative inline-flex",
		children: [/* @__PURE__ */ A("button", {
			"data-ui-part": "",
			type: "button",
			"data-testid": c,
			title: s,
			"aria-label": s,
			...p,
			className: e("inline-flex items-center justify-center gap-1 cursor-pointer border-none leading-none", g ? "h-9 rounded-md px-1.5 text-[16px] font-semibold" : _ ? "h-7 min-w-7 rounded-md px-1 text-sm font-semibold" : "h-7 rounded px-1.5 text-xs", l ? "bg-surface-hover text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
			children: [/* @__PURE__ */ A("span", {
				className: "inline-flex flex-col items-center justify-center gap-px",
				children: [/* @__PURE__ */ k("span", {
					"aria-hidden": !0,
					children: o
				}), /* @__PURE__ */ k("span", {
					"aria-hidden": !0,
					"data-testid": `${c}-current`,
					className: e("rounded-sm border border-border", g ? "h-1 w-[18px]" : "h-[3px] w-3.5"),
					style: { background: n || ((g || _) && i === "setColor" ? "var(--color-text-primary)" : "transparent") }
				})]
			}), g && i === "setColor" && /* @__PURE__ */ k(d, {
				size: 12,
				"aria-hidden": "true"
			})]
		}), l && /* @__PURE__ */ A("span", {
			...m,
			"data-testid": `${c}-menu`,
			"aria-label": s,
			className: "absolute left-0 top-full z-20 mt-1 grid w-[136px] grid-cols-4 gap-1 rounded-md border border-border bg-surface-panel p-1.5 shadow-lg",
			children: [/* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				role: "menuitem",
				...h("none"),
				"data-testid": `${c}-none`,
				title: "None",
				"aria-label": "None",
				...q(() => ee(null)),
				className: e("col-span-4 rounded px-1 py-0.5 text-left text-[11px] text-text-secondary hover:bg-surface-hover cursor-pointer border-none bg-transparent", J),
				children: "None"
			}), r.map((t) => /* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				role: "menuitemradio",
				"aria-checked": t.value === n,
				...h(t.value),
				"data-testid": `${c}-${t.label.toLowerCase()}`,
				title: t.label,
				"aria-label": t.label,
				...q(() => ee(t.value)),
				className: e("h-6 w-6 rounded cursor-pointer border", J, "focus-visible:ring-offset-1", t.value === n ? "border-primary ring-1 ring-primary" : "border-border"),
				style: { background: t.value }
			}, t.value))]
		})]
	});
}
var dt = [
	{
		key: "row-before",
		label: "Insert row above",
		cmd: "addRowBefore"
	},
	{
		key: "row-after",
		label: "Insert row below",
		cmd: "addRowAfter"
	},
	{
		key: "col-before",
		label: "Insert column left",
		cmd: "addColumnBefore"
	},
	{
		key: "col-after",
		label: "Insert column right",
		cmd: "addColumnAfter"
	},
	{
		key: "header-row",
		label: "Toggle header row",
		cmd: "toggleHeaderRow"
	},
	{
		key: "merge",
		label: "Merge or split cells",
		cmd: "mergeOrSplit"
	},
	{
		key: "del-row",
		label: "Delete row",
		cmd: "deleteRow"
	},
	{
		key: "del-col",
		label: "Delete column",
		cmd: "deleteColumn"
	},
	{
		key: "del-table",
		label: "Delete table",
		cmd: "deleteTable"
	}
];
function ft({ editor: t, inTable: n, testId: r }) {
	let i = w(Pe), { open: a, close: o, wrapRef: s, triggerProps: c, menuProps: l, itemProps: u } = Z(), d = (e) => {
		t.chain().focus()[e]?.().run(), o();
	}, f = () => {
		t.chain().focus().insertTable({
			rows: 3,
			cols: 3,
			withHeaderRow: !0
		}).run(), o();
	};
	return /* @__PURE__ */ A("span", {
		ref: s,
		className: "relative inline-flex",
		children: [/* @__PURE__ */ A("button", {
			"data-ui-part": "",
			type: "button",
			"data-testid": r,
			title: n ? "Table" : "Insert table",
			"aria-label": n ? "Table options" : "Insert a table",
			...c,
			className: e("inline-flex items-center gap-0.5 h-7 px-1.5 rounded text-xs cursor-pointer border-none", a ? "bg-surface-hover text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
			children: [i ? /* @__PURE__ */ k(K, { icon: et }) : /* @__PURE__ */ k("span", {
				"aria-hidden": !0,
				children: "▦"
			}), /* @__PURE__ */ k(it, {})]
		}), a && /* @__PURE__ */ A("span", {
			...l,
			"data-testid": `${r}-menu`,
			"aria-label": "Table",
			className: "absolute left-0 top-full z-20 mt-1 flex min-w-[180px] flex-col rounded-md border border-border bg-surface-panel p-1 shadow-lg",
			children: [/* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				role: "menuitem",
				...u("insert"),
				"data-testid": `${r}-insert`,
				...q(f),
				className: e("cursor-pointer rounded border-none bg-transparent px-2 py-1 text-left text-xs text-text-secondary hover:bg-surface-hover", J),
				children: "Insert table"
			}), n && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k("span", {
				"aria-hidden": !0,
				className: "my-1 h-px bg-border"
			}), dt.map((t) => /* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				role: "menuitem",
				...u(t.key),
				"data-testid": `${r}-${t.key}`,
				...q(() => d(t.cmd)),
				className: e("cursor-pointer rounded border-none bg-transparent px-2 py-1 text-left text-xs text-text-secondary hover:bg-surface-hover", J),
				children: t.label
			}, t.key))] })]
		})]
	});
}
function pt({ editor: t, btn: n, active: r, styles: i, current: a, label: o, icon: s, testId: c }) {
	let { open: l, close: u, wrapRef: f, triggerProps: p, menuProps: m, itemProps: h } = Z(), g = w(Ne), _ = w(Pe), ee = (e) => {
		t.chain().focus().setListStyle(e).run(), u();
	};
	return /* @__PURE__ */ A("span", {
		ref: f,
		className: "relative inline-flex items-center",
		children: [
			n && /* @__PURE__ */ k(Y, {
				btn: n,
				editor: t,
				active: r,
				testId: c
			}),
			/* @__PURE__ */ A("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": n ? `${c}-styles` : c,
				title: o,
				"aria-label": o,
				...p,
				className: e("inline-flex items-center justify-center gap-0.5 cursor-pointer border-none", g ? "h-9 rounded-md" : "h-7 rounded", n ? _ ? "w-3.5 px-0" : "w-4 px-0" : g ? "px-2" : "px-1.5", l ? "bg-surface-hover text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover", !n && !l && r && "text-text-primary"),
				children: [s, /* @__PURE__ */ k(d, {
					size: n ? 10 : 12,
					"aria-hidden": "true"
				})]
			}),
			l && /* @__PURE__ */ k("span", {
				...m,
				"data-testid": `${n ? `${c}-styles` : c}-menu`,
				"aria-label": o,
				className: "absolute left-0 top-full z-20 mt-1 flex min-w-[180px] flex-col rounded-md border border-border bg-surface-panel p-1 shadow-lg",
				children: i.map((t) => /* @__PURE__ */ k("button", {
					"data-ui-part": "",
					type: "button",
					role: "menuitemradio",
					"aria-checked": t === a,
					...h(t),
					"data-testid": `${c}-style-${t}`,
					...q(() => ee(t)),
					className: e("whitespace-pre rounded px-2 py-1.5 text-left text-[13px] cursor-pointer border-none", J, t === a ? "bg-surface-hover font-semibold text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
					children: ae[t]
				}, t))
			})
		]
	});
}
function mt({ control: e, testId: t }) {
	let { zoom: n, fitActive: r, steps: i, onZoomChange: a, onFitWidth: o } = e, s = [
		...o ? [{
			value: "fit",
			label: "Fit width"
		}] : [],
		...i.map((e) => ({
			value: String(e),
			label: `${Math.round(e * 100)}%`
		})),
		...!r && !i.includes(n) ? [{
			value: String(n),
			label: `${Math.round(n * 100)}%`
		}] : []
	];
	return /* @__PURE__ */ A("span", {
		className: "flex w-full items-center justify-between gap-3 px-1.5 py-1 text-[13px] text-text-secondary",
		"data-testid": `${t}-zoom-row`,
		children: [/* @__PURE__ */ k("span", { children: "Zoom" }), /* @__PURE__ */ k(v, {
			size: "sm",
			"aria-label": "Zoom",
			"data-testid": `${t}-zoom`,
			value: r && o ? "fit" : String(n),
			options: s,
			onChange: (e) => {
				e.target.value === "fit" ? o?.() : a(Number(e.target.value));
			},
			className: "w-[110px]"
		})]
	});
}
function ht({ editor: t, current: n, testId: r }) {
	let { open: i, close: a, wrapRef: o, triggerProps: s, menuProps: c, itemProps: l } = Z(), u = (e) => {
		t.chain().focus().setTextAlign(e).run(), a();
	};
	return /* @__PURE__ */ A("span", {
		ref: o,
		className: "relative inline-flex",
		children: [/* @__PURE__ */ A("button", {
			"data-ui-part": "",
			type: "button",
			"data-testid": r,
			title: ct(n),
			"aria-label": "Text alignment",
			...s,
			className: e("inline-flex items-center gap-0.5 h-7 px-1.5 rounded text-xs cursor-pointer border-none", i ? "bg-surface-hover text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
			children: [/* @__PURE__ */ k(vt, { align: n }), /* @__PURE__ */ k(it, {})]
		}), i && /* @__PURE__ */ k("span", {
			...c,
			"data-testid": `${r}-menu`,
			"aria-label": "Text alignment",
			className: "absolute left-0 top-full z-20 mt-1 inline-flex gap-0.5 rounded-md border border-border bg-surface-panel p-1 shadow-lg",
			children: st.map((t) => /* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				role: "menuitemradio",
				"aria-checked": t === n,
				...l(t),
				"data-testid": `${r}-${t}`,
				title: ct(t),
				"aria-label": ct(t),
				...q(() => u(t)),
				className: e("inline-flex h-7 w-7 items-center justify-center rounded cursor-pointer border-none", J, t === n ? "bg-primary text-on-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
				children: /* @__PURE__ */ k(vt, { align: t })
			}, t))
		})]
	});
}
function gt({ editor: t, current: n, testId: r }) {
	let { open: i, close: a, wrapRef: o, triggerProps: s, menuProps: c, itemProps: l } = Z(), u = (e) => {
		t.chain().focus().setLineSpacing(e).run(), a();
	};
	return /* @__PURE__ */ A("span", {
		ref: o,
		className: "relative inline-flex",
		children: [/* @__PURE__ */ A("button", {
			"data-ui-part": "",
			type: "button",
			"data-testid": r,
			title: `Line spacing: ${S[n]}`,
			"aria-label": "Line spacing",
			...s,
			className: e("inline-flex items-center gap-0.5 h-7 px-1.5 rounded text-xs cursor-pointer border-none", i ? "bg-surface-hover text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
			children: [/* @__PURE__ */ k(_t, {}), /* @__PURE__ */ k(it, {})]
		}), i && /* @__PURE__ */ k("span", {
			...c,
			"data-testid": `${r}-menu`,
			"aria-label": "Line spacing",
			className: "absolute left-0 top-full z-20 mt-1 flex min-w-[110px] flex-col rounded-md border border-border bg-surface-panel p-1 shadow-lg",
			children: le.map((t) => /* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				role: "menuitemradio",
				"aria-checked": t === n,
				...l(t),
				"data-testid": `${r}-${t.replace(".", "-")}`,
				title: S[t],
				"aria-label": S[t],
				...q(() => u(t)),
				className: e("cursor-pointer rounded border-none px-2 py-1 text-left text-xs", J, t === n ? "bg-primary text-on-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover"),
				children: S[t]
			}, t))
		})]
	});
}
function _t() {
	return /* @__PURE__ */ A("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		"aria-hidden": "true",
		focusable: "false",
		children: [
			[
				2.5,
				7,
				11.5
			].map((e) => /* @__PURE__ */ k("rect", {
				x: "5.5",
				y: e,
				width: "8",
				height: "1.4",
				rx: "0.7",
				fill: "currentColor"
			}, e)),
			/* @__PURE__ */ k("rect", {
				x: "2.2",
				y: "2.5",
				width: "1.2",
				height: "10.4",
				rx: "0.6",
				fill: "currentColor"
			}),
			/* @__PURE__ */ k("path", {
				d: "M2.8 1.4 L4.6 4 L1 4 Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ k("path", {
				d: "M2.8 14 L4.6 11.4 L1 11.4 Z",
				fill: "currentColor"
			})
		]
	});
}
function vt({ align: e }) {
	let t = e === "justify" ? 12 : 7, n = e === "right" ? 6 : e === "center" ? 3.5 : 1;
	return /* @__PURE__ */ k("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 14 14",
		"aria-hidden": "true",
		focusable: "false",
		children: [
			2,
			5,
			8,
			11
		].map((e, r) => {
			let i = r % 2 == 1;
			return /* @__PURE__ */ k("rect", {
				x: i ? n : 1,
				y: e,
				width: i ? t : 12,
				height: "1.4",
				rx: "0.7",
				fill: "currentColor"
			}, e);
		})
	});
}
function $() {
	let t = w(Ne), n = w(Pe);
	return /* @__PURE__ */ k("span", {
		"aria-hidden": !0,
		"data-divider": "true",
		className: e("w-px shrink-0 self-center", n ? "bg-border" : "bg-border-emphasis", t ? "mx-2 h-6" : n ? "mx-1 h-4" : "mx-1.5 h-5")
	});
}
function yt(e, t) {
	return t === 0 ? "Comments" : e === 0 ? "Suggestions" : "Markup";
}
function bt({ comments: t, suggestions: n, visible: r, onToggle: i, testId: a }) {
	let o = yt(t, n), s = t + n, c = `${r ? "Hide" : "Show"} ${o.toLowerCase()} (${s})`;
	return /* @__PURE__ */ A("button", {
		"data-ui-part": "",
		type: "button",
		"data-testid": a,
		title: c,
		"aria-label": c,
		"aria-pressed": r,
		onClick: i,
		className: e("inline-flex items-center gap-1.5 h-7 px-2 rounded border text-xs font-semibold cursor-pointer", r ? "bg-primary text-on-primary border-primary" : "bg-primary-bg text-primary-fg border-primary-border hover:bg-surface-hover"),
		children: [
			/* @__PURE__ */ k("span", { children: o }),
			/* @__PURE__ */ k("span", {
				className: e("rounded-full px-1.5 leading-4 tabular-nums", r ? "bg-on-primary/25 text-on-primary" : "bg-primary text-on-primary"),
				children: s
			}),
			!r && /* @__PURE__ */ k("span", {
				className: "text-[10px] font-normal uppercase tracking-wide",
				children: "hidden"
			})
		]
	});
}
function xt() {
	let [e, t] = D(!1), n = E(null), r = E(null), i = de(), a = C((e) => {
		t(!1), e && r.current?.focus();
	}, []);
	return T(() => {
		if (!e) return;
		let t = (e) => !!(e && n.current?.contains(e)), r = (e) => {
			t(e.target) || a(!1);
		}, i = (e) => {
			e.key === "Escape" && a(t(document.activeElement));
		}, o = (e) => {
			t(e.target) || a(!1);
		};
		return document.addEventListener("mousedown", r), document.addEventListener("keydown", i), document.addEventListener("focusin", o), () => {
			document.removeEventListener("mousedown", r), document.removeEventListener("keydown", i), document.removeEventListener("focusin", o);
		};
	}, [e, a]), {
		open: e,
		close: () => a(!1),
		wrapRef: n,
		triggerProps: {
			ref: r,
			"aria-expanded": e,
			...e ? { "aria-controls": i } : {},
			onMouseDown: (e) => {
				e.preventDefault(), t((e) => !e);
			},
			onClick: (e) => {
				e.detail === 0 && t((e) => !e);
			}
		},
		panelProps: {
			id: i,
			role: "group"
		}
	};
}
var St = "inline-flex h-7 items-center gap-1 rounded px-1.5 text-xs font-semibold cursor-pointer border-none", Ct = (e) => e ? "bg-surface-hover text-text-primary" : "bg-transparent text-text-secondary hover:bg-surface-hover", wt = "absolute top-full z-20 mt-1 rounded-md border border-border bg-surface-panel shadow-lg";
function Tt({ editor: t, actions: n, commentCount: r = 0, suggestionCount: i = 0, gutterVisible: d = !0, onToggleGutter: p, onInsertImage: h, density: g = "full", size: _ = "auto", extras: ee = "inline", zoomControl: te, "data-testid": y = "document-toolbar" }) {
	let b = g === "slim", S = ge({
		editor: t,
		selector: ({ editor: e }) => {
			if (!e) return null;
			let t = {};
			for (let n of [...at, ...ot]) t[n.key] = n.active(e);
			t.link = e.isActive("link"), t.highlight = e.isActive("highlight"), t.table = e.isActive("table"), t.inListItem = e.isActive("listItem") || e.isActive("taskItem"), t.inTaskItem = e.isActive("taskItem");
			for (let n of st) t[`align-${n}`] = e.isActive({ textAlign: n });
			let n = e.getAttributes("paragraph").lineSpacing, r = e.getAttributes("textStyle"), i = b ? Ze(e) : null, a = e.isActive("bulletList") ? "bulletList" : e.isActive("orderedList") ? "orderedList" : null;
			return {
				listStyle: a ? ie(e.getAttributes(a).listStyle) : null,
				block: $e(e),
				flags: t,
				fontFamily: r.fontFamily ?? "",
				fontSize: r.fontSize ?? "",
				ownFace: i?.face ?? "",
				ownPoints: i?.points ?? "",
				color: r.color ?? "",
				backgroundColor: r.backgroundColor ?? "",
				lineSpacing: le.includes(n ?? "") ? n : "1"
			};
		}
	}), ae = E(null), [ce, ue] = D(!1), w = r + i, T = C((e) => {
		if (!t || t.isDestroyed) return;
		let n = t.chain().focus();
		switch (e) {
			case "heading1":
				n.setNode("heading", { level: 1 }).run();
				break;
			case "heading2":
				n.setNode("heading", { level: 2 }).run();
				break;
			case "heading3":
				n.setNode("heading", { level: 3 }).run();
				break;
			case "blockquote":
				n.toggleBlockquote().run();
				break;
			case "codeBlock":
				n.setNode("codeBlock").run();
				break;
			default: n.setParagraph().run();
		}
	}, [t]), { ref: de, ...pe } = ne(), me = E(null), { ref: he, width: j } = re(C((e) => {
		me.current = e, de.current = e;
	}, [de])), _e = xt(), ve = xt(), ye = _ === "auto" ? B(j) : _, M = _ === "auto" && g !== "compact", N = ee === "overflow" && g === "full", P = N || b, F = b ? He : N ? Ve : ze, be = N ? Be : null, [xe, Se] = D(0), Ce = E([]), we = E(null);
	if (fe(() => {
		if (!M) return;
		let e = me.current, t = we.current;
		if (!e || !t) return;
		let n = e.clientWidth;
		if (!(n > 0)) return;
		let r = e.scrollWidth - t.getBoundingClientRect().width;
		if (Ce.current[xe] = r, r > n + 1 && xe < F.length) {
			Se(xe + 1);
			return;
		}
		if (xe > 0) {
			let e = Ce.current[xe - 1];
			(e == null || e <= n + 1) && Se(xe - 1);
		}
	}), !t || t.isDestroyed) return null;
	let I = g === "full", Te = I || b, Ee = Te ? M ? new Set(Re.filter((e) => !F.slice(0, xe).includes(e) && !be?.has(e))) : be ? new Set([...Ue[ye]].filter((e) => !be.has(e))) : Ue[ye] : /* @__PURE__ */ new Set(["marksExtra", "listsExtra"]), L = (e) => Ee.has(e), R = (e) => Te && !Ee.has(e), z = (e) => /* @__PURE__ */ k(Y, {
		btn: e,
		editor: t,
		active: S?.flags[e.key] ?? !1,
		testId: `${y}-${e.key}`
	}, e.key), De = at.filter((e) => !We.has(e.key)), Oe = at.filter((e) => We.has(e.key)), ke = ot.filter((e) => !Ge.has(e.key)), je = ot.filter((e) => Ge.has(e.key)), V = (n) => {
		let r = b && !n, i = {
			size: I ? "md" : "sm",
			variant: r ? "ghost" : "default"
		}, a = "justify-between font-normal text-text-secondary";
		return /* @__PURE__ */ A(O, { children: [
			/* @__PURE__ */ k(v, {
				...i,
				"data-testid": `${y}-block`,
				"aria-label": "Text style",
				value: S?.block ?? "paragraph",
				options: Je,
				onChange: (e) => T(e.target.value),
				className: n ? "w-full" : r ? e(a, "w-[112px]") : Te ? "w-[140px] text-sm" : "w-[140px]"
			}),
			W(t, "setFontFamily") && /* @__PURE__ */ A(O, { children: [!n && !N && !b && /* @__PURE__ */ k($, {}), /* @__PURE__ */ k(v, {
				...i,
				"data-testid": `${y}-font-family`,
				"aria-label": "Font",
				value: S?.fontFamily ?? "",
				options: b ? Qe(Ke, S?.ownFace ?? "", S?.fontFamily ?? "", Ye) : Ke,
				onChange: (e) => {
					let n = t.chain().focus();
					e.target.value ? n.setFontFamily(e.target.value).run() : n.unsetFontFamily().run();
				},
				className: n ? "w-full" : r ? e(a, "w-[120px]") : N ? "ml-2 w-[128px] text-sm" : "w-[130px]"
			})] }),
			W(t, "setFontSize") && /* @__PURE__ */ k(v, {
				...i,
				"data-testid": `${y}-font-size`,
				"aria-label": "Font size",
				value: S?.fontSize ?? "",
				options: b ? Qe(qe, S?.ownPoints ?? "", S?.fontSize ?? "", U) : qe,
				onChange: (e) => {
					let n = t.chain().focus();
					e.target.value ? n.setFontSize(e.target.value).run() : n.unsetFontSize().run();
				},
				className: n ? "w-full" : r ? e(a, "w-[52px] tabular-nums") : N ? "ml-2 w-[76px] text-sm" : "w-[72px]"
			})
		] });
	}, Fe = W(t, "sinkListItem") && (S?.flags.inListItem ?? !1) ? /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k(Y, {
		btn: {
			key: "outdent",
			label: b ? /* @__PURE__ */ k(K, { icon: nt }) : "⇤",
			hint: "Outdent  Shift-Tab",
			run: (e) => {
				let t = S?.flags.inTaskItem ? "taskItem" : "listItem";
				e.chain().focus().liftListItem(t).run();
			},
			active: () => !1
		},
		editor: t,
		active: !1,
		testId: `${y}-outdent`
	}), /* @__PURE__ */ k(Y, {
		btn: {
			key: "indent",
			label: b ? /* @__PURE__ */ k(K, { icon: tt }) : "⇥",
			hint: "Indent  Tab",
			run: (e) => {
				let t = S?.flags.inTaskItem ? "taskItem" : "listItem";
				e.chain().focus().sinkListItem(t).run();
			},
			active: () => !1
		},
		editor: t,
		active: !1,
		testId: `${y}-indent`
	})] }) : null, H = W(t, "setColor") || W(t, "setBackgroundColor") || W(t, "toggleHighlight") ? /* @__PURE__ */ A(O, { children: [
		W(t, "setColor") && /* @__PURE__ */ k(Q, {
			editor: t,
			current: S?.color ?? "",
			swatches: lt,
			setCmd: "setColor",
			unsetCmd: "unsetColor",
			glyph: "A",
			title: "Text colour",
			testId: `${y}-color`
		}),
		N && W(t, "setColor") && (W(t, "setBackgroundColor") || W(t, "toggleHighlight")) && /* @__PURE__ */ k($, {}),
		W(t, "setBackgroundColor") && /* @__PURE__ */ k(Q, {
			editor: t,
			current: S?.backgroundColor ?? "",
			swatches: ut,
			setCmd: "setBackgroundColor",
			unsetCmd: "unsetBackgroundColor",
			glyph: Te ? /* @__PURE__ */ k(a, { size: I ? 18 : 15 }) : "✎",
			title: "Highlight colour",
			testId: `${y}-highlight-color`
		}),
		W(t, "toggleHighlight") && !(P && W(t, "setBackgroundColor")) && /* @__PURE__ */ k(Y, {
			btn: {
				key: "highlight",
				label: /* @__PURE__ */ k(K, { icon: a }),
				hint: "Highlight",
				run: (e) => {
					e.chain().focus().toggleHighlight().run();
				},
				active: (e) => e.isActive("highlight")
			},
			editor: t,
			active: S?.flags.highlight ?? !1,
			testId: `${y}-highlight`
		})
	] }) : null, Ie = W(t, "setTextAlign") || W(t, "setLineSpacing") ? /* @__PURE__ */ A(O, { children: [W(t, "setTextAlign") && /* @__PURE__ */ k(ht, {
		editor: t,
		current: st.find((e) => S?.flags[`align-${e}`]) ?? "left",
		testId: `${y}-align`
	}), W(t, "setLineSpacing") && /* @__PURE__ */ k(gt, {
		editor: t,
		current: S?.lineSpacing ?? "1",
		testId: `${y}-line-spacing`
	})] }) : null, Le = /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k(Y, {
		btn: {
			key: "hr",
			label: b ? /* @__PURE__ */ k(K, { icon: l }) : "—",
			hint: "Divider  ---",
			run: (e) => {
				e.chain().focus().setHorizontalRule().run();
			},
			active: () => !1
		},
		editor: t,
		active: !1,
		testId: `${y}-hr`
	}), W(t, "insertTable") && /* @__PURE__ */ k(ft, {
		editor: t,
		inTable: S?.flags.table ?? !1,
		testId: `${y}-table`
	})] }), Xe = h && W(t, "setImage") ? /* @__PURE__ */ k(Y, {
		btn: {
			key: "image",
			label: /* @__PURE__ */ k(K, { icon: s }),
			hint: "Insert image",
			run: () => {
				h();
			},
			active: () => !1
		},
		editor: t,
		active: !1,
		testId: `${y}-image`
	}) : null, G = W(t, "unsetAllMarks") ? /* @__PURE__ */ k(Y, {
		btn: {
			key: "clear-formatting",
			label: b ? /* @__PURE__ */ k(K, { icon: rt }) : "⌫",
			hint: "Clear formatting",
			run: (e) => {
				e.chain().focus().unsetAllMarks().clearNodes().run();
			},
			active: () => !1
		},
		editor: t,
		active: !1,
		testId: `${y}-clear-formatting`
	}) : null, et = /* @__PURE__ */ k("span", {
		ref: ae,
		className: "inline-flex",
		children: /* @__PURE__ */ k(Y, {
			btn: {
				key: "link",
				label: /* @__PURE__ */ k(K, { icon: o }),
				hint: "Link  [text](url)",
				run: (e) => {
					if (e.isActive("link")) {
						e.chain().focus().unsetLink().run();
						return;
					}
					ue(!0);
				},
				active: (e) => e.isActive("link")
			},
			editor: t,
			active: S?.flags.link ?? !1,
			testId: `${y}-link`
		})
	}), q = W(t, "setListStyle"), J = (e) => S?.flags[e] ?? !1, ct = /* @__PURE__ */ A(O, { children: [
		ke.map((e) => q ? /* @__PURE__ */ k(pt, {
			editor: t,
			btn: e,
			active: J(e.key),
			styles: e.key === "bulletList" ? oe : se,
			current: S?.listStyle ?? null,
			label: e.key === "bulletList" ? "Bullet style" : "Numbering style",
			testId: `${y}-${e.key}`
		}, e.key) : z(e)),
		L("listsExtra") && q && /* @__PURE__ */ k(pt, {
			editor: t,
			active: J("bulletList") || J("orderedList"),
			styles: x,
			current: S?.listStyle ?? null,
			label: "List style",
			icon: /* @__PURE__ */ k(K, { icon: c }),
			testId: `${y}-list-style`
		}),
		L("listsExtra") && je.map(z)
	] }), X = [];
	R("marksExtra") && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: Oe.map(z)
	}, "marksExtra")), R("listsExtra") && X.push(/* @__PURE__ */ A("span", {
		className: "inline-flex gap-0.5",
		children: [P && q && /* @__PURE__ */ k(pt, {
			editor: t,
			active: J("bulletList") || J("orderedList"),
			styles: x,
			current: S?.listStyle ?? null,
			label: "List style",
			icon: /* @__PURE__ */ k(K, { icon: c }),
			testId: `${y}-list-style`
		}), je.map(z)]
	}, "listsExtra")), R("indent") && Fe && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: Fe
	}, "indent")), R("colour") && H && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: H
	}, "colour")), R("shape") && Ie && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: Ie
	}, "shape")), R("insert") && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: Le
	}, "insert")), R("image") && Xe && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: Xe
	}, "image")), P && W(t, "setBackgroundColor") && W(t, "toggleHighlight") && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: /* @__PURE__ */ k(Y, {
			btn: {
				key: "highlight",
				label: /* @__PURE__ */ k(K, { icon: a }),
				hint: "Highlight",
				run: (e) => {
					e.chain().focus().toggleHighlight().run();
				},
				active: (e) => e.isActive("highlight")
			},
			editor: t,
			active: S?.flags.highlight ?? !1,
			testId: `${y}-highlight`
		})
	}, "highlight")), R("clear") && G && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex gap-0.5",
		children: G
	}, "clear"));
	let Z = P && !!p && w > 0;
	Z && X.push(/* @__PURE__ */ k("span", {
		className: "inline-flex",
		children: /* @__PURE__ */ k(bt, {
			comments: r,
			suggestions: i,
			visible: d,
			onToggle: p,
			testId: `${y}-gutter-toggle`
		})
	}, "gutter")), te && X.push(/* @__PURE__ */ k(mt, {
		control: te,
		testId: y
	}, "zoom"));
	let dt = Je.find((e) => e.value === (S?.block ?? "paragraph"))?.label ?? "Normal text";
	return /* @__PURE__ */ k(Ne.Provider, {
		value: I,
		children: /* @__PURE__ */ k(Pe.Provider, {
			value: b,
			children: /* @__PURE__ */ A("div", {
				...pe,
				ref: he,
				"data-testid": y,
				role: "toolbar",
				"aria-label": "Document formatting",
				"data-density": g,
				"data-size": ye,
				className: e("flex min-w-0 flex-nowrap items-center gap-0.5 [&>*]:shrink-0", b ? "h-10 border-b border-border px-3" : N ? "px-3 py-2" : "px-2 py-1.5"),
				children: [
					/* @__PURE__ */ k(Y, {
						btn: {
							key: "undo",
							label: /* @__PURE__ */ k(K, { icon: f }),
							hint: "Undo",
							run: (e) => {
								e.chain().focus().undo().run();
							},
							active: () => !1
						},
						editor: t,
						active: !1,
						testId: `${y}-undo`
					}),
					/* @__PURE__ */ k(Y, {
						btn: {
							key: "redo",
							label: /* @__PURE__ */ k(K, { icon: m }),
							hint: "Redo",
							run: (e) => {
								e.chain().focus().redo().run();
							},
							active: () => !1
						},
						editor: t,
						active: !1,
						testId: `${y}-redo`
					}),
					Te && L("selects") && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), V(!1)] }),
					Te && !L("selects") && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), /* @__PURE__ */ A("span", {
						ref: ve.wrapRef,
						className: "relative inline-flex",
						children: [/* @__PURE__ */ A("button", {
							"data-ui-part": "",
							type: "button",
							"data-testid": `${y}-style`,
							title: `Text style: ${dt}`,
							"aria-label": "Text style",
							...ve.triggerProps,
							className: e(St, I ? "h-9 px-2.5 text-sm" : "px-2", Ct(ve.open)),
							children: ["Style", /* @__PURE__ */ k(it, {})]
						}), ve.open && /* @__PURE__ */ k("span", {
							...ve.panelProps,
							"aria-label": "Text style",
							"data-testid": `${y}-style-panel`,
							className: e(wt, "left-0 flex w-56 flex-col gap-1.5 p-2"),
							children: V(!0)
						})]
					})] }),
					N ? /* @__PURE__ */ A(O, { children: [
						/* @__PURE__ */ k($, {}),
						De.map(z),
						L("marksExtra") && Oe.map(z),
						/* @__PURE__ */ k($, {}),
						et,
						L("image") && Xe,
						/* @__PURE__ */ k($, {}),
						ct,
						L("colour") && H && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), H] })
					] }) : /* @__PURE__ */ A(O, { children: [
						/* @__PURE__ */ k($, {}),
						De.map(z),
						L("marksExtra") && Oe.map(z),
						/* @__PURE__ */ k($, {}),
						b ? ct : /* @__PURE__ */ A(O, { children: [ke.map(z), L("listsExtra") && je.map(z)] }),
						!b && L("indent") && Fe,
						L("colour") && H && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), H] }),
						L("shape") && Ie && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), Ie] }),
						/* @__PURE__ */ k($, {}),
						et,
						L("image") && Xe,
						L("insert") && Le,
						L("clear") && G && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), G] }),
						b && L("indent") && Fe && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), Fe] })
					] }),
					X.length > 0 && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k($, {}), /* @__PURE__ */ A("span", {
						ref: _e.wrapRef,
						className: "relative inline-flex",
						children: [/* @__PURE__ */ k("button", {
							"data-ui-part": "",
							type: "button",
							"data-testid": `${y}-more`,
							title: "More formatting",
							"aria-label": "More formatting",
							..._e.triggerProps,
							className: e(St, I ? "h-9 min-w-9 rounded-md justify-center" : "min-w-7 justify-center", Ct(_e.open)),
							children: Te ? /* @__PURE__ */ k(u, { size: I ? 18 : 16 }) : "⋯"
						}), _e.open && /* @__PURE__ */ k("span", {
							..._e.panelProps,
							"aria-label": "More formatting",
							"data-testid": `${y}-more-panel`,
							className: e(wt, "right-0 flex flex-wrap items-center", b ? "w-max max-w-[min(20rem,85vw)] gap-x-3 gap-y-1 p-1.5" : "max-w-[22rem] gap-0.5 p-1"),
							children: X.map((e, t) => t === 0 || b ? e : [e.key === "zoom" ? /* @__PURE__ */ k("span", {
								"aria-hidden": !0,
								className: "my-1 h-px w-full bg-border"
							}, `d${t}`) : /* @__PURE__ */ k($, {}, `d${t}`), e])
						})]
					})] }),
					/* @__PURE__ */ k("span", {
						ref: we,
						"aria-hidden": !0,
						"data-testid": `${y}-spacer`,
						className: "min-w-0 flex-1"
					}),
					p && w > 0 && !Z || n ? /* @__PURE__ */ A("span", {
						className: "flex shrink-0 items-center gap-1",
						children: [p && w > 0 && !Z && /* @__PURE__ */ k(bt, {
							comments: r,
							suggestions: i,
							visible: d,
							onToggle: p,
							testId: `${y}-gutter-toggle`
						}), /* @__PURE__ */ k(Me.Provider, {
							value: ye,
							children: n
						})]
					}) : null,
					/* @__PURE__ */ k(Ae, {
						trigger: ae,
						open: ce,
						onClose: () => ue(!1),
						initialHref: t.getAttributes("link")?.href ?? "",
						onSubmit: (e) => {
							t.chain().focus().setLink({ href: e }).run();
						},
						...t.isActive("link") ? { onRemove: () => {
							t.chain().focus().unsetLink().run();
						} } : {},
						"data-testid": `${y}-link-popover`
					})
				]
			})
		})
	});
}
//#endregion
//#region src/components/doc-editor/DocumentGutter.tsx
function Et(e, t, n) {
	let r = typeof t == "function" ? t : () => t, i = [...e].sort((e, t) => e.top - t.top), a = /* @__PURE__ */ new Map(), o = -Infinity;
	for (let e of i) {
		let t = Math.max(e.top, o);
		a.set(e.id, t), o = t + r(e.id) + n;
	}
	return a;
}
function Dt({ items: t, lead: n, gap: r = 12, estimatedHeight: i = 120, onFocusItem: a, onHoverItem: o, emptyLabel: s = "No comments yet", "data-testid": c = "document-gutter" }) {
	let [l, u] = D({}), d = E(/* @__PURE__ */ new Map());
	fe(() => {
		let e = () => {
			u((e) => {
				let t = !1, n = { ...e };
				for (let [r, i] of d.current) {
					let a = i.offsetHeight;
					a > 0 && Math.abs((e[r] ?? 0) - a) > 1 && (n[r] = a, t = !0);
				}
				return t ? n : e;
			});
		};
		if (e(), typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(e);
		for (let [, e] of d.current) t.observe(e);
		return () => t.disconnect();
	}, [t]);
	let f = t.find((e) => e.active)?.id ?? null;
	T(() => {
		if (!f) return;
		let e = d.current.get(f);
		e && typeof e.scrollIntoView == "function" && e.scrollIntoView({
			block: "nearest",
			behavior: "smooth"
		});
	}, [f]);
	let p = pe(() => Et(t, (e) => l[e] ?? i, r), [
		t,
		l,
		i,
		r
	]), m = pe(() => {
		let e = 0;
		for (let [t, n] of p) e = Math.max(e, n + (l[t] ?? i));
		return e;
	}, [
		p,
		l,
		i
	]);
	return t.length === 0 ? n ? /* @__PURE__ */ k("div", {
		"data-testid": c,
		className: "w-[280px] shrink-0",
		children: /* @__PURE__ */ k("div", {
			"data-testid": `${c}-lead`,
			children: n
		})
	}) : /* @__PURE__ */ k("div", {
		"data-testid": `${c}-empty`,
		className: "px-3 py-4 text-xs text-text-tertiary",
		children: s
	}) : /* @__PURE__ */ A("div", {
		"data-testid": c,
		className: "w-[280px] shrink-0",
		children: [n && /* @__PURE__ */ k("div", {
			"data-testid": `${c}-lead`,
			className: "mb-3",
			children: n
		}), /* @__PURE__ */ k("div", {
			"data-testid": `${c}-cards`,
			className: "relative",
			style: { height: m },
			children: t.map((t) => /* @__PURE__ */ k("div", {
				"data-testid": `${c}-item-${t.id}`,
				"data-active": String(!!t.active),
				ref: (e) => {
					e ? d.current.set(t.id, e) : d.current.delete(t.id);
				},
				className: "absolute left-0 right-0",
				style: { top: p.get(t.id) ?? t.top },
				children: /* @__PURE__ */ k("div", {
					role: a ? "button" : void 0,
					tabIndex: a ? 0 : void 0,
					onClick: a ? () => a(t.id) : void 0,
					onMouseEnter: o ? () => o(t.id) : void 0,
					onMouseLeave: o ? () => o(null) : void 0,
					onKeyDown: a ? (e) => {
						(e.key === "Enter" || e.key === " ") && (e.preventDefault(), a(t.id));
					} : void 0,
					className: e("rounded-lg border bg-surface p-2 text-left transition-shadow", t.active ? "border-primary shadow-md" : "border-border shadow-sm hover:shadow-md", a && "cursor-pointer"),
					children: t.content
				})
			}, t.id))
		})]
	});
}
//#endregion
//#region src/components/doc-editor/findMatches.ts
function Ot(e, t, n = {}) {
	let r = n.caseSensitive ? t : t.toLowerCase();
	if (!e || r.trim().length === 0) return [];
	let i = [];
	return e.descendants((e, t) => {
		if (!e.isText || !e.text) return;
		let a = n.caseSensitive ? e.text : e.text.toLowerCase(), o = a.indexOf(r);
		for (; o !== -1;) i.push({
			from: t + o,
			to: t + o + r.length
		}), o = a.indexOf(r, o + r.length);
	}), i;
}
function kt(e, t, n = 1) {
	if (e.length === 0) return -1;
	if (n === 1) {
		let n = e.findIndex((e) => e.from >= t);
		return n === -1 ? 0 : n;
	}
	for (let n = e.length - 1; n >= 0; n--) if (e[n].from < t) return n;
	return e.length - 1;
}
//#endregion
//#region src/components/doc-editor/DocumentFindBar.tsx
function At({ editor: t, onClose: n, canReplace: r = !0, focusNonce: i = 0, className: a, "data-testid": o = "find-bar" }) {
	let [s, c] = D(""), [l, u] = D(""), [d, f] = D(0), p = E(null);
	T(() => {
		let e = p.current;
		e && (e.focus(), e.select());
	}, [i]);
	let m = pe(() => Ot(t?.state.doc, s), [
		t,
		s,
		t?.state.doc
	]), h = C((e) => {
		if (!t || m.length === 0) return;
		let n = (e % m.length + m.length) % m.length, r = m[n];
		f(n), t.chain().focus().setTextSelection({
			from: r.from,
			to: r.to
		}).scrollIntoView().run();
	}, [t, m]), g = C((e) => {
		if (!t || m.length === 0) return;
		let n = t.state.selection.from + +(e === 1);
		h(kt(m, n, e));
	}, [
		t,
		m,
		h
	]), _ = C(() => {
		if (!t || m.length === 0) return;
		let e = m[Math.min(d, m.length - 1)];
		t.chain().focus().setTextSelection({
			from: e.from,
			to: e.to
		}).insertContent(l).run();
	}, [
		t,
		m,
		d,
		l
	]), ee = C(() => {
		if (!t || m.length === 0) return;
		let e = t.chain().focus();
		for (let t = m.length - 1; t >= 0; t--) e.setTextSelection({
			from: m[t].from,
			to: m[t].to
		}).insertContent(l);
		e.run();
	}, [
		t,
		m,
		l
	]), te = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), n();
			return;
		}
		e.key === "Enter" && (e.preventDefault(), g(e.shiftKey ? -1 : 1));
	}, v = "h-7 rounded border border-border bg-surface px-2 text-xs text-text-primary", y = "h-7 rounded px-2 text-xs cursor-pointer border-none bg-transparent text-text-secondary hover:bg-surface-hover disabled:opacity-40 disabled:cursor-default";
	return /* @__PURE__ */ A("div", {
		"data-testid": o,
		role: "search",
		"aria-label": "Find in document",
		className: e("flex items-center gap-1.5 rounded-lg border border-border bg-surface-panel px-3 py-1.5 shadow-lg", a),
		onKeyDown: te,
		children: [
			/* @__PURE__ */ k("input", {
				"data-ui-part": "",
				ref: p,
				"data-testid": `${o}-query`,
				"aria-label": "Find",
				placeholder: "Find in document",
				value: s,
				onChange: (e) => {
					c(e.target.value), f(0);
				},
				className: e(v, "w-[180px]")
			}),
			/* @__PURE__ */ k("span", {
				"data-testid": `${o}-count`,
				className: "min-w-[68px] text-[11px] text-text-secondary",
				children: s.trim().length === 0 ? "" : m.length === 0 ? "No results" : `${d + 1} of ${m.length}`
			}),
			/* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${o}-prev`,
				className: y,
				onClick: () => g(-1),
				disabled: m.length === 0,
				"aria-label": "Previous match",
				children: "↑"
			}),
			/* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${o}-next`,
				className: y,
				onClick: () => g(1),
				disabled: m.length === 0,
				"aria-label": "Next match",
				children: "↓"
			}),
			r && /* @__PURE__ */ A(O, { children: [
				/* @__PURE__ */ k("span", {
					"aria-hidden": !0,
					className: "mx-1 h-4 w-px bg-border"
				}),
				/* @__PURE__ */ k("input", {
					"data-ui-part": "",
					"data-testid": `${o}-replacement`,
					"aria-label": "Replace with",
					placeholder: "Replace with",
					value: l,
					onChange: (e) => u(e.target.value),
					className: e(v, "w-[150px]")
				}),
				/* @__PURE__ */ k("button", {
					"data-ui-part": "",
					type: "button",
					"data-testid": `${o}-replace`,
					className: y,
					onClick: _,
					disabled: m.length === 0,
					children: "Replace"
				}),
				/* @__PURE__ */ k("button", {
					"data-ui-part": "",
					type: "button",
					"data-testid": `${o}-replace-all`,
					className: y,
					onClick: ee,
					disabled: m.length === 0,
					children: "All"
				})
			] }),
			/* @__PURE__ */ k("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${o}-close`,
				className: e(y, "ml-auto"),
				onClick: n,
				"aria-label": "Close find",
				children: "✕"
			})
		]
	});
}
var jt = 1056, Mt = .01;
function Nt(e, t) {
	let n = (e % t + t) % t;
	return n <= Mt || t - n <= Mt ? 0 : t - n;
}
function Pt(e, t = {}) {
	let n = t.pageHeight ?? 1056, r = t.contentTop ?? 48, i = t.line ?? 24, a = t.grid ?? 4, o = Math.max(0, t.pageMargin ?? r), s = t.keepLines ?? 2, c = Math.max(0, (t.edgeClearance ?? 12.5) - o), l = Math.max(0, (t.seamClearance ?? 13) - o), u = Array(e.length).fill(0);
	if (!(n > 0) || !(i > 0) || !(a > 0) || e.length === 0) return {
		pushes: u,
		pageCount: 1,
		contentHeight: 0
	};
	let d = (e) => {
		let t = (Math.floor((e + r - o) / n) + 1) * n - r;
		return [t - o, t + o];
	}, f = n - 2 * o - l - c, p = 0, m = 0;
	for (let t = 0; t < e.length; t += 1) {
		let n = e[t], r = n.top + p, h = (e) => {
			u[t] += e, p += e, r += e;
		};
		n.onGrid && h(Nt(r, a));
		let g = e[t + 1], _ = n.keepWithNext && g ? Math.max(n.height, g.top - n.top + i) : n.height, ee = n.splittable ? r : r - c, te = n.splittable ? r + _ : r + _ + c, [v, y] = d(ee);
		if (v < te - Mt && y > ee + Mt) {
			if (!n.splittable || o > Mt) _ <= f + Mt && (h(y + l - r), n.onGrid && h(Nt(r, a)));
			else {
				let e = Math.max(1, Math.round(n.height / i)), t = Math.max(0, Math.floor((v - r) / i + Mt)), o = e - t;
				t > 0 && t < s && n.height <= f + Mt ? (h(y + l - r), n.onGrid && h(Nt(r, a))) : o > 0 && o < s && t - (s - o) >= s && h((s - o) * i);
			}
		}
		m = Math.max(m, r + n.height);
	}
	let h = r * 2 + m;
	return {
		pushes: u,
		pageCount: Math.max(1, Math.ceil(h / n - Mt / n)),
		contentHeight: m
	};
}
function Ft(e, t, n = {}) {
	let r = n.pageHeight ?? 1056;
	if (!(r > 0)) return 1;
	let i = Math.floor(e / r) + 1;
	return Math.min(Math.max(1, i), Math.max(1, t));
}
function It(e) {
	switch (e.tagName.toUpperCase()) {
		case "P":
		case "UL":
		case "OL":
		case "BLOCKQUOTE": return {
			splittable: !0,
			onGrid: !0
		};
		case "H1":
		case "H2":
		case "H3":
		case "H4":
		case "H5":
		case "H6": return {
			splittable: !1,
			onGrid: !0,
			keepWithNext: !0
		};
		case "PRE": return {
			splittable: !1,
			onGrid: !0
		};
		case "HR": return {
			splittable: !1,
			onGrid: !0
		};
		default: return {
			splittable: !1,
			onGrid: !1
		};
	}
}
//#endregion
//#region src/components/doc-editor/canvas/useCanvasPageFlow.ts
var Lt = (e) => Math.round(e * 100) / 100;
function Rt(e) {
	let t = e.querySelector(".ProseMirror");
	return t ? Array.from(t.children).filter((e) => e instanceof HTMLElement) : [];
}
function zt(e, t, n, r) {
	let i = Rt(t);
	if (i.length === 0) return 1;
	let a = e.getBoundingClientRect().top, o = n > 0 ? n : 1, s = [], c = 0;
	for (let e of i) {
		let t = e.getBoundingClientRect();
		c += r.get(e) ?? 0, s.push({
			top: (t.top - a) / o - 48 - c,
			height: t.height / o,
			...It(e)
		});
	}
	let l = Pt(s);
	for (let e = 0; e < i.length; e += 1) {
		let t = i[e], n = Lt(l.pushes[e] ?? 0);
		if (n === Lt(r.get(t) ?? 0)) continue;
		if (n === 0) {
			t.style.marginTop = "", t.style.removeProperty("--doc-natural-gap"), r.delete(t);
			continue;
		}
		let a = s[e - 1], o = e === 0 ? s[0].top : s[e].top - (a.top + a.height), c = Lt(Math.max(0, o));
		t.style.setProperty("--doc-natural-gap", `${c}px`), t.style.marginTop = `${Lt(c + n)}px`, r.set(t, n);
	}
	return l.pageCount;
}
function Bt(e, t, n, r) {
	let [i, a] = D(1), o = E(null);
	o.current === null && (o.current = /* @__PURE__ */ new WeakMap());
	let s = C(() => {
		let e = n.current, t = o.current;
		if (e) for (let n of Rt(e)) t.has(n) && (n.style.marginTop = "", n.style.removeProperty("--doc-natural-gap"), t.delete(n));
	}, [n]), c = C(() => {
		let i = t.current, s = n.current;
		!i || !s || !e || a(zt(i, s, r, o.current));
	}, [
		e,
		t,
		n,
		r
	]);
	return T(() => {
		if (!e) {
			s(), a(1);
			return;
		}
		let t = n.current;
		if (!t) return;
		let r = 0, i = () => {
			r ||= requestAnimationFrame(() => {
				r = 0, c();
			});
		};
		i();
		let o = null;
		typeof MutationObserver < "u" && (o = new MutationObserver(i), o.observe(t, {
			childList: !0,
			subtree: !0,
			characterData: !0
		}));
		let l = null;
		return typeof ResizeObserver < "u" && (l = new ResizeObserver(i), l.observe(t)), t.addEventListener("load", i, !0), () => {
			r && cancelAnimationFrame(r), o?.disconnect(), l?.disconnect(), t.removeEventListener("load", i, !0);
		};
	}, [
		e,
		c,
		s,
		n
	]), {
		pageCount: i,
		remeasure: c
	};
}
//#endregion
//#region src/components/doc-editor/canvas/readingContents.ts
function Vt(e) {
	let t = e[0]?.level === 1 ? e.slice(1) : e, n = [], r = [];
	return t.map((e) => {
		for (; n.length && n[n.length - 1] > e.level;) n.pop(), r.pop();
		return n[n.length - 1] !== e.level && (n.push(e.level), r.push(0)), r[r.length - 1] += 1, {
			...e,
			number: r.join(".")
		};
	});
}
function Ht(e) {
	let t = 0, n = !1;
	return e.forEach((e, r, i) => {
		n || e.type.name === "heading" && (i !== 0 || e.attrs.level !== 1) && (t = r, n = !0);
	}), n ? t : e.content.size;
}
function Ut(e) {
	return _e.create({
		name: "readingContents",
		addProseMirrorPlugins() {
			return [new ve({
				key: new ye("readingContents"),
				props: { decorations(t) {
					let n = [];
					t.doc.descendants((e, t) => {
						e.type.name === "heading" && n.push({
							id: String(t),
							text: e.textContent,
							level: e.attrs.level
						});
					});
					let r = Vt(n);
					if (!r.length) return N.empty;
					let i = r.map((e) => {
						let n = Number(e.id), r = t.doc.nodeAt(n);
						return M.node(n, n + r.nodeSize, { "data-reading-number": e.number });
					});
					return i.push(M.widget(Ht(t.doc), () => e, {
						side: -1,
						key: "reading-contents",
						ignoreSelection: !0
					})), N.create(t.doc, i);
				} }
			})];
		}
	});
}
//#endregion
//#region src/components/doc-editor/CanvasDocumentView.tsx
var Wt = 16, Gt = jt, Kt = 816, qt = {
	base: 16,
	sm: 48
}, Jt = 640, Yt = {
	base: 12,
	sm: 24
}, Xt = 280, Zt = 220;
function Qt(e, t, n) {
	let r = n ? qt.base : qt.sm, i = n ? Yt.base : Yt.sm, a = (e ? Xt : 0) + (t ? Zt : 0), o = e || t ? i * 2 : 0;
	return r + a + o;
}
var $t = .25, en = 4, tn = (e) => Math.min(en, Math.max($t, e)), nn = "uic:canvas-document:zoom";
function rn() {
	if (typeof window > "u") return 1;
	try {
		let e = window.localStorage.getItem(nn);
		if (e === null) return 1;
		if (e === "fit") return "fit";
		let t = Number(e);
		return Number.isFinite(t) && t >= $t && t <= en ? t : 1;
	} catch {
		return 1;
	}
}
function an(e, t) {
	return {
		...e === 1 ? {} : { zoom: e },
		...t === null ? {} : { minHeight: t }
	};
}
function on({ isCanvas: r, body: i, ydoc: a, provider: o, user: s, editable: c = !0, extensions: l, onConvert: u, convertSlot: d = null, unsupported: f = [], schemaProbe: p, header: m, belowRuler: h, toolbarActions: g, gutterItems: _, gutterLead: te, onFocusGutterItem: v, onHoverGutterItem: y, gutterVisible: ne = !0, showRuler: re = !0, pageless: x = !1, toolbarDensity: ie = x ? "slim" : "full", showStatusBar: S = !0, zoomMode: ae = "remembered", initialZoom: oe, toolbarStyle: se = "bar", pageMargin: le = "normal", onDocumentStats: ue, fitHeight: w = "viewport", showOutline: de = !1, paginate: fe = !0, readingPresentation: he = "page", readingNavigation: j = !1, onToggleGutter: ge, renderFrame: _e, onInsertImage: ve, onEditorReady: ye, "data-testid": M = "canvas-document" }) {
	let N = !c && !x && he === "pane", P = fe && !N && !x, F = de && !N, be = re && !N && !x, Se = pe(() => {
		let e = 0, t = 0;
		for (let n of _ ?? []) n.kind === "suggestion" ? t += 1 : e += 1;
		return {
			comments: e,
			suggestions: t,
			total: e + t
		};
	}, [_]), I = (Se.total > 0 || !!te) && ne, [Ee, z] = D(() => oe == null ? rn() : tn(oe)), Oe = ae === "fit" ? "fit" : Ee, ke = C((e) => {
		try {
			window.localStorage.setItem(nn, String(e));
		} catch {}
	}, []), Ae = C((e) => {
		z(e), ke(e);
	}, [ke]), je = C(() => {
		z("fit"), ke("fit");
	}, [ke]), B = E(null), Me = E(null), [Ne, Pe] = D(1);
	T(() => {
		let e = B.current;
		if (!e) return;
		let t = () => {
			let t = window.innerWidth < Jt, n = e.clientWidth - Qt(I, F, t);
			Pe(tn(Math.floor(n / Kt * 100) / 100));
		};
		if (t(), typeof ResizeObserver > "u") return window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [
		I,
		F,
		r,
		i
	]);
	let V = N || x ? 1 : Oe === "fit" ? Ne : Oe, Fe = Oe === "fit";
	T(() => {
		let e = B.current;
		if (!e) return;
		let t = () => {
			let t = Me.current ? Math.round(Me.current.getBoundingClientRect().height) : 0;
			e.style.setProperty("--uic-canvas-toolbar-h", `${t}px`);
		};
		t();
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(t) : null;
		return n && (n.observe(e), Me.current && n.observe(Me.current)), () => n?.disconnect();
	});
	let H = E(null), [Ie, Le] = D(null), Re = C(() => {
		let e = H.current;
		e && Le(e.getBoundingClientRect().width);
	}, []);
	T(() => {
		Re();
		let e = H.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(Re);
		return t.observe(e), () => t.disconnect();
	}, [Re, V]);
	let ze = E(null), { pageCount: Be } = Bt(P, H, ze, V), [Ve, He] = D(null);
	T(() => {
		let e = B.current;
		if (w === "parent" || w === "content") {
			He(null);
			return;
		}
		if (!e || typeof window > "u") return;
		let t = () => {
			let t = e.getBoundingClientRect().top + window.scrollY;
			He(Math.max(320, window.innerHeight - t - Wt));
		};
		return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
	}, [
		r,
		i,
		w
	]);
	let [Ue, We] = D(1);
	T(() => {
		if (!P) {
			We(1);
			return;
		}
		let e = B.current;
		if (!e) return;
		let t = 0, n = () => {
			t = 0;
			let n = H.current;
			if (!n) return;
			let r = (e.getBoundingClientRect().top - n.getBoundingClientRect().top) / (V > 0 ? V : 1);
			We(Ft(r, Be));
		}, r = () => {
			t ||= requestAnimationFrame(n);
		};
		return n(), e.addEventListener("scroll", r, { passive: !0 }), () => {
			t && cancelAnimationFrame(t), e.removeEventListener("scroll", r);
		};
	}, [
		P,
		V,
		Be
	]);
	let [Ge, Ke] = D(!1), [qe, Je] = D(0);
	T(() => {
		let e = (e) => {
			(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f" && (e.preventDefault(), Ke(!0), Je((e) => e + 1));
		}, t = B.current;
		return t?.addEventListener("keydown", e), () => t?.removeEventListener("keydown", e);
	}, [r, i]);
	let [Ye, Xe] = D(!1), [Ze, Qe] = D(null), [U, $e] = D(null), W = R(U), G = Vt(W.entries), et = pe(() => {
		if (typeof document > "u") return null;
		let e = document.createElement("div");
		return e.dataset.readingContents = "", e.contentEditable = "false", e;
	}, []), tt = pe(() => j && !c && et ? [...l, Ut(et)] : l, [
		l,
		j,
		c,
		et
	]), [nt, rt] = D({});
	T(() => {
		if (!j || !P || !U) return;
		let e = 0, t = () => {
			e = 0;
			let t = H.current;
			if (!t) return;
			let n = t.getBoundingClientRect().top, r = {};
			for (let e of W.entries) {
				let t = L(U, e.id);
				t && (r[e.id] = Math.max(1, Math.floor((t.getBoundingClientRect().top - n) / V / Gt) + 1));
			}
			rt((e) => JSON.stringify(e) === JSON.stringify(r) ? e : r);
		}, n = () => {
			e ||= requestAnimationFrame(t);
		};
		n();
		let r = ze.current, i = typeof MutationObserver > "u" ? null : new MutationObserver(n), a = typeof ResizeObserver > "u" ? null : new ResizeObserver(n);
		return r && (i?.observe(r, {
			subtree: !0,
			childList: !0,
			characterData: !0,
			attributes: !0,
			attributeFilter: ["style"]
		}), a?.observe(r)), () => {
			e && cancelAnimationFrame(e), i?.disconnect(), a?.disconnect();
		};
	}, [
		j,
		P,
		U,
		W.entries,
		Be,
		V
	]);
	let it = E(null), [K, at] = D(null), ot = (e) => {
		let t = L(U, e), n = B.current;
		!(t instanceof HTMLElement) || !n || (t.tabIndex = -1, t.focus({ preventScroll: !0 }), w === "content" ? t.scrollIntoView?.({
			block: "start",
			behavior: "smooth"
		}) : n.scrollTo({
			top: n.scrollTop + t.getBoundingClientRect().top - n.getBoundingClientRect().top - 16,
			behavior: "smooth"
		}), at(e));
	}, q = () => {
		w === "content" ? B.current?.scrollIntoView?.({
			block: "start",
			behavior: "smooth"
		}) : B.current?.scrollTo({
			top: 0,
			behavior: "smooth"
		}), it.current?.focus({ preventScroll: !0 }), at(null);
	};
	T(() => {
		let e = B.current;
		if (!j || c || !U || !e) return;
		let t, n = () => {
			let t = Vt(W.entries), n = e.getBoundingClientRect().top + 32, r = e.scrollTop > 0 && e.scrollTop + e.clientHeight >= e.scrollHeight - 2 ? t.at(-1) : t.filter((e) => {
				let t = L(U, e.id);
				return t && t.getBoundingClientRect().top <= n;
			}).at(-1);
			at(r?.id ?? null);
		}, r = () => {
			clearTimeout(t), t = setTimeout(n, 120);
		};
		return e.addEventListener("scroll", r, { passive: !0 }), () => {
			clearTimeout(t), e.removeEventListener("scroll", r);
		};
	}, [
		j,
		c,
		U,
		W.entries
	]);
	let J = De(U), Y = le === "narrow" ? 72 : 96, st = pe(() => S || ae === "fit" || x ? null : {
		zoom: V,
		fitActive: Fe,
		steps: we,
		onZoomChange: Ae,
		onFitWidth: je
	}, [
		S,
		ae,
		x,
		V,
		Fe,
		Ae,
		je
	]), ct = E(ue);
	ct.current = ue;
	let X = P ? Be : null;
	T(() => {
		ct.current?.({
			wordCount: J,
			pageCount: X
		});
	}, [J, X]);
	let [Z, lt] = D(0);
	T(() => {
		if (!U) {
			lt(0);
			return;
		}
		let e = () => {
			let e = U.state?.selection;
			if (!e || e.empty) {
				lt(0);
				return;
			}
			let t = U.state.doc.textBetween(e.from, e.to, " ", " ");
			lt(t.trim().split(/\s+/).filter(Boolean).length);
		};
		if (e(), typeof U.on == "function" && typeof U.off == "function") return U.on("selectionUpdate", e), U.on("update", e), () => {
			U.off("selectionUpdate", e), U.off("update", e);
		};
	}, [U]);
	let ut = async () => {
		if (!(!u || Ye)) {
			Xe(!0), Qe(null);
			try {
				let e = await u();
				e && Qe(e);
			} catch (e) {
				Qe(e instanceof Error ? e.message : String(e));
			} finally {
				Xe(!1);
			}
		}
	}, Q = !!_e, dt = c && U ? /* @__PURE__ */ A("div", {
		ref: Q ? void 0 : Me,
		"data-testid": `${M}-toolbar`,
		className: Q ? "min-w-0" : "sticky top-0 z-20",
		children: [/* @__PURE__ */ k("div", {
			className: x ? "bg-paper" : Q ? void 0 : se === "card" ? "bg-workspace px-[var(--dock-inset,1rem)] pb-2 pt-2" : "border-b border-border bg-surface-panel",
			children: /* @__PURE__ */ k("div", {
				className: Q || x ? "w-full" : se === "card" ? "w-full rounded-lg border border-border bg-surface shadow-sm" : "w-full px-3",
				"data-toolbar-style": x ? "bar" : se,
				children: /* @__PURE__ */ k(Tt, {
					density: ie,
					...se === "card" && !x ? { extras: "overflow" } : {},
					editor: U,
					actions: g,
					commentCount: Se.comments,
					suggestionCount: Se.suggestions,
					gutterVisible: ne,
					...ge ? { onToggleGutter: ge } : {},
					...ve ? { onInsertImage: ve } : {},
					...st ? { zoomControl: st } : {}
				})
			})
		}), Ge && /* @__PURE__ */ k("div", {
			"data-testid": `${M}-find-row`,
			className: x ? "flex justify-end border-b border-border bg-paper px-3 py-1.5" : Q ? "flex justify-end pt-2" : "flex justify-end bg-workspace px-[var(--dock-inset,1rem)] pb-2 pt-2",
			children: /* @__PURE__ */ k(At, {
				editor: U,
				canReplace: c,
				focusNonce: qe,
				onClose: () => {
					Ke(!1), U.commands.focus();
				},
				"data-testid": `${M}-find`
			})
		})]
	}) : null, ft = be ? /* @__PURE__ */ A("div", {
		"data-testid": `${M}-ruler-row`,
		className: e("flex px-2 sm:px-6", Q ? "pt-1" : c && U && se === "card" ? "pt-0" : "pt-3", (I || F) && "gap-3 sm:gap-6"),
		children: [
			I && !F && /* @__PURE__ */ k("div", {
				"aria-hidden": !0,
				className: "flex-1 max-w-[280px]"
			}),
			F && /* @__PURE__ */ k("div", {
				"aria-hidden": !0,
				className: "w-[220px] shrink-0"
			}),
			/* @__PURE__ */ k(xe, {
				...Ie ? { pageWidth: Ie / V } : {},
				marginLeft: Y,
				marginRight: Y,
				zoom: V,
				className: "mx-auto shrink-0",
				style: Ie === null ? void 0 : { width: Ie }
			}),
			I && /* @__PURE__ */ k("div", {
				"aria-hidden": !0,
				className: "w-[280px] shrink-0"
			}),
			F && !I && /* @__PURE__ */ k("div", {
				"aria-hidden": !0,
				className: "flex-1 max-w-[280px]"
			})
		]
	}) : null, pt = /* @__PURE__ */ A("div", {
		"data-testid": M,
		"data-fit-height": w,
		className: e("flex flex-col gap-3", w === "parent" && "h-full min-h-0"),
		children: [
			m,
			f.length > 0 && /* @__PURE__ */ k(ee, {
				variant: "warning",
				title: "Some content could not be represented",
				"data-testid": `${M}-unsupported`,
				children: /* @__PURE__ */ A("span", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [f.map((e, t) => /* @__PURE__ */ k(n, {
						tone: "warning",
						size: "xs",
						children: e.kind
					}, `${e.kind}-${t}`)), /* @__PURE__ */ k("span", { children: "— kept on the page as text so nothing was lost." })]
				})
			}),
			Ze && /* @__PURE__ */ k(ee, {
				variant: "error",
				title: "Could not convert",
				"data-testid": `${M}-convert-error`,
				children: Ze
			}),
			j && !c && et && me(/* @__PURE__ */ A("div", {
				ref: it,
				tabIndex: -1,
				"data-testid": `${M}-contents`,
				className: "doc-reading-contents",
				children: [/* @__PURE__ */ k("p", {
					className: "doc-reading-contents-title",
					children: "Contents"
				}), /* @__PURE__ */ k("nav", {
					"aria-label": "Document contents",
					children: G.map((e) => /* @__PURE__ */ A("button", {
						"data-ui-part": "",
						type: "button",
						className: "doc-reading-contents-entry",
						"data-depth": e.number.split(".").length,
						"aria-current": K === e.id ? "location" : void 0,
						onClick: () => ot(e.id),
						children: [
							/* @__PURE__ */ A("span", {
								className: "doc-reading-section-number",
								children: [e.number, "."]
							}),
							/* @__PURE__ */ k("span", {
								className: "doc-reading-contents-label",
								children: e.text
							}),
							P && /* @__PURE__ */ A(O, { children: [/* @__PURE__ */ k("span", {
								className: "doc-reading-leader",
								"aria-hidden": "true"
							}), /* @__PURE__ */ k("span", {
								className: "doc-reading-page-number",
								"aria-label": `Page ${nt[e.id] ?? 1}`,
								children: nt[e.id] ?? 1
							})] })
						]
					}, e.id))
				})]
			}), et),
			r && i ? /* @__PURE__ */ A("div", {
				"data-testid": `${M}-workspace`,
				ref: B,
				"data-reading-presentation": N ? "pane" : "page",
				className: e(x ? "doc-workspace--pageless bg-paper overflow-x-hidden" : "@container rounded-lg bg-workspace overflow-x-auto", w === "content" ? "h-auto" : "overflow-y-auto", w === "parent" && "min-h-0 flex-1"),
				style: w === "parent" || w === "content" || Ve === null ? void 0 : { height: Ve },
				children: [
					!Q && dt,
					!Q && ft,
					h != null && h !== !1 && /* @__PURE__ */ k("div", {
						"data-testid": `${M}-below-ruler`,
						className: e("sticky top-[var(--uic-canvas-toolbar-h,0px)] z-10 px-2 pt-2 pb-1 sm:px-6", x ? "bg-paper" : "bg-workspace"),
						children: h
					}),
					/* @__PURE__ */ A("div", {
						"data-testid": `${M}-page-row`,
						"data-gutter": I ? "visible" : "hidden",
						className: x ? e("flex", F && "pl-4", I && "pr-4") : e(N ? "flex px-2 pb-4" : "flex px-2 pb-4 sm:px-6 sm:pb-8", N ? "pt-3" : be ? "pt-2 sm:pt-3" : "pt-4 sm:pt-8", (I || F) && "gap-3 sm:gap-6"),
						children: [
							I && !F && !x && /* @__PURE__ */ k("div", {
								"aria-hidden": !0,
								"data-testid": `${M}-rail-spacer`,
								className: "flex-1 max-w-[280px]"
							}),
							F && /* @__PURE__ */ k("aside", {
								"data-testid": `${M}-outline`,
								className: "w-[220px] shrink-0 self-start sticky top-4",
								children: /* @__PURE__ */ k(Ce, {
									entries: W.entries,
									activeId: W.activeId,
									onSelect: W.goTo
								})
							}),
							/* @__PURE__ */ k("div", {
								ref: H,
								"data-testid": `${M}-paper`,
								"data-page-count": P ? String(Be) : void 0,
								style: an(V, P ? Be * Gt : null),
								className: e("doc-page @container bg-paper text-paper-ink", x ? "doc-page--pageless" : "mx-auto shadow-[0_1px_3px_rgba(60,64,67,0.15),0_4px_12px_rgba(60,64,67,0.15)]", P && "doc-page--paginated", j && !c && "doc-page--reading", !N && !x && "min-h-[1056px]", N || x ? "w-full min-w-0" : V === 1 ? "w-full max-w-[816px]" : "w-[816px] shrink-0"),
								children: /* @__PURE__ */ k("div", {
									ref: ze,
									"data-testid": `${M}-body`,
									role: "document",
									"aria-label": "Document content",
									className: e("doc-page__body", x ? null : N ? "px-5 py-6" : "py-8 sm:py-10 lg:py-12", !N && !x && (le === "narrow" ? "px-[8.82cqi]" : "px-[11.76cqi]")),
									children: /* @__PURE__ */ k(ce, {
										fragment: i,
										ydoc: a,
										provider: o,
										user: s,
										editable: c,
										extensions: tt,
										placeholder: "Start writing…",
										chrome: "none",
										hideToolbar: !0,
										pageless: x,
										onEditorReady: (e) => {
											$e(e), ye?.(e);
										}
									})
								})
							}),
							I && /* @__PURE__ */ k(Dt, {
								items: _ ?? [],
								lead: te,
								onFocusItem: v,
								onHoverItem: y,
								"data-testid": `${M}-gutter`
							}),
							F && !I && !x && /* @__PURE__ */ k("div", {
								"aria-hidden": !0,
								"data-testid": `${M}-rail-spacer`,
								className: "flex-1 max-w-[280px]"
							})
						]
					}),
					S && /* @__PURE__ */ A(Te, {
						className: "sticky bottom-0 z-10",
						wordCount: J,
						zoom: V,
						onZoomChange: N || x || ae === "fit" ? void 0 : Ae,
						fitActive: Fe,
						onFitWidth: je,
						"data-testid": `${M}-status-bar`,
						children: [
							j && !c && G.length > 0 && /* @__PURE__ */ k(Ce, {
								entries: G,
								activeId: K,
								onSelect: ot,
								presentation: "controls",
								compact: !0,
								onContents: q,
								"aria-label": "Document section navigation",
								"data-testid": `${M}-section-navigation`
							}),
							Z > 0 && /* @__PURE__ */ k("span", {
								"data-testid": `${M}-selected-word-count`,
								className: "tabular-nums",
								children: Z === 1 ? "1 selected" : `${Z.toLocaleString()} selected`
							}),
							P && /* @__PURE__ */ k("span", {
								"data-testid": `${M}-page-count`,
								className: "tabular-nums",
								title: "Approximate. Pages are counted as this view lays them out, and a printed copy may run shorter — the screen never splits a paragraph or an image across a page break.",
								children: Be === 1 ? "1 page" : `Page ${Ue} of ${Be}`
							})
						]
					})
				]
			}) : /* @__PURE__ */ A(O, { children: [u && d ? me(/* @__PURE__ */ k(t, {
				size: "sm",
				variant: "secondary",
				onClick: ut,
				disabled: Ye,
				"data-testid": `${M}-convert`,
				title: "Convert this sectioned document into a single page. Your sections become headings; nothing is deleted.",
				children: Ye ? "Converting…" : "Convert to page"
			}), d) : /* @__PURE__ */ k(b, {
				testId: `${M}-convert-prompt`,
				title: "This document still uses sections",
				description: "Convert it to a single page to edit it as one continuous document. Your existing sections become headings; nothing is deleted.",
				action: u ? /* @__PURE__ */ k(t, {
					onClick: ut,
					disabled: Ye,
					"data-testid": `${M}-convert`,
					children: Ye ? "Converting…" : "Convert to page"
				}) : void 0
			}), u && p && /* @__PURE__ */ k("div", {
				hidden: !0,
				"aria-hidden": "true",
				"data-testid": `${M}-schema-probe`,
				children: /* @__PURE__ */ k(ce, {
					fragment: p,
					ydoc: a,
					provider: null,
					user: s,
					editable: !1,
					extensions: tt,
					chrome: "none",
					hideToolbar: !0,
					onEditorReady: (e) => ye?.(e)
				})
			})] })
		]
	});
	return _e ? /* @__PURE__ */ k(O, { children: _e({
		toolbar: dt,
		ruler: ft,
		surface: pt
	}) }) : pt;
}
//#endregion
//#region src/components/doc-editor/AuthenticatedDocumentImage.tsx
var sn = (e) => e.startsWith("/api/uploads/"), cn = ue(null);
function ln({ children: e, ...t }) {
	return /* @__PURE__ */ k(cn.Provider, {
		value: t,
		children: e
	});
}
function un({ node: e, selected: t }) {
	let n = e.attrs.src ?? "", r = e.attrs.alt ?? "", i = e.attrs.title ?? "", a = w(cn), o = a?.loadImage, s = a?.requiresAuthentication ?? sn, [c, l] = D(null), u = s(n), d = c?.src === n && c.loader === o ? c : null, f = u ? d?.url : n, p = u && !!d?.failed;
	return T(() => {
		if (!n || !u) return;
		let e = new AbortController(), t = null;
		return l(null), (async () => {
			try {
				if (!o) throw Error("Document image authentication is not configured");
				let r = await o(n, e.signal);
				if (e.signal.aborted) return;
				t = URL.createObjectURL(r), l({
					src: n,
					loader: o,
					url: t,
					failed: !1
				});
			} catch {
				e.signal.aborted || l({
					src: n,
					loader: o,
					url: null,
					failed: !0
				});
			}
		})(), () => {
			e.abort(), t && URL.revokeObjectURL(t);
		};
	}, [
		n,
		u,
		o
	]), /* @__PURE__ */ k(he, {
		as: "div",
		"data-testid": "canvas-document-image",
		"data-image-state": p ? "failed" : f ? "ready" : "loading",
		children: f && !p ? /* @__PURE__ */ k("img", {
			src: f,
			alt: r,
			...i ? { title: i } : {},
			className: t ? "ProseMirror-selectednode" : void 0,
			draggable: !1
		}) : /* @__PURE__ */ k("span", {
			className: p ? "text-sm italic text-danger-fg" : "text-sm italic text-text-tertiary",
			"data-testid": "canvas-document-image-fallback",
			children: p ? `Could not load ${r || "image"}` : "Loading image…"
		})
	});
}
function dn(e) {
	return e.configure({
		inline: !1,
		allowBase64: !1
	}).extend({ addNodeView() {
		return j(un);
	} });
}
//#endregion
//#region src/integrations/realtime-modules/useDocumentImageUpload.ts
var fn = 10485760, pn = 26214400;
function mn(e) {
	return e.type.startsWith("image/") && e.size > 0 && e.size <= 10485760;
}
function hn(e, t, n, r = 6e4) {
	let i = E(/* @__PURE__ */ new Map()), a = E(/* @__PURE__ */ new Map()), o = E(0), s = E(0), { upload: c } = n(e ? `doc:${e}` : "doc:pending", {
		displayName: t,
		previewMaxEdge: 0,
		onComplete: (e) => {
			if (!e.mine) return;
			let t = i.current.get(e.transferId);
			t ? (i.current.delete(e.transferId), clearTimeout(t.timer), e.downloadUrl ? t.resolve(e.downloadUrl) : t.reject(/* @__PURE__ */ Error("Upload finished without a download URL"))) : o.current > 0 && (a.current.set(e.transferId, e), a.current.size > 64 && a.current.delete(a.current.keys().next().value));
		}
	});
	T(() => () => {
		s.current++;
		for (let e of i.current.values()) clearTimeout(e.timer), e.reject(/* @__PURE__ */ Error("Document changed before the upload completed"));
		i.current.clear(), a.current.clear();
	}, [e]);
	let l = C(async (t) => {
		if (!e) throw Error("This document is not ready for uploads yet");
		let n = s.current;
		o.current++;
		try {
			let e = await c(t);
			if (s.current !== n) throw Error("Document changed before the upload completed");
			if (e.status === "failed") throw Error(e.error || `Could not upload ${t.name}`);
			let o = e.transferId;
			if (!o) throw Error("Upload returned no transfer id — the gateway never issued one");
			let l = a.current.get(o);
			if (a.current.delete(o), l) {
				if (!l.downloadUrl) throw Error("Upload finished without a download URL");
				return l.downloadUrl;
			}
			return await new Promise((e, n) => {
				let a = setTimeout(() => {
					i.current.delete(o), n(/* @__PURE__ */ Error(`Upload timed out: ${t.name}`));
				}, r);
				i.current.set(o, {
					resolve: e,
					reject: n,
					timer: a
				});
			});
		} finally {
			o.current--, o.current === 0 && a.current.clear();
		}
	}, [
		e,
		c,
		r
	]);
	return {
		uploadImage: C(async (e) => {
			if (!e.type.startsWith("image/")) throw Error(`${e.name} is not an image`);
			if (e.size === 0) throw Error(`${e.name} is empty`);
			if (e.size > 10485760) throw Error(`${e.name} is larger than ${fn / 1024 / 1024}MB`);
			return l(e);
		}, [l]),
		uploadFile: C(async (e) => {
			if (e.size === 0) throw Error(`${e.name} is empty`);
			if (e.size > 26214400) throw Error(`${e.name} is larger than ${pn / 1024 / 1024}MB`);
			return {
				url: await l(e),
				name: e.name,
				size: e.size,
				type: e.type
			};
		}, [l]),
		accepts: mn
	};
}
//#endregion
export { Ce as C, we as S, P as T, Le as _, un as a, Te as b, on as c, kt as d, Dt as f, B as g, Tt as h, hn as i, At as l, je as m, fn as n, ln as o, Et as p, mn as r, dn as s, pn as t, Ot as u, Ee as v, xe as w, I as x, R as y };
