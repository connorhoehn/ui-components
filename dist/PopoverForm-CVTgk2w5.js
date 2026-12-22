import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./InlinePopover-DdtJXDV7.js";
import { useEffect as r, useRef as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/shared/PopoverForm.tsx
var s = {
	sm: "w-[264px]",
	md: "w-[320px]",
	lg: "w-[380px]"
};
function c({ open: c, anchor: l, placement: u = "bottom-start", title: d, subtitle: f, icon: p, submitLabel: m, submitSlot: h, submitTestId: g, submitDisabled: _ = !1, busy: v = !1, error: y = null, onSubmit: b, onClose: x, width: S = "md", variant: C = "popover", children: w, "data-testid": T = "popover-form" }) {
	let E = i(null), D = i(null);
	if (r(() => {
		if (!c) return;
		let e = window.setTimeout(() => {
			D.current?.querySelector("input, textarea, select")?.focus();
		}, 0);
		return () => window.clearTimeout(e);
	}, [c]), !c) return null;
	let O = /* @__PURE__ */ o("form", {
		className: e("flex flex-col", C === "section" ? "w-full" : s[S]),
		"data-testid": T,
		onSubmit: (e) => {
			e.preventDefault(), !_ && !v && b();
		},
		children: [
			/* @__PURE__ */ o("div", {
				className: "flex items-center gap-2 border-b border-border px-3 py-2.5",
				children: [p && /* @__PURE__ */ a("span", {
					className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary-bg text-primary-fg",
					"aria-hidden": "true",
					children: p
				}), /* @__PURE__ */ o("span", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ a("span", {
						className: "truncate text-[13px] font-semibold leading-tight text-text-primary",
						"data-testid": `${T}-title`,
						children: d
					}), f && /* @__PURE__ */ a("span", {
						className: "truncate text-[11px] leading-tight text-text-tertiary",
						children: f
					})]
				})]
			}),
			/* @__PURE__ */ a("div", {
				ref: D,
				className: "flex flex-col gap-2.5 px-3 py-2.5",
				children: w
			}),
			/* @__PURE__ */ a("div", {
				className: e("min-h-[1.125rem] px-3", y && "pb-1"),
				"aria-live": "polite",
				children: y && /* @__PURE__ */ a("span", {
					className: "text-[11px] leading-tight text-danger-fg",
					role: "alert",
					"data-testid": `${T}-error`,
					children: y
				})
			}),
			/* @__PURE__ */ o("div", {
				className: "flex items-center justify-end gap-1.5 border-t border-border px-3 py-2",
				children: [/* @__PURE__ */ a(t, {
					type: "button",
					variant: "ghost",
					size: "sm",
					onClick: x,
					disabled: v,
					"data-testid": `${T}-cancel`,
					children: "Cancel"
				}), h === !1 ? null : h ?? /* @__PURE__ */ a(t, {
					type: "submit",
					variant: "primary",
					size: "sm",
					disabled: _ || v,
					"data-testid": g ?? `${T}-submit`,
					children: v ? "Working…" : m
				})]
			})
		]
	});
	return C === "section" ? /* @__PURE__ */ a("section", {
		"aria-label": d,
		className: "w-full rounded-lg border border-border bg-surface",
		onKeyDown: (e) => {
			e.key === "Escape" && !v && (e.stopPropagation(), x());
		},
		"data-testid": `${T}-section`,
		"data-variant": "section",
		children: O
	}) : l ? /* @__PURE__ */ a(n, {
		trigger: l ?? E,
		open: c,
		onClose: x,
		placement: u,
		offset: 6,
		className: "p-0",
		"aria-label": d,
		"data-testid": `${T}-popover`,
		children: O
	}) : /* @__PURE__ */ a("div", {
		className: "fixed inset-0 z-50 flex items-start justify-center bg-black/20 pt-24",
		onMouseDown: x,
		"data-testid": `${T}-backdrop`,
		children: /* @__PURE__ */ a("div", {
			className: "rounded-lg border border-border bg-surface shadow-lg",
			onMouseDown: (e) => e.stopPropagation(),
			children: O
		})
	});
}
function l({ label: e, hint: t, children: n, "data-testid": r }) {
	return /* @__PURE__ */ o("label", {
		className: "flex flex-col gap-1",
		"data-testid": r,
		children: [
			/* @__PURE__ */ a("span", {
				className: "text-[11px] font-medium leading-none text-text-secondary",
				children: e
			}),
			n,
			t && /* @__PURE__ */ a("span", {
				className: "text-[11px] leading-tight text-text-tertiary",
				children: t
			})
		]
	});
}
//#endregion
export { c as n, l as t };
