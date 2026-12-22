import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { t as r } from "./Text-CNzUNZwm.js";
import { t as i } from "./useEventCallback-Cwx9QVSi.js";
import { t as a } from "./IconButton-DBa7thdk.js";
import { H as o, Ot as s, T as c, W as l, X as u, bt as d, ft as f, g as p, h as m, k as h, kt as g, p as _, r as v, st as y } from "./Icons-CnBzfq1Z.js";
import { t as b } from "./Tooltip-Bx4hHU7Y.js";
import { t as x } from "./Input-CGBClXJ7.js";
import { t as S } from "./Select-BaRPIyTU.js";
import { t as C } from "./InlinePopover-DdtJXDV7.js";
import { t as w } from "./SearchInput-OINATXPH.js";
import { t as T } from "./DropdownMenu-g9hDTieS.js";
import { t as E } from "./EmptyState-_WDGFWXI.js";
import { t as D } from "./luminance-BflDzj1L.js";
import { n as ee } from "./VisuallyHidden-CVFiyXyk.js";
import { t as O } from "./LiveRegion-DOMNUSPR.js";
import { t as te } from "./TagEditor-XwuN89pL.js";
import { n as k, t as A } from "./PopoverForm-CVTgk2w5.js";
import { t as ne } from "./Checkbox-d83oaTYq.js";
import { t as re } from "./useMediaQuery-C6fnvMZE.js";
import { n as ie, r as ae } from "./dateOnly-BDQyhFoZ.js";
import { memo as j, useCallback as M, useEffect as oe, useId as se, useLayoutEffect as ce, useMemo as N, useRef as P, useState as F } from "react";
import { Fragment as I, jsx as L, jsxs as R } from "react/jsx-runtime";
import { flushSync as le } from "react-dom";
//#region src/components/sheet/sheetParts.ts
var z = "data-sheet-part", B = (e) => ({ [z]: e }), V = [{
	op: "empty",
	label: "is empty",
	input: "none"
}, {
	op: "not-empty",
	label: "is not empty",
	input: "none"
}], ue = new Intl.NumberFormat(void 0, { maximumFractionDigits: 10 }), H = new Intl.DateTimeFormat(void 0, {
	day: "numeric",
	month: "short",
	year: "numeric"
}), de = (() => {
	let e = H.formatToParts(new Date(2026, 0, 2)).map((e) => e.type);
	return e.indexOf("day") < e.indexOf("month");
})();
function U(e) {
	let t = e.trim().replace(/[\s\u00a0]/g, "").replace(/^([-+]?[$€£¥]?)\((.+)\)$/, "$1-$2"), n = /^([-+]?)[$€£¥]?([-+]?(?:\d{1,3}(?:,\d{3})+(?:\.\d*)?|\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%?)$/i.exec(t);
	if (!n) return null;
	let r = Number(`${n[1]}${n[2].replaceAll(",", "")}`);
	return Number.isFinite(r) ? n[3] ? r / 100 : r : null;
}
function fe(e, t = /* @__PURE__ */ new Date()) {
	let n = e.trim(), r = ae(/^\d{4}-\d{2}-\d{2}(T|$)/.test(n) ? n : null);
	if (r) return ie(r);
	let i = /^(\d{1,4})[/.-](\d{1,2})[/.-](\d{1,4})$/.exec(n);
	if (i) {
		let [e, t, n] = [
			Number(i[1]),
			Number(i[2]),
			Number(i[3])
		];
		if (i[1].length === 4) return W(e, t, n);
		let r = i[3].length <= 2 ? 2e3 + n : n;
		return e > 12 || t <= 12 && de ? W(r, t, e) : W(r, e, t);
	}
	if (/\d/.test(n) && /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i.test(n)) {
		let e = new Date(/\b\d{4}\b/.test(n) ? n : `${n} ${t.getFullYear()}`);
		if (!Number.isNaN(e.getTime())) return ie(e);
	}
	return null;
}
function W(e, t, n) {
	let r = `${String(e).padStart(4, "0")}-${String(t).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
	return ae(r) ? r : null;
}
function G(e) {
	let t = e.trim().toLowerCase();
	return [
		"true",
		"yes",
		"y",
		"x",
		"1",
		"✓"
	].includes(t) ? !0 : ![
		"false",
		"no",
		"n",
		"0"
	].includes(t) && null;
}
function K(e) {
	return e === null ? "" : typeof e == "boolean" ? e ? "TRUE" : "FALSE" : String(e);
}
var q = (e) => `“${K(e)}”`, pe = [
	"info",
	"success",
	"caution",
	"accent",
	"neutral",
	"warning",
	"danger"
], me = {
	text: {
		label: "Text",
		width: 160,
		align: "left",
		sortLabels: {
			asc: "Sort A to Z",
			desc: "Sort Z to A"
		},
		filters: [
			{
				op: "contains",
				label: "contains",
				input: "text"
			},
			{
				op: "is",
				label: "is",
				input: "text"
			},
			{
				op: "is-not",
				label: "is not",
				input: "text"
			},
			...V
		],
		edit: "text",
		parse: (e) => e === "" ? null : e,
		format: (e) => typeof e == "number" ? ue.format(e) : K(e),
		problem: () => null
	},
	number: {
		label: "Number",
		width: 120,
		align: "right",
		sortLabels: {
			asc: "Sort smallest first",
			desc: "Sort largest first"
		},
		filters: [
			{
				op: "gt",
				label: "is more than",
				input: "number"
			},
			{
				op: "lt",
				label: "is less than",
				input: "number"
			},
			{
				op: "is",
				label: "is",
				input: "number"
			},
			{
				op: "is-not",
				label: "is not",
				input: "number"
			},
			...V
		],
		edit: "text",
		parse: (e) => e.trim() === "" ? null : U(e) ?? e,
		format: (e) => typeof e == "number" ? ue.format(e) : K(e),
		problem: (e) => e === null || typeof e == "number" ? null : `${q(e)} is not a number`
	},
	date: {
		label: "Date",
		width: 130,
		align: "left",
		sortLabels: {
			asc: "Sort oldest first",
			desc: "Sort newest first"
		},
		filters: [
			{
				op: "gt",
				label: "is after",
				input: "date"
			},
			{
				op: "lt",
				label: "is before",
				input: "date"
			},
			{
				op: "is",
				label: "is on",
				input: "date"
			},
			...V
		],
		edit: "text",
		parse: (e) => e.trim() === "" ? null : fe(e) ?? e,
		format: (e) => {
			let t = typeof e == "string" && fe(e) === e ? ae(e) : null;
			return t ? H.format(t) : K(e);
		},
		problem: (e) => e === null || typeof e == "string" && fe(e) === e ? null : `${q(e)} is not a date. Type it like 2026-03-04`
	},
	choice: {
		label: "Choice",
		width: 140,
		align: "left",
		sortLabels: {
			asc: "Sort A to Z",
			desc: "Sort Z to A"
		},
		filters: [
			{
				op: "one-of",
				label: "is",
				input: "choices"
			},
			{
				op: "contains",
				label: "contains",
				input: "text"
			},
			...V
		],
		edit: "choices",
		parse: (e, t) => {
			let n = e.trim();
			return n === "" ? null : t.choices?.find((e) => e.toLowerCase() === n.toLowerCase()) ?? n;
		},
		format: K,
		problem: (e, t) => {
			let n = t.choices ?? [];
			return e === null || n.includes(K(e)) ? null : n.length > 0 ? `${q(e)} is not one of the choices: ${n.join(", ")}` : `${q(e)} is not a choice yet. Add it from the column menu`;
		},
		draw: (e, t) => {
			let r = (t.choices ?? []).indexOf(K(e));
			return e === null || r < 0 ? K(e) : /* @__PURE__ */ L(n, {
				size: "sm",
				tone: pe[r % pe.length],
				className: "max-w-full truncate",
				children: K(e)
			});
		}
	},
	check: {
		label: "Checkbox",
		width: 96,
		align: "center",
		sortLabels: {
			asc: "Sort unticked first",
			desc: "Sort ticked first"
		},
		filters: [{
			op: "is",
			label: "is ticked",
			input: "none",
			value: "true"
		}, {
			op: "is-not",
			label: "is not ticked",
			input: "none",
			value: "true"
		}],
		edit: "toggle",
		parse: (e) => e.trim() === "" ? null : G(e) ?? e,
		format: (e) => typeof e == "boolean" ? e ? "Yes" : "No" : K(e),
		problem: (e) => e === null || typeof e == "boolean" ? null : `${q(e)} is not yes or no`,
		draw: (t) => t !== null && typeof t != "boolean" ? K(t) : /* @__PURE__ */ L("span", {
			...B("check"),
			"aria-hidden": "true",
			className: e("inline-flex size-4 items-center justify-center rounded-sm border pointer-coarse:size-5", t ? "border-primary bg-primary text-on-primary" : "border-border-emphasis bg-surface"),
			children: t && /* @__PURE__ */ L(_, { size: 12 })
		})
	}
}, he = Object.keys(me);
function J(e) {
	return me[e.type];
}
function ge(e) {
	return e.width ?? J(e).width;
}
function _e(e, t) {
	return t.startsWith("=") ? t : J(e).parse(t, e);
}
//#endregion
//#region src/components/sheet/sheetFilters.ts
var ve = {
	sort: [],
	filters: [],
	query: ""
}, ye = {
	is: "is",
	"is-not": "is not",
	contains: "contains",
	gt: "is more than",
	lt: "is less than",
	empty: "is empty",
	"not-empty": "is not empty",
	"one-of": "is"
};
function be(e, t) {
	return J(e).filters.find((e) => e.op === t.op && (e.value === void 0 || e.value === t.value));
}
function xe(e, t) {
	let n = be(e, t), r = `${e.title} ${n?.label ?? ye[t.op]}`;
	return n?.input === "none" || t.value === void 0 ? r : Array.isArray(t.value) ? `${r} ${t.value.join(" or ")}` : `${r} ${J(e).format(t.value)}`;
}
function Se(e, t) {
	return J(e).sortLabels[t.dir].replace(/^Sort /, `${e.title}, `);
}
var Ce = (e) => e.op === "gt" || e.op === "lt";
function we(e, t) {
	return [...e.filter((e) => e.colId !== t.colId || Ce(e) && Ce(t) && e.op !== t.op), t];
}
function Te(e, t) {
	return e.filter((e) => e.colId !== t);
}
//#endregion
//#region src/components/sheet/SheetColumnForms.tsx
function Ee(e, t, n) {
	switch (e) {
		case "choices": return n.length > 0 ? n : void 0;
		case "number": return U(t) ?? void 0;
		default: return t.trim() || void 0;
	}
}
function De({ column: e, anchor: t, current: n, onApply: i, onClose: a }) {
	let { filters: o } = J(e), [s, c] = F(() => Math.max(0, o.indexOf((n && be(e, n)) ?? o[0]))), [l, u] = F(() => n === void 0 || Array.isArray(n.value) ? "" : K(n.value ?? null)), [d, f] = F(() => Array.isArray(n?.value) ? n.value : []), p = o[s], m = p.input === "none" ? p.value : Ee(p.input, l, d), h = p.input === "none" || m !== void 0;
	return /* @__PURE__ */ R(k, {
		open: !0,
		anchor: t,
		title: `Filter ${e.title}`,
		submitLabel: "Apply",
		submitDisabled: !h,
		onSubmit: () => {
			i(m === void 0 ? {
				colId: e.id,
				op: p.op
			} : {
				colId: e.id,
				op: p.op,
				value: m
			}), a();
		},
		onClose: a,
		width: "sm",
		"data-testid": "sheet-filter-form",
		children: [
			/* @__PURE__ */ L(S, {
				size: "sm",
				"aria-label": "Condition",
				value: String(s),
				options: o.map((e, t) => ({
					value: String(t),
					label: e.label
				})),
				onChange: (e) => c(Number(e.target.value))
			}),
			p.input === "choices" && /* @__PURE__ */ R("div", {
				role: "group",
				"aria-label": "Choices",
				className: "uic-menu-group-scroll flex flex-col gap-1.5",
				children: [(e.choices ?? []).map((e) => /* @__PURE__ */ R("label", {
					className: "flex cursor-pointer items-center gap-2 text-sm text-text-primary",
					children: [/* @__PURE__ */ L(ne, {
						checked: d.includes(e),
						onChange: (t) => f((n) => t ? [...n, e] : n.filter((t) => t !== e))
					}), e]
				}, e)), (e.choices ?? []).length === 0 && /* @__PURE__ */ L(r, {
					size: "xs",
					tone: "tertiary",
					children: "This column has no choices yet"
				})]
			}),
			(p.input === "text" || p.input === "number" || p.input === "date") && /* @__PURE__ */ L(x, {
				size: "sm",
				type: p.input === "date" ? "date" : "text",
				inputMode: p.input === "number" ? "decimal" : void 0,
				"aria-label": "Value",
				value: l,
				onChange: (e) => u(e.target.value)
			})
		]
	});
}
function Oe({ column: e, anchor: t, onSave: n, onClose: r }) {
	let [i, a] = F(e.choices ?? []);
	return /* @__PURE__ */ L(k, {
		open: !0,
		anchor: t,
		title: `Choices of ${e.title}`,
		submitLabel: "Save",
		onSubmit: () => {
			n(i), r();
		},
		onClose: r,
		"data-testid": "sheet-choices-form",
		children: /* @__PURE__ */ L(A, {
			label: "Choices",
			hint: "Press Enter after each one",
			children: /* @__PURE__ */ L(te, {
				value: i,
				onChange: a,
				lowercase: !1,
				placeholder: "Add a choice"
			})
		})
	});
}
//#endregion
//#region src/components/sheet/sheetRange.ts
var Y = (e, t, n) => Math.max(t, Math.min(n, e));
function ke(e, t) {
	return {
		top: Math.min(e.row, t.row),
		left: Math.min(e.col, t.col),
		bottom: Math.max(e.row, t.row),
		right: Math.max(e.col, t.col)
	};
}
var X = (e) => e.bottom - e.top + 1, Ae = (e) => e.right - e.left + 1, je = (e) => X(e) * Ae(e), Me = (e, t) => t >= e.top && t <= e.bottom;
function Ne(e, t, n, r) {
	let [i, a] = [X(e), Ae(e)], [o, s] = [t.row - e.top, t.col - e.left], c = ((n === "row" ? o * a + s : s * i + o) + r + i * a) % (i * a);
	return n === "row" ? {
		row: e.top + Math.floor(c / a),
		col: e.left + c % a
	} : {
		row: e.top + c % i,
		col: e.left + Math.floor(c / i)
	};
}
function Z(e, t, n, r) {
	let i = t === 1 ? n - 1 : 0;
	if (e === i) return e;
	let a = e + t, o = r(e) && r(a);
	for (; a !== i && r(a + (o ? t : 0)) === o;) a += t;
	return a;
}
//#endregion
//#region src/components/sheet/sheetTypes.ts
function Pe(e) {
	return typeof e == "object" && !!e;
}
//#endregion
//#region src/components/sheet/sheetEdits.ts
function Fe({ snapshot: e }, t, n) {
	let r = e.cell(t, n);
	if (r?.f !== void 0) return r.f;
	let i = K(r?.v ?? null);
	return i.startsWith("=") ? `'${i}` : i;
}
function Ie({ snapshot: e, evaluate: t }, n, r) {
	let i = e.cell(n, r);
	return i?.f !== void 0 && t ? t(n, r) : i?.v ?? null;
}
function Le(e, t) {
	return Pe(e) ? e.message : J(t).problem(e, t);
}
var Re = (e) => `#${e.error.toUpperCase()}`;
function ze(e, t) {
	let n = [], r = [], i = e.snapshot.columns.slice(t.left, t.right + 1);
	for (let a = t.top; a <= t.bottom; a++) {
		let t = e.rowIds[a];
		n.push(i.map((n) => {
			let r = Ie(e, t, n.id);
			return Pe(r) ? Re(r) : K(r);
		})), r.push(i.map((n) => Fe(e, t, n.id)));
	}
	return {
		results: n,
		sources: r
	};
}
function Be({ snapshot: e, rowIds: t }, n, r) {
	let i = Math.max(...r.map((e) => e.length)), a = X(n) % r.length === 0 && Ae(n) % i === 0, o = a ? X(n) : r.length, s = a ? Ae(n) : i, c = e.columns.slice(n.left, n.left + s), l = [], u = [];
	for (let e = 0; e < o; e++) {
		let a = c.flatMap((t, n) => {
			let a = r[e % r.length][n % i];
			return t.readOnly || a === void 0 ? [] : [{
				colId: t.id,
				value: _e(t, a)
			}];
		}), o = t[n.top + e];
		o === void 0 ? u.push(a) : l.push(...a.map((e) => ({
			rowId: o,
			...e
		})));
	}
	return {
		edits: l,
		extraRows: u,
		covers: {
			top: n.top,
			left: n.left,
			bottom: Math.min(n.top + o, t.length) - 1,
			right: n.left + c.length - 1
		},
		droppedColumns: s - c.length
	};
}
function Ve({ snapshot: e, rowIds: t }, n) {
	let r = e.columns.slice(n.left, n.right + 1).filter((e) => !e.readOnly);
	return t.slice(n.top, n.bottom + 1).flatMap((t) => r.filter((n) => Fe({ snapshot: e }, t, n.id) !== "").map((e) => ({
		rowId: t,
		colId: e.id,
		value: null
	})));
}
function He(e, t, n) {
	let { snapshot: r, rowIds: i } = e;
	return r.columns.slice(t.left, t.right + 1).filter((e) => !e.readOnly).flatMap((e) => {
		let a = i.slice(t.top, t.bottom + 1).map((t) => r.cell(t, e.id)), o = Ue(a.map((e) => e?.f === void 0 ? e?.v ?? null : null));
		return i.slice(t.bottom + 1, n + 1).map((t, n) => {
			let r = a[n % a.length], i = o === null ? r?.f ?? r?.v ?? null : We(a[a.length - 1]?.v + o * (n + 1));
			return {
				rowId: t,
				colId: e.id,
				value: i
			};
		});
	});
}
function Ue(e) {
	if (e.length < 2 || !e.every((e) => typeof e == "number")) return null;
	let t = We(e[1] - e[0]);
	return e.every((n, r) => r === 0 || We(n - e[r - 1]) === t) ? t : null;
}
var We = (e) => Number(e.toPrecision(12)), Ge = 5e4;
function Ke(e, t) {
	let n = {
		cells: X(t) * Ae(t),
		numbers: 0,
		sum: 0
	};
	if (n.cells > Ge) return n;
	let r = e.snapshot.columns.slice(t.left, t.right + 1);
	for (let i of e.rowIds.slice(t.top, t.bottom + 1)) for (let t of r) {
		let r = Ie(e, i, t.id);
		typeof r == "number" && (n.numbers += 1, n.sum += r);
	}
	return {
		...n,
		sum: We(n.sum)
	};
}
var qe = 50;
function Je(e, t) {
	let n = new Set(t.choices);
	for (let r of e.rowIds) {
		if (n.size >= qe) break;
		let i = K(e.cell(r, t.id)?.v ?? null).trim();
		i && n.add(i);
	}
	return [...n];
}
function Ye(e) {
	let t = new Set(e.map((e) => e.title.toLowerCase())), n = e.length + 1;
	for (; t.has(`column ${n}`);) n++;
	return `Column ${n}`;
}
//#endregion
//#region src/components/sheet/SheetCellEditor.tsx
var Xe = "data-sheet-line";
function Ze(e) {
	let t = e.relatedTarget;
	return t instanceof HTMLElement && t.hasAttribute("data-sheet-line") ? !1 : document.activeElement !== e.currentTarget;
}
function Qe(e, t, n = t.commitEdit) {
	if (e.nativeEvent.isComposing) return !1;
	if (e.key === "Escape") t.cancelEdit();
	else if (e.key === "Enter") n({
		along: "col",
		by: e.shiftKey ? -1 : 1
	});
	else if (e.key === "Tab") n({
		along: "row",
		by: e.shiftKey ? -1 : 1
	});
	else return !1;
	return e.preventDefault(), !0;
}
var $e = {
	ArrowUp: {
		along: "col",
		by: -1
	},
	ArrowDown: {
		along: "col",
		by: 1
	},
	ArrowLeft: {
		along: "row",
		by: -1
	},
	ArrowRight: {
		along: "row",
		by: 1
	}
};
function et({ edit: t, column: n, label: r, commands: i, onText: a }) {
	let o = P(null), s = se(), c = J(n).edit === "choices", l = n.choices ?? [], [u, d] = F(t.replace), f = c && u ? l.filter((e) => e.toLowerCase().includes(t.text.trim().toLowerCase())) : l, [p, m] = F(() => l.indexOf(t.text)), h = c && !t.text.startsWith("="), g = h ? f[p] ?? (u && t.text.trim() ? f[0] : void 0) : void 0;
	oe(() => {
		let e = o.current;
		e && (e.focus({ preventScroll: !0 }), e.setSelectionRange(e.value.length, e.value.length));
	}, []);
	let _ = (e) => {
		g !== void 0 && a(g), i.commitEdit(e);
	};
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(x, {
		ref: o,
		size: "sm",
		value: t.text,
		onChange: (e) => {
			d(!0), m(-1), a(e.target.value);
		},
		onKeyDown: (e) => {
			if (Qe(e, i, _)) return;
			if (h && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
				if (e.preventDefault(), f.length === 0) return;
				let t = g === void 0 ? -1 : f.indexOf(g), n = e.key === "ArrowDown" ? 1 : -1;
				return m(t < 0 && n < 0 ? f.length - 1 : (t + n + f.length) % f.length);
			}
			let n = $e[e.key];
			n && t.replace && !t.text.startsWith("=") && (e.preventDefault(), _(n));
		},
		onBlur: (e) => {
			Ze(e) && i.commitEdit();
		},
		onPointerDown: (e) => e.stopPropagation(),
		"aria-label": r,
		autoComplete: "off",
		spellCheck: !1,
		"data-testid": "sheet-cell-editor",
		...h ? {
			role: "combobox",
			"aria-expanded": !0,
			"aria-controls": s,
			"aria-autocomplete": "list",
			"aria-activedescendant": g === void 0 ? void 0 : `${s}-${f.indexOf(g)}`
		} : {},
		className: e("absolute left-0 top-0 z-[3] h-full w-auto min-w-full max-w-[24rem] rounded-none border-2 border-primary bg-surface px-1.5", "text-sm shadow-md [field-sizing:content] focus:border-primary focus:ring-0 pointer-coarse:text-base")
	}), /* @__PURE__ */ L(C, {
		trigger: o,
		open: h,
		onClose: () => i.commitEdit(),
		offset: 2,
		focusOnOpen: "none",
		escapeScope: "inside",
		trapFocus: !1,
		panelRole: "none",
		kind: "menu",
		className: "min-w-[10rem] rounded-lg p-1",
		"data-testid": "sheet-choices",
		children: /* @__PURE__ */ R("div", {
			role: "listbox",
			id: s,
			"aria-label": `${n.title} choices`,
			className: "uic-menu-scroll",
			children: [f.map((t, r) => /* @__PURE__ */ L("div", {
				role: "option",
				id: `${s}-${r}`,
				"aria-selected": t === g,
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => {
					a(t), i.commitEdit(), i.focusGrid();
				},
				className: e("flex cursor-pointer items-center rounded px-2 py-1.5 text-sm text-text-primary hover:bg-surface-hover pointer-coarse:py-2.5", t === g && "bg-surface-hover"),
				children: J(n).draw?.(t, n) ?? t
			}, t)), f.length === 0 && /* @__PURE__ */ L("div", {
				className: "px-2 py-1.5 text-xs text-text-tertiary",
				children: l.length === 0 ? "No choices yet. Add them from the column menu." : "Not one of the choices"
			})]
		})
	})] });
}
//#endregion
//#region src/components/sheet/SheetFormulaLine.tsx
function tt({ place: e, text: t, locked: n, commands: i, onEnter: a, onText: o }) {
	return /* @__PURE__ */ R("div", {
		className: "flex h-8 items-center border-b border-border bg-surface",
		children: [
			/* @__PURE__ */ L(r, {
				size: "xs",
				weight: "medium",
				tone: "secondary",
				truncate: !0,
				className: "w-36 shrink-0 px-2 @max-[30rem]:w-24",
				"data-testid": "sheet-place",
				children: e
			}),
			/* @__PURE__ */ L("span", {
				"aria-hidden": "true",
				className: "border-l border-border px-2 font-code text-xs italic text-text-tertiary",
				children: "fx"
			}),
			/* @__PURE__ */ L(x, {
				size: "sm",
				value: t,
				readOnly: n,
				disabled: e === "",
				"aria-label": e === "" ? "Cell content" : `Content of ${e}`,
				autoComplete: "off",
				spellCheck: !1,
				[Xe]: "",
				"data-testid": "sheet-line",
				onFocus: a,
				onChange: (e) => o(e.target.value),
				onKeyDown: (e) => {
					Qe(e, i);
				},
				onBlur: (e) => {
					Ze(e) && i.commitEdit();
				},
				className: "h-full min-w-0 flex-1 rounded-none border-0 bg-surface px-1 text-sm focus:ring-0 pointer-coarse:text-base"
			})
		]
	});
}
var nt = (e) => e ? 40 : 32, rt = .4;
function it(e, { ownWidths: t, touch: n, gridWidth: r }) {
	let i = n ? 48 : 52, a = e.map((e, n) => {
		let i = t[e.id] ?? ge(e);
		return n === 0 && r > 0 ? Math.min(i, Math.max(96, Math.round(r * rt))) : i;
	}), o = [i];
	for (let e of a) o.push(o[o.length - 1] + e);
	return {
		rowHeight: nt(n),
		headerHeight: nt(n),
		gutter: i,
		widths: a,
		edges: o,
		frozen: i + (a[0] ?? 0),
		template: [i, ...a].map((e) => `${e}px`).join(" ")
	};
}
var at = (e) => Y(Math.round(e), 48, 640);
function ot(e, t, { row: n, col: r }) {
	let { top: i, left: a } = t;
	if (n >= 0) {
		let r = n * e.rowHeight, a = t.height - e.headerHeight;
		r < i ? i = r : r + e.rowHeight > i + a && (i = r + e.rowHeight - a);
	}
	return r > 0 && (e.edges[r] - e.frozen < a ? a = e.edges[r] - e.frozen : e.edges[r + 1] > a + t.width && (a = Math.min(e.edges[r + 1] - t.width, e.edges[r] - e.frozen))), {
		top: i,
		left: a
	};
}
function st(e, t, n, r, i) {
	let a = Y(Math.floor((r - e.headerHeight + t.top) / e.rowHeight), 0, i - 1), o = n < e.frozen ? n : n + t.left, s = e.edges.findIndex((e) => o < e);
	return {
		row: a,
		col: Y((s < 0 ? e.edges.length : s) - 1, 0, e.widths.length - 1)
	};
}
//#endregion
//#region src/components/sheet/SheetPeerMark.tsx
function ct({ peers: t, inside: n, corner: r }) {
	let [i] = t, a = t.map((e) => e.editing ? `${e.name}, typing` : e.name).join(" and ");
	return /* @__PURE__ */ R("span", {
		"data-sheet-peer": "",
		className: "pointer-events-none absolute inset-0 z-[1] border-2",
		style: { borderColor: i.color },
		children: [/* @__PURE__ */ R("span", {
			className: e("absolute max-w-[8rem] truncate px-1 text-[10px] leading-[13px] font-medium", r === "left" ? "left-[-2px]" : "right-[-2px]", n ? "top-[-2px]" : "top-[-14px] rounded-t-sm"),
			style: {
				background: i.color,
				color: D(i.color)
			},
			children: [
				i.name,
				t.length > 1 && ` +${t.length - 1}`,
				i.editing && " …"
			]
		}), /* @__PURE__ */ R("span", {
			className: "sr-only",
			children: [a, " here"]
		})]
	});
}
//#endregion
//#region src/components/sheet/SheetRow.tsx
function lt(e, t) {
	return !e || !Me(e, t) ? null : {
		left: e.left,
		right: e.right,
		top: t === e.top,
		bottom: t === e.bottom
	};
}
var ut = (e, t, n) => `${e}-${t}-${n}`, dt = (e, t) => `${e}\n${t}`, ft = {
	left: "justify-start",
	right: "justify-end text-right tabular-nums",
	center: "justify-center"
};
function pt({ uid: t, rowId: n, row: r, height: i, snapshot: a, evaluate: o, readOnly: s, activeCol: c, selected: l, filling: d, handleCol: f, edit: p, peers: m, changed: h, query: g, menu: _, commands: v, onText: y }) {
	let x = {
		top: r * i,
		height: i
	};
	return /* @__PURE__ */ R("div", {
		role: "row",
		"aria-rowindex": r + 2,
		"data-sheet-row": n,
		className: "absolute left-0 grid grid-cols-(--sheet-columns)",
		style: x,
		children: [/* @__PURE__ */ R("div", {
			role: "rowheader",
			"aria-colindex": 1,
			"data-row": r,
			"data-col": 0,
			...B("gutter"),
			className: e("sticky left-0 z-[2] flex select-none items-center border-b border-r border-border bg-surface-panel pl-1.5 text-xs tabular-nums text-text-tertiary", l && "bg-surface-emphasis font-medium text-text-primary"),
			children: [/* @__PURE__ */ L("span", {
				className: "min-w-0 flex-1 text-right",
				children: r + 1
			}), /* @__PURE__ */ L("span", {
				className: "flex w-5 shrink-0 justify-center",
				onMouseDown: (e) => e.preventDefault(),
				onPointerDown: (e) => e.stopPropagation(),
				onClick: (e) => e.stopPropagation(),
				children: _ && /* @__PURE__ */ L(T, {
					trigger: /* @__PURE__ */ L(u, {
						size: 14,
						className: "rotate-90"
					}),
					triggerLabel: `Row ${r + 1} actions`,
					triggerVariant: "link",
					triggerClassName: "h-5 w-4 p-0",
					triggerTabIndex: -1,
					triggerAttributes: { "data-sheet-row-menu": "" },
					sections: _,
					"data-testid": "sheet-row-menu"
				})
			})]
		}), a.columns.map((i, u) => {
			let _ = Ie({
				snapshot: a,
				evaluate: o
			}, n, i.id), x = Le(_, i), S = J(i), C = Pe(_) ? Re(_) : S.format(_), w = l !== null && u >= l.left && u <= l.right, T = !w && d !== null && u >= d.left && u <= d.right, E = w ? l : T ? d : null, D = u === c, ee = s || i.readOnly === !0, O = p?.colId === i.id ? p : null, te = m?.filter((e) => e.colId === i.id), k = g !== "" && C.toLowerCase().includes(g), A = O?.origin === "line" ? O.text : x ? C : S.draw && !Pe(_) ? S.draw(_, i) : C, ne = /* @__PURE__ */ L("span", {
				className: e("flex h-full min-w-0 items-center px-2", ft[S.align]),
				children: typeof A == "string" ? /* @__PURE__ */ L("span", {
					className: "truncate",
					children: A
				}) : A
			});
			return /* @__PURE__ */ R("div", {
				role: "gridcell",
				id: ut(t, r, u),
				"aria-colindex": u + 2,
				"aria-selected": w,
				"aria-readonly": ee || void 0,
				"aria-invalid": x !== null || void 0,
				"data-row": r,
				"data-col": u,
				...B("cell"),
				className: e("group/cell relative min-w-0 cursor-cell select-none border-b border-r border-border-subtle bg-surface text-sm text-text-primary hover:bg-surface-hover", u === 0 && "sticky left-(--sheet-gutter) z-[2] border-r-border-emphasis font-medium", i.readOnly && "bg-surface-inset text-text-secondary", k && "bg-warning-bg hover:bg-warning-bg", x !== null && "bg-danger-callout text-danger-fg hover:bg-danger-callout", O && "z-[3]"),
				children: [
					h?.has(dt(n, i.id)) && /* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						"data-sheet-changed": "",
						className: "sheet-cell-changed"
					}),
					x === null ? ne : /* @__PURE__ */ L(b, {
						content: x,
						triggerClassName: "block h-full min-w-0",
						placement: "bottom",
						children: ne
					}),
					x !== null && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						className: "absolute right-0 top-0 border-l-[7px] border-t-[7px] border-l-transparent border-t-danger"
					}), /* @__PURE__ */ R("span", {
						className: "sr-only",
						children: ["Error: ", x]
					})] }),
					S.edit === "toggle" && /* @__PURE__ */ L("span", {
						className: "sr-only",
						children: C || "No"
					}),
					E && /* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						className: e("pointer-events-none absolute inset-0 border-primary", w && !D && "bg-primary/10", T && "border-dashed", mt(E, u))
					}),
					D && /* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						"data-sheet-active": "",
						className: "pointer-events-none absolute inset-0 border-2 border-primary"
					}),
					te && te.length > 0 && /* @__PURE__ */ L(ct, {
						peers: te,
						inside: r === 0,
						corner: S.align === "left" ? "right" : "left"
					}),
					u === f && !O && /* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						title: "Drag down to fill",
						...B("fill"),
						className: e("absolute bottom-0 right-0 z-[1] size-2 cursor-crosshair touch-none border-l border-t border-surface bg-primary", "pointer-coarse:size-2.5 pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 pointer-coarse:after:content-[\"\"]")
					}),
					O?.origin === "cell" && /* @__PURE__ */ L(et, {
						edit: O,
						column: i,
						label: `${i.title}, row ${r + 1}`,
						commands: v,
						onText: y
					})
				]
			}, i.id);
		})]
	});
}
function mt(t, n) {
	return e(t.top && "border-t", t.bottom && "border-b", n === t.left && "border-l", n === t.right && "border-r");
}
var ht = (e, t) => e === t || e !== null && t !== null && e.left === t.left && e.right === t.right && e.top === t.top && e.bottom === t.bottom, gt = j(pt, (e, t) => Object.keys(t).every((n) => n === "selected" || n === "filling" ? ht(e[n], t[n]) : e[n] === t[n])), _t = {
	asc: "ascending",
	desc: "descending"
};
function vt({ uid: t, columns: n, height: r, view: i, readOnly: a, activeCol: o, selected: s, renaming: c, menuFor: u, onRenamed: d, onResizeStart: f, onResizeToFit: p }) {
	return /* @__PURE__ */ R("div", {
		role: "row",
		"aria-rowindex": 1,
		className: "grid grid-cols-(--sheet-columns)",
		style: { height: r },
		children: [/* @__PURE__ */ L("div", {
			role: "columnheader",
			"aria-colindex": 1,
			"data-row": -1,
			"data-col": 0,
			...B("corner"),
			className: "sticky left-0 z-[2] cursor-pointer border-b border-r border-border bg-surface-panel hover:bg-surface-hover",
			children: /* @__PURE__ */ L("span", {
				className: "sr-only",
				children: "Row number. Press to select everything"
			})
		}), n.map((n, r) => {
			let g = i.sort.findIndex((e) => e.colId === n.id), _ = i.sort[g], y = i.filters.some((e) => e.colId === n.id), b = r === o;
			return /* @__PURE__ */ R("div", {
				role: "columnheader",
				id: ut(t, -1, r),
				"aria-colindex": r + 2,
				"aria-sort": g === 0 ? _t[_.dir] : void 0,
				"data-row": -1,
				"data-col": r,
				"data-sheet-column": n.id,
				...B("header"),
				className: e("group relative flex min-w-0 select-none items-center gap-1 border-b border-r border-border bg-surface-panel pl-2 pr-1.5", "text-xs font-semibold text-text-secondary hover:bg-surface-hover", r === 0 && "sticky left-(--sheet-gutter) z-[2] border-r-border-emphasis", s && r >= s.left && r <= s.right && "bg-surface-emphasis text-text-primary"),
				children: [
					c === n.id ? /* @__PURE__ */ L(yt, {
						column: n,
						onDone: (e) => d(n, e)
					}) : /* @__PURE__ */ L("span", {
						className: "min-w-0 truncate",
						title: n.title,
						children: n.title
					}),
					n.readOnly && !a && /* @__PURE__ */ L(l, {
						size: 12,
						className: "shrink-0 text-text-tertiary",
						"aria-label": "Read only"
					}),
					_ && /* @__PURE__ */ R("span", {
						className: "flex shrink-0 items-center text-primary-fg",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ L(v, {
							size: 12,
							className: _.dir === "desc" ? "rotate-180" : void 0
						}), i.sort.length > 1 && g + 1]
					}),
					y && /* @__PURE__ */ R("span", {
						className: "flex shrink-0 text-primary-fg",
						children: [/* @__PURE__ */ L(h, { size: 12 }), /* @__PURE__ */ L("span", {
							className: "sr-only",
							children: ", filtered"
						})]
					}),
					/* @__PURE__ */ L("span", {
						className: e("absolute right-1.5 flex rounded bg-surface-hover opacity-0 group-hover:opacity-100 has-[[aria-expanded=true]]:opacity-100", "pointer-coarse:static pointer-coarse:ml-auto pointer-coarse:bg-transparent pointer-coarse:opacity-100", b && "opacity-100"),
						onMouseDown: (e) => e.preventDefault(),
						onPointerDown: (e) => e.stopPropagation(),
						onClick: (e) => e.stopPropagation(),
						children: /* @__PURE__ */ L(T, {
							trigger: /* @__PURE__ */ L(m, { size: 14 }),
							triggerLabel: `${n.title} column menu`,
							triggerVariant: "link",
							triggerClassName: "h-5 w-5 p-0",
							triggerTabIndex: -1,
							triggerAttributes: { "data-sheet-column-menu": String(r) },
							sections: u(n),
							align: "end",
							"data-testid": "sheet-column-menu"
						})
					}),
					b && /* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						"data-sheet-active": "",
						className: "pointer-events-none absolute inset-0 border-2 border-primary"
					}),
					/* @__PURE__ */ L("span", {
						"aria-hidden": "true",
						title: "Drag to resize, double-click to fit",
						"data-sheet-resize": n.id,
						onPointerDown: (e) => f(r, e),
						onClick: (e) => e.stopPropagation(),
						onDoubleClick: () => p(r),
						className: "absolute inset-y-0 right-0 z-[1] w-1.5 cursor-col-resize touch-none hover:bg-primary/40 active:bg-primary pointer-coarse:w-3"
					})
				]
			}, n.id);
		})]
	});
}
function yt({ column: e, onDone: t }) {
	let n = P(null), r = P(!1), i = (e) => {
		r.current || (r.current = !0, t(e));
	};
	return oe(() => {
		n.current?.focus(), n.current?.select();
	}, []), /* @__PURE__ */ L(x, {
		ref: n,
		size: "sm",
		defaultValue: e.title,
		"aria-label": `Rename ${e.title}`,
		"data-testid": "sheet-column-title",
		className: "absolute inset-0 z-[1] h-full rounded-none border-2 border-primary bg-surface px-1.5 focus:border-primary focus:ring-0 pointer-coarse:text-base",
		onPointerDown: (e) => e.stopPropagation(),
		onClick: (e) => e.stopPropagation(),
		onBlur: (e) => i(e.target.value.trim()),
		onKeyDown: (e) => {
			if (!e.nativeEvent.isComposing) {
				if (e.key === "Enter") i(e.currentTarget.value.trim());
				else if (e.key === "Escape") i(null);
				else return;
				e.preventDefault();
			}
		}
	});
}
//#endregion
//#region src/components/sheet/sheetMenus.tsx
var Q = 14;
function bt(e, t, n, r) {
	let { sortLabels: i } = J(e), a = t.sort.find((t) => t.colId === e.id)?.dir, l = t.filters.some((t) => t.colId === e.id), u = ["asc", "desc"].map((t) => ({
		label: i[t],
		icon: /* @__PURE__ */ L(v, {
			size: Q,
			className: t === "desc" ? "rotate-180" : void 0
		}),
		active: a === t,
		onSelect: () => r.sort({
			colId: e.id,
			dir: t
		})
	}));
	if (a && u.push({
		label: "Clear sort",
		icon: /* @__PURE__ */ L(p, { size: Q }),
		onSelect: () => r.sort(null)
	}), u.push({
		label: l ? "Change filter" : "Filter",
		icon: /* @__PURE__ */ L(h, { size: Q }),
		onSelect: r.filter
	}), l && u.push({
		label: "Clear filter",
		icon: /* @__PURE__ */ L(p, { size: Q }),
		onSelect: r.clearFilter
	}), n) return [{ items: u }];
	let f = [{
		label: "Insert column left",
		icon: /* @__PURE__ */ L(m, {
			size: Q,
			dir: "left"
		}),
		onSelect: () => r.insert("left")
	}, {
		label: "Insert column right",
		icon: /* @__PURE__ */ L(m, {
			size: Q,
			dir: "right"
		}),
		onSelect: () => r.insert("right")
	}];
	if (e.readOnly) return [{ items: u }, { items: f }];
	let g = [{
		label: "Rename",
		icon: /* @__PURE__ */ L(c, { size: Q }),
		trailing: "F2",
		onSelect: r.rename
	}, {
		label: "Change type",
		icon: /* @__PURE__ */ L(d, { size: Q }),
		submenu: [{ items: he.map((t) => ({
			label: me[t].label,
			checked: t === e.type,
			onSelect: () => {
				t !== e.type && r.changeType(t);
			}
		})) }]
	}];
	return J(e).edit === "choices" && g.push({
		label: "Edit choices",
		icon: /* @__PURE__ */ L(o, { size: Q }),
		onSelect: r.editChoices
	}), [
		{ items: u },
		{ items: g },
		{ items: f },
		{ items: [{
			label: "Delete column",
			icon: /* @__PURE__ */ L(s, { size: Q }),
			danger: !0,
			confirm: {
				question: `Delete ${e.title}?`,
				confirmLabel: "Delete",
				tone: "destructive"
			},
			onSelect: r.remove
		}] }
	];
}
function xt(e, t) {
	let n = e === 1 ? "row" : `${e.toLocaleString()} rows`;
	return [{ items: [{
		label: `Insert ${n} above`,
		icon: /* @__PURE__ */ L(m, {
			size: Q,
			dir: "up"
		}),
		onSelect: () => t.insert("above")
	}, {
		label: `Insert ${n} below`,
		icon: /* @__PURE__ */ L(m, { size: Q }),
		onSelect: () => t.insert("below")
	}] }, { items: [{
		label: `Delete ${n}`,
		icon: /* @__PURE__ */ L(s, { size: Q }),
		danger: !0,
		onSelect: t.remove
	}] }];
}
//#endregion
//#region src/components/sheet/SheetStatusLine.tsx
var St = new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 });
function Ct({ shownRows: n, allRows: i, notice: a, problem: o, totals: s, onAddRow: c, onAddColumn: l }) {
	let u = n === i ? `${i.toLocaleString()} ${i === 1 ? "row" : "rows"}` : `${n.toLocaleString()} of ${i.toLocaleString()} rows`, d = o ?? a;
	return /* @__PURE__ */ R("div", {
		className: "flex h-8 items-center gap-1 border-t border-border bg-surface-panel px-1",
		children: [
			c && /* @__PURE__ */ R(t, {
				size: "sm",
				variant: "ghost",
				className: "shrink-0 px-1.5",
				onClick: c,
				"aria-label": "Add row",
				children: [/* @__PURE__ */ L(y, { size: 12 }), " Row"]
			}),
			l && /* @__PURE__ */ R(t, {
				size: "sm",
				variant: "ghost",
				className: "shrink-0 px-1.5",
				onClick: l,
				"aria-label": "Add column",
				children: [/* @__PURE__ */ L(y, { size: 12 }), " Column"]
			}),
			/* @__PURE__ */ L(r, {
				size: "xs",
				tone: "tertiary",
				className: e("shrink-0 px-1.5", d && "@max-[30rem]:hidden"),
				"data-testid": "sheet-row-count",
				children: u
			}),
			/* @__PURE__ */ L(r, {
				size: "xs",
				tone: o ? "danger" : "secondary",
				truncate: !0,
				className: "flex-1 px-1.5",
				"data-testid": "sheet-notice",
				children: d
			}),
			/* @__PURE__ */ L(O, { message: a }),
			s && /* @__PURE__ */ R(r, {
				size: "xs",
				tone: "secondary",
				tabular: !0,
				className: "shrink-0 gap-3 px-1.5",
				"data-testid": "sheet-totals",
				children: [
					s.numbers > 1 && /* @__PURE__ */ R("span", { children: ["Sum ", St.format(s.sum)] }),
					s.numbers > 1 && /* @__PURE__ */ R("span", {
						className: "@max-[30rem]:hidden",
						children: ["Average ", St.format(s.sum / s.numbers)]
					}),
					/* @__PURE__ */ R("span", {
						className: "@max-[30rem]:hidden",
						children: [s.cells.toLocaleString(), " cells"]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/components/sheet/SheetToolbar.tsx
function wt({ ref: e, columns: r, view: i, onViewChange: o, onLeaveFind: s, onApplyForEveryone: c, onUndo: l, onRedo: u }) {
	let d = (e) => r.find((t) => t.id === e), p = i.sort.flatMap((e) => {
		let t = d(e.colId);
		return t ? [{
			key: `sort-${e.colId}`,
			label: Se(t, e),
			rest: {
				...i,
				sort: i.sort.filter((t) => t !== e)
			}
		}] : [];
	}), m = i.filters.flatMap((e, t) => {
		let n = d(e.colId);
		return n ? [{
			key: `filter-${e.colId}-${t}`,
			label: xe(n, e),
			rest: {
				...i,
				filters: i.filters.filter((t) => t !== e)
			}
		}] : [];
	});
	return /* @__PURE__ */ R("div", {
		ref: e,
		role: "group",
		"aria-label": "Find and filter",
		className: "flex items-center gap-2 border-b border-border bg-surface px-2 py-1.5",
		children: [
			/* @__PURE__ */ L(w, {
				className: "w-44 shrink-0 @max-[30rem]:w-32",
				value: i.query,
				onChange: (e) => o({
					...i,
					query: e
				}),
				placeholder: "Find",
				"aria-label": "Find in the sheet",
				"data-testid": "sheet-find",
				onKeyDown: (e) => {
					(e.key === "Enter" || e.key === "ArrowDown") && (e.preventDefault(), s());
				}
			}),
			/* @__PURE__ */ L("div", {
				className: "flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none]",
				children: [...p, ...m].map(({ key: e, label: t, rest: r }) => /* @__PURE__ */ L(n, {
					size: "sm",
					tone: "info",
					className: "shrink-0 whitespace-nowrap",
					onRemove: () => o(r),
					removeLabel: `Remove: ${t}`,
					children: t
				}, e))
			}),
			c && i.sort.length > 0 && /* @__PURE__ */ L(t, {
				size: "sm",
				variant: "secondary",
				className: "shrink-0",
				onClick: c,
				"data-testid": "sheet-apply",
				children: "Apply for everyone"
			}),
			l && /* @__PURE__ */ L(a, {
				size: "sm",
				variant: "ghost",
				"aria-label": "Undo",
				title: "Undo",
				icon: /* @__PURE__ */ L(g, { size: 16 }),
				onClick: l
			}),
			u && /* @__PURE__ */ L(a, {
				size: "sm",
				variant: "ghost",
				"aria-label": "Redo",
				title: "Redo",
				icon: /* @__PURE__ */ L(f, { size: 16 }),
				onClick: u
			})
		]
	});
}
//#endregion
//#region src/components/sheet/sheetClipboard.ts
function Tt(e) {
	return e.map((e) => e.map((e) => /[\t\n\r"]/.test(e) ? `"${e.replace(/"/g, "\"\"")}"` : e).join("	")).join("\n");
}
function Et(e) {
	let t = e.replace(/\r\n?/g, "\n"), n = [[]], r = "", i = 0, a = () => {
		n[n.length - 1].push(r), r = "";
	};
	for (; i < t.length;) {
		if (r === "" && t[i] === "\"") {
			let e = Dt(t, i + 1);
			if (e >= 0) {
				for (r = t.slice(i + 1, e).replace(/""/g, "\""), i = e + 1; i < t.length && t[i] !== "	" && t[i] !== "\n";) r += t[i++];
				if (i >= t.length) break;
			}
		}
		let e = t[i++];
		e === "	" ? a() : e === "\n" ? (a(), n.push([])) : r += e;
	}
	a();
	let o = n[n.length - 1];
	return n.length > 1 && o.length === 1 && o[0] === "" && n.pop(), n;
}
function Dt(e, t) {
	for (let n = t; n < e.length; n++) if (e[n] === "\"") {
		if (e[n + 1] === "\"") n++;
		else return n;
	}
	return -1;
}
//#endregion
//#region src/components/sheet/useSheetCommands.ts
var $ = (e, t) => `${e.toLocaleString()} ${t}${e === 1 ? "" : "s"}`;
function Ot(e) {
	let { surface: t, readOnly: n, selection: r, editing: a, say: o, focusGrid: s, renameColumn: c } = e, { snapshot: l, rowIds: u } = t, { columns: d } = l, { active: f, rect: p } = r, m = P(null), h = P(null), g = (t) => {
		let n = t.length > 0 ? e.onOps(t) : void 0;
		return n && n.refused.length > 0 && o(n.refused.map(({ message: e }) => e).join(" ")), n?.inserted ?? [];
	}, _ = (e) => {
		e.length > 0 && g([{
			op: "set",
			cells: e
		}]);
	}, v = (e) => {
		if (n) o("This sheet is read only");
		else if (d[e.col]?.readOnly) o(`${d[e.col].title} is read only`);
		else return e.row >= 0 && e.row < u.length;
		return !1;
	}, y = i((e) => {
		m.current = null, o(""), r.select(e);
	}), b = i((e, n = {}) => {
		if (!v(e)) return;
		let [r, i] = [u[e.row], d[e.col].id];
		a.start({
			rowId: r,
			colId: i,
			text: Fe(t, r, i),
			origin: "cell",
			replace: !1,
			...n
		});
	}), x = i(s), S = i((e, t) => {
		if (!f) return;
		if (p && je(p) > 1) return r.moveWithin(Ne(p, f, e, t));
		if (e === "col") return y({
			row: Y(f.row + t, 0, u.length - 1),
			col: t === 1 ? m.current ?? f.col : f.col
		});
		let n = m.current ?? f.col, i = Y(f.row * d.length + f.col + t, 0, u.length * d.length - 1);
		y({
			row: Math.floor(i / d.length),
			col: i % d.length
		}), m.current = n;
	}), C = i((e) => {
		let n = a.end();
		if (!n) return;
		let r = d.find((e) => e.id === n.colId);
		r && n.text !== Fe(t, n.rowId, n.colId) && _([{
			rowId: n.rowId,
			colId: n.colId,
			value: _e(r, n.text)
		}]), e && (S(e.along, e.by), s());
	}), w = i(() => {
		a.end(), s();
	}), T = i((e) => {
		if (!v(e)) return;
		let [t, n] = [u[e.row], d[e.col].id];
		_([{
			rowId: t,
			colId: n,
			value: l.cell(t, n)?.v !== !0
		}]);
	}), E = () => !p || u.length === 0 ? null : n || d.slice(p.left, p.right + 1).every((e) => e.readOnly) ? (v({
		row: p.top,
		col: p.left
	}), null) : p, D = i(() => {
		let e = E();
		e && _(Ve(t, e));
	}), ee = i((e) => {
		if (!p) return;
		let { results: n, sources: r } = ze(t, p), i = Tt(n);
		e.setData("text/plain", i), h.current = {
			text: i,
			sources: r
		}, o(`Copied ${$(je(p), "cell")}`);
	}), O = i((e) => {
		ee(e);
		let n = E();
		n && (_(Ve(t, n)), o(`Cut ${$(je(n), "cell")}`));
	}), te = i((e) => {
		let n = E();
		if (!n || e === "") return;
		let i = h.current?.text === e.replace(/\r\n/g, "\n") ? h.current.sources : null, { edits: a, extraRows: s, covers: c, droppedColumns: l } = Be(t, n, i ?? Et(e));
		_(a);
		let u = s.length > 0 ? g([{
			op: "insert-rows",
			count: s.length
		}]) : [], d = u.flatMap((e, t) => (s[t] ?? []).map((t) => ({
			rowId: e,
			...t
		})));
		_(d), r.selectRange({
			row: c.top,
			col: c.left
		}, {
			row: c.bottom,
			col: c.right
		});
		let f = s.length - u.length;
		o([
			`Pasted ${$(a.length + d.length, "cell")}`,
			u.length > 0 && `${$(u.length, "row")} added`,
			f > 0 && `${$(f, "row")} did not fit`,
			l > 0 && `${$(l, "column")} did not fit`
		].filter(Boolean).join(", "));
	}), k = (e, n) => {
		_(He(t, e, n)), r.selectRange({
			row: e.top,
			col: e.left
		}, {
			row: n,
			col: e.right
		}), o(`Filled ${$(n - e.bottom, "row")}`);
	}, A = i((e) => {
		let t = E();
		t && e > t.bottom && k(t, Math.min(e, u.length - 1));
	}), ne = i(() => {
		let e = E();
		e && X(e) > 1 && k({
			...e,
			bottom: e.top
		}, e.bottom);
	}), re = (e, t) => {
		let [n] = g([t === void 0 ? {
			op: "insert-rows",
			count: e
		} : {
			op: "insert-rows",
			count: e,
			before: t
		}]), i = d[f?.col ?? 0];
		n === void 0 || !i || (r.selectInserted({
			rowId: n,
			colId: i.id
		}), o(`Added ${$(e, "row")}`));
	}, ie = i((e) => {
		if (!p) return;
		let t = l.rowIds;
		re(X(p), e === "above" ? u[p.top] : t[t.indexOf(u[p.bottom]) + 1]);
	}), ae = i(() => re(1)), j = i(() => {
		if (!p) return;
		let e = u.slice(p.top, p.bottom + 1);
		g([{
			op: "delete-rows",
			rowIds: e
		}]), y({
			row: p.top,
			col: f?.col ?? 0
		}), o(`Deleted ${$(e.length, "row")}`);
	}), M = i((e) => {
		let t = e ? d.findIndex((t) => t.id === e.colId) + +(e.side === "right") : d.length, n = d[t]?.id, r = {
			title: Ye(d),
			type: "text"
		}, [i] = g([n === void 0 ? {
			op: "insert-column",
			column: r
		} : {
			op: "insert-column",
			before: n,
			column: r
		}]);
		i !== void 0 && c(i);
	}), oe = i((e, t) => {
		g([{
			op: "update-column",
			colId: e,
			patch: t
		}]);
	}), se = i((e, t) => {
		g([{
			op: "update-column",
			colId: e.id,
			patch: t === "choice" ? {
				type: t,
				choices: Je(l, e)
			} : { type: t }
		}]), o(`${e.title} is now ${J({
			...e,
			type: t
		}).label.toLowerCase()}`);
	}), ce = i((e) => {
		g([{
			op: "delete-column",
			colId: e.id
		}]), o(`Deleted ${e.title}`);
	}), [N] = F(() => ({
		focusGrid: x,
		goTo: y,
		startEdit: b,
		commitEdit: C,
		cancelEdit: w,
		advance: S,
		toggle: T,
		clear: D,
		copy: ee,
		cut: O,
		paste: te,
		fillTo: A,
		fillRange: ne,
		insertRows: ie,
		addRow: ae,
		deleteRows: j,
		insertColumn: M,
		updateColumn: oe,
		changeColumnType: se,
		deleteColumn: ce
	}));
	return N;
}
//#endregion
//#region src/components/sheet/useSheetEditing.ts
function kt() {
	let [e, t] = F(null), n = P(null), r = M((e) => {
		n.current = e, t(e);
	}, []);
	return {
		edit: e,
		read: M(() => n.current, []),
		start: r,
		change: M((e) => {
			n.current && r({
				...n.current,
				...e
			});
		}, [r]),
		end: M(() => {
			let e = n.current;
			return e && r(null), e;
		}, [r])
	};
}
//#endregion
//#region src/components/sheet/useSheetKeys.ts
var At = {
	ArrowUp: {
		row: -1,
		col: 0
	},
	ArrowDown: {
		row: 1,
		col: 0
	},
	ArrowLeft: {
		row: 0,
		col: -1
	},
	ArrowRight: {
		row: 0,
		col: 1
	}
}, jt = /* @__PURE__ */ new Set([
	"Process",
	"Dead",
	"Unidentified"
]);
function Mt(e) {
	let { surface: t, selection: n, commands: r, pageRows: i, say: a, onUndo: o, onRedo: s, onFind: c, onOpenMenu: l, onRename: u, onResize: d } = e, f = P(!1);
	return (e) => {
		if (e.target !== e.currentTarget) return;
		let { active: p, ends: m, rect: h } = n;
		if (!p) return;
		let { snapshot: g, rowIds: _ } = t, { columns: v } = g, y = {
			row: _.length - 1,
			col: v.length - 1
		}, b = (e.metaKey || e.ctrlKey) && !e.getModifierState("AltGraph"), { key: x, shiftKey: S } = e, C = () => e.preventDefault(), w = p.row === -1;
		x !== "Tab" && x !== "Shift" && (f.current = !1);
		let T = (e) => {
			C();
			let t = {
				row: Y(e.row, -1, y.row),
				col: Y(e.col, 0, y.col)
			};
			S && !w ? n.extendTo(t) : r.goTo(t);
		}, E = At[x];
		if (E) {
			if (e.altKey) {
				E.col === 0 ? w && E.row === 1 && (C(), l(p)) : (C(), d(p.col, E.col));
				return;
			}
			let n = S && m ? m.to : p;
			if (!b || w) return T({
				row: n.row + E.row,
				col: n.col + E.col
			});
			let r = (e) => Fe(t, _[e.row], v[e.col].id) !== "";
			return T(E.col === 0 ? {
				row: Z(n.row, E.row || 1, _.length, (e) => r({
					row: e,
					col: n.col
				})),
				col: n.col
			} : {
				row: n.row,
				col: Z(n.col, E.col, v.length, (e) => r({
					row: n.row,
					col: e
				}))
			});
		}
		if (b) switch (x.toLowerCase()) {
			case "a": return C(), n.selectRange({
				row: 0,
				col: 0
			}, y, w ? void 0 : p);
			case "d": return C(), r.fillRange();
			case "f": return C(), c();
			case "z": return C(), S ? s?.() : o?.();
			case "y": return C(), s?.();
			case "home": return T({
				row: 0,
				col: 0
			});
			case "end": return T(y);
			case " ": return C(), n.selectRange({
				row: 0,
				col: p.col
			}, {
				row: y.row,
				col: p.col
			}, w ? void 0 : p);
			default: return;
		}
		let D = S && m ? m.to : p;
		switch (x) {
			case "Home": return T({
				row: D.row,
				col: 0
			});
			case "End": return T({
				row: D.row,
				col: y.col
			});
			case "PageUp": return T({
				row: Math.max(0, D.row - i),
				col: D.col
			});
			case "PageDown": return T({
				row: D.row + i,
				col: D.col
			});
			case "Tab": {
				let e = S ? -1 : 1, t = h !== null && je(h) > 1, n = S ? p.row <= 0 && p.col === 0 : p.row === y.row && p.col === y.col;
				return f.current || w || n && !t ? void 0 : (C(), r.advance("row", e));
			}
			case "Escape": return h && je(h) > 1 ? r.goTo(p) : (f.current = !0, a("Press Tab to leave the sheet"));
			case "ContextMenu": return C(), l(p);
			case "F10": return S ? (C(), l(p)) : void 0;
			case "F2": return C(), w ? u(v[p.col].id) : r.startEdit(p);
			case "Enter": return C(), w ? l(p) : S ? r.advance("col", -1) : J(v[p.col]).edit === "toggle" ? r.toggle(p) : r.startEdit(p);
			case "Delete":
			case "Backspace": return C(), r.clear();
			case " ":
				if (w) return C(), l(p);
				if (S) return C(), n.selectRange({
					row: p.row,
					col: 0
				}, {
					row: p.row,
					col: y.col
				}, p);
				if (J(v[p.col]).edit === "toggle") return C(), r.toggle(p);
		}
		if (!(w || J(v[p.col]).edit === "toggle")) {
			if (jt.has(x)) {
				le(() => r.startEdit(p, {
					text: "",
					replace: !0
				}));
				return;
			}
			x.length === 1 && (C(), r.startEdit(p, {
				text: x,
				replace: !0
			}));
		}
	};
}
//#endregion
//#region src/components/sheet/useSheetPointer.ts
var Nt = 14;
function Pt(e) {
	let { scroller: t, geometry: n, viewport: r, selection: i, commands: a, rowCount: o, columnCount: s } = e, [c, l] = F(null), u = P("mouse"), d = (e) => {
		let t = e.target instanceof Element ? e.target.closest(`[${z}]`) : null, n = t?.closest("[data-row][data-col]");
		return !t || !n ? null : {
			part: t.getAttribute(z),
			point: {
				row: Number(n.dataset.row),
				col: Number(n.dataset.col)
			}
		};
	}, f = (e, i, a) => {
		let s = t.current;
		if (!s) return;
		let c = {
			x: e.clientX,
			y: e.clientY
		}, u = 0, d = () => {
			let e = s.getBoundingClientRect();
			i(st(n, r.readScroll(), c.x - e.left, c.y - e.top, o));
		}, f = () => {
			let e = s.getBoundingClientRect(), t = c.y > e.bottom ? Nt : c.y < e.top + n.headerHeight ? -14 : 0, i = c.x > e.right ? Nt : c.x < e.left ? -14 : 0;
			if (e.height > 0 && (t || i)) {
				let { top: e, left: n } = r.readScroll();
				r.scrollTo({
					top: Math.max(0, e + t),
					left: Math.max(0, n + i)
				}), d();
			}
			u = requestAnimationFrame(f);
		}, p = (e) => {
			c.x = e.clientX, c.y = e.clientY, d();
		}, m = (e) => {
			cancelAnimationFrame(u), window.removeEventListener("pointermove", p), window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", m), e.type === "pointerup" && a?.(), l(null);
		};
		window.addEventListener("pointermove", p), window.addEventListener("pointerup", m), window.addEventListener("pointercancel", m), u = requestAnimationFrame(f);
	}, p = (e, t) => {
		let n = t.bottom;
		f(e, ({ row: e }) => {
			n = Math.max(t.bottom, e), l(n > t.bottom ? n : null);
		}, () => a.fillTo(n));
	}, m = o - 1, h = s - 1, g = ({ part: e, point: t }, n) => {
		let r = i.ends?.from;
		return e === "corner" ? i.selectRange({
			row: 0,
			col: 0
		}, {
			row: m,
			col: h
		}) : e === "gutter" ? i.selectRange({
			row: n && r ? r.row : t.row,
			col: 0
		}, {
			row: t.row,
			col: h
		}) : e === "header" ? o === 0 ? a.goTo(t) : i.selectRange({
			row: 0,
			col: n && r ? r.col : t.col
		}, {
			row: m,
			col: t.col
		}) : n ? i.extendTo(t) : a.goTo(t);
	};
	return {
		fillRow: c,
		onPointerDown: (e) => {
			u.current = e.pointerType || "mouse";
			let t = d(e);
			if (!(!t || e.button !== 0)) {
				if (t.part === "fill") {
					e.preventDefault(), i.rect && p(e, i.rect);
					return;
				}
				u.current !== "touch" && (g(t, e.shiftKey), !(e.shiftKey || t.part !== "cell" && t.part !== "gutter") && f(e, (e) => t.part === "cell" ? i.extendTo(e) : i.selectRange({
					row: t.point.row,
					col: 0
				}, {
					row: e.row,
					col: h
				})));
			}
		},
		onClick: (e) => {
			let t = d(e);
			if (!t) return;
			if (t.part === "check") return a.toggle(t.point);
			if (u.current !== "touch" || t.part === "fill") return;
			let { active: n, rect: r } = i;
			t.part === "cell" && r !== null && n?.row === t.point.row && n.col === t.point.col ? a.startEdit(t.point) : g(t, !1);
		},
		onDoubleClick: (e) => {
			let t = d(e);
			t?.part === "cell" && u.current !== "touch" && a.startEdit(t.point);
		}
	};
}
//#endregion
//#region src/components/sheet/useSheetSelection.ts
function Ft(e, t) {
	let [n, r] = F(null), [i, a] = F(t), o = N(() => new Map(t.map((e, t) => [e, t])), [t]), s = N(() => new Map(e.map((e, t) => [e.id, t])), [e]), c = (n) => ({
		row: n.rowId === void 0 ? -1 : o.get(n.rowId) ?? Y(n.at.row, -1, t.length - 1),
		col: s.get(n.colId) ?? Y(n.at.col, 0, e.length - 1)
	}), l = M((n) => {
		let r = {
			row: Y(n.row, -1, t.length - 1),
			col: Y(n.col, 0, e.length - 1)
		};
		return {
			rowId: r.row === -1 ? void 0 : t[r.row],
			colId: e[r.col].id,
			at: r
		};
	}, [e, t]);
	t !== i && (a(t), n && !It(n, i, t, o) && r({
		active: n.active,
		from: n.active,
		to: n.active
	}));
	let u = M((t) => {
		if (e.length === 0) return;
		let n = l(t);
		r({
			active: n,
			from: n,
			to: n
		});
	}, [e.length, l]), d = M((e) => {
		let n = {
			...e,
			at: {
				row: t.length,
				col: 0
			}
		};
		r({
			active: n,
			from: n,
			to: n
		});
	}, [t.length]), f = M((t) => {
		if (e.length === 0) return;
		let n = l({
			row: Math.max(0, t.row),
			col: t.col
		});
		r((e) => e && e.from.rowId !== void 0 ? {
			...e,
			to: n
		} : {
			active: n,
			from: n,
			to: n
		});
	}, [e.length, l]), p = M((n, i, a = n) => {
		e.length !== 0 && t.length !== 0 && r({
			active: l(a),
			from: l(n),
			to: l(i)
		});
	}, [
		e.length,
		t.length,
		l
	]), m = M((e) => {
		r((t) => t && {
			...t,
			active: l(e)
		});
	}, [l]);
	if (e.length === 0) return {
		active: null,
		rect: null,
		ends: null,
		select: u,
		selectInserted: d,
		extendTo: f,
		selectRange: p,
		moveWithin: m
	};
	let h = l({
		row: 0,
		col: 0
	}), g = n ?? {
		active: h,
		from: h,
		to: h
	}, _ = c(g.active), v = {
		from: c(g.from),
		to: c(g.to)
	}, y = _.row !== -1 && v.from.row !== -1 && v.to.row !== -1;
	return {
		active: _,
		ends: y ? v : null,
		rect: y ? ke(v.from, v.to) : null,
		select: u,
		selectInserted: d,
		extendTo: f,
		selectRange: p,
		moveWithin: m
	};
}
function It(e, t, n, r) {
	let { from: i, to: a } = e;
	if (i.rowId === a.rowId) return !0;
	let [o, s] = [t.indexOf(i.rowId ?? ""), t.indexOf(a.rowId ?? "")], [c, l] = [r.get(i.rowId ?? ""), r.get(a.rowId ?? "")];
	if (o < 0 || s < 0 || c === void 0 || l === void 0) return !1;
	let u = new Set(t.slice(Math.min(o, s), Math.max(o, s) + 1)), d = new Set(t), f = n.slice(Math.min(c, l), Math.max(c, l) + 1);
	if (f.some((e) => d.has(e) && !u.has(e))) return !1;
	let p = new Set(f);
	return [...u].every((e) => p.has(e) || !r.has(e));
}
//#endregion
//#region src/components/sheet/useSheetViewport.ts
var Lt = 8, Rt = 640;
function zt(e, t, n) {
	let [r, i] = F({
		width: 0,
		height: 0
	}), [a, o] = F(0), s = P(n);
	s.current = n;
	let c = M(() => {
		let t = e.current;
		return {
			top: t?.scrollTop ?? 0,
			left: t?.scrollLeft ?? 0,
			width: t?.clientWidth ?? 0,
			height: t?.clientHeight || Rt
		};
	}, [e]), l = M(() => {
		o(Math.floor(c().top / s.current));
	}, [c]), u = M((t) => {
		let n = e.current;
		n && (n.scrollTop !== t.top && (n.scrollTop = t.top), n.scrollLeft !== t.left && (n.scrollLeft = t.left), l());
	}, [e, l]);
	ce(() => {
		let t = e.current;
		if (!t) return;
		let n = () => {
			i((e) => e.width === t.clientWidth && e.height === t.clientHeight ? e : {
				width: t.clientWidth,
				height: t.clientHeight
			});
		};
		if (n(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(n);
		return r.observe(t), () => r.disconnect();
	}, [e]);
	let d = Math.ceil((r.height || Rt) / n), f = Y(a, 0, Math.max(0, t - d));
	return {
		size: r,
		first: Math.max(0, f - Lt),
		end: Math.min(t, f + d + Lt),
		shownRows: d,
		readScroll: c,
		scrollTo: u,
		onScroll: l
	};
}
//#endregion
//#region src/components/sheet/SheetGrid.tsx
var Bt = 1600, Vt = [];
function Ht({ snapshot: t, rowIds: n, view: r, onViewChange: a, onOps: o, evaluate: s, peers: c = Vt, onActiveCellChange: l, changedCells: u, onUndo: d, onRedo: f, onApplyForEveryone: p, readOnly: m = !1, "aria-label": h, className: g, "data-testid": _ = "sheet-grid" }) {
	let v = se(), { columns: y } = t, b = P(null), x = P(null), S = N(() => ({
		snapshot: t,
		rowIds: n,
		evaluate: s
	}), [
		t,
		n,
		s
	]), C = re("(pointer: coarse)"), [w, T] = F({}), [D, O] = F(""), [te, k] = F(null), [A, ne] = F(null), ie = P(null), ae = nt(C), j = zt(b, n.length, ae), I = N(() => it(y, {
		ownWidths: w,
		touch: C,
		gridWidth: j.size.width
	}), [
		y,
		w,
		C,
		j.size.width
	]), z = Ft(y, n), { active: B, rect: V } = z, ue = kt(), { edit: H } = ue, de = () => b.current?.focus({ preventScroll: !0 }), U = Ot({
		surface: S,
		readOnly: m,
		selection: z,
		editing: ue,
		onOps: o,
		say: O,
		focusGrid: de,
		renameColumn: k
	}), fe = Pt({
		scroller: b,
		geometry: I,
		viewport: j,
		selection: z,
		commands: U,
		rowCount: n.length,
		columnCount: y.length
	}), W = B ? y[B.col] : void 0, G = B && B.row !== -1 ? n[B.row] : void 0, K = W && B && G !== void 0 ? {
		place: `${W.title} ${B.row + 1}`,
		source: Fe(S, G, W.id)
	} : null, q = z.ends && V && je(V) > 1 ? z.ends.to : B, pe = P(!1);
	ce(() => {
		if (!pe.current) {
			pe.current = !0;
			return;
		}
		q && j.scrollTo(ot(I, j.readScroll(), q));
	}, [q?.row, q?.col]);
	let me = H !== null, he = i(l), J = W?.id;
	oe(() => {
		he(G !== void 0 && J !== void 0 ? {
			rowId: G,
			colId: J,
			editing: me
		} : null);
	}, [
		he,
		G,
		J,
		me
	]);
	let ge = H !== null && (!n.includes(H.rowId) || !y.some((e) => e.id === H.colId));
	oe(() => {
		ge && U.commitEdit();
	}, [ge, U]);
	let [_e, ye] = F(void 0);
	oe(() => {
		if (!u || u.length === 0) return;
		ye(new Set(u.map((e) => dt(e.rowId, e.colId))));
		let e = window.setTimeout(() => ye(void 0), Bt);
		return () => window.clearTimeout(e);
	}, [u]);
	let be = N(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of c) t.rowId !== void 0 && e.set(t.rowId, [...e.get(t.rowId) ?? [], t]);
		return e;
	}, [c]), xe = (e, t) => {
		m ? T((n) => ({
			...n,
			[e.id]: at(t)
		})) : U.updateColumn(e.id, { width: at(t) }), O(`${e.title} is ${at(t)} pixels wide`);
	}, Se = (e, t) => {
		t.preventDefault(), t.stopPropagation();
		let n = y[e], [r, i] = [t.clientX, I.widths[e]], a = i, o = (e) => {
			a = at(i + e.clientX - r), T((e) => ({
				...e,
				[n.id]: a
			}));
		}, s = () => {
			window.removeEventListener("pointermove", o), window.removeEventListener("pointerup", s), window.removeEventListener("pointercancel", s), a !== i && (m || T((e) => Object.fromEntries(Object.entries(e).filter(([e]) => e !== n.id))), xe(n, a));
		};
		window.addEventListener("pointermove", o), window.addEventListener("pointerup", s), window.addEventListener("pointercancel", s);
	}, Ce = (e) => {
		let t = b.current?.querySelectorAll(`[data-col="${e}"]:not([role="rowheader"]) .truncate`) ?? [], n = Math.max(0, ...Array.from(t, (e) => e.scrollWidth));
		n > 0 && xe(y[e], n + 34);
	}, Ee = (e, t) => {
		k(null), de(), t && t !== e.title && U.updateColumn(e.id, { title: t });
	}, Y = (e) => b.current?.querySelector(`[data-sheet-column="${CSS.escape(e)}"]`) ?? null, ke = (e) => {
		window.setTimeout(e, 0);
	}, Ae = (e, t) => ke(() => {
		ie.current = Y(t), ne({
			kind: e,
			colId: t
		});
	}), Ne = (e) => bt(e, r, m, {
		sort: (e) => a({
			...r,
			sort: e ? [e] : []
		}),
		filter: () => Ae("filter", e.id),
		clearFilter: () => a({
			...r,
			filters: Te(r.filters, e.id)
		}),
		rename: () => ke(() => k(e.id)),
		changeType: (t) => U.changeColumnType(e, t),
		editChoices: () => Ae("choices", e.id),
		insert: (t) => ke(() => U.insertColumn({
			colId: e.id,
			side: t
		})),
		remove: () => U.deleteColumn(e)
	}), Z = A && y.find((e) => e.id === A.colId), Pe = (e) => b.current?.querySelector(e)?.click(), Re = Mt({
		surface: S,
		selection: z,
		commands: U,
		pageRows: Math.max(1, j.shownRows - 2),
		say: O,
		onUndo: m ? void 0 : d,
		onRedo: m ? void 0 : f,
		onFind: () => x.current?.querySelector("input")?.focus(),
		onOpenMenu: ({ row: e, col: t }) => Pe(e === -1 ? `[data-sheet-column-menu="${t}"]` : "[data-sheet-row-menu]"),
		onRename: (e) => {
			!m && !y.find((t) => t.id === e)?.readOnly && k(e);
		},
		onResize: (e, t) => xe(y[e], I.widths[e] + t * 16)
	}), ze = (e) => (t) => {
		t.target === t.currentTarget && (t.preventDefault(), e(t.clipboardData));
	};
	oe(() => {
		let e = b.current;
		if (!e) return;
		let t = (t) => {
			t.target === e && t.preventDefault();
		}, n = [
			"beforecopy",
			"beforecut",
			"beforepaste"
		];
		return n.forEach((n) => e.addEventListener(n, t)), () => n.forEach((n) => e.removeEventListener(n, t));
	}, []);
	let Be = M((e) => ue.change({ text: e }), [ue.change]), Ve = V && fe.fillRow !== null ? {
		...V,
		top: V.bottom + 1,
		bottom: fe.fillRow
	} : null, He = V !== null && !m && !y.slice(V.left, V.right + 1).every((e) => e.readOnly), Ue = N(() => {
		let e = Array.from({ length: j.end - j.first }, (e, t) => j.first + t), t = B?.row ?? -1;
		return t >= 0 && t < n.length && (t < j.first || t >= j.end) && e.push(t), e;
	}, [
		j.first,
		j.end,
		B?.row,
		n.length
	]), We = V ? X(V) : 0, Ge = N(() => W && G !== void 0 ? Le(Ie(S, G, W.id), W) : null, [
		S,
		W,
		G
	]), qe = N(() => V && je(V) > 1 ? Ke(S, V) : null, [
		S,
		V?.top,
		V?.left,
		V?.bottom,
		V?.right
	]), Je = I.edges[I.edges.length - 1], Ye = {
		"--sheet-columns": I.template,
		"--sheet-gutter": `${I.gutter}px`
	};
	return /* @__PURE__ */ R("div", {
		className: e("@container relative flex h-full max-h-dvh min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-surface", g),
		"data-testid": _,
		children: [
			/* @__PURE__ */ L(wt, {
				ref: x,
				columns: y,
				view: r,
				onViewChange: a,
				onLeaveFind: de,
				onApplyForEveryone: m ? void 0 : p,
				onUndo: m ? void 0 : d,
				onRedo: m ? void 0 : f
			}),
			/* @__PURE__ */ L(tt, {
				place: K?.place ?? "",
				text: H?.text ?? K?.source ?? "",
				locked: m || W?.readOnly === !0,
				commands: U,
				onEnter: () => {
					H ? ue.change({
						origin: "line",
						replace: !1
					}) : B && U.startEdit(B, { origin: "line" });
				},
				onText: Be
			}),
			/* @__PURE__ */ R("div", {
				ref: b,
				role: "grid",
				tabIndex: 0,
				"aria-label": h,
				"aria-describedby": `${v}-help`,
				"aria-rowcount": n.length + 1,
				"aria-colcount": y.length + 1,
				"aria-multiselectable": !0,
				"aria-readonly": m || void 0,
				"aria-activedescendant": B ? ut(v, B.row, B.col) : void 0,
				className: "group/grid relative min-h-0 flex-1 overflow-auto overscroll-contain bg-surface-inset outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30",
				style: Ye,
				onScroll: j.onScroll,
				onKeyDown: Re,
				onCopy: ze(U.copy),
				onCut: ze(U.cut),
				onPaste: ze((e) => U.paste(e.getData("text/plain"))),
				onPointerDown: fe.onPointerDown,
				onClick: fe.onClick,
				onDoubleClick: fe.onDoubleClick,
				onContextMenu: (e) => {
					let t = e.target.closest("[role=\"rowheader\"]"), n = e.target.closest("[data-sheet-column]");
					if (!t && !n) return;
					if (e.preventDefault(), n) return Pe(`[data-sheet-column-menu="${n.dataset.col}"]`);
					let r = Number(t?.dataset.row);
					(!V || !Me(V, r)) && le(() => z.selectRange({
						row: r,
						col: 0
					}, {
						row: r,
						col: y.length - 1
					})), Pe("[data-sheet-row-menu]");
				},
				children: [/* @__PURE__ */ L("div", {
					role: "rowgroup",
					className: "sticky top-0 z-[4]",
					style: { width: Je },
					children: /* @__PURE__ */ L(vt, {
						uid: v,
						columns: y,
						height: I.headerHeight,
						view: r,
						readOnly: m,
						activeCol: B?.row === -1 ? B.col : -1,
						selected: V,
						renaming: te,
						menuFor: Ne,
						onRenamed: Ee,
						onResizeStart: Se,
						onResizeToFit: Ce
					})
				}), /* @__PURE__ */ L("div", {
					role: "rowgroup",
					className: "relative",
					style: {
						width: Je,
						height: n.length * I.rowHeight
					},
					children: Ue.map((e) => {
						let i = n[e], a = B?.row === e;
						return /* @__PURE__ */ L(gt, {
							uid: v,
							rowId: i,
							row: e,
							height: I.rowHeight,
							snapshot: t,
							evaluate: s,
							readOnly: m,
							activeCol: a ? B.col : -1,
							selected: lt(V, e),
							filling: lt(Ve, e),
							handleCol: He && V?.bottom === e ? V.right : -1,
							edit: H?.rowId === i ? H : null,
							peers: be.get(i),
							changed: _e,
							query: r.query.trim().toLowerCase(),
							menu: a && !m ? xt(We, {
								insert: U.insertRows,
								remove: U.deleteRows
							}) : void 0,
							commands: U,
							onText: Be
						}, i);
					})
				})]
			}),
			n.length === 0 && /* @__PURE__ */ L(E, {
				size: "sm",
				className: "absolute inset-x-0 top-1/2 -translate-y-1/2",
				title: t.rowIds.length > 0 ? "No rows match" : "No rows yet",
				...t.rowIds.length > 0 ? {
					actionLabel: "Show all rows",
					onAction: () => a({
						...ve,
						sort: r.sort
					})
				} : m ? {} : {
					actionLabel: "Add a row",
					onAction: U.addRow
				}
			}),
			/* @__PURE__ */ L(Ct, {
				shownRows: n.length,
				allRows: t.rowIds.length,
				notice: D,
				problem: Ge,
				totals: qe,
				onAddRow: m ? void 0 : U.addRow,
				onAddColumn: m ? void 0 : () => U.insertColumn()
			}),
			A?.kind === "filter" && Z && /* @__PURE__ */ L(De, {
				column: Z,
				anchor: ie,
				current: r.filters.find((e) => e.colId === Z.id),
				onApply: (e) => a({
					...r,
					filters: we(r.filters, e)
				}),
				onClose: () => ne(null)
			}, Z.id),
			A?.kind === "choices" && Z && /* @__PURE__ */ L(Oe, {
				column: Z,
				anchor: ie,
				onSave: (e) => U.updateColumn(Z.id, { choices: e }),
				onClose: () => ne(null)
			}, Z.id),
			/* @__PURE__ */ L(ee, {
				id: `${v}-help`,
				children: "Arrow keys move, Enter or F2 edits, typing replaces, Shift with an arrow selects. Up from the first row reaches the column headers, where Enter opens a column's menu and Alt with an arrow sets its width. Shift with F10 opens the row's menu. Escape, then Tab, leaves the sheet."
			})
		]
	});
}
//#endregion
export { Pe as n, ve as r, Ht as t };
