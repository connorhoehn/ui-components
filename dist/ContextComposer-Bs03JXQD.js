import { t as e } from "./rolldown-runtime-Dy4uBu1J.js";
import { f as t, n, t as r } from "./Button-DwPf_9pb.js";
import { t as i } from "./IconButton-BmDqeC-b.js";
import { S as a, c as o, m as s } from "./Icons-DmqMEcux.js";
import { t as ee } from "./Banner-Cm2vSbjx.js";
import { t as te } from "./DropdownMenu-Dgz0lLRW.js";
import { i as ne } from "./DecisionPath-C1vZwuUb.js";
import { t as re } from "./QuoteBlock-nEnmOQxg.js";
import { i as ie } from "./composerSendError-CiAgI44r.js";
import { a as ae, i as oe, r as c } from "./composerContext-BLn1-Nao.js";
import { i as se, t as ce } from "./FloatingComposerDock-DWGsFjIv.js";
import { r as le } from "./RichChatComposer-CNs8G5Mk.js";
import { useCallback as l, useId as ue, useMemo as de, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
//#region src/components/social/ContextComposer.tsx
var h = /* @__PURE__ */ e({
	ContextComposer: () => g,
	ContextComposerBase: () => _,
	default: () => g
});
function fe(e) {
	return typeof e == "string" || e === void 0 ? ae(e ?? "") : e;
}
function pe(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
function me(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var he = [], ge = { conversation: "bg-transparent [--dock-inset:0px]" };
function g(e) {
	let { context: t, presentation: n = "compact", onShellCommand: r, agentUnavailableReason: i, chatAvailable: a } = e, o = de(() => c(t, {
		terminal: !!r,
		...a === void 0 ? {} : { chat: a },
		...i ? { agentUnavailableReason: i } : {}
	}), [
		t,
		r,
		a,
		i
	]);
	return /* @__PURE__ */ p(_, {
		...e,
		look: {
			preset: o,
			toolbar: e.toolbar ?? (n === "prompt" ? "prompt" : "editor"),
			density: n === "compact" ? "compact" : "comfortable",
			collapseWhenIdle: !0,
			passModes: !0,
			singleModeLabel: !0,
			presentation: n === "prompt" ? "prompt" : "card",
			className: ge[t.kind]
		}
	});
}
function _({ look: e, context: c, mode: h, defaultMode: ge, onModeChange: g, modes: _, disabledModes: _e, modeUnavailableReasons: ve, placeholder: v, modePlaceholders: ye, modeHints: be, hints: xe, submitLabel: Se, submitDisabledReason: Ce, contextChip: y = !0, onRemoveContext: b, references: we, onRemoveReference: x, commands: S, onCommand: Te, workflows: Ee, onWorkflow: C, workflowSubmitLabel: De = "Prepare run", onSearchPeople: Oe, mentionMembers: ke, onMentionNonMember: Ae, onSearchDocuments: je, documentMenu: Me, allowAttachments: Ne = !0, allowEmoji: Pe = !0, onRequestLink: Fe, privacy: Ie, onPrivacyChange: Le, privacyLabels: Re, sendOptions: ze, onSendOption: Be, onShareDocument: Ve, shareDocumentTestId: He, offline: Ue, onMakeDeck: We, makeDeckLabel: Ge = "Make a deck from this page", makeDeckTestId: Ke, moreActions: qe, moreActionsLabel: Je = "Page actions", dock: w, above: T, foldingAbove: E, header: D, headerFolds: Ye = !1, strip: O, task: k, reply: A, replacement: j, modelUnavailable: Xe, toolbarExtras: Ze, submitLead: Qe, modeRowEnd: $e, modeRowEndOnIdle: et, modeLabels: M, acceptFiles: tt, maxFileSize: nt, onFileError: rt, modeRowStart: it, sendWithReferencesOnly: at, referencesAction: ot, referenceDrop: st, processes: ct, onQuickOpen: lt, onShellCommand: ut, draft: dt, onDraftChange: ft, defaultDraft: pt, draftKey: mt, onSend: N, identity: ht, expanded: gt, collapsible: _t = !1, collapsedLabel: vt, responsive: yt, working: bt, console: xt = !0, disabled: St, readOnly: Ct, status: wt, suggestions: Tt, onSuggestion: Et, suggestionsVisible: Dt, maxInputHeight: Ot, composerRef: kt, label: At, inputLabel: jt = "Message", className: Mt, "data-testid": P = "context-composer", composerTestId: Nt }) {
	let { preset: F } = e, I = F.features, L = mt ?? `${c.kind}:${c.id}`, R = _ ?? F.modes, z = _e ?? F.disabledModes.filter((e) => R.includes(e)), [Pt, Ft] = d(() => {
		let e = ge ?? F.defaultMode;
		return R.includes(e) ? e : R.find((e) => !z.includes(e)) ?? e;
	}), B = h ?? Pt, It = l((e) => {
		h === void 0 && Ft(e), g?.(e);
	}, [h, g]), [Lt, Rt] = d(() => fe(pt)), [zt, Bt] = d(0), [Vt, Ht] = d(L), [Ut, Wt] = d(!1), [Gt, V] = d(!1), H = ue(), Kt = u(null), U = _t && Gt && !j && !D;
	Vt !== L && (Ht(L), Rt(fe(pt)), Bt(0), Wt(!1), V(!1));
	let W = dt !== void 0, G = W ? dt : Lt, K = u(G);
	K.current = G;
	let q = l((e, t) => {
		W || Rt(e), ft?.(e, t);
	}, [W, ft]), J = I.workflows && Ee ? Ee : he, Y = I.workflowCommand, qt = l((e) => {
		if (C) {
			C(e);
			return;
		}
		let t = J.find((t) => t.id === e), n = Y && t ? {
			html: `<p>${me(`${Y} ${t.label} `)}</p>`,
			files: K.current?.files ?? [],
			command: {
				trigger: Y,
				argument: {
					id: t.id,
					label: t.label,
					...t.description ? { hint: t.description } : {}
				}
			}
		} : ae(`/${e} `);
		q(n, K.current), Bt((e) => e + 1);
	}, [
		C,
		J,
		Y,
		q
	]), X = de(() => {
		if (!Y || J.length === 0 || S?.some((e) => e.trigger === Y)) return S;
		let e = {
			trigger: Y,
			label: "Run a workflow",
			hint: "pick a workflow, then say what it should do",
			icon: /* @__PURE__ */ p(o, {
				size: 14,
				"aria-hidden": !0
			}),
			argument: {
				placeholder: "Choose a workflow",
				search: (e) => J.filter((t) => !t.disabled && t.label.toLowerCase().includes(e.trim().toLowerCase())).map((e) => ({
					id: e.id,
					label: e.label,
					...e.description ? { hint: e.description } : {}
				}))
			}
		};
		return [...S ?? [], e];
	}, [
		S,
		J,
		Y
	]), Jt = G?.html?.replace(/<[^>]*>/g, "").trimStart() ?? "", Yt = !!Y && J.length > 0 && (G?.command?.trigger === Y || Jt.toLowerCase().startsWith(`${Y} `)), Z = u(null), Xt = l((e) => {
		Z.current = e, pe(kt, e ? {
			...e,
			focus: () => {
				V(!1), requestAnimationFrame(() => e.focus());
			}
		} : null);
	}, [kt]), Zt = () => {
		V(!1), requestAnimationFrame(() => Z.current?.focus());
	}, Qt = () => {
		Z.current?.editor?.commands.blur(), V(!0), requestAnimationFrame(() => Kt.current?.focus());
	}, Q = oe(ht), $t = l((e) => {
		let t = e;
		if (I.typedText) {
			let n = Z.current?.editor?.getText();
			if (n !== void 0 && n !== e.text) {
				let r = ie(n, X), i = r ? {
					trigger: r.trigger,
					...e.command?.trigger === r.trigger && e.command.argument ? { argument: e.command.argument } : {}
				} : void 0;
				t = {
					...e,
					text: n,
					command: i
				}, i || delete t.command;
			}
		}
		return N(t, {
			mode: e.mode ?? B,
			context: c,
			...Q ? { author: Q } : {}
		});
	}, [
		I.typedText,
		X,
		B,
		N,
		c,
		Q
	]), en = e.presentation === "prompt", tn = l((e) => N({
		html: "",
		text: e.trigger,
		mentions: [],
		files: [],
		privacy: "visible",
		command: { trigger: e.trigger },
		mode: B
	}, {
		mode: B,
		context: c,
		...Q ? { author: Q } : {}
	}), [
		N,
		B,
		c,
		Q
	]), nn = I.contextChip && y !== !1 && !Ut ? typeof y == "string" ? y : F.chipLabel : null, rn = `context:${c.kind}:${c.id}`, an = nn ? [{
		id: rn,
		label: nn,
		marker: "dot"
	}, ...we ?? []] : we, on = l((e) => {
		if (e === rn) {
			Wt(!0), b?.();
			return;
		}
		x?.(e);
	}, [
		rn,
		b,
		x
	]), $ = Ct != null && Ct !== !1, sn = !$ && (!!x || !!nn && !!b), cn = I.pageActions ? [...We ? [{
		label: "This page",
		items: [{
			label: Ge,
			description: "Drafts a presentation that cites this page, then opens it",
			onSelect: We,
			"data-testid": Ke ?? `${P}-make-deck`
		}]
	}] : [], ...qe ?? []] : [], ln = I.sendOptions && Ve ? /* @__PURE__ */ p(i, {
		"aria-label": "Share a document",
		title: "Share a document",
		variant: "ghost",
		size: "sm",
		icon: /* @__PURE__ */ p(a, { size: 14 }),
		disabled: $,
		onClick: (e) => Ve(e.currentTarget),
		"data-testid": He ?? `${P}-share-document`
	}) : null, un = J.length > 0 ? /* @__PURE__ */ p(te, {
		trigger: /* @__PURE__ */ m("span", {
			className: "inline-flex items-center gap-2",
			children: [
				/* @__PURE__ */ p(o, {
					size: 14,
					"aria-hidden": !0
				}),
				"Workflow",
				/* @__PURE__ */ p(s, {
					dir: "down",
					size: 14,
					"aria-hidden": !0
				})
			]
		}),
		triggerLabel: "Workflow",
		triggerClassName: `h-7 px-2 text-xs text-text-secondary ${r}`,
		triggerTestId: `${P}-workflow`,
		disabled: $ || !!St,
		sections: [{ items: J.map((e) => ({
			label: e.label,
			description: e.description,
			disabled: e.disabled,
			disabledReason: e.disabledReason,
			active: G?.command?.trigger === Y && G?.command?.argument?.id === e.id,
			onSelect: () => qt(e.id),
			"data-testid": `${P}-workflow-${e.id}`
		})) }]
	}) : null, dn = J.length > 0 && !($ || St) ? [{
		label: "Workflow",
		items: J.map((e) => ({
			label: e.label,
			description: e.description,
			disabled: e.disabled,
			disabledReason: e.disabledReason,
			active: G?.command?.trigger === Y && G?.command?.argument?.id === e.id,
			onSelect: () => qt(e.id),
			"data-testid": `${P}-workflow-${e.id}`
		}))
	}] : void 0, fn = un || ln || Ze != null ? /* @__PURE__ */ m(f, { children: [
		un,
		ln,
		Ze
	] }) : void 0, pn = I.modelUnavailable && Xe ? /* @__PURE__ */ p(ee, {
		variant: "warning",
		"data-testid": `${P}-model-unavailable`,
		children: Xe
	}) : null, mn = I.offline && Ue ? /* @__PURE__ */ p(ee, {
		variant: "warning",
		"data-testid": `${P}-offline`,
		children: Ue
	}) : null, hn = I.reply && A ? /* @__PURE__ */ p(re, {
		quote: {
			messageId: A.messageId ?? "",
			author: A.author,
			text: A.quote,
			...A.timestamp ? { timestamp: A.timestamp } : {}
		},
		...A.onDismiss ? { onDismiss: A.onDismiss } : {},
		...A.onJump && A.messageId ? { onJump: A.onJump } : {},
		"data-testid": `${P}-reply`
	}) : null, gn = !!(pn || mn || hn || T != null && T !== !1), [_n, vn] = d(!1), yn = E != null && E !== !1 && !_n, bn = gn || yn ? /* @__PURE__ */ m("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": `${P}-above`,
		children: [
			pn,
			mn,
			yn ? E : null,
			T,
			hn
		]
	}) : void 0, xn = I.taskStrip && k ? /* @__PURE__ */ p(ne, {
		label: k.label,
		status: k.status,
		...k.phase ? { phase: k.phase } : {},
		...k.percent === void 0 ? {} : { percent: k.percent },
		...k.onOpen ? { onOpen: k.onOpen } : {},
		...k.onStop ? { onStop: k.onStop } : {},
		...k.onDismiss ? { onDismiss: k.onDismiss } : {},
		"data-testid": `${P}-task`
	}) : null, Sn = O != null && O !== !1 ? O : xn, Cn = D != null && D !== !1, wn = !!gt || gn || Cn && !Ye || Sn != null, Tn = I.attachments === "chat-only" && B !== "chat", En = {
		...F.modePlaceholders,
		...v ? { agent: v } : {},
		...ye
	}, Dn = {
		...F.modeUnavailableReasons,
		...ve
	};
	return z.includes("agent") && Dn.agent && !ye?.agent && !v && (En.agent = Dn.agent), /* @__PURE__ */ p(ce.Provider, {
		value: "pinned",
		children: /* @__PURE__ */ p(se, {
			label: At ?? F.regionLabel,
			"data-testid": P,
			className: t(e.className, Mt),
			above: U ? void 0 : bn,
			strip: U ? void 0 : Sn ?? void 0,
			composer: /* @__PURE__ */ m(f, { children: [
				w != null && w !== !1 && /* @__PURE__ */ p("div", {
					className: "shrink-0",
					"data-testid": `${P}-dock-slot`,
					children: w
				}),
				U && /* @__PURE__ */ m(n, {
					ref: Kt,
					variant: "ghost",
					size: "sm",
					onClick: Zt,
					"data-composer-readonly-allow": $ ? "Expand composer" : void 0,
					"aria-label": "Expand composer",
					"aria-expanded": !1,
					"aria-controls": H,
					className: "w-full justify-start gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm",
					"data-composer-surface": "collapsed",
					"data-composer-fold": "explicit",
					"data-testid": `${P}-expand`,
					children: [
						/* @__PURE__ */ p("span", {
							className: "shrink-0 font-semibold",
							children: B === "agent" ? M?.agent ?? "Agent" : B === "chat" ? M?.chat ?? "Chat" : B === "terminal" ? M?.terminal ?? "Terminal" : "Search"
						}),
						/* @__PURE__ */ p("span", {
							className: "min-w-0 flex-1 truncate text-left font-normal text-text-secondary",
							children: vt || c.title || "Write a message…"
						}),
						Jt || G?.files.length ? /* @__PURE__ */ m("span", {
							className: "shrink-0 text-xs text-text-secondary",
							children: ["Draft kept", G?.files.length ? ` · ${G.files.length} attached` : ""]
						}) : null,
						/* @__PURE__ */ p(s, {
							dir: "up",
							size: 16
						})
					]
				}),
				/* @__PURE__ */ p("div", {
					id: H,
					hidden: U,
					children: j != null && j !== !1 ? j : /* @__PURE__ */ p(le, {
						ref: Xt,
						"data-testid": Nt,
						mode: B,
						onModeChange: It,
						modeControl: "menu",
						singleModeLabel: !!e.singleModeLabel,
						layout: "auto",
						toolbar: e.toolbar,
						density: e.density,
						collapseWhenIdle: e.collapseWhenIdle,
						expanded: wn,
						onIdleFoldChange: vn,
						...yt ? { responsive: yt } : {},
						modeShortcuts: !en,
						modeTriggers: !en,
						...en ? {
							presentation: "prompt",
							onCommandPick: tn
						} : {},
						backdropTone: xt ? "auto" : "none",
						working: bt,
						allowAttachments: Ne && !Tn,
						...M ? { modeLabels: M } : {},
						...et ? { modeRowEndOnIdle: et } : {},
						...tt ? { acceptFiles: tt } : {},
						...nt ? { maxFileSize: nt } : {},
						...rt ? { onFileError: rt } : {},
						allowEmoji: I.emoji && Pe,
						onRequestLink: Fe,
						privacy: Ie,
						onPrivacyChange: Le,
						privacyLabels: Re,
						references: an,
						onRemoveReference: sn ? on : void 0,
						modes: e.passModes ? R : _,
						disabledModes: z,
						modeUnavailableReasons: Dn,
						modeHints: be,
						placeholder: v,
						inputLabel: jt,
						modePlaceholders: En,
						commands: X,
						onCommand: Te,
						onSearchDocuments: je,
						documentMenu: Me,
						onSearchPeople: I.mentions ? Oe : void 0,
						mentionMembers: ke,
						onMentionNonMember: Ae,
						disabled: St,
						...$ ? { readOnly: Ct } : {},
						status: wt,
						hints: xe,
						suggestions: Tt,
						onSuggestion: Et,
						...Dt ? { suggestionsVisible: Dt } : {},
						processes: ct,
						onQuickOpen: lt,
						onShellCommand: ut,
						sendOptions: I.sendOptions ? ze : void 0,
						onSendOption: I.sendOptions ? Be : void 0,
						moreActions: cn.length ? cn : void 0,
						moreActionsLabel: Je,
						submitLabel: Yt ? De : Se,
						...Ce ? { submitDisabledReason: Ce } : {},
						maxInputHeight: Ot,
						toolbarExtras: fn,
						...dn ? {
							foldedMenu: dn,
							foldedMenuLabel: "Workflow"
						} : {},
						submitLead: Qe,
						modeRowEnd: $e != null || _t ? /* @__PURE__ */ m(f, { children: [$e, _t && !D && /* @__PURE__ */ p(i, {
							size: "sm",
							"aria-label": "Collapse composer",
							"data-composer-readonly-allow": $ ? "Collapse composer" : void 0,
							title: "Collapse composer",
							"aria-expanded": !0,
							"aria-controls": H,
							onClick: Qt,
							icon: /* @__PURE__ */ p(s, {
								dir: "down",
								size: 16
							}),
							"data-testid": `${P}-collapse`
						})] }) : void 0,
						modeRowStart: it,
						...Cn ? { header: D } : {},
						sendWithReferencesOnly: at,
						referencesAction: ot,
						referenceDrop: st,
						draft: G,
						onDraftChange: q,
						onSend: $t
					}, `${L}:${zt}`)
				})
			] })
		})
	});
}
//#endregion
export { _ as n, h as r, g as t };
