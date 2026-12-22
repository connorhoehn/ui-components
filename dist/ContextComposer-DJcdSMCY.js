import { t as e } from "./rolldown-runtime-Dy4uBu1J.js";
import { f as t, n, t as r } from "./Button-CNs6s-fA.js";
import { t as i } from "./IconButton-DBa7thdk.js";
import { C as a, h as o, l as ee } from "./Icons-CnBzfq1Z.js";
import { t as te } from "./Banner-BTaf7UOg.js";
import { t as ne } from "./DropdownMenu-g9hDTieS.js";
import { i as re } from "./DecisionPath-De7MR2MO.js";
import { t as ie } from "./QuoteBlock-BsQl79Me.js";
import { i as ae } from "./composerSendError-SAFwQ4Ay.js";
import { a as oe, i as se, r as s } from "./composerContext-BLn1-Nao.js";
import { i as ce, t as le } from "./FloatingComposerDock-B-lhBOPM.js";
import { r as ue } from "./RichChatComposer-CvtVr29f.js";
import { useCallback as c, useId as de, useMemo as fe, useRef as l, useState as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
//#region src/components/social/ContextComposer.tsx
var m = /* @__PURE__ */ e({
	ContextComposer: () => h,
	ContextComposerBase: () => g,
	default: () => h
});
function pe(e) {
	return typeof e == "string" || e === void 0 ? oe(e ?? "") : e;
}
function me(e, t) {
	typeof e == "function" ? e(t) : e && (e.current = t);
}
function he(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var ge = [], _e = { conversation: "bg-transparent [--dock-inset:0px]" };
function h(e) {
	let { context: t, presentation: n = "compact", onShellCommand: r, agentUnavailableReason: i, chatAvailable: a } = e, o = fe(() => s(t, {
		terminal: !!r,
		...a === void 0 ? {} : { chat: a },
		...i ? { agentUnavailableReason: i } : {}
	}), [
		t,
		r,
		a,
		i
	]);
	return /* @__PURE__ */ f(g, {
		...e,
		look: {
			preset: o,
			toolbar: e.toolbar ?? (n === "prompt" ? "prompt" : "editor"),
			density: n === "compact" ? "compact" : "comfortable",
			collapseWhenIdle: !0,
			passModes: !0,
			singleModeLabel: !0,
			presentation: n === "prompt" ? "prompt" : "card",
			className: _e[t.kind]
		}
	});
}
function g({ look: e, context: s, mode: m, defaultMode: _e, onModeChange: h, modes: g, disabledModes: ve, modeUnavailableReasons: ye, placeholder: _, modePlaceholders: be, modeHints: xe, hints: Se, submitLabel: Ce, submitDisabledReason: we, contextChip: v = !0, onRemoveContext: Te, references: Ee, onRemoveReference: y, commands: b, onCommand: De, workflows: Oe, onWorkflow: x, workflowSubmitLabel: ke = "Prepare run", onSearchPeople: Ae, mentionMembers: je, onMentionNonMember: Me, onSearchDocuments: Ne, documentMenu: Pe, allowAttachments: Fe = !0, allowEmoji: Ie = !0, onRequestLink: Le, privacy: Re, onPrivacyChange: ze, privacyLabels: Be, sendOptions: Ve, onSendOption: He, onShareDocument: Ue, shareDocumentTestId: We, offline: Ge, onMakeDeck: Ke, makeDeckLabel: qe = "Make a deck from this page", makeDeckTestId: Je, moreActions: Ye, moreActionsLabel: Xe = "Page actions", dock: S, above: C, foldingAbove: Ze, header: w, headerFolds: Qe = !1, strip: T, task: E, reply: D, replacement: O, modelUnavailable: $e, toolbarExtras: et, submitLead: tt, modeRowEnd: nt, modeRowEndOnIdle: rt, modeLabels: k, acceptFiles: it, maxFileSize: at, onFileError: ot, modeRowStart: st, sendWithReferencesOnly: ct, referencesAction: lt, referenceDrop: ut, processes: dt, onQuickOpen: ft, onShellCommand: pt, draft: mt, onDraftChange: ht, defaultDraft: gt, draftKey: _t, onSend: A, identity: vt, expanded: yt, collapsible: j = !1, collapsedLabel: bt, responsive: xt, working: St, console: Ct = !0, disabled: M, readOnly: N, status: wt, suggestions: Tt, onSuggestion: Et, suggestionsVisible: Dt, maxInputHeight: Ot, composerRef: kt, label: At, inputLabel: jt = "Message", className: Mt, "data-testid": P = "context-composer", composerTestId: Nt }) {
	let { preset: F } = e, I = F.features, L = _t ?? `${s.kind}:${s.id}`, R = g ?? F.modes, z = ve ?? F.disabledModes.filter((e) => R.includes(e)), [Pt, Ft] = u(() => {
		let e = _e ?? F.defaultMode;
		return R.includes(e) ? e : R.find((e) => !z.includes(e)) ?? e;
	}), B = m ?? Pt, It = c((e) => {
		m === void 0 && Ft(e), h?.(e);
	}, [m, h]), [Lt, Rt] = u(() => pe(gt)), [zt, Bt] = u(0), [Vt, Ht] = u(L), [Ut, Wt] = u(!1), [Gt, V] = u(!1), H = de(), Kt = l(null), U = j && Gt && !O && !w;
	Vt !== L && (Ht(L), Rt(pe(gt)), Bt(0), Wt(!1), V(!1));
	let W = mt !== void 0, G = W ? mt : Lt, K = l(G);
	K.current = G;
	let q = c((e, t) => {
		W || Rt(e), ht?.(e, t);
	}, [W, ht]), J = I.workflows && Oe ? Oe : ge, Y = I.workflowCommand, qt = c((e) => {
		if (x) {
			x(e);
			return;
		}
		let t = J.find((t) => t.id === e), n = Y && t ? {
			html: `<p>${he(`${Y} ${t.label} `)}</p>`,
			files: K.current?.files ?? [],
			command: {
				trigger: Y,
				argument: {
					id: t.id,
					label: t.label,
					...t.description ? { hint: t.description } : {}
				}
			}
		} : oe(`/${e} `);
		q(n, K.current), Bt((e) => e + 1);
	}, [
		x,
		J,
		Y,
		q
	]), X = fe(() => {
		if (!Y || J.length === 0 || b?.some((e) => e.trigger === Y)) return b;
		let e = {
			trigger: Y,
			label: "Run a workflow",
			hint: "pick a workflow, then say what it should do",
			icon: /* @__PURE__ */ f(ee, {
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
		return [...b ?? [], e];
	}, [
		b,
		J,
		Y
	]), Jt = G?.html?.replace(/<[^>]*>/g, "").trimStart() ?? "", Yt = !!Y && J.length > 0 && (G?.command?.trigger === Y || Jt.toLowerCase().startsWith(`${Y} `)), Z = l(null), Xt = c((e) => {
		Z.current = e, me(kt, e ? {
			...e,
			focus: () => {
				V(!1), requestAnimationFrame(() => e.focus());
			}
		} : null);
	}, [kt]), Zt = () => {
		V(!1), requestAnimationFrame(() => Z.current?.focus());
	}, Qt = () => {
		Z.current?.editor?.commands.blur(), V(!0), requestAnimationFrame(() => Kt.current?.focus());
	}, Q = se(vt), $t = c((e) => {
		let t = e;
		if (I.typedText) {
			let n = Z.current?.editor?.getText();
			if (n !== void 0 && n !== e.text) {
				let r = ae(n, X), i = r ? {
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
		return A(t, {
			mode: e.mode ?? B,
			context: s,
			...Q ? { author: Q } : {}
		});
	}, [
		I.typedText,
		X,
		B,
		A,
		s,
		Q
	]), en = e.presentation === "prompt", tn = c((e) => A({
		html: "",
		text: e.trigger,
		mentions: [],
		files: [],
		privacy: "visible",
		command: { trigger: e.trigger },
		mode: B
	}, {
		mode: B,
		context: s,
		...Q ? { author: Q } : {}
	}), [
		A,
		B,
		s,
		Q
	]), nn = I.contextChip && v !== !1 && !Ut ? typeof v == "string" ? v : F.chipLabel : null, rn = `context:${s.kind}:${s.id}`, an = nn ? [{
		id: rn,
		label: nn,
		marker: "dot"
	}, ...Ee ?? []] : Ee, on = c((e) => {
		if (e === rn) {
			Wt(!0), Te?.();
			return;
		}
		y?.(e);
	}, [
		rn,
		Te,
		y
	]), $ = N != null && N !== !1, sn = !$ && (!!y || !!nn && !!Te), cn = I.pageActions ? [...Ke ? [{
		label: "This page",
		items: [{
			label: qe,
			description: "Drafts a presentation that cites this page, then opens it",
			onSelect: Ke,
			"data-testid": Je ?? `${P}-make-deck`
		}]
	}] : [], ...Ye ?? []] : [], ln = I.sendOptions && Ue ? /* @__PURE__ */ f(i, {
		"aria-label": "Share a document",
		title: "Share a document",
		variant: "ghost",
		size: "sm",
		icon: /* @__PURE__ */ f(a, { size: 14 }),
		disabled: $,
		onClick: (e) => Ue(e.currentTarget),
		"data-testid": We ?? `${P}-share-document`
	}) : null, un = J.length > 0 ? /* @__PURE__ */ f(ne, {
		trigger: /* @__PURE__ */ p("span", {
			className: "inline-flex items-center gap-2",
			children: [
				/* @__PURE__ */ f(ee, {
					size: 14,
					"aria-hidden": !0
				}),
				"Workflow",
				/* @__PURE__ */ f(o, {
					dir: "down",
					size: 14,
					"aria-hidden": !0
				})
			]
		}),
		triggerLabel: "Workflow",
		triggerClassName: `h-7 px-2 text-xs text-text-secondary ${r}`,
		triggerTestId: `${P}-workflow`,
		disabled: $ || !!M,
		sections: [{ items: J.map((e) => ({
			label: e.label,
			description: e.description,
			disabled: e.disabled,
			disabledReason: e.disabledReason,
			active: G?.command?.trigger === Y && G?.command?.argument?.id === e.id,
			onSelect: () => qt(e.id),
			"data-testid": `${P}-workflow-${e.id}`
		})) }]
	}) : null, dn = J.length > 0 && !($ || M) ? [{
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
	}] : void 0, fn = un || ln || et != null ? /* @__PURE__ */ p(d, { children: [
		un,
		ln,
		et
	] }) : void 0, pn = I.modelUnavailable && $e ? /* @__PURE__ */ f(te, {
		variant: "warning",
		"data-testid": `${P}-model-unavailable`,
		children: $e
	}) : null, mn = I.offline && Ge ? /* @__PURE__ */ f(te, {
		variant: "warning",
		"data-testid": `${P}-offline`,
		children: Ge
	}) : null, hn = I.reply && D ? /* @__PURE__ */ f(ie, {
		quote: {
			messageId: D.messageId ?? "",
			author: D.author,
			text: D.quote,
			...D.timestamp ? { timestamp: D.timestamp } : {}
		},
		...D.onDismiss ? { onDismiss: D.onDismiss } : {},
		...D.onJump && D.messageId ? { onJump: D.onJump } : {},
		"data-testid": `${P}-reply`
	}) : null, gn = !!(pn || mn || hn || C != null && C !== !1), [_n, vn] = u(!1), yn = Ze != null && Ze !== !1 && !_n, bn = gn || yn ? /* @__PURE__ */ p("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": `${P}-above`,
		children: [
			pn,
			mn,
			yn ? Ze : null,
			C,
			hn
		]
	}) : void 0, xn = I.taskStrip && E ? /* @__PURE__ */ f(re, {
		label: E.label,
		status: E.status,
		...E.phase ? { phase: E.phase } : {},
		...E.percent === void 0 ? {} : { percent: E.percent },
		...E.onOpen ? { onOpen: E.onOpen } : {},
		...E.onStop ? { onStop: E.onStop } : {},
		...E.onDismiss ? { onDismiss: E.onDismiss } : {},
		"data-testid": `${P}-task`
	}) : null, Sn = T != null && T !== !1 ? T : xn, Cn = w != null && w !== !1, wn = !!yt || gn || Cn && !Qe || Sn != null, Tn = I.attachments === "chat-only" && B !== "chat", En = {
		...F.modePlaceholders,
		..._ ? { agent: _ } : {},
		...be
	}, Dn = {
		...F.modeUnavailableReasons,
		...ye
	};
	return z.includes("agent") && Dn.agent && !be?.agent && !_ && (En.agent = Dn.agent), /* @__PURE__ */ f(le.Provider, {
		value: "pinned",
		children: /* @__PURE__ */ f(ce, {
			label: At ?? F.regionLabel,
			"data-testid": P,
			className: t(e.className, Mt),
			above: U ? void 0 : bn,
			strip: U ? void 0 : Sn ?? void 0,
			composer: /* @__PURE__ */ p(d, { children: [
				S != null && S !== !1 && /* @__PURE__ */ f("div", {
					className: "shrink-0",
					"data-testid": `${P}-dock-slot`,
					children: S
				}),
				U && /* @__PURE__ */ p(n, {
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
						/* @__PURE__ */ f("span", {
							className: "shrink-0 font-semibold",
							children: B === "agent" ? k?.agent ?? "Agent" : B === "chat" ? k?.chat ?? "Chat" : B === "terminal" ? k?.terminal ?? "Terminal" : "Search"
						}),
						/* @__PURE__ */ f("span", {
							className: "min-w-0 flex-1 truncate text-left font-normal text-text-secondary",
							children: bt || s.title || "Write a message…"
						}),
						Jt || G?.files.length ? /* @__PURE__ */ p("span", {
							className: "shrink-0 text-xs text-text-secondary",
							children: ["Draft kept", G?.files.length ? ` · ${G.files.length} attached` : ""]
						}) : null,
						/* @__PURE__ */ f(o, {
							dir: "up",
							size: 16
						})
					]
				}),
				/* @__PURE__ */ f("div", {
					id: H,
					hidden: U,
					children: O != null && O !== !1 ? O : /* @__PURE__ */ f(ue, {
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
						...xt ? { responsive: xt } : {},
						modeShortcuts: !en,
						modeTriggers: !en,
						...en ? {
							presentation: "prompt",
							onCommandPick: tn
						} : {},
						backdropTone: Ct ? "auto" : "none",
						working: St,
						allowAttachments: Fe && !Tn,
						...k ? { modeLabels: k } : {},
						...rt ? { modeRowEndOnIdle: rt } : {},
						...it ? { acceptFiles: it } : {},
						...at ? { maxFileSize: at } : {},
						...ot ? { onFileError: ot } : {},
						allowEmoji: I.emoji && Ie,
						onRequestLink: Le,
						privacy: Re,
						onPrivacyChange: ze,
						privacyLabels: Be,
						references: an,
						onRemoveReference: sn ? on : void 0,
						modes: e.passModes ? R : g,
						disabledModes: z,
						modeUnavailableReasons: Dn,
						modeHints: xe,
						placeholder: _,
						inputLabel: jt,
						modePlaceholders: En,
						commands: X,
						onCommand: De,
						onSearchDocuments: Ne,
						documentMenu: Pe,
						onSearchPeople: I.mentions ? Ae : void 0,
						mentionMembers: je,
						onMentionNonMember: Me,
						disabled: M,
						...$ ? { readOnly: N } : {},
						status: wt,
						hints: Se,
						suggestions: Tt,
						onSuggestion: Et,
						...Dt ? { suggestionsVisible: Dt } : {},
						processes: dt,
						onQuickOpen: ft,
						onShellCommand: pt,
						sendOptions: I.sendOptions ? Ve : void 0,
						onSendOption: I.sendOptions ? He : void 0,
						moreActions: cn.length ? cn : void 0,
						moreActionsLabel: Xe,
						submitLabel: Yt ? ke : Ce,
						...we ? { submitDisabledReason: we } : {},
						maxInputHeight: Ot,
						toolbarExtras: fn,
						...dn ? {
							foldedMenu: dn,
							foldedMenuLabel: "Workflow"
						} : {},
						submitLead: tt,
						modeRowEnd: nt != null || j ? /* @__PURE__ */ p(d, { children: [nt, j && !w && /* @__PURE__ */ f(i, {
							size: "sm",
							"aria-label": "Collapse composer",
							"data-composer-readonly-allow": $ ? "Collapse composer" : void 0,
							title: "Collapse composer",
							"aria-expanded": !0,
							"aria-controls": H,
							onClick: Qt,
							icon: /* @__PURE__ */ f(o, {
								dir: "down",
								size: 16
							}),
							"data-testid": `${P}-collapse`
						})] }) : void 0,
						modeRowStart: st,
						...Cn ? { header: w } : {},
						sendWithReferencesOnly: ct,
						referencesAction: lt,
						referenceDrop: ut,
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
export { g as n, m as r, h as t };
