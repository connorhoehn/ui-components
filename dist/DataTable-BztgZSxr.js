import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { n } from "./Stack-BH1bSV8v.js";
import { a as r, i, n as a, o, r as s, s as c } from "./Table-zY0hZ2uq.js";
import { t as l } from "./IconButton-DBa7thdk.js";
import { I as u, h as d, m as f, pt as p } from "./Icons-DmqMEcux.js";
import { t as m } from "./Tooltip-Bx4hHU7Y.js";
import { t as h } from "./Select-DGn3dXvf.js";
import { t as g } from "./InlinePopover-DdtJXDV7.js";
import { t as ee } from "./FilterPopover-4oHRywjQ.js";
import { t as te } from "./FormField-CvTPNYK_.js";
import { t as _ } from "./SearchInput-BSh2WwW8.js";
import { t as v } from "./Toolbar-HDtIb8XR.js";
import { t as y } from "./KeyValue-DwmP3Ejt.js";
import { isValidElement as b, useCallback as x, useEffect as S, useLayoutEffect as C, useMemo as w, useRef as T, useState as E } from "react";
import { Fragment as D, jsx as O, jsxs as k } from "react/jsx-runtime";
//#region src/components/shared/CollectionToolbar.tsx
function ne({ label: e, layout: t = "table", search: n, filters: r = [], filterPanel: i, summary: a, resultCount: o, placement: s = "band", notices: c = [], actions: f = [], onRefresh: y, refreshing: b = !1, selection: x, children: S }) {
	let C = T(null), [w, ne] = E(!1), A = r.filter((e) => e.value !== (e.emptyValue ?? ""));
	if (x && x.count > 0) return /* @__PURE__ */ k(v, {
		"aria-label": `${e}: selection`,
		wrap: !0,
		variant: "collection",
		"data-collection-layout": t,
		className: t === "cards" ? "px-0" : void 0,
		"data-collection-selection": "active",
		end: x.actions,
		children: [/* @__PURE__ */ O(m, {
			content: "Clear selection",
			children: /* @__PURE__ */ O(l, {
				"aria-label": "Clear selection",
				icon: /* @__PURE__ */ O(d, {}),
				onClick: x.onClear
			})
		}), /* @__PURE__ */ O("span", {
			className: "min-w-0 truncate text-xs font-medium text-text-primary",
			role: "status",
			"data-collection-selection-count": !0,
			children: x.label ?? `${x.count} selected`
		})]
	});
	let { collapsible: re = !0, ...ie } = n ?? {
		value: "",
		onChange: () => {}
	}, ae = a != null && a !== !1 && o !== 0, oe = !!(n || r.length > 0 || i || y), se = /* @__PURE__ */ k(D, { children: [oe && /* @__PURE__ */ k("div", {
		className: "flex min-w-0 items-center gap-2",
		"data-collection-query": "",
		children: [
			n && /* @__PURE__ */ O(_, {
				...ie,
				collapsible: re,
				className: re ? "min-w-0 w-56 max-w-full" : "min-w-0 w-full max-w-64"
			}),
			(r.length > 0 || i) && /* @__PURE__ */ k(ee, {
				label: "Filters",
				trigger: "icon",
				placement: "bottom-end",
				activeCount: A.length + (i?.activeCount ?? 0),
				panelLabel: e,
				onClear: () => {
					r.forEach((e) => e.onChange(e.emptyValue ?? "")), i?.onClear?.();
				},
				children: [r.map((e) => /* @__PURE__ */ O(te, {
					label: e.label,
					children: (t) => /* @__PURE__ */ O(h, {
						...t,
						"aria-label": e.label,
						value: e.value,
						options: e.options,
						onChange: (t) => e.onChange(t.target.value),
						chevron: "custom"
					})
				}, e.id)), i?.content]
			}),
			y && /* @__PURE__ */ O(m, {
				content: "Refresh",
				children: /* @__PURE__ */ O(l, {
					"aria-label": "Refresh",
					icon: /* @__PURE__ */ O(p, {}),
					onClick: y,
					disabled: b
				})
			})
		]
	}), f.map((e) => /* @__PURE__ */ O(m, {
		content: e.label,
		children: /* @__PURE__ */ O(l, {
			"aria-label": e.label,
			icon: e.icon,
			onClick: e.onClick,
			disabled: e.disabled,
			"data-testid": e["data-testid"]
		})
	}, e.id))] }), ce = A.length > 0 || ae || c.length > 0 || S != null;
	return /* @__PURE__ */ O(v, {
		"aria-label": e,
		wrap: s === "band",
		variant: "collection",
		bordered: !1,
		"data-collection-layout": t,
		"data-collection-placement": s,
		className: s === "header" ? "min-h-0 px-0 py-0" : t === "cards" ? "px-0" : void 0,
		"data-collection-selection": x ? "idle" : void 0,
		end: oe || f.length ? se : void 0,
		children: ce && /* @__PURE__ */ k(D, { children: [
			A.length > 0 && /* @__PURE__ */ O("span", {
				className: "min-w-0 truncate text-xs text-text-primary",
				title: A.map((e) => `${e.label}: ${e.options.find((t) => t.value === e.value)?.label ?? e.value}`).join(" · "),
				children: A.map((e) => e.options.find((t) => t.value === e.value)?.label ?? e.value).join(" · ")
			}),
			ae && /* @__PURE__ */ O("span", {
				className: "min-w-0 text-xs text-text-secondary",
				"data-collection-summary": !0,
				children: a
			}),
			c.length > 0 && /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ O(m, {
				content: "About these results",
				children: /* @__PURE__ */ O(l, {
					ref: C,
					"aria-label": "About these results",
					"aria-haspopup": "dialog",
					"aria-expanded": w,
					icon: /* @__PURE__ */ O(u, {}),
					onClick: () => ne(!w)
				})
			}), /* @__PURE__ */ O(g, {
				open: w,
				onClose: () => ne(!1),
				trigger: C,
				"aria-label": "About these results",
				className: "max-w-sm p-3 text-sm text-text-secondary",
				children: /* @__PURE__ */ O("ul", {
					className: "flex flex-col gap-2",
					children: c.map((e, t) => /* @__PURE__ */ O("li", { children: e }, t))
				})
			})] }),
			S
		] })
	});
}
function A(e) {
	return !e.selection && e.children == null;
}
//#endregion
//#region src/components/shared/DataTable.tsx
var re = "block min-w-0 pl-6", ie = "[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]", ae = "@max-[40rem]:sr-only", oe = "@max-[40rem]:block", se = "@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2", ce = "@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]", j = "normal-case tracking-normal", le = "max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none", ue = "whitespace-normal break-words align-top [[data-size=sm]_&]:py-3", de = "sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]", fe = "sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]", pe = "@max-[40rem]:static @max-[40rem]:shadow-none";
function me(e, t, n = !1) {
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
var he = "max-w-0 overflow-hidden @max-[40rem]:max-w-none", ge = "line-clamp-2 whitespace-normal break-words", _e = "whitespace-normal break-words", ve = "block max-w-[var(--datatable-prose-max,28rem)] whitespace-normal break-words";
function ye(e, t, n) {
	let r = t[e.key];
	return !e.render && r != null && typeof r != "object" ? String(r) : typeof n == "string" || typeof n == "number" ? String(n) : e.getFilterText ? e.getFilterText(t) : N(n).replace(/\s+/g, " ").trim();
}
function be(e) {
	return e.label ?? (typeof e.header == "string" ? e.header : e.key);
}
function xe(e, t, n) {
	if (!e) return "";
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" ? String(r) : e.render ? N(e.render(t, n)).replace(/\s+/g, " ").trim() : "";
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
	let a = Math.min(t, Math.floor(n / 2)), [o, s] = E(0), [c, l] = E(0), u = T(!1), d = T(i);
	if (S(() => {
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
	}, [e, r]), C(() => {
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
	let [a, o] = E(!1), s = T(null), c = x(() => o(!1), []), l = e.length;
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ k(t, {
		ref: s,
		variant: "ghost",
		size: "sm",
		"aria-expanded": a,
		"aria-haspopup": "dialog",
		"aria-label": `${l} hidden ${l === 1 ? "column" : "columns"}: choose one to show`,
		onClick: () => o((e) => !e),
		"data-testid": "datatable-more-header-control",
		className: "gap-1 whitespace-nowrap font-normal normal-case tracking-normal text-text-secondary",
		children: [`+${l} ${l === 1 ? "column" : "columns"}`, /* @__PURE__ */ O(f, { dir: "down" })]
	}), /* @__PURE__ */ O(g, {
		trigger: s,
		open: a,
		onClose: c,
		placement: "bottom-end",
		"aria-label": "Hidden columns",
		kind: "datatable-hidden-columns-menu",
		"data-testid": "datatable-more-header-menu",
		className: "max-w-80 p-1",
		children: /* @__PURE__ */ k(n, {
			gap: "none",
			children: [e.map((e) => /* @__PURE__ */ O(t, {
				variant: "ghost",
				size: "sm",
				className: "justify-start font-normal",
				onClick: () => {
					o(!1), r(e.key);
				},
				"data-testid": `datatable-more-header-show-${e.key}`,
				children: `Show ${e.label}`
			}, e.key)), i ? /* @__PURE__ */ O(t, {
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
	let [o, s] = E(!1), c = T(null), u = x(() => s(!1), []);
	return /* @__PURE__ */ k(D, { children: [a === "chevron" ? /* @__PURE__ */ O(l, {
		ref: c,
		size: "sm",
		variant: "ghost",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		"aria-label": `${e} more ${e === 1 ? "value" : "values"} for ${r}`,
		icon: /* @__PURE__ */ O(f, { dir: o ? "up" : "down" }),
		onClick: () => s((e) => !e),
		"data-testid": i
	}) : /* @__PURE__ */ O(t, {
		ref: c,
		variant: "ghost",
		size: "sm",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		onClick: () => s((e) => !e),
		"data-testid": i,
		className: "whitespace-nowrap font-normal text-text-secondary",
		children: `+${e} ${e === 1 ? "column" : "columns"}`
	}), /* @__PURE__ */ O(g, {
		trigger: c,
		open: o,
		onClose: u,
		placement: "bottom-end",
		"aria-label": `Hidden columns for ${r}`,
		kind: "datatable-hidden-columns",
		"data-testid": `${i}-popover`,
		className: "max-w-80 p-3",
		children: /* @__PURE__ */ O(y, {
			items: n,
			layout: "row",
			"data-testid": `${i}-values`
		})
	})] });
}
var M = "a[href], button, input, select, textarea, label, summary, [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"switch\"], [contenteditable=\"true\"]";
function Pe(e, t) {
	if (!(e instanceof Element)) return !1;
	let n = e.closest(M);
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
function N(e) {
	if (e == null || typeof e == "boolean") return "";
	if (typeof e == "string") return e;
	if (typeof e == "number") return String(e);
	if (Array.isArray(e)) return e.map(N).join(" ");
	if (b(e)) {
		let t = e.props?.children;
		return t === void 0 ? "" : N(t);
	}
	return "";
}
var Ie = /* @__PURE__ */ new Set();
function Le(e, t, n) {
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" && typeof r != "function" ? String(r) : e.render ? N(e.render(t, n)) : (process.env.NODE_ENV !== "production" && !Ie.has(e.key) && (Ie.add(e.key), console.warn(`[DataTable] Column "${e.key}" is searchable but its value lives in neither a primitive row value nor getFilterText, and it has no render function to fall back on — it will never match a search query. Add getFilterText, add render, or set filterable={false}.`)), String(r ?? ""));
}
function Re(e) {
	if (e === "right") return "text-right [&>*]:justify-end";
	if (e === "center") return "text-center [&>*]:justify-center";
}
function ze({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: p, keyField: h, onRowClick: g, rowTestId: ee, rowClassName: te, rowActions: _, rowActionsHeader: v = "Actions", rowActionsHeaderHidden: y = !1, searchable: b = !1, searchPlaceholder: x = "Search…", pageSize: D, emptyMessage: A = "No records.", loading: M = !1, loadingRows: N = 5, frameless: Ie = !1, size: ze, striped: Be = !0, narrow: P = !1, "aria-label": Ve, "aria-labelledby": He, selectedKey: F, revealSelection: Ue = !1, isRowSelected: We, headerCase: Ge = "upper", responsiveColumns: I = !1, hiddenColumnsControl: Ke = "row", className: qe, "data-testid": Je, staticRows: Ye, rowChildren: Xe, expandedKeys: Ze, onExpandedChange: Qe, defaultExpanded: $e, childColumns: et }) {
	let L = !!Xe, [tt, nt] = E(() => $e ?? []), R = Ze ?? tt, rt = (e) => {
		let t = R.includes(e) ? R.filter((t) => t !== e) : [...R, e];
		Ze === void 0 && nt(t), Qe?.(t);
	}, z = Ge === "sentence", it = F !== void 0 || !!We, at = (e) => F === void 0 ? !!We?.(e) : F !== null && h(e) === F, ot = Array.isArray(d) ? d : [], B = Array.isArray(p) ? p : [], [V, st] = E(null), [ct, lt] = E("asc"), [ut, dt] = E(""), [ft, pt] = E(0), mt = T(null), [H, ht] = E(null), [gt, _t] = E(!1), U = w(() => {
		if (!I) return [];
		let e = Se(B);
		return H ? e.filter((e) => e !== H) : e;
	}, [
		I,
		B,
		H
	]), vt = B.map((e) => e.key).join("|"), yt = (e) => {
		V === e ? lt((e) => e === "asc" ? "desc" : "asc") : (st(e), lt("asc"));
	}, bt = w(() => {
		if (!b || ut.trim() === "") return ot;
		let e = ut.trim().toLowerCase();
		return ot.filter((t, n) => B.some((r) => r.filterable !== !1 && Le(r, t, n).toLowerCase().includes(e)));
	}, [
		ot,
		B,
		ut,
		b
	]), W = w(() => {
		if (!V) return bt;
		let e = B.find((e) => e.key === V);
		if (!e || !e.sortable) return bt;
		let t = e.compare ?? ((t, n) => Fe(t[e.key], n[e.key])), n = [...bt];
		return n.sort((e, n) => ct === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		bt,
		B,
		V,
		ct
	]), xt = D && D > 0 ? Math.max(1, Math.ceil(W.length / D)) : 1, St = Ue && F != null ? W.findIndex((e) => h(e) === F) : -1, G = St < 0 ? -1 : D && D > 0 ? Math.floor(St / D) : 0;
	C(() => {
		!M && G >= 0 && pt(G);
	}, [
		F,
		G,
		M
	]);
	let K = Math.min(ft, xt - 1), q = w(() => {
		if (!D || D <= 0) return W;
		let e = K * D;
		return W.slice(e, e + D);
	}, [
		W,
		D,
		K
	]), Ct = w(() => {
		let e = [];
		return q.forEach((t, n) => {
			let r = Xe?.(t), i = Array.isArray(r) && r.length > 0;
			e.push({
				row: t,
				rowIndex: n,
				stripe: e.length,
				...i ? { kids: r } : {}
			}), i && R.includes(h(t)) && r.forEach((n, r) => e.push({
				row: n,
				rowIndex: r,
				stripe: e.length,
				parent: t
			}));
		}), e;
	}, [
		q,
		Xe,
		R,
		h
	]), wt = w(() => ({
		paged: q,
		columnKeys: vt,
		shownByChoice: H
	}), [
		q,
		vt,
		H
	]), J = je(I, U.length, B.length, mt, wt), Y = J.stacked || I && gt, X = w(() => new Set(Y ? [] : U.slice(0, J.hidden)), [
		U,
		J.hidden,
		Y
	]), Tt = Ke === "header", Et = (e) => {
		U.length > J.hidden ? ht(e) : _t(!0);
	}, Z = B.filter((e) => X.has(e.key)), Dt = P ? we : Ce, Q = Z.length > 0, Ot = P || Y, kt = t === "content", $ = u && !Y, At = B.filter((e) => !X.has(e.key)), jt = At[0]?.key, Mt = (t, n = !1) => $ && t === jt ? e(n ? fe : de, P && pe) : void 0, Nt = (e) => $ && e === jt ? { "data-sticky-column": "" } : {}, Pt = B.some((e) => e.group != null), Ft = !Y && B.some((e) => e.minWidth != null), It = (e) => e.width || e.minWidth ? {
		...e.width ? { width: e.width } : {},
		...e.minWidth && !Y ? { minWidth: e.minWidth } : {}
	} : void 0;
	return S(() => {
		let e = mt.current;
		if (!Ue || F == null || G < 0 || M || !e) return;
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
		Ue,
		F,
		G,
		M,
		K,
		P,
		I,
		gt
	]), /* @__PURE__ */ k("div", {
		ref: mt,
		className: e("flex min-w-0 flex-col gap-3", P && "@container", qe),
		"data-testid": Je,
		"data-responsive-columns": I ? "" : void 0,
		"data-hidden-columns": I ? Z.map((e) => e.key).join(" ") : void 0,
		"data-stacked": Y ? "" : void 0,
		"data-reveal-selection": Ue ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": g ? "activatable" : Ye ? "static" : void 0,
		"data-collection-rows-reason": !g && Ye ? Ye : void 0,
		children: [
			b && /* @__PURE__ */ O(ne, {
				label: "Table controls",
				search: {
					value: ut,
					onChange: (e) => {
						dt(e), pt(0);
					},
					placeholder: x,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ k(a, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": P || Y ? "" : void 0,
				...ze ? { size: ze } : {},
				"data-sticky-first-column": $ ? "" : void 0,
				"data-min-width-columns": Ft ? "" : void 0,
				className: e(!Ie && "border border-border rounded-lg", !Ie && !$ && "overflow-hidden", P && ie, Y && Ee),
				...Ve ? { "aria-label": Ve } : {},
				...He ? { "aria-labelledby": He } : {},
				children: [/* @__PURE__ */ k(i, {
					className: e(P && ae, Y && De),
					"data-header-case": Ge,
					children: [Pt && /* @__PURE__ */ k("tr", {
						"data-column-groups": "",
						children: [
							L && /* @__PURE__ */ O(c, {
								"aria-hidden": "true",
								className: e("w-px", z && j)
							}),
							me(At, n, $).map((t, n) => t.group ? /* @__PURE__ */ O(c, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(z && j, Re(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && $ && e(fe, P && pe), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ O(c, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && $ && e(fe, P && pe))
							}, `group-none-${n}`)),
							(Q || _) && /* @__PURE__ */ O(c, {
								"aria-hidden": "true",
								colSpan: +!!Q + +!!_
							})
						]
					}), /* @__PURE__ */ k("tr", { children: [
						L && /* @__PURE__ */ O(c, {
							className: e("w-px", z && j),
							"data-column-expand": "",
							children: /* @__PURE__ */ O("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						B.map((t) => {
							let n = t.sortable && V === t.key;
							return /* @__PURE__ */ O(c, {
								sortable: t.sortable,
								sortDirection: n ? ct : null,
								style: It(t),
								...t.minWidth && !Y ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(z && j, Re(t.align), t.className, X.has(t.key) && Ce, Mt(t.key, !0)),
								...Nt(t.key),
								onClick: t.sortable ? () => yt(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": I ? t.key : void 0,
								...X.has(t.key) ? { "data-column-hidden": "" } : {},
								children: t.header
							}, t.key);
						}),
						Q && /* @__PURE__ */ O(c, {
							className: e(z && j, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": Ke,
							children: Tt ? /* @__PURE__ */ O(Me, {
								columns: Z.map((e) => ({
									key: e.key,
									label: be(e)
								})),
								onChoose: Et,
								onStack: U.length > J.hidden ? void 0 : () => _t(!0)
							}) : "More"
						}),
						_ && /* @__PURE__ */ O(c, {
							className: e(z && j, "text-right"),
							"data-testid": "datatable-actions-header",
							"data-row-actions-header": y ? "hidden" : "visible",
							children: y ? /* @__PURE__ */ O("span", {
								className: "sr-only",
								children: v
							}) : v
						})
					] })]
				}), /* @__PURE__ */ O(s, {
					striped: !1,
					className: e(P && oe, Y && Oe),
					"data-ui-table-striped": Be ? "" : void 0,
					children: M ? Array.from({ length: N }).map((t, n) => /* @__PURE__ */ k(r, {
						"data-testid": "datatable-loading-row",
						className: $ ? "bg-surface" : void 0,
						children: [
							L && /* @__PURE__ */ O(o, { className: "w-px" }),
							B.map((t) => /* @__PURE__ */ O(o, {
								numeric: t.numeric,
								className: e(Re(t.align), X.has(t.key) && Ce, Mt(t.key)),
								children: /* @__PURE__ */ O("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Q && /* @__PURE__ */ O(o, { "data-column-more": "" }),
							_ && /* @__PURE__ */ O(o, {
								className: "text-right",
								children: /* @__PURE__ */ O("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : q.length === 0 ? /* @__PURE__ */ O(r, { children: /* @__PURE__ */ O(o, {
						colSpan: B.length - Z.length + +!!Q + +!!_ + +!!L,
						className: "text-center text-text-secondary py-8",
						children: A
					}) }) : Ct.map(({ row: t, rowIndex: n, stripe: i, parent: a, kids: s }) => {
						let c = it && at(t), u = h(t), d = !!s && R.includes(u), p = a ? At[0]?.key : void 0, v = 0;
						return /* @__PURE__ */ k(r, {
							clickable: !!g,
							...L ? {
								"aria-level": a ? 2 : 1,
								"data-row-level": a ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...it ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...ee?.(t) ? { "data-testid": ee(t) } : {},
							className: e(P && se, Y && ke, c ? "bg-primary-bg hover:bg-primary-bg" : te?.(t) || (Be && i % 2 == 1 ? $ ? "bg-surface-inset" : "bg-row-stripe" : $ ? "bg-surface" : void 0), g && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: g ? 0 : void 0,
							"aria-rowindex": g ? i + 2 : void 0,
							onClick: g ? (e) => {
								Pe(e.target, e.currentTarget) || g(t);
							} : void 0,
							onKeyDown: g ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), g(t));
							} : void 0,
							children: [
								L && /* @__PURE__ */ O(o, {
									className: "w-px",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ O(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${xe(At[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ O(f, { dir: d ? "down" : "right" }),
										onClick: () => rt(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								B.map((r) => {
									if (v > 0 && !X.has(r.key)) return --v, null;
									let i = a ? et?.[r.key] : void 0, s = i?.colSpan && i.colSpan > 1 && !X.has(r.key) ? i.colSpan : void 0;
									s && (v = s - 1);
									let c = i?.render && a ? i.render(t, a, n) : r.render ? r.render(t, n) : String(t[r.key] ?? ""), l = r.truncate ? ye(r, t, c) : "", u = r.key === p, d = !r.truncate && r.wrap === "prose", f = r.truncate ? /* @__PURE__ */ O(m, {
										content: l,
										disabled: !l,
										onlyWhenTruncated: !0,
										triggerClassName: "block min-w-0",
										"data-testid": "datatable-cell-tooltip",
										children: /* @__PURE__ */ O("span", {
											className: e("block min-w-0", r.wrap === "two-lines" ? ge : "truncate"),
											children: c
										})
									}) : d ? /* @__PURE__ */ O("span", {
										className: ve,
										"data-wrap-text": "",
										...r.maxWidth ? { style: { "--datatable-prose-max": r.maxWidth } } : {},
										children: c
									}) : c;
									return /* @__PURE__ */ O(o, {
										colSpan: s,
										numeric: r.numeric,
										className: e(Re(r.align), kt && ue, r.truncate && (r.wrap === "two-lines" ? he : le), d && _e, P && ce, r.className, Y && Ae, X.has(r.key) && Dt, r.hideInCards && P && "@max-[40rem]:hidden!", r.hideInCards && Y && "hidden!", Mt(r.key)),
										...Nt(r.key),
										...Ot ? { "data-label": r.cardLabel?.(t) || be(r) } : {},
										...r.truncate ? { "data-truncate": r.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										...d ? { "data-wrap": "prose" } : {},
										children: u ? /* @__PURE__ */ O("span", {
											className: re,
											"data-row-indent": "",
											children: f
										}) : f
									}, r.key);
								}),
								Q && /* @__PURE__ */ O(o, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", P && Te),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ O(Ne, {
										count: Z.length,
										rowLabel: xe(B.find((e) => !X.has(e.key)), t, n) || h(t),
										testId: `datatable-more-${h(t)}`,
										variant: Tt ? "chevron" : "link",
										items: Z.map((e) => ({
											label: be(e),
											value: e.render ? e.render(t, n) : String(t[e.key] ?? "")
										}))
									})
								}),
								_ && /* @__PURE__ */ O(o, {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ O("div", {
										className: "flex items-center justify-end gap-2",
										children: _(t)
									})
								})
							]
						}, u);
					})
				})]
			}),
			D && D > 0 && W.length > D && /* @__PURE__ */ k("div", {
				className: "flex items-center justify-between text-xs text-text-secondary",
				"data-collection-pager": !0,
				children: [/* @__PURE__ */ k("span", {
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
				}), /* @__PURE__ */ k("div", {
					className: "flex gap-1",
					role: "group",
					"aria-label": "Pagination",
					children: [/* @__PURE__ */ O(m, {
						content: "Previous page",
						children: /* @__PURE__ */ O(l, {
							size: "sm",
							"aria-label": "Previous page",
							icon: /* @__PURE__ */ O(f, { dir: "left" }),
							onClick: () => pt(Math.max(0, K - 1)),
							disabled: K === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ O(m, {
						content: "Next page",
						children: /* @__PURE__ */ O(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ O(f, { dir: "right" }),
							onClick: () => pt(Math.min(xt - 1, K + 1)),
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
export { ne as n, A as r, ze as t };
