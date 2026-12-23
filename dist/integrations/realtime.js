import { n as e } from "../Button-CNs6s-fA.js";
import { n as t, t as n } from "../Stack-BH1bSV8v.js";
import { n as r } from "../Text-CNzUNZwm.js";
import { g as i } from "../MediaIcons-_ai5Til2.js";
import { t as a } from "../Modal-C6NeESe8.js";
import { t as o } from "../DropdownMenu-Dxx8j9z4.js";
import { t as s } from "../Switch-DPa1l17s.js";
import { C as c, E as l, O as u, T as d, j as f, w as p } from "../BreakoutRoomsPanel-BkX3svet.js";
import { i as m, r as ee, t as h } from "../CallFaces-BnJKDjgJ.js";
import { i as g, n as _, r as v, t as y } from "../useDocumentImageUpload-DtJxzcS7.js";
import { $ as te, A as b, B as x, C as S, Ct as C, D as w, E as T, F as E, G as D, H as O, I as k, J as A, K as j, L as M, M as N, N as P, O as F, P as ne, Q as re, R as I, S as L, St as R, T as ie, Tt as ae, U as oe, V as se, W as z, X as ce, Y as le, Z as ue, _ as B, _t as de, a as V, at as fe, b as pe, bt as me, c as he, ct as ge, d as _e, dt as H, et as ve, f as ye, ft as be, g as xe, gt as Se, h as Ce, ht as U, i as we, it as Te, j as W, k as Ee, l as De, lt as Oe, m as ke, mt as Ae, n as je, nt as Me, o as Ne, ot as Pe, p as Fe, pt as Ie, q as Le, r as Re, rt as ze, s as Be, st as Ve, t as He, tt as Ue, u as We, ut as Ge, v as Ke, vt as qe, w as Je, wt as Ye, x as Xe, xt as Ze, y as Qe, yt as $e, z as et } from "../meeting-CA7b9j6K.js";
import { createContext as tt, useCallback as G, useContext as K, useEffect as q, useLayoutEffect as nt, useMemo as J, useRef as Y, useState as X, useSyncExternalStore as rt } from "react";
import { Fragment as it, jsx as Z, jsxs as Q } from "react/jsx-runtime";
import { createPortal as at } from "react-dom";
//#region src/integrations/realtime/callBlockModel.ts
var ot = [], st = [
	"stage",
	"composer",
	"page",
	"block",
	"pane"
], ct = class {
	claims = [];
	listeners = /* @__PURE__ */ new Set();
	slots = c;
	claim(e, t = "page", n = {}) {
		let r = Symbol("call-block-claim");
		return this.claims = [...this.claims, {
			token: r,
			target: e,
			placement: t,
			compact: !!n.compact,
			documents: n.documents ?? ot,
			fit: n.fit ?? "width"
		}], this.emit(), () => {
			let e = this.claims.length;
			this.claims = this.claims.filter((e) => e.token !== r), this.claims.length !== e && this.emit();
		};
	}
	top() {
		for (let e of st) for (let t = this.claims.length - 1; t >= 0; --t) if (this.claims[t].placement === e) return this.claims[t];
		return null;
	}
	current = () => this.top()?.target ?? null;
	placement = () => this.top()?.placement ?? "footer";
	compact = () => this.top()?.compact ?? !1;
	fit = () => this.top()?.fit ?? "width";
	documents = () => this.top()?.documents ?? ot;
	seats = () => this.slots;
	hear = (e, t) => {
		let n = p(this.slots, e, t);
		n !== this.slots && (this.slots = n, this.emit());
	};
	pageClaimed = () => this.claims.some((e) => e.placement !== "pane");
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	emit() {
		for (let e of this.listeners) e();
	}
};
function lt(e, t = !1) {
	return e === "stage" ? "stage" : e === "composer" || e === "block" ? "compact" : e === "pane" ? "grid" : "shelf";
}
function ut(e) {
	return e > 0 && e < 640;
}
function $(e, t) {
	return t && e !== "idle" && e !== "ringing";
}
function dt(e, t) {
	return $(e, t) && e !== "ended" && e !== "failed";
}
function ft(e, t, n) {
	return !e || !$(t, !0) ? !1 : n.some((t) => !!t && (t === e.lobbyName || t === e.channel));
}
function pt(e) {
	if (!e) return {
		joined: 0,
		ringing: 0
	};
	let t = e.participants.filter((e) => e.state === "in-call" || e.state === "reconnecting").length;
	return {
		joined: Math.max(e.participantCount, t),
		ringing: e.participants.filter((e) => e.state === "ringing").length
	};
}
function mt(e) {
	return e.phase === "idle" && e.call ? (e.rejoin(), "rejoin") : e.phase === "idle" || e.phase === "ended" || e.phase === "failed" ? (e.start([]), "start") : null;
}
var ht = {
	micOn: !0,
	cameraOn: !0,
	remember: !1
}, gt = 1e4;
function _t(e) {
	if (!e) return ht;
	try {
		let t = JSON.parse(e);
		return !t || typeof t != "object" ? ht : {
			micOn: typeof t.micOn == "boolean" ? t.micOn : ht.micOn,
			cameraOn: typeof t.cameraOn == "boolean" ? t.cameraOn : ht.cameraOn,
			remember: t.remember === !0
		};
	} catch {
		return ht;
	}
}
function vt(e, t, n) {
	return e === "accept" ? "accept" : e === "start" ? t === "idle" || t === "ended" || t === "failed" ? "start" : null : t === "idle" && n ? "join" : null;
}
function yt(e, t) {
	return t === "check" || !e.remember;
}
function bt(e) {
	return {
		...e,
		remember: !1
	};
}
function xt(e) {
	return e === "accept" ? gt : null;
}
function St(e) {
	return {
		micOn: e.micOn,
		cameraOn: e.cameraOn,
		remember: e.remember
	};
}
function Ct(e) {
	return Math.max(0, Math.ceil(e / 1e3));
}
//#endregion
//#region src/integrations/realtime/CallBlockHost.tsx
var wt = (e, t) => e === "start" ? `Start a ${t}` : e === "check" ? "Check your devices" : `Join the ${t}`, Tt = (e) => e.charAt(0).toUpperCase() + e.slice(1), Et = "__unbound__", Dt = () => "", Ot = () => () => {}, kt = () => null, At = () => c, jt = () => "footer", Mt = () => !1, Nt = [], Pt = () => Nt, Ft = () => "width", It = "ui.call-prejoin.v1";
function Lt(e, t) {
	let n;
	try {
		n = t?.(e);
	} catch {
		n = null;
	}
	return typeof n == "string" && n.trim() ? n.trim() : typeof e.title == "string" && e.title.trim() ? e.title.trim() : e.callerName;
}
function Rt(e, t = {}) {
	return !e.gatewayConfigured || !e.platformApiUrl ? t.audience === "guest" ? zt : "Calls are off in this environment" : e.signedIn ? e.connectionState === "connected" ? null : t.audience === "guest" ? "The call is still opening…" : "Connecting to the realtime gateway…" : "Sign in to start a call";
}
var zt = "The video call cannot open right now";
function Bt(e) {
	return e.gatewayConfigured ? e.platformApiUrl ? null : "Calls need platform-api: the middleware returned no platformApiUrl (REALTIME_PLATFORM_PUBLIC_URL) and VITE_PLATFORM_API_URL is not set" : "Calls need the realtime gateway: the middleware returned no gatewayUrl and VITE_GATEWAY_URL is not set";
}
function Vt(e) {
	let [t, n] = X(0);
	return nt(() => {
		if (!e) {
			n(0);
			return;
		}
		let t = () => n(e.isConnected ? Math.round(e.getBoundingClientRect().width) : 0);
		if (t(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(t);
		return r.observe(e), () => r.disconnect();
	}, [e]), t;
}
function Ht(e) {
	try {
		return _t(window.localStorage.getItem(e));
	} catch {
		return _t(null);
	}
}
function Ut(e, t) {
	try {
		window.localStorage.setItem(e, JSON.stringify(St(t)));
	} catch {}
}
function Wt(c) {
	let p = tt(null), g = tt(null), _ = tt(null), v = A(c), { LVSProvider: y } = c, te = c.useCallMediaEffects ?? (() => null);
	function b({ kind: l, title: f, selfName: p, selfAvatarUrl: m, initial: ee, onJoin: h, onCancel: g, callNoun: _ }) {
		let v = u(_), [y, b] = X(ee), x = c.useMediaDevices({ requestOnMount: !1 }), S = c.useAudioVideoSettings({
			preview: y.micOn || y.cameraOn,
			previewAudio: y.micOn,
			previewVideo: y.cameraOn
		}), C = te(), [w, T] = X(null), E = C?.processStream, D = C?.detach;
		q(() => {
			if (!S.previewStream) {
				D?.(), T(null);
				return;
			}
			T(E?.(S.previewStream) ?? S.previewStream);
		}, [
			S.previewStream,
			E,
			D,
			C?.outputTrack
		]);
		let O = xt(l), [k, A] = X(O), j = Y(!1), M = Y({
			choice: y,
			settings: S.settings
		});
		M.current = {
			choice: y,
			settings: S.settings
		};
		let N = () => {
			let { choice: e, settings: t } = M.current;
			h(e, {
				...t.microphoneId ? { microphoneId: t.microphoneId } : {},
				...t.cameraId ? { cameraId: t.cameraId } : {},
				...t.speakerId ? { speakerId: t.speakerId } : {}
			});
		}, P = Y(N);
		P.current = N;
		let F = Y(!0);
		return q(() => {
			if (F.current) {
				F.current = !1;
				return;
			}
			j.current = !0, A(null);
		}, [y, S.settings]), q(() => {
			if (O === null) return;
			let e = Date.now(), t = window.setInterval(() => {
				if (j.current) {
					window.clearInterval(t);
					return;
				}
				let n = O - (Date.now() - e);
				if (n <= 0) {
					window.clearInterval(t), P.current();
					return;
				}
				A(n);
			}, 250);
			return () => window.clearInterval(t);
		}, [O]), /* @__PURE__ */ Q(a, {
			open: !0,
			onClose: g,
			ariaLabel: wt(l, v),
			maxWidth: 1e3,
			rawChildren: !0,
			cardClassName: "flex max-h-[90dvh] flex-col gap-5 overflow-hidden border border-border p-5 sm:p-6",
			backdropTestId: "prejoin-backdrop",
			children: [
				/* @__PURE__ */ Q(n, {
					justify: "between",
					align: "baseline",
					gap: "md",
					wrap: !1,
					className: "min-w-0 shrink-0 border-b border-border pb-4",
					"data-testid": "prejoin-header",
					children: [/* @__PURE__ */ Z("h2", {
						className: "m-0 shrink-0 text-lg font-semibold text-text-primary",
						children: wt(l, v)
					}), /* @__PURE__ */ Z(r, {
						size: "sm",
						weight: "medium",
						className: "min-w-0 truncate text-right",
						title: f,
						"data-testid": "prejoin-title",
						children: f
					})]
				}),
				/* @__PURE__ */ Q(t, {
					gap: "md",
					className: "min-h-0 overflow-y-auto",
					"data-testid": "prejoin-dialog",
					onPointerDownCapture: () => {
						j.current = !0, A(null);
					},
					onKeyDownCapture: () => {
						j.current = !0, A(null);
					},
					children: [/* @__PURE__ */ Q(r, {
						size: "xs",
						tone: "secondary",
						children: ["Joining as ", p]
					}), /* @__PURE__ */ Z(Fe, {
						devices: x,
						settings: {
							...S,
							previewStream: w
						},
						cameraOn: y.cameraOn,
						selfName: p,
						selfAvatarUrl: m,
						layout: "prejoin",
						callNoun: v,
						"data-testid": "prejoin-devices",
						previewControls: /* @__PURE__ */ Q(it, { children: [
							/* @__PURE__ */ Z(d, {
								kind: "microphone",
								on: y.micOn,
								onToggle: () => b((e) => ({
									...e,
									micOn: !e.micOn
								})),
								devices: x.microphones,
								selectedDeviceId: S.settings.microphoneId,
								onSelectDevice: (e) => S.update({ microphoneId: e }),
								permission: x.permission.microphone,
								level: S.micLevel,
								showLabel: !0,
								"data-testid": "prejoin-mic"
							}),
							/* @__PURE__ */ Z(d, {
								kind: "camera",
								on: y.cameraOn,
								onToggle: () => b((e) => ({
									...e,
									cameraOn: !e.cameraOn
								})),
								devices: x.cameras,
								selectedDeviceId: S.settings.cameraId,
								onSelectDevice: (e) => S.update({ cameraId: e }),
								permission: x.permission.camera,
								showLabel: !0,
								"data-testid": "prejoin-camera"
							}),
							C && /* @__PURE__ */ Q(it, { children: [/* @__PURE__ */ Q(e, {
								size: "sm",
								variant: "secondary",
								"aria-pressed": C.backgroundMode === "blur",
								onClick: () => C.setBackgroundMode(C.backgroundMode === "blur" ? "none" : "blur"),
								"data-testid": "prejoin-blur",
								children: [/* @__PURE__ */ Z(i, { size: 16 }), "Blur"]
							}), /* @__PURE__ */ Z(o, {
								trigger: "Effects",
								triggerLabel: "Camera effects",
								triggerVariant: "secondary",
								triggerTestId: "prejoin-effects",
								sections: [{
									label: "Background",
									items: [
										{
											label: "None",
											checked: C.backgroundMode === "none",
											onSelect: () => C.setBackgroundMode("none")
										},
										{
											label: "Blur background",
											checked: C.backgroundMode === "blur",
											onSelect: () => C.setBackgroundMode("blur")
										},
										...C.backgrounds.map((e) => ({
											label: e.label,
											checked: C.backgroundMode === "image" && C.backgroundImageUrl === e.url,
											onSelect: () => {
												C.setBackgroundImageUrl(e.url), C.setBackgroundMode("image");
											}
										}))
									]
								}, {
									label: "Appearance",
									items: C.filters.map((e) => ({
										label: e.label,
										checked: C.filterId === e.id,
										onSelect: () => C.setFilter(e.id)
									}))
								}]
							})] })
						] })
					})]
				}),
				/* @__PURE__ */ Q(n, {
					justify: "between",
					align: "center",
					gap: "md",
					wrap: !0,
					className: "shrink-0 border-t border-border pt-4",
					"data-testid": "prejoin-footer",
					children: [/* @__PURE__ */ Q(n, {
						gap: "sm",
						align: "center",
						wrap: !1,
						children: [/* @__PURE__ */ Z(s, {
							checked: y.remember,
							onChange: (e) => b((t) => ({
								...t,
								remember: e
							})),
							"aria-label": "Remember and skip this check next time",
							"data-testid": "prejoin-remember"
						}), /* @__PURE__ */ Z(r, {
							size: "xs",
							tone: "secondary",
							children: "Skip device setup next time"
						})]
					}), /* @__PURE__ */ Q(n, {
						gap: "sm",
						justify: "end",
						className: "ml-auto",
						children: [/* @__PURE__ */ Z(e, {
							variant: "secondary",
							onClick: g,
							"data-testid": "prejoin-cancel",
							children: l === "accept" ? "Decline" : "Cancel"
						}), /* @__PURE__ */ Z(e, {
							onClick: N,
							"data-testid": "prejoin-join",
							children: k === null ? l === "check" ? "Save" : "Join now" : `Join as last time (${Ct(k)})`
						})]
					})]
				})
			]
		});
	}
	function x({ self: e, tenant: t, platformApiUrl: n, getIdToken: r, gateway: i, gatewayConfigured: a, connectionState: o, onAccept: s, ringTitle: d, onCallEvent: f, nameFor: h, recordingConsent: g, callNoun: _, meeting: v, preJoinStorageKey: y = It, children: te }) {
		let x = u(_), [S, C] = X(null), w = Y(null), T = Y(null), E = Y(f);
		E.current = f;
		let D = (t, n) => {
			E.current?.(t, n, {
				host: T.current,
				selfId: e?.userId ?? ""
			});
		}, [O, k] = X(() => Ht(y)), [A, M] = X(null), N = v && c.useMeeting && A && (!v.enabledFor || v.enabledFor(A.lobbyName)) ? A.lobbyName : null, P = i, F = J(() => P?.onMessage ? {
			send: (e) => (P.send ?? P.sendMessage)?.call(P, e),
			onMessage: (e) => P.onMessage(e)
		} : void 0, [P]), ne = N && v && v.chatChannelFor ? v.chatChannelFor(N, A?.callId ?? null) ?? void 0 : void 0, re = c.useMeeting ? c.useMeeting(N, {
			enabled: !!N,
			socket: F,
			roleKey: A ? `${A.callId ?? ""}:${A.phase}` : null,
			...ne ? { chatChannel: ne } : {}
		}) : null, I = N && re ? re : null, L = c.useConversationCall({
			lobbyName: S?.lobbyName ?? Et,
			...I?.activeLobby ? { mediaLobby: I.activeLobby } : {},
			channel: S?.channel ?? null,
			self: e ?? {
				userId: "",
				displayName: ""
			},
			platformApi: {
				baseUrl: n ?? "",
				getIdToken: r
			},
			gateway: i,
			discover: !!S && a,
			initialMedia: {
				micOn: O.micOn,
				cameraOn: O.cameraOn
			},
			...h ? { nameFor: h } : {},
			...f ? {
				onCallStarted: (e) => D("started", e),
				onCallEnded: (e) => D("ended", e),
				onCallMissed: (e) => D("missed", e)
			} : {}
		}), R = Y(L);
		R.current = L;
		let [ie, ae] = X(null), [oe, se] = X(null), z = G((e, t, n) => {
			let r = Ht(y);
			if (!yt(r, e)) {
				k(r), se({ run: t });
				return;
			}
			ae((i) => i ?? {
				kind: e,
				run: t,
				...n ? { cancel: n } : {},
				initial: r
			});
		}, [y]), ce = G((e, t) => vt("start", R.current.phase, !!R.current.call) ? (z("start", (n) => {
			n.start(e, t);
		}), Promise.resolve()) : R.current.start(e, t), [z]), le = G((e) => {
			let t = R.current;
			return vt("rejoin", t.phase, !!t.call) ? (z("join", (t) => {
				t.rejoin(e);
			}), Promise.resolve()) : t.rejoin(e);
		}, [z]), ue = G(() => {
			ae((e) => e ?? {
				kind: "check",
				run: () => {},
				initial: bt(Ht(y))
			});
		}, [y]), B = J(() => ({
			...L,
			start: ce,
			rejoin: le
		}), [
			L,
			ce,
			le
		]);
		q(() => {
			oe && (oe.run(R.current), se(null));
		}, [oe]), T.current = B.call?.host ?? T.current, B.phase === "idle" && (T.current = null);
		let de = Y(B.phase);
		de.current = B.phase;
		let V = Y(null), fe = Y(null), pe = G((e, t) => {
			if (w.current) return;
			let n = de.current;
			(n === "idle" || n === "ringing") && (V.current = t ?? null, fe.current = e.lobbyName, C((t) => t && t.lobbyName === e.lobbyName && t.title === e.title && t.channel === e.channel && t.startBlockedReason === e.startBlockedReason ? t : e));
		}, []), me = G((e) => {
			if (w.current) return;
			let t = de.current;
			(t === "idle" || t === "ringing") && fe.current === e && (fe.current = null, V.current = null, C((t) => t && t.lobbyName === e ? null : t));
		}, []), he = G(() => {
			V.current?.start();
		}, []), ge = Y(s);
		ge.current = s;
		let _e = Y(d);
		_e.current = d;
		let H = c.useIncomingConversationCalls({
			gateway: i,
			self: {
				userId: e?.userId ?? null,
				...e ? { displayName: e.displayName } : {}
			},
			onAccept: ((e) => {
				w.current = e, fe.current = e.lobbyName, V.current = null, C({
					lobbyName: e.lobbyName,
					title: Lt(e, _e.current),
					channel: e.channel
				}), ge.current?.(e);
			})
		}), ve = Y(null);
		q(() => {
			let e = w.current;
			!e || S?.lobbyName !== e.lobbyName || ve.current !== e.callId && (ve.current = e.callId, z("accept", (t) => {
				w.current = null, t.accept(e);
			}, () => {
				w.current = null, H.decline(e), me(e.lobbyName);
			}));
		}, [
			S,
			z,
			H,
			me
		]);
		let ye = Rt({
			gatewayConfigured: a,
			platformApiUrl: n,
			signedIn: !!e,
			connectionState: o
		}), be = Bt({
			gatewayConfigured: a,
			platformApiUrl: n
		}), xe = be !== null, Se = Rt({
			gatewayConfigured: a,
			platformApiUrl: n,
			signedIn: !!e,
			connectionState: o
		}, { audience: "guest" }), Ce = J(() => e ? {
			userId: e.userId,
			displayName: e.displayName
		} : null, [e?.userId, e?.displayName]), U = S && dt(L.phase, !0) && L.call ? S.lobbyName : null, we = L.call?.callId ?? null, Te = U ? String(L.phase) : "";
		q(() => {
			M((e) => U ? e && e.lobbyName === U && e.callId === we && e.phase === Te ? e : {
				lobbyName: U,
				callId: we,
				phase: Te
			} : null);
		}, [
			U,
			we,
			Te
		]);
		let W = g !== !1 && $(B.phase, !0) ? B.recording ?? null : null, Ee = m(W?.enabled ? `call-recording:${W.sessionId}` : null), De = g ? g.privacyHref : void 0, Oe = g ? g.privacyLabel : void 0, ke = J(() => W?.enabled && !Ee.dismissed ? /* @__PURE__ */ Z(ee, {
			open: !0,
			kind: "recording",
			placement: "line",
			onDismiss: Ee.dismiss,
			...De ? { privacyHref: De } : {},
			...Oe ? { privacyLabel: Oe } : {}
		}) : null, [
			W?.enabled,
			Ee.dismissed,
			Ee.dismiss,
			De,
			Oe
		]), Ae = J(() => W?.enabled ? /* @__PURE__ */ Z(ee, {
			open: !0,
			kind: "recording",
			placement: "indicator",
			"data-testid": "call-recording-indicator"
		}) : null, [W?.enabled]), je = J(() => ({
			call: B,
			recordingNote: ke,
			recordingIndicator: Ae,
			callNoun: x,
			lobby: S,
			bind: pe,
			unbind: me,
			startBound: S && V.current ? he : null,
			self: Ce,
			tenant: t,
			gatewayConfigured: a,
			connectionState: o,
			platformApiUrl: n,
			unavailableReason: ye,
			unavailableDetail: be,
			callsOff: xe,
			guestUnavailableReason: Se,
			checkDevices: ue,
			meeting: I
		}), [
			B,
			ke,
			Ae,
			x,
			S,
			pe,
			me,
			he,
			Ce,
			t,
			a,
			o,
			n,
			ye,
			be,
			xe,
			Se,
			ue,
			I
		]), Me = H.rings[0] ?? null;
		return /* @__PURE__ */ Q(p.Provider, {
			value: je,
			children: [
				/* @__PURE__ */ Z(l, {
					noun: x,
					children: te
				}),
				ie && /* @__PURE__ */ Z(b, {
					kind: ie.kind,
					title: S?.title ?? `this ${x}`,
					callNoun: x,
					selfName: e?.displayName ?? "",
					selfAvatarUrl: e?.avatarUrl,
					initial: ie.initial,
					onCancel: () => {
						let e = ie;
						ae(null), e.cancel?.();
					},
					onJoin: (e, t) => {
						let n = ie;
						Ut(y, e), R.current.devices.set({
							...R.current.devices.prefs,
							...t
						}), ae(null), n.kind !== "check" && (k(e), se({ run: n.run }));
					}
				}),
				Me && /* @__PURE__ */ Z(j, {
					ring: Me,
					onAccept: () => H.accept(Me),
					onDecline: () => H.decline(Me)
				})
			]
		});
	}
	function S({ children: e }) {
		let t = K(p), [n, r] = X(!1), i = !!t?.lobby && dt(t.call.phase, !0);
		q(() => {
			r(i);
		}, [i]);
		let a = J(() => ({
			open: i && n,
			setOpen: r,
			toggle: () => r((e) => !e)
		}), [i, n]);
		return /* @__PURE__ */ Z(_.Provider, {
			value: a,
			children: e
		});
	}
	function C({ scopeKey: e, videoUrl: t, children: n, ...r }) {
		return /* @__PURE__ */ Z(w, {
			videoUrl: t,
			...r,
			children: n
		}, e);
	}
	function w({ videoUrl: e, children: t, ...n }) {
		let r = Y(null);
		e && !r.current && (r.current = e);
		let [i] = X(() => new ct());
		return /* @__PURE__ */ Z(y, {
			baseUrl: r.current ?? "",
			getAuthToken: Dt,
			children: /* @__PURE__ */ Z(x, {
				...n,
				children: /* @__PURE__ */ Z(g.Provider, {
					value: i,
					children: /* @__PURE__ */ Z(S, { children: t })
				})
			})
		});
	}
	function T() {
		return K(p);
	}
	function E() {
		return K(_);
	}
	function D(e, t) {
		let n = K(g), r = n ? e(n) : t;
		return rt(n?.subscribe ?? Ot, r, r);
	}
	function O() {
		return D((e) => e.placement, jt);
	}
	function k() {
		return D((e) => e.pageClaimed, Mt);
	}
	function M(e, t, n = !0, r = {}) {
		let i = K(g), a = !!r.compact, o = r.fit ?? "width", s = JSON.stringify(r.documents ?? []), c = J(() => JSON.parse(s), [s]);
		nt(() => i && e && n ? i.claim(e, t, {
			compact: a,
			documents: c,
			fit: o
		}) : void 0, [
			i,
			e,
			n,
			t,
			a,
			c,
			o
		]);
		let l = D((e) => e.current, kt);
		return !!e && l === e;
	}
	function N({ placement: e, compact: n = !1, documents: r, fit: i, className: a }) {
		let o = K(p), s = K(_), [c, l] = X(null), u = Vt(c), d = !!o?.lobby && $(o.call.phase, !0), f = e === "stage" ? d && u > 0 : e === "composer" ? u > 0 : e === "pane" || d && !!s?.open && u > 0, m = e === "composer" || e === "stage", ee = m && (n || ut(u)), h = M(c, e, f, {
			compact: ee,
			...r ? { documents: r } : {},
			...i ? { fit: i } : {}
		}), g = e === "stage" ? "call-stage" : e === "composer" ? "composer-call-dock" : e === "page" ? "page-call-block" : e === "block" ? "shell-call-block" : "call-block-pane";
		return /* @__PURE__ */ Z(t, {
			ref: l,
			gap: "none",
			className: a ?? (e === "composer" ? "min-w-0" : "shrink-0 min-w-0"),
			"aria-label": Tt(o?.callNoun ?? "huddle"),
			"data-testid": g,
			"data-holds-media": h ? "true" : "false",
			...m ? { "data-compact": ee ? "true" : "false" } : {}
		});
	}
	function P(e, t) {
		let n = K(p), r = n?.bind, i = n?.unbind, a = Y(() => {});
		a.current = t ?? (() => {});
		let o = J(() => ({ start: () => a.current() }), []), s = e?.lobbyName ?? null, c = e?.title ?? "", l = e?.channel ?? null, u = e?.startBlockedReason;
		q(() => {
			r && s && r({
				lobbyName: s,
				title: c,
				channel: l,
				...u ? { startBlockedReason: u } : {}
			}, o);
		}, [
			r,
			s,
			c,
			l,
			u,
			o
		]), q(() => {
			if (!(!i || !s)) return () => i(s);
		}, [i, s]);
		let d = !!n && !!s && n.lobby?.lobbyName === s;
		return {
			here: d,
			live: d && !!n && n.call.phase === "idle" && !!n.call.call
		};
	}
	function F(e, t = {}) {
		let n = K(p), r = typeof e == "string" || e === null ? [e] : e, i = r.find((e) => !!e) ?? null, a = t.bind ?? null, o = a ? a.lobbyName === void 0 ? i : a.lobbyName : null, s = t.audience === "guest" ? n?.guestUnavailableReason : n?.unavailableReason, c = a ? a.blockedReason ?? s ?? void 0 : void 0, l = P(a && o ? {
			lobbyName: o,
			title: a.title,
			channel: a.channel === void 0 ? o : a.channel,
			...c ? { startBlockedReason: c } : {}
		} : null, () => {
			if (!(c || !n)) {
				if (a?.start) {
					a.start();
					return;
				}
				n.lobby?.lobbyName === o && mt(n.call);
			}
		}), u = t.enabled !== !1 && ft(n?.lobby ?? null, n?.call.phase ?? "idle", r);
		return {
			block: u ? /* @__PURE__ */ Z(N, {
				placement: "composer",
				compact: !!t.compact,
				...t.documents ? { documents: t.documents } : {}
			}) : void 0,
			holds: u,
			...l
		};
	}
	function ne({ id: e, onOpenPeople: n, onOpenDocument: r, overlay: i, header: a, extras: o, notice: s, recordingConsent: c, dockTestId: l, highlightFor: u, voices: d }) {
		let f = K(p), m = K(g), ee = D((e) => e.seats, At), h = D((e) => e.current, kt), _ = D((e) => e.placement, jt), y = D((e) => e.compact, Mt), te = D((e) => e.documents, Pt), b = D((e) => e.fit, Ft), x = !!f?.lobby && $(f.call.phase, !0), S = !!h && _ === "composer", C = !!h && _ !== "pane", w = lt(h ? _ : "footer", y), T = !!h && w === "grid" && b === "contain", E = f?.lobby ?? null, O = f?.meeting?.hands, k = J(() => {
			if (!O || O.length === 0) return;
			let e = new Map(O.map((e, t) => [e.userId, t + 1]));
			return (t) => e.get(t);
		}, [O]), A = !!h && a != null && !!f?.meeting, j = w !== "grid" && w !== "stage", M = c === !1 || A || j ? null : f?.recordingNote ?? null, N = c === !1 || !j ? null : f?.recordingIndicator ?? null, P = M && s !== void 0 ? /* @__PURE__ */ Q(t, {
			gap: "xs",
			children: [M, s]
		}) : M ?? s, F = x && E && f ? /* @__PURE__ */ Z(v, {
			call: f.call,
			title: E.title,
			onOpenPeople: () => n?.(E, f.tenant),
			selfName: f.self?.displayName ?? "",
			compact: !C || y,
			...C && !y ? { tileSize: "lg" } : {},
			...S && te.length ? {
				documents: te.map((e) => ({
					id: e.id,
					title: e.title
				})),
				onDocumentClick: (e) => {
					let t = te.find((t) => t.id === e);
					t && r?.(t);
				}
			} : {},
			layout: w,
			...m ? { onHeard: m.hear } : {},
			...T || h && w === "grid" && b === "column" ? {
				fit: b,
				...b === "column" ? { shownIds: ee.shown } : {}
			} : {},
			...k ? { handFor: k } : {},
			...u ? { highlightFor: u } : {},
			...d ? { voices: d } : {},
			...o === void 0 ? {} : { extras: o },
			...P == null ? {} : { notice: P },
			...N ? { metaAside: N } : {},
			"data-testid": l ? l(E, f.tenant) : "conversation-call-dock"
		}) : null;
		return F ? h ? at(/* @__PURE__ */ Q(t, {
			gap: "none",
			className: _ === "stage" ? "relative h-full min-h-0" : T ? "relative min-h-0 flex-1" : "relative",
			"data-testid": "shell-call-media",
			"data-placement": _,
			"data-layout": w,
			"data-expanded": "true",
			children: [
				a,
				F,
				i
			]
		}), h) : /* @__PURE__ */ Z(t, {
			id: e,
			gap: "none",
			className: "hidden",
			"data-testid": "shell-call-media",
			"data-placement": "footer",
			"data-layout": w,
			"data-expanded": "false",
			children: F
		}) : null;
	}
	function re({ voices: e, highlightFor: t, ...n }) {
		let r = K(p), { shown: i, speaking: a } = D((e) => e.seats, At);
		if (!r?.lobby || !$(r.call.phase, !0)) return null;
		let o = c.conversationCallDockProps(r.call, {
			title: r.lobby.title,
			onOpenPeople: () => void 0,
			onOpenSettings: () => void 0,
			tile: (e) => e.stream ? /* @__PURE__ */ Z(f, {
				stream: e.stream,
				muted: !0
			}) : void 0
		});
		if (!o) return null;
		let s = le(o.participants, e).filter((e) => !e.isLocal), l = i.flatMap((e) => s.filter((t) => t.userId === e).slice(0, 1)).map((e) => ({
			id: e.userId,
			name: e.displayName,
			...e.cameraOn && e.videoElement ? { video: e.videoElement } : {},
			...e.portraitUrl ?? e.avatarUrl ? { pictureUrl: e.portraitUrl ?? e.avatarUrl } : {},
			speaking: a.includes(e.userId),
			...e.roleLine ? { role: e.roleLine } : {},
			...e.simulated ? { simulated: !0 } : {},
			...t?.(e.userId) ? { highlight: t(e.userId) } : {}
		}));
		return /* @__PURE__ */ Z(h, {
			people: l,
			rest: s.filter((e) => !i.includes(e.userId)).map((e) => e.displayName),
			...n
		});
	}
	function I() {
		let e = (K(p)?.call)?.call?.participants.find((e) => e.isLocal);
		return e?.cameraOn && e.stream ? /* @__PURE__ */ Z(f, {
			stream: e.stream,
			muted: !0
		}) : null;
	}
	return {
		CallHostProvider: C,
		CallMediaOutlet: ne,
		CallFaces: re,
		useCallSelfView: I,
		CallBlock: N,
		PreJoinDialog: b,
		ConversationCallDock: v,
		useCallHost: T,
		useCallBlock: F,
		useCallLobby: P,
		useCallMediaPanel: E,
		useCallBlockPlacement: O,
		useCallBlockPageClaimed: k,
		useClaimCallBlock: M
	};
}
//#endregion
export { T as ACTIVITY_HISTORY_LINES, Ie as ALL_REALTIME_CAPABILITIES, zt as CALL_UNAVAILABLE_GUEST_REASON, Oe as CONVERSATION_CAPABILITY_NAMES, Ke as CapabilityBoundary, Ae as CapabilityGate, U as DEFAULT_REALTIME_CAPABILITIES, j as IncomingCallToast, y as MAX_ATTACHMENT_BYTES, _ as MAX_IMAGE_BYTES, He as MeetingChatContext, je as MeetingChatTargetSwitch, Ze as NetworkErrorBoundary, C as NewHangoutRoomDialog, Te as RealtimeIntegrationsProvider, me as ReconnectingShim, w as WrappedActivityPanel, Fe as WrappedAudioVideoSettingsForm, Re as WrappedBreakoutRoomBanner, we as WrappedBreakoutRoomsPanel, ke as WrappedCanvasDocument, Ee as WrappedChatPanel, Qe as WrappedConnectionPill, Ge as WrappedConversationSurface, ie as WrappedCursorOverlay, S as WrappedFileUploadDrop, L as WrappedHangoutLayout, Ce as WrappedMediaEffectsPreviewPanel, B as WrappedMediaEffectsTray, pe as WrappedNotificationBell, Xe as WrappedNotificationCenter, F as WrappedPresencePanel, Je as WrappedReactionsOverlay, Lt as acceptedRingTitle, v as acceptsDocumentImage, b as adaptActivityEvent, W as adaptActivityEvents, V as adaptBreakoutRooms, N as adaptChatMessage, P as adaptChatMessages, ne as adaptFileUploadState, E as adaptFileUploads, k as adaptHangoutParticipant, M as adaptHangoutParticipants, I as adaptMessageReactions, et as adaptNotification, x as adaptNotifications, se as adaptPresenceEntry, O as adaptPresenceRoster, oe as adaptReaction, z as adaptReactions, $e as applyNetworkShim, ce as buildCanvasDocumentExtensions, pt as callCounts, $ as callDrawn, Rt as callHostUnavailable, Bt as callHostUnavailableDetail, re as canEditCanvasGrant, te as canvasDocumentSaveState, Ue as canvasRecoveryKey, H as capabilityNamesFor, Wt as createCallBlockHost, ue as createCanvasDocumentPane, A as createConversationCallDock, be as createConversationFeaturesFor, ae as createHangoutRoomRow, R as createHangoutRoomsSection, Se as createRealtimeCapabilityProvider, fe as createRealtimeIntegrations, qe as createWrappedHangoutRoomsList, Ve as createWrappedLVSHangoutLayout, ge as createWrappedStreamStage, Me as decodeCanvasRecovery, Ne as defaultRoomDrafts, ze as encodeCanvasRecovery, Le as incomingCallTitle, xe as mediaEffectsChangeCount, Be as meetingChatTitle, he as meetingHandPositions, De as meetingRosterProps, We as meetingToolbarItems, D as newestActivityFirst, mt as pageHuddleStart, Ye as slugifyRoomName, ve as useCanvasRecovery, g as useDocumentImageUpload, _e as useMeetingChat, de as useRealtimeCapabilities, Pe as useRealtimeIntegrations, ye as withMeetingHands };
