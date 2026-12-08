import { f as e, n as t } from "./Button-DwPf_9pb.js";
import { n, t as r } from "./Stack-BPtkNzDm.js";
import { t as i } from "./Text-DyujO08i.js";
import { t as a } from "./IconButton-BmDqeC-b.js";
import { P as o, Y as s } from "./Icons-DmqMEcux.js";
import { a as c, i as l, t as u, u as d } from "./MediaIcons-_ai5Til2.js";
import { t as f } from "./Input-BQkB3poA.js";
import { t as p } from "./InlinePopover-C-Dtxban.js";
import { t as m } from "./DropdownMenu-Dgz0lLRW.js";
import { t as h } from "./SegmentedControl-CKdSbD8t.js";
import { t as g } from "./StatusPill-DrTq5Ki4.js";
import { t as _ } from "./Switch-DolksIFk.js";
import { t as v } from "./DotMeter-B7TMlYNN.js";
import { useCallback as y, useEffect as b, useId as x, useRef as S, useState as C } from "react";
import { jsx as w, jsxs as T } from "react/jsx-runtime";
//#region src/components/voice/voiceTypes.ts
var E = [
	"off",
	"connecting",
	"listening",
	"thinking",
	"executing",
	"speaking",
	"confirming",
	"ended",
	"unavailable"
], ee = {
	off: "Voice off",
	connecting: "Connecting",
	listening: "Listening",
	thinking: "Thinking",
	executing: "Working",
	speaking: "Speaking",
	confirming: "Confirm",
	ended: "Ended",
	unavailable: "Unavailable"
}, D = 200, O = 10;
function k(e) {
	return typeof e != "number" || Number.isNaN(e) ? 0 : Math.min(1, Math.max(0, e));
}
//#endregion
//#region src/components/voice/VoiceActivityRing.tsx
var A = {
	sm: "size-4.5",
	md: "size-9"
}, j = {
	off: "text-text-tertiary opacity-50",
	connecting: "text-info",
	listening: "text-success",
	thinking: "text-info",
	executing: "text-info",
	speaking: "text-primary",
	confirming: "text-warning",
	ended: "text-text-tertiary opacity-50",
	unavailable: "text-text-tertiary opacity-50"
};
function te({ level: t = 0, outputLevel: n = 0, phase: r, size: i = "md", label: a, className: o, "data-testid": s }) {
	let c = k(t), l = k(n), u = r === "thinking" || r === "executing" || r === "connecting", d = r === "listening" ? 1.5 + c * 3.5 : 2, f = r === "speaking" ? .25 + l * .6 : 0;
	return /* @__PURE__ */ T("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		"aria-hidden": "true",
		focusable: "false",
		role: "presentation",
		"data-testid": s,
		"data-phase": r,
		"data-level": c.toFixed(2),
		"data-output-level": l.toFixed(2),
		"data-label": a,
		className: e("shrink-0", A[i], j[r], u && "motion-safe:animate-spin", o),
		children: [
			r === "speaking" && /* @__PURE__ */ w("circle", {
				cx: "12",
				cy: "12",
				r: "11",
				strokeWidth: 1,
				strokeOpacity: f,
				className: "motion-safe:animate-pulse",
				"data-part": "halo"
			}),
			/* @__PURE__ */ w("circle", {
				cx: "12",
				cy: "12",
				r: "8",
				strokeWidth: d,
				strokeDasharray: u ? "30 21" : void 0,
				strokeOpacity: r === "off" || r === "ended" || r === "unavailable" ? .6 : 1,
				"data-part": "ring"
			}),
			r === "unavailable" && /* @__PURE__ */ w("line", {
				x1: "6",
				y1: "18",
				x2: "18",
				y2: "6",
				strokeWidth: 2
			})
		]
	});
}
//#endregion
//#region src/components/voice/voiceFocus.ts
function M(e) {
	return !e || !(e instanceof HTMLElement) ? !1 : e.isContentEditable || e.closest("[contenteditable=\"\"], [contenteditable=\"true\"]") || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement ? !0 : e instanceof HTMLInputElement && ![
		"button",
		"submit",
		"reset",
		"checkbox",
		"radio",
		"range",
		"color",
		"file",
		"image",
		"hidden"
	].includes(e.type);
}
function N(e) {
	if (typeof document > "u" || !e) return !1;
	let t = document.activeElement;
	return t && e.contains(t) ? !1 : !M(t);
}
//#endregion
//#region src/components/voice/VoiceChoiceCard.tsx
function P(e) {
	let { choice: t } = e;
	return /* @__PURE__ */ w(F, { ...e }, t.requestId ?? t.title);
}
function F({ choice: a, handleEscape: o = !0, autoFocus: s = !0, compact: c = !1, className: l, "data-testid": u = "voice-choice-card" }) {
	let d = S(null), f = a.candidates.slice(0, 10), p = f.length, m = (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= p, [h, _] = C(m(a.ordinal) ? a.ordinal - 1 : 0);
	b(() => {
		s && N(d.current) && d.current?.focus();
	}, [s]);
	let v = S(void 0), y = S(a.onChoose);
	y.current = a.onChoose, b(() => {
		if (!m(a.ordinal)) {
			v.current = void 0;
			return;
		}
		_(a.ordinal - 1), v.current !== a.ordinal && (v.current = a.ordinal, y.current(a.ordinal - 1));
	}, [a.ordinal, p]);
	let x = (e) => {
		if (p === 0) return;
		let t = (e % p + p) % p;
		_(t), d.current?.querySelectorAll("[data-part=\"row\"]")[t]?.focus();
	};
	return /* @__PURE__ */ T(n, {
		ref: d,
		gap: c ? "xs" : "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": `Choose: ${a.title}`,
		onKeyDown: (e) => {
			if (e.key === "Escape" && o) e.stopPropagation(), a.onCancel();
			else if (e.key === "ArrowDown" || e.key === "ArrowRight") e.preventDefault(), x(h + 1);
			else if (e.key === "ArrowUp" || e.key === "ArrowLeft") e.preventDefault(), x(h - 1);
			else if ((e.key === "Enter" || e.key === " ") && e.target instanceof HTMLElement && e.target.dataset.part === "row") e.preventDefault(), a.onChoose(Number(e.target.dataset.ordinal) - 1);
			else if (/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
				let t = e.key === "0" ? 10 : Number(e.key);
				t <= p && (e.preventDefault(), a.onChoose(t - 1));
			}
		},
		"data-testid": u,
		"data-compact": c ? "true" : void 0,
		className: e("rounded-md border border-solid border-warning/40 bg-surface outline-none focus-visible:ring-2 focus-visible:ring-primary", c ? "p-2" : "p-3", l),
		children: [
			/* @__PURE__ */ w(i, {
				size: c ? "xs" : "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				children: a.title
			}),
			/* @__PURE__ */ w(n, {
				gap: "xs",
				role: "listbox",
				"aria-label": a.title,
				children: f.map((t, o) => {
					let s = o === h;
					return /* @__PURE__ */ T("div", {
						role: "option",
						"aria-selected": s,
						"data-part": "row",
						"data-ordinal": o + 1,
						"data-selected": s ? "true" : void 0,
						"data-href": t.href,
						title: t.href,
						tabIndex: s ? 0 : -1,
						onClick: () => a.onChoose(o),
						onFocus: () => _(o),
						"data-testid": `${u}-row-${o + 1}`,
						className: e("flex w-full min-w-0 cursor-pointer items-start gap-2 rounded-md border border-solid bg-transparent text-left outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-surface-hover", c ? "px-1.5 py-1" : "px-2 py-1.5", s ? "border-primary bg-surface-hover" : "border-transparent"),
						children: [/* @__PURE__ */ w(i, {
							size: "xs",
							weight: "semibold",
							tone: "secondary",
							tabular: !0,
							children: o + 1
						}), /* @__PURE__ */ T(n, {
							gap: "xs",
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ T(r, {
								gap: "sm",
								wrap: !1,
								className: "min-w-0",
								children: [/* @__PURE__ */ w(i, {
									size: c ? "xs" : "sm",
									weight: "medium",
									tone: "primary",
									className: "min-w-0 truncate",
									children: t.title
								}), t.kind ? /* @__PURE__ */ w(g, {
									size: "sm",
									tone: "neutral",
									label: t.kind
								}) : null]
							}), t.subtitle ? /* @__PURE__ */ w(i, {
								size: "xs",
								tone: "tertiary",
								className: "min-w-0 truncate",
								children: t.subtitle
							}) : null]
						})]
					}, o);
				})
			}),
			/* @__PURE__ */ w(r, {
				gap: "sm",
				justify: "end",
				children: /* @__PURE__ */ w(t, {
					variant: "secondary",
					size: "sm",
					onClick: a.onCancel,
					"data-testid": `${u}-cancel`,
					children: "Cancel"
				})
			})
		]
	});
}
//#endregion
//#region src/components/voice/VoiceTurnStrip.tsx
var I = [{
	label: "Approve",
	value: "approve"
}, {
	label: "Reject",
	value: "reject"
}], L = {
	running: "info",
	done: "success",
	refused: "warning",
	failed: "danger"
};
function ne(e, t) {
	return typeof e == "function" ? e(t) || "Confirm" : e ?? "Confirm";
}
function R(e) {
	let { pending: t } = e;
	return /* @__PURE__ */ w(z, { ...e }, t.requestId ?? t.title);
}
function z({ pending: a, handleEscape: o = !0, autoFocus: s = !0, hint: c, noteDefault: l = a.noteDefault, noteLabel: u = a.noteLabel, noteMaxLength: d = a.noteMaxLength, confirmLabel: p = a.confirmLabel, cancelLabel: m = a.cancelLabel ?? (a.nothingToConfirm ? "Dismiss" : "Cancel"), hideDecisionToggle: g = a.hideDecisionToggle ?? !1, clickOnly: _ = a.clickOnly ?? !1, confirmDisabled: v = a.confirmDisabled ?? !1, submitOnEnter: y = a.submitOnEnter ?? !1, tone: E = "default", className: ee, "data-testid": D = "voice-confirm-card" }) {
	let O = x(), k = x(), A = S(null);
	b(() => {
		s && N(A.current) && A.current?.focus();
	}, [s]);
	let [j, te] = C("");
	b(() => {
		te(a.nothingToConfirm ? `Nothing to confirm: ${a.title}` : `Confirmation needed: ${a.title}`);
	}, [a.title, a.nothingToConfirm]);
	let { fields: M } = a, P = a.nothingToConfirm === !0, F = (a.refusals ?? []).filter(Boolean), L = !P && (!!M || l !== void 0), R = !!M && !g, z = d && d > 0 ? Math.floor(d) : 200, [B, re] = C(M?.decision ?? "approve"), V = ne(p, B), H = c ?? a.hint ?? (_ && !P ? `Check it, then click ${V}; say cancel to drop it.` : void 0), [U, ie] = C(() => (l ?? "").slice(0, z)), ae = () => {
		v || (L ? a.onConfirm({
			decision: B,
			note: U.trim().slice(0, z).trim()
		}) : a.onConfirm());
	}, oe = (e) => {
		e.key === "Escape" && o ? (e.stopPropagation(), a.onCancel()) : e.key === "Enter" && L && e.target instanceof HTMLInputElement && (e.preventDefault(), y && ae());
	}, W = Array.isArray(a.detail) ? a.detail.filter(Boolean) : a.detail ? [a.detail] : [];
	return /* @__PURE__ */ T(n, {
		ref: A,
		gap: "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": P ? `Nothing to confirm: ${a.title}` : `Confirm: ${a.title}`,
		onKeyDown: oe,
		"data-testid": D,
		"data-click-only": _ ? "" : void 0,
		"data-nothing-to-confirm": P ? "" : void 0,
		"data-confirm-disabled": v && !P ? "" : void 0,
		"data-tone": E,
		className: e("rounded-md border border-solid bg-surface p-3", E === "destructive" ? "border-danger-border" : "border-warning/40", "outline-none focus-visible:ring-2 focus-visible:ring-primary", ee),
		children: [
			/* @__PURE__ */ w(i, {
				size: "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				clamp: 2,
				"data-testid": `${D}-title`,
				children: a.title
			}),
			W.length === 1 ? /* @__PURE__ */ w(i, {
				size: "xs",
				tone: "secondary",
				as: "p",
				children: W[0]
			}) : null,
			W.length > 1 ? /* @__PURE__ */ w(n, {
				as: "ul",
				gap: "xs",
				"data-testid": `${D}-detail`,
				className: "m-0 list-none p-0",
				children: W.map((e, t) => /* @__PURE__ */ w(i, {
					size: "xs",
					tone: "secondary",
					as: "li",
					children: e
				}, t))
			}) : null,
			F.length > 0 ? /* @__PURE__ */ T(n, {
				gap: "xs",
				"data-testid": `${D}-refusals`,
				children: [/* @__PURE__ */ w(i, {
					size: "xs",
					weight: "semibold",
					tone: "warning",
					as: "p",
					children: "Not possible"
				}), /* @__PURE__ */ w(n, {
					as: "ul",
					gap: "xs",
					className: "m-0 list-none p-0",
					children: F.map((e, t) => /* @__PURE__ */ w(i, {
						size: "xs",
						tone: "secondary",
						as: "li",
						children: e
					}, t))
				})]
			}) : null,
			L ? /* @__PURE__ */ T(n, {
				gap: "xs",
				children: [
					R ? /* @__PURE__ */ w(h, {
						size: "sm",
						tone: "accent",
						"aria-label": "Decision",
						options: I,
						value: B,
						onChange: (e) => re(e),
						"data-testid": `${D}-decision`
					}) : null,
					u || d ? /* @__PURE__ */ T(r, {
						gap: "sm",
						justify: "between",
						wrap: !1,
						children: [u ? /* @__PURE__ */ w(i, {
							id: k,
							size: "xs",
							weight: "medium",
							tone: "secondary",
							"data-testid": `${D}-note-label`,
							children: u
						}) : /* @__PURE__ */ w(i, {
							"aria-hidden": "true",
							children: ""
						}), d ? /* @__PURE__ */ w(i, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							"data-testid": `${D}-note-count`,
							children: `${U.length}/${z}`
						}) : null]
					}) : null,
					/* @__PURE__ */ w(f, {
						size: "sm",
						value: U,
						maxLength: z,
						placeholder: M?.notePlaceholder ?? (M ? "Note (optional)" : void 0),
						"aria-label": u ? void 0 : "Note",
						"aria-labelledby": u ? k : void 0,
						onChange: (e) => ie(e.target.value),
						"data-testid": `${D}-note`
					})
				]
			}) : null,
			/* @__PURE__ */ T(r, {
				gap: "sm",
				justify: "end",
				children: [/* @__PURE__ */ w(t, {
					variant: "secondary",
					size: "sm",
					onClick: a.onCancel,
					"data-testid": `${D}-cancel`,
					children: m
				}), P ? null : /* @__PURE__ */ w(t, {
					variant: E === "destructive" ? "danger-solid" : "primary",
					size: "sm",
					onClick: ae,
					disabled: v,
					"aria-describedby": H ? O : void 0,
					"data-testid": `${D}-confirm`,
					children: V
				})]
			}),
			H ? /* @__PURE__ */ w(i, {
				size: "xs",
				tone: "secondary",
				as: "p",
				id: O,
				clamp: 2,
				"data-testid": `${D}-hint`,
				children: H
			}) : null,
			/* @__PURE__ */ w(i, {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				"data-testid": `${D}-announce`,
				children: j
			})
		]
	});
}
function B(e) {
	if (typeof e == "string") return e;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function re({ turns: a, maxVisible: s = 4, onClear: c, pending: l = null, pendingChoice: u = null, size: d = "panel", keepTranscript: f = !1, onKeepTranscriptChange: p, onOpenLog: m, className: h, "data-testid": v = "voice-turn-strip" }) {
	let y = d === "footer", b = x(), S = !y && s > 0 ? a.slice(-s) : a, C = p || m ? /* @__PURE__ */ T(r, {
		gap: "sm",
		justify: "between",
		className: "min-h-7",
		"data-testid": `${v}-extras`,
		children: [p ? /* @__PURE__ */ T(r, {
			gap: "sm",
			children: [/* @__PURE__ */ w(_, {
				size: "sm",
				checked: f,
				onChange: p,
				"aria-labelledby": b,
				"data-testid": `${v}-keep`
			}), /* @__PURE__ */ w(i, {
				id: b,
				size: "xs",
				tone: "secondary",
				children: "Keep transcripts on this device"
			})]
		}) : /* @__PURE__ */ w("span", {}), m ? /* @__PURE__ */ T(t, {
			variant: "ghost",
			size: "sm",
			className: "gap-1.5",
			onClick: m,
			"data-testid": `${v}-log`,
			children: [/* @__PURE__ */ w(o, { size: 16 }), "History"]
		}) : null]
	}) : null;
	return y ? /* @__PURE__ */ T(n, {
		gap: "xs",
		className: e("min-w-0", h),
		"data-testid": v,
		"data-size": "footer",
		children: [
			S.length === 0 && !l && !u ? /* @__PURE__ */ w(i, {
				size: "xs",
				tone: "tertiary",
				className: "min-h-7 leading-7",
				"data-testid": `${v}-empty`,
				children: "Nothing said yet."
			}) : null,
			S.length > 0 ? /* @__PURE__ */ w(n, {
				gap: "none",
				className: "max-h-21 overflow-y-auto",
				"data-testid": `${v}-list`,
				children: S.map((e) => /* @__PURE__ */ T(r, {
					wrap: !1,
					gap: "sm",
					className: "h-7 min-w-0 shrink-0",
					"data-testid": `${v}-turn-${e.id}`,
					"data-role": e.role,
					children: [
						/* @__PURE__ */ w(i, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							className: "shrink-0",
							children: e.role === "you" ? "You" : "Assistant"
						}),
						/* @__PURE__ */ w(i, {
							size: "xs",
							tone: "primary",
							className: "min-w-0 flex-1 truncate",
							title: e.text,
							children: e.text
						}),
						e.toolCalls?.map((t, n) => /* @__PURE__ */ T(r, {
							gap: "xs",
							className: "shrink-0",
							"data-testid": `${v}-tool-${e.id}-${n}`,
							"data-status": t.status,
							children: [/* @__PURE__ */ w(g, {
								size: "sm",
								tone: L[t.status],
								label: t.status
							}), /* @__PURE__ */ w(i, {
								size: "xs",
								tone: "secondary",
								children: t.name
							})]
						}, `${t.name}-${n}`)),
						/* @__PURE__ */ w(i, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							children: B(e.at)
						})
					]
				}, e.id))
			}) : null,
			l ? /* @__PURE__ */ w(R, { pending: l }) : null,
			u ? /* @__PURE__ */ w(P, {
				choice: u,
				compact: !0
			}) : null,
			C,
			c && a.length > 0 ? /* @__PURE__ */ w(r, {
				justify: "end",
				children: /* @__PURE__ */ w(t, {
					variant: "ghost",
					size: "sm",
					onClick: c,
					"data-testid": `${v}-clear`,
					children: "Clear"
				})
			}) : null
		]
	}) : /* @__PURE__ */ T(n, {
		gap: "sm",
		className: e("min-w-0", h),
		"data-testid": v,
		children: [
			S.length === 0 && !l && !u ? /* @__PURE__ */ w(i, {
				size: "xs",
				tone: "tertiary",
				"data-testid": `${v}-empty`,
				children: "Nothing said yet."
			}) : null,
			S.map((e) => /* @__PURE__ */ T(n, {
				gap: "xs",
				"data-testid": `${v}-turn-${e.id}`,
				"data-role": e.role,
				children: [
					/* @__PURE__ */ T(r, {
						gap: "sm",
						children: [/* @__PURE__ */ w(i, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							children: e.role === "you" ? "You" : "Assistant"
						}), /* @__PURE__ */ w(i, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							children: B(e.at)
						})]
					}),
					/* @__PURE__ */ w(i, {
						size: "sm",
						tone: "primary",
						as: "p",
						wrap: !0,
						children: e.text
					}),
					e.toolCalls?.map((t, n) => /* @__PURE__ */ T(r, {
						gap: "sm",
						"data-testid": `${v}-tool-${e.id}-${n}`,
						"data-status": t.status,
						children: [
							/* @__PURE__ */ w(g, {
								size: "sm",
								tone: L[t.status],
								label: t.status
							}),
							/* @__PURE__ */ w(i, {
								size: "xs",
								weight: "medium",
								tone: "secondary",
								children: t.name
							}),
							/* @__PURE__ */ w(i, {
								size: "xs",
								tone: "tertiary",
								children: t.summary
							})
						]
					}, `${t.name}-${n}`))
				]
			}, e.id)),
			l ? /* @__PURE__ */ w(R, { pending: l }) : null,
			u ? /* @__PURE__ */ w(P, { choice: u }) : null,
			C,
			c && a.length > 0 ? /* @__PURE__ */ w(r, {
				justify: "end",
				children: /* @__PURE__ */ w(t, {
					variant: "ghost",
					size: "sm",
					onClick: c,
					"data-testid": `${v}-clear`,
					children: "Clear"
				})
			}) : null
		]
	});
}
//#endregion
//#region src/components/voice/VoiceDock.tsx
var V = "(max-width: 39.99rem)";
function H(e, t) {
	let [n, r] = C(() => t && typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(e).matches);
	return b(() => {
		if (!t || typeof window > "u" || typeof window.matchMedia != "function") {
			r(!1);
			return;
		}
		let n = window.matchMedia(e), i = () => r(n.matches);
		return i(), n.addEventListener?.("change", i), () => n.removeEventListener?.("change", i);
	}, [e, t]), n;
}
var U = "w-md max-w-[calc(100vw-1rem)]", ie = "w-auto p-2 shadow-xl", ae = {
	off: "neutral",
	connecting: "pending",
	listening: "success",
	thinking: "info",
	executing: "info",
	speaking: "success",
	confirming: "warning",
	ended: "neutral",
	unavailable: "neutral"
};
function oe(e) {
	let t = Math.max(0, Math.floor(e));
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
var W = 600, se = (e) => `$${e.toFixed(2)}`;
function G({ phase: f, level: h, outputLevel: _, elapsedSeconds: x, budget: E = null, pending: D = null, pendingChoice: O = null, lastLine: k = null, onStart: A, onStop: j, onMute: M, muted: N = !1, unavailableReason: F, compact: I = !1, size: L = "panel", startLabel: ne = "Voice", transcriptOpen: z = !1, onToggleTranscript: B, onOpenLog: G, turns: ce = [], keepTranscript: le, onKeepTranscriptChange: ue, pulse: de = !1, cardPlacement: fe, cardPresentation: pe = "auto", density: me = "default", className: he, ref: K, "data-testid": q = "voice-dock" }) {
	let [J, ge] = C(!1);
	b(() => {
		if (!de) return;
		ge(!0);
		let e = setTimeout(() => ge(!1), W);
		return () => clearTimeout(e);
	}, [de]);
	let Y = J ? "motion-safe:animate-[pulse_600ms_ease-out_1]" : void 0, X = S(null), [_e, ve] = C(!1);
	b(() => ve(!0), []);
	let ye = y((e) => {
		typeof K == "function" ? K(e) : K && (K.current = e);
	}, [K]), Z = f !== "off" && f !== "ended" && f !== "unavailable", be = _e && !!O, xe = _e && !!D && !O, Se = f === "unavailable" ? F : void 0, Ce = ee[f], Q = L === "footer", we = me === "compact", Te = we && !Z && !D && !O, Ee = H(V, pe === "auto"), $ = pe === "sheet" || pe === "auto" && Ee, De = $ ? "sheet" : fe ?? (Q ? "top-start" : "bottom-start"), Oe = S(null);
	return Oe.current = $ ? X.current?.closest("footer, [data-uic-footer]") ?? X.current : X.current, /* @__PURE__ */ T(n, {
		ref: ye,
		gap: "none",
		className: e("min-w-0", he),
		"data-testid": q,
		"data-phase": f,
		"data-size": L,
		"data-density": me,
		"data-voice-dock": "",
		children: [z ? /* @__PURE__ */ w("div", {
			className: e("min-w-0 border-0 border-b border-solid border-border", Q ? "px-1 py-1" : "px-2 py-1"),
			"data-testid": `${q}-transcript`,
			children: /* @__PURE__ */ w(re, {
				turns: ce,
				size: Q ? "footer" : "panel",
				keepTranscript: le,
				onKeepTranscriptChange: ue,
				onOpenLog: G,
				"data-testid": `${q}-strip`
			})
		}) : null, /* @__PURE__ */ T(r, {
			ref: X,
			wrap: !1,
			gap: "sm",
			className: e("min-w-0", Q ? "px-1" : "px-2 py-1"),
			"data-testid": `${q}-row`,
			children: [
				Te ? null : /* @__PURE__ */ w(te, {
					level: h,
					outputLevel: _,
					phase: f,
					size: I || Q ? "sm" : "md",
					"data-testid": `${q}-ring`
				}),
				/* @__PURE__ */ w(i, {
					title: Se,
					role: "status",
					"aria-live": "polite",
					className: Te ? "sr-only" : void 0,
					"data-testid": `${q}-phase`,
					children: Q ? /* @__PURE__ */ w(i, {
						size: "xs",
						tone: "secondary",
						className: "whitespace-nowrap",
						children: Ce
					}) : /* @__PURE__ */ w(g, {
						size: "sm",
						tone: ae[f],
						label: Ce
					})
				}),
				!I && k ? /* @__PURE__ */ w(i, {
					size: Q ? "xs" : "sm",
					tone: k.role === "you" ? "secondary" : "primary",
					className: "min-w-0 flex-1 truncate",
					title: k.text,
					"data-testid": `${q}-last-line`,
					"data-role": k.role,
					children: k.text
				}) : /* @__PURE__ */ w(i, {
					className: "min-w-0 flex-1",
					"aria-hidden": "true",
					children: ""
				}),
				!I && E && Z ? /* @__PURE__ */ w(v, {
					value: E.holdUsd > 0 ? E.usedUsd / E.holdUsd : 0,
					segments: 5,
					showPercent: !1,
					note: `${se(E.usedUsd)} of ${se(E.holdUsd)}`,
					tone: "surface",
					"data-testid": `${q}-budget`
				}) : null,
				Z && x !== void 0 ? /* @__PURE__ */ w(i, {
					size: "xs",
					tone: "tertiary",
					tabular: !0,
					"data-testid": `${q}-elapsed`,
					children: oe(x)
				}) : null,
				Z && M ? /* @__PURE__ */ w(a, {
					"aria-label": N ? "Unmute microphone" : "Mute microphone",
					"aria-pressed": N,
					size: "sm",
					variant: "ghost",
					icon: w(N ? c : l, { size: 16 }),
					onClick: M,
					"data-testid": `${q}-mute`
				}) : null,
				we && (B || G) ? /* @__PURE__ */ w(m, {
					trigger: /* @__PURE__ */ w(s, { size: 16 }),
					triggerLabel: "More voice controls",
					triggerTitle: "More voice controls",
					triggerVariant: "link",
					triggerTestId: `${q}-overflow`,
					align: "end",
					"data-testid": `${q}-overflow-menu`,
					sections: [{ items: [...B ? [{
						label: z ? "Hide transcript" : "Show transcript",
						icon: /* @__PURE__ */ w(u, { size: 16 }),
						checked: z,
						onSelect: B,
						"data-testid": `${q}-cc`
					}] : [], ...G ? [{
						label: "Open voice history",
						icon: /* @__PURE__ */ w(o, { size: 16 }),
						onSelect: G,
						"data-testid": `${q}-history`
					}] : []] }]
				}) : null,
				!we && B ? /* @__PURE__ */ w(a, {
					"aria-label": z ? "Hide transcript" : "Show transcript",
					"aria-pressed": z,
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ w(u, { size: 16 }),
					onClick: B,
					"data-testid": `${q}-cc`
				}) : null,
				!we && G ? /* @__PURE__ */ w(a, {
					"aria-label": "Open voice history",
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ w(o, { size: 16 }),
					onClick: G,
					"data-testid": `${q}-history`
				}) : null,
				Q ? Z ? /* @__PURE__ */ T(t, {
					variant: "ghost",
					size: "sm",
					"aria-label": "End voice session",
					className: e("gap-1.5", Y),
					"data-pulse": J ? "" : void 0,
					onClick: j,
					"data-testid": `${q}-stop`,
					children: [/* @__PURE__ */ w(d, {
						size: 16,
						className: "text-danger"
					}), "End"]
				}) : /* @__PURE__ */ T(t, {
					variant: "ghost",
					size: "sm",
					"aria-label": "Start voice session",
					className: e("gap-1.5", Y),
					"data-pulse": J ? "" : void 0,
					disabled: f === "unavailable" || !A,
					title: Se,
					onClick: A,
					"data-testid": `${q}-start`,
					children: [/* @__PURE__ */ w(l, { size: 16 }), ne]
				}) : Z ? /* @__PURE__ */ w(a, {
					"aria-label": "End voice session",
					size: "sm",
					variant: "danger",
					className: Y,
					"data-pulse": J ? "" : void 0,
					icon: /* @__PURE__ */ w(d, { size: 16 }),
					onClick: j,
					"data-testid": `${q}-stop`
				}) : /* @__PURE__ */ w(a, {
					"aria-label": "Start voice session",
					size: "sm",
					variant: "primary",
					className: Y,
					"data-pulse": J ? "" : void 0,
					icon: /* @__PURE__ */ w(l, { size: 16 }),
					disabled: f === "unavailable" || !A,
					title: Se,
					onClick: A,
					"data-testid": `${q}-start`
				}),
				D ? /* @__PURE__ */ w(p, {
					trigger: Oe,
					open: xe,
					onClose: D.onCancel,
					placement: De,
					avoidKeepouts: !$,
					className: $ ? ie : U,
					"aria-label": `Confirm: ${D.title}`,
					kind: "voice-confirm",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${q}-pending`,
					children: /* @__PURE__ */ w(R, {
						pending: D,
						handleEscape: !1
					})
				}) : null,
				O ? /* @__PURE__ */ w(p, {
					trigger: Oe,
					open: be,
					onClose: O.onCancel,
					placement: De,
					avoidKeepouts: !$,
					className: $ ? ie : U,
					"aria-label": `Choose: ${O.title}`,
					kind: "voice-choice",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${q}-pending-choice`,
					children: /* @__PURE__ */ w(P, {
						choice: O,
						handleEscape: !1,
						compact: Q
					})
				}) : null
			]
		})]
	});
}
//#endregion
export { O as VOICE_CHOICE_MAX, D as VOICE_NOTE_MAX, E as VOICE_PHASES, ee as VOICE_PHASE_LABEL, V as VOICE_SHEET_QUERY, te as VoiceActivityRing, P as VoiceChoiceCard, R as VoiceConfirmCard, G as VoiceDock, re as VoiceTurnStrip };
