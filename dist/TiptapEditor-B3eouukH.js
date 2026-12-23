import { f as e } from "./Button-CNs6s-fA.js";
import { useCallback as t, useEffect as n, useMemo as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import * as c from "yjs";
import { EditorContent as l, useEditor as u } from "@tiptap/react";
import d from "@tiptap/starter-kit";
import f from "@tiptap/extension-task-list";
import p from "@tiptap/extension-task-item";
import m from "@tiptap/extension-placeholder";
import h from "@tiptap/extension-collaboration";
import { absolutePositionToRelativePosition as g, relativePositionToAbsolutePosition as _, ySyncPluginKey as v } from "@tiptap/y-tiptap";
import { Extension as y } from "@tiptap/core";
import { TextSelection as b } from "@tiptap/pm/state";
//#region src/components/doc-editor/EditorToolbar.tsx
var x = [
	{
		label: "B",
		action: (e) => {
			e.chain().focus().toggleBold().run();
		},
		isActive: (e) => e.isActive("bold")
	},
	{
		label: "I",
		action: (e) => {
			e.chain().focus().toggleItalic().run();
		},
		isActive: (e) => e.isActive("italic")
	},
	{
		label: "S",
		action: (e) => {
			e.chain().focus().toggleStrike().run();
		},
		isActive: (e) => e.isActive("strike")
	},
	{
		label: "</>",
		action: (e) => {
			e.chain().focus().toggleCode().run();
		},
		isActive: (e) => e.isActive("code")
	},
	{
		label: "H1",
		action: (e) => {
			e.chain().focus().toggleHeading({ level: 1 }).run();
		},
		isActive: (e) => e.isActive("heading", { level: 1 })
	},
	{
		label: "H2",
		action: (e) => {
			e.chain().focus().toggleHeading({ level: 2 }).run();
		},
		isActive: (e) => e.isActive("heading", { level: 2 })
	},
	{
		label: "H3",
		action: (e) => {
			e.chain().focus().toggleHeading({ level: 3 }).run();
		},
		isActive: (e) => e.isActive("heading", { level: 3 })
	},
	{
		label: "Bullet",
		action: (e) => {
			e.chain().focus().toggleBulletList().run();
		},
		isActive: (e) => e.isActive("bulletList")
	},
	{
		label: "Ordered",
		action: (e) => {
			e.chain().focus().toggleOrderedList().run();
		},
		isActive: (e) => e.isActive("orderedList")
	},
	{
		label: "Task",
		action: (e) => {
			e.chain().focus().toggleTaskList().run();
		},
		isActive: (e) => e.isActive("taskList")
	},
	{
		label: "Quote",
		action: (e) => {
			e.chain().focus().toggleBlockquote().run();
		},
		isActive: (e) => e.isActive("blockquote")
	},
	{
		label: "Code Block",
		action: (e) => {
			e.chain().focus().toggleCodeBlock().run();
		},
		isActive: (e) => e.isActive("codeBlock")
	},
	{
		label: "HR",
		action: (e) => {
			e.chain().focus().setHorizontalRule().run();
		},
		isActive: () => !1
	}
];
function S({ editor: t }) {
	return t ? /* @__PURE__ */ o("div", {
		className: e("flex flex-wrap gap-1 px-2 py-1.5 border-b border-border bg-surface-panel rounded-t-lg"),
		children: x.map((n) => {
			let r = n.isActive(t);
			return /* @__PURE__ */ o("button", {
				"data-ui-part": "",
				type: "button",
				onClick: () => n.action(t),
				className: e("px-2 py-1 text-xs font-[inherit] border border-border-emphasis rounded cursor-pointer leading-snug", r ? "bg-info text-white" : "bg-surface text-text-primary"),
				title: n.label,
				children: n.label
			}, n.label);
		})
	}) : null;
}
//#endregion
//#region src/components/doc-editor/canvasLineSpacing.ts
var C = [
	"1",
	"1.5",
	"2"
], w = {
	1: "Single",
	"1.5": "1.5",
	2: "Double"
};
function T(e) {
	return typeof e == "string" && C.includes(e);
}
function E(e) {
	return T(e) ? e : null;
}
function D(e) {
	let t = E(e);
	return !t || t === "1" ? {} : {
		"data-line-spacing": t,
		style: `line-height: calc(var(--doc-line, 1.5em) * ${t})`
	};
}
var O = y.create({
	name: "canvasLineSpacing",
	addOptions() {
		return { types: ["paragraph"] };
	},
	addGlobalAttributes() {
		return [{
			types: this.options.types,
			attributes: { lineSpacing: {
				default: null,
				parseHTML: (e) => E(e.getAttribute("data-line-spacing")),
				renderHTML: (e) => D(e.lineSpacing)
			} }
		}];
	},
	addCommands() {
		return {
			setLineSpacing: (e) => ({ commands: t }) => T(e) ? e === "1" ? t.unsetLineSpacing() : this.options.types.map((n) => t.updateAttributes(n, { lineSpacing: e })).some(Boolean) : !1,
			unsetLineSpacing: () => ({ commands: e }) => this.options.types.map((t) => e.resetAttributes(t, "lineSpacing")).some(Boolean)
		};
	}
}), k = [
	"disc",
	"circle",
	"square"
], A = [
	"decimal",
	"lower-alpha",
	"upper-alpha",
	"lower-roman",
	"upper-roman"
], j = ["tiered-bullets", "outline"], M = {
	disc: "● Filled circle",
	circle: "○ Hollow circle",
	square: "■ Square",
	decimal: "1. 2. 3.",
	"lower-alpha": "a. b. c.",
	"upper-alpha": "A. B. C.",
	"lower-roman": "i. ii. iii.",
	"upper-roman": "I. II. III.",
	"tiered-bullets": "● ○ ■  Bullets by level",
	outline: "1. a. i.  Outline by level"
}, N = [
	...k,
	...A,
	...j
];
function P(e) {
	return typeof e == "string" && N.includes(e) ? e : null;
}
function F(e) {
	return k.includes(e) || e === "tiered-bullets" ? "bulletList" : "orderedList";
}
var I = y.create({
	name: "canvasListStyle",
	addGlobalAttributes() {
		return [{
			types: ["bulletList", "orderedList"],
			attributes: { listStyle: {
				default: null,
				parseHTML: (e) => P(e.getAttribute("data-list-style")),
				renderHTML: (e) => {
					let t = P(e.listStyle);
					return t ? { "data-list-style": t } : {};
				}
			} }
		}];
	},
	addCommands() {
		return { setListStyle: (e) => ({ chain: t, editor: n }) => {
			if (!P(e)) return !1;
			let r = F(e), i = t();
			return n.isActive(r) || (r === "bulletList" ? i.toggleBulletList() : i.toggleOrderedList()), i.updateAttributes(r, { listStyle: e }).run();
		} };
	}
}), L = {
	top: 48,
	bottom: 104,
	left: 0,
	right: 0
};
function R(e, { x: t, y: n }) {
	for (let r of e.querySelectorAll(":scope > .tableWrapper > table, :scope > table")) {
		let e = r.getBoundingClientRect();
		if (n < e.top || n > e.bottom || t >= e.left && t <= e.right) continue;
		let i = [...r.querySelectorAll("tr")].find((e) => e.getBoundingClientRect().bottom >= n), a = t < e.left ? i?.firstElementChild : i?.lastElementChild;
		if (!a) return null;
		let o = ((t < e.left ? a.firstElementChild : a.lastElementChild) ?? a).getBoundingClientRect();
		return {
			left: t < e.left ? o.left + 1 : o.right - 1,
			top: Math.min(Math.max(n, o.top + 1), o.bottom - 1)
		};
	}
	return null;
}
function z(e, t) {
	if (t.button !== 0 || t.shiftKey || !e.editable) return !1;
	let n = R(e.dom, {
		x: t.clientX,
		y: t.clientY
	}), r = n && e.posAtCoords(n);
	return r ? (t.preventDefault(), e.focus(), e.dispatch(e.state.tr.setSelection(b.near(e.state.doc.resolve(r.pos)))), !0) : !1;
}
var B = {
	scrollThreshold: L,
	scrollMargin: L,
	handleDOMEvents: { mousedown: z }
};
//#endregion
//#region src/components/doc-editor/TiptapEditor.tsx
function V(e, t, n) {
	try {
		if (t < 0 || t > e.state.doc.content.size) return null;
		let r = e.coordsAtPos(t), i = (n || e.dom).getBoundingClientRect();
		return {
			top: r.top - i.top,
			left: r.left - i.left,
			height: r.bottom - r.top
		};
	} catch {
		return null;
	}
}
function H({ cursors: e, editorView: t, containerEl: n }) {
	return t ? /* @__PURE__ */ o(a, { children: e.map((e) => {
		if (e.head == null) return null;
		let r = V(t, e.head, n);
		if (!r) return null;
		let i = e.name.split(" ").map((e) => e[0] ?? "").join("").toUpperCase().slice(0, 2) || e.name.slice(0, 2).toUpperCase(), a = [];
		if (e.anchor != null && e.anchor !== e.head) {
			let r = Math.min(e.anchor, e.head), i = Math.max(e.anchor, e.head);
			try {
				let s = t.dom, c = getComputedStyle(s), l = Number.parseFloat(c.paddingLeft) || 0, u = s.offsetWidth - (Number.parseFloat(c.paddingRight) || 0), d = r;
				for (; d <= i;) {
					let s = V(t, d, n);
					if (!s) break;
					let c = d, f = s.top;
					for (let e = d + 1; e <= i; e++) {
						let r = V(t, e, n);
						if (!r || Math.abs(r.top - f) > 2) break;
						c = e;
					}
					let p = V(t, c, n);
					if (p) {
						let t = d === r ? s.left : l, n = c === i ? p.left + 4 : u;
						a.push(/* @__PURE__ */ o("div", {
							"data-testid": "remote-selection",
							"data-remote-user": e.name,
							className: "absolute rounded-sm pointer-events-none opacity-[0.12] z-[5]",
							style: {
								top: f,
								left: t,
								width: Math.max(n - t, 4),
								height: s.height || 18,
								background: e.color
							}
						}, `sel-${e.clientId}-${d}`));
					}
					d = c + 1;
				}
			} catch {}
		}
		return /* @__PURE__ */ s("div", {
			className: "pointer-events-none",
			children: [
				a,
				/* @__PURE__ */ o("div", {
					"data-testid": "remote-cursor",
					"data-remote-user": e.name,
					className: "absolute w-0.5 opacity-40 rounded-[1px] pointer-events-none z-10 [animation:cursorBlink_1.2s_ease-in-out_infinite]",
					style: {
						top: r.top,
						left: r.left - 1,
						height: r.height || 18,
						background: e.color
					}
				}),
				/* @__PURE__ */ o("div", {
					className: "absolute w-2 opacity-[0.06] rounded pointer-events-none z-[9]",
					style: {
						top: r.top,
						left: r.left - 4,
						height: r.height || 18,
						background: e.color
					}
				}),
				/* @__PURE__ */ o("div", {
					className: "absolute text-white text-[10px] font-bold py-px px-[5px] rounded-[4px_4px_4px_0] whitespace-nowrap pointer-events-none z-[11] opacity-[0.55] shadow-[0_1px_4px_rgba(0,0,0,0.1)]",
					style: {
						top: r.top - 18,
						left: r.left - 2,
						background: e.color
					},
					title: e.name,
					children: i
				})
			]
		}, e.clientId);
	}) }) : null;
}
function U({ fragment: a, ydoc: y, provider: b, user: x, editable: C = !0, placeholder: w = "Start typing...", sectionId: T, onUpdateCursorInfo: E, extensions: D, chrome: k = "card", pageless: A = !1, hideToolbar: j = !1, onEditorReady: M }) {
	let N = r(() => [
		d.configure({
			history: !1,
			undoRedo: !1
		}),
		f,
		p.configure({ nested: !0 }),
		m.configure({ placeholder: w }),
		O,
		I,
		h.configure({
			document: y,
			fragment: a
		}),
		...D ?? []
	], [
		y,
		a,
		D
	]), P = u({
		extensions: N,
		editable: C,
		...A ? { editorProps: B } : {}
	}, [N]);
	n(() => {
		!P || P.isDestroyed || P.isEditable !== C && P.setEditable(C);
	}, [P, C]);
	let [F, L] = i([]), [R, z] = i(null);
	n(() => {
		if (E) E(x.name, x.color);
		else if (b?.awareness) {
			let e = b.awareness.getLocalState()?.user || {};
			b.awareness.setLocalStateField("user", {
				...e,
				name: x.name,
				color: x.color
			});
		}
	}, [
		b,
		x,
		E
	]);
	let V = t(() => {
		if (!b?.awareness || !P?.view) return;
		let e = b.awareness.getStates(), t = b.awareness.clientID, n = [];
		e.forEach((e, r) => {
			if (r === t) return;
			let i = e.user;
			if (!(!i || !e.cursor) && !(T && e.cursor.sectionId !== T)) try {
				let t = v.getState(P.view.state);
				if (!t?.type || !t?.binding?.mapping) return;
				let a = _(t.doc, t.type, c.createRelativePositionFromJSON(e.cursor.anchor), t.binding.mapping), o = _(t.doc, t.type, c.createRelativePositionFromJSON(e.cursor.head), t.binding.mapping);
				n.push({
					clientId: r,
					name: i.name || `User ${r}`,
					color: i.color || "var(--color-info)",
					anchor: a,
					head: o
				});
			} catch {}
		}), L(n);
	}, [
		b,
		P,
		T
	]);
	n(() => {
		if (!P?.view || !b?.awareness) return;
		let e = () => {
			try {
				let e = v.getState(P.view.state);
				if (!e?.type || !e?.binding?.mapping) return;
				let { anchor: t, head: n } = P.view.state.selection, r = g(t, e.type, e.binding.mapping), i = g(n, e.type, e.binding.mapping);
				b.awareness.setLocalStateField("cursor", {
					anchor: r,
					head: i,
					sectionId: T
				});
			} catch {}
		};
		return P.on("selectionUpdate", e), e(), () => {
			P.off("selectionUpdate", e), b.awareness.setLocalStateField("cursor", null);
		};
	}, [
		P,
		b,
		T
	]), n(() => {
		if (!b?.awareness) return;
		let e = () => V();
		return b.awareness.on("change", e), () => {
			b.awareness.off("change", e);
		};
	}, [b, V]);
	let U = k === "none";
	return n(() => {
		M?.(P);
	}, [P]), /* @__PURE__ */ s("div", {
		className: e(!U && C ? "border border-border rounded-lg overflow-hidden relative" : "relative"),
		children: [C && !j && /* @__PURE__ */ o(S, { editor: P }), /* @__PURE__ */ s("div", {
			ref: z,
			className: e("relative", U ? "leading-relaxed" : "px-4 py-3 text-sm leading-relaxed text-text-primary"),
			children: [/* @__PURE__ */ o(l, { editor: P }), /* @__PURE__ */ o(H, {
				cursors: F,
				editorView: P?.view,
				containerEl: R
			})]
		})]
	});
}
//#endregion
export { j as a, P as c, w as d, T as f, S as h, M as i, O as l, E as m, k as n, A as o, D as p, I as r, F as s, U as t, C as u };
