import { f as e } from "./Button-CNs6s-fA.js";
import { t } from "./Chip-CFzNSo6n.js";
import { n, t as r } from "./Stack-BH1bSV8v.js";
import { t as i } from "./Text-CNzUNZwm.js";
import { t as a } from "./Card-BIPp59Bx.js";
import { t as o } from "./Slider-aS0j7v41.js";
import { n as s } from "./VisuallyHidden-CVFiyXyk.js";
import { t as c } from "./LogStream-D9wW0f7_.js";
import { t as l } from "./formatClock-CFa7q4B_.js";
import { useCallback as u, useEffect as d, useImperativeHandle as f, useLayoutEffect as p, useMemo as m, useRef as h, useState as g } from "react";
import { jsx as _, jsxs as v } from "react/jsx-runtime";
import * as y from "yjs";
import { Annotation as b, Compartment as x, EditorState as S } from "@codemirror/state";
import { EditorView as C, drawSelection as w, highlightActiveLine as T, highlightActiveLineGutter as E, keymap as D, lineNumbers as O, placeholder as k } from "@codemirror/view";
import { defaultKeymap as A, history as j, historyKeymap as M, indentWithTab as N } from "@codemirror/commands";
import { HighlightStyle as P, StreamLanguage as F, bracketMatching as I, indentOnInput as L, syntaxHighlighting as R } from "@codemirror/language";
import { yCollab as z, ySyncAnnotation as ee } from "y-codemirror.next";
import { python as B } from "@codemirror/lang-python";
import { javascript as V } from "@codemirror/lang-javascript";
import { java as H } from "@codemirror/lang-java";
import { go as U } from "@codemirror/lang-go";
import { cpp as W } from "@codemirror/lang-cpp";
import { swift as G } from "@codemirror/legacy-modes/mode/swift";
import { tags as K } from "@lezer/highlight";
//#region src/components/code-pad/languages.ts
var q = [
	{
		value: "python",
		label: "Python"
	},
	{
		value: "javascript",
		label: "JavaScript"
	},
	{
		value: "typescript",
		label: "TypeScript"
	},
	{
		value: "java",
		label: "Java"
	},
	{
		value: "go",
		label: "Go"
	},
	{
		value: "cpp",
		label: "C++"
	},
	{
		value: "swift",
		label: "Swift"
	}
];
function J(e) {
	return typeof e == "string" && q.some((t) => t.value === e);
}
var Y = null;
function X(e, t) {
	let n = t && Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
	if (n) return n();
	switch (e) {
		case "python": return B();
		case "javascript": return V();
		case "typescript": return V({ typescript: !0 });
		case "java": return H();
		case "go": return U();
		case "cpp": return W();
		case "swift": return Y ??= F.define(G), Y;
		default: return [];
	}
}
//#endregion
//#region src/components/code-pad/theme.ts
var te = "var(--font-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)", ne = "var(--font-sans, system-ui, sans-serif)", re = "color-mix(in srgb, var(--color-primary) 22%, transparent)", ie = "color-mix(in srgb, var(--color-primary) 5%, transparent)", ae = C.theme({
	"&": {
		height: "100%",
		color: "var(--color-text-primary)",
		backgroundColor: "var(--color-surface)"
	},
	"&.cm-focused": { outline: "none" },
	".cm-scroller": {
		fontFamily: te,
		lineHeight: "1.6"
	},
	".cm-content": {
		caretColor: "var(--color-text-primary)",
		paddingBlock: "8px"
	},
	".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--color-text-primary)" },
	"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": { backgroundColor: re },
	".cm-activeLine": { backgroundColor: ie },
	".cm-gutters": {
		backgroundColor: "var(--color-surface-panel)",
		color: "var(--color-text-tertiary)",
		borderRight: "1px solid var(--color-border)"
	},
	".cm-activeLineGutter": {
		backgroundColor: ie,
		color: "var(--color-text-secondary)"
	},
	".cm-lineNumbers .cm-gutterElement": { paddingInline: "8px 10px" },
	"&.cm-focused .cm-matchingBracket": {
		backgroundColor: "color-mix(in srgb, var(--color-success) 20%, transparent)",
		outline: "1px solid color-mix(in srgb, var(--color-success) 45%, transparent)"
	},
	"&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "color-mix(in srgb, var(--color-danger) 18%, transparent)" },
	".cm-placeholder": { color: "var(--color-text-tertiary)" },
	".cm-ySelectionInfo": {
		fontFamily: ne,
		fontSize: "10px",
		fontWeight: "600",
		lineHeight: "1.4",
		color: "white",
		padding: "0 4px",
		borderRadius: "3px 3px 3px 0",
		top: "-1.45em",
		opacity: "0.85"
	},
	".cm-ySelectionCaret:hover > .cm-ySelectionInfo": { opacity: "1" }
}), oe = P.define([
	{
		tag: [
			K.keyword,
			K.controlKeyword,
			K.moduleKeyword,
			K.operatorKeyword,
			K.definitionKeyword,
			K.modifier
		],
		color: "var(--color-accent-fg)"
	},
	{
		tag: [
			K.string,
			K.special(K.string),
			K.regexp,
			K.character
		],
		color: "var(--color-success-fg)"
	},
	{
		tag: [
			K.number,
			K.bool,
			K.null,
			K.atom,
			K.unit
		],
		color: "var(--color-warning-fg)"
	},
	{
		tag: [
			K.comment,
			K.lineComment,
			K.blockComment,
			K.docComment
		],
		color: "var(--color-text-tertiary)",
		fontStyle: "italic"
	},
	{
		tag: [
			K.function(K.variableName),
			K.function(K.propertyName),
			K.definition(K.function(K.variableName))
		],
		color: "var(--color-info-fg)"
	},
	{
		tag: [
			K.typeName,
			K.className,
			K.namespace,
			K.definition(K.typeName)
		],
		color: "var(--color-primary-fg)"
	},
	{
		tag: [
			K.meta,
			K.annotation,
			K.processingInstruction
		],
		color: "var(--color-warning-fg)"
	},
	{
		tag: [
			K.operator,
			K.punctuation,
			K.separator,
			K.bracket
		],
		color: "var(--color-text-secondary)"
	},
	{
		tag: [K.propertyName, K.attributeName],
		color: "var(--color-text-primary)"
	},
	{
		tag: K.invalid,
		color: "var(--color-danger-fg)"
	},
	{
		tag: K.strong,
		fontWeight: "600"
	},
	{
		tag: K.emphasis,
		fontStyle: "italic"
	}
]), se = R(oe), ce = b.define(), le = b.define();
function ue(e) {
	return e.annotation(le) ? "insert" : e.isUserEvent("input.paste") ? "paste" : e.isUserEvent("input.drop") ? "drop" : e.isUserEvent("input") ? "type" : e.isUserEvent("delete") ? "delete" : e.isUserEvent("undo") ? "undo" : e.isUserEvent("redo") ? "redo" : e.isUserEvent("move") ? "move" : "other";
}
var de = [
	"input",
	"delete",
	"undo",
	"redo",
	"move"
], fe = S.changeFilter.of((e) => !(e.startState.readOnly && de.some((t) => e.isUserEvent(t))));
function pe(e) {
	return e ? [
		S.readOnly.of(!0),
		C.editable.of(!1),
		C.contentAttributes.of({
			tabindex: "0",
			"aria-readonly": "true"
		})
	] : [];
}
function me(e) {
	return e ? k(e) : [];
}
function he(e) {
	let t = Infinity, n = 0, r = 0, i = 0;
	return e.iterChanges((e, a, o, s, c) => {
		t = Math.min(t, e), n += c.length, r += a - e, i += c.length > 0 ? c.lines : 0;
	}), {
		from: Number.isFinite(t) ? t : 0,
		inserted: n,
		deleted: r,
		lines: i
	};
}
function Z({ ydoc: t, ytext: n, textName: r = "code", provider: i = null, user: a, defaultValue: o = "", value: s, onChange: c, language: l = "python", languages: u, extensions: p, readOnly: m = !1, placeholder: g, "aria-label": v = "Code", onPaste: b, onLocalEdit: k, variant: P = "framed", autoFocus: F = !1, className: R, ref: B }) {
	let V = h(null), H = h(null), U = h({
		language: new x(),
		readOnly: new x(),
		placeholder: new x(),
		label: new x(),
		extensions: new x()
	}), W = h({
		onChange: c,
		onPaste: b,
		onLocalEdit: k,
		language: l,
		languages: u,
		extensions: p,
		readOnly: m,
		placeholder: g,
		ariaLabel: v,
		value: s,
		defaultValue: o,
		autoFocus: F
	});
	W.current = {
		onChange: c,
		onPaste: b,
		onLocalEdit: k,
		language: l,
		languages: u,
		extensions: p,
		readOnly: m,
		placeholder: g,
		ariaLabel: v,
		value: s,
		defaultValue: o,
		autoFocus: F
	};
	let G = ge(p), K = u && Object.prototype.hasOwnProperty.call(u, l) ? u[l] : void 0, q = n ?? (t ? t.getText(r) : null), J = i?.awareness ?? null;
	d(() => {
		let e = V.current;
		if (!e) return;
		let t = U.current, n = W.current, r = (e, t, n) => {
			let { from: r, inserted: i, deleted: a, lines: o } = he(e.changes), s = Date.now();
			W.current.onLocalEdit?.({
				kind: t,
				from: r,
				inserted: i,
				deleted: a,
				length: n,
				at: s
			}), (t === "paste" || t === "drop") && i > 0 && W.current.onPaste?.({
				characters: i,
				lines: o,
				from: r,
				at: s,
				via: t === "paste" ? "paste" : "drop"
			});
		}, i = null, a;
		q ? (i = new y.UndoManager(q), a = z(q, J, { undoManager: i })) : a = [j(), D.of(M)];
		let o = [
			O(),
			E(),
			T(),
			w(),
			L(),
			I(),
			se,
			ae,
			D.of([...A, N]),
			a,
			fe,
			t.language.of(X(n.language, n.languages)),
			t.readOnly.of(pe(n.readOnly)),
			t.placeholder.of(me(n.placeholder)),
			t.label.of(C.contentAttributes.of({ "aria-label": n.ariaLabel })),
			C.updateListener.of((e) => {
				if (e.docChanged) {
					for (let t of e.transactions) t.docChanged && t.annotation(ee) === void 0 && (t.annotation(ce) || r(t, ue(t), t.newDoc.length));
					W.current.onChange?.(e.state.doc.toString());
				}
			}),
			t.extensions.of(n.extensions ? [...n.extensions] : [])
		], s = q ? q.toString() : n.value ?? n.defaultValue, c = new C({
			parent: e,
			state: S.create({
				doc: s,
				extensions: o
			})
		});
		H.current = c;
		let l = null;
		if (q && i) {
			let e = i;
			l = (t, n) => {
				if (n.origin !== e) return;
				let r = 0, i = Infinity, a = 0, o = 0;
				for (let e of t.delta) e.retain && (r += e.retain), typeof e.insert == "string" && (i = Math.min(i, r), a += e.insert.length, r += e.insert.length), e.delete && (i = Math.min(i, r), o += e.delete);
				W.current.onLocalEdit?.({
					kind: e.undoing ? "undo" : "redo",
					from: Number.isFinite(i) ? i : 0,
					inserted: a,
					deleted: o,
					length: q.length,
					at: Date.now()
				});
			}, q.observe(l);
		}
		return n.autoFocus && c.focus(), () => {
			l && q && q.unobserve(l), c.destroy(), i?.destroy(), H.current === c && (H.current = null);
		};
	}, [q, J]), d(() => {
		if (!J || !a) return;
		let e = J.getLocalState()?.user ?? {};
		J.setLocalStateField("user", {
			...e,
			name: a.name,
			color: a.color,
			colorLight: a.colorLight ?? `color-mix(in srgb, ${a.color} 20%, transparent)`
		});
	}, [
		J,
		a?.name,
		a?.color,
		a?.colorLight
	]), d(() => {
		if (J) return () => {
			J.getLocalState() && J.setLocalStateField("cursor", null);
		};
	}, [J]);
	let Y = h({
		language: l,
		languageLoader: K,
		appExtensions: G
	});
	return d(() => {
		let e = Y.current;
		(e.language !== l || e.languageLoader !== K) && (Y.current = {
			...e,
			language: l,
			languageLoader: K
		}, H.current?.dispatch({ effects: U.current.language.reconfigure(X(l, W.current.languages)) }));
	}, [l, K]), d(() => {
		Y.current.appExtensions !== G && (Y.current = {
			...Y.current,
			appExtensions: G
		}, H.current?.dispatch({ effects: U.current.extensions.reconfigure(G ? [...G] : []) }));
	}, [G]), d(() => {
		H.current?.dispatch({ effects: U.current.readOnly.reconfigure(pe(m)) });
	}, [m]), d(() => {
		H.current?.dispatch({ effects: U.current.placeholder.reconfigure(me(g)) });
	}, [g]), d(() => {
		H.current?.dispatch({ effects: U.current.label.reconfigure(C.contentAttributes.of({ "aria-label": v })) });
	}, [v]), d(() => {
		let e = H.current;
		if (q || s === void 0 || !e) return;
		let t = e.state.doc.toString();
		t !== s && e.dispatch({
			changes: {
				from: 0,
				to: t.length,
				insert: s
			},
			annotations: ce.of(!0)
		});
	}, [s, q]), f(B, () => ({
		get view() {
			return H.current;
		},
		getText() {
			return H.current?.state.doc.toString() ?? "";
		},
		insertText(e, t = "cursor") {
			let n = H.current;
			if (!n) return;
			let r = n.state.doc.length, i = typeof t == "number" ? Math.max(0, Math.min(t, r)) : t === "start" ? 0 : t === "end" ? r : n.state.selection.main.head;
			n.dispatch({
				changes: {
					from: i,
					insert: e
				},
				selection: { anchor: i + e.length },
				annotations: le.of(!0),
				scrollIntoView: !0
			});
		},
		focus() {
			H.current?.focus();
		}
	}), []), /* @__PURE__ */ _("div", {
		ref: V,
		"data-testid": "code-pad",
		"data-language": l,
		"data-readonly": m ? "true" : void 0,
		"data-shared": q ? "true" : void 0,
		className: e("relative flex min-h-0 min-w-0 flex-col overflow-hidden bg-surface font-code text-[13px] [&>.cm-editor]:min-h-0 [&>.cm-editor]:flex-1", P === "framed" && "rounded-md border border-solid border-border", R)
	});
}
function ge(e) {
	let t = h(e), n = t.current;
	return n === e || n !== void 0 && e !== void 0 && n.length === e.length && n.every((t, n) => t === e[n]) || (t.current = e), t.current;
}
//#endregion
//#region src/components/code-pad/CodeRunOutput.tsx
var _e = {
	queued: {
		label: "Queued",
		tone: "neutral",
		announce: "The run is waiting to start."
	},
	compiling: {
		label: "Compiling",
		tone: "info",
		live: !0,
		announce: "The code is compiling."
	},
	running: {
		label: "Running",
		tone: "info",
		live: !0,
		announce: "The code is running."
	},
	succeeded: {
		label: "Finished",
		tone: "success",
		announce: "The run finished."
	},
	failed: {
		label: "Failed",
		tone: "danger",
		announce: "The run failed."
	},
	compile_error: {
		label: "Didn't compile",
		tone: "danger",
		announce: "The code didn't compile."
	},
	timed_out: {
		label: "Timed out",
		tone: "warning",
		announce: "The run took too long and was stopped."
	},
	memory_exceeded: {
		label: "Out of memory",
		tone: "warning",
		announce: "The run used too much memory and was stopped."
	},
	cancelled: {
		label: "Cancelled",
		tone: "neutral",
		announce: "The run was cancelled."
	},
	internal_error: {
		label: "Couldn't run",
		tone: "danger",
		announce: "The code couldn't be run. Try again."
	},
	runner_unavailable: {
		label: "Runner did not start",
		tone: "danger",
		announce: "The runner did not start the program. Try again."
	}
};
function ve(e) {
	return _e[e]?.label ?? String(e);
}
function ye(e) {
	switch (e) {
		case "queued": return "Waiting to start.";
		case "compiling": return "Compiling…";
		case "running": return "Running. Nothing printed yet.";
		case "cancelled": return "The run was cancelled before it printed anything.";
		default: return "The program printed nothing.";
	}
}
function be(e) {
	return e < 1e3 ? `${Math.round(e)} ms` : e < 6e4 ? `${(e / 1e3).toFixed(2)} s` : `${Math.floor(e / 6e4)} min ${Math.round(e % 6e4 / 1e3)} s`;
}
function xe(e) {
	let t = e.replace(/\r\n?/g, "\n").split("\n");
	return t.length > 1 && t[t.length - 1] === "" && t.pop(), t;
}
var Se = {
	compile: "Compiler output",
	stdout: "Output",
	stderr: "Error output"
};
function Q(e, t, n) {
	let r = e === "stderr", a = [{
		id: `${e}-label`,
		message: /* @__PURE__ */ _(i, {
			size: "xs",
			weight: "semibold",
			tone: r ? "danger" : "secondary",
			"data-testid": `code-run-${e}-label`,
			children: Se[e]
		})
	}];
	return xe(t).forEach((t, n) => {
		a.push({
			id: `${e}-${n}`,
			level: r ? "error" : void 0,
			message: r ? /* @__PURE__ */ _(i, {
				tone: "danger",
				children: t || " "
			}) : t || " "
		});
	}), n && a.push({
		id: `${e}-cut`,
		message: /* @__PURE__ */ _(i, {
			size: "xs",
			tone: "tertiary",
			"data-testid": `code-run-${e}-cut`,
			children: "Cut at the output limit; the rest was not kept."
		})
	}), a;
}
function Ce({ status: n, stdout: o = "", stderr: l = "", compileOutput: u = "", truncated: d, exitCode: f, timeMs: p, peakMemoryMb: m, runBy: h, languageLabel: g, runtimeVersion: y, follow: b = !0, emptyMessage: x = "Nothing has been run yet.", actions: S, variant: C = "framed", className: w, "data-testid": T = "code-run-output" }) {
	let E = n ? _e[n] ?? {
		label: String(n),
		tone: "neutral",
		announce: String(n)
	} : null, D = n ? [
		...u ? Q("compile", u, !1) : [],
		...o || d?.stdout ? Q("stdout", o, !!d?.stdout) : [],
		...l || d?.stderr ? Q("stderr", l, !!d?.stderr) : []
	] : [], O = [g, y].filter(Boolean).join(" "), k = [];
	return h && k.push(h.startsWith("Run by") ? h : `Run by ${h}`), O && k.push(O), typeof p == "number" && Number.isFinite(p) && k.push(be(p)), typeof m == "number" && Number.isFinite(m) && k.push(`${Math.round(m)} MB`), typeof f == "number" && k.push(`Exit code ${f}`), /* @__PURE__ */ v(a, {
		"data-testid": T,
		"data-status": n ?? void 0,
		"data-variant": C,
		className: e("flex min-h-0 min-w-0 flex-col", C === "flush" && "rounded-none border-0 bg-transparent", w),
		children: [
			/* @__PURE__ */ v(r, {
				gap: "sm",
				align: "center",
				justify: "between",
				wrap: !1,
				"data-testid": `${T}-header`,
				className: "min-w-0 shrink-0 border-b border-[var(--color-border)] px-3 py-2",
				children: [/* @__PURE__ */ v(r, {
					gap: "sm",
					align: "center",
					wrap: !1,
					className: "min-w-0",
					children: [E ? /* @__PURE__ */ _(t, {
						tone: E.tone,
						size: "sm",
						dot: E.live ? "pulse" : "static",
						"data-testid": `${T}-status`,
						children: E.label
					}) : /* @__PURE__ */ _(i, {
						size: "sm",
						weight: "semibold",
						tone: "secondary",
						children: "Output"
					}), k.length > 0 && /* @__PURE__ */ _(i, {
						size: "xs",
						tone: "tertiary",
						tabular: !0,
						truncate: !0,
						"data-testid": `${T}-facts`,
						children: k.join(" · ")
					})]
				}), S && /* @__PURE__ */ _(r, {
					gap: "xs",
					align: "center",
					wrap: !1,
					className: "shrink-0",
					"data-testid": `${T}-actions`,
					children: S
				})]
			}),
			/* @__PURE__ */ _(s, {
				as: "div",
				"data-testid": `${T}-announcer`,
				children: /* @__PURE__ */ _("span", {
					role: "status",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: E ? E.announce : ""
				})
			}),
			/* @__PURE__ */ _(c, {
				lines: D,
				title: null,
				follow: b,
				announceLines: !1,
				showTimestamp: !1,
				showLevel: !1,
				showSource: !1,
				emptyMessage: n ? ye(n) : x,
				"data-testid": `${T}-log`,
				className: "min-h-0 flex-1 rounded-none border-0"
			})
		]
	});
}
//#endregion
//#region src/components/code-pad/CodePlayback.tsx
function we(e, t) {
	let n = 0, r = e.length - 1, i = -1;
	for (; n <= r;) {
		let a = n + r >> 1;
		e[a].atMs <= t ? (i = a, n = a + 1) : r = a - 1;
	}
	return i;
}
var Te = {
	question: "Question",
	run: "Run",
	paste: "Paste"
}, Ee = {
	question: "border-[var(--color-info-fg,#1d4ed8)] text-[var(--color-info-fg,#1d4ed8)]",
	run: "border-[var(--color-success-fg,#15803d)] text-[var(--color-success-fg,#15803d)]",
	paste: "border-[var(--color-warning-fg,#b45309)] text-[var(--color-warning-fg,#b45309)]"
};
function $(e) {
	return Te[e] ?? (e ? e.charAt(0).toUpperCase() + e.slice(1) : "Marker");
}
function De(e) {
	return $(e).charAt(0).toUpperCase();
}
var Oe = 24, ke = 24;
function Ae(e, t = Oe) {
	let n = [];
	return e.map((e) => {
		let r = n.findIndex((n) => e - n >= t);
		return r < 0 && (r = n.length), n[r] = e, r;
	});
}
function je(e, t) {
	if (e === t) return null;
	let n = 0, r = Math.min(e.length, t.length);
	for (; n < r && e.charCodeAt(n) === t.charCodeAt(n);) n++;
	let i = e.length, a = t.length;
	for (; i > n && a > n && e.charCodeAt(i - 1) === t.charCodeAt(a - 1);) i--, a--;
	return {
		from: n,
		to: i,
		insert: t.slice(n, a)
	};
}
function Me({ frames: t, markers: a = [], durationMs: s, timeMs: c, onTimeChange: f, language: y = "python", languages: b, formatTime: x = l, emptyMessage: S = "No code was written.", className: C, "data-testid": w = "code-playback" }) {
	let [T, E] = g(c ?? 0), D = Math.max(0, Number.isFinite(s) ? s : 0), O = Math.min(D, Math.max(0, c ?? T)), k = u((e) => {
		let t = Math.min(D, Math.max(0, e));
		c === void 0 && E(t), f?.(t);
	}, [
		D,
		c,
		f
	]), A = m(() => [...t].sort((e, t) => e.atMs - t.atMs), [t]), j = m(() => [...a].sort((e, t) => e.atMs - t.atMs), [a]), M = we(A, O), N = M >= 0 ? A[M] : null, P = N?.text ?? "", F = N?.language ?? y, I = h(null), L = A.length > 0;
	d(() => {
		let e = I.current?.view;
		if (!e) return;
		let t = je(e.state.doc.toString(), P);
		t && e.dispatch({ changes: t });
	}, [P, L]);
	let R = we(j, O), z = R >= 0 ? j[R] : null, [ee, B] = g(0), V = h([]), H = Math.min(ee, Math.max(0, j.length - 1)), U = (e, t) => {
		let n = -1;
		e.key === "ArrowRight" || e.key === "ArrowDown" ? n = Math.min(j.length - 1, t + 1) : e.key === "ArrowLeft" || e.key === "ArrowUp" ? n = Math.max(0, t - 1) : e.key === "Home" ? n = 0 : e.key === "End" && (n = j.length - 1), !(n < 0) && (e.preventDefault(), B(n), V.current[n]?.focus());
	}, W = (e) => D > 0 ? Math.min(100, Math.max(0, e / D * 100)) : 0, G = h(null), [K, q] = g(0), J = j.length > 0;
	p(() => {
		let e = G.current;
		if (!e) return;
		let t = () => q(e.getBoundingClientRect().width);
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [J]);
	let Y = m(() => K > 0 && D > 0 ? Ae(j.map((e) => Math.min(D, Math.max(0, e.atMs)) / D * K)) : j.map(() => 0), [
		j,
		K,
		D
	]), X = Y.reduce((e, t) => Math.max(e, t + 1), 1), te = D > 2e4 ? 1e3 : 100;
	return /* @__PURE__ */ v(n, {
		gap: "sm",
		"data-testid": w,
		className: e("min-h-0 min-w-0", C),
		children: [L ? /* @__PURE__ */ _(Z, {
			ref: I,
			readOnly: !0,
			defaultValue: P,
			language: F,
			languages: b,
			"aria-label": "Code playback",
			className: "min-h-0 flex-1"
		}) : /* @__PURE__ */ _(n, {
			gap: "none",
			align: "center",
			justify: "center",
			"data-testid": `${w}-empty`,
			className: "min-h-0 flex-1 rounded-md border border-border py-8",
			children: /* @__PURE__ */ _(i, {
				size: "sm",
				tone: "tertiary",
				children: S
			})
		}), /* @__PURE__ */ v(n, {
			gap: "xs",
			"data-testid": `${w}-timeline`,
			className: "shrink-0",
			children: [
				j.length > 0 && /* @__PURE__ */ _("div", {
					ref: G,
					role: "group",
					"aria-label": "Moments",
					"data-testid": `${w}-markers`,
					"data-rows": X,
					className: "relative mx-2 h-6",
					style: X > 1 ? { height: `${(X - 1) * ke + 24}px` } : void 0,
					children: j.map((t, n) => {
						let r = $(t.kind), i = `${r}: ${t.label}${t.detail ? `. ${t.detail}` : ""}, at ${x(t.atMs)}`;
						return /* @__PURE__ */ _("button", {
							ref: (e) => {
								V.current[n] = e;
							},
							type: "button",
							"data-ui-part": "",
							"data-testid": `${w}-marker`,
							"data-kind": t.kind,
							"data-row": Y[n] ?? 0,
							"data-passed": t.atMs <= O ? "true" : void 0,
							tabIndex: n === H ? 0 : -1,
							"aria-label": i,
							title: `${r}: ${t.label}${t.detail ? ` (${t.detail})` : ""} at ${x(t.atMs)}`,
							onClick: () => {
								B(n), k(t.atMs);
							},
							onFocus: () => B(n),
							onKeyDown: (e) => U(e, n),
							className: e("absolute top-0 flex h-5 min-w-5 -translate-x-1/2 cursor-pointer items-center justify-center rounded border border-solid bg-surface px-1 text-xs font-semibold leading-none", "outline-none focus-visible:ring-2 focus-visible:ring-primary", Ee[t.kind] ?? "border-border text-text-secondary"),
							"data-reached": t.atMs <= O ? "" : void 0,
							style: Y[n] ? {
								left: `${W(t.atMs)}%`,
								top: `${Y[n] * ke}px`
							} : { left: `${W(t.atMs)}%` },
							children: De(t.kind)
						}, `${t.atMs}-${n}`);
					})
				}),
				/* @__PURE__ */ _(o, {
					value: O,
					onChange: k,
					min: 0,
					max: D,
					step: te,
					readout: !1,
					"aria-label": "Time in the code",
					"aria-valuetext": `${x(O)} of ${x(D)}`,
					"data-testid": `${w}-slider`
				}),
				/* @__PURE__ */ v(r, {
					gap: "sm",
					justify: "between",
					wrap: !1,
					className: "min-w-0",
					children: [/* @__PURE__ */ v(i, {
						size: "xs",
						tone: "secondary",
						tabular: !0,
						"data-testid": `${w}-time`,
						children: [
							x(O),
							" / ",
							x(D)
						]
					}), z && /* @__PURE__ */ v(i, {
						size: "xs",
						tone: "tertiary",
						truncate: !0,
						"data-testid": `${w}-current`,
						children: [
							$(z.kind),
							": ",
							z.label,
							" at ",
							x(z.atMs)
						]
					})]
				})
			]
		})]
	});
}
//#endregion
export { q as CODE_PAD_LANGUAGES, Z as CodePad, Me as CodePlayback, Ce as CodeRunOutput, De as codePlaybackMarkerLetter, Ae as codePlaybackMarkerRows, ve as codeRunStatusLabel, J as isCodePadLanguage };
