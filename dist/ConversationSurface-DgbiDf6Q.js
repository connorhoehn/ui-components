import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { f as n } from "./tones-B_gRap9d.js";
import { t as r } from "./IconButton-DBa7thdk.js";
import { C as i, D as a, E as o, It as s, Nt as c, at as l, ct as u, et as d, i as f, it as p, w as m } from "./Icons-189DcrPS.js";
import { t as h } from "./EmptyState-_WDGFWXI.js";
import { a as g, d as _, i as v } from "./railType-D1hwPFZ-.js";
import { n as ee } from "./Tabs-KWykO3Ei.js";
import { n as y } from "./Avatar-DbK3VfHy.js";
import { $ as b, g as x, it as te, nt as S, tt as C } from "./ChatPanel-BbRvnWhD.js";
import { t as w } from "./formatBytes-05ivRSJY.js";
import { useState as ne } from "react";
import { Fragment as T, jsx as E, jsxs as D } from "react/jsx-runtime";
//#region src/components/social/RailSectionHeader.tsx
function O({ label: t, actions: n = [], presentational: r = !0, collapsed: i = !1, onToggleCollapse: a, controls: o, toggleId: s, collapsedCount: c = 0, count: l, dark: d = !1, className: f, "data-testid": p = "rail-section-header" }) {
	let m = a !== void 0, h = e("min-w-0 flex-1 truncate", v, d ? "text-white/40" : g);
	return /* @__PURE__ */ D("div", {
		"data-testid": p,
		className: e("flex items-center gap-1 px-2 pb-1 pt-3", f),
		children: [
			m ? /* @__PURE__ */ D("button", {
				"data-ui-part": "",
				type: "button",
				id: s,
				"aria-expanded": !i,
				"aria-controls": o,
				onClick: () => a(!i),
				"data-testid": `${p}-toggle`,
				className: e("flex min-w-0 flex-1 cursor-pointer items-center gap-1 rounded border-none bg-transparent p-0 text-left", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", d ? "hover:text-white" : "hover:text-text-primary"),
				children: [
					/* @__PURE__ */ E(_, {
						open: !i,
						className: d ? "text-white/40" : "text-text-secondary"
					}),
					/* @__PURE__ */ E("span", {
						className: h,
						children: t
					}),
					i && c > 0 && /* @__PURE__ */ D(T, { children: [" ", /* @__PURE__ */ E("span", {
						"aria-label": `${c} unread`,
						"data-testid": `${p}-collapsed-count`,
						className: e("grid h-4 min-w-4 shrink-0 place-items-center rounded-full px-1 text-[10px] font-semibold leading-none", d ? "bg-white/15 text-white" : "bg-primary text-on-primary"),
						children: c > 99 ? "99+" : c
					})] })
				]
			}) : /* @__PURE__ */ E("span", {
				"aria-hidden": r || void 0,
				className: h,
				children: t
			}),
			typeof l == "number" && /* @__PURE__ */ E("span", {
				"aria-label": `${l} items`,
				"data-testid": `${p}-count`,
				"data-shape": "plain",
				className: e("shrink-0 pr-1", "text-[12px] font-medium leading-4 normal-case tracking-normal tabular-nums text-text-tertiary", d && "text-white/60"),
				children: l
			}),
			n.map((t) => /* @__PURE__ */ E("button", {
				"data-ui-part": "",
				type: "button",
				title: t.label,
				"aria-label": t.label,
				onClick: (e) => {
					i && a?.(!1), t.onClick(e.currentTarget);
				},
				"data-testid": t["data-testid"],
				className: e("grid h-5 w-5 shrink-0 cursor-pointer place-items-center rounded border-none bg-transparent p-0", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", d ? "text-white/50 hover:bg-white/10 hover:text-white" : "text-text-tertiary hover:bg-surface-hover hover:text-text-primary"),
				children: t.icon ?? /* @__PURE__ */ E(u, { size: 13 })
			}, t.label))
		]
	});
}
//#endregion
//#region src/components/social/presenceIdentity.ts
function k(e, t, n) {
	return e || t || n || "";
}
//#endregion
//#region src/components/social/PresencePanel.tsx
function A({ users: e, currentClientId: t }) {
	return /* @__PURE__ */ D("div", {
		className: "border border-border rounded p-3",
		"data-testid": "presence-panel",
		children: [/* @__PURE__ */ D("div", {
			className: "text-xs font-bold mb-2 text-text-primary",
			"data-testid": "presence-panel-title",
			children: [
				"Users in channel (",
				e.length,
				")"
			]
		}), e.length === 0 ? /* @__PURE__ */ E("div", {
			className: "text-text-tertiary text-xs",
			children: "No other users connected"
		}) : /* @__PURE__ */ E("div", { children: e.map((e) => {
			let n = C(k(e.metadata.userId ?? e.metadata.email, e.metadata.displayName, e.clientId)), r = S(e.metadata.displayName ?? e.clientId.slice(0, 2)), i = e.metadata.isTyping === !0, a = e.clientId === t, o = e.metadata.displayName ?? (e.clientId.length > 12 ? e.clientId.slice(0, 12) + "..." : e.clientId);
			return /* @__PURE__ */ D("div", {
				className: "flex items-center gap-2 py-1 text-xs",
				children: [
					/* @__PURE__ */ E("div", {
						className: "w-5 h-5 rounded-full flex items-center justify-center text-[11px] leading-none font-bold text-white shrink-0",
						"data-ui-text": "avatar",
						style: { backgroundColor: n },
						children: r
					}),
					/* @__PURE__ */ E("span", {
						className: "text-text-primary",
						children: o
					}),
					a && /* @__PURE__ */ E("span", {
						className: "text-text-tertiary",
						children: "(you)"
					}),
					i && /* @__PURE__ */ E("span", {
						className: "text-text-tertiary italic",
						children: "typing..."
					})
				]
			}, e.clientId);
		}) })]
	});
}
//#endregion
//#region src/components/social/FeedRow.tsx
var j = "min-w-0 truncate", M = "shrink-0 text-[11px] tabular-nums text-text-tertiary";
function N({ leading: t, title: r, timestamp: i, timestampIso: a, timestampTitle: o, meta: s, metaTone: c, actions: l, onJump: u, jumpLabel: d, unread: f, className: p, "data-testid": m, ...h }) {
	let g = i ? a ? /* @__PURE__ */ E("time", {
		dateTime: a,
		title: o,
		className: M,
		children: i
	}) : /* @__PURE__ */ E("span", {
		title: o,
		className: M,
		children: i
	}) : null, _ = /* @__PURE__ */ D("span", {
		className: "flex min-w-0 flex-1 flex-col gap-0.5 text-left",
		children: [/* @__PURE__ */ D("span", {
			className: "flex min-w-0 items-baseline gap-2",
			children: [/* @__PURE__ */ E("span", {
				"data-line": "primary",
				title: r,
				className: e(j, "flex-1 text-[13px] font-medium leading-snug text-text-primary"),
				children: r
			}), g]
		}), /* @__PURE__ */ E("span", {
			"data-line": "secondary",
			title: s,
			className: e(j, "text-[11px] leading-snug", c ? n[c] : "text-text-tertiary"),
			children: s
		})]
	});
	return /* @__PURE__ */ D("li", {
		...h,
		"data-testid": m,
		"data-unread": f ? "true" : void 0,
		className: e("flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-surface-hover", p),
		children: [
			/* @__PURE__ */ D("span", {
				className: "relative shrink-0",
				children: [t, f && /* @__PURE__ */ E("span", {
					"aria-label": "Unread",
					className: "absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary"
				})]
			}),
			u ? /* @__PURE__ */ E("button", {
				"data-ui-part": "",
				type: "button",
				onClick: u,
				"aria-label": d,
				"data-testid": m ? `${m}-jump` : void 0,
				className: "flex min-w-0 flex-1 items-center gap-3 bg-transparent p-0 text-left",
				children: _
			}) : /* @__PURE__ */ E("span", {
				className: "flex min-w-0 flex-1 items-center gap-3",
				children: _
			}),
			l && /* @__PURE__ */ E("span", {
				className: "flex shrink-0 items-center gap-1",
				children: l
			})
		]
	});
}
//#endregion
//#region src/components/social/ChannelViews.tsx
function P(e) {
	if (!e) return "";
	let t = new Date(e);
	if (Number.isNaN(t.getTime())) return "";
	let n = /* @__PURE__ */ new Date(), r = t.toDateString() === n.toDateString(), i = `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
	return r ? i : `${t.toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	})} ${i}`;
}
function F({ children: t, empty: n, className: r, "data-testid": i }) {
	return /* @__PURE__ */ E("div", {
		className: e("min-h-0 overflow-y-auto p-2", r),
		"data-testid": i,
		children: n ? t : /* @__PURE__ */ E("ul", {
			className: "m-0 flex list-none flex-col gap-0.5 p-0",
			children: t
		})
	});
}
function I({ pins: e, onJump: t, onUnpin: n, className: r, "data-testid": i = "pinned-messages-panel" }) {
	return /* @__PURE__ */ E(F, {
		empty: e.length === 0,
		className: r,
		"data-testid": i,
		children: e.length === 0 ? /* @__PURE__ */ E(h, {
			icon: /* @__PURE__ */ E(l, { size: 40 }),
			title: "Nothing pinned yet",
			description: "Pin a message to keep it at the top of this channel for everyone."
		}) : e.map((e) => {
			let r = e.sentAt ?? e.pinnedAt, i = r ? e.sentAt && e.pinnedAt && e.pinnedAt !== e.sentAt ? `Sent ${b(e.sentAt)} · pinned ${b(e.pinnedAt)}` : b(r) : void 0;
			return /* @__PURE__ */ E(N, {
				"data-testid": "pinned-message",
				leading: /* @__PURE__ */ E(y, {
					name: e.author,
					size: 28
				}),
				title: e.preview,
				meta: [e.author, e.pinnedBy && `pinned by ${e.pinnedBy}`].filter(Boolean).join(" · "),
				timestamp: P(r),
				timestampIso: r,
				timestampTitle: i,
				onJump: t ? () => t(e.messageId) : void 0,
				jumpLabel: `Go to the pinned message from ${e.author}`,
				actions: n && /* @__PURE__ */ E("button", {
					"data-ui-part": "",
					type: "button",
					"aria-label": "Unpin",
					title: "Unpin",
					"data-testid": "pinned-message-unpin",
					onClick: () => n(e.messageId),
					className: "grid h-6 w-6 place-items-center rounded bg-transparent text-xs text-text-tertiary hover:bg-surface-hover hover:text-text-primary",
					children: "✕"
				})
			}, e.messageId);
		})
	});
}
function L({ file: e, thumbnailSrc: t, onJump: n, onOpenFile: i, onDownloadFile: a }) {
	let s = e.attachment.name, c = i || a ? /* @__PURE__ */ D(T, { children: [i && /* @__PURE__ */ E(r, {
		size: "sm",
		"aria-label": `Open ${s}`,
		title: `Open ${s}`,
		"data-testid": "channel-file-open",
		icon: /* @__PURE__ */ E(o, { size: 14 }),
		onClick: () => i(e)
	}), a && /* @__PURE__ */ E(r, {
		size: "sm",
		"aria-label": `Download ${s}`,
		title: `Download ${s}`,
		"data-testid": "channel-file-download",
		icon: /* @__PURE__ */ E(m, { size: 14 }),
		onClick: () => a(e)
	})] }) : void 0, l = t?.(e.attachment) ?? e.attachment.preview, u = x(e.attachment);
	return /* @__PURE__ */ E(N, {
		"data-testid": "channel-file",
		"data-kind": "file",
		leading: u && l ? /* @__PURE__ */ E("img", {
			src: l,
			alt: "",
			className: "h-8 w-8 rounded object-cover"
		}) : /* @__PURE__ */ E("span", {
			"aria-hidden": !0,
			className: "grid h-8 w-8 place-items-center rounded bg-surface-inset text-text-tertiary",
			children: /* @__PURE__ */ E(d, {})
		}),
		title: e.attachment.name,
		meta: [e.author, w(e.attachment.size)].filter(Boolean).join(" · "),
		timestamp: P(e.sentAt),
		timestampIso: e.sentAt,
		timestampTitle: e.sentAt ? b(e.sentAt) : void 0,
		onJump: n ? () => n(e.messageId) : void 0,
		jumpLabel: `Go to the message with ${e.attachment.name}`,
		...c ? { actions: c } : {}
	});
}
function re({ files: e, thumbnailSrc: t, onJump: n, onOpenFile: r, onDownloadFile: i, className: a, "data-testid": o = "channel-files-panel" }) {
	return /* @__PURE__ */ E(F, {
		empty: e.length === 0,
		className: a,
		"data-testid": o,
		children: e.length === 0 ? /* @__PURE__ */ E(h, {
			icon: /* @__PURE__ */ E(d, { size: 40 }),
			title: "No files here yet",
			description: "Drag a file into the conversation and it will show up in this list."
		}) : e.map((e) => /* @__PURE__ */ E(L, {
			file: e,
			thumbnailSrc: t,
			onJump: n,
			onOpenFile: r,
			onDownloadFile: i
		}, `${e.messageId}:${e.attachment.id}`))
	});
}
function ie({ mentions: e, onJump: t, className: n, "data-testid": r = "mentions-panel" }) {
	return /* @__PURE__ */ E(F, {
		empty: e.length === 0,
		className: n,
		"data-testid": r,
		children: e.length === 0 ? /* @__PURE__ */ E(h, {
			icon: /* @__PURE__ */ E(f, { size: 40 }),
			title: "No mentions",
			description: "When somebody @-mentions you, it lands here."
		}) : e.map((e) => /* @__PURE__ */ E(N, {
			"data-testid": "mention",
			unread: e.unread,
			leading: /* @__PURE__ */ E(y, {
				name: e.author,
				size: 28
			}),
			title: e.excerpt,
			meta: [e.author, e.channelLabel ?? e.channel].filter(Boolean).join(" · "),
			timestamp: P(e.at),
			timestampIso: e.at,
			timestampTitle: e.at ? b(e.at) : void 0,
			onJump: t ? () => t(e.channel, e.messageId) : void 0,
			jumpLabel: `Go to the mention from ${e.author}`
		}, `${e.channel}:${e.messageId}`))
	});
}
function R(e) {
	if (!e || e < 0) return "";
	let t = Math.round(e / 1e3), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = (e) => String(e).padStart(2, "0");
	return n > 0 ? `${n}:${a(r)}:${a(i)}` : `${r}:${a(i)}`;
}
function ae(e) {
	let t = (e.participants ?? []).map((e) => e.displayName).filter(Boolean);
	if (t.length > 0) return t.length <= 3 ? t.join(", ") : `${t.slice(0, 2).join(", ")} and ${t.length - 2} others`;
	let n = e.participantCount ?? 0;
	return n > 0 ? `${n} ${n === 1 ? "person" : "people"}` : "";
}
function oe({ recordings: e, onOpen: t, className: n, "data-testid": r = "channel-recordings-panel" }) {
	return /* @__PURE__ */ E(F, {
		empty: e.length === 0,
		className: n,
		"data-testid": r,
		children: e.length === 0 ? /* @__PURE__ */ E(h, {
			icon: /* @__PURE__ */ E(c, { size: 40 }),
			title: "No recorded calls",
			description: "Calls recorded in this conversation show up here."
		}) : e.map((e) => {
			let n = e.playable === !1;
			return /* @__PURE__ */ E(N, {
				"data-testid": "channel-recording",
				leading: e.thumbnailUrl ? /* @__PURE__ */ E("img", {
					src: e.thumbnailUrl,
					alt: "",
					className: "h-8 w-12 rounded object-cover"
				}) : /* @__PURE__ */ E("span", {
					"aria-hidden": !0,
					className: "grid h-8 w-12 place-items-center rounded bg-surface-inset text-text-tertiary",
					children: /* @__PURE__ */ E(c, {})
				}),
				title: [P(e.startedAt), R(e.durationMs)].filter(Boolean).join(" · ") || "Recording",
				meta: n ? "Still being assembled" : ae(e),
				onJump: t && !n ? () => t(e.recordingId) : void 0,
				jumpLabel: "Play this recording"
			}, e.recordingId);
		})
	});
}
function z(e, t) {
	let n = e ? Date.parse(e) : NaN, r = t ? Date.parse(t) : NaN;
	return Number.isNaN(n) && Number.isNaN(r) ? 0 : Number.isNaN(n) ? 1 : Number.isNaN(r) ? -1 : r - n;
}
function B({ documents: t, onOpen: n, onCreate: r, onCreateWhiteboard: a, files: o, thumbnailSrc: c, onJumpToFile: l, onOpenFile: u, onDownloadFile: d, className: f, "data-testid": p = "channel-documents-panel" }) {
	let m = (t, n, r, i, a = !1) => /* @__PURE__ */ D("button", {
		"data-ui-part": "",
		type: "button",
		onClick: n,
		"data-testid": `channel-documents-${t}`,
		className: e("flex items-center gap-2 rounded-md text-[13px] font-medium text-primary hover:bg-surface-hover", a ? "justify-center border border-border px-3 py-2" : "w-full px-2 py-1.5 text-left"),
		children: [/* @__PURE__ */ E("span", {
			"aria-hidden": !0,
			className: e("grid place-items-center rounded", a ? "h-5 w-5" : "h-7 w-7 bg-surface-inset"),
			children: r
		}), i]
	}, t), g = (e) => [r && m("create", r, /* @__PURE__ */ E("span", {
		"aria-hidden": !0,
		children: "+"
	}), "New document", e), a && m("create-whiteboard", a, /* @__PURE__ */ E(s, { size: 15 }), "New whiteboard", e)].filter(Boolean), _ = !!(r || a), v = o ? [...t.map((e) => ({
		kind: "document",
		doc: e,
		at: e.updatedAt
	})), ...o.map((e) => ({
		kind: "file",
		file: e,
		at: e.sentAt
	}))].sort((e, t) => z(e.at, t.at)) : t.map((e) => ({
		kind: "document",
		doc: e,
		at: e.updatedAt
	}));
	return /* @__PURE__ */ D("div", {
		className: e("min-h-0 overflow-y-auto p-2", f),
		"data-testid": p,
		children: [_ && v.length > 0 && /* @__PURE__ */ D("div", {
			className: "mb-1 flex flex-col",
			children: [r && m("create", r, /* @__PURE__ */ E("span", {
				"aria-hidden": !0,
				children: "+"
			}), "New document in this conversation"), a && m("create-whiteboard", a, /* @__PURE__ */ E(s, { size: 15 }), "New whiteboard in this conversation")]
		}), v.length === 0 ? /* @__PURE__ */ E(h, {
			icon: /* @__PURE__ */ E(i, { size: 40 }),
			title: o ? "Nothing here yet" : "No documents yet",
			description: o ? "Documents, whiteboards and files shared here stay with this conversation." : "Documents and whiteboards started here stay with this conversation.",
			action: _ ? /* @__PURE__ */ E("div", {
				className: "flex flex-wrap justify-center gap-2",
				children: g(!0)
			}) : void 0
		}) : /* @__PURE__ */ E("ul", {
			className: "m-0 flex list-none flex-col gap-0.5 p-0",
			children: v.map((e) => e.kind === "file" ? /* @__PURE__ */ E(L, {
				file: e.file,
				thumbnailSrc: c,
				onJump: l,
				onOpenFile: u,
				onDownloadFile: d
			}, `file:${e.file.messageId}:${e.file.attachment.id}`) : /* @__PURE__ */ E(N, {
				"data-testid": "channel-document",
				"data-kind": "document",
				leading: /* @__PURE__ */ E("span", {
					"aria-hidden": !0,
					className: "grid h-8 w-8 place-items-center rounded bg-surface-inset text-sm text-text-tertiary",
					children: e.doc.icon || /* @__PURE__ */ E(i, {})
				}),
				title: e.doc.title || "Untitled",
				meta: [e.doc.createdBy, e.doc.activeEditors ? `${e.doc.activeEditors} editing` : ""].filter(Boolean).join(" · "),
				timestamp: P(e.doc.updatedAt),
				timestampIso: e.doc.updatedAt,
				timestampTitle: e.doc.updatedAt ? b(e.doc.updatedAt) : void 0,
				onJump: n ? () => n(e.doc.documentId) : void 0,
				jumpLabel: `Open ${e.doc.title || "this document"}`
			}, e.doc.documentId))
		})]
	});
}
//#endregion
//#region src/components/social/ConversationSurface.tsx
var V = [
	"chat",
	"files",
	"documents",
	"pins",
	"members",
	"mentions",
	"calls"
], H = {
	chat: "Chat",
	files: "Files",
	documents: "Documents",
	pins: "Pinned",
	members: "Members",
	mentions: "Mentions",
	calls: "Calls"
};
function U({ name: t, headingLevel: n, description: i, online: a, avatarUrl: o, features: s = V, children: l, canvas: u, members: d, memberCount: f, files: m = [], thumbnailSrc: h, documents: g = [], onOpenDocument: _, onRename: v, onCreateDocument: y, onCreateWhiteboard: b, pins: x = [], onUnpin: S, mentions: C = [], onOpenMention: w, recordings: O = [], onOpenRecording: k, onJumpToMessage: A, onOpenFile: j, onDownloadFile: M, onStartCall: N, callModeFixed: P = !1, onWatch: F, watchLabel: L, watchHint: R, watchViewerCount: ae, callInProgress: z = !1, headerActions: U, headerClassName: W, belowHeader: G, view: K, onViewChange: ce, className: le, "data-testid": q = "conversation-surface" }) {
	let J = new Set(s), Y = J.has("files") && J.has("documents"), [ue, de] = ne("chat"), fe = K ?? ue, pe = Y && fe === "files" ? "documents" : fe, X = J.has(pe) ? pe : s[0] ?? "chat", Z = (e) => {
		K === void 0 && de(e), ce?.(e);
	}, Q = (e) => e || void 0, me = s.filter((e) => H[e] && !(Y && e === "files")).map((e) => ({
		id: e,
		label: H[e],
		badge: e === "files" ? Q(m.length) : e === "documents" ? Q(g.length + (Y ? m.length : 0)) : e === "pins" ? Q(x.length) : e === "members" ? f == null ? void 0 : Q(f) : e === "calls" ? Q(O.length) : e === "mentions" ? Q(C.filter((e) => e.unread).length) : void 0
	})), $ = (e) => {
		Z("chat"), A?.(e);
	};
	return /* @__PURE__ */ D("section", {
		"data-ui-part": "",
		className: e("flex min-w-0 flex-col", le),
		"data-testid": q,
		children: [
			/* @__PURE__ */ E(te, {
				headingLevel: n,
				className: W,
				name: t,
				onRename: v,
				description: i,
				online: a,
				avatarUrl: o,
				"data-testid": `${q}-header`,
				tabs: me.length > 1 ? /* @__PURE__ */ E(ee, {
					variant: "underline",
					size: "md",
					"aria-label": "Views of this conversation",
					getItemTestId: (e) => `${q}-tab-${e.id}`,
					value: X,
					onValueChange: (e) => Z(e),
					items: me
				}) : void 0,
				actions: N || F || U ? /* @__PURE__ */ D(T, { children: [
					N && (P ? /* @__PURE__ */ E(r, {
						"aria-label": z ? "Join the call" : "Start a call",
						title: z ? "Join the call" : "Start a call",
						"data-testid": `${q}-call`,
						variant: z ? "primary" : "ghost",
						onClick: () => N(!1),
						children: /* @__PURE__ */ E(p, { size: 16 })
					}) : /* @__PURE__ */ D(T, { children: [/* @__PURE__ */ E(r, {
						"aria-label": z ? "Join the call with audio" : "Start an audio call",
						title: z ? "Join with audio" : "Audio call",
						"data-testid": `${q}-audio-call`,
						onClick: () => N(!0),
						children: /* @__PURE__ */ E(p, { size: 16 })
					}), /* @__PURE__ */ E(r, {
						"aria-label": z ? "Join the call with video" : "Start a video call",
						title: z ? "Join with video" : "Video call",
						"data-testid": `${q}-video-call`,
						variant: z ? "primary" : "ghost",
						onClick: () => N(!1),
						children: /* @__PURE__ */ E(c, { size: 16 })
					})] })),
					F && /* @__PURE__ */ E(se, {
						testId: `${q}-watch`,
						label: L,
						hint: R,
						viewerCount: ae,
						onClick: F
					}),
					U
				] }) : void 0
			}),
			G ? /* @__PURE__ */ E("div", {
				className: "shrink-0 px-3 py-2",
				"data-testid": `${q}-below-header`,
				children: G
			}) : null,
			J.has("files") && X === "files" && /* @__PURE__ */ E(re, {
				className: "min-h-0 flex-1",
				files: m,
				thumbnailSrc: h,
				onJump: A ? $ : void 0,
				onOpenFile: j,
				onDownloadFile: M
			}),
			J.has("documents") && X === "documents" && /* @__PURE__ */ E(B, {
				className: "min-h-0 flex-1",
				documents: g,
				onOpen: _,
				onCreate: y,
				onCreateWhiteboard: b,
				...Y ? {
					files: m,
					thumbnailSrc: h,
					onJumpToFile: A ? $ : void 0,
					onOpenFile: j,
					onDownloadFile: M
				} : {}
			}),
			J.has("pins") && X === "pins" && /* @__PURE__ */ E(I, {
				className: "min-h-0 flex-1",
				pins: x,
				onUnpin: S,
				onJump: A ? $ : void 0
			}),
			J.has("members") && X === "members" && /* @__PURE__ */ E("div", {
				className: "flex min-h-0 flex-1 flex-col",
				"data-testid": `${q}-members`,
				children: d
			}),
			J.has("mentions") && X === "mentions" && /* @__PURE__ */ E(ie, {
				className: "min-h-0 flex-1",
				mentions: C,
				onJump: w ? (e, t) => {
					Z("chat"), w(e, t);
				} : void 0
			}),
			J.has("calls") && X === "calls" && /* @__PURE__ */ E(oe, {
				className: "min-h-0 flex-1",
				recordings: O,
				onOpen: k
			}),
			J.has("chat") && /* @__PURE__ */ D("div", {
				className: "flex min-h-0 flex-1 flex-col",
				"data-testid": `${q}-chat`,
				hidden: X !== "chat",
				children: [u && /* @__PURE__ */ E("div", {
					className: "shrink-0 px-3 pt-3",
					"data-testid": `${q}-canvas`,
					children: u
				}), /* @__PURE__ */ E("div", {
					className: "min-h-0 flex-1",
					children: l
				})]
			})
		]
	});
}
function se({ testId: e, label: n, hint: r, viewerCount: i, onClick: o }) {
	let s = n ?? "Watch", c = typeof i == "number" && Number.isFinite(i) && i >= 0;
	return /* @__PURE__ */ D(t, {
		variant: "secondary",
		size: "sm",
		"data-testid": e,
		onClick: o,
		title: r ?? W,
		"aria-label": c ? `${s} — ${i} watching` : s,
		className: "inline-flex h-8 items-center gap-1.5",
		children: [
			/* @__PURE__ */ E(a, { size: 14 }),
			/* @__PURE__ */ E("span", { children: s }),
			c && /* @__PURE__ */ E("span", {
				"data-testid": `${e}-count`,
				"aria-hidden": !0,
				className: "rounded-full bg-surface-hover px-1.5 text-[11px] font-medium text-text-secondary",
				children: i
			})
		]
	});
}
var W = "Watch without joining — near-realtime, scales to any audience, and you are not on camera.";
//#endregion
export { ie as a, R as c, O as d, re as i, N as l, U as n, oe as o, B as r, I as s, V as t, A as u };
