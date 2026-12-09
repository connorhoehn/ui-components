import { n as e, r as t, t as n } from "./useDocumentTypes-DCKwxXn8.js";
import { f as r, n as i, s as a } from "./Button-CNs6s-fA.js";
import { t as o } from "./Chip-CFzNSo6n.js";
import { t as s } from "./Stack-BH1bSV8v.js";
import { n as c } from "./Text-CNzUNZwm.js";
import { a as l, i as u, n as d, o as f, r as p, t as m } from "./Table-BkhbYMyI.js";
import { t as h } from "./IconButton-DBa7thdk.js";
import { m as g, ot as _ } from "./Icons-DmqMEcux.js";
import { c as v, o as y } from "./ErrorBoundary-Ba7MGwFh.js";
import { t as b } from "./Disclosure-CHS_PgcJ.js";
import { t as x } from "./Tooltip-Bx4hHU7Y.js";
import { t as S } from "./SectionLabel-BcmPjgwG.js";
import { t as C } from "./Modal-C6NeESe8.js";
import { t as w } from "./Input-CGBClXJ7.js";
import { t as T } from "./Select-DGn3dXvf.js";
import { t as E } from "./FormField-CvTPNYK_.js";
import { t as D } from "./SearchInput-BSh2WwW8.js";
import { t as O } from "./DropdownMenu-Bwb3Z_1h.js";
import { t as ee } from "./EmptyState-_WDGFWXI.js";
import { t as te } from "./ErrorState-B40eqNYZ.js";
import { t as k } from "./LoadingState-C5N6X2jX.js";
import { t as ne } from "./SegmentedControl-D7-TfTie.js";
import { t as A } from "./StatusPill-BP2K7-iT.js";
import { n as re } from "./Tabs-BvMHdv1p.js";
import { t as ie } from "./SkeletonCard-BwQQFU7N.js";
import { t as j } from "./Textarea-6NQcyoDM.js";
import { t as M } from "./DotMeter-DmKV4V_H.js";
import { t as N } from "./StatusDot-Bewx0y-8.js";
import { n as P, t as ae } from "./RovingToolbar-B_x_AoRy.js";
import { t as F } from "./InlineAlert-Z0N2uzRm.js";
import { n as I } from "./NumberInput-BPsqjYDZ.js";
import { t as oe } from "./ThinkingDots-Ck8weegX.js";
import { t as L } from "./PresenceAvatars-CejJkLmo.js";
import { t as se } from "./useMeasuredWidth-CLk2-faG.js";
import { G as ce, U as le } from "./renderers-DHpBKkxw.js";
import { a as ue } from "./composerSendError-so_BzH6E.js";
import { i as de, t as fe } from "./FloatingComposerDock-B-lhBOPM.js";
import { Suspense as pe, forwardRef as me, lazy as he, useCallback as R, useEffect as z, useId as ge, useImperativeHandle as _e, useMemo as ve, useRef as B, useState as V } from "react";
import { Fragment as H, jsx as U, jsxs as W } from "react/jsx-runtime";
//#region src/components/doc-editor/NewDocumentModal.tsx
var ye = /* @__PURE__ */ new Set(["diagram", "presentation"]), be = [
	{
		id: "page",
		icon: "📄",
		name: "Page",
		description: "One continuous document. Headings, paragraphs, lists and tables flow down a single sheet — like Google Docs or Confluence.",
		keywords: [
			"blank",
			"empty",
			"doc",
			"document",
			"write"
		]
	},
	{
		id: "diagram",
		icon: "🖉",
		name: "Diagram",
		description: "A whiteboard. Shapes, arrows and text on an infinite canvas, drawn with others in real time — opens full width with the sidebar out of the way.",
		keywords: [
			"blank",
			"whiteboard",
			"canvas",
			"draw",
			"sketch"
		]
	},
	{
		id: "presentation",
		icon: "📊",
		name: "Presentation",
		description: "A slide deck, grounded in documents you already have. Edits as slides and downloads as a real .pptx — every slide cites its source.",
		keywords: [
			"deck",
			"slides",
			"slide",
			"ppt",
			"pptx",
			"powerpoint",
			"keynote"
		]
	}
], xe = [
	{
		value: "blank",
		label: "Blank — one empty slide"
	},
	{
		value: "transcript",
		label: "From a transcript"
	},
	{
		value: "document",
		label: "From a project document"
	}
];
function Se(e, t) {
	let n = t.trim().toLowerCase();
	return !n || e.name.toLowerCase().includes(n) || e.description.toLowerCase().includes(n) || e.keywords.some((e) => e.includes(n));
}
function Ce(e, t) {
	let n = t.trim().toLowerCase();
	return !n || e.name.toLowerCase().includes(n) || (e.description ?? "").toLowerCase().includes(n);
}
function we(t) {
	let r = t.build(), i = n(), a = i.find((e) => e.name.toLowerCase() === r.name.toLowerCase());
	if (a) return a;
	let o = (/* @__PURE__ */ new Date()).toISOString(), s = {
		...r,
		id: crypto.randomUUID(),
		createdAt: o,
		updatedAt: o
	};
	return e([...i, s]), s;
}
function Te({ open: e, onClose: i, onCreate: a, onCreateFromFixture: s, onSearchDocuments: c, recordings: l, initialShape: u }) {
	let [d, f] = V([]), [p, m] = V(!1), [h, g] = V(null), [_, y] = V(null), [b, x] = V(""), [S, E] = V(""), [D, O] = V(!1), [ee, te] = V(""), [k, ne] = V("page"), [A, re] = V("blank"), [ie, M] = V(""), [N, P] = V(""), [ae, F] = V([]), I = B(null), oe = B(null), L = ge(), se = `${L}-blank-label`, ue = `${L}-type-label`, de = `${L}-cookbook-label`, fe = `${L}-title`, pe = `${L}-description`, me = `${L}-deck-from`, he = `${L}-deck-source`;
	z(() => {
		if (!e) return;
		let r = n();
		f(r), g(null), y(null), x(""), E(""), O(!1), te(""), ne(u ?? "page"), re("blank"), M(""), P(""), F([]);
		let i = !1;
		m(!0), t().then((e) => {
			if (i) return;
			let t = e.ok ? e.types : e.cached;
			f(t), g((e) => e && t.some((t) => t.id === e) ? e : null);
		}).finally(() => {
			i || m(!1);
		});
		let a = setTimeout(() => I.current?.focus(), 50);
		return () => {
			i = !0, clearTimeout(a);
		};
	}, [e]);
	let R = ve(() => be.filter((e) => Se(e, b)), [b]), _e = ve(() => d.filter((e) => Ce(e, b)), [d, b]), Te = ve(() => le.filter((e) => ce(e, b)), [b]);
	if (z(() => {
		if (!e || k !== "presentation") return;
		if (A === "blank") {
			F([]);
			return;
		}
		let t = N.trim().toLowerCase();
		if (A === "transcript") {
			let e = l ?? [];
			F(t ? e.filter((e) => e.title.toLowerCase().includes(t)) : e);
			return;
		}
		if (!c) {
			F([]);
			return;
		}
		let n = !1;
		return Promise.resolve(c(N.trim())).then((e) => {
			n || F(e);
		}).catch(() => void 0), () => {
			n = !0;
		};
	}, [
		e,
		k,
		A,
		N,
		l,
		c
	]), !e) return null;
	let Ee = d.find((e) => e.id === h), De = _ ? le.find((e) => e.id === _) : void 0, Oe = k === "sections", ke = !!De || !!Ee, Ae = d.length === 0 && !p && !De, je = R.length === 0 && _e.length === 0 && Te.length === 0, Me = De ? {
		kind: "cookbook",
		cookbook: De
	} : Ee && !ye.has(k) ? {
		kind: "type",
		type: Ee
	} : {
		kind: "blank",
		shape: k
	}, Ne = (e) => {
		if (e.kind === "cookbook") {
			y(e.cookbook.id), ye.has(k) && ne("page"), D || E(e.cookbook.name);
			return;
		}
		if (e.kind === "blank") {
			ne(e.shape), ye.has(e.shape) && (y(null), D || E(""));
			return;
		}
		y(null), g(e.type.id), D || E("");
	}, Pe = (e) => e.kind === "blank" ? e.shape : ye.has(k) ? "page" : k, Fe = (e, t, n) => {
		let r = t.trim();
		if (!r) return;
		let o = ee.trim() || void 0;
		if (n === "presentation") {
			s ? s({
				from: A,
				...A !== "blank" && ie ? { sourceId: ie } : {},
				title: r,
				...o ? { description: o } : {}
			}) : a({
				title: r,
				type: "Presentation",
				description: o,
				icon: "📊",
				shape: "presentation"
			}), i();
			return;
		}
		if (e.kind === "cookbook") {
			let t = we(e.cookbook);
			a({
				title: r,
				type: t.name,
				description: o,
				icon: t.icon,
				documentTypeId: t.id,
				shape: n
			});
		} else e.kind === "type" && n !== "diagram" ? a({
			title: r,
			type: e.type.name,
			description: o,
			icon: e.type.icon,
			documentTypeId: e.type.id,
			shape: n
		}) : a({
			title: r,
			type: n === "diagram" ? "Diagram" : "Document",
			description: o,
			icon: n === "diagram" ? "🖉" : "📄",
			shape: n
		});
		i();
	}, Ie = k === "presentation" && A !== "blank" && !ie, Le = !!S.trim() && (!Oe || ke) && !Ie, Re = () => {
		Le && Fe(Me, S, Pe(Me));
	};
	return /* @__PURE__ */ U(C, {
		open: e,
		onClose: i,
		ariaLabel: "Create New Document",
		maxWidth: 720,
		zIndex: 1e4,
		rawChildren: !0,
		backdropStyle: {
			background: "rgba(15,23,42,0.5)",
			backdropFilter: "blur(2px)",
			WebkitBackdropFilter: "blur(2px)"
		},
		cardStyle: {
			border: "1px solid #e2e8f0",
			borderRadius: 8,
			maxHeight: "90vh",
			width: "90vw",
			boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
			display: "flex",
			flexDirection: "column",
			overflow: "hidden",
			padding: 0
		},
		children: /* @__PURE__ */ W("div", {
			onKeyDown: (e) => {
				e.key === "Enter" && !e.shiftKey && Le && Re();
			},
			className: "contents",
			children: [
				/* @__PURE__ */ U("h2", {
					className: r("m-0 px-6 pt-6 pb-2 text-lg font-bold text-text-primary shrink-0"),
					children: "Create New Document"
				}),
				/* @__PURE__ */ W("div", {
					className: r("px-6 pb-3 shrink-0"),
					children: [/* @__PURE__ */ U(w, {
						ref: I,
						type: "search",
						"data-testid": "new-doc-search",
						"aria-label": "Search document types",
						placeholder: "What are you writing? Try “retro”, “bug”, “invoice”…",
						value: b,
						onChange: (e) => x(e.target.value),
						onKeyDown: (e) => {
							if (e.key !== "Enter" || e.shiftKey) return;
							e.preventDefault(), e.stopPropagation();
							let t = Te.length > 0 && b.trim() ? {
								kind: "cookbook",
								cookbook: Te[0]
							} : R.length > 0 ? {
								kind: "blank",
								shape: R[0].id
							} : _e.length > 0 ? {
								kind: "type",
								type: _e[0]
							} : void 0;
							if (!t) return;
							Ne(t);
							let n = S.trim() || (t.kind === "cookbook" ? t.cookbook.name : "");
							if (!n) {
								oe.current?.focus();
								return;
							}
							Fe(t, n, Pe(t));
						}
					}), /* @__PURE__ */ U("div", {
						className: r("mt-1.5 text-[11px] text-text-tertiary"),
						children: "Start from a ready-made type — Enter takes the first match. Everything in it stays editable afterwards."
					})]
				}),
				/* @__PURE__ */ W("div", {
					className: r("flex-1 overflow-y-auto px-6 min-h-0"),
					"data-testid": "new-doc-starters",
					children: [
						R.length > 0 && /* @__PURE__ */ W("div", {
							className: r("mb-5"),
							children: [/* @__PURE__ */ U("div", {
								id: se,
								className: r("block text-[13px] font-semibold text-text-secondary mb-2"),
								children: "Shape"
							}), /* @__PURE__ */ U("div", {
								role: "group",
								"aria-labelledby": se,
								className: r("grid grid-cols-2 gap-2 md:grid-cols-4"),
								children: R.map((e) => /* @__PURE__ */ W(v, {
									padding: "md",
									selected: k === e.id,
									onSelect: () => Ne({
										kind: "blank",
										shape: e.id
									}),
									"data-testid": `doc-shape-${e.id}`,
									children: [/* @__PURE__ */ W("div", {
										className: r("flex items-center gap-2"),
										children: [
											/* @__PURE__ */ U("span", {
												className: r("text-xl shrink-0"),
												"aria-hidden": "true",
												children: e.icon
											}),
											/* @__PURE__ */ U("span", {
												className: r("text-sm font-semibold text-text-primary"),
												children: e.name
											}),
											e.id === "page" && /* @__PURE__ */ U(o, {
												tone: "info",
												size: "xs",
												children: "Default"
											})
										]
									}), /* @__PURE__ */ U("div", {
										className: r("mt-1 text-[11px] leading-snug text-neutral"),
										children: e.description
									})]
								}, e.id))
							})]
						}),
						k === "presentation" && /* @__PURE__ */ W("div", {
							className: r("mb-5"),
							"data-testid": "presentation-start-from",
							children: [
								/* @__PURE__ */ U("label", {
									htmlFor: me,
									className: r("block text-[13px] font-semibold text-text-secondary mb-1"),
									children: "Start from"
								}),
								/* @__PURE__ */ U(T, {
									id: me,
									value: A,
									options: xe.map((e) => ({
										value: e.value,
										label: e.label
									})),
									onChange: (e) => {
										re(e.target.value), M(""), P("");
									},
									"data-testid": "presentation-from"
								}),
								/* @__PURE__ */ U("div", {
									className: r("mt-1 text-[11px] text-text-tertiary"),
									children: A === "blank" ? "One empty slide. You add the slides and their sources as you write." : "The generator drafts the slides from it, and every slide cites what it came from."
								}),
								A !== "blank" && /* @__PURE__ */ W("div", {
									className: r("mt-2 flex flex-col gap-1.5"),
									children: [/* @__PURE__ */ U(w, {
										type: "search",
										value: N,
										onChange: (e) => P(e.target.value),
										"aria-label": A === "transcript" ? "Search transcripts" : "Search documents",
										placeholder: A === "transcript" ? "Search transcripts…" : "Search documents…",
										"data-testid": "presentation-source-search"
									}), ae.length === 0 ? /* @__PURE__ */ U("div", {
										"data-testid": "presentation-no-sources",
										className: r("px-3.5 py-3 border border-dashed border-border-field rounded-lg text-[13px] text-text-tertiary"),
										children: A === "transcript" ? "No transcripts to draw on. A recording with a transcript can seed a deck." : c ? "Nothing matches that. Sources come from the Documents explorer." : "Document search is not available here — start blank and add sources per slide."
									}) : /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ W("label", {
										htmlFor: he,
										className: r("block text-[13px] font-semibold text-text-secondary"),
										children: [
											A === "transcript" ? "Transcript" : "Document",
											" ",
											/* @__PURE__ */ U("span", {
												className: r("text-danger-fg"),
												"aria-hidden": "true",
												children: "*"
											})
										]
									}), /* @__PURE__ */ U(T, {
										id: he,
										required: !0,
										"aria-required": "true",
										value: ie,
										placeholder: "Choose one…",
										options: ae.map((e) => ({
											value: e.id,
											label: e.subtitle ? `${e.title} · ${e.subtitle}` : e.title
										})),
										onChange: (e) => M(e.target.value),
										"data-testid": "presentation-source"
									})] })]
								})
							]
						}),
						Te.length > 0 && /* @__PURE__ */ W("div", {
							className: r("mb-5"),
							children: [/* @__PURE__ */ W("div", {
								className: r("mb-2"),
								children: [/* @__PURE__ */ U("div", {
									id: de,
									className: r("block text-[13px] font-semibold text-text-secondary"),
									children: "Known types"
								}), /* @__PURE__ */ U("div", {
									className: r("text-[11px] text-text-tertiary"),
									"data-testid": "starter-shape-note",
									children: k === "diagram" ? "Picking one switches to Page — a whiteboard has no document type." : k === "presentation" ? "Picking one switches to Page — a deck’s structure is the slide spec, not a document type." : k === "sections" ? "Its fields become sections, one form each." : "Its fields become blocks on the page — typed values, headings and checklists."
								})]
							}), /* @__PURE__ */ U("div", {
								role: "group",
								"aria-labelledby": de,
								className: r("grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-2"),
								children: Te.map((e) => {
									let t = _ === e.id;
									return /* @__PURE__ */ W(v, {
										padding: "md",
										selected: t,
										onSelect: () => Ne({
											kind: "cookbook",
											cookbook: e
										}),
										"data-testid": `starter-cookbook-${e.id}`,
										children: [
											/* @__PURE__ */ W("div", {
												className: r("flex items-center gap-2"),
												children: [/* @__PURE__ */ U("span", {
													className: r("text-xl shrink-0"),
													"aria-hidden": "true",
													children: e.icon
												}), /* @__PURE__ */ U("span", {
													className: r("text-sm font-semibold text-text-primary"),
													children: e.name
												})]
											}),
											/* @__PURE__ */ U("div", {
												className: r("mt-1 text-[11px] leading-snug text-neutral line-clamp-2"),
												children: e.description
											}),
											/* @__PURE__ */ U("div", {
												className: r("mt-1 text-[11px] text-text-tertiary"),
												children: e.category
											})
										]
									}, e.id);
								})
							})]
						}),
						!ye.has(k) && (_e.length > 0 || Ae || d.length === 0 && p) && /* @__PURE__ */ W("div", {
							className: r("mb-5"),
							children: [
								/* @__PURE__ */ W("div", {
									className: r("mb-2 flex items-baseline gap-1.5"),
									children: [/* @__PURE__ */ U("span", {
										id: ue,
										className: r("block text-[13px] font-semibold text-text-secondary"),
										children: "Your document types"
									}), !Oe && /* @__PURE__ */ U("span", {
										className: r("text-[13px] font-normal text-text-tertiary"),
										children: "optional"
									})]
								}),
								d.length === 0 && p && /* @__PURE__ */ U("div", {
									className: r("px-3.5 py-3 border border-dashed border-border-field rounded-lg text-[13px] text-text-tertiary"),
									children: "Loading document types…"
								}),
								Ae && /* @__PURE__ */ U("div", {
									"data-testid": "no-document-types",
									className: r("px-3.5 py-3 border border-dashed border-border-field rounded-lg text-[13px] text-text-tertiary"),
									children: Oe ? "Sections come from a document type. Pick a known type above, or make a page instead — it needs no type." : "None of your own yet. Pick a known type above, or define one in ☰ → Document Types."
								}),
								_e.length > 0 && /* @__PURE__ */ U("div", {
									role: "group",
									"aria-labelledby": ue,
									className: r("grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-2"),
									children: _e.map((e) => {
										let t = !De && h === e.id;
										return /* @__PURE__ */ W("button", {
											"data-ui-part": "",
											type: "button",
											"data-testid": `type-option-${e.id}`,
											"aria-pressed": t,
											onClick: () => Ne({
												kind: "type",
												type: e
											}),
											className: r("flex items-center gap-2.5 min-h-[72px] px-3.5 py-2.5 rounded-lg cursor-pointer text-left relative font-[inherit] transition-[background,border-color] duration-[120ms]", t ? "bg-info-bg border-2 border-info" : "bg-surface border-2 border-border hover:bg-surface-panel"),
											children: [
												/* @__PURE__ */ U("span", {
													className: r("text-2xl shrink-0"),
													children: e.icon
												}),
												/* @__PURE__ */ W("div", {
													className: r("min-w-0"),
													children: [
														/* @__PURE__ */ U("div", {
															className: r("text-sm font-semibold text-text-primary overflow-hidden text-ellipsis whitespace-nowrap"),
															children: e.name
														}),
														e.description && /* @__PURE__ */ U("div", {
															className: r("text-[11px] text-neutral leading-tight mt-0.5 overflow-hidden line-clamp-2"),
															children: e.description
														}),
														/* @__PURE__ */ U("div", {
															className: r("text-[11px] text-text-tertiary mt-0.5"),
															children: k === "sections" ? `${e.fields.length} section${e.fields.length === 1 ? "" : "s"}` : `${e.fields.length} block${e.fields.length === 1 ? "" : "s"}`
														})
													]
												}),
												t && /* @__PURE__ */ U("span", {
													"aria-hidden": "true",
													className: r("absolute top-1.5 right-2 text-sm text-info-fg font-bold"),
													children: "✓"
												})
											]
										}, e.id);
									})
								})
							]
						}),
						je && /* @__PURE__ */ W("div", {
							"data-testid": "new-doc-no-matches",
							className: r("text-center py-8 text-[13px] text-text-tertiary"),
							children: [
								"Nothing matches “",
								b,
								"”. Clear the search to see every starting point."
							]
						})
					]
				}),
				/* @__PURE__ */ W("div", {
					className: r("shrink-0 border-t border-border px-6 pt-4 pb-3"),
					children: [/* @__PURE__ */ W("div", {
						className: r("mb-3"),
						children: [/* @__PURE__ */ W("label", {
							htmlFor: fe,
							className: r("block text-[13px] font-semibold text-text-secondary mb-1"),
							children: ["Title ", /* @__PURE__ */ U("span", {
								className: r("text-danger-fg"),
								"aria-hidden": "true",
								children: "*"
							})]
						}), /* @__PURE__ */ U(w, {
							ref: oe,
							id: fe,
							required: !0,
							"aria-required": "true",
							"data-testid": "new-doc-title",
							value: S,
							onChange: (e) => {
								E(e.target.value), O(!0);
							},
							placeholder: De ? `e.g. ${De.name}` : Ee ? `e.g. Q2 ${Ee.name}` : "Document title…"
						})]
					}), /* @__PURE__ */ W("div", { children: [/* @__PURE__ */ W("label", {
						htmlFor: pe,
						className: r("block text-[13px] font-semibold text-text-secondary mb-1"),
						children: ["Description ", /* @__PURE__ */ U("span", {
							className: r("text-text-tertiary font-normal"),
							children: "(optional)"
						})]
					}), /* @__PURE__ */ U(j, {
						id: pe,
						"data-testid": "new-doc-description",
						value: ee,
						onChange: (e) => te(e.target.value),
						placeholder: "Brief description of this document…",
						rows: 2,
						className: r("resize-y")
					})] })]
				}),
				/* @__PURE__ */ W("div", {
					className: r("flex justify-end gap-2 px-6 py-4 border-t border-border bg-surface shrink-0"),
					children: [/* @__PURE__ */ U("button", {
						"data-ui-part": "",
						"data-testid": "new-doc-cancel",
						onClick: i,
						className: r("px-4 py-2 text-sm font-medium border border-border rounded-lg bg-surface text-text-secondary cursor-pointer font-[inherit]"),
						children: "Cancel"
					}), /* @__PURE__ */ U("button", {
						"data-ui-part": "",
						"data-testid": "new-doc-submit",
						onClick: Re,
						disabled: !Le,
						className: r("px-5 py-2 text-sm font-semibold border-none rounded-lg text-white font-[inherit]", Le ? "bg-info cursor-pointer" : "bg-neutral cursor-not-allowed"),
						children: "Create Document"
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/components/doc-editor/revisionPicker.ts
var Ee = "__older-revisions__";
function De(e, t) {
	let n = [...e].reverse().map((e, t) => ({
		value: e.id,
		label: t === 0 ? `${e.label} · latest` : e.label
	}));
	return t && t.count > 0 && n.push(t.loading ? {
		value: Ee,
		label: "Loading older versions…",
		disabled: !0
	} : {
		value: Ee,
		label: `Older versions (${t.count})…`
	}), n;
}
function Oe(e, t, n) {
	if (e === "__older-revisions__") {
		n && !n.loading && n.onLoad();
		return;
	}
	t?.(e);
}
//#endregion
//#region src/lib/slideNavigationKey.ts
function ke(e) {
	let t = e;
	return !t || typeof t.tagName != "string" ? !1 : t.isContentEditable ? !0 : t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT";
}
function Ae(e) {
	if (e.ctrlKey || e.metaKey || e.altKey || ke(e.target)) return null;
	switch (e.key) {
		case "ArrowLeft":
		case "PageUp": return "previous";
		case "ArrowRight":
		case "PageDown": return "next";
		case "Home": return "first";
		case "End": return "last";
		default: return null;
	}
}
function je(e, t, n) {
	if (n <= 0) return t;
	let r = e === "previous" ? t - 1 : e === "next" ? t + 1 : e === "first" ? 1 : n;
	return Math.min(Math.max(r, 1), n);
}
//#endregion
//#region src/components/doc-editor/PresentationView.tsx
var Me = 5;
function Ne({ back: e }) {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: r("h-3.5 w-3.5", e && "rotate-180"),
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M6 3l5 5-5 5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function Pe({ title: e, subtitle: t, revisions: n, olderRevisions: o, revisionId: s, onRevisionChange: l, slideIndex: u, onSlideChange: d, onDownload: f, downloadLabel: p = "Download .pptx", onOpenPreview: m, pending: g, notice: _, state: v = "ready", errorMessage: b, ownerName: x, onRetry: C, maxSlideWidth: w, autoFocus: E = !1, className: D, "data-testid": O = "presentation-view" }) {
	let re = ge(), ie = B(null), j = B(!1);
	if (z(() => {
		!E || j.current || !ie.current || (j.current = !0, ie.current.focus({ preventScroll: !0 }));
	}), v === "loading") return /* @__PURE__ */ U(k, {
		label: "Opening the presentation…",
		testId: `${O}-loading`
	});
	if (v === "no-access") return /* @__PURE__ */ U(y, {
		resource: "this presentation",
		ownerName: x ?? null,
		testId: `${O}-no-access`
	});
	if (v === "error") return /* @__PURE__ */ U(te, {
		title: "This presentation could not be opened",
		...b ? { description: b } : {},
		...C ? {
			actionLabel: "Try again",
			onAction: C
		} : {},
		testId: `${O}-error`
	});
	let M = n.find((e) => e.id === s) ?? n[0], N = M?.slides ?? [];
	if (v === "empty" || !M || N.length === 0) return /* @__PURE__ */ W("div", {
		className: r("flex min-h-0 flex-col gap-3 p-4", D),
		"data-testid": O,
		children: [/* @__PURE__ */ W("div", {
			className: "flex min-w-0 flex-col",
			children: [/* @__PURE__ */ U(c, {
				as: "div",
				className: "text-base font-semibold text-text-primary",
				children: e
			}), t && /* @__PURE__ */ U(c, {
				as: "div",
				className: "truncate text-xs text-text-tertiary",
				"data-testid": `${O}-subtitle`,
				children: t
			})]
		}), /* @__PURE__ */ U(ee, {
			title: "No slides yet",
			description: g?.status === "generating" ? `${g.label} is still being generated.` : g?.status === "failed" ? g.message ?? `${g.label} failed.` : "This presentation has no rendered revision to show.",
			testId: `${O}-empty`
		})]
	});
	let P = N[Math.min(Math.max(u, 1), N.length) - 1];
	return /* @__PURE__ */ W("div", {
		className: r("flex min-h-0 flex-col gap-3 p-4", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", D),
		ref: ie,
		"data-testid": O,
		role: "group",
		tabIndex: 0,
		"aria-roledescription": "Slide deck",
		"aria-label": `${e} — slide ${P.index} of ${N.length}. Use the left and right arrow keys to change slide.`,
		onKeyDown: (e) => {
			let t = Ae(e);
			if (!t) return;
			e.preventDefault();
			let n = je(t, P.index, N.length);
			n !== P.index && d(n);
		},
		children: [
			/* @__PURE__ */ W("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ W("div", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ U(c, {
						as: "div",
						className: "text-base font-semibold text-text-primary",
						"data-testid": `${O}-title`,
						children: e
					}), t && /* @__PURE__ */ U(c, {
						as: "div",
						className: "truncate text-xs text-text-tertiary",
						"data-testid": `${O}-subtitle`,
						children: t
					})]
				}), /* @__PURE__ */ W("div", {
					className: "flex items-center gap-2",
					children: [
						n.length > Me || (o?.count ?? 0) > 0 ? /* @__PURE__ */ U(T, {
							"aria-label": "Revision",
							size: "sm",
							value: M.id,
							onChange: (e) => Oe(e.target.value, l, o),
							options: De(n, o),
							className: "w-auto",
							"data-testid": `${O}-revision-select`
						}) : n.length > 1 && /* @__PURE__ */ U(a, {
							density: "compact",
							children: /* @__PURE__ */ U(ne, {
								"aria-label": "Revision",
								value: M.id,
								onChange: l,
								options: n.map((e) => ({
									label: e.label,
									value: e.id
								})),
								"data-testid": `${O}-revisions`
							})
						}),
						g && /* @__PURE__ */ U(A, {
							state: g.status === "failed" ? "error" : "pending",
							label: `${g.label} ${g.status}`,
							"data-testid": `${O}-pending`
						}),
						f && /* @__PURE__ */ U(i, {
							variant: "secondary",
							size: "sm",
							onClick: f,
							"data-testid": `${O}-download`,
							children: p
						})
					]
				})]
			}),
			/* @__PURE__ */ W("div", {
				className: "flex min-h-0 flex-1 flex-col gap-3 md:flex-row",
				children: [/* @__PURE__ */ W("div", {
					className: "flex min-w-0 flex-1 flex-col gap-2",
					children: [/* @__PURE__ */ U("div", {
						className: "flex min-h-0 flex-1 justify-center",
						children: /* @__PURE__ */ U("div", {
							className: r("flex h-full min-h-[12rem] w-auto max-w-full flex-1 items-center justify-center", "aspect-[16/9] overflow-hidden rounded-lg border border-border bg-surface-hover/40"),
							style: w === void 0 ? void 0 : { maxWidth: w },
							"data-testid": `${O}-stage`,
							children: P.preview ?? /* @__PURE__ */ U(c, {
								className: "text-[13px] text-text-tertiary",
								"data-testid": `${O}-no-preview`,
								children: "This slide’s preview could not be read."
							})
						})
					}), /* @__PURE__ */ W("div", {
						className: "flex items-center justify-center gap-2",
						children: [
							/* @__PURE__ */ U(h, {
								"aria-label": "Previous slide",
								variant: "ghost",
								size: "sm",
								icon: /* @__PURE__ */ U(Ne, { back: !0 }),
								disabled: P.index <= 1,
								onClick: () => d(P.index - 1),
								"data-testid": `${O}-previous`
							}),
							/* @__PURE__ */ U(c, {
								className: "text-[13px] text-text-secondary",
								"data-testid": `${O}-position`,
								children: `Slide ${P.index} of ${N.length}`
							}),
							/* @__PURE__ */ U(h, {
								"aria-label": "Next slide",
								variant: "ghost",
								size: "sm",
								icon: /* @__PURE__ */ U(Ne, {}),
								disabled: P.index >= N.length,
								onClick: () => d(P.index + 1),
								"data-testid": `${O}-next`
							}),
							m && P.preview && /* @__PURE__ */ U(i, {
								variant: "ghost",
								size: "sm",
								onClick: () => m(P.id),
								"data-testid": `${O}-open-preview`,
								children: "Open larger preview"
							})
						]
					})]
				}), /* @__PURE__ */ W("nav", {
					className: "min-w-0 md:w-64",
					"aria-labelledby": re,
					"data-testid": `${O}-outline`,
					children: [/* @__PURE__ */ U(S, {
						as: "div",
						className: "mb-1",
						"data-testid": `${O}-outline-label`,
						children: /* @__PURE__ */ U("span", {
							id: re,
							children: "Slides"
						})
					}), /* @__PURE__ */ U("ol", {
						className: "m-0 flex list-none flex-col gap-0.5 p-0",
						children: N.map((e) => /* @__PURE__ */ U("li", { children: /* @__PURE__ */ W("button", {
							"data-ui-part": "",
							type: "button",
							onClick: () => d(e.index),
							"aria-current": e.id === P.id ? "true" : void 0,
							className: r("flex w-full cursor-pointer items-baseline gap-2 rounded-md border-none bg-transparent px-2 py-1 text-left font-[inherit] text-[13px] text-text-primary transition-colors hover:bg-surface-hover", e.id === P.id && "bg-surface-hover font-medium"),
							"data-testid": `${O}-outline-row`,
							children: [/* @__PURE__ */ U("span", {
								className: "tabular-nums text-text-tertiary",
								children: e.index
							}), /* @__PURE__ */ U("span", {
								className: "truncate",
								children: e.title
							})]
						}) }, e.id))
					})]
				})]
			}),
			_ && /* @__PURE__ */ U(c, {
				className: "text-[11.5px] text-text-tertiary",
				"data-testid": `${O}-notice`,
				children: _
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/svgPreview.ts
function Fe(e) {
	if (!e) return;
	let t = e.trim();
	if (t) return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`;
}
//#endregion
//#region src/components/doc-editor/presentation/deckSpec.ts
var Ie = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, Le = [
	"highlight",
	"accent",
	"bold",
	"underline",
	"outline",
	"gradient"
];
function Re(e) {
	return e === void 0 ? "" : (typeof e == "string" ? e : e.map((e) => e.text).join("")).replace(/\s+/g, " ").trim();
}
function ze(e) {
	return Array.isArray(e) ? e : void 0;
}
var Be = [
	"corner",
	"background",
	"title"
];
function Ve(e) {
	return typeof e == "string" ? e : e.map((e) => ({ ...e }));
}
function He(e) {
	let { title: t, bullets: n, ...r } = e;
	return {
		...r,
		title: Re(t),
		...n ? { bullets: n.map((e) => Re(e)) } : {}
	};
}
var Ue = 40, G = 8, We = 200, Ge = 120, Ke = 200, qe = 60, Je = 2e3, Ye = 24, Xe = 6, Ze = 400, Qe = 10, $e = 6, et = 2, tt = 4, nt = 12, rt = 60, it = 24, at = 8, ot = 5, st = 40, ct = 5, lt = 120, ut = 40, dt = 140, ft = 3, pt = 6, mt = 16, ht = 40, gt = 80, _t = 6, vt = 80, yt = 100, bt = 3, xt = 120, St = 100, Ct = 40, wt = 140, Tt = 3, Et = 4, Dt = 3, K = 5, Ot = 24, kt = 2, At = 8, jt = 40, Mt = 48, Nt = 80, Pt = 3, Ft = 5, It = 40, q = 60, Lt = 2e3, Rt = 200, zt = 3, Bt = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, Vt = [
	"title",
	"section",
	"bullets",
	"two-column",
	"chart",
	"quote",
	"image",
	"key-figures",
	"table",
	"comparison",
	"timeline",
	"agenda",
	"closing",
	"big-quote",
	"process",
	"cards",
	"matrix",
	"big-number",
	"image-text",
	"image-full",
	"people",
	"funnel",
	"kpi"
], Ht = [
	"image",
	"image-text",
	"image-full"
], Ut = [
	{
		id: "openers",
		label: "Openers",
		layouts: [
			"title",
			"section",
			"agenda",
			"big-quote"
		]
	},
	{
		id: "numbers",
		label: "Numbers",
		layouts: [
			"key-figures",
			"big-number",
			"kpi"
		]
	},
	{
		id: "lists",
		label: "Lists and steps",
		layouts: [
			"bullets",
			"two-column",
			"cards",
			"process",
			"timeline"
		]
	},
	{
		id: "comparisons",
		label: "Comparisons",
		layouts: [
			"comparison",
			"matrix",
			"table"
		]
	},
	{
		id: "charts",
		label: "Charts",
		layouts: ["chart", "funnel"]
	},
	{
		id: "people",
		label: "People",
		layouts: ["people", "quote"]
	},
	{
		id: "images",
		label: "Images",
		layouts: [
			"image",
			"image-text",
			"image-full"
		]
	},
	{
		id: "closers",
		label: "Closers",
		layouts: ["closing"]
	}
], Wt = {
	title: "Title",
	section: "Section divider",
	bullets: "Bullets",
	"two-column": "Two columns",
	chart: "Chart",
	quote: "Quote",
	image: "Image",
	"key-figures": "Key figures",
	table: "Table",
	comparison: "Comparison",
	timeline: "Timeline",
	agenda: "Agenda",
	closing: "Closing",
	"big-quote": "Big quote",
	process: "Process",
	cards: "Cards",
	matrix: "Matrix",
	"big-number": "Big number",
	"image-text": "Image and text",
	"image-full": "Full-bleed image",
	people: "People",
	funnel: "Funnel",
	kpi: "KPI"
}, J = {
	title: "The opening slide: the deck title and who it is for.",
	section: "A divider that opens the next part of the talk.",
	bullets: "A short list of points under one heading.",
	"two-column": "Two lists side by side.",
	chart: "Numbers over time or across groups, as bars, lines, stacked bars or a pie.",
	quote: "One attributed quotation, large.",
	image: "A picture with its caption.",
	"key-figures": "Two to four headline numbers, each with a label and an optional change.",
	table: "A small grid of short text: up to 8 rows by 5 columns.",
	comparison: "Two options weighed side by side, and the line that settles it.",
	timeline: "Three to six dated steps, in order.",
	agenda: "What the talk covers, with the current part marked.",
	closing: "The last word: a closing line, next steps and who to contact.",
	"big-quote": "One quotation set as the whole slide.",
	process: "Three to five numbered steps, each with an icon.",
	cards: "Three or four titled cards with an icon and a line each.",
	matrix: "A two-by-two: two axes and four quadrants.",
	"big-number": "One headline number and the story behind it.",
	"image-text": "A picture beside the words.",
	"image-full": "A picture filling the slide, the words over it.",
	people: "Two to eight people: name, role and a line each.",
	funnel: "Three to five stages, widest first, each with its count.",
	kpi: "Headline numbers above the chart that explains them."
}, Y = [
	"bold",
	"editorial",
	"minimal",
	"playful",
	"corporate"
], Gt = {
	bold: "Bold",
	editorial: "Editorial",
	minimal: "Minimal",
	playful: "Playful",
	corporate: "Corporate"
}, Kt = {
	bold: "Full-colour covers and dividers, heavy type.",
	editorial: "Serif headings, rules and a corner bracket.",
	minimal: "Quiet: white space, thin lines, no motif.",
	playful: "Rounded cards, a stronger tint, confetti and blobs.",
	corporate: "Arial, square corners, flat accent fields."
}, qt = {
	corner: "Corner",
	background: "Background",
	title: "Beside the title"
}, Jt = [
	"bar",
	"line",
	"stacked-bar",
	"pie"
], Yt = {
	bar: "Bar",
	line: "Line",
	"stacked-bar": "Stacked bar",
	pie: "Pie"
}, Xt = [
	"product",
	"engineering",
	"plain"
];
function Zt(e) {
	return !!e && typeof e == "object" && typeof e.ref == "string";
}
function Qt(e) {
	return e.slides.filter((e) => e.sources.length === 0).map((e) => e.id);
}
function $t(e) {
	return e.slides.length > 0 && Qt(e).length === 0;
}
function en(e, t = "s") {
	let n = new Set(e.slides.map((e) => e.id)), r = e.slides.length + 1;
	for (; n.has(`${t}${r}`);) r += 1;
	return `${t}${r}`;
}
function tn(e, t = "bullets") {
	return nn({
		id: e,
		layout: t,
		title: "",
		sources: []
	}, t);
}
function nn(e, t) {
	let n = {
		...e,
		layout: t
	};
	if (t === "bullets" && !n.bullets && (n.bullets = [""]), t === "two-column" && !n.columns && (n.columns = [[""], [""]]), t === "chart" && !n.chart && (n.chart = {
		kind: "bar",
		labels: ["Q1", "Q2"],
		series: [{
			name: "Series 1",
			values: [0, 0]
		}]
	}), t === "quote" && !n.quote && (n.quote = {
		text: "",
		by: ""
	}), t === "image" && !n.image && (n.image = { alt: "" }), t === "key-figures" && !n.figures && (n.figures = [{
		value: "",
		label: ""
	}, {
		value: "",
		label: ""
	}]), t === "table" && !n.table && (n.table = {
		header: ["", ""],
		rows: [["", ""]]
	}), t === "comparison" && !n.comparison) {
		let [e, t] = n.columns ?? [[""], [""]];
		n.comparison = {
			left: {
				title: "",
				points: e.length ? e.slice(0, 5) : [""]
			},
			right: {
				title: "",
				points: t.length ? t.slice(0, 5) : [""]
			}
		};
	}
	if (t === "timeline" && !n.timeline && (n.timeline = [
		{
			date: "",
			label: ""
		},
		{
			date: "",
			label: ""
		},
		{
			date: "",
			label: ""
		}
	]), t === "agenda" && !n.agenda && (n.agenda = { items: [""] }), t === "closing" && !n.closing && (n.closing = { line: "" }), t === "big-quote" && !n.quote && (n.quote = {
		text: "",
		by: ""
	}), (t === "image-text" || t === "image-full") && !n.image && (n.image = { alt: "" }), t === "cards" || t === "process") {
		let e = n.items ?? [];
		e.length < 3 && (n.items = [...e, ...Array.from({ length: Math.max(0, 3 - e.length) }, () => ({ title: "" }))]);
	}
	return t === "matrix" && !n.matrix && (n.matrix = {
		x: ["", ""],
		y: ["", ""],
		quadrants: [
			{ title: "" },
			{ title: "" },
			{ title: "" },
			{ title: "" }
		]
	}), t === "people" && !n.people && (n.people = [{
		name: "",
		role: ""
	}, {
		name: "",
		role: ""
	}]), t === "funnel" && !n.funnel && (n.funnel = [
		{
			label: "",
			value: ""
		},
		{
			label: "",
			value: ""
		},
		{
			label: "",
			value: ""
		}
	]), t === "big-number" && !n.figures?.length && (n.figures = [{
		value: "",
		label: ""
	}]), t === "kpi" && (n.figures ||= [{
		value: "",
		label: ""
	}, {
		value: "",
		label: ""
	}], n.chart ||= {
		kind: "bar",
		labels: ["Q1", "Q2"],
		series: [{
			name: "Series 1",
			values: [0, 0]
		}]
	}), n;
}
var rn = {
	title: [],
	section: [],
	bullets: [],
	"two-column": ["columns"],
	chart: ["chart"],
	quote: ["quote"],
	image: ["image"],
	"key-figures": ["figures"],
	table: ["table"],
	comparison: ["comparison"],
	timeline: ["timeline"],
	agenda: ["agenda"],
	closing: ["closing"],
	"big-quote": ["quote"],
	process: ["items"],
	cards: ["items"],
	matrix: ["matrix"],
	"big-number": ["figures"],
	"image-text": ["image"],
	"image-full": ["image"],
	people: ["people"],
	funnel: ["funnel"],
	kpi: ["figures", "chart"]
}, an = [...new Set(Object.values(rn).flat())];
function on(e) {
	switch (e) {
		case "cards": return [3, 4];
		case "process": return [3, 5];
		case "people": return [2, 8];
		case "funnel": return [3, 5];
		case "big-number": return [1, 1];
		case "key-figures":
		case "kpi": return [2, 4];
		case "timeline": return [3, 6];
		default: return;
	}
}
function sn(e) {
	let t = rn[e.layout], n = an.filter((n) => !t.includes(n) && e[n] !== void 0), r = on(e.layout)?.[1], i = e.layout === "cards" || e.layout === "process" ? "items" : e.layout === "big-number" ? "figures" : void 0, a = i ? e[i] : void 0, o = i && r !== void 0 && a && a.length > r;
	if (!n.length && !o) return e;
	let s = { ...e };
	for (let e of n) delete s[e];
	return o && i === "items" && (s.items = e.items.slice(0, r)), o && i === "figures" && (s.figures = e.figures.slice(0, r)), s;
}
function cn(e) {
	let t = !1, n = e.slides.map((e) => {
		let n = sn(e);
		return n !== e && (t = !0), n;
	});
	return t ? {
		...e,
		slides: n
	} : e;
}
function ln(e, t) {
	let n = e.slides.findIndex((e) => e.id === t.id);
	if (n === -1) return e;
	let r = e.slides.slice();
	return r[n] = t, {
		...e,
		slides: r
	};
}
function un(e, t, n) {
	let { slides: r } = e;
	if (t === n || t < 0 || t >= r.length || n < 0 || n >= r.length) return e;
	let i = r.slice(), [a] = i.splice(t, 1);
	return i.splice(n, 0, a), {
		...e,
		slides: i
	};
}
function dn(e, t, n = "bullets") {
	if (e.slides.length >= 40) return e;
	let r = tn(en(e), n), i = e.slides.slice();
	return i.splice(Math.min(Math.max(t + 1, 0), i.length), 0, r), {
		...e,
		slides: i
	};
}
function fn(e, t) {
	if (e.slides.length >= 40) return e;
	let n = e.slides.findIndex((e) => e.id === t);
	if (n === -1) return e;
	let r = e.slides[n], i = {
		...r,
		id: en(e),
		title: Ve(r.title),
		bullets: r.bullets ? r.bullets.map(Ve) : void 0,
		columns: r.columns ? [r.columns[0].slice(), r.columns[1].slice()] : void 0,
		chart: r.chart ? {
			kind: r.chart.kind,
			labels: r.chart.labels.slice(),
			series: r.chart.series.map((e) => ({
				name: e.name,
				values: e.values.slice()
			}))
		} : void 0,
		quote: r.quote ? { ...r.quote } : void 0,
		image: r.image ? { ...r.image } : void 0,
		figures: r.figures ? r.figures.map((e) => ({ ...e })) : void 0,
		table: r.table ? {
			header: r.table.header.slice(),
			rows: r.table.rows.map((e) => e.slice())
		} : void 0,
		comparison: r.comparison ? {
			left: {
				...r.comparison.left,
				points: r.comparison.left.points.slice()
			},
			right: {
				...r.comparison.right,
				points: r.comparison.right.points.slice()
			},
			...r.comparison.verdict === void 0 ? {} : { verdict: r.comparison.verdict }
		} : void 0,
		timeline: r.timeline ? r.timeline.map((e) => ({ ...e })) : void 0,
		agenda: r.agenda ? {
			...r.agenda,
			items: r.agenda.items.slice()
		} : void 0,
		closing: r.closing ? {
			...r.closing,
			...r.closing.nextSteps ? { nextSteps: r.closing.nextSteps.slice() } : {}
		} : void 0,
		items: r.items ? r.items.map((e) => ({ ...e })) : void 0,
		matrix: r.matrix ? {
			x: [r.matrix.x[0], r.matrix.x[1]],
			y: [r.matrix.y[0], r.matrix.y[1]],
			quadrants: r.matrix.quadrants.map((e) => ({ ...e }))
		} : void 0,
		people: r.people ? r.people.map((e) => ({ ...e })) : void 0,
		funnel: r.funnel ? r.funnel.map((e) => ({ ...e })) : void 0,
		decoration: r.decoration && r.decoration !== "none" ? { ...r.decoration } : r.decoration,
		sources: r.sources.map((e) => ({ ...e }))
	};
	for (let e of Object.keys(i)) i[e] === void 0 && delete i[e];
	let a = e.slides.slice();
	return a.splice(n + 1, 0, i), {
		...e,
		slides: a
	};
}
function pn(e, t) {
	if (e.slides.length <= 1) return e;
	let n = e.slides.filter((e) => e.id !== t);
	return n.length === e.slides.length ? e : {
		...e,
		slides: n
	};
}
function mn(e) {
	let t = e.reduce((e, t) => {
		let n = /^v(\d+)$/i.exec(t.label.trim());
		return n ? Math.max(e, Number(n[1])) : e;
	}, 0);
	return `v${Math.max(t, e.length) + 1}`;
}
var hn = /^[a-z0-9]+(?:-[a-z0-9]+)*$/, gn = [], _n = [];
function vn(e) {
	return typeof e == "string" && (gn.length ? gn.includes(e) : hn.test(e));
}
function yn(e) {
	return typeof e == "string" && (_n.length ? _n.includes(e) : hn.test(e));
}
var bn = /* @__PURE__ */ new Set([
	"product",
	"engineering",
	"plain"
]), xn = /* @__PURE__ */ new Set([
	"title",
	"section",
	"bullets",
	"two-column",
	"chart",
	"quote",
	"image",
	"key-figures",
	"table",
	"comparison",
	"timeline",
	"agenda",
	"closing",
	"big-quote",
	"process",
	"cards",
	"matrix",
	"big-number",
	"image-text",
	"image-full",
	"people",
	"funnel",
	"kpi"
]), Sn = /* @__PURE__ */ new Set([
	"title",
	"subtitle",
	"theme",
	"slides"
]), Cn = /* @__PURE__ */ new Set([
	"id",
	"layout",
	"title",
	"eyebrow",
	"bullets",
	"columns",
	"chart",
	"quote",
	"image",
	"figures",
	"table",
	"comparison",
	"timeline",
	"agenda",
	"closing",
	"items",
	"matrix",
	"people",
	"funnel",
	"decoration",
	"notes",
	"sources"
]), wn = /* @__PURE__ */ new Set(["ref"]), Tn = /* @__PURE__ */ new Set([
	"documentId",
	"anchor",
	"title"
]), En = /* @__PURE__ */ new Set([
	"kind",
	"labels",
	"series"
]), Dn = /* @__PURE__ */ new Set([
	"bar",
	"line",
	"stacked-bar",
	"pie"
]), On = /* @__PURE__ */ new Set(["name", "values"]), kn = /* @__PURE__ */ new Set(["text", "by"]), An = /* @__PURE__ */ new Set([
	"alt",
	"assetId",
	"url",
	"side"
]), jn = /* @__PURE__ */ new Set([
	"value",
	"label",
	"delta",
	"context",
	"icon"
]), Mn = /* @__PURE__ */ new Set([
	"title",
	"text",
	"icon"
]), Nn = /* @__PURE__ */ new Set([
	"x",
	"y",
	"quadrants"
]), Pn = /* @__PURE__ */ new Set([
	"name",
	"role",
	"detail",
	"assetId"
]), Fn = /* @__PURE__ */ new Set([
	"label",
	"value",
	"detail"
]), In = {
	chart: ["chart", "kpi"],
	quote: ["quote", "big-quote"],
	image: [
		"image",
		"image-text",
		"image-full"
	],
	figures: [
		"key-figures",
		"big-number",
		"kpi"
	],
	table: ["table"],
	comparison: ["comparison"],
	timeline: ["timeline"],
	agenda: ["agenda"],
	closing: ["closing"],
	items: ["cards", "process"],
	matrix: ["matrix"],
	people: ["people"],
	funnel: ["funnel"]
}, Ln = /* @__PURE__ */ new Set(["header", "rows"]), Rn = /* @__PURE__ */ new Set([
	"left",
	"right",
	"verdict"
]), zn = /* @__PURE__ */ new Set([
	"title",
	"points",
	"icon"
]), Bn = /* @__PURE__ */ new Set([
	"date",
	"label",
	"detail"
]), Vn = /* @__PURE__ */ new Set(["items", "current"]), Hn = /* @__PURE__ */ new Set([
	"line",
	"nextSteps",
	"contact"
]);
function X(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function Un(e) {
	if (typeof e == "string") return e.replace(/\s+/g, " ").trim() || void 0;
}
function Wn(e) {
	if (typeof e == "string") return e.replace(/[ \t]+$/gm, "").trim() || void 0;
}
function Z(e, t) {
	return Object.keys(e).filter((n) => !t.has(n) && e[n] !== void 0);
}
function Gn(e, t = {}) {
	gn = t.iconNames ?? [], _n = t.graphicNames ?? [];
	let n = [];
	if (!X(e)) return {
		ok: !1,
		errors: ["deck: expected an object"]
	};
	for (let t of Z(e, Sn)) n.push(`deck: unknown field '${t}'`);
	let r = Un(e.title);
	r ? r.length > 120 && n.push("deck.title: longer than 120 characters") : n.push("deck.title: required");
	let i = Un(e.subtitle);
	e.subtitle !== void 0 && !i && n.push("deck.subtitle: must be a non-empty string when present"), i && i.length > 200 && n.push("deck.subtitle: longer than 200 characters");
	let a;
	if (e.theme !== void 0 && (a = Kn(e.theme, n)), !Array.isArray(e.slides) || e.slides.length === 0) return n.push("deck.slides: at least one slide is required"), {
		ok: !1,
		errors: n
	};
	e.slides.length > 40 && n.push(`deck.slides: ${e.slides.length} slides, the cap is 40`);
	let o = [], s = /* @__PURE__ */ new Set();
	return e.slides.slice(0, 40).forEach((e, t) => {
		let r = qn(e, t, s, n);
		r && o.push(r);
	}), n.length ? {
		ok: !1,
		errors: n
	} : {
		ok: !0,
		spec: {
			title: r,
			...i ? { subtitle: i } : {},
			...a ? { theme: a } : {},
			slides: o
		}
	};
}
function Kn(e, t) {
	let n = "deck.theme: must be 'product', 'engineering', 'plain' or { ref: '<theme id>' } naming a theme you were given";
	if (typeof e == "string") {
		if (bn.has(e)) return e;
		t.push(n);
		return;
	}
	if (!X(e)) {
		t.push(n);
		return;
	}
	let r = Z(e, wn);
	if (r.length) {
		t.push(`deck.theme: a deck names its theme and never describes it; only { ref } is accepted, not ${r.map((e) => `'${e}'`).join(", ")}`);
		return;
	}
	let i = typeof e.ref == "string" ? e.ref.trim() : "";
	if (!Ie.test(i)) {
		t.push(`deck.theme.ref: must match ${Ie} (a theme id you were given)`);
		return;
	}
	return { ref: i };
}
function qn(e, t, n, r) {
	let i = `slides[${t}]`;
	if (!X(e)) return r.push(`${i}: expected an object`), null;
	for (let t of Z(e, Cn)) r.push(`${i}: unknown field '${t}'`);
	let a = typeof e.id == "string" ? e.id.trim() : "";
	Bt.test(a) ? n.has(a) ? r.push(`${i}.id: '${a}' is used twice`) : n.add(a) : r.push(`${i}.id: must match ${Bt} (letters, digits, '_' and '-')`);
	let o = typeof e.layout == "string" ? e.layout : "";
	xn.has(o) || r.push(`${i}.layout: must be one of ${[...xn].join(", ")}`);
	let s = e.title === void 0 ? void 0 : Zn(e.title, `${i}.title`, 120, r);
	e.title === void 0 && r.push(`${i}.title: required`);
	let c = Un(e.eyebrow);
	e.eyebrow !== void 0 && !c && r.push(`${i}.eyebrow: must be a non-empty string when present`), c && c.length > 60 && r.push(`${i}.eyebrow: longer than 60 characters`);
	let l = Wn(e.notes);
	l && l.length > 2e3 && r.push(`${i}.notes: longer than ${Je} characters`);
	let u = e.bullets === void 0 ? void 0 : Qn(e.bullets, `${i}.bullets`, r), d = e.columns === void 0 ? void 0 : er(e.columns, i, r), f = e.chart === void 0 ? void 0 : tr(e.chart, `${i}.chart`, r), p = e.quote === void 0 ? void 0 : nr(e.quote, `${i}.quote`, r), m = e.image === void 0 ? void 0 : rr(e.image, `${i}.image`, r), h = o === "big-number" ? [1, 1] : [2, 4], g = e.figures === void 0 ? void 0 : dr(e.figures, `${i}.figures`, r, h), _ = e.table === void 0 ? void 0 : fr(e.table, `${i}.table`, r), v = e.comparison === void 0 ? void 0 : pr(e.comparison, `${i}.comparison`, r), y = e.timeline === void 0 ? void 0 : mr(e.timeline, `${i}.timeline`, r), b = e.agenda === void 0 ? void 0 : hr(e.agenda, `${i}.agenda`, r), x = e.closing === void 0 ? void 0 : gr(e.closing, `${i}.closing`, r), S = o === "process" ? [3, 5] : [3, 4], C = e.items === void 0 ? void 0 : or(e.items, `${i}.items`, S, r), w = e.matrix === void 0 ? void 0 : sr(e.matrix, `${i}.matrix`, r), T = e.people === void 0 ? void 0 : cr(e.people, `${i}.people`, r), E = e.funnel === void 0 ? void 0 : lr(e.funnel, `${i}.funnel`, r);
	o === "bullets" && !u?.length && r.push(`${i}: a 'bullets' slide needs at least one bullet`), o === "two-column" && !d && r.push(`${i}: a 'two-column' slide needs columns`), o === "chart" && !f && r.push(`${i}: a 'chart' slide needs a chart`), o === "kpi" && !f && e.chart === void 0 && r.push(`${i}: a 'kpi' slide needs a chart`), o === "quote" && !p && r.push(`${i}: a 'quote' slide needs a quote`), o === "big-quote" && !p && e.quote === void 0 && r.push(`${i}: a 'big-quote' slide needs a quote`), o === "image" && !m && r.push(`${i}: an 'image' slide needs image.alt`), (o === "image-text" || o === "image-full") && !m && e.image === void 0 && r.push(`${i}: an '${o}' slide needs image.alt`), o === "big-number" && e.bullets !== void 0 && Array.isArray(e.bullets) && e.bullets.length > 3 && r.push(`${i}.bullets: a 'big-number' story takes at most 3 bullets`), d && o !== "two-column" && r.push(`${i}.columns: only a 'two-column' slide may carry columns`);
	let D = [
		[f, "chart"],
		[p, "quote"],
		[m, "image"],
		[g, "figures"],
		[_, "table"],
		[v, "comparison"],
		[y, "timeline"],
		[b, "agenda"],
		[x, "closing"],
		[C, "items"],
		[w, "matrix"],
		[T, "people"],
		[E, "funnel"]
	];
	for (let [t, n] of D) {
		let a = In[n], s = a.length === 1 ? `a '${a[0]}' slide` : `${a.map((e) => `'${e}'`).join(", ")} slides`;
		if ([
			"figures",
			"table",
			"comparison",
			"timeline",
			"agenda",
			"closing",
			"items",
			"matrix",
			"people",
			"funnel"
		].includes(n) && a.includes(o) && !t && e[n] === void 0 && r.push(`${i}: a '${o}' slide needs ${n}`), t && !a.includes(o)) {
			let e = {
				chart: "a chart",
				quote: "a quote",
				image: "an image"
			}[n] ?? n;
			r.push(`${i}.${n}: only ${s} may carry ${e}`);
		}
	}
	o === "chart" && f && f.kind === "pie" && f.series.length !== 1 && r.push(`${i}.chart.series: a pie takes exactly one series`), o === "chart" && f && f.kind === "pie" && f.labels.length > 6 && r.push(`${i}.chart.labels: a pie takes at most 6 slices`);
	let O = _r(e.sources, i, r), ee = e.decoration === void 0 ? void 0 : Yn(e.decoration, `${i}.decoration`, r);
	return !a || !s || !xn.has(o) ? null : {
		id: a,
		layout: o,
		title: s,
		...c ? { eyebrow: c } : {},
		...u?.length ? { bullets: u } : {},
		...d ? { columns: d } : {},
		...f ? { chart: f } : {},
		...p ? { quote: p } : {},
		...m ? { image: m } : {},
		...g ? { figures: g } : {},
		..._ ? { table: _ } : {},
		...v ? { comparison: v } : {},
		...y ? { timeline: y } : {},
		...b ? { agenda: b } : {},
		...x ? { closing: x } : {},
		...C ? { items: C } : {},
		...w ? { matrix: w } : {},
		...T ? { people: T } : {},
		...E ? { funnel: E } : {},
		...ee ? { decoration: ee } : {},
		...l ? { notes: l } : {},
		sources: O
	};
}
var Jn = /* @__PURE__ */ new Set(["graphic", "placement"]);
function Yn(e, t, n) {
	if (e === "none") return "none";
	if (!X(e)) {
		n.push(`${t}: expected 'none' or { graphic, placement? }`);
		return;
	}
	for (let r of Z(e, Jn)) n.push(`${t}: unknown field '${r}'`);
	if (!yn(e.graphic)) {
		n.push(`${t}.graphic: unknown graphic '${String(e.graphic)}'; use one of ${_n.join(", ")}`);
		return;
	}
	if (e.placement !== void 0 && !Be.includes(e.placement)) {
		n.push(`${t}.placement: must be one of ${Be.join(", ")}`);
		return;
	}
	return {
		graphic: e.graphic,
		...e.placement ? { placement: e.placement } : {}
	};
}
var Xn = /* @__PURE__ */ new Set(["text", "emphasis"]);
function Zn(e, t, n, r) {
	if (typeof e == "string") {
		let i = Un(e);
		if (!i) {
			r.push(`${t}: must be a non-empty string`);
			return;
		}
		if (i.length > n) {
			r.push(`${t}: longer than ${n} characters`);
			return;
		}
		return i;
	}
	if (!Array.isArray(e)) {
		r.push(`${t}: expected a string or an array of runs`);
		return;
	}
	if (!e.length) {
		r.push(`${t}: an array of runs must not be empty`);
		return;
	}
	let i = [], a = !0;
	if (e.forEach((e, n) => {
		if (!X(e)) {
			r.push(`${t}[${n}]: expected a run { text, emphasis? }`), a = !1;
			return;
		}
		for (let i of Z(e, Xn)) r.push(`${t}[${n}]: unknown field '${i}'`), a = !1;
		if (typeof e.text != "string" || !e.text.trim()) {
			r.push(`${t}[${n}].text: must be a non-empty string`), a = !1;
			return;
		}
		if (e.emphasis !== void 0 && !Le.includes(e.emphasis)) {
			r.push(`${t}[${n}].emphasis: must be one of ${Le.join(", ")}`), a = !1;
			return;
		}
		i.push({
			text: e.text.replace(/[\t\r\n]+/g, " "),
			...e.emphasis ? { emphasis: e.emphasis } : {}
		});
	}), a) {
		if (Re(i).length > n) {
			r.push(`${t}: longer than ${n} characters`);
			return;
		}
		return i;
	}
}
function Qn(e, t, n) {
	if (!Array.isArray(e)) return n.push(`${t}: expected an array of strings or runs`), [];
	e.length > 8 && n.push(`${t}: ${e.length} bullets, the cap is 8`);
	let r = [];
	return e.slice(0, 8).forEach((e, i) => {
		let a = Zn(e, `${t}[${i}]`, 200, n);
		a !== void 0 && r.push(a);
	}), r;
}
function $n(e, t, n) {
	if (!Array.isArray(e)) return n.push(`${t}: expected an array of strings`), [];
	e.length > 8 && n.push(`${t}: ${e.length} bullets, the cap is 8`);
	let r = [];
	return e.slice(0, 8).forEach((e, i) => {
		let a = Un(e);
		if (!a) {
			n.push(`${t}[${i}]: must be a non-empty string`);
			return;
		}
		if (a.length > 200) {
			n.push(`${t}[${i}]: longer than 200 characters`);
			return;
		}
		r.push(a);
	}), r;
}
function er(e, t, n) {
	if (!Array.isArray(e) || e.length !== 2) {
		n.push(`${t}.columns: expected exactly two arrays of bullets`);
		return;
	}
	let r = $n(e[0], `${t}.columns[0]`, n), i = $n(e[1], `${t}.columns[1]`, n);
	if (!r.length && !i.length) {
		n.push(`${t}.columns: both columns are empty`);
		return;
	}
	return [r, i];
}
function tr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected an object`);
		return;
	}
	for (let r of Z(e, En)) n.push(`${t}: unknown field '${r}'`);
	let r = typeof e.kind == "string" && Dn.has(e.kind) ? e.kind : void 0;
	r || n.push(`${t}.kind: must be 'bar', 'line', 'stacked-bar' or 'pie'`);
	let i = [];
	!Array.isArray(e.labels) || e.labels.length === 0 ? n.push(`${t}.labels: at least one label is required`) : (e.labels.length > 24 && n.push(`${t}.labels: ${e.labels.length} labels, the cap is 24`), e.labels.slice(0, 24).forEach((e, r) => {
		let a = Un(e);
		if (!a) {
			n.push(`${t}.labels[${r}]: must be a non-empty string`);
			return;
		}
		i.push(a.slice(0, 40));
	}));
	let a = [];
	if (!Array.isArray(e.series) || e.series.length === 0 ? n.push(`${t}.series: at least one series is required`) : (e.series.length > 6 && n.push(`${t}.series: ${e.series.length} series, the cap is 6`), e.series.slice(0, 6).forEach((e, o) => {
		let s = `${t}.series[${o}]`;
		if (!X(e)) {
			n.push(`${s}: expected an object`);
			return;
		}
		for (let t of Z(e, On)) n.push(`${s}: unknown field '${t}'`);
		let c = Un(e.name);
		if (!c) {
			n.push(`${s}.name: required`);
			return;
		}
		if (!Array.isArray(e.values) || e.values.some((e) => typeof e != "number" || !Number.isFinite(e))) {
			n.push(`${s}.values: expected finite numbers`);
			return;
		}
		if (e.values.length !== i.length) {
			n.push(`${s}.values: ${e.values.length} values for ${i.length} labels`);
			return;
		}
		if (r === "pie" && e.values.some((e) => e < 0)) {
			n.push(`${s}.values: a pie's values must be 0 or more`);
			return;
		}
		if (r === "pie" && !e.values.some((e) => e > 0)) {
			n.push(`${s}.values: a pie needs at least one value above 0`);
			return;
		}
		a.push({
			name: c.slice(0, 40),
			values: e.values
		});
	})), !(!r || !i.length || !a.length)) return {
		kind: r,
		labels: i,
		series: a
	};
}
function nr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected an object`);
		return;
	}
	for (let r of Z(e, kn)) n.push(`${t}: unknown field '${r}'`);
	let r = Un(e.text), i = Un(e.by);
	if (r ? r.length > 400 && n.push(`${t}.text: longer than 400 characters`) : n.push(`${t}.text: required`), i || n.push(`${t}.by: required — an unattributed quote is not a source`), !(!r || !i)) return {
		text: r,
		by: i.slice(0, 80)
	};
}
function rr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected an object`);
		return;
	}
	for (let r of Z(e, An)) n.push(`${t}: unknown field '${r}'`);
	let r = Un(e.alt);
	if (!r) {
		n.push(`${t}.alt: required`);
		return;
	}
	if (r.length > 200) {
		n.push(`${t}.alt: longer than 200 characters`);
		return;
	}
	let i = Q(e.assetId, `${t}.assetId`, 200, n, !1), a;
	e.url !== void 0 && (a = typeof e.url == "string" ? e.url.trim() : "", (!/^https:\/\/[^\s]+$/.test(a) || a.length > 2e3) && (n.push(`${t}.url: must be an https URL of at most ${Lt} characters`), a = void 0)), e.side !== void 0 && e.side !== "left" && e.side !== "right" && n.push(`${t}.side: must be 'left' or 'right'`);
	let o = e.side === "left" || e.side === "right" ? e.side : void 0;
	return {
		alt: r,
		...i ? { assetId: i } : {},
		...a ? { url: a } : {},
		...o ? { side: o } : {}
	};
}
function ir(e, t, n) {
	if (e !== void 0) {
		if (!vn(e)) {
			n.push(`${t}: unknown icon '${String(e)}'; use one of ${gn.join(", ")}`);
			return;
		}
		return e;
	}
}
function ar(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected { title, text?, icon? }`);
		return;
	}
	for (let r of Z(e, Mn)) n.push(`${t}: unknown field '${r}'`);
	let r = Q(e.title, `${t}.title`, 40, n), i = Q(e.text, `${t}.text`, 140, n, !1), a = ir(e.icon, `${t}.icon`, n);
	return r ? {
		title: r,
		...i ? { text: i } : {},
		...a ? { icon: a } : {}
	} : void 0;
}
function or(e, t, [n, r], i) {
	if (!Array.isArray(e)) {
		i.push(`${t}: expected an array of { title, text?, icon? }`);
		return;
	}
	(e.length < n || e.length > r) && i.push(`${t}: ${e.length} items, expected ${n} to ${r}`);
	let a = i.length, o = e.slice(0, r).map((e, n) => ar(e, `${t}[${n}]`, i));
	return i.length === a && e.length >= n && e.length <= r ? o : void 0;
}
function sr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected { x, y, quadrants }`);
		return;
	}
	for (let r of Z(e, Nn)) n.push(`${t}: unknown field '${r}'`);
	let r = n.length, i = ur(e.x, `${t}.x`, 2, 2, 24, n), a = ur(e.y, `${t}.y`, 2, 2, 24, n);
	if (!Array.isArray(e.quadrants) || e.quadrants.length !== 4) {
		n.push(`${t}.quadrants: exactly four { title, text?, icon? }, top-left, top-right, bottom-left, bottom-right`);
		return;
	}
	let o = e.quadrants.map((e, r) => ar(e, `${t}.quadrants[${r}]`, n));
	if (n.length === r) return {
		x: i,
		y: a,
		quadrants: o
	};
}
function cr(e, t, n) {
	if (!Array.isArray(e)) {
		n.push(`${t}: expected an array of { name, role, detail?, assetId? }`);
		return;
	}
	(e.length < 2 || e.length > 8) && n.push(`${t}: ${e.length} people, expected 2 to 8`);
	let r = n.length, i = [];
	return e.slice(0, 8).forEach((e, r) => {
		let a = `${t}[${r}]`;
		if (!X(e)) {
			n.push(`${a}: expected an object`);
			return;
		}
		for (let t of Z(e, Pn)) n.push(`${a}: unknown field '${t}'`);
		let o = Q(e.name, `${a}.name`, 40, n), s = Q(e.role, `${a}.role`, 48, n), c = Q(e.detail, `${a}.detail`, 80, n, !1), l = Q(e.assetId, `${a}.assetId`, 200, n, !1);
		o && s && i.push({
			name: o,
			role: s,
			...c ? { detail: c } : {},
			...l ? { assetId: l } : {}
		});
	}), n.length === r && e.length >= 2 && e.length <= 8 ? i : void 0;
}
function lr(e, t, n) {
	if (!Array.isArray(e)) {
		n.push(`${t}: expected an array of { label, value, detail? }`);
		return;
	}
	(e.length < 3 || e.length > 5) && n.push(`${t}: ${e.length} stages, expected 3 to 5`);
	let r = n.length, i = [];
	return e.slice(0, 5).forEach((e, r) => {
		let a = `${t}[${r}]`;
		if (!X(e)) {
			n.push(`${a}: expected an object`);
			return;
		}
		for (let t of Z(e, Fn)) n.push(`${a}: unknown field '${t}'`);
		let o = Q(e.label, `${a}.label`, 40, n), s = Q(e.value, `${a}.value`, 12, n), c = Q(e.detail, `${a}.detail`, 60, n, !1);
		o && s && i.push({
			label: o,
			value: s,
			...c ? { detail: c } : {}
		});
	}), n.length === r && e.length >= 3 && e.length <= 5 ? i : void 0;
}
function Q(e, t, n, r, i = !0) {
	let a = Un(e);
	if (!(e === void 0 && !i)) {
		if (!a) {
			r.push(i ? `${t}: required` : `${t}: must be a non-empty string when present`);
			return;
		}
		if (a.length > n) {
			r.push(`${t}: longer than ${n} characters`);
			return;
		}
		return a;
	}
}
function ur(e, t, n, r, i, a) {
	if (!Array.isArray(e)) return a.push(`${t}: expected an array of strings`), [];
	e.length < n && a.push(`${t}: ${e.length} item${e.length === 1 ? "" : "s"}, at least ${n} needed`), e.length > r && a.push(`${t}: ${e.length} items, the cap is ${r}`);
	let o = [];
	return e.slice(0, r).forEach((e, n) => {
		let r = Q(e, `${t}[${n}]`, i, a);
		r && o.push(r);
	}), o;
}
function dr(e, t, n, [r, i] = [2, 4]) {
	if (!Array.isArray(e)) {
		n.push(`${t}: expected an array of { value, label, delta?, context?, icon? }`);
		return;
	}
	(e.length < r || e.length > i) && n.push(`${t}: ${e.length} figures, expected ${r === i ? `exactly ${r}` : `${r} to ${i}`}`);
	let a = [];
	return e.slice(0, 4).forEach((e, r) => {
		let i = `${t}[${r}]`;
		if (!X(e)) {
			n.push(`${i}: expected an object`);
			return;
		}
		for (let t of Z(e, jn)) n.push(`${i}: unknown field '${t}'`);
		let o = Q(e.value, `${i}.value`, 12, n), s = Q(e.label, `${i}.label`, 60, n), c = Q(e.delta, `${i}.delta`, 24, n, !1), l = Q(e.context, `${i}.context`, 60, n, !1), u = ir(e.icon, `${i}.icon`, n);
		o && s && a.push({
			value: o,
			label: s,
			...c ? { delta: c } : {},
			...l ? { context: l } : {},
			...u ? { icon: u } : {}
		});
	}), a.length >= r && a.length <= i && a.length === e.length ? a : void 0;
}
function fr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected { header, rows }`);
		return;
	}
	for (let r of Z(e, Ln)) n.push(`${t}: unknown field '${r}'`);
	let r = n.length, i = ur(e.header, `${t}.header`, 1, 5, 40, n), a = [];
	return !Array.isArray(e.rows) || e.rows.length === 0 ? n.push(`${t}.rows: at least one row is required`) : (e.rows.length > 8 && n.push(`${t}.rows: ${e.rows.length} rows, the cap is 8`), e.rows.slice(0, 8).forEach((e, r) => {
		let o = `${t}.rows[${r}]`;
		if (!Array.isArray(e)) {
			n.push(`${o}: expected an array of strings`);
			return;
		}
		if (e.length !== i.length) {
			n.push(`${o}: ${e.length} cells for ${i.length} columns`);
			return;
		}
		let s = e.map((e, t) => e === "" ? "" : Q(e, `${o}[${t}]`, 40, n) ?? "");
		a.push(s);
	})), n.length === r ? {
		header: i,
		rows: a
	} : void 0;
}
function pr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected { left, right, verdict? }`);
		return;
	}
	for (let r of Z(e, Rn)) n.push(`${t}: unknown field '${r}'`);
	let r = n.length, i = (e, t) => {
		if (!X(e)) {
			n.push(`${t}: expected { title, points }`);
			return;
		}
		for (let r of Z(e, zn)) n.push(`${t}: unknown field '${r}'`);
		let r = Q(e.title, `${t}.title`, 40, n), i = ur(e.points, `${t}.points`, 1, 5, 120, n), a = ir(e.icon, `${t}.icon`, n);
		return r ? {
			title: r,
			points: i,
			...a ? { icon: a } : {}
		} : void 0;
	}, a = i(e.left, `${t}.left`), o = i(e.right, `${t}.right`), s = Q(e.verdict, `${t}.verdict`, 140, n, !1);
	if (!(n.length !== r || !a || !o)) return {
		left: a,
		right: o,
		...s ? { verdict: s } : {}
	};
}
function mr(e, t, n) {
	if (!Array.isArray(e)) {
		n.push(`${t}: expected an array of { date, label, detail? }`);
		return;
	}
	let r = n.length;
	(e.length < 3 || e.length > 6) && n.push(`${t}: ${e.length} steps, expected 3 to 6`);
	let i = [];
	return e.slice(0, 6).forEach((e, r) => {
		let a = `${t}[${r}]`;
		if (!X(e)) {
			n.push(`${a}: expected an object`);
			return;
		}
		for (let t of Z(e, Bn)) n.push(`${a}: unknown field '${t}'`);
		let o = Q(e.date, `${a}.date`, 16, n), s = Q(e.label, `${a}.label`, 40, n), c = Q(e.detail, `${a}.detail`, 80, n, !1);
		o && s && i.push({
			date: o,
			label: s,
			...c ? { detail: c } : {}
		});
	}), n.length === r ? i : void 0;
}
function hr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected { items, current? }`);
		return;
	}
	for (let r of Z(e, Vn)) n.push(`${t}: unknown field '${r}'`);
	let r = n.length, i = ur(e.items, `${t}.items`, 1, 6, 80, n), a;
	return e.current !== void 0 && (typeof e.current != "number" || !Number.isInteger(e.current) || e.current < 0 || e.current >= i.length ? n.push(`${t}.current: must be the 0-based position of one of the ${i.length} items`) : a = e.current), n.length === r ? {
		items: i,
		...a === void 0 ? {} : { current: a }
	} : void 0;
}
function gr(e, t, n) {
	if (!X(e)) {
		n.push(`${t}: expected { line, nextSteps?, contact? }`);
		return;
	}
	for (let r of Z(e, Hn)) n.push(`${t}: unknown field '${r}'`);
	let r = n.length, i = Q(e.line, `${t}.line`, 100, n), a = e.nextSteps === void 0 ? void 0 : ur(e.nextSteps, `${t}.nextSteps`, 1, 3, 120, n), o = Q(e.contact, `${t}.contact`, 100, n, !1);
	if (!(n.length !== r || !i)) return {
		line: i,
		...a?.length ? { nextSteps: a } : {},
		...o ? { contact: o } : {}
	};
}
function _r(e, t, n) {
	if (!Array.isArray(e) || e.length === 0) return n.push(`${t}.sources: every slide must cite at least one source document`), [];
	e.length > 10 && n.push(`${t}.sources: ${e.length} sources, the cap is 10`);
	let r = [];
	return e.slice(0, 10).forEach((e, i) => {
		let a = `${t}.sources[${i}]`;
		if (!X(e)) {
			n.push(`${a}: expected an object`);
			return;
		}
		for (let t of Z(e, Tn)) n.push(`${a}: unknown field '${t}'`);
		let o = Un(e.documentId), s = Un(e.title), c = Un(e.anchor);
		if (!o) {
			n.push(`${a}.documentId: required`);
			return;
		}
		if (!s) {
			n.push(`${a}.title: required`);
			return;
		}
		r.push({
			documentId: o.slice(0, 200),
			...c ? { anchor: c.slice(0, 120) } : {},
			title: s.slice(0, 160)
		});
	}), r.length || n.push(`${t}.sources: no usable source survived validation`), r;
}
function vr(e, t, n) {
	let r = t.replace(/\[(\d+)\]/g, ".$1").split("."), i = /* @__PURE__ */ new Set([
		"title",
		"value",
		"label",
		"name",
		"role",
		"date",
		"text",
		"by",
		"alt",
		"line"
	]), a = (e, t) => {
		let o = r[t], s = /^\d+$/.test(o) ? Number(o) : void 0;
		if (Array.isArray(e)) {
			if (s === void 0 || s >= e.length) return e;
			let i = e.slice();
			return i[s] = t === r.length - 1 ? n : a(e[s], t + 1), i;
		}
		if (!e || typeof e != "object") return e;
		let c = e;
		if (t === r.length - 1) {
			let e = { ...c }, a = !i.has(o) || o === "text" && r[0] !== "quote";
			return (n === "" || n === void 0) && a && t > 0 ? delete e[o] : e[o] = n, e;
		}
		return o in c ? {
			...c,
			[o]: a(c[o], t + 1)
		} : e;
	};
	return a(e, 0);
}
var yr = {
	bullets: () => "",
	items: () => ({ title: "" }),
	figures: () => ({
		value: "",
		label: ""
	}),
	people: () => ({
		name: "",
		role: ""
	}),
	funnel: () => ({
		label: "",
		value: ""
	}),
	timeline: () => ({
		date: "",
		label: ""
	})
};
function br(e, t) {
	return t === "bullets" ? [+(e.layout === "bullets"), e.layout === "big-number" ? 3 : 8] : on(e.layout) ?? [0, 0];
}
function xr(e, t) {
	if (!(t in yr)) return;
	let n = e[t];
	return Array.isArray(n) ? n : t === "bullets" ? [] : void 0;
}
function Sr(e, t, n) {
	let r = xr(e, t);
	if (!r || r.length >= br(e, t)[1]) return e;
	let i = r.slice();
	return i.splice(Math.min(Math.max(n + 1, 0), i.length), 0, yr[t]()), {
		...e,
		[t]: i
	};
}
function Cr(e, t, n) {
	let r = xr(e, t);
	return !r || n < 0 || n >= r.length || r.length <= br(e, t)[0] ? e : {
		...e,
		[t]: r.filter((e, t) => t !== n)
	};
}
function wr(e, t, n, r) {
	let i = xr(e, t);
	if (!i || n < 0 || r < 0 || n >= i.length || r >= i.length || n === r) return e;
	let a = i.slice(), [o] = a.splice(n, 1);
	return a.splice(r, 0, o), {
		...e,
		[t]: a
	};
}
//#endregion
//#region src/components/doc-editor/presentation/SlideRow.tsx
function Tr(e) {
	return `${e.length === 1 ? "Slide finding" : `${e.length} slide findings`}: ${e.map((e) => e.label).join("; ")}`;
}
function Er() {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M4 10l4-4 4 4",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function Dr() {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M4 6l4 4 4-4",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function Or() {
	return /* @__PURE__ */ W("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.4",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ U("rect", {
			x: "5.5",
			y: "5.5",
			width: "8",
			height: "8",
			rx: "1.5"
		}), /* @__PURE__ */ U("path", {
			d: "M10.5 2.5h-8v8",
			strokeLinecap: "round"
		})]
	});
}
function kr() {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M4 4l8 8M12 4l-8 8",
			strokeLinecap: "round"
		})
	});
}
function Ar({ slide: e, index: t, total: n, thumbnailSvg: i, selected: a, uncited: o, changed: s = !1, readOnly: l = !1, onSelect: u, onMove: d, onDuplicate: f, onDelete: p, canDuplicate: m, canDelete: g, dragHandle: _, rowRef: v, dragging: y = !1, testIdPrefix: b }) {
	let x = Fe(i);
	return /* @__PURE__ */ W("li", {
		ref: v,
		"data-testid": `${b}-row-${e.id}`,
		"data-slide-id": e.id,
		"data-changed": s ? "true" : void 0,
		className: r("flex items-start gap-1.5 rounded-lg border p-1.5 transition-colors", a ? "border-info bg-info-bg" : s ? "border-success bg-success-bg" : "border-transparent hover:bg-surface-hover", y && "opacity-40"),
		children: [
			!l && (_ ?? /* @__PURE__ */ U("span", {
				className: "w-0",
				"aria-hidden": "true"
			})),
			/* @__PURE__ */ W("button", {
				"data-ui-part": "",
				type: "button",
				onClick: () => u(e.id),
				"aria-current": a ? "true" : void 0,
				"data-testid": `${b}-select-${e.id}`,
				className: "flex min-w-0 flex-1 cursor-pointer items-start gap-2 border-none bg-transparent p-0 text-left font-[inherit]",
				children: [
					/* @__PURE__ */ U("span", {
						className: "w-4 shrink-0 pt-0.5 text-[11px] tabular-nums text-text-tertiary",
						children: t + 1
					}),
					/* @__PURE__ */ U("span", {
						className: "flex h-11 w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded border border-border bg-surface-hover/50",
						children: x ? /* @__PURE__ */ U("img", {
							src: x,
							alt: "",
							className: "h-full w-full object-contain",
							"data-testid": `${b}-thumb-${e.id}`
						}) : /* @__PURE__ */ U(c, {
							className: "text-[9px] text-text-tertiary",
							children: "no preview"
						})
					}),
					/* @__PURE__ */ W("span", {
						className: "flex min-w-0 flex-1 flex-col gap-0.5",
						children: [
							/* @__PURE__ */ U(c, {
								as: "span",
								className: "truncate text-[12px] font-medium text-text-primary",
								children: Re(e.title) || "Untitled slide"
							}),
							/* @__PURE__ */ U(c, {
								as: "span",
								className: "text-[10px] text-text-tertiary",
								children: e.layout
							}),
							s && /* @__PURE__ */ U(c, {
								as: "span",
								className: "text-[10px] font-semibold text-success-fg",
								"data-testid": `${b}-changed-${e.id}`,
								children: "Edited by agent"
							}),
							o && /* @__PURE__ */ U(c, {
								as: "span",
								className: "text-[10px] font-semibold text-danger-fg",
								"data-testid": `${b}-uncited-${e.id}`,
								children: "No source"
							})
						]
					})
				]
			}),
			!l && /* @__PURE__ */ W("span", {
				className: "flex shrink-0 flex-col gap-0.5",
				children: [/* @__PURE__ */ W("span", {
					className: "flex gap-0.5",
					children: [/* @__PURE__ */ U(h, {
						"aria-label": `Move slide ${t + 1} up`,
						variant: "ghost",
						size: "sm",
						icon: /* @__PURE__ */ U(Er, {}),
						disabled: t === 0,
						onClick: () => d(t, t - 1),
						"data-testid": `${b}-up-${e.id}`
					}), /* @__PURE__ */ U(h, {
						"aria-label": `Move slide ${t + 1} down`,
						variant: "ghost",
						size: "sm",
						icon: /* @__PURE__ */ U(Dr, {}),
						disabled: t >= n - 1,
						onClick: () => d(t, t + 1),
						"data-testid": `${b}-down-${e.id}`
					})]
				}), /* @__PURE__ */ W("span", {
					className: "flex gap-0.5",
					children: [/* @__PURE__ */ U(h, {
						"aria-label": `Duplicate slide ${t + 1}`,
						variant: "ghost",
						size: "sm",
						icon: /* @__PURE__ */ U(Or, {}),
						disabled: !m,
						onClick: () => f(e.id),
						"data-testid": `${b}-duplicate-${e.id}`
					}), /* @__PURE__ */ U(h, {
						"aria-label": `Delete slide ${t + 1}`,
						variant: "ghost",
						size: "sm",
						icon: /* @__PURE__ */ U(kr, {}),
						disabled: !g,
						onClick: () => p(e.id),
						"data-testid": `${b}-delete-${e.id}`
					})]
				})]
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlideList.tsx
function jr({ items: e, selectedId: t, readOnly: n = !1, onSelect: i, onMove: a, onDuplicate: o, onDelete: s, canDuplicate: c, rowComponent: l = Ar, listClassName: u, testIdPrefix: d }) {
	return /* @__PURE__ */ U("ol", {
		className: r("m-0 flex list-none flex-col gap-1 p-0", u),
		"data-testid": `${d}-list`,
		children: e.map((r, u) => /* @__PURE__ */ U(l, {
			slide: r.slide,
			index: u,
			total: e.length,
			thumbnailSvg: r.thumbnailSvg,
			selected: r.slide.id === t,
			uncited: r.uncited,
			changed: r.changed,
			generating: r.generating,
			viewers: r.viewers,
			...r.findings?.length ? { findings: r.findings } : {},
			readOnly: n,
			onSelect: i,
			onMove: a,
			onDuplicate: o,
			onDelete: s,
			canDuplicate: c,
			canDelete: e.length > 1,
			testIdPrefix: d
		}, r.slide.id))
	});
}
//#endregion
//#region src/components/doc-editor/presentation/Filmstrip.tsx
var Mr = he(() => import("./SortableSlideList-NZqMeX3X.js"));
function Nr(e, t) {
	if (e) return Array.from(e.querySelectorAll("[data-slide-id]")).find((e) => e.dataset.slideId === t);
}
function Pr(e, t) {
	Nr(e, t)?.querySelector("[data-filmstrip-select]")?.focus();
}
function Fr() {
	return /* @__PURE__ */ W("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ U("rect", {
			x: "3.5",
			y: "7",
			width: "9",
			height: "6.5",
			rx: "1.2"
		}), /* @__PURE__ */ U("path", {
			d: "M5.5 7V5a2.5 2.5 0 0 1 5 0v2",
			strokeLinecap: "round"
		})]
	});
}
function Ir({ item: e, index: t, selected: n, viewers: i, onSelect: a, testIdPrefix: o }) {
	let s = Fe(e.thumbnailSvg), l = t + 1;
	return /* @__PURE__ */ W("li", {
		"data-testid": `${o}-row-${e.id}`,
		"data-slide-id": e.id,
		"data-generated": "true",
		className: "group flex items-start gap-1.5",
		children: [/* @__PURE__ */ U("span", {
			className: "flex w-4 shrink-0 flex-col items-center gap-1 pt-0.5",
			children: /* @__PURE__ */ U("span", {
				className: "text-[11px] tabular-nums text-text-tertiary",
				children: l
			})
		}), /* @__PURE__ */ W("span", {
			className: "relative flex min-w-0 flex-1 flex-col gap-0.5",
			children: [
				/* @__PURE__ */ U("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => a(e.id),
					"aria-current": n ? "true" : void 0,
					"aria-label": `Slide ${l}: ${e.title} (generated, not editable)`,
					"data-testid": `${o}-select-${e.id}`,
					"data-filmstrip-select": "",
					className: r("relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-md border bg-surface p-0 text-left font-[inherit] transition-shadow", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", n ? "border-primary ring-2 ring-primary/40" : "border-border hover:border-border-emphasis"),
					children: s ? /* @__PURE__ */ U("img", {
						src: s,
						alt: "",
						className: "h-full w-full object-contain",
						"data-testid": `${o}-thumb-${e.id}`
					}) : /* @__PURE__ */ W("span", {
						className: "flex h-full w-full flex-col justify-center gap-0.5 px-2",
						children: [/* @__PURE__ */ U(c, {
							as: "span",
							className: "line-clamp-2 text-[10px] font-semibold leading-tight text-text-primary",
							children: e.title
						}), /* @__PURE__ */ U(c, {
							as: "span",
							className: "text-[9px] text-text-tertiary",
							children: "Generated"
						})]
					})
				}),
				/* @__PURE__ */ W("span", {
					className: "flex min-w-0 items-center gap-1.5",
					children: [/* @__PURE__ */ U(c, {
						as: "span",
						className: "min-w-0 flex-1 truncate text-[11px] text-text-secondary",
						children: e.title
					}), /* @__PURE__ */ W(c, {
						as: "span",
						className: "inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-text-tertiary",
						title: "Built from the slides' citations; it changes as they do.",
						"data-testid": `${o}-generated-${e.id}`,
						children: [/* @__PURE__ */ U(Fr, {}), "Generated"]
					})]
				}),
				i && i.length > 0 && /* @__PURE__ */ U("span", {
					className: "pointer-events-none absolute left-1 top-1",
					"data-testid": `${o}-viewers-${e.id}`,
					"aria-label": `${i.map((e) => e.name).join(", ")} ${i.length === 1 ? "is" : "are"} on this slide`,
					role: "img",
					children: /* @__PURE__ */ U(L, {
						users: [...i],
						maxVisible: 2,
						size: 16
					})
				})
			]
		})]
	});
}
function Lr() {
	return /* @__PURE__ */ W("svg", {
		viewBox: "0 0 16 16",
		className: "h-3.5 w-3.5",
		fill: "currentColor",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ U("circle", {
				cx: "3.5",
				cy: "8",
				r: "1.3"
			}),
			/* @__PURE__ */ U("circle", {
				cx: "8",
				cy: "8",
				r: "1.3"
			}),
			/* @__PURE__ */ U("circle", {
				cx: "12.5",
				cy: "8",
				r: "1.3"
			})
		]
	});
}
function Rr({ slide: e, index: t, total: n, thumbnailSvg: i, selected: a, uncited: o, changed: s = !1, generating: l = !1, viewers: u, findings: d, readOnly: f = !1, onSelect: p, onMove: m, onDuplicate: h, onDelete: g, canDuplicate: _, canDelete: v, dragHandle: y, rowRef: b, dragging: S = !1, testIdPrefix: C }) {
	let w = Fe(i), T = t + 1, E = Re(e.title) || "Untitled slide", D = ge(), ee = d?.length ? D : void 0, te = (t) => {
		if (!d?.length || !ee) return t;
		let n = d.some((e) => e.tone === "warning"), r = Tr(d);
		return /* @__PURE__ */ U(x, {
			content: /* @__PURE__ */ U("span", {
				className: "flex flex-col gap-0.5",
				children: d.map((e, t) => /* @__PURE__ */ U(c, {
					as: "span",
					size: "xs",
					children: e.label
				}, t))
			}),
			triggerClassName: "relative block w-full",
			"data-testid": `${C}-findings-tip-${e.id}`,
			children: /* @__PURE__ */ W("span", {
				className: "relative block w-full",
				children: [t, /* @__PURE__ */ U("span", {
					id: ee,
					role: "img",
					"aria-label": r,
					"data-tone": n ? "warning" : "info",
					"data-testid": `${C}-findings-${e.id}`,
					className: "pointer-events-none absolute bottom-1 left-1 inline-flex rounded-full bg-surface/90 p-0.5",
					children: /* @__PURE__ */ U(N, {
						size: "sm",
						color: n ? "var(--color-warning)" : "var(--color-info)"
					})
				})]
			})
		});
	}, k = [
		...t > 0 ? [{
			label: "Move up",
			trailing: "⌥↑",
			onSelect: () => m(t, t - 1),
			"data-testid": `${C}-up-${e.id}`
		}] : [],
		...t < n - 1 ? [{
			label: "Move down",
			trailing: "⌥↓",
			onSelect: () => m(t, t + 1),
			"data-testid": `${C}-down-${e.id}`
		}] : [],
		..._ ? [{
			label: "Duplicate",
			onSelect: () => h(e.id),
			"data-testid": `${C}-duplicate-${e.id}`
		}] : [],
		...v ? [{
			label: "Delete slide",
			danger: !0,
			onSelect: () => g(e.id),
			"data-testid": `${C}-delete-${e.id}`
		}] : []
	];
	return /* @__PURE__ */ W("li", {
		ref: b,
		"data-testid": `${C}-row-${e.id}`,
		"data-slide-id": e.id,
		"data-changed": s ? "true" : void 0,
		"data-generating": l ? "true" : void 0,
		"aria-busy": l || void 0,
		className: r("group flex items-start gap-1.5", S && "opacity-40"),
		children: [/* @__PURE__ */ W("span", {
			className: "flex w-4 shrink-0 flex-col items-center gap-1 pt-0.5",
			children: [/* @__PURE__ */ U("span", {
				className: "text-[11px] tabular-nums text-text-tertiary",
				children: T
			}), !f && y && /* @__PURE__ */ U("span", {
				className: "opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100",
				children: y
			})]
		}), /* @__PURE__ */ W("span", {
			className: "relative flex min-w-0 flex-1 flex-col gap-0.5",
			children: [
				te(/* @__PURE__ */ W("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => p(e.id),
					"aria-current": a ? "true" : void 0,
					"aria-label": `Slide ${T}: ${E}`,
					...ee ? { "aria-describedby": ee } : {},
					"data-testid": `${C}-select-${e.id}`,
					"data-filmstrip-select": "",
					className: r("relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-md border bg-surface p-0 text-left font-[inherit] transition-shadow", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", a ? "border-primary ring-2 ring-primary/40" : s ? "border-success" : o ? "border-danger-border" : "border-border hover:border-border-emphasis"),
					children: [w ? /* @__PURE__ */ U("img", {
						src: w,
						alt: "",
						className: r("h-full w-full object-contain", l && "opacity-40"),
						"data-testid": `${C}-thumb-${e.id}`
					}) : /* @__PURE__ */ W("span", {
						className: "flex h-full w-full flex-col justify-center gap-0.5 px-2",
						children: [/* @__PURE__ */ U(c, {
							as: "span",
							className: "line-clamp-2 text-[10px] font-semibold leading-tight text-text-primary",
							children: E
						}), /* @__PURE__ */ U(c, {
							as: "span",
							className: "text-[9px] text-text-tertiary",
							children: Wt[e.layout]
						})]
					}), l && /* @__PURE__ */ U("span", {
						className: "absolute inset-x-0 bottom-0 bg-surface/85 px-1.5 py-0.5",
						"data-testid": `${C}-generating-${e.id}`,
						children: /* @__PURE__ */ U(c, {
							as: "span",
							className: "text-[10px] font-medium text-text-secondary",
							children: "Generating…"
						})
					})]
				})),
				/* @__PURE__ */ W("span", {
					className: "flex min-w-0 items-center gap-1.5",
					children: [
						w ? /* @__PURE__ */ U(c, {
							as: "span",
							className: "min-w-0 flex-1 truncate text-[11px] text-text-secondary",
							children: E
						}) : /* @__PURE__ */ U("span", {
							className: "min-w-0 flex-1",
							"aria-hidden": "true"
						}),
						s && !l && /* @__PURE__ */ U(c, {
							as: "span",
							className: "shrink-0 text-[10px] font-semibold text-success-fg",
							"data-testid": `${C}-changed-${e.id}`,
							children: "Edited by agent"
						}),
						o && /* @__PURE__ */ U(c, {
							as: "span",
							className: "shrink-0 text-[10px] font-semibold text-danger-fg",
							"data-testid": `${C}-uncited-${e.id}`,
							children: "No source"
						})
					]
				}),
				u && u.length > 0 && /* @__PURE__ */ U("span", {
					className: "pointer-events-none absolute left-1 top-1",
					"data-testid": `${C}-viewers-${e.id}`,
					"aria-label": `${u.map((e) => e.name).join(", ")} ${u.length === 1 ? "is" : "are"} on this slide`,
					role: "img",
					children: /* @__PURE__ */ U(L, {
						users: [...u],
						maxVisible: 2,
						size: 16
					})
				}),
				!f && k.length > 0 && /* @__PURE__ */ U("span", {
					className: r("absolute right-1 top-1 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100", a ? "opacity-100" : "opacity-0"),
					children: /* @__PURE__ */ U(O, {
						trigger: /* @__PURE__ */ U(Lr, {}),
						triggerLabel: `Slide ${T} actions`,
						triggerTitle: "Slide actions",
						triggerClassName: "h-auto bg-surface/90 px-1 py-0.5",
						triggerTestId: `${C}-menu-${e.id}`,
						align: "end",
						sections: [{ items: k }],
						"data-testid": `${C}-menu-panel-${e.id}`
					})
				})
			]
		})]
	});
}
function zr({ items: e, selectedId: t, onSelect: n, onMove: a, onDuplicate: o, onDelete: s, onAdd: l, canAdd: u = !0, generatingSlideIds: d, generatedItems: f, slideViewers: p, readOnly: m = !1, className: h, testIdPrefix: g = "filmstrip" }) {
	let v = B(null), y = ve(() => new Set(d ?? []), [d]), b = ve(() => e.map((e) => {
		let t = p?.[e.slide.id];
		return !y.has(e.slide.id) && !t?.length ? e : {
			...e,
			...y.has(e.slide.id) ? { generating: !0 } : {},
			...t?.length ? { viewers: t } : {}
		};
	}), [
		e,
		y,
		p
	]), x = ve(() => {
		let t = new Set(e.map((e) => e.slide.id));
		return [...y].filter((e) => !t.has(e));
	}, [e, y]);
	z(() => {
		Nr(v.current, t)?.scrollIntoView?.({ block: "nearest" });
	}, [t]);
	let S = f ?? [], C = [...e.map((e) => e.slide.id), ...S.map((e) => e.id)], w = (r) => {
		if (r.key !== "ArrowUp" && r.key !== "ArrowDown" || !r.target.hasAttribute("data-filmstrip-select")) return;
		let i = C.indexOf(t);
		if (i === -1) return;
		let o = i + (r.key === "ArrowUp" ? -1 : 1);
		if (o < 0 || o >= C.length) return;
		r.preventDefault();
		let s = C[i];
		if (r.altKey) {
			if (m || i >= e.length || o >= e.length) return;
			a(i, o), requestAnimationFrame(() => Pr(v.current, s));
			return;
		}
		let c = C[o];
		n(c), Pr(v.current, c);
	}, T = {
		items: b,
		selectedId: t,
		readOnly: m,
		onSelect: n,
		onMove: a,
		onDuplicate: o,
		onDelete: s,
		canDuplicate: u,
		rowComponent: Rr,
		listClassName: "gap-2.5",
		testIdPrefix: g
	};
	return /* @__PURE__ */ W("div", {
		ref: v,
		role: "group",
		"aria-label": "Slides",
		className: r("flex min-w-0 flex-col gap-2.5", h),
		"data-testid": `${g}-strip`,
		onKeyDown: w,
		children: [
			/* @__PURE__ */ U(pe, {
				fallback: /* @__PURE__ */ U(jr, { ...T }),
				children: U(m ? jr : Mr, { ...T })
			}),
			x.map((t) => /* @__PURE__ */ W("div", {
				className: "flex items-start gap-1.5",
				"aria-busy": "true",
				"data-testid": `${g}-placeholder-${t}`,
				children: [/* @__PURE__ */ U("span", {
					className: "w-4 shrink-0 pt-0.5 text-[11px] tabular-nums text-text-tertiary",
					children: e.length + 1
				}), /* @__PURE__ */ U("span", {
					className: "flex aspect-[16/9] min-w-0 flex-1 items-end rounded-md border border-dashed border-border bg-surface px-1.5 py-0.5",
					children: /* @__PURE__ */ U(c, {
						as: "span",
						className: "text-[10px] font-medium text-text-secondary",
						children: "Generating…"
					})
				})]
			}, t)),
			S.length > 0 && /* @__PURE__ */ U("ul", {
				className: "m-0 flex list-none flex-col gap-2.5 p-0",
				"aria-label": "Generated slides",
				"data-testid": `${g}-generated-list`,
				children: S.map((r, i) => /* @__PURE__ */ U(Ir, {
					item: r,
					index: e.length + x.length + i,
					selected: r.id === t,
					...p?.[r.id]?.length ? { viewers: p[r.id] } : {},
					onSelect: n,
					testIdPrefix: g
				}, r.id))
			}),
			l && !m && /* @__PURE__ */ W("div", {
				className: "flex items-start gap-1.5",
				children: [/* @__PURE__ */ U("span", {
					className: "w-4 shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ U(i, {
					variant: "secondary",
					size: "sm",
					disabled: !u,
					onClick: l,
					className: "min-w-0 flex-1",
					"data-testid": `${g}-add`,
					children: /* @__PURE__ */ W("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ U(_, { size: 12 }), "Add slide"]
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlideSources.tsx
var Br = {
	document: "📄",
	transcript: "🎙️"
};
function Vr({ sources: e, onChange: t, options: n, onSearchSources: a, readOnly: o = !1, compact: s = !1, testIdPrefix: l }) {
	let [u, d] = V(""), [f, p] = V(!1), [m, h] = V(n), g = ge(), _ = B(0);
	z(() => {
		let e = u.trim();
		if (!a) {
			let t = e.toLowerCase();
			h(t ? n.filter((e) => e.title.toLowerCase().includes(t)) : n);
			return;
		}
		let t = ++_.current, r = !1;
		return Promise.resolve(a(e)).then((e) => {
			r || t !== _.current || h(e);
		}).catch(() => {
			!r && t === _.current && h(n);
		}), () => {
			r = !0;
		};
	}, [
		u,
		a,
		n
	]);
	let v = e.map((e) => ({
		id: `${e.documentId}${e.anchor ? `#${e.anchor}` : ""}`,
		label: e.anchor ? `${e.title} · ${e.anchor}` : e.title,
		icon: "📄",
		title: e.title
	})), y = e.length >= 10, b = (n) => {
		y || e.some((e) => e.documentId === n.documentId && !e.anchor) || (t([...e, {
			documentId: n.documentId,
			title: n.title
		}]), d(""), p(!1));
	}, x = /* @__PURE__ */ U(ue, {
		references: v,
		onRemove: o ? void 0 : (n) => {
			t(e.filter((e) => `${e.documentId}${e.anchor ? `#${e.anchor}` : ""}` !== n));
		},
		removeLabel: (e) => `Remove source ${e.label}`,
		className: "px-0 py-0",
		"data-testid": `${l}-source-chips`
	}), C = /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ U(D, {
			value: u,
			onChange: d,
			placeholder: "Search your documents and transcripts…",
			"aria-label": "Search sources",
			"data-testid": `${l}-source-search`
		}), y ? /* @__PURE__ */ U(c, {
			className: "text-[11px] text-text-tertiary",
			children: "A slide cites at most 10 sources."
		}) : m.length === 0 ? /* @__PURE__ */ U(c, {
			className: "text-[11px] text-text-tertiary",
			"data-testid": `${l}-source-no-results`,
			children: "Nothing matches that. Sources come from the Documents explorer."
		}) : /* @__PURE__ */ U("ul", {
			"aria-labelledby": g,
			className: "m-0 flex max-h-32 list-none flex-col gap-0.5 overflow-y-auto p-0",
			"data-testid": `${l}-source-results`,
			children: m.slice(0, 20).map((t) => {
				let n = e.some((e) => e.documentId === t.documentId);
				return /* @__PURE__ */ U("li", { children: /* @__PURE__ */ W(i, {
					variant: "ghost",
					size: "sm",
					fullWidth: !0,
					disabled: n,
					onClick: () => b(t),
					"data-testid": `${l}-source-option-${t.documentId}`,
					className: r("justify-start border-none text-left"),
					children: [
						/* @__PURE__ */ U("span", {
							className: "mr-1.5",
							"aria-hidden": "true",
							children: Br[t.kind ?? "document"]
						}),
						/* @__PURE__ */ U("span", {
							className: "truncate",
							children: t.title
						}),
						n && /* @__PURE__ */ U("span", {
							className: "ml-1.5 text-xs text-text-tertiary",
							children: "added"
						})
					]
				}) }, t.documentId);
			})
		})]
	});
	return s ? /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": `${l}-sources`,
		children: [/* @__PURE__ */ W("div", {
			className: "flex min-w-0 flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ U(S, {
					as: "div",
					children: /* @__PURE__ */ U("span", {
						id: g,
						children: "Sources"
					})
				}),
				e.length === 0 ? /* @__PURE__ */ U(c, {
					as: "span",
					className: "text-[12px] font-semibold text-danger-fg",
					"data-testid": `${l}-sources-warning`,
					children: "None yet — this slide needs one before Save."
				}) : /* @__PURE__ */ U("div", {
					className: "min-w-0",
					children: x
				}),
				!o && /* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					"aria-expanded": f,
					disabled: y && !f,
					onClick: () => {
						p((e) => !e), d("");
					},
					"data-testid": `${l}-add-source`,
					children: f ? "Done" : "+ Add source"
				})
			]
		}), !o && f && C]
	}) : /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": `${l}-sources`,
		children: [
			/* @__PURE__ */ U(S, {
				as: "div",
				children: /* @__PURE__ */ U("span", {
					id: g,
					children: "Sources used"
				})
			}),
			e.length === 0 ? /* @__PURE__ */ U(F, {
				tone: "warning",
				"data-testid": `${l}-sources-warning`,
				children: "This slide cites nothing. Every slide names at least one source — add one before saving."
			}) : x,
			!o && C
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/IconPicker.tsx
function Hr({ name: e, icons: t, renderIcon: n, className: i }) {
	if (n) return /* @__PURE__ */ U("span", {
		"aria-hidden": "true",
		className: r("inline-flex h-5 w-5 items-center justify-center", i),
		children: n(e)
	});
	let a = t?.[e];
	if (!a) return null;
	let o = typeof a == "string" ? [a] : a;
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: r("h-5 w-5", i),
		"data-icon": e,
		children: o.map((e, t) => /* @__PURE__ */ U("path", { d: e }, t))
	});
}
function Ur(e) {
	return e.charAt(0).toUpperCase() + e.slice(1).replace(/-/g, " ");
}
function Wr(e, t) {
	let n = t.toLowerCase().split(/\s+/).filter(Boolean);
	if (!n.length) return !0;
	let r = [
		e.label,
		e.name,
		...e.keywords
	].join(" ").toLowerCase();
	return n.every((e) => r.includes(e));
}
var Gr = "all";
function Kr({ items: e, icons: t, renderIcon: n, value: i, onSelect: a, allowNone: o = !0, label: s = "Icons", className: l, testIdPrefix: u = "icon-picker" }) {
	let [d, f] = V(""), [p, m] = V(Gr), h = ve(() => [...new Set(e.map((e) => e.category))], [e]), g = ve(() => e.filter((e) => (p === Gr || e.category === p) && Wr(e, d)), [
		e,
		p,
		d
	]);
	return /* @__PURE__ */ W("section", {
		"aria-label": s,
		className: r("@container flex min-w-0 flex-col gap-2 rounded-md border border-border bg-surface p-2", l),
		"data-testid": u,
		children: [
			/* @__PURE__ */ U(D, {
				value: d,
				onChange: f,
				placeholder: "Search icons",
				"aria-label": `Search ${s.toLowerCase()}`
			}),
			h.length > 1 && /* @__PURE__ */ U(re, {
				variant: "pill",
				size: "sm",
				"aria-label": `${s} categories`,
				value: p,
				onValueChange: m,
				items: [{
					id: Gr,
					label: "All"
				}, ...h.map((e) => ({
					id: e,
					label: Ur(e)
				}))],
				getItemTestId: (e) => `${u}-category-${e.id}`
			}),
			/* @__PURE__ */ W("ul", {
				"aria-label": `${s}: ${g.length} shown`,
				className: "m-0 grid max-h-64 list-none grid-cols-4 gap-1 overflow-y-auto p-0 @xs:grid-cols-6 @md:grid-cols-8",
				children: [o && /* @__PURE__ */ U("li", { children: /* @__PURE__ */ U("button", {
					type: "button",
					"aria-pressed": !i,
					onClick: () => a(void 0),
					className: "flex h-full w-full flex-col items-center justify-center gap-1 rounded-md border border-border p-1.5 text-text-secondary hover:bg-surface-hover aria-pressed:border-primary aria-pressed:bg-primary/10",
					"data-testid": `${u}-none`,
					children: /* @__PURE__ */ U(c, {
						as: "span",
						size: "xs",
						children: "No icon"
					})
				}) }), g.map((e) => /* @__PURE__ */ U("li", { children: /* @__PURE__ */ W("button", {
					type: "button",
					"aria-pressed": i === e.name,
					"aria-label": e.label,
					title: e.label,
					onClick: () => a(e.name),
					className: "flex h-full w-full flex-col items-center justify-center gap-1 rounded-md border border-transparent p-1.5 text-text-primary hover:bg-surface-hover aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary",
					"data-testid": `${u}-${e.name}`,
					children: [/* @__PURE__ */ U(Hr, {
						name: e.name,
						icons: t,
						renderIcon: n
					}), /* @__PURE__ */ U(c, {
						as: "span",
						size: "xs",
						tone: "secondary",
						className: "line-clamp-1 w-full text-center",
						children: e.label
					})]
				}) }, e.name))]
			}),
			!g.length && /* @__PURE__ */ U(c, {
				size: "xs",
				tone: "tertiary",
				"data-testid": `${u}-empty`,
				children: `No icons match "${d}".`
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/GraphicPicker.tsx
var qr = "all", Jr = "default";
function Yr(e) {
	let t = e.charAt(0).toUpperCase() + e.slice(1);
	return t.endsWith("s") ? t : `${t}s`;
}
var Xr = "flex h-full w-full flex-col items-center justify-center gap-1 rounded-md border border-border p-1.5 text-text-primary hover:bg-surface-hover aria-pressed:border-primary aria-pressed:bg-primary/10";
function Zr({ items: e, renderGraphic: t, graphicSvg: n, value: i, onChange: a, label: o = "Decoration", className: s, testIdPrefix: l = "graphic-picker" }) {
	let [u, d] = V(""), [f, p] = V(qr), m = ve(() => [...new Set(e.map((e) => e.category))], [e]), h = ve(() => e.filter((e) => (f === qr || e.category === f) && Wr(e, u)), [
		e,
		f,
		u
	]), g = i && i !== "none" ? i : void 0;
	return /* @__PURE__ */ W("section", {
		"aria-label": o,
		className: r("@container flex min-w-0 flex-col gap-2 rounded-md border border-border bg-surface p-2", s),
		"data-testid": l,
		children: [
			/* @__PURE__ */ U(D, {
				value: u,
				onChange: d,
				placeholder: "Search graphics",
				"aria-label": `Search ${o.toLowerCase()}`
			}),
			m.length > 1 && /* @__PURE__ */ U(re, {
				variant: "pill",
				size: "sm",
				"aria-label": `${o} categories`,
				value: f,
				onValueChange: p,
				items: [{
					id: qr,
					label: "All"
				}, ...m.map((e) => ({
					id: e,
					label: Yr(e)
				}))],
				getItemTestId: (e) => `${l}-category-${e.id}`
			}),
			/* @__PURE__ */ W("ul", {
				"aria-label": `${o}: ${h.length} shown`,
				className: "m-0 grid max-h-72 list-none grid-cols-3 gap-1.5 overflow-y-auto p-0 @md:grid-cols-4 @2xl:grid-cols-6",
				children: [
					/* @__PURE__ */ U("li", { children: /* @__PURE__ */ W("button", {
						type: "button",
						"aria-pressed": i === void 0,
						onClick: () => a(void 0),
						className: Xr,
						"data-testid": `${l}-default`,
						children: [/* @__PURE__ */ U(c, {
							as: "span",
							size: "xs",
							weight: "medium",
							children: "Style default"
						}), /* @__PURE__ */ U(c, {
							as: "span",
							size: "xs",
							tone: "tertiary",
							children: "The style's motif"
						})]
					}) }),
					/* @__PURE__ */ U("li", { children: /* @__PURE__ */ W("button", {
						type: "button",
						"aria-pressed": i === "none",
						onClick: () => a("none"),
						className: Xr,
						"data-testid": `${l}-none`,
						children: [/* @__PURE__ */ U(c, {
							as: "span",
							size: "xs",
							weight: "medium",
							children: "None"
						}), /* @__PURE__ */ U(c, {
							as: "span",
							size: "xs",
							tone: "tertiary",
							children: "No graphic"
						})]
					}) }),
					h.map((e) => /* @__PURE__ */ U("li", { children: /* @__PURE__ */ W("button", {
						type: "button",
						"aria-pressed": g?.graphic === e.name,
						"aria-label": e.label,
						title: e.label,
						onClick: () => a({
							graphic: e.name,
							...g?.placement ? { placement: g.placement } : {}
						}),
						className: Xr,
						"data-testid": `${l}-${e.name}`,
						children: [t ? /* @__PURE__ */ U("span", {
							"aria-hidden": "true",
							className: "flex aspect-video w-full items-center justify-center overflow-hidden rounded-sm bg-surface-inset",
							children: t(e.name)
						}) : n ? /* @__PURE__ */ U("span", {
							"aria-hidden": "true",
							className: "flex aspect-video w-full items-center justify-center overflow-hidden rounded-sm bg-surface-inset p-1 [&>svg]:h-full [&>svg]:w-full",
							"data-testid": `${l}-art-${e.name}`,
							dangerouslySetInnerHTML: { __html: n(e.name) }
						}) : null, /* @__PURE__ */ U(c, {
							as: "span",
							size: "xs",
							tone: "secondary",
							className: "line-clamp-1 w-full text-center",
							children: e.label
						})]
					}) }, e.name))
				]
			}),
			g && /* @__PURE__ */ W("div", {
				className: "flex min-w-0 flex-col gap-1",
				"data-testid": `${l}-placement`,
				children: [/* @__PURE__ */ U(S, {
					as: "div",
					children: "Placement"
				}), /* @__PURE__ */ U(ne, {
					size: "sm",
					fullWidth: !0,
					className: "grid grid-cols-2 @md:grid-cols-4",
					"aria-label": "Placement",
					value: g.placement ?? Jr,
					onChange: (e) => {
						let { placement: t, ...n } = g;
						a(e === Jr ? n : {
							...n,
							placement: e
						});
					},
					options: [{
						value: Jr,
						label: "Default",
						testId: `${l}-placement-default`
					}, ...Be.map((e) => ({
						value: e,
						label: qt[e],
						testId: `${l}-placement-${e}`
					}))]
				})]
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlideRichForms.tsx
function Qr(e, t, n) {
	let r = { ...e };
	return n ? r[t] = n : delete r[t], r;
}
function $r(e, t, n) {
	if (n < 0 || n >= e.length) return e.slice();
	let r = e.slice(), [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function ei({ noun: e, index: t, count: n, min: r, onChange: i, testIdPrefix: a }) {
	return /* @__PURE__ */ W("span", {
		className: "flex shrink-0 items-center",
		children: [
			/* @__PURE__ */ U(h, {
				"aria-label": `Move ${e} ${t + 1} up`,
				variant: "ghost",
				size: "sm",
				icon: /* @__PURE__ */ U(g, {
					dir: "up",
					size: 12
				}),
				disabled: t === 0,
				onClick: () => i("up"),
				"data-testid": `${a}-up-${t}`
			}),
			/* @__PURE__ */ U(h, {
				"aria-label": `Move ${e} ${t + 1} down`,
				variant: "ghost",
				size: "sm",
				icon: /* @__PURE__ */ U(g, {
					dir: "down",
					size: 12
				}),
				disabled: t === n - 1,
				onClick: () => i("down"),
				"data-testid": `${a}-down-${t}`
			}),
			/* @__PURE__ */ U(pi, {
				label: `Remove ${e} ${t + 1}`,
				disabled: n <= r,
				onClick: () => i("remove"),
				testId: `${a}-remove-${t}`
			})
		]
	});
}
function ti(e, t, n) {
	return n === "remove" ? e.filter((e, n) => n !== t) : $r(e, t, n === "up" ? t - 1 : t + 1);
}
function ni({ value: e, icons: t, label: n, open: r, onToggle: a, disabled: o, testId: s }) {
	let l = e ? t.items.find((t) => t.name === e)?.label ?? e : void 0;
	return /* @__PURE__ */ W(i, {
		variant: "secondary",
		size: "sm",
		"aria-expanded": r,
		"aria-label": l ? `${n}: ${l}` : `${n}: none`,
		disabled: o,
		onClick: a,
		className: "shrink-0",
		"data-testid": s,
		children: [e ? /* @__PURE__ */ U(Hr, {
			name: e,
			icons: t.icons,
			renderIcon: t.renderIcon,
			className: "h-4 w-4"
		}) : null, /* @__PURE__ */ U(c, {
			as: "span",
			size: "xs",
			children: e ? "Icon" : "Add icon"
		})]
	});
}
function ri({ value: e, icons: t, label: n, onChange: r, onClose: i, testId: a }) {
	return /* @__PURE__ */ U(Kr, {
		items: t.items,
		icons: t.icons,
		renderIcon: t.renderIcon,
		value: e,
		label: n,
		onSelect: (e) => {
			r(e), i();
		},
		testIdPrefix: a
	});
}
function ii({ items: e, onChange: t, bounds: n, noun: r, icons: i, readOnly: a, testIdPrefix: o }) {
	let [s, l] = n, [u, d] = V(null), f = r.charAt(0).toUpperCase() + r.slice(1);
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": o,
		children: [
			/* @__PURE__ */ U(fi, {
				label: `${f}s`,
				count: e.length,
				min: s,
				max: l,
				testId: `${o}-count`
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-2 p-0",
				children: e.map((n, l) => /* @__PURE__ */ W("li", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ W("span", {
						className: "flex flex-wrap items-center gap-1 sm:flex-nowrap",
						children: [
							/* @__PURE__ */ U(c, {
								size: "xs",
								tone: "tertiary",
								tabular: !0,
								className: "w-4 shrink-0 text-right",
								children: `${l + 1}.`
							}),
							/* @__PURE__ */ U(w, {
								value: n.title,
								maxLength: 40,
								placeholder: "Title",
								disabled: a,
								"aria-label": `${f} ${l + 1} title`,
								onChange: (r) => t(hi(e, l, {
									...n,
									title: r.target.value
								})),
								"data-testid": `${o}-title-${l}`
							}),
							/* @__PURE__ */ U(w, {
								value: n.text ?? "",
								maxLength: 140,
								placeholder: "One line (optional)",
								disabled: a,
								"aria-label": `${f} ${l + 1} text, optional`,
								onChange: (r) => t(hi(e, l, Qr(n, "text", r.target.value))),
								"data-testid": `${o}-text-${l}`
							}),
							i && /* @__PURE__ */ U(ni, {
								value: n.icon,
								icons: i,
								label: `${f} ${l + 1} icon`,
								open: u === l,
								onToggle: () => d(u === l ? null : l),
								disabled: a,
								testId: `${o}-icon-${l}`
							}),
							!a && /* @__PURE__ */ U(ei, {
								noun: r,
								index: l,
								count: e.length,
								min: s,
								onChange: (n) => {
									d(null), t(ti(e, l, n));
								},
								testIdPrefix: o
							})
						]
					}), i && u === l && !a && /* @__PURE__ */ U(ri, {
						value: n.icon,
						icons: i,
						label: `Icon for ${r} ${l + 1}`,
						onChange: (r) => t(hi(e, l, Qr(n, "icon", r))),
						onClose: () => d(null),
						testId: `${o}-icon-picker-${l}`
					})]
				}, l))
			}),
			!a && /* @__PURE__ */ U(mi, {
				disabled: e.length >= l,
				onClick: () => t([...e, { title: "" }]),
				testId: `${o}-add`,
				children: `Add ${r}`
			})
		]
	});
}
var ai = [
	"Top left",
	"Top right",
	"Bottom left",
	"Bottom right"
];
function oi({ matrix: e, onChange: t, icons: n, readOnly: r, testIdPrefix: i }) {
	let [a, o] = V(null), s = (n, r, i) => {
		let a = [e[n][0], e[n][1]];
		a[r] = i, t({
			...e,
			[n]: a
		});
	}, l = (n, r) => {
		t({
			...e,
			quadrants: hi(e.quadrants, n, r)
		});
	}, u = (t, n, a, o) => /* @__PURE__ */ U(E, {
		label: a,
		children: (a) => /* @__PURE__ */ U(w, {
			...a,
			value: e[t][n],
			maxLength: 24,
			placeholder: o,
			disabled: r,
			onChange: (e) => s(t, n, e.target.value),
			"data-testid": `${i}-${t}-${n}`
		})
	});
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-2",
		"data-testid": i,
		children: [
			/* @__PURE__ */ U(S, {
				as: "div",
				children: "Axes"
			}),
			/* @__PURE__ */ W("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
				children: [
					u("x", 0, "Horizontal axis, left end", "Low effort"),
					u("x", 1, "Horizontal axis, right end", "High effort"),
					u("y", 0, "Vertical axis, bottom end", "Low value"),
					u("y", 1, "Vertical axis, top end", "High value")
				]
			}),
			/* @__PURE__ */ U(S, {
				as: "div",
				children: "Quadrants"
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2",
				"data-testid": `${i}-quadrants`,
				children: e.quadrants.map((e, t) => /* @__PURE__ */ W("li", {
					className: "flex flex-col gap-1 rounded-md border border-border p-2",
					children: [
						/* @__PURE__ */ W("span", {
							className: "flex items-center justify-between gap-1",
							children: [/* @__PURE__ */ U(c, {
								size: "xs",
								weight: "medium",
								tone: "secondary",
								children: ai[t]
							}), n && /* @__PURE__ */ U(ni, {
								value: e.icon,
								icons: n,
								label: `${ai[t]} quadrant icon`,
								open: a === t,
								onToggle: () => o(a === t ? null : t),
								disabled: r,
								testId: `${i}-icon-${t}`
							})]
						}),
						/* @__PURE__ */ U(w, {
							value: e.title,
							maxLength: 40,
							placeholder: "Title",
							disabled: r,
							"aria-label": `${ai[t]} quadrant title`,
							onChange: (n) => l(t, {
								...e,
								title: n.target.value
							}),
							"data-testid": `${i}-title-${t}`
						}),
						/* @__PURE__ */ U(w, {
							value: e.text ?? "",
							maxLength: 140,
							placeholder: "One line (optional)",
							disabled: r,
							"aria-label": `${ai[t]} quadrant text, optional`,
							onChange: (n) => l(t, Qr(e, "text", n.target.value)),
							"data-testid": `${i}-text-${t}`
						}),
						n && a === t && !r && /* @__PURE__ */ U(ri, {
							value: e.icon,
							icons: n,
							label: `Icon for the ${ai[t].toLowerCase()} quadrant`,
							onChange: (n) => l(t, Qr(e, "icon", n)),
							onClose: () => o(null),
							testId: `${i}-icon-picker-${t}`
						})
					]
				}, t))
			})
		]
	});
}
function si({ people: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": r,
		children: [
			/* @__PURE__ */ U(fi, {
				label: "People",
				count: e.length,
				min: 2,
				max: 8,
				testId: `${r}-count`
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-2 p-0",
				children: e.map((i, a) => /* @__PURE__ */ W("li", {
					className: "flex flex-wrap items-center gap-1 sm:flex-nowrap",
					children: [
						/* @__PURE__ */ U(w, {
							value: i.name,
							maxLength: 40,
							placeholder: "Name",
							disabled: n,
							"aria-label": `Person ${a + 1} name`,
							onChange: (n) => t(hi(e, a, {
								...i,
								name: n.target.value
							})),
							"data-testid": `${r}-name-${a}`
						}),
						/* @__PURE__ */ U(w, {
							value: i.role,
							maxLength: 48,
							placeholder: "Role",
							disabled: n,
							"aria-label": `Person ${a + 1} role`,
							onChange: (n) => t(hi(e, a, {
								...i,
								role: n.target.value
							})),
							"data-testid": `${r}-role-${a}`
						}),
						/* @__PURE__ */ U(w, {
							value: i.detail ?? "",
							maxLength: 80,
							placeholder: "A line about them (optional)",
							disabled: n,
							"aria-label": `Person ${a + 1} detail, optional`,
							onChange: (n) => t(hi(e, a, Qr(i, "detail", n.target.value))),
							"data-testid": `${r}-detail-${a}`
						}),
						!n && /* @__PURE__ */ U(ei, {
							noun: "person",
							index: a,
							count: e.length,
							min: 2,
							onChange: (n) => t(ti(e, a, n)),
							testIdPrefix: r
						})
					]
				}, a))
			}),
			!n && /* @__PURE__ */ U(mi, {
				disabled: e.length >= 8,
				onClick: () => t([...e, {
					name: "",
					role: ""
				}]),
				testId: `${r}-add`,
				children: "Add person"
			})
		]
	});
}
function ci({ stages: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": r,
		children: [
			/* @__PURE__ */ U(fi, {
				label: "Stages, widest first",
				count: e.length,
				min: 3,
				max: 5,
				testId: `${r}-count`
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-2 p-0",
				children: e.map((i, a) => /* @__PURE__ */ W("li", {
					className: "flex flex-wrap items-center gap-1 sm:flex-nowrap",
					children: [
						/* @__PURE__ */ U(c, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "w-4 shrink-0 text-right",
							children: `${a + 1}.`
						}),
						/* @__PURE__ */ U(w, {
							value: i.label,
							maxLength: 40,
							placeholder: "What it counts",
							disabled: n,
							"aria-label": `Stage ${a + 1} label`,
							onChange: (n) => t(hi(e, a, {
								...i,
								label: n.target.value
							})),
							"data-testid": `${r}-label-${a}`
						}),
						/* @__PURE__ */ U(w, {
							value: i.value,
							maxLength: 12,
							placeholder: "12,400",
							disabled: n,
							"aria-label": `Stage ${a + 1} value`,
							onChange: (n) => t(hi(e, a, {
								...i,
								value: n.target.value
							})),
							"data-testid": `${r}-value-${a}`
						}),
						/* @__PURE__ */ U(w, {
							value: i.detail ?? "",
							maxLength: 60,
							placeholder: "A note (optional)",
							disabled: n,
							"aria-label": `Stage ${a + 1} detail, optional`,
							onChange: (n) => t(hi(e, a, Qr(i, "detail", n.target.value))),
							"data-testid": `${r}-detail-${a}`
						}),
						!n && /* @__PURE__ */ U(ei, {
							noun: "stage",
							index: a,
							count: e.length,
							min: 3,
							onChange: (n) => t(ti(e, a, n)),
							testIdPrefix: r
						})
					]
				}, a))
			}),
			!n && /* @__PURE__ */ U(mi, {
				disabled: e.length >= 5,
				onClick: () => t([...e, {
					label: "",
					value: ""
				}]),
				testId: `${r}-add`,
				children: "Add stage"
			})
		]
	});
}
function li({ image: e, layout: t, onChange: n, readOnly: r, testIdPrefix: i }) {
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-2",
		"data-testid": i,
		children: [
			/* @__PURE__ */ U(E, {
				label: "Image description",
				hint: "Read aloud by screen readers, and shown until the picture loads.",
				children: (t) => /* @__PURE__ */ U(w, {
					...t,
					value: e.alt,
					maxLength: 200,
					disabled: r,
					onChange: (t) => n({
						...e,
						alt: t.target.value
					}),
					"data-testid": `${i}-alt`
				})
			}),
			/* @__PURE__ */ U(E, {
				label: "Image URL",
				hint: e.assetId ? "The slide has an uploaded picture; a URL is used only without one." : "An https address the host fetches when it renders.",
				children: (t) => /* @__PURE__ */ U(w, {
					...t,
					type: "url",
					value: e.url ?? "",
					maxLength: Lt,
					placeholder: "https://",
					disabled: r,
					onChange: (t) => n(Qr(e, "url", t.target.value.trim())),
					"data-testid": `${i}-url`
				})
			}),
			t === "image-text" && /* @__PURE__ */ W("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ U(S, {
					as: "div",
					children: "Picture side"
				}), /* @__PURE__ */ U(ne, {
					size: "sm",
					"aria-label": "Picture side",
					value: e.side ?? "left",
					disabled: r,
					onChange: (t) => n({
						...e,
						side: t
					}),
					options: [{
						value: "left",
						label: "Left",
						testId: `${i}-side-left`
					}, {
						value: "right",
						label: "Right",
						testId: `${i}-side-right`
					}]
				})]
			})
		]
	});
}
function ui({ value: e, graphics: t, onChange: n, readOnly: r, testIdPrefix: a }) {
	let [o, s] = V(!1), l = e === void 0 ? "Style default" : e === "none" ? "None" : `${t.items.find((t) => t.name === e.graphic)?.label ?? e.graphic}${e.placement ? `, ${qt[e.placement].toLowerCase()}` : ""}`;
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": a,
		children: [/* @__PURE__ */ W("span", {
			className: "flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ U(S, {
					as: "div",
					children: "Graphic"
				}),
				/* @__PURE__ */ U(c, {
					size: "xs",
					tone: "secondary",
					"data-testid": `${a}-current`,
					children: l
				}),
				!r && /* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					"aria-expanded": o,
					onClick: () => s(!o),
					"data-testid": `${a}-toggle`,
					children: o ? "Done" : "Change graphic"
				})
			]
		}), o && !r && /* @__PURE__ */ U(Zr, {
			items: t.items,
			renderGraphic: t.renderGraphic,
			graphicSvg: t.graphicSvg,
			value: e,
			onChange: n,
			label: "Slide graphic",
			testIdPrefix: `${a}-picker`
		})]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlideLayoutForms.tsx
function di() {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M4 4l8 8M12 4l-8 8",
			strokeLinecap: "round"
		})
	});
}
function fi({ label: e, count: t, max: n, min: r, testId: i }) {
	return /* @__PURE__ */ W("div", {
		className: "flex items-baseline gap-2",
		children: [/* @__PURE__ */ U(S, {
			as: "div",
			children: e
		}), /* @__PURE__ */ U(c, {
			size: "xs",
			tone: "tertiary",
			"data-testid": i,
			children: r === void 0 ? `${t} of ${n}` : `${t} of ${r}–${n}`
		})]
	});
}
function pi({ label: e, disabled: t, onClick: n, testId: r }) {
	return /* @__PURE__ */ U(h, {
		"aria-label": e,
		variant: "ghost",
		size: "sm",
		icon: /* @__PURE__ */ U(di, {}),
		disabled: t,
		onClick: n,
		"data-testid": r
	});
}
function mi({ children: e, disabled: t, onClick: n, testId: r }) {
	return /* @__PURE__ */ U(i, {
		variant: "ghost",
		size: "sm",
		disabled: t,
		onClick: n,
		"data-testid": r,
		className: "self-start",
		children: e
	});
}
function hi(e, t, n) {
	let r = e.slice();
	return r[t] = n, r;
}
function gi({ label: e, itemLabel: t, items: n, max: r, maxChars: i, min: a = 0, addLabel: o, onChange: s, readOnly: l, testIdPrefix: u, numbered: d = !1 }) {
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1",
		"data-testid": u,
		children: [
			/* @__PURE__ */ U(fi, {
				label: e,
				count: n.length,
				max: r,
				testId: `${u}-count`
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-1 p-0",
				children: n.map((e, r) => /* @__PURE__ */ W("li", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ U(c, {
							size: "xs",
							tone: "tertiary",
							tabular: !0,
							className: "w-4 shrink-0 text-right",
							children: d ? `${r + 1}.` : "•"
						}),
						/* @__PURE__ */ U(w, {
							value: e,
							maxLength: i,
							disabled: l,
							"aria-label": `${t} ${r + 1}`,
							onChange: (e) => s(hi(n, r, e.target.value)),
							"data-testid": `${u}-${r}`
						}),
						!l && /* @__PURE__ */ U(pi, {
							label: `Remove ${t.toLowerCase()} ${r + 1}`,
							disabled: n.length <= Math.max(a, 0),
							onClick: () => s(n.filter((e, t) => t !== r)),
							testId: `${u}-remove-${r}`
						})
					]
				}, r))
			}),
			!l && /* @__PURE__ */ U(mi, {
				disabled: n.length >= r,
				onClick: () => s([...n, ""]),
				testId: `${u}-add`,
				children: o
			})
		]
	});
}
function _i({ figures: e, onChange: t, bounds: n = [2, 4], icons: r, readOnly: i, testIdPrefix: a }) {
	let [o, s] = n, [c, l] = V(null), u = (n, r) => {
		let i = {
			...e[n],
			...r
		};
		i.delta || delete i.delta, i.context || delete i.context, i.icon || delete i.icon, t(hi(e, n, i));
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": a,
		children: [
			/* @__PURE__ */ U(fi, {
				label: "Figures",
				count: e.length,
				min: o,
				max: s,
				testId: `${a}-count`
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-2 p-0",
				children: e.map((n, s) => /* @__PURE__ */ W("li", {
					className: "grid grid-cols-1 items-center gap-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.5fr)_auto_auto]",
					children: [
						/* @__PURE__ */ U(w, {
							value: n.value,
							maxLength: 12,
							placeholder: "42%",
							disabled: i,
							"aria-label": `Figure ${s + 1} value`,
							onChange: (e) => u(s, { value: e.target.value }),
							"data-testid": `${a}-value-${s}`
						}),
						/* @__PURE__ */ U(w, {
							value: n.label,
							maxLength: 60,
							placeholder: "What it counts",
							disabled: i,
							"aria-label": `Figure ${s + 1} label`,
							onChange: (e) => u(s, { label: e.target.value }),
							"data-testid": `${a}-label-${s}`
						}),
						/* @__PURE__ */ U(w, {
							value: n.delta ?? "",
							maxLength: 24,
							placeholder: "+8 pts (optional)",
							disabled: i,
							"aria-label": `Figure ${s + 1} change, optional`,
							onChange: (e) => u(s, { delta: e.target.value }),
							"data-testid": `${a}-delta-${s}`
						}),
						/* @__PURE__ */ U(w, {
							value: n.context ?? "",
							maxLength: 60,
							placeholder: "vs 71% in Q1 (optional)",
							disabled: i,
							"aria-label": `Figure ${s + 1} context, optional`,
							onChange: (e) => u(s, { context: e.target.value }),
							"data-testid": `${a}-context-${s}`
						}),
						r && /* @__PURE__ */ U(ni, {
							value: n.icon,
							icons: r,
							label: `Figure ${s + 1} icon`,
							open: c === s,
							onToggle: () => l(c === s ? null : s),
							disabled: i,
							testId: `${a}-icon-${s}`
						}),
						!i && /* @__PURE__ */ U(pi, {
							label: `Remove figure ${s + 1}`,
							disabled: e.length <= o,
							onClick: () => t(e.filter((e, t) => t !== s)),
							testId: `${a}-remove-${s}`
						}),
						r && c === s && !i && /* @__PURE__ */ U(Kr, {
							className: "sm:col-span-full",
							items: r.items,
							icons: r.icons,
							renderIcon: r.renderIcon,
							value: n.icon,
							label: `Icon for figure ${s + 1}`,
							onSelect: (e) => {
								u(s, { icon: e }), l(null);
							},
							testIdPrefix: `${a}-icon-picker-${s}`
						})
					]
				}, s))
			}),
			!i && /* @__PURE__ */ U(mi, {
				disabled: e.length >= s,
				onClick: () => t([...e, {
					value: "",
					label: ""
				}]),
				testId: `${a}-add`,
				children: "Add figure"
			})
		]
	});
}
function vi({ table: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	let a = e.header.length, o = () => {
		e.rows.length >= 8 || t({
			...e,
			rows: [...e.rows, e.header.map(() => "")]
		});
	}, s = (n) => {
		e.rows.length <= 1 || t({
			...e,
			rows: e.rows.filter((e, t) => t !== n)
		});
	}, h = () => {
		a >= 5 || t({
			header: [...e.header, ""],
			rows: e.rows.map((e) => [...e, ""])
		});
	}, g = (n) => {
		a <= 1 || t({
			header: e.header.filter((e, t) => t !== n),
			rows: e.rows.map((e) => e.filter((e, t) => t !== n))
		});
	}, _ = (n, r, i) => {
		t({
			...e,
			rows: hi(e.rows, n, hi(e.rows[n], r, i))
		});
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": r,
		children: [/* @__PURE__ */ W("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ U(S, {
					as: "div",
					children: "Table"
				}),
				/* @__PURE__ */ U(c, {
					size: "xs",
					tone: "tertiary",
					"data-testid": `${r}-count`,
					children: `${e.rows.length} of 8 rows · ${a} of 5 columns · 40 characters a cell`
				}),
				!n && /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					disabled: e.rows.length >= 8,
					onClick: o,
					"data-testid": `${r}-add-row`,
					children: "Add row"
				}), /* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					disabled: a >= 5,
					onClick: h,
					"data-testid": `${r}-add-column`,
					children: "Add column"
				})] })
			]
		}), /* @__PURE__ */ U("div", {
			className: "overflow-x-auto rounded-md border border-border",
			children: /* @__PURE__ */ W(m, {
				"data-testid": `${r}-grid`,
				children: [/* @__PURE__ */ U(p, { children: /* @__PURE__ */ W(u, { children: [e.header.map((i, o) => /* @__PURE__ */ U(f, { children: /* @__PURE__ */ W("div", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ U(w, {
						size: "sm",
						value: i,
						maxLength: 40,
						disabled: n,
						"aria-label": `Column ${o + 1} heading`,
						onChange: (n) => t({
							...e,
							header: hi(e.header, o, n.target.value)
						}),
						"data-testid": `${r}-header-${o}`
					}), !n && /* @__PURE__ */ U(pi, {
						label: `Remove column ${o + 1}`,
						disabled: a <= 1,
						onClick: () => g(o),
						testId: `${r}-remove-column-${o}`
					})]
				}) }, o)), !n && /* @__PURE__ */ U(f, { children: /* @__PURE__ */ U("span", {
					className: "sr-only",
					children: "Row actions"
				}) })] }) }), /* @__PURE__ */ U(d, { children: e.rows.map((t, i) => /* @__PURE__ */ W(u, { children: [e.header.map((a, o) => /* @__PURE__ */ U(l, { children: /* @__PURE__ */ U(w, {
					size: "sm",
					value: t[o] ?? "",
					maxLength: 40,
					disabled: n,
					"aria-label": `Row ${i + 1}, ${e.header[o] || `column ${o + 1}`}`,
					onChange: (e) => _(i, o, e.target.value),
					"data-testid": `${r}-cell-${i}-${o}`
				}) }, o)), !n && /* @__PURE__ */ U(l, { children: /* @__PURE__ */ U(pi, {
					label: `Remove row ${i + 1}`,
					disabled: e.rows.length <= 1,
					onClick: () => s(i),
					testId: `${r}-remove-row-${i}`
				}) })] }, i)) })]
			})
		})]
	});
}
function yi({ comparison: e, onChange: t, icons: n, readOnly: r, testIdPrefix: i }) {
	let [a, o] = V(null), s = (s, c) => {
		let l = e[s];
		return /* @__PURE__ */ W("div", {
			className: "flex flex-col gap-1.5",
			"data-testid": `${i}-${s}`,
			children: [
				n && /* @__PURE__ */ U(ni, {
					value: l.icon,
					icons: n,
					label: `${c} side icon`,
					open: a === s,
					onToggle: () => o(a === s ? null : s),
					disabled: r,
					testId: `${i}-${s}-icon`
				}),
				n && a === s && !r && /* @__PURE__ */ U(Kr, {
					items: n.items,
					icons: n.icons,
					renderIcon: n.renderIcon,
					value: l.icon,
					label: `Icon for the ${c.toLowerCase()} side`,
					onSelect: (n) => {
						let { icon: r, ...i } = l;
						t({
							...e,
							[s]: n ? {
								...i,
								icon: n
							} : i
						}), o(null);
					},
					testIdPrefix: `${i}-${s}-icon-picker`
				}),
				/* @__PURE__ */ U(E, {
					label: `${c} side title`,
					children: (n) => /* @__PURE__ */ U(w, {
						...n,
						value: l.title,
						maxLength: 40,
						disabled: r,
						onChange: (n) => t({
							...e,
							[s]: {
								...l,
								title: n.target.value
							}
						}),
						"data-testid": `${i}-${s}-title`
					})
				}),
				/* @__PURE__ */ U(gi, {
					label: `${c} points`,
					itemLabel: `${c} point`,
					items: l.points,
					min: 1,
					max: 5,
					maxChars: 120,
					addLabel: "Add point",
					onChange: (n) => t({
						...e,
						[s]: {
							...l,
							points: n
						}
					}),
					readOnly: r,
					testIdPrefix: `${i}-${s}-points`
				})
			]
		});
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-3",
		"data-testid": i,
		children: [/* @__PURE__ */ W("div", {
			className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
			children: [s("left", "Left"), s("right", "Right")]
		}), /* @__PURE__ */ U(E, {
			label: "Verdict",
			hint: "Optional: the line that settles it. Up to 140 characters.",
			children: (n) => /* @__PURE__ */ U(w, {
				...n,
				value: e.verdict ?? "",
				maxLength: 140,
				disabled: r,
				onChange: (n) => {
					let { verdict: r, ...i } = e;
					t(n.target.value ? {
						...i,
						verdict: n.target.value
					} : i);
				},
				"data-testid": `${i}-verdict`
			})
		})]
	});
}
function bi({ steps: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	let i = (n, r) => {
		let i = {
			...e[n],
			...r
		};
		i.detail || delete i.detail, t(hi(e, n, i));
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": r,
		children: [
			/* @__PURE__ */ U(fi, {
				label: "Steps",
				count: e.length,
				min: 3,
				max: 6,
				testId: `${r}-count`
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-2 p-0",
				children: e.map((a, o) => /* @__PURE__ */ W("li", {
					className: "grid grid-cols-1 items-center gap-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,3fr)_auto]",
					children: [
						/* @__PURE__ */ U(w, {
							value: a.date,
							maxLength: 16,
							placeholder: "Mar 2027",
							disabled: n,
							"aria-label": `Step ${o + 1} date`,
							onChange: (e) => i(o, { date: e.target.value }),
							"data-testid": `${r}-date-${o}`
						}),
						/* @__PURE__ */ U(w, {
							value: a.label,
							maxLength: 40,
							placeholder: "What happens",
							disabled: n,
							"aria-label": `Step ${o + 1} label`,
							onChange: (e) => i(o, { label: e.target.value }),
							"data-testid": `${r}-label-${o}`
						}),
						/* @__PURE__ */ U(w, {
							value: a.detail ?? "",
							maxLength: 80,
							placeholder: "Detail (optional)",
							disabled: n,
							"aria-label": `Step ${o + 1} detail, optional`,
							onChange: (e) => i(o, { detail: e.target.value }),
							"data-testid": `${r}-detail-${o}`
						}),
						!n && /* @__PURE__ */ U(pi, {
							label: `Remove step ${o + 1}`,
							disabled: e.length <= 3,
							onClick: () => t(e.filter((e, t) => t !== o)),
							testId: `${r}-remove-${o}`
						})
					]
				}, o))
			}),
			!n && /* @__PURE__ */ U(mi, {
				disabled: e.length >= 6,
				onClick: () => t([...e, {
					date: "",
					label: ""
				}]),
				testId: `${r}-add`,
				children: "Add step"
			})
		]
	});
}
function xi({ agenda: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-2",
		"data-testid": r,
		children: [/* @__PURE__ */ U(gi, {
			label: "Agenda items",
			itemLabel: "Agenda item",
			items: e.items,
			min: 1,
			max: 6,
			maxChars: 80,
			addLabel: "Add item",
			numbered: !0,
			onChange: (n) => {
				let r = e.current;
				r !== void 0 && r >= n.length && (r = void 0), t(r === void 0 ? { items: n } : {
					items: n,
					current: r
				});
			},
			readOnly: n,
			testIdPrefix: `${r}-items`
		}), /* @__PURE__ */ U(E, {
			label: "Current item",
			hint: "Optional: marks where the talk is.",
			className: "sm:w-64",
			children: (i) => /* @__PURE__ */ U(T, {
				...i,
				size: "sm",
				value: e.current === void 0 ? "" : String(e.current),
				disabled: n,
				options: [{
					value: "",
					label: "None"
				}, ...e.items.map((e, t) => ({
					value: String(t),
					label: `${t + 1}. ${e || "Untitled item"}`
				}))],
				onChange: (n) => {
					let r = n.target.value;
					t(r === "" ? { items: e.items } : {
						items: e.items,
						current: Number(r)
					});
				},
				"data-testid": `${r}-current`
			})
		})]
	});
}
function Si({ closing: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	let i = (n) => {
		let r = {
			...e,
			...n
		};
		r.contact || delete r.contact, r.nextSteps?.length || delete r.nextSteps, t(r);
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-2",
		"data-testid": r,
		children: [
			/* @__PURE__ */ U(E, {
				label: "Closing line",
				required: !0,
				hint: "Up to 100 characters.",
				children: (t) => /* @__PURE__ */ U(w, {
					...t,
					value: e.line,
					maxLength: 100,
					disabled: n,
					onChange: (e) => i({ line: e.target.value }),
					"data-testid": `${r}-line`
				})
			}),
			/* @__PURE__ */ U(gi, {
				label: "Next steps",
				itemLabel: "Next step",
				items: e.nextSteps ?? [],
				max: 3,
				maxChars: 120,
				addLabel: "Add next step",
				numbered: !0,
				onChange: (e) => i({ nextSteps: e }),
				readOnly: n,
				testIdPrefix: `${r}-steps`
			}),
			/* @__PURE__ */ U(E, {
				label: "Contact",
				hint: "Optional: who to ask. Up to 100 characters.",
				children: (t) => /* @__PURE__ */ U(w, {
					...t,
					value: e.contact ?? "",
					maxLength: 100,
					disabled: n,
					onChange: (e) => i({ contact: e.target.value }),
					"data-testid": `${r}-contact`
				})
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/deckText.ts
function Ci(e) {
	return e === void 0 ? "" : typeof e == "string" ? e : e.map((e) => e.text).join("");
}
function wi(e) {
	if (typeof e == "string") return Array.from({ length: e.length }, () => void 0);
	let t = [];
	for (let n of e) for (let e = 0; e < n.text.length; e += 1) t.push(n.emphasis);
	return t;
}
function Ti(e, t) {
	if (!t.some(Boolean)) return e;
	let n = [];
	for (let r = 0; r < e.length; r += 1) {
		let i = t[r], a = n[n.length - 1];
		a && a.emphasis === i ? a.text += e[r] : n.push(i ? {
			text: e[r],
			emphasis: i
		} : { text: e[r] });
	}
	return n;
}
function Ei(e, t, n, r) {
	let i = Ci(e), a = Math.max(0, Math.min(t, n)), o = Math.min(i.length, Math.max(t, n));
	if (o <= a) return e;
	let s = wi(e);
	for (let e = a; e < o; e += 1) s[e] = r ?? void 0;
	return Ti(i, s);
}
function Di(e, t, n) {
	let r = wi(e).slice(Math.max(0, Math.min(t, n)), Math.max(t, n));
	if (!r.length) return;
	let i = r[0];
	return r.every((e) => e === i) ? i : "mixed";
}
function Oi(e, t) {
	if (typeof e == "string") return t;
	let n = Ci(e);
	if (n === t) return e;
	let r = 0;
	for (; r < n.length && r < t.length && n[r] === t[r];) r += 1;
	let i = 0;
	for (; i < n.length - r && i < t.length - r && n[n.length - 1 - i] === t[t.length - 1 - i];) i += 1;
	let a = wi(e), o = t.length - r - i, s = r > 0 ? a[r - 1] : a[n.length - i];
	return Ti(t, [
		...a.slice(0, r),
		...Array.from({ length: o }, () => s),
		...a.slice(n.length - i)
	]);
}
//#endregion
//#region src/components/doc-editor/presentation/DeckTextField.tsx
var ki = {
	highlight: "Highlight",
	accent: "Accent",
	bold: "Bold",
	underline: "Underline",
	outline: "Outline",
	gradient: "Gradient"
}, Ai = {
	highlight: "rounded-sm bg-primary/20 px-0.5",
	accent: "text-primary",
	bold: "font-semibold",
	underline: "underline underline-offset-2",
	outline: "font-semibold text-transparent [-webkit-text-stroke:1px_var(--color-text-primary)]",
	gradient: "bg-gradient-to-r from-primary to-accent bg-clip-text font-semibold text-transparent"
};
function ji(e) {
	return e ? Le.filter((t) => e.includes(t)) : Le;
}
var Mi = {
	highlight: {
		text: "A",
		className: "rounded-sm bg-primary/25 px-0.5"
	},
	accent: {
		text: "A",
		className: "text-primary"
	},
	bold: {
		text: "B",
		className: "font-bold"
	},
	underline: {
		text: "U",
		className: "underline underline-offset-2"
	},
	outline: {
		text: "A",
		className: "font-bold text-transparent [-webkit-text-stroke:1px_var(--color-text-primary)]"
	},
	gradient: {
		text: "A",
		className: "bg-gradient-to-r from-primary to-accent bg-clip-text font-bold text-transparent"
	}
};
function Ni({ active: e, onApply: t, disabled: n = !1, label: i = "Text emphasis", className: a, testIdPrefix: o = "emphasis", emphases: s }) {
	let c = (e, t, r, i, a) => /* @__PURE__ */ U(x, {
		content: t,
		placement: "top",
		children: /* @__PURE__ */ U(h, {
			"aria-label": t,
			size: "sm",
			variant: "ghost",
			"aria-pressed": r,
			disabled: n,
			onMouseDown: (e) => e.preventDefault(),
			onClick: i,
			"data-testid": `${o}-${e}`,
			icon: a
		})
	}, e);
	return /* @__PURE__ */ W(ae, {
		label: i,
		className: r("flex flex-nowrap items-center gap-0.5", a),
		"data-testid": o,
		children: [
			ji(s).map((n) => c(n, ki[n], e === n, () => t(e === n ? null : n), /* @__PURE__ */ U("span", {
				"aria-hidden": "true",
				className: r("text-sm leading-none", Mi[n].className),
				children: Mi[n].text
			}))),
			/* @__PURE__ */ U("span", {
				"aria-hidden": "true",
				className: "mx-0.5 h-4 w-px bg-border"
			}),
			c("plain", "Plain", void 0, () => t(null), /* @__PURE__ */ U("span", {
				"aria-hidden": "true",
				className: "text-sm leading-none line-through decoration-text-tertiary",
				children: "T"
			}))
		]
	});
}
function Pi(e) {
	if (e.variant === "icons") return /* @__PURE__ */ U(Ni, { ...e });
	let { active: t, onApply: n, disabled: a = !1, label: o = "Text emphasis", className: s, testIdPrefix: c = "emphasis", emphases: l } = e;
	return /* @__PURE__ */ W(ae, {
		label: o,
		className: r("flex flex-wrap items-center gap-0.5", s),
		"data-testid": c,
		children: [ji(l).map((e) => /* @__PURE__ */ U(i, {
			variant: "ghost",
			size: "sm",
			"aria-pressed": t === e,
			disabled: a,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => n(t === e ? null : e),
			"data-testid": `${c}-${e}`,
			children: /* @__PURE__ */ U("span", {
				className: Ai[e],
				children: ki[e]
			})
		}, e)), /* @__PURE__ */ U(i, {
			variant: "ghost",
			size: "sm",
			disabled: a,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => n(null),
			"data-testid": `${c}-plain`,
			children: "Plain"
		})]
	});
}
function Fi({ text: e, className: t, testId: n }) {
	return /* @__PURE__ */ U("span", {
		className: r("min-w-0", t),
		"data-testid": n,
		children: /* @__PURE__ */ U(c, {
			as: "span",
			size: "sm",
			children: typeof e == "string" ? e : e.map((e, t) => /* @__PURE__ */ U("span", {
				className: e.emphasis ? Ai[e.emphasis] : void 0,
				"data-emphasis": e.emphasis,
				children: e.text
			}, t))
		})
	});
}
var Ii = me(function({ value: e, onChange: t, emphasis: n = !0, emphases: i, disabled: a, className: o, "data-testid": s = "deck-text", "aria-label": c, ...l }, u) {
	let d = B(null), [f, p] = V(!1), [m, h] = V([0, 0]), g = R((e) => {
		d.current = e, typeof u == "function" ? u(e) : u && (u.current = e);
	}, [u]), _ = () => {
		let e = d.current;
		e && h([e.selectionStart ?? 0, e.selectionEnd ?? 0]);
	}, v = (e) => {
		e.currentTarget.contains(e.relatedTarget) || p(!1);
	}, y = (n) => {
		let r = d.current;
		t(Ei(e, r?.selectionStart ?? m[0], r?.selectionEnd ?? m[1], n));
	}, [b, x] = m, S = x > b, C = n && !a && f;
	return /* @__PURE__ */ W("div", {
		className: r("flex min-w-0 flex-1 flex-col gap-1", o),
		onFocus: () => p(!0),
		onBlur: v,
		children: [
			/* @__PURE__ */ U(w, {
				...l,
				ref: g,
				"aria-label": c,
				value: Ci(e),
				disabled: a,
				onChange: (n) => t(Oi(e, n.target.value)),
				onSelect: _,
				onKeyUp: _,
				onMouseUp: _,
				"data-testid": s
			}),
			C && /* @__PURE__ */ U(Pi, {
				label: c ? `${c}: emphasis` : "Text emphasis",
				active: S ? Di(e, b, x) : void 0,
				disabled: !S,
				onApply: y,
				emphases: i,
				testIdPrefix: `${s}-emphasis`
			}),
			typeof e != "string" && /* @__PURE__ */ U(Fi, {
				text: e,
				className: "block truncate",
				testId: `${s}-preview`
			})
		]
	});
});
//#endregion
//#region src/components/doc-editor/presentation/SlideForm.tsx
function Li() {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M4 4l8 8M12 4l-8 8",
			strokeLinecap: "round"
		})
	});
}
function Ri({ label: e, bullets: t, onChange: n, readOnly: r, testIdPrefix: a, max: o }) {
	let s = (e, r) => {
		let i = t.slice();
		i[e] = r, n(i);
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1",
		"data-testid": a,
		children: [
			/* @__PURE__ */ U(S, {
				as: "div",
				children: e
			}),
			/* @__PURE__ */ U("ol", {
				className: "m-0 flex list-none flex-col gap-1 p-0",
				children: t.map((i, o) => /* @__PURE__ */ W("li", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ U(c, {
							className: "w-3 shrink-0 text-[11px] text-text-tertiary",
							children: "•"
						}),
						/* @__PURE__ */ U(Ii, {
							value: i,
							maxLength: 200,
							disabled: r,
							"aria-label": `${e} ${o + 1}`,
							onChange: (e) => s(o, e),
							"data-testid": `${a}-${o}`
						}),
						!r && /* @__PURE__ */ U(h, {
							"aria-label": `Remove ${e.toLowerCase()} ${o + 1}`,
							variant: "ghost",
							size: "sm",
							icon: /* @__PURE__ */ U(Li, {}),
							onClick: () => n(t.filter((e, t) => t !== o)),
							"data-testid": `${a}-remove-${o}`
						})
					]
				}, o))
			}),
			!r && /* @__PURE__ */ U(i, {
				variant: "ghost",
				size: "sm",
				disabled: t.length >= (o ?? 8),
				onClick: () => n([...t, ""]),
				"data-testid": `${a}-add`,
				className: "self-start",
				children: "Add bullet"
			})
		]
	});
}
function zi({ chart: e, onChange: t, readOnly: n, testIdPrefix: r }) {
	let a = (n, r, i) => {
		let a = Number(i), o = e.series.map((e, t) => {
			if (t !== n) return e;
			let i = e.values.slice();
			return i[r] = Number.isFinite(a) ? a : 0, {
				...e,
				values: i
			};
		});
		t({
			...e,
			series: o
		});
	}, o = e.kind === "pie", s = o ? 6 : 24, g = o ? 1 : 6, _ = o && (e.series.length > 1 || e.labels.length > 6) ? `A pie takes one series and at most 6 slices; this chart has ${e.series.length} series and ${e.labels.length} labels. Remove the extra ones, or pick another chart type.` : null, v = () => {
		e.labels.length >= s || t({
			...e,
			labels: [...e.labels, `Label ${e.labels.length + 1}`],
			series: e.series.map((e) => ({
				...e,
				values: [...e.values, 0]
			}))
		});
	}, y = (n) => {
		e.labels.length <= 1 || t({
			...e,
			labels: e.labels.filter((e, t) => t !== n),
			series: e.series.map((e) => ({
				...e,
				values: e.values.filter((e, t) => t !== n)
			}))
		});
	};
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-1.5",
		"data-testid": r,
		children: [
			/* @__PURE__ */ W("div", {
				className: "flex items-end gap-2",
				children: [/* @__PURE__ */ U(E, {
					label: "Chart type",
					className: "w-40",
					children: (i) => /* @__PURE__ */ U(T, {
						...i,
						size: "sm",
						value: e.kind,
						disabled: n,
						options: Jt.map((e) => ({
							value: e,
							label: Yt[e]
						})),
						onChange: (n) => t({
							...e,
							kind: n.target.value
						}),
						"data-testid": `${r}-kind`
					})
				}), !n && /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					disabled: e.labels.length >= s,
					onClick: v,
					"data-testid": `${r}-add-label`,
					children: "Add row"
				}), /* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					disabled: e.series.length >= g,
					onClick: () => t({
						...e,
						series: [...e.series, {
							name: `Series ${e.series.length + 1}`,
							values: e.labels.map(() => 0)
						}]
					}),
					"data-testid": `${r}-add-series`,
					children: "Add series"
				})] })]
			}),
			/* @__PURE__ */ U(c, {
				size: "xs",
				tone: "tertiary",
				"data-testid": `${r}-limits`,
				children: o ? `${e.labels.length} of 6 slices · one series` : `${e.labels.length} of 24 rows · ${e.series.length} of 6 series`
			}),
			_ && /* @__PURE__ */ U(c, {
				size: "xs",
				tone: "danger",
				role: "alert",
				"data-testid": `${r}-pie-problem`,
				children: _
			}),
			/* @__PURE__ */ U("div", {
				className: "overflow-x-auto rounded-md border border-border",
				children: /* @__PURE__ */ W(m, {
					"data-testid": `${r}-table`,
					children: [/* @__PURE__ */ U(p, { children: /* @__PURE__ */ W(u, { children: [
						/* @__PURE__ */ U(f, { children: "Label" }),
						e.series.map((i, a) => /* @__PURE__ */ U(f, { children: /* @__PURE__ */ W("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ U(w, {
								size: "sm",
								value: i.name,
								disabled: n,
								"aria-label": `Series ${a + 1} name`,
								onChange: (n) => t({
									...e,
									series: e.series.map((e, t) => t === a ? {
										...e,
										name: n.target.value
									} : e)
								}),
								"data-testid": `${r}-series-name-${a}`
							}), !n && e.series.length > 1 && /* @__PURE__ */ U(h, {
								"aria-label": `Remove series ${a + 1}`,
								variant: "ghost",
								size: "sm",
								icon: /* @__PURE__ */ U(Li, {}),
								onClick: () => t({
									...e,
									series: e.series.filter((e, t) => t !== a)
								}),
								"data-testid": `${r}-remove-series-${a}`
							})]
						}) }, a)),
						!n && /* @__PURE__ */ U(f, {})
					] }) }), /* @__PURE__ */ U(d, { children: e.labels.map((i, o) => /* @__PURE__ */ W(u, { children: [
						/* @__PURE__ */ U(l, { children: /* @__PURE__ */ U(w, {
							size: "sm",
							value: i,
							disabled: n,
							"aria-label": `Row ${o + 1} label`,
							onChange: (n) => t({
								...e,
								labels: e.labels.map((e, t) => t === o ? n.target.value : e)
							}),
							"data-testid": `${r}-label-${o}`
						}) }),
						e.series.map((e, t) => /* @__PURE__ */ U(l, { children: /* @__PURE__ */ U(w, {
							size: "sm",
							type: "number",
							value: String(e.values[o] ?? 0),
							disabled: n,
							"aria-label": `${e.name} at ${i}`,
							onChange: (e) => a(t, o, e.target.value),
							"data-testid": `${r}-value-${t}-${o}`
						}) }, t)),
						!n && /* @__PURE__ */ U(l, { children: /* @__PURE__ */ U(h, {
							"aria-label": `Remove row ${o + 1}`,
							variant: "ghost",
							size: "sm",
							icon: /* @__PURE__ */ U(Li, {}),
							disabled: e.labels.length <= 1,
							onClick: () => y(o),
							"data-testid": `${r}-remove-label-${o}`
						}) })
					] }, o)) })]
				})
			})
		]
	});
}
function Bi({ slide: e, onChange: t, sources: n, onSearchSources: i, readOnly: a = !1, showSources: o = !0, showNotes: s = !0, icons: c, graphics: l, testIdPrefix: u }) {
	let d = (n) => t({
		...e,
		...n
	}), f = e.layout, p = on(f);
	return /* @__PURE__ */ W("div", {
		className: r("flex flex-col gap-3"),
		"data-testid": `${u}-form`,
		children: [
			/* @__PURE__ */ W("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
				children: [/* @__PURE__ */ U(E, {
					label: "Eyebrow",
					hint: "The small line above the title.",
					children: (t) => /* @__PURE__ */ U(w, {
						...t,
						value: e.eyebrow ?? "",
						maxLength: 60,
						disabled: a,
						onChange: (e) => d({ eyebrow: e.target.value || void 0 }),
						"data-testid": `${u}-eyebrow`
					})
				}), /* @__PURE__ */ U(E, {
					label: "Slide title",
					required: !0,
					children: (t) => /* @__PURE__ */ U(Ii, {
						...t,
						value: e.title,
						maxLength: 120,
						disabled: a,
						onChange: (e) => d({ title: e }),
						"data-slide-title": "",
						"data-testid": `${u}-title`
					})
				})]
			}),
			(f === "big-number" || f === "image-text" || f === "image-full" || f === "kpi") && /* @__PURE__ */ U(Ri, {
				label: f === "big-number" ? "The story" : "Supporting points",
				bullets: e.bullets ?? [],
				onChange: (e) => d({ bullets: e.length ? e : void 0 }),
				readOnly: a,
				max: f === "big-number" ? 3 : void 0,
				testIdPrefix: `${u}-bullets`
			}),
			e.layout === "bullets" && /* @__PURE__ */ U(Ri, {
				label: "Bullets",
				bullets: e.bullets ?? [],
				onChange: (e) => d({ bullets: e }),
				readOnly: a,
				testIdPrefix: `${u}-bullets`
			}),
			e.layout === "two-column" && /* @__PURE__ */ W("div", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ U(Ri, {
					label: "Left column",
					bullets: e.columns?.[0] ?? [],
					onChange: (t) => d({ columns: [t.map((e) => Re(e)), e.columns?.[1] ?? []] }),
					readOnly: a,
					testIdPrefix: `${u}-column-0`
				}), /* @__PURE__ */ U(Ri, {
					label: "Right column",
					bullets: e.columns?.[1] ?? [],
					onChange: (t) => d({ columns: [e.columns?.[0] ?? [], t.map((e) => Re(e))] }),
					readOnly: a,
					testIdPrefix: `${u}-column-1`
				})]
			}),
			e.layout === "chart" && e.chart && /* @__PURE__ */ U(zi, {
				chart: e.chart,
				onChange: (e) => d({ chart: e }),
				readOnly: a,
				testIdPrefix: `${u}-chart`
			}),
			(e.layout === "quote" || e.layout === "big-quote") && /* @__PURE__ */ W("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ U(E, {
					label: "Quote",
					children: (t) => /* @__PURE__ */ U(j, {
						...t,
						rows: 3,
						maxLength: 400,
						value: e.quote?.text ?? "",
						disabled: a,
						onChange: (t) => d({ quote: {
							text: t.target.value,
							by: e.quote?.by ?? ""
						} }),
						"data-testid": `${u}-quote-text`
					})
				}), /* @__PURE__ */ U(E, {
					label: "Attributed to",
					children: (t) => /* @__PURE__ */ U(w, {
						...t,
						value: e.quote?.by ?? "",
						disabled: a,
						onChange: (t) => d({ quote: {
							text: e.quote?.text ?? "",
							by: t.target.value
						} }),
						"data-testid": `${u}-quote-by`
					})
				})]
			}),
			e.layout === "image" && /* @__PURE__ */ U(E, {
				label: "Image description",
				hint: "An image slide is a framed caption until an asset pipeline puts bytes behind it.",
				children: (t) => /* @__PURE__ */ U(w, {
					...t,
					value: e.image?.alt ?? "",
					disabled: a,
					onChange: (e) => d({ image: { alt: e.target.value } }),
					"data-testid": `${u}-image-alt`
				})
			}),
			(f === "key-figures" || f === "big-number" || f === "kpi") && e.figures && /* @__PURE__ */ U(_i, {
				figures: f === "big-number" ? e.figures.slice(0, 1) : e.figures,
				onChange: (e) => d({ figures: e }),
				bounds: p,
				icons: c,
				readOnly: a,
				testIdPrefix: `${u}-figures`
			}),
			f === "kpi" && e.chart && /* @__PURE__ */ U(zi, {
				chart: e.chart,
				onChange: (e) => d({ chart: e }),
				readOnly: a,
				testIdPrefix: `${u}-chart`
			}),
			(f === "image-text" || f === "image-full") && e.image && /* @__PURE__ */ U(li, {
				image: e.image,
				layout: f,
				onChange: (e) => d({ image: e }),
				readOnly: a,
				testIdPrefix: `${u}-image`
			}),
			(f === "cards" || f === "process") && e.items && p && /* @__PURE__ */ U(ii, {
				items: e.items,
				onChange: (e) => d({ items: e }),
				bounds: p,
				noun: f === "cards" ? "card" : "step",
				icons: c,
				readOnly: a,
				testIdPrefix: `${u}-items`
			}),
			f === "matrix" && e.matrix && /* @__PURE__ */ U(oi, {
				matrix: e.matrix,
				onChange: (e) => d({ matrix: e }),
				icons: c,
				readOnly: a,
				testIdPrefix: `${u}-matrix`
			}),
			f === "people" && e.people && /* @__PURE__ */ U(si, {
				people: e.people,
				onChange: (e) => d({ people: e }),
				readOnly: a,
				testIdPrefix: `${u}-people`
			}),
			f === "funnel" && e.funnel && /* @__PURE__ */ U(ci, {
				stages: e.funnel,
				onChange: (e) => d({ funnel: e }),
				readOnly: a,
				testIdPrefix: `${u}-funnel`
			}),
			e.layout === "table" && e.table && /* @__PURE__ */ U(vi, {
				table: e.table,
				onChange: (e) => d({ table: e }),
				readOnly: a,
				testIdPrefix: `${u}-table`
			}),
			e.layout === "comparison" && e.comparison && /* @__PURE__ */ U(yi, {
				comparison: e.comparison,
				onChange: (e) => d({ comparison: e }),
				icons: c,
				readOnly: a,
				testIdPrefix: `${u}-comparison`
			}),
			e.layout === "timeline" && e.timeline && /* @__PURE__ */ U(bi, {
				steps: e.timeline,
				onChange: (e) => d({ timeline: e }),
				readOnly: a,
				testIdPrefix: `${u}-timeline`
			}),
			e.layout === "agenda" && e.agenda && /* @__PURE__ */ U(xi, {
				agenda: e.agenda,
				onChange: (e) => d({ agenda: e }),
				readOnly: a,
				testIdPrefix: `${u}-agenda`
			}),
			e.layout === "closing" && e.closing && /* @__PURE__ */ U(Si, {
				closing: e.closing,
				onChange: (e) => d({ closing: e }),
				readOnly: a,
				testIdPrefix: `${u}-closing`
			}),
			l && /* @__PURE__ */ U(ui, {
				value: e.decoration,
				graphics: l,
				onChange: (n) => {
					let r = { ...e };
					n === void 0 ? delete r.decoration : r.decoration = n, t(r);
				},
				readOnly: a,
				testIdPrefix: `${u}-decoration`
			}),
			s && /* @__PURE__ */ U(E, {
				label: "Speaker notes",
				hint: "Goes into the .pptx notes pane, not onto the slide.",
				children: (t) => /* @__PURE__ */ U(j, {
					...t,
					rows: 3,
					maxLength: 2e3,
					value: e.notes ?? "",
					disabled: a,
					onChange: (e) => d({ notes: e.target.value || void 0 }),
					"data-testid": `${u}-notes`
				})
			}),
			o && /* @__PURE__ */ U(Vr, {
				sources: e.sources,
				onChange: (e) => d({ sources: e }),
				options: n,
				onSearchSources: i,
				readOnly: a,
				testIdPrefix: u
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlideStage.tsx
var Vi = {
	"2xl": "max-w-2xl",
	"3xl": "max-w-3xl",
	"4xl": "max-w-4xl",
	"5xl": "max-w-5xl"
};
function Hi({ children: e, generating: t = !1, generatingLabel: n = "Generating…", label: i, maxWidth: a = "4xl", className: o, "data-testid": s = "slide-stage" }) {
	return /* @__PURE__ */ U("div", {
		className: r("flex w-full justify-center", o),
		children: /* @__PURE__ */ W("div", {
			role: "figure",
			"aria-label": i,
			"aria-busy": t || void 0,
			"data-testid": s,
			"data-aspect": "16/9",
			className: r("relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-surface shadow-sm", Vi[a]),
			children: [e, t && /* @__PURE__ */ W("span", {
				role: "status",
				className: "absolute inset-x-0 bottom-0 flex items-center gap-2 bg-surface/85 px-3 py-1.5",
				"data-testid": `${s}-generating`,
				children: [/* @__PURE__ */ U("span", {
					className: "h-1.5 w-1.5 animate-pulse rounded-full bg-primary",
					"aria-hidden": "true"
				}), /* @__PURE__ */ U(c, {
					as: "span",
					className: "text-[12px] font-medium text-text-secondary",
					children: n
				})]
			})]
		})
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlidesToolbar.tsx
var Ui = [
	"chart",
	"quote",
	"image",
	"two-column"
], Wi = {
	product: "Product",
	engineering: "Engineering",
	plain: "Plain"
};
function Gi(e, t) {
	return Zt(e) ? t.find((t) => t.id === e.ref)?.name ?? e.ref : Wi[e] ?? e;
}
var Ki = {
	narrow: 640,
	chart: 760,
	wide: 900
};
function qi(e) {
	return e == null ? "wide" : e < Ki.narrow ? "narrow" : e < Ki.wide ? "medium" : "wide";
}
var Ji = {
	wide: /* @__PURE__ */ new Set([
		"layout",
		"insert",
		"theme",
		"chart",
		"note"
	]),
	medium: /* @__PURE__ */ new Set([
		"layout",
		"theme",
		"chart"
	]),
	narrow: /* @__PURE__ */ new Set([])
}, Yi = "Text style comes from the theme", Xi = "A deck is rendered from its layout and theme, so text has no bold, italic or font of its own.";
function Zi({ redo: e }) {
	return /* @__PURE__ */ W("svg", {
		viewBox: "0 0 16 16",
		className: r("h-3.5 w-3.5", e && "-scale-x-100"),
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ U("path", {
			d: "M5.5 4.5L3 7l2.5 2.5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ U("path", {
			d: "M3.5 7h6a3.5 3.5 0 010 7H7",
			strokeLinecap: "round"
		})]
	});
}
function Qi() {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: "h-3 w-3",
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", { d: "M4.5 3v10l8-5-8-5z" })
	});
}
function $i() {
	return /* @__PURE__ */ U("span", {
		className: "mx-1 h-5 w-px shrink-0 bg-border",
		"aria-hidden": "true"
	});
}
function ea({ label: e, value: t }) {
	return /* @__PURE__ */ W("span", {
		className: "inline-flex items-center gap-1 text-[12px]",
		children: [
			/* @__PURE__ */ U("span", {
				className: "text-text-secondary",
				children: e
			}),
			t && /* @__PURE__ */ U("span", {
				className: "font-medium text-text-primary",
				children: t
			}),
			/* @__PURE__ */ U(g, { size: 12 })
		]
	});
}
function ta({ slide: e, theme: t, themes: n = [], onAddSlide: o, canAddSlide: s = !0, onBrowseLayouts: l, onLayoutChange: u, onThemeChange: d, onThemeRefChange: f, onChartKindChange: p, onUndo: m, onRedo: g, canUndo: v = !1, canRedo: y = !1, onPresent: b, end: x, disabled: S = !1, className: C, testIdPrefix: w = "slides-toolbar", hiddenLayouts: T, size: E = "auto" }) {
	let { ref: D, ...ee } = P(), { ref: te, width: k } = se(D), A = E === "auto" ? qi(k) : E, re = Ji[A], ie = A !== "medium" || k == null || k >= Ki.chart, j = (e) => re.has(e) && (e !== "chart" || ie), M = S, N = !M && e ? {
		label: "Layout of this slide",
		items: Vt.filter((e) => !T?.includes(e)).map((t) => ({
			label: Wt[t],
			checked: t === e.layout,
			onSelect: () => {
				t !== e.layout && u(t);
			},
			"data-testid": `${w}-layout-${t}`
		}))
	} : null, ae = !M && s ? {
		label: "New slide after this one",
		items: Ui.map((e) => ({
			label: `${Wt[e]} slide`,
			onSelect: () => o(e),
			"data-testid": `${w}-insert-${e}`
		})).concat(l ? [{
			label: "All layouts…",
			onSelect: l,
			"data-testid": `${w}-insert-all`
		}] : [])
	} : null, F = Zt(t) ? t.ref : null, I = M ? null : {
		label: "Deck theme",
		items: Xt.map((e) => ({
			label: Wi[e],
			checked: e === t,
			onSelect: () => {
				e !== t && d(e);
			},
			"data-testid": `${w}-theme-${e}`
		})).concat((f ? n : []).map((e) => ({
			label: e.name,
			checked: e.id === F,
			onSelect: () => {
				e.id !== F && f?.({ ref: e.id });
			},
			"data-testid": `${w}-theme-ref-${e.id}`
		})))
	}, oe = Gi(t, n), L = !M && e?.layout === "chart" && e.chart && p ? e.chart : null, ce = L && p ? {
		label: "Chart type",
		items: Jt.map((e) => ({
			label: Yt[e],
			checked: L.kind === e,
			onSelect: () => {
				L.kind !== e && p(e);
			},
			"data-testid": `${w}-chart-kind-${e}`
		}))
	} : null, le = L && L.kind !== "bar" && L.kind !== "line" && j("chart") ? L.kind : null, ue = le ? [
		"bar",
		"line",
		le
	] : ["bar", "line"], de = [];
	return !j("layout") && N && de.push(N), !j("insert") && ae && de.push(ae), !j("theme") && I && de.push(I), !j("chart") && ce && de.push(ce), (!j("note") || le) && !M && de.push({
		label: Yi,
		items: [],
		"data-testid": `${w}-style-note`
	}), /* @__PURE__ */ W("div", {
		...ee,
		ref: te,
		role: "toolbar",
		"aria-label": "Slide tools",
		"data-size": A,
		className: r("flex min-w-0 flex-1 flex-nowrap items-center gap-1", C),
		"data-testid": w,
		children: [
			/* @__PURE__ */ U(i, {
				variant: "primary",
				size: "sm",
				disabled: M || !s,
				onClick: () => o(),
				className: "shrink-0 whitespace-nowrap",
				"data-testid": `${w}-new-slide`,
				children: /* @__PURE__ */ W("span", {
					className: "inline-flex items-center gap-1",
					children: [/* @__PURE__ */ U(_, { size: 12 }), "New slide"]
				})
			}),
			j("layout") && N && e && /* @__PURE__ */ U(O, {
				trigger: /* @__PURE__ */ U(ea, {
					label: "Layout",
					value: Wt[e.layout]
				}),
				triggerLabel: `Layout: ${Wt[e.layout]}`,
				triggerClassName: "shrink-0 border-transparent",
				triggerTestId: `${w}-layout`,
				sections: [N],
				"data-testid": `${w}-layout-menu`
			}),
			j("insert") && ae && /* @__PURE__ */ U(O, {
				trigger: /* @__PURE__ */ U(ea, { label: "Insert" }),
				triggerLabel: "Insert a slide",
				triggerClassName: "shrink-0 border-transparent",
				triggerTestId: `${w}-insert`,
				sections: [ae],
				"data-testid": `${w}-insert-menu`
			}),
			j("theme") && I && /* @__PURE__ */ U(O, {
				trigger: /* @__PURE__ */ U(ea, {
					label: "Theme",
					value: oe
				}),
				triggerLabel: `Theme: ${oe}`,
				triggerClassName: "shrink-0 border-transparent",
				triggerTestId: `${w}-theme`,
				sections: [I],
				"data-testid": `${w}-theme-menu`
			}),
			j("chart") && L && p && /* @__PURE__ */ U(a, {
				density: "compact",
				children: /* @__PURE__ */ U(ne, {
					value: L.kind,
					onChange: (e) => p(e),
					options: ue.map((e) => ({
						value: e,
						label: Yt[e]
					})),
					"aria-label": "Chart type",
					className: "shrink-0",
					"data-testid": `${w}-chart-kind`
				})
			}),
			(m || g) && /* @__PURE__ */ W(H, { children: [
				/* @__PURE__ */ U($i, {}),
				m && /* @__PURE__ */ U(h, {
					"aria-label": "Undo",
					title: "Undo (⌘Z)",
					variant: "ghost",
					size: "sm",
					icon: /* @__PURE__ */ U(Zi, {}),
					disabled: M || !v,
					onClick: m,
					"data-testid": `${w}-undo`
				}),
				g && /* @__PURE__ */ U(h, {
					"aria-label": "Redo",
					title: "Redo (⇧⌘Z)",
					variant: "ghost",
					size: "sm",
					icon: /* @__PURE__ */ U(Zi, { redo: !0 }),
					disabled: M || !y,
					onClick: g,
					"data-testid": `${w}-redo`
				})
			] }),
			de.length > 0 && /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($i, {}), /* @__PURE__ */ U(O, {
				trigger: /* @__PURE__ */ U("span", {
					className: "text-[14px] leading-none",
					"aria-hidden": "true",
					children: "⋯"
				}),
				triggerLabel: "More slide tools",
				triggerTitle: "More slide tools",
				triggerClassName: "shrink-0 border-transparent",
				triggerTestId: `${w}-more`,
				sections: de,
				"data-testid": `${w}-more-menu`
			})] }),
			j("note") && !le && /* @__PURE__ */ U(c, {
				as: "span",
				className: "ml-1 shrink-0 whitespace-nowrap text-xs text-text-tertiary",
				title: Xi,
				"data-testid": `${w}-style-note`,
				children: Yi
			}),
			/* @__PURE__ */ U("span", {
				className: "min-w-0 flex-1",
				"aria-hidden": "true"
			}),
			x,
			b && /* @__PURE__ */ U(i, {
				variant: "secondary",
				size: "sm",
				onClick: b,
				className: "shrink-0 whitespace-nowrap",
				"data-testid": `${w}-present`,
				children: /* @__PURE__ */ W("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ U(Qi, {}), "Present"]
				})
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/LayoutGallery.tsx
function $({ wide: e = !1, center: t = !1 }) {
	return /* @__PURE__ */ U("span", { className: r("block h-1.5 rounded-sm bg-text-tertiary", e ? "w-3/4" : "w-1/2", t && "mx-auto") });
}
function na({ count: e = 3, className: t }) {
	let n = [
		"w-full",
		"w-5/6",
		"w-2/3",
		"w-4/5",
		"w-3/4",
		"w-1/2"
	];
	return /* @__PURE__ */ U("span", {
		className: r("flex flex-col gap-1", t),
		children: Array.from({ length: e }, (e, t) => /* @__PURE__ */ U("span", { className: r("block h-1 rounded-sm bg-border-emphasis", n[t % n.length]) }, t))
	});
}
function ra() {
	return /* @__PURE__ */ U("span", {
		className: "flex min-h-0 flex-1 items-end gap-1 border-b border-l border-border-emphasis px-1",
		children: [
			"h-1/3",
			"h-2/3",
			"h-1/2",
			"h-full",
			"h-3/4"
		].map((e, t) => /* @__PURE__ */ U("span", { className: r("block w-full rounded-t-sm bg-primary/50", e) }, t))
	});
}
function ia() {
	return /* @__PURE__ */ U("span", {
		className: "grid flex-1 grid-cols-3 gap-1.5",
		children: [
			0,
			1,
			2
		].map((e) => /* @__PURE__ */ W("span", {
			className: "flex flex-col items-center justify-center gap-1 rounded-sm bg-surface",
			children: [/* @__PURE__ */ U("span", { className: "block h-2.5 w-2/3 rounded-sm bg-primary/60" }), /* @__PURE__ */ U("span", { className: "block h-1 w-1/2 rounded-sm bg-border-emphasis" })]
		}, e))
	});
}
function aa() {
	return /* @__PURE__ */ U("span", {
		className: "grid flex-1 grid-cols-4 gap-px overflow-hidden rounded-sm bg-border-emphasis",
		children: Array.from({ length: 16 }, (e, t) => /* @__PURE__ */ U("span", { className: r("block", t < 4 ? "bg-primary/30" : "bg-surface") }, t))
	});
}
function oa({ titled: e = !1 }) {
	return /* @__PURE__ */ U("span", {
		className: "grid flex-1 grid-cols-2 gap-2",
		children: [0, 1].map((t) => /* @__PURE__ */ W("span", {
			className: r("flex flex-col gap-1", e && "rounded-sm bg-surface p-1"),
			children: [e && /* @__PURE__ */ U("span", { className: "block h-1.5 w-1/2 rounded-sm bg-primary/50" }), /* @__PURE__ */ U(na, { count: 3 })]
		}, t))
	});
}
function sa() {
	return /* @__PURE__ */ W("span", {
		className: "relative flex flex-1 items-center justify-between px-1",
		children: [/* @__PURE__ */ U("span", { className: "absolute inset-x-1 top-1/2 block h-px bg-border-emphasis" }), [
			0,
			1,
			2,
			3
		].map((e) => /* @__PURE__ */ W("span", {
			className: "relative flex flex-col items-center gap-1",
			children: [/* @__PURE__ */ U("span", { className: "block h-2 w-2 rounded-full bg-primary/70" }), /* @__PURE__ */ U("span", { className: "block h-1 w-5 rounded-sm bg-border-emphasis" })]
		}, e))]
	});
}
function ca() {
	return /* @__PURE__ */ U("span", {
		className: "flex flex-1 flex-col justify-center gap-1.5",
		children: [
			0,
			1,
			2,
			3
		].map((e) => /* @__PURE__ */ W("span", {
			className: "flex items-center gap-1.5",
			children: [/* @__PURE__ */ U("span", { className: r("block h-2 w-2 rounded-sm", e === 1 ? "bg-primary" : "bg-border-emphasis") }), /* @__PURE__ */ U("span", { className: r("block h-1 rounded-sm", e === 1 ? "w-2/3 bg-primary/60" : "w-1/2 bg-border-emphasis") })]
		}, e))
	});
}
function la({ count: e = 3, numbered: t = !1 }) {
	return /* @__PURE__ */ U("span", {
		className: r("grid flex-1 gap-1.5", e === 4 ? "grid-cols-4" : "grid-cols-3"),
		children: Array.from({ length: e }, (e, n) => /* @__PURE__ */ W("span", {
			className: "flex flex-col gap-1 rounded-sm bg-surface p-1",
			children: [
				/* @__PURE__ */ U("span", { className: r("block h-2 w-2 bg-primary/60", t ? "rounded-full" : "rounded-sm") }),
				/* @__PURE__ */ U("span", { className: "block h-1 w-3/4 rounded-sm bg-text-tertiary" }),
				/* @__PURE__ */ U("span", { className: "block h-1 w-1/2 rounded-sm bg-border-emphasis" })
			]
		}, n))
	});
}
function ua() {
	return /* @__PURE__ */ U("span", {
		className: "grid flex-1 grid-cols-4 gap-1.5",
		children: [
			0,
			1,
			2,
			3
		].map((e) => /* @__PURE__ */ W("span", {
			className: "flex flex-col items-center gap-1",
			children: [/* @__PURE__ */ U("span", { className: "block h-4 w-4 rounded-full bg-primary/40" }), /* @__PURE__ */ U("span", { className: "block h-1 w-3/4 rounded-sm bg-text-tertiary" })]
		}, e))
	});
}
function da() {
	return /* @__PURE__ */ U("span", {
		className: "flex flex-1 flex-col items-center justify-center gap-1",
		children: [
			"w-full",
			"w-3/4",
			"w-1/2",
			"w-1/4"
		].map((e) => /* @__PURE__ */ U("span", { className: r("block h-1.5 rounded-sm bg-primary/50", e) }, e))
	});
}
function fa() {
	return /* @__PURE__ */ U("span", {
		className: "grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-sm bg-border-emphasis",
		children: [
			0,
			1,
			2,
			3
		].map((e) => /* @__PURE__ */ U("span", { className: r("block", e === 1 ? "bg-primary/30" : "bg-surface") }, e))
	});
}
var pa = {
	title: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-center gap-1.5",
		children: [/* @__PURE__ */ U($, { wide: !0 }), /* @__PURE__ */ U("span", { className: "block h-1 w-1/3 rounded-sm bg-border-emphasis" })]
	}),
	section: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-center gap-1.5",
		children: [/* @__PURE__ */ U("span", { className: "block h-1 w-1/5 rounded-sm bg-primary/60" }), /* @__PURE__ */ U($, {})]
	}),
	bullets: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(na, { count: 4 })] }),
	"two-column": () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(oa, {})] }),
	chart: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(ra, {})] }),
	quote: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-center gap-1.5 px-2",
		children: [/* @__PURE__ */ U(na, { count: 2 }), /* @__PURE__ */ U("span", { className: "block h-1 w-1/4 self-end rounded-sm bg-primary/60" })]
	}),
	image: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U("span", { className: "block flex-1 rounded-sm bg-primary/20" })] }),
	"key-figures": () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(ia, {})] }),
	table: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(aa, {})] }),
	comparison: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(oa, { titled: !0 })] }),
	timeline: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(sa, {})] }),
	agenda: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(ca, {})] }),
	closing: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-center gap-1.5",
		children: [/* @__PURE__ */ U($, {
			wide: !0,
			center: !0
		}), /* @__PURE__ */ U(na, {
			count: 2,
			className: "mx-auto w-1/2"
		})]
	}),
	"big-quote": () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-center gap-1.5 px-1",
		children: [
			/* @__PURE__ */ U("span", { className: "block h-3 w-3 rounded-sm bg-primary/60" }),
			/* @__PURE__ */ U("span", { className: "block h-2 w-full rounded-sm bg-text-tertiary" }),
			/* @__PURE__ */ U("span", { className: "block h-2 w-3/4 rounded-sm bg-text-tertiary" })
		]
	}),
	process: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(la, {
		count: 4,
		numbered: !0
	})] }),
	cards: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(la, { count: 3 })] }),
	matrix: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(fa, {})] }),
	"big-number": () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 items-center gap-2",
		children: [/* @__PURE__ */ U("span", { className: "block h-6 w-1/3 rounded-sm bg-primary/60" }), /* @__PURE__ */ U(na, {
			count: 3,
			className: "flex-1"
		})]
	}),
	"image-text": () => /* @__PURE__ */ W("span", {
		className: "grid flex-1 grid-cols-2 gap-2",
		children: [/* @__PURE__ */ U("span", { className: "block rounded-sm bg-primary/20" }), /* @__PURE__ */ W("span", {
			className: "flex flex-col justify-center gap-1.5",
			children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(na, { count: 2 })]
		})]
	}),
	"image-full": () => /* @__PURE__ */ U("span", {
		className: "flex flex-1 flex-col justify-end gap-1 rounded-sm bg-primary/25 p-1.5",
		children: /* @__PURE__ */ U("span", { className: "block h-1.5 w-1/2 rounded-sm bg-text-primary" })
	}),
	people: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(ua, {})] }),
	funnel: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U($, {}), /* @__PURE__ */ U(da, {})] }),
	kpi: () => /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U("span", {
		className: "grid grid-cols-3 gap-1",
		children: [
			0,
			1,
			2
		].map((e) => /* @__PURE__ */ U("span", { className: "block h-2 rounded-sm bg-primary/50" }, e))
	}), /* @__PURE__ */ U(ra, {})] })
};
function ma({ layout: e, className: t }) {
	return /* @__PURE__ */ U("span", {
		"aria-hidden": "true",
		"data-layout-schematic": e,
		className: r("flex aspect-video w-full flex-col gap-2 overflow-hidden rounded-md border border-border bg-surface-muted p-3", t),
		children: pa[e]()
	});
}
function ha({ svg: e, layout: t, className: n }) {
	let i = Fe(e);
	return i ? /* @__PURE__ */ U("span", {
		className: r("block aspect-video w-full overflow-hidden rounded-md border border-border bg-surface", n),
		children: /* @__PURE__ */ U("img", {
			src: i,
			alt: "",
			draggable: !1,
			loading: "lazy",
			className: "block h-full w-full object-contain",
			"data-preview": "svg"
		})
	}) : t ? /* @__PURE__ */ U(ma, {
		layout: t,
		className: n
	}) : /* @__PURE__ */ U("span", {
		"aria-hidden": "true",
		className: r("block aspect-video w-full rounded-md border border-border bg-surface-muted", n)
	});
}
function ga({ onSelect: e, layouts: t, hiddenLayouts: n, previews: i, selected: a, label: o = "Slide layouts", className: s, testIdPrefix: l = "layout-gallery" }) {
	let u = new Set(n ?? []), d = (t, n) => /* @__PURE__ */ U("ul", {
		"aria-label": n,
		className: "m-0 grid list-none grid-cols-1 gap-3 p-0 @md:grid-cols-2 @2xl:grid-cols-3",
		children: t.filter((e) => !u.has(e)).map((t) => /* @__PURE__ */ U("li", {
			className: "min-w-0",
			children: /* @__PURE__ */ W(v, {
				selected: a === t,
				onSelect: () => e(t),
				className: "flex h-full flex-col gap-2",
				"data-testid": `${l}-${t}`,
				"data-layout": t,
				children: [/* @__PURE__ */ U(ha, {
					svg: i?.[t],
					layout: t
				}), /* @__PURE__ */ W("span", {
					className: "flex min-w-0 flex-col gap-0.5",
					children: [/* @__PURE__ */ U(c, {
						as: "span",
						size: "sm",
						weight: "medium",
						className: "block",
						children: Wt[t]
					}), /* @__PURE__ */ U(c, {
						as: "span",
						size: "xs",
						tone: "secondary",
						className: "block",
						children: J[t]
					})]
				})]
			})
		}, t))
	});
	return t ? /* @__PURE__ */ U("div", {
		className: r("@container min-w-0", s),
		"data-testid": l,
		children: d(t, o)
	}) : /* @__PURE__ */ U("div", {
		role: "group",
		"aria-label": o,
		className: r("@container flex min-w-0 flex-col gap-4", s),
		"data-testid": l,
		children: Ut.filter((e) => e.layouts.some((e) => !u.has(e))).map((e) => /* @__PURE__ */ W("section", {
			className: "flex flex-col gap-2",
			"data-testid": `${l}-group-${e.id}`,
			children: [/* @__PURE__ */ U(S, {
				as: "div",
				children: e.label
			}), d(e.layouts, e.label)]
		}, e.id))
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlidePictureArea.tsx
var _a = "image/png,image/jpeg";
function va(e, t = _a) {
	let n = t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
	if (!n.length) return !0;
	let r = (e.type || "").toLowerCase(), i = e.name.toLowerCase();
	return n.some((e) => e.startsWith(".") ? i.endsWith(e) : e.endsWith("/*") ? r.startsWith(e.slice(0, -1)) : r === e);
}
var ya = (e, t) => `${e / t * 100}%`;
function ba({ path: e, label: t, box: n, slideSize: a, area: o, selected: s = !1, onSelect: l, onFile: u, onRemove: d, accept: f = _a, readOnly: p = !1, testIdPrefix: m }) {
	let h = B(null), [g, _] = V(!1), [v, y] = V(null), b = o.status?.state === "uploading", x = o.status?.state === "error" ? o.status.message : v, S = {
		"--pic-left": ya(n.x, a.width),
		"--pic-top": ya(n.y, a.height),
		"--pic-width": ya(n.w, a.width),
		"--pic-height": ya(n.h, a.height)
	}, C = (e) => {
		if (!(!e || p || b)) {
			if (!va(e, f)) {
				y("That file is not a picture this slide can use.");
				return;
			}
			y(null), u(e);
		}
	}, w = () => {
		!p && !b && h.current?.click();
	}, T = {
		onDragOver: (e) => {
			p || b || !Array.from(e.dataTransfer.types).includes("Files") || (e.preventDefault(), e.dataTransfer.dropEffect = "copy", _(!0));
		},
		onDragLeave: () => _(!1),
		onDrop: (e) => {
			e.preventDefault(), _(!1), C(e.dataTransfer.files[0]);
		}
	}, E = o.status?.state === "uploading" && typeof o.status.progress == "number" ? ` ${Math.max(0, Math.min(100, Math.round(o.status.progress)))}%` : "";
	return /* @__PURE__ */ W("div", {
		style: S,
		className: r("group/picture absolute [left:var(--pic-left)] [top:var(--pic-top)] [width:var(--pic-width)] [height:var(--pic-height)]", "flex flex-col items-center justify-center gap-1 overflow-hidden rounded-sm", !o.filled && "border border-dashed border-border-strong bg-surface/70", g && "border-2 border-solid border-primary bg-primary/10", s && o.filled && "outline outline-2 outline-primary"),
		"data-testid": `${m}-picture-${e}`,
		"data-picture": o.filled ? "filled" : "empty",
		"data-status": o.status?.state ?? (v ? "error" : void 0),
		...T,
		children: [
			/* @__PURE__ */ U("input", {
				ref: h,
				type: "file",
				accept: f,
				className: "sr-only",
				tabIndex: -1,
				"aria-hidden": "true",
				onChange: (e) => {
					C(e.target.files?.[0]), e.target.value = "";
				},
				"data-testid": `${m}-picture-input-${e}`
			}),
			o.filled && /* @__PURE__ */ U("button", {
				type: "button",
				"aria-label": t,
				"aria-pressed": s,
				disabled: p,
				onClick: l,
				className: "absolute inset-0 cursor-pointer rounded-sm border border-transparent bg-transparent hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none",
				"data-testid": `${m}-region-${e}`,
				"data-kind": "image"
			}),
			b ? /* @__PURE__ */ U(c, {
				as: "div",
				size: "xs",
				tone: "secondary",
				className: "relative rounded-sm bg-surface/90 px-2 py-0.5",
				role: "status",
				"data-testid": `${m}-picture-busy-${e}`,
				children: `Uploading…${E}`
			}) : o.filled ? !p && /* @__PURE__ */ U("div", {
				className: r("relative flex items-center gap-1 rounded-md bg-surface/90 p-0.5 shadow-sm", s || g ? "opacity-100" : "opacity-0 group-hover/picture:opacity-100 group-focus-within/picture:opacity-100"),
				"data-testid": `${m}-picture-actions-${e}`,
				children: g ? /* @__PURE__ */ U(c, {
					as: "span",
					size: "xs",
					className: "px-2",
					children: "Drop to replace"
				}) : /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U(i, {
					variant: "secondary",
					size: "sm",
					onClick: w,
					"aria-label": `Replace picture: ${t}`,
					"data-testid": `${m}-picture-replace-${e}`,
					children: "Replace"
				}), d && /* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					onClick: d,
					"aria-label": `Remove picture: ${t}`,
					"data-testid": `${m}-picture-remove-${e}`,
					children: "Remove"
				})] })
			}) : /* @__PURE__ */ U(i, {
				variant: "ghost",
				size: "sm",
				disabled: p,
				onClick: w,
				"aria-label": `Add picture: ${t}`,
				"data-testid": `${m}-picture-add-${e}`,
				children: g ? "Drop to add" : "Add picture"
			}),
			x && !b && /* @__PURE__ */ U(c, {
				as: "div",
				size: "xs",
				tone: "danger",
				role: "alert",
				className: "relative max-w-full rounded-sm bg-surface/90 px-2 py-0.5 text-center",
				"data-testid": `${m}-picture-error-${e}`,
				children: x
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/SlideRegionsOverlay.tsx
function xa(e, t) {
	let n = (e) => `"${e.replace(/["\\;{}<>]/g, "")}"`;
	return {
		carlito: "\"Carlito\", \"Calibri\", \"Segoe UI\", system-ui, sans-serif",
		calibri: "\"Calibri\", \"Carlito\", \"Segoe UI\", system-ui, sans-serif",
		"liberation sans": "\"Liberation Sans\", Arial, Helvetica, sans-serif",
		arial: "Arial, \"Liberation Sans\", Helvetica, sans-serif",
		gelasio: "\"Gelasio\", Georgia, \"Times New Roman\", serif",
		georgia: "Georgia, \"Gelasio\", \"Times New Roman\", serif"
	}[e.trim().toLowerCase()] || [
		n(e),
		t ? n(t) : null,
		"sans-serif"
	].filter(Boolean).join(", ");
}
function Sa(e) {
	return e ? {
		vars: {
			"--region-font": xa(e.fontFamily, e.officeFamily),
			"--region-color": e.color,
			"--region-lh": String(Math.round(e.lineHeight / e.fontSize * 1e3) / 1e3),
			"--region-ls": `${e.letterSpacing ?? 0}px`,
			"--region-bg": e.background ?? "transparent"
		},
		className: r("[font-family:var(--region-font)] [color:var(--region-color)] [line-height:var(--region-lh)] [letter-spacing:var(--region-ls)] [background-color:var(--region-bg)]", e.fontWeight >= 600 ? "font-bold" : "font-normal", e.italic && "italic", e.uppercase && "uppercase", e.align === "center" ? "text-center" : e.align === "right" ? "text-right" : "text-left")
	} : {};
}
function Ca(e, t = wa) {
	let n = t.height * .125, r = e.y >= n || t.height - (e.y + e.h) < n ? "above" : "below", i = (e, t) => e / t * 100;
	return {
		side: r,
		anchor: e.x + e.w / 2 <= t.width / 2 ? "left" : "right",
		top: i(r === "above" ? e.y : e.y + e.h, t.height),
		left: i(Math.max(0, e.x), t.width),
		right: i(Math.max(0, t.width - (e.x + e.w)), t.width)
	};
}
var wa = {
	width: 960,
	height: 540
}, Ta = {
	bullets: "Bullet",
	figures: "Figure",
	people: "Person",
	funnel: "Stage",
	timeline: "Step",
	quadrants: "Quadrant"
}, Ea = {
	title: "title",
	text: "text",
	icon: "icon",
	value: "value",
	label: "label",
	delta: "change",
	context: "context",
	name: "name",
	role: "role",
	detail: "detail",
	date: "date",
	by: "attribution",
	alt: "description"
};
function Da(e) {
	return e.replace(/\[(\d+)\]/g, ".$1");
}
var Oa = {
	bullets: null,
	items: "title",
	figures: "value",
	people: "name",
	funnel: "label",
	timeline: "label"
};
function ka(e) {
	if (e.row) return e.row;
	let [t, n, r, ...i] = Da(e.path).split(".");
	if (!t || !(t in Oa) || n === void 0 || !/^\d+$/.test(n) || i.length) return;
	let a = Oa[t];
	if (!(a === null ? r !== void 0 : r !== a)) return {
		list: t,
		index: Number(n)
	};
}
function Aa(e, t) {
	let n = Da(e);
	if (n.startsWith("deck.")) {
		let e = n.slice(5);
		return e === "title" ? "Deck title" : e === "subtitle" ? "Deck subtitle" : `Deck ${e}`;
	}
	let r = n.split(".");
	if (r[0] === "table") {
		if (r[1] === "header") return `Table heading ${Number(r[2]) + 1}`;
		if (r[1] === "rows") return `Table row ${Number(r[2]) + 1}, column ${Number(r[3]) + 1}`;
	}
	if (r[0] === "comparison" && (r[1] === "left" || r[1] === "right")) {
		let e = r[1] === "left" ? "Left" : "Right";
		return r[2] === "points" ? `${e} point ${Number(r[3]) + 1}` : `${e} side ${Ea[r[2] ?? ""] ?? r[2] ?? ""}`.trim();
	}
	if (r[0] === "quote") return r[1] === "by" ? "Quote attribution" : "Quote";
	if (r[0] === "closing") return r[1] === "nextSteps" ? `Next step ${Number(r[2]) + 1}` : `Closing ${r[1] === "line" ? "line" : r[1]}`;
	if (r[0] === "agenda" && r[1] === "items") return `Agenda item ${Number(r[2]) + 1}`;
	if (r.length === 1) return {
		title: "Slide title",
		eyebrow: "Eyebrow",
		chart: "Chart",
		image: "Image",
		decoration: "Slide graphic"
	}[e] ?? e.charAt(0).toUpperCase() + e.slice(1);
	let [i, a, o, ...s] = r;
	if (i === "matrix" && a === "quadrants") return `${[
		"Top left",
		"Top right",
		"Bottom left",
		"Bottom right"
	][Number(o)] ?? "Quadrant"} quadrant${s[0] ? ` ${Ea[s[0]] ?? s[0]}` : ""}`;
	let c = Number(a);
	return Number.isNaN(c) ? `${i} ${r.slice(1).join(" ")}` : `${i === "items" ? t === "process" ? "Step" : "Card" : Ta[i] ?? i} ${c + 1}${o ? ` ${Ea[o] ?? o}` : ""}`;
}
function ja(e, t = wa) {
	let n = t.height / 40;
	return e.slice().sort((e, t) => Math.round(e.box.y / n) - Math.round(t.box.y / n) || e.box.x - t.box.x);
}
function Ma(e, t) {
	return JSON.stringify(e) === JSON.stringify(t);
}
var Na = "flex h-5 w-5 items-center justify-center rounded-sm border border-border bg-surface text-[10px] leading-none text-text-primary shadow-sm hover:bg-surface-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
function Pa({ regions: e, slideSize: t = wa, layout: n, onEdit: i, onPick: a, onRowAdd: o, onRowRemove: s, onRowMove: c, editPath: l, onEditPathChange: u, pickedPath: d, readOnly: f = !1, emphases: p, onPictureFile: m, onPictureRemove: h, pictureAreas: g, pictureAccept: _, className: v, testIdPrefix: y = "slide-regions" }) {
	let b = (e) => e.kind === "image" && !!m, x = e, [S, C] = V(null), [w, T] = V([0, 0]), [E, D] = V({}), O = B(null), ee = B(/* @__PURE__ */ new Set()), te = B(/* @__PURE__ */ new Map()), k = B(!1);
	z(() => {
		D((t) => {
			let n = Object.keys(t).filter((n) => {
				let r = e.find((e) => e.path === n);
				return r && r.value !== void 0 && Ma(r.value, t[n]);
			});
			if (!n.length) return t;
			let r = { ...t };
			for (let e of n) delete r[e];
			return r;
		});
	}, [e]);
	let ne = (e) => {
		if (f) return;
		if (e.kind !== "text" && e.kind !== "runs") {
			a?.(e);
			return;
		}
		let t = E[e.path] ?? e.value ?? "";
		k.current = !1, C({
			path: e.path,
			draft: e.kind === "runs" ? t : Ci(t)
		});
	};
	z(() => {
		if (!l) return;
		let t = e.find((e) => e.path === l);
		t && ne(t), u?.(null);
	}, [l]), z(() => {
		if (!S) return;
		let e = O.current;
		e && document.activeElement !== e && (e.focus({ preventScroll: !0 }), e.select());
	}, [S?.path]);
	let A = (t) => {
		if (!S) return;
		let n = e.find((e) => e.path === S.path), r = E[S.path] ?? n?.value ?? "";
		t && !Ma(r, S.draft) && (D((e) => ({
			...e,
			[S.path]: S.draft
		})), i(S.path, S.draft));
		let a = S.path;
		C(null), queueMicrotask(() => te.current.get(a)?.focus({ preventScroll: !0 }));
	}, re = (e, t) => {
		if (e.key === "Escape") {
			e.preventDefault(), e.stopPropagation(), k.current = !0, A(!1);
			return;
		}
		e.key === "Enter" && !(t.multiline && e.shiftKey) && (e.preventDefault(), A(!0));
	}, ie = (e) => {
		let t = e.relatedTarget;
		t && [...ee.current].some((e) => e.contains(t)) || k.current || A(!0);
	}, j = () => {
		let e = O.current;
		e && T([e.selectionStart ?? 0, e.selectionEnd ?? 0]);
	}, M = (e) => {
		if (!S) return;
		let t = O.current, n = t?.selectionStart ?? w[0], r = t?.selectionEnd ?? w[1];
		C({
			...S,
			draft: Ei(S.draft, n, r, e)
		}), t?.focus({ preventScroll: !0 });
	}, N = (e) => {
		e && ee.current.add(e);
	}, { width: P, height: ae } = t, F = S ? e.find((e) => e.path === S.path) : void 0, I = S && F?.kind === "runs" ? Ca(F.box, t) : null;
	return /* @__PURE__ */ W(H, { children: [
		/* @__PURE__ */ U("svg", {
			viewBox: `0 0 ${P} ${ae}`,
			preserveAspectRatio: "xMidYMid meet",
			className: r("absolute inset-0 h-full w-full overflow-visible", v),
			"data-testid": y,
			role: "group",
			"aria-label": "Slide elements",
			children: x.filter((e) => !b(e)).map((e) => {
				let { x: t, y: i, w: a, h: l } = e.box, u = e.label ?? Aa(e.path, n), p = S?.path === e.path, m = E[e.path], h = ka(e), g = Sa(e.text), _ = e.text?.fontSize ?? e.fontSize;
				return /* @__PURE__ */ W("g", {
					className: "group",
					"data-region": e.path,
					children: [
						!p && m !== void 0 && /* @__PURE__ */ U("foreignObject", {
							x: t,
							y: i,
							width: a,
							height: l,
							fontSize: _,
							className: "pointer-events-none overflow-visible",
							children: /* @__PURE__ */ U("div", {
								className: r("h-full w-full overflow-hidden [font-size:inherit]", g.className ?? "bg-surface/90", g.className && "[&_*]:[font-family:inherit] [&_*]:[line-height:inherit]"),
								style: g.vars,
								"data-testid": `${y}-pending-${e.path}`,
								children: /* @__PURE__ */ U(Fi, {
									text: m,
									className: "[&_*]:[font-size:inherit]"
								})
							})
						}),
						p ? /* @__PURE__ */ U("foreignObject", {
							x: t,
							y: i,
							width: a,
							height: l,
							fontSize: _,
							className: "overflow-visible",
							ref: N,
							children: /* @__PURE__ */ U("textarea", {
								style: g.vars,
								"data-styled": e.text ? "slide" : void 0,
								ref: O,
								"aria-label": u,
								value: Ci(S.draft),
								maxLength: e.maxLength,
								rows: 1,
								onChange: (t) => C({
									path: e.path,
									draft: Oi(S.draft, t.target.value)
								}),
								onKeyDown: (t) => re(t, e),
								onBlur: ie,
								onSelect: j,
								onKeyUp: j,
								onMouseUp: j,
								className: r("block min-h-full w-full resize-none overflow-hidden p-0 [field-sizing:content] [font-size:inherit]", g.className ? r("rounded-none border-0 shadow-none outline outline-1 outline-offset-2 outline-primary/70 caret-primary", g.className) : "rounded-sm border border-primary bg-surface leading-tight text-text-primary shadow-md outline-none"),
								"data-testid": `${y}-editor`,
								"data-path": e.path
							})
						}) : /* @__PURE__ */ U("foreignObject", {
							x: t,
							y: i,
							width: a,
							height: l,
							children: /* @__PURE__ */ U("button", {
								type: "button",
								ref: (t) => {
									t ? te.current.set(e.path, t) : te.current.delete(e.path);
								},
								"aria-label": u,
								"aria-pressed": e.kind !== "text" && e.kind !== "runs" ? d === e.path : void 0,
								disabled: f,
								onClick: () => ne(e),
								className: r("block h-full w-full cursor-text rounded-sm border border-transparent bg-transparent p-0 hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none aria-pressed:border-primary", e.kind !== "text" && e.kind !== "runs" && "cursor-pointer"),
								"data-testid": `${y}-region-${e.path}`,
								"data-kind": e.kind
							})
						}),
						h && !f && !p && (o || s || c) && /* @__PURE__ */ U("foreignObject", {
							x: t + a - 96,
							y: Math.max(0, i - 22),
							width: 96,
							height: 22,
							className: "overflow-visible",
							children: /* @__PURE__ */ W("div", {
								className: "flex h-full items-center justify-end gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100",
								"data-testid": `${y}-row-${e.path}`,
								children: [
									c && /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U("button", {
										type: "button",
										className: Na,
										"aria-label": `Move ${u} earlier`,
										disabled: h.index === 0,
										onClick: () => c(h.list, h.index, h.index - 1),
										"data-testid": `${y}-row-up-${e.path}`,
										children: "↑"
									}), /* @__PURE__ */ U("button", {
										type: "button",
										className: Na,
										"aria-label": `Move ${u} later`,
										onClick: () => c(h.list, h.index, h.index + 1),
										"data-testid": `${y}-row-down-${e.path}`,
										children: "↓"
									})] }),
									o && /* @__PURE__ */ U("button", {
										type: "button",
										className: Na,
										"aria-label": `Add after ${u}`,
										onClick: () => o(h.list, h.index),
										"data-testid": `${y}-row-add-${e.path}`,
										children: "+"
									}),
									s && /* @__PURE__ */ U("button", {
										type: "button",
										className: Na,
										"aria-label": `Remove ${u}`,
										onClick: () => s(h.list, h.index),
										"data-testid": `${y}-row-remove-${e.path}`,
										children: "×"
									})
								]
							})
						})
					]
				}, e.path);
			})
		}),
		m && x.filter(b).map((e) => /* @__PURE__ */ U(ba, {
			path: e.path,
			label: e.label ?? Aa(e.path, n),
			box: e.box,
			slideSize: t,
			area: g?.[e.path] ?? { filled: !1 },
			selected: d === e.path,
			onSelect: () => a?.(e),
			onFile: (t) => m(e.path, t),
			...h ? { onRemove: () => h(e.path) } : {},
			..._ ? { accept: _ } : {},
			readOnly: f,
			testIdPrefix: y
		}, `picture-${e.path}`)),
		I && S && F && (() => {
			let [e, t] = w, i = {
				"--bar-top": `${I.top}%`,
				"--bar-left": `${I.left}%`,
				"--bar-right": `${I.right}%`
			};
			return /* @__PURE__ */ U("div", {
				ref: N,
				style: i,
				onBlur: ie,
				className: r("absolute z-10 flex max-w-full flex-nowrap items-center rounded-md border border-border bg-surface p-0.5 shadow-md [top:var(--bar-top)]", I.side === "above" ? "-translate-y-[calc(100%_+_6px)]" : "translate-y-[6px]", I.anchor === "left" ? "[left:var(--bar-left)]" : "[right:var(--bar-right)]"),
				"data-testid": `${y}-emphasis-bar`,
				"data-side": I.side,
				"data-anchor": I.anchor,
				children: /* @__PURE__ */ U(Pi, {
					variant: "icons",
					label: `${F.label ?? Aa(F.path, n)}: emphasis`,
					active: t > e ? Di(S.draft, e, t) : void 0,
					disabled: t <= e,
					onApply: M,
					emphases: F.emphases ?? p,
					testIdPrefix: `${y}-emphasis`
				})
			});
		})()
	] });
}
//#endregion
//#region src/components/doc-editor/presentation/DeckStylePicker.tsx
var Fa = {
	bold: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-end gap-1 rounded-sm bg-primary p-2",
		children: [/* @__PURE__ */ U("span", { className: "block h-2 w-3/4 rounded-sm bg-text-inverse" }), /* @__PURE__ */ U("span", { className: "block h-1 w-1/3 rounded-sm bg-text-inverse/60" })]
	}),
	editorial: () => /* @__PURE__ */ W("span", {
		className: "relative flex flex-1 flex-col justify-center gap-1 bg-surface p-2",
		children: [
			/* @__PURE__ */ U("span", { className: "absolute right-1.5 top-1.5 block h-3 w-3 border-r-2 border-t-2 border-primary" }),
			/* @__PURE__ */ U("span", { className: "block h-px w-1/4 bg-text-primary" }),
			/* @__PURE__ */ U("span", { className: "block h-2 w-2/3 bg-text-primary" }),
			/* @__PURE__ */ U("span", { className: "block h-1 w-1/2 bg-border-emphasis" })
		]
	}),
	minimal: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col justify-center gap-1 bg-surface p-3",
		children: [/* @__PURE__ */ U("span", { className: "block h-1.5 w-1/2 rounded-sm bg-text-secondary" }), /* @__PURE__ */ U("span", { className: "block h-px w-full bg-border" })]
	}),
	playful: () => /* @__PURE__ */ W("span", {
		className: "relative flex flex-1 items-end gap-1 overflow-hidden rounded-lg bg-primary/15 p-2",
		children: [
			/* @__PURE__ */ U("span", { className: "absolute -right-2 -top-2 block h-8 w-8 rounded-full bg-primary/50" }),
			/* @__PURE__ */ U("span", { className: "absolute left-2 top-2 block h-1.5 w-1.5 rounded-full bg-accent" }),
			/* @__PURE__ */ U("span", { className: "absolute left-6 top-4 block h-1 w-1 rounded-full bg-primary" }),
			/* @__PURE__ */ U("span", { className: "block h-4 flex-1 rounded-md bg-surface" }),
			/* @__PURE__ */ U("span", { className: "block h-4 flex-1 rounded-md bg-surface" })
		]
	}),
	corporate: () => /* @__PURE__ */ W("span", {
		className: "flex flex-1 flex-col bg-surface",
		children: [/* @__PURE__ */ U("span", { className: "block h-2 w-full bg-primary" }), /* @__PURE__ */ W("span", {
			className: "flex flex-1 flex-col justify-center gap-1 p-2",
			children: [/* @__PURE__ */ U("span", { className: "block h-1.5 w-1/2 bg-text-primary" }), /* @__PURE__ */ W("span", {
				className: "grid grid-cols-3 gap-1",
				children: [
					/* @__PURE__ */ U("span", { className: "block h-2 bg-border-emphasis" }),
					/* @__PURE__ */ U("span", { className: "block h-2 bg-border-emphasis" }),
					/* @__PURE__ */ U("span", { className: "block h-2 bg-border-emphasis" })
				]
			})]
		})]
	})
};
function Ia({ style: e, className: t }) {
	return /* @__PURE__ */ U("span", {
		"aria-hidden": "true",
		"data-style-swatch": e,
		className: r("flex aspect-video w-full overflow-hidden rounded-md border border-border bg-surface-inset", t),
		children: Fa[e]()
	});
}
function La({ value: e, onChange: t, previews: n, styles: i = Y, label: a = "Deck styles", className: o, testIdPrefix: s = "deck-style-picker" }) {
	return /* @__PURE__ */ U("div", {
		className: r("@container min-w-0", o),
		"data-testid": s,
		children: /* @__PURE__ */ U("ul", {
			"aria-label": a,
			className: "m-0 grid list-none grid-cols-2 gap-2 p-0 @md:grid-cols-3 @2xl:grid-cols-5",
			children: i.map((r) => {
				let i = n?.[r];
				return /* @__PURE__ */ U("li", {
					className: "min-w-0",
					children: /* @__PURE__ */ W(v, {
						selected: e === r,
						onSelect: () => t(r),
						padding: "sm",
						className: "flex h-full flex-col gap-1.5",
						"data-testid": `${s}-${r}`,
						"data-style": r,
						children: [i ? /* @__PURE__ */ U("span", {
							className: "block aspect-video w-full overflow-hidden rounded-md border border-border bg-surface",
							children: /* @__PURE__ */ U("img", {
								src: i,
								alt: "",
								draggable: !1,
								loading: "lazy",
								className: "block h-full w-full object-cover",
								"data-preview": "image"
							})
						}) : /* @__PURE__ */ U(Ia, { style: r }), /* @__PURE__ */ W("span", {
							className: "flex min-w-0 flex-col gap-0.5",
							children: [/* @__PURE__ */ U(c, {
								as: "span",
								size: "sm",
								weight: "medium",
								className: "block",
								children: Gt[r]
							}), /* @__PURE__ */ U(c, {
								as: "span",
								size: "xs",
								tone: "secondary",
								className: "block",
								children: Kt[r]
							})]
						})]
					})
				}, r);
			})
		})
	});
}
//#endregion
//#region src/components/doc-editor/presentation/DeckPresentMode.tsx
function Ra({ back: e }) {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: r("h-3.5 w-3.5", e && "rotate-180"),
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M6 3l5 5-5 5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function za({ title: e, slides: t, slideIndex: n, onSlideChange: a, onExit: o, loading: l = !1, error: u, onRetry: d, showNotes: f = !1, onFocusConversation: p, className: m, testId: g = "deck-present" }) {
	let _ = B(null);
	z(() => {
		_.current?.focus({ preventScroll: !0 });
	}, []);
	let v = !u && !l && t.length > 0, y = Math.min(Math.max(n, 0), Math.max(t.length - 1, 0)), b = v ? t[y] : void 0, x = Fe(b?.svg), C = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), e.stopPropagation(), o();
			return;
		}
		if (!v) return;
		let n = Ae(e);
		if (!n) return;
		e.preventDefault();
		let r = je(n, y + 1, t.length);
		r !== y + 1 && a(r - 1);
	}, w = p ? () => {
		o(), requestAnimationFrame(() => p());
	} : void 0, T = u ? /* @__PURE__ */ U("div", {
		className: "flex min-h-0 flex-1 items-center justify-center",
		"data-testid": `${g}-error`,
		children: /* @__PURE__ */ U(te, {
			title: "Couldn't prepare the presentation",
			description: u,
			...d ? {
				actionLabel: "Retry preview",
				onAction: d
			} : {}
		})
	}) : l ? /* @__PURE__ */ U("div", {
		className: "flex min-h-0 flex-1 items-center justify-center",
		"data-testid": `${g}-loading`,
		children: /* @__PURE__ */ U(k, { label: "Preparing your current slides…" })
	}) : b ? /* @__PURE__ */ U("div", {
		className: "flex min-h-[12rem] min-w-0 flex-1 items-center justify-center [container-type:size]",
		"data-testid": `${g}-stage-frame`,
		children: /* @__PURE__ */ U("div", {
			className: "w-full max-w-[calc(100cqh*16/9)]",
			children: /* @__PURE__ */ U(Hi, {
				className: "[&>[role=figure]]:max-w-none",
				label: `Slide ${y + 1} of ${t.length}: ${b.title}`,
				"data-testid": `${g}-stage`,
				children: x ? /* @__PURE__ */ U("img", {
					src: x,
					alt: b.title,
					className: "h-full w-full object-contain"
				}) : /* @__PURE__ */ U(c, {
					size: "sm",
					tone: "tertiary",
					"data-testid": `${g}-no-preview`,
					children: "This slide has not been rendered yet."
				})
			})
		})
	}) : /* @__PURE__ */ U("div", {
		className: "flex min-h-0 flex-1 items-center justify-center",
		"data-testid": `${g}-empty`,
		children: /* @__PURE__ */ U(ee, {
			title: "No slides to present",
			description: "This deck has no rendered slides yet."
		})
	});
	return /* @__PURE__ */ W("div", {
		ref: _,
		role: "group",
		tabIndex: -1,
		"aria-roledescription": "Presentation",
		"aria-label": b ? `Presenting ${e} — slide ${y + 1} of ${t.length}. Use the left and right arrow keys to change slide, Escape to exit.` : `Presenting ${e}. Escape to exit.`,
		onKeyDown: C,
		className: r("flex h-full min-h-0 flex-col gap-3 bg-surface-panel p-4", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", m),
		"data-testid": g,
		children: [/* @__PURE__ */ W(s, {
			gap: "sm",
			align: "center",
			className: "shrink-0 justify-between",
			"data-testid": `${g}-header`,
			children: [/* @__PURE__ */ W(s, {
				gap: "xs",
				align: "center",
				className: "min-w-0",
				children: [/* @__PURE__ */ U(c, {
					size: "sm",
					weight: "semibold",
					children: "Presenting"
				}), /* @__PURE__ */ U(c, {
					size: "sm",
					tone: "secondary",
					truncate: !0,
					"data-testid": `${g}-title`,
					children: e
				})]
			}), /* @__PURE__ */ W(s, {
				gap: "xs",
				align: "center",
				children: [w && /* @__PURE__ */ U(i, {
					size: "sm",
					variant: "secondary",
					onClick: w,
					children: "Chat & agent"
				}), /* @__PURE__ */ U(i, {
					size: "sm",
					variant: "secondary",
					onClick: o,
					"data-testid": `${g}-exit`,
					children: "Exit presentation"
				})]
			})]
		}), /* @__PURE__ */ W("div", {
			className: r("flex min-h-0 flex-1 flex-col gap-3", f && "lg:flex-row"),
			"data-testid": `${g}-body`,
			children: [/* @__PURE__ */ W("div", {
				className: "flex min-h-0 min-w-0 flex-1 flex-col gap-2",
				children: [T, b && /* @__PURE__ */ W(s, {
					gap: "sm",
					align: "center",
					className: "shrink-0 justify-center",
					"data-testid": `${g}-nav`,
					children: [
						/* @__PURE__ */ U(h, {
							"aria-label": "Previous slide",
							variant: "ghost",
							size: "sm",
							icon: /* @__PURE__ */ U(Ra, { back: !0 }),
							disabled: y <= 0,
							onClick: () => a(y - 1),
							"data-testid": `${g}-previous`
						}),
						/* @__PURE__ */ U(c, {
							size: "sm",
							tone: "secondary",
							tabular: !0,
							"data-testid": `${g}-position`,
							children: `Slide ${y + 1} of ${t.length}`
						}),
						/* @__PURE__ */ U(h, {
							"aria-label": "Next slide",
							variant: "ghost",
							size: "sm",
							icon: /* @__PURE__ */ U(Ra, {}),
							disabled: y >= t.length - 1,
							onClick: () => a(y + 1),
							"data-testid": `${g}-next`
						})
					]
				})]
			}), f && b && /* @__PURE__ */ W("section", {
				"aria-label": "Speaker notes",
				className: "flex max-h-40 shrink-0 flex-col gap-1 overflow-y-auto rounded-lg border border-border bg-surface px-3 py-2 lg:max-h-none lg:w-80",
				"data-testid": `${g}-notes`,
				children: [/* @__PURE__ */ U(S, {
					as: "div",
					children: "Speaker notes"
				}), b.notes?.trim() ? /* @__PURE__ */ U(c, {
					as: "p",
					size: "sm",
					tone: "secondary",
					className: "m-0 whitespace-pre-wrap",
					children: b.notes
				}) : /* @__PURE__ */ U(c, {
					as: "p",
					size: "sm",
					tone: "tertiary",
					className: "m-0",
					children: b.generated ? "This generated slide has no speaker notes." : "No speaker notes on this slide."
				})]
			})]
		})]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/useFocusModeReport.ts
function Ba(e, t) {
	let n = B(t);
	n.current = t, z(() => {
		if (e) return n.current?.(!0), () => n.current?.(!1);
	}, [e]);
}
//#endregion
//#region src/components/doc-editor/presentation/SpeakerNotes.tsx
function Va({ value: e, onChange: t, readOnly: n = !1, maxLength: i = Je, placeholder: a = "Add what to say while this slide is up. Notes go into the .pptx notes pane, not onto the slide.", className: o, "data-testid": s = "speaker-notes" }) {
	let l = ge(), u = ge(), d = e?.length ?? 0, f = d >= i * .9;
	return /* @__PURE__ */ W("section", {
		"data-ui-part": "",
		"aria-labelledby": l,
		className: r("flex flex-col gap-1 rounded-lg border border-border bg-surface px-3 py-2", o),
		"data-testid": `${s}-pane`,
		children: [/* @__PURE__ */ W("div", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ U(c, {
				as: "span",
				id: l,
				className: "text-[12px] font-semibold text-text-primary",
				children: "Speaker notes"
			}), /* @__PURE__ */ U(c, {
				as: "span",
				id: u,
				className: r("text-[11px] tabular-nums", f ? "text-warning-fg" : "text-text-tertiary"),
				"data-testid": `${s}-count`,
				children: `${d} / ${i}`
			})]
		}), /* @__PURE__ */ U(j, {
			"aria-labelledby": l,
			"aria-describedby": u,
			autoResize: !0,
			minRows: 2,
			maxRows: 8,
			maxLength: i,
			value: e ?? "",
			disabled: n,
			placeholder: a,
			onChange: (e) => t(e.target.value.slice(0, i) || void 0),
			className: "border-transparent bg-transparent px-0 focus:border-transparent",
			"data-testid": s
		})]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/PresentationEditor.tsx
function Ha({ testIdPrefix: e }) {
	return /* @__PURE__ */ U(F, {
		tone: "warning",
		"data-testid": `${e}-agent-unavailable`,
		children: "The agent box needs the rich-text composer (the optional @tiptap peers). Edit the slide by hand below."
	});
}
var Ua = he(() => import("./PresentationAgentComposer-CmmQvl-a.js").catch(() => ({ default: Ha })));
function Wa({ back: e }) {
	return /* @__PURE__ */ U("svg", {
		viewBox: "0 0 16 16",
		className: r("h-3.5 w-3.5", e && "rotate-180"),
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.5",
		"aria-hidden": "true",
		children: /* @__PURE__ */ U("path", {
			d: "M6 3l5 5-5 5",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function Ga(e, t) {
	let [n, r] = V({
		past: [],
		future: []
	}), i = B(null), a = B(0);
	return z(() => {
		if (i.current === e) {
			i.current = null;
			return;
		}
		i.current = null, r((e) => e.past.length || e.future.length ? {
			past: [],
			future: []
		} : e);
	}, [e]), {
		edit: R((n) => {
			if (n === e) return;
			let o = Date.now(), s = o - a.current < 800;
			a.current = o, r((t) => ({
				past: s && t.past.length ? t.past : [...t.past.slice(-49), e],
				future: []
			})), i.current = n, t(n);
		}, [e, t]),
		undo: R(() => {
			let o = n.past[n.past.length - 1];
			o && (r({
				past: n.past.slice(0, -1),
				future: [e, ...n.future]
			}), a.current = 0, i.current = o, t(o));
		}, [
			n,
			e,
			t
		]),
		redo: R(() => {
			let o = n.future[0];
			o && (r({
				past: [...n.past, e],
				future: n.future.slice(1)
			}), a.current = 0, i.current = o, t(o));
		}, [
			n,
			e,
			t
		]),
		canUndo: n.past.length > 0,
		canRedo: n.future.length > 0
	};
}
function Ka({ spec: e, onChange: t, preview: n, onRequestPreview: o, onSaveRevision: l, revisions: u, activeRevisionId: d, onSelectRevision: f, olderRevisions: p, sources: m, onSearchSources: g, onDownload: _, onOpenPresentationView: v, onFocusModeChange: y, showNotes: x = !1, previewCurrent: S = !0, readOnly: C = !1, onInstruct: D, instructHints: O, onUndoInstruct: ne, generatingSlideIds: A, slideViewers: ie, selectSlideRequest: j, footer: N, renderFrame: P, onSelectedSlideChange: ae, themes: oe, layoutPreviews: L, layoutGalleryOpen: se, onLayoutGalleryOpenChange: ce, slideFindings: le, slideRegions: ue, slideSize: me, onRegionEdit: he, onRowAdd: ge, onRowRemove: ye, onRowMove: be, icons: xe, graphics: Se, onDecorationChange: Ce, hiddenLayouts: we, deckStyle: Te, onDeckStyleChange: Ee, stylePreviews: Me, onPictureAdd: Ne, onPictureRemove: Ie, pictureStatus: Le, pictureAccept: ze, pictureEditing: Be, onFocusConversation: Ve, ref: He, className: Ue, "data-testid": G = "presentation-editor" }) {
	let [We, Ge] = V(!1), Ke = se !== void 0, qe = Ke ? se : We, Je = B(ce);
	Je.current = ce;
	let Ye = R((e) => {
		e !== qe && (Ke || Ge(e), Je.current?.(e));
	}, [qe, Ke]), Xe = B(null), Ze = B(null), [Qe, $e] = V(null), et = !!ue, [tt, nt] = V(null), [rt, it] = V(null), [at, ot] = V({}), st = !!Ne && (Be ?? "stage") === "stage", ct = R((e) => {
		$e((t) => ({
			id: e,
			n: (t?.n ?? 0) + 1
		}));
	}, []), [lt, ut] = V(!1);
	Ba(lt, y);
	let [dt, ft] = V(() => e.slides[0]?.id ?? ""), [pt, mt] = V(!1), [ht, gt] = V(null), _t = !!D, [vt, yt] = V("slide"), [bt, xt] = V(!1), [St, Ct] = V(null), [wt, Tt] = V(null), [Et, Dt] = V(() => /* @__PURE__ */ new Set()), { edit: K, undo: Ot, redo: kt, canUndo: At, canRedo: jt } = Ga(e, t), Mt = B(e);
	Mt.current = e;
	let Nt = B(K);
	Nt.current = K;
	let [Pt, Ft] = V([]);
	z(() => {
		typeof n == "object" && "slides" in n && Ft(n.slides);
	}, [n]);
	let It = B(o);
	It.current = o;
	let q = e.slides, Lt = ve(() => new Set(Qt(e)), [e]), Rt = Lt.size === 0;
	z(() => {
		Rt && It.current(e);
	}, [e, Rt]);
	let zt = typeof n == "object" && "slides" in n ? n.slides : Pt, Bt = ve(() => new Map(zt.map((e) => [e.id, e.svg])), [zt]), Vt = ve(() => {
		let e = new Set(q.map((e) => e.id));
		return zt.filter((t) => t.generated && !e.has(t.id)).map((e, t) => ({
			id: e.id,
			title: e.title || `Generated slide ${t + 1}`,
			svg: e.svg
		}));
	}, [zt, q]), Ht = q.length + Vt.length, Ut = q.findIndex((e) => e.id === dt), Wt = Ut === -1 ? Vt.findIndex((e) => e.id === dt) : -1, J = Ut === -1 ? Wt === -1 ? 0 : q.length + Wt : Ut, Y = Ut !== -1 || Wt === -1 ? q[J] : void 0, Gt = Wt === -1 ? void 0 : Vt[Wt], Kt = Y?.id ?? Gt?.id, qt = Y ? Re(Y.title) || "Untitled slide" : Gt?.title, Jt = ve(() => [...q.map((e) => e.id), ...Vt.map((e) => e.id)], [q, Vt]), Yt = Math.min(J, q.length - 1), Xt = B(ae);
	Xt.current = ae, z(() => {
		Kt && Xt.current?.(Kt, J);
	}, [Kt, J]);
	let Zt = ve(() => {
		let e = new Set(A ?? []);
		return bt && vt === "slide" && Y && e.add(Y.id), [...e];
	}, [
		A,
		bt,
		vt,
		Y
	]), $t = !!Y && Zt.includes(Y.id), en = q.map((e) => ({
		slide: e,
		thumbnailSvg: Bt.get(e.id),
		uncited: Lt.has(e.id),
		changed: Et.has(e.id),
		...le?.[e.id]?.length ? { findings: le[e.id] } : {}
	})), tn = R((e) => {
		ft(e);
	}, []), rn = j?.key, an = j?.slideId;
	z(() => {
		an && e.slides.some((e) => e.id === an) && ft(an);
	}, [rn, an]);
	let on = R((t, n) => {
		K(un(e, t, n));
	}, [K, e]), sn = R((t) => {
		let n = dn(e, Yt, t);
		if (n === e) return !1;
		K(n);
		let r = n.slides[Yt + 1].id;
		return ft(r), ct(r), !0;
	}, [
		K,
		e,
		Yt,
		ct
	]), hn = R((t) => {
		let n = fn(e, t);
		if (n === e) return;
		let r = n.slides.findIndex((e) => e.id === t);
		K(n);
		let i = n.slides[r + 1].id;
		ft(i), ct(i);
	}, [
		K,
		e,
		ct
	]), gn = R((t) => {
		let n = e.slides.findIndex((e) => e.id === t), r = pn(e, t);
		r !== e && (K(r), ft(r.slides[Math.min(n, r.slides.length - 1)].id));
	}, [K, e]), _n = R((t) => K(ln(e, t)), [K, e]), vn = Y?.id;
	z(() => {
		if (!Qe || C) return;
		if (vn !== Qe.id) {
			$e(null);
			return;
		}
		if (et) {
			if (qe) return;
			$e(null), nt("title");
			return;
		}
		let e = Ze.current, t = e?.querySelector("input[data-slide-title]");
		if (!e || !t) return;
		$e(null), t.focus({ preventScroll: !0 }), t.select();
		let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
		(r.top < n.top || r.bottom > n.bottom) && (e.scrollTop += r.top - n.top - 8);
	}, [
		Qe,
		vn,
		C,
		qe,
		et
	]), _e(He, () => ({ focusSlideTitle: (t) => {
		C || !e.slides.some((e) => e.id === t) || (ft(t), ct(t));
	} }), [
		C,
		e,
		ct
	]);
	let yn = R(async (e) => {
		if (!D || bt) return !1;
		let t = Y?.id;
		xt(!0), Tt(null);
		try {
			let n = await D(e, vt === "slide" && t ? {
				slideId: t,
				scope: vt
			} : { scope: "deck" }), r = n?.changedSlideIds ?? [];
			return Dt(new Set(r)), Ct(n?.summary?.trim() || "Done."), vt === "deck" && r.length && (!t || !r.includes(t)) && ft(r[0]), !0;
		} catch (e) {
			return Tt(e instanceof Error ? e.message : "The agent could not make that change."), !1;
		} finally {
			xt(!1);
		}
	}, [
		D,
		bt,
		vt,
		Y?.id
	]), bn = R(() => {
		ne?.(), Ct(null), Dt(/* @__PURE__ */ new Set());
	}, [ne]), xn = Lt.size, Sn = !C && q.length > 0 && xn === 0 && !pt, Cn = R(() => {
		Sn && (mt(!0), gt(null), Promise.resolve(l(cn(e))).catch((e) => {
			gt(e instanceof Error ? e.message : "The revision could not be saved.");
		}).finally(() => mt(!1)));
	}, [
		Sn,
		l,
		e
	]), wn = R((e) => {
		let t = Jt[J + e];
		t && ft(t);
	}, [Jt, J]);
	z(() => {
		if (C || lt) return;
		let e = (e) => {
			let t = e.metaKey || e.ctrlKey;
			if (t && e.key.toLowerCase() === "s") {
				e.preventDefault(), Cn();
				return;
			}
			if (qe) return;
			if (t && e.key.toLowerCase() === "z" && !ke(e.target)) {
				e.preventDefault(), e.shiftKey ? kt() : Ot();
				return;
			}
			let n = Ae(e);
			if (!n) return;
			e.preventDefault();
			let r = je(n, J + 1, Ht);
			r !== J + 1 && wn(r - (J + 1));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		C,
		lt,
		qe,
		Cn,
		Ot,
		kt,
		wn,
		J,
		Ht
	]);
	let Tn = B(null), En = qe || lt;
	z(() => {
		if (En || !Tn.current) return;
		let e = Tn.current();
		Tn.current = null, e?.focus();
	}, [En]);
	let Dn = (e) => () => typeof document > "u" ? null : document.querySelector(`[data-testid="${e}"]`), On = R(() => {
		let e = typeof document > "u" ? null : document.querySelector("[aria-haspopup=\"menu\"][aria-expanded=\"true\"]");
		Xe.current = e ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null), Ye(!0);
	}, [Ye]), kn = R(() => {
		let e = Xe.current, t = Dn(`${G}-toolbar-insert`);
		Tn.current = () => e?.isConnected ? e : t(), Ye(!1);
	}, [G, Ye]), An = B(null);
	z(() => {
		qe && An.current?.focus();
	}, [qe]);
	let jn = R(() => {
		Tn.current = Dn(`${G}-toolbar-present`), ut(!1);
	}, [G]);
	if (C) {
		let t = (u.length > 0 ? u : [{
			id: d,
			label: "v1"
		}]).map((e) => ({
			id: e.id,
			label: e.label,
			...e.createdAt ? { createdAt: e.createdAt } : {},
			slides: e.id === d ? [...q.map((e, t) => {
				let n = Fe(Bt.get(e.id));
				return {
					id: e.id,
					index: t + 1,
					title: Re(e.title) || "Untitled slide",
					...n ? { preview: /* @__PURE__ */ U("img", {
						src: n,
						alt: Re(e.title) || `Slide ${t + 1}`
					}) } : {}
				};
			}), ...Vt.map((e, t) => {
				let n = Fe(e.svg);
				return {
					id: e.id,
					index: q.length + t + 1,
					title: e.title,
					...n ? { preview: /* @__PURE__ */ U("img", {
						src: n,
						alt: e.title
					}) } : {}
				};
			})] : []
		}));
		return /* @__PURE__ */ U(Pe, {
			title: e.title,
			revisions: t,
			revisionId: d,
			onRevisionChange: f,
			slideIndex: J + 1,
			onSlideChange: (e) => {
				let t = Jt[e - 1];
				t && ft(t);
			},
			..._ ? { onDownload: _ } : {},
			className: Ue,
			"data-testid": `${G}-readonly`
		});
	}
	let Mn = (() => {
		if (Gt) {
			let e = Fe(Gt.svg);
			return e ? /* @__PURE__ */ U("img", {
				src: e,
				alt: Gt.title,
				className: "h-full w-full object-contain",
				"data-testid": `${G}-stage-image`
			}) : /* @__PURE__ */ U(c, {
				className: "text-[13px] text-text-tertiary",
				"data-testid": `${G}-no-preview`,
				children: "This slide has not been rendered yet."
			});
		}
		if (Y && Lt.has(Y.id)) return /* @__PURE__ */ U(a, {
			density: "compact",
			children: /* @__PURE__ */ U(ee, {
				title: "Add a source to preview this slide",
				description: "A slide renders once it cites the document or transcript it draws from. Pick one under Sources used.",
				testId: `${G}-preview-needs-source`
			})
		});
		let t = Y ? Fe(Bt.get(Y.id)) : void 0;
		if (!Rt && !t) return /* @__PURE__ */ U(a, {
			density: "compact",
			children: /* @__PURE__ */ U(ee, {
				title: "The preview waits for every slide's source",
				description: "The deck renders as a whole, so it draws once each slide cites what it draws from.",
				testId: `${G}-preview-needs-source`
			})
		});
		if (n === "loading" && Bt.size === 0) return /* @__PURE__ */ U(k, {
			label: "Rendering the deck…",
			testId: `${G}-preview-loading`
		});
		if (Rt && typeof n == "object" && "error" in n) return /* @__PURE__ */ U(te, {
			title: "This deck could not be rendered",
			description: n.error,
			actionLabel: "Try again",
			onAction: () => o(e),
			testId: `${G}-preview-error`
		});
		let r = t;
		return r ? /* @__PURE__ */ U("img", {
			src: r,
			alt: Re(Y.title) || `Slide ${J + 1}`,
			className: "h-full w-full object-contain",
			"data-testid": `${G}-stage-image`
		}) : /* @__PURE__ */ U(c, {
			className: "text-[13px] text-text-tertiary",
			"data-testid": `${G}-no-preview`,
			children: "This slide has not been rendered yet."
		});
	})(), Nn = u.map((e) => ({
		id: e.id,
		label: e.label
	})), Pn = /* @__PURE__ */ W("div", {
		className: "flex flex-wrap items-center gap-2",
		"data-testid": `${G}-revision-controls`,
		children: [
			Nn.length > 5 || (p?.count ?? 0) > 0 ? /* @__PURE__ */ U(T, {
				size: "sm",
				"aria-label": "Revision",
				value: d,
				onChange: (e) => Oe(e.target.value, f, p),
				options: De(Nn, p),
				className: "w-auto",
				"data-testid": `${G}-revision-select`
			}) : Nn.length > 0 && /* @__PURE__ */ U(re, {
				items: Nn,
				value: d,
				onValueChange: f,
				variant: "segmented",
				size: "sm",
				"aria-label": "Revision",
				idPrefix: `${G}-revisions`
			}),
			/* @__PURE__ */ U(i, {
				variant: "primary",
				size: "sm",
				disabled: !Sn,
				onClick: Cn,
				"data-testid": `${G}-save`,
				children: pt ? "Saving…" : `Save as ${mn(u)}`
			}),
			_ && /* @__PURE__ */ U(i, {
				variant: "secondary",
				size: "sm",
				onClick: _,
				"data-testid": `${G}-download`,
				children: "Download .pptx"
			})
		]
	}), Fn = _t || P ? /* @__PURE__ */ W("div", {
		className: "flex min-w-0 flex-1 flex-wrap items-center gap-1.5",
		children: [/* @__PURE__ */ U(I, {
			value: e.title,
			required: !0,
			label: "Deck title",
			maxLength: 120,
			onCommit: (t) => K({
				...e,
				title: t
			}),
			"data-testid": `${G}-deck-title`
		}), /* @__PURE__ */ U(I, {
			value: e.subtitle ?? "",
			label: "Subtitle",
			placeholder: "Add a subtitle",
			tone: "muted",
			maxLength: 200,
			onCommit: (t) => K({
				...e,
				subtitle: t || void 0
			}),
			"data-testid": `${G}-deck-subtitle`
		})]
	}) : /* @__PURE__ */ W("div", {
		className: "grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2",
		children: [/* @__PURE__ */ U(E, {
			label: "Deck title",
			required: !0,
			children: (t) => /* @__PURE__ */ U(w, {
				...t,
				value: e.title,
				maxLength: 120,
				onChange: (t) => K({
					...e,
					title: t.target.value
				}),
				"data-testid": `${G}-deck-title`
			})
		}), /* @__PURE__ */ U(E, {
			label: "Subtitle",
			children: (t) => /* @__PURE__ */ U(w, {
				...t,
				value: e.subtitle ?? "",
				maxLength: 200,
				onChange: (t) => K({
					...e,
					subtitle: t.target.value || void 0
				}),
				"data-testid": `${G}-deck-subtitle`
			})
		})]
	}), In = v ? () => v(Kt ? {
		slideId: Kt,
		slideIndex: J + 1
	} : void 0) : () => {
		Ye(!1), ut(!0);
	}, Ln = /* @__PURE__ */ U(H, { children: /* @__PURE__ */ U(ta, {
		slide: Y,
		hiddenLayouts: we,
		theme: e.theme ?? "product",
		...oe?.length ? {
			themes: oe,
			onThemeRefChange: (t) => K({
				...e,
				theme: t
			})
		} : {},
		onBrowseLayouts: On,
		onAddSlide: sn,
		canAddSlide: q.length < 40,
		onLayoutChange: (t) => {
			Y && K(ln(e, nn(Y, t)));
		},
		onThemeChange: (t) => K({
			...e,
			theme: t
		}),
		onChartKindChange: (t) => {
			Y?.chart && K(ln(e, {
				...Y,
				chart: {
					...Y.chart,
					kind: t
				}
			}));
		},
		onUndo: Ot,
		onRedo: kt,
		canUndo: At,
		canRedo: jt,
		onPresent: In,
		testIdPrefix: `${G}-toolbar`
	}) }), Rn = /* @__PURE__ */ W("section", {
		"aria-label": "Choose a layout",
		className: "flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:overflow-y-auto",
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), kn());
		},
		"data-testid": `${G}-layout-panel`,
		children: [/* @__PURE__ */ W(s, {
			gap: "sm",
			align: "center",
			className: "shrink-0",
			"data-testid": `${G}-layout-panel-header`,
			children: [/* @__PURE__ */ W(i, {
				ref: An,
				variant: "ghost",
				size: "sm",
				onClick: kn,
				"aria-label": qt ? `Back to slide ${J + 1}: ${qt}` : "Back to the deck",
				"data-testid": `${G}-layout-back`,
				children: [/* @__PURE__ */ U(Wa, { back: !0 }), "Back"]
			}), /* @__PURE__ */ U(c, {
				as: "div",
				size: "base",
				weight: "semibold",
				children: "Choose a layout"
			})]
		}), /* @__PURE__ */ U(ga, {
			previews: L,
			hiddenLayouts: we,
			onSelect: (e) => {
				kn(), sn(e) && (Tn.current = null);
			},
			testIdPrefix: `${G}-layout-gallery`
		})]
	}), zn = /* @__PURE__ */ W(H, { children: [xn > 0 && /* @__PURE__ */ U(F, {
		tone: "warning",
		"data-testid": `${G}-uncited-warning`,
		children: xn === 1 ? "1 slide cites no source. Every slide names at least one — Save is off until it does." : `${xn} slides cite no source. Every slide names at least one — Save is off until they do.`
	}), ht && /* @__PURE__ */ U(F, {
		tone: "error",
		onDismiss: () => gt(null),
		"data-testid": `${G}-save-error`,
		children: ht
	})] }), Bn = _t && /* @__PURE__ */ W(H, { children: [wt && /* @__PURE__ */ U(F, {
		tone: "error",
		onDismiss: () => Tt(null),
		"data-testid": `${G}-agent-error`,
		children: wt
	}), St && !wt && /* @__PURE__ */ W("div", {
		className: "flex min-w-0 flex-wrap items-start gap-2",
		role: "status",
		"data-testid": `${G}-agent-summary`,
		children: [
			/* @__PURE__ */ U(c, {
				as: "span",
				className: "min-w-0 flex-1 whitespace-normal break-words text-[12px] text-success-fg",
				children: `✓ ${St}`
			}),
			Et.size > 0 && /* @__PURE__ */ U(c, {
				as: "span",
				className: "text-[11px] text-text-tertiary",
				children: Et.size === 1 ? "1 slide marked in the filmstrip" : `${Et.size} slides marked in the filmstrip`
			}),
			ne && /* @__PURE__ */ U(i, {
				variant: "ghost",
				size: "sm",
				onClick: bn,
				"data-testid": `${G}-agent-undo`,
				children: "Undo"
			})
		]
	})] }), Vn = _t && Y && /* @__PURE__ */ U(pe, {
		fallback: /* @__PURE__ */ U(c, {
			className: "text-[12px] text-text-tertiary",
			"data-testid": `${G}-agent-loading`,
			children: "Loading the agent…"
		}),
		children: /* @__PURE__ */ U(Ua, {
			scope: vt,
			onScopeChange: yt,
			slideLabel: `slide ${J + 1}`,
			busy: bt,
			onSubmit: yn,
			...O?.length ? { suggestions: O } : {},
			testIdPrefix: G
		})
	}), Hn = {
		selectedSlide: Y,
		...Gt ? { selectedGeneratedSlide: Gt } : {},
		selectedIndex: J,
		slideCount: Ht,
		selectSlide: tn,
		markChanged: (e) => Dt(new Set(e))
	}, X = typeof N == "function" ? N(Hn) : N, Un = X != null && X !== !1 ? X : Vn ? /* @__PURE__ */ U(de, {
		maxWidth: "4xl",
		label: "Deck agent",
		composer: /* @__PURE__ */ W("div", {
			className: "flex flex-col gap-1.5 rounded-lg border border-border bg-surface p-2",
			"data-testid": `${G}-dock-card`,
			children: [Bn, Vn]
		}),
		"data-testid": `${G}-dock`
	}) : null, Wn = Y && /* @__PURE__ */ U(H, { children: _t ? /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U(Vr, {
		compact: !0,
		sources: Y.sources,
		onChange: (e) => _n({
			...Y,
			sources: e
		}),
		options: m,
		onSearchSources: g,
		testIdPrefix: `${G}-slide`
	}), /* @__PURE__ */ U(b, {
		summary: "Edit slide details",
		density: "compact",
		"data-testid": `${G}-details`,
		children: /* @__PURE__ */ U(Bi, {
			slide: Y,
			onChange: _n,
			sources: m,
			onSearchSources: g,
			showSources: !1,
			showNotes: !1,
			testIdPrefix: `${G}-slide`
		})
	})] }) : /* @__PURE__ */ U(Bi, {
		slide: Y,
		onChange: _n,
		sources: m,
		onSearchSources: g,
		showNotes: !1,
		testIdPrefix: `${G}-slide`
	}) }), Z = /* @__PURE__ */ W("div", {
		className: r("flex items-center justify-center gap-2", P && "ml-auto shrink-0"),
		"data-testid": `${G}-slide-nav`,
		children: [
			/* @__PURE__ */ U(h, {
				"aria-label": "Previous slide",
				variant: "ghost",
				size: "sm",
				icon: /* @__PURE__ */ U(Wa, { back: !0 }),
				disabled: J <= 0,
				onClick: () => wn(-1),
				"data-testid": `${G}-previous`
			}),
			/* @__PURE__ */ U(c, {
				className: "text-[13px] text-text-secondary",
				"data-testid": `${G}-position`,
				children: `Slide ${Ht === 0 ? 0 : J + 1} of ${Ht}`
			}),
			/* @__PURE__ */ U(h, {
				"aria-label": "Next slide",
				variant: "ghost",
				size: "sm",
				icon: /* @__PURE__ */ U(Wa, {}),
				disabled: J >= Ht - 1,
				onClick: () => wn(1),
				"data-testid": `${G}-next`
			}),
			/* @__PURE__ */ U(M, {
				value: q.length / 40,
				segments: 10,
				showPercent: !1,
				tone: "surface",
				note: `${q.length} / 40`,
				className: "ml-2",
				"data-testid": `${G}-slide-meter`
			})
		]
	}), Gn = (e) => {
		Y && e !== Y && _n(e);
	}, Kn = (e) => {
		if (!Y) return;
		let t = { ...Y };
		e === void 0 ? delete t.decoration : t.decoration = e, Gn(t), Ce?.(Y.id, e);
	}, qn = (t, n) => {
		if (Y) {
			if (t.startsWith("deck.")) {
				let r = t.slice(5);
				if (r === "title" || r === "subtitle") {
					let t = typeof n == "string" ? n : Re(n), i = { ...e };
					r === "subtitle" && !t ? delete i.subtitle : i[r] = t, K(i);
				}
				he?.(Y.id, t, n);
				return;
			}
			Gn(vr(Y, t, n)), he?.(Y.id, t, n);
		}
	}, Jn = (e, t) => {
		let n = e;
		for (let e of t.replace(/\[(\d+)\]/g, ".$1").split(".")) n = n && typeof n == "object" ? n[e] : void 0;
		return n;
	}, Yn = (e) => /(^|\.)(assetId)$/.test(e) ? e : `${e}.assetId`, Xn = (e, t) => {
		let n = Jn(e, t);
		if (typeof n == "string") return n.length > 0;
		if (!n || typeof n != "object") return !1;
		let r = n;
		return !!r.assetId || !!r.url;
	}, Zn = st && Y && ue?.[Y.id] ? Object.fromEntries(ue[Y.id].filter((e) => e.kind === "image").map((e) => {
		let t = Le?.[Y.id]?.[e.path] ?? at[`${Y.id}\u0000${e.path}`];
		return [e.path, {
			filled: Xn(Y, e.path),
			...t ? { status: t } : {}
		}];
	})) : void 0, Qn = (e, t) => {
		if (!Y || !Ne) return;
		let n = Y.id, r = `${n}\u0000${e}`, i = (e) => ot((t) => {
			let n = { ...t };
			return e ? n[r] = e : delete n[r], n;
		}), a;
		try {
			a = Ne(n, e, t);
		} catch (e) {
			i({
				state: "error",
				message: e instanceof Error && e.message ? e.message : "The picture could not be added."
			});
			return;
		}
		if (!a || typeof a.then != "function") {
			i();
			return;
		}
		i({ state: "uploading" }), a.then((t) => {
			if (i(), typeof t == "string" && t) {
				let r = Mt.current.slides.find((e) => e.id === n);
				if (r) {
					let n = vr(r, Yn(e), t);
					n !== r && Nt.current(ln(Mt.current, n));
				}
			}
		}, (e) => i({
			state: "error",
			message: e instanceof Error && e.message ? e.message : "The picture could not be added."
		}));
	}, $n = (e) => {
		if (!Y) return;
		let t = vr(Y, Yn(e), void 0);
		/(^|\.)assetId$/.test(e) || (t = vr(t, `${e}.url`, void 0)), Gn(t), ot((t) => {
			let n = `${Y.id}\u0000${e}`;
			if (!(n in t)) return t;
			let r = { ...t };
			return delete r[n], r;
		}), Ie?.(Y.id, e);
	}, er = rt && Y && rt.slideId === Y.id ? rt.region : null, tr = (() => {
		if (!er || !Y) return;
		let e = Y;
		for (let t of er.path.replace(/\[(\d+)\]/g, ".$1").split(".")) e = e && typeof e == "object" ? e[t] : void 0;
		return e;
	})(), nr = Y ? ue?.[Y.id] : void 0, rr = er && Y && /* @__PURE__ */ W("section", {
		"aria-label": "Selected element",
		className: "flex flex-col gap-2 rounded-md border border-border bg-surface p-2",
		"data-testid": `${G}-pick-pane`,
		children: [
			/* @__PURE__ */ W(s, {
				gap: "sm",
				align: "center",
				className: "justify-between",
				children: [/* @__PURE__ */ U(c, {
					as: "div",
					size: "sm",
					weight: "semibold",
					children: er.label ?? (er.kind === "icon" ? "Icon" : er.kind === "graphic" ? "Slide graphic" : er.kind === "chart" ? "Chart" : "Element")
				}), /* @__PURE__ */ U(i, {
					variant: "ghost",
					size: "sm",
					onClick: () => it(null),
					"data-testid": `${G}-pick-close`,
					children: "Done"
				})]
			}),
			er.kind === "icon" && xe && /* @__PURE__ */ U(Kr, {
				items: xe.items,
				icons: xe.icons,
				renderIcon: xe.renderIcon,
				value: typeof tr == "string" ? tr : void 0,
				onSelect: (e) => qn(er.path, e ?? ""),
				testIdPrefix: `${G}-icon-picker`
			}),
			er.kind === "graphic" && Se && /* @__PURE__ */ U(Zr, {
				items: Se.items,
				renderGraphic: Se.renderGraphic,
				graphicSvg: Se.graphicSvg,
				value: Y.decoration,
				onChange: (e) => {
					Kn(e), he?.(Y.id, "decoration", e);
				},
				testIdPrefix: `${G}-graphic-picker`
			}),
			er.kind === "chart" && /* @__PURE__ */ W(H, { children: [/* @__PURE__ */ U(c, {
				size: "xs",
				tone: "secondary",
				children: "The chart is drawn from the slide's sources. Change what it cites here, or edit its numbers in the outline."
			}), /* @__PURE__ */ U(Vr, {
				compact: !0,
				sources: Y.sources,
				onChange: (e) => _n({
					...Y,
					sources: e
				}),
				options: m,
				onSearchSources: g,
				testIdPrefix: `${G}-chart`
			})] }),
			(er.kind === "image" || er.kind === "figure") && /* @__PURE__ */ U(Bi, {
				slide: Y,
				onChange: _n,
				sources: m,
				showSources: !1,
				showNotes: !1,
				icons: xe,
				testIdPrefix: `${G}-pick-form`
			})
		]
	}), ir = Y && /* @__PURE__ */ W("aside", {
		"aria-label": "Slide settings",
		className: "flex min-w-0 flex-col gap-3 md:min-h-0 md:w-80 md:shrink-0 md:overflow-y-auto",
		"data-testid": `${G}-side-pane`,
		children: [
			rr,
			Se && /* @__PURE__ */ U(ui, {
				value: Y.decoration,
				graphics: Se,
				onChange: Kn,
				readOnly: C,
				testIdPrefix: `${G}-decoration`
			}),
			/* @__PURE__ */ U(Vr, {
				compact: !0,
				sources: Y.sources,
				onChange: (e) => _n({
					...Y,
					sources: e
				}),
				options: m,
				onSearchSources: g,
				readOnly: C,
				testIdPrefix: `${G}-slide`
			}),
			Ee && /* @__PURE__ */ U(b, {
				summary: "Deck style",
				density: "compact",
				"data-testid": `${G}-style`,
				children: /* @__PURE__ */ U(La, {
					value: Te,
					onChange: Ee,
					previews: Me,
					testIdPrefix: `${G}-style-picker`
				})
			}),
			/* @__PURE__ */ U(b, {
				summary: "Speaker notes",
				density: "compact",
				"data-testid": `${G}-notes-strip`,
				children: /* @__PURE__ */ U(Va, {
					value: Y.notes,
					onChange: (e) => _n({
						...Y,
						notes: e
					}),
					"data-testid": `${G}-slide-notes`
				})
			}),
			/* @__PURE__ */ U(b, {
				summary: "Edit as outline",
				density: "compact",
				"data-testid": `${G}-outline`,
				children: /* @__PURE__ */ U("div", {
					ref: Ze,
					children: /* @__PURE__ */ U(Bi, {
						slide: Y,
						onChange: _n,
						sources: m,
						onSearchSources: g,
						readOnly: C,
						showSources: !1,
						showNotes: !1,
						icons: xe,
						testIdPrefix: `${G}-slide`
					})
				})
			})
		]
	}), ar = /* @__PURE__ */ W("div", {
		className: "flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:flex-row",
		"data-testid": `${G}-main`,
		children: [/* @__PURE__ */ W("div", {
			className: "flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:[container-type:size]",
			"data-testid": `${G}-stage-region`,
			children: [
				/* @__PURE__ */ U("div", {
					className: "mx-auto w-full md:max-w-[calc(100cqh*16/9)]",
					"data-testid": `${G}-stage-frame`,
					children: /* @__PURE__ */ W(Hi, {
						generating: $t,
						label: qt ? `Slide ${J + 1} of ${Ht}: ${qt}` : "No slide",
						maxWidth: "5xl",
						"data-testid": `${G}-stage`,
						children: [Mn, Y && nr && !$t && /* @__PURE__ */ U(Pa, {
							regions: nr,
							slideSize: me,
							layout: Y.layout,
							readOnly: C,
							onEdit: qn,
							onPick: (e) => it({
								slideId: Y.id,
								region: e
							}),
							pickedPath: er?.path ?? null,
							onRowAdd: (e, t) => {
								Gn(Sr(Y, e, t)), ge?.(Y.id, e, t);
							},
							onRowRemove: (e, t) => {
								Gn(Cr(Y, e, t)), ye?.(Y.id, e, t);
							},
							onRowMove: (e, t, n) => {
								Gn(wr(Y, e, t, n)), be?.(Y.id, e, t, n);
							},
							editPath: tt,
							onEditPathChange: nt,
							...st ? {
								onPictureFile: Qn,
								onPictureRemove: $n,
								...Zn ? { pictureAreas: Zn } : {},
								...ze ? { pictureAccept: ze } : {}
							} : {},
							testIdPrefix: `${G}-regions`
						}, Y.id)]
					})
				}),
				!P && Z,
				Gt && /* @__PURE__ */ U(c, {
					size: "xs",
					tone: "tertiary",
					"data-testid": `${G}-generated-note`,
					children: `${Gt.title} is built from the slides' citations and changes as they do. It has no fields of its own to edit.`
				})
			]
		}), ir]
	}), or = /* @__PURE__ */ W("div", {
		className: "flex min-h-0 flex-1 flex-col gap-4 md:flex-row",
		"data-testid": `${G}-body`,
		children: [/* @__PURE__ */ U(zr, {
			items: en,
			selectedId: Y?.id ?? "",
			onSelect: tn,
			onMove: on,
			onDuplicate: hn,
			onDelete: gn,
			onAdd: () => sn(),
			canAdd: q.length < 40,
			generatingSlideIds: Zt,
			generatedItems: Vt.map((e) => ({
				id: e.id,
				title: e.title,
				...e.svg ? { thumbnailSvg: e.svg } : {}
			})),
			...ie ? { slideViewers: ie } : {},
			className: "md:min-h-0 md:w-44 md:shrink-0 md:overflow-y-auto",
			testIdPrefix: `${G}-slide`
		}), qe ? Rn : et ? ar : /* @__PURE__ */ W("div", {
			className: "flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:overflow-hidden md:[container-type:size]",
			"data-testid": `${G}-main`,
			children: [/* @__PURE__ */ W("div", {
				className: "flex shrink-0 flex-col gap-3",
				"data-testid": `${G}-stage-region`,
				children: [/* @__PURE__ */ U("div", {
					className: "mx-auto w-full md:max-w-[calc(max(14rem,min(55cqh,100cqh_-_12rem))*16/9)]",
					"data-testid": `${G}-stage-frame`,
					children: /* @__PURE__ */ U(Hi, {
						generating: $t,
						label: qt ? `Slide ${J + 1} of ${Ht}: ${qt}` : "No slide",
						"data-testid": `${G}-stage`,
						children: Mn
					})
				}), !P && Z]
			}), /* @__PURE__ */ W("div", {
				ref: Ze,
				className: "flex min-w-0 flex-col gap-3 md:min-h-0 md:flex-1 md:overflow-y-auto",
				"data-testid": `${G}-form-region`,
				children: [Gt && /* @__PURE__ */ U(c, {
					className: "mx-auto w-full max-w-4xl text-[12px] text-text-tertiary",
					"data-testid": `${G}-generated-note`,
					children: `${Gt.title} is built from the slides' citations and changes as they do. It has no fields of its own to edit.`
				}), Y && /* @__PURE__ */ W("div", {
					className: "mx-auto flex w-full max-w-4xl flex-col gap-3",
					children: [/* @__PURE__ */ U(Va, {
						value: Y.notes,
						onChange: (e) => _n({
							...Y,
							notes: e
						}),
						"data-testid": `${G}-slide-notes`
					}), Wn]
				})]
			})]
		})]
	}), sr = Rt ? typeof n == "object" && "error" in n ? n.error : void 0 : "Add a source to each slide before presenting.", cr = !sr && (!S || n === "loading"), lr = [...q.map((e, t) => ({
		id: e.id,
		title: Re(e.title) || `Slide ${t + 1}`,
		...Bt.get(e.id) ? { svg: Bt.get(e.id) } : {},
		...e.notes ? { notes: e.notes } : {}
	})), ...Vt.map((e) => ({
		id: e.id,
		title: e.title,
		generated: !0,
		...e.svg ? { svg: e.svg } : {}
	}))], Q = /* @__PURE__ */ U(za, {
		title: e.title,
		slides: lr,
		slideIndex: J,
		onSlideChange: (e) => {
			let t = Jt[e];
			t && ft(t);
		},
		onExit: jn,
		loading: cr,
		...sr ? { error: sr } : {},
		...Rt && sr ? { onRetry: () => o(e) } : {},
		showNotes: x,
		...Ve ? { onFocusConversation: Ve } : {},
		testId: `${G}-present`
	}), ur = (e) => {
		e.key === "Enter" && e.target.tagName === "INPUT" && e.preventDefault();
	};
	if (lt) {
		let e = /* @__PURE__ */ U("div", {
			className: r("flex h-full min-h-0 flex-col", Ue),
			"data-testid": G,
			"data-presenting": "",
			children: Q
		});
		return P ? /* @__PURE__ */ U(H, { children: P({
			toolbar: null,
			actions: null,
			surface: e,
			footer: null
		}) }) : e;
	}
	if (P) {
		let e = /* @__PURE__ */ W("div", {
			className: r("flex min-h-0 flex-col gap-1.5 px-4 pb-2 pt-1.5 md:h-full md:min-h-[14rem]", Ue),
			"data-testid": G,
			onKeyDown: ur,
			children: [
				/* @__PURE__ */ W("div", {
					className: "flex shrink-0 flex-wrap items-center gap-2",
					"data-testid": `${G}-deck-line`,
					children: [Fn, Z]
				}),
				zn,
				or
			]
		});
		return /* @__PURE__ */ U(H, { children: P({
			toolbar: Ln,
			actions: Pn,
			surface: e,
			footer: Un
		}) });
	}
	return /* @__PURE__ */ W("div", {
		className: r("relative flex h-full min-h-0 flex-col", Ue),
		"data-testid": G,
		onKeyDown: ur,
		children: [
			/* @__PURE__ */ W("div", {
				className: "flex shrink-0 flex-col gap-3 px-4 pt-4",
				children: [/* @__PURE__ */ W("div", {
					className: r("flex flex-wrap justify-between gap-2", _t ? "items-center" : "items-end"),
					..._t ? { "data-testid": `${G}-deck-line` } : {},
					children: [Fn, Pn]
				}), /* @__PURE__ */ U("div", {
					className: "rounded-lg border border-border bg-surface px-2 py-1.5",
					children: Ln
				})]
			}),
			/* @__PURE__ */ W("div", {
				className: "flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pt-3 pb-4",
				"data-testid": `${G}-scroller`,
				children: [zn, or]
			}),
			/* @__PURE__ */ U("div", {
				className: "flex max-h-[max(var(--dock-max-height,50%),var(--dock-floor,0px))] min-h-0 shrink-0 flex-col",
				"data-testid": `${G}-dock-row`,
				children: /* @__PURE__ */ U(fe.Provider, {
					value: "pinned",
					children: Un
				})
			})
		]
	});
}
//#endregion
//#region src/components/doc-editor/presentation/TemplateGallery.tsx
var qa = 3;
function Ja(e) {
	return `${e} slide${e === 1 ? "" : "s"}`;
}
function Ya({ templates: e, onSelect: t, selectedId: n, loading: i = !1, loadingCount: a = 4, emptyTitle: o = "No templates yet", emptyDescription: s, label: l = "Deck templates", className: u, testIdPrefix: d = "template-gallery" }) {
	let f = "m-0 grid list-none grid-cols-1 gap-4 p-0 @md:grid-cols-2 @2xl:grid-cols-3 @5xl:grid-cols-4";
	return i ? /* @__PURE__ */ U("div", {
		className: r("@container min-w-0", u),
		"data-testid": d,
		"data-state": "loading",
		"aria-busy": "true",
		children: /* @__PURE__ */ U("ul", {
			"aria-label": `${l}, loading`,
			className: f,
			children: Array.from({ length: a }, (e, t) => /* @__PURE__ */ W("li", {
				className: "flex min-w-0 flex-col gap-2",
				"data-testid": `${d}-placeholder`,
				children: [
					/* @__PURE__ */ U("span", {
						className: "block aspect-video w-full overflow-hidden rounded-md",
						children: /* @__PURE__ */ U(ie, {
							height: "100%",
							rounded: "md"
						})
					}),
					/* @__PURE__ */ U(ie, {
						height: 14,
						rounded: "md"
					}),
					/* @__PURE__ */ U(ie, {
						height: 12,
						rounded: "md"
					})
				]
			}, t))
		})
	}) : e.length ? /* @__PURE__ */ U("div", {
		className: r("@container min-w-0", u),
		"data-testid": d,
		children: /* @__PURE__ */ U("ul", {
			"aria-label": l,
			className: f,
			children: e.map((e) => {
				let [r, ...i] = e.previews, a = i.slice(0, qa), o = [Ja(e.slideCount), e.audience].filter(Boolean).join(" · ");
				return /* @__PURE__ */ U("li", {
					className: "min-w-0",
					children: /* @__PURE__ */ W(v, {
						selected: n === e.id,
						onSelect: () => t(e.id),
						className: "flex h-full flex-col gap-2",
						"data-testid": `${d}-${e.id}`,
						"data-template": e.id,
						children: [
							/* @__PURE__ */ U(ha, { svg: r }),
							a.length > 0 && /* @__PURE__ */ U("span", {
								className: "grid grid-cols-3 gap-1.5",
								"data-testid": `${d}-${e.id}-strip`,
								children: a.map((e, t) => /* @__PURE__ */ U(ha, {
									svg: e,
									className: "rounded-sm"
								}, t))
							}),
							/* @__PURE__ */ W("span", {
								className: "flex min-w-0 flex-col gap-0.5",
								children: [
									/* @__PURE__ */ U(c, {
										as: "span",
										size: "sm",
										weight: "medium",
										className: "block",
										truncate: !0,
										title: e.title,
										children: e.title
									}),
									/* @__PURE__ */ U(c, {
										as: "span",
										size: "xs",
										tone: "secondary",
										className: "block",
										clamp: 2,
										children: e.description
									}),
									/* @__PURE__ */ U(c, {
										as: "span",
										size: "xs",
										tone: "tertiary",
										className: "block",
										"data-testid": `${d}-${e.id}-facts`,
										children: o
									})
								]
							})
						]
					})
				}, e.id);
			})
		})
	}) : /* @__PURE__ */ U("div", {
		className: r("min-w-0", u),
		"data-testid": d,
		"data-state": "empty",
		children: /* @__PURE__ */ U(ee, {
			title: o,
			description: s,
			testId: `${d}-empty`
		})
	});
}
//#endregion
//#region src/components/doc-editor/ProposedEditStrip.tsx
var Xa = {
	"&amp;": "&",
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": "\"",
	"&#39;": "'",
	"&nbsp;": " "
};
function Za(e) {
	return e.text == null ? e.html ? e.html.replace(/<\s*(br|\/p|\/li|\/h[1-6]|\/div)\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (e) => Xa[e] ?? e).replace(/\n{3,}/g, "\n\n").trim() : "" : e.text;
}
function Qa(e) {
	return e.kind === "replace" ? e.anchor === "cursor" ? "Replace at cursor" : "Replace selection" : e.anchor === "cursor" ? "Insert at cursor" : "Insert";
}
function $a({ edit: e, onApply: t, onDiscard: n, onRevise: r, testId: a }) {
	let [s, c] = V(!1), [l, u] = V(""), d = Za(e.content), f = e.status === "streaming", p = e.status === "applying", m = e.status === "applied";
	return /* @__PURE__ */ W("li", {
		className: "flex min-w-0 flex-col gap-1.5 py-2 first:pt-0 last:pb-0",
		"data-status": e.status,
		"data-proposal-id": e.id,
		"data-testid": `${a}-item`,
		children: [
			/* @__PURE__ */ W("div", {
				className: "flex min-w-0 items-center gap-2",
				children: [
					/* @__PURE__ */ U(o, {
						size: "xs",
						tone: "info",
						"data-testid": `${a}-placement`,
						children: Qa(e)
					}),
					e.summary && /* @__PURE__ */ U("span", {
						className: "min-w-0 flex-1 truncate text-[13px] text-text-primary",
						"data-testid": `${a}-summary`,
						children: e.summary
					}),
					!e.summary && /* @__PURE__ */ U("span", { className: "flex-1" }),
					f && /* @__PURE__ */ W("span", {
						className: "flex shrink-0 items-center gap-1.5 text-[12px] text-text-tertiary",
						role: "status",
						"data-testid": `${a}-streaming`,
						children: [/* @__PURE__ */ U(oe, {
							size: "sm",
							className: "text-primary"
						}), "Drafting…"]
					}),
					m && /* @__PURE__ */ U(o, {
						size: "xs",
						tone: "success",
						"data-testid": `${a}-applied`,
						children: "Applied"
					}),
					!m && /* @__PURE__ */ W("span", {
						className: "flex shrink-0 items-center gap-1",
						children: [
							r && e.status === "ready" && /* @__PURE__ */ U(i, {
								size: "sm",
								variant: "ghost",
								"aria-expanded": s,
								onClick: () => c((e) => !e),
								"data-testid": `${a}-revise`,
								children: "Revise…"
							}),
							/* @__PURE__ */ U(i, {
								size: "sm",
								variant: "ghost",
								disabled: p,
								onClick: () => n(e.id),
								"data-testid": `${a}-discard`,
								children: f ? "Cancel" : "Discard"
							}),
							/* @__PURE__ */ U(i, {
								size: "sm",
								variant: "primary",
								disabled: f || p || !d,
								onClick: () => t(e.id),
								"data-testid": `${a}-apply`,
								children: p ? "Applying…" : "Apply"
							})
						]
					})
				]
			}),
			d && /* @__PURE__ */ U("p", {
				className: "m-0 line-clamp-3 whitespace-pre-wrap break-words text-[13px] leading-5 text-text-secondary",
				"data-testid": `${a}-preview`,
				children: d
			}),
			s && r && /* @__PURE__ */ W("form", {
				className: "flex min-w-0 items-center gap-2",
				onSubmit: (t) => {
					t.preventDefault();
					let n = l.trim();
					!n || !r || (r(e.id, n), u(""), c(!1));
				},
				"data-testid": `${a}-revise-form`,
				children: [/* @__PURE__ */ U(w, {
					size: "sm",
					autoFocus: !0,
					value: l,
					onChange: (e) => u(e.target.value),
					onKeyDown: (e) => {
						e.key === "Escape" && (e.preventDefault(), c(!1));
					},
					placeholder: "How should it change?",
					"aria-label": "Revision instruction",
					className: "min-w-0 flex-1",
					"data-testid": `${a}-revise-input`
				}), /* @__PURE__ */ U(i, {
					type: "submit",
					size: "sm",
					variant: "secondary",
					disabled: !l.trim(),
					"data-testid": `${a}-revise-send`,
					children: "Send"
				})]
			})
		]
	});
}
function eo({ proposals: e, onApply: t, onDiscard: n, onRevise: a, onApplyAll: o, onDiscardAll: s, title: c, className: l, "data-testid": u = "proposed-edit-strip" }) {
	let d = e.filter((e) => e.status !== "discarded");
	if (d.length === 0) return null;
	let f = d.filter((e) => e.status === "ready").length, p = d.filter((e) => e.status === "ready" || e.status === "streaming").length, m = c ?? (d.length === 1 ? "Proposed edit" : `${d.length} proposed edits`);
	return /* @__PURE__ */ W("section", {
		"data-ui-part": "",
		"aria-label": m,
		"aria-live": "polite",
		className: r("flex min-w-0 flex-col gap-2 rounded-md border border-border border-l-[3px] border-l-primary bg-surface px-3 py-2 shadow-sm", l),
		"data-testid": u,
		children: [/* @__PURE__ */ W("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [
				/* @__PURE__ */ U("span", {
					className: "min-w-0 flex-1 truncate text-[13px] font-semibold text-text-primary",
					"data-testid": `${u}-title`,
					children: m
				}),
				s && p > 1 && /* @__PURE__ */ U(i, {
					size: "sm",
					variant: "ghost",
					onClick: s,
					"data-testid": `${u}-discard-all`,
					children: "Discard all"
				}),
				o && f > 1 && /* @__PURE__ */ U(i, {
					size: "sm",
					variant: "secondary",
					onClick: o,
					"data-testid": `${u}-apply-all`,
					children: "Apply all"
				})
			]
		}), /* @__PURE__ */ U("ul", {
			className: "m-0 flex min-w-0 list-none flex-col divide-y divide-border p-0",
			children: d.map((e) => /* @__PURE__ */ U($a, {
				edit: e,
				onApply: t,
				onDiscard: n,
				...a ? { onRevise: a } : {},
				testId: u
			}, e.id))
		})]
	});
}
//#endregion
export { Jt as $, gt as $t, ki as A, pn as An, Ft as At, li as B, Fe as Bn, jt as Bt, ma as C, tn as Cn, qe as Ct, qi as D, en as Dn, nt as Dt, ta as E, mn as En, rt as Et, Ci as F, br as Fn, bt as Ft, Hr as G, Ue as Gt, oi as H, Ee as Hn, $e as Ht, Oi as I, ze as In, xt as It, Vr as J, Ke as Jt, Kr as K, Qe as Kt, Di as L, Qt as Ln, Je as Lt, Fi as M, ln as Mn, wt as Mt, Pi as N, vr as Nn, Ct as Nt, Hi as O, He as On, q as Ot, Ei as P, sn as Pn, Ot as Pt, Ar as Q, mt as Qt, ui as R, Gn as Rn, At as Rt, ga as S, on as Sn, St, Ui as T, wr as Tn, it as Tt, si as U, De as Un, K as Ut, ii as V, Pe as Vn, Mt as Vt, Zr as W, Te as Wn, Ze as Wt, Rr as X, ot as Xt, zr as Y, st as Yt, jr as Z, at as Zt, Aa as _, Sr as _n, Xe as _t, Ka as a, et as an, Kt as at, ba as b, fn as bn, lt as bt, za as c, Dt as cn, Ht as ct, wa as d, Vt as dn, vt as dt, ht as en, Yt as et, Pa as f, J as fn, Rt as ft, ja as g, dn as gn, Ye as gt, Da as h, Ie as hn, Et as ht, Ya as i, Tt as in, Y as it, Ii as j, Cr as jn, Lt as jt, Bi as k, Re as kn, It as kt, La as l, ft as ln, rn as lt, Ca as m, Wt as mn, We as mt, Qa as n, Ge as nn, qt as nt, Va as o, Pt as on, Gt as ot, xa as p, Ut as pn, G as pt, Wr as q, zt as qt, Za as r, dt as rn, Le as rt, Ba as s, kt as sn, Xt as st, eo as t, pt as tn, Be as tt, Ia as u, Bt as un, _t as ut, ka as v, $t as vn, yt as vt, Ki as w, un as wn, tt as wt, va as x, Zt as xn, ut as xt, _a as y, cn as yn, ct as yt, ci as z, nn as zn, Nt as zt };
