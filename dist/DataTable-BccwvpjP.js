import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { n } from "./Stack-BH1bSV8v.js";
import { a as r, i, n as a, o, r as s, t as c } from "./Table-C9cMfoeP.js";
import { t as l } from "./IconButton-DBa7thdk.js";
import { L as u, g as d, h as f, mt as ee } from "./Icons-CnBzfq1Z.js";
import { t as p } from "./Tooltip-Bx4hHU7Y.js";
import { t as m } from "./Select-BaRPIyTU.js";
import { t as h } from "./InlinePopover-DdtJXDV7.js";
import { t as te } from "./FilterPopover-CNaKtCjA.js";
import { t as ne } from "./FormField-CvTPNYK_.js";
import { t as g } from "./SearchInput-OINATXPH.js";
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
function He({ rowHeight: t = "fixed", columnGroups: n, stickyFirstColumn: u = !1, data: d, columns: ee, keyField: m, onRowClick: h, rowTestId: te, rowClassName: ne, rowActions: g, rowActionsHeader: _ = "Actions", rowActionsHeaderHidden: v = !1, searchable: y = !1, searchPlaceholder: b = "Search…", pageSize: w, emptyMessage: D = "No records.", loading: k = !1, loadingRows: A = 5, frameless: ze = !1, size: He, striped: Ue = !0, narrow: j = !1, "aria-label": We, "aria-labelledby": Ge, selectedKey: M, revealSelection: N = !1, isRowSelected: Ke, headerCase: qe = "upper", responsiveColumns: P = !1, resizableColumns: F = !1, hiddenColumnsControl: Je = "row", className: Ye, "data-testid": Xe, staticRows: Ze, rowChildren: Qe, expandedKeys: $e, onExpandedChange: et, defaultExpanded: tt, childColumns: nt, childIndent: rt = "step" }) {
	let I = !!Qe, [it, at] = C(() => tt ?? []), L = $e ?? it, ot = (e) => {
		let t = L.includes(e) ? L.filter((t) => t !== e) : [...L, e];
		$e === void 0 && at(t), et?.(t);
	}, R = qe === "sentence", st = M !== void 0 || !!Ke, ct = (e) => M === void 0 ? !!Ke?.(e) : M !== null && m(e) === M, lt = Array.isArray(d) ? d : [], z = Array.isArray(ee) ? ee : [], [B, ut] = C(null), [dt, ft] = C("asc"), [pt, mt] = C(""), [ht, gt] = C(0), _t = S(null), [V, vt] = C(null), [yt, bt] = C(!1), H = x(() => {
		if (!P) return [];
		let e = Te(z);
		return V ? e.filter((e) => e !== V) : e;
	}, [
		P,
		z,
		V
	]), xt = z.map((e) => e.key).join("|"), St = (e) => {
		B === e ? ft((e) => e === "asc" ? "desc" : "asc") : (ut(e), ft("asc"));
	}, Ct = x(() => {
		if (!y || pt.trim() === "") return lt;
		let e = pt.trim().toLowerCase();
		return lt.filter((t, n) => z.some((r) => r.filterable !== !1 && Be(r, t, n).toLowerCase().includes(e)));
	}, [
		lt,
		z,
		pt,
		y
	]), U = x(() => {
		if (!B) return Ct;
		let e = z.find((e) => e.key === B);
		if (!e || !e.sortable) return Ct;
		let t = e.compare ?? ((t, n) => Re(t[e.key], n[e.key])), n = [...Ct];
		return n.sort((e, n) => dt === "asc" ? t(e, n) : -t(e, n)), n;
	}, [
		Ct,
		z,
		B,
		dt
	]), wt = w && w > 0 ? Math.max(1, Math.ceil(U.length / w)) : 1, Tt = N && M != null ? U.findIndex((e) => m(e) === M) : -1, W = Tt < 0 ? -1 : w && w > 0 ? Math.floor(Tt / w) : 0;
	ie(() => {
		!k && W >= 0 && gt(W);
	}, [
		M,
		W,
		k
	]);
	let G = Math.min(ht, wt - 1), K = x(() => {
		if (!w || w <= 0) return U;
		let e = G * w;
		return U.slice(e, e + w);
	}, [
		U,
		w,
		G
	]), Et = x(() => {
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
	]), Dt = x(() => ({
		paged: K,
		columnKeys: xt,
		shownByChoice: V
	}), [
		K,
		xt,
		V
	]), q = Pe(P, H.length, z.length, _t, Dt), J = q.stacked || P && yt, Y = x(() => new Set(J ? [] : H.slice(0, q.hidden)), [
		H,
		q.hidden,
		J
	]), Ot = Je === "header", kt = (e) => {
		H.length > q.hidden ? vt(e) : bt(!0);
	}, X = z.filter((e) => Y.has(e.key)), At = j ? De : Ee, Z = X.length > 0, jt = j || J, Mt = t === "content", Q = u && !J, Nt = z.filter((e) => !Y.has(e.key)), Pt = Nt[0]?.key, Ft = (t, n = !1) => Q && t === Pt ? e(n ? he : me, j && ge) : void 0, It = (e) => Q && e === Pt ? { "data-sticky-column": "" } : {}, Lt = z.some((e) => e.group != null), Rt = !J && z.some((e) => e.minWidth != null), $ = typeof F == "string" ? `datatable-widths:${F}` : null, [zt, Bt] = C(() => {
		if (!$ || typeof localStorage > "u") return {};
		try {
			let e = JSON.parse(localStorage.getItem($) || "{}");
			return Object.fromEntries(Object.entries(e).filter(([, e]) => typeof e == "number" && e >= 48));
		} catch {
			return {};
		}
	}), Vt = (e) => {
		if (Bt(e), $ && typeof localStorage < "u") try {
			localStorage.setItem($, JSON.stringify(e));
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
		let t = F && !J ? zt[e.key] : void 0;
		return t == null ? e.width || e.minWidth ? {
			...e.width ? { width: e.width } : {},
			...e.minWidth && !J ? { minWidth: e.minWidth } : {}
		} : void 0 : {
			width: t,
			minWidth: t,
			maxWidth: t
		};
	};
	return re(() => {
		let e = _t.current;
		if (!N || M == null || W < 0 || k || !e) return;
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
		N,
		M,
		W,
		k,
		G,
		j,
		P,
		yt
	]), /* @__PURE__ */ E("div", {
		ref: _t,
		className: e("flex min-w-0 flex-col gap-3", j && "@container", Ye),
		"data-testid": Xe,
		"data-responsive-columns": P ? "" : void 0,
		"data-hidden-columns": P ? X.map((e) => e.key).join(" ") : void 0,
		"data-stacked": J ? "" : void 0,
		"data-reveal-selection": N ? "" : void 0,
		"data-collection-table": "",
		"data-collection-rows": h ? "activatable" : Ze ? "static" : void 0,
		"data-collection-rows-reason": !h && Ze ? Ze : void 0,
		children: [
			y && /* @__PURE__ */ T(ae, {
				label: "Table controls",
				search: {
					value: pt,
					onChange: (e) => {
						mt(e), gt(0);
					},
					placeholder: b,
					"aria-label": "Search",
					"data-testid": "datatable-search"
				}
			}),
			/* @__PURE__ */ E(c, {
				"data-ui-table-rows": t,
				"data-ui-table-cards": j || J ? "" : void 0,
				...He ? { size: He } : {},
				"data-sticky-first-column": Q ? "" : void 0,
				"data-min-width-columns": Rt ? "" : void 0,
				className: e(!ze && "border border-border rounded-lg", !ze && !Q && "overflow-hidden", j && se, J && ke),
				...We ? { "aria-label": We } : {},
				...Ge ? { "aria-labelledby": Ge } : {},
				children: [/* @__PURE__ */ E(s, {
					className: e(j && ce, J && Ae),
					"data-header-case": qe,
					children: [Lt && /* @__PURE__ */ E("tr", {
						"data-column-groups": "",
						children: [
							I && /* @__PURE__ */ T(o, {
								"aria-hidden": "true",
								className: e("w-px", R && O)
							}),
							_e(Nt, n, Q).map((t, n) => t.group ? /* @__PURE__ */ T(o, {
								colSpan: t.span,
								scope: "colgroup",
								"data-column-group": t.key ?? void 0,
								className: e(R && O, Ve(t.group.align ?? "center"), !t.first && "border-l border-border", t.first && Q && e(he, j && ge), t.group.className),
								children: t.group.header
							}, `group-${t.key}-${n}`) : /* @__PURE__ */ T(o, {
								colSpan: t.span,
								"aria-hidden": "true",
								"data-column-group": "",
								className: e(t.first && Q && e(he, j && ge))
							}, `group-none-${n}`)),
							(Z || g) && /* @__PURE__ */ T(o, {
								"aria-hidden": "true",
								colSpan: +!!Z + +!!g
							})
						]
					}), /* @__PURE__ */ E("tr", { children: [
						I && /* @__PURE__ */ T(o, {
							className: e("w-px", R && O),
							"data-column-expand": "",
							children: /* @__PURE__ */ T("span", {
								className: "sr-only",
								children: "Expand"
							})
						}),
						z.map((t) => {
							let n = t.sortable && B === t.key;
							return /* @__PURE__ */ E(o, {
								sortable: t.sortable,
								sortDirection: n ? dt : null,
								style: Wt(t),
								...t.minWidth && !J ? { "data-min-width": t.minWidth } : {},
								numeric: t.numeric,
								className: e(R && O, Ve(t.align), t.className, Y.has(t.key) && Ee, Ft(t.key, !0), F && !Ft(t.key, !0) && "relative"),
								...It(t.key),
								onClick: t.sortable ? () => St(t.key) : void 0,
								"data-testid": t.sortable ? `datatable-header-${t.key}` : void 0,
								"data-column": P ? t.key : void 0,
								...Y.has(t.key) ? { "data-column-hidden": "" } : {},
								children: [t.header, F && !J && /* @__PURE__ */ T("span", {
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
						Z && /* @__PURE__ */ T(o, {
							className: e(R && O, "w-px whitespace-nowrap text-right"),
							"data-testid": "datatable-more-header",
							"data-column-more": "",
							"data-hidden-columns-control": Je,
							children: Ot ? /* @__PURE__ */ T(Fe, {
								columns: X.map((e) => ({
									key: e.key,
									label: Ce(e)
								})),
								onChoose: kt,
								onStack: H.length > q.hidden ? void 0 : () => bt(!0)
							}) : "More"
						}),
						g && /* @__PURE__ */ T(o, {
							className: e(R && O, "text-right"),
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
					className: e(j && le, J && je),
					"data-ui-table-striped": Ue ? "" : void 0,
					children: k ? Array.from({ length: A }).map((t, n) => /* @__PURE__ */ E(i, {
						"data-testid": "datatable-loading-row",
						className: Q ? "bg-surface" : void 0,
						children: [
							I && /* @__PURE__ */ T(r, { className: "w-px" }),
							z.map((t) => /* @__PURE__ */ T(r, {
								numeric: t.numeric,
								className: e(Ve(t.align), Y.has(t.key) && Ee, Ft(t.key)),
								children: /* @__PURE__ */ T("div", { className: "h-4 w-3/4 animate-pulse rounded bg-surface-hover" })
							}, t.key)),
							Z && /* @__PURE__ */ T(r, { "data-column-more": "" }),
							g && /* @__PURE__ */ T(r, {
								className: "text-right",
								children: /* @__PURE__ */ T("div", { className: "ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" })
							})
						]
					}, `skeleton-${n}`)) : K.length === 0 ? /* @__PURE__ */ T(i, { children: /* @__PURE__ */ T(r, {
						colSpan: z.length - X.length + +!!Z + +!!g + +!!I,
						className: "text-center text-text-secondary py-8",
						children: D
					}) }) : Et.map(({ row: t, rowIndex: n, stripe: a, parent: o, kids: s }) => {
						let c = st && ct(t), u = m(t), d = !!s && L.includes(u), ee = o ? Nt[0]?.key : void 0, _ = 0;
						return /* @__PURE__ */ E(i, {
							clickable: !!h,
							...I ? {
								"aria-level": o ? 2 : 1,
								"data-row-level": o ? 2 : 1
							} : {},
							...s ? { "aria-expanded": d } : {},
							...st ? { "aria-selected": c } : {},
							...c ? { "data-selected": "" } : {},
							...te?.(t) ? { "data-testid": te(t) } : {},
							className: e(j && ue, J && Me, c ? "bg-primary-bg hover:bg-primary-bg" : ne?.(t) || (Ue && a % 2 == 1 ? Q ? "bg-surface-inset" : "bg-row-stripe" : Q ? "bg-surface" : void 0), h && "focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"),
							tabIndex: h ? 0 : void 0,
							"aria-rowindex": h ? a + 2 : void 0,
							onClick: h ? (e) => {
								Le(e.target, e.currentTarget) || h(t);
							} : void 0,
							onKeyDown: h ? (e) => {
								e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), h(t));
							} : void 0,
							children: [
								I && /* @__PURE__ */ T(r, {
									className: "w-px",
									"data-column-expand": "",
									onClick: (e) => e.stopPropagation(),
									children: s && /* @__PURE__ */ T(l, {
										size: "sm",
										variant: "ghost",
										"aria-label": `${d ? "Hide" : "Show"} the rows under ${we(Nt[0], t, n) || u}`,
										"aria-expanded": d,
										icon: /* @__PURE__ */ T(f, { dir: d ? "down" : "right" }),
										onClick: () => ot(u),
										"data-testid": `datatable-expand-${u}`
									})
								}),
								z.map((i) => {
									if (_ > 0 && !Y.has(i.key)) return --_, null;
									let a = o ? nt?.[i.key] : void 0, s = a?.colSpan && a.colSpan > 1 && !Y.has(i.key) ? a.colSpan : void 0;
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
										className: e(Ve(i.align), Mt && pe, i.truncate && (i.wrap === "two-lines" ? ve : fe), d && be, j && de, i.className, J && Ne, Y.has(i.key) && At, i.hideInCards && j && "@max-[40rem]:hidden!", i.hideInCards && J && "hidden!", Ft(i.key)),
										...It(i.key),
										...jt ? { "data-label": i.cardLabel?.(t) || Ce(i) } : {},
										...i.truncate ? { "data-truncate": i.wrap === "two-lines" ? "two-lines" : "" } : {},
										...l ? { "data-full-text": l } : {},
										...d ? { "data-wrap": "prose" } : {},
										children: u && rt === "step" ? /* @__PURE__ */ T("span", {
											className: oe,
											"data-row-indent": "",
											children: f
										}) : f
									}, i.key);
								}),
								Z && /* @__PURE__ */ T(r, {
									"data-column-more": "",
									className: e("w-px whitespace-nowrap text-right", j && Oe),
									onClick: (e) => e.stopPropagation(),
									onKeyDown: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ T(Ie, {
										count: X.length,
										rowLabel: we(z.find((e) => !Y.has(e.key)), t, n) || m(t),
										testId: `datatable-more-${m(t)}`,
										variant: Ot ? "chevron" : "link",
										items: X.map((e) => ({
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
			w && w > 0 && U.length > w && /* @__PURE__ */ E("div", {
				className: "flex items-center justify-between text-xs text-text-secondary",
				"data-collection-pager": !0,
				children: [/* @__PURE__ */ E("span", {
					"data-testid": "datatable-page-summary",
					children: [
						"Page ",
						G + 1,
						" of ",
						wt,
						" · ",
						U.length,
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
							onClick: () => gt(Math.max(0, G - 1)),
							disabled: G === 0,
							"data-testid": "datatable-prev"
						})
					}), /* @__PURE__ */ T(p, {
						content: "Next page",
						children: /* @__PURE__ */ T(l, {
							size: "sm",
							"aria-label": "Next page",
							icon: /* @__PURE__ */ T(f, { dir: "right" }),
							onClick: () => gt(Math.min(wt - 1, G + 1)),
							disabled: G >= wt - 1,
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
