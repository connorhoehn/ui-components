import { f as e, n as t } from "./Button-DwPf_9pb.js";
import { n } from "./Stack-BPtkNzDm.js";
import { a as r, i, n as a, o, r as s, t as c } from "./Table-9_YsTOuH.js";
import { t as l } from "./IconButton-BmDqeC-b.js";
import { I as u, h as d, m as f, pt as ee } from "./Icons-DmqMEcux.js";
import { t as p } from "./Select-BR15hdPo.js";
import { t as m } from "./Tooltip-BaCci7O5.js";
import { t as h } from "./InlinePopover-C-Dtxban.js";
import { t as te } from "./FilterPopover-D_DE8ZnC.js";
import { t as ne } from "./FormField-BwYLyidS.js";
import { t as g } from "./SearchInput-BDQBu0s8.js";
import { t as _ } from "./Toolbar-CAQic0jU.js";
import { t as v } from "./KeyValue-L-woPOCm.js";
import { isValidElement as y, useCallback as b, useEffect as x, useLayoutEffect as S, useMemo as C, useRef as w, useState as T } from "react";
import { Fragment as E, jsx as D, jsxs as O } from "react/jsx-runtime";
//#region src/components/shared/CollectionToolbar.tsx
function re({ label: e, layout: t = "table", search: n, filters: r = [], filterPanel: i, summary: a, resultCount: o, placement: s = "band", notices: c = [], actions: f = [], onRefresh: v, refreshing: y = !1, selection: b, children: x }) {
	let S = w(null), [C, re] = T(!1), k = r.filter((e) => e.value !== (e.emptyValue ?? ""));
	if (b && b.count > 0) return /* @__PURE__ */ O(_, {
		"aria-label": `${e}: selection`,
		wrap: !0,
		variant: "collection",
		"data-collection-layout": t,
		className: t === "cards" ? "px-0" : void 0,
		"data-collection-selection": "active",
		end: b.actions,
		children: [/* @__PURE__ */ D(m, {
			content: "Clear selection",
			children: /* @__PURE__ */ D(l, {
				"aria-label": "Clear selection",
				icon: /* @__PURE__ */ D(d, {}),
				onClick: b.onClear
			})
		}), /* @__PURE__ */ D("span", {
			className: "min-w-0 truncate text-xs font-medium text-text-primary",
			role: "status",
			"data-collection-selection-count": !0,
			children: b.label ?? `${b.count} selected`
		})]
	});
	let { collapsible: ie = !0, ...ae } = n ?? {
		value: "",
		onChange: () => {}
	}, oe = a != null && a !== !1 && o !== 0, se = !!(n || r.length > 0 || i || v), ce = /* @__PURE__ */ O(E, { children: [se && /* @__PURE__ */ O("div", {
		className: "flex min-w-0 items-center gap-2",
		"data-collection-query": "",
		children: [
			n && /* @__PURE__ */ D(g, {
				...ae,
				collapsible: ie,
				className: ie ? "min-w-0 w-56 max-w-full" : "min-w-0 w-full max-w-64"
			}),
			(r.length > 0 || i) && /* @__PURE__ */ O(te, {
				label: "Filters",
				trigger: "icon",
				placement: "bottom-end",
				activeCount: k.length + (i?.activeCount ?? 0),
				panelLabel: e,
				onClear: () => {
					r.forEach((e) => e.onChange(e.emptyValue ?? "")), i?.onClear?.();
				},
				children: [r.map((e) => /* @__PURE__ */ D(ne, {
					label: e.label,
					children: (t) => /* @__PURE__ */ D(p, {
						...t,
						"aria-label": e.label,
						value: e.value,
						options: e.options,
						onChange: (t) => e.onChange(t.target.value),
						chevron: "custom"
					})
				}, e.id)), i?.content]
			}),
			v && /* @__PURE__ */ D(m, {
				content: "Refresh",
				children: /* @__PURE__ */ D(l, {
					"aria-label": "Refresh",
					icon: /* @__PURE__ */ D(ee, {}),
					onClick: v,
					disabled: y
				})
			})
		]
	}), f.map((e) => /* @__PURE__ */ D(m, {
		content: e.label,
		children: /* @__PURE__ */ D(l, {
			"aria-label": e.label,
			icon: e.icon,
			onClick: e.onClick,
			disabled: e.disabled,
			"data-testid": e["data-testid"]
		})
	}, e.id))] }), le = k.length > 0 || oe || c.length > 0 || x != null;
	return /* @__PURE__ */ D(_, {
		"aria-label": e,
		wrap: s === "band",
		variant: "collection",
		bordered: !1,
		"data-collection-layout": t,
		"data-collection-placement": s,
		className: s === "header" ? "min-h-0 px-0 py-0" : t === "cards" ? "px-0" : void 0,
		"data-collection-selection": b ? "idle" : void 0,
		end: se || f.length ? ce : void 0,
		children: le && /* @__PURE__ */ O(E, { children: [
			k.length > 0 && /* @__PURE__ */ D("span", {
				className: "min-w-0 truncate text-xs text-text-primary",
				title: k.map((e) => `${e.label}: ${e.options.find((t) => t.value === e.value)?.label ?? e.value}`).join(" · "),
				children: k.map((e) => e.options.find((t) => t.value === e.value)?.label ?? e.value).join(" · ")
			}),
			oe && /* @__PURE__ */ D("span", {
				className: "min-w-0 text-xs text-text-secondary",
				"data-collection-summary": !0,
				children: a
			}),
			c.length > 0 && /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D(m, {
				content: "About these results",
				children: /* @__PURE__ */ D(l, {
					ref: S,
					"aria-label": "About these results",
					"aria-haspopup": "dialog",
					"aria-expanded": C,
					icon: /* @__PURE__ */ D(u, {}),
					onClick: () => re(!C)
				})
			}), /* @__PURE__ */ D(h, {
				open: C,
				onClose: () => re(!1),
				trigger: S,
				"aria-label": "About these results",
				className: "max-w-sm p-3 text-sm text-text-secondary",
				children: /* @__PURE__ */ D("ul", {
					className: "flex flex-col gap-2",
					children: c.map((e, t) => /* @__PURE__ */ D("li", { children: e }, t))
				})
			})] }),
			x
		] })
	});
}
function k(e) {
	return !e.selection && e.children == null;
}
//#endregion
//#region src/components/shared/DataTable.tsx
var ie = "block min-w-0 pl-6", ae = "[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]", oe = "@max-[40rem]:sr-only", se = "@max-[40rem]:block", ce = "@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2", le = "@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]", A = "normal-case tracking-normal", ue = "max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none", de = "h-auto whitespace-normal break-words align-top [[data-size=sm]_&]:py-2", fe = "sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]", pe = "sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]", me = "@max-[40rem]:static @max-[40rem]:shadow-none";
function he(e, t, n = !1) {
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
var ge = "max-w-0 overflow-hidden @max-[40rem]:max-w-none", _e = "line-clamp-2 whitespace-normal break-words";
function ve(e, t, n) {
	let r = t[e.key];
	return !e.render && r != null && typeof r != "object" ? String(r) : typeof n == "string" || typeof n == "number" ? String(n) : e.getFilterText ? e.getFilterText(t) : M(n).replace(/\s+/g, " ").trim();
}
function ye(e) {
	return e.label ?? (typeof e.header == "string" ? e.header : e.key);
}
function be(e, t, n) {
	if (!e) return "";
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" ? String(r) : e.render ? M(e.render(t, n)).replace(/\s+/g, " ").trim() : "";
}
function xe(e) {
	return e.map((e, t) => ({
		key: e.key,
		p: e.priority ?? 1,
		index: t
	})).filter((e) => e.p > 1).sort((e, t) => t.p - e.p || t.index - e.index).map((e) => e.key);
}
var Se = "hidden", Ce = "hidden @max-[40rem]:flex", we = "@max-[40rem]:hidden", Te = "block [--ui-table-layout:cards]", Ee = "sr-only", De = "block", Oe = "block px-3 py-2", ke = "flex h-auto max-w-none items-baseline justify-between gap-4 whitespace-normal px-0 py-1 text-right before:shrink-0 before:text-left before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-text-secondary before:content-[attr(data-label)]";
function Ae(e, t, n, r, i) {
	let a = Math.min(t, Math.floor(n / 2)), [o, s] = T(0), [c, l] = T(0), u = w(!1), d = w(i);
	if (x(() => {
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
	}, [e, r]), S(() => {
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
function je({ columns: e, onChoose: r, onStack: i }) {
	let [a, o] = T(!1), s = w(null), c = b(() => o(!1), []), l = e.length;
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ O(t, {
		ref: s,
		variant: "ghost",
		size: "sm",
		"aria-expanded": a,
		"aria-haspopup": "dialog",
		"aria-label": `${l} hidden ${l === 1 ? "column" : "columns"}: choose one to show`,
		onClick: () => o((e) => !e),
		"data-testid": "datatable-more-header-control",
		className: "gap-1 whitespace-nowrap font-normal normal-case tracking-normal text-text-secondary",
		children: [`+${l} ${l === 1 ? "column" : "columns"}`, /* @__PURE__ */ D(f, { dir: "down" })]
	}), /* @__PURE__ */ D(h, {
		trigger: s,
		open: a,
		onClose: c,
		placement: "bottom-end",
		"aria-label": "Hidden columns",
		kind: "datatable-hidden-columns-menu",
		"data-testid": "datatable-more-header-menu",
		className: "max-w-80 p-1",
		children: /* @__PURE__ */ O(n, {
			gap: "none",
			children: [e.map((e) => /* @__PURE__ */ D(t, {
				variant: "ghost",
				size: "sm",
				className: "justify-start font-normal",
				onClick: () => {
					o(!1), r(e.key);
				},
				"data-testid": `datatable-more-header-show-${e.key}`,
				children: `Show ${e.label}`
			}, e.key)), i ? /* @__PURE__ */ D(t, {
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
function Me({ count: e, items: n, rowLabel: r, testId: i, variant: a = "link" }) {
	let [o, s] = T(!1), c = w(null), u = b(() => s(!1), []);
	return /* @__PURE__ */ O(E, { children: [a === "chevron" ? /* @__PURE__ */ D(l, {
		ref: c,
		size: "sm",
		variant: "ghost",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		"aria-label": `${e} more ${e === 1 ? "value" : "values"} for ${r}`,
		icon: /* @__PURE__ */ D(f, { dir: o ? "up" : "down" }),
		onClick: () => s((e) => !e),
		"data-testid": i
	}) : /* @__PURE__ */ D(t, {
		ref: c,
		variant: "ghost",
		size: "sm",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		onClick: () => s((e) => !e),
		"data-testid": i,
		className: "whitespace-nowrap font-normal text-text-secondary",
		children: `+${e} ${e === 1 ? "column" : "columns"}`
	}), /* @__PURE__ */ D(h, {
		trigger: c,
		open: o,
		onClose: u,
		placement: "bottom-end",
		"aria-label": `Hidden columns for ${r}`,
		kind: "datatable-hidden-columns",
		"data-testid": `${i}-popover`,
		className: "max-w-80 p-3",
		children: /* @__PURE__ */ D(v, {
			items: n,
			layout: "row",
			"data-testid": `${i}-values`
		})
	})] });
}
var j = "a[href], button, input, select, textarea, label, summary, [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"switch\"], [contenteditable=\"true\"]";
function Ne(e, t) {
	if (!(e instanceof Element)) return !1;
	let n = e.closest(j);
	return !!n && n !== t && t.contains(n);
}
function Pe(e, t) {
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
function M(e) {
	if (e == null || typeof e == "boolean") return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return String(e);
	if (Array.isArray(e)) return e.map(M).join(" ");
	if (y(e)) {
		let t = e.props?.children;
		return t === void 0 ? "" : M(t);
	}
	return "";
}
var N = /* @__PURE__ */ new Set();
function Fe(e, t, n) {
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" && typeof r != "function" ? String(r) : e.render ? M(e.render(t, n)) : (process.env.NODE_ENV !== "production" && !N.has(e.key) && (N.add(e.key), console.warn(`[DataTable] Column "${e.key}" is searchable but its value lives in neither a primitive row value nor getFilterText, and it has no render function to fall back on — it will never match a search query. Add getFilterText, add render, or set filterable={false}.`)), String(r ?? ""));
}
function Ie(e) {
	if (e === "right") return "text-right [&>*]:justify-end";
	if (e === "center") return "text-center [&>*]:justify-center";
}
function Le({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: ee, keyField: p, onRowClick: h, rowTestId: te, rowClassName: ne, rowActions: g, rowActionsHeader: _ = "Actions", rowActionsHeaderHidden: v = !1, searchable: y = !1, searchPlaceholder: b = "Search…", pageSize: E, emptyMessage: k = "No records.", loading: j = !1, loadingRows: M = 5, frameless: N = !1, size: Le, striped: Re = !0, narrow: P = !1, "aria-label": ze, "aria-labelledby": Be, selectedKey: F, revealSelection: Ve = !1, isRowSelected: He, headerCase: Ue = "upper", responsiveColumns: I = !1, hiddenColumnsControl: We = "row", className: Ge, "data-testid": Ke, staticRows: qe, rowChildren: Je, expandedKeys: Ye, onExpandedChange: Xe, defaultExpanded: Ze, childColumns: Qe }) {
	let L = !!Je, [$e, et] = T(() => Ze ?? []), R = Ye ?? $e, tt = (e) => {
		let t = R.includes(e) ? R.filter((t) => t !== e) : [...R, e];
		Ye === void 0 && et(t), Xe?.(t);
	}, z = Ue === "sentence", nt = F !== void 0 || !!He, rt = (e) => F === void 0 ? !!He?.(e) : F !== null && p(e) === F, it = Array.isArray(d) ? d : [], B = Array.isArray(ee) ? ee : [], [V, at] = T(null), [ot, st] = T("asc"), [ct, lt] = T(""), [ut, dt] = T(0), ft = w(null), [H, pt] = T(null), [mt, ht] = T(!1), U = C(() => {
		if (!I) return [];
		let e = xe(B);
		return H ? e.filter((e) => e !== H) : e;
	}, [
		I,
		B,
		H
	]), gt = B.map((e) => e.key).join("|"), _t = (e) => {
		V === e ? st((e) => e === "asc" ? "desc" : "asc") : (at(e), st("asc"));
	}, vt = C(() => {
		if (!y || ct.trim() === "") return it;
		let e = ct.trim().toLowerCase();
		return it.filter((t, n) => B.some((r) => r.filterable !== !1 && Fe(r, t, n).toLowerCase().includes(e)));
	}, [
		it,
		B,
		ct,
		y
	]), W = C(() => {
		if (!V) return vt;
		let e = B.find((e) => e.key === V);
		if (!e || !e.sortable) return vt;
		let t = e.compare ?? ((t, n) => Pe(t[e.key], n[e.key])), n = [...vt];
		return n.sort((e, n) => ot === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		vt,
		B,
		V,
		ot
	]), yt = E && E > 0 ? Math.max(1, Math.ceil(W.length / E)) : 1, bt = Ve && F != null ? W.findIndex((e) => p(e) === F) : -1, G = bt < 0 ? -1 : E && E > 0 ? Math.floor(bt / E) : 0;
	S(() => {
		!j && G >= 0 && dt(G);
	}, [
		F,
		G,
		j
	]);
	let K = Math.min(ut, yt - 1), q = C(() => {
		if (!E || E <= 0) return W;
		let e = K * E;
		return W.slice(e, e + E);
	}, [
		W,
		E,
		K
	]), xt = C(() => {
		let e = [];
		return q.forEach((t, n) => {
			let r = Je?.(t), i = Array.isArray(r) && r.length > 0;
			e.push({
				row: t,
				rowIndex: n,
				stripe: e.length,
				...i ? { kids: r } : {}
			}), i && R.includes(p(t)) && r.forEach((n, r) => e.push({
				row: n,
				rowIndex: r,
				stripe: e.length,
				parent: t
			}));
		}), e;
	}, [
		q,
		Je,
		R,
		p
	]), St = C(() => ({
		paged: q,
		columnKeys: gt,
		shownByChoice: H
	}), [
		q,
		gt,
		H
	]), J = Ae(I, U.length, B.length, ft, St), Y = J.stacked || I && mt, X = C(() => new Set(Y ? [] : U.slice(0, J.hidden)), [
		U,
		J.hidden,
		Y
	]), Ct = We === "header", wt = (e) => {
		U.length > J.hidden ? pt(e) : ht(!0);
	}, Z = B.filter((e) => X.has(e.key)), Tt = P ? Ce : Se, Q = Z.length > 0, Et = P || Y, Dt = t === "content", $ = u && !Y, Ot = B.filter((e) => !X.has(e.key)), kt = Ot[0]?.key, At = (t, n = !1) => $ && t === kt ? e(n ? pe : fe, P && me) : void 0, jt = (e) => $ && e === kt ? { "data-sticky-column": "" } : {}, Mt = B.some((e) => e.group != null), Nt = !Y && B.some((e) => e.minWidth != null), Pt = (e) => e.width || e.minWidth ? {
		...e.width ? { width: e.width } : {},
		...e.minWidth && !Y ? { minWidth: e.minWidth } : {}
	} : void 0;
	return x(() => {
		let e = ft.current;
		if (!Ve || F == null || G < 0 || j || !e) return;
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
		Ve,
		F,
		G,
		j,
		K,
		P,
		I,
		mt
	]), /* @__PURE__ */ O("div", {
		ref: ft,
		className: e("flex min-w-0 flex-col gap-3", P && "@container", Ge),
		"data-testid": Ke,
		"data-responsive-columns": I ? "" : void 0,
		"data-hidden-columns": I ? Z.map((e) => e.key).join(" ") : void 0,
		"data-stacked": Y ? "" : void 0,
		"data-reveal-selection": Ve ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": h ? "activatable" : qe ? "static" : void 0,
		"data-collection-rows-reason": !h && qe ? qe : void 0,
		children: [
			y && /* @__PURE__ */ D(re, {
				label: "Table controls",
				search: {
					value: ct,
					onChange: (e) => {
						lt(e), dt(0);
					},
					placeholder: b,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ O(c, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": P || Y ? "" : void 0,
				...Le ? { size: Le } : {},
				"data-sticky-first-column": $ ? "" : void 0,
				"data-min-width-columns": Nt ? "" : void 0,
				className: e(!N && "border border-border rounded-lg", !N && !$ && "overflow-hidden", P && ae, Y && Te),
				...ze ? { "aria-label": ze } : {},
				...Be ? { "aria-labelledby": Be } : {},
				children: [/* @__PURE__ */ O(s, {
					className: e(P && oe, Y && Ee),
					"data-header-case": Ue,
					children: [Mt && /* @__PURE__ */ O("tr", {
						"data-column-groups": "",
						children: [
							L && /* @__PURE__ */ D(o, {
								"aria-hidden": "true",
								className: e("w-px", z && A)
							}),
							he(Ot, n, $).map((t, n) => t.group ? /* @__PURE__ */ D(o, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(z && A, Ie(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && $ && e(pe, P && me), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ D(o, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && $ && e(pe, P && me))
							}, `group-none-${n}`)),
							(Q || g) && /* @__PURE__ */ D(o, {
								"aria-hidden": "true",
								colSpan: +!!Q + +!!g
							})
						]
					}), /* @__PURE__ */ O("tr", { children: [
						L && /* @__PURE__ */ D(o, {
							className: e("w-px pr-0", z && A),
							"data-column-expand": "",
							children: /* @__PURE__ */ D("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						B.map((t) => {
							let n = t.sortable && V === t.key;
							return /* @__PURE__ */ D(o, {
								sortable: t.sortable,
								sortDirection: n ? ot : null,
								style: Pt(t),
								...t.minWidth && !Y ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(z && A, Ie(t.align), t.className, X.has(t.key) && Se, At(t.key, !0)),
								...jt(t.key),
								onClick: t.sortable ? () => _t(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": I ? t.key : void 0,
								...X.has(t.key) ? { "data-column-hidden": "" } : {},
								children: t.header
							}, t.key);
						}),
						Q && /* @__PURE__ */ D(o, {
							className: e(z && A, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": We,
							children: Ct ? /* @__PURE__ */ D(je, {
								columns: Z.map((e) => ({
									key: e.key,
									label: ye(e)
								})),
								onChoose: wt,
								onStack: U.length > J.hidden ? void 0 : () => ht(!0)
							}) : "More"
						}),
						g && /* @__PURE__ */ D(o, {
							className: e(z && A, "text-right"),
							"data-testid": "datatable-actions-header",
							"data-row-actions-header": v ? "hidden" : "visible",
							children: v ? /* @__PURE__ */ D("span", {
								className: "sr-only",
								children: _
							}) : _
						})
					] })]
				}), /* @__PURE__ */ D(a, {
					striped: !1,
					className: e(P && se, Y && De),
					"data-ui-table-striped": Re ? "" : void 0,
					children: j ? Array.from({ length: M }).map((t, n) => /* @__PURE__ */ O(i, {
						"data-testid": "datatable-loading-row",
						className: $ ? "bg-surface" : void 0,
						children: [
							L && /* @__PURE__ */ D(r, { className: "w-px pr-0" }),
							B.map((t) => /* @__PURE__ */ D(r, {
								numeric: t.numeric,
								className: e(Ie(t.align), X.has(t.key) && Se, At(t.key)),
								children: /* @__PURE__ */ D("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Q && /* @__PURE__ */ D(r, { "data-column-more": "" }),
							g && /* @__PURE__ */ D(r, {
								className: "text-right",
								children: /* @__PURE__ */ D("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : q.length === 0 ? /* @__PURE__ */ D(i, { children: /* @__PURE__ */ D(r, {
						colSpan: B.length - Z.length + +!!Q + +!!g + +!!L,
						className: "text-center text-text-secondary py-8",
						children: k
					}) }) : xt.map(({ row: t, rowIndex: n, stripe: a, parent: o, kids: s }) => {
						let c = nt && rt(t), u = p(t), d = !!s && R.includes(u), ee = o ? Ot[0]?.key : void 0, _ = 0;
						return /* @__PURE__ */ O(i, {
							clickable: !!h,
							...L ? {
								"aria-level": o ? 2 : 1,
								"data-row-level": o ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...nt ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...te?.(t) ? { "data-testid": te(t) } : {},
							className: e(P && ce, Y && Oe, c ? "bg-primary-bg hover:bg-primary-bg" : ne?.(t) || (Re && a % 2 == 1 ? "bg-surface-inset" : $ ? "bg-surface" : void 0), h && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: h ? 0 : void 0,
							"aria-rowindex": h ? a + 2 : void 0,
							onClick: h ? (e) => {
								Ne(e.target, e.currentTarget) || h(t);
							} : void 0,
							onKeyDown: h ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), h(t));
							} : void 0,
							children: [
								L && /* @__PURE__ */ D(r, {
									className: "w-px pr-0",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ D(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${be(Ot[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ D(f, { dir: d ? "down" : "right" }),
										onClick: () => tt(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								B.map((i) => {
									if (_ > 0 && !X.has(i.key)) return --_, null;
									let a = o ? Qe?.[i.key] : void 0, s = a?.colSpan && a.colSpan > 1 && !X.has(i.key) ? a.colSpan : void 0;
									s && (_ = s - 1);
									let c = a?.render && o ? a.render(t, o, n) : i.render ? i.render(t, n) : String(t[i.key] ?? ""), l = i.truncate ? ve(i, t, c) : "", u = i.key === ee, d = i.truncate ? /* @__PURE__ */ D(m, {
										content: l,
										disabled: !l,
										onlyWhenTruncated: !0,
										triggerClassName: "block min-w-0",
										"data-testid": "datatable-cell-tooltip",
										children: /* @__PURE__ */ D("span", {
											className: e("block min-w-0", i.wrap === "two-lines" ? _e : "truncate"),
											children: c
										})
									}) : c;
									return /* @__PURE__ */ D(r, {
										colSpan: s,
										numeric: i.numeric,
										className: e(Ie(i.align), Dt && de, i.truncate && (i.wrap === "two-lines" ? ge : ue), P && le, i.className, Y && ke, X.has(i.key) && Tt, i.hideInCards && P && "@max-[40rem]:hidden!", i.hideInCards && Y && "hidden!", At(i.key)),
										...jt(i.key),
										...Et ? { "data-label": i.cardLabel?.(t) || ye(i) } : {},
										...i.truncate ? { "data-truncate": i.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										children: u ? /* @__PURE__ */ D("span", {
											className: ie,
											"data-row-indent": "",
											children: d
										}) : d
									}, i.key);
								}),
								Q && /* @__PURE__ */ D(r, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", P && we),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ D(Me, {
										count: Z.length,
										rowLabel: be(B.find((e) => !X.has(e.key)), t, n) || p(t),
										testId: `datatable-more-${p(t)}`,
										variant: Ct ? "chevron" : "link",
										items: Z.map((e) => ({
											label: ye(e),
											value: e.render ? e.render(t, n) : String(t[e.key] ?? "")
										}))
									})
								}),
								g && /* @__PURE__ */ D(r, {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ D("div", {
										className: "flex items-center justify-end gap-2",
										children: g(t)
									})
								})
							]
						}, u);
					})
				})]
			}),
			E && E > 0 && W.length > E && /* @__PURE__ */ O("div", {
				className: "flex items-center justify-between text-xs text-text-secondary",
				"data-collection-pager": !0,
				children: [/* @__PURE__ */ O("span", {
					"data-testid": "datatable-page-summary",
					children: [
						"Page ",
						K + 1,
						" of ",
						yt,
						" · ",
						W.length,
						" total"
					]
				}), /* @__PURE__ */ O("div", {
					className: "flex gap-1",
					role: "group",
					"aria-label": "Pagination",
					children: [/* @__PURE__ */ D(m, {
						content: "Previous page",
						children: /* @__PURE__ */ D(l, {
							size: "sm",
							"aria-label": "Previous page",
							icon: /* @__PURE__ */ D(f, { dir: "left" }),
							onClick: () => dt(Math.max(0, K - 1)),
							disabled: K === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ D(m, {
						content: "Next page",
						children: /* @__PURE__ */ D(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ D(f, { dir: "right" }),
							onClick: () => dt(Math.min(yt - 1, K + 1)),
							disabled: K >= yt - 1,
							"data-testid": "datatable-next"
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { re as n, k as r, Le as t };
