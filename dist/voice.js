import { t as e } from "./usePrefersReducedMotion-Cllucr7i.js";
import { f as t, n } from "./Button-CNs6s-fA.js";
import { n as r, t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./Text-CNzUNZwm.js";
import { t as o } from "./IconButton-DBa7thdk.js";
import { I as s, Z as c } from "./Icons-DxbpIG3P.js";
import { a as l, i as u, t as d, u as f } from "./MediaIcons-_ai5Til2.js";
import { t as p } from "./Input-CGBClXJ7.js";
import { t as m } from "./InlinePopover-CSnd7oXD.js";
import { t as h } from "./DropdownMenu-CpYIiVGN.js";
import { t as g } from "./SegmentedControl-D7-TfTie.js";
import { t as _ } from "./StatusPill-BP2K7-iT.js";
import { t as v } from "./Switch-DPa1l17s.js";
import { t as y } from "./DotMeter-DmKV4V_H.js";
import { t as b } from "./commandWords-COoEhAhS.js";
import { useCallback as x, useEffect as S, useId as C, useLayoutEffect as w, useRef as T, useState as E } from "react";
import { Fragment as D, jsx as O, jsxs as k } from "react/jsx-runtime";
//#region src/components/voice/voiceTypes.ts
var A = [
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
}, j = 200, te = 10;
function M(e) {
	return typeof e != "number" || Number.isNaN(e) ? 0 : Math.min(1, Math.max(0, e));
}
//#endregion
//#region src/components/voice/VoiceActivityRing.tsx
var N = {
	sm: "size-4.5",
	md: "size-9"
}, P = {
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
function F({ level: e = 0, outputLevel: n = 0, phase: r, size: i = "md", label: a, className: o, "data-testid": s }) {
	let c = M(e), l = M(n), u = r === "thinking" || r === "executing" || r === "connecting", d = r === "listening" ? 1.5 + c * 3.5 : 2, f = r === "speaking" ? .25 + l * .6 : 0;
	return /* @__PURE__ */ k("svg", {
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
		className: t("shrink-0", N[i], P[r], u && "motion-safe:animate-spin", o),
		children: [
			r === "speaking" && /* @__PURE__ */ O("circle", {
				cx: "12",
				cy: "12",
				r: "11",
				strokeWidth: 1,
				strokeOpacity: f,
				className: "motion-safe:animate-pulse",
				"data-part": "halo"
			}),
			/* @__PURE__ */ O("circle", {
				cx: "12",
				cy: "12",
				r: "8",
				strokeWidth: d,
				strokeDasharray: u ? "30 21" : void 0,
				strokeOpacity: r === "off" || r === "ended" || r === "unavailable" ? .6 : 1,
				"data-part": "ring"
			}),
			r === "unavailable" && /* @__PURE__ */ O("line", {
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
function I(e) {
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
function ne(e) {
	if (typeof document > "u" || !e) return !1;
	let t = document.activeElement;
	return t && e.contains(t) ? !1 : !I(t);
}
//#endregion
//#region src/components/voice/VoiceChoiceCard.tsx
function re(e) {
	let { choice: t } = e;
	return /* @__PURE__ */ O(L, { ...e }, t.requestId ?? t.title);
}
function L({ choice: e, handleEscape: o = !0, autoFocus: s = !0, compact: c = !1, className: l, "data-testid": u = "voice-choice-card" }) {
	let d = T(null), f = e.candidates.slice(0, 10), p = f.length, m = (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= p, [h, g] = E(m(e.ordinal) ? e.ordinal - 1 : 0);
	S(() => {
		s && ne(d.current) && d.current?.focus();
	}, [s]);
	let v = T(void 0), y = T(e.onChoose);
	y.current = e.onChoose, S(() => {
		if (!m(e.ordinal)) {
			v.current = void 0;
			return;
		}
		g(e.ordinal - 1), v.current !== e.ordinal && (v.current = e.ordinal, y.current(e.ordinal - 1));
	}, [e.ordinal, p]);
	let b = (e) => {
		if (p === 0) return;
		let t = (e % p + p) % p;
		g(t), d.current?.querySelectorAll("[data-part=\"row\"]")[t]?.focus();
	};
	return /* @__PURE__ */ k(r, {
		ref: d,
		gap: c ? "xs" : "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": `Choose: ${e.title}`,
		onKeyDown: (t) => {
			if (t.key === "Escape" && o) t.stopPropagation(), e.onCancel();
			else if (t.key === "ArrowDown" || t.key === "ArrowRight") t.preventDefault(), b(h + 1);
			else if (t.key === "ArrowUp" || t.key === "ArrowLeft") t.preventDefault(), b(h - 1);
			else if ((t.key === "Enter" || t.key === " ") && t.target instanceof HTMLElement && t.target.dataset.part === "row") t.preventDefault(), e.onChoose(Number(t.target.dataset.ordinal) - 1);
			else if (/^[0-9]$/.test(t.key) && !t.ctrlKey && !t.metaKey && !t.altKey) {
				let n = t.key === "0" ? 10 : Number(t.key);
				n <= p && (t.preventDefault(), e.onChoose(n - 1));
			}
		},
		"data-testid": u,
		"data-compact": c ? "true" : void 0,
		className: t("rounded-md border border-solid border-warning/40 bg-surface outline-none focus-visible:ring-2 focus-visible:ring-primary", c ? "p-2" : "p-3", l),
		children: [
			/* @__PURE__ */ O(a, {
				size: c ? "xs" : "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				children: e.title
			}),
			/* @__PURE__ */ O(r, {
				gap: "xs",
				role: "listbox",
				"aria-label": e.title,
				children: f.map((n, o) => {
					let s = o === h;
					return /* @__PURE__ */ k("div", {
						role: "option",
						"aria-selected": s,
						"data-part": "row",
						"data-ordinal": o + 1,
						"data-selected": s ? "true" : void 0,
						"data-href": n.href,
						title: n.href,
						tabIndex: s ? 0 : -1,
						onClick: () => e.onChoose(o),
						onFocus: () => g(o),
						"data-testid": `${u}-row-${o + 1}`,
						className: t("flex w-full min-w-0 cursor-pointer items-start gap-2 rounded-md border border-solid bg-transparent text-left outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-surface-hover", c ? "px-1.5 py-1" : "px-2 py-1.5", s ? "border-primary bg-surface-hover" : "border-transparent"),
						children: [/* @__PURE__ */ O(a, {
							size: "xs",
							weight: "semibold",
							tone: "secondary",
							tabular: !0,
							children: o + 1
						}), /* @__PURE__ */ k(r, {
							gap: "xs",
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ k(i, {
								gap: "sm",
								wrap: !1,
								className: "min-w-0",
								children: [/* @__PURE__ */ O(a, {
									size: c ? "xs" : "sm",
									weight: "medium",
									tone: "primary",
									className: "min-w-0 truncate",
									children: n.title
								}), n.kind ? /* @__PURE__ */ O(_, {
									size: "sm",
									tone: "neutral",
									label: n.kind
								}) : null]
							}), n.subtitle ? /* @__PURE__ */ O(a, {
								size: "xs",
								tone: "tertiary",
								className: "min-w-0 truncate",
								children: n.subtitle
							}) : null]
						})]
					}, o);
				})
			}),
			/* @__PURE__ */ O(i, {
				gap: "sm",
				justify: "end",
				children: /* @__PURE__ */ O(n, {
					variant: "secondary",
					size: "sm",
					onClick: e.onCancel,
					"data-testid": `${u}-cancel`,
					children: "Cancel"
				})
			})
		]
	});
}
//#endregion
//#region src/components/voice/VoiceTurnStrip.tsx
var ie = [{
	label: "Approve",
	value: "approve"
}, {
	label: "Reject",
	value: "reject"
}], R = {
	running: "info",
	done: "success",
	refused: "warning",
	failed: "danger"
};
function ae(e, t) {
	return typeof e == "function" ? e(t) || "Confirm" : e ?? "Confirm";
}
function oe(e) {
	let { pending: t } = e;
	return /* @__PURE__ */ O(se, { ...e }, t.requestId ?? t.title);
}
function se({ pending: e, handleEscape: o = !0, autoFocus: s = !0, hint: c, noteDefault: l = e.noteDefault, noteLabel: u = e.noteLabel, noteMaxLength: d = e.noteMaxLength, confirmLabel: f = e.confirmLabel, cancelLabel: m = e.cancelLabel ?? (e.nothingToConfirm ? "Dismiss" : "Cancel"), hideDecisionToggle: h = e.hideDecisionToggle ?? !1, clickOnly: _ = e.clickOnly ?? !1, confirmDisabled: v = e.confirmDisabled ?? !1, submitOnEnter: y = e.submitOnEnter ?? !1, tone: x = "default", className: w, "data-testid": D = "voice-confirm-card" }) {
	let A = C(), ee = C(), j = T(null);
	S(() => {
		s && ne(j.current) && j.current?.focus();
	}, [s]);
	let [te, M] = E("");
	S(() => {
		M(e.nothingToConfirm ? `Nothing to confirm: ${e.title}` : `Confirmation needed: ${e.title}`);
	}, [e.title, e.nothingToConfirm]);
	let { fields: N } = e, P = e.nothingToConfirm === !0, F = (e.refusals ?? []).filter(Boolean), I = !P && (!!N || l !== void 0), re = !!N && !h, L = d && d > 0 ? Math.floor(d) : 200, [R, oe] = E(N?.decision ?? "approve"), se = ae(f, R), z = c ?? e.hint ?? (_ && !P ? `Check it, then click ${se}; say cancel to drop it.` : void 0), [ce, le] = E(() => (l ?? "").slice(0, L)), ue = () => {
		v || (I ? e.onConfirm({
			decision: R,
			note: ce.trim().slice(0, L).trim()
		}) : e.onConfirm());
	}, de = (t) => {
		t.key === "Escape" && o ? (t.stopPropagation(), e.onCancel()) : t.key === "Enter" && I && t.target instanceof HTMLInputElement && (t.preventDefault(), y && ue());
	}, B = Array.isArray(e.detail) ? e.detail.filter(Boolean) : e.detail ? [e.detail] : [];
	return /* @__PURE__ */ k(r, {
		ref: j,
		gap: "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": P ? `Nothing to confirm: ${e.title}` : `Confirm: ${e.title}`,
		onKeyDown: de,
		"data-testid": D,
		"data-click-only": _ ? "" : void 0,
		"data-nothing-to-confirm": P ? "" : void 0,
		"data-confirm-disabled": v && !P ? "" : void 0,
		"data-tone": x,
		className: t("rounded-md border border-solid bg-surface p-3", x === "destructive" ? "border-danger-border" : "border-warning/40", "outline-none focus-visible:ring-2 focus-visible:ring-primary", w),
		children: [
			/* @__PURE__ */ O(a, {
				size: "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				clamp: 2,
				"data-testid": `${D}-title`,
				children: e.title
			}),
			B.length === 1 ? /* @__PURE__ */ O(a, {
				size: "xs",
				tone: "secondary",
				as: "p",
				children: B[0]
			}) : null,
			B.length > 1 ? /* @__PURE__ */ O(r, {
				as: "ul",
				gap: "xs",
				"data-testid": `${D}-detail`,
				className: "m-0 list-none p-0",
				children: B.map((e, t) => /* @__PURE__ */ O(a, {
					size: "xs",
					tone: "secondary",
					as: "li",
					children: e
				}, t))
			}) : null,
			e.command ? /* @__PURE__ */ O(a, {
				size: "xs",
				tone: "primary",
				as: "p",
				className: "max-h-40 overflow-y-auto rounded bg-surface-inset px-2 py-1.5 font-mono",
				"data-testid": `${D}-command`,
				children: /* @__PURE__ */ O("span", {
					className: "block min-w-0",
					children: b(e.command)
				})
			}) : null,
			F.length > 0 ? /* @__PURE__ */ k(r, {
				gap: "xs",
				"data-testid": `${D}-refusals`,
				children: [/* @__PURE__ */ O(a, {
					size: "xs",
					weight: "semibold",
					tone: "warning",
					as: "p",
					children: "Not possible"
				}), /* @__PURE__ */ O(r, {
					as: "ul",
					gap: "xs",
					className: "m-0 list-none p-0",
					children: F.map((e, t) => /* @__PURE__ */ O(a, {
						size: "xs",
						tone: "secondary",
						as: "li",
						children: e
					}, t))
				})]
			}) : null,
			I ? /* @__PURE__ */ k(r, {
				gap: "xs",
				children: [
					re ? /* @__PURE__ */ O(g, {
						size: "sm",
						tone: "accent",
						"aria-label": "Decision",
						options: ie,
						value: R,
						onChange: (e) => oe(e),
						"data-testid": `${D}-decision`
					}) : null,
					u || d ? /* @__PURE__ */ k(i, {
						gap: "sm",
						justify: "between",
						wrap: !1,
						children: [u ? /* @__PURE__ */ O(a, {
							id: ee,
							size: "xs",
							weight: "medium",
							tone: "secondary",
							"data-testid": `${D}-note-label`,
							children: u
						}) : /* @__PURE__ */ O(a, {
							"aria-hidden": "true",
							children: ""
						}), d ? /* @__PURE__ */ O(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							"data-testid": `${D}-note-count`,
							children: `${ce.length}/${L}`
						}) : null]
					}) : null,
					/* @__PURE__ */ O(p, {
						size: "sm",
						value: ce,
						maxLength: L,
						placeholder: N?.notePlaceholder ?? (N ? "Note (optional)" : void 0),
						"aria-label": u ? void 0 : "Note",
						"aria-labelledby": u ? ee : void 0,
						onChange: (e) => le(e.target.value),
						"data-testid": `${D}-note`
					})
				]
			}) : null,
			/* @__PURE__ */ k(i, {
				gap: "sm",
				justify: "end",
				children: [/* @__PURE__ */ O(n, {
					variant: "secondary",
					size: "sm",
					onClick: e.onCancel,
					"data-testid": `${D}-cancel`,
					children: m
				}), P ? null : /* @__PURE__ */ O(n, {
					variant: x === "destructive" ? "danger-solid" : "primary",
					size: "sm",
					onClick: ue,
					disabled: v,
					"aria-describedby": z ? A : void 0,
					"data-testid": `${D}-confirm`,
					children: se
				})]
			}),
			z ? /* @__PURE__ */ O(a, {
				size: "xs",
				tone: "secondary",
				as: "p",
				id: A,
				clamp: 2,
				"data-testid": `${D}-hint`,
				children: z
			}) : null,
			/* @__PURE__ */ O(a, {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				"data-testid": `${D}-announce`,
				children: te
			})
		]
	});
}
function z(e) {
	if (typeof e == "string") return e;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function ce({ turns: e, maxVisible: o = 4, onClear: c, pending: l = null, pendingChoice: u = null, size: d = "panel", keepTranscript: f = !1, onKeepTranscriptChange: p, onOpenLog: m, className: h, "data-testid": g = "voice-turn-strip" }) {
	let y = d === "footer", b = C(), x = !y && o > 0 ? e.slice(-o) : e, S = p || m ? /* @__PURE__ */ k(i, {
		gap: "sm",
		justify: "between",
		className: "min-h-7",
		"data-testid": `${g}-extras`,
		children: [p ? /* @__PURE__ */ k(i, {
			gap: "sm",
			children: [/* @__PURE__ */ O(v, {
				size: "sm",
				checked: f,
				onChange: p,
				"aria-labelledby": b,
				"data-testid": `${g}-keep`
			}), /* @__PURE__ */ O(a, {
				id: b,
				size: "xs",
				tone: "secondary",
				children: "Keep transcripts on this device"
			})]
		}) : /* @__PURE__ */ O("span", {}), m ? /* @__PURE__ */ k(n, {
			variant: "ghost",
			size: "sm",
			className: "gap-1.5",
			onClick: m,
			"data-testid": `${g}-log`,
			children: [/* @__PURE__ */ O(s, { size: 16 }), "History"]
		}) : null]
	}) : null;
	return y ? /* @__PURE__ */ k(r, {
		gap: "xs",
		className: t("min-w-0", h),
		"data-testid": g,
		"data-size": "footer",
		children: [
			x.length === 0 && !l && !u ? /* @__PURE__ */ O(a, {
				size: "xs",
				tone: "tertiary",
				className: "min-h-7 leading-7",
				"data-testid": `${g}-empty`,
				children: "Nothing said yet."
			}) : null,
			x.length > 0 ? /* @__PURE__ */ O(r, {
				gap: "none",
				className: "max-h-21 overflow-y-auto",
				"data-testid": `${g}-list`,
				children: x.map((e) => /* @__PURE__ */ k(i, {
					wrap: !1,
					gap: "sm",
					className: "h-7 min-w-0 shrink-0",
					"data-testid": `${g}-turn-${e.id}`,
					"data-role": e.role,
					children: [
						/* @__PURE__ */ O(a, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							className: "shrink-0",
							children: e.role === "you" ? "You" : "Assistant"
						}),
						/* @__PURE__ */ O(a, {
							size: "xs",
							tone: "primary",
							className: "min-w-0 flex-1 truncate",
							title: e.text,
							children: e.text
						}),
						e.toolCalls?.map((t, n) => /* @__PURE__ */ k(i, {
							gap: "xs",
							className: "shrink-0",
							"data-testid": `${g}-tool-${e.id}-${n}`,
							"data-status": t.status,
							children: [/* @__PURE__ */ O(_, {
								size: "sm",
								tone: R[t.status],
								label: t.status
							}), /* @__PURE__ */ O(a, {
								size: "xs",
								tone: "secondary",
								children: t.name
							})]
						}, `${t.name}-${n}`)),
						/* @__PURE__ */ O(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							children: z(e.at)
						})
					]
				}, e.id))
			}) : null,
			l ? /* @__PURE__ */ O(oe, { pending: l }) : null,
			u ? /* @__PURE__ */ O(re, {
				choice: u,
				compact: !0
			}) : null,
			S,
			c && e.length > 0 ? /* @__PURE__ */ O(i, {
				justify: "end",
				children: /* @__PURE__ */ O(n, {
					variant: "ghost",
					size: "sm",
					onClick: c,
					"data-testid": `${g}-clear`,
					children: "Clear"
				})
			}) : null
		]
	}) : /* @__PURE__ */ k(r, {
		gap: "sm",
		className: t("min-w-0", h),
		"data-testid": g,
		children: [
			x.length === 0 && !l && !u ? /* @__PURE__ */ O(a, {
				size: "xs",
				tone: "tertiary",
				"data-testid": `${g}-empty`,
				children: "Nothing said yet."
			}) : null,
			x.map((e) => /* @__PURE__ */ k(r, {
				gap: "xs",
				"data-testid": `${g}-turn-${e.id}`,
				"data-role": e.role,
				children: [
					/* @__PURE__ */ k(i, {
						gap: "sm",
						children: [/* @__PURE__ */ O(a, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							children: e.role === "you" ? "You" : "Assistant"
						}), /* @__PURE__ */ O(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							children: z(e.at)
						})]
					}),
					/* @__PURE__ */ O(a, {
						size: "sm",
						tone: "primary",
						as: "p",
						wrap: !0,
						children: e.text
					}),
					e.toolCalls?.map((t, n) => /* @__PURE__ */ k(i, {
						gap: "sm",
						"data-testid": `${g}-tool-${e.id}-${n}`,
						"data-status": t.status,
						children: [
							/* @__PURE__ */ O(_, {
								size: "sm",
								tone: R[t.status],
								label: t.status
							}),
							/* @__PURE__ */ O(a, {
								size: "xs",
								weight: "medium",
								tone: "secondary",
								children: t.name
							}),
							/* @__PURE__ */ O(a, {
								size: "xs",
								tone: "tertiary",
								children: t.summary
							})
						]
					}, `${t.name}-${n}`))
				]
			}, e.id)),
			l ? /* @__PURE__ */ O(oe, { pending: l }) : null,
			u ? /* @__PURE__ */ O(re, { choice: u }) : null,
			S,
			c && e.length > 0 ? /* @__PURE__ */ O(i, {
				justify: "end",
				children: /* @__PURE__ */ O(n, {
					variant: "ghost",
					size: "sm",
					onClick: c,
					"data-testid": `${g}-clear`,
					children: "Clear"
				})
			}) : null
		]
	});
}
//#endregion
//#region src/components/voice/VoiceDock.tsx
var le = "(max-width: 39.99rem)";
function ue(e, t) {
	let [n, r] = E(() => t && typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(e).matches);
	return S(() => {
		if (!t || typeof window > "u" || typeof window.matchMedia != "function") {
			r(!1);
			return;
		}
		let n = window.matchMedia(e), i = () => r(n.matches);
		return i(), n.addEventListener?.("change", i), () => n.removeEventListener?.("change", i);
	}, [e, t]), n;
}
var de = "w-md max-w-[calc(100vw-1rem)]", B = "w-auto p-2 shadow-xl", fe = {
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
function pe(e) {
	let t = Math.max(0, Math.floor(e));
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
var me = 600, he = (e) => `$${e.toFixed(2)}`;
function ge({ phase: e, level: p, outputLevel: g, elapsedSeconds: v, budget: b = null, pending: C = null, pendingChoice: w = null, lastLine: D = null, onStart: A, onStop: j, onMute: te, muted: M = !1, unavailableReason: N, compact: P = !1, size: I = "panel", startLabel: ne = "Voice", transcriptOpen: L = !1, onToggleTranscript: ie, onOpenLog: R, turns: ae = [], keepTranscript: se, onKeepTranscriptChange: z, pulse: ge = !1, cardPlacement: _e, cardPresentation: ve = "auto", density: V = "default", className: ye, ref: H, "data-testid": U = "voice-dock" }) {
	let [W, be] = E(!1);
	S(() => {
		if (!ge) return;
		be(!0);
		let e = setTimeout(() => be(!1), me);
		return () => clearTimeout(e);
	}, [ge]);
	let G = W ? "motion-safe:animate-[pulse_600ms_ease-out_1]" : void 0, K = T(null), [xe, Se] = E(!1);
	S(() => Se(!0), []);
	let Ce = x((e) => {
		typeof H == "function" ? H(e) : H && (H.current = e);
	}, [H]), q = e !== "off" && e !== "ended" && e !== "unavailable", we = xe && !!w, Te = xe && !!C && !w, Ee = e === "unavailable" ? N : void 0, De = ee[e], J = I === "footer", Y = V === "compact", X = Y && !q && !C && !w, Oe = ue(le, ve === "auto"), Z = ve === "sheet" || ve === "auto" && Oe, ke = Z ? "sheet" : _e ?? (J ? "top-start" : "bottom-start"), Ae = T(null);
	return Ae.current = Z ? K.current?.closest("footer, [data-uic-footer]") ?? K.current : K.current, /* @__PURE__ */ k(r, {
		ref: Ce,
		gap: "none",
		className: t("min-w-0", ye),
		"data-testid": U,
		"data-phase": e,
		"data-size": I,
		"data-density": V,
		"data-voice-dock": "",
		children: [L ? /* @__PURE__ */ O("div", {
			className: t("min-w-0 border-0 border-b border-solid border-border", J ? "px-1 py-1" : "px-2 py-1"),
			"data-testid": `${U}-transcript`,
			children: /* @__PURE__ */ O(ce, {
				turns: ae,
				size: J ? "footer" : "panel",
				keepTranscript: se,
				onKeepTranscriptChange: z,
				onOpenLog: R,
				"data-testid": `${U}-strip`
			})
		}) : null, /* @__PURE__ */ k(i, {
			ref: K,
			wrap: !1,
			gap: "sm",
			className: t("min-w-0", J ? "px-1" : "px-2 py-1"),
			"data-testid": `${U}-row`,
			children: [
				X ? null : /* @__PURE__ */ O(F, {
					level: p,
					outputLevel: g,
					phase: e,
					size: P || J ? "sm" : "md",
					"data-testid": `${U}-ring`
				}),
				/* @__PURE__ */ O(a, {
					title: Ee,
					role: "status",
					"aria-live": "polite",
					className: X ? "sr-only" : void 0,
					"data-testid": `${U}-phase`,
					children: J ? /* @__PURE__ */ O(a, {
						size: "xs",
						tone: "secondary",
						className: "whitespace-nowrap",
						children: De
					}) : /* @__PURE__ */ O(_, {
						size: "sm",
						tone: fe[e],
						label: De
					})
				}),
				!P && D ? /* @__PURE__ */ O(a, {
					size: J ? "xs" : "sm",
					tone: D.role === "you" ? "secondary" : "primary",
					className: "min-w-0 flex-1 truncate",
					title: D.text,
					"data-testid": `${U}-last-line`,
					"data-role": D.role,
					children: D.text
				}) : /* @__PURE__ */ O(a, {
					className: "min-w-0 flex-1",
					"aria-hidden": "true",
					children: ""
				}),
				!P && b && q ? /* @__PURE__ */ O(y, {
					value: b.holdUsd > 0 ? b.usedUsd / b.holdUsd : 0,
					segments: 5,
					showPercent: !1,
					note: `${he(b.usedUsd)} of ${he(b.holdUsd)}`,
					tone: "surface",
					"data-testid": `${U}-budget`
				}) : null,
				q && v !== void 0 ? /* @__PURE__ */ O(a, {
					size: "xs",
					tone: "tertiary",
					tabular: !0,
					"data-testid": `${U}-elapsed`,
					children: pe(v)
				}) : null,
				q && te ? /* @__PURE__ */ O(o, {
					"aria-label": M ? "Unmute microphone" : "Mute microphone",
					"aria-pressed": M,
					size: "sm",
					variant: "ghost",
					icon: O(M ? l : u, { size: 16 }),
					onClick: te,
					"data-testid": `${U}-mute`
				}) : null,
				Y && (ie || R) ? /* @__PURE__ */ O(h, {
					trigger: /* @__PURE__ */ O(c, { size: 16 }),
					triggerLabel: "More voice controls",
					triggerTitle: "More voice controls",
					triggerVariant: "link",
					triggerTestId: `${U}-overflow`,
					align: "end",
					"data-testid": `${U}-overflow-menu`,
					sections: [{ items: [...ie ? [{
						label: L ? "Hide transcript" : "Show transcript",
						icon: /* @__PURE__ */ O(d, { size: 16 }),
						checked: L,
						onSelect: ie,
						"data-testid": `${U}-cc`
					}] : [], ...R ? [{
						label: "Open voice history",
						icon: /* @__PURE__ */ O(s, { size: 16 }),
						onSelect: R,
						"data-testid": `${U}-history`
					}] : []] }]
				}) : null,
				!Y && ie ? /* @__PURE__ */ O(o, {
					"aria-label": L ? "Hide transcript" : "Show transcript",
					"aria-pressed": L,
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ O(d, { size: 16 }),
					onClick: ie,
					"data-testid": `${U}-cc`
				}) : null,
				!Y && R ? /* @__PURE__ */ O(o, {
					"aria-label": "Open voice history",
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ O(s, { size: 16 }),
					onClick: R,
					"data-testid": `${U}-history`
				}) : null,
				J ? q ? /* @__PURE__ */ k(n, {
					variant: "ghost",
					size: "sm",
					"aria-label": "End voice session",
					className: t("gap-1.5", G),
					"data-pulse": W ? "" : void 0,
					onClick: j,
					"data-testid": `${U}-stop`,
					children: [/* @__PURE__ */ O(f, {
						size: 16,
						className: "text-danger"
					}), "End"]
				}) : /* @__PURE__ */ k(n, {
					variant: "ghost",
					size: "sm",
					"aria-label": "Start voice session",
					className: t("gap-1.5", G),
					"data-pulse": W ? "" : void 0,
					disabled: e === "unavailable" || !A,
					title: Ee,
					onClick: A,
					"data-testid": `${U}-start`,
					children: [/* @__PURE__ */ O(u, { size: 16 }), ne]
				}) : q ? /* @__PURE__ */ O(o, {
					"aria-label": "End voice session",
					size: "sm",
					variant: "danger",
					className: G,
					"data-pulse": W ? "" : void 0,
					icon: /* @__PURE__ */ O(f, { size: 16 }),
					onClick: j,
					"data-testid": `${U}-stop`
				}) : /* @__PURE__ */ O(o, {
					"aria-label": "Start voice session",
					size: "sm",
					variant: "primary",
					className: G,
					"data-pulse": W ? "" : void 0,
					icon: /* @__PURE__ */ O(u, { size: 16 }),
					disabled: e === "unavailable" || !A,
					title: Ee,
					onClick: A,
					"data-testid": `${U}-start`
				}),
				C ? /* @__PURE__ */ O(m, {
					trigger: Ae,
					open: Te,
					onClose: C.onCancel,
					placement: ke,
					avoidKeepouts: !Z,
					className: Z ? B : de,
					"aria-label": `Confirm: ${C.title}`,
					kind: "voice-confirm",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${U}-pending`,
					children: /* @__PURE__ */ O(oe, {
						pending: C,
						handleEscape: !1
					})
				}) : null,
				w ? /* @__PURE__ */ O(m, {
					trigger: Ae,
					open: we,
					onClose: w.onCancel,
					placement: ke,
					avoidKeepouts: !Z,
					className: Z ? B : de,
					"aria-label": `Choose: ${w.title}`,
					kind: "voice-choice",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${U}-pending-choice`,
					children: /* @__PURE__ */ O(re, {
						choice: w,
						handleEscape: !1,
						compact: J
					})
				}) : null
			]
		})]
	});
}
//#endregion
//#region src/components/voice/voiceWaveEngine.ts
var _e = [
	"off",
	"rest",
	"listening",
	"thinking",
	"speaking"
];
function ve(e) {
	switch (e) {
		case "listening": return "listening";
		case "speaking": return "speaking";
		case "connecting":
		case "thinking":
		case "executing": return "thinking";
		case "confirming": return "rest";
		default: return "off";
	}
}
var V = (e) => Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0, ye = (e) => e === void 0 ? 0 : V(typeof e == "function" ? e() : e);
function H(e) {
	let t = e / 1e3;
	return V(V(.62 + .75 * Math.sin(t * 1.35)) * (.55 + .3 * Math.sin(t * 13.1) + .2 * Math.sin(t * 7.7 + 1.3)));
}
var U = /* @__PURE__ */ new Set(), W = 0;
function be(e) {
	W = 0;
	for (let t of [...U]) t(e);
	G();
}
function G() {
	W || U.size === 0 || typeof document < "u" && document.hidden || (W = requestAnimationFrame(be));
}
var K = !1;
function xe(e) {
	return !K && typeof document < "u" && (K = !0, document.addEventListener("visibilitychange", G)), U.add(e), G(), () => {
		U.delete(e), U.size === 0 && W && (cancelAnimationFrame(W), W = 0);
	};
}
function Se(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function Ce(e, t) {
	return Math.round(Math.min(420, Math.max(26, Math.sqrt(Math.max(0, e * t)) * 1.15)));
}
var q = 3;
function we(e) {
	let t = Se(7);
	return Array.from({ length: e }, (n, r) => ({
		u: (r + t()) / e,
		strand: r % q,
		scatter: (t() + t() + t()) / 1.5 - 1,
		size: .45 + t() ** 3 * 1.35,
		drift: .5 + t(),
		blink: t() * Math.PI * 2
	}));
}
var Te = {
	off: {
		amplitude: 0,
		band: .05,
		speed: 0,
		light: .5,
		focus: 0
	},
	rest: {
		amplitude: .52,
		band: .2,
		speed: .5,
		light: .95,
		focus: 0
	},
	listening: {
		amplitude: .36,
		band: .16,
		speed: 1.6,
		light: .95,
		focus: 0
	},
	thinking: {
		amplitude: .3,
		band: .2,
		speed: 1.1,
		light: .95,
		focus: 1
	},
	speaking: {
		amplitude: .5,
		band: .12,
		speed: 2.4,
		light: 1,
		focus: 0
	}
}, Ee = .6, De = /* @__PURE__ */ new Map(), J = 32;
function Y(e) {
	let t = De.get(e);
	if (t) return t;
	let n = document.createElement("canvas");
	n.width = J, n.height = J;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = r.createRadialGradient(J / 2, J / 2, 0, J / 2, J / 2, J / 2);
	return i.addColorStop(0, "rgba(0,0,0,1)"), i.addColorStop(.45, "rgba(0,0,0,0.85)"), i.addColorStop(1, "rgba(0,0,0,0)"), r.fillStyle = i, r.fillRect(0, 0, J, J), r.globalCompositeOperation = "source-in", r.fillStyle = e, r.fillRect(0, 0, J, J), De.size > 40 && De.clear(), De.set(e, n), n;
}
var X = (e, t, n) => {
	let r = V((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, Oe = class {
	dots = [];
	pose = { ...Te.rest };
	level = 0;
	phase = 0;
	last = 0;
	state = "rest";
	constructor(e) {
		this.state = e, this.pose = { ...Te[e] };
	}
	get settled() {
		return this.state === "off" && this.pose.amplitude < .005 && this.level < .005;
	}
	advance(e, t) {
		let n = this.last ? Math.min(.1, (e - this.last) / 1e3) : 0;
		this.last = e;
		let r = Te[this.state], i = 1 - Math.exp(-n * 6);
		for (let e of Object.keys(r)) this.pose[e] += (r[e] - this.pose[e]) * i;
		let a = this.state === "listening" || this.state === "speaking" ? t : 0;
		this.level += (a - this.level) * (1 - Math.exp(-n * (a > this.level ? 22 : 7))), this.phase += n * (this.pose.speed + this.level * 2);
	}
	still() {
		this.pose = { ...Te[this.state] }, this.level = this.state === "listening" || this.state === "speaking" ? Ee : 0, this.phase = 2;
	}
	pause() {
		this.last = 0;
	}
	draw(e, t, n, r, i) {
		let a = Ce(t, n);
		this.dots.length !== a && (this.dots = we(a));
		let { pose: o, level: s, phase: c } = this, l = this.state === "off" ? [
			Y(i.off),
			Y(i.off),
			Y(i.off)
		] : [
			Y(i.main),
			Y(i.second),
			Y(i.main)
		];
		e.setTransform(r, 0, 0, r, 0, 0), e.clearRect(0, 0, t, n);
		let u = n / 2, d = Math.min(3.2, Math.max(1.2, t / Math.max(1, n) / 2.4)), f = Math.min(3.4, Math.max(1.3, n * .026 + .8)), p = u - f * 1.5, m = Math.min(1, o.amplitude + s * .9), h = Math.min(.94, .62 + t / 900), g = .5 + .42 * Math.sin(c * 2.2);
		for (let n of this.dots) {
			let r = (n.u + c * .035 * n.drift) % 1, i = Math.sin(Math.PI * Math.min(1, r * .8 + .2)) ** .6, a = r * d * Math.PI * 2 - c * 2 + n.strand * .95, _ = (Math.sin(a) * m * (1 - n.strand * .22) + n.scatter * (o.band + s * .1)) * i, v = o.light * X(0, .1, r) * (1 - X(.25, 1, r) * h) * (1 - X(.86, .98, r)), y = n.size;
			if (o.focus > .01) {
				let e = Math.exp(-(((r - g) / .17) ** 2));
				v = v * (1 - o.focus) + o.focus * X(0, .1, r) * (1 - X(.85, 1, r)) * (.2 + e * .8), y *= 1 + o.focus * e * .45, _ *= 1 + o.focus * (e * .9 - .35);
			}
			v *= .8 + .2 * Math.sin(c * 1.7 + n.blink);
			let b = l[n.strand];
			if (!b || v < .02) continue;
			let x = f * y * (1 + s * .25) * 1.45;
			e.globalAlpha = V(v), e.drawImage(b, r * t - x, u + Math.max(-1, Math.min(1, _)) * p - x, x * 2, x * 2);
		}
		e.globalAlpha = 1;
	}
};
//#endregion
//#region src/components/voice/VoiceWave.tsx
function Z(e, t) {
	let n = getComputedStyle(e), r = n.color || "currentColor";
	if (t === "current") return {
		main: r,
		second: r,
		off: r
	};
	let i = (e) => n.getPropertyValue(e).trim() || r;
	return {
		main: i("--color-primary"),
		second: i("--color-info"),
		off: i("--color-text-tertiary")
	};
}
var ke = 500;
function Ae({ state: n = "rest", level: r, width: i, height: a, tone: o = "theme", label: s, className: c, "data-testid": l = "voice-wave" }) {
	let u = T(null), d = e(), f = T(r);
	f.current = r;
	let p = T(null);
	p.current ??= new Oe(n);
	let m = T(() => {});
	S(() => {
		let e = u.current, t = e?.getContext("2d"), n = p.current;
		if (!e || !t || !n) return;
		let r = null, i = typeof IntersectionObserver > "u", a = {
			width: 0,
			height: 0,
			ratio: 1
		}, s = Z(e, o), c = 0, l = 0, h = () => {
			let t = Math.min(2, globalThis.devicePixelRatio || 1);
			a = {
				width: e.clientWidth,
				height: e.clientHeight,
				ratio: t
			};
			let n = Math.max(1, Math.round(a.width * t)), r = Math.max(1, Math.round(a.height * t));
			e.width !== n && (e.width = n), e.height !== r && (e.height = r);
		}, g = () => {
			a.width > 0 && a.height > 0 && n.draw(t, a.width, a.height, a.ratio, s);
		}, _ = () => {
			r?.(), r = null, n.pause();
		}, v = (t) => {
			n.state === "rest" && t - l < 28 || (l = t, t - c > ke && (s = Z(e, o), c = t), n.advance(t, ye(f.current)), g(), n.settled && _());
		}, y = () => {
			if (!i) {
				_();
				return;
			}
			if (s = Z(e, o), d) {
				_(), n.still(), g();
				return;
			}
			if (n.settled) {
				_(), g();
				return;
			}
			r ??= xe(v);
		};
		m.current = y;
		let b = new ResizeObserver(() => {
			h(), i && g();
		});
		b.observe(e);
		let x = typeof IntersectionObserver > "u" ? null : new IntersectionObserver((e) => {
			i = e[e.length - 1]?.isIntersecting ?? !0, y();
		});
		x?.observe(e);
		let S = new MutationObserver(() => {
			i && !r && y();
		});
		for (let e of [document.documentElement, document.body]) S.observe(e, {
			attributes: !0,
			attributeFilter: [
				"class",
				"data-theme",
				"style"
			]
		});
		return h(), y(), () => {
			_(), b.disconnect(), x?.disconnect(), S.disconnect(), m.current = () => {};
		};
	}, [d, o]), w(() => {
		p.current && (p.current.state = n), m.current();
	}, [n]);
	let h = i === void 0 && a === void 0 ? void 0 : {
		...i === void 0 ? {} : { width: i },
		...a === void 0 ? {} : { height: a }
	};
	return /* @__PURE__ */ O("canvas", {
		ref: u,
		"data-testid": l,
		"data-state": n,
		"data-motion": d ? "still" : "moving",
		...s ? {
			role: "img",
			"aria-label": s
		} : { "aria-hidden": !0 },
		style: h,
		className: t("block pointer-events-none", i === void 0 && "w-full", a === void 0 && "h-full", c)
	});
}
//#endregion
//#region src/components/voice/voiceBubbleEngine.ts
var je = (e) => Math.min(1, Math.max(0, e)), Q = (e) => {
	let t = je(e);
	return t * t * (3 - 2 * t);
}, Me = (e, t) => 1 - Math.exp(-e / t), Ne = (e, t) => (e + t + Math.sqrt((e - t) ** 2 + 900)) / 2;
function Pe(e) {
	let t = Math.round(Math.min(220, 15 + e * .108));
	return {
		quiet: t,
		loud: Math.round(t * .8)
	};
}
var $ = 96, Fe = .58, Ie = /* @__PURE__ */ new Map();
function Le(e) {
	let t = Ie.get(e);
	if (t) return t;
	let n = document.createElement("canvas");
	n.width = $, n.height = $;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = $ / 2, a = r.createRadialGradient(i, i, 0, i, i, i);
	return a.addColorStop(0, "rgba(0,0,0,0.4)"), a.addColorStop(Fe * .6, "rgba(0,0,0,0.44)"), a.addColorStop(Fe * .86, "rgba(0,0,0,0.47)"), a.addColorStop(Fe * 1.16, "rgba(0,0,0,0.13)"), a.addColorStop(1, "rgba(0,0,0,0)"), r.fillStyle = a, r.fillRect(0, 0, $, $), r.globalCompositeOperation = "source-in", r.fillStyle = e, r.fillRect(0, 0, $, $), Ie.size > 20 && Ie.clear(), Ie.set(e, n), n;
}
function Re(e, t) {
	let n = Math.imul(e, 374761393) + Math.imul(t, 668265263);
	return n = Math.imul(n ^ n >>> 13, 1274126177), ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function ze(e, t) {
	let [n, r] = [Math.floor(e), Math.floor(t)], [i, a] = [Q(e - n), Q(t - r)], o = Re(n, r) * (1 - i) + Re(n + 1, r) * i, s = Re(n, r + 1) * (1 - i) + Re(n + 1, r + 1) * i;
	return o * (1 - a) + s * a;
}
function Be(e, t) {
	let n = Math.min(t * .2, 380);
	return Math.exp(-((Math.max(0, Math.min(e, t - e)) / n) ** 1.5));
}
function Ve(e, t, n, r, i) {
	let a = i * .84 * Math.min(1, .6 + r / 2800), o = Math.min(a, i * .3), s = .68 * ze(e / 300 + 40, t * .19) + .32 * ze(e / 150 + 90, t * .24);
	return (o + (a - o) * Be(e, r)) * (.8 + .36 * s) * (.9 + .16 * n);
}
var He = 16, Ue = 6, We = .86, Ge = .6, Ke = 1.4, qe = 4.5, Je = .5, Ye = 1.6, Xe = class {
	bubbles = [];
	thread = null;
	threadAfter = 1.5;
	next = Se(23);
	time = 0;
	last = 0;
	rising = 0;
	level = 0;
	shape = 0;
	think = 0;
	crossing = 0;
	light = 1;
	flames = /* @__PURE__ */ new Float32Array();
	width = 0;
	height = 0;
	room = {
		middle: 0,
		half: 0,
		top: 0
	};
	coarse = null;
	mood = "hear";
	words = null;
	ceiling(e) {
		return this.height * (.42 + .58 * Be(e, this.width));
	}
	place(e) {
		let { next: t, width: n } = this, r = Math.min(n * .26, 460) * t() ** 1.2;
		e.x = t() < .45 ? t() * n : t() < .5 ? r : n - r, e.speed = (5 + t() * 5) * (1 + 1.1 * Be(e.x, n)), e.size = 7 + t() ** 1.5 * 18, e.y = -e.size, e.hue = Math.floor(t() * 3), e.sway = 5 + t() * 9, e.rate = Math.PI * 2 / (9 + t() * 8), e.turn = t() * Math.PI * 2, e.top = .65 + .35 * t();
	}
	resize(e, t) {
		if (e === this.width && t === this.height) return;
		this.width = e, this.height = t, this.flames = new Float32Array(Math.ceil(Math.max(1, e) / He) + 2), this.coarse = null, this.thread = null;
		let n = Pe(e);
		this.bubbles = Array.from({ length: n.quiet + n.loud }, (e, t) => {
			let r = { loud: t < n.quiet ? 0 : .1 + .5 * this.next() };
			return this.place(r), r.y = this.next() * this.ceiling(r.x), r;
		}), this.settle();
	}
	settle() {
		this.followWords(1), this.takeShape();
	}
	followWords(e) {
		let { words: t, room: n, width: r } = this, i = t ? {
			middle: (t.left + t.right) / 2,
			half: (t.right - t.left) / 2,
			top: t.top
		} : {
			middle: r / 2,
			half: Math.min(r * .3, 140),
			top: 52
		};
		n.middle += (i.middle - n.middle) * e, n.half += (i.half - n.half) * e, n.top += (i.top - n.top) * e;
	}
	overWords(e, t = 260) {
		return 1 - Q((Math.abs(e - this.room.middle) - this.room.half) / t);
	}
	takeShape() {
		let { flames: e, width: t, height: n, time: r, shape: i } = this;
		for (let a = 0; a < e.length; a++) {
			let o = a * He, s = Ve(o, r, i, t, n) * (1 + .2 * this.passing(o)), c = this.overWords(o, Math.max(260, t * .32)), l = c > .001 ? s + (Ne(s, this.room.top * 2.4) - s) * c : s;
			e[a] = Math.min(n, l);
		}
	}
	flameAt(e) {
		let { flames: t } = this, n = Math.min(t.length - 1.001, Math.max(0, e / He)), r = Math.floor(n);
		return t[r] + (t[r + 1] - t[r]) * (n - r);
	}
	passing(e) {
		if (this.think < .004) return 0;
		let t = (this.crossing * 1.8 - .4) * this.width;
		return this.think * Math.exp(-(((e - t) / (this.width * .17)) ** 2));
	}
	advance(e, t) {
		let n = this.last ? Math.min(.05, Math.max(0, e - this.last) / 1e3) : 0;
		this.last = e, this.time += n, this.rising += ((this.mood === "hear" ? t : 0) - this.rising) * Me(n, Ge / 2), this.level += (this.rising - this.level) * Me(n, Ge / 2), this.shape += (this.level - this.shape) * Me(n, Ke), this.think += (+(this.mood === "think") - this.think) * Me(n, .45), this.light += ((this.mood === "settle" ? .6 : 1) - this.light) * Me(n, .8), this.crossing = this.mood === "think" || this.think > .02 ? (this.crossing + n / qe) % 1 : .12, this.followWords(Me(n, .45)), this.takeShape();
		let r = n * (1 + .45 * this.level) * (.75 + .25 * this.light);
		for (let e of this.bubbles) e.y += e.speed * r, e.y > this.ceiling(e.x) && this.place(e);
		this.spin();
	}
	spot(e) {
		let { width: t, time: n } = this, r = (e.x < t / 2 ? 1 : -1) * Be(e.x, t) * e.y * .14;
		return e.x + Math.sin(n * e.rate + e.turn) * e.sway + r + 14 * this.passing(e.x);
	}
	lightOf(e, t) {
		let n = this.flameAt(t), r = e.y / (n * e.top);
		if (r >= 1) return 0;
		let i = e.loud ? Q((this.level - e.loud + .2) / .4) : 1;
		if (i === 0) return 0;
		let a = e.y < this.room.top + 60 ? this.overWords(t) * (1 - Q((e.y - this.room.top) / 60)) : 0;
		return i * Q((e.y + e.size) / 46) * (1 - Q((r - .45) / .55)) * (1 - .8 * a);
	}
	spin() {
		if (this.thread) {
			this.time - this.thread.born > Ye && (this.thread = null, this.threadAfter = this.time + 3 + this.next() * 3);
			return;
		}
		if (this.level < .36 || this.time < this.threadAfter) return;
		this.threadAfter = this.time + .3;
		let e = this.bubbles.map((e) => ({
			b: e,
			x: this.spot(e)
		})).filter(({ b: e, x: t }) => this.lightOf(e, t) > .35 && this.overWords(t) < .05), t = e[Math.floor(this.next() * e.length)];
		if (!t) return;
		let n = [t], r = t.x < this.width / 2 ? 1 : -1;
		for (; n.length < 4;) {
			let t = n[n.length - 1], i = e.map((e) => ({
				c: e,
				along: (e.x - t.x) * r,
				up: Math.abs(e.b.y - t.b.y)
			})).filter(({ along: e, up: t }) => e > 26 && e < 120 && t < e * .8).sort((e, t) => e.along + e.up - t.along - t.up)[0];
			if (!i) break;
			n.push(i.c);
		}
		n.length > 2 && (this.thread = {
			path: n.map(({ b: e }) => e),
			born: this.time
		});
	}
	draw(e, t, n) {
		let { width: r, height: i, level: a, light: o } = this;
		e.setTransform(t, 0, 0, t, 0, 0), e.globalAlpha = 1, e.clearRect(0, 0, r, i), this.drawGround(e, n.ground);
		let s = n.hues.map(Le);
		for (let t of this.bubbles) {
			let n = s[t.hue];
			if (!n) continue;
			let r = this.spot(t), c = this.passing(r), l = this.lightOf(t, r) * o * (.44 + .2 * a + .4 * c);
			if (l < .004) continue;
			let u = t.size * (1 - .35 * Q(t.y / i)) * (1 + .12 * a + .12 * c) / 2 / Fe;
			e.globalAlpha = je(l), e.drawImage(n, r - u, i - t.y - u, u * 2, u * 2);
		}
		this.thread && this.drawThread(e, this.thread, n.core), e.globalAlpha = 1;
	}
	drawGround(e, t) {
		let { width: n, height: r } = this, i = Math.ceil(n / He) + 1, a = Math.ceil(r / Ue) + 1;
		if (!this.coarse || this.coarse.color !== t) {
			let e = document.createElement("canvas");
			e.width = i, e.height = a;
			let n = e.getContext("2d");
			if (!n) return;
			n.fillStyle = t, n.fillRect(0, 0, i, a), this.coarse = {
				canvas: e,
				context: n,
				image: n.getImageData(0, 0, i, a),
				color: t
			};
		}
		let { canvas: o, context: s, image: c } = this.coarse;
		for (let e = 0; e < i; e++) {
			let t = this.flames[e], n = this.overWords(e * He), r = 255 * (We + .08999999999999997 * n), o = .08 + .2 * n;
			for (let n = 0; n < a; n++) {
				let s = (a - 1 - n) * Ue / t;
				c.data[(n * i + e) * 4 + 3] = r * (1 - Q((s - o) / (1 - o))) ** 1.25;
			}
		}
		s.putImageData(c, 0, 0), e.imageSmoothingEnabled = !0, e.drawImage(o, .5, .5, i - 1, a - 1, 0, r - (a - 1) * Ue, (i - 1) * He, (a - 1) * Ue);
	}
	drawThread(e, t, n) {
		let r = this.time - t.born, i = t.path.map((e) => [this.spot(e), this.height - e.y]);
		e.globalAlpha = .2 * this.light * Q(r / Je) * Q((Ye - r) / Je), e.strokeStyle = n, e.lineWidth = 1, e.lineCap = "round", e.beginPath(), e.moveTo(...i[0]);
		for (let t = 1; t < i.length - 1; t++) {
			let [n, r] = i[t], [a, o] = t === i.length - 2 ? i[t + 1] : [(n + i[t + 1][0]) / 2, (r + i[t + 1][1]) / 2];
			e.quadraticCurveTo(n, r, a, o);
		}
		e.stroke();
	}
}, Ze = 600, Qe = 1.5, $e = {
	listening: "hear",
	thinking: "think",
	speaking: "settle",
	rest: "settle",
	off: "settle"
};
function et(e) {
	let t = getComputedStyle(e), n = (e) => t.getPropertyValue(e).trim() || t.color;
	return {
		ground: n("--uic-voice-ground"),
		hues: [
			n("--uic-bubble-grey"),
			n("--uic-bubble-slate"),
			n("--uic-bubble-stone")
		],
		core: n("--uic-bubble-core")
	};
}
function tt({ state: e, level: t, textRef: n, still: r, resting: i }) {
	let a = T(null), o = T(null), s = T(null), c = T({
		state: e,
		level: t,
		resting: i
	});
	return c.current = {
		state: e,
		level: t,
		resting: i
	}, S(() => {
		let e = o.current, t = e?.getContext("2d");
		if (!e || !t) return;
		let n = new Xe();
		a.current = n;
		let i = et(e), l = 1, u = () => {
			l = Math.min(Qe, globalThis.devicePixelRatio || 1), e.width = Math.max(1, Math.round(e.clientWidth * l)), e.height = Math.max(1, Math.round(e.clientHeight * l)), n.resize(e.clientWidth, e.clientHeight), r && d();
		}, d = () => {
			n.settle(), n.draw(t, l, i);
		};
		s.current = r ? d : null, u();
		let f = typeof ResizeObserver > "u" ? null : new ResizeObserver(u);
		f?.observe(e);
		let p = r ? null : xe((e) => {
			let { resting: r, state: a, level: o } = c.current;
			n.mood = r ? "settle" : $e[a], n.advance(e, r ? 0 : ye(o)), n.draw(t, l, i);
		});
		return () => {
			p?.(), f?.disconnect();
		};
	}, [r]), S(() => {
		let e = a.current, t = o.current?.getBoundingClientRect(), r = n.current?.getBoundingClientRect();
		e && (e.words = t && r ? {
			left: r.left - t.left,
			right: r.right - t.left,
			top: t.bottom - r.top
		} : null, s.current?.());
	}), /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ O("div", {
		"aria-hidden": "true",
		className: "absolute inset-0 uic-voice-overlay-blur"
	}), /* @__PURE__ */ O("canvas", {
		ref: o,
		"aria-hidden": "true",
		"data-testid": "voice-overlay-bubbles",
		className: "absolute inset-0 block w-full h-full uic-voice-overlay-field"
	})] });
}
function nt({ state: n, level: r, words: i = "", answer: a = null, card: o = null, height: s, className: c, "data-testid": l = "voice-overlay" }) {
	let u = n === "listening" || n === "thinking" || n === "speaking", d = o != null && o !== !1, f = u || d, [p, m] = E(f), h = e();
	S(() => {
		if (f) {
			m(!0);
			return;
		}
		let e = setTimeout(() => m(!1), Ze);
		return () => clearTimeout(e);
	}, [f]);
	let g = T(null), _ = T({
		words: "",
		answer: null
	});
	f && (_.current = u || !d ? {
		words: i,
		answer: a
	} : {
		words: "",
		answer: a
	});
	let v = _.current, y = v.answer?.trim() || null, b = y ?? v.words.trim(), x = s == null ? void 0 : { height: s };
	if (!f && !p) return null;
	let C = b && /* @__PURE__ */ k("p", {
		ref: g,
		"data-testid": y ? "voice-overlay-answer" : "voice-overlay-words",
		"data-settled": !y && n !== "listening" ? "" : void 0,
		...y ? {
			role: "status",
			"data-answer": ""
		} : {},
		className: "uic-voice-overlay-text relative m-0 max-w-[min(56rem,100%)] text-center text-balance font-mono font-normal text-base leading-6",
		children: [y ? /* @__PURE__ */ O("span", { children: y }) : b.split(/\s+/).map((e, t) => /* @__PURE__ */ k("span", {
			className: "uic-voice-overlay-word",
			children: [t > 0 ? " " : "", e]
		}, `${t}-${e}`)), !y && n === "listening" && /* @__PURE__ */ O("span", {
			"aria-hidden": "true",
			className: "uic-voice-overlay-caret"
		})]
	}, y ? "answer" : "words"), w = /* @__PURE__ */ k("div", {
		"data-testid": l,
		"data-state": f ? n : "leaving",
		...d ? { "data-asks": "" } : {},
		"data-motion": h ? "still" : "moving",
		className: t("uic-voice-overlay absolute inset-x-0 bottom-0 z-20 h-[min(34%,26rem)] overflow-hidden pointer-events-none", !f && "uic-voice-overlay-out", c),
		style: x,
		children: [/* @__PURE__ */ O(tt, {
			state: n,
			level: r,
			textRef: g,
			still: h,
			resting: d
		}), !d && /* @__PURE__ */ O("div", {
			className: "absolute inset-x-0 bottom-0 flex justify-center px-4 pb-7",
			children: C
		})]
	});
	return d ? /* @__PURE__ */ k(D, { children: [w, /* @__PURE__ */ k("div", {
		"data-testid": `${l}-card`,
		"data-takes-escape": "",
		className: "uic-voice-overlay uic-voice-overlay-card absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-7 pointer-events-none",
		children: [C && /* @__PURE__ */ O("div", {
			className: "rounded-md px-2.5 py-0.5 bg-(--uic-voice-ground)",
			children: C
		}), /* @__PURE__ */ O("div", {
			className: "w-full max-w-[34rem] max-h-[60vh] overflow-y-auto rounded-md p-0.5 pointer-events-auto",
			children: o
		})]
	})] }) : w;
}
//#endregion
//#region src/components/voice/VoiceHoldButton.tsx
var rt = {
	off: "Voice off",
	rest: "",
	listening: "Listening",
	thinking: "Thinking",
	speaking: "Speaking"
}, it = {
	sm: {
		button: "h-6.5 px-1",
		wave: "w-9 h-6",
		text: "text-xs"
	},
	md: {
		button: "h-8 px-2",
		wave: "w-11 h-7",
		text: "text-xs"
	},
	lg: {
		button: "h-11 px-3",
		wave: "w-16 h-10",
		text: "text-sm"
	}
}, at = () => typeof performance > "u" ? Date.now() : performance.now(), ot = () => H(at());
function st({ state: e = "rest", level: n, onHoldStart: r, onHoldEnd: i, label: a = "Hold to talk", showLabel: o = !1, size: s = "sm", simulate: c = !1, disabled: l = !1, disabledReason: u, className: d, "data-testid": f = "voice-hold-button" }) {
	let [p, m] = E(!1), [h, g] = E(null), _ = T(null), v = T([]), y = T({
		onHoldStart: r,
		onHoldEnd: i
	});
	y.current = {
		onHoldStart: r,
		onHoldEnd: i
	};
	let b = x(() => {
		v.current.forEach(clearTimeout), v.current = [];
	}, []), C = x((e) => {
		_.current || (_.current = {
			source: e,
			at: at()
		}, b(), g(null), m(!0), y.current.onHoldStart?.(e));
	}, [b]), w = x((e) => {
		let t = _.current;
		t && (_.current = null, m(!1), y.current.onHoldEnd?.({
			cancelled: e,
			heldMs: Math.round(at() - t.at),
			source: t.source
		}), c && !e && (g("thinking"), v.current = [setTimeout(() => g("speaking"), 1400), setTimeout(() => g(null), 4200)]));
	}, [c]);
	S(() => {
		l && w(!0);
	}, [l, w]);
	let A = T(w);
	A.current = w, S(() => () => {
		A.current(!0), b();
	}, [b]);
	let ee = (e) => {
		if (e.key === "Escape" && _.current) {
			e.preventDefault(), e.stopPropagation(), w(!0);
			return;
		}
		e.key !== " " && e.key !== "Enter" || e.metaKey || e.ctrlKey || e.altKey || (e.preventDefault(), !e.repeat && !l && C("keyboard"));
	}, j = (e) => {
		(e.key === " " || e.key === "Enter") && (e.preventDefault(), _.current?.source === "keyboard" && w(!1));
	}, te = (e) => {
		e.button !== 0 || l || (e.currentTarget.setPointerCapture?.(e.pointerId), C("pointer"));
	}, M = (e) => () => {
		_.current?.source === "pointer" && w(e);
	}, N = p ? "listening" : h ?? e, P = rt[N], F = it[s], I = N === "listening" || N === "thinking" || N === "speaking", ne = c ? ot : n;
	return /* @__PURE__ */ k(D, { children: [/* @__PURE__ */ k("button", {
		"data-ui-part": "",
		type: "button",
		"data-testid": f,
		"data-state": N,
		disabled: l,
		"aria-label": a,
		"aria-pressed": p,
		title: l && u ? u : `${a} · hold Space when focused`,
		onKeyDown: ee,
		onKeyUp: j,
		onBlur: () => w(!0),
		onPointerDown: te,
		onPointerUp: M(!1),
		onPointerCancel: M(!0),
		onLostPointerCapture: M(!0),
		onContextMenu: (e) => {
			_.current && e.preventDefault();
		},
		onClick: (e) => {
			e.detail === 0 && (_.current ? w(!1) : C("click"));
		},
		className: t("shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md border cursor-pointer select-none touch-none transition-colors", "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary", "disabled:opacity-40 disabled:cursor-not-allowed", I ? "border-primary-border bg-primary-bg text-primary-fg" : "border-transparent bg-transparent text-text-secondary hover:bg-surface-hover", F.button, d),
		children: [/* @__PURE__ */ O(Ae, {
			state: l ? "off" : N,
			...ne === void 0 ? {} : { level: ne },
			className: t("shrink-0", F.wave)
		}), o && /* @__PURE__ */ O("span", {
			"aria-hidden": "true",
			className: t("font-medium whitespace-nowrap", F.text),
			children: P || a
		})]
	}), /* @__PURE__ */ O("span", {
		role: "status",
		className: "sr-only",
		children: I ? P : ""
	})] });
}
//#endregion
export { te as VOICE_CHOICE_MAX, j as VOICE_NOTE_MAX, A as VOICE_PHASES, ee as VOICE_PHASE_LABEL, le as VOICE_SHEET_QUERY, _e as VOICE_WAVE_STATES, F as VoiceActivityRing, re as VoiceChoiceCard, oe as VoiceConfirmCard, ge as VoiceDock, st as VoiceHoldButton, nt as VoiceOverlay, ce as VoiceTurnStrip, Ae as VoiceWave, H as simulateVoiceLevel, ve as voiceWaveState };
