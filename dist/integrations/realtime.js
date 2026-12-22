import { n as e } from "../Button-CNs6s-fA.js";
import { n as t, t as n } from "../Stack-BH1bSV8v.js";
import { n as r } from "../Text-CNzUNZwm.js";
import { g as i } from "../MediaIcons-_ai5Til2.js";
import { t as a } from "../Modal-C6NeESe8.js";
import { t as o } from "../DropdownMenu-DIfbQBJz.js";
import { t as s } from "../Switch-DPa1l17s.js";
import { C as c, E as l, w as u } from "../BreakoutRoomsPanel-CpWrP6o5.js";
import { n as d, r as f } from "../RecordingConsentNotice-hYHsRsT3.js";
import { i as p, n as m, r as h, t as g } from "../useDocumentImageUpload-CqdUbMCG.js";
import { $ as _, A as v, B as y, C as b, Ct as x, D as S, E as C, F as w, G as T, H as E, I as D, J as O, K as ee, L as k, M as A, N as j, O as M, P as N, Q as P, R as F, S as te, St as ne, T as re, U as ie, V as I, W as L, X as R, Y as ae, Z as oe, _ as se, _t as z, a as ce, at as le, b as ue, bt as B, c as de, ct as V, d as fe, dt as pe, et as me, f as he, ft as ge, g as _e, gt as H, h as ve, ht as ye, i as be, it as xe, j as Se, k as Ce, l as U, lt as we, m as Te, mt as W, n as Ee, nt as De, o as Oe, ot as ke, p as Ae, pt as je, q as Me, r as Ne, rt as Pe, s as Fe, st as Ie, t as Le, tt as Re, u as ze, ut as Be, v as Ve, vt as He, w as Ue, wt as We, x as Ge, xt as Ke, y as qe, yt as Je, z as Ye } from "../meeting-D2AMS-9C.js";
import { createContext as Xe, useCallback as G, useContext as K, useEffect as q, useLayoutEffect as Ze, useMemo as J, useRef as Y, useState as X, useSyncExternalStore as Qe } from "react";
import { Fragment as $e, jsx as Z, jsxs as Q } from "react/jsx-runtime";
import { createPortal as et } from "react-dom";
//#region src/integrations/realtime/callBlockModel.ts
var tt = [], nt = [
	"stage",
	"composer",
	"page",
	"block",
	"pane"
], rt = class {
	claims = [];
	listeners = /* @__PURE__ */ new Set();
	claim(e, t = "page", n = {}) {
		let r = Symbol("call-block-claim");
		return this.claims = [...this.claims, {
			token: r,
			target: e,
			placement: t,
			compact: !!n.compact,
			documents: n.documents ?? tt,
			fit: n.fit ?? "width"
		}], this.emit(), () => {
			let e = this.claims.length;
			this.claims = this.claims.filter((e) => e.token !== r), this.claims.length !== e && this.emit();
		};
	}
	top() {
		for (let e of nt) for (let t = this.claims.length - 1; t >= 0; --t) if (this.claims[t].placement === e) return this.claims[t];
		return null;
	}
	current = () => this.top()?.target ?? null;
	placement = () => this.top()?.placement ?? "footer";
	compact = () => this.top()?.compact ?? !1;
	fit = () => this.top()?.fit ?? "width";
	documents = () => this.top()?.documents ?? tt;
	pageClaimed = () => this.claims.some((e) => e.placement !== "pane");
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	emit() {
		for (let e of this.listeners) e();
	}
};
function it(e, t = !1) {
	return e === "stage" ? "stage" : e === "composer" || e === "block" ? "compact" : e === "pane" ? "grid" : "shelf";
}
function at(e) {
	return e > 0 && e < 640;
}
function $(e, t) {
	return t && e !== "idle" && e !== "ringing";
}
function ot(e, t) {
	return $(e, t) && e !== "ended" && e !== "failed";
}
function st(e, t, n) {
	return !e || !$(t, !0) ? !1 : n.some((t) => !!t && (t === e.lobbyName || t === e.channel));
}
function ct(e) {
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
function lt(e) {
	return e.phase === "idle" && e.call ? (e.rejoin(), "rejoin") : e.phase === "idle" || e.phase === "ended" || e.phase === "failed" ? (e.start([]), "start") : null;
}
var ut = {
	micOn: !0,
	cameraOn: !0,
	remember: !1
}, dt = 1e4;
function ft(e) {
	if (!e) return ut;
	try {
		let t = JSON.parse(e);
		return !t || typeof t != "object" ? ut : {
			micOn: typeof t.micOn == "boolean" ? t.micOn : ut.micOn,
			cameraOn: typeof t.cameraOn == "boolean" ? t.cameraOn : ut.cameraOn,
			remember: t.remember === !0
		};
	} catch {
		return ut;
	}
}
function pt(e, t, n) {
	return e === "accept" ? "accept" : e === "start" ? t === "idle" || t === "ended" || t === "failed" ? "start" : null : t === "idle" && n ? "join" : null;
}
function mt(e, t) {
	return t === "check" || !e.remember;
}
function ht(e) {
	return {
		...e,
		remember: !1
	};
}
function gt(e) {
	return e === "accept" ? dt : null;
}
function _t(e) {
	return {
		micOn: e.micOn,
		cameraOn: e.cameraOn,
		remember: e.remember
	};
}
function vt(e) {
	return Math.max(0, Math.ceil(e / 1e3));
}
//#endregion
//#region src/integrations/realtime/CallBlockHost.tsx
var yt = (e, t) => e === "start" ? `Start a ${t}` : e === "check" ? "Check your devices" : `Join the ${t}`, bt = (e) => e.charAt(0).toUpperCase() + e.slice(1), xt = "__unbound__", St = () => "", Ct = () => () => {}, wt = () => null, Tt = () => "footer", Et = () => !1, Dt = [], Ot = () => Dt, kt = () => "width", At = "ui.call-prejoin.v1";
function jt(e, t) {
	let n;
	try {
		n = t?.(e);
	} catch {
		n = null;
	}
	return typeof n == "string" && n.trim() ? n.trim() : typeof e.title == "string" && e.title.trim() ? e.title.trim() : e.callerName;
}
function Mt(e, t = {}) {
	return !e.gatewayConfigured || !e.platformApiUrl ? t.audience === "guest" ? Nt : "Calls are off in this environment" : e.signedIn ? e.connectionState === "connected" ? null : t.audience === "guest" ? "The call is still opening…" : "Connecting to the realtime gateway…" : "Sign in to start a call";
}
var Nt = "The video call cannot open right now";
function Pt(e) {
	return e.gatewayConfigured ? e.platformApiUrl ? null : "Calls need platform-api: the middleware returned no platformApiUrl (REALTIME_PLATFORM_PUBLIC_URL) and VITE_PLATFORM_API_URL is not set" : "Calls need the realtime gateway: the middleware returned no gatewayUrl and VITE_GATEWAY_URL is not set";
}
function Ft(e) {
	let [t, n] = X(0);
	return Ze(() => {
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
function It(e) {
	try {
		return ft(window.localStorage.getItem(e));
	} catch {
		return ft(null);
	}
}
function Lt(e, t) {
	try {
		window.localStorage.setItem(e, JSON.stringify(_t(t)));
	} catch {}
}
function Rt(p) {
	let m = Xe(null), h = Xe(null), g = Xe(null), _ = O(p), { LVSProvider: v } = p, y = p.useCallMediaEffects ?? (() => null);
	function b({ kind: u, title: d, selfName: f, selfAvatarUrl: m, initial: h, onJoin: g, onCancel: _, callNoun: v }) {
		let b = l(v), [x, S] = X(h), C = p.useMediaDevices({ requestOnMount: !1 }), w = p.useAudioVideoSettings({
			preview: x.micOn || x.cameraOn,
			previewAudio: x.micOn,
			previewVideo: x.cameraOn
		}), T = y(), [E, D] = X(null), O = T?.processStream, ee = T?.detach;
		q(() => {
			if (!w.previewStream) {
				ee?.(), D(null);
				return;
			}
			D(O?.(w.previewStream) ?? w.previewStream);
		}, [
			w.previewStream,
			O,
			ee,
			T?.outputTrack
		]);
		let k = gt(u), [A, j] = X(k), M = Y(!1), N = Y({
			choice: x,
			settings: w.settings
		});
		N.current = {
			choice: x,
			settings: w.settings
		};
		let P = () => {
			let { choice: e, settings: t } = N.current;
			g(e, {
				...t.microphoneId ? { microphoneId: t.microphoneId } : {},
				...t.cameraId ? { cameraId: t.cameraId } : {},
				...t.speakerId ? { speakerId: t.speakerId } : {}
			});
		}, F = Y(P);
		F.current = P;
		let te = Y(!0);
		return q(() => {
			if (te.current) {
				te.current = !1;
				return;
			}
			M.current = !0, j(null);
		}, [x, w.settings]), q(() => {
			if (k === null) return;
			let e = Date.now(), t = window.setInterval(() => {
				if (M.current) {
					window.clearInterval(t);
					return;
				}
				let n = k - (Date.now() - e);
				if (n <= 0) {
					window.clearInterval(t), F.current();
					return;
				}
				j(n);
			}, 250);
			return () => window.clearInterval(t);
		}, [k]), /* @__PURE__ */ Q(a, {
			open: !0,
			onClose: _,
			ariaLabel: yt(u, b),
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
						children: yt(u, b)
					}), /* @__PURE__ */ Z(r, {
						size: "sm",
						weight: "medium",
						className: "min-w-0 truncate text-right",
						title: d,
						"data-testid": "prejoin-title",
						children: d
					})]
				}),
				/* @__PURE__ */ Q(t, {
					gap: "md",
					className: "min-h-0 overflow-y-auto",
					"data-testid": "prejoin-dialog",
					onPointerDownCapture: () => {
						M.current = !0, j(null);
					},
					onKeyDownCapture: () => {
						M.current = !0, j(null);
					},
					children: [/* @__PURE__ */ Q(r, {
						size: "xs",
						tone: "secondary",
						children: ["Joining as ", f]
					}), /* @__PURE__ */ Z(Ae, {
						devices: C,
						settings: {
							...w,
							previewStream: E
						},
						cameraOn: x.cameraOn,
						selfName: f,
						selfAvatarUrl: m,
						layout: "prejoin",
						callNoun: b,
						"data-testid": "prejoin-devices",
						previewControls: /* @__PURE__ */ Q($e, { children: [
							/* @__PURE__ */ Z(c, {
								kind: "microphone",
								on: x.micOn,
								onToggle: () => S((e) => ({
									...e,
									micOn: !e.micOn
								})),
								devices: C.microphones,
								selectedDeviceId: w.settings.microphoneId,
								onSelectDevice: (e) => w.update({ microphoneId: e }),
								permission: C.permission.microphone,
								level: w.micLevel,
								showLabel: !0,
								"data-testid": "prejoin-mic"
							}),
							/* @__PURE__ */ Z(c, {
								kind: "camera",
								on: x.cameraOn,
								onToggle: () => S((e) => ({
									...e,
									cameraOn: !e.cameraOn
								})),
								devices: C.cameras,
								selectedDeviceId: w.settings.cameraId,
								onSelectDevice: (e) => w.update({ cameraId: e }),
								permission: C.permission.camera,
								showLabel: !0,
								"data-testid": "prejoin-camera"
							}),
							T && /* @__PURE__ */ Q($e, { children: [/* @__PURE__ */ Q(e, {
								size: "sm",
								variant: "secondary",
								"aria-pressed": T.backgroundMode === "blur",
								onClick: () => T.setBackgroundMode(T.backgroundMode === "blur" ? "none" : "blur"),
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
											checked: T.backgroundMode === "none",
											onSelect: () => T.setBackgroundMode("none")
										},
										{
											label: "Blur background",
											checked: T.backgroundMode === "blur",
											onSelect: () => T.setBackgroundMode("blur")
										},
										...T.backgrounds.map((e) => ({
											label: e.label,
											checked: T.backgroundMode === "image" && T.backgroundImageUrl === e.url,
											onSelect: () => {
												T.setBackgroundImageUrl(e.url), T.setBackgroundMode("image");
											}
										}))
									]
								}, {
									label: "Appearance",
									items: T.filters.map((e) => ({
										label: e.label,
										checked: T.filterId === e.id,
										onSelect: () => T.setFilter(e.id)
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
							checked: x.remember,
							onChange: (e) => S((t) => ({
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
							onClick: _,
							"data-testid": "prejoin-cancel",
							children: u === "accept" ? "Decline" : "Cancel"
						}), /* @__PURE__ */ Z(e, {
							onClick: P,
							"data-testid": "prejoin-join",
							children: A === null ? u === "check" ? "Save" : "Join now" : `Join as last time (${vt(A)})`
						})]
					})]
				})
			]
		});
	}
	function x({ self: e, tenant: t, platformApiUrl: n, getIdToken: r, gateway: i, gatewayConfigured: a, connectionState: o, onAccept: s, ringTitle: c, onCallEvent: h, nameFor: g, recordingConsent: _, callNoun: v, meeting: y, preJoinStorageKey: x = At, children: S }) {
		let C = l(v), [w, T] = X(null), E = Y(null), D = Y(null), O = Y(h);
		O.current = h;
		let k = (t, n) => {
			O.current?.(t, n, {
				host: D.current,
				selfId: e?.userId ?? ""
			});
		}, [A, j] = X(() => It(x)), [M, N] = X(null), P = y && p.useMeeting && M && (!y.enabledFor || y.enabledFor(M.lobbyName)) ? M.lobbyName : null, F = i, te = J(() => F?.onMessage ? {
			send: (e) => (F.send ?? F.sendMessage)?.call(F, e),
			onMessage: (e) => F.onMessage(e)
		} : void 0, [F]), ne = P && y && y.chatChannelFor ? y.chatChannelFor(P, M?.callId ?? null) ?? void 0 : void 0, re = p.useMeeting ? p.useMeeting(P, {
			enabled: !!P,
			socket: te,
			roleKey: M ? `${M.callId ?? ""}:${M.phase}` : null,
			...ne ? { chatChannel: ne } : {}
		}) : null, ie = P && re ? re : null, I = p.useConversationCall({
			lobbyName: w?.lobbyName ?? xt,
			...ie?.activeLobby ? { mediaLobby: ie.activeLobby } : {},
			channel: w?.channel ?? null,
			self: e ?? {
				userId: "",
				displayName: ""
			},
			platformApi: {
				baseUrl: n ?? "",
				getIdToken: r
			},
			gateway: i,
			discover: !!w && a,
			initialMedia: {
				micOn: A.micOn,
				cameraOn: A.cameraOn
			},
			...g ? { nameFor: g } : {},
			...h ? {
				onCallStarted: (e) => k("started", e),
				onCallEnded: (e) => k("ended", e),
				onCallMissed: (e) => k("missed", e)
			} : {}
		}), L = Y(I);
		L.current = I;
		let [R, ae] = X(null), [oe, se] = X(null), z = G((e, t, n) => {
			let r = It(x);
			if (!mt(r, e)) {
				j(r), se({ run: t });
				return;
			}
			ae((i) => i ?? {
				kind: e,
				run: t,
				...n ? { cancel: n } : {},
				initial: r
			});
		}, [x]), ce = G((e, t) => pt("start", L.current.phase, !!L.current.call) ? (z("start", (n) => {
			n.start(e, t);
		}), Promise.resolve()) : L.current.start(e, t), [z]), le = G((e) => {
			let t = L.current;
			return pt("rejoin", t.phase, !!t.call) ? (z("join", (t) => {
				t.rejoin(e);
			}), Promise.resolve()) : t.rejoin(e);
		}, [z]), ue = G(() => {
			ae((e) => e ?? {
				kind: "check",
				run: () => {},
				initial: ht(It(x))
			});
		}, [x]), B = J(() => ({
			...I,
			start: ce,
			rejoin: le
		}), [
			I,
			ce,
			le
		]);
		q(() => {
			oe && (oe.run(L.current), se(null));
		}, [oe]), D.current = B.call?.host ?? D.current, B.phase === "idle" && (D.current = null);
		let de = Y(B.phase);
		de.current = B.phase;
		let V = Y(null), fe = Y(null), pe = G((e, t) => {
			if (E.current) return;
			let n = de.current;
			(n === "idle" || n === "ringing") && (V.current = t ?? null, fe.current = e.lobbyName, T((t) => t && t.lobbyName === e.lobbyName && t.title === e.title && t.channel === e.channel && t.startBlockedReason === e.startBlockedReason ? t : e));
		}, []), me = G((e) => {
			if (E.current) return;
			let t = de.current;
			(t === "idle" || t === "ringing") && fe.current === e && (fe.current = null, V.current = null, T((t) => t && t.lobbyName === e ? null : t));
		}, []), he = G(() => {
			V.current?.start();
		}, []), ge = Y(s);
		ge.current = s;
		let _e = Y(c);
		_e.current = c;
		let H = p.useIncomingConversationCalls({
			gateway: i,
			self: {
				userId: e?.userId ?? null,
				...e ? { displayName: e.displayName } : {}
			},
			onAccept: ((e) => {
				E.current = e, fe.current = e.lobbyName, V.current = null, T({
					lobbyName: e.lobbyName,
					title: jt(e, _e.current),
					channel: e.channel
				}), ge.current?.(e);
			})
		}), ve = Y(null);
		q(() => {
			let e = E.current;
			!e || w?.lobbyName !== e.lobbyName || ve.current !== e.callId && (ve.current = e.callId, z("accept", (t) => {
				E.current = null, t.accept(e);
			}, () => {
				E.current = null, H.decline(e), me(e.lobbyName);
			}));
		}, [
			w,
			z,
			H,
			me
		]);
		let ye = Mt({
			gatewayConfigured: a,
			platformApiUrl: n,
			signedIn: !!e,
			connectionState: o
		}), be = Pt({
			gatewayConfigured: a,
			platformApiUrl: n
		}), xe = be !== null, Se = Mt({
			gatewayConfigured: a,
			platformApiUrl: n,
			signedIn: !!e,
			connectionState: o
		}, { audience: "guest" }), Ce = J(() => e ? {
			userId: e.userId,
			displayName: e.displayName
		} : null, [e?.userId, e?.displayName]), U = w && ot(I.phase, !0) && I.call ? w.lobbyName : null, we = I.call?.callId ?? null, Te = U ? String(I.phase) : "";
		q(() => {
			N((e) => U ? e && e.lobbyName === U && e.callId === we && e.phase === Te ? e : {
				lobbyName: U,
				callId: we,
				phase: Te
			} : null);
		}, [
			U,
			we,
			Te
		]);
		let W = _ !== !1 && $(B.phase, !0) ? B.recording ?? null : null, Ee = f(W?.enabled ? `call-recording:${W.sessionId}` : null), De = _ ? _.privacyHref : void 0, Oe = _ ? _.privacyLabel : void 0, ke = J(() => W?.enabled && !Ee.dismissed ? /* @__PURE__ */ Z(d, {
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
		]), Ae = J(() => W?.enabled ? /* @__PURE__ */ Z(d, {
			open: !0,
			kind: "recording",
			placement: "indicator",
			"data-testid": "call-recording-indicator"
		}) : null, [W?.enabled]), je = J(() => ({
			call: B,
			recordingNote: ke,
			recordingIndicator: Ae,
			callNoun: C,
			lobby: w,
			bind: pe,
			unbind: me,
			startBound: w && V.current ? he : null,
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
			meeting: ie
		}), [
			B,
			ke,
			Ae,
			C,
			w,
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
			ie
		]), Me = H.rings[0] ?? null;
		return /* @__PURE__ */ Q(m.Provider, {
			value: je,
			children: [
				/* @__PURE__ */ Z(u, {
					noun: C,
					children: S
				}),
				R && /* @__PURE__ */ Z(b, {
					kind: R.kind,
					title: w?.title ?? `this ${C}`,
					callNoun: C,
					selfName: e?.displayName ?? "",
					selfAvatarUrl: e?.avatarUrl,
					initial: R.initial,
					onCancel: () => {
						let e = R;
						ae(null), e.cancel?.();
					},
					onJoin: (e, t) => {
						let n = R;
						Lt(x, e), L.current.devices.set({
							...L.current.devices.prefs,
							...t
						}), ae(null), n.kind !== "check" && (j(e), se({ run: n.run }));
					}
				}),
				Me && /* @__PURE__ */ Z(ee, {
					ring: Me,
					onAccept: () => H.accept(Me),
					onDecline: () => H.decline(Me)
				})
			]
		});
	}
	function S({ children: e }) {
		let t = K(m), [n, r] = X(!1), i = !!t?.lobby && ot(t.call.phase, !0);
		q(() => {
			r(i);
		}, [i]);
		let a = J(() => ({
			open: i && n,
			setOpen: r,
			toggle: () => r((e) => !e)
		}), [i, n]);
		return /* @__PURE__ */ Z(g.Provider, {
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
		let [i] = X(() => new rt());
		return /* @__PURE__ */ Z(v, {
			baseUrl: r.current ?? "",
			getAuthToken: St,
			children: /* @__PURE__ */ Z(x, {
				...n,
				children: /* @__PURE__ */ Z(h.Provider, {
					value: i,
					children: /* @__PURE__ */ Z(S, { children: t })
				})
			})
		});
	}
	function T() {
		return K(m);
	}
	function E() {
		return K(g);
	}
	function D(e, t) {
		let n = K(h), r = n ? e(n) : t;
		return Qe(n?.subscribe ?? Ct, r, r);
	}
	function k() {
		return D((e) => e.placement, Tt);
	}
	function A() {
		return D((e) => e.pageClaimed, Et);
	}
	function j(e, t, n = !0, r = {}) {
		let i = K(h), a = !!r.compact, o = r.fit ?? "width", s = JSON.stringify(r.documents ?? []), c = J(() => JSON.parse(s), [s]);
		Ze(() => i && e && n ? i.claim(e, t, {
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
		let l = D((e) => e.current, wt);
		return !!e && l === e;
	}
	function M({ placement: e, compact: n = !1, documents: r, fit: i, className: a }) {
		let o = K(m), s = K(g), [c, l] = X(null), u = Ft(c), d = !!o?.lobby && $(o.call.phase, !0), f = e === "stage" ? d && u > 0 : e === "composer" ? u > 0 : e === "pane" || d && !!s?.open && u > 0, p = e === "composer" || e === "stage", h = p && (n || at(u)), _ = j(c, e, f, {
			compact: h,
			...r ? { documents: r } : {},
			...i ? { fit: i } : {}
		}), v = e === "stage" ? "call-stage" : e === "composer" ? "composer-call-dock" : e === "page" ? "page-call-block" : e === "block" ? "shell-call-block" : "call-block-pane";
		return /* @__PURE__ */ Z(t, {
			ref: l,
			gap: "none",
			className: a ?? (e === "composer" ? "min-w-0" : "shrink-0 min-w-0"),
			"aria-label": bt(o?.callNoun ?? "huddle"),
			"data-testid": v,
			"data-holds-media": _ ? "true" : "false",
			...p ? { "data-compact": h ? "true" : "false" } : {}
		});
	}
	function N(e, t) {
		let n = K(m), r = n?.bind, i = n?.unbind, a = Y(() => {});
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
	function P(e, t = {}) {
		let n = K(m), r = typeof e == "string" || e === null ? [e] : e, i = r.find((e) => !!e) ?? null, a = t.bind ?? null, o = a ? a.lobbyName === void 0 ? i : a.lobbyName : null, s = t.audience === "guest" ? n?.guestUnavailableReason : n?.unavailableReason, c = a ? a.blockedReason ?? s ?? void 0 : void 0, l = N(a && o ? {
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
				n.lobby?.lobbyName === o && lt(n.call);
			}
		}), u = t.enabled !== !1 && st(n?.lobby ?? null, n?.call.phase ?? "idle", r);
		return {
			block: u ? /* @__PURE__ */ Z(M, {
				placement: "composer",
				compact: !!t.compact,
				...t.documents ? { documents: t.documents } : {}
			}) : void 0,
			holds: u,
			...l
		};
	}
	function F({ id: e, onOpenPeople: n, onOpenDocument: r, overlay: i, header: a, extras: o, notice: s, recordingConsent: c, dockTestId: l, highlightFor: u, voices: d }) {
		let f = K(m), p = D((e) => e.current, wt), h = D((e) => e.placement, Tt), g = D((e) => e.compact, Et), v = D((e) => e.documents, Ot), y = D((e) => e.fit, kt), b = !!f?.lobby && $(f.call.phase, !0), x = !!p && h === "composer", S = !!p && h !== "pane", C = it(p ? h : "footer", g), w = !!p && C === "grid" && y === "contain", T = f?.lobby ?? null, E = f?.meeting?.hands, O = J(() => {
			if (!E || E.length === 0) return;
			let e = new Map(E.map((e, t) => [e.userId, t + 1]));
			return (t) => e.get(t);
		}, [E]), ee = !!p && a != null && !!f?.meeting, k = C !== "grid" && C !== "stage", A = c === !1 || ee || k ? null : f?.recordingNote ?? null, j = c === !1 || !k ? null : f?.recordingIndicator ?? null, M = A && s !== void 0 ? /* @__PURE__ */ Q(t, {
			gap: "xs",
			children: [A, s]
		}) : A ?? s, N = b && T && f ? /* @__PURE__ */ Z(_, {
			call: f.call,
			title: T.title,
			onOpenPeople: () => n?.(T, f.tenant),
			selfName: f.self?.displayName ?? "",
			compact: !S || g,
			...S && !g ? { tileSize: "lg" } : {},
			...x && v.length ? {
				documents: v.map((e) => ({
					id: e.id,
					title: e.title
				})),
				onDocumentClick: (e) => {
					let t = v.find((t) => t.id === e);
					t && r?.(t);
				}
			} : {},
			layout: C,
			...w ? { fit: "contain" } : {},
			...O ? { handFor: O } : {},
			...u ? { highlightFor: u } : {},
			...d ? { voices: d } : {},
			...o === void 0 ? {} : { extras: o },
			...M == null ? {} : { notice: M },
			...j ? { metaAside: j } : {},
			"data-testid": l ? l(T, f.tenant) : "conversation-call-dock"
		}) : null;
		return N ? p ? et(/* @__PURE__ */ Q(t, {
			gap: "none",
			className: h === "stage" ? "relative h-full min-h-0" : w ? "relative min-h-0 flex-1" : "relative",
			"data-testid": "shell-call-media",
			"data-placement": h,
			"data-layout": C,
			"data-expanded": "true",
			children: [
				a,
				N,
				i
			]
		}), p) : /* @__PURE__ */ Z(t, {
			id: e,
			gap: "none",
			className: "hidden",
			"data-testid": "shell-call-media",
			"data-placement": "footer",
			"data-layout": C,
			"data-expanded": "false",
			children: N
		}) : null;
	}
	return {
		CallHostProvider: C,
		CallMediaOutlet: F,
		CallBlock: M,
		PreJoinDialog: b,
		ConversationCallDock: _,
		useCallHost: T,
		useCallBlock: P,
		useCallLobby: N,
		useCallMediaPanel: E,
		useCallBlockPlacement: k,
		useCallBlockPageClaimed: A,
		useClaimCallBlock: j
	};
}
//#endregion
export { C as ACTIVITY_HISTORY_LINES, ge as ALL_REALTIME_CAPABILITIES, Nt as CALL_UNAVAILABLE_GUEST_REASON, V as CONVERSATION_CAPABILITY_NAMES, Ve as CapabilityBoundary, je as CapabilityGate, W as DEFAULT_REALTIME_CAPABILITIES, ee as IncomingCallToast, g as MAX_ATTACHMENT_BYTES, m as MAX_IMAGE_BYTES, Le as MeetingChatContext, Ee as MeetingChatTargetSwitch, B as NetworkErrorBoundary, ne as NewHangoutRoomDialog, Pe as RealtimeIntegrationsProvider, Je as ReconnectingShim, S as WrappedActivityPanel, Ae as WrappedAudioVideoSettingsForm, Ne as WrappedBreakoutRoomBanner, be as WrappedBreakoutRoomsPanel, Te as WrappedCanvasDocument, Ce as WrappedChatPanel, qe as WrappedConnectionPill, we as WrappedConversationSurface, re as WrappedCursorOverlay, b as WrappedFileUploadDrop, te as WrappedHangoutLayout, ve as WrappedMediaEffectsPreviewPanel, se as WrappedMediaEffectsTray, ue as WrappedNotificationBell, Ge as WrappedNotificationCenter, M as WrappedPresencePanel, Ue as WrappedReactionsOverlay, jt as acceptedRingTitle, h as acceptsDocumentImage, v as adaptActivityEvent, Se as adaptActivityEvents, ce as adaptBreakoutRooms, A as adaptChatMessage, j as adaptChatMessages, N as adaptFileUploadState, w as adaptFileUploads, D as adaptHangoutParticipant, k as adaptHangoutParticipants, F as adaptMessageReactions, Ye as adaptNotification, y as adaptNotifications, I as adaptPresenceEntry, E as adaptPresenceRoster, ie as adaptReaction, L as adaptReactions, He as applyNetworkShim, ae as buildCanvasDocumentExtensions, ct as callCounts, $ as callDrawn, Mt as callHostUnavailable, Pt as callHostUnavailableDetail, oe as canEditCanvasGrant, P as canvasDocumentSaveState, me as canvasRecoveryKey, Be as capabilityNamesFor, Rt as createCallBlockHost, R as createCanvasDocumentPane, O as createConversationCallDock, pe as createConversationFeaturesFor, We as createHangoutRoomRow, Ke as createHangoutRoomsSection, ye as createRealtimeCapabilityProvider, xe as createRealtimeIntegrations, z as createWrappedHangoutRoomsList, ke as createWrappedLVSHangoutLayout, Ie as createWrappedStreamStage, Re as decodeCanvasRecovery, Oe as defaultRoomDrafts, De as encodeCanvasRecovery, Me as incomingCallTitle, _e as mediaEffectsChangeCount, Fe as meetingChatTitle, de as meetingHandPositions, U as meetingRosterProps, ze as meetingToolbarItems, T as newestActivityFirst, lt as pageHuddleStart, x as slugifyRoomName, _ as useCanvasRecovery, p as useDocumentImageUpload, fe as useMeetingChat, H as useRealtimeCapabilities, le as useRealtimeIntegrations, he as withMeetingHands };
