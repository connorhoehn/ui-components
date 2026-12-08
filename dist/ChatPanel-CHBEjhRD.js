import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { t as n } from "./Chip-CFzNSo6n.js";
import { n as r } from "./safeHref-dF2rw8EK.js";
import { t as i } from "./IconButton-DBa7thdk.js";
import { A as a, B as o, Et as s, S as c, Y as l, m as u, mt as d, rt as f, w as p, yt as m } from "./Icons-DmqMEcux.js";
import { g as h } from "./MediaIcons-_ai5Til2.js";
import { t as g } from "./Input-CGBClXJ7.js";
import { t as _ } from "./InlinePopover-DdtJXDV7.js";
import { t as v } from "./DropdownMenu-Bwb3Z_1h.js";
import { t as y } from "./StatusPill-BP2K7-iT.js";
import { n as b } from "./Avatar-Cid5teFV.js";
import { t as x } from "./VisuallyHidden-CVFiyXyk.js";
import { r as S, t as C } from "./AssistantMark-DpoZKEqW.js";
import { t as w } from "./Textarea-6NQcyoDM.js";
import { t as T } from "./DotMeter-DmKV4V_H.js";
import { t as E } from "./StatusDot-Bewx0y-8.js";
import { t as D } from "./RovingToolbar-B_x_AoRy.js";
import { t as O } from "./ThinkingDots-Ck8weegX.js";
import { t as k } from "./PresenceAvatars-CejJkLmo.js";
import { a as A, n as j, r as M, t as N } from "./ReactionPickerPopover-B5_Gpqbn.js";
import { n as P } from "./useComputeProjects-ZSazDRet.js";
import { t as ee } from "./QuoteBlock-BsQl79Me.js";
import { t as F } from "./formatBytes-05ivRSJY.js";
import { Fragment as I, useEffect as L, useMemo as R, useRef as z, useState as B } from "react";
import { Fragment as V, jsx as H, jsxs as U } from "react/jsx-runtime";
//#region src/components/shared/TypingIndicator.tsx
function te(e) {
	if (e.length === 0) return "";
	if (e.length === 1) return `${e[0]} is typing…`;
	if (e.length === 2) return `${e[0]} and ${e[1]} are typing…`;
	let t = e.length - 2;
	return `${e[0]}, ${e[1]} and ${t} other${t > 1 ? "s" : ""} are typing…`;
}
function ne({ names: t, compact: n = !1, size: r = "sm", className: i, "data-testid": a = "typing-indicator" }) {
	return t.length === 0 ? null : /* @__PURE__ */ U("span", {
		role: "status",
		"aria-live": "polite",
		"data-testid": a,
		className: e("inline-flex items-center gap-1.5 text-[12px] text-text-tertiary", i),
		children: [/* @__PURE__ */ H(O, { size: r }), !n && /* @__PURE__ */ H("span", { children: te(t) })]
	});
}
//#endregion
//#region src/components/shared/ChannelHeader.tsx
function re({ name: t, onRename: n, memberCount: r, description: i, tabs: a, actions: o, avatarUrl: s, online: c, onMembersClick: l, size: u = "md", headingLevel: d = 2, as: f = "div", className: p, "data-testid": m }) {
	let h = u === "sm", g = f, _ = d === 1 ? "h1" : "h2", [v, y] = B(!1), [x, S] = B(t), C = z(null);
	L(() => {
		v || S(t);
	}, [t, v]), L(() => {
		v && (C.current?.focus(), C.current?.select());
	}, [v]);
	let w = () => {
		let e = x.trim();
		if (y(!1), !e || e === t) {
			S(t);
			return;
		}
		n?.(e);
	}, T = () => {
		S(t), y(!1);
	};
	return /* @__PURE__ */ U(g, {
		"data-testid": m,
		"data-size": u,
		className: e("@container flex items-center justify-between", h ? "flex-nowrap gap-x-2 px-3 py-2" : "flex-wrap gap-x-4 gap-y-1 px-6 py-3", "border-b border-[var(--color-border)] bg-[var(--color-surface)]", p),
		children: [
			/* @__PURE__ */ U("div", {
				className: e("flex min-w-0 max-w-full items-center", h ? "gap-2" : "gap-3"),
				children: [/* @__PURE__ */ U("div", {
					className: "relative shrink-0",
					children: [s ? /* @__PURE__ */ H("img", {
						src: s,
						alt: t,
						className: h ? "h-7 w-7 rounded-full object-cover" : "w-9 h-9 rounded-full object-cover"
					}) : /* @__PURE__ */ H(b, {
						name: t,
						size: h ? 28 : 36
					}), c !== void 0 && /* @__PURE__ */ H("span", {
						className: "absolute -bottom-0.5 -right-0.5",
						children: /* @__PURE__ */ H(E, {
							color: c ? "var(--color-success)" : "var(--color-text-tertiary)",
							size: "sm",
							"aria-label": c ? "Online" : "Offline"
						})
					})]
				}), /* @__PURE__ */ U("div", {
					className: "min-w-0 flex flex-col gap-0.5",
					children: [/* @__PURE__ */ U("div", {
						className: "flex items-baseline gap-2",
						children: [v ? /* @__PURE__ */ H("input", {
							"data-ui-part": "",
							ref: C,
							value: x,
							onChange: (e) => S(e.target.value.slice(0, 100)),
							maxLength: 100,
							"aria-label": "Conversation name",
							"data-testid": m ? `${m}-name-input` : "channel-header-name-input",
							onBlur: w,
							onKeyDown: (e) => {
								e.key === "Enter" ? (e.preventDefault(), w()) : e.key === "Escape" && (e.preventDefault(), T()), e.stopPropagation();
							},
							className: e("min-w-0 rounded border border-primary bg-surface px-1 py-0 font-semibold text-[var(--color-text-primary)] leading-tight outline-none", "text-sm")
						}) : /* @__PURE__ */ H(_, {
							className: e("font-semibold text-[var(--color-text-primary)] leading-tight truncate", d === 1 ? "text-xl" : "text-sm", n && "cursor-text"),
							onDoubleClick: n ? () => y(!0) : void 0,
							title: n ? "Double-click to rename" : void 0,
							"data-testid": m ? `${m}-name` : void 0,
							children: t
						}), r !== void 0 && (l ? /* @__PURE__ */ U("button", {
							"data-ui-part": "",
							type: "button",
							onClick: l,
							"data-testid": "channel-header-members",
							"aria-label": `${r} ${r === 1 ? "member" : "members"} — open the member list`,
							className: e("text-xs font-medium text-[var(--color-text-tertiary)]", "bg-transparent border-none p-0 leading-none", "cursor-pointer hover:text-[var(--color-text-secondary)]"),
							children: [
								r,
								" ",
								r === 1 ? "member" : "members"
							]
						}) : /* @__PURE__ */ U("span", {
							"data-testid": "channel-header-members",
							className: "text-xs font-medium leading-none text-[var(--color-text-tertiary)]",
							children: [
								r,
								" ",
								r === 1 ? "member" : "members"
							]
						}))]
					}), i && !h && /* @__PURE__ */ H("p", {
						className: "text-[12px] text-[var(--color-text-tertiary)] truncate leading-tight",
						children: i
					})]
				})]
			}),
			a && /* @__PURE__ */ H("div", {
				className: e("flex max-w-full items-center justify-end overflow-x-auto overscroll-x-contain whitespace-nowrap [&>*]:shrink-0 @max-3xl:order-last @max-3xl:basis-full @max-3xl:justify-start", h ? "min-w-0 flex-1" : "flex-[1_0_auto]"),
				children: a
			}),
			o && /* @__PURE__ */ H("div", {
				className: "ml-auto flex shrink-0 items-center gap-2",
				children: o
			})
		]
	});
}
//#endregion
//#region src/components/shared/PopoverForm.tsx
var ie = {
	sm: "w-[264px]",
	md: "w-[320px]",
	lg: "w-[380px]"
};
function ae({ open: n, anchor: r, placement: i = "bottom-start", title: a, subtitle: o, icon: s, submitLabel: c, submitSlot: l, submitTestId: u, submitDisabled: d = !1, busy: f = !1, error: p = null, onSubmit: m, onClose: h, width: g = "md", variant: v = "popover", children: y, "data-testid": b = "popover-form" }) {
	let x = z(null), S = z(null);
	if (L(() => {
		if (!n) return;
		let e = window.setTimeout(() => {
			S.current?.querySelector("input, textarea, select")?.focus();
		}, 0);
		return () => window.clearTimeout(e);
	}, [n]), !n) return null;
	let C = /* @__PURE__ */ U("form", {
		className: e("flex flex-col", v === "section" ? "w-full" : ie[g]),
		"data-testid": b,
		onSubmit: (e) => {
			e.preventDefault(), !d && !f && m();
		},
		children: [
			/* @__PURE__ */ U("div", {
				className: "flex items-center gap-2 border-b border-border px-3 py-2.5",
				children: [s && /* @__PURE__ */ H("span", {
					className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary-bg text-primary-fg",
					"aria-hidden": "true",
					children: s
				}), /* @__PURE__ */ U("span", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ H("span", {
						className: "truncate text-[13px] font-semibold leading-tight text-text-primary",
						"data-testid": `${b}-title`,
						children: a
					}), o && /* @__PURE__ */ H("span", {
						className: "truncate text-[11px] leading-tight text-text-tertiary",
						children: o
					})]
				})]
			}),
			/* @__PURE__ */ H("div", {
				ref: S,
				className: "flex flex-col gap-2.5 px-3 py-2.5",
				children: y
			}),
			/* @__PURE__ */ H("div", {
				className: e("min-h-[1.125rem] px-3", p && "pb-1"),
				"aria-live": "polite",
				children: p && /* @__PURE__ */ H("span", {
					className: "text-[11px] leading-tight text-danger-fg",
					role: "alert",
					"data-testid": `${b}-error`,
					children: p
				})
			}),
			/* @__PURE__ */ U("div", {
				className: "flex items-center justify-end gap-1.5 border-t border-border px-3 py-2",
				children: [/* @__PURE__ */ H(t, {
					type: "button",
					variant: "ghost",
					size: "sm",
					onClick: h,
					disabled: f,
					"data-testid": `${b}-cancel`,
					children: "Cancel"
				}), l === !1 ? null : l ?? /* @__PURE__ */ H(t, {
					type: "submit",
					variant: "primary",
					size: "sm",
					disabled: d || f,
					"data-testid": u ?? `${b}-submit`,
					children: f ? "Working…" : c
				})]
			})
		]
	});
	return v === "section" ? /* @__PURE__ */ H("section", {
		"aria-label": a,
		className: "w-full rounded-lg border border-border bg-surface",
		onKeyDown: (e) => {
			e.key === "Escape" && !f && (e.stopPropagation(), h());
		},
		"data-testid": `${b}-section`,
		"data-variant": "section",
		children: C
	}) : r ? /* @__PURE__ */ H(_, {
		trigger: r ?? x,
		open: n,
		onClose: h,
		placement: i,
		offset: 6,
		className: "p-0",
		"data-testid": `${b}-popover`,
		children: C
	}) : /* @__PURE__ */ H("div", {
		className: "fixed inset-0 z-50 flex items-start justify-center bg-black/20 pt-24",
		onMouseDown: h,
		"data-testid": `${b}-backdrop`,
		children: /* @__PURE__ */ H("div", {
			className: "rounded-lg border border-border bg-surface shadow-lg",
			onMouseDown: (e) => e.stopPropagation(),
			children: C
		})
	});
}
function oe({ label: e, hint: t, children: n, "data-testid": r }) {
	return /* @__PURE__ */ U("label", {
		className: "flex flex-col gap-1",
		"data-testid": r,
		children: [
			/* @__PURE__ */ H("span", {
				className: "text-[11px] font-medium leading-none text-text-secondary",
				children: e
			}),
			n,
			t && /* @__PURE__ */ H("span", {
				className: "text-[11px] leading-tight text-text-tertiary",
				children: t
			})
		]
	});
}
//#endregion
//#region src/components/social/MessageActionBar.tsx
var W = [
	"👍",
	"🎉",
	"❤️"
], se = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
function ce({ actions: t = [], label: n = "Message actions", quickReactions: r = W, onReact: i, onOpenReactionPicker: c, onReply: l, onForward: u, onTogglePin: h, pinned: g = !1, onCopyLink: _, onEdit: v, onDelete: y, onRemove: b, className: x, "data-testid": S = "message-actions" }) {
	let C = [], w = (e, t, n, r) => C.push({
		key: e,
		label: t,
		glyph: n,
		onClick: r
	});
	if (i) for (let e of r) w(`react-${e}`, `React ${e}`, /* @__PURE__ */ H("span", {
		"aria-hidden": !0,
		children: e
	}), () => i(e));
	c && w("more-reactions", "More reactions", /* @__PURE__ */ H(m, { size: 14 }), (e) => c(e.currentTarget)), l && w("reply", "Reply", /* @__PURE__ */ H(d, { size: 14 }), l), u && w("forward", "Forward to another conversation", /* @__PURE__ */ H(a, { size: 14 }), (e) => u(e.currentTarget)), h && w("pin", g ? "Unpin" : "Pin to channel", /* @__PURE__ */ H(f, { size: 14 }), h), _ && w("copy-link", "Copy link to message", /* @__PURE__ */ H(o, { size: 14 }), _), v && w("edit", "Edit message", /* @__PURE__ */ H(p, { size: 13 }), v), y && w("delete", "Delete message", /* @__PURE__ */ H(s, { size: 13 }), y), b && w("remove", "Remove message", /* @__PURE__ */ H(s, { size: 13 }), b);
	for (let e of t) C.push({
		key: e.id,
		label: e.label,
		glyph: e.icon,
		disabled: e.disabled,
		onClick: (t) => e.onClick(t.currentTarget)
	});
	return C.length === 0 ? null : /* @__PURE__ */ H(D, {
		label: n,
		variant: "action-bar",
		"data-testid": S,
		className: e("gap-0.5 rounded-lg border border-border bg-surface p-0.5 shadow-sm", x),
		children: C.map((e) => /* @__PURE__ */ H("button", {
			"data-ui-part": "",
			type: "button",
			"aria-label": e.label,
			title: e.label,
			"data-testid": `${S}-${e.key}`,
			onClick: e.onClick,
			disabled: e.disabled,
			className: `grid h-6 w-6 place-items-center rounded text-xs leading-none text-text-secondary hover:bg-surface-hover hover:text-text-primary ${se}`,
			children: e.glyph
		}, e.key))
	});
}
//#endregion
//#region src/utils/identity.ts
var le = [
	"#FF6B6B",
	"#4ECDC4",
	"#45B7D1",
	"#96CEB4",
	"#FECA57",
	"#FF9FF3",
	"#54A0FF",
	"#5F27CD",
	"#00D2D3",
	"#FF9F43",
	"#1DD1A1",
	"#F368E0",
	"#3742FA",
	"#2F3542",
	"#FF3838"
];
function ue(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	return le[Math.abs(t) % le.length];
}
function de(e) {
	if (!e) return "?";
	let t = e.trim().split(/\s+/);
	return t.length >= 2 ? ((t[0][0] ?? "") + (t[t.length - 1][0] ?? "")).toUpperCase() : e.slice(0, 2).toUpperCase();
}
//#endregion
//#region src/components/social/dayBoundary.ts
function fe(e) {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear().toString().padStart(4, "0")}-${(t.getMonth() + 1).toString().padStart(2, "0")}-${t.getDate().toString().padStart(2, "0")}`;
}
function pe(e, t) {
	let n = fe(e);
	if (!n) return !1;
	if (t === void 0) return !0;
	let r = fe(t);
	return r ? n !== r : !1;
}
function me(e, t = /* @__PURE__ */ new Date()) {
	let n = new Date(e);
	if (Number.isNaN(n.getTime())) return "";
	let r = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(), i = Math.round((r(t) - r(n)) / 864e5);
	if (i === 0) return "Today";
	if (i === 1) return "Yesterday";
	if (i > 1 && i < 7) return n.toLocaleDateString(void 0, { weekday: "long" });
	let a = n.getFullYear() === t.getFullYear();
	return n.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long",
		...a ? {} : { year: "numeric" }
	});
}
function he(e) {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	});
}
function ge(e) {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function _e(e, t = /* @__PURE__ */ new Date()) {
	let n = new Date(e);
	if (Number.isNaN(n.getTime())) return "";
	let r = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(), i = Math.round((r(t) - r(n)) / 864e5);
	if (i === 0) return `${n.getHours().toString().padStart(2, "0")}:${n.getMinutes().toString().padStart(2, "0")}`;
	if (i === 1) return "Yesterday";
	if (i > 1 && i < 7) return n.toLocaleDateString(void 0, { weekday: "short" });
	let a = n.getFullYear() === t.getFullYear();
	return n.toLocaleDateString(void 0, {
		day: "numeric",
		month: "numeric",
		...a ? {} : { year: "2-digit" }
	});
}
//#endregion
//#region src/components/social/MessageRow.tsx
function ve(e) {
	try {
		let t = new Date(e);
		return isNaN(t.getTime()) ? "" : `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}`;
	} catch {
		return "";
	}
}
function ye({ author: t, content: n, timestamp: r, avatarUrl: i, hideAvatar: a = !1, hideAuthor: o = !1, mine: s = !1, footer: c, actions: u, actionsLayout: d = "inline", tone: f = "light", editedAt: p, contentLayout: m = "inline", assistant: h = !1, avatar: g, className: v }) {
	let y = f === "dark", x = ve(r), [S, C] = B(!1), w = z(null), T = !o || !!x, E = !!u && (d === "menu" || !T);
	L(() => {
		E || C(!1);
	}, [E]);
	let D = /* @__PURE__ */ H("button", {
		"data-ui-part": "",
		ref: w,
		type: "button",
		"aria-label": "Message actions",
		"aria-expanded": S,
		"aria-haspopup": "dialog",
		onClick: () => C((e) => !e),
		"data-testid": "message-row-actions-toggle",
		className: "grid h-5 w-5 shrink-0 place-items-center rounded text-text-secondary opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary aria-expanded:opacity-100",
		children: /* @__PURE__ */ H(l, { size: 16 })
	});
	return /* @__PURE__ */ U("div", {
		"data-testid": "message-row",
		"data-mine": s ? "true" : "false",
		"data-voice": h ? "assistant" : void 0,
		className: e("flex items-start gap-2 py-1", s && "flex-row-reverse", v),
		children: [
			/* @__PURE__ */ H("div", {
				className: "w-5 shrink-0 mt-0.5",
				children: E && !T ? D : !a && (g ?? /* @__PURE__ */ H(b, {
					name: t,
					src: i,
					size: 20
				}))
			}),
			/* @__PURE__ */ U("div", {
				className: e("flex grow flex-col min-w-0", s && "items-end"),
				children: [
					T && /* @__PURE__ */ U("div", {
						"data-testid": "message-row-header",
						className: e(u && "mb-1 flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1", E && "flex-nowrap", u && s && "flex-row-reverse"),
						children: [T && /* @__PURE__ */ U("div", {
							className: e("flex items-baseline gap-2 min-w-0 max-w-full", u && (E ? "flex-1" : "shrink-0"), s && "flex-row-reverse"),
							children: [
								!o && /* @__PURE__ */ H("span", {
									"data-testid": "message-row-author",
									className: e("text-xs font-semibold truncate", y ? "text-white/70" : h ? "text-accent-fg" : "text-text-secondary"),
									children: t
								}),
								x && /* @__PURE__ */ H("time", {
									"data-testid": "message-row-time",
									dateTime: r,
									title: ge(r),
									className: e("text-xs shrink-0", y ? "text-white/40" : "text-text-tertiary"),
									children: x
								}),
								p && /* @__PURE__ */ H("span", {
									"data-testid": "message-row-edited",
									title: `Edited ${ge(p)}`,
									className: e("text-[11px] shrink-0", y ? "text-white/40" : "text-text-tertiary"),
									children: "(edited)"
								})
							]
						}), E ? D : u && /* @__PURE__ */ H("div", {
							"data-testid": "message-row-actions",
							className: "max-w-full shrink-0",
							children: u
						})]
					}),
					/* @__PURE__ */ H("span", {
						"data-testid": "message-row-content",
						className: e("text-sm min-w-0 break-words whitespace-pre-wrap", y ? "text-white/90" : "text-text-primary", s && m === "inline" && "max-w-[85%] rounded-lg rounded-tr-sm px-3 py-1.5 text-right", s && m === "inline" && (y ? "bg-white/15" : "bg-primary-bg"), m === "block" && "w-full max-w-[30rem]"),
						children: n
					}),
					c && /* @__PURE__ */ H("div", {
						"data-testid": "message-row-footer",
						className: e("mt-1", s && "self-end"),
						children: c
					})
				]
			}),
			E && /* @__PURE__ */ H(_, {
				trigger: w,
				open: S,
				onClose: () => C(!1),
				placement: s ? "bottom-end" : "bottom-start",
				"aria-label": "Message actions",
				className: "min-w-0 max-w-[calc(100vw-16px)] p-0",
				children: u
			})
		]
	});
}
//#endregion
//#region src/components/social/MessageBody.tsx
var be = /* @__PURE__ */ new Set([
	"P",
	"BR",
	"STRONG",
	"B",
	"EM",
	"I",
	"S",
	"DEL",
	"CODE",
	"PRE",
	"UL",
	"OL",
	"LI",
	"BLOCKQUOTE",
	"A",
	"SPAN"
]);
function xe(e, t) {
	if (e.nodeType === Node.TEXT_NODE) return e.textContent;
	if (e.nodeType !== Node.ELEMENT_NODE) return null;
	let n = e, i = Array.from(n.childNodes).map((e, n) => xe(e, `${t}-${n}`));
	if (!be.has(n.tagName)) return /* @__PURE__ */ H("span", { children: i }, t);
	switch (n.tagName) {
		case "BR": return /* @__PURE__ */ H("br", {}, t);
		case "A": {
			let e = r(n.getAttribute("href"));
			return e ? /* @__PURE__ */ H("a", {
				href: e,
				target: "_blank",
				rel: "noopener noreferrer nofollow",
				className: "text-primary-fg underline underline-offset-2",
				children: i
			}, t) : /* @__PURE__ */ H("span", { children: i }, t);
		}
		case "SPAN": {
			let e = n.classList.contains("mention"), r = !e && n.classList.contains("docref");
			return /* @__PURE__ */ H("span", {
				className: e ? "mention" : r ? "docref" : void 0,
				"data-mention-id": e ? n.getAttribute("data-id") ?? void 0 : void 0,
				"data-document-id": r ? n.getAttribute("data-id") ?? void 0 : void 0,
				children: i
			}, t);
		}
		default: {
			let e = n.tagName.toLowerCase();
			return /* @__PURE__ */ H(e, { children: i }, t);
		}
	}
}
var Se = /```([\s\S]*?)```|`([^`\n]+)`/g;
function Ce(e) {
	if (!e || e.indexOf("`") === -1) return e;
	let t = [], n = 0, r;
	for (Se.lastIndex = 0; (r = Se.exec(e)) !== null;) {
		r.index > n && t.push(e.slice(n, r.index));
		let i = r[1];
		if (i !== void 0) {
			let e = i.replace(/^\r?\n/, ""), n = e.indexOf("\n");
			n > 0 && /^[a-zA-Z0-9_+-]{1,20}$/.test(e.slice(0, n).trim()) && (e = e.slice(n + 1)), t.push(/* @__PURE__ */ H("pre", {
				className: "message-code-block",
				children: /* @__PURE__ */ H("code", { children: e.replace(/\n$/, "") })
			}, `f${r.index}`));
		} else t.push(/* @__PURE__ */ H("code", {
			className: "message-code-inline",
			children: r[2]
		}, `i${r.index}`));
		n = r.index + r[0].length;
	}
	return n < e.length && t.push(e.slice(n)), t.length === 1 && typeof t[0] == "string" ? t[0] : t;
}
function we({ html: t, text: n, className: r, "data-testid": i = "message-body" }) {
	let a = R(() => {
		if (!t) return null;
		let e = new DOMParser().parseFromString(t, "text/html");
		return Array.from(e.body.childNodes).map((e, t) => xe(e, `n${t}`));
	}, [t]), o = R(() => Ce(n ?? ""), [n]);
	return /* @__PURE__ */ H("div", {
		"data-testid": i,
		className: e("message-body", r),
		children: a ?? o
	});
}
//#endregion
//#region src/components/social/DocumentActivityCard.tsx
function Te(e) {
	return e === "gone" ? "No longer available" : "You don’t have access";
}
function Ee({ documentId: t, title: n, icon: r, createdBy: i, editors: a = [], onOpen: o, unavailable: s, className: l, "data-testid": u = "document-activity-card" }) {
	let d = !s && a.length > 0;
	return /* @__PURE__ */ U("div", {
		"data-testid": u,
		"data-document-id": t,
		"data-editing": d ? "true" : void 0,
		"data-unavailable": s,
		"aria-disabled": s ? "true" : void 0,
		className: e("flex items-center gap-3 rounded-lg border border-border bg-surface-inset px-3 py-2", s && "border-dashed opacity-60", l),
		children: [
			/* @__PURE__ */ H("span", {
				"aria-hidden": !0,
				className: e("grid h-9 w-9 shrink-0 place-items-center rounded bg-surface", r ? "text-base" : "text-text-tertiary"),
				children: r || /* @__PURE__ */ H(c, { size: 18 })
			}),
			/* @__PURE__ */ U("span", {
				className: "flex min-w-0 flex-1 flex-col gap-0.5",
				children: [/* @__PURE__ */ H("span", {
					className: e("truncate text-[13px] font-semibold", s ? "text-text-tertiary" : "text-text-primary"),
					children: n || "Untitled"
				}), /* @__PURE__ */ H("span", {
					className: "truncate text-[11px] text-text-tertiary",
					"data-testid": s ? `${u}-unavailable` : void 0,
					children: s ? Te(s) : d ? `${De(a)} editing now` : i ? `Created by ${i}` : "Document"
				})]
			}),
			d && /* @__PURE__ */ H("span", {
				className: "shrink-0",
				"data-testid": `${u}-editors`,
				children: /* @__PURE__ */ H(k, {
					users: a.map((e) => ({
						id: e.userId,
						name: e.displayName ?? "Someone",
						avatarUrl: e.avatarUrl,
						online: !0
					})),
					maxVisible: 3,
					size: 22
				})
			}),
			o && !s && /* @__PURE__ */ H("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${u}-open`,
				onClick: () => o(t),
				className: "shrink-0 rounded border border-border bg-surface px-2 py-1 text-[11px] font-medium text-text-primary hover:bg-surface-hover",
				children: "Open"
			})
		]
	});
}
function De(e) {
	let t = e.length, n = e.map((e) => e.displayName).filter(Boolean).slice(0, 2), r = t - n.length;
	if (n.length === 0) return t === 1 ? "Someone is" : `${t} people are`;
	if (r === 0) return n.length === 1 ? `${n[0]} is` : `${n[0]} and ${n[1]} are`;
	let i = r === 1 ? "1 other" : `${r} others`;
	return n.length === 1 ? `${n[0]} and ${i} are` : `${n[0]}, ${n[1]} and ${i} are`;
}
//#endregion
//#region src/components/social/DocumentChip.tsx
function Oe({ documentId: t, label: n, icon: r, onOpen: i, unavailable: a, className: o, "data-testid": s = "chat-message-docref" }) {
	let l = a ? void 0 : i, u = a ? Te(a) : null;
	return /* @__PURE__ */ U("button", {
		"data-ui-part": "",
		type: "button",
		onClick: l ? () => l(t) : void 0,
		disabled: !l,
		title: u ? `${n} — ${u}` : n,
		"data-testid": s,
		"data-document-id": t,
		"data-unavailable": a,
		className: e("inline-flex max-w-full items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] text-text-primary", l ? "hover:border-primary hover:bg-surface-hover" : "cursor-default", a && "border-dashed text-text-tertiary opacity-70", o),
		children: [
			r ? /* @__PURE__ */ H("span", {
				"aria-hidden": "true",
				className: "shrink-0",
				children: r
			}) : /* @__PURE__ */ H(c, {
				size: 12,
				className: "shrink-0 text-text-tertiary",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ H("span", {
				className: "min-w-0 truncate",
				children: n
			}),
			u && /* @__PURE__ */ U("span", {
				className: "shrink-0",
				"data-testid": `${s}-unavailable`,
				children: ["· ", u]
			})
		]
	});
}
//#endregion
//#region src/components/social/CallActivityCard.tsx
function ke(e) {
	if (!Number.isFinite(e) || e < 0) return "";
	let t = Math.round(e / 1e3), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60;
	return n > 0 ? r > 0 ? `${n}h ${r}m` : `${n}h` : r > 0 ? i > 0 ? `${r}m ${i}s` : `${r}m` : `${i}s`;
}
function Ae(e, t) {
	let n = e.length;
	if (n === 0) return t ? "Nobody has joined yet" : "Nobody joined";
	let r = e.map((e) => e.displayName).filter(Boolean).slice(0, 2), i = n - r.length, a = i === 1 ? "1 other" : `${i} others`, o;
	return o = r.length === 0 ? n === 1 ? "Someone" : `${n} people` : i > 0 ? r.length === 1 ? `${r[0]} and ${a}` : `${r[0]}, ${r[1]} and ${a}` : r.length === 1 ? r[0] : `${r[0]} and ${r[1]}`, `${o} ${n === 1 ? t ? "is" : "was" : t ? "are" : "were"} in the call`;
}
function je(e, t) {
	let n = e ?? "";
	if (n === "room-setting-off") {
		let e = t?.startsWith("room:") ? t.slice(5) : "";
		return e ? `Not recorded — recording is off for #${e}; a room admin can turn it on under Manage #${e}.` : "Not recorded — recording is off for this room; a room admin can turn it on.";
	}
	return n.startsWith("dm-not-opted-in") ? "Not recorded — both people must turn on 'Record my DM calls' in their profile." : "Not recorded.";
}
function Me(e) {
	if (!Number.isFinite(e) || e < 0) return "0:00";
	let t = Math.floor(e / 1e3), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = n > 0 ? String(r).padStart(2, "0") : String(r);
	return `${n > 0 ? `${n}:` : ""}${a}:${String(i).padStart(2, "0")}`;
}
function Ne(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "string" && e) {
		let t = Date.parse(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function Pe(e, t) {
	let n = Ne(e), [r, i] = B(() => Date.now());
	return L(() => {
		if (!t || n === null) return;
		i(Date.now());
		let e = setInterval(() => i(Date.now()), 1e3);
		return () => clearInterval(e);
	}, [t, n]), n === null ? null : Math.max(0, r - n);
}
function Fe(e) {
	return e === "declined" ? "Declined" : e === "no-answer" ? "No answer" : "Missed call";
}
function Ie({ callId: t, startedBy: n, participants: r = [], live: i = !1, durationMs: a, startedAt: o, outcome: s, recordingId: c, onOpenRecording: l, audioOnly: u, recorded: d, notRecordedReason: f, lobbyName: p, onJoin: m, className: h, "data-testid": g = "call-activity-card" }) {
	let _ = i && !s, v = Pe(o, _), y = !_ && typeof a == "number" ? ke(a) : "", b = u === void 0 ? "Call" : u ? "Audio call" : "Video call", x, S;
	return s ? (x = Fe(s), S = n ? `${n} called` : "Nobody answered") : _ ? (x = `${b} in progress`, S = Ae(r, !0)) : (x = y ? `${b} ended · ${y}` : `${b} ended`, S = n ? r.length === 0 ? `${n} started the call · Nobody joined` : `${n} started the call` : Ae(r, !1)), /* @__PURE__ */ U("div", {
		"data-testid": g,
		"data-call-id": t,
		"data-live": _ ? "true" : void 0,
		"data-outcome": s,
		className: e("flex items-center gap-3 rounded-lg border px-3 py-2", _ ? "border-primary bg-primary-bg" : "border-border bg-surface-inset", h),
		children: [
			/* @__PURE__ */ U("span", {
				"aria-hidden": !0,
				className: "relative grid h-9 w-9 shrink-0 place-items-center rounded bg-surface text-base",
				children: [u === void 0 || u ? "📞" : "📹", _ && /* @__PURE__ */ U("span", {
					"data-testid": `${g}-pulse`,
					className: "absolute -right-1 -top-1 grid h-3 w-3 place-items-center",
					children: [/* @__PURE__ */ H("span", { className: "absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" }), /* @__PURE__ */ H("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-success ring-2 ring-surface" })]
				})]
			}),
			/* @__PURE__ */ U("span", {
				className: "flex min-w-0 flex-1 flex-col gap-0.5",
				children: [
					/* @__PURE__ */ H("span", {
						className: e("truncate text-[13px] font-semibold", s ? "text-danger" : "text-text-primary"),
						children: x
					}),
					/* @__PURE__ */ U("span", {
						className: "flex min-w-0 items-center gap-1 text-[11px] text-text-tertiary",
						children: [
							_ && /* @__PURE__ */ H("span", {
								className: "shrink-0 font-semibold text-success",
								"data-testid": `${g}-live`,
								"aria-live": "off",
								children: v === null ? "Live" : `Live · ${Me(v)}`
							}),
							_ && /* @__PURE__ */ H("span", {
								"aria-hidden": !0,
								className: "shrink-0",
								children: "·"
							}),
							/* @__PURE__ */ H("span", {
								className: "truncate",
								children: S
							})
						]
					}),
					!_ && !s && d === !1 && /* @__PURE__ */ H("span", {
						className: "truncate text-[11px] text-text-tertiary",
						"data-testid": `${g}-not-recorded`,
						children: je(f, p)
					})
				]
			}),
			!s && r.length > 0 && /* @__PURE__ */ H("span", {
				className: "shrink-0",
				"data-testid": `${g}-participants`,
				children: /* @__PURE__ */ H(k, {
					users: r.map((e) => ({
						id: e.userId,
						name: e.displayName ?? "Someone",
						avatarUrl: e.avatarUrl,
						online: _
					})),
					maxVisible: 3,
					size: 22
				})
			}),
			!_ && c && l && /* @__PURE__ */ H("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${g}-recording`,
				onClick: () => l(c),
				className: "shrink-0 rounded border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text-primary hover:bg-surface-hover",
				children: "Recording"
			}),
			_ && m && /* @__PURE__ */ H("button", {
				"data-ui-part": "",
				type: "button",
				"data-testid": `${g}-join`,
				onClick: () => m(t),
				className: "shrink-0 rounded bg-primary px-2.5 py-1 text-[11px] font-semibold text-on-primary hover:opacity-90",
				children: "Join"
			})
		]
	});
}
//#endregion
//#region src/components/social/RecordingActivityCard.tsx
var Le = {
	saving: {
		state: "pending",
		label: "Saving recording"
	},
	transcribing: {
		state: "pending",
		label: "Transcribing"
	},
	summarizing: {
		state: "pending",
		label: "Summarizing"
	},
	ready: {
		state: "success",
		label: "Ready to watch"
	},
	failed: {
		state: "error",
		label: "Could not be processed"
	},
	gone: {
		state: "neutral",
		label: "No longer available"
	}
};
function Re(e) {
	if (!e) return "";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleString(void 0, {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function ze(e) {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleDateString(void 0, {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
function Be(e, t) {
	if (t <= 0) return "";
	let [n] = e;
	if (!n) return `${t} ${t === 1 ? "person" : "people"}`;
	let r = t - 1;
	return r <= 0 ? n.name : `${n.name} and ${r} ${r === 1 ? "other" : "others"}`;
}
function Ve({ participants: t, total: n, testId: r }) {
	let i = t.slice(0, n > 4 ? 3 : 4), a = n - i.length, o = i.length + +(a > 0) <= 1 ? "grid-cols-1" : "grid-cols-2";
	return /* @__PURE__ */ U("div", {
		className: e("grid h-full w-full gap-0.5 bg-black p-0.5", o),
		"data-testid": `${r}-tiles`,
		children: [
			i.map((e) => /* @__PURE__ */ H("div", {
				className: "flex items-center justify-center bg-neutral-800",
				"data-testid": `${r}-tile`,
				children: /* @__PURE__ */ H(b, {
					name: e.name,
					src: e.avatarUrl,
					color: e.color,
					size: i.length <= 1 ? 48 : 32
				})
			}, e.id)),
			a > 0 && /* @__PURE__ */ U("div", {
				className: "flex items-center justify-center bg-neutral-800 text-sm font-medium text-white/80",
				"data-testid": `${r}-tile-more`,
				children: ["+", a]
			}),
			i.length === 0 && a <= 0 && /* @__PURE__ */ H("div", {
				className: "flex items-center justify-center text-white/30",
				children: /* @__PURE__ */ H("svg", {
					width: "32",
					height: "32",
					viewBox: "0 0 24 24",
					fill: "currentColor",
					"aria-hidden": !0,
					children: /* @__PURE__ */ H("path", { d: "M8 5v14l11-7z" })
				})
			})
		]
	});
}
function He({ recordingId: n, title: r = "Recording", recordedBy: i, participants: a = [], participantCount: o, startedAt: s, durationMs: c, thumbnailUrl: l, stage: u = "ready", transcriptReady: d = !1, summaryReady: p = !1, expiresAt: m, pinned: h = !1, onOpen: g, onCopyLink: _, onShare: b, onTogglePin: x, onDownload: S, onOpenTranscript: C, onManageExpiry: w, onParticipantClick: T, className: E, "data-testid": D = "recording-activity-card" }) {
	let O = o ?? a.length, A = u === "gone", j = u !== "saving" && u !== "failed" && !A && !!g, M = () => {
		g?.(n);
	}, N = c != null && c > 0 ? ke(c) : "", P = Re(s), ee = Be(a, O), { state: F, label: I } = Le[u], L = [
		...g && j ? [{
			"data-testid": `${D}-menu-open`,
			label: "Open",
			onSelect: M
		}] : [],
		...C && d ? [{
			"data-testid": `${D}-menu-transcript`,
			label: "Transcript",
			onSelect: () => C(n)
		}] : [],
		..._ && !A ? [{
			"data-testid": `${D}-menu-copy-link`,
			label: "Copy link",
			onSelect: () => _(n)
		}] : [],
		...b && !A ? [{
			"data-testid": `${D}-menu-share`,
			label: "Share…",
			description: "A link that works outside this conversation",
			onSelect: () => b(n)
		}] : [],
		...x && !A ? [{
			"data-testid": `${D}-menu-pin`,
			label: h ? "Unpin" : "Pin",
			onSelect: () => x(n)
		}] : [],
		...S && j ? [{
			"data-testid": `${D}-menu-download`,
			label: "Download",
			onSelect: () => S(n)
		}] : []
	], R = L.length ? [{
		items: L,
		"data-testid": `${D}-menu-items`
	}] : [];
	return /* @__PURE__ */ U("div", {
		"data-testid": D,
		"data-recording-id": n,
		"data-stage": u,
		className: e("max-w-lg overflow-hidden rounded-lg border border-border bg-surface text-sm shadow-sm", E),
		children: [/* @__PURE__ */ U("div", {
			className: "flex items-stretch",
			children: [/* @__PURE__ */ U("button", {
				"data-ui-part": "",
				type: "button",
				onClick: j ? M : void 0,
				disabled: !j,
				"aria-label": j ? `Play ${r.toLowerCase()}` : `${r}: ${I.toLowerCase()}`,
				"data-testid": `${D}-thumb`,
				className: e("relative aspect-video w-48 shrink-0 overflow-hidden bg-black text-left", j ? "cursor-pointer" : "cursor-default"),
				children: [
					l ? /* @__PURE__ */ H("img", {
						src: l,
						alt: "",
						loading: "lazy",
						className: "h-full w-full object-cover",
						"data-testid": `${D}-thumbnail`
					}) : /* @__PURE__ */ H(Ve, {
						participants: a,
						total: O,
						testId: D
					}),
					j && /* @__PURE__ */ H("span", {
						className: "absolute inset-0 flex items-center justify-center transition-colors hover:bg-black/25",
						children: /* @__PURE__ */ H("span", {
							className: "flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black shadow",
							children: /* @__PURE__ */ H("svg", {
								width: "16",
								height: "16",
								viewBox: "0 0 24 24",
								fill: "currentColor",
								"aria-hidden": !0,
								children: /* @__PURE__ */ H("path", { d: "M8 5v14l11-7z" })
							})
						})
					}),
					N && /* @__PURE__ */ H("span", {
						className: "absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-white",
						"data-testid": `${D}-duration`,
						children: N
					})
				]
			}), /* @__PURE__ */ U("div", {
				className: "flex min-w-0 flex-1 items-start gap-2 px-3 py-2.5",
				children: [/* @__PURE__ */ U("div", {
					className: "flex min-w-0 flex-1 flex-col gap-1",
					children: [
						/* @__PURE__ */ U("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ H("span", {
								className: "truncate text-[15px] font-semibold text-text-primary",
								"data-testid": `${D}-title`,
								children: r
							}), h && /* @__PURE__ */ H("span", {
								className: "text-xs text-text-tertiary",
								"data-testid": `${D}-pinned`,
								title: "Pinned",
								children: /* @__PURE__ */ H(f, { size: 12 })
							})]
						}),
						i && /* @__PURE__ */ U("div", {
							className: "truncate text-sm text-text-secondary",
							"data-testid": `${D}-by`,
							children: ["by ", i]
						}),
						O > 0 && /* @__PURE__ */ U("div", {
							className: "flex items-center gap-2",
							"data-testid": `${D}-people`,
							children: [/* @__PURE__ */ H(k, {
								users: a.map((e) => ({
									id: e.id,
									name: e.name,
									avatarUrl: e.avatarUrl,
									color: e.color
								})),
								size: 20,
								maxVisible: 4,
								onUserClick: T
							}), /* @__PURE__ */ H("span", {
								className: "truncate text-xs text-text-tertiary",
								children: ee
							})]
						}),
						/* @__PURE__ */ U("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ H(y, {
									state: F,
									label: I,
									size: "sm",
									"data-testid": `${D}-stage`
								}),
								u === "ready" && d && /* @__PURE__ */ H(y, {
									state: "neutral",
									label: "Transcript",
									size: "sm",
									"data-testid": `${D}-transcript`
								}),
								u === "ready" && p && /* @__PURE__ */ H(y, {
									state: "neutral",
									label: "Summary",
									size: "sm",
									"data-testid": `${D}-summary`
								}),
								P && /* @__PURE__ */ H("span", {
									className: "text-xs text-text-tertiary",
									"data-testid": `${D}-when`,
									children: P
								})
							]
						})
					]
				}), R.length > 0 && /* @__PURE__ */ H(v, {
					trigger: /* @__PURE__ */ H("span", {
						className: "tracking-wide",
						children: "⋯"
					}),
					triggerLabel: "More options",
					triggerTitle: "More options",
					triggerClassName: "h-7 rounded-md px-2 text-text-secondary hover:bg-surface-hover",
					align: "end",
					sections: R,
					"data-testid": `${D}-menu`
				})]
			})]
		}), m && u !== "failed" && !A && /* @__PURE__ */ U("div", {
			className: "flex items-center justify-between gap-2 border-t border-warning-border bg-warning-bg px-3 py-1.5 text-xs text-warning-fg",
			"data-testid": `${D}-expiry`,
			children: [/* @__PURE__ */ U("span", { children: ["Set to expire ", ze(m)] }), w && /* @__PURE__ */ H(t, {
				variant: "ghost",
				size: "sm",
				onClick: () => w(n),
				"data-testid": `${D}-manage-expiry`,
				children: "View or change"
			})]
		})]
	});
}
//#endregion
//#region src/components/social/MembershipNotice.tsx
function Ue(e) {
	return e.length <= 1 ? e[0] ?? "" : e.length === 2 ? `${e[0]} and ${e[1]}` : `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}`;
}
function We(e) {
	return e ? e.mode === "all" ? "all history" : e.mode === "days" ? `history from the last ${e.days === 1 ? "day" : `${e.days ?? 7} days`}` : "no history" : "";
}
function G(e, t) {
	let n = e.names && e.names.length > 0 ? Ue(e.names) : e.userIds.length > 0 ? Ue(e.userIds) : "", r = e.actorName ?? e.actorId;
	if (!n) return t || (e.event === "added" ? `${r} added people` : `${r} removed people`);
	if (e.event === "removed") return `${r} removed ${n}`;
	let i = We(e.history);
	return `${r} added ${n}${i ? ` · ${i}` : ""}`;
}
function Ge({ membership: t, fallbackText: n, timestamp: r, className: i, "data-testid": a = "membership-notice" }) {
	let o = G(t, n);
	return /* @__PURE__ */ U("div", {
		role: "status",
		"data-testid": a,
		"data-event": t.event,
		className: e("flex items-center justify-center gap-2 px-3 py-1.5 text-center text-xs text-text-tertiary", i),
		children: [/* @__PURE__ */ H("span", {
			"data-testid": `${a}-text`,
			children: o
		}), r && /* @__PURE__ */ H("time", {
			dateTime: r,
			className: "tabular-nums",
			"data-testid": `${a}-time`,
			children: new Date(r).toLocaleTimeString(void 0, {
				hour: "numeric",
				minute: "2-digit"
			})
		})]
	});
}
//#endregion
//#region src/components/social/AgentRunCard.tsx
var Ke = {
	planning: {
		label: "Planning",
		tone: "info",
		dot: "bg-info",
		busy: !0
	},
	starting: {
		label: "Starting",
		tone: "info",
		dot: "bg-info",
		busy: !0
	},
	running: {
		label: "Running",
		tone: "info",
		dot: "bg-success",
		busy: !0
	},
	waiting: {
		label: "Waiting",
		tone: "warning",
		dot: "bg-warning",
		busy: !1
	},
	done: {
		label: "Done",
		tone: "success",
		dot: "bg-success",
		busy: !1
	},
	failed: {
		label: "Failed",
		tone: "danger",
		dot: "bg-danger",
		busy: !1
	},
	stopped: {
		label: "Stopped",
		tone: "neutral",
		dot: "bg-border",
		busy: !1
	},
	budget: {
		label: "Budget spent",
		tone: "warning",
		dot: "bg-warning",
		busy: !1
	}
}, K = {
	pending: "bg-border",
	running: "animate-pulse bg-success motion-reduce:animate-none",
	done: "bg-info",
	failed: "bg-danger",
	skipped: "bg-border"
};
function q(e) {
	let t = Math.max(0, Math.floor(e / 1e3)), n = Math.floor(t / 60), r = t % 60;
	return `${n}:${String(r).padStart(2, "0")}`;
}
function qe(e) {
	let t = e.steps ?? [], n = t.length, r = t.findIndex((e) => e.status === "running");
	switch (e.phase) {
		case "planning": return "Planning…";
		case "starting": return "Starting the box…";
		case "running": return r >= 0 ? `Running step ${r + 1} of ${n} — ${t[r].title}` : "Running…";
		case "waiting": {
			let e = t.filter((e) => e.status === "done").length;
			return n ? `Waiting between turns · ${e} of ${n} steps done` : "Waiting between turns";
		}
		case "done": return e.outcome ?? (n ? `Done · ${n} ${n === 1 ? "step" : "steps"}` : "Done");
		case "failed": return e.outcome ?? "The loop failed.";
		case "stopped": return e.outcome ?? "Stopped";
		case "budget": return e.outcome ?? "Stopped at its context budget";
		default: return Ke[e.phase]?.label ?? "Running…";
	}
}
function Je(e) {
	let t = !!e && (Ke[e.phase]?.busy ?? !1), n = e?.startedAt ? Date.parse(e.startedAt) : NaN, r = t && !Number.isNaN(n), [i, a] = B(() => Date.now());
	return L(() => {
		if (!r) return;
		a(Date.now());
		let e = setInterval(() => a(Date.now()), 1e3);
		return () => clearInterval(e);
	}, [r]), e ? r ? Math.max(0, i - n) : typeof e.elapsedMs == "number" ? e.elapsedMs : null : null;
}
var Ye = [
	{
		phase: "received",
		label: "Received"
	},
	{
		phase: "running",
		label: "Processing via pipeline"
	},
	{
		phase: "completed",
		label: "Updated"
	}
], Xe = {
	received: 0,
	running: 1,
	awaiting_approval: 1,
	completed: 2,
	rejected: 2,
	failed: 2
}, Ze = {
	received: "Received",
	running: "Processing",
	awaiting_approval: "Needs approval",
	completed: "Updated",
	rejected: "Rejected",
	failed: "Failed"
}, J = 6;
function Qe(e) {
	switch ((e ?? "").replace(/^\//, "").toLowerCase()) {
		case "deck": return "the deck";
		case "doc":
		case "edit": return "the edit";
		case "summarize": return "the summary";
		case "diagram": return "the diagram";
		case "transcribe": return "the transcript";
		case "recording": return "the recording";
		default: return "the result";
	}
}
function Y(e, t) {
	let n = (e ?? "").trim();
	if (!n) return { summary: "The run failed." };
	if (/^[A-Z][^]*[.!]$/.test(n)) return { summary: n };
	let r = n.toLowerCase(), i = Qe(t), a = /chat service|chat:|the join|conversation/.test(r);
	return /refused to post|refused to read|dm_forbidden|not a member|forbidden|not allowed|permission/.test(r) ? {
		summary: `Couldn't post ${i} to this conversation — you're not a member of it.`,
		technical: n
	} : a && /did not answer|did not confirm|timeout|timed out|within \d+ ?ms/.test(r) ? {
		summary: `Couldn't post ${i} to this conversation — the chat didn't respond. Try again.`,
		technical: n
	} : /gateway connection failed|could not connect|did not open|econnrefused|enotfound|socket hang up|network/.test(r) ? {
		summary: `Couldn't reach the chat service to post ${i}. Try again.`,
		technical: n
	} : /model slot|rate limit|rate_limit|rate limited|overloaded|quota/.test(r) ? {
		summary: `The agent is busy right now, so ${i} wasn't made. Try again in a minute.`,
		technical: n
	} : /model did not answer/.test(r) ? {
		summary: `The agent didn't answer in time, so ${i} wasn't made. Try again in a minute.`,
		technical: n
	} : /timeout|timed out|etimedout/.test(r) ? {
		summary: `Making ${i} took too long and was stopped. Try again.`,
		technical: n
	} : { summary: n };
}
var $e = "shrink-0 whitespace-nowrap underline underline-offset-2", et = `${$e} hidden text-text-tertiary hover:text-text-primary @md:inline`;
function X(e, t = 60) {
	let n = e.trim().replace(/\s+/g, " ");
	return n.length > t ? `${n.slice(0, t - 1).trimEnd()}…` : n;
}
function tt(e) {
	return typeof e == "number" ? String(e + 1) : "?";
}
function nt(e) {
	let t = e.text ?? "";
	switch (e.op) {
		case "setTitle": return `Renamed to “${X(t)}”`;
		case "appendBlock":
		case "insertBlock": return e.kind === "horizontalRule" ? "Added a divider" : e.kind === "heading" ? t.trim() ? `Added heading “${X(t)}”` : "Added an empty heading" : t.trim() ? `Added: “${X(t)}”` : "Added an empty block";
		case "replaceBlock": return `Rewrote block ${tt(e.index)}`;
		case "deleteBlock": return `Removed block ${tt(e.index)}`;
		case "appendMacro": return t ? `Added a ${X(t, 40)}` : "Added a macro";
		case "copyBlock": return `Carried block ${tt(e.index)}`;
		case "setDocumentType": return `Type: ${X(t, 40)}`;
		case "skip": return t ? X(t, 120) : "Skipped";
		default: return t ? `${e.op}: ${X(t)}` : e.op;
	}
}
function rt(e) {
	let t = Date.parse(e);
	return Number.isNaN(t) ? null : new Date(t).toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function it(e, t) {
	let n = Date.parse(t) - Date.parse(e);
	if (Number.isNaN(n) || n < 0) return null;
	let r = Math.round(n / 1e3);
	return r < 600 ? `${r}s` : `${Math.round(r / 60)}m`;
}
function at(e) {
	if (!e?.startedAt) return null;
	let t = rt(e.startedAt);
	if (!t) return null;
	let n = e.completedAt ? it(e.startedAt, e.completedAt) : null;
	return n ? `started ${t} · ${n}` : `started ${t}`;
}
var ot = {
	pending: "bg-border",
	running: "animate-pulse bg-info",
	completed: "bg-success",
	failed: "bg-danger",
	skipped: "bg-border",
	awaiting: "bg-warning"
};
function st({ runId: t, loop: n, clock: r, onOpenLab: i, testId: a }) {
	let o = Ke[n.phase] ?? Ke.running, s = n.phase === "planning" ? [] : n.steps ?? [], c = n.contextBudgetTokens ?? 0, l = n.contextTokens ?? 0, u = n.phase === "failed";
	return /* @__PURE__ */ U(V, { children: [/* @__PURE__ */ U("div", {
		className: "flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-text-secondary",
		"data-testid": `${a}-loop`,
		children: [
			/* @__PURE__ */ H("span", {
				"aria-hidden": "true",
				className: e("inline-block h-1.5 w-1.5 shrink-0 rounded-full", o.dot, o.busy && "animate-pulse motion-reduce:animate-none")
			}),
			/* @__PURE__ */ H("span", {
				className: e("min-w-0 flex-1 truncate", u && "text-danger"),
				title: n.outcome,
				"data-testid": `${a}-detail`,
				children: qe(n)
			}),
			r !== null && o.busy && /* @__PURE__ */ H("span", {
				className: "shrink-0 tabular-nums text-text-tertiary",
				title: "Time since the loop started",
				"data-testid": `${a}-clock`,
				children: q(r)
			}),
			c > 0 && /* @__PURE__ */ U("span", {
				className: "flex shrink-0 items-center gap-1",
				title: "Context spent against this loop's budget",
				"data-testid": `${a}-budget`,
				children: [/* @__PURE__ */ U("span", {
					className: "tabular-nums text-text-tertiary",
					children: [
						P(l),
						" / ",
						P(c)
					]
				}), /* @__PURE__ */ H(T, {
					value: Math.min(1, Math.max(0, l / c)),
					segments: 6,
					showPercent: !1,
					tone: "surface",
					label: "context"
				})]
			}),
			i && /* @__PURE__ */ H("button", {
				"data-ui-part": "",
				type: "button",
				onClick: () => i(t),
				className: e($e, "font-medium text-info"),
				"data-testid": `${a}-open-lab`,
				children: "Open lab"
			})
		]
	}), s.length > 0 && /* @__PURE__ */ H("ol", {
		className: "m-0 flex list-none flex-wrap items-center gap-1 p-0 text-[11px]",
		"aria-label": "Loop steps",
		"data-testid": `${a}-loop-steps`,
		children: s.map((t) => /* @__PURE__ */ U("li", {
			"data-state": t.status,
			title: `${t.kind} · ${t.status}`,
			className: "flex min-w-0 max-w-full items-center gap-1 rounded-full border border-border bg-surface-inset px-1.5 py-px leading-4",
			children: [/* @__PURE__ */ H("span", {
				"aria-hidden": "true",
				className: e("inline-block h-1.5 w-1.5 shrink-0 rounded-full", K[t.status] ?? K.pending)
			}), /* @__PURE__ */ H("span", {
				className: e("min-w-0 max-w-[12rem] truncate", t.status === "running" ? "text-text-primary" : t.status === "failed" ? "text-danger" : t.status === "skipped" ? "text-text-tertiary line-through" : "text-text-secondary"),
				children: t.title
			})]
		}, t.id))
	})] });
}
function ct({ runId: a, instruction: o, agentName: s, requestedBy: l, command: d = "/doc", status: f, onOpenDocument: p, onOpenRun: m, result: g, onOpenResult: _, onDecide: v, suggestion: y, onReview: b, onRetry: x, documentTitle: S, defaultExpanded: C = !1, loop: w, onOpenLab: T, className: E, "data-testid": D = "agent-run-card" }) {
	let O = f?.phase ?? "received", [k, A] = B(C), j = Je(w), M = O === "completed" ? f?.suggestion ?? y : void 0, N = O === "completed" ? f?.review : void 0, P = !!M && !N, ee = O === "completed" && f?.noop === !0, F = O === "completed" ? f?.result ?? g : void 0, I = F?.kind === "link" && F.label ? F.label : "Open", L = p && !(F?.kind === "document" && _), R = Xe[O], z = O === "failed" || O === "rejected", V = z ? "danger" : N ? N.decision === "accept" ? "success" : "neutral" : ee ? "warning" : O === "completed" ? M ? "warning" : "success" : O === "awaiting_approval" ? "warning" : "info", te = N ? "Reviewed" : P ? "Suggested" : ee ? "No change" : Ze[O], ne = N ? N.byName ?? N.by : void 0, re = N ? `${N.decision === "accept" ? "Accepted" : "Rejected"} by ${ne}` : void 0, ie = O === "awaiting_approval", ae = O === "failed" ? Y(f?.details?.error ?? f?.detail, d) : void 0, oe = O === "running" ? f?.stepLabel ? `${s} — ${f.stepLabel}` : `${s} is working via the pipeline` : ie ? `Waiting for approval${f?.detail ? ` — ${f.detail}` : ""}` : ae ? ae.summary : re ?? f?.detail ?? (P && f?.suggestion ? `${f.suggestion.applied} ${f.suggestion.applied === 1 ? "change" : "changes"} suggested` : O === "received" ? "Received" : te), W = f?.details, se = W?.ops ?? [], ce = W?.steps ?? [], le = W?.document?.title || S || "Document", ue = !!W?.document || !!p, de = ae ? ae.technical : W?.error, fe = at(W), pe = `${D}-details-${a}`, me = !!(P && M && b || ie && v || F && _ || F?.kind === "link" && !_);
	return /* @__PURE__ */ U("div", {
		className: e("@container flex w-full max-w-[36rem] cursor-default flex-col gap-0.5 rounded-md border border-border bg-surface px-2 py-1 text-left text-[12px]", E),
		"data-testid": D,
		"data-phase": w ? w.phase : O,
		"data-mode": w ? "loop" : void 0,
		"data-run-id": a,
		"data-expanded": k ? "true" : void 0,
		title: l ? `${l} asked ${s}: ${o}` : `${s}: ${o}`,
		onClick: (e) => {
			e.target.closest("button, a") || A((e) => !e);
		},
		children: [
			/* @__PURE__ */ U("div", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [
					/* @__PURE__ */ H(h, {
						size: 14,
						className: "shrink-0 text-text-tertiary",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ U("span", {
						className: "min-w-0 flex-1 truncate text-text-primary",
						"data-testid": `${D}-instruction`,
						children: [
							/* @__PURE__ */ H("span", {
								className: "font-mono text-text-tertiary",
								children: d
							}),
							" ",
							o
						]
					}),
					w ? /* @__PURE__ */ H(n, {
						size: "xs",
						tone: Ke[w.phase]?.tone ?? "info",
						"data-testid": `${D}-phase`,
						children: Ke[w.phase]?.label ?? w.phase
					}) : /* @__PURE__ */ H(n, {
						size: "xs",
						tone: V,
						"data-testid": `${D}-phase`,
						children: te
					}),
					/* @__PURE__ */ H(i, {
						size: "sm",
						"aria-label": k ? "Hide details" : "Show details",
						"aria-expanded": k,
						"aria-controls": k ? pe : void 0,
						onClick: () => A((e) => !e),
						className: "!h-5 !w-5 shrink-0 text-[10px] text-text-tertiary",
						"data-testid": `${D}-toggle`,
						icon: /* @__PURE__ */ H(u, {
							size: 12,
							dir: "right",
							className: e("transition-transform duration-150", k && "rotate-90"),
							"aria-hidden": "true"
						})
					})
				]
			}),
			w ? /* @__PURE__ */ H(st, {
				runId: a,
				loop: w,
				clock: j,
				onOpenLab: T,
				testId: D
			}) : /* @__PURE__ */ U("div", {
				className: "flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-text-secondary",
				children: [
					/* @__PURE__ */ U("div", {
						className: e("flex min-w-0 grow items-center gap-1.5", me && "basis-full @sm:basis-0"),
						children: [/* @__PURE__ */ H("ol", {
							className: "m-0 flex shrink-0 list-none items-center gap-1 p-0",
							"aria-label": "Run progress",
							"data-testid": `${D}-steps`,
							children: Ye.map((t, n) => {
								let r = z ? n < R : n < R || n === R && O === "completed", i = n === R && O !== "completed" && !z, a = z && n === R;
								return /* @__PURE__ */ U("li", {
									className: "flex items-center",
									title: t.label,
									"data-state": a ? "failed" : r ? "done" : i ? "active" : "pending",
									children: [/* @__PURE__ */ H("span", {
										"aria-hidden": "true",
										className: e("inline-block h-1.5 w-1.5 rounded-full", a ? "bg-danger" : r ? ee && n === R ? "bg-warning" : "bg-success" : i ? ie ? "bg-warning" : "animate-pulse bg-info" : "bg-border")
									}), /* @__PURE__ */ H("span", {
										className: "sr-only",
										children: a ? te : t.label
									})]
								}, t.phase);
							})
						}), /* @__PURE__ */ H("span", {
							className: e("min-w-0 flex-1 truncate", N && (N.decision === "accept" ? "text-success" : "text-text-tertiary"), O === "failed" && "text-danger", ee && "text-warning-fg"),
							"data-testid": `${D}-detail`,
							"data-review": N?.decision,
							title: ae ? ae.summary : f?.detail,
							children: oe
						})]
					}),
					P && M && b && /* @__PURE__ */ U("span", {
						className: "flex shrink-0 items-center gap-1",
						"data-testid": `${D}-review`,
						children: [/* @__PURE__ */ H(t, {
							size: "sm",
							variant: "primary",
							className: "!px-2 !py-0 text-[11px] leading-5",
							onClick: () => b(a, "accept", {
								key: M.key,
								...M.documentId ? { documentId: M.documentId } : {}
							}),
							"data-testid": `${D}-accept`,
							children: "Accept"
						}), /* @__PURE__ */ H(t, {
							size: "sm",
							variant: "ghost",
							className: "!px-2 !py-0 text-[11px] leading-5",
							onClick: () => b(a, "reject", {
								key: M.key,
								...M.documentId ? { documentId: M.documentId } : {}
							}),
							"data-testid": `${D}-reject-review`,
							children: "Reject"
						})]
					}),
					ie && v && /* @__PURE__ */ U("span", {
						className: "flex shrink-0 items-center gap-1",
						"data-testid": `${D}-decide`,
						children: [/* @__PURE__ */ H(t, {
							size: "sm",
							variant: "primary",
							className: "!px-2 !py-0 text-[11px] leading-5",
							onClick: () => v(a, "approve"),
							"data-testid": `${D}-approve`,
							children: "Approve"
						}), /* @__PURE__ */ H(t, {
							size: "sm",
							variant: "ghost",
							className: "!px-2 !py-0 text-[11px] leading-5",
							onClick: () => v(a, "reject"),
							"data-testid": `${D}-reject`,
							children: "Reject"
						})]
					}),
					O === "failed" && x && /* @__PURE__ */ H(t, {
						size: "sm",
						variant: "primary",
						className: "!px-2 !py-0 text-[11px] leading-5",
						onClick: () => x(a),
						"data-testid": `${D}-retry`,
						children: "Retry"
					}),
					F && _ && /* @__PURE__ */ H("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => _(F),
						className: e($e, "font-medium text-info"),
						"data-testid": `${D}-open-result`,
						"data-result-kind": F.kind,
						children: I
					}),
					F?.kind === "link" && !_ && r(F.href) && /* @__PURE__ */ H("a", {
						href: r(F.href) ?? void 0,
						target: "_blank",
						rel: "noopener noreferrer",
						className: e($e, "font-medium text-info"),
						"data-testid": `${D}-open-result`,
						"data-result-kind": "link",
						children: I
					}),
					m && /* @__PURE__ */ H("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => m(a),
						className: et,
						"data-testid": `${D}-open-run`,
						children: "Open run"
					}),
					L && /* @__PURE__ */ H("button", {
						"data-ui-part": "",
						type: "button",
						onClick: p,
						className: et,
						"data-testid": `${D}-open-document`,
						children: "Open document"
					})
				]
			}),
			k && /* @__PURE__ */ U("div", {
				id: pe,
				className: "mt-1 flex flex-col gap-2 border-t border-border pt-1.5",
				"data-testid": `${D}-details`,
				children: [
					ue && /* @__PURE__ */ U("div", {
						className: "flex items-start gap-2",
						"data-testid": `${D}-details-document`,
						children: [
							/* @__PURE__ */ H(c, {
								size: 14,
								className: "mt-0.5 shrink-0 text-text-tertiary",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ U("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ H("span", {
									className: "block truncate font-medium text-text-primary",
									children: le
								}), W?.document?.snippet && /* @__PURE__ */ H("span", {
									className: "line-clamp-2 block text-[11px] text-text-secondary",
									"data-testid": `${D}-details-snippet`,
									children: W.document.snippet
								})]
							}),
							p && /* @__PURE__ */ H(t, {
								size: "sm",
								variant: "primary",
								className: "!px-2 !py-0.5 text-[11px] leading-5",
								onClick: p,
								"data-testid": `${D}-details-open-document`,
								children: "Open beside the chat"
							})
						]
					}),
					se.length > 0 && /* @__PURE__ */ U("div", {
						"data-testid": `${D}-details-ops`,
						children: [
							/* @__PURE__ */ H("div", {
								className: "text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
								children: "What changed"
							}),
							/* @__PURE__ */ H("ul", {
								className: "m-0 mt-0.5 list-none p-0 text-[11px] text-text-secondary",
								children: se.slice(0, J).map((e, t) => /* @__PURE__ */ H("li", {
									className: "truncate",
									"data-op": e.op,
									title: e.text,
									children: nt(e)
								}, t))
							}),
							se.length > J && /* @__PURE__ */ U("div", {
								className: "text-[11px] text-text-tertiary",
								"data-testid": `${D}-details-more-ops`,
								children: [
									"+",
									se.length - J,
									" more"
								]
							})
						]
					}),
					ce.length > 0 && /* @__PURE__ */ H("ol", {
						className: "m-0 flex list-none flex-col gap-0.5 p-0 text-[11px]",
						"aria-label": "Steps",
						"data-testid": `${D}-details-steps`,
						children: ce.map((t) => /* @__PURE__ */ U("li", {
							className: "flex items-center gap-1.5",
							"data-step-id": t.id,
							"data-status": t.status,
							children: [/* @__PURE__ */ H("span", {
								"aria-hidden": "true",
								className: e("inline-block h-1.5 w-1.5 shrink-0 rounded-full", ot[t.status] ?? ot.pending)
							}), /* @__PURE__ */ H("span", {
								className: e("min-w-0 truncate", t.status === "failed" ? "text-danger" : t.status === "skipped" ? "text-text-tertiary line-through" : t.status === "running" ? "text-text-primary" : "text-text-secondary"),
								children: t.label
							})]
						}, t.id))
					}),
					de && /* @__PURE__ */ U("div", {
						"data-testid": `${D}-details-error-block`,
						children: [/* @__PURE__ */ H("div", {
							className: "text-[10px] font-semibold uppercase tracking-wide text-text-tertiary",
							children: "Details"
						}), /* @__PURE__ */ H("div", {
							className: "mt-0.5 break-words text-[11px] text-danger",
							"data-testid": `${D}-details-error`,
							children: de
						})]
					}),
					/* @__PURE__ */ U("div", {
						className: "flex min-w-0 items-center gap-2 text-[11px] text-text-tertiary",
						children: [
							m && /* @__PURE__ */ H("button", {
								"data-ui-part": "",
								type: "button",
								onClick: () => m(a),
								className: e($e, "hover:text-text-primary"),
								"data-testid": `${D}-details-open-run`,
								children: "Open run in the pipeline"
							}),
							F && _ && /* @__PURE__ */ H("button", {
								"data-ui-part": "",
								type: "button",
								onClick: () => _(F),
								className: e($e, "font-medium text-info"),
								"data-testid": `${D}-details-open-result`,
								children: I
							}),
							fe && /* @__PURE__ */ H("span", {
								className: "ml-auto min-w-0 truncate",
								"data-testid": `${D}-details-timings`,
								children: fe
							})
						]
					})
				]
			})
		]
	});
}
function lt(e) {
	if (!e || e.kind !== "agent-run") return null;
	let t = typeof e.runId == "string" ? e.runId : "", n = typeof e.documentId == "string" ? e.documentId : "";
	if (!t) return null;
	let r = ut(e.result);
	return {
		runId: t,
		documentId: n,
		instruction: typeof e.instruction == "string" ? e.instruction : "",
		agentName: typeof e.agentName == "string" && e.agentName ? e.agentName : "Agent",
		command: typeof e.command == "string" && e.command ? e.command : "/doc",
		...typeof e.pipelineId == "string" ? { pipelineId: e.pipelineId } : {},
		...typeof e.documentTitle == "string" && e.documentTitle ? { documentTitle: e.documentTitle } : {},
		...r ? { result: r } : {},
		...typeof e.suggestionKey == "string" && e.suggestionKey ? { suggestionKey: e.suggestionKey } : {},
		..."lab" in e && e.lab !== void 0 && e.lab !== !1 ? { lab: !0 } : {}
	};
}
function ut(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (t.kind === "document" && typeof t.documentId == "string" && t.documentId) return {
		kind: "document",
		documentId: t.documentId
	};
	if (t.kind === "link" && typeof t.href == "string" && r(t.href)) return {
		kind: "link",
		href: t.href,
		...typeof t.label == "string" && t.label ? { label: t.label } : {}
	};
	if (t.kind === "panel" && t.panel && typeof t.panel == "object") {
		let e = t.panel;
		if (typeof e.kind != "string" || !e.kind || typeof e.id != "string" || !e.id) return null;
		let n = {
			kind: e.kind,
			id: e.id
		};
		if (typeof e.title == "string" && e.title && (n.title = e.title), e.params && typeof e.params == "object") {
			let t = {};
			for (let [n, r] of Object.entries(e.params)) typeof r == "string" && (t[n] = r);
			n.params = t;
		}
		return {
			kind: "panel",
			panel: n
		};
	}
	return null;
}
//#endregion
//#region src/components/social/ReactionChips.tsx
function Z(e, t) {
	let n = [], r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	for (let a of e) {
		let e = `${a.emoji} ${a.userId}`;
		if (i.has(e)) continue;
		i.add(e);
		let o = r.get(a.emoji);
		o || (o = {
			emoji: a.emoji,
			count: 0,
			mine: !1,
			names: []
		}, r.set(a.emoji, o), n.push(a.emoji)), o.count += 1, a.userId === t ? o.mine = !0 : o.names.push(a.displayName ?? a.userId);
	}
	return n.map((e) => r.get(e));
}
function dt(e) {
	let t = e.mine ? ["You", ...e.names] : [...e.names];
	return t.length === 0 ? "" : t.length === 1 ? t[0] : t.length <= 3 ? `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}` : `${t.slice(0, 2).join(", ")} and ${t.length - 2} others`;
}
function ft({ reactions: t, currentUserId: n, onToggle: r, className: i, "data-testid": a = "reaction-chips" }) {
	let o = R(() => Z(t, n), [t, n]);
	return o.length === 0 ? null : /* @__PURE__ */ H("div", {
		"data-testid": a,
		className: e("mt-1 flex flex-wrap gap-1", i),
		children: o.map((t) => /* @__PURE__ */ U("button", {
			"data-ui-part": "",
			type: "button",
			"data-testid": "reaction-chip",
			"data-emoji": t.emoji,
			"data-mine": String(t.mine),
			"aria-pressed": t.mine,
			"aria-label": `${t.emoji} ${t.count}${t.mine ? ", including you" : ""}`,
			title: dt(t),
			onClick: () => r(t.emoji),
			className: e("flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-xs leading-none", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", t.mine ? "border-primary bg-primary-bg text-primary-fg" : "border-border bg-surface text-text-secondary hover:bg-surface-hover"),
			children: [/* @__PURE__ */ H("span", {
				"aria-hidden": !0,
				children: t.emoji
			}), /* @__PURE__ */ H("span", {
				className: "tabular-nums",
				children: t.count
			})]
		}, t.emoji))
	});
}
//#endregion
//#region src/components/social/InlineMessageEditor.tsx
function pt({ initialText: e, onSave: n, onCancel: r, "data-testid": i = "message-editor" }) {
	let [a, o] = B(e), [s, c] = B(!1), [l, u] = B(null), d = z(null);
	L(() => {
		let e = d.current;
		e && (e.focus(), e.setSelectionRange(e.value.length, e.value.length));
	}, []);
	let f = a.trim(), p = f.length > 0 && f !== e.trim() && !s, m = async () => {
		if (p) {
			c(!0), u(null);
			try {
				await n(f);
			} catch (e) {
				u(e instanceof Error ? e.message : String(e)), c(!1);
			}
		}
	};
	return /* @__PURE__ */ U("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": i,
		children: [
			/* @__PURE__ */ H(w, {
				ref: d,
				value: a,
				onChange: (e) => o(e.target.value),
				onKeyDown: (e) => {
					if (e.key === "Escape") {
						e.preventDefault(), r();
						return;
					}
					e.key === "Enter" && !e.shiftKey && (e.preventDefault(), m());
				},
				disabled: s,
				minRows: 1,
				maxRows: 8,
				autoResize: !0,
				"aria-label": "Edit message",
				"data-testid": `${i}-input`
			}),
			/* @__PURE__ */ U("div", {
				className: "flex items-center justify-end gap-1.5",
				children: [
					/* @__PURE__ */ H("span", {
						className: "mr-auto text-[11px] text-text-tertiary",
						children: "Enter to save · Esc to cancel"
					}),
					/* @__PURE__ */ H(t, {
						variant: "ghost",
						size: "sm",
						onClick: r,
						disabled: s,
						"data-testid": `${i}-cancel`,
						children: "Cancel"
					}),
					/* @__PURE__ */ H(t, {
						variant: "primary",
						size: "sm",
						onClick: () => void m(),
						disabled: !p,
						"data-testid": `${i}-save`,
						children: s ? "Saving…" : "Save"
					})
				]
			}),
			l && /* @__PURE__ */ H("p", {
				className: "m-0 text-xs text-danger-fg",
				role: "alert",
				"data-testid": `${i}-error`,
				children: l
			})
		]
	});
}
//#endregion
//#region src/components/social/MessageRemoveConfirm.tsx
function mt(e) {
	let t = e?.moderation;
	if (!t || typeof t != "object") return null;
	let { removedBy: n, removedAt: r } = t;
	return typeof n != "string" || !n ? null : {
		removedBy: n,
		removedAt: typeof r == "string" ? r : ""
	};
}
function ht({ onConfirm: e, onCancel: n, requireReason: r = !1, question: i = "Remove this message for everyone?", confirmLabel: a = "Remove", busyLabel: o = "Removing…", reason: s = !0, "data-testid": c = "message-remove" }) {
	let [l, u] = B(""), [d, f] = B(!1), [p, m] = B(null), h = z(null), _ = z(null);
	L(() => {
		(h.current ?? _.current)?.focus();
	}, []);
	let v = s ? l.trim() : "", y = !d && (!s || !r || v.length > 0), b = async () => {
		if (y) {
			f(!0), m(null);
			try {
				await e(v);
			} catch (e) {
				m(e instanceof Error ? e.message : String(e)), f(!1);
			}
		}
	};
	return /* @__PURE__ */ U("div", {
		className: "mt-1.5 box-border flex w-full min-w-0 max-w-md flex-col gap-1.5 rounded-md border border-danger-border bg-danger-bg p-2",
		"data-testid": c,
		onKeyDown: (e) => {
			e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), n());
		},
		children: [
			/* @__PURE__ */ H("span", {
				className: "text-xs font-medium text-text-primary",
				children: i
			}),
			s && /* @__PURE__ */ H(g, {
				ref: h,
				value: l,
				onChange: (e) => u(e.target.value),
				onKeyDown: (e) => {
					if (e.key === "Escape") {
						e.preventDefault(), n();
						return;
					}
					e.key === "Enter" && (e.preventDefault(), b());
				},
				disabled: d,
				placeholder: r ? "Reason" : "Reason (optional)",
				"aria-label": r ? "Reason for removing" : "Reason for removing (optional)",
				"data-testid": `${c}-reason`
			}),
			/* @__PURE__ */ U("div", {
				className: "flex flex-wrap items-center justify-end gap-1.5",
				children: [/* @__PURE__ */ H(t, {
					ref: _,
					variant: "ghost",
					size: "sm",
					onClick: n,
					disabled: d,
					"data-testid": `${c}-cancel`,
					children: "Cancel"
				}), /* @__PURE__ */ H(t, {
					variant: "danger-solid",
					size: "sm",
					onClick: () => void b(),
					disabled: !y,
					"data-testid": `${c}-confirm`,
					children: d ? o : a
				})]
			}),
			p && /* @__PURE__ */ H("p", {
				className: "m-0 text-xs text-danger-fg",
				role: "alert",
				"data-testid": `${c}-error`,
				children: p
			})
		]
	});
}
//#endregion
//#region src/components/social/ChatAttachment.tsx
function gt(e) {
	return typeof e.contentType == "string" && e.contentType.startsWith("image/");
}
function _t({ attachment: t, src: n, onOpen: r, className: i }) {
	let a = gt(t), o = n ?? t.preview, s = ({ label: n, className: i, children: a }) => r ? /* @__PURE__ */ H("button", {
		"data-ui-part": "",
		type: "button",
		onClick: () => r(t),
		"aria-label": n,
		className: e(i, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"),
		children: a
	}) : /* @__PURE__ */ H("div", {
		className: i,
		children: a
	});
	return a ? /* @__PURE__ */ U("div", {
		"data-testid": "attachment-bubble",
		"data-attachment-kind": "image",
		className: e("mt-1 min-w-0 max-w-full", i),
		children: [s({
			label: `Open image ${t.name}`,
			className: e("block max-w-full overflow-hidden rounded-lg border text-left", "border-[var(--color-border)] bg-[var(--color-surface-inset)]", r && "cursor-zoom-in"),
			children: /* @__PURE__ */ H(V, { children: o ? /* @__PURE__ */ H("img", {
				src: o,
				alt: t.name,
				width: t.width,
				height: t.height,
				"data-testid": "attachment-bubble-image",
				className: e("block h-auto max-h-[320px] w-auto max-w-full object-contain", !n && "blur-[6px]")
			}) : n === null ? /* @__PURE__ */ H("div", {
				"data-testid": "attachment-bubble-unavailable",
				className: "flex h-24 w-40 items-center justify-center px-2 text-center text-xs text-[var(--color-text-tertiary)]",
				children: "Preview unavailable"
			}) : /* @__PURE__ */ H("div", {
				className: "flex h-24 w-40 items-center justify-center text-xs text-[var(--color-text-tertiary)]",
				children: "Loading image…"
			}) })
		}), /* @__PURE__ */ U("div", {
			className: "mt-0.5 flex min-w-0 items-baseline gap-2",
			children: [/* @__PURE__ */ H("span", {
				className: "min-w-0 truncate text-xs text-[var(--color-text-tertiary)]",
				children: t.name
			}), /* @__PURE__ */ H("span", {
				className: "shrink-0 text-xs text-[var(--color-text-tertiary)]",
				children: F(t.size)
			})]
		})]
	}) : /* @__PURE__ */ H("div", {
		"data-testid": "attachment-bubble",
		"data-attachment-kind": "file",
		className: e("mt-1 min-w-0 max-w-full", i),
		children: s({
			label: `Download ${t.name}`,
			className: e("flex w-full min-w-0 items-center gap-2 rounded-lg border px-2.5 py-2 text-left", "border-[var(--color-border)] bg-[var(--color-surface-inset)]", r && "hover:bg-[var(--color-surface-hover)]"),
			children: /* @__PURE__ */ U(V, { children: [/* @__PURE__ */ H(bt, {}), /* @__PURE__ */ U("span", {
				className: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ H("span", {
					className: "min-w-0 break-all text-sm text-[var(--color-text-primary)]",
					children: t.name
				}), /* @__PURE__ */ H("span", {
					className: "text-xs text-[var(--color-text-tertiary)]",
					children: F(t.size)
				})]
			})] })
		})
	});
}
function vt(e, t, n) {
	return e.uploader ? !!t && e.uploader === t : !!n && e.actor === n;
}
function yt({ transfer: t, mine: n = !1, onCancel: r, className: i }) {
	let { size: a, transferred: o, phase: s } = t, c = a > 0 ? Math.min(100, Math.round(o / a * 100)) : 0, l = s === "failed" || s === "cancelled", u = s === "failed" ? t.error ?? "Upload failed" : s === "cancelled" ? "Cancelled" : s === "verifying" ? "Verifying…" : a > 0 ? `${c}%` : F(o);
	return /* @__PURE__ */ U("div", {
		"data-testid": "transfer-bubble",
		"data-transfer-phase": s,
		"data-transfer-pct": c,
		className: e("mt-1 flex min-w-0 max-w-full items-center gap-2.5 rounded-lg border px-2.5 py-2", "border-[var(--color-border)] bg-[var(--color-surface-inset)]", i),
		children: [
			t.preview ? /* @__PURE__ */ H("img", {
				src: t.preview,
				alt: "",
				"aria-hidden": "true",
				"data-testid": "transfer-bubble-preview",
				className: "h-9 w-9 shrink-0 rounded object-cover blur-[3px]"
			}) : /* @__PURE__ */ H(bt, {}),
			/* @__PURE__ */ U("div", {
				className: "flex min-w-0 grow flex-col gap-1",
				children: [
					/* @__PURE__ */ U("div", {
						className: "flex min-w-0 items-baseline gap-2",
						children: [/* @__PURE__ */ H("span", {
							className: "min-w-0 truncate text-sm text-[var(--color-text-primary)]",
							children: t.name
						}), /* @__PURE__ */ H("span", {
							"data-testid": "transfer-bubble-status",
							className: e("shrink-0 text-xs tabular-nums", l ? "text-[var(--color-danger,#dc2626)]" : "text-[var(--color-text-tertiary)]"),
							children: u
						})]
					}),
					/* @__PURE__ */ H("span", {
						className: "min-w-0 truncate text-xs text-[var(--color-text-tertiary)]",
						children: n ? "Sending…" : `${t.actor} is sending…`
					}),
					!l && /* @__PURE__ */ H("div", {
						role: "progressbar",
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						"aria-valuenow": c,
						"aria-label": `${t.name} upload progress`,
						"data-testid": "transfer-bubble-bar",
						className: "h-1 w-full overflow-hidden rounded-full bg-[var(--color-surface-emphasis)]",
						children: /* @__PURE__ */ H("div", {
							className: "h-full rounded-full bg-[var(--color-primary)] transition-[width] duration-200 ease-out",
							style: { width: `${c}%` }
						})
					})
				]
			}),
			n && r && !l && s !== "complete" && /* @__PURE__ */ H("button", {
				"data-ui-part": "",
				type: "button",
				onClick: () => r(t.transferId),
				"aria-label": `Cancel upload of ${t.name}`,
				"data-testid": "transfer-bubble-cancel",
				className: e("shrink-0 rounded px-1.5 py-0.5 text-xs", "text-[var(--color-text-tertiary)] hover:bg-[var(--color-surface-hover)]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"),
				children: "✕"
			})
		]
	});
}
function bt() {
	return /* @__PURE__ */ H("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: "shrink-0 text-[var(--color-text-tertiary)]",
		children: /* @__PURE__ */ H("path", {
			d: "M14 3v5h5M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
//#endregion
//#region src/components/social/DaySeparator.tsx
function xt({ timestamp: t, now: n, tone: r = "light", className: i }) {
	let a = me(t, n);
	if (!a) return null;
	let o = r === "dark";
	return /* @__PURE__ */ U("div", {
		role: "separator",
		"aria-label": he(t),
		"data-testid": "chat-day-separator",
		"data-day-label": a,
		className: e("flex items-center gap-2 py-2 select-none", i),
		children: [
			/* @__PURE__ */ H("span", {
				"aria-hidden": "true",
				className: e("h-px grow", o ? "bg-white/15" : "bg-border")
			}),
			/* @__PURE__ */ H("span", {
				"aria-hidden": "true",
				className: e("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide", o ? "bg-white/10 text-white/60" : "bg-surface-inset text-text-tertiary"),
				children: a
			}),
			/* @__PURE__ */ H("span", {
				"aria-hidden": "true",
				className: e("h-px grow", o ? "bg-white/15" : "bg-border")
			})
		]
	});
}
function St(e) {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : t.toLocaleString(void 0, {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function Ct(e, t, n = {}) {
	let r = t?.[e.removedBy] ?? "a moderator", i = e.removedAt ? n.when === "long" ? ge(e.removedAt) : St(e.removedAt) : "";
	return i ? `Removed by ${r}, ${i}` : `Removed by ${r}`;
}
function wt(e, t = 64) {
	return e.scrollHeight - e.scrollTop - e.clientHeight <= t;
}
function Tt(e, t, n = 120) {
	let r = t.replace(/\s+/g, " ").trim();
	return r ? `${e}: ${r.length > n ? `${r.slice(0, n)}…` : r}` : `${e} sent a message`;
}
function Et(e) {
	if (!e) return null;
	if (e.kind === "document" && typeof e.documentId == "string" && e.documentId) return {
		documentId: e.documentId,
		title: typeof e.title == "string" ? e.title : "",
		icon: typeof e.icon == "string" ? e.icon : void 0,
		createdBy: typeof e.createdBy == "string" ? e.createdBy : void 0
	};
	let t = e.share;
	return t && t.kind === "document" && typeof t.id == "string" && t.id ? {
		documentId: t.id,
		title: typeof t.title == "string" ? t.title : "",
		icon: typeof t.icon == "string" ? t.icon : void 0,
		createdBy: typeof t.createdBy == "string" ? t.createdBy : void 0
	} : null;
}
function Dt(e) {
	if (!e || !Array.isArray(e.documents)) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e.documents) {
		if (!r || typeof r != "object") continue;
		let e = r;
		typeof e.id != "string" || !e.id || t.has(e.id) || (t.add(e.id), n.push({
			id: e.id,
			label: typeof e.label == "string" && e.label ? e.label : e.id,
			...typeof e.icon == "string" && e.icon ? { icon: e.icon } : {}
		}));
	}
	return n;
}
var Ot = {
	attachments: "files",
	html: "formatting",
	mentions: "mentions",
	replyTo: "the quoted reply"
};
function kt(e) {
	if (!e || e._truncated !== !0) return null;
	let t = (Array.isArray(e._droppedKeys) ? e._droppedKeys : []).filter((e) => typeof e == "string");
	return {
		droppedKeys: t,
		labels: t.map((e) => Ot[e] ?? e)
	};
}
function At(e) {
	return `Forwarded from ${e.channelLabel?.trim() || e.channel || "another conversation"} — ${e.author}`;
}
function jt(e) {
	return `${At(e)}:`;
}
function Q(e, t) {
	let n, r;
	try {
		n = new DOMParser().parseFromString(e, "text/html"), r = n.createTreeWalker(n.body, NodeFilter.SHOW_TEXT).nextNode();
	} catch {
		return null;
	}
	let i = r?.textContent ?? "";
	if (!r || !i.startsWith(t)) return null;
	let a = i.slice(t.length);
	if (a.startsWith("\n")) r.textContent = a.slice(1);
	else if (a === "") {
		r.textContent = "";
		let e = r.nextSibling;
		e && e.nodeType === Node.ELEMENT_NODE && e.tagName === "BR" && e.parentNode?.removeChild(e);
	} else return null;
	return (n.body.textContent ?? "").trim() ? n.body.innerHTML : null;
}
function Mt(e, t, n) {
	if (!t) return {
		body: e,
		html: n,
		stripped: !1
	};
	let r = jt(t);
	if (n) {
		let t = Q(n, r);
		if (t === null) return {
			body: e,
			html: n,
			stripped: !1
		};
		let i = `${r}\n`;
		return {
			body: e.startsWith(i) ? e.slice(i.length) : e,
			html: t,
			stripped: !0
		};
	}
	let i = `${r}\n`;
	if (!e.startsWith(i)) return {
		body: e,
		stripped: !1
	};
	let a = e.slice(i.length);
	return a.trim() ? {
		body: a,
		stripped: !0
	} : {
		body: e,
		stripped: !1
	};
}
function Nt(e) {
	let t = e?.forwardedFrom;
	return !t || typeof t.messageId != "string" || !t.messageId || typeof t.author != "string" || !t.author ? null : {
		messageId: t.messageId,
		channel: typeof t.channel == "string" ? t.channel : "",
		...typeof t.channelLabel == "string" ? { channelLabel: t.channelLabel } : {},
		author: t.author,
		...typeof t.authorUserId == "string" ? { authorUserId: t.authorUserId } : {},
		...typeof t.timestamp == "string" ? { timestamp: t.timestamp } : {}
	};
}
function Pt(e) {
	if (!e || e.kind !== "call") return null;
	let t = typeof e.callId == "string" ? e.callId : "";
	if (!t) return null;
	let n = (Array.isArray(e.participants) ? e.participants : []).map((e) => {
		let t = e, n = typeof t?.userId == "string" ? t.userId : "";
		return n ? {
			userId: n,
			displayName: typeof t.displayName == "string" ? t.displayName : void 0
		} : null;
	}).filter(Boolean);
	return {
		callId: t,
		live: e.live === !0,
		durationMs: typeof e.durationMs == "number" ? e.durationMs : void 0,
		startedAt: typeof e.startedAt == "string" ? e.startedAt : void 0,
		outcome: e.outcome === "cancelled" || e.outcome === "declined" || e.outcome === "no-answer" ? e.outcome : void 0,
		recordingId: typeof e.recordingId == "string" ? e.recordingId : void 0,
		audioOnly: typeof e.audioOnly == "boolean" ? e.audioOnly : void 0,
		recorded: typeof e.recorded == "boolean" ? e.recorded : void 0,
		notRecordedReason: typeof e.notRecordedReason == "string" ? e.notRecordedReason : void 0,
		lobbyName: typeof e.lobbyName == "string" ? e.lobbyName : void 0,
		participants: n
	};
}
function Ft(e) {
	if (!e || e.kind !== "recording") return null;
	let t = typeof e.recordingId == "string" ? e.recordingId : "";
	if (!t) return null;
	let n = e.stage ?? (e.status === "processing" ? "saving" : e.status), r = n === "saving" || n === "transcribing" || n === "summarizing" || n === "failed" ? n : "ready", i = (Array.isArray(e.participants) ? e.participants : []).map((e) => {
		let t = e, n = typeof t?.userId == "string" ? t.userId : typeof t?.id == "string" ? t.id : "";
		return n ? {
			id: n,
			name: typeof t.displayName == "string" && t.displayName ? t.displayName : typeof t.name == "string" && t.name ? t.name : n,
			...typeof t.avatarUrl == "string" ? { avatarUrl: t.avatarUrl } : {}
		} : null;
	}).filter(Boolean);
	return {
		recordingId: t,
		callId: typeof e.callId == "string" ? e.callId : void 0,
		title: typeof e.title == "string" ? e.title : void 0,
		recordedBy: typeof e.recordedBy == "string" ? e.recordedBy : void 0,
		startedAt: typeof e.startedAt == "string" ? e.startedAt : void 0,
		durationMs: typeof e.durationMs == "number" ? e.durationMs : void 0,
		thumbnailUrl: typeof e.thumbnailUrl == "string" ? e.thumbnailUrl : void 0,
		participants: i,
		participantCount: typeof e.participantCount == "number" ? e.participantCount : void 0,
		stage: r,
		expiresAt: typeof e.expiresAt == "string" ? e.expiresAt : void 0
	};
}
function It(e) {
	if (!e || e.kind !== "membership") return null;
	let t = e.event === "removed" ? "removed" : e.event === "added" ? "added" : null;
	if (!t) return null;
	let n = typeof e.actorId == "string" ? e.actorId : "", r = Array.isArray(e.userIds) ? e.userIds.filter((e) => typeof e == "string") : [], i = e.names, a = Array.isArray(i) ? i.filter((e) => typeof e == "string") : i && typeof i == "object" ? (Array.isArray(e.userIds) ? e.userIds : []).map((e) => {
		let t = i[String(e)];
		return typeof t == "string" && t ? t : String(e);
	}) : void 0, o = e.history, s = o && (o.mode === "none" || o.mode === "all" || o.mode === "days") ? {
		mode: o.mode,
		...typeof o.days == "number" ? { days: o.days } : {}
	} : void 0;
	return {
		event: t,
		actorId: n,
		...typeof e.actorName == "string" ? { actorName: e.actorName } : {},
		userIds: r,
		...a && a.length ? { names: a } : {},
		...s ? { history: s } : {}
	};
}
function Lt(e) {
	if (e) return e.kind === "message" ? e.message.timestamp : e.local.timestamp;
}
function Rt(e, t) {
	let n = e.map((e) => ({
		kind: "message",
		message: e
	}));
	if (t.length === 0) return n;
	let r = [...t].sort((e, t) => (Date.parse(e.timestamp) || 0) - (Date.parse(t.timestamp) || 0));
	for (let e of r) {
		let t = Date.parse(e.timestamp), r = n.length;
		for (; r > 0 && !Number.isNaN(t) && Date.parse(Lt(n[r - 1]) ?? "") > t;) --r;
		n.splice(r, 0, {
			kind: "local",
			local: e
		});
	}
	return n;
}
function zt(e) {
	return (e.kind === "message" ? e.message.id : e.local.id) || void 0;
}
function Bt(e) {
	let t = (e.kind === "message" ? e.message.metadata : e.local.metadata)?.replyTo;
	return typeof t?.messageId == "string" && t.messageId ? t.messageId : void 0;
}
function Vt(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = zt(n);
		e && t.add(e);
	}
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = zt(r), i = Bt(r);
		e && i && i !== e && t.has(i) && n.set(e, i);
	}
	let r = (e) => {
		let t = e;
		for (let e = 0; e < 64; e += 1) {
			let e = n.get(t);
			if (!e) break;
			t = e;
		}
		return t;
	}, i = [], a = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = zt(t);
		if (e && r(e) !== e) continue;
		let n = {
			root: t,
			replies: []
		};
		i.push(n), e && a.set(e, n);
	}
	for (let t of e) {
		let e = zt(t);
		if (!e) continue;
		let n = r(e);
		n !== e && a.get(n)?.replies.push(t);
	}
	return i;
}
var Ht = 3, Ut = 2, Wt = 3e5;
function Gt(e) {
	let t = e.userId;
	return t ? `id:${t}` : e.displayName ? `name:${e.displayName}` : void 0;
}
function Kt(e) {
	return e.metadata?.system === !0 || e.deletedAt || e.metadata?.deleted === !0 ? !1 : !(lt(e.metadata) || Ft(e.metadata) || Pt(e.metadata) || Et(e.metadata) || It(e.metadata));
}
function qt(e, t) {
	if (!e || e.kind !== "message" || t.kind !== "message") return !1;
	let n = e.message, r = t.message, i = Gt(r);
	if (!i || i !== Gt(n) || !Kt(n) || !Kt(r) || r.editedAt || pe(r.timestamp, n.timestamp)) return !1;
	let a = Date.parse(n.timestamp), o = Date.parse(r.timestamp);
	return !Number.isFinite(a) || !Number.isFinite(o) ? !1 : o >= a && o - a <= Wt;
}
function Jt(e, t) {
	if (!t) return -1;
	let n = Date.parse(t);
	if (!Number.isFinite(n)) return -1;
	for (let t = 0; t < e.length; t += 1) {
		let r = e[t], i = r === void 0 ? NaN : Date.parse(r);
		if (Number.isFinite(i) && i >= n) return t > 0 ? t : -1;
	}
	return -1;
}
function Yt({ tone: t = "light" }) {
	let n = t === "dark";
	return /* @__PURE__ */ U("div", {
		role: "separator",
		"aria-label": "New messages",
		"data-testid": "chat-unread-separator",
		className: "flex items-center gap-2 py-1 select-none",
		children: [/* @__PURE__ */ H("span", {
			"aria-hidden": "true",
			className: e("h-px grow", n ? "bg-call-chrome-accent" : "bg-primary")
		}), /* @__PURE__ */ H("span", {
			"aria-hidden": "true",
			className: e("shrink-0 text-[11px] font-semibold uppercase tracking-wide", n ? "text-white" : "text-primary"),
			children: "New"
		})]
	});
}
function Xt(e, t, n) {
	let r = Date.parse(n);
	return Number.isFinite(r) ? e.filter((e) => {
		if (e.userId === t) return !1;
		let n = Date.parse(e.readAt);
		return Number.isFinite(n) && n >= r;
	}) : [];
}
function Zt(e) {
	return e.displayName || e.userId;
}
function Qt(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let t of e) {
		if (t.userId === n || t.metadata?.system === !0) continue;
		let e = Gt(t);
		e && r.add(e);
	}
	for (let e of t) e.userId !== n && r.add(`id:${e.userId}`);
	return r.size;
}
function $t(e, t, n) {
	let r = t?.(e.runId);
	return {
		...r ? { loop: r } : {},
		...n && (r || e.lab) ? { onOpenLab: n } : {}
	};
}
function en({ messages: n, localMessages: r = [], onSend: i, disabled: a = !1, onTyping: o, typingUsers: s = [], emptyState: c, composer: l, dock: u, currentUserId: d, reactionsFor: p, onToggleReaction: h, onReply: _, reply: v, onCancelReply: y, onForwardMessage: w, onCopyLink: T, onTogglePin: E, onEditMessage: D, onDeleteMessage: O, canEditMessage: k, canDeleteMessage: P, canRemoveMessage: F, onRemoveMessage: R, removeReasonRequired: te = !1, moderationLabel: re, moderatorNames: ie, moderationReason: ae, pinnedMessageIds: oe, onJumpToMessage: W, highlightedMessageId: se, threaded: le = !1, postRhythm: ue = "channel", alignOwnMessages: de = !0, documentEditors: fe, documentUnavailable: me, callParticipants: he, agentRunStatus: _e, onOpenRun: ve, agentLoopStatus: be, onOpenLab: xe, onOpenResult: Se, onDecideRun: Ce, onReviewRun: Te, onRetryRun: De, onJoinCall: ke, onOpenRecording: Ae, onCopyRecordingLink: je, onShareRecording: Me, onDownloadRecording: Ne, onOpenRecordingTranscript: Pe, onManageRecordingExpiry: Fe, recordingStatus: Le, onOpenDocument: Re, renderMessageReferences: ze, renderSystemMessage: Be, renderMessageBody: Ve, isAssistantMessage: Ue, assistantMark: We, tone: G = "light", showHeader: Ke, fill: K, flushComposer: q = !1, contentAlign: qe = "end", onLoadMore: Je, hasMore: Ye, loadingMore: Xe = !1, onSendFiles: Ze, transfers: J = [], currentActor: Qe, onCancelTransfer: Y, attachmentSrc: $e, onOpenAttachment: et, acceptFiles: X, maxFileSize: tt, onFileError: nt, readReceipts: rt, readReceiptsEnabled: it = !0, unreadFrom: at, emojis: ot = N }) {
	let [st, ut] = B(null), [Z, dt] = B(null), gt = z(null), [bt, St] = B(null), [Ot, jt] = B(null), Q = G === "dark", Bt = S(), Wt = Ke ?? !(Bt?.hasHeader ?? !1), Gt = K ?? Bt?.fillsHeight ?? !1, [Kt, en] = B(""), nn = z(null), rn = z(null), an = _ ? (e) => {
		_(e);
		let t = () => {
			let e = rn.current;
			((e?.querySelector("[data-testid=\"chat-panel-composer-slot\"]") ?? e?.querySelector("[data-chat-panel-composer]"))?.querySelector("textarea:not([disabled]), [contenteditable=\"true\"], input[type=\"text\"]:not([disabled]), input:not([type]):not([disabled])"))?.focus();
		};
		typeof requestAnimationFrame == "function" ? requestAnimationFrame(t) : setTimeout(t, 0);
	} : void 0, on = z(null), sn = !!Je && Ye !== !1, cn = z(null), ln = z(null), [un, dn] = B(!1), fn = !!Ze && !a, $ = Rt(n, r), pn = le ? Vt($) : null, [mn, hn] = B(() => /* @__PURE__ */ new Set());
	function gn(e) {
		hn((t) => {
			let n = new Set(t);
			return n.delete(e) || n.add(e), n;
		});
	}
	let _n = z(void 0);
	if (at !== void 0) {
		let e = _n.current;
		if (e === void 0) _n.current = at;
		else {
			let t = Date.parse(at), n = Date.parse(e);
			Number.isFinite(t) && Number.isFinite(n) && t < n && (_n.current = at);
		}
	}
	let vn = _n.current, yn = vn === void 0 ? -1 : Jt(pn ? pn.map((e) => Lt(e.root)) : $.map((e) => Lt(e)), vn), bn = rt !== void 0, xn = rt ?? [], Sn = it && d ? d : void 0, Cn = (() => {
		if (Sn) for (let e = $.length - 1; e >= 0; --e) {
			let t = $[e];
			if (t.kind !== "message") continue;
			let n = t.message;
			if (!(n.userId !== Sn || !n.id) && !(n.deletedAt || n.metadata?.deleted === !0)) return {
				id: n.id,
				timestamp: n.timestamp
			};
		}
	})(), wn = Cn && Sn ? Xt(xn, Sn, Cn.timestamp) : [], Tn = wn.length === 1 && !!Sn && Qt(n, xn, Sn) === 1;
	function En() {
		if (!Cn) return null;
		if (wn.length === 0) return bn ? /* @__PURE__ */ H("div", {
			"data-testid": "chat-read-receipts",
			className: e("flex items-center gap-1 px-2 pb-1 text-[11px]", de ? "justify-end pr-1" : "justify-start pl-7", Q ? "text-white/50" : "text-text-tertiary"),
			children: /* @__PURE__ */ H("span", {
				"data-testid": "chat-read-receipts-label",
				children: "Sent"
			})
		}) : null;
		let t = wn.map(Zt), n = wn.slice(0, 3);
		return /* @__PURE__ */ U("div", {
			"data-testid": "chat-read-receipts",
			title: t.join(", "),
			className: e("mt-0.5 flex items-center gap-1 text-[11px]", de ? "justify-end pr-1" : "justify-start pl-7", Q ? "text-white/50" : "text-text-tertiary"),
			children: [
				wn.length > 1 && /* @__PURE__ */ H("span", {
					className: "flex items-center gap-0.5",
					"aria-hidden": "true",
					children: n.map((e) => /* @__PURE__ */ H(b, {
						name: Zt(e),
						size: 14
					}, e.userId))
				}),
				/* @__PURE__ */ H("span", {
					"data-testid": "chat-read-receipts-label",
					children: Tn ? "Seen" : `Seen by ${wn.length}`
				}),
				/* @__PURE__ */ H("span", {
					style: x,
					children: Tn ? ` by ${t[0]}` : `: ${t.join(", ")}`
				})
			]
		});
	}
	let [Dn, On] = B(0), [kn, An] = B(!1), jn = z(!0), Mn = z(n.length), Nn = n.length + r.length + J.length, Pn = z(null), [Fn, In] = B(""), Ln = z(null), Rn = z(!1), zn = z(0), Bn = z(null);
	L(() => {
		let e = Bn.current;
		if (e !== null) {
			let t = n.find((t) => (t.id ?? `${t.timestamp}:${t.clientId}:${t.content}`) === e);
			(!t || t.deletedAt || t.metadata?.deleted === !0 || mt(t.metadata) !== null) && (Bn.current = null, In("A message was removed"));
		}
		let t = n[n.length - 1];
		if (!t) return;
		let r = t.id ?? `${t.timestamp}:${t.clientId}:${t.content}`;
		if (!Rn.current) {
			Rn.current = !0, Ln.current = r;
			return;
		}
		if (r === Ln.current || (Ln.current = r, d && t.userId === d)) return;
		zn.current += 1;
		let i = zn.current % 2 == 0 ? "​" : "";
		t.deletedAt || t.metadata?.deleted === !0 || (Bn.current = r, In(Tt(t.displayName ?? t.clientId.slice(0, 8), t.content) + i));
	}, [n, d]);
	function Vn() {
		let e = nn.current;
		e && (e.scrollTop = e.scrollHeight, jn.current = !0, On(0));
	}
	function Hn() {
		let e = nn.current;
		if (!e) return;
		let t = wt(e);
		jn.current = t, t && On(0), An(e.scrollTop > 8);
	}
	L(() => {
		let e = nn.current, t = Mn.current, n = Nn - t;
		if (Mn.current = Nn, !e) return;
		let r = Pn.current;
		if (r && n > 0) {
			Pn.current = null, e.scrollTop = r.scrollTop + (e.scrollHeight - r.scrollHeight);
			return;
		}
		jn.current ? (e.scrollTop = e.scrollHeight, On(0), An(e.scrollTop > 8)) : n > 0 && On((e) => e + n);
	}, [Nn]), L(() => {
		let e = nn.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = e.clientHeight, n = new ResizeObserver(() => {
			let n = e.clientHeight;
			n !== t && jn.current && (e.scrollTop = e.scrollHeight), t = n;
		});
		return n.observe(e), () => n.disconnect();
	}, []);
	function Un() {
		let e = nn.current;
		e && (Pn.current = {
			scrollHeight: e.scrollHeight,
			scrollTop: e.scrollTop
		}), Je?.();
	}
	L(() => () => {
		on.current && clearTimeout(on.current);
	}, []);
	function Wn() {
		let e = Kt.trim();
		!e || a || (on.current && clearTimeout(on.current), on.current = null, o?.(!1), jn.current = !0, i(e), en(""));
	}
	function Gn(e) {
		!fn || e.length === 0 || (jn.current = !0, Ze?.(e));
	}
	function Kn(e) {
		if (!fn) return;
		let t = Array.from(e.clipboardData?.items ?? []).filter((e) => e.kind === "file").map((e) => e.getAsFile()).filter((e) => e !== null);
		t.length !== 0 && (e.preventDefault(), Gn(t));
	}
	function qn(e) {
		en((t) => t + e), dn(!1);
	}
	function Jn() {
		a || (o?.(!0), on.current && clearTimeout(on.current), on.current = setTimeout(() => o?.(!1), 2e3));
	}
	function Yn(e) {
		Jn(), e.key === "Enter" && !a && Kt.trim() && Wn();
	}
	function Xn(n, r, i, a, o) {
		let s = n.kind === "message" ? n.message.timestamp : n.local.timestamp, c = !o && r === yn ? /* @__PURE__ */ H(Yt, { tone: G }) : null, l = !!Be && a?.kind === "message" && !a.message.deletedAt && a.message.metadata?.deleted !== !0 && Be(a.message) != null, u = !c && !l && qt(a, n), m = !o && pe(s, i) ? /* @__PURE__ */ H(xt, {
			timestamp: s,
			tone: G,
			className: r === 0 ? "pt-0" : void 0
		}, `day:${s}:${r}`) : null;
		if (n.kind === "local") {
			let r = n.local, i = lt(r.metadata);
			return /* @__PURE__ */ U(I, { children: [
				m,
				c,
				/* @__PURE__ */ H("div", {
					"data-testid": "chat-local-message",
					"data-local-message-id": r.id,
					className: "rounded-md",
					children: /* @__PURE__ */ H(ye, {
						author: r.displayName,
						timestamp: r.timestamp,
						tone: G,
						mine: !0,
						contentLayout: i || r.body != null ? "block" : "inline",
						content: /* @__PURE__ */ U(V, { children: [
							i ? /* @__PURE__ */ H(ct, {
								runId: i.runId,
								instruction: i.instruction || r.content,
								command: i.command,
								agentName: i.agentName,
								requestedBy: r.displayName,
								status: _e?.(i.runId),
								onOpenDocument: Re && i.documentId ? () => Re(i.documentId) : void 0,
								documentTitle: i.documentTitle,
								onOpenRun: ve,
								result: i.result,
								onOpenResult: Se,
								onDecide: Ce,
								suggestion: i.suggestionKey ? {
									key: i.suggestionKey,
									...i.documentId ? { documentId: i.documentId } : {}
								} : void 0,
								onReview: Te,
								onRetry: De,
								...$t(i, be, xe)
							}) : r.body == null ? /* @__PURE__ */ H(we, { text: r.content }) : /* @__PURE__ */ H("div", {
								"data-testid": "chat-local-message-body",
								className: "min-w-0",
								children: typeof r.body == "function" ? r.body() : r.body
							}),
							/* @__PURE__ */ H("div", {
								"data-testid": "chat-local-message-note",
								className: e("mt-1 text-[11px] italic", Q ? "text-white/50" : "text-text-tertiary"),
								children: r.note ?? "Only you can see this"
							}),
							r.actions && r.actions.length > 0 && /* @__PURE__ */ H("div", {
								className: "mt-1.5 flex flex-wrap gap-1.5",
								"data-testid": "chat-local-message-actions",
								children: r.actions.map((e) => /* @__PURE__ */ H(t, {
									type: "button",
									size: "sm",
									variant: e.primary ? "primary" : "ghost",
									onClick: e.onSelect,
									children: e.label
								}, e.id))
							})
						] })
					})
				})
			] }, `local:${r.id}`);
		}
		let { message: g } = n, _ = g.displayName ?? g.clientId.slice(0, 8), v = g.attachments ?? [], y = g.metadata?.html, b = typeof y == "string" ? y : void 0, x = Nt(g.metadata), S = Mt(g.content, x, b), A = /* @__PURE__ */ H(we, {
			html: S.html,
			text: S.body
		}), j = Et(g.metadata), M = lt(g.metadata), N = Pt(g.metadata), L = Ft(g.metadata), z = It(g.metadata), B = kt(g.metadata), ne = Dt(g.metadata), le = M ? /* @__PURE__ */ H(ct, {
			runId: M.runId,
			instruction: M.instruction || g.content.replace(/^\/doc\s*/i, ""),
			command: M.command,
			agentName: M.agentName,
			requestedBy: g.displayName,
			status: _e?.(M.runId),
			onOpenDocument: Re && M.documentId ? () => Re(M.documentId) : void 0,
			documentTitle: M.documentTitle,
			onOpenRun: ve,
			result: M.result,
			onOpenResult: Se,
			onDecide: Ce,
			suggestion: M.suggestionKey ? {
				key: M.suggestionKey,
				...M.documentId ? { documentId: M.documentId } : {}
			} : void 0,
			onReview: Te,
			onRetry: De,
			...$t(M, be, xe)
		}) : L ? (() => {
			let e = Le?.(L.recordingId), t = {
				...L,
				...e ?? {}
			};
			return /* @__PURE__ */ H(He, {
				recordingId: t.recordingId,
				title: t.title,
				recordedBy: t.recordedBy ?? g.displayName,
				participants: t.participants,
				participantCount: t.participantCount,
				startedAt: t.startedAt,
				durationMs: t.durationMs,
				thumbnailUrl: t.thumbnailUrl,
				stage: t.stage ?? "ready",
				transcriptReady: t.transcriptReady,
				summaryReady: t.summaryReady,
				expiresAt: t.expiresAt,
				pinned: !!g.id && !!oe?.has(g.id),
				onOpen: Ae,
				onCopyLink: je,
				onShare: Me,
				onDownload: Ne,
				onOpenTranscript: Pe,
				onManageExpiry: Fe,
				onTogglePin: E ? () => E(g) : void 0
			});
		})() : N ? /* @__PURE__ */ H(Ie, {
			callId: N.callId,
			startedBy: (typeof g.metadata?.displayName == "string" ? g.metadata.displayName : void 0) ?? g.displayName,
			participants: he?.(N.callId) ?? N.participants,
			live: N.live,
			durationMs: N.durationMs,
			startedAt: N.startedAt,
			outcome: N.outcome,
			recordingId: N.recordingId,
			onOpenRecording: Ae,
			audioOnly: N.audioOnly,
			recorded: N.recorded,
			notRecordedReason: N.notRecordedReason,
			lobbyName: N.lobbyName,
			onJoin: ke
		}) : j ? /* @__PURE__ */ H(Ee, {
			documentId: j.documentId,
			title: j.title || g.content,
			icon: j.icon,
			createdBy: j.createdBy ?? (typeof g.metadata?.displayName == "string" ? g.metadata.displayName : void 0) ?? g.displayName,
			editors: fe?.(j.documentId) ?? [],
			onOpen: Re,
			unavailable: me?.(j.documentId)
		}) : v.length === 0 ? A : /* @__PURE__ */ U(V, { children: [(g.content || b) && A, v.map((e) => /* @__PURE__ */ H(_t, {
			attachment: e,
			src: $e?.(e),
			onOpen: et
		}, e.id))] }), ue = g.deletedAt || g.metadata?.deleted === !0 ? null : Ve?.(g) ?? null, Ke = ue ?? le, K = g.id ?? "", q = K && p ? p(K) : [], qe = g.metadata?.replyTo, Je = !!o && !!qe && qe.messageId === o.rootId, Ye = !!qe && !Je, Xe = !!K && !!oe?.has(K), Ze = !!d && g.userId === d, J = g.metadata?.system === !0, Qe = mt(g.metadata), Y = !!g.deletedAt || g.metadata?.deleted === !0 || Qe !== null, X = !!(M || L || N || j || z), tt = ue != null || !!(M || L || N || j || v.length > 0), nt = !Y && !J && !X && !!K, rt = nt && (k ? k(g) : Ze), it = nt && (P ? P(g) : Ze), at = rt || it, ot = !Y && !!K && !!R && !!F?.(g), Z = ot && Ot === K, vt = it && !!O && bt === K, yt = !!K && !Y && !J && !X && v.length === 0 && !!g.content.trim(), wt = Y ? null : Be?.(g) ?? null, Tt = !Y && Ue?.(g) === !0, Lt = We ?? /* @__PURE__ */ H(C, {}), Rt = rt && !!D && st === K, zt = /* @__PURE__ */ U(V, { children: [
			Ye && qe && /* @__PURE__ */ H(ee, {
				quote: qe,
				onJump: W,
				className: "mb-1"
			}),
			x && /* @__PURE__ */ U("span", {
				className: "mb-0.5 block text-[11px] text-text-tertiary",
				"data-testid": "forwarded-marker",
				title: [At(x), x.timestamp ? ge(x.timestamp) : ""].filter(Boolean).join(" · "),
				children: [
					/* @__PURE__ */ H("span", {
						"aria-hidden": !0,
						children: "↪"
					}),
					" ",
					S.stripped ? At(x) : "Forwarded"
				]
			}),
			Xe && /* @__PURE__ */ U("span", {
				className: "mb-0.5 flex items-center gap-1 text-[11px] text-text-tertiary",
				"data-testid": "pinned-marker",
				children: [/* @__PURE__ */ H(f, {
					size: 11,
					className: "shrink-0"
				}), " Pinned"]
			}),
			Y && Qe ? /* @__PURE__ */ U("span", {
				className: "flex flex-col gap-0.5",
				"data-testid": "message-removed",
				children: [/* @__PURE__ */ H("span", {
					className: "italic text-text-tertiary",
					"data-testid": "message-removed-label",
					children: re?.(g) ?? Ct(Qe, ie)
				}), (() => {
					let e = ae?.(g);
					return e != null && e !== "" ? /* @__PURE__ */ H("span", {
						className: "text-xs text-text-tertiary",
						"data-testid": "message-removed-reason",
						children: e
					}) : null;
				})()]
			}) : Y ? /* @__PURE__ */ H("span", {
				className: "italic text-text-tertiary",
				"data-testid": "message-deleted",
				children: "This message was deleted."
			}) : Rt ? /* @__PURE__ */ H(pt, {
				initialText: g.content,
				onSave: async (e) => {
					await D(g, e), ut(null);
				},
				onCancel: () => ut(null)
			}) : Ke,
			vt && !Z && /* @__PURE__ */ H(ht, {
				reason: !1,
				question: "Delete this message for everyone in this conversation?",
				confirmLabel: "Delete",
				busyLabel: "Deleting…",
				"data-testid": "message-delete",
				onCancel: () => St(null),
				onConfirm: async () => {
					await O(g), St(null);
				}
			}),
			Z && /* @__PURE__ */ H(ht, {
				requireReason: te,
				onCancel: () => jt(null),
				onConfirm: async (e) => {
					await R(g, e), jt(null);
				}
			}),
			!Y && ze?.(g),
			!Y && ne.length > 0 && /* @__PURE__ */ H("div", {
				className: "mt-1 flex flex-wrap gap-1",
				"data-testid": "chat-message-docrefs",
				children: ne.map((e) => /* @__PURE__ */ H(Oe, {
					documentId: e.id,
					label: e.label,
					icon: e.icon,
					onOpen: Re,
					unavailable: me?.(e.id)
				}, e.id))
			}),
			!Y && B && /* @__PURE__ */ U("div", {
				"data-testid": "message-truncated",
				className: "mt-1 text-[11px] text-warning-fg",
				children: [
					"⚠",
					" ",
					B.labels.length > 0 ? `Too large to send: ${B.labels.join(", ")}` : "Part of this message was too large to send"
				]
			}),
			!Y && q.length > 0 && d && h && /* @__PURE__ */ H(ft, {
				reactions: q,
				currentUserId: d,
				onToggle: (e) => h(K, e)
			})
		] });
		return wt != null && Tt ? /* @__PURE__ */ U(I, { children: [
			m,
			c,
			/* @__PURE__ */ U("div", {
				role: "status",
				"data-testid": "chat-system-line",
				"data-voice": "assistant",
				"data-message-id": K || void 0,
				className: "flex items-start gap-2 px-2 py-1 text-xs",
				children: [/* @__PURE__ */ H("span", {
					className: "mt-0.5 flex w-5 shrink-0 justify-center",
					children: Lt
				}), /* @__PURE__ */ H("div", {
					"data-testid": "chat-assistant-notice",
					className: e("min-w-0 max-w-[30rem] break-words rounded-xl border px-2.5 py-1", G === "dark" ? "border-accent/40 bg-accent/20 text-white/80" : "border-accent/25 bg-accent/8 text-text-secondary"),
					children: wt
				})]
			})
		] }, g.id ?? r) : wt == null ? z ? /* @__PURE__ */ U(I, { children: [
			m,
			c,
			/* @__PURE__ */ H(Ge, {
				membership: z,
				fallbackText: g.content,
				timestamp: g.timestamp,
				"data-testid": "membership-notice"
			})
		] }, g.id ?? r) : /* @__PURE__ */ U(I, { children: [
			m,
			c,
			/* @__PURE__ */ H("div", {
				"data-testid": "chat-message",
				"data-message-id": K || void 0,
				"data-voice": Tt ? "assistant" : void 0,
				"data-continues": u ? "true" : void 0,
				title: u ? ge(g.timestamp) : void 0,
				className: e("group relative rounded-md px-2 transition-colors hover:bg-surface-hover", K && K === se && "bg-surface-inset ring-1 ring-inset ring-primary transition-colors"),
				children: /* @__PURE__ */ H(ye, {
					actionsLayout: "menu",
					className: u ? "py-0.5" : void 0,
					author: _,
					content: zt,
					timestamp: u ? "" : g.timestamp,
					editedAt: Y ? void 0 : g.editedAt,
					avatarUrl: g.avatarUrl,
					assistant: Tt,
					avatar: Tt ? Lt : void 0,
					hideAvatar: u,
					hideAuthor: u,
					tone: G,
					mine: Ze && de,
					contentLayout: tt || Z || vt ? "block" : "inline",
					actions: K && !Y && !Rt && !Z && !vt && (h || at || ot || yt && w || !J && (an || E || T)) ? /* @__PURE__ */ H(ce, {
						className: "max-w-full flex-wrap",
						onReact: h ? (e) => h(K, e) : void 0,
						onOpenReactionPicker: h ? (e) => {
							gt.current = e, dt(K);
						} : void 0,
						onReply: an && !J ? () => an(o?.rootMessage ?? g) : void 0,
						onForward: w && yt ? (e) => w(g, e) : void 0,
						onCopyLink: T && !J && K ? () => T(g) : void 0,
						onTogglePin: E && !J ? () => E(g) : void 0,
						pinned: !!g.id && !!oe?.has(g.id),
						onEdit: rt && D ? () => ut(K) : void 0,
						onDelete: it && O ? () => St(K) : void 0,
						onRemove: ot ? () => jt(K) : void 0
					}) : void 0
				})
			}),
			!!Cn && K === Cn.id && En()
		] }, g.id ?? r) : /* @__PURE__ */ U(I, { children: [
			m,
			c,
			/* @__PURE__ */ H("div", {
				role: "status",
				"data-testid": "chat-system-line",
				"data-message-id": K || void 0,
				className: "flex items-center justify-center gap-2 px-3 py-1.5 text-center text-xs text-text-tertiary",
				children: wt
			})
		] }, g.id ?? r);
	}
	function Zn(e) {
		return e.kind === "message" ? e.message.displayName ?? e.message.clientId.slice(0, 8) : e.local.displayName;
	}
	function Qn(e) {
		if (!an || e.kind !== "message") return;
		let t = e.message;
		if (t.id && !(t.deletedAt || t.metadata?.deleted === !0) && t.metadata?.system !== !0 && !It(t.metadata)) return t;
	}
	function $n(t, n, r) {
		let i = Lt(r?.root), a = ue === "chat", o = r && r.replies.length === 0 && (a || !Qn(r.root)) ? r.root : void 0, s = Xn(t.root, n, i, o), c = Lt(t.root) ?? "", l = !a && n > 0 && n !== yn && !pe(c, i) ? /* @__PURE__ */ H("div", {
			"aria-hidden": "true",
			"data-testid": "chat-post-boundary",
			className: e("mt-3 border-t pt-3", Q ? "border-white/10" : "border-border-subtle")
		}) : null, u = t.replies.length > 0 ? Qn(t.root) : null;
		if (t.replies.length === 0 && !u) return l ? /* @__PURE__ */ U(I, { children: [l, s] }, `post:${zt(t.root) ?? n}`) : s;
		let d = zt(t.root) ?? "", f = t.root.kind === "message" ? t.root.message : void 0, p = !!d && t.replies.length > Ht, m = !p || mn.has(d), h = m ? t.replies : t.replies.slice(0, Ut), g = t.replies.length - h.length, _ = [...new Set(t.replies.slice(h.length).map(Zn))].slice(0, 3);
		return /* @__PURE__ */ U(I, { children: [l, /* @__PURE__ */ U("div", {
			"data-testid": "chat-thread",
			"data-thread-root": d || void 0,
			className: "group/post",
			children: [
				s,
				t.replies.length > 0 && /* @__PURE__ */ U("div", {
					"data-testid": "chat-thread-replies",
					className: e("ml-7 border-l pl-2", Q ? "border-white/20" : "border-border"),
					children: [h.map((e, t) => Xn(e, t, void 0, h[t - 1], {
						rootId: d,
						...f ? { rootMessage: f } : {}
					})), p && /* @__PURE__ */ U("button", {
						"data-ui-part": "",
						type: "button",
						"data-testid": "chat-thread-toggle",
						"aria-expanded": m,
						onClick: () => gn(d),
						className: e("mt-0.5 flex items-center gap-1.5 rounded px-1 py-0.5 text-xs", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", Q ? "text-white/70 hover:bg-white/10" : "text-text-secondary hover:bg-surface-hover"),
						children: [!m && _.length > 0 && /* @__PURE__ */ H("span", {
							className: "flex items-center gap-0.5",
							children: _.map((e) => /* @__PURE__ */ H(b, {
								name: e,
								size: 16
							}, e))
						}), m ? "Show fewer replies" : `${g} more ${g === 1 ? "reply" : "replies"}`]
					})]
				}),
				u && /* @__PURE__ */ H("div", {
					className: "ml-7 border-l border-transparent pl-2",
					children: /* @__PURE__ */ H("button", {
						"data-ui-part": "",
						type: "button",
						"data-testid": "chat-thread-reply",
						"aria-label": `Reply to ${Zn(t.root)}`,
						onClick: () => an?.(u),
						className: e("mt-0.5 rounded px-1 py-0.5 text-xs", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", Q ? "text-white/50 hover:bg-white/10 hover:text-white/80 focus-visible:text-white/80" : "text-text-tertiary hover:bg-surface-hover hover:text-text-secondary focus-visible:text-text-secondary"),
						children: "Reply"
					})
				})
			]
		})] }, `post:${d || n}`);
	}
	let er = /* @__PURE__ */ U("div", {
		ref: rn,
		"data-testid": "chat-panel",
		className: e(Gt ? e("flex h-full min-h-0 flex-col", q && l ? "px-0 pb-0" : "px-[var(--ui-content-gutter,1rem)] pb-3") : e("border rounded mt-4", q && l ? "px-0 pt-3 pb-0" : "p-3", Q ? "border-white/10 bg-white/5" : "border-border")),
		children: [
			Wt && /* @__PURE__ */ U("div", {
				className: e("text-sm font-semibold mb-2 shrink-0", q && l && "mx-[var(--ui-content-gutter,1rem)]", Q ? "text-white/90" : "text-text-primary"),
				children: [
					"Chat (",
					n.length,
					")"
				]
			}),
			/* @__PURE__ */ H("span", {
				style: x,
				role: "status",
				"aria-live": "polite",
				"data-testid": "chat-panel-announcer",
				children: Fn
			}),
			/* @__PURE__ */ U("div", {
				className: e("relative flex flex-col mb-2", Gt ? "min-h-0 flex-1" : "", q && l && "mx-[var(--ui-content-gutter,1rem)]"),
				children: [/* @__PURE__ */ H("div", {
					ref: nn,
					onScroll: Hn,
					"data-testid": "chat-panel-messages",
					role: "log",
					"aria-live": "off",
					"aria-label": "Message history",
					tabIndex: 0,
					className: e("relative scrollbar-none overflow-y-auto overflow-x-hidden flex flex-col", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded", kn && "fade-top", Gt ? "min-h-0 flex-1" : "max-h-[200px]"),
					children: /* @__PURE__ */ U("div", {
						"data-chat-content": !0,
						className: e("pb-[var(--ui-chat-gap,1rem)]", qe === "end" && "mt-auto"),
						children: [
							sn && n.length > 0 && /* @__PURE__ */ H("div", {
								className: "flex justify-center pb-1",
								children: /* @__PURE__ */ H("button", {
									"data-ui-part": "",
									type: "button",
									"data-testid": "chat-panel-load-more",
									onClick: Un,
									disabled: Xe,
									className: e("rounded px-2 py-1 text-xs disabled:opacity-60", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", Q ? "text-white/70 hover:bg-white/10" : "text-text-secondary hover:bg-surface-hover"),
									children: Xe ? "Loading…" : "Load earlier messages"
								})
							}),
							$.length === 0 ? c ?? /* @__PURE__ */ H("div", {
								className: e("text-sm", Q ? "text-white/40" : "text-text-secondary"),
								children: "No messages yet"
							}) : pn ? pn.map((e, t) => $n(e, t, pn[t - 1])) : $.map((e, t) => Xn(e, t, Lt($[t - 1]), $[t - 1])),
							h && /* @__PURE__ */ H(j, {
								open: Z !== null,
								triggerRef: gt,
								emojis: ot,
								onSelect: (e) => {
									Z && h(Z, e), dt(null);
								},
								onClose: () => dt(null)
							}),
							J.map((e) => /* @__PURE__ */ H(ye, {
								author: e.actor,
								timestamp: "",
								tone: G,
								content: /* @__PURE__ */ H(yt, {
									transfer: e,
									mine: vt(e, d, Qe),
									onCancel: Y
								})
							}, e.transferId))
						]
					})
				}), Dn > 0 && /* @__PURE__ */ U("button", {
					"data-ui-part": "",
					type: "button",
					"data-testid": "chat-panel-new-messages",
					onClick: Vn,
					className: e("absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs shadow-md", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", Q ? "bg-white/20 text-white" : "bg-primary text-on-primary"),
					children: [
						Dn,
						" new message",
						Dn === 1 ? "" : "s",
						" ↓"
					]
				})]
			}),
			s.length > 0 && /* @__PURE__ */ H(ne, {
				names: s,
				className: e("mb-1 mt-1 shrink-0 italic", q && l && "mx-[var(--ui-content-gutter,1rem)]", Q ? "text-white/50" : "text-text-secondary")
			}),
			u != null && u !== !1 && /* @__PURE__ */ H("div", {
				className: "shrink-0",
				"data-testid": "chat-panel-dock-slot",
				children: u
			}),
			l ? /* @__PURE__ */ H("div", {
				className: "shrink-0",
				"data-testid": "chat-panel-composer-slot",
				onKeyDownCapture: o ? Jn : void 0,
				children: l
			}) : /* @__PURE__ */ U("div", {
				className: "flex shrink-0 flex-col gap-1",
				"data-chat-panel-composer": "",
				children: [v && /* @__PURE__ */ H(ee, {
					quote: v,
					onDismiss: y,
					"data-testid": "chat-panel-pending-reply"
				}), /* @__PURE__ */ U("div", {
					className: "flex flex-row items-center gap-2 shrink-0",
					children: [
						Ze && /* @__PURE__ */ U(V, { children: [/* @__PURE__ */ H("button", {
							"data-ui-part": "",
							type: "button",
							"data-testid": "chat-panel-attach",
							"aria-label": "Attach a file",
							title: "Attach a file",
							disabled: !fn,
							onClick: () => cn.current?.click(),
							className: e("shrink-0 rounded p-1.5 disabled:opacity-40", Q ? "text-white/60 hover:bg-white/10" : "text-[var(--color-text-tertiary)] hover:bg-[var(--color-surface-hover)]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"),
							children: /* @__PURE__ */ H(tn, {})
						}), /* @__PURE__ */ H(A, {
							ref: cn,
							multiple: !0,
							accept: X,
							onFiles: (e) => {
								let t = tt ? e.filter((e) => e.size > tt) : [];
								t.length > 0 && nt?.(`Skipped ${t.length} file(s) over the size limit.`), Gn(e.filter((e) => !t.includes(e)));
							}
						})] }),
						/* @__PURE__ */ H("button", {
							"data-ui-part": "",
							ref: ln,
							type: "button",
							"data-testid": "chat-panel-emoji",
							"aria-label": "Insert emoji",
							"aria-expanded": un,
							title: "Insert emoji",
							disabled: a,
							onClick: () => dn((e) => !e),
							className: e("shrink-0 rounded p-1.5 text-base leading-none disabled:opacity-40", Q ? "hover:bg-white/10" : "hover:bg-[var(--color-surface-hover)]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"),
							children: /* @__PURE__ */ H(m, {
								size: 16,
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ H(j, {
							open: un,
							onSelect: qn,
							onClose: () => dn(!1),
							triggerRef: ln,
							emojis: ot
						}),
						/* @__PURE__ */ H(g, {
							size: "sm",
							value: Kt,
							onChange: (e) => en(e.target.value),
							onKeyDown: Yn,
							onPaste: Kn,
							disabled: a,
							placeholder: a ? "Not connected" : "Type a message...",
							className: e("flex-1 text-sm", Q && "border-white/20 bg-white/10 text-white placeholder:text-white/35 focus:border-white/40 focus:bg-white/10 focus:ring-white/20")
						}),
						/* @__PURE__ */ H(t, {
							variant: "primary",
							size: "sm",
							onClick: Wn,
							disabled: a || !Kt.trim(),
							className: "text-sm px-3 shrink-0",
							children: "Send"
						})
					]
				})]
			})
		]
	});
	return Ze ? /* @__PURE__ */ H(M, {
		onFiles: Gn,
		accept: X,
		maxSize: tt,
		onError: nt,
		disabled: a,
		className: Gt ? "flex h-full min-h-0 flex-col" : void 0,
		children: er
	}) : er;
}
function tn() {
	return /* @__PURE__ */ H("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ H("path", {
			d: "M21.44 11.05l-9.19 9.19a5 5 0 0 1-7.07-7.07l9.19-9.19a3.5 3.5 0 0 1 4.95 4.95l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
//#endregion
export { ge as $, nt as A, ke as B, ot as C, at as D, ut as E, He as F, Te as G, Pe as H, Be as I, ve as J, we as K, Ie as L, Ge as M, G as N, qe as O, We as P, he as Q, Fe as R, Z as S, lt as T, Oe as U, Me as V, Ee as W, fe as X, _e as Y, me as Z, ht as _, jt as a, ae as at, ft as b, It as c, te as ct, kt as d, pe as et, Mt as f, gt as g, yt as h, Dt as i, oe as it, q as j, Y as k, Ft as l, _t as m, Pt as n, de as nt, At as o, re as ot, xt as p, ye as q, Et as r, ce as rt, Nt as s, ne as st, en as t, ue as tt, Ct as u, mt as v, ct as w, dt as x, pt as y, Ae as z };
