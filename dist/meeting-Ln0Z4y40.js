import { f as e, n as t } from "./Button-CNs6s-fA.js";
import { n, t as r } from "./Stack-BH1bSV8v.js";
import { t as i } from "./Text-CNzUNZwm.js";
import { t as a } from "./safeHref-dF2rw8EK.js";
import { t as o } from "./IconButton-DBa7thdk.js";
import { it as s } from "./Icons-DxbpIG3P.js";
import { n as c, y as l } from "./MediaIcons-_ai5Til2.js";
import { t as u } from "./Banner-XxQBhCjJ.js";
import { t as d } from "./Modal-C6NeESe8.js";
import { t as f } from "./ConfirmDialog-sl3ZUcBb.js";
import { t as p } from "./Input-CGBClXJ7.js";
import { t as m } from "./FormField-CvTPNYK_.js";
import { t as h } from "./EmptyState-_WDGFWXI.js";
import { t as g } from "./ErrorState-B40eqNYZ.js";
import { t as _ } from "./LoadingState-C5N6X2jX.js";
import { t as v } from "./SegmentedControl-D7-TfTie.js";
import { n as y } from "./Avatar-U_oPf63F.js";
import { t as b } from "./SkeletonCard-BwQQFU7N.js";
import { t as x } from "./Switch-DPa1l17s.js";
import { t as S } from "./Textarea-6NQcyoDM.js";
import { t as C } from "./InlineAlert-Z0N2uzRm.js";
import { nt as w, t as T, tt as E } from "./ChatPanel-tUClp0dV.js";
import { c as D, i as O, n as k, o as A, s as j, t as M } from "./SidebarRow-B4Qq553M.js";
import { t as N } from "./PresenceAvatars-DbiqZANV.js";
import { t as P } from "./FileUploadDrop-DX4AKCbQ.js";
import { t as F } from "./Badge-DtkwZGag.js";
import { t as I } from "./ActivityFeed-BFV_DCl4.js";
import { n as L } from "./PopoverForm-FF3X16Rq.js";
import { t as ee } from "./ReactionsOverlay-p6VZEr4D.js";
import { d as R, n as z, t as B, u as te } from "./ConversationSurface-IOqP-GnY.js";
import { A as ne, F as V, Y as re, _ as ie, i as ae, it as oe, j as se, k as ce, n as le, nt as ue, ot as de, s as fe, t as pe, x as H, y as me } from "./BreakoutRoomsPanel-BQhtoZ8I.js";
import { t as he } from "./useActiveSpeaker-BGKJU3Lb.js";
import { c as ge, o as _e, s as ve } from "./useDocumentImageUpload-s1HU9CIp.js";
import { Component as ye, createContext as be, createElement as xe, useCallback as U, useContext as Se, useEffect as W, useId as Ce, useMemo as G, useRef as K, useState as q } from "react";
import { Fragment as J, jsx as Y, jsxs as X } from "react/jsx-runtime";
import * as we from "yjs";
//#region src/integrations/realtime/HangoutRoomRow.tsx
function Te(e) {
	function t(t) {
		return Ee(e, t);
	}
	return t;
}
function Ee(e, { slug: t, name: n, participantId: r, occupancy: i, subscribeRoomsIndex: a, onClick: o, onContextMenu: s, onOpenConversation: c, kebab: l, className: u, "data-testid": d = "room-row" }) {
	let f = e.useRoomOccupancy(a ? t : null, { subscribeRoomsIndex: a }), p = a ? f.occupancy ?? null : i ?? null, m = p?.count ?? 0, h = p?.members ?? [], g = G(() => r ? h.some((e) => e.participantId === r) : !1, [h, r]), _ = g, v = G(() => h.slice(0, 3).map((e) => ({
		id: e.participantId,
		name: e.displayName || e.userId,
		online: !0
	})), [h]), y = null;
	m > 1 ? y = /* @__PURE__ */ X(J, { children: [/* @__PURE__ */ Y(N, {
		users: v,
		maxVisible: 3,
		size: 18
	}), /* @__PURE__ */ Y(F, {
		variant: "count",
		value: m,
		color: "muted"
	})] }) : m === 1 && g ? y = /* @__PURE__ */ Y(F, {
		variant: "pulse",
		color: "accent",
		"aria-label": "Just you in this room",
		"data-testid": `${d}-self-pulse`
	}) : m === 1 && (y = /* @__PURE__ */ X(J, { children: [/* @__PURE__ */ Y(N, {
		users: v,
		maxVisible: 1,
		size: 18
	}), /* @__PURE__ */ Y(F, {
		variant: "count",
		value: 1,
		color: "muted"
	})] }));
	let b = c ? /* @__PURE__ */ Y("button", {
		"data-ui-part": "",
		type: "button",
		"aria-label": `Open the ${n} conversation`,
		title: "Open conversation",
		"data-testid": `${d}-open-conversation`,
		onClick: (e) => {
			e.stopPropagation(), c();
		},
		className: "grid h-5 w-5 place-items-center rounded bg-transparent text-[11px] text-text-tertiary opacity-0 transition-opacity hover:bg-surface-hover hover:text-text-primary focus:opacity-100 group-hover:opacity-100",
		children: "💬"
	}) : null;
	return /* @__PURE__ */ Y(M, {
		"data-testid": d,
		icon: /* @__PURE__ */ Y("span", {
			"aria-hidden": "true",
			className: "font-semibold text-text-tertiary",
			children: "#"
		}),
		label: n,
		trailing: y,
		active: _,
		onClick: o,
		onContextMenu: s,
		kebab: l ?? b,
		"aria-label": `${n} room`,
		className: u,
		dataAttrs: {
			"data-room-slug": t,
			"data-room-name": n,
			"data-room-active-count": m,
			"data-joined": _ ? "true" : "false"
		}
	});
}
//#endregion
//#region src/integrations/realtime-modules/NewHangoutRoomDialog.tsx
var De = 3, Oe = 48;
function ke(e) {
	return e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
}
function Ae(e) {
	let t = e.trim();
	return t.length === 0 ? "Name is required." : t.length < De ? `Name must be at least ${De} characters.` : t.length > Oe ? `Name must be at most ${Oe} characters.` : null;
}
function je({ open: e, onClose: n, onCreate: r, onCreated: i, defaultVisibility: a, title: o = "New room", submitLabel: s = "Create room", variant: c = "modal" }) {
	let l = Ce(), [u, f] = q(""), [h, g] = q(""), [_, v] = q(!1), [y, b] = q(!1), [w, T] = q(!1), [E, D] = q(null);
	W(() => {
		e && (f(""), g(""), v(!1), b(!1), T(!1), D(null));
	}, [e]);
	let O = G(() => Ae(u), [u]), k = G(() => ke(u), [u]), A = !O && !w;
	async function j(e) {
		if (e?.preventDefault(), A) {
			T(!0), D(null);
			try {
				let e = await r({
					name: u.trim(),
					description: h.trim() || void 0,
					visibility: a,
					settings: {
						audioOnly: _,
						recordingEnabled: y
					}
				});
				i?.(e), n();
			} catch (e) {
				D(e instanceof Error ? e.message : "Failed to create room."), T(!1);
			}
		}
	}
	let M = /* @__PURE__ */ X(J, { children: [
		/* @__PURE__ */ Y(m, {
			label: "Name",
			required: !0,
			error: u.length > 0 ? O ?? void 0 : void 0,
			hint: k ? `Room address: #${k}` : "Choose a clear name people will recognize.",
			hintTestId: u.length > 0 && O ? "new-hangout-room-name-error" : "new-hangout-room-slug-preview",
			children: (e) => /* @__PURE__ */ Y(p, {
				...e,
				"data-autofocus": !0,
				"data-testid": "new-hangout-room-name",
				value: u,
				onChange: (e) => f(e.target.value),
				placeholder: "Team standup",
				maxLength: 58,
				disabled: w,
				size: "sm"
			})
		}),
		/* @__PURE__ */ Y(m, {
			label: "Description",
			hint: "Optional. Explain what people will use this space for.",
			children: (e) => /* @__PURE__ */ Y(S, {
				...e,
				"data-testid": "new-hangout-room-description",
				value: h,
				onChange: (e) => g(e.target.value),
				placeholder: "Purpose of this space",
				rows: 2,
				disabled: w
			})
		}),
		/* @__PURE__ */ Y(m, {
			label: "Start with audio only",
			layout: "inline",
			hint: "People join with their cameras off.",
			children: (e) => /* @__PURE__ */ Y(x, {
				"aria-labelledby": e.labelId,
				checked: _,
				onChange: v,
				disabled: w,
				size: "sm",
				"data-testid": "new-hangout-room-audio-only"
			})
		}),
		/* @__PURE__ */ Y(m, {
			label: "Record calls",
			layout: "inline",
			hint: "Record new calls in this hangout. People see a recording notice when they join.",
			children: (e) => /* @__PURE__ */ Y(x, {
				"aria-labelledby": e.labelId,
				checked: y,
				onChange: b,
				disabled: w,
				size: "sm",
				"data-testid": "new-hangout-room-recording"
			})
		}),
		E && /* @__PURE__ */ Y(C, {
			tone: "error",
			"data-testid": "new-hangout-room-error",
			children: E
		})
	] });
	return c === "section" ? /* @__PURE__ */ Y(L, {
		open: e,
		variant: "section",
		title: o,
		submitLabel: s,
		submitTestId: "new-hangout-room-submit",
		submitDisabled: !A,
		busy: w,
		onSubmit: () => void j(),
		onClose: n,
		"data-testid": "new-hangout-room-form",
		children: M
	}) : /* @__PURE__ */ Y(d, {
		open: e,
		onClose: w ? () => {} : n,
		title: o,
		maxWidth: 440,
		backdropTestId: "new-hangout-room-dialog",
		dialogKind: "form",
		footer: /* @__PURE__ */ X("div", {
			className: "flex justify-end gap-2",
			children: [/* @__PURE__ */ Y(t, {
				type: "button",
				variant: "secondary",
				size: "sm",
				onClick: n,
				disabled: w,
				children: "Cancel"
			}), /* @__PURE__ */ Y(t, {
				type: "submit",
				form: l,
				variant: "primary",
				size: "sm",
				disabled: !A,
				"data-testid": "new-hangout-room-submit",
				children: w ? "Creating…" : s
			})]
		}),
		children: /* @__PURE__ */ Y("form", {
			id: l,
			onSubmit: j,
			className: "flex flex-col gap-4",
			children: M
		})
	});
}
//#endregion
//#region src/integrations/realtime/HangoutRoomsSection.tsx
function Me(e) {
	function t(t) {
		return Ne(e, t);
	}
	return t;
}
function Ne(e, { rooms: n, occupancyFor: r, occupancyAdapter: i, participantId: a, onJoinRoom: s, onOpenConversation: c, onContextMenu: l, onBrowseAll: u, maxVisible: d = 10, title: f = "Rooms", storageKey: p, collapsed: m = !1, onToggleCollapse: g, renderCreateDialog: _ }) {
	let [v, y] = q(!1), b = () => y(!0), x = () => y(!1), S = G(() => {
		let e = /* @__PURE__ */ new Set(), t = [];
		for (let r of n.rooms) r.state === "active" && (e.has(r.slug) || (e.add(r.slug), t.push(r)));
		return t;
	}, [n.rooms]), C = G(() => S.slice(0, d), [S, d]), w = S.length - C.length, T = /* @__PURE__ */ Y(o, {
		"aria-label": "New room",
		size: "sm",
		onClick: b,
		icon: /* @__PURE__ */ Y("span", {
			"aria-hidden": "true",
			className: "text-[14px] leading-none font-bold",
			children: "+"
		}),
		"data-testid": "new-room-button"
	}), E = g !== void 0, D = /* @__PURE__ */ X(J, { children: [
		n.isLoading && /* @__PURE__ */ Y("div", {
			className: "flex flex-col gap-1 px-1 py-1",
			"data-testid": "hangout-rooms-loading",
			children: [
				0,
				1,
				2
			].map((e) => /* @__PURE__ */ Y("div", {
				"aria-hidden": "true",
				className: "h-7 rounded-md bg-surface-hover animate-pulse"
			}, e))
		}),
		!n.isLoading && n.error && /* @__PURE__ */ X("div", {
			role: "alert",
			"data-testid": "hangout-rooms-error",
			className: "mx-1 my-1 px-3 py-2 text-[12px] text-danger-fg bg-danger-bg border border-danger-border rounded-md flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ Y("span", {
				className: "truncate",
				children: "Couldn't load rooms."
			}), /* @__PURE__ */ Y("button", {
				"data-ui-part": "",
				type: "button",
				onClick: () => void n.refetch(),
				className: "text-danger-fg underline hover:text-danger-fg cursor-pointer",
				children: "Retry"
			})]
		}),
		!n.isLoading && !n.error && S.length === 0 && /* @__PURE__ */ Y(h, {
			testId: "hangout-rooms-empty",
			title: "No rooms yet",
			description: "Create one to start an ongoing hangout.",
			action: /* @__PURE__ */ Y(t, {
				onClick: b,
				variant: "primary",
				size: "sm",
				children: "Create room"
			})
		}),
		!n.isLoading && !n.error && S.length > 0 && /* @__PURE__ */ X("div", {
			className: "flex flex-col gap-0.5",
			children: [C.map((t) => /* @__PURE__ */ Y(e, {
				slug: t.slug,
				name: t.name,
				participantId: a,
				subscribeRoomsIndex: i,
				occupancy: i ? null : r?.(t.slug) ?? null,
				onClick: s ? () => s(t) : void 0,
				onOpenConversation: c ? () => c(t) : void 0,
				onContextMenu: l ? (e) => l(t, e) : void 0
			}, t.slug)), w > 0 && u && /* @__PURE__ */ Y(M, {
				"data-testid": "hangout-rooms-browse-all",
				label: /* @__PURE__ */ X("span", {
					className: "text-xs text-text-secondary",
					children: [
						"Browse all (",
						S.length,
						")"
					]
				}),
				onClick: u
			})]
		})
	] });
	return /* @__PURE__ */ X(J, { children: [E ? /* @__PURE__ */ X("div", {
		"data-testid": "rooms-section",
		"data-collapsed": m ? "true" : "false",
		className: "flex flex-col",
		children: [/* @__PURE__ */ Y(R, {
			label: f,
			presentational: !1,
			collapsed: m,
			onToggleCollapse: g,
			count: S.length,
			actions: [{
				label: "New room",
				onClick: b,
				"data-testid": "new-room-button"
			}],
			"data-testid": "rooms-section-header"
		}), !m && D]
	}) : /* @__PURE__ */ Y(k, {
		title: f,
		storageKey: p,
		actions: T,
		"data-testid": "rooms-section",
		children: D
	}), _ ? _({
		open: v,
		onClose: x
	}) : /* @__PURE__ */ Y(je, {
		open: v,
		onClose: x,
		onCreate: n.createRoom,
		onCreated: (e) => {
			s?.(e);
		}
	})] });
}
//#endregion
//#region src/integrations/realtime-modules/NetworkErrorBoundary.tsx
var Pe = class extends ye {
	state = { error: null };
	static getDerivedStateFromError(e) {
		return { error: e };
	}
	componentDidCatch(e, t) {
		let { onError: n } = this.props;
		n ? n(e, t) : console.error("[NetworkErrorBoundary]", e, t.componentStack);
	}
	reset = () => {
		this.props.onRetry?.(), this.setState({ error: null });
	};
	render() {
		let { error: e } = this.state;
		if (e == null) return this.props.children;
		let { fallback: t, title: n = "Something went wrong", description: r, retryLabel: i = "Retry" } = this.props;
		return t ? t(e, this.reset) : /* @__PURE__ */ Y("div", {
			"data-testid": "network-error-boundary-fallback",
			children: /* @__PURE__ */ Y(h, {
				icon: "⚠️",
				title: n,
				description: r ?? e.message,
				actionLabel: i,
				onAction: this.reset
			})
		});
	}
};
//#endregion
//#region src/integrations/realtime-modules/ReconnectingShim.tsx
function Z({ connectionState: t, children: n, onRetry: r, reconnectingLabel: i, disconnectedTitle: a = "Disconnected", disconnectedDescription: o = "The connection to the server was lost. Check your network and try again.", retryLabel: s = "Try again", connectingPlaceholder: c, disconnectedFallback: l, className: u }) {
	return t === "connecting" ? /* @__PURE__ */ Y("div", {
		"data-testid": "reconnecting-shim-connecting",
		className: u,
		children: c ?? /* @__PURE__ */ Y(b, { height: 120 })
	}) : t === "disconnected" ? /* @__PURE__ */ Y("div", {
		"data-testid": "reconnecting-shim-disconnected",
		className: u,
		children: l ?? /* @__PURE__ */ Y(h, {
			icon: "📡",
			title: a,
			description: o,
			actionLabel: r ? s : void 0,
			onAction: r
		})
	}) : t === "reconnecting" ? /* @__PURE__ */ X("div", {
		"data-testid": "reconnecting-shim-reconnecting",
		className: e("relative", u),
		children: [/* @__PURE__ */ Y("div", {
			className: "opacity-60 pointer-events-none",
			children: n
		}), /* @__PURE__ */ Y(ce, {
			show: !0,
			label: i
		})]
	}) : /* @__PURE__ */ Y("div", {
		"data-testid": "reconnecting-shim-connected",
		className: u,
		children: n
	});
}
//#endregion
//#region src/integrations/realtime-modules/networkShim.tsx
function Fe(e, t) {
	return t ? /* @__PURE__ */ Y(Pe, {
		title: t.errorTitle,
		description: t.errorDescription,
		retryLabel: t.retryLabel,
		onRetry: t.onRetry,
		onError: t.onError,
		fallback: t.errorFallback,
		children: /* @__PURE__ */ Y(Z, {
			connectionState: t.connectionState,
			onRetry: t.onRetry,
			reconnectingLabel: t.reconnectingLabel,
			disconnectedTitle: t.disconnectedTitle,
			disconnectedDescription: t.disconnectedDescription,
			retryLabel: t.retryLabel,
			connectingPlaceholder: t.connectingPlaceholder,
			disconnectedFallback: t.disconnectedFallback,
			className: t.className,
			children: e
		})
	}) : e;
}
//#endregion
//#region src/integrations/realtime/WrappedHangoutRoomsList.tsx
function Ie(e) {
	function t(t) {
		return Le(e, t);
	}
	return t;
}
function Le(e, { hangoutRooms: t, subscribeRoomsIndex: n, occupancyFor: r, participantId: i, onJoin: a, onContextMenu: o, onBrowseAll: s, maxVisible: c, title: l, storageKey: u, renderEmpty: d, collapsed: f, onToggleCollapse: p, renderCreateDialog: m, wrapWithNetworkShim: h }) {
	return t.rooms.filter((e) => e.state === "active").length === 0 && !t.isLoading && !t.error && d ? /* @__PURE__ */ Y("div", {
		"data-testid": "wrapped-hangout-rooms-empty-slot",
		children: d
	}) : /* @__PURE__ */ Y(J, { children: Fe(/* @__PURE__ */ Y(e, {
		rooms: t,
		occupancyAdapter: n,
		occupancyFor: r,
		participantId: i,
		onJoinRoom: a ? (e) => a(e.slug) : void 0,
		onContextMenu: o,
		onBrowseAll: s,
		maxVisible: c,
		title: l,
		storageKey: u,
		collapsed: f,
		onToggleCollapse: p,
		renderCreateDialog: m
	}), h) });
}
//#endregion
//#region src/integrations/realtime/capabilities.tsx
var Q = [
	"chat",
	"presence",
	"video",
	"audio",
	"files",
	"reactions",
	"recordings"
], Re = {
	chat: !0,
	presence: !0
}, ze = be(null);
function Be(e) {
	function t(t) {
		return Ve(e, t);
	}
	return t;
}
function Ve(e, { capabilities: t = Re, channel: n, children: r }) {
	let i = G(() => Q.filter((e) => t[e] === !0), [t]), { enabled: a, isLoading: o } = e.useCapabilities(i, n), s = G(() => {
		let e = {}, n = {}, r = {};
		for (let i of Q) e[i] = t[i] === !0, n[i] = a[i] ?? !1, r[i] = e[i] && n[i];
		return {
			can: r,
			declared: e,
			provisioned: n,
			isLoading: o
		};
	}, [
		t,
		a,
		o
	]);
	return /* @__PURE__ */ Y(ze.Provider, {
		value: s,
		children: r
	});
}
function He() {
	return Se(ze) ?? {
		can: Object.fromEntries(Q.map((e) => [e, !1])),
		declared: Object.fromEntries(Q.map((e) => [e, !1])),
		provisioned: Object.fromEntries(Q.map((e) => [e, !1])),
		isLoading: !1
	};
}
function Ue({ need: e, children: t, fallback: n = null }) {
	let { can: r } = He(), i = (Array.isArray(e) ? e : [e]).every((e) => r[e]);
	return /* @__PURE__ */ Y(J, { children: i ? t : n });
}
//#endregion
//#region src/integrations/realtime/WrappedConversationSurface.tsx
var We = {
	files: "conversation.files",
	documents: "conversation.documents",
	pins: "conversation.pins",
	mentions: "conversation.mentions",
	calls: "conversation.calls"
};
function Ge(e = B, t = {}) {
	return e.filter((e) => e !== "chat" && e !== "members").map((e) => t[e] ?? We[e]);
}
function Ke(e) {
	return (t) => qe(e, t);
}
function qe(e, t) {
	let { channel: n = null, hasDocuments: r = !0, from: i = B } = t;
	return i.filter((t) => t === "mentions" ? !1 : t === "documents" ? r : t !== "calls" || !!e.lobbyForChannel(n));
}
function Je({ declare: e = B, capabilities: t, capabilitiesError: n, capabilityNames: r = {}, children: i, ...a }) {
	let o = G(() => {
		let i = r;
		return e.filter((e) => e === "chat" || e === "members" || !t || n ? !0 : t[i[e] ?? We[e]] === !0);
	}, [
		e,
		t,
		n,
		r
	]);
	return /* @__PURE__ */ Y(z, {
		...a,
		features: o,
		children: i
	});
}
//#endregion
//#region src/integrations/realtime/WrappedStreamStage.tsx
function Ye(e, { channelArn: t, excludeParticipantId: n, getAuthToken: r, baseUrl: i, onStatusChange: a, ...o }) {
	let s = e.useLVSSubscriber({
		channelArn: t ?? "",
		autoStart: !!t,
		excludeParticipantId: n,
		baseUrl: i,
		getAuthToken: r
	}), c = s.phase === "live", { viewerCount: l } = e.useLVSViewerCount({
		channelArn: t,
		baseUrl: i
	});
	return W(() => {
		a?.({
			mode: "realtime",
			live: c,
			error: s.error
		});
	}, [
		c,
		s.error,
		a
	]), /* @__PURE__ */ Y(fe, {
		...o,
		live: c,
		stream: s.stream,
		...l === null ? {} : { viewerCount: l }
	});
}
function Xe(e, { channelArn: t, playbackToken: n, baseUrl: r, onStatusChange: i, ...a }) {
	let o = e.useLVSLiveHls({
		channelArn: t,
		playbackToken: n,
		baseUrl: r
	}), { viewerCount: s } = e.useLVSViewerCount({
		channelArn: t,
		baseUrl: r,
		playbackToken: n
	});
	return W(() => {
		i?.({
			mode: "near-realtime",
			live: o.ready,
			error: null
		});
	}, [o.ready, i]), /* @__PURE__ */ Y(fe, {
		...a,
		live: o.ready,
		playlistUrl: o.playlistUrl,
		...s === null ? {} : { viewerCount: s }
	});
}
function Ze(e) {
	function t(t) {
		return Ye(e, t);
	}
	function n(t) {
		return Xe(e, t);
	}
	function r({ mode: e = "near-realtime", ...r }) {
		return Y(e === "realtime" ? t : n, { ...r });
	}
	return r;
}
//#endregion
//#region src/integrations/realtime/WrappedLVSHangoutLayout.tsx
function Qe({ stream: e, displayName: t }) {
	return e ? /* @__PURE__ */ Y("video", {
		autoPlay: !0,
		playsInline: !0,
		muted: !0,
		ref: (t) => {
			t && t.srcObject !== e && (t.srcObject = e);
		},
		className: "w-full h-full object-cover scale-x-[-1]"
	}) : /* @__PURE__ */ Y("div", {
		className: "w-full h-full grid place-items-center bg-surface-emphasis",
		"data-testid": "local-camera-avatar",
		children: /* @__PURE__ */ Y(y, {
			name: t,
			size: 64
		})
	});
}
function $e(e, t) {
	let n = e.isLocal, r = n ? t ?? e.displayName ?? "You" : e.displayName || e.participantId.slice(0, 8), i = e.streams[0], a = e.screenStream, o = n ? /* @__PURE__ */ Y(Qe, {
		stream: i,
		displayName: r
	}) : /* @__PURE__ */ Y(ne, {
		stream: i,
		displayName: r,
		cameraOn: e.hasVideo
	}), s = a ? /* @__PURE__ */ Y(se, {
		stream: a,
		muted: n,
		className: "w-full h-full object-contain bg-black"
	}) : void 0;
	return {
		id: e.participantId,
		displayName: r,
		isLocal: n,
		isMuted: !e.hasAudio,
		videoElement: o,
		screenElement: s
	};
}
function et(e) {
	function t(t) {
		return tt(e, t);
	}
	return t;
}
function tt(e, { stageToken: t, participantId: n, userId: r, localClientId: i, getStageToken: a, overlay: o, spotlightContent: s, onParticipantClick: c, mode: l = "auto", activeSpeakerStrategy: u = "audio-level", localTileLabel: d, showLocalAsTile: f = !0, handFor: p, accessFor: m, highlightFor: h, className: g, "data-testid": _ }) {
	let v = e.useLVSHangout({
		stageToken: t,
		participantId: n,
		userId: r ?? n.slice(0, 8),
		getAuthToken: a
	}), y = G(() => v.participants.filter((e) => f || !e.isLocal).map((e) => {
		let t = $e(e, d), n = e.appUserId ?? e.userId, r = p?.(n), i = m?.(n), a = h?.(n);
		return !r && !i && !a ? t : {
			...t,
			...r ? { handRaised: r } : {},
			...i ? { access: i } : {},
			...a ? { highlight: a } : {}
		};
	}), [
		v.participants,
		f,
		d,
		p,
		m,
		h
	]), b = v.participants.filter((e) => !e.isLocal).length, x = {
		connectionState: v.connectionState,
		error: v.error,
		participantCount: v.participants.length,
		remoteCount: b
	};
	return /* @__PURE__ */ X("div", {
		"data-testid": _,
		className: `relative flex-1 min-h-0 ${g ?? ""}`,
		children: [/* @__PURE__ */ Y(V, {
			participants: y,
			localParticipant: null,
			mode: l,
			spotlightContent: s,
			onParticipantClick: c,
			className: "h-full"
		}), o && /* @__PURE__ */ Y("div", {
			className: "absolute inset-0 pointer-events-none z-10",
			"data-testid": "wrapped-overlay-slot",
			children: /* @__PURE__ */ Y("div", {
				className: "pointer-events-auto",
				children: o(x)
			})
		})]
	});
}
//#endregion
//#region src/integrations/realtime/createRealtimeIntegrations.tsx
function nt(e) {
	let t = Te(e), n = Me(t);
	return {
		HangoutRoomRow: t,
		HangoutRoomsSection: n,
		WrappedHangoutRoomsList: Ie(n),
		RealtimeCapabilityProvider: Be(e),
		conversationFeaturesFor: Ke(e),
		WrappedStreamStage: Ze(e),
		WrappedLVSHangoutLayout: et(e)
	};
}
var rt = be(null), it = /* @__PURE__ */ new WeakMap();
function at(e) {
	let t = it.get(e);
	return t || (t = nt(e), it.set(e, t)), t;
}
function ot({ modules: e, children: t }) {
	let n = G(() => at(e), [e]);
	return /* @__PURE__ */ Y(rt.Provider, {
		value: n,
		children: t
	});
}
function st() {
	let e = Se(rt);
	if (!e) throw Error("useRealtimeIntegrations() needs a <RealtimeIntegrationsProvider modules={…}> above it.");
	return e;
}
//#endregion
//#region src/integrations/realtime/canvasRecovery.ts
function ct(e, t, n, r = "canvasRecovery") {
	return `${r}:${JSON.stringify([
		e,
		t,
		n
	])}`;
}
function lt(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 8192) t += String.fromCharCode(...e.subarray(n, n + 8192));
	return {
		version: 1,
		savedAt: (/* @__PURE__ */ new Date()).toISOString(),
		snapshot: btoa(t)
	};
}
function ut(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (t.version !== 1 || typeof t.snapshot != "string" || !t.snapshot || typeof t.savedAt != "string") return null;
	try {
		return Uint8Array.from(atob(t.snapshot), (e) => e.charCodeAt(0));
	} catch {
		return null;
	}
}
//#endregion
//#region src/integrations/realtime/useCanvasRecovery.ts
function dt(e, t, n, r) {
	let i = ct(e, t, n, r), [a, o] = q(() => {
		try {
			let e = JSON.parse(sessionStorage.getItem(i) ?? "null");
			return ut(e?.recovered ?? e?.pending) ? e.recovered ?? e.pending : null;
		} catch {
			return null;
		}
	}), s = K(a), c = K(null), [l, u] = q(!1), d = U(() => {
		try {
			!s.current && !c.current ? sessionStorage.removeItem(i) : sessionStorage.setItem(i, JSON.stringify({
				recovered: s.current,
				pending: c.current
			})), u(!1);
		} catch {
			u(!0);
		}
	}, [i]), f = U((e) => {
		s.current = lt(e), o(s.current), d();
	}, [d]), p = U(() => {
		s.current = null, o(null), d();
	}, [d]), m = U((e, t) => {
		if (!e || !t) return () => {};
		let n = () => {
			t.pendingUpdateCount && (c.current = lt(we.encodeStateAsUpdate(e)), d());
		};
		return e.on("update", n), n(), () => e.off("update", n);
	}, [d]), h = U(() => {
		c.current = null, d();
	}, [d]);
	return W(() => {
		d();
	}, [d]), {
		recovered: a,
		storageError: l,
		retain: f,
		clear: p,
		track: m,
		acknowledged: h,
		download: U(() => {
			let e = ut(s.current ?? c.current);
			if (!e) return;
			let t = URL.createObjectURL(new Blob([Uint8Array.from(e)], { type: "application/octet-stream" })), r = document.createElement("a");
			r.href = t, r.download = `document-${n}-recovery.yjs`, r.click(), window.setTimeout(() => URL.revokeObjectURL(t), 1e3);
		}, [n]),
		restore: U((e) => {
			let t = ut(s.current);
			t && (we.applyUpdate(e, t, "explicit-recovery"), p());
		}, [p])
	};
}
//#endregion
//#region src/integrations/realtime/canvasDocumentState.ts
function ft(e, t, n, r) {
	if (e !== "idle") return {
		status: !n && t > 0 ? "offline" : e,
		...e === "error" || !n ? { onRetry: r } : {}
	};
}
function pt(e, t, n = Date.now()) {
	return t && e.canEdit && e.expiresAt > n;
}
//#endregion
//#region src/integrations/realtime/CanvasDocumentPane.tsx
var mt = {
	showRuler: !0,
	showStatusBar: !1,
	toolbarStyle: "card",
	pageMargin: "narrow",
	fitHeight: "parent",
	paginate: !0
};
function ht(e) {
	return function(i) {
		let { documentId: a, tenant: o, userId: s, userName: c, userColor: l = "teal", canEdit: u, editing: p = !0, extensions: m, loadImage: h, isProtectedImage: v, uploadImage: y, onPendingChange: b, notices: x, children: S, pageless: w, viewProps: T, onEditorReady: E, loadingLabel: D = "Loading collaborative document…", layout: O, keyPrefix: k } = i, A = e.useGateway(), j = dt(o, s, a, k), M = e.useYjsDoc({
			documentId: a,
			ws: A,
			onMessage: A.onMessage,
			onUnpersistedChanges: j.retain
		}), N = e.useCanvasDocument({ ydoc: M.ydoc }), F = A.connectionState === "connected", I = u && p && M.synced && F, L = K(I);
		L.current = I;
		let [ee, R] = q(!1), [z, B] = q(null), [te, ne] = q(!1), [V, re] = q(!1), [ie, ae] = q(null), oe = K(null), se = G(() => ({
			name: c,
			color: l
		}), [c, l]);
		W(() => j.track(M.ydoc, M.provider), [
			M.ydoc,
			M.provider,
			j.track
		]), W(() => {
			M.persistenceState === "saved" && M.pendingUpdateCount === 0 && j.acknowledged();
		}, [
			M.persistenceState,
			M.pendingUpdateCount,
			j.acknowledged
		]), W(() => {
			b?.(M.pendingUpdateCount);
		}, [M.pendingUpdateCount, b]), W(() => {
			M.provider?.awareness.setLocalStateField("user", {
				...se,
				id: s
			});
		}, [
			M.provider,
			se,
			s
		]), W(() => {
			if (M.pendingUpdateCount === 0) return;
			let e = (e) => {
				e.preventDefault(), e.returnValue = "";
			};
			return window.addEventListener("beforeunload", e), () => window.removeEventListener("beforeunload", e);
		}, [M.pendingUpdateCount]), W(() => A.onMessage((e) => {
			e.channel === `doc:${a}` && (e.type === "crdt:error" && B(typeof e.error == "string" ? e.error : "The document operation was refused."), e.type === "crdt:snapshot" && B(null));
		}), [A.onMessage, a]);
		let ce = async (e) => {
			let t = oe.current;
			if (!(!y || !t || t.isDestroyed || !L.current || V)) {
				re(!0), ae(null);
				try {
					let n = await y(e);
					if (oe.current !== t || t.isDestroyed || !L.current) throw Error("The document is no longer editable. The image was not inserted.");
					t.chain().focus().setImage({
						src: n,
						alt: e.name
					}).run(), ne(!1);
				} catch (e) {
					ae(e instanceof Error ? e.message : "The image could not be uploaded.");
				} finally {
					re(!1);
				}
			}
		}, le = ft(M.persistenceState, M.pendingUpdateCount, F, M.retryPersistence), ue = {
			editable: I,
			online: F,
			synced: M.synced,
			pendingUpdateCount: M.pendingUpdateCount,
			persistenceState: M.persistenceState,
			docVersion: M.docVersion,
			ydoc: M.ydoc,
			exportMarkdown: N.exportMarkdown
		}, de = /* @__PURE__ */ X(J, { children: [
			x,
			j.recovered && /* @__PURE__ */ Y(C, {
				tone: "warning",
				children: /* @__PURE__ */ X(n, {
					gap: "xs",
					children: ["Changes from an earlier editing session are available for recovery. They have not been applied to this document.", /* @__PURE__ */ X(r, {
						gap: "sm",
						wrap: !0,
						children: [
							/* @__PURE__ */ Y(t, {
								size: "sm",
								variant: "secondary",
								onClick: j.download,
								children: "Download recovery"
							}),
							u && /* @__PURE__ */ Y(t, {
								size: "sm",
								variant: "secondary",
								disabled: !M.synced || !F || M.pendingUpdateCount > 0,
								onClick: () => R(!0),
								children: "Recover changes…"
							}),
							/* @__PURE__ */ Y(t, {
								size: "sm",
								variant: "ghost",
								onClick: j.clear,
								children: "Discard recovery"
							})
						]
					})]
				})
			}),
			j.storageError && /* @__PURE__ */ Y(C, {
				tone: "warning",
				children: /* @__PURE__ */ X(r, {
					gap: "sm",
					wrap: !0,
					children: ["This browser could not keep a recovery copy. Keep this page open until saving finishes.", /* @__PURE__ */ Y(t, {
						size: "sm",
						variant: "secondary",
						onClick: j.download,
						children: "Download recovery"
					})]
				})
			}),
			z && /* @__PURE__ */ Y(C, {
				tone: "error",
				children: z
			})
		] }), fe = M.synced && !!M.ydoc && !!N.body, pe = /* @__PURE__ */ X(J, { children: [
			S,
			/* @__PURE__ */ Y(f, {
				open: ee,
				onCancel: () => R(!1),
				title: "Recover earlier changes?",
				tone: "caution",
				body: "This explicitly merges the recovered document with the current version. It can bring back content removed by a version restore. Download the recovery first if you want to keep a separate copy.",
				confirmLabel: "Recover changes",
				onConfirm: () => {
					M.ydoc && u && F && M.pendingUpdateCount === 0 && j.restore(M.ydoc), R(!1);
				}
			}),
			y && /* @__PURE__ */ Y(d, {
				open: te,
				onClose: () => {
					V || ne(!1);
				},
				title: "Insert image",
				children: /* @__PURE__ */ X(n, {
					gap: "sm",
					children: [ie && /* @__PURE__ */ Y(C, {
						tone: "error",
						children: ie
					}), /* @__PURE__ */ Y(P, {
						accept: "image/*",
						maxSize: 10485760,
						disabled: V || !I,
						label: V ? "Uploading image…" : "Choose an image or drop it here",
						onFiles: (e) => {
							e[0] && ce(e[0]);
						}
					})]
				})
			})
		] }), H = (e, t = null, n = null) => O ? O({
			notices: de,
			canvas: e,
			toolbar: t,
			ruler: n,
			saveState: le,
			state: ue
		}) : /* @__PURE__ */ X(J, { children: [de, e] });
		if (!fe) return H(/* @__PURE__ */ Y(_, { label: D }));
		if (!N.isCanvas) return H(/* @__PURE__ */ Y(g, {
			title: "Document migration is incomplete",
			body: "The server has not supplied a rich document snapshot. No changes have been made."
		}));
		let me = (e) => /* @__PURE__ */ X(_e, {
			loadImage: h,
			...v ? { requiresAuthentication: v } : {},
			children: [/* @__PURE__ */ xe(ge, {
				...mt,
				...w ? { pageless: w } : {},
				...T,
				key: M.docVersion,
				isCanvas: !0,
				body: N.body,
				ydoc: M.ydoc,
				provider: M.provider,
				user: se,
				editable: I,
				extensions: m,
				...y && I ? { onInsertImage: () => {
					ae(null), ne(!0);
				} } : {},
				...e ? { renderFrame: ({ toolbar: t, ruler: n, surface: r }) => e(t, n, r) } : {},
				onEditorReady: (e) => {
					oe.current = e, E?.(e);
				}
			}), pe]
		});
		return O ? me((e, t, r) => H(/* @__PURE__ */ Y(n, {
			gap: "none",
			className: "min-h-0 flex-1",
			"data-testid": "document-canvas-slot",
			children: r
		}), e, t)) : H(/* @__PURE__ */ Y(n, {
			gap: "none",
			className: "min-h-0 flex-1",
			"data-testid": "document-canvas-slot",
			children: me()
		}));
	};
}
//#endregion
//#region src/integrations/realtime/canvasDocumentExtensions.ts
function gt(e, t) {
	return e({
		...t,
		Image: ve(t.Image)
	});
}
//#endregion
//#region src/integrations/realtime/ConversationCallDock.tsx
var _t = (e) => e.stream ? /* @__PURE__ */ Y(se, {
	stream: e.stream,
	muted: e.isLocal
}) : void 0, vt = () => typeof HTMLMediaElement < "u" && "setSinkId" in HTMLMediaElement.prototype;
function yt(e, t, n) {
	if (n !== "calling" && n !== "connecting" && n !== "active" && n !== "reconnecting") return e;
	let r = new Set(e.map((e) => e.userId)), i = t.filter((e) => !e.isLocal && e.state === "ringing" && !r.has(e.id)).map((e) => ({
		id: e.id,
		userId: e.id,
		displayName: e.displayName,
		...e.avatarUrl ? { avatarUrl: e.avatarUrl } : {},
		isLocal: !1,
		isMuted: !1,
		cameraOn: !1,
		audioOn: !0,
		screenSharing: !1,
		presenting: !1,
		connection: "ringing"
	}));
	return i.length ? [...e, ...i] : e;
}
function bt(e, t, n, r) {
	if (!t && !n && !r) return e;
	let i = !1, a = e.map((e) => {
		let a = t?.(e.userId), o = n?.(e.userId), s = r?.(e.userId);
		return !a && !o && !s ? e : (i = !0, {
			...e,
			...a ? { handRaised: a } : {},
			...o ? { access: o } : {},
			...s ? { highlight: s } : {}
		});
	});
	return i ? a : e;
}
function xt({ participants: e, activeSpeakerId: t, onHeard: n }) {
	let r = e.filter((e) => !e.isLocal), i = r.map((e) => e.userId).join("\n"), a = r.filter((e) => e.isSpeaking === !0 || e.userId === t).map((e) => e.userId).join("\n");
	return W(() => {
		n(i ? i.split("\n") : [], a ? a.split("\n") : []);
	}, [
		i,
		a,
		n
	]), null;
}
function St(e, t) {
	return t?.length ? [...e, ...t.map((e) => ({
		id: `voice:${e.id}`,
		userId: `voice:${e.id}`,
		displayName: e.name,
		...e.portraitUrl ? { portraitUrl: e.portraitUrl } : {},
		...e.roleLine ? { roleLine: e.roleLine } : {},
		generatedVoice: !0,
		...e.simulated ? { simulated: !0 } : {},
		isSpeaking: e.isSpeaking ?? !1,
		isLocal: !1,
		isMuted: !1,
		cameraOn: !1,
		audioOn: !0,
		screenSharing: !1,
		presenting: !1,
		connection: "connected"
	}))] : e;
}
function Ct(e) {
	let t = (e?.participants ?? []).filter((e) => !e.isLocal && e.stream && (e.state === "in-call" || e.state === "reconnecting")), n = t.map((e) => `${e.id}=${e.stream.id}`).join("|");
	return G(() => t.map((e) => ({
		participantId: e.id,
		streams: [e.stream]
	})), [n]);
}
function wt(e, { call: t, title: n, onOpenPeople: r, peopleOpen: i, onOpenSettings: a, onPopOut: o, extras: s, cameraMenuItems: c, tile: l = _t, notice: u, metaAside: f, handFor: p, accessFor: m, highlightFor: h, voices: g, publishDisabledReason: _, selfName: v, compact: y = !1, tileSize: b, documents: x, onOpenDocuments: S, documentsOpen: w, onDocumentClick: T, layout: E = "shelf", fit: D, shownIds: O, onHeard: k, className: A, "data-testid": j = "conversation-call-dock" }) {
	let [M, N] = q(!1), P = t.media?.captureError ?? null, [F, I] = q(null);
	W(() => {
		P || I(null);
	}, [P]);
	let L = e.useAudioVideoSettings({ preview: M }), { activeSpeakerId: ee } = he({ participants: Ct(t.call) }), R = ee ?? t.activeSpeakerId, z = e.conversationCallDockProps(t, {
		title: n,
		onOpenPeople: r,
		...i === void 0 ? {} : { peopleOpen: i },
		onOpenSettings: a ?? (() => N(!0)),
		...o ? { onPopOut: o } : {},
		...s === void 0 ? {} : { extras: s },
		...c ? { cameraMenuItems: c } : {},
		tile: l,
		activeSpeakerId: R,
		compact: y,
		"data-testid": j
	});
	if (!z) return null;
	let B = {
		...z,
		participants: St(bt(yt(z.participants, t.call?.participants ?? [], z.phase), p, m, h), g),
		..._ ? {
			mic: {
				...z.mic,
				disabledReason: _
			},
			camera: {
				...z.camera,
				disabledReason: _
			},
			screenShare: {
				...z.screenShare,
				disabledReason: _
			}
		} : {},
		layout: E,
		...D ? { fit: D } : {},
		...O ? { shownIds: O } : {},
		...b ? { tileSize: b } : {},
		...x ? { documents: x } : {},
		...S ? { onOpenDocuments: S } : {},
		...w === void 0 ? {} : { documentsOpen: w },
		...T ? { onDocumentClick: T } : {},
		...A ? { className: A } : {},
		...f == null ? {} : { metaAside: f }
	};
	return /* @__PURE__ */ X(J, { children: [
		u ? /* @__PURE__ */ Y(C, {
			tone: "info",
			"data-testid": `${j}-notice`,
			children: u
		}) : null,
		P && P !== F ? /* @__PURE__ */ X(C, {
			tone: "warning",
			"data-testid": `${j}-capture-error`,
			onDismiss: () => I(P),
			children: [P, " You can keep listening. Check browser device access, then turn the device on to retry."]
		}) : null,
		/* @__PURE__ */ Y(H, { ...B }),
		k && /* @__PURE__ */ Y(xt, {
			participants: B.participants,
			activeSpeakerId: R,
			onHeard: k
		}),
		!a && /* @__PURE__ */ Y(d, {
			open: M,
			onClose: () => N(!1),
			title: "Call devices",
			children: /* @__PURE__ */ Y(ae, {
				"data-testid": `${j}-settings`,
				value: L.settings,
				onChange: (e) => {
					L.update(e), t.devices.set({
						...t.devices.prefs,
						...e.microphoneId ? { microphoneId: e.microphoneId } : {},
						...e.cameraId ? { cameraId: e.cameraId } : {},
						...e.speakerId ? { speakerId: e.speakerId } : {}
					});
				},
				devices: {
					microphones: t.devices.list.microphones,
					cameras: t.devices.list.cameras,
					speakers: t.devices.list.speakers
				},
				permission: t.devices.list.permission,
				micLevel: L.micLevel,
				previewStream: L.previewStream,
				cameraOn: t.self.cameraOn,
				speakerSelectionSupported: vt(),
				onTestMic: L.testMic,
				onTestSound: L.testSound,
				testMicState: L.testMicState,
				...v === void 0 ? {} : { selfName: v }
			})
		})
	] });
}
function Tt(e) {
	function t(t) {
		return wt(e, t);
	}
	return t;
}
//#endregion
//#region src/integrations/realtime/IncomingCallToast.tsx
function Et(e) {
	return e.kind === "knock" ? `${e.callerName} asks to join` : `${e.callerName} is calling`;
}
function Dt({ ring: e, onAccept: n, onDecline: i, corner: a = "top-right", width: o = 360, className: c, "data-testid": l = "incoming-call-toast" }) {
	let d = e.kind === "knock";
	return /* @__PURE__ */ Y(O, {
		corner: a,
		width: o,
		"data-testid": l,
		...c ? { className: c } : {},
		children: /* @__PURE__ */ Y(u, {
			variant: "info",
			layout: "stacked",
			icon: /* @__PURE__ */ Y(s, { size: 16 }),
			title: Et(e),
			action: /* @__PURE__ */ X(r, {
				gap: "sm",
				children: [/* @__PURE__ */ Y(t, {
					size: "sm",
					variant: "secondary",
					onClick: i,
					"data-testid": "incoming-call-decline",
					children: "Decline"
				}), /* @__PURE__ */ Y(t, {
					size: "sm",
					variant: "success",
					onClick: n,
					"data-testid": "incoming-call-accept",
					children: d ? "Let in" : "Accept"
				})]
			}),
			children: e.audioOnly ? "Audio call" : "Video call"
		})
	});
}
//#endregion
//#region src/integrations/realtime-modules/adapters.ts
function $(e) {
	return typeof e == "string" ? e : void 0;
}
function Ot(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	return typeof t.messageId != "string" || !t.messageId ? null : {
		messageId: t.messageId,
		author: $(t.author) ?? "Unknown",
		text: $(t.text) ?? "",
		...$(t.timestamp) ? { timestamp: t.timestamp } : {}
	};
}
function kt(e) {
	let t = e.metadata?.attachments, n = Array.isArray(t) ? t.filter((e) => !!e && typeof e == "object" && typeof e.url == "string" && typeof e.id == "string") : void 0, r;
	if (e.metadata) {
		let { replyTo: t, ...n } = e.metadata, i = { ...n }, a = Ot(t);
		a && (i.replyTo = a), r = Object.keys(i).length > 0 ? i : void 0;
	}
	return {
		id: e.id,
		clientId: e.clientId,
		...e.userId ? { userId: e.userId } : {},
		content: e.message,
		timestamp: e.timestamp,
		displayName: $(e.metadata?.displayName),
		avatarUrl: $(e.metadata?.avatarUrl),
		...n && n.length > 0 ? { attachments: n } : {},
		...r ? { metadata: r } : {},
		...e.editedAt ? { editedAt: e.editedAt } : {},
		...e.deletedAt ? { deletedAt: e.deletedAt } : {}
	};
}
function At(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = $(n.metadata?.displayName);
		n.userId && e && !n.deletedAt && t.set(n.userId, e);
	}
	return e.map((e) => {
		let n = kt(e);
		return n.displayName || !e.deletedAt ? n : {
			...n,
			displayName: e.userId && t.get(e.userId) || "a removed member"
		};
	});
}
var jt = (e) => $(e.detail);
function Mt(e) {
	return e === "away" ? { idle: !0 } : e === "busy" ? { busy: !0 } : {};
}
function Nt(e, t = {}) {
	let n = e.metadata ?? {}, r = $(n.userId), i = (t.detail ?? jt)(n, e.status);
	return {
		id: r || e.clientId,
		name: $(n.displayName) ?? e.clientId.slice(0, 12),
		avatarUrl: $(n.avatarUrl),
		online: e.status !== "offline",
		...Mt(e.status),
		...i ? { detail: i } : {},
		status: e.status,
		metadata: n
	};
}
var Pt = {
	busy: 3,
	online: 2,
	away: 1,
	offline: 0
};
function Ft(e, t = {}) {
	let n = /* @__PURE__ */ new Map(), r = t.keepOffline ? e : e.filter((e) => e.status !== "offline");
	for (let e of r) {
		let t = e.metadata ?? {}, r = $(t.userId) || e.clientId, i = Number.isFinite(e.lastHeartbeat) ? e.lastHeartbeat : 0, a = n.get(r);
		if (!a) {
			n.set(r, {
				id: r,
				name: $(t.displayName),
				avatarUrl: $(t.avatarUrl),
				fallbackName: e.clientId.slice(0, 12),
				status: e.status,
				metadata: { ...t },
				heartbeat: i
			});
			continue;
		}
		a.name ??= $(t.displayName), a.avatarUrl ??= $(t.avatarUrl), Pt[e.status] > Pt[a.status] && (a.status = e.status);
		let o = i >= a.heartbeat;
		for (let [e, n] of Object.entries(t)) n != null && n !== "" && (o || !(e in a.metadata)) && (a.metadata[e] = n);
		a.heartbeat = Math.max(a.heartbeat, i);
	}
	let i = t.detail ?? jt;
	return [...n.values()].map((e) => {
		let t = i(e.metadata, e.status);
		return {
			id: e.id,
			name: e.name ?? e.fallbackName,
			avatarUrl: e.avatarUrl,
			online: e.status !== "offline",
			...Mt(e.status),
			...t ? { detail: t } : {},
			status: e.status,
			metadata: e.metadata
		};
	});
}
var It = [
	15,
	25,
	35,
	45,
	55,
	65,
	75,
	85
], Lt = [
	20,
	35,
	50,
	65,
	80
];
function Rt(e, t) {
	let n = It[t % It.length] ?? 50, r = Lt[Math.floor(t / It.length) % Lt.length] ?? 50, i = e.position != null && typeof e.position == "object" ? e.position : null;
	return {
		id: e.id,
		emoji: e.emoji,
		x: i?.x ?? n,
		y: i?.y ?? r,
		timestamp: e.timestamp
	};
}
function zt(e) {
	return e.map(Rt);
}
function Bt(e, t) {
	return (e.reactionsFor ? e.reactionsFor(t) : e.reactions.filter((e) => e.targetId === t)).map((e) => ({
		emoji: e.emoji,
		userId: e.userId ?? e.clientId,
		displayName: e.displayName
	}));
}
function Vt(e) {
	try {
		let t = Date.now() - new Date(e).getTime(), n = Math.floor(t / 1e3);
		return n < 60 ? "just now" : n < 3600 ? `${Math.floor(n / 60)}m ago` : n < 86400 ? `${Math.floor(n / 3600)}h ago` : e.slice(0, 10);
	} catch {
		return "";
	}
}
var Ht = {
	"social.room.join": "joined",
	"social.room.leave": "left",
	"social.follow": "followed",
	"social.unfollow": "unfollowed",
	"social.like": "liked",
	"social.reaction": "reacted",
	"social.post.created": "posted",
	"social.comment.created": "commented",
	"pipeline.run.started": "triggered",
	"pipeline.run.completed": "completed",
	"pipeline.run.failed": "failed",
	"pipeline.approval.requested": "requested approval"
};
function Ut(e) {
	let t = e.detail;
	return typeof t.subject == "string" ? t.subject : typeof t.contentId == "string" ? t.contentId.slice(0, 12) : typeof t.roomId == "string" ? `room:${t.roomId.slice(0, 8)}` : typeof t.pipelineId == "string" ? `pipeline:${t.pipelineId}` : e.eventType;
}
function Wt(e, t) {
	return [
		e.eventType,
		e.timestamp,
		e.userId ?? e.displayName,
		t
	].join("|");
}
function Gt(e) {
	let t = e.detail?.text;
	return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
function Kt(e) {
	let t = Gt(e);
	return t ? {
		id: Wt(e, t),
		actor: e.displayName,
		action: "",
		subject: t,
		ticketId: typeof e.detail.ticketId == "string" ? e.detail.ticketId : void 0,
		timeLabel: Vt(e.timestamp),
		kind: typeof e.detail.kind == "string" ? e.detail.kind : e.eventType.split(".")[0]
	} : {
		id: Wt(e, Ut(e)),
		actor: e.displayName,
		action: Ht[e.eventType] ?? e.eventType.split(".").pop() ?? "did",
		subject: Ut(e),
		ticketId: typeof e.detail.ticketId == "string" ? e.detail.ticketId : void 0,
		timeLabel: Vt(e.timestamp),
		kind: e.eventType.split(".")[0]
	};
}
function qt(e) {
	let t = (e) => typeof e.detail?.seq == "number" ? e.detail.seq : 0;
	return e.map((e, t) => ({
		event: e,
		index: t,
		at: Date.parse(e.timestamp)
	})).sort((e, n) => (Number.isNaN(n.at) ? 0 : n.at) - (Number.isNaN(e.at) ? 0 : e.at) || t(n.event) - t(e.event) || e.index - n.index).map(({ event: e }) => e);
}
function Jt(e) {
	let t = /* @__PURE__ */ new Map();
	return e.map((e) => {
		let n = Kt(e), r = t.get(n.id) ?? 0;
		return t.set(n.id, r + 1), r === 0 ? n : {
			...n,
			id: `${n.id}#${r}`
		};
	});
}
function Yt(e) {
	return {
		id: e.id,
		filename: e.filename,
		progress: e.progress ?? 0,
		status: e.status,
		downloadUrl: e.downloadUrl,
		error: e.error,
		transferId: e.transferId,
		size: e.size
	};
}
function Xt(e) {
	return e.map(Yt);
}
function Zt(e, t, n) {
	return {
		id: e.clientId,
		displayName: e.displayName || e.clientId.slice(0, 12),
		isMuted: !e.audioOn,
		isLocal: t == null ? void 0 : e.clientId === t,
		...n ? { avatarUrl: n } : {},
		...e.role === "viewer" ? { access: "view-only" } : {}
	};
}
function Qt(e, t, n) {
	return e.map((e) => Zt(e, t, n?.[e.clientId]));
}
function $t(e) {
	return {
		id: e.id,
		title: e.title,
		body: e.body,
		timestamp: e.timestamp,
		read: e.read ?? !1,
		category: e.type,
		icon: typeof e.payload?.icon == "string" ? e.payload.icon : void 0
	};
}
function en(e) {
	return e.map($t);
}
function tn(e) {
	let t = [];
	for (let n of e) {
		let { x: e, y: r } = n.position;
		if (typeof e != "number" || typeof r != "number") continue;
		let i = n.metadata ?? {}, a = typeof i.displayName == "string" ? i.displayName : void 0;
		t.push({
			clientId: n.clientId,
			x: e,
			y: r,
			label: a ?? (typeof i.userInitials == "string" ? i.userInitials : void 0),
			color: typeof i.userColor == "string" ? i.userColor : void 0
		});
	}
	return t;
}
//#endregion
//#region src/integrations/realtime-modules/WrappedChatPanel.tsx
function nn({ chat: e, localMessages: t, presence: n, upload: r, reactions: i, pins: a, currentActor: o, currentUserId: s, displayName: c, avatarUrl: l, sendMetadata: u, publishTyping: d, attachmentSrc: f, onOpenAttachment: p, acceptFiles: m, maxFileSize: h, onFileError: g, disabled: _, typingUsers: v, tone: y, fill: b, flushComposer: x, contentAlign: S, showHeader: C, loadMoreHistory: w = !1, joinHistoryLimit: E = 20, historyPageSize: D = 50, onLoadMore: O, hasMore: k, loadingMore: A, composer: j, renderMessageReferences: M, renderSystemMessage: N, renderMessageBody: P, isAssistantMessage: F, assistantMark: I, transformMessages: L, dock: ee, emojis: R, onReply: z, reply: B, onCancelReply: te, readReceipts: ne, readReceiptsEnabled: V, unreadFrom: re, threaded: ie, postRhythm: ae, onJumpToMessage: oe, highlightedMessageId: se, documentEditors: ce, callParticipants: le, onJoinCall: ue, onOpenDocument: de, wrapWithNetworkShim: fe, editable: pe = !0, canEdit: H, canDelete: me, onForwardMessage: he, canRemoveMessage: ge, onRemoveMessage: _e, removeReasonRequired: ve, moderationLabel: ye, moderatorNames: be, moderationReason: xe }) {
	let Se = G(() => At(e.messages), [e.messages]), Ce = G(() => {
		if (!t?.length) return [];
		let e = new Set(Se.flatMap((e) => e.id ? [e.id] : [])), n = /* @__PURE__ */ new Set(), r = [];
		for (let i of t) if (i.body !== void 0) {
			if (i.id) {
				if (e.has(i.id) || n.has(i.id)) continue;
				n.add(i.id);
			}
			r.push({
				id: i.id ?? "",
				timestamp: i.timestamp,
				displayName: i.displayName ?? "You",
				content: i.content,
				body: i.body,
				metadata: {},
				...i.actions ? { actions: i.actions } : {},
				...i.note === void 0 ? {} : { note: i.note }
			});
		}
		return r;
	}, [Se, t]), X = G(() => {
		let e = Se;
		if (!t?.length) return e;
		let n = new Set(e.flatMap((e) => e.id ? [e.id] : [])), r = t.filter((e) => e.body === void 0 && (!e.id || !n.has(e.id)));
		return r.length === 0 ? e : [...e, ...r].map((e, t) => ({
			m: e,
			i: t
		})).sort((e, t) => Date.parse(e.m.timestamp) - Date.parse(t.m.timestamp) || e.i - t.i).map(({ m: e }) => e);
	}, [Se, t]), we = v ?? n?.roster.filter((e) => {
		if (e.metadata?.isTyping !== !0) return !1;
		let t = e.metadata?.userId;
		return s && typeof t == "string" ? t !== s : !o || e.clientId !== o;
	}).map((e) => e.metadata?.displayName ?? e.clientId.slice(0, 8)) ?? [], Te = e.sendMessage, Ee = U((e) => {
		let t = { ...u ?? {} };
		c && (t.displayName = c), l && (t.avatarUrl = l), Object.keys(t).length > 0 ? Te(e, t) : Te(e);
	}, [
		Te,
		u,
		c,
		l
	]), De = n?.updateMetadata, Oe = (d ?? !0) && !!De, ke = U((e) => De?.({ isTyping: e }), [De]), Ae = e.loadHistory, [je, Me] = q(E), [Ne, Pe] = q(!1), Z = e.messages.length, Ie = K(Z);
	W(() => {
		Z !== Ie.current && (Ie.current = Z, Pe(!1));
	}, [Z]);
	let Le = K(je);
	Le.current = je;
	let Q = U(() => {
		let e = Le.current + D;
		Le.current = e, Me(e), Pe(!0), Ae(e);
	}, [Ae, D]), Re = O ? {
		onLoadMore: O,
		hasMore: k,
		loadingMore: A
	} : w ? {
		onLoadMore: Q,
		hasMore: k ?? Z >= je,
		loadingMore: A ?? Ne
	} : {}, ze = G(() => i ? (e) => Bt(i, e) : void 0, [i]), Be = G(() => {
		if (!i || !s) return;
		let { toggle: e, react: t, unreact: n } = i;
		return e ? (t, n) => e(n, {
			targetId: t,
			userId: s
		}) : (e, r) => {
			Bt(i, e).some((e) => e.emoji === r && e.userId === s) && n ? n(r, { targetId: e }) : t(r, { targetId: e });
		};
	}, [i, s]), Ve = U((e) => {
		if (!a) return;
		let t = e.id ?? "";
		t && (a.pinnedIds.has(t) ? a.unpin(t) : a.pin({
			messageId: t,
			text: e.content,
			author: e.displayName ?? "Unknown"
		}));
	}, [a]), He = e.editMessage, Ue = e.deleteMessage, We = U((e, t) => {
		let n = t.trim();
		if (!e.id || !n) return;
		let r = `<p>${n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>")}</p>`;
		He?.(e.id, n, { html: r });
	}, [He]), Ge = U((e) => {
		e.id && Ue?.(e.id);
	}, [Ue]), Ke = /* @__PURE__ */ Y(T, {
		messages: L ? L(X) : X,
		...Ce.length ? { localMessages: Ce } : {},
		...ee === void 0 ? {} : { dock: ee },
		onSend: Ee,
		disabled: _,
		typingUsers: we,
		tone: y,
		fill: b,
		flushComposer: x,
		contentAlign: S,
		showHeader: C,
		composer: j,
		emojis: R,
		...Re,
		...Oe ? { onTyping: ke } : {},
		...r ? {
			onSendFiles: (e) => {
				for (let t of e) r.upload(t);
			},
			transfers: r.transfers,
			onCancelTransfer: r.cancelTransfer
		} : {},
		currentActor: o,
		currentUserId: s,
		reactionsFor: ze,
		onToggleReaction: Be,
		...a ? {
			pinnedMessageIds: a.pinnedIds,
			onTogglePin: Ve
		} : {},
		...pe && He ? {
			onEditMessage: We,
			...H ? { canEditMessage: H } : {}
		} : {},
		...pe && Ue ? {
			onDeleteMessage: Ge,
			...me ? { canDeleteMessage: me } : {}
		} : {},
		onForwardMessage: he,
		canRemoveMessage: ge,
		onRemoveMessage: _e,
		removeReasonRequired: ve,
		moderationLabel: ye,
		moderatorNames: be,
		moderationReason: xe,
		onReply: z,
		reply: B,
		onCancelReply: te,
		readReceipts: ne,
		readReceiptsEnabled: V,
		unreadFrom: re,
		threaded: ie,
		...ae ? { postRhythm: ae } : {},
		onJumpToMessage: oe,
		highlightedMessageId: se,
		documentEditors: ce,
		callParticipants: le,
		onJoinCall: ue,
		onOpenDocument: de,
		renderMessageReferences: M,
		renderSystemMessage: N,
		renderMessageBody: P,
		isAssistantMessage: F,
		assistantMark: I,
		attachmentSrc: f,
		onOpenAttachment: p,
		acceptFiles: m,
		maxFileSize: h,
		onFileError: g
	});
	return /* @__PURE__ */ Y(J, { children: Fe(Ke, fe) });
}
//#endregion
//#region src/integrations/realtime-modules/WrappedPresencePanel.tsx
var rn = {
	typing: 4,
	online: 3,
	away: 2,
	busy: 1,
	offline: 0
};
function an(e) {
	return rn[e] ?? 2.5;
}
function on(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = typeof t.metadata?.userId == "string" ? t.metadata.userId : void 0, r = e ? `u:${e}` : `c:${t.clientId}`, i = n.get(r);
		i ? i.push(t) : n.set(r, [t]);
	}
	let r = [];
	for (let e of n.values()) {
		let n = [...e].sort((e, t) => e.lastHeartbeat - t.lastHeartbeat), i = {};
		for (let e of n) for (let [t, n] of Object.entries(e.metadata ?? {})) n != null && n !== "" && (i[t] = n);
		i.isTyping = e.some((e) => e.metadata?.isTyping === !0);
		let a = e.find((e) => e.clientId === t) ?? e.reduce((e, t) => {
			let n = an(t.status) - an(e.status);
			return n === 0 ? t.lastHeartbeat > e.lastHeartbeat ? t : e : n > 0 ? t : e;
		});
		r.push({
			clientId: a.clientId,
			status: a.status,
			metadata: i
		});
	}
	return r;
}
function sn({ presence: e, currentClientId: t, perConnection: n = !1, wrapWithNetworkShim: r }) {
	let i = G(() => n ? e.roster.map((e) => ({
		clientId: e.clientId,
		status: e.status,
		metadata: e.metadata
	})) : on(e.roster, t), [
		e.roster,
		t,
		n
	]);
	return /* @__PURE__ */ Y(J, { children: Fe(/* @__PURE__ */ Y(te, {
		users: i,
		currentClientId: t
	}), r) });
}
//#endregion
//#region src/integrations/realtime-modules/WrappedActivityPanel.tsx
var cn = 50;
function ln({ activity: e, mode: t = "ticker", lines: n = 50, visibleCount: r, rotateMs: i, staggerMs: a, kindColors: o, className: s, "data-testid": c }) {
	let l = t === "history", u = Math.max(0, Math.floor(n)), d = G(() => Jt(l ? qt(e.events).slice(0, u) : e.events), [
		e.events,
		l,
		u
	]);
	return /* @__PURE__ */ Y(I, {
		items: d,
		visibleCount: l ? Math.max(1, d.length) : r,
		rotateMs: l ? 0 : i,
		staggerMs: l ? 0 : a,
		kindColors: o,
		className: s,
		"data-activity-mode": t,
		...c ? { "data-testid": c } : {}
	});
}
//#endregion
//#region src/components/collaboration/CursorOverlay.tsx
function un({ cursors: t, coordinates: n = "pixels", onMove: r, children: i, className: a }) {
	let o = n === "fraction";
	function s(e) {
		if (!r) return;
		let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - t.left, i = e.clientY - t.top;
		if (!o) return r(n, i);
		if (t.width <= 0 || t.height <= 0) return;
		let a = (e) => Math.min(1, Math.max(0, e));
		r(a(n / t.width), a(i / t.height));
	}
	return /* @__PURE__ */ X("div", {
		"data-testid": "cursor-overlay",
		className: e("relative", a),
		onPointerMove: r ? s : void 0,
		children: [i, /* @__PURE__ */ Y("div", {
			className: "pointer-events-none absolute inset-0 overflow-hidden",
			"aria-hidden": "true",
			"data-testid": "cursor-overlay-layer",
			children: t.map((e) => {
				if (!Number.isFinite(e.x) || !Number.isFinite(e.y)) return null;
				let t = e.label ?? e.clientId, n = e.color ?? E(t);
				return /* @__PURE__ */ X("div", {
					"data-testid": "cursor-overlay-pointer",
					"data-client-id": e.clientId,
					className: "absolute select-none",
					style: {
						left: o ? `${e.x * 100}%` : e.x,
						top: o ? `${e.y * 100}%` : e.y
					},
					children: [/* @__PURE__ */ Y("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 16 16",
						fill: n,
						className: "drop-shadow",
						children: /* @__PURE__ */ Y("path", {
							d: "M1 1l5.5 14 2-5.5L14 7.5z",
							stroke: "white",
							strokeWidth: "1",
							strokeLinejoin: "round"
						})
					}), /* @__PURE__ */ Y("span", {
						"data-testid": "cursor-overlay-label",
						title: t,
						className: "ml-3 -mt-1 inline-block max-w-[10rem] truncate rounded px-1.5 py-0.5 text-[10px] font-medium text-white shadow",
						style: { background: n },
						children: e.label ? e.label : w(e.clientId)
					})]
				}, e.clientId);
			})
		})]
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedCursorOverlay.tsx
function dn({ cursor: e, coordinates: t = "fraction", publish: n = !0, selfClientId: r, children: i, className: a }) {
	let o = G(() => tn(e.cursors).filter((e) => e.clientId !== r), [e.cursors, r]), s = e.move;
	return /* @__PURE__ */ Y(un, {
		cursors: o,
		coordinates: t,
		onMove: n ? (e, t) => s({
			x: e,
			y: t
		}) : void 0,
		className: a,
		children: i
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedReactionsOverlay.tsx
function fn({ reactions: e, ttlMs: t = 2500 }) {
	let [n, r] = q([]), i = e.reactions, a = K(/* @__PURE__ */ new Map());
	return W(() => {
		if (i.length === 0) return;
		let e = i[i.length - 1], n = Rt(e, i.length - 1), o = a.current;
		o.has(n.id) || (r((e) => e.some((e) => e.id === n.id) ? e : [...e, n]), o.set(n.id, setTimeout(() => {
			o.delete(n.id), r((e) => e.filter((e) => e.id !== n.id));
		}, t)));
	}, [i, t]), W(() => {
		let e = a.current;
		return () => {
			e.forEach((e) => clearTimeout(e)), e.clear();
		};
	}, []), /* @__PURE__ */ Y(ee, { reactions: n });
}
//#endregion
//#region src/integrations/realtime-modules/WrappedFileUploadDrop.tsx
function pn({ fileUpload: e, accept: t, maxSize: n, multiple: r, disabled: i, label: a, className: o, uploadMetadata: s, onError: c }) {
	let l = Xt(e.uploads);
	function u(t) {
		for (let n of t) e.upload(n, s ? { metadata: s } : void 0).catch((e) => {
			let t = e instanceof Error ? e.message : "Upload failed";
			c?.(t);
		});
	}
	return /* @__PURE__ */ X("div", { children: [/* @__PURE__ */ Y(P, {
		accept: t,
		maxSize: n,
		multiple: r,
		disabled: i,
		label: a,
		className: o,
		onFiles: u,
		onError: c
	}), l.length > 0 && /* @__PURE__ */ Y(mn, {
		summaries: l,
		onDismiss: () => e.removeCompleted()
	})] });
}
function mn({ summaries: e, onDismiss: t }) {
	return /* @__PURE__ */ Y("ul", {
		className: "mt-2 p-0 list-none text-[13px]",
		children: e.map((e) => /* @__PURE__ */ X("li", {
			className: "flex items-center gap-2 py-1 border-b border-border",
			children: [
				/* @__PURE__ */ Y("span", {
					className: "flex-1 overflow-hidden text-ellipsis whitespace-nowrap",
					children: e.filename
				}),
				/* @__PURE__ */ Y("span", {
					className: `text-xs font-semibold ${hn(e.status)}`,
					children: e.status === "uploading" ? `${e.progress}%` : e.status
				}),
				(e.status === "completed" || e.status === "clean") && e.downloadUrl && /* @__PURE__ */ Y("a", {
					href: a(e.downloadUrl) ?? void 0,
					target: "_blank",
					rel: "noreferrer",
					className: "text-xs text-info",
					children: "Download"
				}),
				(e.status === "failed" || e.status === "infected") && /* @__PURE__ */ Y("button", {
					"data-ui-part": "",
					type: "button",
					onClick: t,
					className: "text-xs text-danger bg-transparent border-0 cursor-pointer p-0",
					children: "Dismiss"
				})
			]
		}, e.id))
	});
}
function hn(e) {
	switch (e) {
		case "completed":
		case "clean": return "text-state-completed";
		case "failed":
		case "infected": return "text-state-failed";
		case "scanning": return "text-state-awaiting";
		case "uploading": return "text-state-running";
		default: return "text-text-tertiary";
	}
}
//#endregion
//#region src/integrations/realtime-modules/WrappedHangoutLayout.tsx
function gn({ hangout: e, localClientId: t, videoElements: n, mode: r, spotlightContent: i, activeSpeakerId: a, speakerHysteresisMs: o, onParticipantClick: s, className: c }) {
	let l = Qt(e.participants, t), u = t == null ? null : l.find((e) => e.id === t) ?? null, d = t == null ? l : l.filter((e) => e.id !== t);
	function f(e) {
		return n ? e.map((e) => ({
			...e,
			videoElement: n[e.id] ?? e.videoElement
		})) : e;
	}
	return /* @__PURE__ */ Y(V, {
		participants: f(d),
		localParticipant: u ? f([u])[0] : null,
		mode: r,
		spotlightContent: i,
		activeSpeakerId: a,
		speakerHysteresisMs: o,
		onParticipantClick: s,
		className: c
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedNotificationCenter.tsx
function _n({ notifications: e, onItemClick: t, ...n }) {
	let r = en(e.notifications);
	return /* @__PURE__ */ Y(j, {
		items: r,
		onItemClick: (n) => {
			t ? t(n, e.notifications.find((e) => e.id === n.id)) : e.markAsRead(n.id);
		},
		onMarkAllRead: e.markAllRead,
		onClearAll: e.clearAll,
		...n
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedNotificationBell.tsx
function vn({ notifications: e, onItemClick: t, unreadCount: n, ...r }) {
	let i = en(e.notifications);
	return /* @__PURE__ */ Y(A, {
		items: i,
		unreadCount: n ?? e.unreadCount,
		onItemClick: (n) => {
			t ? t(n, e.notifications.find((e) => e.id === n.id)) : e.markAsRead(n.id);
		},
		onMarkAllRead: e.markAllRead,
		onClearAll: e.clearAll,
		...r
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedConnectionPill.tsx
function yn({ socket: e, ...t }) {
	return /* @__PURE__ */ Y(D, {
		state: e.connectionState,
		...t
	});
}
//#endregion
//#region src/integrations/realtime-modules/CapabilityBoundary.tsx
function bn({ capability: e, loading: t, fallback: n, children: r }) {
	return e.isLoading ? /* @__PURE__ */ Y(J, { children: t ?? null }) : e.enabled ? /* @__PURE__ */ Y(J, { children: r }) : /* @__PURE__ */ Y(J, { children: n ?? null });
}
//#endregion
//#region src/integrations/realtime-modules/WrappedMediaEffectsTray.tsx
function xn({ controller: e, ...t }) {
	return /* @__PURE__ */ Y(me, {
		filters: e.filters.map(({ id: e, label: t, cssFilter: n }) => ({
			id: e,
			label: t,
			...n ? { cssFilter: n } : {}
		})),
		activeFilterId: e.filterId,
		onSelectFilter: (t) => e.setFilter(t),
		backgrounds: e.backgrounds.map(({ id: e, label: t, url: n }) => ({
			id: e,
			label: t,
			url: n
		})),
		backgroundMode: e.backgroundMode,
		activeBackgroundUrl: e.backgroundImageUrl,
		onSelectBackground: (t, n) => {
			e.setBackgroundImageUrl(n), e.setBackgroundMode(t);
		},
		faceSprites: e.faceSprites.map(({ id: e, label: t, icon: n }) => ({
			id: e,
			label: t,
			...n ? { icon: n } : {}
		})),
		activeFaceSpriteId: e.faceSpriteId,
		onSelectFaceSprite: (t) => e.setFaceSpriteId(t),
		...t
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedMediaEffectsPreviewPanel.tsx
function Sn({ open: e, controller: t, onClose: n, onApplied: r, ...i }) {
	let a = K(t);
	a.current = t;
	let o = K(!1);
	W(() => {
		if (e) return a.current.beginPreview(), o.current = !0, () => {
			o.current && (o.current = !1, a.current.cancelPreview());
		};
	}, [e]);
	let s = G(() => {
		let e = t.previewTrack;
		if (!e || typeof MediaStream > "u") return null;
		try {
			return new MediaStream([e]);
		} catch {
			return null;
		}
	}, [t.previewTrack]);
	if (!e) return null;
	let c = t.draft, l = c ?? {
		filterId: t.filterId,
		backgroundMode: t.backgroundMode,
		backgroundImageUrl: t.backgroundImageUrl,
		faceSpriteId: t.faceSpriteId
	}, u = () => {
		o.current = !1;
	};
	return /* @__PURE__ */ Y(ie, {
		...i,
		previewActive: c !== null,
		previewStream: s,
		isDirty: t.isDirty,
		onApply: () => {
			t.applyPreview(), u(), r?.(), n();
		},
		onCancel: () => {
			t.cancelPreview(), u(), n();
		},
		filters: t.filters.map(({ id: e, label: t, cssFilter: n }) => ({
			id: e,
			label: t,
			...n ? { cssFilter: n } : {}
		})),
		activeFilterId: l.filterId,
		onSelectFilter: (e) => t.setFilter(e),
		backgrounds: t.backgrounds.map(({ id: e, label: t, url: n }) => ({
			id: e,
			label: t,
			url: n
		})),
		backgroundMode: l.backgroundMode,
		activeBackgroundUrl: l.backgroundImageUrl,
		onSelectBackground: (e, n) => {
			t.setBackgroundImageUrl(n), t.setBackgroundMode(e);
		},
		faceSprites: t.faceSprites.map(({ id: e, label: t, icon: n }) => ({
			id: e,
			label: t,
			...n ? { icon: n } : {}
		})),
		activeFaceSpriteId: l.faceSpriteId,
		onSelectFaceSprite: (e) => t.setFaceSpriteId(e)
	});
}
function Cn(e) {
	let t = e.draft;
	if (!t) return 0;
	let n = 0;
	return t.filterId !== e.filterId && n++, (t.backgroundMode !== e.backgroundMode || t.backgroundMode === "image" && t.backgroundImageUrl !== e.backgroundImageUrl) && n++, t.faceSpriteId !== e.faceSpriteId && n++, n;
}
//#endregion
//#region src/integrations/realtime-modules/WrappedCanvasDocument.tsx
function wn({ canvas: e, schema: t, legacyModel: n, beforeConvert: r, ...i }) {
	let [a, o] = q([]), s = U(async () => {
		if (!t) return "The editor is still loading — try again in a moment.";
		try {
			await r?.();
		} catch (e) {
			return e instanceof Error ? e.message : "Conversion was refused.";
		}
		let i = e.materialize(t, n ?? {
			frontMatter: {},
			content: []
		});
		return o(i.unsupported ?? []), i.ok ? null : i.reason ?? "Conversion was refused.";
	}, [
		e,
		t,
		n,
		r
	]);
	return /* @__PURE__ */ Y(ge, {
		...i,
		isCanvas: e.isCanvas,
		body: e.body,
		onConvert: s,
		unsupported: a
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedAudioVideoSettingsForm.tsx
function Tn({ devices: e, settings: t, cameraOn: n, ...r }) {
	return /* @__PURE__ */ Y(ae, {
		...r,
		value: t.settings,
		onChange: (e) => t.update(e),
		devices: {
			microphones: e.microphones,
			speakers: e.speakers,
			cameras: e.cameras
		},
		permission: e.permission,
		micLevel: t.micLevel,
		previewStream: t.previewStream,
		cameraOn: n,
		speakerSelectionSupported: e.speakerSelectionSupported,
		onTestMic: () => t.testMic(),
		onTestSound: () => t.testSound(),
		testMicState: t.testMicState
	});
}
//#endregion
//#region src/integrations/realtime/meeting.tsx
function En(e) {
	return new Map(e.map((e, t) => [e.userId, t + 1]));
}
function Dn(e, t) {
	let n = En(t.hands);
	return e.map((e) => ({
		...e,
		handRaised: n.get(e.id)
	}));
}
function On(e, t) {
	let n = En(e.hands);
	return {
		participants: t.map((e) => ({
			...e,
			handRaised: n.get(e.id)
		})),
		raisedHandsFirst: !0,
		onLowerHand: e.isOrganizer ? (t) => e.lowerHand(t) : void 0,
		onLowerAllHands: e.isOrganizer ? () => e.lowerAllHands() : void 0
	};
}
function kn(e, t, n = []) {
	let r = new Map(t.map((e) => [e.userId, e])), i = En(n), a = (e) => {
		let t = r.get(e);
		return {
			id: e,
			name: t?.displayName ?? e,
			avatarUrl: t?.avatarUrl,
			handRaised: i.get(e)
		};
	}, o = /* @__PURE__ */ new Set();
	return {
		rooms: e.rooms.map((e) => (e.members.forEach((e) => o.add(e)), {
			id: e.id,
			name: e.name,
			state: e.state,
			members: e.members.map(a)
		})),
		unassigned: t.filter((e) => !o.has(e.userId)).map((e) => a(e.userId))
	};
}
function An(e) {
	return Array.from({ length: e }, (e, t) => ({ name: `Room ${t + 1}` }));
}
function jn({ meeting: e, people: t, roomNames: n, renderError: r, ...i }) {
	let { rooms: a, unassigned: o } = kn(e.breakout, t, e.hands), s = e.breakout;
	return /* @__PURE__ */ Y(pe, {
		...i,
		rooms: a,
		phase: s.phase,
		mode: s.mode,
		myRoomId: e.myRoom?.id ?? null,
		isOrganizer: e.isOrganizer,
		unassigned: o,
		endsAt: s.endsAt,
		clockOffsetMs: e.clockOffsetMs,
		closing: s.closing === !0,
		allowReturnToMain: s.settings.allowReturnToMain,
		onJoin: e.joinRoom,
		onReturnToMain: e.returnToMain,
		onCreateRooms: (t, r) => {
			let i = n?.(t) ?? An(t).map((e) => e.name);
			e.configureBreakouts(i.map((e) => ({ name: e })), { mode: r });
		},
		onAutoAssign: () => {
			let n = e.state.you?.userId ?? null;
			e.autoAssign(t.map((e) => e.userId).filter((e) => e !== n));
		},
		onAssign: (t, n) => e.assign({ [t]: n }),
		onOpenRooms: e.openRooms,
		onCloseRooms: e.closeRooms,
		onSetTimer: e.setTimer,
		onBroadcast: e.broadcast,
		onEnd: e.endBreakouts,
		onDeleteRooms: () => e.configureBreakouts([]),
		onAddRoom: e.addRoom ? () => e.addRoom?.() : void 0,
		onRenameRoom: e.renameRoom,
		notice: e.error ? r?.(e.error) ?? /* @__PURE__ */ Y(u, {
			variant: "error",
			className: "mx-3 mt-2",
			"data-testid": "breakout-error",
			children: e.error.message
		}) : null
	});
}
function Mn({ meeting: e, className: t }) {
	if (!e.myRoom) return null;
	let n = e.breakout;
	return /* @__PURE__ */ Y(le, {
		roomName: e.myRoom.name,
		endsAt: n.endsAt,
		clockOffsetMs: e.clockOffsetMs,
		closing: n.closing === !0,
		announcement: e.state.announcement,
		onDismissAnnouncement: e.dismissAnnouncement,
		onReturnToMain: n.settings.allowReturnToMain || e.isOrganizer ? e.returnToMain : void 0,
		className: t
	});
}
function Nn(e, t) {
	let n = e.myHandPosition !== null, r = t.onReact, { people: i, chat: a } = t;
	return {
		...a ? { chat: {
			id: "chat",
			label: "Chat",
			icon: /* @__PURE__ */ Y(c, {}),
			active: a.open,
			onClick: a.onToggle,
			badge: a.unread || void 0
		} } : {},
		...i ? { people: {
			id: "people",
			label: "People",
			icon: /* @__PURE__ */ Y(l, {}),
			count: i.count,
			active: i.open,
			onClick: i.onToggle,
			badge: e.isOrganizer && e.hands.length > 0 ? e.hands.length : void 0
		} } : {},
		...r ? { react: {
			id: "react",
			label: "React",
			icon: /* @__PURE__ */ Y(oe, {}),
			popoverLabel: "Send a reaction",
			popover: (e) => /* @__PURE__ */ Y(re, {
				tone: "surface",
				emojis: t.reactions,
				onReact: (t) => {
					r(t), e();
				}
			})
		} } : {},
		raise: {
			id: "raise",
			label: n ? "Lower" : "Raise",
			title: n ? `Lower your hand (${e.myHandPosition} in line)` : "Raise your hand",
			icon: /* @__PURE__ */ Y(ue, {}),
			...e.myHandPosition === null ? {} : { count: e.myHandPosition },
			pressed: n,
			onClick: e.toggleHand,
			disabled: !e.ready
		},
		rooms: {
			id: "rooms",
			label: "Rooms",
			icon: /* @__PURE__ */ Y(de, {}),
			active: t.roomsOpen,
			onClick: t.onToggleRooms,
			disabled: !e.ready,
			badge: e.breakout.phase === "open" && !e.myRoom && e.breakout.mode === "self-select" ? e.breakout.rooms.filter((e) => e.state === "open").length : void 0
		}
	};
}
function Pn(e) {
	return e.myRoom ? `${e.myRoom.name} chat` : "Meeting chat";
}
function Fn({ roomName: e }) {
	return /* @__PURE__ */ X("div", {
		className: "flex items-center gap-2 border-t border-border px-3 py-1.5",
		role: "status",
		"aria-live": "polite",
		"data-testid": "meeting-chat-context",
		children: [
			/* @__PURE__ */ Y(de, {
				size: 14,
				"aria-hidden": !0,
				className: "shrink-0 text-text-secondary"
			}),
			/* @__PURE__ */ X(i, {
				size: "xs",
				weight: "semibold",
				className: "shrink-0 whitespace-nowrap",
				children: [e, " chat"]
			}),
			/* @__PURE__ */ X(i, {
				size: "xs",
				tone: "tertiary",
				className: "min-w-0",
				children: [
					"Only people in ",
					e,
					" see these messages."
				]
			})
		]
	});
}
function In({ value: e, onChange: t }) {
	return /* @__PURE__ */ X("div", {
		className: "flex items-center gap-2 border-t border-border px-3 py-1.5",
		"data-testid": "meeting-chat-target",
		children: [
			/* @__PURE__ */ Y(i, {
				size: "xs",
				tone: "secondary",
				children: "To"
			}),
			/* @__PURE__ */ Y(v, {
				size: "sm",
				"aria-label": "Send to",
				value: e,
				onChange: (e) => t(e === "rooms" ? "rooms" : "chat"),
				options: [{
					value: "chat",
					label: "This chat"
				}, {
					value: "rooms",
					label: "All rooms"
				}]
			}),
			e === "rooms" && /* @__PURE__ */ Y(i, {
				size: "xs",
				tone: "tertiary",
				children: "Every room sees this as an announcement."
			})
		]
	});
}
var Ln = "meeting-announcement:";
function Rn(e, t) {
	let [n, r] = q("chat"), [a, o] = q([]), s = e.breakout.announcement, c = e.breakout.announcements, l = (e) => `${e.at}|${e.fromUserId}`, u = [s ? l(s) : "", ...(c ?? []).map(l)].join(",");
	W(() => {
		let e = [...c ?? [], ...s ? [s] : []];
		e.length !== 0 && o((t) => {
			let n = new Set(t.map(l)), r = e.filter((e) => !n.has(l(e)) && n.add(l(e)));
			return r.length === 0 ? t : [...t, ...r].sort((e, t) => Date.parse(e.at) - Date.parse(t.at)).slice(-50);
		});
	}, [u]);
	let d = e.ready && e.isOrganizer && e.breakout.phase === "open", f = d ? n : "chat", p = t.announcementNote ?? "Announcement to every room", m = G(() => a.map((e) => ({
		id: `${Ln}${e.at}:${e.fromUserId}`,
		clientId: "meeting",
		userId: e.fromUserId,
		displayName: e.fromDisplayName,
		content: e.message,
		timestamp: e.at
	})), [a]), h = t.renderMessageReferences, g = G(() => a.map((e) => ({
		id: `${Ln}${e.at}:${e.fromUserId}`,
		timestamp: e.at,
		displayName: e.fromDisplayName,
		content: e.message,
		metadata: {
			kind: "meeting-announcement",
			fromUserId: e.fromUserId
		},
		note: p
	})), [a, p]), { send: _ } = t;
	return {
		target: f,
		setTarget: r,
		localMessages: g,
		withAnnouncements: (e) => m.length === 0 ? [...e] : [...e, ...m].sort((e, t) => Date.parse(e.timestamp) - Date.parse(t.timestamp)),
		renderMessageReferences: (e) => e.id?.startsWith(Ln) ? /* @__PURE__ */ Y(i, {
			as: "p",
			size: "xs",
			tone: "secondary",
			"data-testid": "meeting-chat-announcement-note",
			children: p
		}) : h?.(e) ?? null,
		title: Pn(e),
		dock: e.myRoom || d ? /* @__PURE__ */ X(J, { children: [e.myRoom && /* @__PURE__ */ Y(Fn, { roomName: e.myRoom.name }), d && /* @__PURE__ */ Y(In, {
			value: f,
			onChange: r
		})] }) : null,
		onSend: (t) => {
			let n = t.trim();
			if (n) {
				if (f === "rooms") {
					e.broadcast(n.slice(0, 500)), r("chat");
					return;
				}
				_(t);
			}
		}
	};
}
//#endregion
export { ft as $, Kt as A, en as B, pn as C, je as Ct, ln as D, cn as E, Xt as F, qt as G, Ft as H, Zt as I, Tt as J, Dt as K, Qt as L, kt as M, At as N, sn as O, Yt as P, pt as Q, Bt as R, gn as S, Me as St, dn as T, Te as Tt, Rt as U, Nt as V, zt as W, gt as X, St as Y, ht as Z, xn as _, He as _t, kn as a, nt as at, vn as b, Z as bt, En as c, Ze as ct, Rn as d, Ge as dt, dt as et, Dn as f, Ke as ft, Cn as g, Be as gt, Sn as h, Re as ht, jn as i, ot as it, Jt as j, nn as k, On as l, We as lt, wn as m, Ue as mt, In as n, ut as nt, An as o, st as ot, Tn as p, Q as pt, Et as q, Mn as r, lt as rt, Pn as s, et as st, Fn as t, ct as tt, Nn as u, Je as ut, bn as v, Ie as vt, fn as w, ke as wt, _n as x, Pe as xt, yn as y, Fe as yt, $t as z };
