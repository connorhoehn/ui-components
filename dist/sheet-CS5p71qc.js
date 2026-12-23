import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-BiUAnVG4.js";
import { t as r } from "./Text-CNzUNZwm.js";
import { t as i } from "./useEventCallback-Cwx9QVSi.js";
import { t as a } from "./IconButton-DBa7thdk.js";
import { At as o, G as s, St as c, T as l, U as u, Z as d, ct as f, g as p, h as m, jt as h, k as g, p as _, pt as v, r as y } from "./Icons-189DcrPS.js";
import { t as b } from "./Tooltip-Bx4hHU7Y.js";
import { t as x } from "./Input-CGBClXJ7.js";
import { t as S } from "./Select-BaRPIyTU.js";
import { t as C } from "./InlinePopover-DdtJXDV7.js";
import { t as w } from "./SearchInput-eFNVpwVZ.js";
import { t as T } from "./DropdownMenu-Dxx8j9z4.js";
import { t as E } from "./EmptyState-_WDGFWXI.js";
import { t as D } from "./luminance-BflDzj1L.js";
import { n as ee } from "./VisuallyHidden-CVFiyXyk.js";
import { t as te } from "./LiveRegion-DOMNUSPR.js";
import { t as O } from "./TagEditor-XwuN89pL.js";
import { n as k, t as ne } from "./PopoverForm-CVTgk2w5.js";
import { t as A } from "./Checkbox-d83oaTYq.js";
import { t as re } from "./useMediaQuery-C6fnvMZE.js";
import { n as ie, r as ae } from "./dateOnly-BDQyhFoZ.js";
import { memo as oe, useCallback as j, useEffect as se, useId as ce, useLayoutEffect as le, useMemo as M, useRef as N, useState as P } from "react";
import { Fragment as F, jsx as I, jsxs as L } from "react/jsx-runtime";
import { flushSync as ue } from "react-dom";
//#region src/components/sheet/sheetParts.ts
var R = "data-sheet-part", z = (e) => ({ [R]: e }), B = [{
	op: "empty",
	label: "is empty",
	input: "none"
}, {
	op: "not-empty",
	label: "is not empty",
	input: "none"
}], V = new Intl.NumberFormat(void 0, { maximumFractionDigits: 10 }), de = new Intl.DateTimeFormat(void 0, {
	day: "numeric",
	month: "short",
	year: "numeric"
}), H = (() => {
	let e = de.formatToParts(new Date(2026, 0, 2)).map((e) => e.type);
	return e.indexOf("day") < e.indexOf("month");
})();
function fe(e) {
	let t = e.trim().replace(/[\s\u00a0]/g, "").replace(/^([-+]?[$€£¥]?)\((.+)\)$/, "$1-$2"), n = /^([-+]?)[$€£¥]?([-+]?(?:\d{1,3}(?:,\d{3})+(?:\.\d*)?|\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%?)$/i.exec(t);
	if (!n) return null;
	let r = Number(`${n[1]}${n[2].replaceAll(",", "")}`);
	return Number.isFinite(r) ? n[3] ? r / 100 : r : null;
}
function U(e, t = /* @__PURE__ */ new Date()) {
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
		return e > 12 || t <= 12 && H ? W(r, t, e) : W(r, e, t);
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
var pe = (e) => `“${K(e)}”`, me = [
	"info",
	"success",
	"caution",
	"accent",
	"neutral",
	"warning",
	"danger"
], he = {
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
			...B
		],
		edit: "text",
		parse: (e) => e === "" ? null : e,
		format: (e) => typeof e == "number" ? V.format(e) : K(e),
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
			...B
		],
		edit: "text",
		parse: (e) => e.trim() === "" ? null : fe(e) ?? e,
		format: (e) => typeof e == "number" ? V.format(e) : K(e),
		problem: (e) => e === null || typeof e == "number" ? null : `${pe(e)} is not a number`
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
			...B
		],
		edit: "text",
		parse: (e) => e.trim() === "" ? null : U(e) ?? e,
		format: (e) => {
			let t = typeof e == "string" && U(e) === e ? ae(e) : null;
			return t ? de.format(t) : K(e);
		},
		problem: (e) => e === null || typeof e == "string" && U(e) === e ? null : `${pe(e)} is not a date. Type it like 2026-03-04`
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
			...B
		],
		edit: "choices",
		parse: (e, t) => {
			let n = e.trim();
			return n === "" ? null : t.choices?.find((e) => e.toLowerCase() === n.toLowerCase()) ?? n;
		},
		format: K,
		problem: (e, t) => {
			let n = t.choices ?? [];
			return e === null || n.includes(K(e)) ? null : n.length > 0 ? `${pe(e)} is not one of the choices: ${n.join(", ")}` : `${pe(e)} is not a choice yet. Add it from the column menu`;
		},
		draw: (e, t) => {
			let r = (t.choices ?? []).indexOf(K(e));
			return e === null || r < 0 ? K(e) : /* @__PURE__ */ I(n, {
				size: "sm",
				tone: me[r % me.length],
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
		problem: (e) => e === null || typeof e == "boolean" ? null : `${pe(e)} is not yes or no`,
		draw: (t) => t !== null && typeof t != "boolean" ? K(t) : /* @__PURE__ */ I("span", {
			...z("check"),
			"aria-hidden": "true",
			className: e("inline-flex size-4 items-center justify-center rounded-sm border pointer-coarse:size-5", t ? "border-primary bg-primary text-on-primary" : "border-border-emphasis bg-surface"),
			children: t && /* @__PURE__ */ I(_, { size: 12 })
		})
	}
}, ge = Object.keys(he);
function q(e) {
	return he[e.type];
}
function _e(e) {
	return e.width ?? q(e).width;
}
function ve(e, t) {
	return t.startsWith("=") ? t : q(e).parse(t, e);
}
//#endregion
//#region src/components/sheet/sheetFilters.ts
var ye = {
	sort: [],
	filters: [],
	query: ""
}, be = {
	is: "is",
	"is-not": "is not",
	contains: "contains",
	gt: "is more than",
	lt: "is less than",
	empty: "is empty",
	"not-empty": "is not empty",
	"one-of": "is"
};
function xe(e, t) {
	return q(e).filters.find((e) => e.op === t.op && (e.value === void 0 || e.value === t.value));
}
function Se(e, t) {
	let n = xe(e, t), r = `${e.title} ${n?.label ?? be[t.op]}`;
	return n?.input === "none" || t.value === void 0 ? r : Array.isArray(t.value) ? `${r} ${t.value.join(" or ")}` : `${r} ${q(e).format(t.value)}`;
}
function Ce(e, t) {
	return q(e).sortLabels[t.dir].replace(/^Sort /, `${e.title}, `);
}
var we = (e) => e.op === "gt" || e.op === "lt";
function Te(e, t) {
	return [...e.filter((e) => e.colId !== t.colId || we(e) && we(t) && e.op !== t.op), t];
}
function Ee(e, t) {
	return e.filter((e) => e.colId !== t);
}
//#endregion
//#region src/components/sheet/SheetColumnForms.tsx
function De(e, t, n) {
	switch (e) {
		case "choices": return n.length > 0 ? n : void 0;
		case "number": return fe(t) ?? void 0;
		default: return t.trim() || void 0;
	}
}
function Oe({ column: e, anchor: t, current: n, onApply: i, onClose: a }) {
	let { filters: o } = q(e), [s, c] = P(() => Math.max(0, o.indexOf((n && xe(e, n)) ?? o[0]))), [l, u] = P(() => n === void 0 || Array.isArray(n.value) ? "" : K(n.value ?? null)), [d, f] = P(() => Array.isArray(n?.value) ? n.value : []), p = o[s], m = p.input === "none" ? p.value : De(p.input, l, d), h = p.input === "none" || m !== void 0;
	return /* @__PURE__ */ L(k, {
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
			/* @__PURE__ */ I(S, {
				size: "sm",
				"aria-label": "Condition",
				value: String(s),
				options: o.map((e, t) => ({
					value: String(t),
					label: e.label
				})),
				onChange: (e) => c(Number(e.target.value))
			}),
			p.input === "choices" && /* @__PURE__ */ L("div", {
				role: "group",
				"aria-label": "Choices",
				className: "uic-menu-group-scroll flex flex-col gap-1.5",
				children: [(e.choices ?? []).map((e) => /* @__PURE__ */ L("label", {
					className: "flex cursor-pointer items-center gap-2 text-sm text-text-primary",
					children: [/* @__PURE__ */ I(A, {
						checked: d.includes(e),
						onChange: (t) => f((n) => t ? [...n, e] : n.filter((t) => t !== e))
					}), e]
				}, e)), (e.choices ?? []).length === 0 && /* @__PURE__ */ I(r, {
					size: "xs",
					tone: "tertiary",
					children: "This column has no choices yet"
				})]
			}),
			(p.input === "text" || p.input === "number" || p.input === "date") && /* @__PURE__ */ I(x, {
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
function ke({ column: e, anchor: t, onSave: n, onClose: r }) {
	let [i, a] = P(e.choices ?? []);
	return /* @__PURE__ */ I(k, {
		open: !0,
		anchor: t,
		title: `Choices of ${e.title}`,
		submitLabel: "Save",
		onSubmit: () => {
			n(i), r();
		},
		onClose: r,
		"data-testid": "sheet-choices-form",
		children: /* @__PURE__ */ I(ne, {
			label: "Choices",
			hint: "Press Enter after each one",
			children: /* @__PURE__ */ I(O, {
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
var J = (e, t, n) => Math.max(t, Math.min(n, e));
function Ae(e, t) {
	return {
		top: Math.min(e.row, t.row),
		left: Math.min(e.col, t.col),
		bottom: Math.max(e.row, t.row),
		right: Math.max(e.col, t.col)
	};
}
var Y = (e) => e.bottom - e.top + 1, X = (e) => e.right - e.left + 1, je = (e) => Y(e) * X(e), Me = (e, t) => t >= e.top && t <= e.bottom;
function Ne(e, t, n, r) {
	let [i, a] = [Y(e), X(e)], [o, s] = [t.row - e.top, t.col - e.left], c = ((n === "row" ? o * a + s : s * i + o) + r + i * a) % (i * a);
	return n === "row" ? {
		row: e.top + Math.floor(c / a),
		col: e.left + c % a
	} : {
		row: e.top + c % i,
		col: e.left + Math.floor(c / i)
	};
}
function Pe(e, t, n, r) {
	let i = t === 1 ? n - 1 : 0;
	if (e === i) return e;
	let a = e + t, o = r(e) && r(a);
	for (; a !== i && r(a + (o ? t : 0)) === o;) a += t;
	return a;
}
//#endregion
//#region src/components/sheet/sheetTypes.ts
function Z(e) {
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
	return Z(e) ? e.message : q(t).problem(e, t);
}
var Re = (e) => `#${e.error.toUpperCase()}`;
function ze(e, t) {
	let n = [], r = [], i = e.snapshot.columns.slice(t.left, t.right + 1);
	for (let a = t.top; a <= t.bottom; a++) {
		let t = e.rowIds[a];
		n.push(i.map((n) => {
			let r = Ie(e, t, n.id);
			return Z(r) ? Re(r) : K(r);
		})), r.push(i.map((n) => Fe(e, t, n.id)));
	}
	return {
		results: n,
		sources: r
	};
}
function Be({ snapshot: e, rowIds: t }, n, r) {
	let i = Math.max(...r.map((e) => e.length)), a = Y(n) % r.length === 0 && X(n) % i === 0, o = a ? Y(n) : r.length, s = a ? X(n) : i, c = e.columns.slice(n.left, n.left + s), l = [], u = [];
	for (let e = 0; e < o; e++) {
		let a = c.flatMap((t, n) => {
			let a = r[e % r.length][n % i];
			return t.readOnly || a === void 0 ? [] : [{
				colId: t.id,
				value: ve(t, a)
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
		cells: Y(t) * X(t),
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
	let o = N(null), s = ce(), c = q(n).edit === "choices", l = n.choices ?? [], [u, d] = P(t.replace), f = c && u ? l.filter((e) => e.toLowerCase().includes(t.text.trim().toLowerCase())) : l, [p, m] = P(() => l.indexOf(t.text)), h = c && !t.text.startsWith("="), g = h ? f[p] ?? (u && t.text.trim() ? f[0] : void 0) : void 0;
	se(() => {
		let e = o.current;
		e && (e.focus({ preventScroll: !0 }), e.setSelectionRange(e.value.length, e.value.length));
	}, []);
	let _ = (e) => {
		g !== void 0 && a(g), i.commitEdit(e);
	};
	return /* @__PURE__ */ L(F, { children: [/* @__PURE__ */ I(x, {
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
	}), /* @__PURE__ */ I(C, {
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
		children: /* @__PURE__ */ L("div", {
			role: "listbox",
			id: s,
			"aria-label": `${n.title} choices`,
			className: "uic-menu-scroll",
			children: [f.map((t, r) => /* @__PURE__ */ I("div", {
				role: "option",
				id: `${s}-${r}`,
				"aria-selected": t === g,
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => {
					a(t), i.commitEdit(), i.focusGrid();
				},
				className: e("flex cursor-pointer items-center rounded px-2 py-1.5 text-sm text-text-primary hover:bg-surface-hover pointer-coarse:py-2.5", t === g && "bg-surface-hover"),
				children: q(n).draw?.(t, n) ?? t
			}, t)), f.length === 0 && /* @__PURE__ */ I("div", {
				className: "px-2 py-1.5 text-xs text-text-tertiary",
				children: l.length === 0 ? "No choices yet. Add them from the column menu." : "Not one of the choices"
			})]
		})
	})] });
}
//#endregion
//#region src/components/sheet/SheetFormulaLine.tsx
function tt({ place: e, text: t, locked: n, commands: i, onEnter: a, onText: o }) {
	return /* @__PURE__ */ L("div", {
		className: "flex h-8 items-center border-b border-border bg-surface",
		children: [
			/* @__PURE__ */ I(r, {
				size: "xs",
				weight: "medium",
				tone: "secondary",
				truncate: !0,
				className: "w-36 shrink-0 px-2 @max-[30rem]:w-24",
				"data-testid": "sheet-place",
				children: e
			}),
			/* @__PURE__ */ I("span", {
				"aria-hidden": "true",
				className: "border-l border-border px-2 font-code text-xs italic text-text-tertiary",
				children: "fx"
			}),
			/* @__PURE__ */ I(x, {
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
function it(e, { ownWidths: t, touch: n, gridWidth: r, frozenColumns: i = 1 }) {
	let a = n ? 48 : 52, o = e.map((e, n) => {
		let i = t[e.id] ?? _e(e);
		return n === 0 && r > 0 ? Math.min(i, Math.max(96, Math.round(r * rt))) : i;
	}), s = [a];
	for (let e of o) s.push(s[s.length - 1] + e);
	let c = J(i, 1, Math.max(1, Math.min(3, o.length)));
	for (; c > 1 && r > 0 && s[c] > r * rt;) --c;
	return {
		rowHeight: nt(n),
		headerHeight: nt(n),
		gutter: a,
		widths: o,
		edges: s,
		frozenCount: c,
		frozen: s[Math.min(c, o.length)],
		template: [a, ...o].map((e) => `${e}px`).join(" ")
	};
}
var at = (e) => J(Math.round(e), 48, 640);
function ot(e, t, { row: n, col: r }) {
	let { top: i, left: a } = t;
	if (n >= 0) {
		let r = n * e.rowHeight, a = t.height - e.headerHeight;
		r < i ? i = r : r + e.rowHeight > i + a && (i = r + e.rowHeight - a);
	}
	return r >= e.frozenCount && (e.edges[r] - e.frozen < a ? a = e.edges[r] - e.frozen : e.edges[r + 1] > a + t.width && (a = Math.min(e.edges[r + 1] - t.width, e.edges[r] - e.frozen))), {
		top: i,
		left: a
	};
}
function st(e, t, n, r, i) {
	let a = J(Math.floor((r - e.headerHeight + t.top) / e.rowHeight), 0, i - 1), o = n < e.frozen ? n : n + t.left, s = e.edges.findIndex((e) => o < e);
	return {
		row: a,
		col: J((s < 0 ? e.edges.length : s) - 1, 0, e.widths.length - 1)
	};
}
//#endregion
//#region src/components/sheet/SheetPeerMark.tsx
function ct({ peers: t, inside: n, corner: r }) {
	let [i] = t, a = t.map((e) => e.editing ? `${e.name}, typing` : e.name).join(" and ");
	return /* @__PURE__ */ L("span", {
		"data-sheet-peer": "",
		className: "pointer-events-none absolute inset-0 z-[1] border-2",
		style: { borderColor: i.color },
		children: [/* @__PURE__ */ L("span", {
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
		}), /* @__PURE__ */ L("span", {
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
var ut = (e, t, n) => `${e}-${t}-${n}`, dt = (e, t) => `${e}\n${t}`, ft = [
	"left-(--sheet-gutter)",
	"left-(--sheet-left-1)",
	"left-(--sheet-left-2)"
], pt = (t, n) => e("sticky z-[2]", ft[t], t === n - 1 && "border-r-border-emphasis"), mt = {
	left: "justify-start",
	right: "justify-end text-right tabular-nums",
	center: "justify-center"
};
function ht({ uid: t, rowId: n, row: r, height: i, frozen: a, snapshot: o, evaluate: s, readOnly: c, activeCol: l, selected: u, filling: f, handleCol: p, edit: m, peers: h, changed: g, query: _, menu: v, commands: y, onText: x }) {
	let S = {
		top: r * i,
		height: i
	};
	return /* @__PURE__ */ L("div", {
		role: "row",
		"aria-rowindex": r + 2,
		"data-sheet-row": n,
		className: "absolute left-0 grid grid-cols-(--sheet-columns)",
		style: S,
		children: [/* @__PURE__ */ L("div", {
			role: "rowheader",
			"aria-colindex": 1,
			"data-row": r,
			"data-col": 0,
			...z("gutter"),
			className: e("sticky left-0 z-[2] flex select-none items-center border-b border-r border-border bg-surface-panel pl-1.5 text-xs tabular-nums text-text-tertiary", u && "bg-surface-emphasis font-medium text-text-primary"),
			children: [/* @__PURE__ */ I("span", {
				className: "min-w-0 flex-1 text-right",
				children: r + 1
			}), /* @__PURE__ */ I("span", {
				className: "flex w-5 shrink-0 justify-center",
				onMouseDown: (e) => e.preventDefault(),
				onPointerDown: (e) => e.stopPropagation(),
				onClick: (e) => e.stopPropagation(),
				children: v && /* @__PURE__ */ I(T, {
					trigger: /* @__PURE__ */ I(d, {
						size: 14,
						className: "rotate-90"
					}),
					triggerLabel: `Row ${r + 1} actions`,
					triggerVariant: "link",
					triggerClassName: "h-5 w-4 p-0",
					triggerTabIndex: -1,
					triggerAttributes: { "data-sheet-row-menu": "" },
					sections: v,
					"data-testid": "sheet-row-menu"
				})
			})]
		}), o.columns.map((i, d) => {
			let v = Ie({
				snapshot: o,
				evaluate: s
			}, n, i.id), S = Le(v, i), C = q(i), w = Z(v) ? Re(v) : C.format(v), T = u !== null && d >= u.left && d <= u.right, E = !T && f !== null && d >= f.left && d <= f.right, D = T ? u : E ? f : null, ee = d === l, te = c || i.readOnly === !0, O = m?.colId === i.id ? m : null, k = h?.filter((e) => e.colId === i.id), ne = _ !== "" && w.toLowerCase().includes(_), A = O?.origin === "line" ? O.text : S ? w : C.draw && !Z(v) ? C.draw(v, i) : w, re = /* @__PURE__ */ I("span", {
				className: e("flex h-full min-w-0 items-center px-2", mt[C.align]),
				children: typeof A == "string" ? /* @__PURE__ */ I("span", {
					className: "truncate",
					children: A
				}) : A
			});
			return /* @__PURE__ */ L("div", {
				role: "gridcell",
				id: ut(t, r, d),
				"aria-colindex": d + 2,
				"aria-selected": T,
				"aria-readonly": te || void 0,
				"aria-invalid": S !== null || void 0,
				"data-row": r,
				"data-col": d,
				...z("cell"),
				className: e("group/cell relative min-w-0 cursor-cell select-none border-b border-r border-border-subtle bg-surface text-sm text-text-primary hover:bg-surface-hover", d < a && e(pt(d, a), "font-medium"), i.readOnly && "bg-surface-inset text-text-secondary", ne && "bg-warning-bg hover:bg-warning-bg", S !== null && "bg-danger-callout text-danger-fg hover:bg-danger-callout", O && "z-[3]"),
				children: [
					g?.has(dt(n, i.id)) && /* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						"data-sheet-changed": "",
						className: "sheet-cell-changed"
					}),
					S === null ? re : /* @__PURE__ */ I(b, {
						content: S,
						triggerClassName: "block h-full min-w-0",
						placement: "bottom",
						children: re
					}),
					S !== null && /* @__PURE__ */ L(F, { children: [/* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						className: "absolute right-0 top-0 border-l-[7px] border-t-[7px] border-l-transparent border-t-danger"
					}), /* @__PURE__ */ L("span", {
						className: "sr-only",
						children: ["Error: ", S]
					})] }),
					C.edit === "toggle" && /* @__PURE__ */ I("span", {
						className: "sr-only",
						children: w || "No"
					}),
					D && /* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						className: e("pointer-events-none absolute inset-0 border-primary", T && !ee && "bg-primary/10", E && "border-dashed", gt(D, d))
					}),
					ee && /* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						"data-sheet-active": "",
						className: "pointer-events-none absolute inset-0 border-2 border-primary"
					}),
					k && k.length > 0 && /* @__PURE__ */ I(ct, {
						peers: k,
						inside: r === 0,
						corner: C.align === "left" ? "right" : "left"
					}),
					d === p && !O && /* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						title: "Drag down to fill",
						...z("fill"),
						className: e("absolute bottom-0 right-0 z-[1] size-2 cursor-crosshair touch-none border-l border-t border-surface bg-primary", "pointer-coarse:size-2.5 pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 pointer-coarse:after:content-[\"\"]")
					}),
					O?.origin === "cell" && /* @__PURE__ */ I(et, {
						edit: O,
						column: i,
						label: `${i.title}, row ${r + 1}`,
						commands: y,
						onText: x
					})
				]
			}, i.id);
		})]
	});
}
function gt(t, n) {
	return e(t.top && "border-t", t.bottom && "border-b", n === t.left && "border-l", n === t.right && "border-r");
}
var _t = (e, t) => e === t || e !== null && t !== null && e.left === t.left && e.right === t.right && e.top === t.top && e.bottom === t.bottom, vt = oe(ht, (e, t) => Object.keys(t).every((n) => n === "selected" || n === "filling" ? _t(e[n], t[n]) : e[n] === t[n])), yt = {
	asc: "ascending",
	desc: "descending"
};
function bt({ uid: t, columns: n, frozen: r, height: i, view: a, readOnly: o, activeCol: c, selected: l, renaming: u, menuFor: d, onRenamed: f, onResizeStart: p, onResizeToFit: h }) {
	return /* @__PURE__ */ L("div", {
		role: "row",
		"aria-rowindex": 1,
		className: "grid grid-cols-(--sheet-columns)",
		style: { height: i },
		children: [/* @__PURE__ */ I("div", {
			role: "columnheader",
			"aria-colindex": 1,
			"data-row": -1,
			"data-col": 0,
			...z("corner"),
			className: "sticky left-0 z-[2] cursor-pointer border-b border-r border-border bg-surface-panel hover:bg-surface-hover",
			children: /* @__PURE__ */ I("span", {
				className: "sr-only",
				children: "Row number. Press to select everything"
			})
		}), n.map((n, i) => {
			let _ = a.sort.findIndex((e) => e.colId === n.id), v = a.sort[_], b = a.filters.some((e) => e.colId === n.id), x = i === c;
			return /* @__PURE__ */ L("div", {
				role: "columnheader",
				id: ut(t, -1, i),
				"aria-colindex": i + 2,
				"aria-sort": _ === 0 ? yt[v.dir] : void 0,
				"data-row": -1,
				"data-col": i,
				"data-sheet-column": n.id,
				...z("header"),
				className: e("group relative flex min-w-0 select-none items-center gap-1 border-b border-r border-border bg-surface-panel pl-2 pr-1.5", "text-xs font-semibold text-text-secondary hover:bg-surface-hover", i < r && pt(i, r), l && i >= l.left && i <= l.right && "bg-surface-emphasis text-text-primary"),
				children: [
					u === n.id ? /* @__PURE__ */ I(xt, {
						column: n,
						onDone: (e) => f(n, e)
					}) : /* @__PURE__ */ I("span", {
						className: "min-w-0 truncate",
						title: n.title,
						children: n.title
					}),
					n.readOnly && !o && /* @__PURE__ */ I(s, {
						size: 12,
						className: "shrink-0 text-text-tertiary",
						"aria-label": "Read only"
					}),
					v && /* @__PURE__ */ L("span", {
						className: "flex shrink-0 items-center text-primary-fg",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ I(y, {
							size: 12,
							className: v.dir === "desc" ? "rotate-180" : void 0
						}), a.sort.length > 1 && _ + 1]
					}),
					b && /* @__PURE__ */ L("span", {
						className: "flex shrink-0 text-primary-fg",
						children: [/* @__PURE__ */ I(g, { size: 12 }), /* @__PURE__ */ I("span", {
							className: "sr-only",
							children: ", filtered"
						})]
					}),
					/* @__PURE__ */ I("span", {
						className: e("absolute right-1.5 flex rounded bg-surface-hover opacity-0 group-hover:opacity-100 has-[[aria-expanded=true]]:opacity-100", "pointer-coarse:static pointer-coarse:ml-auto pointer-coarse:bg-transparent pointer-coarse:opacity-100", x && "opacity-100"),
						onMouseDown: (e) => e.preventDefault(),
						onPointerDown: (e) => e.stopPropagation(),
						onClick: (e) => e.stopPropagation(),
						children: /* @__PURE__ */ I(T, {
							trigger: /* @__PURE__ */ I(m, { size: 14 }),
							triggerLabel: `${n.title} column menu`,
							triggerVariant: "link",
							triggerClassName: "h-5 w-5 p-0",
							triggerTabIndex: -1,
							triggerAttributes: { "data-sheet-column-menu": String(i) },
							sections: d(n),
							align: "end",
							"data-testid": "sheet-column-menu"
						})
					}),
					x && /* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						"data-sheet-active": "",
						className: "pointer-events-none absolute inset-0 border-2 border-primary"
					}),
					/* @__PURE__ */ I("span", {
						"aria-hidden": "true",
						title: "Drag to resize, double-click to fit",
						"data-sheet-resize": n.id,
						onPointerDown: (e) => p(i, e),
						onClick: (e) => e.stopPropagation(),
						onDoubleClick: () => h(i),
						className: "absolute inset-y-0 right-0 z-[1] w-1.5 cursor-col-resize touch-none hover:bg-primary/40 active:bg-primary pointer-coarse:w-3"
					})
				]
			}, n.id);
		})]
	});
}
function xt({ column: e, onDone: t }) {
	let n = N(null), r = N(!1), i = (e) => {
		r.current || (r.current = !0, t(e));
	};
	return se(() => {
		n.current?.focus(), n.current?.select();
	}, []), /* @__PURE__ */ I(x, {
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
function St(e, t, n, r) {
	let { sortLabels: i } = q(e), a = t.sort.find((t) => t.colId === e.id)?.dir, s = t.filters.some((t) => t.colId === e.id), d = ["asc", "desc"].map((t) => ({
		label: i[t],
		icon: /* @__PURE__ */ I(y, {
			size: Q,
			className: t === "desc" ? "rotate-180" : void 0
		}),
		active: a === t,
		onSelect: () => r.sort({
			colId: e.id,
			dir: t
		})
	}));
	if (a && d.push({
		label: "Clear sort",
		icon: /* @__PURE__ */ I(p, { size: Q }),
		onSelect: () => r.sort(null)
	}), d.push({
		label: s ? "Change filter" : "Filter",
		icon: /* @__PURE__ */ I(g, { size: Q }),
		onSelect: r.filter
	}), s && d.push({
		label: "Clear filter",
		icon: /* @__PURE__ */ I(p, { size: Q }),
		onSelect: r.clearFilter
	}), n) return [{ items: d }];
	let f = [{
		label: "Insert column left",
		icon: /* @__PURE__ */ I(m, {
			size: Q,
			dir: "left"
		}),
		onSelect: () => r.insert("left")
	}, {
		label: "Insert column right",
		icon: /* @__PURE__ */ I(m, {
			size: Q,
			dir: "right"
		}),
		onSelect: () => r.insert("right")
	}];
	if (e.readOnly) return [{ items: d }, { items: f }];
	let h = [{
		label: "Rename",
		icon: /* @__PURE__ */ I(l, { size: Q }),
		trailing: "F2",
		onSelect: r.rename
	}, {
		label: "Change type",
		icon: /* @__PURE__ */ I(c, { size: Q }),
		submenu: [{ items: ge.map((t) => ({
			label: he[t].label,
			checked: t === e.type,
			onSelect: () => {
				t !== e.type && r.changeType(t);
			}
		})) }]
	}];
	return q(e).edit === "choices" && h.push({
		label: "Edit choices",
		icon: /* @__PURE__ */ I(u, { size: Q }),
		onSelect: r.editChoices
	}), [
		{ items: d },
		{ items: h },
		{ items: f },
		{ items: [{
			label: "Delete column",
			icon: /* @__PURE__ */ I(o, { size: Q }),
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
function Ct(e, t) {
	let n = e === 1 ? "row" : `${e.toLocaleString()} rows`;
	return [{ items: [{
		label: `Insert ${n} above`,
		icon: /* @__PURE__ */ I(m, {
			size: Q,
			dir: "up"
		}),
		onSelect: () => t.insert("above")
	}, {
		label: `Insert ${n} below`,
		icon: /* @__PURE__ */ I(m, { size: Q }),
		onSelect: () => t.insert("below")
	}] }, { items: [{
		label: `Delete ${n}`,
		icon: /* @__PURE__ */ I(o, { size: Q }),
		danger: !0,
		onSelect: t.remove
	}] }];
}
//#endregion
//#region src/components/sheet/SheetStatusLine.tsx
var wt = new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 });
function Tt({ shownRows: n, allRows: i, notice: a, problem: o, totals: s, onAddRow: c, onAddColumn: l }) {
	let u = n === i ? `${i.toLocaleString()} ${i === 1 ? "row" : "rows"}` : `${n.toLocaleString()} of ${i.toLocaleString()} rows`, d = o ?? a;
	return /* @__PURE__ */ L("div", {
		className: "flex h-8 items-center gap-1 border-t border-border bg-surface-panel px-1",
		children: [
			c && /* @__PURE__ */ L(t, {
				size: "sm",
				variant: "ghost",
				className: "shrink-0 px-1.5",
				onClick: c,
				"aria-label": "Add row",
				children: [/* @__PURE__ */ I(f, { size: 12 }), " Row"]
			}),
			l && /* @__PURE__ */ L(t, {
				size: "sm",
				variant: "ghost",
				className: "shrink-0 px-1.5",
				onClick: l,
				"aria-label": "Add column",
				children: [/* @__PURE__ */ I(f, { size: 12 }), " Column"]
			}),
			/* @__PURE__ */ I(r, {
				size: "xs",
				tone: "tertiary",
				className: e("shrink-0 px-1.5", d && "@max-[30rem]:hidden"),
				"data-testid": "sheet-row-count",
				children: u
			}),
			/* @__PURE__ */ I(r, {
				size: "xs",
				tone: o ? "danger" : "secondary",
				truncate: !0,
				className: "flex-1 px-1.5",
				"data-testid": "sheet-notice",
				children: d
			}),
			/* @__PURE__ */ I(te, { message: a }),
			s && /* @__PURE__ */ L(r, {
				size: "xs",
				tone: "secondary",
				tabular: !0,
				className: "shrink-0 gap-3 px-1.5",
				"data-testid": "sheet-totals",
				children: [
					s.numbers > 1 && /* @__PURE__ */ L("span", { children: ["Sum ", wt.format(s.sum)] }),
					s.numbers > 1 && /* @__PURE__ */ L("span", {
						className: "@max-[30rem]:hidden",
						children: ["Average ", wt.format(s.sum / s.numbers)]
					}),
					/* @__PURE__ */ L("span", {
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
function Et({ ref: e, columns: r, view: i, onViewChange: o, onLeaveFind: s, onApplyForEveryone: c, onUndo: l, onRedo: u }) {
	let d = (e) => r.find((t) => t.id === e), f = i.sort.flatMap((e) => {
		let t = d(e.colId);
		return t ? [{
			key: `sort-${e.colId}`,
			label: Ce(t, e),
			rest: {
				...i,
				sort: i.sort.filter((t) => t !== e)
			}
		}] : [];
	}), p = i.filters.flatMap((e, t) => {
		let n = d(e.colId);
		return n ? [{
			key: `filter-${e.colId}-${t}`,
			label: Se(n, e),
			rest: {
				...i,
				filters: i.filters.filter((t) => t !== e)
			}
		}] : [];
	});
	return /* @__PURE__ */ L("div", {
		ref: e,
		role: "group",
		"aria-label": "Find and filter",
		className: "flex items-center gap-2 border-b border-border bg-surface px-2 py-1.5",
		children: [
			/* @__PURE__ */ I(w, {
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
			/* @__PURE__ */ I("div", {
				className: "flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none]",
				children: [...f, ...p].map(({ key: e, label: t, rest: r }) => /* @__PURE__ */ I(n, {
					size: "sm",
					tone: "info",
					className: "shrink-0 whitespace-nowrap",
					onRemove: () => o(r),
					removeLabel: `Remove: ${t}`,
					children: t
				}, e))
			}),
			c && i.sort.length > 0 && /* @__PURE__ */ I(t, {
				size: "sm",
				variant: "secondary",
				className: "shrink-0",
				onClick: c,
				"data-testid": "sheet-apply",
				children: "Apply for everyone"
			}),
			l && /* @__PURE__ */ I(a, {
				size: "sm",
				variant: "ghost",
				"aria-label": "Undo",
				title: "Undo",
				icon: /* @__PURE__ */ I(h, { size: 16 }),
				onClick: l
			}),
			u && /* @__PURE__ */ I(a, {
				size: "sm",
				variant: "ghost",
				"aria-label": "Redo",
				title: "Redo",
				icon: /* @__PURE__ */ I(v, { size: 16 }),
				onClick: u
			})
		]
	});
}
//#endregion
//#region src/components/sheet/sheetClipboard.ts
function Dt(e) {
	return e.map((e) => e.map((e) => /[\t\n\r"]/.test(e) ? `"${e.replace(/"/g, "\"\"")}"` : e).join("	")).join("\n");
}
function Ot(e) {
	let t = e.replace(/\r\n?/g, "\n"), n = [[]], r = "", i = 0, a = () => {
		n[n.length - 1].push(r), r = "";
	};
	for (; i < t.length;) {
		if (r === "" && t[i] === "\"") {
			let e = kt(t, i + 1);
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
function kt(e, t) {
	for (let n = t; n < e.length; n++) if (e[n] === "\"") {
		if (e[n + 1] === "\"") n++;
		else return n;
	}
	return -1;
}
//#endregion
//#region src/components/sheet/useSheetCommands.ts
var $ = (e, t) => `${e.toLocaleString()} ${t}${e === 1 ? "" : "s"}`;
function At(e) {
	let { surface: t, readOnly: n, selection: r, editing: a, say: o, focusGrid: s, renameColumn: c } = e, { snapshot: l, rowIds: u } = t, { columns: d } = l, { active: f, rect: p } = r, m = N(null), h = N(null), g = (t) => {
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
			row: J(f.row + t, 0, u.length - 1),
			col: t === 1 ? m.current ?? f.col : f.col
		});
		let n = m.current ?? f.col, i = J(f.row * d.length + f.col + t, 0, u.length * d.length - 1);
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
			value: ve(r, n.text)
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
		let { results: n, sources: r } = ze(t, p), i = Dt(n);
		e.setData("text/plain", i), h.current = {
			text: i,
			sources: r
		}, o(`Copied ${$(je(p), "cell")}`);
	}), te = i((e) => {
		ee(e);
		let n = E();
		n && (_(Ve(t, n)), o(`Cut ${$(je(n), "cell")}`));
	}), O = i((e) => {
		let n = E();
		if (!n || e === "") return;
		let i = h.current?.text === e.replace(/\r\n/g, "\n") ? h.current.sources : null, { edits: a, extraRows: s, covers: c, droppedColumns: l } = Be(t, n, i ?? Ot(e));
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
	}, ne = i((e) => {
		let t = E();
		t && e > t.bottom && k(t, Math.min(e, u.length - 1));
	}), A = i(() => {
		let e = E();
		e && Y(e) > 1 && k({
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
		re(Y(p), e === "above" ? u[p.top] : t[t.indexOf(u[p.bottom]) + 1]);
	}), ae = i(() => re(1)), oe = i(() => {
		if (!p) return;
		let e = u.slice(p.top, p.bottom + 1);
		g([{
			op: "delete-rows",
			rowIds: e
		}]), y({
			row: p.top,
			col: f?.col ?? 0
		}), o(`Deleted ${$(e.length, "row")}`);
	}), j = i((e) => {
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
	}), se = i((e, t) => {
		g([{
			op: "update-column",
			colId: e,
			patch: t
		}]);
	}), ce = i((e, t) => {
		g([{
			op: "update-column",
			colId: e.id,
			patch: t === "choice" ? {
				type: t,
				choices: Je(l, e)
			} : { type: t }
		}]), o(`${e.title} is now ${q({
			...e,
			type: t
		}).label.toLowerCase()}`);
	}), le = i((e) => {
		g([{
			op: "delete-column",
			colId: e.id
		}]), o(`Deleted ${e.title}`);
	}), [M] = P(() => ({
		focusGrid: x,
		goTo: y,
		startEdit: b,
		commitEdit: C,
		cancelEdit: w,
		advance: S,
		toggle: T,
		clear: D,
		copy: ee,
		cut: te,
		paste: O,
		fillTo: ne,
		fillRange: A,
		insertRows: ie,
		addRow: ae,
		deleteRows: oe,
		insertColumn: j,
		updateColumn: se,
		changeColumnType: ce,
		deleteColumn: le
	}));
	return M;
}
//#endregion
//#region src/components/sheet/useSheetEditing.ts
function jt() {
	let [e, t] = P(null), n = N(null), r = j((e) => {
		n.current = e, t(e);
	}, []);
	return {
		edit: e,
		read: j(() => n.current, []),
		start: r,
		change: j((e) => {
			n.current && r({
				...n.current,
				...e
			});
		}, [r]),
		end: j(() => {
			let e = n.current;
			return e && r(null), e;
		}, [r])
	};
}
//#endregion
//#region src/components/sheet/useSheetKeys.ts
var Mt = {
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
}, Nt = /* @__PURE__ */ new Set([
	"Process",
	"Dead",
	"Unidentified"
]);
function Pt(e) {
	let { surface: t, selection: n, commands: r, pageRows: i, say: a, onUndo: o, onRedo: s, onFind: c, onOpenMenu: l, onRename: u, onResize: d } = e, f = N(!1);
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
				row: J(e.row, -1, y.row),
				col: J(e.col, 0, y.col)
			};
			S && !w ? n.extendTo(t) : r.goTo(t);
		}, E = Mt[x];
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
				row: Pe(n.row, E.row || 1, _.length, (e) => r({
					row: e,
					col: n.col
				})),
				col: n.col
			} : {
				row: n.row,
				col: Pe(n.col, E.col, v.length, (e) => r({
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
			case "Enter": return C(), w ? l(p) : S ? r.advance("col", -1) : q(v[p.col]).edit === "toggle" ? r.toggle(p) : r.startEdit(p);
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
				if (q(v[p.col]).edit === "toggle") return C(), r.toggle(p);
		}
		if (!(w || q(v[p.col]).edit === "toggle")) {
			if (Nt.has(x)) {
				ue(() => r.startEdit(p, {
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
var Ft = 14;
function It(e) {
	let { scroller: t, geometry: n, viewport: r, selection: i, commands: a, rowCount: o, columnCount: s } = e, [c, l] = P(null), u = N("mouse"), d = (e) => {
		let t = e.target instanceof Element ? e.target.closest(`[${R}]`) : null, n = t?.closest("[data-row][data-col]");
		return !t || !n ? null : {
			part: t.getAttribute(R),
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
			let e = s.getBoundingClientRect(), t = c.y > e.bottom ? Ft : c.y < e.top + n.headerHeight ? -14 : 0, i = c.x > e.right ? Ft : c.x < e.left ? -14 : 0;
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
function Lt(e, t) {
	let [n, r] = P(null), [i, a] = P(t), o = M(() => new Map(t.map((e, t) => [e, t])), [t]), s = M(() => new Map(e.map((e, t) => [e.id, t])), [e]), c = (n) => ({
		row: n.rowId === void 0 ? -1 : o.get(n.rowId) ?? J(n.at.row, -1, t.length - 1),
		col: s.get(n.colId) ?? J(n.at.col, 0, e.length - 1)
	}), l = j((n) => {
		let r = {
			row: J(n.row, -1, t.length - 1),
			col: J(n.col, 0, e.length - 1)
		};
		return {
			rowId: r.row === -1 ? void 0 : t[r.row],
			colId: e[r.col].id,
			at: r
		};
	}, [e, t]);
	t !== i && (a(t), n && !Rt(n, i, t, o) && r({
		active: n.active,
		from: n.active,
		to: n.active
	}));
	let u = j((t) => {
		if (e.length === 0) return;
		let n = l(t);
		r({
			active: n,
			from: n,
			to: n
		});
	}, [e.length, l]), d = j((e) => {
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
	}, [t.length]), f = j((t) => {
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
	}, [e.length, l]), p = j((n, i, a = n) => {
		e.length !== 0 && t.length !== 0 && r({
			active: l(a),
			from: l(n),
			to: l(i)
		});
	}, [
		e.length,
		t.length,
		l
	]), m = j((e) => {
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
		rect: y ? Ae(v.from, v.to) : null,
		select: u,
		selectInserted: d,
		extendTo: f,
		selectRange: p,
		moveWithin: m
	};
}
function Rt(e, t, n, r) {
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
var zt = 8, Bt = 640;
function Vt(e, t, n) {
	let [r, i] = P({
		width: 0,
		height: 0
	}), [a, o] = P(0), s = N(n);
	s.current = n;
	let c = j(() => {
		let t = e.current;
		return {
			top: t?.scrollTop ?? 0,
			left: t?.scrollLeft ?? 0,
			width: t?.clientWidth ?? 0,
			height: t?.clientHeight || Bt
		};
	}, [e]), l = j(() => {
		o(Math.floor(c().top / s.current));
	}, [c]), u = j((t) => {
		let n = e.current;
		n && (n.scrollTop !== t.top && (n.scrollTop = t.top), n.scrollLeft !== t.left && (n.scrollLeft = t.left), l());
	}, [e, l]);
	le(() => {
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
	let d = Math.ceil((r.height || Bt) / n), f = J(a, 0, Math.max(0, t - d));
	return {
		size: r,
		first: Math.max(0, f - zt),
		end: Math.min(t, f + d + zt),
		shownRows: d,
		readScroll: c,
		scrollTo: u,
		onScroll: l
	};
}
//#endregion
//#region src/components/sheet/SheetGrid.tsx
var Ht = 1600, Ut = [];
function Wt({ snapshot: t, rowIds: n, view: r, onViewChange: a, onOps: o, evaluate: s, peers: c = Ut, onActiveCellChange: l, changedCells: u, onUndo: d, onRedo: f, onApplyForEveryone: p, frozenColumns: m = 1, readOnly: h = !1, "aria-label": g, className: _, "data-testid": v = "sheet-grid" }) {
	let y = ce(), { columns: b } = t, x = N(null), S = N(null), C = M(() => ({
		snapshot: t,
		rowIds: n,
		evaluate: s
	}), [
		t,
		n,
		s
	]), w = re("(pointer: coarse)"), [T, D] = P({}), [te, O] = P(""), [k, ne] = P(null), [A, ie] = P(null), ae = N(null), oe = nt(w), F = Vt(x, n.length, oe), R = M(() => it(b, {
		ownWidths: T,
		touch: w,
		gridWidth: F.size.width,
		frozenColumns: typeof m == "function" ? m(b) : m
	}), [
		b,
		T,
		w,
		F.size.width,
		m
	]), z = Lt(b, n), { active: B, rect: V } = z, de = jt(), { edit: H } = de, fe = () => x.current?.focus({ preventScroll: !0 }), U = At({
		surface: C,
		readOnly: h,
		selection: z,
		editing: de,
		onOps: o,
		say: O,
		focusGrid: fe,
		renameColumn: ne
	}), W = It({
		scroller: x,
		geometry: R,
		viewport: F,
		selection: z,
		commands: U,
		rowCount: n.length,
		columnCount: b.length
	}), G = B ? b[B.col] : void 0, K = B && B.row !== -1 ? n[B.row] : void 0, pe = G && B && K !== void 0 ? {
		place: `${G.title} ${B.row + 1}`,
		source: Fe(C, K, G.id)
	} : null, me = z.ends && V && je(V) > 1 ? z.ends.to : B, he = N(!1);
	le(() => {
		if (!he.current) {
			he.current = !0;
			return;
		}
		me && F.scrollTo(ot(R, F.readScroll(), me));
	}, [me?.row, me?.col]);
	let ge = H !== null, q = i(l), _e = G?.id;
	se(() => {
		q(K !== void 0 && _e !== void 0 ? {
			rowId: K,
			colId: _e,
			editing: ge
		} : null);
	}, [
		q,
		K,
		_e,
		ge
	]);
	let ve = H !== null && (!n.includes(H.rowId) || !b.some((e) => e.id === H.colId));
	se(() => {
		ve && U.commitEdit();
	}, [ve, U]);
	let [be, xe] = P(void 0);
	se(() => {
		if (!u || u.length === 0) return;
		xe(new Set(u.map((e) => dt(e.rowId, e.colId))));
		let e = window.setTimeout(() => xe(void 0), Ht);
		return () => window.clearTimeout(e);
	}, [u]);
	let Se = M(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of c) t.rowId !== void 0 && e.set(t.rowId, [...e.get(t.rowId) ?? [], t]);
		return e;
	}, [c]), Ce = (e, t) => {
		h ? D((n) => ({
			...n,
			[e.id]: at(t)
		})) : U.updateColumn(e.id, { width: at(t) }), O(`${e.title} is ${at(t)} pixels wide`);
	}, we = (e, t) => {
		t.preventDefault(), t.stopPropagation();
		let n = b[e], [r, i] = [t.clientX, R.widths[e]], a = i, o = (e) => {
			a = at(i + e.clientX - r), D((e) => ({
				...e,
				[n.id]: a
			}));
		}, s = () => {
			window.removeEventListener("pointermove", o), window.removeEventListener("pointerup", s), window.removeEventListener("pointercancel", s), a !== i && (h || D((e) => Object.fromEntries(Object.entries(e).filter(([e]) => e !== n.id))), Ce(n, a));
		};
		window.addEventListener("pointermove", o), window.addEventListener("pointerup", s), window.addEventListener("pointercancel", s);
	}, De = (e) => {
		let t = x.current?.querySelectorAll(`[data-col="${e}"]:not([role="rowheader"]) .truncate`) ?? [], n = Math.max(0, ...Array.from(t, (e) => e.scrollWidth));
		n > 0 && Ce(b[e], n + 34);
	}, J = (e, t) => {
		ne(null), fe(), t && t !== e.title && U.updateColumn(e.id, { title: t });
	}, Ae = (e) => x.current?.querySelector(`[data-sheet-column="${CSS.escape(e)}"]`) ?? null, X = (e) => {
		window.setTimeout(e, 0);
	}, Ne = (e, t) => X(() => {
		ae.current = Ae(t), ie({
			kind: e,
			colId: t
		});
	}), Pe = (e) => St(e, r, h, {
		sort: (e) => a({
			...r,
			sort: e ? [e] : []
		}),
		filter: () => Ne("filter", e.id),
		clearFilter: () => a({
			...r,
			filters: Ee(r.filters, e.id)
		}),
		rename: () => X(() => ne(e.id)),
		changeType: (t) => U.changeColumnType(e, t),
		editChoices: () => Ne("choices", e.id),
		insert: (t) => X(() => U.insertColumn({
			colId: e.id,
			side: t
		})),
		remove: () => U.deleteColumn(e)
	}), Z = A && b.find((e) => e.id === A.colId), Re = (e) => x.current?.querySelector(e)?.click(), ze = Pt({
		surface: C,
		selection: z,
		commands: U,
		pageRows: Math.max(1, F.shownRows - 2),
		say: O,
		onUndo: h ? void 0 : d,
		onRedo: h ? void 0 : f,
		onFind: () => S.current?.querySelector("input")?.focus(),
		onOpenMenu: ({ row: e, col: t }) => Re(e === -1 ? `[data-sheet-column-menu="${t}"]` : "[data-sheet-row-menu]"),
		onRename: (e) => {
			!h && !b.find((t) => t.id === e)?.readOnly && ne(e);
		},
		onResize: (e, t) => Ce(b[e], R.widths[e] + t * 16)
	}), Be = (e) => (t) => {
		t.target === t.currentTarget && (t.preventDefault(), e(t.clipboardData));
	};
	se(() => {
		let e = x.current;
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
	let Ve = j((e) => de.change({ text: e }), [de.change]), He = V && W.fillRow !== null ? {
		...V,
		top: V.bottom + 1,
		bottom: W.fillRow
	} : null, Ue = V !== null && !h && !b.slice(V.left, V.right + 1).every((e) => e.readOnly), We = M(() => {
		let e = Array.from({ length: F.end - F.first }, (e, t) => F.first + t), t = B?.row ?? -1;
		return t >= 0 && t < n.length && (t < F.first || t >= F.end) && e.push(t), e;
	}, [
		F.first,
		F.end,
		B?.row,
		n.length
	]), Ge = V ? Y(V) : 0, qe = M(() => G && K !== void 0 ? Le(Ie(C, K, G.id), G) : null, [
		C,
		G,
		K
	]), Je = M(() => V && je(V) > 1 ? Ke(C, V) : null, [
		C,
		V?.top,
		V?.left,
		V?.bottom,
		V?.right
	]), Ye = R.edges[R.edges.length - 1], Xe = {
		"--sheet-columns": R.template,
		"--sheet-gutter": `${R.gutter}px`,
		"--sheet-left-1": `${R.edges[1] ?? 0}px`,
		"--sheet-left-2": `${R.edges[2] ?? 0}px`
	};
	return /* @__PURE__ */ L("div", {
		className: e("@container relative flex h-full max-h-dvh min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-surface", _),
		"data-testid": v,
		children: [
			/* @__PURE__ */ I(Et, {
				ref: S,
				columns: b,
				view: r,
				onViewChange: a,
				onLeaveFind: fe,
				onApplyForEveryone: h ? void 0 : p,
				onUndo: h ? void 0 : d,
				onRedo: h ? void 0 : f
			}),
			/* @__PURE__ */ I(tt, {
				place: pe?.place ?? "",
				text: H?.text ?? pe?.source ?? "",
				locked: h || G?.readOnly === !0,
				commands: U,
				onEnter: () => {
					H ? de.change({
						origin: "line",
						replace: !1
					}) : B && U.startEdit(B, { origin: "line" });
				},
				onText: Ve
			}),
			/* @__PURE__ */ L("div", {
				ref: x,
				role: "grid",
				tabIndex: 0,
				"aria-label": g,
				"aria-describedby": `${y}-help`,
				"aria-rowcount": n.length + 1,
				"aria-colcount": b.length + 1,
				"aria-multiselectable": !0,
				"aria-readonly": h || void 0,
				"aria-activedescendant": B ? ut(y, B.row, B.col) : void 0,
				className: "group/grid relative min-h-0 flex-1 overflow-auto overscroll-contain bg-surface-inset outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30",
				style: Xe,
				onScroll: F.onScroll,
				onKeyDown: ze,
				onCopy: Be(U.copy),
				onCut: Be(U.cut),
				onPaste: Be((e) => U.paste(e.getData("text/plain"))),
				onPointerDown: W.onPointerDown,
				onClick: W.onClick,
				onDoubleClick: W.onDoubleClick,
				onContextMenu: (e) => {
					let t = e.target.closest("[role=\"rowheader\"]"), n = e.target.closest("[data-sheet-column]");
					if (!t && !n) return;
					if (e.preventDefault(), n) return Re(`[data-sheet-column-menu="${n.dataset.col}"]`);
					let r = Number(t?.dataset.row);
					(!V || !Me(V, r)) && ue(() => z.selectRange({
						row: r,
						col: 0
					}, {
						row: r,
						col: b.length - 1
					})), Re("[data-sheet-row-menu]");
				},
				children: [/* @__PURE__ */ I("div", {
					role: "rowgroup",
					className: "sticky top-0 z-[4]",
					style: { width: Ye },
					children: /* @__PURE__ */ I(bt, {
						uid: y,
						columns: b,
						frozen: R.frozenCount,
						height: R.headerHeight,
						view: r,
						readOnly: h,
						activeCol: B?.row === -1 ? B.col : -1,
						selected: V,
						renaming: k,
						menuFor: Pe,
						onRenamed: J,
						onResizeStart: we,
						onResizeToFit: De
					})
				}), /* @__PURE__ */ I("div", {
					role: "rowgroup",
					className: "relative",
					style: {
						width: Ye,
						height: n.length * R.rowHeight
					},
					children: We.map((e) => {
						let i = n[e], a = B?.row === e;
						return /* @__PURE__ */ I(vt, {
							uid: y,
							rowId: i,
							row: e,
							height: R.rowHeight,
							frozen: R.frozenCount,
							snapshot: t,
							evaluate: s,
							readOnly: h,
							activeCol: a ? B.col : -1,
							selected: lt(V, e),
							filling: lt(He, e),
							handleCol: Ue && V?.bottom === e ? V.right : -1,
							edit: H?.rowId === i ? H : null,
							peers: Se.get(i),
							changed: be,
							query: r.query.trim().toLowerCase(),
							menu: a && !h ? Ct(Ge, {
								insert: U.insertRows,
								remove: U.deleteRows
							}) : void 0,
							commands: U,
							onText: Ve
						}, i);
					})
				})]
			}),
			n.length === 0 && /* @__PURE__ */ I(E, {
				size: "sm",
				className: "absolute inset-x-0 top-1/2 -translate-y-1/2",
				title: t.rowIds.length > 0 ? "No rows match" : "No rows yet",
				...t.rowIds.length > 0 ? {
					actionLabel: "Show all rows",
					onAction: () => a({
						...ye,
						sort: r.sort
					})
				} : h ? {} : {
					actionLabel: "Add a row",
					onAction: U.addRow
				}
			}),
			/* @__PURE__ */ I(Tt, {
				shownRows: n.length,
				allRows: t.rowIds.length,
				notice: te,
				problem: qe,
				totals: Je,
				onAddRow: h ? void 0 : U.addRow,
				onAddColumn: h ? void 0 : () => U.insertColumn()
			}),
			A?.kind === "filter" && Z && /* @__PURE__ */ I(Oe, {
				column: Z,
				anchor: ae,
				current: r.filters.find((e) => e.colId === Z.id),
				onApply: (e) => a({
					...r,
					filters: Te(r.filters, e)
				}),
				onClose: () => ie(null)
			}, Z.id),
			A?.kind === "choices" && Z && /* @__PURE__ */ I(ke, {
				column: Z,
				anchor: ae,
				onSave: (e) => U.updateColumn(Z.id, { choices: e }),
				onClose: () => ie(null)
			}, Z.id),
			/* @__PURE__ */ I(ee, {
				id: `${y}-help`,
				children: "Arrow keys move, Enter or F2 edits, typing replaces, Shift with an arrow selects. Up from the first row reaches the column headers, where Enter opens a column's menu and Alt with an arrow sets its width. Shift with F10 opens the row's menu. Escape, then Tab, leaves the sheet."
			})
		]
	});
}
//#endregion
export { Z as n, ye as r, Wt as t };
