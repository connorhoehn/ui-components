import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Text-CNzUNZwm.js";
import { t as r } from "./IconButton-DBa7thdk.js";
import { It as i, g as a } from "./Icons-DxbpIG3P.js";
import { t as o } from "./Tooltip-Bx4hHU7Y.js";
import { t as s } from "./Link-Ck34hHmc.js";
import { n as c } from "./Avatar-U_oPf63F.js";
import { t as l } from "./LiveRegion-DOMNUSPR.js";
import { at as u, ut as d } from "./BreakoutRoomsPanel-BQhtoZ8I.js";
import { useCallback as f, useEffect as p, useLayoutEffect as m, useRef as h, useState as g } from "react";
import { Fragment as _, jsx as v, jsxs as y } from "react/jsx-runtime";
import { createPortal as b } from "react-dom";
//#region src/components/video/RecordingConsentNotice.tsx
var x = {
	recording: "Recording",
	transcription: "Transcription",
	both: "Recording and transcription"
};
function S({ open: i, kind: o, startedBy: c, privacyHref: l, privacyLabel: d = "Privacy policy", onDismiss: f, title: p, description: m, acknowledgeLabel: h = "OK", onAcknowledge: g, secondaryLabel: b, onSecondary: S, placement: w = "overlay", className: T, "data-testid": E = "recording-consent" }) {
	if (!i) return null;
	let D = p ?? x[o];
	if (w === "indicator") {
		let e = typeof m == "string" ? `${D}. ${m}` : `${D}${c ? `, started by ${c}` : ""}. By attending you agree to be included.`;
		return /* @__PURE__ */ v(C, {
			kind: o,
			sentence: e,
			testId: E,
			...T ? { className: T } : {}
		});
	}
	let O = g || S && b ? /* @__PURE__ */ y(_, { children: [g && /* @__PURE__ */ v(t, {
		size: "sm",
		variant: "primary",
		onClick: g,
		"data-testid": `${E}-acknowledge`,
		children: h
	}), S && b && /* @__PURE__ */ v(t, {
		size: "sm",
		variant: "ghost",
		onClick: S,
		"data-testid": `${E}-secondary`,
		children: b
	})] }) : null;
	if (w === "line") {
		let t = typeof m == "string" ? `${D} · ${m}` : `${D}${c ? ` by ${c}` : ""} · by attending you agree to be included`;
		return /* @__PURE__ */ y("div", {
			role: "status",
			"aria-live": "polite",
			"aria-label": D,
			"data-testid": E,
			"data-kind": o,
			"data-placement": "line",
			title: t,
			className: e("flex h-8 min-w-0 items-center gap-1.5", T),
			children: [
				/* @__PURE__ */ v("span", {
					"aria-hidden": !0,
					className: "h-2 w-2 shrink-0 rounded-full bg-danger"
				}),
				/* @__PURE__ */ v(n, {
					size: "xs",
					tone: "secondary",
					className: "min-w-0 truncate",
					children: t
				}),
				l && /* @__PURE__ */ v(n, {
					size: "xs",
					className: "shrink-0",
					children: /* @__PURE__ */ v(s, {
						href: l,
						external: !0,
						className: "text-primary-fg underline",
						"data-testid": `${E}-privacy`,
						children: d
					})
				}),
				O && /* @__PURE__ */ v("span", {
					className: "flex shrink-0 items-center gap-1",
					children: O
				}),
				/* @__PURE__ */ v(r, {
					"aria-label": "Dismiss recording note",
					variant: "ghost",
					size: "sm",
					icon: /* @__PURE__ */ v(a, {}),
					onClick: () => f?.(),
					className: "h-6 w-6 shrink-0",
					"data-testid": `${E}-dismiss`
				})
			]
		});
	}
	return /* @__PURE__ */ v("section", {
		"data-ui-part": "",
		role: "status",
		"aria-live": "polite",
		"aria-label": D,
		"data-testid": E,
		"data-kind": o,
		className: e("w-[min(30rem,calc(100%-2rem))] rounded-lg border border-border bg-surface p-4 shadow-lg", w === "overlay" && "absolute left-1/2 top-3 z-30 -translate-x-1/2", T),
		children: /* @__PURE__ */ y("div", {
			className: "flex items-start gap-3",
			children: [
				/* @__PURE__ */ v(u, {
					"aria-hidden": !0,
					size: 16,
					className: "mt-0.5 shrink-0 text-text-primary"
				}),
				/* @__PURE__ */ y("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ v(n, {
							as: "p",
							size: "sm",
							weight: "semibold",
							children: D
						}),
						/* @__PURE__ */ y(n, {
							as: "p",
							size: "sm",
							tone: "secondary",
							className: "mt-1 block",
							children: [m ?? /* @__PURE__ */ y(_, { children: [c ? `Started by ${c}. ` : "Started. ", "By attending this meeting, you agree to being included."] }), l && /* @__PURE__ */ y(_, { children: [" ", /* @__PURE__ */ v(s, {
								href: l,
								external: !0,
								className: "text-primary-fg underline",
								"data-testid": `${E}-privacy`,
								children: d
							})] })]
						}),
						O && /* @__PURE__ */ v("div", {
							className: "mt-3 flex items-center gap-2",
							children: O
						})
					]
				}),
				/* @__PURE__ */ v(r, {
					"aria-label": "Dismiss",
					variant: "ghost",
					size: "sm",
					icon: /* @__PURE__ */ v(a, {}),
					onClick: () => f?.(),
					"data-testid": `${E}-dismiss`
				})
			]
		})
	});
}
function C({ kind: t, sentence: n, testId: r, className: i }) {
	let [a, s] = g(""), c = h(n);
	return p(() => {
		s(c.current);
	}, []), /* @__PURE__ */ y("span", {
		className: e("inline-flex shrink-0 items-center", i),
		"data-testid": r,
		"data-kind": t,
		"data-placement": "indicator",
		children: [/* @__PURE__ */ v(o, {
			content: n,
			placement: "top",
			"data-testid": `${r}-tooltip`,
			children: /* @__PURE__ */ v("span", {
				role: "img",
				tabIndex: 0,
				"aria-label": n,
				className: "inline-flex h-4 w-4 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary",
				"data-testid": `${r}-dot`,
				children: /* @__PURE__ */ v("span", {
					"aria-hidden": !0,
					className: "h-2 w-2 rounded-full bg-danger"
				})
			})
		}), /* @__PURE__ */ v(l, {
			message: a,
			role: "none",
			"data-testid": `${r}-announce`
		})]
	});
}
var w = "ui-components:consent-dismissed:", T = /* @__PURE__ */ new Set();
function E(e) {
	try {
		return e === "local" ? window.localStorage : window.sessionStorage;
	} catch {
		return null;
	}
}
function D(e, t) {
	if (T.has(e)) return !0;
	try {
		return E(t)?.getItem(w + e) === "1";
	} catch {
		return !1;
	}
}
function O(e, t = {}) {
	let n = t.storage ?? "session", [r, i] = g(() => e ? D(e, n) : !1);
	return p(() => {
		i(e ? D(e, n) : !1);
	}, [e, n]), {
		dismissed: r,
		dismiss: f(() => {
			if (e) {
				T.add(e);
				try {
					E(n)?.setItem(w + e, "1");
				} catch {}
				i(!0);
			}
		}, [e, n]),
		reset: f(() => {
			if (e) {
				T.delete(e);
				try {
					E(n)?.removeItem(w + e);
				} catch {}
				i(!1);
			}
		}, [e, n])
	};
}
//#endregion
//#region src/components/video/CallFaces.tsx
function k({ people: t, rest: n = [], size: r = 28, onOpen: a, openLabel: s = "Show the call", arrivals: l = !0, className: u, "data-testid": f = "call-faces" }) {
	let p = j(t);
	if (t.length === 0) return null;
	let m = [...t.map((e) => e.simulated ? `${e.name} (${d.toLowerCase()})` : e.name), ...n].join(", "), h = /* @__PURE__ */ y(_, { children: [t.map((t) => /* @__PURE__ */ y("span", {
		title: t.highlight ? `${t.name}: ${t.highlight.label}` : [[t.name, t.role].filter(Boolean).join(", "), t.simulated && "Simulated"].filter(Boolean).join(" · "),
		className: e("relative inline-flex shrink-0 rounded-full ring-offset-1 ring-offset-surface transition-shadow", t.highlight ? "ring-2 ring-info" : t.speaking && "ring-2 ring-success"),
		"data-testid": `${f}-face`,
		"data-person": t.id,
		"data-speaking": t.speaking ? "true" : "false",
		"data-simulated": t.simulated ? "true" : void 0,
		"data-track-kind": t.video ? "camera" : t.pictureUrl ? "portrait" : "avatar",
		children: [
			t.video ? /* @__PURE__ */ v("span", {
				className: "block overflow-hidden rounded-full bg-video-tile [&_video]:h-full [&_video]:w-full [&_video]:object-cover",
				style: {
					width: r,
					height: r
				},
				children: t.video
			}) : /* @__PURE__ */ v(c, {
				name: t.name,
				...t.pictureUrl ? { src: t.pictureUrl } : {},
				size: r,
				showTitle: !1
			}),
			t.simulated && /* @__PURE__ */ v("span", {
				"aria-hidden": "true",
				className: "absolute -bottom-0.5 -right-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-text-primary text-surface ring-1 ring-surface",
				"data-testid": `${f}-simulated`,
				children: /* @__PURE__ */ v(i, { size: 9 })
			}),
			l && p === t.id && /* @__PURE__ */ v(M, {
				name: t.name,
				role: t.role,
				testId: `${f}-arrival`
			})
		]
	}, t.id)), n.length > 0 && /* @__PURE__ */ v("span", {
		title: n.join(", "),
		"data-testid": `${f}-more`,
		className: "grid shrink-0 place-items-center rounded-full bg-surface-hover text-xs font-medium tabular-nums text-text-secondary",
		style: {
			width: r,
			height: r
		},
		children: `+${n.length}`
	})] }), g = "inline-flex shrink-0 items-center gap-1.5";
	return a ? /* @__PURE__ */ v(o, {
		content: s,
		placement: "bottom",
		children: /* @__PURE__ */ v("button", {
			"data-ui-part": "",
			type: "button",
			onClick: a,
			"aria-label": `${s}: ${m}`,
			className: e(g, "cursor-pointer rounded-full border-0 bg-transparent p-1 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary", u),
			"data-testid": f,
			children: h
		})
	}) : /* @__PURE__ */ v("span", {
		role: "img",
		"aria-label": `In the call: ${m}`,
		className: e(g, u),
		"data-testid": f,
		children: h
	});
}
var A = 5e3;
function j(e) {
	let t = h(null), [n, r] = g(null), i = e.filter((e) => e.simulated).map((e) => e.id).join("\n");
	return p(() => {
		let e = new Set(i ? i.split("\n") : []), n = t.current ? [...e].filter((e) => !t.current.has(e)) : [];
		t.current = e, n.length === 1 && r(n[0]);
	}, [i]), p(() => {
		if (!n) return;
		let e = setTimeout(() => r(null), A);
		return () => clearTimeout(e);
	}, [n]), n;
}
function M({ name: e, role: t, testId: r }) {
	let i = h(null), a = h(null), [o, s] = g(null);
	return m(() => {
		let e = i.current?.parentElement;
		if (!e) return;
		let t = () => {
			let t = e.getBoundingClientRect(), n = a.current?.offsetWidth ?? 0;
			s({
				left: Math.max(8, Math.min((t.left + t.right - n) / 2, window.innerWidth - n - 8)),
				top: t.bottom + 8
			});
		};
		return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
	}, []), /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ v("span", {
		ref: i,
		hidden: !0
	}), b(/* @__PURE__ */ y("div", {
		ref: a,
		style: o ?? {
			left: -9999,
			top: -9999
		},
		className: "pointer-events-none fixed z-[10005] rounded-lg border border-border bg-surface px-3 py-1.5 text-center shadow-lg",
		"data-testid": r,
		children: [/* @__PURE__ */ v(n, {
			as: "p",
			size: "sm",
			weight: "semibold",
			className: "whitespace-nowrap",
			children: e
		}), /* @__PURE__ */ v(n, {
			as: "p",
			size: "xs",
			tone: "secondary",
			className: "whitespace-nowrap",
			children: [t, d].filter(Boolean).join(" · ")
		})]
	}), document.body)] });
}
//#endregion
export { O as i, x as n, S as r, k as t };
