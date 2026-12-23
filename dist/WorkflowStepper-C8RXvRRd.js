import { c as e, d as t, f as n, n as r } from "./Button-CNs6s-fA.js";
import { t as i } from "./Chip-CFzNSo6n.js";
import { t as a } from "./ProgressBar-DTk3vzdo.js";
import { n as o, t as s } from "./Stack-BH1bSV8v.js";
import { n as c } from "./Text-CNzUNZwm.js";
import { t as l } from "./Card-BIPp59Bx.js";
import { t as u } from "./Tooltip-Bx4hHU7Y.js";
import { t as d } from "./KeyValue-DwmP3Ejt.js";
import { useEffect as f, useId as p, useRef as m, useState as h } from "react";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
//#region src/components/shared/ConfirmButton.tsx
function v({ label: e, question: t, confirmLabel: i = "Confirm", cancelLabel: a = "Cancel", tone: o = "default", variant: s, size: c = "sm", disabled: l = !1, busy: u = !1, onConfirm: d, actionKind: p, className: v, "data-testid": y = "confirm-button" }) {
	let [b, x] = h("idle"), [S, C] = h(!1), w = m(null), T = m(null), E = m(null), D = m(!0);
	f(() => (D.current = !0, () => {
		D.current = !1;
	}), []), f(() => {
		let e = E.current === "confirm" ? T.current : E.current === "trigger" ? w.current : null;
		E.current = null, e?.focus();
	});
	let O = u || S, k = O ? "busy" : b, A = (e) => {
		E.current = e ? "trigger" : null, x("idle");
	};
	return b === "asking" && !O && !l ? /* @__PURE__ */ _("span", {
		role: "group",
		"aria-label": t,
		"data-ui-confirm-button": "",
		"data-confirm-state": "asking",
		"data-action-kind": p,
		"data-testid": y,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), A(!0));
		},
		onBlur: (e) => {
			let t = e.relatedTarget;
			t && !e.currentTarget.contains(t) && A(!1);
		},
		className: n("inline-flex max-w-full items-center gap-1.5", v),
		children: [
			/* @__PURE__ */ g("span", {
				"data-ui-part": "",
				"aria-hidden": "true",
				className: n("truncate text-text-secondary", c === "sm" ? "text-xs" : "text-sm"),
				children: t
			}),
			/* @__PURE__ */ g(r, {
				ref: T,
				size: c,
				variant: o === "destructive" ? "danger-solid" : "primary",
				onClick: () => {
					E.current = "trigger", x("idle");
					let e = d();
					e && typeof e.then == "function" && (C(!0), e.then(() => {
						D.current && C(!1);
					}, () => {
						D.current && C(!1);
					}));
				},
				"data-testid": `${y}-confirm`,
				children: i
			}),
			/* @__PURE__ */ g(r, {
				size: c,
				variant: "ghost",
				onClick: () => A(!0),
				"data-testid": `${y}-cancel`,
				children: a
			})
		]
	}) : /* @__PURE__ */ g(r, {
		ref: w,
		size: c,
		variant: s ?? (o === "destructive" ? "danger" : "secondary"),
		disabled: l || O,
		"aria-busy": O || void 0,
		"data-ui-confirm-button": "",
		"data-confirm-state": k,
		"data-action-kind": p,
		"data-testid": y,
		className: v,
		onClick: () => {
			E.current = "confirm", x("asking");
		},
		children: e
	});
}
//#endregion
//#region src/components/shared/RunProgressPanel.tsx
function y(e) {
	if (e == null || !Number.isFinite(e) || e < 0) return "—";
	let t = Math.round(e / 1e3);
	if (t < 60) return `${t}s`;
	let n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return n > 0 ? `${n}h ${String(r).padStart(2, "0")}m` : `${r}m ${i}s`;
}
var b = (e) => {
	if (e == null) return;
	let t = typeof e == "number" ? e : Date.parse(e);
	return Number.isFinite(t) ? t : void 0;
}, x = {
	queued: "Queued",
	running: "Running",
	done: "Done",
	failed: "Failed",
	cancelled: "Cancelled"
};
function S({ title: e, description: t, state: m = "running", progress: S, elapsedMs: C, startedAt: w, remainingMs: T, onRefresh: E, refreshLabel: D = "Refresh status", onCancel: O, cancelLabel: k = "Cancel job", cancelQuestion: A = "Cancel this job?", nonBlocking: j = !0, nonBlockingHint: M = "You can keep working while this runs.", facts: N = [], framed: P = !0, now: F = Date.now, className: I, "data-testid": L = "run-progress-panel" }) {
	let R = p(), z = m === "running" || m === "queued", B = b(w), [V, H] = h(() => F());
	f(() => {
		if (!z || C != null || B == null) return;
		H(F());
		let e = setInterval(() => H(F()), 1e3);
		return () => clearInterval(e);
	}, [
		z,
		C,
		B,
		F
	]);
	let U = C ?? (B == null ? void 0 : Math.max(0, V - B)), W = [
		...U == null ? [] : [{
			label: "Elapsed",
			value: y(U)
		}],
		...z && T != null ? [{
			label: "Est. remaining",
			value: `~${y(T)}`
		}] : [],
		...N
	], G = S == null ? void 0 : Math.max(0, Math.min(100, S)), K = /* @__PURE__ */ _(o, {
		gap: "md",
		children: [
			/* @__PURE__ */ _(s, {
				gap: "sm",
				align: "center",
				justify: "between",
				wrap: !0,
				children: [/* @__PURE__ */ g(c, {
					as: "span",
					size: "sm",
					weight: "semibold",
					tone: "primary",
					children: /* @__PURE__ */ g("span", {
						id: R,
						"data-ui-part": "",
						children: e
					})
				}), /* @__PURE__ */ _(s, {
					gap: "xs",
					align: "center",
					children: [!z && /* @__PURE__ */ g(i, {
						size: "sm",
						tone: m === "done" ? "success" : m === "failed" ? "danger" : "neutral",
						children: x[m]
					}), j && z && /* @__PURE__ */ g(u, {
						content: M,
						children: /* @__PURE__ */ g(i, {
							size: "sm",
							tone: "info",
							title: M,
							"data-testid": `${L}-non-blocking`,
							children: "Non-blocking"
						})
					})]
				})]
			}),
			t != null && /* @__PURE__ */ g(c, {
				as: "p",
				size: "sm",
				tone: "secondary",
				wrap: !0,
				children: t
			}),
			W.length > 0 && /* @__PURE__ */ g(d, {
				items: W,
				layout: "grid",
				"data-testid": `${L}-facts`
			}),
			G != null && /* @__PURE__ */ g(a, {
				value: G,
				size: "md",
				completeTone: "success",
				label: m === "queued" ? "Waiting to start" : "Progress",
				showRatio: !1,
				"aria-label": `${typeof e == "string" ? e : "Job"}: ${Math.round(G)}%`,
				"data-testid": `${L}-bar`
			}),
			(E || O && z) && /* @__PURE__ */ _(s, {
				gap: "sm",
				align: "center",
				wrap: !0,
				children: [E && /* @__PURE__ */ g(r, {
					variant: "secondary",
					size: "sm",
					onClick: E,
					"data-testid": `${L}-refresh`,
					children: D
				}), O && z && /* @__PURE__ */ g(v, {
					label: k,
					question: A,
					confirmLabel: k,
					cancelLabel: "Keep running",
					tone: "destructive",
					actionKind: "cancel",
					onConfirm: O,
					"data-testid": `${L}-cancel`
				})]
			})
		]
	});
	return /* @__PURE__ */ g("section", {
		"aria-labelledby": R,
		"aria-busy": z || void 0,
		"data-run-progress": "",
		"data-run-state": m,
		"data-testid": L,
		className: n("min-w-0", I),
		children: P ? /* @__PURE__ */ g(l, {
			padding: "md",
			children: K
		}) : K
	});
}
//#endregion
//#region src/components/shared/WorkflowStepper.tsx
function C(e) {
	return e.outcome ?? (e.done ? "done" : e.active ? "current" : "upcoming");
}
var w = {
	sm: "h-5 w-5",
	md: "h-6 w-6",
	compact: "h-4 w-4"
}, T = {
	sm: "text-xs font-medium leading-4",
	md: "text-xs font-medium leading-4",
	compact: "text-xs font-semibold leading-4"
};
function E({ compact: e }) {
	return /* @__PURE__ */ g("svg", {
		viewBox: "0 0 16 16",
		fill: "none",
		className: e ? "h-2.5 w-2.5" : "h-3 w-3",
		"aria-hidden": "true",
		children: /* @__PURE__ */ g("path", {
			d: "M3.5 8.5l3 3 6-6.5",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function D({ step: e, size: t, tone: r }) {
	let i = r === "primary", a = t === "compact", o = e.hint != null && e.hint !== "", s = /* @__PURE__ */ g("div", {
		"data-workflow-marker": e.outcome ?? (e.done ? "done" : e.active ? "active" : "todo"),
		"data-workflow-step-state": C(e),
		...o ? {
			role: "img",
			"aria-label": e.hint,
			tabIndex: 0
		} : {},
		className: n("flex flex-shrink-0 items-center justify-center rounded-full transition-colors", w[t], o && "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", e.outcome === "failed" ? "border-2 border-danger bg-danger-bg text-danger" : e.outcome === "cancelled" ? "border-2 border-border bg-surface-inset text-text-secondary" : e.done ? "bg-success text-white" : e.active ? n(a ? "border-[1.5px]" : "border-2", i ? "border-primary bg-primary-bg" : "border-info bg-info-bg") : "border border-border bg-surface-inset"),
		children: e.outcome ? /* @__PURE__ */ g("span", { className: n("rounded-full", e.outcome === "failed" ? "bg-danger" : "bg-text-secondary", a ? "h-1.5 w-1.5" : "h-2 w-2") }) : e.done ? /* @__PURE__ */ g(E, { compact: a }) : e.active ? /* @__PURE__ */ g("span", { className: n("rounded-full", i ? "bg-primary" : "bg-info", a ? "h-1.5 w-1.5" : "h-2 w-2") }) : null
	});
	return o ? /* @__PURE__ */ g(u, {
		content: e.hint,
		triggerClassName: "contents",
		"data-testid": "workflow-step-hint",
		children: s
	}) : s;
}
function O(e, t) {
	return e.done ? t?.done ? "full" : "partial" : "none";
}
function k({ steps: e, size: t, tone: r, className: i, ariaLabel: a, testId: o }) {
	return /* @__PURE__ */ g("ol", {
		className: n("m-0 flex min-w-0 list-none flex-col p-0", i),
		"data-orientation": "vertical",
		"data-testid": o,
		"data-current-tone": r === "primary" ? r : void 0,
		...t === "compact" ? { "data-density": "compact" } : {},
		...a ? { "aria-label": a } : {},
		children: e.map((i, a) => {
			let o = a === e.length - 1, s = O(i, e[a + 1]), c = i.outcome ?? (i.done ? "done" : i.active ? "active" : "pending");
			return /* @__PURE__ */ _("li", {
				"aria-current": i.active ? "step" : void 0,
				"data-state": c,
				className: "flex min-w-0 gap-3",
				children: [/* @__PURE__ */ _("div", {
					className: "flex flex-shrink-0 flex-col items-center",
					children: [/* @__PURE__ */ g(D, {
						step: i,
						size: t,
						tone: r
					}), !o && /* @__PURE__ */ g("div", {
						"aria-hidden": "true",
						"data-workflow-connector": s,
						className: n("my-1 min-h-4 w-0.5 flex-1 rounded-full transition-colors", s === "full" ? "bg-success" : s === "partial" ? "bg-gradient-to-b from-success to-success/30" : "bg-border")
					})]
				}), /* @__PURE__ */ _("div", {
					className: n("flex min-w-0 flex-1 flex-col gap-1", !o && "pb-4"),
					children: [
						/* @__PURE__ */ g("span", {
							className: n("text-sm font-medium leading-6", i.active ? "text-text-primary" : i.done ? "text-text-secondary" : "text-text-tertiary"),
							children: i.label
						}),
						i.description != null && /* @__PURE__ */ g("div", {
							"data-ui-text": "workflow-step-description",
							className: "min-w-0 break-words text-xs leading-5 text-text-secondary",
							children: i.description
						}),
						i.active && i.action != null && /* @__PURE__ */ g("div", {
							"data-workflow-action": "",
							className: "mt-1 flex min-w-0 flex-wrap items-center gap-2",
							children: i.action
						})
					]
				})]
			}, i.step);
		})
	});
}
function A({ steps: r, size: i, wrap: a = !1, orientation: o = "horizontal", currentTone: s = "info", className: c, "aria-label": l, "data-testid": u = "workflow-stepper" }) {
	let d = e();
	i === "sm" && t("WorkflowStepper", "sm");
	let f = i ?? (d === "compact" ? "compact" : "md"), p = f === "compact", m = p && r.every((e) => !e.label);
	if (o === "vertical") return /* @__PURE__ */ g(k, {
		steps: r,
		size: f,
		tone: s,
		className: c,
		ariaLabel: l,
		testId: u
	});
	let h = r.some((e) => e.description != null);
	return /* @__PURE__ */ g("ol", {
		className: n(h || p ? "m-0 inline-flex w-fit max-w-full list-none p-0" : "flex", a ? "flex-wrap gap-y-2" : "overflow-x-auto", h ? "items-start" : "items-center", c),
		...a ? { "data-wrap": "" } : {},
		"data-orientation": "horizontal",
		"data-testid": u,
		"data-current-tone": s === "primary" ? s : void 0,
		...p ? { "data-density": "compact" } : {},
		...l ? { "aria-label": l } : {},
		children: r.map((e, t) => {
			let i = t === r.length - 1, a = r[t + 1], o = e.done ? a?.done ? "bg-success" : "bg-gradient-to-r from-success to-success/30" : "bg-border", c = e.outcome ?? (e.done ? "done" : e.active ? "active" : "pending"), l = /* @__PURE__ */ g(D, {
				step: e,
				size: f,
				tone: s
			}), u = /* @__PURE__ */ g("span", {
				className: n(h ? "block text-xs font-semibold leading-4" : T[f], e.active ? "text-text-primary" : e.done ? "text-text-secondary" : "text-text-tertiary"),
				children: e.label
			});
			return h ? /* @__PURE__ */ _("li", {
				"aria-current": e.active ? "step" : void 0,
				"data-state": c,
				className: n("shrink-0", p ? "w-32" : "w-40"),
				children: [/* @__PURE__ */ _("div", {
					className: "flex items-center",
					children: [l, !i && /* @__PURE__ */ g("div", {
						"aria-hidden": "true",
						"data-workflow-connector": "",
						className: n("h-0.5 flex-1", o)
					})]
				}), /* @__PURE__ */ _("div", {
					className: "mt-2 pr-3 space-y-1",
					children: [u, e.description != null && /* @__PURE__ */ g("div", {
						"data-ui-text": "workflow-step-description",
						className: "text-xs text-text-secondary leading-5 break-words",
						children: e.description
					})]
				})]
			}, e.step) : /* @__PURE__ */ _("li", {
				"aria-current": e.active ? "step" : void 0,
				"data-state": c,
				className: p ? "flex items-center" : "flex flex-1 items-center last:flex-none",
				children: [/* @__PURE__ */ _("div", {
					className: "flex items-center gap-1 whitespace-nowrap",
					"data-workflow-step-head": "",
					children: [l, e.label ? u : null]
				}), !i && /* @__PURE__ */ g("div", {
					"aria-hidden": "true",
					className: n(p ? m ? "mx-1 h-0.5 w-2.5" : "mx-2 h-0.5 w-3" : "mx-2 h-1 flex-1", "rounded-full transition-colors", o)
				})]
			}, e.step);
		})
	});
}
//#endregion
export { v as i, S as n, y as r, A as t };
