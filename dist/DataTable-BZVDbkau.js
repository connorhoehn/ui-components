import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { n } from "./Stack-BH1bSV8v.js";
import { a as r, i, n as a, o, r as s, t as c } from "./Table-C9cMfoeP.js";
import { t as l } from "./IconButton-DBa7thdk.js";
import { I as u, h as d, m as f, pt as ee } from "./Icons-DmqMEcux.js";
import { t as p } from "./Tooltip-Bx4hHU7Y.js";
import { t as m } from "./Select-DGn3dXvf.js";
import { t as h } from "./InlinePopover-DdtJXDV7.js";
import { t as te } from "./FilterPopover-4oHRywjQ.js";
import { t as ne } from "./FormField-CvTPNYK_.js";
import { t as g } from "./SearchInput-BSh2WwW8.js";
import { t as _ } from "./Toolbar-HDtIb8XR.js";
import { t as v } from "./KeyValue-DwmP3Ejt.js";
import { isValidElement as y, useCallback as b, useEffect as re, useLayoutEffect as ie, useMemo as x, useRef as S, useState as C } from "react";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
//#region src/components/shared/CollectionToolbar.tsx
function ae({ label: e, layout: t = "table", search: n, filters: r = [], filterPanel: i, summary: a, resultCount: o, placement: s = "band", notices: c = [], actions: f = [], onRefresh: v, refreshing: y = !1, selection: b, children: re }) {
	let ie = S(null), [x, ae] = C(!1), D = r.filter((e) => e.value !== (e.emptyValue ?? ""));
	if (b && b.count > 0) return /* @__PURE__ */ E(_, {
		"aria-label": `${e}: selection`,
		wrap: !0,
		variant: "collection",
		"data-collection-layout": t,
		className: t === "cards" ? "px-0" : void 0,
		"data-collection-selection": "active",
		end: b.actions,
		children: [/* @__PURE__ */ T(p, {
			content: "Clear selection",
			children: /* @__PURE__ */ T(l, {
				"aria-label": "Clear selection",
				icon: /* @__PURE__ */ T(d, {}),
				onClick: b.onClear
			})
		}), /* @__PURE__ */ T("span", {
			className: "min-w-0 truncate text-xs font-medium text-text-primary",
			role: "status",
			"data-collection-selection-count": !0,
			children: b.label ?? `${b.count} selected`
		})]
	});
	let { collapsible: oe = !0, ...se } = n ?? {
		value: "",
		onChange: () => {}
	}, ce = a != null && a !== !1 && o !== 0, le = !!(n || r.length > 0 || i || v), ue = /* @__PURE__ */ E(w, { children: [le && /* @__PURE__ */ E("div", {
		className: "flex min-w-0 items-center gap-2",
		"data-collection-query": "",
		children: [
			n && /* @__PURE__ */ T(g, {
				...se,
				collapsible: oe,
				className: oe ? "min-w-0 w-56 max-w-full" : "min-w-0 w-full max-w-64"
			}),
			(r.length > 0 || i) && /* @__PURE__ */ E(te, {
				label: "Filters",
				trigger: "icon",
				placement: "bottom-end",
				activeCount: D.length + (i?.activeCount ?? 0),
				panelLabel: e,
				onClear: () => {
					r.forEach((e) => e.onChange(e.emptyValue ?? "")), i?.onClear?.();
				},
				children: [r.map((e) => /* @__PURE__ */ T(ne, {
					label: e.label,
					children: (t) => /* @__PURE__ */ T(m, {
						...t,
						"aria-label": e.label,
						value: e.value,
						options: e.options,
						onChange: (t) => e.onChange(t.target.value),
						chevron: "custom"
					})
				}, e.id)), i?.content]
			}),
			v && /* @__PURE__ */ T(p, {
				content: "Refresh",
				children: /* @__PURE__ */ T(l, {
					"aria-label": "Refresh",
					icon: /* @__PURE__ */ T(ee, {}),
					onClick: v,
					disabled: y
				})
			})
		]
	}), f.map((e) => /* @__PURE__ */ T(p, {
		content: e.label,
		children: /* @__PURE__ */ T(l, {
			"aria-label": e.label,
			icon: e.icon,
			onClick: e.onClick,
			disabled: e.disabled,
			"data-testid": e["data-testid"]
		})
	}, e.id))] }), de = D.length > 0 || ce || c.length > 0 || re != null;
	return /* @__PURE__ */ T(_, {
		"aria-label": e,
		wrap: s === "band",
		variant: "collection",
		bordered: !1,
		"data-collection-layout": t,
		"data-collection-placement": s,
		className: s === "header" ? "min-h-0 px-0 py-0" : t === "cards" ? "px-0" : void 0,
		"data-collection-selection": b ? "idle" : void 0,
		end: le || f.length ? ue : void 0,
		children: de && /* @__PURE__ */ E(w, { children: [
			D.length > 0 && /* @__PURE__ */ T("span", {
				className: "min-w-0 truncate text-xs text-text-primary",
				title: D.map((e) => `${e.label}: ${e.options.find((t) => t.value === e.value)?.label ?? e.value}`).join(" · "),
				children: D.map((e) => e.options.find((t) => t.value === e.value)?.label ?? e.value).join(" · ")
			}),
			ce && /* @__PURE__ */ T("span", {
				className: "min-w-0 text-xs text-text-secondary",
				"data-collection-summary": !0,
				children: a
			}),
			c.length > 0 && /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T(p, {
				content: "About these results",
				children: /* @__PURE__ */ T(l, {
					ref: ie,
					"aria-label": "About these results",
					"aria-haspopup": "dialog",
					"aria-expanded": x,
					icon: /* @__PURE__ */ T(u, {}),
					onClick: () => ae(!x)
				})
			}), /* @__PURE__ */ T(h, {
				open: x,
				onClose: () => ae(!1),
				trigger: ie,
				"aria-label": "About these results",
				className: "max-w-sm p-3 text-sm text-text-secondary",
				children: /* @__PURE__ */ T("ul", {
					className: "flex flex-col gap-2",
					children: c.map((e, t) => /* @__PURE__ */ T("li", { children: e }, t))
				})
			})] }),
			re
		] })
	});
}
function D(e) {
	return !e.selection && e.children == null;
}
//#endregion
//#region src/components/shared/DataTable.tsx
var oe = "block min-w-0 pl-6", se = "[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]", ce = "@max-[40rem]:sr-only", le = "@max-[40rem]:block", ue = "@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2", de = "@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]", O = "normal-case tracking-normal", fe = "max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none", pe = "whitespace-normal break-words align-top [[data-size=sm]_&]:py-3", me = "sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]", he = "sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]", ge = "@max-[40rem]:static @max-[40rem]:shadow-none";
function _e(e, t, n = !1) {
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
var ve = "max-w-0 overflow-hidden @max-[40rem]:max-w-none", ye = "line-clamp-2 whitespace-normal break-words", be = "whitespace-normal break-words", xe = "block max-w-[var(--datatable-prose-max,28rem)] whitespace-normal break-words";
function Se(e, t, n) {
	let r = t[e.key];
	return !e.render && r != null && typeof r != "object" ? String(r) : typeof n == "string" || typeof n == "number" ? String(n) : e.getFilterText ? e.getFilterText(t) : A(n).replace(/\s+/g, " ").trim();
}
function Ce(e) {
	return e.label ?? (typeof e.header == "string" ? e.header : e.key);
}
function we(e, t, n) {
	if (!e) return "";
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" ? String(r) : e.render ? A(e.render(t, n)).replace(/\s+/g, " ").trim() : "";
}
function Te(e) {
	return e.map((e, t) => ({
		key: e.key,
		p: e.priority ?? 1,
		index: t
	})).filter((e) => e.p > 1).sort((e, t) => t.p - e.p || t.index - e.index).map((e) => e.key);
}
var Ee = "hidden", De = "hidden @max-[40rem]:flex", Oe = "@max-[40rem]:hidden", ke = "block [--ui-table-layout:cards]", Ae = "sr-only", je = "block", Me = "block px-3 py-2", Ne = "flex h-auto max-w-none items-baseline justify-between gap-4 whitespace-normal px-0 py-1 text-right before:shrink-0 before:text-left before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-text-secondary before:content-[attr(data-label)]";
function Pe(e, t, n, r, i) {
	let a = Math.min(t, Math.floor(n / 2)), [o, s] = C(0), [c, l] = C(0), u = S(!1), d = S(i);
	if (re(() => {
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
	}, [e, r]), ie(() => {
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
function Fe({ columns: e, onChoose: r, onStack: i }) {
	let [a, o] = C(!1), s = S(null), c = b(() => o(!1), []), l = e.length;
	return /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ E(t, {
		ref: s,
		variant: "ghost",
		size: "sm",
		"aria-expanded": a,
		"aria-haspopup": "dialog",
		"aria-label": `${l} hidden ${l === 1 ? "column" : "columns"}: choose one to show`,
		onClick: () => o((e) => !e),
		"data-testid": "datatable-more-header-control",
		className: "gap-1 whitespace-nowrap font-normal normal-case tracking-normal text-text-secondary",
		children: [`+${l} ${l === 1 ? "column" : "columns"}`, /* @__PURE__ */ T(f, { dir: "down" })]
	}), /* @__PURE__ */ T(h, {
		trigger: s,
		open: a,
		onClose: c,
		placement: "bottom-end",
		"aria-label": "Hidden columns",
		kind: "datatable-hidden-columns-menu",
		"data-testid": "datatable-more-header-menu",
		className: "max-w-80 p-1",
		children: /* @__PURE__ */ E(n, {
			gap: "none",
			children: [e.map((e) => /* @__PURE__ */ T(t, {
				variant: "ghost",
				size: "sm",
				className: "justify-start font-normal",
				onClick: () => {
					o(!1), r(e.key);
				},
				"data-testid": `datatable-more-header-show-${e.key}`,
				children: `Show ${e.label}`
			}, e.key)), i ? /* @__PURE__ */ T(t, {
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
function Ie({ count: e, items: n, rowLabel: r, testId: i, variant: a = "link" }) {
	let [o, s] = C(!1), c = S(null), u = b(() => s(!1), []);
	return /* @__PURE__ */ E(w, { children: [a === "chevron" ? /* @__PURE__ */ T(l, {
		ref: c,
		size: "sm",
		variant: "ghost",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		"aria-label": `${e} more ${e === 1 ? "value" : "values"} for ${r}`,
		icon: /* @__PURE__ */ T(f, { dir: o ? "up" : "down" }),
		onClick: () => s((e) => !e),
		"data-testid": i
	}) : /* @__PURE__ */ T(t, {
		ref: c,
		variant: "ghost",
		size: "sm",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		onClick: () => s((e) => !e),
		"data-testid": i,
		className: "whitespace-nowrap font-normal text-text-secondary",
		children: `+${e} ${e === 1 ? "column" : "columns"}`
	}), /* @__PURE__ */ T(h, {
		trigger: c,
		open: o,
		onClose: u,
		placement: "bottom-end",
		"aria-label": `Hidden columns for ${r}`,
		kind: "datatable-hidden-columns",
		"data-testid": `${i}-popover`,
		className: "max-w-80 p-3",
		children: /* @__PURE__ */ T(v, {
			items: n,
			layout: "row",
			"data-testid": `${i}-values`
		})
	})] });
}
var k = "a[href], button, input, select, textarea, label, summary, [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"switch\"], [contenteditable=\"true\"]";
function Le(e, t) {
	if (!(e instanceof Element)) return !1;
	let n = e.closest(k);
	return !!n && n !== t && t.contains(n);
}
function Re(e, t) {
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
function A(e) {
	if (e == null || typeof e == "boolean") return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return String(e);
	if (Array.isArray(e)) return e.map(A).join(" ");
	if (y(e)) {
		let t = e.props?.children;
		return t === void 0 ? "" : A(t);
	}
	return "";
}
var ze = /* @__PURE__ */ new Set();
function Be(e, t, n) {
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" && typeof r != "function" ? String(r) : e.render ? A(e.render(t, n)) : (process.env.NODE_ENV !== "production" && !ze.has(e.key) && (ze.add(e.key), console.warn(`[DataTable] Column "${e.key}" is searchable but its value lives in neither a primitive row value nor getFilterText, and it has no render function to fall back on — it will never match a search query. Add getFilterText, add render, or set filterable={false}.`)), String(r ?? ""));
}
function Ve(e) {
	if (e === "right") return "text-right [&>*]:justify-end";
	if (e === "center") return "text-center [&>*]:justify-center";
}
function He({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: ee, keyField: m, onRowClick: h, rowTestId: te, rowClassName: ne, rowActions: g, rowActionsHeader: _ = "Actions", rowActionsHeaderHidden: v = !1, searchable: y = !1, searchPlaceholder: b = "Search…", pageSize: w, emptyMessage: D = "No records.", loading: k = !1, loadingRows: A = 5, frameless: ze = !1, size: He, striped: Ue = !0, narrow: j = !1, "aria-label": We, "aria-labelledby": Ge, selectedKey: M, revealSelection: Ke = !1, isRowSelected: qe, headerCase: Je = "upper", responsiveColumns: N = !1, hiddenColumnsControl: Ye = "row", className: Xe, "data-testid": Ze, staticRows: Qe, rowChildren: $e, expandedKeys: et, onExpandedChange: tt, defaultExpanded: nt, childColumns: rt }) {
	let P = !!$e, [it, at] = C(() => nt ?? []), F = et ?? it, ot = (e) => {
		let t = F.includes(e) ? F.filter((t) => t !== e) : [...F, e];
		et === void 0 && at(t), tt?.(t);
	}, I = Je === "sentence", st = M !== void 0 || !!qe, ct = (e) => M === void 0 ? !!qe?.(e) : M !== null && m(e) === M, lt = Array.isArray(d) ? d : [], L = Array.isArray(ee) ? ee : [], [R, ut] = C(null), [dt, ft] = C("asc"), [z, pt] = C(""), [mt, B] = C(0), ht = S(null), [V, gt] = C(null), [_t, vt] = C(!1), H = x(() => {
		if (!N) return [];
		let e = Te(L);
		return V ? e.filter((e) => e !== V) : e;
	}, [
		N,
		L,
		V
	]), yt = L.map((e) => e.key).join("|"), bt = (e) => {
		R === e ? ft((e) => e === "asc" ? "desc" : "asc") : (ut(e), ft("asc"));
	}, U = x(() => {
		if (!y || z.trim() === "") return lt;
		let e = z.trim().toLowerCase();
		return lt.filter((t, n) => L.some((r) => r.filterable !== !1 && Be(r, t, n).toLowerCase().includes(e)));
	}, [
		lt,
		L,
		z,
		y
	]), W = x(() => {
		if (!R) return U;
		let e = L.find((e) => e.key === R);
		if (!e || !e.sortable) return U;
		let t = e.compare ?? ((t, n) => Re(t[e.key], n[e.key])), n = [...U];
		return n.sort((e, n) => dt === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		U,
		L,
		R,
		dt
	]), xt = w && w > 0 ? Math.max(1, Math.ceil(W.length / w)) : 1, St = Ke && M != null ? W.findIndex((e) => m(e) === M) : -1, G = St < 0 ? -1 : w && w > 0 ? Math.floor(St / w) : 0;
	ie(() => {
		!k && G >= 0 && B(G);
	}, [
		M,
		G,
		k
	]);
	let K = Math.min(mt, xt - 1), q = x(() => {
		if (!w || w <= 0) return W;
		let e = K * w;
		return W.slice(e, e + w);
	}, [
		W,
		w,
		K
	]), Ct = x(() => {
		let e = [];
		return q.forEach((t, n) => {
			let r = $e?.(t), i = Array.isArray(r) && r.length > 0;
			e.push({
				row: t,
				rowIndex: n,
				stripe: e.length,
				...i ? { kids: r } : {}
			}), i && F.includes(m(t)) && r.forEach((n, r) => e.push({
				row: n,
				rowIndex: r,
				stripe: e.length,
				parent: t
			}));
		}), e;
	}, [
		q,
		$e,
		F,
		m
	]), wt = x(() => ({
		paged: q,
		columnKeys: yt,
		shownByChoice: V
	}), [
		q,
		yt,
		V
	]), J = Pe(N, H.length, L.length, ht, wt), Y = J.stacked || N && _t, X = x(() => new Set(Y ? [] : H.slice(0, J.hidden)), [
		H,
		J.hidden,
		Y
	]), Tt = Ye === "header", Et = (e) => {
		H.length > J.hidden ? gt(e) : vt(!0);
	}, Z = L.filter((e) => X.has(e.key)), Dt = j ? De : Ee, Q = Z.length > 0, Ot = j || Y, kt = t === "content", $ = u && !Y, At = L.filter((e) => !X.has(e.key)), jt = At[0]?.key, Mt = (t, n = !1) => $ && t === jt ? e(n ? he : me, j && ge) : void 0, Nt = (e) => $ && e === jt ? { "data-sticky-column": "" } : {}, Pt = L.some((e) => e.group != null), Ft = !Y && L.some((e) => e.minWidth != null), It = (e) => e.width || e.minWidth ? {
		...e.width ? { width: e.width } : {},
		...e.minWidth && !Y ? { minWidth: e.minWidth } : {}
	} : void 0;
	return re(() => {
		let e = ht.current;
		if (!Ke || M == null || G < 0 || k || !e) return;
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
		Ke,
		M,
		G,
		k,
		K,
		j,
		N,
		_t
	]), /* @__PURE__ */ E("div", {
		ref: ht,
		className: e("flex min-w-0 flex-col gap-3", j && "@container", Xe),
		"data-testid": Ze,
		"data-responsive-columns": N ? "" : void 0,
		"data-hidden-columns": N ? Z.map((e) => e.key).join(" ") : void 0,
		"data-stacked": Y ? "" : void 0,
		"data-reveal-selection": Ke ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": h ? "activatable" : Qe ? "static" : void 0,
		"data-collection-rows-reason": !h && Qe ? Qe : void 0,
		children: [
			y && /* @__PURE__ */ T(ae, {
				label: "Table controls",
				search: {
					value: z,
					onChange: (e) => {
						pt(e), B(0);
					},
					placeholder: b,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ E(c, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": j || Y ? "" : void 0,
				...He ? { size: He } : {},
				"data-sticky-first-column": $ ? "" : void 0,
				"data-min-width-columns": Ft ? "" : void 0,
				className: e(!ze && "border border-border rounded-lg", !ze && !$ && "overflow-hidden", j && se, Y && ke),
				...We ? { "aria-label": We } : {},
				...Ge ? { "aria-labelledby": Ge } : {},
				children: [/* @__PURE__ */ E(s, {
					className: e(j && ce, Y && Ae),
					"data-header-case": Je,
					children: [Pt && /* @__PURE__ */ E("tr", {
						"data-column-groups": "",
						children: [
							P && /* @__PURE__ */ T(o, {
								"aria-hidden": "true",
								className: e("w-px", I && O)
							}),
							_e(At, n, $).map((t, n) => t.group ? /* @__PURE__ */ T(o, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(I && O, Ve(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && $ && e(he, j && ge), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ T(o, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && $ && e(he, j && ge))
							}, `group-none-${n}`)),
							(Q || g) && /* @__PURE__ */ T(o, {
								"aria-hidden": "true",
								colSpan: +!!Q + +!!g
							})
						]
					}), /* @__PURE__ */ E("tr", { children: [
						P && /* @__PURE__ */ T(o, {
							className: e("w-px", I && O),
							"data-column-expand": "",
							children: /* @__PURE__ */ T("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						L.map((t) => {
							let n = t.sortable && R === t.key;
							return /* @__PURE__ */ T(o, {
								sortable: t.sortable,
								sortDirection: n ? dt : null,
								style: It(t),
								...t.minWidth && !Y ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(I && O, Ve(t.align), t.className, X.has(t.key) && Ee, Mt(t.key, !0)),
								...Nt(t.key),
								onClick: t.sortable ? () => bt(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": N ? t.key : void 0,
								...X.has(t.key) ? { "data-column-hidden": "" } : {},
								children: t.header
							}, t.key);
						}),
						Q && /* @__PURE__ */ T(o, {
							className: e(I && O, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": Ye,
							children: Tt ? /* @__PURE__ */ T(Fe, {
								columns: Z.map((e) => ({
									key: e.key,
									label: Ce(e)
								})),
								onChoose: Et,
								onStack: H.length > J.hidden ? void 0 : () => vt(!0)
							}) : "More"
						}),
						g && /* @__PURE__ */ T(o, {
							className: e(I && O, "text-right"),
							"data-testid": "datatable-actions-header",
							"data-row-actions-header": v ? "hidden" : "visible",
							children: v ? /* @__PURE__ */ T("span", {
								className: "sr-only",
								children: _
							}) : _
						})
					] })]
				}), /* @__PURE__ */ T(a, {
					striped: !1,
					className: e(j && le, Y && je),
					"data-ui-table-striped": Ue ? "" : void 0,
					children: k ? Array.from({ length: A }).map((t, n) => /* @__PURE__ */ E(i, {
						"data-testid": "datatable-loading-row",
						className: $ ? "bg-surface" : void 0,
						children: [
							P && /* @__PURE__ */ T(r, { className: "w-px" }),
							L.map((t) => /* @__PURE__ */ T(r, {
								numeric: t.numeric,
								className: e(Ve(t.align), X.has(t.key) && Ee, Mt(t.key)),
								children: /* @__PURE__ */ T("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Q && /* @__PURE__ */ T(r, { "data-column-more": "" }),
							g && /* @__PURE__ */ T(r, {
								className: "text-right",
								children: /* @__PURE__ */ T("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : q.length === 0 ? /* @__PURE__ */ T(i, { children: /* @__PURE__ */ T(r, {
						colSpan: L.length - Z.length + +!!Q + +!!g + +!!P,
						className: "text-center text-text-secondary py-8",
						children: D
					}) }) : Ct.map(({ row: t, rowIndex: n, stripe: a, parent: o, kids: s }) => {
						let c = st && ct(t), u = m(t), d = !!s && F.includes(u), ee = o ? At[0]?.key : void 0, _ = 0;
						return /* @__PURE__ */ E(i, {
							clickable: !!h,
							...P ? {
								"aria-level": o ? 2 : 1,
								"data-row-level": o ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...st ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...te?.(t) ? { "data-testid": te(t) } : {},
							className: e(j && ue, Y && Me, c ? "bg-primary-bg hover:bg-primary-bg" : ne?.(t) || (Ue && a % 2 == 1 ? $ ? "bg-surface-inset" : "bg-row-stripe" : $ ? "bg-surface" : void 0), h && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: h ? 0 : void 0,
							"aria-rowindex": h ? a + 2 : void 0,
							onClick: h ? (e) => {
								Le(e.target, e.currentTarget) || h(t);
							} : void 0,
							onKeyDown: h ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), h(t));
							} : void 0,
							children: [
								P && /* @__PURE__ */ T(r, {
									className: "w-px",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ T(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${we(At[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ T(f, { dir: d ? "down" : "right" }),
										onClick: () => ot(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								L.map((i) => {
									if (_ > 0 && !X.has(i.key)) return --_, null;
									let a = o ? rt?.[i.key] : void 0, s = a?.colSpan && a.colSpan > 1 && !X.has(i.key) ? a.colSpan : void 0;
									s && (_ = s - 1);
									let c = a?.render && o ? a.render(t, o, n) : i.render ? i.render(t, n) : String(t[i.key] ?? ""), l = i.truncate ? Se(i, t, c) : "", u = i.key === ee, d = !i.truncate && i.wrap === "prose", f = i.truncate ? /* @__PURE__ */ T(p, {
										content: l,
										disabled: !l,
										onlyWhenTruncated: !0,
										triggerClassName: "block min-w-0",
										"data-testid": "datatable-cell-tooltip",
										children: /* @__PURE__ */ T("span", {
											className: e("block min-w-0", i.wrap === "two-lines" ? ye : "truncate"),
											children: c
										})
									}) : d ? /* @__PURE__ */ T("span", {
										className: xe,
										"data-wrap-text": "",
										...i.maxWidth ? { style: { "--datatable-prose-max": i.maxWidth } } : {},
										children: c
									}) : c;
									return /* @__PURE__ */ T(r, {
										colSpan: s,
										numeric: i.numeric,
										className: e(Ve(i.align), kt && pe, i.truncate && (i.wrap === "two-lines" ? ve : fe), d && be, j && de, i.className, Y && Ne, X.has(i.key) && Dt, i.hideInCards && j && "@max-[40rem]:hidden!", i.hideInCards && Y && "hidden!", Mt(i.key)),
										...Nt(i.key),
										...Ot ? { "data-label": i.cardLabel?.(t) || Ce(i) } : {},
										...i.truncate ? { "data-truncate": i.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										...d ? { "data-wrap": "prose" } : {},
										children: u ? /* @__PURE__ */ T("span", {
											className: oe,
											"data-row-indent": "",
											children: f
										}) : f
									}, i.key);
								}),
								Q && /* @__PURE__ */ T(r, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", j && Oe),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ T(Ie, {
										count: Z.length,
										rowLabel: we(L.find((e) => !X.has(e.key)), t, n) || m(t),
										testId: `datatable-more-${m(t)}`,
										variant: Tt ? "chevron" : "link",
										items: Z.map((e) => ({
											label: Ce(e),
											value: e.render ? e.render(t, n) : String(t[e.key] ?? "")
										}))
									})
								}),
								g && /* @__PURE__ */ T(r, {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ T("div", {
										className: "flex items-center justify-end gap-2",
										children: g(t)
									})
								})
							]
						}, u);
					})
				})]
			}),
			w && w > 0 && W.length > w && /* @__PURE__ */ E("div", {
				className: "flex items-center justify-between text-xs text-text-secondary",
				"data-collection-pager": !0,
				children: [/* @__PURE__ */ E("span", {
					"data-testid": "datatable-page-summary",
					children: [
						"Page ",
						K + 1,
						" of ",
						xt,
						" · ",
						W.length,
						" total"
					]
				}), /* @__PURE__ */ E("div", {
					className: "flex gap-1",
					role: "group",
					"aria-label": "Pagination",
					children: [/* @__PURE__ */ T(p, {
						content: "Previous page",
						children: /* @__PURE__ */ T(l, {
							size: "sm",
							"aria-label": "Previous page",
							icon: /* @__PURE__ */ T(f, { dir: "left" }),
							onClick: () => B(Math.max(0, K - 1)),
							disabled: K === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ T(p, {
						content: "Next page",
						children: /* @__PURE__ */ T(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ T(f, { dir: "right" }),
							onClick: () => B(Math.min(xt - 1, K + 1)),
							disabled: K >= xt - 1,
							"data-testid": "datatable-next"
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { ae as n, D as r, He as t };
