import { n as e } from "../Button-DwPf_9pb.js";
import { n as t, t as n } from "../Stack-BPtkNzDm.js";
import { n as r } from "../Text-DyujO08i.js";
import { g as i } from "../MediaIcons-_ai5Til2.js";
import { t as a } from "../Modal-CEcJQMxG.js";
import { t as o } from "../DropdownMenu-BhfFj91k.js";
import { t as s } from "../Switch-DolksIFk.js";
import { C as c, E as l, w as u } from "../BreakoutRoomsPanel-BPDVoijn.js";
import { n as d, r as f } from "../RecordingConsentNotice-Bg_G5wlY.js";
import { i as p, n as m, r as h, t as g } from "../useDocumentImageUpload-LflhmO4N.js";
import { $ as _, A as v, B as y, C as b, Ct as x, D as S, E as C, F as w, G as T, H as E, I as D, J as O, K as k, L as A, M as j, N as M, O as N, P, Q as F, R as I, S as ee, St as te, T as ne, U as re, V as L, W as R, X as ie, Y as ae, Z as oe, _ as se, _t as z, a as ce, at as le, b as ue, bt as B, c as de, ct as V, d as fe, dt as pe, et as me, f as he, ft as ge, g as _e, gt as H, h as ve, ht as ye, i as be, it as xe, j as Se, k as Ce, l as U, lt as we, m as Te, mt as W, n as Ee, nt as De, o as Oe, ot as ke, p as Ae, pt as je, q as Me, r as Ne, rt as Pe, s as Fe, st as Ie, t as Le, tt as Re, u as ze, ut as Be, v as Ve, vt as He, w as Ue, wt as We, x as Ge, xt as Ke, y as qe, yt as Je, z as Ye } from "../meeting-DJ2ncmre.js";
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
		}), T = y(), [E, D] = X(null), O = T?.processStream, k = T?.detach;
		q(() => {
			if (!w.previewStream) {
				k?.(), D(null);
				return;
			}
			D(O?.(w.previewStream) ?? w.previewStream);
		}, [
			w.previewStream,
			O,
			k,
			T?.outputTrack
		]);
		let A = gt(u), [j, M] = X(A), N = Y(!1), P = Y({
			choice: x,
			settings: w.settings
		});
		P.current = {
			choice: x,
			settings: w.settings
		};
		let F = () => {
			let { choice: e, settings: t } = P.current;
			g(e, {
				...t.microphoneId ? { microphoneId: t.microphoneId } : {},
				...t.cameraId ? { cameraId: t.cameraId } : {},
				...t.speakerId ? { speakerId: t.speakerId } : {}
			});
		}, I = Y(F);
		I.current = F;
		let ee = Y(!0);
		return q(() => {
			if (ee.current) {
				ee.current = !1;
				return;
			}
			N.current = !0, M(null);
		}, [x, w.settings]), q(() => {
			if (A === null) return;
			let e = Date.now(), t = window.setInterval(() => {
				if (N.current) {
					window.clearInterval(t);
					return;
				}
				let n = A - (Date.now() - e);
				if (n <= 0) {
					window.clearInterval(t), I.current();
					return;
				}
				M(n);
			}, 250);
			return () => window.clearInterval(t);
		}, [A]), /* @__PURE__ */ Q(a, {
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
						N.current = !0, M(null);
					},
					onKeyDownCapture: () => {
						N.current = !0, M(null);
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
							onClick: F,
							"data-testid": "prejoin-join",
							children: j === null ? u === "check" ? "Save" : "Join now" : `Join as last time (${vt(j)})`
						})]
					})]
				})
			]
		});
	}
	function x({ self: e, tenant: t, platformApiUrl: n, getIdToken: r, gateway: i, gatewayConfigured: a, connectionState: o, onAccept: s, ringTitle: c, onCallEvent: h, nameFor: g, recordingConsent: _, callNoun: v, meeting: y, preJoinStorageKey: x = At, children: S }) {
		let C = l(v), [w, T] = X(null), E = Y(null), D = Y(null), O = Y(h);
		O.current = h;
		let A = (t, n) => {
			O.current?.(t, n, {
				host: D.current,
				selfId: e?.userId ?? ""
			});
		}, [j, M] = X(() => It(x)), [N, P] = X(null), F = y && p.useMeeting && N && (!y.enabledFor || y.enabledFor(N.lobbyName)) ? N.lobbyName : null, I = i, ee = J(() => I?.onMessage ? {
			send: (e) => (I.send ?? I.sendMessage)?.call(I, e),
			onMessage: (e) => I.onMessage(e)
		} : void 0, [I]), te = F && y && y.chatChannelFor ? y.chatChannelFor(F, N?.callId ?? null) ?? void 0 : void 0, ne = p.useMeeting ? p.useMeeting(F, {
			enabled: !!F,
			socket: ee,
			roleKey: N ? `${N.callId ?? ""}:${N.phase}` : null,
			...te ? { chatChannel: te } : {}
		}) : null, re = F && ne ? ne : null, L = p.useConversationCall({
			lobbyName: w?.lobbyName ?? xt,
			...re?.activeLobby ? { mediaLobby: re.activeLobby } : {},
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
				micOn: j.micOn,
				cameraOn: j.cameraOn
			},
			...g ? { nameFor: g } : {},
			...h ? {
				onCallStarted: (e) => A("started", e),
				onCallEnded: (e) => A("ended", e),
				onCallMissed: (e) => A("missed", e)
			} : {}
		}), R = Y(L);
		R.current = L;
		let [ie, ae] = X(null), [oe, se] = X(null), z = G((e, t, n) => {
			let r = It(x);
			if (!mt(r, e)) {
				M(r), se({ run: t });
				return;
			}
			ae((i) => i ?? {
				kind: e,
				run: t,
				...n ? { cancel: n } : {},
				initial: r
			});
		}, [x]), ce = G((e, t) => pt("start", R.current.phase, !!R.current.call) ? (z("start", (n) => {
			n.start(e, t);
		}), Promise.resolve()) : R.current.start(e, t), [z]), le = G((e) => {
			let t = R.current;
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
		} : null, [e?.userId, e?.displayName]), U = w && ot(L.phase, !0) && L.call ? w.lobbyName : null, we = L.call?.callId ?? null, Te = U ? String(L.phase) : "";
		q(() => {
			P((e) => U ? e && e.lobbyName === U && e.callId === we && e.phase === Te ? e : {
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
			meeting: re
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
			re
		]), Me = H.rings[0] ?? null;
		return /* @__PURE__ */ Q(m.Provider, {
			value: je,
			children: [
				/* @__PURE__ */ Z(u, {
					noun: C,
					children: S
				}),
				ie && /* @__PURE__ */ Z(b, {
					kind: ie.kind,
					title: w?.title ?? `this ${C}`,
					callNoun: C,
					selfName: e?.displayName ?? "",
					selfAvatarUrl: e?.avatarUrl,
					initial: ie.initial,
					onCancel: () => {
						let e = ie;
						ae(null), e.cancel?.();
					},
					onJoin: (e, t) => {
						let n = ie;
						Lt(x, e), R.current.devices.set({
							...R.current.devices.prefs,
							...t
						}), ae(null), n.kind !== "check" && (M(e), se({ run: n.run }));
					}
				}),
				Me && /* @__PURE__ */ Z(k, {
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
	function A() {
		return D((e) => e.placement, Tt);
	}
	function j() {
		return D((e) => e.pageClaimed, Et);
	}
	function M(e, t, n = !0, r = {}) {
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
	function N({ placement: e, compact: n = !1, documents: r, fit: i, className: a }) {
		let o = K(m), s = K(g), [c, l] = X(null), u = Ft(c), d = !!o?.lobby && $(o.call.phase, !0), f = e === "stage" ? d && u > 0 : e === "composer" ? u > 0 : e === "pane" || d && !!s?.open && u > 0, p = e === "composer" || e === "stage", h = p && (n || at(u)), _ = M(c, e, f, {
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
	function P(e, t) {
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
	function F(e, t = {}) {
		let n = K(m), r = typeof e == "string" || e === null ? [e] : e, i = r.find((e) => !!e) ?? null, a = t.bind ?? null, o = a ? a.lobbyName === void 0 ? i : a.lobbyName : null, s = t.audience === "guest" ? n?.guestUnavailableReason : n?.unavailableReason, c = a ? a.blockedReason ?? s ?? void 0 : void 0, l = P(a && o ? {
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
			block: u ? /* @__PURE__ */ Z(N, {
				placement: "composer",
				compact: !!t.compact,
				...t.documents ? { documents: t.documents } : {}
			}) : void 0,
			holds: u,
			...l
		};
	}
	function I({ id: e, onOpenPeople: n, onOpenDocument: r, overlay: i, header: a, extras: o, notice: s, recordingConsent: c, dockTestId: l, highlightFor: u }) {
		let d = K(m), f = D((e) => e.current, wt), p = D((e) => e.placement, Tt), h = D((e) => e.compact, Et), g = D((e) => e.documents, Ot), v = D((e) => e.fit, kt), y = !!d?.lobby && $(d.call.phase, !0), b = !!f && p === "composer", x = !!f && p !== "pane", S = it(f ? p : "footer", h), C = !!f && S === "grid" && v === "contain", w = d?.lobby ?? null, T = d?.meeting?.hands, E = J(() => {
			if (!T || T.length === 0) return;
			let e = new Map(T.map((e, t) => [e.userId, t + 1]));
			return (t) => e.get(t);
		}, [T]), O = !!f && a != null && !!d?.meeting, k = S !== "grid" && S !== "stage", A = c === !1 || O || k ? null : d?.recordingNote ?? null, j = c === !1 || !k ? null : d?.recordingIndicator ?? null, M = A && s !== void 0 ? /* @__PURE__ */ Q(t, {
			gap: "xs",
			children: [A, s]
		}) : A ?? s, N = y && w && d ? /* @__PURE__ */ Z(_, {
			call: d.call,
			title: w.title,
			onOpenPeople: () => n?.(w, d.tenant),
			selfName: d.self?.displayName ?? "",
			compact: !x || h,
			...x && !h ? { tileSize: "lg" } : {},
			...b && g.length ? {
				documents: g.map((e) => ({
					id: e.id,
					title: e.title
				})),
				onDocumentClick: (e) => {
					let t = g.find((t) => t.id === e);
					t && r?.(t);
				}
			} : {},
			layout: S,
			...C ? { fit: "contain" } : {},
			...E ? { handFor: E } : {},
			...u ? { highlightFor: u } : {},
			...o === void 0 ? {} : { extras: o },
			...M == null ? {} : { notice: M },
			...j ? { metaAside: j } : {},
			"data-testid": l ? l(w, d.tenant) : "conversation-call-dock"
		}) : null;
		return N ? f ? et(/* @__PURE__ */ Q(t, {
			gap: "none",
			className: p === "stage" ? "relative h-full min-h-0" : C ? "relative min-h-0 flex-1" : "relative",
			"data-testid": "shell-call-media",
			"data-placement": p,
			"data-layout": S,
			"data-expanded": "true",
			children: [
				a,
				N,
				i
			]
		}), f) : /* @__PURE__ */ Z(t, {
			id: e,
			gap: "none",
			className: "hidden",
			"data-testid": "shell-call-media",
			"data-placement": "footer",
			"data-layout": S,
			"data-expanded": "false",
			children: N
		}) : null;
	}
	return {
		CallHostProvider: C,
		CallMediaOutlet: I,
		CallBlock: N,
		PreJoinDialog: b,
		ConversationCallDock: _,
		useCallHost: T,
		useCallBlock: F,
		useCallLobby: P,
		useCallMediaPanel: E,
		useCallBlockPlacement: A,
		useCallBlockPageClaimed: j,
		useClaimCallBlock: M
	};
}
//#endregion
export { C as ACTIVITY_HISTORY_LINES, ge as ALL_REALTIME_CAPABILITIES, Nt as CALL_UNAVAILABLE_GUEST_REASON, V as CONVERSATION_CAPABILITY_NAMES, Ve as CapabilityBoundary, je as CapabilityGate, W as DEFAULT_REALTIME_CAPABILITIES, k as IncomingCallToast, g as MAX_ATTACHMENT_BYTES, m as MAX_IMAGE_BYTES, Le as MeetingChatContext, Ee as MeetingChatTargetSwitch, B as NetworkErrorBoundary, te as NewHangoutRoomDialog, Pe as RealtimeIntegrationsProvider, Je as ReconnectingShim, S as WrappedActivityPanel, Ae as WrappedAudioVideoSettingsForm, Ne as WrappedBreakoutRoomBanner, be as WrappedBreakoutRoomsPanel, Te as WrappedCanvasDocument, Ce as WrappedChatPanel, qe as WrappedConnectionPill, we as WrappedConversationSurface, ne as WrappedCursorOverlay, b as WrappedFileUploadDrop, ee as WrappedHangoutLayout, ve as WrappedMediaEffectsPreviewPanel, se as WrappedMediaEffectsTray, ue as WrappedNotificationBell, Ge as WrappedNotificationCenter, N as WrappedPresencePanel, Ue as WrappedReactionsOverlay, jt as acceptedRingTitle, h as acceptsDocumentImage, v as adaptActivityEvent, Se as adaptActivityEvents, ce as adaptBreakoutRooms, j as adaptChatMessage, M as adaptChatMessages, P as adaptFileUploadState, w as adaptFileUploads, D as adaptHangoutParticipant, A as adaptHangoutParticipants, I as adaptMessageReactions, Ye as adaptNotification, y as adaptNotifications, L as adaptPresenceEntry, E as adaptPresenceRoster, re as adaptReaction, R as adaptReactions, He as applyNetworkShim, ae as buildCanvasDocumentExtensions, ct as callCounts, $ as callDrawn, Mt as callHostUnavailable, Pt as callHostUnavailableDetail, oe as canEditCanvasGrant, F as canvasDocumentSaveState, me as canvasRecoveryKey, Be as capabilityNamesFor, Rt as createCallBlockHost, ie as createCanvasDocumentPane, O as createConversationCallDock, pe as createConversationFeaturesFor, We as createHangoutRoomRow, Ke as createHangoutRoomsSection, ye as createRealtimeCapabilityProvider, xe as createRealtimeIntegrations, z as createWrappedHangoutRoomsList, ke as createWrappedLVSHangoutLayout, Ie as createWrappedStreamStage, Re as decodeCanvasRecovery, Oe as defaultRoomDrafts, De as encodeCanvasRecovery, Me as incomingCallTitle, _e as mediaEffectsChangeCount, Fe as meetingChatTitle, de as meetingHandPositions, U as meetingRosterProps, ze as meetingToolbarItems, T as newestActivityFirst, lt as pageHuddleStart, x as slugifyRoomName, _ as useCanvasRecovery, p as useDocumentImageUpload, fe as useMeetingChat, H as useRealtimeCapabilities, le as useRealtimeIntegrations, he as withMeetingHands };
