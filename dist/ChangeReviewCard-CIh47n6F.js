import { f as e, n as t } from "./Button-DwPf_9pb.js";
import { t as n } from "./Chip-DVGdTxaN.js";
import { t as r } from "./Input-BQkB3poA.js";
import { n as i } from "./Avatar-BWzSZ73h.js";
import { o as a, s as o, t as s } from "./VerdictChip-BgZahejN.js";
import { Children as c, useState as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/change-review/ChangeReviewList.tsx
function p({ documentTitle: r, changeCount: i, documentMeta: a, headerActions: o, pageSize: s = 3, emptyState: p, notices: m, footer: h, children: g, className: _, "data-testid": v = "change-review-list" }) {
	let y = c.toArray(g).filter(Boolean), b = i ?? y.length, [x, S] = l(s), C = y.slice(0, x), w = y.length - C.length;
	return /* @__PURE__ */ f("div", {
		"data-testid": v,
		className: e("flex min-w-0 flex-col gap-3", _),
		children: [
			/* @__PURE__ */ f("div", {
				className: "flex flex-wrap items-start justify-between gap-2",
				children: [/* @__PURE__ */ f("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ d("h2", {
						className: "m-0 text-lg font-bold leading-tight text-text-primary",
						"data-testid": `${v}-title`,
						children: r
					}), (b > 0 || a) && /* @__PURE__ */ f("div", {
						className: "mt-0.5 flex flex-wrap items-center gap-1.5",
						children: [
							b > 0 && /* @__PURE__ */ d("span", {
								className: "text-[13px] text-text-secondary",
								"data-testid": `${v}-count`,
								"data-collection-summary": !0,
								children: `${b} change${b === 1 ? "" : "s"} to review`
							}),
							b > 0 && a && /* @__PURE__ */ d("span", {
								"aria-hidden": !0,
								className: "text-text-tertiary",
								children: "·"
							}),
							a && /* @__PURE__ */ d("span", {
								className: "text-[12px] text-text-tertiary",
								children: a
							})
						]
					})]
				}), o]
			}),
			m,
			y.length === 0 ? p : /* @__PURE__ */ f(u, { children: [/* @__PURE__ */ d("div", {
				className: "flex flex-col gap-2",
				"data-testid": `${v}-queue`,
				children: C
			}), w > 0 && /* @__PURE__ */ f("div", {
				className: "flex items-center gap-2",
				"data-collection-pager": !0,
				children: [/* @__PURE__ */ f(t, {
					size: "sm",
					variant: "secondary",
					onClick: () => S((e) => e + s),
					"data-testid": `${v}-more`,
					children: [
						"Show ",
						Math.min(w, s),
						" more"
					]
				}), /* @__PURE__ */ f(n, {
					tone: "neutral",
					size: "xs",
					mono: !0,
					"data-testid": `${v}-remaining`,
					children: [w, " left"]
				})]
			})] }),
			h
		]
	});
}
//#endregion
//#region src/components/change-review/ChangeReviewCard.tsx
function m({ category: c, author: p, path: m = [], locationHint: h, pairs: g, beforeLabel: _, afterLabel: v, utterance: y, rationale: b, verdict: x, verdictStatus: S = "idle", verdictError: C, revision: w, status: T = "pending", draftError: E, badges: D, onAccept: O, acceptLabel: k = "Apply change", confirmAccept: A, onReject: j, rejectReasonRequired: M = !1, rejectReasonLabel: N, onRereview: P, actions: F, className: I, "data-testid": L = "change-review-card" }) {
	let [R, z] = l(!1), [B, V] = l(null), [H, U] = l(!1), [W, G] = l(""), [K, q] = l(!1), J = (e) => {
		q(e), A?.onOpenChange?.(e);
	}, Y = T === "applied", X = T === "withdrawn", Z = T === "rejected" || X, Q = Y || Z;
	async function $() {
		if (O) {
			z(!0), V(null);
			try {
				let e = await O();
				K && e?.ok && J(!1), V(e);
			} catch (e) {
				V({
					ok: !1,
					message: e instanceof Error ? e.message : String(e)
				});
			} finally {
				z(!1);
			}
		}
	}
	return /* @__PURE__ */ f("div", {
		"data-testid": L,
		"data-status": T,
		"data-category": c,
		className: e("flex flex-col gap-2.5 rounded-lg border bg-surface p-4", Y ? "border-success-border" : "border-border", Z && "opacity-60", I),
		children: [
			/* @__PURE__ */ f("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ d("span", {
						className: "text-sm font-semibold leading-tight text-text-primary",
						"data-testid": `${L}-category`,
						children: c
					}),
					/* @__PURE__ */ d("span", {
						className: "flex min-w-0 items-center gap-1.5",
						"data-testid": `${L}-author`,
						children: p ? /* @__PURE__ */ f(u, { children: [
							/* @__PURE__ */ d(i, {
								name: p.name,
								size: 18,
								...p.avatarUrl ? { src: p.avatarUrl } : {}
							}),
							/* @__PURE__ */ d("span", {
								className: "truncate text-xs text-text-secondary",
								children: p.name
							}),
							p.kind === "agent" && /* @__PURE__ */ d(n, {
								tone: "info",
								size: "xs",
								uppercase: !0,
								"data-testid": `${L}-agent`,
								children: "AI"
							})
						] }) : /* @__PURE__ */ d("span", {
							className: "text-xs italic text-text-tertiary",
							children: "Unattributed"
						})
					}),
					/* @__PURE__ */ d("span", { className: "flex-1" }),
					D,
					Y && /* @__PURE__ */ d(n, {
						tone: "success",
						size: "sm",
						"data-testid": `${L}-applied`,
						children: "Applied"
					}),
					Z && /* @__PURE__ */ d(n, {
						tone: "neutral",
						size: "sm",
						"data-testid": `${L}-${X ? "withdrawn" : "rejected"}`,
						children: X ? "Withdrawn" : "Rejected"
					})
				]
			}),
			y && /* @__PURE__ */ f("blockquote", {
				className: "m-0 border-l-2 border-border pl-2 text-sm italic text-text-primary",
				children: [
					"“",
					y,
					"”"
				]
			}),
			/* @__PURE__ */ d(a, {
				path: m,
				...h ? { hint: h } : {},
				"data-testid": `${L}-location`
			}),
			E ? /* @__PURE__ */ d("div", {
				className: "rounded border border-warning-border bg-warning-bg px-2 py-1.5 text-xs text-warning-fg",
				"data-testid": `${L}-draft-error`,
				children: E
			}) : /* @__PURE__ */ d(o, {
				pairs: g,
				..._ ? { beforeLabel: _ } : {},
				...v ? { afterLabel: v } : {},
				"data-testid": `${L}-diff`
			}),
			b && /* @__PURE__ */ d("p", {
				className: "m-0 text-xs text-text-secondary",
				"data-testid": `${L}-rationale`,
				children: b
			}),
			/* @__PURE__ */ d(s, {
				verdict: x,
				status: S,
				error: C,
				revision: w,
				"data-testid": `${L}-verdict`
			}),
			B && !B.ok && /* @__PURE__ */ f("div", {
				className: "flex flex-col gap-1 rounded border border-danger-border bg-danger-bg px-2 py-1.5 text-xs text-danger-fg",
				"data-testid": `${L}-apply-error`,
				children: [
					/* @__PURE__ */ d("span", {
						className: "font-semibold",
						children: "This was not applied."
					}),
					/* @__PURE__ */ d("span", { children: B.message ?? "The document refused the change." }),
					B.stale && /* @__PURE__ */ f("span", { children: [
						"Drafted against ",
						JSON.stringify(B.stale.expected ?? ""),
						"; the document now reads",
						" ",
						JSON.stringify(B.stale.actual ?? ""),
						"."
					] })
				]
			}),
			!Q && (O || j || P || F) && /* @__PURE__ */ f("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					O && /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "primary",
						disabled: R || !!E || K,
						onClick: A ? () => {
							U(!1), J(!0);
						} : $,
						"aria-expanded": A ? K : void 0,
						"data-testid": `${L}-accept`,
						children: R && !A ? "Applying…" : k
					}),
					j && /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "ghost",
						disabled: R,
						onClick: () => {
							K && J(!1), U((e) => !e);
						},
						"data-testid": `${L}-reject`,
						children: "Reject"
					}),
					P && /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "ghost",
						disabled: R,
						onClick: P,
						"data-testid": `${L}-rereview`,
						children: "Re-run review"
					}),
					F
				]
			}),
			K && !Q && A && O && /* @__PURE__ */ f("div", {
				className: "flex flex-col gap-2 rounded-md border border-border bg-surface-inset p-3 text-[13px] text-text-secondary",
				role: "group",
				"aria-label": "Confirm accept",
				"data-testid": `${L}-confirm`,
				children: [A.body, /* @__PURE__ */ f("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ d(t, {
						size: "sm",
						variant: "primary",
						disabled: R || !!E || A.canConfirm === !1,
						onClick: $,
						"data-testid": `${L}-accept-confirm`,
						children: R ? "Applying…" : A.confirmLabel ?? "Confirm"
					}), /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "ghost",
						disabled: R,
						onClick: () => J(!1),
						"data-testid": `${L}-accept-cancel`,
						children: A.cancelLabel ?? "Cancel"
					})]
				})]
			}),
			H && !Q && j && /* @__PURE__ */ f("div", {
				className: "flex flex-col gap-1.5",
				children: [
					/* @__PURE__ */ d("label", {
						className: "text-[11px] text-text-tertiary",
						htmlFor: `${L}-reason`,
						children: N ?? (M ? "Why?" : "Why? (optional — helps the next draft)")
					}),
					/* @__PURE__ */ d(r, {
						id: `${L}-reason`,
						size: "sm",
						required: M,
						"aria-required": M || void 0,
						value: W,
						onChange: (e) => G(e.target.value),
						"data-testid": `${L}-reason`
					}),
					/* @__PURE__ */ f("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ d(t, {
							size: "sm",
							variant: "danger",
							disabled: M && W.trim().length === 0,
							onClick: () => {
								j(W), U(!1);
							},
							"data-testid": `${L}-reject-confirm`,
							children: "Reject change"
						}), /* @__PURE__ */ d(t, {
							size: "sm",
							variant: "ghost",
							onClick: () => U(!1),
							children: "Cancel"
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { p as n, m as t };
