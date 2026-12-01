import { n as e } from "../Button-DwPf_9pb.js";
import { n as t, t as n } from "../Stack-BPtkNzDm.js";
import { n as r } from "../Text-DyujO08i.js";
import { g as i } from "../MediaIcons-_ai5Til2.js";
import { t as a } from "../Modal-CEcJQMxG.js";
import { t as o } from "../DropdownMenu-BhfFj91k.js";
import { t as s } from "../Switch-DolksIFk.js";
import { C as c, E as l, w as u } from "../BreakoutRoomsPanel-WDQh11Nx.js";
import { n as d, r as f } from "../RecordingConsentNotice-GWXfDSOg.js";
import { i as p, n as m, r as h, t as g } from "../useDocumentImageUpload-BBSqY4cL.js";
import { $ as _, A as v, B as y, C as b, Ct as x, D as S, E as C, F as w, G as T, H as E, I as D, J as O, K as k, L as A, M as j, N as M, O as N, P, Q as F, R as I, S as ee, St as te, T as ne, U as re, V as L, W as R, X as z, Y as ie, Z as ae, _ as oe, _t as B, a as se, at as ce, b as le, bt as V, c as ue, ct as de, d as fe, dt as pe, et as me, f as he, ft as ge, g as _e, gt as H, h as ve, ht as ye, i as be, it as xe, j as U, k as Se, l as Ce, lt as W, m as we, mt as Te, n as Ee, nt as De, o as Oe, ot as ke, p as G, pt as Ae, q as je, r as Me, rt as Ne, s as Pe, st as Fe, t as Ie, tt as Le, u as Re, ut as ze, v as Be, vt as Ve, w as He, wt as Ue, x as We, xt as Ge, y as Ke, yt as qe, z as Je } from "../meeting-rLUcMdta.js";
import { createContext as Ye, useCallback as K, useContext as q, useEffect as J, useLayoutEffect as Xe, useMemo as Y, useRef as X, useState as Z, useSyncExternalStore as Ze } from "react";
import { Fragment as Qe, jsx as Q, jsxs as $ } from "react/jsx-runtime";
import { createPortal as $e } from "react-dom";
//#region src/integrations/realtime/callBlockModel.ts
var et = [], tt = [
	"stage",
	"composer",
	"page",
	"block",
	"pane"
], nt = class {
	claims = [];
	listeners = /* @__PURE__ */ new Set();
	claim(e, t = "page", n = {}) {
		let r = Symbol("call-block-claim");
		return this.claims = [...this.claims, {
			token: r,
			target: e,
			placement: t,
			compact: !!n.compact,
			documents: n.documents ?? et,
			fit: n.fit ?? "width"
		}], this.emit(), () => {
			let e = this.claims.length;
			this.claims = this.claims.filter((e) => e.token !== r), this.claims.length !== e && this.emit();
		};
	}
	top() {
		for (let e of tt) for (let t = this.claims.length - 1; t >= 0; --t) if (this.claims[t].placement === e) return this.claims[t];
		return null;
	}
	current = () => this.top()?.target ?? null;
	placement = () => this.top()?.placement ?? "footer";
	compact = () => this.top()?.compact ?? !1;
	fit = () => this.top()?.fit ?? "width";
	documents = () => this.top()?.documents ?? et;
	pageClaimed = () => this.claims.some((e) => e.placement !== "pane");
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	emit() {
		for (let e of this.listeners) e();
	}
};
function rt(e, t = !1) {
	return e === "stage" ? "stage" : e === "composer" || e === "block" ? "compact" : e === "pane" ? "grid" : "shelf";
}
function it(e) {
	return e > 0 && e < 640;
}
function at(e, t) {
	return t && e !== "idle" && e !== "ringing";
}
function ot(e, t) {
	return at(e, t) && e !== "ended" && e !== "failed";
}
function st(e, t, n) {
	return !e || !at(t, !0) ? !1 : n.some((t) => !!t && (t === e.lobbyName || t === e.channel));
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
function Mt(e) {
	return !e.gatewayConfigured || !e.platformApiUrl ? "Calls are off in this environment" : e.signedIn ? e.connectionState === "connected" ? null : "Connecting to the realtime gateway…" : "Sign in to start a call";
}
function Nt(e) {
	return e.gatewayConfigured ? e.platformApiUrl ? null : "Calls need platform-api: the middleware returned no platformApiUrl (REALTIME_PLATFORM_PUBLIC_URL) and VITE_PLATFORM_API_URL is not set" : "Calls need the realtime gateway: the middleware returned no gatewayUrl and VITE_GATEWAY_URL is not set";
}
function Pt(e) {
	let [t, n] = Z(0);
	return Xe(() => {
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
function Ft(e) {
	try {
		return ft(window.localStorage.getItem(e));
	} catch {
		return ft(null);
	}
}
function It(e, t) {
	try {
		window.localStorage.setItem(e, JSON.stringify(_t(t)));
	} catch {}
}
function Lt(p) {
	let m = Ye(null), h = Ye(null), g = Ye(null), _ = O(p), { LVSProvider: v } = p, y = p.useCallMediaEffects ?? (() => null);
	function b({ kind: u, title: d, selfName: f, selfAvatarUrl: m, initial: h, onJoin: g, onCancel: _, callNoun: v }) {
		let b = l(v), [x, S] = Z(h), C = p.useMediaDevices({ requestOnMount: !1 }), w = p.useAudioVideoSettings({
			preview: x.micOn || x.cameraOn,
			previewAudio: x.micOn,
			previewVideo: x.cameraOn
		}), T = y(), [E, D] = Z(null), O = T?.processStream, k = T?.detach;
		J(() => {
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
		let A = gt(u), [j, M] = Z(A), N = X(!1), P = X({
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
		}, I = X(F);
		I.current = F;
		let ee = X(!0);
		return J(() => {
			if (ee.current) {
				ee.current = !1;
				return;
			}
			N.current = !0, M(null);
		}, [x, w.settings]), J(() => {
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
		}, [A]), /* @__PURE__ */ $(a, {
			open: !0,
			onClose: _,
			ariaLabel: yt(u, b),
			maxWidth: 1e3,
			rawChildren: !0,
			cardClassName: "flex max-h-[90dvh] flex-col gap-5 overflow-hidden border border-border p-5 sm:p-6",
			backdropTestId: "prejoin-backdrop",
			children: [
				/* @__PURE__ */ $(n, {
					justify: "between",
					align: "baseline",
					gap: "md",
					wrap: !1,
					className: "min-w-0 shrink-0 border-b border-border pb-4",
					"data-testid": "prejoin-header",
					children: [/* @__PURE__ */ Q("h2", {
						className: "m-0 shrink-0 text-lg font-semibold text-text-primary",
						children: yt(u, b)
					}), /* @__PURE__ */ Q(r, {
						size: "sm",
						weight: "medium",
						className: "min-w-0 truncate text-right",
						title: d,
						"data-testid": "prejoin-title",
						children: d
					})]
				}),
				/* @__PURE__ */ $(t, {
					gap: "md",
					className: "min-h-0 overflow-y-auto",
					"data-testid": "prejoin-dialog",
					onPointerDownCapture: () => {
						N.current = !0, M(null);
					},
					onKeyDownCapture: () => {
						N.current = !0, M(null);
					},
					children: [/* @__PURE__ */ $(r, {
						size: "xs",
						tone: "secondary",
						children: ["Joining as ", f]
					}), /* @__PURE__ */ Q(G, {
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
						previewControls: /* @__PURE__ */ $(Qe, { children: [
							/* @__PURE__ */ Q(c, {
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
							/* @__PURE__ */ Q(c, {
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
							T && /* @__PURE__ */ $(Qe, { children: [/* @__PURE__ */ $(e, {
								size: "sm",
								variant: "secondary",
								"aria-pressed": T.backgroundMode === "blur",
								onClick: () => T.setBackgroundMode(T.backgroundMode === "blur" ? "none" : "blur"),
								"data-testid": "prejoin-blur",
								children: [/* @__PURE__ */ Q(i, { size: 16 }), "Blur"]
							}), /* @__PURE__ */ Q(o, {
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
				/* @__PURE__ */ $(n, {
					justify: "between",
					align: "center",
					gap: "md",
					wrap: !0,
					className: "shrink-0 border-t border-border pt-4",
					"data-testid": "prejoin-footer",
					children: [/* @__PURE__ */ $(n, {
						gap: "sm",
						align: "center",
						wrap: !1,
						children: [/* @__PURE__ */ Q(s, {
							checked: x.remember,
							onChange: (e) => S((t) => ({
								...t,
								remember: e
							})),
							"aria-label": "Remember and skip this check next time",
							"data-testid": "prejoin-remember"
						}), /* @__PURE__ */ Q(r, {
							size: "xs",
							tone: "secondary",
							children: "Skip device setup next time"
						})]
					}), /* @__PURE__ */ $(n, {
						gap: "sm",
						justify: "end",
						className: "ml-auto",
						children: [/* @__PURE__ */ Q(e, {
							variant: "secondary",
							onClick: _,
							"data-testid": "prejoin-cancel",
							children: u === "accept" ? "Decline" : "Cancel"
						}), /* @__PURE__ */ Q(e, {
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
		let C = l(v), [w, T] = Z(null), E = X(null), D = X(null), O = X(h);
		O.current = h;
		let A = (t, n) => {
			O.current?.(t, n, {
				host: D.current,
				selfId: e?.userId ?? ""
			});
		}, [j, M] = Z(() => Ft(x)), [N, P] = Z(null), F = y && p.useMeeting && N && (!y.enabledFor || y.enabledFor(N.lobbyName)) ? N.lobbyName : null, I = i, ee = Y(() => I?.onMessage ? {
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
		}), R = X(L);
		R.current = L;
		let [z, ie] = Z(null), [ae, oe] = Z(null), B = K((e, t, n) => {
			let r = Ft(x);
			if (!mt(r, e)) {
				M(r), oe({ run: t });
				return;
			}
			ie((i) => i ?? {
				kind: e,
				run: t,
				...n ? { cancel: n } : {},
				initial: r
			});
		}, [x]), se = K((e, t) => pt("start", R.current.phase, !!R.current.call) ? (B("start", (n) => {
			n.start(e, t);
		}), Promise.resolve()) : R.current.start(e, t), [B]), ce = K((e) => {
			let t = R.current;
			return pt("rejoin", t.phase, !!t.call) ? (B("join", (t) => {
				t.rejoin(e);
			}), Promise.resolve()) : t.rejoin(e);
		}, [B]), le = K(() => {
			ie((e) => e ?? {
				kind: "check",
				run: () => {},
				initial: ht(Ft(x))
			});
		}, [x]), V = Y(() => ({
			...L,
			start: se,
			rejoin: ce
		}), [
			L,
			se,
			ce
		]);
		J(() => {
			ae && (ae.run(R.current), oe(null));
		}, [ae]), D.current = V.call?.host ?? D.current, V.phase === "idle" && (D.current = null);
		let ue = X(V.phase);
		ue.current = V.phase;
		let de = X(null), fe = X(null), pe = K((e, t) => {
			if (E.current) return;
			let n = ue.current;
			(n === "idle" || n === "ringing") && (de.current = t ?? null, fe.current = e.lobbyName, T((t) => t && t.lobbyName === e.lobbyName && t.title === e.title && t.channel === e.channel && t.startBlockedReason === e.startBlockedReason ? t : e));
		}, []), me = K((e) => {
			if (E.current) return;
			let t = ue.current;
			(t === "idle" || t === "ringing") && fe.current === e && (fe.current = null, de.current = null, T((t) => t && t.lobbyName === e ? null : t));
		}, []), he = K(() => {
			de.current?.start();
		}, []), ge = X(s);
		ge.current = s;
		let _e = X(c);
		_e.current = c;
		let H = p.useIncomingConversationCalls({
			gateway: i,
			self: {
				userId: e?.userId ?? null,
				...e ? { displayName: e.displayName } : {}
			},
			onAccept: ((e) => {
				E.current = e, fe.current = e.lobbyName, de.current = null, T({
					lobbyName: e.lobbyName,
					title: jt(e, _e.current),
					channel: e.channel
				}), ge.current?.(e);
			})
		}), ve = X(null);
		J(() => {
			let e = E.current;
			!e || w?.lobbyName !== e.lobbyName || ve.current !== e.callId && (ve.current = e.callId, B("accept", (t) => {
				E.current = null, t.accept(e);
			}, () => {
				E.current = null, H.decline(e), me(e.lobbyName);
			}));
		}, [
			w,
			B,
			H,
			me
		]);
		let ye = Mt({
			gatewayConfigured: a,
			platformApiUrl: n,
			signedIn: !!e,
			connectionState: o
		}), be = Nt({
			gatewayConfigured: a,
			platformApiUrl: n
		}), xe = Y(() => e ? {
			userId: e.userId,
			displayName: e.displayName
		} : null, [e?.userId, e?.displayName]), U = w && ot(L.phase, !0) && L.call ? w.lobbyName : null, Se = L.call?.callId ?? null, Ce = U ? String(L.phase) : "";
		J(() => {
			P((e) => U ? e && e.lobbyName === U && e.callId === Se && e.phase === Ce ? e : {
				lobbyName: U,
				callId: Se,
				phase: Ce
			} : null);
		}, [
			U,
			Se,
			Ce
		]);
		let W = _ !== !1 && at(V.phase, !0) ? V.recording ?? null : null, we = f(W?.enabled ? `call-recording:${W.sessionId}` : null), Te = _ ? _.privacyHref : void 0, Ee = _ ? _.privacyLabel : void 0, De = Y(() => W?.enabled && !we.dismissed ? /* @__PURE__ */ Q(d, {
			open: !0,
			kind: "recording",
			placement: "line",
			onDismiss: we.dismiss,
			...Te ? { privacyHref: Te } : {},
			...Ee ? { privacyLabel: Ee } : {}
		}) : null, [
			W?.enabled,
			we.dismissed,
			we.dismiss,
			Te,
			Ee
		]), Oe = Y(() => W?.enabled ? /* @__PURE__ */ Q(d, {
			open: !0,
			kind: "recording",
			placement: "indicator",
			"data-testid": "call-recording-indicator"
		}) : null, [W?.enabled]), ke = Y(() => ({
			call: V,
			recordingNote: De,
			recordingIndicator: Oe,
			callNoun: C,
			lobby: w,
			bind: pe,
			unbind: me,
			startBound: w && de.current ? he : null,
			self: xe,
			tenant: t,
			gatewayConfigured: a,
			connectionState: o,
			platformApiUrl: n,
			unavailableReason: ye,
			unavailableDetail: be,
			checkDevices: le,
			meeting: re
		}), [
			V,
			De,
			Oe,
			C,
			w,
			pe,
			me,
			he,
			xe,
			t,
			a,
			o,
			n,
			ye,
			be,
			le,
			re
		]), G = H.rings[0] ?? null;
		return /* @__PURE__ */ $(m.Provider, {
			value: ke,
			children: [
				/* @__PURE__ */ Q(u, {
					noun: C,
					children: S
				}),
				z && /* @__PURE__ */ Q(b, {
					kind: z.kind,
					title: w?.title ?? `this ${C}`,
					callNoun: C,
					selfName: e?.displayName ?? "",
					selfAvatarUrl: e?.avatarUrl,
					initial: z.initial,
					onCancel: () => {
						let e = z;
						ie(null), e.cancel?.();
					},
					onJoin: (e, t) => {
						let n = z;
						It(x, e), R.current.devices.set({
							...R.current.devices.prefs,
							...t
						}), ie(null), n.kind !== "check" && (M(e), oe({ run: n.run }));
					}
				}),
				G && /* @__PURE__ */ Q(k, {
					ring: G,
					onAccept: () => H.accept(G),
					onDecline: () => H.decline(G)
				})
			]
		});
	}
	function S({ children: e }) {
		let t = q(m), [n, r] = Z(!1), i = !!t?.lobby && ot(t.call.phase, !0);
		J(() => {
			r(i);
		}, [i]);
		let a = Y(() => ({
			open: i && n,
			setOpen: r,
			toggle: () => r((e) => !e)
		}), [i, n]);
		return /* @__PURE__ */ Q(g.Provider, {
			value: a,
			children: e
		});
	}
	function C({ scopeKey: e, videoUrl: t, children: n, ...r }) {
		return /* @__PURE__ */ Q(w, {
			videoUrl: t,
			...r,
			children: n
		}, e);
	}
	function w({ videoUrl: e, children: t, ...n }) {
		let r = X(null);
		e && !r.current && (r.current = e);
		let [i] = Z(() => new nt());
		return /* @__PURE__ */ Q(v, {
			baseUrl: r.current ?? "",
			getAuthToken: St,
			children: /* @__PURE__ */ Q(x, {
				...n,
				children: /* @__PURE__ */ Q(h.Provider, {
					value: i,
					children: /* @__PURE__ */ Q(S, { children: t })
				})
			})
		});
	}
	function T() {
		return q(m);
	}
	function E() {
		return q(g);
	}
	function D(e, t) {
		let n = q(h), r = n ? e(n) : t;
		return Ze(n?.subscribe ?? Ct, r, r);
	}
	function A() {
		return D((e) => e.placement, Tt);
	}
	function j() {
		return D((e) => e.pageClaimed, Et);
	}
	function M(e, t, n = !0, r = {}) {
		let i = q(h), a = !!r.compact, o = r.fit ?? "width", s = JSON.stringify(r.documents ?? []), c = Y(() => JSON.parse(s), [s]);
		Xe(() => i && e && n ? i.claim(e, t, {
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
		let o = q(m), s = q(g), [c, l] = Z(null), u = Pt(c), d = !!o?.lobby && at(o.call.phase, !0), f = e === "stage" ? d && u > 0 : e === "composer" ? u > 0 : e === "pane" || d && !!s?.open && u > 0, p = e === "composer" || e === "stage", h = p && (n || it(u)), _ = M(c, e, f, {
			compact: h,
			...r ? { documents: r } : {},
			...i ? { fit: i } : {}
		}), v = e === "stage" ? "call-stage" : e === "composer" ? "composer-call-dock" : e === "page" ? "page-call-block" : e === "block" ? "shell-call-block" : "call-block-pane";
		return /* @__PURE__ */ Q(t, {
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
		let n = q(m), r = n?.bind, i = n?.unbind, a = X(() => {});
		a.current = t ?? (() => {});
		let o = Y(() => ({ start: () => a.current() }), []), s = e?.lobbyName ?? null, c = e?.title ?? "", l = e?.channel ?? null, u = e?.startBlockedReason;
		J(() => {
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
		]), J(() => {
			if (!(!i || !s)) return () => i(s);
		}, [i, s]);
		let d = !!n && !!s && n.lobby?.lobbyName === s;
		return {
			here: d,
			live: d && !!n && n.call.phase === "idle" && !!n.call.call
		};
	}
	function F(e, t = {}) {
		let n = q(m), r = typeof e == "string" || e === null ? [e] : e, i = r.find((e) => !!e) ?? null, a = t.bind ?? null, o = a ? a.lobbyName === void 0 ? i : a.lobbyName : null, s = a ? a.blockedReason ?? n?.unavailableReason ?? void 0 : void 0, c = P(a && o ? {
			lobbyName: o,
			title: a.title,
			channel: a.channel === void 0 ? o : a.channel,
			...s ? { startBlockedReason: s } : {}
		} : null, () => {
			if (!(s || !n)) {
				if (a?.start) {
					a.start();
					return;
				}
				n.lobby?.lobbyName === o && lt(n.call);
			}
		}), l = t.enabled !== !1 && st(n?.lobby ?? null, n?.call.phase ?? "idle", r);
		return {
			block: l ? /* @__PURE__ */ Q(N, {
				placement: "composer",
				compact: !!t.compact,
				...t.documents ? { documents: t.documents } : {}
			}) : void 0,
			holds: l,
			...c
		};
	}
	function I({ id: e, onOpenPeople: n, onOpenDocument: r, overlay: i, header: a, extras: o, notice: s, recordingConsent: c, dockTestId: l, highlightFor: u }) {
		let d = q(m), f = D((e) => e.current, wt), p = D((e) => e.placement, Tt), h = D((e) => e.compact, Et), g = D((e) => e.documents, Ot), v = D((e) => e.fit, kt), y = !!d?.lobby && at(d.call.phase, !0), b = !!f && p === "composer", x = !!f && p !== "pane", S = rt(f ? p : "footer", h), C = !!f && S === "grid" && v === "contain", w = d?.lobby ?? null, T = d?.meeting?.hands, E = Y(() => {
			if (!T || T.length === 0) return;
			let e = new Map(T.map((e, t) => [e.userId, t + 1]));
			return (t) => e.get(t);
		}, [T]), O = !!f && a != null && !!d?.meeting, k = S !== "grid" && S !== "stage", A = c === !1 || O || k ? null : d?.recordingNote ?? null, j = c === !1 || !k ? null : d?.recordingIndicator ?? null, M = A && s !== void 0 ? /* @__PURE__ */ $(t, {
			gap: "xs",
			children: [A, s]
		}) : A ?? s, N = y && w && d ? /* @__PURE__ */ Q(_, {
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
		return N ? f ? $e(/* @__PURE__ */ $(t, {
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
		}), f) : /* @__PURE__ */ Q(t, {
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
export { C as ACTIVITY_HISTORY_LINES, ge as ALL_REALTIME_CAPABILITIES, de as CONVERSATION_CAPABILITY_NAMES, Be as CapabilityBoundary, Ae as CapabilityGate, Te as DEFAULT_REALTIME_CAPABILITIES, k as IncomingCallToast, g as MAX_ATTACHMENT_BYTES, m as MAX_IMAGE_BYTES, Ie as MeetingChatContext, Ee as MeetingChatTargetSwitch, V as NetworkErrorBoundary, te as NewHangoutRoomDialog, Ne as RealtimeIntegrationsProvider, qe as ReconnectingShim, S as WrappedActivityPanel, G as WrappedAudioVideoSettingsForm, Me as WrappedBreakoutRoomBanner, be as WrappedBreakoutRoomsPanel, we as WrappedCanvasDocument, Se as WrappedChatPanel, Ke as WrappedConnectionPill, W as WrappedConversationSurface, ne as WrappedCursorOverlay, b as WrappedFileUploadDrop, ee as WrappedHangoutLayout, ve as WrappedMediaEffectsPreviewPanel, oe as WrappedMediaEffectsTray, le as WrappedNotificationBell, We as WrappedNotificationCenter, N as WrappedPresencePanel, He as WrappedReactionsOverlay, jt as acceptedRingTitle, h as acceptsDocumentImage, v as adaptActivityEvent, U as adaptActivityEvents, se as adaptBreakoutRooms, j as adaptChatMessage, M as adaptChatMessages, P as adaptFileUploadState, w as adaptFileUploads, D as adaptHangoutParticipant, A as adaptHangoutParticipants, I as adaptMessageReactions, Je as adaptNotification, y as adaptNotifications, L as adaptPresenceEntry, E as adaptPresenceRoster, re as adaptReaction, R as adaptReactions, Ve as applyNetworkShim, ie as buildCanvasDocumentExtensions, ct as callCounts, at as callDrawn, Mt as callHostUnavailable, Nt as callHostUnavailableDetail, ae as canEditCanvasGrant, F as canvasDocumentSaveState, me as canvasRecoveryKey, ze as capabilityNamesFor, Lt as createCallBlockHost, z as createCanvasDocumentPane, O as createConversationCallDock, pe as createConversationFeaturesFor, Ue as createHangoutRoomRow, Ge as createHangoutRoomsSection, ye as createRealtimeCapabilityProvider, xe as createRealtimeIntegrations, B as createWrappedHangoutRoomsList, ke as createWrappedLVSHangoutLayout, Fe as createWrappedStreamStage, Le as decodeCanvasRecovery, Oe as defaultRoomDrafts, De as encodeCanvasRecovery, je as incomingCallTitle, _e as mediaEffectsChangeCount, Pe as meetingChatTitle, ue as meetingHandPositions, Ce as meetingRosterProps, Re as meetingToolbarItems, T as newestActivityFirst, lt as pageHuddleStart, x as slugifyRoomName, _ as useCanvasRecovery, p as useDocumentImageUpload, fe as useMeetingChat, H as useRealtimeCapabilities, ce as useRealtimeIntegrations, he as withMeetingHands };
