import { n as e } from "../Button-CNs6s-fA.js";
import { n as t, t as n } from "../Stack-BH1bSV8v.js";
import { n as r } from "../Text-CNzUNZwm.js";
import { t as i } from "../Card-BIPp59Bx.js";
import { i as a, n as o, t as s } from "../WorkflowStepper-C8RXvRRd.js";
import { t as c } from "../KeyValue-DwmP3Ejt.js";
import { t as l } from "../EmptyState-_WDGFWXI.js";
import { t as u } from "../LoadingState-C5N6X2jX.js";
import { t as d } from "../StatusPill-BP2K7-iT.js";
import { t as f } from "../InlineAlert-Z0N2uzRm.js";
import { t as p } from "../CardHeader-D0uTaChf.js";
import { n as m, t as h } from "../WorkInspector-B7cERWZ7.js";
import { i as g, n as _, r as v, t as y } from "../useDocumentImageUpload-s1HU9CIp.js";
import { t as b } from "../sheet-CYPmrvv-.js";
import { $ as x, A as S, B as C, C as w, Ct as T, D as E, E as D, F as O, G as k, H as A, I as j, J as M, K as N, L as P, M as F, N as I, O as L, P as R, Q as z, R as ee, S as te, St as ne, T as re, Tt as ie, U as ae, V as oe, W as se, X as ce, Z as B, _ as le, _t as ue, a as de, at as fe, b as V, bt as pe, c as me, ct as he, d as ge, dt as _e, et as ve, f as ye, ft as be, g as xe, gt as Se, h as Ce, ht as we, i as Te, it as Ee, j as De, k as Oe, l as ke, lt as Ae, m as je, mt as Me, n as Ne, nt as Pe, o as Fe, ot as Ie, p as Le, pt as Re, q as ze, r as Be, rt as Ve, s as He, st as Ue, t as We, tt as Ge, u as Ke, ut as qe, v as Je, vt as Ye, w as Xe, wt as Ze, x as Qe, xt as $e, y as et, yt as tt, z as nt } from "../meeting-Ln0Z4y40.js";
import { useCallback as H, useMemo as U, useState as W } from "react";
import { jsx as G, jsxs as K } from "react/jsx-runtime";
import * as rt from "@connorhoehn/realtime-modules/client/hangout-rooms";
import * as q from "@connorhoehn/realtime-modules/client/video";
import * as it from "@connorhoehn/realtime-modules/client";
import { useCanvasDocument as at, useGateway as ot, useYjsDoc as st } from "@connorhoehn/realtime-modules/client";
import * as ct from "@connorhoehn/realtime-modules/call";
import { evaluate as lt, viewRows as ut } from "@connorhoehn/realtime-modules/sheet";
import { useSharedSheet as dt } from "@connorhoehn/realtime-modules/sheet/client";
//#region src/integrations/realtime-modules/WrappedWorkGraph.tsx
var ft = {
	"snapshot-unavailable": "The work graph could not be loaded.",
	"invalid-snapshot": "The work graph came back in a shape this page cannot read.",
	"invalid-query": "This view asked for work it is not allowed to see.",
	"stream-unavailable": "Live updates are unavailable; the graph may be out of date."
};
function J(e) {
	let t = Object.values(e.graph?.nodes ?? {}).map((e) => ({ ...e })), n = new Set(t.map((e) => e.id)), r = Object.values(e.graph?.edges ?? {}).filter((e) => n.has(e.fromId) && n.has(e.toId)).map((e) => ({ ...e })), i = Object.values(e.graph?.sources ?? {}).map((e) => ({ ...e })), a = e.status;
	return {
		nodes: t,
		edges: r,
		sources: i,
		state: a === "error" || e.error === "snapshot-unavailable" || e.error === "invalid-snapshot" || e.error === "invalid-query" ? "error" : a === "idle" || a === "loading" || a === "invalidated" || a === "refetch-required" ? "loading" : a === "partial" || e.error === "stream-unavailable" ? "partial" : t.length === 0 ? "empty" : "ready",
		...e.error ? { errorMessage: ft[e.error] } : {}
	};
}
function pt({ workGraph: n, canvas: r, selection: i, onSelectionChange: a, onOpen: o, onReference: s, onRequestCollaboration: c, heading: d = "Work", statusLabelOf: p, className: g, "data-testid": _ = "wrapped-work-graph" }) {
	let v = U(() => J(n), [n]), [y, b] = W(null), [x, S] = W({
		x: 0,
		y: 0,
		zoom: 1
	}), C = i === void 0 ? y : i, w = (e) => {
		i === void 0 && b(e), a?.(e);
	}, T = () => n.retry();
	if (r) return /* @__PURE__ */ G("div", {
		"data-wrapped-work-graph": "canvas",
		"data-state": v.state,
		"data-testid": _,
		className: g,
		children: /* @__PURE__ */ G(r, {
			nodes: v.nodes,
			edges: v.edges,
			sources: v.sources,
			state: v.state,
			errorMessage: v.errorMessage,
			selection: C,
			viewport: x,
			day: n.graph?.scope?.day,
			timezone: n.graph?.scope?.timezone,
			onSelectionChange: w,
			onViewportChange: S,
			onRetry: T,
			onOpen: o,
			onReference: s,
			onRequestCollaboration: c
		})
	});
	let E;
	if (v.state === "loading") E = /* @__PURE__ */ G(u, {
		label: "Loading work…",
		testId: `${_}-loading`
	});
	else if (v.state === "error") E = /* @__PURE__ */ G(f, {
		tone: "error",
		"data-testid": `${_}-error`,
		children: /* @__PURE__ */ K(t, {
			gap: "sm",
			align: "start",
			children: [/* @__PURE__ */ G("span", { children: v.errorMessage ?? "The work graph is unavailable." }), /* @__PURE__ */ G(e, {
				variant: "secondary",
				size: "sm",
				onClick: T,
				children: "Retry"
			})]
		})
	});
	else if (v.state === "empty") E = /* @__PURE__ */ G(l, {
		title: "No work yet",
		description: "Work you can see appears here as it starts."
	});
	else {
		let e = v.sources.filter((e) => e.health !== "available");
		E = /* @__PURE__ */ K(t, {
			gap: "lg",
			children: [
				v.state === "partial" && /* @__PURE__ */ G(f, {
					tone: "warning",
					"data-testid": `${_}-partial`,
					children: v.errorMessage ?? (e.length ? e.map((e) => e.message || `${e.source} is ${e.health}.`).join(" ") : "Some work sources are unavailable or delayed.")
				}),
				/* @__PURE__ */ G(h, {
					nodes: v.nodes,
					edges: v.edges,
					selection: C,
					onSelectionChange: w,
					onOpen: o,
					onReference: s,
					onRequestCollaboration: c
				}),
				/* @__PURE__ */ G(m, {
					nodes: v.nodes,
					edges: v.edges,
					selection: C,
					onSelectionChange: w,
					onOpen: o,
					onReference: s,
					onRequestCollaboration: c,
					heading: d,
					statusLabelOf: p
				})
			]
		});
	}
	return /* @__PURE__ */ G("section", {
		"aria-label": d,
		"data-wrapped-work-graph": "list",
		"data-state": v.state,
		"data-testid": _,
		className: g,
		children: E
	});
}
//#endregion
//#region src/integrations/realtime-modules/WrappedPipelineRun.tsx
var mt = "px-4 pt-3 pb-3 [&_p]:mt-1", Y = "text-[11px]", ht = {
	received: {
		label: "Queued",
		tone: "pending"
	},
	running: {
		label: "Processing",
		tone: "info"
	},
	awaiting_approval: {
		label: "Ready for review",
		tone: "warning"
	},
	completed: {
		label: "Done",
		tone: "success"
	},
	failed: {
		label: "Failed",
		tone: "error"
	},
	rejected: {
		label: "Rejected",
		tone: "neutral"
	}
};
function X(e, t = {}) {
	return e.map((e, n) => ({
		step: n + 1,
		label: e.label,
		done: e.status === "completed" || e.status === "skipped",
		active: e.status === "running" || e.status === "awaiting",
		...t[e.id] ? { description: t[e.id] } : {},
		...e.status === "failed" ? { outcome: "failed" } : {}
	}));
}
function gt({ status: l, title: m, titleAs: h = "h3", subtitle: g, facts: _ = [], stepTimes: v, steps: y, progressTitle: b, progressDescription: x, progress: S, remainingMs: C, onRefresh: w, onCancel: T, headerAction: E, onOpenRun: D, picture: O, log: k, compact: A = !1, subject: j, className: M, "data-testid": N = "wrapped-pipeline-run" }) {
	let P = l?.phase, F = l?.details?.steps?.length ? l.details.steps : y ?? [], I = P === "received" || P === "running", L = P ? ht[P] : {
		label: "Loading",
		tone: "pending"
	}, R = F.findIndex((e) => e.status === "running" || e.status === "awaiting"), z = R >= 0 ? `step ${R + 1} of ${F.length}` : void 0;
	return A ? /* @__PURE__ */ K(n, {
		gap: "sm",
		align: "center",
		justify: "between",
		"data-pipeline-run": "compact",
		"data-run-phase": P ?? "loading",
		"data-testid": N,
		className: M,
		children: [/* @__PURE__ */ K(n, {
			gap: "xs",
			align: "center",
			wrap: !1,
			className: "min-w-0",
			children: [/* @__PURE__ */ G(d, {
				size: "sm",
				tone: L.tone,
				label: L.label,
				className: Y
			}), /* @__PURE__ */ G(r, {
				as: "span",
				size: "sm",
				tone: "primary",
				className: "truncate",
				children: [j ?? m, z].filter(Boolean).join(" · ")
			})]
		}), /* @__PURE__ */ K(n, {
			gap: "xs",
			align: "center",
			wrap: !1,
			children: [T && I && /* @__PURE__ */ G(a, {
				label: "Cancel",
				question: "Cancel this job?",
				confirmLabel: "Cancel job",
				cancelLabel: "Keep running",
				tone: "destructive",
				actionKind: "cancel",
				onConfirm: T,
				"data-testid": `${N}-cancel`
			}), D && /* @__PURE__ */ G(e, {
				variant: "secondary",
				size: "sm",
				onClick: D,
				"data-testid": `${N}-open`,
				children: "Open run"
			})]
		})]
	}) : /* @__PURE__ */ K(i, {
		padding: "none",
		"data-pipeline-run": "",
		"data-run-phase": P ?? "loading",
		"data-testid": N,
		className: M,
		children: [/* @__PURE__ */ G(p, {
			title: m,
			as: h,
			subtitle: g,
			inset: !0,
			className: mt,
			meta: /* @__PURE__ */ G(d, {
				size: "sm",
				tone: L.tone,
				label: L.label,
				className: Y,
				"data-testid": `${N}-state`
			}),
			action: E
		}), /* @__PURE__ */ K(t, {
			gap: "lg",
			className: "p-4",
			children: [
				!l && /* @__PURE__ */ G(u, {
					label: "Reading the run…",
					testId: `${N}-loading`
				}),
				_.length > 0 && /* @__PURE__ */ G(c, {
					items: _,
					layout: "grid",
					responsive: !0,
					"data-testid": `${N}-facts`
				}),
				F.length > 0 && /* @__PURE__ */ G(s, {
					steps: X(F, v),
					orientation: "horizontal",
					size: "compact",
					wrap: !0,
					"aria-label": `${m} steps`,
					"data-testid": `${N}-steps`
				}),
				O,
				l && I && /* @__PURE__ */ G(o, {
					title: b ?? l.stepLabel ?? m,
					description: x,
					state: P === "received" ? "queued" : "running",
					progress: S,
					startedAt: l.details?.startedAt,
					remainingMs: C,
					onRefresh: w,
					onCancel: T,
					framed: !1,
					"data-testid": `${N}-progress`
				}),
				l && !I && l.detail && /* @__PURE__ */ G(f, {
					tone: P === "failed" ? "error" : P === "completed" ? "success" : "info",
					"data-testid": `${N}-detail`,
					children: l.detail
				}),
				l?.phase === "failed" && !l.detail && l.details?.error && /* @__PURE__ */ G(f, {
					tone: "error",
					"data-testid": `${N}-detail`,
					children: l.details.error
				}),
				k
			]
		})]
	});
}
//#endregion
//#region src/integrations/realtime-modules/HangoutRoomRow.tsx
var Z = ie(rt), Q = ne(Z), _t = Ue(q), vt = Ye(Q), $ = Se(it), yt = be(ct), bt = he(q), xt = B({
	useGateway: ot,
	useYjsDoc: st,
	useCanvasDocument: at
}), St = M(q);
//#endregion
//#region src/integrations/realtime-modules/SharedSheet.tsx
function Ct({ ydoc: e, awareness: t, name: n, actor: r, onActiveCellChange: i, ...a }) {
	let { snapshot: o, view: s, ...c } = dt({
		ydoc: e,
		awareness: t,
		name: n,
		actor: r
	}), l = U(() => ut(o, s), [o, s]), { setActiveCell: u } = c, d = H((e) => {
		u(e), i?.(e);
	}, [u, i]), f = H((e, t) => lt(o, e, t), [o]);
	return /* @__PURE__ */ G(b, {
		...a,
		snapshot: o,
		rowIds: l,
		evaluate: f,
		view: s,
		onViewChange: c.setView,
		onOps: c.apply,
		onUndo: c.undo,
		onRedo: c.redo,
		onApplyForEveryone: c.applyViewForEveryone,
		peers: c.peers,
		onActiveCellChange: d,
		changedCells: c.changedCells
	});
}
//#endregion
export { D as ACTIVITY_HISTORY_LINES, Re as ALL_REALTIME_CAPABILITIES, Ae as CONVERSATION_CAPABILITY_NAMES, xt as CanvasDocumentPane, Je as CapabilityBoundary, Me as CapabilityGate, St as ConversationCallDock, we as DEFAULT_REALTIME_CAPABILITIES, Z as HangoutRoomRow, Q as HangoutRoomsSection, N as IncomingCallToast, y as MAX_ATTACHMENT_BYTES, _ as MAX_IMAGE_BYTES, We as MeetingChatContext, Ne as MeetingChatTargetSwitch, $e as NetworkErrorBoundary, T as NewHangoutRoomDialog, $ as RealtimeCapabilityProvider, Ee as RealtimeIntegrationsProvider, pe as ReconnectingShim, Ct as SharedSheet, E as WrappedActivityPanel, Le as WrappedAudioVideoSettingsForm, Be as WrappedBreakoutRoomBanner, Te as WrappedBreakoutRoomsPanel, je as WrappedCanvasDocument, Oe as WrappedChatPanel, et as WrappedConnectionPill, qe as WrappedConversationSurface, re as WrappedCursorOverlay, w as WrappedFileUploadDrop, te as WrappedHangoutLayout, vt as WrappedHangoutRoomsList, _t as WrappedLVSHangoutLayout, Ce as WrappedMediaEffectsPreviewPanel, le as WrappedMediaEffectsTray, V as WrappedNotificationBell, Qe as WrappedNotificationCenter, gt as WrappedPipelineRun, L as WrappedPresencePanel, Xe as WrappedReactionsOverlay, bt as WrappedStreamStage, pt as WrappedWorkGraph, v as acceptsDocumentImage, S as adaptActivityEvent, De as adaptActivityEvents, de as adaptBreakoutRooms, F as adaptChatMessage, I as adaptChatMessages, R as adaptFileUploadState, O as adaptFileUploads, j as adaptHangoutParticipant, P as adaptHangoutParticipants, ee as adaptMessageReactions, nt as adaptNotification, C as adaptNotifications, oe as adaptPresenceEntry, A as adaptPresenceRoster, ae as adaptReaction, se as adaptReactions, J as adaptWorkGraphState, tt as applyNetworkShim, ce as buildCanvasDocumentExtensions, z as canEditCanvasGrant, x as canvasDocumentSaveState, Ge as canvasRecoveryKey, _e as capabilityNamesFor, yt as conversationFeaturesFor, B as createCanvasDocumentPane, M as createConversationCallDock, fe as createRealtimeIntegrations, Pe as decodeCanvasRecovery, Fe as defaultRoomDrafts, Ve as encodeCanvasRecovery, ze as incomingCallTitle, xe as mediaEffectsChangeCount, He as meetingChatTitle, me as meetingHandPositions, ke as meetingRosterProps, Ke as meetingToolbarItems, k as newestActivityFirst, X as pipelineRunSteps, Ze as slugifyRoomName, ve as useCanvasRecovery, g as useDocumentImageUpload, ge as useMeetingChat, ue as useRealtimeCapabilities, Ie as useRealtimeIntegrations, ye as withMeetingHands };
