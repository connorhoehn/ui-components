import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { n } from "./Stack-BH1bSV8v.js";
import { a as r, i, n as a, o, r as s, t as c } from "./Table-C9cMfoeP.js";
import { t as l } from "./IconButton-DBa7thdk.js";
import { R as u, g as d, gt as f, h as p } from "./Icons-DxbpIG3P.js";
import { t as m } from "./Tooltip-Bx4hHU7Y.js";
import { t as h } from "./Select-DGn3dXvf.js";
import { t as g } from "./InlinePopover-CSnd7oXD.js";
import { t as ee } from "./FilterPopover-CfGZlUMe.js";
import { t as te } from "./FormField-CvTPNYK_.js";
import { t as _ } from "./SearchInput-81tkThTR.js";
import { t as v } from "./Toolbar-HDtIb8XR.js";
import { t as y } from "./KeyValue-DwmP3Ejt.js";
import { isValidElement as b, useCallback as x, useEffect as S, useLayoutEffect as ne, useMemo as C, useRef as w, useState as T } from "react";
import { Fragment as E, jsx as D, jsxs as O } from "react/jsx-runtime";
//#region src/components/shared/CollectionToolbar.tsx
function re({ label: e, layout: t = "table", search: n, filters: r = [], filterPanel: i, summary: a, resultCount: o, placement: s = "band", notices: c = [], actions: p = [], onRefresh: y, refreshing: b = !1, selection: x, children: S }) {
	let ne = w(null), [C, re] = T(!1), k = r.filter((e) => e.value !== (e.emptyValue ?? ""));
	if (x && x.count > 0) return /* @__PURE__ */ O(v, {
		"aria-label": `${e}: selection`,
		wrap: !0,
		variant: "collection",
		"data-collection-layout": t,
		className: t === "cards" ? "px-0" : void 0,
		"data-collection-selection": "active",
		end: x.actions,
		children: [/* @__PURE__ */ D(m, {
			content: "Clear selection",
			children: /* @__PURE__ */ D(l, {
				"aria-label": "Clear selection",
				icon: /* @__PURE__ */ D(d, {}),
				onClick: x.onClear
			})
		}), /* @__PURE__ */ D("span", {
			className: "min-w-0 truncate text-xs font-medium text-text-primary",
			role: "status",
			"data-collection-selection-count": !0,
			children: x.label ?? `${x.count} selected`
		})]
	});
	let { collapsible: ie = !0, ...ae } = n ?? {
		value: "",
		onChange: () => {}
	}, oe = a != null && a !== !1 && o !== 0, se = !!(n || r.length > 0 || i || y), ce = /* @__PURE__ */ O(E, { children: [se && /* @__PURE__ */ O("div", {
		className: "flex min-w-0 items-center gap-2",
		"data-collection-query": "",
		children: [
			n && /* @__PURE__ */ D(_, {
				...ae,
				collapsible: ie,
				className: ie ? "min-w-0 w-56 max-w-full" : "min-w-0 w-full max-w-64"
			}),
			(r.length > 0 || i) && /* @__PURE__ */ O(ee, {
				label: "Filters",
				trigger: "icon",
				placement: "bottom-end",
				activeCount: k.length + (i?.activeCount ?? 0),
				panelLabel: e,
				onClear: () => {
					r.forEach((e) => e.onChange(e.emptyValue ?? "")), i?.onClear?.();
				},
				children: [r.map((e) => /* @__PURE__ */ D(te, {
					label: e.label,
					children: (t) => /* @__PURE__ */ D(h, {
						...t,
						"aria-label": e.label,
						value: e.value,
						options: e.options,
						onChange: (t) => e.onChange(t.target.value),
						chevron: "custom"
					})
				}, e.id)), i?.content]
			}),
			y && /* @__PURE__ */ D(m, {
				content: "Refresh",
				children: /* @__PURE__ */ D(l, {
					"aria-label": "Refresh",
					icon: /* @__PURE__ */ D(f, {}),
					onClick: y,
					disabled: b
				})
			})
		]
	}), p.map((e) => /* @__PURE__ */ D(m, {
		content: e.label,
		children: /* @__PURE__ */ D(l, {
			"aria-label": e.label,
			icon: e.icon,
			onClick: e.onClick,
			disabled: e.disabled,
			"data-testid": e["data-testid"]
		})
	}, e.id))] }), le = k.length > 0 || oe || c.length > 0 || S != null;
	return /* @__PURE__ */ D(v, {
		"aria-label": e,
		wrap: s === "band",
		variant: "collection",
		bordered: !1,
		"data-collection-layout": t,
		"data-collection-placement": s,
		className: s === "header" ? "min-h-0 px-0 py-0" : t === "cards" ? "px-0" : void 0,
		"data-collection-selection": x ? "idle" : void 0,
		end: se || p.length ? ce : void 0,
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
					ref: ne,
					"aria-label": "About these results",
					"aria-haspopup": "dialog",
					"aria-expanded": C,
					icon: /* @__PURE__ */ D(u, {}),
					onClick: () => re(!C)
				})
			}), /* @__PURE__ */ D(g, {
				open: C,
				onClose: () => re(!1),
				trigger: ne,
				"aria-label": "About these results",
				className: "max-w-sm p-3 text-sm text-text-secondary",
				children: /* @__PURE__ */ D("ul", {
					className: "flex flex-col gap-2",
					children: c.map((e, t) => /* @__PURE__ */ D("li", { children: e }, t))
				})
			})] }),
			S
		] })
	});
}
function k(e) {
	return !e.selection && e.children == null;
}
//#endregion
//#region src/components/shared/DataTable.tsx
var ie = "block min-w-0 pl-6", ae = "[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]", oe = "@max-[40rem]:sr-only", se = "@max-[40rem]:block", ce = "@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2", le = "@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]", A = "normal-case tracking-normal", ue = "max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none", de = "whitespace-normal break-words align-top [[data-size=sm]_&]:py-3", fe = "sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]", pe = "sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]", me = "@max-[40rem]:static @max-[40rem]:shadow-none";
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
var ge = "max-w-0 overflow-hidden @max-[40rem]:max-w-none", _e = "line-clamp-2 whitespace-normal break-words", ve = "whitespace-normal break-words", ye = "block max-w-[var(--datatable-prose-max,28rem)] whitespace-normal break-words";
function be(e, t, n) {
	let r = t[e.key];
	return !e.render && r != null && typeof r != "object" ? String(r) : typeof n == "string" || typeof n == "number" ? String(n) : e.getFilterText ? e.getFilterText(t) : M(n).replace(/\s+/g, " ").trim();
}
function xe(e) {
	return e.label ?? (typeof e.header == "string" ? e.header : e.key);
}
function Se(e, t, n) {
	if (!e) return "";
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" ? String(r) : e.render ? M(e.render(t, n)).replace(/\s+/g, " ").trim() : "";
}
function Ce(e) {
	return e.map((e, t) => ({
		key: e.key,
		p: e.priority ?? 1,
		index: t
	})).filter((e) => e.p > 1).sort((e, t) => t.p - e.p || t.index - e.index).map((e) => e.key);
}
var we = "hidden", Te = "hidden @max-[40rem]:flex", Ee = "@max-[40rem]:hidden", De = "block [--ui-table-layout:cards]", Oe = "sr-only", ke = "block", Ae = "block px-3 py-2", je = "flex h-auto max-w-none items-baseline justify-between gap-4 whitespace-normal px-0 py-1 text-right before:shrink-0 before:text-left before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-text-secondary before:content-[attr(data-label)]";
function Me(e, t, n, r, i) {
	let a = Math.min(t, Math.floor(n / 2)), [o, s] = T(0), [c, l] = T(0), u = w(!1), d = w(i);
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
	}, [e, r]), ne(() => {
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
function Ne({ columns: e, onChoose: r, onStack: i }) {
	let [a, o] = T(!1), s = w(null), c = x(() => o(!1), []), l = e.length;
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
		children: [`+${l} ${l === 1 ? "column" : "columns"}`, /* @__PURE__ */ D(p, { dir: "down" })]
	}), /* @__PURE__ */ D(g, {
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
function Pe({ count: e, items: n, rowLabel: r, testId: i, variant: a = "link" }) {
	let [o, s] = T(!1), c = w(null), u = x(() => s(!1), []);
	return /* @__PURE__ */ O(E, { children: [a === "chevron" ? /* @__PURE__ */ D(l, {
		ref: c,
		size: "sm",
		variant: "ghost",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		"aria-label": `${e} more ${e === 1 ? "value" : "values"} for ${r}`,
		icon: /* @__PURE__ */ D(p, { dir: o ? "up" : "down" }),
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
	}), /* @__PURE__ */ D(g, {
		trigger: c,
		open: o,
		onClose: u,
		placement: "bottom-end",
		"aria-label": `Hidden columns for ${r}`,
		kind: "datatable-hidden-columns",
		"data-testid": `${i}-popover`,
		className: "max-w-80 p-3",
		children: /* @__PURE__ */ D(y, {
			items: n,
			layout: "row",
			"data-testid": `${i}-values`
		})
	})] });
}
var j = "a[href], button, input, select, textarea, label, summary, [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"switch\"], [contenteditable=\"true\"]";
function Fe(e, t) {
	if (!(e instanceof Element)) return !1;
	let n = e.closest(j);
	return !!n && n !== t && t.contains(n);
}
function Ie(e, t) {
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
	if (b(e)) {
		let t = e.props?.children;
		return t === void 0 ? "" : M(t);
	}
	return "";
}
var Le = /* @__PURE__ */ new Set();
function Re(e, t, n) {
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" && typeof r != "function" ? String(r) : e.render ? M(e.render(t, n)) : (process.env.NODE_ENV !== "production" && !Le.has(e.key) && (Le.add(e.key), console.warn(`[DataTable] Column "${e.key}" is searchable but its value lives in neither a primitive row value nor getFilterText, and it has no render function to fall back on — it will never match a search query. Add getFilterText, add render, or set filterable={false}.`)), String(r ?? ""));
}
function ze(e) {
	if (e === "right") return "text-right [&>*]:justify-end";
	if (e === "center") return "text-center [&>*]:justify-center";
}
function Be({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: f, keyField: h, onRowClick: g, rowTestId: ee, rowClassName: te, rowActions: _, rowActionsHeader: v = "Actions", rowActionsHeaderHidden: y = !1, searchable: b = !1, searchPlaceholder: x = "Search…", pageSize: E, emptyMessage: k = "No records.", loading: j = !1, loadingRows: M = 5, frameless: Le = !1, size: Be, striped: Ve = !0, narrow: N = !1, "aria-label": He, "aria-labelledby": Ue, selectedKey: P, revealSelection: We = !1, isRowSelected: Ge, headerCase: Ke = "upper", responsiveColumns: F = !1, resizableColumns: I = !1, hiddenColumnsControl: qe = "row", className: Je, "data-testid": Ye, staticRows: Xe, rowChildren: Ze, expandedKeys: Qe, onExpandedChange: $e, defaultExpanded: et, childColumns: tt, childIndent: nt = "step" }) {
	let L = !!Ze, [rt, it] = T(() => et ?? []), R = Qe ?? rt, at = (e) => {
		let t = R.includes(e) ? R.filter((t) => t !== e) : [...R, e];
		Qe === void 0 && it(t), $e?.(t);
	}, z = Ke === "sentence", ot = P !== void 0 || !!Ge, st = (e) => P === void 0 ? !!Ge?.(e) : P !== null && h(e) === P, ct = Array.isArray(d) ? d : [], B = Array.isArray(f) ? f : [], [V, lt] = T(null), [ut, dt] = T("asc"), [ft, pt] = T(""), [mt, ht] = T(0), gt = w(null), [H, _t] = T(null), [vt, yt] = T(!1), U = C(() => {
		if (!F) return [];
		let e = Ce(B);
		return H ? e.filter((e) => e !== H) : e;
	}, [
		F,
		B,
		H
	]), bt = B.map((e) => e.key).join("|"), xt = (e) => {
		V === e ? dt((e) => e === "asc" ? "desc" : "asc") : (lt(e), dt("asc"));
	}, St = C(() => {
		if (!b || ft.trim() === "") return ct;
		let e = ft.trim().toLowerCase();
		return ct.filter((t, n) => B.some((r) => r.filterable !== !1 && Re(r, t, n).toLowerCase().includes(e)));
	}, [
		ct,
		B,
		ft,
		b
	]), W = C(() => {
		if (!V) return St;
		let e = B.find((e) => e.key === V);
		if (!e || !e.sortable) return St;
		let t = e.compare ?? ((t, n) => Ie(t[e.key], n[e.key])), n = [...St];
		return n.sort((e, n) => ut === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		St,
		B,
		V,
		ut
	]), Ct = E && E > 0 ? Math.max(1, Math.ceil(W.length / E)) : 1, wt = We && P != null ? W.findIndex((e) => h(e) === P) : -1, G = wt < 0 ? -1 : E && E > 0 ? Math.floor(wt / E) : 0;
	ne(() => {
		!j && G >= 0 && ht(G);
	}, [
		P,
		G,
		j
	]);
	let K = Math.min(mt, Ct - 1), q = C(() => {
		if (!E || E <= 0) return W;
		let e = K * E;
		return W.slice(e, e + E);
	}, [
		W,
		E,
		K
	]), Tt = C(() => {
		let e = [];
		return q.forEach((t, n) => {
			let r = Ze?.(t), i = Array.isArray(r) && r.length > 0;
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
		Ze,
		R,
		h
	]), Et = C(() => ({
		paged: q,
		columnKeys: bt,
		shownByChoice: H
	}), [
		q,
		bt,
		H
	]), J = Me(F, U.length, B.length, gt, Et), Y = J.stacked || F && vt, X = C(() => new Set(Y ? [] : U.slice(0, J.hidden)), [
		U,
		J.hidden,
		Y
	]), Dt = qe === "header", Ot = (e) => {
		U.length > J.hidden ? _t(e) : yt(!0);
	}, Z = B.filter((e) => X.has(e.key)), kt = N ? Te : we, Q = Z.length > 0, At = N || Y, jt = t === "content", $ = u && !Y, Mt = B.filter((e) => !X.has(e.key)), Nt = Mt[0]?.key, Pt = (t, n = !1) => $ && t === Nt ? e(n ? pe : fe, N && me) : void 0, Ft = (e) => $ && e === Nt ? { "data-sticky-column": "" } : {}, It = B.some((e) => e.group != null), Lt = !Y && B.some((e) => e.minWidth != null), Rt = typeof I == "string" ? `datatable-widths:${I}` : null, [zt, Bt] = T(() => {
		if (!Rt || typeof localStorage > "u") return {};
		try {
			let e = JSON.parse(localStorage.getItem(Rt) || "{}");
			return Object.fromEntries(Object.entries(e).filter(([, e]) => typeof e == "number" && e >= 48));
		} catch {
			return {};
		}
	}), Vt = (e) => {
		if (Bt(e), Rt && typeof localStorage < "u") try {
			localStorage.setItem(Rt, JSON.stringify(e));
		} catch {}
	}, Ht = (e) => (t) => {
		let n = t.currentTarget.closest("th");
		if (!n) return;
		t.preventDefault(), t.stopPropagation();
		let r = t.clientX, i = n.getBoundingClientRect().width, a = zt, o = (t) => {
			a = {
				...a,
				[e]: Math.max(48, Math.round(i + t.clientX - r))
			}, Bt(a);
		}, s = () => {
			window.removeEventListener("pointermove", o), window.removeEventListener("pointerup", s), Vt(a);
			let e = (e) => {
				e.stopPropagation(), e.preventDefault();
			};
			window.addEventListener("click", e, {
				capture: !0,
				once: !0
			}), setTimeout(() => window.removeEventListener("click", e, { capture: !0 }), 0);
		};
		window.addEventListener("pointermove", o), window.addEventListener("pointerup", s);
	}, Ut = (e) => Vt(Object.fromEntries(Object.entries(zt).filter(([t]) => t !== e))), Wt = (e) => {
		let t = I && !Y ? zt[e.key] : void 0;
		return t == null ? e.width || e.minWidth ? {
			...e.width ? { width: e.width } : {},
			...e.minWidth && !Y ? { minWidth: e.minWidth } : {}
		} : void 0 : {
			width: t,
			minWidth: t,
			maxWidth: t
		};
	};
	return S(() => {
		let e = gt.current;
		if (!We || P == null || G < 0 || j || !e) return;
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
		We,
		P,
		G,
		j,
		K,
		N,
		F,
		vt
	]), /* @__PURE__ */ O("div", {
		ref: gt,
		className: e("flex min-w-0 flex-col gap-3", N && "@container", Je),
		"data-testid": Ye,
		"data-responsive-columns": F ? "" : void 0,
		"data-hidden-columns": F ? Z.map((e) => e.key).join(" ") : void 0,
		"data-stacked": Y ? "" : void 0,
		"data-reveal-selection": We ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": g ? "activatable" : Xe ? "static" : void 0,
		"data-collection-rows-reason": !g && Xe ? Xe : void 0,
		children: [
			b && /* @__PURE__ */ D(re, {
				label: "Table controls",
				search: {
					value: ft,
					onChange: (e) => {
						pt(e), ht(0);
					},
					placeholder: x,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ O(c, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": N || Y ? "" : void 0,
				...Be ? { size: Be } : {},
				"data-sticky-first-column": $ ? "" : void 0,
				"data-min-width-columns": Lt ? "" : void 0,
				className: e(!Le && "border border-border rounded-lg", !Le && !$ && "overflow-hidden", N && ae, Y && De),
				...He ? { "aria-label": He } : {},
				...Ue ? { "aria-labelledby": Ue } : {},
				children: [/* @__PURE__ */ O(s, {
					className: e(N && oe, Y && Oe),
					"data-header-case": Ke,
					children: [It && /* @__PURE__ */ O("tr", {
						"data-column-groups": "",
						children: [
							L && /* @__PURE__ */ D(o, {
								"aria-hidden": "true",
								className: e("w-px", z && A)
							}),
							he(Mt, n, $).map((t, n) => t.group ? /* @__PURE__ */ D(o, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(z && A, ze(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && $ && e(pe, N && me), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ D(o, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && $ && e(pe, N && me))
							}, `group-none-${n}`)),
							(Q || _) && /* @__PURE__ */ D(o, {
								"aria-hidden": "true",
								colSpan: +!!Q + +!!_
							})
						]
					}), /* @__PURE__ */ O("tr", { children: [
						L && /* @__PURE__ */ D(o, {
							className: e("w-px", z && A),
							"data-column-expand": "",
							children: /* @__PURE__ */ D("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						B.map((t) => {
							let n = t.sortable && V === t.key;
							return /* @__PURE__ */ O(o, {
								sortable: t.sortable,
								sortDirection: n ? ut : null,
								style: Wt(t),
								...t.minWidth && !Y ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(z && A, ze(t.align), t.className, X.has(t.key) && we, Pt(t.key, !0), I && !Pt(t.key, !0) && "relative"),
								...Ft(t.key),
								onClick: t.sortable ? () => xt(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": F ? t.key : void 0,
								...X.has(t.key) ? { "data-column-hidden": "" } : {},
								children: [t.header, I && !Y && /* @__PURE__ */ D("span", {
									"aria-hidden": "true",
									title: "Drag to resize; double-click to reset",
									"data-column-resize": t.key,
									onPointerDown: Ht(t.key),
									onClick: (e) => e.stopPropagation(),
									onDoubleClick: (e) => {
										e.stopPropagation(), Ut(t.key);
									},
									className: "absolute inset-y-1 right-0 w-1.5 cursor-col-resize touch-none select-none rounded-full hover:bg-border-strong active:bg-primary"
								})]
							}, t.key);
						}),
						Q && /* @__PURE__ */ D(o, {
							className: e(z && A, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": qe,
							children: Dt ? /* @__PURE__ */ D(Ne, {
								columns: Z.map((e) => ({
									key: e.key,
									label: xe(e)
								})),
								onChoose: Ot,
								onStack: U.length > J.hidden ? void 0 : () => yt(!0)
							}) : "More"
						}),
						_ && /* @__PURE__ */ D(o, {
							className: e(z && A, "text-right"),
							"data-testid": "datatable-actions-header",
							"data-row-actions-header": y ? "hidden" : "visible",
							children: y ? /* @__PURE__ */ D("span", {
								className: "sr-only",
								children: v
							}) : v
						})
					] })]
				}), /* @__PURE__ */ D(a, {
					striped: !1,
					className: e(N && se, Y && ke),
					"data-ui-table-striped": Ve ? "" : void 0,
					children: j ? Array.from({ length: M }).map((t, n) => /* @__PURE__ */ O(i, {
						"data-testid": "datatable-loading-row",
						className: $ ? "bg-surface" : void 0,
						children: [
							L && /* @__PURE__ */ D(r, { className: "w-px" }),
							B.map((t) => /* @__PURE__ */ D(r, {
								numeric: t.numeric,
								className: e(ze(t.align), X.has(t.key) && we, Pt(t.key)),
								children: /* @__PURE__ */ D("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Q && /* @__PURE__ */ D(r, { "data-column-more": "" }),
							_ && /* @__PURE__ */ D(r, {
								className: "text-right",
								children: /* @__PURE__ */ D("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : q.length === 0 ? /* @__PURE__ */ D(i, { children: /* @__PURE__ */ D(r, {
						colSpan: B.length - Z.length + +!!Q + +!!_ + +!!L,
						className: "text-center text-text-secondary py-8",
						children: k
					}) }) : Tt.map(({ row: t, rowIndex: n, stripe: a, parent: o, kids: s }) => {
						let c = ot && st(t), u = h(t), d = !!s && R.includes(u), f = o ? Mt[0]?.key : void 0, v = 0;
						return /* @__PURE__ */ O(i, {
							clickable: !!g,
							...L ? {
								"aria-level": o ? 2 : 1,
								"data-row-level": o ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...ot ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...ee?.(t) ? { "data-testid": ee(t) } : {},
							className: e(N && ce, Y && Ae, c ? "bg-primary-bg hover:bg-primary-bg" : te?.(t) || (Ve && a % 2 == 1 ? $ ? "bg-surface-inset" : "bg-row-stripe" : $ ? "bg-surface" : void 0), g && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: g ? 0 : void 0,
							"aria-rowindex": g ? a + 2 : void 0,
							onClick: g ? (e) => {
								Fe(e.target, e.currentTarget) || g(t);
							} : void 0,
							onKeyDown: g ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), g(t));
							} : void 0,
							children: [
								L && /* @__PURE__ */ D(r, {
									className: "w-px",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ D(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${Se(Mt[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ D(p, { dir: d ? "down" : "right" }),
										onClick: () => at(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								B.map((i) => {
									if (v > 0 && !X.has(i.key)) return --v, null;
									let a = o ? tt?.[i.key] : void 0, s = a?.colSpan && a.colSpan > 1 && !X.has(i.key) ? a.colSpan : void 0;
									s && (v = s - 1);
									let c = a?.render && o ? a.render(t, o, n) : i.render ? i.render(t, n) : String(t[i.key] ?? ""), l = i.truncate ? be(i, t, c) : "", u = i.key === f, d = !i.truncate && i.wrap === "prose", p = i.truncate ? /* @__PURE__ */ D(m, {
										content: l,
										disabled: !l,
										onlyWhenTruncated: !0,
										triggerClassName: "block min-w-0",
										"data-testid": "datatable-cell-tooltip",
										children: /* @__PURE__ */ D("span", {
											className: e("block min-w-0", i.wrap === "two-lines" ? _e : "truncate"),
											children: c
										})
									}) : d ? /* @__PURE__ */ D("span", {
										className: ye,
										"data-wrap-text": "",
										...i.maxWidth ? { style: { "--datatable-prose-max": i.maxWidth } } : {},
										children: c
									}) : c;
									return /* @__PURE__ */ D(r, {
										colSpan: s,
										numeric: i.numeric,
										className: e(ze(i.align), jt && de, i.truncate && (i.wrap === "two-lines" ? ge : ue), d && ve, N && le, i.className, Y && je, X.has(i.key) && kt, i.hideInCards && N && "@max-[40rem]:hidden!", i.hideInCards && Y && "hidden!", Pt(i.key)),
										...Ft(i.key),
										...At ? { "data-label": i.cardLabel?.(t) || xe(i) } : {},
										...i.truncate ? { "data-truncate": i.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										...d ? { "data-wrap": "prose" } : {},
										children: u && nt === "step" ? /* @__PURE__ */ D("span", {
											className: ie,
											"data-row-indent": "",
											children: p
										}) : p
									}, i.key);
								}),
								Q && /* @__PURE__ */ D(r, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", N && Ee),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ D(Pe, {
										count: Z.length,
										rowLabel: Se(B.find((e) => !X.has(e.key)), t, n) || h(t),
										testId: `datatable-more-${h(t)}`,
										variant: Dt ? "chevron" : "link",
										items: Z.map((e) => ({
											label: xe(e),
											value: e.render ? e.render(t, n) : String(t[e.key] ?? "")
										}))
									})
								}),
								_ && /* @__PURE__ */ D(r, {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ D("div", {
										className: "flex items-center justify-end gap-2",
										children: _(t)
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
						Ct,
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
							icon: /* @__PURE__ */ D(p, { dir: "left" }),
							onClick: () => ht(Math.max(0, K - 1)),
							disabled: K === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ D(m, {
						content: "Next page",
						children: /* @__PURE__ */ D(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ D(p, { dir: "right" }),
							onClick: () => ht(Math.min(Ct - 1, K + 1)),
							disabled: K >= Ct - 1,
							"data-testid": "datatable-next"
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { re as n, k as r, Be as t };
