import { f as e, n as t } from "./Button-DwPf_9pb.js";
import { n } from "./Stack-BPtkNzDm.js";
import { a as r, i, n as a, o, r as s, t as c } from "./Table-9_YsTOuH.js";
import { t as l } from "./IconButton-BmDqeC-b.js";
import { I as u, ft as d, h as f, m as p } from "./Icons-DX0dqgD-.js";
import { t as m } from "./Select-BR15hdPo.js";
import { t as h } from "./Tooltip-BaCci7O5.js";
import { t as g } from "./InlinePopover-C-Dtxban.js";
import { t as ee } from "./FilterPopover-D_DE8ZnC.js";
import { t as te } from "./FormField-BwYLyidS.js";
import { t as _ } from "./SearchInput-DPhrkeaR.js";
import { t as v } from "./Toolbar-CAQic0jU.js";
import { t as y } from "./KeyValue-L-woPOCm.js";
import { isValidElement as b, useCallback as x, useEffect as ne, useLayoutEffect as re, useMemo as S, useRef as C, useState as w } from "react";
import { Fragment as T, jsx as E, jsxs as D } from "react/jsx-runtime";
//#region src/components/shared/CollectionToolbar.tsx
function ie({ label: e, layout: t = "table", search: n, filters: r = [], filterPanel: i, summary: a, resultCount: o, placement: s = "band", notices: c = [], actions: p = [], onRefresh: y, refreshing: b = !1, selection: x, children: ne }) {
	let re = C(null), [S, ie] = w(!1), O = r.filter((e) => e.value !== (e.emptyValue ?? ""));
	if (x && x.count > 0) return /* @__PURE__ */ D(v, {
		"aria-label": `${e}: selection`,
		wrap: !0,
		variant: "collection",
		"data-collection-layout": t,
		className: t === "cards" ? "px-0" : void 0,
		"data-collection-selection": "active",
		end: x.actions,
		children: [/* @__PURE__ */ E(h, {
			content: "Clear selection",
			children: /* @__PURE__ */ E(l, {
				"aria-label": "Clear selection",
				icon: /* @__PURE__ */ E(f, {}),
				onClick: x.onClear
			})
		}), /* @__PURE__ */ E("span", {
			className: "min-w-0 truncate text-xs font-medium text-text-primary",
			role: "status",
			"data-collection-selection-count": !0,
			children: x.label ?? `${x.count} selected`
		})]
	});
	let { collapsible: ae = !0, ...oe } = n ?? {
		value: "",
		onChange: () => {}
	}, se = a != null && a !== !1 && o !== 0, ce = !!(n || r.length > 0 || i || y), le = /* @__PURE__ */ D(T, { children: [ce && /* @__PURE__ */ D("div", {
		className: "flex min-w-0 items-center gap-2",
		"data-collection-query": "",
		children: [
			n && /* @__PURE__ */ E(_, {
				...oe,
				collapsible: ae,
				className: ae ? "min-w-0 w-56 max-w-full" : "min-w-0 w-full max-w-64"
			}),
			(r.length > 0 || i) && /* @__PURE__ */ D(ee, {
				label: "Filters",
				trigger: "icon",
				placement: "bottom-end",
				activeCount: O.length + (i?.activeCount ?? 0),
				panelLabel: e,
				onClear: () => {
					r.forEach((e) => e.onChange(e.emptyValue ?? "")), i?.onClear?.();
				},
				children: [r.map((e) => /* @__PURE__ */ E(te, {
					label: e.label,
					children: (t) => /* @__PURE__ */ E(m, {
						...t,
						"aria-label": e.label,
						value: e.value,
						options: e.options,
						onChange: (t) => e.onChange(t.target.value),
						chevron: "custom"
					})
				}, e.id)), i?.content]
			}),
			y && /* @__PURE__ */ E(h, {
				content: "Refresh",
				children: /* @__PURE__ */ E(l, {
					"aria-label": "Refresh",
					icon: /* @__PURE__ */ E(d, {}),
					onClick: y,
					disabled: b
				})
			})
		]
	}), p.map((e) => /* @__PURE__ */ E(h, {
		content: e.label,
		children: /* @__PURE__ */ E(l, {
			"aria-label": e.label,
			icon: e.icon,
			onClick: e.onClick,
			disabled: e.disabled,
			"data-testid": e["data-testid"]
		})
	}, e.id))] }), ue = O.length > 0 || se || c.length > 0 || ne != null;
	return /* @__PURE__ */ E(v, {
		"aria-label": e,
		wrap: s === "band",
		variant: "collection",
		bordered: !1,
		"data-collection-layout": t,
		"data-collection-placement": s,
		className: s === "header" ? "min-h-0 px-0 py-0" : t === "cards" ? "px-0" : void 0,
		"data-collection-selection": x ? "idle" : void 0,
		end: ce || p.length ? le : void 0,
		children: ue && /* @__PURE__ */ D(T, { children: [
			O.length > 0 && /* @__PURE__ */ E("span", {
				className: "min-w-0 truncate text-xs text-text-primary",
				title: O.map((e) => `${e.label}: ${e.options.find((t) => t.value === e.value)?.label ?? e.value}`).join(" · "),
				children: O.map((e) => e.options.find((t) => t.value === e.value)?.label ?? e.value).join(" · ")
			}),
			se && /* @__PURE__ */ E("span", {
				className: "min-w-0 text-xs text-text-secondary",
				"data-collection-summary": !0,
				children: a
			}),
			c.length > 0 && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E(h, {
				content: "About these results",
				children: /* @__PURE__ */ E(l, {
					ref: re,
					"aria-label": "About these results",
					"aria-haspopup": "dialog",
					"aria-expanded": S,
					icon: /* @__PURE__ */ E(u, {}),
					onClick: () => ie(!S)
				})
			}), /* @__PURE__ */ E(g, {
				open: S,
				onClose: () => ie(!1),
				trigger: re,
				"aria-label": "About these results",
				className: "max-w-sm p-3 text-sm text-text-secondary",
				children: /* @__PURE__ */ E("ul", {
					className: "flex flex-col gap-2",
					children: c.map((e, t) => /* @__PURE__ */ E("li", { children: e }, t))
				})
			})] }),
			ne
		] })
	});
}
function O(e) {
	return !e.selection && e.children == null;
}
//#endregion
//#region src/components/shared/DataTable.tsx
var ae = "block min-w-0 pl-6", oe = "[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]", se = "@max-[40rem]:sr-only", ce = "@max-[40rem]:block", le = "@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2", ue = "@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]", k = "normal-case tracking-normal", de = "max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none", fe = "h-auto whitespace-normal break-words align-top [[data-size=sm]_&]:py-2", pe = "sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]", me = "sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]", he = "@max-[40rem]:static @max-[40rem]:shadow-none";
function ge(e, t, n = !1) {
	let r = new Map((t ?? []).map((e) => [e.key, e])), i = [];
	return e.forEach((e, t) => {
		let a = e.group ?? null, o = i[i.length - 1];
		if (o && o.key === a && !(n && t === 1)) {
			o.span += 1;
			return;
		}
		i.push({
			key: a,
			span: 1,
			first: t === 0,
			...a == null ? {} : { group: r.get(a) ?? {
				key: a,
				header: a
			} }
		});
	}), i;
}
var _e = "max-w-0 overflow-hidden @max-[40rem]:max-w-none", ve = "line-clamp-2 whitespace-normal break-words";
function ye(e, t, n) {
	let r = t[e.key];
	return !e.render && r != null && typeof r != "object" ? String(r) : typeof n == "string" || typeof n == "number" ? String(n) : e.getFilterText ? e.getFilterText(t) : j(n).replace(/\s+/g, " ").trim();
}
function be(e) {
	return e.label ?? (typeof e.header == "string" ? e.header : e.key);
}
function xe(e, t, n) {
	if (!e) return "";
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" ? String(r) : e.render ? j(e.render(t, n)).replace(/\s+/g, " ").trim() : "";
}
function Se(e) {
	return e.map((e, t) => ({
		key: e.key,
		p: e.priority ?? 1,
		index: t
	})).filter((e) => e.p > 1).sort((e, t) => t.p - e.p || t.index - e.index).map((e) => e.key);
}
var Ce = "hidden", we = "hidden @max-[40rem]:flex", Te = "@max-[40rem]:hidden", Ee = "block [--ui-table-layout:cards]", De = "sr-only", Oe = "block", ke = "block px-3 py-2", Ae = "flex h-auto max-w-none items-baseline justify-between gap-4 whitespace-normal px-0 py-1 text-right before:shrink-0 before:text-left before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-text-secondary before:content-[attr(data-label)]";
function je(e, t, n, r, i) {
	let a = Math.min(t, Math.floor(n / 2)), [o, s] = w(0), [c, l] = w(0), u = C(!1), d = C(i);
	if (ne(() => {
		if (!e) return;
		let t = !0, n = () => {
			t && (u.current = !0, l((e) => e + 1));
		};
		if (typeof document < "u" && document.fonts?.ready && document.fonts.ready.then(n, () => void 0), typeof ResizeObserver > "u") return () => {
			t = !1;
		};
		let i = r.current?.querySelector("[data-table-scroller]");
		if (!i) return () => {
			t = !1;
		};
		let a = -1, o = new ResizeObserver(() => {
			let e = i.clientWidth;
			!t || e === a || (a = e, n());
		});
		o.observe(i);
		let s = null, c = 0, d = () => Array.from(i.querySelectorAll("tbody td:not([data-column-more])"), (e) => e.textContent ?? "").join(""), f = typeof MutationObserver > "u" ? null : new MutationObserver(() => {
			c || typeof requestAnimationFrame > "u" || (c = requestAnimationFrame(() => {
				if (c = 0, !t) return;
				let e = d();
				s !== null && e !== s && n(), s = e;
			}));
		});
		return s = d(), f?.observe(i, {
			subtree: !0,
			childList: !0,
			characterData: !0
		}), () => {
			t = !1, o.disconnect(), f?.disconnect(), c && cancelAnimationFrame(c);
		};
	}, [e, r]), re(() => {
		if (!e) return;
		if (d.current !== i && (d.current = i, u.current = !0), u.current && (u.current = !1, o !== 0)) {
			s(0);
			return;
		}
		let t = r.current?.querySelector("[data-table-scroller]");
		if (!t) return;
		let n = t.clientWidth;
		n <= 0 || t.scrollWidth > n + 1 && o <= a && s(o + 1);
	}), !e) return {
		hidden: 0,
		stacked: !1
	};
	let f = o > a;
	return {
		hidden: f ? 0 : o,
		stacked: f
	};
}
function Me({ columns: e, onChoose: r, onStack: i }) {
	let [a, o] = w(!1), s = C(null), c = x(() => o(!1), []), l = e.length;
	return /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ D(t, {
		ref: s,
		variant: "ghost",
		size: "sm",
		"aria-expanded": a,
		"aria-haspopup": "dialog",
		"aria-label": `${l} hidden ${l === 1 ? "column" : "columns"}: choose one to show`,
		onClick: () => o((e) => !e),
		"data-testid": "datatable-more-header-control",
		className: "gap-1 whitespace-nowrap font-normal normal-case tracking-normal text-text-secondary",
		children: [`+${l} ${l === 1 ? "column" : "columns"}`, /* @__PURE__ */ E(p, { dir: "down" })]
	}), /* @__PURE__ */ E(g, {
		trigger: s,
		open: a,
		onClose: c,
		placement: "bottom-end",
		"aria-label": "Hidden columns",
		kind: "datatable-hidden-columns-menu",
		"data-testid": "datatable-more-header-menu",
		className: "max-w-80 p-1",
		children: /* @__PURE__ */ D(n, {
			gap: "none",
			children: [e.map((e) => /* @__PURE__ */ E(t, {
				variant: "ghost",
				size: "sm",
				className: "justify-start font-normal",
				onClick: () => {
					o(!1), r(e.key);
				},
				"data-testid": `datatable-more-header-show-${e.key}`,
				children: `Show ${e.label}`
			}, e.key)), i ? /* @__PURE__ */ E(t, {
				variant: "ghost",
				size: "sm",
				className: "justify-start font-normal",
				onClick: () => {
					o(!1), i();
				},
				"data-testid": "datatable-more-header-stack",
				children: "Show every column as cards"
			}) : null]
		})
	})] });
}
function Ne({ count: e, items: n, rowLabel: r, testId: i, variant: a = "link" }) {
	let [o, s] = w(!1), c = C(null), u = x(() => s(!1), []);
	return /* @__PURE__ */ D(T, { children: [a === "chevron" ? /* @__PURE__ */ E(l, {
		ref: c,
		size: "sm",
		variant: "ghost",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		"aria-label": `${e} more ${e === 1 ? "value" : "values"} for ${r}`,
		icon: /* @__PURE__ */ E(p, { dir: o ? "up" : "down" }),
		onClick: () => s((e) => !e),
		"data-testid": i
	}) : /* @__PURE__ */ E(t, {
		ref: c,
		variant: "ghost",
		size: "sm",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		onClick: () => s((e) => !e),
		"data-testid": i,
		className: "whitespace-nowrap font-normal text-text-secondary",
		children: `+${e} ${e === 1 ? "column" : "columns"}`
	}), /* @__PURE__ */ E(g, {
		trigger: c,
		open: o,
		onClose: u,
		placement: "bottom-end",
		"aria-label": `Hidden columns for ${r}`,
		kind: "datatable-hidden-columns",
		"data-testid": `${i}-popover`,
		className: "max-w-80 p-3",
		children: /* @__PURE__ */ E(y, {
			items: n,
			layout: "row",
			"data-testid": `${i}-values`
		})
	})] });
}
var A = "a[href], button, input, select, textarea, label, summary, [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"switch\"], [contenteditable=\"true\"]";
function Pe(e, t) {
	if (!(e instanceof Element)) return !1;
	let n = e.closest(A);
	return !!n && n !== t && t.contains(n);
}
function Fe(e, t) {
	if (typeof e == "number" && typeof t == "number") {
		let n = Number.isNaN(e), r = Number.isNaN(t);
		return n || r ? n && r ? 0 : n ? 1 : -1 : e < t ? -1 : +(e > t);
	}
	if (typeof e == "bigint" && typeof t == "bigint") return e < t ? -1 : +(e > t);
	if (e instanceof Date && t instanceof Date) {
		let n = e.getTime(), r = t.getTime(), i = Number.isNaN(n), a = Number.isNaN(r);
		return i || a ? i && a ? 0 : i ? 1 : -1 : n < r ? -1 : +(n > r);
	}
	return typeof e == "boolean" && typeof t == "boolean" ? e === t ? 0 : e ? 1 : -1 : String(e ?? "").localeCompare(String(t ?? ""));
}
function j(e) {
	if (e == null || typeof e == "boolean") return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return String(e);
	if (Array.isArray(e)) return e.map(j).join(" ");
	if (b(e)) {
		let t = e.props?.children;
		return t === void 0 ? "" : j(t);
	}
	return "";
}
var M = /* @__PURE__ */ new Set();
function Ie(e, t, n) {
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" && typeof r != "function" ? String(r) : e.render ? j(e.render(t, n)) : (process.env.NODE_ENV !== "production" && !M.has(e.key) && (M.add(e.key), console.warn(`[DataTable] Column "${e.key}" is searchable but its value lives in neither a primitive row value nor getFilterText, and it has no render function to fall back on — it will never match a search query. Add getFilterText, add render, or set filterable={false}.`)), String(r ?? ""));
}
function Le(e) {
	if (e === "right") return "text-right [&>*]:justify-end";
	if (e === "center") return "text-center [&>*]:justify-center";
}
function Re({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: f, keyField: m, onRowClick: g, rowTestId: ee, rowClassName: te, rowActions: _, rowActionsHeader: v = "Actions", rowActionsHeaderHidden: y = !1, searchable: b = !1, searchPlaceholder: x = "Search…", pageSize: T, emptyMessage: O = "No records.", loading: A = !1, loadingRows: j = 5, frameless: M = !1, size: Re, striped: ze = !0, narrow: N = !1, "aria-label": Be, "aria-labelledby": Ve, selectedKey: P, revealSelection: He = !1, isRowSelected: Ue, headerCase: We = "upper", responsiveColumns: F = !1, hiddenColumnsControl: Ge = "row", className: Ke, "data-testid": qe, staticRows: Je, rowChildren: Ye, expandedKeys: Xe, onExpandedChange: Ze, defaultExpanded: Qe, childColumns: $e }) {
	let I = !!Ye, [et, tt] = w(() => Qe ?? []), L = Xe ?? et, nt = (e) => {
		let t = L.includes(e) ? L.filter((t) => t !== e) : [...L, e];
		Xe === void 0 && tt(t), Ze?.(t);
	}, R = We === "sentence", rt = P !== void 0 || !!Ue, it = (e) => P === void 0 ? !!Ue?.(e) : P !== null && m(e) === P, at = Array.isArray(d) ? d : [], z = Array.isArray(f) ? f : [], [B, ot] = w(null), [st, ct] = w("asc"), [lt, ut] = w(""), [dt, ft] = w(0), pt = C(null), [V, mt] = w(null), [ht, gt] = w(!1), H = S(() => {
		if (!F) return [];
		let e = Se(z);
		return V ? e.filter((e) => e !== V) : e;
	}, [
		F,
		z,
		V
	]), _t = z.map((e) => e.key).join("|"), vt = (e) => {
		B === e ? ct((e) => e === "asc" ? "desc" : "asc") : (ot(e), ct("asc"));
	}, yt = S(() => {
		if (!b || lt.trim() === "") return at;
		let e = lt.trim().toLowerCase();
		return at.filter((t, n) => z.some((r) => r.filterable !== !1 && Ie(r, t, n).toLowerCase().includes(e)));
	}, [
		at,
		z,
		lt,
		b
	]), U = S(() => {
		if (!B) return yt;
		let e = z.find((e) => e.key === B);
		if (!e || !e.sortable) return yt;
		let t = e.compare ?? ((t, n) => Fe(t[e.key], n[e.key])), n = [...yt];
		return n.sort((e, n) => st === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		yt,
		z,
		B,
		st
	]), bt = T && T > 0 ? Math.max(1, Math.ceil(U.length / T)) : 1, xt = He && P != null ? U.findIndex((e) => m(e) === P) : -1, W = xt < 0 ? -1 : T && T > 0 ? Math.floor(xt / T) : 0;
	re(() => {
		!A && W >= 0 && ft(W);
	}, [
		P,
		W,
		A
	]);
	let G = Math.min(dt, bt - 1), K = S(() => {
		if (!T || T <= 0) return U;
		let e = G * T;
		return U.slice(e, e + T);
	}, [
		U,
		T,
		G
	]), St = S(() => {
		let e = [];
		return K.forEach((t, n) => {
			let r = Ye?.(t), i = Array.isArray(r) && r.length > 0;
			e.push({
				row: t,
				rowIndex: n,
				stripe: e.length,
				...i ? { kids: r } : {}
			}), i && L.includes(m(t)) && r.forEach((n, r) => e.push({
				row: n,
				rowIndex: r,
				stripe: e.length,
				parent: t
			}));
		}), e;
	}, [
		K,
		Ye,
		L,
		m
	]), Ct = S(() => ({
		paged: K,
		columnKeys: _t,
		shownByChoice: V
	}), [
		K,
		_t,
		V
	]), q = je(F, H.length, z.length, pt, Ct), J = q.stacked || F && ht, Y = S(() => new Set(J ? [] : H.slice(0, q.hidden)), [
		H,
		q.hidden,
		J
	]), wt = Ge === "header", Tt = (e) => {
		H.length > q.hidden ? mt(e) : gt(!0);
	}, X = z.filter((e) => Y.has(e.key)), Et = N ? we : Ce, Z = X.length > 0, Dt = N || J, Ot = t === "content", Q = u && !J, $ = z.filter((e) => !Y.has(e.key)), kt = $[0]?.key, At = (t, n = !1) => Q && t === kt ? e(n ? me : pe, N && he) : void 0, jt = (e) => Q && e === kt ? { "data-sticky-column": "" } : {}, Mt = z.some((e) => e.group != null), Nt = !J && z.some((e) => e.minWidth != null), Pt = (e) => e.width || e.minWidth ? {
		...e.width ? { width: e.width } : {},
		...e.minWidth && !J ? { minWidth: e.minWidth } : {}
	} : void 0;
	return ne(() => {
		let e = pt.current;
		if (!He || P == null || W < 0 || A || !e) return;
		let t = !0, n = 0, r = () => {
			t && (cancelAnimationFrame(n), n = requestAnimationFrame(() => {
				n = requestAnimationFrame(() => {
					t && e.querySelector("tbody > tr[data-selected]")?.scrollIntoView({
						block: "nearest",
						inline: "nearest",
						behavior: "auto"
					});
				});
			}));
		};
		r();
		let i = e.clientWidth, a = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => {
			let t = e.clientWidth;
			t !== i && (i = t, r());
		});
		return a?.observe(e), document.fonts?.ready && document.fonts.ready.then(r, () => void 0), () => {
			t = !1, a?.disconnect(), cancelAnimationFrame(n);
		};
	}, [
		He,
		P,
		W,
		A,
		G,
		N,
		F,
		ht
	]), /* @__PURE__ */ D("div", {
		ref: pt,
		className: e("flex min-w-0 flex-col gap-3", N && "@container", Ke),
		"data-testid": qe,
		"data-responsive-columns": F ? "" : void 0,
		"data-hidden-columns": F ? X.map((e) => e.key).join(" ") : void 0,
		"data-stacked": J ? "" : void 0,
		"data-reveal-selection": He ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": g ? "activatable" : Je ? "static" : void 0,
		"data-collection-rows-reason": !g && Je ? Je : void 0,
		children: [
			b && /* @__PURE__ */ E(ie, {
				label: "Table controls",
				search: {
					value: lt,
					onChange: (e) => {
						ut(e), ft(0);
					},
					placeholder: x,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ D(c, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": N || J ? "" : void 0,
				...Re ? { size: Re } : {},
				"data-sticky-first-column": Q ? "" : void 0,
				"data-min-width-columns": Nt ? "" : void 0,
				className: e(!M && "border border-border rounded-lg", !M && !Q && "overflow-hidden", N && oe, J && Ee),
				...Be ? { "aria-label": Be } : {},
				...Ve ? { "aria-labelledby": Ve } : {},
				children: [/* @__PURE__ */ D(s, {
					className: e(N && se, J && De),
					"data-header-case": We,
					children: [Mt && /* @__PURE__ */ D("tr", {
						"data-column-groups": "",
						children: [
							I && /* @__PURE__ */ E(o, {
								"aria-hidden": "true",
								className: e("w-px", R && k)
							}),
							ge($, n, Q).map((t, n) => t.group ? /* @__PURE__ */ E(o, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(R && k, Le(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && Q && e(me, N && he), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ E(o, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && Q && e(me, N && he))
							}, `group-none-${n}`)),
							(Z || _) && /* @__PURE__ */ E(o, {
								"aria-hidden": "true",
								colSpan: +!!Z + +!!_
							})
						]
					}), /* @__PURE__ */ D("tr", { children: [
						I && /* @__PURE__ */ E(o, {
							className: e("w-px pr-0", R && k),
							"data-column-expand": "",
							children: /* @__PURE__ */ E("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						z.map((t) => {
							let n = t.sortable && B === t.key;
							return /* @__PURE__ */ E(o, {
								sortable: t.sortable,
								sortDirection: n ? st : null,
								style: Pt(t),
								...t.minWidth && !J ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(R && k, Le(t.align), t.className, Y.has(t.key) && Ce, At(t.key, !0)),
								...jt(t.key),
								onClick: t.sortable ? () => vt(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": F ? t.key : void 0,
								...Y.has(t.key) ? { "data-column-hidden": "" } : {},
								children: t.header
							}, t.key);
						}),
						Z && /* @__PURE__ */ E(o, {
							className: e(R && k, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": Ge,
							children: wt ? /* @__PURE__ */ E(Me, {
								columns: X.map((e) => ({
									key: e.key,
									label: be(e)
								})),
								onChoose: Tt,
								onStack: H.length > q.hidden ? void 0 : () => gt(!0)
							}) : "More"
						}),
						_ && /* @__PURE__ */ E(o, {
							className: e(R && k, "text-right"),
							"data-testid": "datatable-actions-header",
							"data-row-actions-header": y ? "hidden" : "visible",
							children: y ? /* @__PURE__ */ E("span", {
								className: "sr-only",
								children: v
							}) : v
						})
					] })]
				}), /* @__PURE__ */ E(a, {
					striped: !1,
					className: e(N && ce, J && Oe),
					"data-ui-table-striped": ze ? "" : void 0,
					children: A ? Array.from({ length: j }).map((t, n) => /* @__PURE__ */ D(i, {
						"data-testid": "datatable-loading-row",
						className: Q ? "bg-surface" : void 0,
						children: [
							I && /* @__PURE__ */ E(r, { className: "w-px pr-0" }),
							z.map((t) => /* @__PURE__ */ E(r, {
								numeric: t.numeric,
								className: e(Le(t.align), Y.has(t.key) && Ce, At(t.key)),
								children: /* @__PURE__ */ E("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Z && /* @__PURE__ */ E(r, { "data-column-more": "" }),
							_ && /* @__PURE__ */ E(r, {
								className: "text-right",
								children: /* @__PURE__ */ E("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : K.length === 0 ? /* @__PURE__ */ E(i, { children: /* @__PURE__ */ E(r, {
						colSpan: z.length - X.length + +!!Z + +!!_ + +!!I,
						className: "text-center text-text-secondary py-8",
						children: O
					}) }) : St.map(({ row: t, rowIndex: n, stripe: a, parent: o, kids: s }) => {
						let c = rt && it(t), u = m(t), d = !!s && L.includes(u), f = o ? $[0]?.key : void 0, v = 0;
						return /* @__PURE__ */ D(i, {
							clickable: !!g,
							...I ? {
								"aria-level": o ? 2 : 1,
								"data-row-level": o ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...rt ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...ee?.(t) ? { "data-testid": ee(t) } : {},
							className: e(N && le, J && ke, c ? "bg-primary-bg hover:bg-primary-bg" : te?.(t) || (ze && a % 2 == 1 ? "bg-surface-inset" : Q ? "bg-surface" : void 0), g && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: g ? 0 : void 0,
							"aria-rowindex": g ? a + 2 : void 0,
							onClick: g ? (e) => {
								Pe(e.target, e.currentTarget) || g(t);
							} : void 0,
							onKeyDown: g ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), g(t));
							} : void 0,
							children: [
								I && /* @__PURE__ */ E(r, {
									className: "w-px pr-0",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ E(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${xe($[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ E(p, { dir: d ? "down" : "right" }),
										onClick: () => nt(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								z.map((i) => {
									if (v > 0 && !Y.has(i.key)) return --v, null;
									let a = o ? $e?.[i.key] : void 0, s = a?.colSpan && a.colSpan > 1 && !Y.has(i.key) ? a.colSpan : void 0;
									s && (v = s - 1);
									let c = a?.render && o ? a.render(t, o, n) : i.render ? i.render(t, n) : String(t[i.key] ?? ""), l = i.truncate ? ye(i, t, c) : "", u = i.key === f, d = i.truncate ? /* @__PURE__ */ E(h, {
										content: l,
										disabled: !l,
										onlyWhenTruncated: !0,
										triggerClassName: "block min-w-0",
										"data-testid": "datatable-cell-tooltip",
										children: /* @__PURE__ */ E("span", {
											className: e("block min-w-0", i.wrap === "two-lines" ? ve : "truncate"),
											children: c
										})
									}) : c;
									return /* @__PURE__ */ E(r, {
										colSpan: s,
										numeric: i.numeric,
										className: e(Le(i.align), Ot && fe, i.truncate && (i.wrap === "two-lines" ? _e : de), N && ue, i.className, J && Ae, Y.has(i.key) && Et, i.hideInCards && N && "@max-[40rem]:hidden!", i.hideInCards && J && "hidden!", At(i.key)),
										...jt(i.key),
										...Dt ? { "data-label": i.cardLabel?.(t) || be(i) } : {},
										...i.truncate ? { "data-truncate": i.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										children: u ? /* @__PURE__ */ E("span", {
											className: ae,
											"data-row-indent": "",
											children: d
										}) : d
									}, i.key);
								}),
								Z && /* @__PURE__ */ E(r, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", N && Te),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ E(Ne, {
										count: X.length,
										rowLabel: xe(z.find((e) => !Y.has(e.key)), t, n) || m(t),
										testId: `datatable-more-${m(t)}`,
										variant: wt ? "chevron" : "link",
										items: X.map((e) => ({
											label: be(e),
											value: e.render ? e.render(t, n) : String(t[e.key] ?? "")
										}))
									})
								}),
								_ && /* @__PURE__ */ E(r, {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ E("div", {
										className: "flex items-center justify-end gap-2",
										children: _(t)
									})
								})
							]
						}, u);
					})
				})]
			}),
			T && T > 0 && U.length > T && /* @__PURE__ */ D("div", {
				className: "flex items-center justify-between text-xs text-text-secondary",
				"data-collection-pager": !0,
				children: [/* @__PURE__ */ D("span", {
					"data-testid": "datatable-page-summary",
					children: [
						"Page ",
						G + 1,
						" of ",
						bt,
						" · ",
						U.length,
						" total"
					]
				}), /* @__PURE__ */ D("div", {
					className: "flex gap-1",
					role: "group",
					"aria-label": "Pagination",
					children: [/* @__PURE__ */ E(h, {
						content: "Previous page",
						children: /* @__PURE__ */ E(l, {
							size: "sm",
							"aria-label": "Previous page",
							icon: /* @__PURE__ */ E(p, { dir: "left" }),
							onClick: () => ft(Math.max(0, G - 1)),
							disabled: G === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ E(h, {
						content: "Next page",
						children: /* @__PURE__ */ E(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ E(p, { dir: "right" }),
							onClick: () => ft(Math.min(bt - 1, G + 1)),
							disabled: G >= bt - 1,
							"data-testid": "datatable-next"
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { ie as n, O as r, Re as t };
