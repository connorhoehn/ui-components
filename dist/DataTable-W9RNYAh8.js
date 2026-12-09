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
import { isValidElement as y, useCallback as b, useEffect as x, useLayoutEffect as re, useMemo as S, useRef as C, useState as w } from "react";
import { Fragment as T, jsx as E, jsxs as D } from "react/jsx-runtime";
//#region src/components/shared/CollectionToolbar.tsx
function ie({ label: e, layout: t = "table", search: n, filters: r = [], filterPanel: i, summary: a, resultCount: o, placement: s = "band", notices: c = [], actions: f = [], onRefresh: v, refreshing: y = !1, selection: b, children: x }) {
	let re = C(null), [S, ie] = w(!1), O = r.filter((e) => e.value !== (e.emptyValue ?? ""));
	if (b && b.count > 0) return /* @__PURE__ */ D(_, {
		"aria-label": `${e}: selection`,
		wrap: !0,
		variant: "collection",
		"data-collection-layout": t,
		className: t === "cards" ? "px-0" : void 0,
		"data-collection-selection": "active",
		end: b.actions,
		children: [/* @__PURE__ */ E(p, {
			content: "Clear selection",
			children: /* @__PURE__ */ E(l, {
				"aria-label": "Clear selection",
				icon: /* @__PURE__ */ E(d, {}),
				onClick: b.onClear
			})
		}), /* @__PURE__ */ E("span", {
			className: "min-w-0 truncate text-xs font-medium text-text-primary",
			role: "status",
			"data-collection-selection-count": !0,
			children: b.label ?? `${b.count} selected`
		})]
	});
	let { collapsible: ae = !0, ...oe } = n ?? {
		value: "",
		onChange: () => {}
	}, se = a != null && a !== !1 && o !== 0, ce = !!(n || r.length > 0 || i || v), le = /* @__PURE__ */ D(T, { children: [ce && /* @__PURE__ */ D("div", {
		className: "flex min-w-0 items-center gap-2",
		"data-collection-query": "",
		children: [
			n && /* @__PURE__ */ E(g, {
				...oe,
				collapsible: ae,
				className: ae ? "min-w-0 w-56 max-w-full" : "min-w-0 w-full max-w-64"
			}),
			(r.length > 0 || i) && /* @__PURE__ */ D(te, {
				label: "Filters",
				trigger: "icon",
				placement: "bottom-end",
				activeCount: O.length + (i?.activeCount ?? 0),
				panelLabel: e,
				onClear: () => {
					r.forEach((e) => e.onChange(e.emptyValue ?? "")), i?.onClear?.();
				},
				children: [r.map((e) => /* @__PURE__ */ E(ne, {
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
			v && /* @__PURE__ */ E(p, {
				content: "Refresh",
				children: /* @__PURE__ */ E(l, {
					"aria-label": "Refresh",
					icon: /* @__PURE__ */ E(ee, {}),
					onClick: v,
					disabled: y
				})
			})
		]
	}), f.map((e) => /* @__PURE__ */ E(p, {
		content: e.label,
		children: /* @__PURE__ */ E(l, {
			"aria-label": e.label,
			icon: e.icon,
			onClick: e.onClick,
			disabled: e.disabled,
			"data-testid": e["data-testid"]
		})
	}, e.id))] }), ue = O.length > 0 || se || c.length > 0 || x != null;
	return /* @__PURE__ */ E(_, {
		"aria-label": e,
		wrap: s === "band",
		variant: "collection",
		bordered: !1,
		"data-collection-layout": t,
		"data-collection-placement": s,
		className: s === "header" ? "min-h-0 px-0 py-0" : t === "cards" ? "px-0" : void 0,
		"data-collection-selection": b ? "idle" : void 0,
		end: ce || f.length ? le : void 0,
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
			c.length > 0 && /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E(p, {
				content: "About these results",
				children: /* @__PURE__ */ E(l, {
					ref: re,
					"aria-label": "About these results",
					"aria-haspopup": "dialog",
					"aria-expanded": S,
					icon: /* @__PURE__ */ E(u, {}),
					onClick: () => ie(!S)
				})
			}), /* @__PURE__ */ E(h, {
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
			x
		] })
	});
}
function O(e) {
	return !e.selection && e.children == null;
}
//#endregion
//#region src/components/shared/DataTable.tsx
var ae = "block min-w-0 pl-6", oe = "[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]", se = "@max-[40rem]:sr-only", ce = "@max-[40rem]:block", le = "@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2", ue = "@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]", k = "normal-case tracking-normal", de = "max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none", fe = "whitespace-normal break-words align-top [[data-size=sm]_&]:py-3", pe = "sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]", me = "sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]", he = "@max-[40rem]:static @max-[40rem]:shadow-none";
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
var _e = "max-w-0 overflow-hidden @max-[40rem]:max-w-none", ve = "line-clamp-2 whitespace-normal break-words", ye = "whitespace-normal break-words", be = "block max-w-[var(--datatable-prose-max,28rem)] whitespace-normal break-words";
function xe(e, t, n) {
	let r = t[e.key];
	return !e.render && r != null && typeof r != "object" ? String(r) : typeof n == "string" || typeof n == "number" ? String(n) : e.getFilterText ? e.getFilterText(t) : j(n).replace(/\s+/g, " ").trim();
}
function Se(e) {
	return e.label ?? (typeof e.header == "string" ? e.header : e.key);
}
function Ce(e, t, n) {
	if (!e) return "";
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" ? String(r) : e.render ? j(e.render(t, n)).replace(/\s+/g, " ").trim() : "";
}
function we(e) {
	return e.map((e, t) => ({
		key: e.key,
		p: e.priority ?? 1,
		index: t
	})).filter((e) => e.p > 1).sort((e, t) => t.p - e.p || t.index - e.index).map((e) => e.key);
}
var Te = "hidden", Ee = "hidden @max-[40rem]:flex", De = "@max-[40rem]:hidden", Oe = "block [--ui-table-layout:cards]", ke = "sr-only", Ae = "block", je = "block px-3 py-2", Me = "flex h-auto max-w-none items-baseline justify-between gap-4 whitespace-normal px-0 py-1 text-right before:shrink-0 before:text-left before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-text-secondary before:content-[attr(data-label)]";
function Ne(e, t, n, r, i) {
	let a = Math.min(t, Math.floor(n / 2)), [o, s] = w(0), [c, l] = w(0), u = C(!1), d = C(i);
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
function Pe({ columns: e, onChoose: r, onStack: i }) {
	let [a, o] = w(!1), s = C(null), c = b(() => o(!1), []), l = e.length;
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
		children: [`+${l} ${l === 1 ? "column" : "columns"}`, /* @__PURE__ */ E(f, { dir: "down" })]
	}), /* @__PURE__ */ E(h, {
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
function Fe({ count: e, items: n, rowLabel: r, testId: i, variant: a = "link" }) {
	let [o, s] = w(!1), c = C(null), u = b(() => s(!1), []);
	return /* @__PURE__ */ D(T, { children: [a === "chevron" ? /* @__PURE__ */ E(l, {
		ref: c,
		size: "sm",
		variant: "ghost",
		"aria-expanded": o,
		"aria-haspopup": "dialog",
		"aria-label": `${e} more ${e === 1 ? "value" : "values"} for ${r}`,
		icon: /* @__PURE__ */ E(f, { dir: o ? "up" : "down" }),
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
	}), /* @__PURE__ */ E(h, {
		trigger: c,
		open: o,
		onClose: u,
		placement: "bottom-end",
		"aria-label": `Hidden columns for ${r}`,
		kind: "datatable-hidden-columns",
		"data-testid": `${i}-popover`,
		className: "max-w-80 p-3",
		children: /* @__PURE__ */ E(v, {
			items: n,
			layout: "row",
			"data-testid": `${i}-values`
		})
	})] });
}
var A = "a[href], button, input, select, textarea, label, summary, [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"switch\"], [contenteditable=\"true\"]";
function Ie(e, t) {
	if (!(e instanceof Element)) return !1;
	let n = e.closest(A);
	return !!n && n !== t && t.contains(n);
}
function Le(e, t) {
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
	if (y(e)) {
		let t = e.props?.children;
		return t === void 0 ? "" : j(t);
	}
	return "";
}
var Re = /* @__PURE__ */ new Set();
function ze(e, t, n) {
	if (e.getFilterText) return e.getFilterText(t);
	let r = t[e.key];
	return r != null && typeof r != "object" && typeof r != "function" ? String(r) : e.render ? j(e.render(t, n)) : (process.env.NODE_ENV !== "production" && !Re.has(e.key) && (Re.add(e.key), console.warn(`[DataTable] Column "${e.key}" is searchable but its value lives in neither a primitive row value nor getFilterText, and it has no render function to fall back on — it will never match a search query. Add getFilterText, add render, or set filterable={false}.`)), String(r ?? ""));
}
function Be(e) {
	if (e === "right") return "text-right [&>*]:justify-end";
	if (e === "center") return "text-center [&>*]:justify-center";
}
function Ve({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: ee, keyField: m, onRowClick: h, rowTestId: te, rowClassName: ne, rowActions: g, rowActionsHeader: _ = "Actions", rowActionsHeaderHidden: v = !1, searchable: y = !1, searchPlaceholder: b = "Search…", pageSize: T, emptyMessage: O = "No records.", loading: A = !1, loadingRows: j = 5, frameless: Re = !1, size: Ve, striped: He = !0, narrow: M = !1, "aria-label": Ue, "aria-labelledby": We, selectedKey: N, revealSelection: Ge = !1, isRowSelected: Ke, headerCase: qe = "upper", responsiveColumns: P = !1, resizableColumns: F = !1, hiddenColumnsControl: Je = "row", className: Ye, "data-testid": Xe, staticRows: Ze, rowChildren: Qe, expandedKeys: $e, onExpandedChange: et, defaultExpanded: tt, childColumns: nt }) {
	let I = !!Qe, [rt, it] = w(() => tt ?? []), L = $e ?? rt, at = (e) => {
		let t = L.includes(e) ? L.filter((t) => t !== e) : [...L, e];
		$e === void 0 && it(t), et?.(t);
	}, R = qe === "sentence", ot = N !== void 0 || !!Ke, st = (e) => N === void 0 ? !!Ke?.(e) : N !== null && m(e) === N, ct = Array.isArray(d) ? d : [], z = Array.isArray(ee) ? ee : [], [B, lt] = w(null), [ut, dt] = w("asc"), [ft, pt] = w(""), [mt, ht] = w(0), gt = C(null), [V, _t] = w(null), [vt, yt] = w(!1), H = S(() => {
		if (!P) return [];
		let e = we(z);
		return V ? e.filter((e) => e !== V) : e;
	}, [
		P,
		z,
		V
	]), bt = z.map((e) => e.key).join("|"), xt = (e) => {
		B === e ? dt((e) => e === "asc" ? "desc" : "asc") : (lt(e), dt("asc"));
	}, St = S(() => {
		if (!y || ft.trim() === "") return ct;
		let e = ft.trim().toLowerCase();
		return ct.filter((t, n) => z.some((r) => r.filterable !== !1 && ze(r, t, n).toLowerCase().includes(e)));
	}, [
		ct,
		z,
		ft,
		y
	]), U = S(() => {
		if (!B) return St;
		let e = z.find((e) => e.key === B);
		if (!e || !e.sortable) return St;
		let t = e.compare ?? ((t, n) => Le(t[e.key], n[e.key])), n = [...St];
		return n.sort((e, n) => ut === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		St,
		z,
		B,
		ut
	]), Ct = T && T > 0 ? Math.max(1, Math.ceil(U.length / T)) : 1, wt = Ge && N != null ? U.findIndex((e) => m(e) === N) : -1, W = wt < 0 ? -1 : T && T > 0 ? Math.floor(wt / T) : 0;
	re(() => {
		!A && W >= 0 && ht(W);
	}, [
		N,
		W,
		A
	]);
	let G = Math.min(mt, Ct - 1), K = S(() => {
		if (!T || T <= 0) return U;
		let e = G * T;
		return U.slice(e, e + T);
	}, [
		U,
		T,
		G
	]), Tt = S(() => {
		let e = [];
		return K.forEach((t, n) => {
			let r = Qe?.(t), i = Array.isArray(r) && r.length > 0;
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
		Qe,
		L,
		m
	]), Et = S(() => ({
		paged: K,
		columnKeys: bt,
		shownByChoice: V
	}), [
		K,
		bt,
		V
	]), q = Ne(P, H.length, z.length, gt, Et), J = q.stacked || P && vt, Y = S(() => new Set(J ? [] : H.slice(0, q.hidden)), [
		H,
		q.hidden,
		J
	]), Dt = Je === "header", Ot = (e) => {
		H.length > q.hidden ? _t(e) : yt(!0);
	}, X = z.filter((e) => Y.has(e.key)), kt = M ? Ee : Te, Z = X.length > 0, At = M || J, jt = t === "content", Q = u && !J, Mt = z.filter((e) => !Y.has(e.key)), Nt = Mt[0]?.key, $ = (t, n = !1) => Q && t === Nt ? e(n ? me : pe, M && he) : void 0, Pt = (e) => Q && e === Nt ? { "data-sticky-column": "" } : {}, Ft = z.some((e) => e.group != null), It = !J && z.some((e) => e.minWidth != null), Lt = typeof F == "string" ? `datatable-widths:${F}` : null, [Rt, zt] = w(() => {
		if (!Lt || typeof localStorage > "u") return {};
		try {
			let e = JSON.parse(localStorage.getItem(Lt) || "{}");
			return Object.fromEntries(Object.entries(e).filter(([, e]) => typeof e == "number" && e >= 48));
		} catch {
			return {};
		}
	}), Bt = (e) => {
		if (zt(e), Lt && typeof localStorage < "u") try {
			localStorage.setItem(Lt, JSON.stringify(e));
		} catch {}
	}, Vt = (e) => (t) => {
		let n = t.currentTarget.closest("th");
		if (!n) return;
		t.preventDefault(), t.stopPropagation();
		let r = t.clientX, i = n.getBoundingClientRect().width, a = Rt, o = (t) => {
			a = {
				...a,
				[e]: Math.max(48, Math.round(i + t.clientX - r))
			}, zt(a);
		}, s = () => {
			window.removeEventListener("pointermove", o), window.removeEventListener("pointerup", s), Bt(a);
			let e = (e) => {
				e.stopPropagation(), e.preventDefault();
			};
			window.addEventListener("click", e, {
				capture: !0,
				once: !0
			}), setTimeout(() => window.removeEventListener("click", e, { capture: !0 }), 0);
		};
		window.addEventListener("pointermove", o), window.addEventListener("pointerup", s);
	}, Ht = (e) => Bt(Object.fromEntries(Object.entries(Rt).filter(([t]) => t !== e))), Ut = (e) => {
		let t = F && !J ? Rt[e.key] : void 0;
		return t == null ? e.width || e.minWidth ? {
			...e.width ? { width: e.width } : {},
			...e.minWidth && !J ? { minWidth: e.minWidth } : {}
		} : void 0 : {
			width: t,
			minWidth: t,
			maxWidth: t
		};
	};
	return x(() => {
		let e = gt.current;
		if (!Ge || N == null || W < 0 || A || !e) return;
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
		Ge,
		N,
		W,
		A,
		G,
		M,
		P,
		vt
	]), /* @__PURE__ */ D("div", {
		ref: gt,
		className: e("flex min-w-0 flex-col gap-3", M && "@container", Ye),
		"data-testid": Xe,
		"data-responsive-columns": P ? "" : void 0,
		"data-hidden-columns": P ? X.map((e) => e.key).join(" ") : void 0,
		"data-stacked": J ? "" : void 0,
		"data-reveal-selection": Ge ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": h ? "activatable" : Ze ? "static" : void 0,
		"data-collection-rows-reason": !h && Ze ? Ze : void 0,
		children: [
			y && /* @__PURE__ */ E(ie, {
				label: "Table controls",
				search: {
					value: ft,
					onChange: (e) => {
						pt(e), ht(0);
					},
					placeholder: b,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ D(c, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": M || J ? "" : void 0,
				...Ve ? { size: Ve } : {},
				"data-sticky-first-column": Q ? "" : void 0,
				"data-min-width-columns": It ? "" : void 0,
				className: e(!Re && "border border-border rounded-lg", !Re && !Q && "overflow-hidden", M && oe, J && Oe),
				...Ue ? { "aria-label": Ue } : {},
				...We ? { "aria-labelledby": We } : {},
				children: [/* @__PURE__ */ D(s, {
					className: e(M && se, J && ke),
					"data-header-case": qe,
					children: [Ft && /* @__PURE__ */ D("tr", {
						"data-column-groups": "",
						children: [
							I && /* @__PURE__ */ E(o, {
								"aria-hidden": "true",
								className: e("w-px", R && k)
							}),
							ge(Mt, n, Q).map((t, n) => t.group ? /* @__PURE__ */ E(o, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(R && k, Be(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && Q && e(me, M && he), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ E(o, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && Q && e(me, M && he))
							}, `group-none-${n}`)),
							(Z || g) && /* @__PURE__ */ E(o, {
								"aria-hidden": "true",
								colSpan: +!!Z + +!!g
							})
						]
					}), /* @__PURE__ */ D("tr", { children: [
						I && /* @__PURE__ */ E(o, {
							className: e("w-px", R && k),
							"data-column-expand": "",
							children: /* @__PURE__ */ E("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						z.map((t) => {
							let n = t.sortable && B === t.key;
							return /* @__PURE__ */ D(o, {
								sortable: t.sortable,
								sortDirection: n ? ut : null,
								style: Ut(t),
								...t.minWidth && !J ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(R && k, Be(t.align), t.className, Y.has(t.key) && Te, $(t.key, !0), F && !$(t.key, !0) && "relative"),
								...Pt(t.key),
								onClick: t.sortable ? () => xt(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": P ? t.key : void 0,
								...Y.has(t.key) ? { "data-column-hidden": "" } : {},
								children: [t.header, F && !J && /* @__PURE__ */ E("span", {
									role: "separator",
									"aria-orientation": "vertical",
									"aria-label": `Resize the ${Se(t)} column`,
									title: "Drag to resize; double-click to reset",
									"data-column-resize": t.key,
									onPointerDown: Vt(t.key),
									onClick: (e) => e.stopPropagation(),
									onDoubleClick: (e) => {
										e.stopPropagation(), Ht(t.key);
									},
									className: "absolute inset-y-1 right-0 w-1.5 cursor-col-resize touch-none select-none rounded-full hover:bg-border-strong active:bg-primary"
								})]
							}, t.key);
						}),
						Z && /* @__PURE__ */ E(o, {
							className: e(R && k, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": Je,
							children: Dt ? /* @__PURE__ */ E(Pe, {
								columns: X.map((e) => ({
									key: e.key,
									label: Se(e)
								})),
								onChoose: Ot,
								onStack: H.length > q.hidden ? void 0 : () => yt(!0)
							}) : "More"
						}),
						g && /* @__PURE__ */ E(o, {
							className: e(R && k, "text-right"),
							"data-testid": "datatable-actions-header",
							"data-row-actions-header": v ? "hidden" : "visible",
							children: v ? /* @__PURE__ */ E("span", {
								className: "sr-only",
								children: _
							}) : _
						})
					] })]
				}), /* @__PURE__ */ E(a, {
					striped: !1,
					className: e(M && ce, J && Ae),
					"data-ui-table-striped": He ? "" : void 0,
					children: A ? Array.from({ length: j }).map((t, n) => /* @__PURE__ */ D(i, {
						"data-testid": "datatable-loading-row",
						className: Q ? "bg-surface" : void 0,
						children: [
							I && /* @__PURE__ */ E(r, { className: "w-px" }),
							z.map((t) => /* @__PURE__ */ E(r, {
								numeric: t.numeric,
								className: e(Be(t.align), Y.has(t.key) && Te, $(t.key)),
								children: /* @__PURE__ */ E("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Z && /* @__PURE__ */ E(r, { "data-column-more": "" }),
							g && /* @__PURE__ */ E(r, {
								className: "text-right",
								children: /* @__PURE__ */ E("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : K.length === 0 ? /* @__PURE__ */ E(i, { children: /* @__PURE__ */ E(r, {
						colSpan: z.length - X.length + +!!Z + +!!g + +!!I,
						className: "text-center text-text-secondary py-8",
						children: O
					}) }) : Tt.map(({ row: t, rowIndex: n, stripe: a, parent: o, kids: s }) => {
						let c = ot && st(t), u = m(t), d = !!s && L.includes(u), ee = o ? Mt[0]?.key : void 0, _ = 0;
						return /* @__PURE__ */ D(i, {
							clickable: !!h,
							...I ? {
								"aria-level": o ? 2 : 1,
								"data-row-level": o ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...ot ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...te?.(t) ? { "data-testid": te(t) } : {},
							className: e(M && le, J && je, c ? "bg-primary-bg hover:bg-primary-bg" : ne?.(t) || (He && a % 2 == 1 ? Q ? "bg-surface-inset" : "bg-row-stripe" : Q ? "bg-surface" : void 0), h && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: h ? 0 : void 0,
							"aria-rowindex": h ? a + 2 : void 0,
							onClick: h ? (e) => {
								Ie(e.target, e.currentTarget) || h(t);
							} : void 0,
							onKeyDown: h ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), h(t));
							} : void 0,
							children: [
								I && /* @__PURE__ */ E(r, {
									className: "w-px",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ E(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${Ce(Mt[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ E(f, { dir: d ? "down" : "right" }),
										onClick: () => at(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								z.map((i) => {
									if (_ > 0 && !Y.has(i.key)) return --_, null;
									let a = o ? nt?.[i.key] : void 0, s = a?.colSpan && a.colSpan > 1 && !Y.has(i.key) ? a.colSpan : void 0;
									s && (_ = s - 1);
									let c = a?.render && o ? a.render(t, o, n) : i.render ? i.render(t, n) : String(t[i.key] ?? ""), l = i.truncate ? xe(i, t, c) : "", u = i.key === ee, d = !i.truncate && i.wrap === "prose", f = i.truncate ? /* @__PURE__ */ E(p, {
										content: l,
										disabled: !l,
										onlyWhenTruncated: !0,
										triggerClassName: "block min-w-0",
										"data-testid": "datatable-cell-tooltip",
										children: /* @__PURE__ */ E("span", {
											className: e("block min-w-0", i.wrap === "two-lines" ? ve : "truncate"),
											children: c
										})
									}) : d ? /* @__PURE__ */ E("span", {
										className: be,
										"data-wrap-text": "",
										...i.maxWidth ? { style: { "--datatable-prose-max": i.maxWidth } } : {},
										children: c
									}) : c;
									return /* @__PURE__ */ E(r, {
										colSpan: s,
										numeric: i.numeric,
										className: e(Be(i.align), jt && fe, i.truncate && (i.wrap === "two-lines" ? _e : de), d && ye, M && ue, i.className, J && Me, Y.has(i.key) && kt, i.hideInCards && M && "@max-[40rem]:hidden!", i.hideInCards && J && "hidden!", $(i.key)),
										...Pt(i.key),
										...At ? { "data-label": i.cardLabel?.(t) || Se(i) } : {},
										...i.truncate ? { "data-truncate": i.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										...d ? { "data-wrap": "prose" } : {},
										children: u ? /* @__PURE__ */ E("span", {
											className: ae,
											"data-row-indent": "",
											children: f
										}) : f
									}, i.key);
								}),
								Z && /* @__PURE__ */ E(r, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", M && De),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ E(Fe, {
										count: X.length,
										rowLabel: Ce(z.find((e) => !Y.has(e.key)), t, n) || m(t),
										testId: `datatable-more-${m(t)}`,
										variant: Dt ? "chevron" : "link",
										items: X.map((e) => ({
											label: Se(e),
											value: e.render ? e.render(t, n) : String(t[e.key] ?? "")
										}))
									})
								}),
								g && /* @__PURE__ */ E(r, {
									className: "text-right",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ E("div", {
										className: "flex items-center justify-end gap-2",
										children: g(t)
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
						Ct,
						" · ",
						U.length,
						" total"
					]
				}), /* @__PURE__ */ D("div", {
					className: "flex gap-1",
					role: "group",
					"aria-label": "Pagination",
					children: [/* @__PURE__ */ E(p, {
						content: "Previous page",
						children: /* @__PURE__ */ E(l, {
							size: "sm",
							"aria-label": "Previous page",
							icon: /* @__PURE__ */ E(f, { dir: "left" }),
							onClick: () => ht(Math.max(0, G - 1)),
							disabled: G === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ E(p, {
						content: "Next page",
						children: /* @__PURE__ */ E(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ E(f, { dir: "right" }),
							onClick: () => ht(Math.min(Ct - 1, G + 1)),
							disabled: G >= Ct - 1,
							"data-testid": "datatable-next"
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { ie as n, O as r, Ve as t };
