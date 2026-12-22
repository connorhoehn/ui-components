import { t as e } from "./usePrefersReducedMotion-Cllucr7i.js";
import { f as t, n } from "./Button-CNs6s-fA.js";
import { n as r, t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./Text-CNzUNZwm.js";
import { t as o } from "./IconButton-DBa7thdk.js";
import { F as s, X as c } from "./Icons-CnBzfq1Z.js";
import { a as l, i as u, t as d, u as f } from "./MediaIcons-_ai5Til2.js";
import { t as p } from "./Input-CGBClXJ7.js";
import { t as m } from "./InlinePopover-DdtJXDV7.js";
import { t as h } from "./DropdownMenu-g9hDTieS.js";
import { t as g } from "./SegmentedControl-D7-TfTie.js";
import { t as _ } from "./StatusPill-BP2K7-iT.js";
import { t as v } from "./Switch-DPa1l17s.js";
import { t as y } from "./DotMeter-DmKV4V_H.js";
import { useCallback as b, useEffect as x, useId as S, useLayoutEffect as C, useRef as w, useState as T } from "react";
import { Fragment as E, jsx as D, jsxs as O } from "react/jsx-runtime";
//#region src/components/voice/voiceTypes.ts
var k = [
	"off",
	"connecting",
	"listening",
	"thinking",
	"executing",
	"speaking",
	"confirming",
	"ended",
	"unavailable"
], A = {
	off: "Voice off",
	connecting: "Connecting",
	listening: "Listening",
	thinking: "Thinking",
	executing: "Working",
	speaking: "Speaking",
	confirming: "Confirm",
	ended: "Ended",
	unavailable: "Unavailable"
}, j = 200, ee = 10;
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
	return /* @__PURE__ */ O("svg", {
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
			r === "speaking" && /* @__PURE__ */ D("circle", {
				cx: "12",
				cy: "12",
				r: "11",
				strokeWidth: 1,
				strokeOpacity: f,
				className: "motion-safe:animate-pulse",
				"data-part": "halo"
			}),
			/* @__PURE__ */ D("circle", {
				cx: "12",
				cy: "12",
				r: "8",
				strokeWidth: d,
				strokeDasharray: u ? "30 21" : void 0,
				strokeOpacity: r === "off" || r === "ended" || r === "unavailable" ? .6 : 1,
				"data-part": "ring"
			}),
			r === "unavailable" && /* @__PURE__ */ D("line", {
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
function te(e) {
	if (typeof document > "u" || !e) return !1;
	let t = document.activeElement;
	return t && e.contains(t) ? !1 : !I(t);
}
//#endregion
//#region src/components/voice/VoiceChoiceCard.tsx
function L(e) {
	let { choice: t } = e;
	return /* @__PURE__ */ D(ne, { ...e }, t.requestId ?? t.title);
}
function ne({ choice: e, handleEscape: o = !0, autoFocus: s = !0, compact: c = !1, className: l, "data-testid": u = "voice-choice-card" }) {
	let d = w(null), f = e.candidates.slice(0, 10), p = f.length, m = (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= p, [h, g] = T(m(e.ordinal) ? e.ordinal - 1 : 0);
	x(() => {
		s && te(d.current) && d.current?.focus();
	}, [s]);
	let v = w(void 0), y = w(e.onChoose);
	y.current = e.onChoose, x(() => {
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
	return /* @__PURE__ */ O(r, {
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
			/* @__PURE__ */ D(a, {
				size: c ? "xs" : "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				children: e.title
			}),
			/* @__PURE__ */ D(r, {
				gap: "xs",
				role: "listbox",
				"aria-label": e.title,
				children: f.map((n, o) => {
					let s = o === h;
					return /* @__PURE__ */ O("div", {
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
						children: [/* @__PURE__ */ D(a, {
							size: "xs",
							weight: "semibold",
							tone: "secondary",
							tabular: !0,
							children: o + 1
						}), /* @__PURE__ */ O(r, {
							gap: "xs",
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ O(i, {
								gap: "sm",
								wrap: !1,
								className: "min-w-0",
								children: [/* @__PURE__ */ D(a, {
									size: c ? "xs" : "sm",
									weight: "medium",
									tone: "primary",
									className: "min-w-0 truncate",
									children: n.title
								}), n.kind ? /* @__PURE__ */ D(_, {
									size: "sm",
									tone: "neutral",
									label: n.kind
								}) : null]
							}), n.subtitle ? /* @__PURE__ */ D(a, {
								size: "xs",
								tone: "tertiary",
								className: "min-w-0 truncate",
								children: n.subtitle
							}) : null]
						})]
					}, o);
				})
			}),
			/* @__PURE__ */ D(i, {
				gap: "sm",
				justify: "end",
				children: /* @__PURE__ */ D(n, {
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
var R = [{
	label: "Approve",
	value: "approve"
}, {
	label: "Reject",
	value: "reject"
}], z = {
	running: "info",
	done: "success",
	refused: "warning",
	failed: "danger"
};
function B(e, t) {
	return typeof e == "function" ? e(t) || "Confirm" : e ?? "Confirm";
}
function re(e) {
	let { pending: t } = e;
	return /* @__PURE__ */ D(ie, { ...e }, t.requestId ?? t.title);
}
function ie({ pending: e, handleEscape: o = !0, autoFocus: s = !0, hint: c, noteDefault: l = e.noteDefault, noteLabel: u = e.noteLabel, noteMaxLength: d = e.noteMaxLength, confirmLabel: f = e.confirmLabel, cancelLabel: m = e.cancelLabel ?? (e.nothingToConfirm ? "Dismiss" : "Cancel"), hideDecisionToggle: h = e.hideDecisionToggle ?? !1, clickOnly: _ = e.clickOnly ?? !1, confirmDisabled: v = e.confirmDisabled ?? !1, submitOnEnter: y = e.submitOnEnter ?? !1, tone: b = "default", className: C, "data-testid": E = "voice-confirm-card" }) {
	let k = S(), A = S(), j = w(null);
	x(() => {
		s && te(j.current) && j.current?.focus();
	}, [s]);
	let [ee, M] = T("");
	x(() => {
		M(e.nothingToConfirm ? `Nothing to confirm: ${e.title}` : `Confirmation needed: ${e.title}`);
	}, [e.title, e.nothingToConfirm]);
	let { fields: N } = e, P = e.nothingToConfirm === !0, F = (e.refusals ?? []).filter(Boolean), I = !P && (!!N || l !== void 0), L = !!N && !h, ne = d && d > 0 ? Math.floor(d) : 200, [z, re] = T(N?.decision ?? "approve"), ie = B(f, z), V = c ?? e.hint ?? (_ && !P ? `Check it, then click ${ie}; say cancel to drop it.` : void 0), [ae, oe] = T(() => (l ?? "").slice(0, ne)), se = () => {
		v || (I ? e.onConfirm({
			decision: z,
			note: ae.trim().slice(0, ne).trim()
		}) : e.onConfirm());
	}, ce = (t) => {
		t.key === "Escape" && o ? (t.stopPropagation(), e.onCancel()) : t.key === "Enter" && I && t.target instanceof HTMLInputElement && (t.preventDefault(), y && se());
	}, H = Array.isArray(e.detail) ? e.detail.filter(Boolean) : e.detail ? [e.detail] : [];
	return /* @__PURE__ */ O(r, {
		ref: j,
		gap: "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": P ? `Nothing to confirm: ${e.title}` : `Confirm: ${e.title}`,
		onKeyDown: ce,
		"data-testid": E,
		"data-click-only": _ ? "" : void 0,
		"data-nothing-to-confirm": P ? "" : void 0,
		"data-confirm-disabled": v && !P ? "" : void 0,
		"data-tone": b,
		className: t("rounded-md border border-solid bg-surface p-3", b === "destructive" ? "border-danger-border" : "border-warning/40", "outline-none focus-visible:ring-2 focus-visible:ring-primary", C),
		children: [
			/* @__PURE__ */ D(a, {
				size: "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				clamp: 2,
				"data-testid": `${E}-title`,
				children: e.title
			}),
			H.length === 1 ? /* @__PURE__ */ D(a, {
				size: "xs",
				tone: "secondary",
				as: "p",
				children: H[0]
			}) : null,
			H.length > 1 ? /* @__PURE__ */ D(r, {
				as: "ul",
				gap: "xs",
				"data-testid": `${E}-detail`,
				className: "m-0 list-none p-0",
				children: H.map((e, t) => /* @__PURE__ */ D(a, {
					size: "xs",
					tone: "secondary",
					as: "li",
					children: e
				}, t))
			}) : null,
			F.length > 0 ? /* @__PURE__ */ O(r, {
				gap: "xs",
				"data-testid": `${E}-refusals`,
				children: [/* @__PURE__ */ D(a, {
					size: "xs",
					weight: "semibold",
					tone: "warning",
					as: "p",
					children: "Not possible"
				}), /* @__PURE__ */ D(r, {
					as: "ul",
					gap: "xs",
					className: "m-0 list-none p-0",
					children: F.map((e, t) => /* @__PURE__ */ D(a, {
						size: "xs",
						tone: "secondary",
						as: "li",
						children: e
					}, t))
				})]
			}) : null,
			I ? /* @__PURE__ */ O(r, {
				gap: "xs",
				children: [
					L ? /* @__PURE__ */ D(g, {
						size: "sm",
						tone: "accent",
						"aria-label": "Decision",
						options: R,
						value: z,
						onChange: (e) => re(e),
						"data-testid": `${E}-decision`
					}) : null,
					u || d ? /* @__PURE__ */ O(i, {
						gap: "sm",
						justify: "between",
						wrap: !1,
						children: [u ? /* @__PURE__ */ D(a, {
							id: A,
							size: "xs",
							weight: "medium",
							tone: "secondary",
							"data-testid": `${E}-note-label`,
							children: u
						}) : /* @__PURE__ */ D(a, {
							"aria-hidden": "true",
							children: ""
						}), d ? /* @__PURE__ */ D(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							"data-testid": `${E}-note-count`,
							children: `${ae.length}/${ne}`
						}) : null]
					}) : null,
					/* @__PURE__ */ D(p, {
						size: "sm",
						value: ae,
						maxLength: ne,
						placeholder: N?.notePlaceholder ?? (N ? "Note (optional)" : void 0),
						"aria-label": u ? void 0 : "Note",
						"aria-labelledby": u ? A : void 0,
						onChange: (e) => oe(e.target.value),
						"data-testid": `${E}-note`
					})
				]
			}) : null,
			/* @__PURE__ */ O(i, {
				gap: "sm",
				justify: "end",
				children: [/* @__PURE__ */ D(n, {
					variant: "secondary",
					size: "sm",
					onClick: e.onCancel,
					"data-testid": `${E}-cancel`,
					children: m
				}), P ? null : /* @__PURE__ */ D(n, {
					variant: b === "destructive" ? "danger-solid" : "primary",
					size: "sm",
					onClick: se,
					disabled: v,
					"aria-describedby": V ? k : void 0,
					"data-testid": `${E}-confirm`,
					children: ie
				})]
			}),
			V ? /* @__PURE__ */ D(a, {
				size: "xs",
				tone: "secondary",
				as: "p",
				id: k,
				clamp: 2,
				"data-testid": `${E}-hint`,
				children: V
			}) : null,
			/* @__PURE__ */ D(a, {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				"data-testid": `${E}-announce`,
				children: ee
			})
		]
	});
}
function V(e) {
	if (typeof e == "string") return e;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function ae({ turns: e, maxVisible: o = 4, onClear: c, pending: l = null, pendingChoice: u = null, size: d = "panel", keepTranscript: f = !1, onKeepTranscriptChange: p, onOpenLog: m, className: h, "data-testid": g = "voice-turn-strip" }) {
	let y = d === "footer", b = S(), x = !y && o > 0 ? e.slice(-o) : e, C = p || m ? /* @__PURE__ */ O(i, {
		gap: "sm",
		justify: "between",
		className: "min-h-7",
		"data-testid": `${g}-extras`,
		children: [p ? /* @__PURE__ */ O(i, {
			gap: "sm",
			children: [/* @__PURE__ */ D(v, {
				size: "sm",
				checked: f,
				onChange: p,
				"aria-labelledby": b,
				"data-testid": `${g}-keep`
			}), /* @__PURE__ */ D(a, {
				id: b,
				size: "xs",
				tone: "secondary",
				children: "Keep transcripts on this device"
			})]
		}) : /* @__PURE__ */ D("span", {}), m ? /* @__PURE__ */ O(n, {
			variant: "ghost",
			size: "sm",
			className: "gap-1.5",
			onClick: m,
			"data-testid": `${g}-log`,
			children: [/* @__PURE__ */ D(s, { size: 16 }), "History"]
		}) : null]
	}) : null;
	return y ? /* @__PURE__ */ O(r, {
		gap: "xs",
		className: t("min-w-0", h),
		"data-testid": g,
		"data-size": "footer",
		children: [
			x.length === 0 && !l && !u ? /* @__PURE__ */ D(a, {
				size: "xs",
				tone: "tertiary",
				className: "min-h-7 leading-7",
				"data-testid": `${g}-empty`,
				children: "Nothing said yet."
			}) : null,
			x.length > 0 ? /* @__PURE__ */ D(r, {
				gap: "none",
				className: "max-h-21 overflow-y-auto",
				"data-testid": `${g}-list`,
				children: x.map((e) => /* @__PURE__ */ O(i, {
					wrap: !1,
					gap: "sm",
					className: "h-7 min-w-0 shrink-0",
					"data-testid": `${g}-turn-${e.id}`,
					"data-role": e.role,
					children: [
						/* @__PURE__ */ D(a, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							className: "shrink-0",
							children: e.role === "you" ? "You" : "Assistant"
						}),
						/* @__PURE__ */ D(a, {
							size: "xs",
							tone: "primary",
							className: "min-w-0 flex-1 truncate",
							title: e.text,
							children: e.text
						}),
						e.toolCalls?.map((t, n) => /* @__PURE__ */ O(i, {
							gap: "xs",
							className: "shrink-0",
							"data-testid": `${g}-tool-${e.id}-${n}`,
							"data-status": t.status,
							children: [/* @__PURE__ */ D(_, {
								size: "sm",
								tone: z[t.status],
								label: t.status
							}), /* @__PURE__ */ D(a, {
								size: "xs",
								tone: "secondary",
								children: t.name
							})]
						}, `${t.name}-${n}`)),
						/* @__PURE__ */ D(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							children: V(e.at)
						})
					]
				}, e.id))
			}) : null,
			l ? /* @__PURE__ */ D(re, { pending: l }) : null,
			u ? /* @__PURE__ */ D(L, {
				choice: u,
				compact: !0
			}) : null,
			C,
			c && e.length > 0 ? /* @__PURE__ */ D(i, {
				justify: "end",
				children: /* @__PURE__ */ D(n, {
					variant: "ghost",
					size: "sm",
					onClick: c,
					"data-testid": `${g}-clear`,
					children: "Clear"
				})
			}) : null
		]
	}) : /* @__PURE__ */ O(r, {
		gap: "sm",
		className: t("min-w-0", h),
		"data-testid": g,
		children: [
			x.length === 0 && !l && !u ? /* @__PURE__ */ D(a, {
				size: "xs",
				tone: "tertiary",
				"data-testid": `${g}-empty`,
				children: "Nothing said yet."
			}) : null,
			x.map((e) => /* @__PURE__ */ O(r, {
				gap: "xs",
				"data-testid": `${g}-turn-${e.id}`,
				"data-role": e.role,
				children: [
					/* @__PURE__ */ O(i, {
						gap: "sm",
						children: [/* @__PURE__ */ D(a, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							children: e.role === "you" ? "You" : "Assistant"
						}), /* @__PURE__ */ D(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							children: V(e.at)
						})]
					}),
					/* @__PURE__ */ D(a, {
						size: "sm",
						tone: "primary",
						as: "p",
						wrap: !0,
						children: e.text
					}),
					e.toolCalls?.map((t, n) => /* @__PURE__ */ O(i, {
						gap: "sm",
						"data-testid": `${g}-tool-${e.id}-${n}`,
						"data-status": t.status,
						children: [
							/* @__PURE__ */ D(_, {
								size: "sm",
								tone: z[t.status],
								label: t.status
							}),
							/* @__PURE__ */ D(a, {
								size: "xs",
								weight: "medium",
								tone: "secondary",
								children: t.name
							}),
							/* @__PURE__ */ D(a, {
								size: "xs",
								tone: "tertiary",
								children: t.summary
							})
						]
					}, `${t.name}-${n}`))
				]
			}, e.id)),
			l ? /* @__PURE__ */ D(re, { pending: l }) : null,
			u ? /* @__PURE__ */ D(L, { choice: u }) : null,
			C,
			c && e.length > 0 ? /* @__PURE__ */ D(i, {
				justify: "end",
				children: /* @__PURE__ */ D(n, {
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
var oe = "(max-width: 39.99rem)";
function se(e, t) {
	let [n, r] = T(() => t && typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(e).matches);
	return x(() => {
		if (!t || typeof window > "u" || typeof window.matchMedia != "function") {
			r(!1);
			return;
		}
		let n = window.matchMedia(e), i = () => r(n.matches);
		return i(), n.addEventListener?.("change", i), () => n.removeEventListener?.("change", i);
	}, [e, t]), n;
}
var ce = "w-md max-w-[calc(100vw-1rem)]", H = "w-auto p-2 shadow-xl", le = {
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
function ue(e) {
	let t = Math.max(0, Math.floor(e));
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
var de = 600, fe = (e) => `$${e.toFixed(2)}`;
function pe({ phase: e, level: p, outputLevel: g, elapsedSeconds: v, budget: S = null, pending: C = null, pendingChoice: E = null, lastLine: k = null, onStart: j, onStop: ee, onMute: M, muted: N = !1, unavailableReason: P, compact: I = !1, size: te = "panel", startLabel: ne = "Voice", transcriptOpen: R = !1, onToggleTranscript: z, onOpenLog: B, turns: ie = [], keepTranscript: V, onKeepTranscriptChange: pe, pulse: me = !1, cardPlacement: he, cardPresentation: U = "auto", density: ge = "default", className: _e, ref: W, "data-testid": G = "voice-dock" }) {
	let [ve, ye] = T(!1);
	x(() => {
		if (!me) return;
		ye(!0);
		let e = setTimeout(() => ye(!1), de);
		return () => clearTimeout(e);
	}, [me]);
	let be = ve ? "motion-safe:animate-[pulse_600ms_ease-out_1]" : void 0, xe = w(null), [Se, Ce] = T(!1);
	x(() => Ce(!0), []);
	let we = b((e) => {
		typeof W == "function" ? W(e) : W && (W.current = e);
	}, [W]), K = e !== "off" && e !== "ended" && e !== "unavailable", Te = Se && !!E, Ee = Se && !!C && !E, q = e === "unavailable" ? P : void 0, J = A[e], Y = te === "footer", X = ge === "compact", De = X && !K && !C && !E, Oe = se(oe, U === "auto"), Z = U === "sheet" || U === "auto" && Oe, ke = Z ? "sheet" : he ?? (Y ? "top-start" : "bottom-start"), Ae = w(null);
	return Ae.current = Z ? xe.current?.closest("footer, [data-uic-footer]") ?? xe.current : xe.current, /* @__PURE__ */ O(r, {
		ref: we,
		gap: "none",
		className: t("min-w-0", _e),
		"data-testid": G,
		"data-phase": e,
		"data-size": te,
		"data-density": ge,
		"data-voice-dock": "",
		children: [R ? /* @__PURE__ */ D("div", {
			className: t("min-w-0 border-0 border-b border-solid border-border", Y ? "px-1 py-1" : "px-2 py-1"),
			"data-testid": `${G}-transcript`,
			children: /* @__PURE__ */ D(ae, {
				turns: ie,
				size: Y ? "footer" : "panel",
				keepTranscript: V,
				onKeepTranscriptChange: pe,
				onOpenLog: B,
				"data-testid": `${G}-strip`
			})
		}) : null, /* @__PURE__ */ O(i, {
			ref: xe,
			wrap: !1,
			gap: "sm",
			className: t("min-w-0", Y ? "px-1" : "px-2 py-1"),
			"data-testid": `${G}-row`,
			children: [
				De ? null : /* @__PURE__ */ D(F, {
					level: p,
					outputLevel: g,
					phase: e,
					size: I || Y ? "sm" : "md",
					"data-testid": `${G}-ring`
				}),
				/* @__PURE__ */ D(a, {
					title: q,
					role: "status",
					"aria-live": "polite",
					className: De ? "sr-only" : void 0,
					"data-testid": `${G}-phase`,
					children: Y ? /* @__PURE__ */ D(a, {
						size: "xs",
						tone: "secondary",
						className: "whitespace-nowrap",
						children: J
					}) : /* @__PURE__ */ D(_, {
						size: "sm",
						tone: le[e],
						label: J
					})
				}),
				!I && k ? /* @__PURE__ */ D(a, {
					size: Y ? "xs" : "sm",
					tone: k.role === "you" ? "secondary" : "primary",
					className: "min-w-0 flex-1 truncate",
					title: k.text,
					"data-testid": `${G}-last-line`,
					"data-role": k.role,
					children: k.text
				}) : /* @__PURE__ */ D(a, {
					className: "min-w-0 flex-1",
					"aria-hidden": "true",
					children: ""
				}),
				!I && S && K ? /* @__PURE__ */ D(y, {
					value: S.holdUsd > 0 ? S.usedUsd / S.holdUsd : 0,
					segments: 5,
					showPercent: !1,
					note: `${fe(S.usedUsd)} of ${fe(S.holdUsd)}`,
					tone: "surface",
					"data-testid": `${G}-budget`
				}) : null,
				K && v !== void 0 ? /* @__PURE__ */ D(a, {
					size: "xs",
					tone: "tertiary",
					tabular: !0,
					"data-testid": `${G}-elapsed`,
					children: ue(v)
				}) : null,
				K && M ? /* @__PURE__ */ D(o, {
					"aria-label": N ? "Unmute microphone" : "Mute microphone",
					"aria-pressed": N,
					size: "sm",
					variant: "ghost",
					icon: D(N ? l : u, { size: 16 }),
					onClick: M,
					"data-testid": `${G}-mute`
				}) : null,
				X && (z || B) ? /* @__PURE__ */ D(h, {
					trigger: /* @__PURE__ */ D(c, { size: 16 }),
					triggerLabel: "More voice controls",
					triggerTitle: "More voice controls",
					triggerVariant: "link",
					triggerTestId: `${G}-overflow`,
					align: "end",
					"data-testid": `${G}-overflow-menu`,
					sections: [{ items: [...z ? [{
						label: R ? "Hide transcript" : "Show transcript",
						icon: /* @__PURE__ */ D(d, { size: 16 }),
						checked: R,
						onSelect: z,
						"data-testid": `${G}-cc`
					}] : [], ...B ? [{
						label: "Open voice history",
						icon: /* @__PURE__ */ D(s, { size: 16 }),
						onSelect: B,
						"data-testid": `${G}-history`
					}] : []] }]
				}) : null,
				!X && z ? /* @__PURE__ */ D(o, {
					"aria-label": R ? "Hide transcript" : "Show transcript",
					"aria-pressed": R,
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ D(d, { size: 16 }),
					onClick: z,
					"data-testid": `${G}-cc`
				}) : null,
				!X && B ? /* @__PURE__ */ D(o, {
					"aria-label": "Open voice history",
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ D(s, { size: 16 }),
					onClick: B,
					"data-testid": `${G}-history`
				}) : null,
				Y ? K ? /* @__PURE__ */ O(n, {
					variant: "ghost",
					size: "sm",
					"aria-label": "End voice session",
					className: t("gap-1.5", be),
					"data-pulse": ve ? "" : void 0,
					onClick: ee,
					"data-testid": `${G}-stop`,
					children: [/* @__PURE__ */ D(f, {
						size: 16,
						className: "text-danger"
					}), "End"]
				}) : /* @__PURE__ */ O(n, {
					variant: "ghost",
					size: "sm",
					"aria-label": "Start voice session",
					className: t("gap-1.5", be),
					"data-pulse": ve ? "" : void 0,
					disabled: e === "unavailable" || !j,
					title: q,
					onClick: j,
					"data-testid": `${G}-start`,
					children: [/* @__PURE__ */ D(u, { size: 16 }), ne]
				}) : K ? /* @__PURE__ */ D(o, {
					"aria-label": "End voice session",
					size: "sm",
					variant: "danger",
					className: be,
					"data-pulse": ve ? "" : void 0,
					icon: /* @__PURE__ */ D(f, { size: 16 }),
					onClick: ee,
					"data-testid": `${G}-stop`
				}) : /* @__PURE__ */ D(o, {
					"aria-label": "Start voice session",
					size: "sm",
					variant: "primary",
					className: be,
					"data-pulse": ve ? "" : void 0,
					icon: /* @__PURE__ */ D(u, { size: 16 }),
					disabled: e === "unavailable" || !j,
					title: q,
					onClick: j,
					"data-testid": `${G}-start`
				}),
				C ? /* @__PURE__ */ D(m, {
					trigger: Ae,
					open: Ee,
					onClose: C.onCancel,
					placement: ke,
					avoidKeepouts: !Z,
					className: Z ? H : ce,
					"aria-label": `Confirm: ${C.title}`,
					kind: "voice-confirm",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${G}-pending`,
					children: /* @__PURE__ */ D(re, {
						pending: C,
						handleEscape: !1
					})
				}) : null,
				E ? /* @__PURE__ */ D(m, {
					trigger: Ae,
					open: Te,
					onClose: E.onCancel,
					placement: ke,
					avoidKeepouts: !Z,
					className: Z ? H : ce,
					"aria-label": `Choose: ${E.title}`,
					kind: "voice-choice",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${G}-pending-choice`,
					children: /* @__PURE__ */ D(L, {
						choice: E,
						handleEscape: !1,
						compact: Y
					})
				}) : null
			]
		})]
	});
}
//#endregion
//#region src/components/voice/voiceWaveEngine.ts
var me = [
	"off",
	"rest",
	"listening",
	"thinking",
	"speaking"
];
function he(e) {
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
var U = (e) => Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0, ge = (e) => e === void 0 ? 0 : U(typeof e == "function" ? e() : e);
function _e(e) {
	let t = e / 1e3;
	return U(U(.62 + .75 * Math.sin(t * 1.35)) * (.55 + .3 * Math.sin(t * 13.1) + .2 * Math.sin(t * 7.7 + 1.3)));
}
var W = /* @__PURE__ */ new Set(), G = 0;
function ve(e) {
	G = 0;
	for (let t of [...W]) t(e);
	ye();
}
function ye() {
	G || W.size === 0 || typeof document < "u" && document.hidden || (G = requestAnimationFrame(ve));
}
var be = !1;
function xe(e) {
	return !be && typeof document < "u" && (be = !0, document.addEventListener("visibilitychange", ye)), W.add(e), ye(), () => {
		W.delete(e), W.size === 0 && G && (cancelAnimationFrame(G), G = 0);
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
var we = 3;
function K(e) {
	let t = Se(7);
	return Array.from({ length: e }, (n, r) => ({
		u: (r + t()) / e,
		strand: r % we,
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
}, Ee = .6, q = /* @__PURE__ */ new Map(), J = 32;
function Y(e) {
	let t = q.get(e);
	if (t) return t;
	let n = document.createElement("canvas");
	n.width = J, n.height = J;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = r.createRadialGradient(J / 2, J / 2, 0, J / 2, J / 2, J / 2);
	return i.addColorStop(0, "rgba(0,0,0,1)"), i.addColorStop(.45, "rgba(0,0,0,0.85)"), i.addColorStop(1, "rgba(0,0,0,0)"), r.fillStyle = i, r.fillRect(0, 0, J, J), r.globalCompositeOperation = "source-in", r.fillStyle = e, r.fillRect(0, 0, J, J), q.size > 40 && q.clear(), q.set(e, n), n;
}
var X = (e, t, n) => {
	let r = U((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, De = class {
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
		this.dots.length !== a && (this.dots = K(a));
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
			e.globalAlpha = U(v), e.drawImage(b, r * t - x, u + Math.max(-1, Math.min(1, _)) * p - x, x * 2, x * 2);
		}
		e.globalAlpha = 1;
	}
};
//#endregion
//#region src/components/voice/VoiceWave.tsx
function Oe(e, t) {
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
var Z = 500;
function ke({ state: n = "rest", level: r, width: i, height: a, tone: o = "theme", label: s, className: c, "data-testid": l = "voice-wave" }) {
	let u = w(null), d = e(), f = w(r);
	f.current = r;
	let p = w(null);
	p.current ??= new De(n);
	let m = w(() => {});
	x(() => {
		let e = u.current, t = e?.getContext("2d"), n = p.current;
		if (!e || !t || !n) return;
		let r = null, i = typeof IntersectionObserver > "u", a = {
			width: 0,
			height: 0,
			ratio: 1
		}, s = Oe(e, o), c = 0, l = 0, h = () => {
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
			n.state === "rest" && t - l < 28 || (l = t, t - c > Z && (s = Oe(e, o), c = t), n.advance(t, ge(f.current)), g(), n.settled && _());
		}, y = () => {
			if (!i) {
				_();
				return;
			}
			if (s = Oe(e, o), d) {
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
	}, [d, o]), C(() => {
		p.current && (p.current.state = n), m.current();
	}, [n]);
	let h = i === void 0 && a === void 0 ? void 0 : {
		...i === void 0 ? {} : { width: i },
		...a === void 0 ? {} : { height: a }
	};
	return /* @__PURE__ */ D("canvas", {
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
var Ae = (e) => Math.min(1, Math.max(0, e)), Q = (e) => {
	let t = Ae(e);
	return t * t * (3 - 2 * t);
}, je = (e, t) => 1 - Math.exp(-e / t), Me = (e, t) => (e + t + Math.sqrt((e - t) ** 2 + 900)) / 2;
function Ne(e) {
	let t = Math.round(Math.min(220, 15 + e * .108));
	return {
		quiet: t,
		loud: Math.round(t * .8)
	};
}
var $ = 96, Pe = .58, Fe = /* @__PURE__ */ new Map();
function Ie(e) {
	let t = Fe.get(e);
	if (t) return t;
	let n = document.createElement("canvas");
	n.width = $, n.height = $;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = $ / 2, a = r.createRadialGradient(i, i, 0, i, i, i);
	return a.addColorStop(0, "rgba(0,0,0,0.4)"), a.addColorStop(Pe * .6, "rgba(0,0,0,0.44)"), a.addColorStop(Pe * .86, "rgba(0,0,0,0.47)"), a.addColorStop(Pe * 1.16, "rgba(0,0,0,0.13)"), a.addColorStop(1, "rgba(0,0,0,0)"), r.fillStyle = a, r.fillRect(0, 0, $, $), r.globalCompositeOperation = "source-in", r.fillStyle = e, r.fillRect(0, 0, $, $), Fe.size > 20 && Fe.clear(), Fe.set(e, n), n;
}
function Le(e, t) {
	let n = Math.imul(e, 374761393) + Math.imul(t, 668265263);
	return n = Math.imul(n ^ n >>> 13, 1274126177), ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function Re(e, t) {
	let [n, r] = [Math.floor(e), Math.floor(t)], [i, a] = [Q(e - n), Q(t - r)], o = Le(n, r) * (1 - i) + Le(n + 1, r) * i, s = Le(n, r + 1) * (1 - i) + Le(n + 1, r + 1) * i;
	return o * (1 - a) + s * a;
}
function ze(e, t) {
	let n = Math.min(t * .2, 380);
	return Math.exp(-((Math.max(0, Math.min(e, t - e)) / n) ** 1.5));
}
function Be(e, t, n, r, i) {
	let a = i * .84 * Math.min(1, .6 + r / 2800), o = Math.min(a, i * .3), s = .68 * Re(e / 300 + 40, t * .19) + .32 * Re(e / 150 + 90, t * .24);
	return (o + (a - o) * ze(e, r)) * (.8 + .36 * s) * (.9 + .16 * n);
}
var Ve = 16, He = 6, Ue = .86, We = .6, Ge = 1.4, Ke = 4.5, qe = .5, Je = 1.6, Ye = class {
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
		return this.height * (.42 + .58 * ze(e, this.width));
	}
	place(e) {
		let { next: t, width: n } = this, r = Math.min(n * .26, 460) * t() ** 1.2;
		e.x = t() < .45 ? t() * n : t() < .5 ? r : n - r, e.speed = (5 + t() * 5) * (1 + 1.1 * ze(e.x, n)), e.size = 7 + t() ** 1.5 * 18, e.y = -e.size, e.hue = Math.floor(t() * 3), e.sway = 5 + t() * 9, e.rate = Math.PI * 2 / (9 + t() * 8), e.turn = t() * Math.PI * 2, e.top = .65 + .35 * t();
	}
	resize(e, t) {
		if (e === this.width && t === this.height) return;
		this.width = e, this.height = t, this.flames = new Float32Array(Math.ceil(Math.max(1, e) / Ve) + 2), this.coarse = null, this.thread = null;
		let n = Ne(e);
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
			let o = a * Ve, s = Be(o, r, i, t, n) * (1 + .2 * this.passing(o)), c = this.overWords(o, Math.max(260, t * .32)), l = c > .001 ? s + (Me(s, this.room.top * 2.4) - s) * c : s;
			e[a] = Math.min(n, l);
		}
	}
	flameAt(e) {
		let { flames: t } = this, n = Math.min(t.length - 1.001, Math.max(0, e / Ve)), r = Math.floor(n);
		return t[r] + (t[r + 1] - t[r]) * (n - r);
	}
	passing(e) {
		if (this.think < .004) return 0;
		let t = (this.crossing * 1.8 - .4) * this.width;
		return this.think * Math.exp(-(((e - t) / (this.width * .17)) ** 2));
	}
	advance(e, t) {
		let n = this.last ? Math.min(.05, Math.max(0, e - this.last) / 1e3) : 0;
		this.last = e, this.time += n, this.rising += ((this.mood === "hear" ? t : 0) - this.rising) * je(n, We / 2), this.level += (this.rising - this.level) * je(n, We / 2), this.shape += (this.level - this.shape) * je(n, Ge), this.think += (+(this.mood === "think") - this.think) * je(n, .45), this.light += ((this.mood === "settle" ? .6 : 1) - this.light) * je(n, .8), this.crossing = this.mood === "think" || this.think > .02 ? (this.crossing + n / Ke) % 1 : .12, this.followWords(je(n, .45)), this.takeShape();
		let r = n * (1 + .45 * this.level) * (.75 + .25 * this.light);
		for (let e of this.bubbles) e.y += e.speed * r, e.y > this.ceiling(e.x) && this.place(e);
		this.spin();
	}
	spot(e) {
		let { width: t, time: n } = this, r = (e.x < t / 2 ? 1 : -1) * ze(e.x, t) * e.y * .14;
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
			this.time - this.thread.born > Je && (this.thread = null, this.threadAfter = this.time + 3 + this.next() * 3);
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
		let s = n.hues.map(Ie);
		for (let t of this.bubbles) {
			let n = s[t.hue];
			if (!n) continue;
			let r = this.spot(t), c = this.passing(r), l = this.lightOf(t, r) * o * (.44 + .2 * a + .4 * c);
			if (l < .004) continue;
			let u = t.size * (1 - .35 * Q(t.y / i)) * (1 + .12 * a + .12 * c) / 2 / Pe;
			e.globalAlpha = Ae(l), e.drawImage(n, r - u, i - t.y - u, u * 2, u * 2);
		}
		this.thread && this.drawThread(e, this.thread, n.core), e.globalAlpha = 1;
	}
	drawGround(e, t) {
		let { width: n, height: r } = this, i = Math.ceil(n / Ve) + 1, a = Math.ceil(r / He) + 1;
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
			let t = this.flames[e], n = this.overWords(e * Ve), r = 255 * (Ue + .08999999999999997 * n), o = .08 + .2 * n;
			for (let n = 0; n < a; n++) {
				let s = (a - 1 - n) * He / t;
				c.data[(n * i + e) * 4 + 3] = r * (1 - Q((s - o) / (1 - o))) ** 1.25;
			}
		}
		s.putImageData(c, 0, 0), e.imageSmoothingEnabled = !0, e.drawImage(o, .5, .5, i - 1, a - 1, 0, r - (a - 1) * He, (i - 1) * Ve, (a - 1) * He);
	}
	drawThread(e, t, n) {
		let r = this.time - t.born, i = t.path.map((e) => [this.spot(e), this.height - e.y]);
		e.globalAlpha = .2 * this.light * Q(r / qe) * Q((Je - r) / qe), e.strokeStyle = n, e.lineWidth = 1, e.lineCap = "round", e.beginPath(), e.moveTo(...i[0]);
		for (let t = 1; t < i.length - 1; t++) {
			let [n, r] = i[t], [a, o] = t === i.length - 2 ? i[t + 1] : [(n + i[t + 1][0]) / 2, (r + i[t + 1][1]) / 2];
			e.quadraticCurveTo(n, r, a, o);
		}
		e.stroke();
	}
}, Xe = 600, Ze = 1.5, Qe = {
	listening: "hear",
	thinking: "think",
	speaking: "settle",
	rest: "settle",
	off: "settle"
};
function $e(e) {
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
function et({ state: e, level: t, textRef: n, still: r }) {
	let i = w(null), a = w(null), o = w(null), s = w({
		state: e,
		level: t
	});
	return s.current = {
		state: e,
		level: t
	}, x(() => {
		let e = a.current, t = e?.getContext("2d");
		if (!e || !t) return;
		let n = new Ye();
		i.current = n;
		let c = $e(e), l = 1, u = () => {
			l = Math.min(Ze, globalThis.devicePixelRatio || 1), e.width = Math.max(1, Math.round(e.clientWidth * l)), e.height = Math.max(1, Math.round(e.clientHeight * l)), n.resize(e.clientWidth, e.clientHeight), r && d();
		}, d = () => {
			n.settle(), n.draw(t, l, c);
		};
		o.current = r ? d : null, u();
		let f = typeof ResizeObserver > "u" ? null : new ResizeObserver(u);
		f?.observe(e);
		let p = r ? null : xe((e) => {
			n.mood = Qe[s.current.state], n.advance(e, ge(s.current.level)), n.draw(t, l, c);
		});
		return () => {
			p?.(), f?.disconnect();
		};
	}, [r]), x(() => {
		let e = i.current, t = a.current?.getBoundingClientRect(), r = n.current?.getBoundingClientRect();
		e && (e.words = t && r ? {
			left: r.left - t.left,
			right: r.right - t.left,
			top: t.bottom - r.top
		} : null, o.current?.());
	}), /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ D("div", {
		"aria-hidden": "true",
		className: "absolute inset-0 uic-voice-overlay-blur"
	}), /* @__PURE__ */ D("canvas", {
		ref: a,
		"aria-hidden": "true",
		"data-testid": "voice-overlay-bubbles",
		className: "absolute inset-0 block w-full h-full uic-voice-overlay-field"
	})] });
}
function tt({ state: n, level: r, words: i = "", answer: a = null, height: o, className: s, "data-testid": c = "voice-overlay" }) {
	let l = n === "listening" || n === "thinking" || n === "speaking", [u, d] = T(l), f = e();
	x(() => {
		if (l) {
			d(!0);
			return;
		}
		let e = setTimeout(() => d(!1), Xe);
		return () => clearTimeout(e);
	}, [l]);
	let p = w(null), m = w({
		words: "",
		answer: null
	});
	l && (m.current = {
		words: i,
		answer: a
	});
	let h = m.current, g = h.answer?.trim() || null, _ = g ?? h.words.trim(), v = o == null ? void 0 : { height: o };
	return !l && !u ? null : /* @__PURE__ */ O("div", {
		"data-testid": c,
		"data-state": l ? n : "leaving",
		"data-motion": f ? "still" : "moving",
		className: t("uic-voice-overlay absolute inset-x-0 bottom-0 z-20 h-[min(34%,26rem)] overflow-hidden pointer-events-none", !l && "uic-voice-overlay-out", s),
		style: v,
		children: [/* @__PURE__ */ D(et, {
			state: n,
			level: r,
			textRef: p,
			still: f
		}), /* @__PURE__ */ D("div", {
			className: "absolute inset-x-0 bottom-0 flex justify-center px-4 pb-7",
			children: _ && /* @__PURE__ */ O("p", {
				ref: p,
				"data-testid": g ? "voice-overlay-answer" : "voice-overlay-words",
				"data-settled": !g && n !== "listening" ? "" : void 0,
				...g ? {
					role: "status",
					"data-answer": ""
				} : {},
				className: "uic-voice-overlay-text relative m-0 max-w-[min(56rem,100%)] text-center text-balance font-mono font-normal text-base leading-6",
				children: [g ? /* @__PURE__ */ D("span", { children: g }) : _.split(/\s+/).map((e, t) => /* @__PURE__ */ O("span", {
					className: "uic-voice-overlay-word",
					children: [t > 0 ? " " : "", e]
				}, `${t}-${e}`)), !g && n === "listening" && /* @__PURE__ */ D("span", {
					"aria-hidden": "true",
					className: "uic-voice-overlay-caret"
				})]
			}, g ? "answer" : "words")
		})]
	});
}
//#endregion
//#region src/components/voice/VoiceHoldButton.tsx
var nt = {
	off: "Voice off",
	rest: "",
	listening: "Listening",
	thinking: "Thinking",
	speaking: "Speaking"
}, rt = {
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
}, it = () => typeof performance > "u" ? Date.now() : performance.now(), at = () => _e(it());
function ot({ state: e = "rest", level: n, onHoldStart: r, onHoldEnd: i, label: a = "Hold to talk", showLabel: o = !1, size: s = "sm", simulate: c = !1, disabled: l = !1, disabledReason: u, className: d, "data-testid": f = "voice-hold-button" }) {
	let [p, m] = T(!1), [h, g] = T(null), _ = w(null), v = w([]), y = w({
		onHoldStart: r,
		onHoldEnd: i
	});
	y.current = {
		onHoldStart: r,
		onHoldEnd: i
	};
	let S = b(() => {
		v.current.forEach(clearTimeout), v.current = [];
	}, []), C = b((e) => {
		_.current || (_.current = {
			source: e,
			at: it()
		}, S(), g(null), m(!0), y.current.onHoldStart?.(e));
	}, [S]), k = b((e) => {
		let t = _.current;
		t && (_.current = null, m(!1), y.current.onHoldEnd?.({
			cancelled: e,
			heldMs: Math.round(it() - t.at),
			source: t.source
		}), c && !e && (g("thinking"), v.current = [setTimeout(() => g("speaking"), 1400), setTimeout(() => g(null), 4200)]));
	}, [c]);
	x(() => {
		l && k(!0);
	}, [l, k]);
	let A = w(k);
	A.current = k, x(() => () => {
		A.current(!0), S();
	}, [S]);
	let j = (e) => {
		if (e.key === "Escape" && _.current) {
			e.preventDefault(), e.stopPropagation(), k(!0);
			return;
		}
		e.key !== " " && e.key !== "Enter" || e.metaKey || e.ctrlKey || e.altKey || (e.preventDefault(), !e.repeat && !l && C("keyboard"));
	}, ee = (e) => {
		(e.key === " " || e.key === "Enter") && (e.preventDefault(), _.current?.source === "keyboard" && k(!1));
	}, M = (e) => {
		e.button !== 0 || l || (e.currentTarget.setPointerCapture?.(e.pointerId), C("pointer"));
	}, N = (e) => () => {
		_.current?.source === "pointer" && k(e);
	}, P = p ? "listening" : h ?? e, F = nt[P], I = rt[s], te = P === "listening" || P === "thinking" || P === "speaking", L = c ? at : n;
	return /* @__PURE__ */ O(E, { children: [/* @__PURE__ */ O("button", {
		"data-ui-part": "",
		type: "button",
		"data-testid": f,
		"data-state": P,
		disabled: l,
		"aria-label": a,
		"aria-pressed": p,
		title: l && u ? u : `${a} · hold Space when focused`,
		onKeyDown: j,
		onKeyUp: ee,
		onBlur: () => k(!0),
		onPointerDown: M,
		onPointerUp: N(!1),
		onPointerCancel: N(!0),
		onLostPointerCapture: N(!0),
		onContextMenu: (e) => {
			_.current && e.preventDefault();
		},
		onClick: (e) => {
			e.detail === 0 && (_.current ? k(!1) : C("click"));
		},
		className: t("shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md border cursor-pointer select-none touch-none transition-colors", "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary", "disabled:opacity-40 disabled:cursor-not-allowed", te ? "border-primary-border bg-primary-bg text-primary-fg" : "border-transparent bg-transparent text-text-secondary hover:bg-surface-hover", I.button, d),
		children: [/* @__PURE__ */ D(ke, {
			state: l ? "off" : P,
			...L === void 0 ? {} : { level: L },
			className: t("shrink-0", I.wave)
		}), o && /* @__PURE__ */ D("span", {
			"aria-hidden": "true",
			className: t("font-medium whitespace-nowrap", I.text),
			children: F || a
		})]
	}), /* @__PURE__ */ D("span", {
		role: "status",
		className: "sr-only",
		children: te ? F : ""
	})] });
}
//#endregion
export { ee as VOICE_CHOICE_MAX, j as VOICE_NOTE_MAX, k as VOICE_PHASES, A as VOICE_PHASE_LABEL, oe as VOICE_SHEET_QUERY, me as VOICE_WAVE_STATES, F as VoiceActivityRing, L as VoiceChoiceCard, re as VoiceConfirmCard, pe as VoiceDock, ot as VoiceHoldButton, tt as VoiceOverlay, ae as VoiceTurnStrip, ke as VoiceWave, _e as simulateVoiceLevel, he as voiceWaveState };
