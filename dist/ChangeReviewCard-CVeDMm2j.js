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
function m({ category: c, author: p, path: m = [], locationHint: h, pairs: g, beforeLabel: _, afterLabel: v, utterance: y, rationale: b, verdict: x, verdictStatus: S = "idle", verdictError: C, revision: w, status: T = "pending", draftError: E, badges: D, onAccept: O, onReject: k, rejectReasonRequired: A = !1, rejectReasonLabel: j, onRereview: M, actions: N, className: P, "data-testid": F = "change-review-card" }) {
	let [I, L] = l(!1), [R, z] = l(null), [B, V] = l(!1), [H, U] = l(""), W = T === "applied", G = T === "withdrawn", K = T === "rejected" || G, q = W || K;
	async function J() {
		if (O) {
			L(!0), z(null);
			try {
				let e = await O();
				z(e);
			} catch (e) {
				z({
					ok: !1,
					message: e instanceof Error ? e.message : String(e)
				});
			} finally {
				L(!1);
			}
		}
	}
	return /* @__PURE__ */ f("div", {
		"data-testid": F,
		"data-status": T,
		"data-category": c,
		className: e("flex flex-col gap-2.5 rounded-lg border bg-surface p-4", W ? "border-success-border" : "border-border", K && "opacity-60", P),
		children: [
			/* @__PURE__ */ f("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ d("span", {
						className: "text-sm font-semibold leading-tight text-text-primary",
						"data-testid": `${F}-category`,
						children: c
					}),
					/* @__PURE__ */ d("span", {
						className: "flex min-w-0 items-center gap-1.5",
						"data-testid": `${F}-author`,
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
								"data-testid": `${F}-agent`,
								children: "AI"
							})
						] }) : /* @__PURE__ */ d("span", {
							className: "text-xs italic text-text-tertiary",
							children: "Unattributed"
						})
					}),
					/* @__PURE__ */ d("span", { className: "flex-1" }),
					D,
					W && /* @__PURE__ */ d(n, {
						tone: "success",
						size: "sm",
						"data-testid": `${F}-applied`,
						children: "Applied"
					}),
					K && /* @__PURE__ */ d(n, {
						tone: "neutral",
						size: "sm",
						"data-testid": `${F}-${G ? "withdrawn" : "rejected"}`,
						children: G ? "Withdrawn" : "Rejected"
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
				"data-testid": `${F}-location`
			}),
			E ? /* @__PURE__ */ d("div", {
				className: "rounded border border-warning-border bg-warning-bg px-2 py-1.5 text-xs text-warning-fg",
				"data-testid": `${F}-draft-error`,
				children: E
			}) : /* @__PURE__ */ d(o, {
				pairs: g,
				..._ ? { beforeLabel: _ } : {},
				...v ? { afterLabel: v } : {},
				"data-testid": `${F}-diff`
			}),
			b && /* @__PURE__ */ d("p", {
				className: "m-0 text-xs text-text-secondary",
				"data-testid": `${F}-rationale`,
				children: b
			}),
			/* @__PURE__ */ d(s, {
				verdict: x,
				status: S,
				error: C,
				revision: w,
				"data-testid": `${F}-verdict`
			}),
			R && !R.ok && /* @__PURE__ */ f("div", {
				className: "flex flex-col gap-1 rounded border border-danger-border bg-danger-bg px-2 py-1.5 text-xs text-danger-fg",
				"data-testid": `${F}-apply-error`,
				children: [
					/* @__PURE__ */ d("span", {
						className: "font-semibold",
						children: "This was not applied."
					}),
					/* @__PURE__ */ d("span", { children: R.message ?? "The document refused the change." }),
					R.stale && /* @__PURE__ */ f("span", { children: [
						"Drafted against ",
						JSON.stringify(R.stale.expected ?? ""),
						"; the document now reads",
						" ",
						JSON.stringify(R.stale.actual ?? ""),
						"."
					] })
				]
			}),
			!q && (O || k || M || N) && /* @__PURE__ */ f("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					O && /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "primary",
						disabled: I || !!E,
						onClick: J,
						"data-testid": `${F}-accept`,
						children: I ? "Applying…" : "Apply change"
					}),
					k && /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "ghost",
						disabled: I,
						onClick: () => V((e) => !e),
						"data-testid": `${F}-reject`,
						children: "Reject"
					}),
					M && /* @__PURE__ */ d(t, {
						size: "sm",
						variant: "ghost",
						disabled: I,
						onClick: M,
						"data-testid": `${F}-rereview`,
						children: "Re-run review"
					}),
					N
				]
			}),
			B && !q && k && /* @__PURE__ */ f("div", {
				className: "flex flex-col gap-1.5",
				children: [
					/* @__PURE__ */ d("label", {
						className: "text-[11px] text-text-tertiary",
						htmlFor: `${F}-reason`,
						children: j ?? (A ? "Why?" : "Why? (optional — helps the next draft)")
					}),
					/* @__PURE__ */ d(r, {
						id: `${F}-reason`,
						size: "sm",
						required: A,
						"aria-required": A || void 0,
						value: H,
						onChange: (e) => U(e.target.value),
						"data-testid": `${F}-reason`
					}),
					/* @__PURE__ */ f("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ d(t, {
							size: "sm",
							variant: "danger",
							disabled: A && H.trim().length === 0,
							onClick: () => {
								k(H), V(!1);
							},
							"data-testid": `${F}-reject-confirm`,
							children: "Reject change"
						}), /* @__PURE__ */ d(t, {
							size: "sm",
							variant: "ghost",
							onClick: () => V(!1),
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
