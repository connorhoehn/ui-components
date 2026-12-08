import { f as e, l as t } from "./Button-DwPf_9pb.js";
import { n } from "./Text-DyujO08i.js";
import { n as r } from "./safeHref-dF2rw8EK.js";
import { t as i } from "./IconButton-BmDqeC-b.js";
import { I as a, m as o } from "./Icons-DmqMEcux.js";
import { t as s } from "./Tooltip-BaCci7O5.js";
import { i as c, n as l, r as u } from "./Tabs-DPr4d6MR.js";
import { n as d } from "./Avatar-BWzSZ73h.js";
import { n as f } from "./NumberInput-BmErwgSn.js";
import { t as p } from "./Breadcrumbs-BALh6O9m.js";
import { useCallback as m, useEffect as h, useId as g, useLayoutEffect as _, useRef as v, useState as y } from "react";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
import { createPortal as C } from "react-dom";
//#region src/components/shared/HoverCard.tsx
var w = 300, T = 250, E = {
	sm: "w-64",
	md: "w-72",
	lg: "w-80",
	xl: "w-[32rem] max-w-[calc(100vw-16px)]"
};
function D({ label: t, content: n, children: r, width: i = "md", openOnFocus: a = !0, pinOnKey: o = !0, onOpenChange: s, className: c, "data-testid": l = "hover-card" }) {
	let [u, d] = y(!1), [f, p] = y(!1), w = u || f, T = v(null), D = v(null), O = v(null), k = g(), A = m(() => {
		O.current &&= (clearTimeout(O.current), null);
	}, []), j = m((e, t) => {
		A(), O.current = setTimeout(() => {
			O.current = null, d(e);
		}, t);
	}, [A]);
	h(() => A, [A]);
	let M = v(s);
	M.current = s;
	let N = v(!1);
	h(() => {
		N.current !== w && (N.current = w, M.current?.(w));
	}, [w]);
	let P = m(() => {
		A(), d(!1), p(!1);
	}, [A]);
	return h(() => {
		if (!w) return;
		let e = (e) => {
			e.key === "Escape" && P();
		}, t = (e) => {
			let t = e.target;
			t && (T.current?.contains(t) || D.current?.contains(t)) || P();
		};
		return document.addEventListener("keydown", e), document.addEventListener("mousedown", t), () => {
			document.removeEventListener("keydown", e), document.removeEventListener("mousedown", t);
		};
	}, [w, P]), _(() => {
		if (!w) return;
		let e = T.current, t = D.current;
		if (!e || !t) return;
		t.style.position = "fixed", t.style.zIndex = "9500", t.style.overflowY = "auto";
		let n = 0, r = () => {
			let n = document.documentElement.clientWidth || window.innerWidth, r = document.documentElement.clientHeight || window.innerHeight;
			t.style.maxWidth = `${Math.max(1, n - 16)}px`, t.style.maxHeight = `${Math.max(1, r - 16)}px`;
			let i = e.getBoundingClientRect(), a = i.bottom + 6, o = i.top - 6 - t.offsetHeight, s = r - 8 - t.offsetHeight, c = a >= 8 && a <= s ? "below" : o >= 8 && o <= s ? "above" : "bounded", l = c === "below" ? a : c === "above" ? o : Math.max(8, Math.min(a, s));
			t.style.top = `${l}px`, t.style.left = `${Math.max(8, Math.min(i.left, n - 8 - t.offsetWidth))}px`, t.dataset.viewportPlacement = c;
		}, i = () => {
			n ||= requestAnimationFrame(() => {
				n = 0, r();
			});
		};
		r();
		let a = new ResizeObserver(r);
		return a.observe(t), a.observe(e), window.addEventListener("resize", i), document.addEventListener("scroll", i, !0), () => {
			a.disconnect(), window.removeEventListener("resize", i), document.removeEventListener("scroll", i, !0), n && cancelAnimationFrame(n);
		};
	}, [w]), /* @__PURE__ */ S(b, { children: [r({
		ref: (e) => {
			T.current = e;
		},
		onMouseEnter: () => j(!0, 300),
		onMouseLeave: () => j(!1, 250),
		onFocus: () => {
			a && (A(), d(!0));
		},
		onBlur: () => {
			a && j(!1, 250);
		},
		onKeyDown: (e) => {
			if (e.key === "Escape" && w) {
				e.stopPropagation(), P();
				return;
			}
			o && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), A(), p((e) => !e));
		},
		onClick: () => {
			A(), d(!1), p((e) => !e);
		},
		"aria-expanded": w,
		"aria-controls": w ? k : void 0,
		"aria-describedby": w ? k : void 0
	}), w && typeof document < "u" && C(/* @__PURE__ */ x("div", {
		ref: D,
		id: k,
		role: "dialog",
		"aria-modal": "false",
		"data-ui-focus": "trigger",
		"aria-label": t,
		"data-testid": l,
		"data-pinned": f ? "true" : "false",
		onMouseEnter: A,
		onMouseLeave: () => {
			f || j(!1, 250);
		},
		className: e("rounded-lg border border-border bg-surface p-3 shadow-lg", E[i], c),
		children: n
	}), document.body)] });
}
//#endregion
//#region src/components/shared/headerDensity.tsx
var O = [
	"canvas",
	"graph",
	"conversation",
	"document"
];
function k(e) {
	return !!e && O.includes(e);
}
var A = "uic:header-density:";
function j(e, t) {
	return `${A}${e}:${k(t) ? "rich" : "plain"}`;
}
var M = u.header, N = 480;
function P({ contentKind: e, containerHeight: t, preference: n }) {
	let r = t != null && t > 0 ? t : null, i = k(e);
	return {
		density: n ?? (i || c(r, M) === "compact" ? "compact" : "comfortable"),
		collapsed: i && r != null && r < 480
	};
}
function F(e, t) {
	let n = [...e ?? []];
	if (!t) return n;
	let r = n[n.length - 1];
	return r && r.label.trim() === t.trim() ? n : [...n, { label: t }];
}
function I({ collapsed: t, onToggle: n, className: r, "data-testid": a = "header-collapse-toggle" }) {
	let c = t ? "Expand header" : "Collapse header";
	return /* @__PURE__ */ x(s, {
		content: c,
		"data-testid": `${a}-tooltip`,
		children: /* @__PURE__ */ x(i, {
			"aria-label": c,
			"aria-expanded": !t,
			variant: "ghost",
			size: "sm",
			icon: /* @__PURE__ */ x(o, {
				size: 14,
				dir: t ? "down" : "up"
			}),
			onClick: n,
			className: e("shrink-0 text-text-secondary", r),
			"data-testid": a,
			"data-collapsed": t ? "true" : "false"
		})
	});
}
function L({ breadcrumbs: t, title: n, badge: r, onExpand: i, actions: a, className: o, "data-testid": s = "header-trail-fold" }) {
	let c = F(t, n);
	return /* @__PURE__ */ S("div", {
		className: e("flex h-7 min-w-0 items-center gap-2", o),
		"data-testid": s,
		children: [
			c.length > 0 && /* @__PURE__ */ x(p, {
				items: c,
				separator: "›",
				maxItems: 5,
				className: "min-w-0 shrink overflow-hidden whitespace-nowrap [&>ol]:flex-nowrap",
				"data-testid": `${s}-crumbs`
			}),
			r && /* @__PURE__ */ x("div", {
				className: "flex shrink-0 items-center",
				children: r
			}),
			i && /* @__PURE__ */ x(I, {
				collapsed: !0,
				onToggle: i,
				"data-testid": `${s}-toggle`
			}),
			a && /* @__PURE__ */ x("div", {
				className: "ml-auto flex shrink-0 items-center gap-2",
				children: a
			})
		]
	});
}
function R({ title: e, description: t, width: r = "lg", "data-testid": o = "header-description" }) {
	return /* @__PURE__ */ x(D, {
		label: `About ${e}`,
		width: r,
		"data-testid": `${o}-card`,
		content: /* @__PURE__ */ S("div", {
			className: "flex flex-col gap-1",
			children: [/* @__PURE__ */ x(n, {
				as: "p",
				size: "sm",
				weight: "semibold",
				tone: "primary",
				wrap: !0,
				children: e
			}), /* @__PURE__ */ x("div", {
				className: "whitespace-pre-line text-xs text-text-secondary",
				"data-testid": `${o}-text`,
				children: t
			})]
		}),
		children: (t) => /* @__PURE__ */ x(i, {
			...t,
			"aria-label": `About ${e}`,
			variant: "ghost",
			size: "sm",
			icon: /* @__PURE__ */ x(a, { size: 14 }),
			className: "shrink-0 text-text-secondary",
			"data-testid": `${o}-trigger`
		})
	});
}
function z(e) {
	return (e ?? []).filter((e) => e.people.length > 0 || !!e.action);
}
function B({ groups: t, density: r, "data-testid": i = "header-people" }) {
	let a = z(t);
	return a.length === 0 ? null : r === "compact" ? /* @__PURE__ */ x("div", {
		className: "flex min-w-0 shrink-0 items-center gap-2",
		"data-testid": i,
		children: a.map((e, t) => /* @__PURE__ */ S("div", {
			role: "group",
			"aria-label": e.label,
			className: "flex items-center gap-1",
			"data-testid": `${i}-${e.label.toLowerCase()}`,
			children: [
				t > 0 && /* @__PURE__ */ x("span", {
					"aria-hidden": "true",
					className: "mr-1 h-4 w-px shrink-0 bg-border"
				}),
				e.people.map((t) => /* @__PURE__ */ x(s, {
					content: `${t.name} · ${e.label}`,
					"data-testid": `${i}-tip-${t.id}`,
					children: /* @__PURE__ */ x("span", {
						tabIndex: 0,
						role: "img",
						"aria-label": `${t.name}, ${e.label}`,
						className: "inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
						"data-testid": `${i}-person-${t.id}`,
						children: /* @__PURE__ */ x(d, {
							name: t.name,
							size: 24,
							...t.avatarUrl ? { src: t.avatarUrl } : {},
							...t.color ? { color: t.color } : {}
						})
					})
				}, t.id)),
				e.action
			]
		}, e.label))
	}) : /* @__PURE__ */ x("div", {
		className: "@container flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2",
		"data-testid": i,
		children: a.map((t) => /* @__PURE__ */ S("div", {
			role: "group",
			"aria-label": t.label,
			className: "flex min-w-0 items-center gap-3",
			"data-testid": `${i}-${t.label.toLowerCase()}`,
			children: [
				/* @__PURE__ */ x(n, {
					size: "sm",
					tone: "tertiary",
					className: "shrink-0",
					children: t.label
				}),
				t.people.map((r) => /* @__PURE__ */ S("span", {
					className: "flex min-w-0 items-center gap-2",
					"data-testid": `${i}-person-${r.id}`,
					children: [/* @__PURE__ */ x(d, {
						name: r.name,
						size: 32,
						className: "shrink-0",
						...r.avatarUrl ? { src: r.avatarUrl } : {},
						...r.color ? { color: r.color } : {}
					}), /* @__PURE__ */ x("span", {
						className: e("min-w-0", t.people.length > 1 && "hidden @min-[30rem]:block"),
						"data-testid": `${i}-name-${r.id}`,
						children: /* @__PURE__ */ x(n, {
							size: "sm",
							tone: "primary",
							truncate: !0,
							children: r.name
						})
					})]
				}, r.id)),
				t.action
			]
		}, t.label))
	});
}
//#endregion
//#region src/components/shared/PageHeader.tsx
function V({ title: n, as: i = "h1", titleOverflow: a = "truncate", description: c, actions: u, back: d, badge: m, size: h = "md", breadcrumbs: g, density: _, collapsed: v = !1, onToggleCollapsed: y, people: C, info: w, meta: T, tabs: E, tabsOverflowBelow: D, activeTab: O, onTabChange: k, onTitleChange: A, titleEditable: j = !0, titleEditLabel: M = "Title", className: N, "data-testid": P = "page-header" }) {
	let F = t(_), V = (t) => /* @__PURE__ */ x(f, {
		value: n,
		onCommit: A,
		label: M,
		required: !0,
		bare: !0,
		className: e("text-[length:inherit] leading-[inherit]", t && "whitespace-normal break-words text-clip overflow-visible"),
		"data-testid": `${P}-title-edit`
	}), H = !!A && j, U = H ? V(a === "wrap") : n, W = H ? V(!0) : n, G = z(C), K = !!g && g.length > 0, q = E && E.length > 0 ? /* @__PURE__ */ x(l, {
		items: E.map((e) => ({
			id: e.id,
			label: e.label,
			...e.count == null ? {} : { badge: e.count },
			...e.disabled ? { disabled: !0 } : {},
			testId: `${P}-tab-${e.id}`
		})),
		value: O && E.some((e) => e.id === O) ? O : E[0].id,
		onValueChange: (e) => k?.(e),
		variant: "underline",
		size: "md",
		badgeStyle: "plain",
		indicator: "bar",
		indicatorWeight: 3,
		"aria-label": `${n} views`,
		className: e("gap-0", v || F === "compact" ? "mt-0" : "mt-3"),
		...D ? { overflowBelow: D } : {},
		"data-testid": `${P}-tabs`
	}) : null, J = K ? /* @__PURE__ */ x(p, {
		items: g,
		separator: "›",
		maxItems: 5,
		className: "min-w-0",
		"data-testid": `${P}-crumbs`
	}) : null, Y = y ? /* @__PURE__ */ x(I, {
		collapsed: v,
		onToggle: y,
		"data-testid": `${P}-collapse-toggle`
	}) : null, X = d ? /* @__PURE__ */ x(s, {
		content: d.label,
		children: /* @__PURE__ */ x("a", {
			href: r(d.to) ?? void 0,
			onClick: d.onClick,
			"aria-label": d.label,
			className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary",
			children: /* @__PURE__ */ x(o, {
				dir: "left",
				size: 16
			})
		})
	}) : null;
	return v ? /* @__PURE__ */ S("div", {
		className: e("flex min-w-0 flex-col gap-1", K && "pt-2", N),
		"data-testid": P,
		"data-page-header": "",
		"data-density": F,
		"data-collapsed": "true",
		children: [/* @__PURE__ */ S("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [X, /* @__PURE__ */ x("div", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ x(L, {
					breadcrumbs: g,
					title: n,
					badge: m,
					actions: u,
					"data-testid": `${P}-fold`,
					...y ? { onExpand: y } : {}
				})
			})]
		}), q]
	}) : F === "compact" ? /* @__PURE__ */ S("div", {
		className: e("flex min-w-0 flex-col gap-1", K && "pt-2", N),
		"data-testid": P,
		"data-page-header": "",
		"data-density": "compact",
		"data-collapsed": "false",
		children: [
			J,
			/* @__PURE__ */ S("div", {
				className: "flex min-h-7 min-w-0 flex-wrap items-center gap-x-3 gap-y-1",
				"data-testid": `${P}-row`,
				"data-page-header-row": "",
				children: [
					X,
					/* @__PURE__ */ S("div", {
						className: "flex min-w-0 flex-1 basis-48 items-center gap-2",
						"data-page-header-title-cell": "",
						children: [
							/* @__PURE__ */ x(i, {
								className: e("m-0 min-w-0 font-semibold text-[var(--color-text-primary)]", a === "wrap" ? "whitespace-normal break-words" : "truncate", h === "sm" ? "text-sm leading-5" : "text-xl leading-7"),
								title: n,
								"data-title-size": h,
								"data-page-header-title": "",
								children: U
							}),
							m,
							w ?? (c || T ? /* @__PURE__ */ x(R, {
								title: n,
								width: T ? "xl" : "lg",
								description: /* @__PURE__ */ S(b, { children: [c, T && /* @__PURE__ */ x("div", {
									className: "mt-2 whitespace-normal",
									children: T
								})] }),
								"data-testid": `${P}-description`
							}) : null),
							G.length > 0 && /* @__PURE__ */ x("div", {
								className: "flex min-w-0 shrink-[8] overflow-hidden",
								children: /* @__PURE__ */ x(B, {
									groups: G,
									density: "compact",
									"data-testid": `${P}-people`
								})
							}),
							Y
						]
					}),
					u && /* @__PURE__ */ x("div", {
						className: "flex max-w-full flex-shrink-0 flex-wrap items-center gap-2",
						"data-page-header-actions": "",
						children: u
					})
				]
			}),
			q
		]
	}) : /* @__PURE__ */ S("div", {
		className: e("flex flex-col gap-1.5", K && "pt-3", N),
		"data-testid": P,
		"data-page-header": "",
		"data-density": "comfortable",
		"data-collapsed": "false",
		children: [
			J && /* @__PURE__ */ x("div", {
				className: "mb-2.5",
				children: J
			}),
			d && /* @__PURE__ */ S("a", {
				href: r(d.to) ?? void 0,
				onClick: d.onClick,
				className: "inline-flex items-center gap-1 text-xs text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] mb-1 w-fit",
				children: [/* @__PURE__ */ x("svg", {
					width: "12",
					height: "12",
					viewBox: "0 0 12 12",
					fill: "none",
					"aria-hidden": "true",
					children: /* @__PURE__ */ x("path", {
						d: "M7 2L3 6l4 4",
						stroke: "currentColor",
						strokeWidth: "1.5",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				}), d.label]
			}),
			/* @__PURE__ */ S("div", {
				className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2",
				children: [/* @__PURE__ */ S("div", {
					className: "min-w-0 flex flex-wrap items-center gap-x-2.5 gap-y-2",
					children: [
						/* @__PURE__ */ x(i, {
							className: e("font-semibold text-[var(--color-text-primary)] leading-tight", h === "lg" ? "text-[28px] font-bold tracking-[-0.01em]" : h === "sm" ? "text-sm" : "text-xl"),
							children: W
						}),
						m,
						w,
						Y
					]
				}), u && /* @__PURE__ */ x("div", {
					className: "flex max-w-full min-w-0 flex-shrink-0 flex-wrap items-center gap-2",
					children: u
				})]
			}),
			c && /* @__PURE__ */ x("p", {
				className: "text-sm text-[var(--color-text-secondary)]",
				children: c
			}),
			G.length > 0 && /* @__PURE__ */ x("div", {
				className: "mt-1",
				children: /* @__PURE__ */ x(B, {
					groups: G,
					density: "comfortable",
					"data-testid": `${P}-people`
				})
			}),
			T && /* @__PURE__ */ x("div", {
				className: "mt-2 min-w-0",
				"data-testid": `${P}-meta`,
				children: T
			}),
			q
		]
	});
}
//#endregion
export { D as _, I as a, L as c, P as d, j as f, w as g, T as h, A as i, O as l, z as m, N as n, R as o, k as p, M as r, B as s, V as t, F as u };
