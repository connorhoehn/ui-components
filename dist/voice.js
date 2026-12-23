import { t as e } from "./usePrefersReducedMotion-Cllucr7i.js";
import { f as t, n } from "./Button-CNs6s-fA.js";
import { n as r, t as i } from "./Stack-BH1bSV8v.js";
import { t as a } from "./Text-CNzUNZwm.js";
import { t as o } from "./IconButton-DBa7thdk.js";
import { Ft as s, I as c, Z as l, p as u } from "./Icons-DxbpIG3P.js";
import { a as d, i as f, t as p, u as m } from "./MediaIcons-_ai5Til2.js";
import { t as h } from "./Input-CGBClXJ7.js";
import { r as g, t as _ } from "./InlinePopover-CSnd7oXD.js";
import { t as v } from "./DropdownMenu-CpYIiVGN.js";
import { t as y } from "./Link-Ck34hHmc.js";
import { t as b } from "./Spinner-Ty671vKo.js";
import { t as x } from "./SegmentedControl-D7-TfTie.js";
import { t as S } from "./StatusPill-BP2K7-iT.js";
import { t as C } from "./Switch-DPa1l17s.js";
import { t as w } from "./DotMeter-DmKV4V_H.js";
import { t as ee } from "./commandWords-COoEhAhS.js";
import { useCallback as te, useEffect as T, useId as E, useLayoutEffect as D, useMemo as O, useRef as k, useState as A } from "react";
import { Fragment as j, jsx as M, jsxs as N } from "react/jsx-runtime";
//#region src/components/voice/voiceTypes.ts
var P = [
	"off",
	"connecting",
	"listening",
	"thinking",
	"executing",
	"speaking",
	"confirming",
	"ended",
	"unavailable"
], F = {
	off: "Voice off",
	connecting: "Connecting",
	listening: "Listening",
	thinking: "Thinking",
	executing: "Working",
	speaking: "Speaking",
	confirming: "Confirm",
	ended: "Ended",
	unavailable: "Unavailable"
}, I = 200, L = 10;
function R(e) {
	return typeof e != "number" || Number.isNaN(e) ? 0 : Math.min(1, Math.max(0, e));
}
//#endregion
//#region src/components/voice/VoiceActivityRing.tsx
var z = {
	sm: "size-4.5",
	md: "size-9"
}, B = {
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
function ne({ level: e = 0, outputLevel: n = 0, phase: r, size: i = "md", label: a, className: o, "data-testid": s }) {
	let c = R(e), l = R(n), u = r === "thinking" || r === "executing" || r === "connecting", d = r === "listening" ? 1.5 + c * 3.5 : 2, f = r === "speaking" ? .25 + l * .6 : 0;
	return /* @__PURE__ */ N("svg", {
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
		className: t("shrink-0", z[i], B[r], u && "motion-safe:animate-spin", o),
		children: [
			r === "speaking" && /* @__PURE__ */ M("circle", {
				cx: "12",
				cy: "12",
				r: "11",
				strokeWidth: 1,
				strokeOpacity: f,
				className: "motion-safe:animate-pulse",
				"data-part": "halo"
			}),
			/* @__PURE__ */ M("circle", {
				cx: "12",
				cy: "12",
				r: "8",
				strokeWidth: d,
				strokeDasharray: u ? "30 21" : void 0,
				strokeOpacity: r === "off" || r === "ended" || r === "unavailable" ? .6 : 1,
				"data-part": "ring"
			}),
			r === "unavailable" && /* @__PURE__ */ M("line", {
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
//#region src/components/voice/voiceWaveEngine.ts
var re = [
	"off",
	"rest",
	"listening",
	"thinking",
	"speaking"
];
function V(e) {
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
var H = (e) => Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0, ie = (e) => e === void 0 ? 0 : H(typeof e == "function" ? e() : e);
function ae(e) {
	let t = e / 1e3;
	return H(H(.62 + .75 * Math.sin(t * 1.35)) * (.55 + .3 * Math.sin(t * 13.1) + .2 * Math.sin(t * 7.7 + 1.3)));
}
var U = /* @__PURE__ */ new Set(), W = 0;
function G(e) {
	W = 0;
	for (let t of [...U]) t(e);
	K();
}
function K() {
	W || U.size === 0 || typeof document < "u" && document.hidden || (W = requestAnimationFrame(G));
}
var oe = !1;
function se(e) {
	return !oe && typeof document < "u" && (oe = !0, document.addEventListener("visibilitychange", K)), U.add(e), K(), () => {
		U.delete(e), U.size === 0 && W && (cancelAnimationFrame(W), W = 0);
	};
}
function q(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function J(e, t) {
	return Math.round(Math.min(420, Math.max(26, Math.sqrt(Math.max(0, e * t)) * 1.15)));
}
var ce = 3;
function le(e) {
	let t = q(7);
	return Array.from({ length: e }, (n, r) => ({
		u: (r + t()) / e,
		strand: r % ce,
		scatter: (t() + t() + t()) / 1.5 - 1,
		size: .45 + t() ** 3 * 1.35,
		drift: .5 + t(),
		blink: t() * Math.PI * 2
	}));
}
var Y = {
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
}, ue = .6, de = /* @__PURE__ */ new Map(), X = 32;
function fe(e) {
	let t = de.get(e);
	if (t) return t;
	let n = document.createElement("canvas");
	n.width = X, n.height = X;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = r.createRadialGradient(X / 2, X / 2, 0, X / 2, X / 2, X / 2);
	return i.addColorStop(0, "rgba(0,0,0,1)"), i.addColorStop(.45, "rgba(0,0,0,0.85)"), i.addColorStop(1, "rgba(0,0,0,0)"), r.fillStyle = i, r.fillRect(0, 0, X, X), r.globalCompositeOperation = "source-in", r.fillStyle = e, r.fillRect(0, 0, X, X), de.size > 40 && de.clear(), de.set(e, n), n;
}
var Z = (e, t, n) => {
	let r = H((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, pe = class {
	dots = [];
	pose = { ...Y.rest };
	level = 0;
	phase = 0;
	last = 0;
	state = "rest";
	constructor(e) {
		this.state = e, this.pose = { ...Y[e] };
	}
	get settled() {
		return this.state === "off" && this.pose.amplitude < .005 && this.level < .005;
	}
	advance(e, t) {
		let n = this.last ? Math.min(.1, (e - this.last) / 1e3) : 0;
		this.last = e;
		let r = Y[this.state], i = 1 - Math.exp(-n * 6);
		for (let e of Object.keys(r)) this.pose[e] += (r[e] - this.pose[e]) * i;
		let a = this.state === "listening" || this.state === "speaking" ? t : 0;
		this.level += (a - this.level) * (1 - Math.exp(-n * (a > this.level ? 22 : 7))), this.phase += n * (this.pose.speed + this.level * 2);
	}
	still() {
		this.pose = { ...Y[this.state] }, this.level = this.state === "listening" || this.state === "speaking" ? ue : 0, this.phase = 2;
	}
	pause() {
		this.last = 0;
	}
	draw(e, t, n, r, i) {
		let a = J(t, n);
		this.dots.length !== a && (this.dots = le(a));
		let { pose: o, level: s, phase: c } = this, l = this.state === "off" ? [
			fe(i.off),
			fe(i.off),
			fe(i.off)
		] : [
			fe(i.main),
			fe(i.second),
			fe(i.main)
		];
		e.setTransform(r, 0, 0, r, 0, 0), e.clearRect(0, 0, t, n);
		let u = n / 2, d = Math.min(3.2, Math.max(1.2, t / Math.max(1, n) / 2.4)), f = Math.min(3.4, Math.max(1.3, n * .026 + .8)), p = u - f * 1.5, m = Math.min(1, o.amplitude + s * .9), h = Math.min(.94, .62 + t / 900), g = .5 + .42 * Math.sin(c * 2.2);
		for (let n of this.dots) {
			let r = (n.u + c * .035 * n.drift) % 1, i = Math.sin(Math.PI * Math.min(1, r * .8 + .2)) ** .6, a = r * d * Math.PI * 2 - c * 2 + n.strand * .95, _ = (Math.sin(a) * m * (1 - n.strand * .22) + n.scatter * (o.band + s * .1)) * i, v = o.light * Z(0, .1, r) * (1 - Z(.25, 1, r) * h) * (1 - Z(.86, .98, r)), y = n.size;
			if (o.focus > .01) {
				let e = Math.exp(-(((r - g) / .17) ** 2));
				v = v * (1 - o.focus) + o.focus * Z(0, .1, r) * (1 - Z(.85, 1, r)) * (.2 + e * .8), y *= 1 + o.focus * e * .45, _ *= 1 + o.focus * (e * .9 - .35);
			}
			v *= .8 + .2 * Math.sin(c * 1.7 + n.blink);
			let b = l[n.strand];
			if (!b || v < .02) continue;
			let x = f * y * (1 + s * .25) * 1.45;
			e.globalAlpha = H(v), e.drawImage(b, r * t - x, u + Math.max(-1, Math.min(1, _)) * p - x, x * 2, x * 2);
		}
		e.globalAlpha = 1;
	}
};
//#endregion
//#region src/components/voice/VoiceWave.tsx
function me(e, t) {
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
var he = 500;
function ge({ state: n = "rest", level: r, width: i, height: a, tone: o = "theme", label: s, className: c, "data-testid": l = "voice-wave" }) {
	let u = k(null), d = e(), f = k(r);
	f.current = r;
	let p = k(null);
	p.current ??= new pe(n);
	let m = k(() => {});
	T(() => {
		let e = u.current, t = e?.getContext("2d"), n = p.current;
		if (!e || !t || !n) return;
		let r = null, i = typeof IntersectionObserver > "u", a = {
			width: 0,
			height: 0,
			ratio: 1
		}, s = me(e, o), c = 0, l = 0, h = () => {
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
			n.state === "rest" && t - l < 28 || (l = t, t - c > he && (s = me(e, o), c = t), n.advance(t, ie(f.current)), g(), n.settled && _());
		}, y = () => {
			if (!i) {
				_();
				return;
			}
			if (s = me(e, o), d) {
				_(), n.still(), g();
				return;
			}
			if (n.settled) {
				_(), g();
				return;
			}
			r ??= se(v);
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
	}, [d, o]), D(() => {
		p.current && (p.current.state = n), m.current();
	}, [n]);
	let h = i === void 0 && a === void 0 ? void 0 : {
		...i === void 0 ? {} : { width: i },
		...a === void 0 ? {} : { height: a }
	};
	return /* @__PURE__ */ M("canvas", {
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
//#region src/components/voice/voiceFocus.ts
function _e(e) {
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
function Q(e) {
	if (typeof document > "u" || !e) return !1;
	let t = document.activeElement;
	return t && e.contains(t) ? !1 : !_e(t);
}
//#endregion
//#region src/components/voice/VoiceChoiceCard.tsx
function ve(e) {
	let { choice: t } = e;
	return /* @__PURE__ */ M(ye, { ...e }, t.requestId ?? t.title);
}
function ye({ choice: e, handleEscape: o = !0, autoFocus: s = !0, compact: c = !1, flush: l = !1, className: u, "data-testid": d = "voice-choice-card" }) {
	let f = k(null), p = e.candidates.slice(0, 10), m = p.length, h = (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= m, [g, _] = A(h(e.ordinal) ? e.ordinal - 1 : 0);
	T(() => {
		s && Q(f.current) && f.current?.focus();
	}, [s]);
	let v = k(void 0), y = k(e.onChoose);
	y.current = e.onChoose, T(() => {
		if (!h(e.ordinal)) {
			v.current = void 0;
			return;
		}
		_(e.ordinal - 1), v.current !== e.ordinal && (v.current = e.ordinal, y.current(e.ordinal - 1));
	}, [e.ordinal, m]);
	let b = (e) => {
		if (m === 0) return;
		let t = (e % m + m) % m;
		_(t), f.current?.querySelectorAll("[data-part=\"row\"]")[t]?.focus();
	}, x = (t) => {
		if (t.key === "Escape" && o) t.stopPropagation(), e.onCancel();
		else if (t.key === "ArrowDown" || t.key === "ArrowRight") t.preventDefault(), b(g + 1);
		else if (t.key === "ArrowUp" || t.key === "ArrowLeft") t.preventDefault(), b(g - 1);
		else if ((t.key === "Enter" || t.key === " ") && t.target instanceof HTMLElement && t.target.dataset.part === "row") t.preventDefault(), e.onChoose(Number(t.target.dataset.ordinal) - 1);
		else if (/^[0-9]$/.test(t.key) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let n = t.key === "0" ? 10 : Number(t.key);
			n <= m && (t.preventDefault(), e.onChoose(n - 1));
		}
	}, C = /* @__PURE__ */ M(n, {
		variant: "secondary",
		size: "sm",
		onClick: e.onCancel,
		"data-testid": `${d}-cancel`,
		children: "Cancel"
	}), w = /* @__PURE__ */ M(a, {
		size: c && !l ? "xs" : "sm",
		weight: "semibold",
		tone: "primary",
		as: "p",
		children: e.title
	});
	return /* @__PURE__ */ N(r, {
		ref: f,
		gap: c || l ? "xs" : "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": `Choose: ${e.title}`,
		onKeyDown: x,
		"data-testid": d,
		"data-compact": c ? "true" : void 0,
		"data-flush": l ? "" : void 0,
		className: t("outline-none", l ? "" : "rounded-md border border-solid border-warning/40 bg-surface focus-visible:ring-2 focus-visible:ring-primary", l ? "" : c ? "p-2" : "p-3", u),
		children: [
			l ? /* @__PURE__ */ N(i, {
				gap: "md",
				justify: "between",
				wrap: !1,
				children: [w, C]
			}) : w,
			/* @__PURE__ */ M(r, {
				gap: "xs",
				role: "listbox",
				"aria-label": e.title,
				children: p.map((n, o) => {
					let s = o === g;
					return /* @__PURE__ */ N("div", {
						role: "option",
						"aria-selected": s,
						"data-part": "row",
						"data-ordinal": o + 1,
						"data-selected": s ? "true" : void 0,
						"data-href": n.href,
						title: n.href,
						tabIndex: s ? 0 : -1,
						onClick: () => e.onChoose(o),
						onFocus: () => _(o),
						"data-testid": `${d}-row-${o + 1}`,
						className: t("flex w-full min-w-0 cursor-pointer items-start gap-2 rounded-md border border-solid bg-transparent text-left outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-surface-hover", c ? "px-1.5 py-1" : "px-2 py-1.5", s ? "border-primary bg-surface-hover" : "border-transparent"),
						children: [/* @__PURE__ */ M(a, {
							size: "xs",
							weight: "semibold",
							tone: "secondary",
							tabular: !0,
							children: o + 1
						}), /* @__PURE__ */ N(r, {
							gap: "xs",
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ N(i, {
								gap: "sm",
								wrap: !1,
								className: "min-w-0",
								children: [/* @__PURE__ */ M(a, {
									size: c ? "xs" : "sm",
									weight: "medium",
									tone: "primary",
									className: "min-w-0 truncate",
									children: n.title
								}), n.kind ? /* @__PURE__ */ M(S, {
									size: "sm",
									tone: "neutral",
									label: n.kind
								}) : null]
							}), n.subtitle ? /* @__PURE__ */ M(a, {
								size: "xs",
								tone: "tertiary",
								className: "min-w-0 truncate",
								children: n.subtitle
							}) : null]
						})]
					}, o);
				})
			}),
			l ? null : /* @__PURE__ */ M(i, {
				gap: "sm",
				justify: "end",
				children: C
			})
		]
	});
}
//#endregion
//#region src/components/voice/VoiceTurnStrip.tsx
var be = [{
	label: "Approve",
	value: "approve"
}, {
	label: "Reject",
	value: "reject"
}], xe = {
	running: "info",
	done: "success",
	refused: "warning",
	failed: "danger"
};
function Se(e, t) {
	return typeof e == "function" ? e(t) || "Confirm" : e ?? "Confirm";
}
function Ce(e) {
	let { pending: t } = e;
	return /* @__PURE__ */ M(we, { ...e }, t.requestId ?? t.title);
}
function we({ pending: e, handleEscape: o = !0, autoFocus: s = !0, hint: c, noteDefault: l = e.noteDefault, noteLabel: u = e.noteLabel, noteMaxLength: d = e.noteMaxLength, confirmLabel: f = e.confirmLabel, cancelLabel: p = e.cancelLabel ?? (e.nothingToConfirm ? "Dismiss" : "Cancel"), hideDecisionToggle: m = e.hideDecisionToggle ?? !1, clickOnly: g = e.clickOnly ?? !1, confirmDisabled: _ = e.confirmDisabled ?? !1, submitOnEnter: v = e.submitOnEnter ?? !1, tone: y = "default", flush: b = !1, className: S, "data-testid": C = "voice-confirm-card" }) {
	let w = E(), te = E(), D = k(null);
	T(() => {
		s && Q(D.current) && D.current?.focus();
	}, [s]);
	let [O, j] = A("");
	T(() => {
		j(e.nothingToConfirm ? `Nothing to confirm: ${e.title}` : `Confirmation needed: ${e.title}`);
	}, [e.title, e.nothingToConfirm]);
	let { fields: P } = e, F = e.nothingToConfirm === !0, I = (e.refusals ?? []).filter(Boolean), L = !F && (!!P || l !== void 0), R = !!P && !m, z = d && d > 0 ? Math.floor(d) : 200, [B, ne] = A(P?.decision ?? "approve"), re = Se(f, B), V = c ?? e.hint ?? (g && !F ? `Check it, then click ${re}; say cancel to drop it.` : void 0), [H, ie] = A(() => (l ?? "").slice(0, z)), ae = () => {
		_ || (L ? e.onConfirm({
			decision: B,
			note: H.trim().slice(0, z).trim()
		}) : e.onConfirm());
	}, U = (t) => {
		t.key === "Escape" && o ? (t.stopPropagation(), e.onCancel()) : t.key === "Enter" && L && t.target instanceof HTMLInputElement && (t.preventDefault(), v && ae());
	}, W = Array.isArray(e.detail) ? e.detail.filter(Boolean) : e.detail ? [e.detail] : [], G = b && !L, K = /* @__PURE__ */ N(i, {
		gap: "sm",
		justify: "end",
		wrap: !1,
		className: b ? "shrink-0" : void 0,
		children: [/* @__PURE__ */ M(n, {
			variant: "secondary",
			size: "sm",
			onClick: e.onCancel,
			"data-testid": `${C}-cancel`,
			children: p
		}), F ? null : /* @__PURE__ */ M(n, {
			variant: y === "destructive" ? "danger-solid" : "primary",
			size: "sm",
			onClick: ae,
			disabled: _,
			"aria-describedby": V ? w : void 0,
			"data-testid": `${C}-confirm`,
			children: re
		})]
	}), oe = V ? /* @__PURE__ */ M(a, {
		size: "xs",
		tone: "secondary",
		as: "p",
		id: w,
		clamp: 2,
		"data-testid": `${C}-hint`,
		children: V
	}) : null;
	return /* @__PURE__ */ N(r, {
		ref: D,
		gap: b ? "xs" : "sm",
		tabIndex: 0,
		role: "group",
		"aria-label": F ? `Nothing to confirm: ${e.title}` : `Confirm: ${e.title}`,
		onKeyDown: U,
		"data-testid": C,
		"data-click-only": g ? "" : void 0,
		"data-nothing-to-confirm": F ? "" : void 0,
		"data-confirm-disabled": _ && !F ? "" : void 0,
		"data-tone": y,
		"data-flush": b ? "" : void 0,
		className: t(!b && [
			"rounded-md border border-solid bg-surface p-3",
			y === "destructive" ? "border-danger-border" : "border-warning/40",
			"focus-visible:ring-2 focus-visible:ring-primary"
		], "outline-none", S),
		children: [
			G ? /* @__PURE__ */ N(i, {
				gap: "md",
				justify: "between",
				align: "start",
				wrap: !0,
				className: "sm:flex-nowrap",
				children: [/* @__PURE__ */ M(a, {
					size: "sm",
					weight: "semibold",
					tone: "primary",
					as: "p",
					clamp: 2,
					className: "min-w-0",
					"data-testid": `${C}-title`,
					children: e.title
				}), K]
			}) : /* @__PURE__ */ M(a, {
				size: "sm",
				weight: "semibold",
				tone: "primary",
				as: "p",
				clamp: 2,
				"data-testid": `${C}-title`,
				children: e.title
			}),
			W.length === 1 ? /* @__PURE__ */ M(a, {
				size: b ? "sm" : "xs",
				tone: "secondary",
				as: "p",
				children: W[0]
			}) : null,
			W.length > 1 ? /* @__PURE__ */ M(r, {
				as: "ul",
				gap: "xs",
				"data-testid": `${C}-detail`,
				className: "m-0 list-none p-0",
				children: W.map((e, t) => /* @__PURE__ */ M(a, {
					size: "xs",
					tone: "secondary",
					as: "li",
					children: e
				}, t))
			}) : null,
			e.command ? /* @__PURE__ */ M(a, {
				size: "xs",
				tone: "primary",
				as: "p",
				className: "max-h-40 overflow-y-auto rounded bg-surface-inset px-2 py-1.5 font-mono",
				"data-testid": `${C}-command`,
				children: /* @__PURE__ */ M("span", {
					className: "block min-w-0",
					children: ee(e.command)
				})
			}) : null,
			I.length > 0 ? /* @__PURE__ */ N(r, {
				gap: "xs",
				"data-testid": `${C}-refusals`,
				children: [/* @__PURE__ */ M(a, {
					size: "xs",
					weight: "semibold",
					tone: "warning",
					as: "p",
					children: "Not possible"
				}), /* @__PURE__ */ M(r, {
					as: "ul",
					gap: "xs",
					className: "m-0 list-none p-0",
					children: I.map((e, t) => /* @__PURE__ */ M(a, {
						size: "xs",
						tone: "secondary",
						as: "li",
						children: e
					}, t))
				})]
			}) : null,
			L ? /* @__PURE__ */ N(r, {
				gap: "xs",
				children: [
					R ? /* @__PURE__ */ M(x, {
						size: "sm",
						tone: "accent",
						"aria-label": "Decision",
						options: be,
						value: B,
						onChange: (e) => ne(e),
						"data-testid": `${C}-decision`
					}) : null,
					u || d ? /* @__PURE__ */ N(i, {
						gap: "sm",
						justify: "between",
						wrap: !1,
						children: [u ? /* @__PURE__ */ M(a, {
							id: te,
							size: "xs",
							weight: "medium",
							tone: "secondary",
							"data-testid": `${C}-note-label`,
							children: u
						}) : /* @__PURE__ */ M(a, {
							"aria-hidden": "true",
							children: ""
						}), d ? /* @__PURE__ */ M(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							"data-testid": `${C}-note-count`,
							children: `${H.length}/${z}`
						}) : null]
					}) : null,
					/* @__PURE__ */ M(h, {
						size: "sm",
						value: H,
						maxLength: z,
						placeholder: P?.notePlaceholder ?? (P ? "Note (optional)" : void 0),
						"aria-label": u ? void 0 : "Note",
						"aria-labelledby": u ? te : void 0,
						onChange: (e) => ie(e.target.value),
						"data-testid": `${C}-note`
					})
				]
			}) : null,
			G ? null : K,
			oe,
			/* @__PURE__ */ M(a, {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				"data-testid": `${C}-announce`,
				children: O
			})
		]
	});
}
function Te(e) {
	if (typeof e == "string") return e;
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function Ee({ turns: e, maxVisible: o = 4, onClear: s, pending: l = null, pendingChoice: u = null, size: d = "panel", keepTranscript: f = !1, onKeepTranscriptChange: p, onOpenLog: m, className: h, "data-testid": g = "voice-turn-strip" }) {
	let _ = d === "footer", v = E(), y = !_ && o > 0 ? e.slice(-o) : e, b = p || m ? /* @__PURE__ */ N(i, {
		gap: "sm",
		justify: "between",
		className: "min-h-7",
		"data-testid": `${g}-extras`,
		children: [p ? /* @__PURE__ */ N(i, {
			gap: "sm",
			children: [/* @__PURE__ */ M(C, {
				size: "sm",
				checked: f,
				onChange: p,
				"aria-labelledby": v,
				"data-testid": `${g}-keep`
			}), /* @__PURE__ */ M(a, {
				id: v,
				size: "xs",
				tone: "secondary",
				children: "Keep transcripts on this device"
			})]
		}) : /* @__PURE__ */ M("span", {}), m ? /* @__PURE__ */ N(n, {
			variant: "ghost",
			size: "sm",
			className: "gap-1.5",
			onClick: m,
			"data-testid": `${g}-log`,
			children: [/* @__PURE__ */ M(c, { size: 16 }), "History"]
		}) : null]
	}) : null;
	return _ ? /* @__PURE__ */ N(r, {
		gap: "xs",
		className: t("min-w-0", h),
		"data-testid": g,
		"data-size": "footer",
		children: [
			y.length === 0 && !l && !u ? /* @__PURE__ */ M(a, {
				size: "xs",
				tone: "tertiary",
				className: "min-h-7 leading-7",
				"data-testid": `${g}-empty`,
				children: "Nothing said yet."
			}) : null,
			y.length > 0 ? /* @__PURE__ */ M(r, {
				gap: "none",
				className: "max-h-21 overflow-y-auto",
				"data-testid": `${g}-list`,
				children: y.map((e) => /* @__PURE__ */ N(i, {
					wrap: !1,
					gap: "sm",
					className: "h-7 min-w-0 shrink-0",
					"data-testid": `${g}-turn-${e.id}`,
					"data-role": e.role,
					children: [
						/* @__PURE__ */ M(a, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							className: "shrink-0",
							children: e.role === "you" ? "You" : "Assistant"
						}),
						/* @__PURE__ */ M(a, {
							size: "xs",
							tone: "primary",
							className: "min-w-0 flex-1 truncate",
							title: e.text,
							children: e.text
						}),
						e.toolCalls?.map((t, n) => /* @__PURE__ */ N(i, {
							gap: "xs",
							className: "shrink-0",
							"data-testid": `${g}-tool-${e.id}-${n}`,
							"data-status": t.status,
							children: [/* @__PURE__ */ M(S, {
								size: "sm",
								tone: xe[t.status],
								label: t.status
							}), /* @__PURE__ */ M(a, {
								size: "xs",
								tone: "secondary",
								children: t.name
							})]
						}, `${t.name}-${n}`)),
						/* @__PURE__ */ M(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "shrink-0",
							children: Te(e.at)
						})
					]
				}, e.id))
			}) : null,
			l ? /* @__PURE__ */ M(Ce, { pending: l }) : null,
			u ? /* @__PURE__ */ M(ve, {
				choice: u,
				compact: !0
			}) : null,
			b,
			s && e.length > 0 ? /* @__PURE__ */ M(i, {
				justify: "end",
				children: /* @__PURE__ */ M(n, {
					variant: "ghost",
					size: "sm",
					onClick: s,
					"data-testid": `${g}-clear`,
					children: "Clear"
				})
			}) : null
		]
	}) : /* @__PURE__ */ N(r, {
		gap: "sm",
		className: t("min-w-0", h),
		"data-testid": g,
		children: [
			y.length === 0 && !l && !u ? /* @__PURE__ */ M(a, {
				size: "xs",
				tone: "tertiary",
				"data-testid": `${g}-empty`,
				children: "Nothing said yet."
			}) : null,
			y.map((e) => /* @__PURE__ */ N(r, {
				gap: "xs",
				"data-testid": `${g}-turn-${e.id}`,
				"data-role": e.role,
				children: [
					/* @__PURE__ */ N(i, {
						gap: "sm",
						children: [/* @__PURE__ */ M(a, {
							size: "xs",
							weight: "semibold",
							tone: e.role === "you" ? "secondary" : "primary",
							children: e.role === "you" ? "You" : "Assistant"
						}), /* @__PURE__ */ M(a, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							children: Te(e.at)
						})]
					}),
					/* @__PURE__ */ M(a, {
						size: "sm",
						tone: "primary",
						as: "p",
						wrap: !0,
						children: e.text
					}),
					e.toolCalls?.map((t, n) => /* @__PURE__ */ N(i, {
						gap: "sm",
						"data-testid": `${g}-tool-${e.id}-${n}`,
						"data-status": t.status,
						children: [
							/* @__PURE__ */ M(S, {
								size: "sm",
								tone: xe[t.status],
								label: t.status
							}),
							/* @__PURE__ */ M(a, {
								size: "xs",
								weight: "medium",
								tone: "secondary",
								children: t.name
							}),
							/* @__PURE__ */ M(a, {
								size: "xs",
								tone: "tertiary",
								children: t.summary
							})
						]
					}, `${t.name}-${n}`))
				]
			}, e.id)),
			l ? /* @__PURE__ */ M(Ce, { pending: l }) : null,
			u ? /* @__PURE__ */ M(ve, { choice: u }) : null,
			b,
			s && e.length > 0 ? /* @__PURE__ */ M(i, {
				justify: "end",
				children: /* @__PURE__ */ M(n, {
					variant: "ghost",
					size: "sm",
					onClick: s,
					"data-testid": `${g}-clear`,
					children: "Clear"
				})
			}) : null
		]
	});
}
//#endregion
//#region src/components/voice/VoiceDock.tsx
var De = "(max-width: 39.99rem)";
function Oe(e, t) {
	let [n, r] = A(() => t && typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(e).matches);
	return T(() => {
		if (!t || typeof window > "u" || typeof window.matchMedia != "function") {
			r(!1);
			return;
		}
		let n = window.matchMedia(e), i = () => r(n.matches);
		return i(), n.addEventListener?.("change", i), () => n.removeEventListener?.("change", i);
	}, [e, t]), n;
}
var ke = "w-md max-w-[calc(100vw-1rem)]", Ae = "w-auto p-2 shadow-xl", je = {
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
function Me(e) {
	let t = Math.max(0, Math.floor(e));
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
var Ne = 600, Pe = (e) => `$${e.toFixed(2)}`;
function Fe({ phase: e, level: s, outputLevel: u, elapsedSeconds: h, budget: g = null, pending: y = null, pendingChoice: b = null, lastLine: x = null, onStart: C, onStop: ee, onMute: E, muted: D = !1, unavailableReason: O, compact: j = !1, size: P = "panel", startLabel: I = "Voice", transcriptOpen: L = !1, onToggleTranscript: R, onOpenLog: z, turns: B = [], keepTranscript: re, onKeepTranscriptChange: H, pulse: ie = !1, cardPlacement: ae, cardPresentation: U = "auto", density: W = "default", quiet: G = !1, stateWord: K, waveState: oe, className: se, ref: q, "data-testid": J = "voice-dock" }) {
	let [ce, le] = A(!1);
	T(() => {
		if (!ie) return;
		le(!0);
		let e = setTimeout(() => le(!1), Ne);
		return () => clearTimeout(e);
	}, [ie]);
	let Y = ce ? "motion-safe:animate-[pulse_600ms_ease-out_1]" : void 0, ue = k(null), [de, X] = A(!1);
	T(() => X(!0), []);
	let fe = te((e) => {
		typeof q == "function" ? q(e) : q && (q.current = e);
	}, [q]), Z = e !== "off" && e !== "ended" && e !== "unavailable", pe = de && !!b, me = de && !!y && !b, he = e === "unavailable" ? O : void 0, _e = G ? K ?? (e === "confirming" ? "Waiting" : F[e]) : F[e], Q = P === "footer", ye = W === "compact", be = (ye || G) && !Z && !y && !b, xe = Oe(De, U === "auto"), Se = U === "sheet" || U === "auto" && xe, we = Se ? "sheet" : ae ?? (Q ? "top-start" : "bottom-start"), Te = k(null);
	return Te.current = Se ? ue.current?.closest("footer, [data-uic-footer]") ?? ue.current : ue.current, /* @__PURE__ */ N(r, {
		ref: fe,
		gap: "none",
		className: t("min-w-0", se),
		"data-testid": J,
		"data-phase": e,
		"data-size": P,
		"data-density": W,
		"data-voice-dock": "",
		"data-quiet": G ? "" : void 0,
		children: [L && !G ? /* @__PURE__ */ M("div", {
			className: t("min-w-0 border-0 border-b border-solid border-border", Q ? "px-1 py-1" : "px-2 py-1"),
			"data-testid": `${J}-transcript`,
			children: /* @__PURE__ */ M(Ee, {
				turns: B,
				size: Q ? "footer" : "panel",
				keepTranscript: re,
				onKeepTranscriptChange: H,
				onOpenLog: z,
				"data-testid": `${J}-strip`
			})
		}) : null, /* @__PURE__ */ N(i, {
			ref: ue,
			wrap: !1,
			gap: "sm",
			className: t("min-w-0", Q ? "px-1" : "px-2 py-1"),
			"data-testid": `${J}-row`,
			children: [
				be ? null : G ? /* @__PURE__ */ M(ge, {
					state: oe ?? V(e),
					level: e === "speaking" ? u : s,
					width: 30,
					height: 18,
					className: "shrink-0",
					"data-testid": `${J}-wave`
				}) : /* @__PURE__ */ M(ne, {
					level: s,
					outputLevel: u,
					phase: e,
					size: j || Q ? "sm" : "md",
					"data-testid": `${J}-ring`
				}),
				/* @__PURE__ */ M(a, {
					title: he,
					role: "status",
					"aria-live": "polite",
					className: be || G && ye ? "sr-only" : void 0,
					"data-testid": `${J}-phase`,
					children: Q ? /* @__PURE__ */ M(a, {
						size: "xs",
						tone: "secondary",
						className: "whitespace-nowrap",
						children: _e
					}) : /* @__PURE__ */ M(S, {
						size: "sm",
						tone: je[e],
						label: _e
					})
				}),
				G ? null : !j && x ? /* @__PURE__ */ M(a, {
					size: Q ? "xs" : "sm",
					tone: x.role === "you" ? "secondary" : "primary",
					className: "min-w-0 flex-1 truncate",
					title: x.text,
					"data-testid": `${J}-last-line`,
					"data-role": x.role,
					children: x.text
				}) : /* @__PURE__ */ M(a, {
					className: "min-w-0 flex-1",
					"aria-hidden": "true",
					children: ""
				}),
				!j && !G && g && Z ? /* @__PURE__ */ M(w, {
					value: g.holdUsd > 0 ? g.usedUsd / g.holdUsd : 0,
					segments: 5,
					showPercent: !1,
					note: `${Pe(g.usedUsd)} of ${Pe(g.holdUsd)}`,
					tone: "surface",
					"data-testid": `${J}-budget`
				}) : null,
				Z && h !== void 0 ? /* @__PURE__ */ M(a, {
					size: "xs",
					tone: "tertiary",
					tabular: !0,
					"data-testid": `${J}-elapsed`,
					children: Me(h)
				}) : null,
				Z && E && !G ? /* @__PURE__ */ M(o, {
					"aria-label": D ? "Unmute microphone" : "Mute microphone",
					"aria-pressed": D,
					size: "sm",
					variant: "ghost",
					icon: M(D ? d : f, { size: 16 }),
					onClick: E,
					"data-testid": `${J}-mute`
				}) : null,
				ye && !G && (R || z) ? /* @__PURE__ */ M(v, {
					trigger: /* @__PURE__ */ M(l, { size: 16 }),
					triggerLabel: "More voice controls",
					triggerTitle: "More voice controls",
					triggerVariant: "link",
					triggerTestId: `${J}-overflow`,
					align: "end",
					"data-testid": `${J}-overflow-menu`,
					sections: [{ items: [...R ? [{
						label: L ? "Hide transcript" : "Show transcript",
						icon: /* @__PURE__ */ M(p, { size: 16 }),
						checked: L,
						onSelect: R,
						"data-testid": `${J}-cc`
					}] : [], ...z ? [{
						label: "Open voice history",
						icon: /* @__PURE__ */ M(c, { size: 16 }),
						onSelect: z,
						"data-testid": `${J}-history`
					}] : []] }]
				}) : null,
				!ye && !G && R ? /* @__PURE__ */ M(o, {
					"aria-label": L ? "Hide transcript" : "Show transcript",
					"aria-pressed": L,
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ M(p, { size: 16 }),
					onClick: R,
					"data-testid": `${J}-cc`
				}) : null,
				!ye && !G && z ? /* @__PURE__ */ M(o, {
					"aria-label": "Open voice history",
					size: "sm",
					variant: "ghost",
					icon: /* @__PURE__ */ M(c, { size: 16 }),
					onClick: z,
					"data-testid": `${J}-history`
				}) : null,
				Q ? Z ? /* @__PURE__ */ N(n, {
					variant: "ghost",
					size: "sm",
					"aria-label": "End voice session",
					className: t("gap-1.5", Y),
					"data-pulse": ce ? "" : void 0,
					onClick: ee,
					"data-testid": `${J}-stop`,
					children: [/* @__PURE__ */ M(m, {
						size: 16,
						className: "text-danger"
					}), "End"]
				}) : /* @__PURE__ */ N(n, {
					variant: "ghost",
					size: "sm",
					"aria-label": "Start voice session",
					className: t("gap-1.5", Y),
					"data-pulse": ce ? "" : void 0,
					disabled: e === "unavailable" || !C,
					title: he,
					onClick: C,
					"data-testid": `${J}-start`,
					children: [/* @__PURE__ */ M(f, { size: 16 }), I]
				}) : Z ? /* @__PURE__ */ M(o, {
					"aria-label": "End voice session",
					size: "sm",
					variant: "danger",
					className: Y,
					"data-pulse": ce ? "" : void 0,
					icon: /* @__PURE__ */ M(m, { size: 16 }),
					onClick: ee,
					"data-testid": `${J}-stop`
				}) : /* @__PURE__ */ M(o, {
					"aria-label": "Start voice session",
					size: "sm",
					variant: "primary",
					className: Y,
					"data-pulse": ce ? "" : void 0,
					icon: /* @__PURE__ */ M(f, { size: 16 }),
					disabled: e === "unavailable" || !C,
					title: he,
					onClick: C,
					"data-testid": `${J}-start`
				}),
				y ? /* @__PURE__ */ M(_, {
					trigger: Te,
					open: me,
					onClose: y.onCancel,
					placement: we,
					avoidKeepouts: !Se,
					className: Se ? Ae : ke,
					"aria-label": `Confirm: ${y.title}`,
					kind: "voice-confirm",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${J}-pending`,
					children: /* @__PURE__ */ M(Ce, {
						pending: y,
						handleEscape: !1
					})
				}) : null,
				b ? /* @__PURE__ */ M(_, {
					trigger: Te,
					open: pe,
					onClose: b.onCancel,
					placement: we,
					avoidKeepouts: !Se,
					className: Se ? Ae : ke,
					"aria-label": `Choose: ${b.title}`,
					kind: "voice-choice",
					focusOnOpen: "none",
					escapeScope: "inside",
					trapFocus: !1,
					"data-testid": `${J}-pending-choice`,
					children: /* @__PURE__ */ M(ve, {
						choice: b,
						handleEscape: !1,
						compact: Q
					})
				}) : null
			]
		})]
	});
}
//#endregion
//#region src/components/voice/voiceBubbleEngine.ts
var Ie = (e) => Math.min(1, Math.max(0, e)), $ = (e) => {
	let t = Ie(e);
	return t * t * (3 - 2 * t);
}, Le = (e, t) => 1 - Math.exp(-e / t), Re = (e, t) => (e + t + Math.sqrt((e - t) ** 2 + 900)) / 2;
function ze(e) {
	let t = Math.round(Math.min(220, 15 + e * .108));
	return {
		quiet: t,
		loud: Math.round(t * .8)
	};
}
var Be = 96, Ve = .58, He = /* @__PURE__ */ new Map();
function Ue(e) {
	let t = He.get(e);
	if (t) return t;
	let n = document.createElement("canvas");
	n.width = Be, n.height = Be;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = Be / 2, a = r.createRadialGradient(i, i, 0, i, i, i);
	return a.addColorStop(0, "rgba(0,0,0,0.4)"), a.addColorStop(Ve * .6, "rgba(0,0,0,0.44)"), a.addColorStop(Ve * .86, "rgba(0,0,0,0.47)"), a.addColorStop(Ve * 1.16, "rgba(0,0,0,0.13)"), a.addColorStop(1, "rgba(0,0,0,0)"), r.fillStyle = a, r.fillRect(0, 0, Be, Be), r.globalCompositeOperation = "source-in", r.fillStyle = e, r.fillRect(0, 0, Be, Be), He.size > 20 && He.clear(), He.set(e, n), n;
}
function We(e, t) {
	let n = Math.imul(e, 374761393) + Math.imul(t, 668265263);
	return n = Math.imul(n ^ n >>> 13, 1274126177), ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function Ge(e, t) {
	let [n, r] = [Math.floor(e), Math.floor(t)], [i, a] = [$(e - n), $(t - r)], o = We(n, r) * (1 - i) + We(n + 1, r) * i, s = We(n, r + 1) * (1 - i) + We(n + 1, r + 1) * i;
	return o * (1 - a) + s * a;
}
function Ke(e, t) {
	let n = Math.min(t * .2, 380);
	return Math.exp(-((Math.max(0, Math.min(e, t - e)) / n) ** 1.5));
}
function qe(e, t, n, r, i) {
	let a = i * .84 * Math.min(1, .6 + r / 2800), o = Math.min(a, i * .3), s = .68 * Ge(e / 300 + 40, t * .19) + .32 * Ge(e / 150 + 90, t * .24);
	return (o + (a - o) * Ke(e, r)) * (.8 + .36 * s) * (.9 + .16 * n);
}
var Je = 16, Ye = 6, Xe = .86, Ze = .6, Qe = 1.4, $e = .4, et = 4.5, tt = .5, nt = 1.6, rt = class {
	bubbles = [];
	thread = null;
	threadAfter = 1.5;
	next = q(23);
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
	ember = !1;
	stature = 1;
	words = null;
	ceiling(e) {
		return this.height * (.42 + .58 * Ke(e, this.width));
	}
	place(e) {
		let { next: t, width: n } = this, r = Math.min(n * .26, 460) * t() ** 1.2;
		e.x = t() < .45 ? t() * n : t() < .5 ? r : n - r, e.speed = (5 + t() * 5) * (1 + 1.1 * Ke(e.x, n)), e.size = 7 + t() ** 1.5 * 18, e.y = -e.size, e.hue = Math.floor(t() * 3), e.sway = 5 + t() * 9, e.rate = Math.PI * 2 / (9 + t() * 8), e.turn = t() * Math.PI * 2, e.top = .65 + .35 * t();
	}
	resize(e, t) {
		if (e === this.width && t === this.height) return;
		this.width = e, this.height = t, this.flames = new Float32Array(Math.ceil(Math.max(1, e) / Je) + 2), this.coarse = null, this.thread = null;
		let n = ze(e);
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
		return 1 - $((Math.abs(e - this.room.middle) - this.room.half) / t);
	}
	takeShape() {
		let { flames: e, width: t, height: n, time: r, shape: i } = this;
		for (let a = 0; a < e.length; a++) {
			let o = a * Je, s = qe(o, r, i, t, n) * (1 + .2 * this.passing(o)), c = this.overWords(o, Math.max(260, t * .32)), l = c > .001 ? s + (Re(s, this.room.top * 2.4) - s) * c : s;
			e[a] = Math.max(1, Math.min(n, l) * this.stature);
		}
	}
	flameAt(e) {
		let { flames: t } = this, n = Math.min(t.length - 1.001, Math.max(0, e / Je)), r = Math.floor(n);
		return t[r] + (t[r + 1] - t[r]) * (n - r);
	}
	passing(e) {
		if (this.think < .004) return 0;
		let t = (this.crossing * 1.8 - .4) * this.width;
		return this.think * Math.exp(-(((e - t) / (this.width * .17)) ** 2));
	}
	advance(e, t) {
		let n = this.last ? Math.min(.05, Math.max(0, e - this.last) / 1e3) : 0;
		this.last = e, this.time += n, this.rising += ((this.mood === "hear" ? t : 0) - this.rising) * Le(n, Ze / 2), this.level += (this.rising - this.level) * Le(n, Ze / 2), this.shape += (this.level - this.shape) * Le(n, Qe), this.think += (+(this.mood === "think") - this.think) * Le(n, .45), this.light += ((this.mood === "settle" ? .6 : 1) - this.light) * Le(n, .8), this.crossing = this.mood === "think" || this.think > .02 ? (this.crossing + n / et) % 1 : .12, this.stature += ((this.ember ? $e : 1) - this.stature) * Le(n, .9), this.followWords(Le(n, .45)), this.takeShape();
		let r = n * (1 + .45 * this.level) * (.75 + .25 * this.light);
		for (let e of this.bubbles) e.y += e.speed * r, e.y > this.ceiling(e.x) && this.place(e);
		this.spin();
	}
	spot(e) {
		let { width: t, time: n } = this, r = (e.x < t / 2 ? 1 : -1) * Ke(e.x, t) * e.y * .14;
		return e.x + Math.sin(n * e.rate + e.turn) * e.sway + r + 14 * this.passing(e.x);
	}
	lightOf(e, t) {
		let n = this.flameAt(t), r = e.y / (n * e.top);
		if (r >= 1) return 0;
		let i = e.loud ? $((this.level - e.loud + .2) / .4) : 1;
		if (i === 0) return 0;
		let a = e.y < this.room.top + 60 ? this.overWords(t) * (1 - $((e.y - this.room.top) / 60)) : 0;
		return i * $((e.y + e.size) / 46) * (1 - $((r - .45) / .55)) * (1 - .8 * a);
	}
	spin() {
		if (this.thread) {
			this.time - this.thread.born > nt && (this.thread = null, this.threadAfter = this.time + 3 + this.next() * 3);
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
		let s = n.hues.map(Ue);
		for (let t of this.bubbles) {
			let n = s[t.hue];
			if (!n) continue;
			let r = this.spot(t), c = this.passing(r), l = this.lightOf(t, r) * o * (.44 + .2 * a + .4 * c);
			if (l < .004) continue;
			let u = t.size * (1 - .35 * $(t.y / i)) * (1 + .12 * a + .12 * c) / 2 / Ve;
			e.globalAlpha = Ie(l), e.drawImage(n, r - u, i - t.y - u, u * 2, u * 2);
		}
		this.thread && this.drawThread(e, this.thread, n.core), e.globalAlpha = 1;
	}
	drawGround(e, t) {
		let { width: n, height: r } = this, i = Math.ceil(n / Je) + 1, a = Math.ceil(r / Ye) + 1;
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
			let t = this.flames[e], n = this.overWords(e * Je), r = 255 * (Xe + .08999999999999997 * n) * this.stature, o = .08 + .2 * n;
			for (let n = 0; n < a; n++) {
				let s = (a - 1 - n) * Ye / t;
				c.data[(n * i + e) * 4 + 3] = r * (1 - $((s - o) / (1 - o))) ** 1.25;
			}
		}
		s.putImageData(c, 0, 0), e.imageSmoothingEnabled = !0, e.drawImage(o, .5, .5, i - 1, a - 1, 0, r - (a - 1) * Ye, (i - 1) * Je, (a - 1) * Ye);
	}
	drawThread(e, t, n) {
		let r = this.time - t.born, i = t.path.map((e) => [this.spot(e), this.height - e.y]);
		e.globalAlpha = .2 * this.light * $(r / tt) * $((nt - r) / tt), e.strokeStyle = n, e.lineWidth = 1, e.lineCap = "round", e.beginPath(), e.moveTo(...i[0]);
		for (let t = 1; t < i.length - 1; t++) {
			let [n, r] = i[t], [a, o] = t === i.length - 2 ? i[t + 1] : [(n + i[t + 1][0]) / 2, (r + i[t + 1][1]) / 2];
			e.quadraticCurveTo(n, r, a, o);
		}
		e.stroke();
	}
}, it = 1.5, at = {
	listening: "hear",
	thinking: "think",
	speaking: "settle",
	rest: "settle",
	off: "settle"
};
function ot(e) {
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
function st({ state: e, level: t, textRef: n, still: r, resting: i, ember: a = !1 }) {
	let o = k(null), s = k(null), c = k(null), l = k({
		state: e,
		level: t,
		resting: i,
		ember: a
	});
	return l.current = {
		state: e,
		level: t,
		resting: i,
		ember: a
	}, T(() => {
		let e = s.current, t = e?.getContext("2d");
		if (!e || !t) return;
		let n = new rt();
		o.current = n;
		let i = ot(e), a = 1, u = () => {
			a = Math.min(it, globalThis.devicePixelRatio || 1), e.width = Math.max(1, Math.round(e.clientWidth * a)), e.height = Math.max(1, Math.round(e.clientHeight * a)), n.resize(e.clientWidth, e.clientHeight), r && d();
		}, d = () => {
			n.settle(), n.draw(t, a, i);
		};
		c.current = r ? d : null, u();
		let f = typeof ResizeObserver > "u" ? null : new ResizeObserver(u);
		f?.observe(e);
		let p = r ? null : se((e) => {
			let { resting: r, state: o, level: s, ember: c } = l.current;
			n.mood = r ? "settle" : at[o], n.ember = c, n.advance(e, r ? 0 : ie(s)), n.draw(t, a, i);
		});
		return () => {
			p?.(), f?.disconnect();
		};
	}, [r]), T(() => {
		let e = o.current, t = s.current?.getBoundingClientRect(), r = n?.current?.getBoundingClientRect();
		e && (e.words = t && r ? {
			left: r.left - t.left,
			right: r.right - t.left,
			top: t.bottom - r.top
		} : null, c.current?.());
	}), /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ M("div", {
		"aria-hidden": "true",
		className: "absolute inset-0 uic-voice-overlay-blur"
	}), /* @__PURE__ */ M("canvas", {
		ref: s,
		"aria-hidden": "true",
		"data-testid": "voice-overlay-bubbles",
		className: "absolute inset-0 block w-full h-full uic-voice-overlay-field"
	})] });
}
//#endregion
//#region src/components/voice/VoiceOverlay.tsx
var ct = 600;
function lt({ state: n, level: r, words: i = "", answer: a = null, card: o = null, height: s, className: c, "data-testid": l = "voice-overlay" }) {
	let u = n === "listening" || n === "thinking" || n === "speaking", d = o != null && o !== !1, f = u || d, [p, m] = A(f), h = e();
	T(() => {
		if (f) {
			m(!0);
			return;
		}
		let e = setTimeout(() => m(!1), ct);
		return () => clearTimeout(e);
	}, [f]);
	let g = k(null), _ = k({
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
	let S = b && /* @__PURE__ */ N("p", {
		ref: g,
		"data-testid": y ? "voice-overlay-answer" : "voice-overlay-words",
		"data-settled": !y && n !== "listening" ? "" : void 0,
		...y ? {
			role: "status",
			"data-answer": ""
		} : {},
		className: "uic-voice-overlay-text relative m-0 max-w-[min(56rem,100%)] text-center text-balance font-mono font-normal text-base leading-6",
		children: [y ? /* @__PURE__ */ M("span", { children: y }) : b.split(/\s+/).map((e, t) => /* @__PURE__ */ N("span", {
			className: "uic-voice-overlay-word",
			children: [t > 0 ? " " : "", e]
		}, `${t}-${e}`)), !y && n === "listening" && /* @__PURE__ */ M("span", {
			"aria-hidden": "true",
			className: "uic-voice-overlay-caret"
		})]
	}, y ? "answer" : "words"), C = /* @__PURE__ */ N("div", {
		"data-testid": l,
		"data-state": f ? n : "leaving",
		...d ? { "data-asks": "" } : {},
		"data-motion": h ? "still" : "moving",
		className: t("uic-voice-overlay absolute inset-x-0 bottom-0 z-20 h-[min(34%,26rem)] overflow-hidden pointer-events-none", !f && "uic-voice-overlay-out", c),
		style: x,
		children: [/* @__PURE__ */ M(st, {
			state: n,
			level: r,
			textRef: g,
			still: h,
			resting: d
		}), !d && /* @__PURE__ */ M("div", {
			className: "absolute inset-x-0 bottom-0 flex justify-center px-4 pb-7",
			children: S
		})]
	});
	return d ? /* @__PURE__ */ N(j, { children: [C, /* @__PURE__ */ N("div", {
		"data-testid": `${l}-card`,
		"data-takes-escape": "",
		className: "uic-voice-overlay uic-voice-overlay-card absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-7 pointer-events-none",
		children: [S && /* @__PURE__ */ M("div", {
			className: "rounded-md px-2.5 py-0.5 bg-(--uic-voice-ground)",
			children: S
		}), /* @__PURE__ */ M("div", {
			className: "w-full max-w-[34rem] max-h-[60vh] overflow-y-auto rounded-md p-0.5 pointer-events-auto",
			children: o
		})]
	})] }) : C;
}
//#endregion
//#region src/components/voice/useBandPlace.ts
var ut = 500, dt = .6;
function ft(e, t) {
	let [n, r] = A(e);
	return T(() => {
		if (e) {
			r(!0);
			return;
		}
		let n = setTimeout(() => r(!1), t);
		return () => clearTimeout(n);
	}, [e, t]), e || n;
}
function pt(e) {
	let t = e?.offsetParent;
	if (!e || !t) return 0;
	let n = t.getBoundingClientRect(), r = n.bottom;
	for (let i of t.querySelectorAll(`[${g}]`)) {
		if (e.contains(i) || i.closest("[inert]")) continue;
		let t = i.getBoundingClientRect();
		t.width > 0 && t.height > 0 && n.bottom - t.bottom < 48 && (r = Math.min(r, t.top));
	}
	let i = n.bottom - r;
	return i > 0 && i < n.height * dt ? Math.ceil(i) + 8 : 0;
}
function mt(e, t) {
	let [n, r] = A(0);
	return D(() => {
		if (!t) return;
		let n = () => r(pt(e.current));
		n();
		let i = setInterval(n, ut);
		return () => clearInterval(i);
	}, [e, t]), n;
}
//#endregion
//#region src/components/voice/voiceDialogueModel.ts
var ht = 4, gt = 2, _t = /[.!?…]+["')\]]*(?=\s|$)/g;
function vt(e, t = 2, n = 220) {
	let r = e.trim().replace(/\s+/g, " "), i = 0, a = 0;
	for (let e of r.matchAll(_t)) {
		let r = e.index + e[0].length;
		if (r > n && a > 0 || (i = r, ++a === t)) break;
	}
	let o = i > 0 && i <= n ? r.slice(0, i) : r;
	if (o.length <= n) return o;
	let s = o.slice(0, n), c = Math.max(s.lastIndexOf("; "), s.lastIndexOf(", "));
	return `${(c > n * .6 ? s.slice(0, c) : s.replace(/\s+\S*$/, "")).replace(/[,;:.]+$/, "")}…`;
}
function yt(e) {
	let t = -Infinity;
	return e.map((e, n) => (typeof e.at == "number" && (t = e.at), {
		row: e,
		i: n,
		at: t
	})).sort((e, t) => e.at - t.at || e.i - t.i).map(({ row: e }) => e);
}
var bt = (e, t = !1, n = 4) => Math.max(0, e - (n - (t ? gt : 0)));
function xt(e, { back: t = 0, waiting: n = !1, visible: r = 4 } = {}) {
	let i = yt(e), a = +!!n, o = i.length - 1 - Math.min(Math.max(0, t), bt(i.length, n, r));
	return i.map((e, t) => {
		let i = o - t + a;
		return {
			row: e,
			depth: t > o ? "ahead" : i < r - +!!n ? Math.min(3, i) : "gone"
		};
	});
}
function St(e) {
	let t = yt(e), n = t.map((e) => e.kind === "speech" && e.speaker.role === "person").lastIndexOf(!0), r = t.slice(n + 1), i = r.filter((e) => e.kind === "speech").at(-1) ?? r.at(-1);
	return [...n >= 0 ? [t[n]] : [], ...i ? [i] : []];
}
var Ct = (e) => Math.min(12e3, Math.max(3200, e.split(/\s+/).filter(Boolean).length * 330));
function wt(e) {
	return e.busy || e.waiting || (e.reading || e.opened) && e.hasRows ? "open" : e.rest === "line" && (e.hasRows || e.hint) ? "rest" : "away";
}
//#endregion
//#region src/components/voice/VoiceDialogue.tsx
var Tt = 320, Et = 600, Dt = 44, Ot = 1600, kt = 2, At = 200, jt = (e) => {
	if (e === void 0 || typeof e == "string") return e ?? "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleTimeString("en-GB", {
		hour: "2-digit",
		minute: "2-digit"
	});
}, Mt = (e) => e.length <= At ? e : `… ${e.slice(-200).replace(/^\S*\s/, "")}`;
function Nt({ speaker: e }) {
	return /* @__PURE__ */ M("span", {
		"aria-hidden": "true",
		"data-role": e.role,
		className: "uic-voice-dialogue-mark inline-flex shrink-0 items-center justify-center rounded-full",
		children: /* @__PURE__ */ M(a, {
			size: "xs",
			weight: "semibold",
			children: e.mark ?? e.name.slice(0, 1).toUpperCase()
		})
	});
}
function Pt({ row: e }) {
	let { link: t, action: r } = e;
	return !t && !r ? null : /* @__PURE__ */ N(j, { children: [t ? /* @__PURE__ */ N(j, { children: [" ", /* @__PURE__ */ M(y, {
		href: t.href,
		className: "pointer-events-auto",
		onClick: t.onOpen ? (e) => {
			e.metaKey || e.ctrlKey || e.shiftKey || (e.preventDefault(), t.onOpen?.());
		} : void 0,
		"data-testid": "voice-dialogue-link",
		children: t.label
	})] }) : null, r ? /* @__PURE__ */ N(j, { children: [" ", /* @__PURE__ */ M(n, {
		variant: "link",
		className: "pointer-events-auto",
		onClick: r.onAction,
		"data-testid": "voice-dialogue-action",
		children: r.label
	})] }) : null] });
}
function Ft({ row: e }) {
	let { speaker: t, arriving: n = !1 } = e, r = e.text.trim(), i = n ? Mt(r) : vt(r);
	return /* @__PURE__ */ N(j, { children: [
		/* @__PURE__ */ M(Nt, { speaker: t }),
		/* @__PURE__ */ M(a, {
			size: "sm",
			weight: "semibold",
			tone: t.role === "person" ? "secondary" : "primary",
			truncate: !0,
			children: t.name
		}),
		/* @__PURE__ */ N(a, {
			size: "base",
			tone: e.bad ? "danger" : "primary",
			as: "p",
			wrap: !0,
			title: i === r ? void 0 : r,
			"data-testid": "voice-dialogue-words",
			children: [
				n ? i.split(/\s+/).filter(Boolean).map((e, t) => /* @__PURE__ */ N("span", {
					className: "uic-voice-overlay-word",
					children: [t > 0 ? " " : "", e]
				}, `${t}-${e}`)) : i,
				n ? /* @__PURE__ */ M("span", {
					"aria-hidden": "true",
					className: "uic-voice-overlay-caret"
				}) : null,
				/* @__PURE__ */ M(Pt, { row: e })
			]
		})
	] });
}
function It({ row: e }) {
	let t = e.bad ? "failed" : e.status ?? "done", n = e.icon ?? (t === "running" ? /* @__PURE__ */ M(b, {
		size: "sm",
		decorative: !0
	}) : M(t === "failed" ? s : u, { size: 13 }));
	return /* @__PURE__ */ N(i, {
		gap: "xs",
		wrap: !1,
		className: "uic-voice-dialogue-did min-w-0",
		"data-status": t,
		children: [/* @__PURE__ */ M("span", {
			"aria-hidden": "true",
			className: "inline-flex shrink-0 items-center",
			children: n
		}), /* @__PURE__ */ N(a, {
			size: "sm",
			tone: t === "failed" ? "danger" : "secondary",
			truncate: !0,
			title: e.text,
			"data-testid": "voice-dialogue-words",
			children: [vt(e.text, 1, 160), /* @__PURE__ */ M(Pt, { row: e })]
		})]
	});
}
function Lt({ item: { row: e, depth: t }, fresh: n }) {
	let [r] = A(n), i = jt(e.at);
	return /* @__PURE__ */ M("div", {
		className: "uic-voice-dialogue-row",
		"data-depth": t,
		"data-kind": e.kind === "speech" && e.speaker.role === "person" ? "request" : e.kind,
		"data-new": r ? "" : void 0,
		"aria-hidden": t === "gone" || t === "ahead" || void 0,
		"data-testid": "voice-dialogue-row",
		children: /* @__PURE__ */ M("div", {
			className: "min-h-0 overflow-hidden",
			children: /* @__PURE__ */ N("div", {
				className: "uic-voice-dialogue-cols py-1",
				children: [e.kind === "speech" ? /* @__PURE__ */ M(Ft, { row: e }) : /* @__PURE__ */ M(It, { row: e }), /* @__PURE__ */ M(a, {
					size: "xs",
					tone: "tertiary",
					tabular: !0,
					className: "uic-voice-dialogue-time justify-self-end",
					children: i
				})]
			})
		})
	});
}
function Rt(e) {
	let t = e.at(-1);
	return !t || t.kind === "speech" && (t.arriving || t.speaker.role === "person") || t.kind === "activity" && t.status === "running" ? "" : t.kind === "speech" ? `${t.speaker.name}: ${vt(t.text)}` : t.text;
}
function zt(e, t, n, r) {
	let i = k(null), a = k({
		newest: e,
		line: 0,
		card: 0
	});
	return D(() => {
		let r = i.current?.querySelector(":scope > :last-child .uic-voice-dialogue-cols")?.offsetHeight ?? 0, o = {
			newest: e,
			line: r,
			card: t.current?.offsetHeight ?? 0
		}, s = (a.current.newest === e && a.current.line ? r - a.current.line : 0) - (o.card ? 0 : a.current.card);
		a.current = o, s !== 0 && !n && i.current?.animate?.([{ transform: `translateY(${s}px)` }, { transform: "none" }], {
			duration: 320,
			easing: "cubic-bezier(0.22, 0.8, 0.3, 1)"
		});
	}), T(() => {
		let e = i.current, t = e?.parentElement;
		if (!e || !t || typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(() => {
			t.toggleAttribute("data-cut", e.offsetHeight > t.clientHeight + 1);
		});
		return n.observe(e), n.observe(t), () => n.disconnect();
	}, [r]), i;
}
function Bt(e, t) {
	let n = e.at(-1), r = n ? `${n.id} ${n.text}` : "", [i, a] = A(!1), [o, s] = A(""), c = k({
		key: r,
		busy: t,
		id: n?.id
	}), l = k(e);
	return l.current = e, T(() => {
		let e = c.current;
		c.current = {
			key: r,
			busy: t,
			id: n?.id
		};
		let i = l.current;
		if (s(!t && e.id !== void 0 && e.id !== n?.id && !i.some((t) => t.id === e.id) ? i.slice(-4).map((e) => vt(e.text)).join(" ") : ""), t) {
			a(!0);
			return;
		}
		if (!(e.key === r && !e.busy)) {
			if (!r) {
				a(!1);
				return;
			}
			a(!0);
		}
	}, [r, t]), T(() => {
		if (!i || t) return;
		let e = setTimeout(() => a(!1), Ct(o || vt(r)));
		return () => clearTimeout(e);
	}, [
		i,
		t,
		r,
		o
	]), i;
}
function Vt({ state: n, level: o, rows: s, card: c = null, hint: l, control: d, foot: f, rest: p = "line", restForMs: m, label: h = "Voice dialogue", className: g, "data-testid": _ = "voice-dialogue" }) {
	let v = e(), y = O(() => yt(s), [s]), b = c != null && c !== !1, x = n === "listening" || n === "thinking" || n === "speaking" || y.at(-1)?.kind === "activity" && y.at(-1).status === "running", S = Bt(y, x || b), [C, w] = A(!1), [ee, E] = A(0), [D, j] = A(!1), [P, F] = A(!1), I = wt({
		busy: x,
		waiting: b,
		reading: S,
		opened: C,
		hasRows: y.length > 0,
		hint: !!l || !!d,
		rest: P ? "away" : p
	}), L = I === "open", R = y.at(-1)?.id;
	T(() => {
		E(0);
	}, [
		R,
		x,
		b
	]), T(() => {
		(x || b) && w(!1);
	}, [x, b]), T(() => {
		if (!C || D) return;
		let e = setTimeout(() => {
			w(!1), E(0);
		}, Ot);
		return () => clearTimeout(e);
	}, [C, D]), T(() => {
		if (L) {
			F(!1);
			return;
		}
		if (m === void 0 || D) return;
		let e = setTimeout(() => F(!0), m);
		return () => clearTimeout(e);
	}, [
		L,
		m,
		D
	]);
	let z = ft(L, Tt), B = I !== "away" || !!f, ne = ft(B, Et), re = bt(y.length, b), V = te((e) => {
		w((e) => e || !L), E((t) => Math.min(re, Math.max(0, t + e)));
	}, [re, L]), H = re > 0, ie = k(null), ae = k(0);
	T(() => {
		let e = ie.current;
		if (!e || !H) return;
		let t = (e) => {
			if (e.target.closest("[data-voice-dialogue-card]")) return;
			e.preventDefault(), ae.current += e.deltaY;
			let t = Math.trunc(ae.current / Dt);
			t && (ae.current -= t * Dt, V(-t));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, [
		H,
		V,
		I
	]), T(() => {
		if (!D || !H) return;
		let e = (e) => {
			e.key !== "ArrowUp" && e.key !== "ArrowDown" || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || _e(document.activeElement) || document.activeElement?.closest("[data-voice-dialogue-card]") || (e.preventDefault(), e.stopPropagation(), V(e.key === "ArrowUp" ? 1 : -1));
		};
		return globalThis.addEventListener("keydown", e, !0), () => globalThis.removeEventListener("keydown", e, !0);
	}, [
		D,
		H,
		V
	]);
	let U = (e) => {
		e.key === "Escape" && C ? (e.stopPropagation(), w(!1), E(0)) : (e.key === "ArrowUp" || e.key === "ArrowDown") && H && !D && (e.preventDefault(), V(e.key === "ArrowUp" ? 1 : -1));
	}, W = k(null);
	W.current ??= new Set(y.map((e) => e.id));
	let G = W.current;
	T(() => {
		if (z) for (let e of y) G.add(e.id);
	});
	let K = xt(y, {
		back: ee,
		waiting: b
	}), oe = Math.max(0, K.findIndex((e) => e.depth !== "gone") - kt), se = L ? [] : St(y), q = k(null), J = mt(q, ne), ce = k(null), le = zt(R, ce, v, z), Y = !v && (L || I === "rest" && J === 0), ue = ft(Y, Et) && !v;
	return ne ? /* @__PURE__ */ N("div", {
		ref: q,
		"data-testid": _,
		"data-stand": I,
		...b ? {
			"data-asks": "",
			"data-takes-escape": ""
		} : {},
		className: t("uic-voice-dialogue pointer-events-none absolute inset-0 z-20 overflow-hidden", !B && "uic-voice-dialogue-out", g),
		children: [
			ue && /* @__PURE__ */ M("div", {
				"data-testid": `${_}-band`,
				"data-state": L ? n : Y ? "ember" : "leaving",
				className: t("uic-voice-overlay absolute inset-x-0 bottom-0 h-[min(34%,26rem)] overflow-hidden", !Y && "uic-voice-overlay-out"),
				children: /* @__PURE__ */ M(st, {
					state: n,
					level: o,
					still: !1,
					resting: b,
					ember: !L
				})
			}),
			/* @__PURE__ */ N("div", {
				ref: ie,
				style: J ? { bottom: J } : void 0,
				onPointerEnter: () => j(!0),
				onPointerLeave: () => j(!1),
				onKeyDown: U,
				className: "uic-voice-dialogue-place absolute inset-x-0 bottom-0 mx-auto w-full max-w-[56rem] px-4",
				"data-testid": `${_}-place`,
				children: [
					/* @__PURE__ */ M("div", {
						className: "uic-voice-dialogue-space flex flex-col justify-end",
						children: z && /* @__PURE__ */ N("div", {
							className: t("uic-voice-dialogue-stack relative flex min-h-0 flex-col", !L && "uic-voice-dialogue-leaves"),
							children: [
								(K.length > 0 || b) && /* @__PURE__ */ M("div", {
									"aria-hidden": "true",
									className: "uic-voice-dialogue-shade"
								}),
								/* @__PURE__ */ M("div", {
									role: "log",
									"aria-label": h,
									"aria-live": "off",
									tabIndex: H ? 0 : void 0,
									"data-rolled": ee > 0 ? "" : void 0,
									className: "uic-voice-dialogue-rows relative flex min-h-0 flex-col justify-end overflow-hidden outline-none",
									"data-testid": `${_}-rows`,
									children: /* @__PURE__ */ M("div", {
										ref: le,
										className: "flex flex-none flex-col",
										children: K.slice(oe).map((e) => /* @__PURE__ */ M(Lt, {
											item: e,
											fresh: !G.has(e.row.id)
										}, e.row.id))
									})
								}),
								b && /* @__PURE__ */ M("div", {
									"data-voice-dialogue-card": "",
									className: "uic-voice-dialogue-ask pointer-events-auto relative",
									"data-testid": `${_}-card`,
									children: /* @__PURE__ */ M("div", {
										className: "min-h-0 overflow-hidden",
										children: /* @__PURE__ */ M("div", {
											ref: ce,
											className: "uic-voice-dialogue-cols pb-1 pt-2",
											children: /* @__PURE__ */ M("div", {
												className: "uic-voice-dialogue-card col-start-3 col-end-5 min-w-0 overflow-y-auto",
												children: c
											})
										})
									})
								})
							]
						})
					}),
					/* @__PURE__ */ N("div", {
						className: "relative flex h-10 items-center gap-3",
						children: [/* @__PURE__ */ N("div", {
							className: "min-w-0 flex-1",
							children: [L && (l || ee > 0) && /* @__PURE__ */ M("div", {
								className: "uic-voice-dialogue-cols items-center",
								children: /* @__PURE__ */ M(a, {
									size: "xs",
									tone: "tertiary",
									truncate: !0,
									className: "col-start-3",
									"data-testid": `${_}-hint`,
									children: ee > 0 ? "Earlier. Roll down for the newest" : l
								})
							}), !L && (se.length > 0 || l || d) && (I === "rest" || !B) && /* @__PURE__ */ N(i, {
								gap: "md",
								justify: se.length > 0 ? "between" : "center",
								wrap: !1,
								className: "uic-voice-dialogue-line relative min-w-0",
								"data-testid": `${_}-line`,
								children: [
									/* @__PURE__ */ M("div", {
										"aria-hidden": "true",
										className: "uic-voice-dialogue-shade"
									}),
									se.length > 0 && /* @__PURE__ */ M("button", {
										type: "button",
										"aria-label": "Show the dialogue",
										onClick: () => {
											w(!0), j(!0);
										},
										className: "pointer-events-auto relative flex min-w-0 cursor-pointer items-center gap-4 border-0 bg-transparent p-0",
										children: se.map((e, t) => /* @__PURE__ */ N(i, {
											gap: "sm",
											wrap: !1,
											className: t === 0 && se.length > 1 ? "max-w-1/2 shrink-0" : "min-w-0",
											children: [e.kind === "speech" ? /* @__PURE__ */ M(Nt, { speaker: e.speaker }) : /* @__PURE__ */ M("span", {
												"aria-hidden": "true",
												className: "inline-flex shrink-0 text-text-tertiary",
												children: /* @__PURE__ */ M(u, { size: 13 })
											}), /* @__PURE__ */ M(a, {
												size: "sm",
												tone: "secondary",
												truncate: !0,
												children: vt(e.text, 1, 90)
											})]
										}, e.id))
									}),
									l ? /* @__PURE__ */ M(a, {
										size: "xs",
										tone: "tertiary",
										className: "relative shrink-0",
										children: l
									}) : null
								]
							})]
						}), d && B ? /* @__PURE__ */ M("span", {
							className: "pointer-events-auto relative inline-flex shrink-0 items-center",
							"data-testid": `${_}-control`,
							children: d
						}) : null]
					}),
					f ? /* @__PURE__ */ M(r, {
						gap: "none",
						className: "pointer-events-auto relative pb-3 pt-1",
						"data-testid": `${_}-foot`,
						children: f
					}) : null
				]
			}),
			/* @__PURE__ */ M(a, {
				className: "sr-only",
				role: "status",
				children: L ? Rt(y) : ""
			})
		]
	}) : null;
}
//#endregion
//#region src/components/voice/VoiceHoldButton.tsx
var Ht = {
	off: "Voice off",
	rest: "",
	listening: "Listening",
	thinking: "Thinking",
	speaking: "Speaking"
}, Ut = {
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
}, Wt = () => typeof performance > "u" ? Date.now() : performance.now(), Gt = () => ae(Wt());
function Kt({ state: e = "rest", level: n, onHoldStart: r, onHoldEnd: i, label: a = "Hold to talk", showLabel: o = !1, size: s = "sm", simulate: c = !1, disabled: l = !1, disabledReason: u, className: d, "data-testid": f = "voice-hold-button" }) {
	let [p, m] = A(!1), [h, g] = A(null), _ = k(null), v = k([]), y = k({
		onHoldStart: r,
		onHoldEnd: i
	});
	y.current = {
		onHoldStart: r,
		onHoldEnd: i
	};
	let b = te(() => {
		v.current.forEach(clearTimeout), v.current = [];
	}, []), x = te((e) => {
		_.current || (_.current = {
			source: e,
			at: Wt()
		}, b(), g(null), m(!0), y.current.onHoldStart?.(e));
	}, [b]), S = te((e) => {
		let t = _.current;
		t && (_.current = null, m(!1), y.current.onHoldEnd?.({
			cancelled: e,
			heldMs: Math.round(Wt() - t.at),
			source: t.source
		}), c && !e && (g("thinking"), v.current = [setTimeout(() => g("speaking"), 1400), setTimeout(() => g(null), 4200)]));
	}, [c]);
	T(() => {
		l && S(!0);
	}, [l, S]);
	let C = k(S);
	C.current = S, T(() => () => {
		C.current(!0), b();
	}, [b]);
	let w = (e) => {
		if (e.key === "Escape" && _.current) {
			e.preventDefault(), e.stopPropagation(), S(!0);
			return;
		}
		e.key !== " " && e.key !== "Enter" || e.metaKey || e.ctrlKey || e.altKey || (e.preventDefault(), !e.repeat && !l && x("keyboard"));
	}, ee = (e) => {
		(e.key === " " || e.key === "Enter") && (e.preventDefault(), _.current?.source === "keyboard" && S(!1));
	}, E = (e) => {
		e.button !== 0 || l || (e.currentTarget.setPointerCapture?.(e.pointerId), x("pointer"));
	}, D = (e) => () => {
		_.current?.source === "pointer" && S(e);
	}, O = p ? "listening" : h ?? e, P = Ht[O], F = Ut[s], I = O === "listening" || O === "thinking" || O === "speaking", L = c ? Gt : n;
	return /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ N("button", {
		"data-ui-part": "",
		type: "button",
		"data-testid": f,
		"data-state": O,
		disabled: l,
		"aria-label": a,
		"aria-pressed": p,
		title: l && u ? u : `${a} · hold Space when focused`,
		onKeyDown: w,
		onKeyUp: ee,
		onBlur: () => S(!0),
		onPointerDown: E,
		onPointerUp: D(!1),
		onPointerCancel: D(!0),
		onLostPointerCapture: D(!0),
		onContextMenu: (e) => {
			_.current && e.preventDefault();
		},
		onClick: (e) => {
			e.detail === 0 && (_.current ? S(!1) : x("click"));
		},
		className: t("shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md border cursor-pointer select-none touch-none transition-colors", "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary", "disabled:opacity-40 disabled:cursor-not-allowed", I ? "border-primary-border bg-primary-bg text-primary-fg" : "border-transparent bg-transparent text-text-secondary hover:bg-surface-hover", F.button, d),
		children: [/* @__PURE__ */ M(ge, {
			state: l ? "off" : O,
			...L === void 0 ? {} : { level: L },
			className: t("shrink-0", F.wave)
		}), o && /* @__PURE__ */ M("span", {
			"aria-hidden": "true",
			className: t("font-medium whitespace-nowrap", F.text),
			children: P || a
		})]
	}), /* @__PURE__ */ M("span", {
		role: "status",
		className: "sr-only",
		children: I ? P : ""
	})] });
}
//#endregion
export { L as VOICE_CHOICE_MAX, ht as VOICE_DIALOGUE_VISIBLE, I as VOICE_NOTE_MAX, P as VOICE_PHASES, F as VOICE_PHASE_LABEL, De as VOICE_SHEET_QUERY, re as VOICE_WAVE_STATES, ne as VoiceActivityRing, ve as VoiceChoiceCard, Ce as VoiceConfirmCard, Vt as VoiceDialogue, Fe as VoiceDock, Kt as VoiceHoldButton, lt as VoiceOverlay, Ee as VoiceTurnStrip, ge as VoiceWave, xt as dialogueWindow, St as lastExchange, vt as shortWords, ae as simulateVoiceLevel, V as voiceWaveState };
