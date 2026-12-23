import { f as e } from "./Button-CNs6s-fA.js";
import { t } from "./IconButton-DBa7thdk.js";
import { C as n, Et as r, Ft as i, c as a, ct as o, g as s, h as c, p as l, r as u, wt as d } from "./Icons-DxbpIG3P.js";
import { t as f } from "./Banner-XxQBhCjJ.js";
import { t as p } from "./MarkdownView-CpZ2kT83.js";
import { t as m } from "./Input-CGBClXJ7.js";
import { t as h } from "./DropdownMenu-CpYIiVGN.js";
import { t as g } from "./Spinner-Ty671vKo.js";
import { n as _ } from "./Avatar-U_oPf63F.js";
import { t as v } from "./Textarea-6NQcyoDM.js";
import { c as y, i as b, s as x } from "./EstimateRow-DkxwJXLD.js";
/* empty css               */
import { t as S } from "./TraceTimeline-iyDePJCL.js";
import { createContext as C, memo as w, useCallback as T, useContext as E, useEffect as D, useId as O, useLayoutEffect as ee, useMemo as k, useRef as A, useState as j } from "react";
import { Fragment as M, jsx as N, jsxs as P } from "react/jsx-runtime";
import { Background as F, Controls as I, MarkerType as te, ReactFlow as ne } from "@xyflow/react";
//#region src/components/agents/fixtures/agentsFixture.ts
var L = [
	{
		id: "orgiq-supervisor",
		name: "Supervisor",
		status: "healthy",
		protocol: "a2a",
		model: "claude-sonnet-4-6",
		tools: ["route-to-agent", "summarize"],
		guardrails: ["orgiq-content-filter"],
		endpoint: "https://runtime.agentcore.us-east-1.amazonaws.com/agents/orgiq-supervisor",
		description: "Orchestrates sub-agents via A2A protocol",
		avgLatencyMs: 1240,
		invocationsLast24h: 47
	},
	{
		id: "orgiq-search",
		name: "Search Agent",
		status: "healthy",
		protocol: "a2a",
		model: "claude-sonnet-4-6",
		tools: ["knowledge-base-query", "graph-traversal"],
		guardrails: ["orgiq-content-filter", "orgiq-pii-filter"],
		endpoint: "https://runtime.agentcore.us-east-1.amazonaws.com/agents/orgiq-search",
		description: "Conversational search across org knowledge",
		avgLatencyMs: 2100,
		invocationsLast24h: 123
	},
	{
		id: "orgiq-scoring",
		name: "Scoring Agent",
		status: "healthy",
		protocol: "direct",
		model: "claude-haiku-4-5",
		tools: [
			"graph-query",
			"compute-pagerank",
			"write-scores"
		],
		guardrails: [],
		endpoint: "https://runtime.agentcore.us-east-1.amazonaws.com/agents/orgiq-scoring",
		description: "Computes expertise and influence scores",
		avgLatencyMs: 890,
		invocationsLast24h: 12
	},
	{
		id: "orgiq-ingestion",
		name: "Ingestion Agent",
		status: "degraded",
		protocol: "direct",
		model: "claude-haiku-4-5",
		tools: [
			"parse-document",
			"chunk-text",
			"embed-chunks",
			"write-kb"
		],
		guardrails: ["orgiq-pii-filter"],
		endpoint: "https://runtime.agentcore.us-east-1.amazonaws.com/agents/orgiq-ingestion",
		description: "Ingests and processes documents into knowledge base",
		avgLatencyMs: 3400,
		invocationsLast24h: 8,
		lastInvocation: "2026-05-08T14:23:00Z"
	},
	{
		id: "orgiq-graph-builder",
		name: "Graph Builder",
		status: "healthy",
		protocol: "direct",
		model: "claude-sonnet-4-6",
		tools: [
			"extract-entities",
			"resolve-entities",
			"write-graph"
		],
		guardrails: [],
		endpoint: "https://runtime.agentcore.us-east-1.amazonaws.com/agents/orgiq-graph-builder",
		description: "Extracts entities and relationships into Neptune graph",
		avgLatencyMs: 4200,
		invocationsLast24h: 5
	},
	{
		id: "orgiq-advisor",
		name: "Advisor Agent",
		status: "offline",
		protocol: "a2a",
		model: "claude-sonnet-4-6",
		tools: [
			"search-agent",
			"scoring-agent",
			"generate-recommendation"
		],
		guardrails: ["orgiq-content-filter"],
		endpoint: "https://runtime.agentcore.us-east-1.amazonaws.com/agents/orgiq-advisor",
		description: "Provides strategic recommendations based on org intelligence",
		avgLatencyMs: 0,
		invocationsLast24h: 0
	}
], R = [
	{
		agentId: "orgiq-supervisor",
		invocationsTotal: 1247,
		invocationsLast24h: 47,
		errorsLast24h: 2,
		avgLatencyMs: 1240,
		p99LatencyMs: 3800,
		tokensInLast24h: 42e3,
		tokensOutLast24h: 18500,
		guardrailBlocksLast24h: 1,
		asOf: "2026-05-08T15:00:00Z"
	},
	{
		agentId: "orgiq-search",
		invocationsTotal: 3892,
		invocationsLast24h: 123,
		errorsLast24h: 5,
		avgLatencyMs: 2100,
		p99LatencyMs: 6200,
		tokensInLast24h: 156e3,
		tokensOutLast24h: 89e3,
		guardrailBlocksLast24h: 3,
		asOf: "2026-05-08T15:00:00Z"
	},
	{
		agentId: "orgiq-scoring",
		invocationsTotal: 456,
		invocationsLast24h: 12,
		errorsLast24h: 0,
		avgLatencyMs: 890,
		p99LatencyMs: 2100,
		tokensInLast24h: 8400,
		tokensOutLast24h: 3200,
		guardrailBlocksLast24h: 0,
		asOf: "2026-05-08T15:00:00Z"
	}
], z = /* @__PURE__ */ new Date("2026-05-08T15:00:00Z");
function B(e) {
	let t = e.startTime ?? z.toISOString(), n = e.durationMs ?? 100, r = e.endTime ?? new Date(new Date(t).getTime() + n).toISOString();
	return {
		traceId: "trace-001",
		parentSpanId: void 0,
		status: "ok",
		attributes: {},
		...e,
		startTime: t,
		endTime: r,
		durationMs: n
	};
}
var V = {
	traceId: "trace-001",
	rootSpanId: "span-root",
	agentId: "orgiq-supervisor",
	startedAt: z.toISOString(),
	totalDurationMs: 3200,
	spans: [
		B({
			spanId: "span-root",
			name: "supervisor.invoke",
			kind: "agent",
			durationMs: 3200
		}),
		B({
			spanId: "span-guard",
			parentSpanId: "span-root",
			name: "guardrail.evaluate",
			kind: "guardrail",
			durationMs: 120,
			startTime: new Date(z.getTime() + 50).toISOString()
		}),
		B({
			spanId: "span-route",
			parentSpanId: "span-root",
			name: "supervisor.route",
			kind: "internal",
			durationMs: 80,
			startTime: new Date(z.getTime() + 180).toISOString()
		}),
		B({
			spanId: "span-search",
			parentSpanId: "span-root",
			name: "search-agent.invoke",
			kind: "agent",
			durationMs: 2100,
			startTime: new Date(z.getTime() + 270).toISOString()
		}),
		B({
			spanId: "span-kb",
			parentSpanId: "span-search",
			name: "knowledge-base.retrieve",
			kind: "retrieval",
			durationMs: 450,
			startTime: new Date(z.getTime() + 300).toISOString()
		}),
		B({
			spanId: "span-llm",
			parentSpanId: "span-search",
			name: "bedrock.invoke_model",
			kind: "llm",
			durationMs: 1400,
			startTime: new Date(z.getTime() + 800).toISOString()
		}),
		B({
			spanId: "span-graph",
			parentSpanId: "span-search",
			name: "neptune.execute_query",
			kind: "tool",
			durationMs: 200,
			startTime: new Date(z.getTime() + 2250).toISOString()
		}),
		B({
			spanId: "span-summary",
			parentSpanId: "span-root",
			name: "supervisor.summarize",
			kind: "llm",
			durationMs: 700,
			startTime: new Date(z.getTime() + 2450).toISOString()
		})
	]
}, re = C(null);
function H({ children: e, agents: t, metrics: n, baseUrl: r }) {
	let [i, a] = j(t ?? L), [o, s] = j(n ?? R), [c, l] = j([]), [u, d] = j([]), [f, p] = j(null), [m, h] = j(t ? "provided" : "fixture"), [g, _] = j(n ? "provided" : "fixture"), [v, y] = j(!1), [b, x] = j(null), S = A(0);
	D(() => {
		t && (a(t), h("provided"));
	}, [t]), D(() => {
		n && (s(n), _("provided"));
	}, [n]);
	let C = T(async () => {
		if (!r || t && n) return;
		let e = ++S.current, i = () => S.current === e;
		y(!0), x(null);
		let o = async (e) => {
			let t = await fetch(`${r}${e}`);
			if (!t.ok) throw Error(`HTTP ${t.status}`);
			return await t.json();
		}, c = [];
		if (!t) try {
			let e = await o("/agents");
			i() && (a(e), h("remote"));
		} catch (e) {
			c.push(e instanceof Error ? e.message : "Failed to fetch agents");
		}
		if (!n) try {
			let e = await o("/agents/metrics");
			i() && (s(e), _("remote"));
		} catch (e) {
			c.push(e instanceof Error ? e.message : "Failed to fetch metrics");
		}
		i() && (c.length > 0 && x(c.join("; ")), y(!1));
	}, [
		r,
		t,
		n
	]);
	D(() => (C(), () => {
		S.current += 1;
	}), [C]);
	let w = T(() => {
		if (r) {
			C();
			return;
		}
		a(t ?? L), s(n ?? R), h(t ? "provided" : "fixture"), _(n ? "provided" : "fixture");
	}, [
		r,
		C,
		t,
		n
	]), E = T((e) => {
		p(e);
	}, []), O = T((e) => i.find((t) => t.id === e), [i]), ee = T((e) => o.find((t) => t.agentId === e), [o]), M = k(() => ({
		agents: i,
		metrics: o,
		sessions: c,
		a2aSessions: u,
		selectedAgentId: f,
		selectAgent: E,
		refreshAgents: w,
		getAgent: O,
		getMetrics: ee,
		agentsSource: m,
		metricsSource: g,
		isLoading: v,
		error: b
	}), [
		i,
		o,
		c,
		u,
		f,
		E,
		w,
		O,
		ee,
		m,
		g,
		v,
		b
	]);
	return /* @__PURE__ */ N(re.Provider, {
		value: M,
		children: e
	});
}
function U() {
	let e = E(re);
	if (!e) throw Error("useAgentsContext must be used within AgentsProvider");
	return e;
}
//#endregion
//#region src/components/agents/AgentsLayout.tsx
function ie({ children: e, agents: t, metrics: n, baseUrl: r }) {
	return /* @__PURE__ */ N(H, {
		agents: t,
		metrics: n,
		baseUrl: r,
		children: /* @__PURE__ */ N("div", {
			className: "flex flex-col h-full",
			children: e
		})
	});
}
//#endregion
//#region src/components/agents/components/AgentCard.tsx
var W = {
	healthy: "bg-success-bg text-success-fg",
	degraded: "bg-warning-bg text-warning-fg",
	offline: "bg-danger-bg text-danger-fg",
	deploying: "bg-info-bg text-info-fg"
}, ae = {
	healthy: "bg-success",
	degraded: "bg-warning",
	offline: "bg-danger",
	deploying: "bg-info"
};
function oe({ agent: t, metrics: n, selected: r, onClick: i }) {
	return /* @__PURE__ */ P(i ? "button" : "div", {
		type: i ? "button" : void 0,
		className: e("flex flex-col w-full text-left font-[inherit] border rounded-lg transition-all overflow-hidden", i && "cursor-pointer hover:shadow-sm", r ? "border-info bg-info-bg/50 shadow-sm" : e("border-border bg-surface", i && "hover:border-border-emphasis")),
		onClick: i,
		children: [/* @__PURE__ */ N("div", {
			className: e("flex items-center justify-end px-3 py-1.5", t.status === "healthy" && "bg-success-bg", t.status === "degraded" && "bg-warning-bg", t.status === "offline" && "bg-danger-bg", t.status === "deploying" && "bg-info-bg"),
			children: /* @__PURE__ */ P("span", {
				className: e("inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full", W[t.status]),
				children: [/* @__PURE__ */ N("span", { className: e("w-1.5 h-1.5 rounded-full", ae[t.status]) }), t.status]
			})
		}), /* @__PURE__ */ P("div", {
			className: "p-4 pt-3",
			children: [
				/* @__PURE__ */ P("div", {
					className: "flex items-center gap-2 mb-1",
					children: [/* @__PURE__ */ N("span", {
						className: "text-lg shrink-0",
						children: "🤖"
					}), /* @__PURE__ */ P("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ N("div", {
							className: "font-medium text-sm text-text-primary truncate",
							children: t.name
						}), /* @__PURE__ */ N("div", {
							className: "text-xs text-neutral font-mono truncate",
							children: t.id
						})]
					})]
				}),
				t.description && /* @__PURE__ */ N("p", {
					className: "text-xs text-text-secondary mb-3 line-clamp-2",
					children: t.description
				}),
				/* @__PURE__ */ P("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-neutral",
					children: [
						/* @__PURE__ */ N("span", {
							className: "font-mono uppercase text-[10px] px-1.5 py-0.5 bg-surface-hover rounded shrink-0",
							children: t.protocol
						}),
						/* @__PURE__ */ N("span", {
							className: "truncate",
							children: t.model
						}),
						n && /* @__PURE__ */ P(M, { children: [
							/* @__PURE__ */ N("span", {
								className: "text-text-disabled",
								children: "|"
							}),
							/* @__PURE__ */ P("span", {
								className: "shrink-0",
								children: [n.invocationsLast24h, " inv/24h"]
							}),
							/* @__PURE__ */ P("span", {
								className: "shrink-0",
								children: [n.avgLatencyMs, "ms avg"]
							})
						] }),
						!n && t.avgLatencyMs != null && /* @__PURE__ */ P(M, { children: [
							/* @__PURE__ */ N("span", {
								className: "text-text-disabled",
								children: "|"
							}),
							/* @__PURE__ */ P("span", {
								className: "shrink-0",
								children: [t.invocationsLast24h ?? 0, " inv/24h"]
							}),
							/* @__PURE__ */ P("span", {
								className: "shrink-0",
								children: [t.avgLatencyMs, "ms avg"]
							})
						] })
					]
				}),
				t.tools.length > 0 && /* @__PURE__ */ P("div", {
					className: "flex flex-wrap gap-1 mt-2",
					children: [t.tools.slice(0, 4).map((e) => /* @__PURE__ */ N("span", {
						className: "text-[10px] px-1.5 py-0.5 bg-surface-hover text-text-secondary rounded font-mono",
						children: e
					}, e)), t.tools.length > 4 && /* @__PURE__ */ P("span", {
						className: "text-[10px] px-1.5 py-0.5 text-text-tertiary",
						children: ["+", t.tools.length - 4]
					})]
				})
			]
		})]
	});
}
//#endregion
//#region src/components/agents/components/GuardrailBadge.tsx
function se({ guardrails: t, className: n, compact: r }) {
	return t.length === 0 ? /* @__PURE__ */ N("span", {
		className: e("text-[10px] text-text-tertiary italic", n),
		children: "No guardrails"
	}) : r ? /* @__PURE__ */ P("span", {
		className: e("inline-flex items-center gap-1 text-[10px]", n),
		children: [/* @__PURE__ */ N("span", {
			className: "text-warning-fg",
			children: "🛡️"
		}), /* @__PURE__ */ N("span", {
			className: "text-text-secondary",
			children: t.length
		})]
	}) : /* @__PURE__ */ N("div", {
		className: e("flex flex-wrap gap-1", n),
		children: t.map((e) => /* @__PURE__ */ P("span", {
			className: "inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 bg-warning-bg border border-warning-border text-warning-fg rounded font-mono",
			children: ["🛡️ ", e]
		}, e))
	});
}
//#endregion
//#region src/components/agents/AgentsDashboardPage.tsx
function ce({ onAgentClick: t, className: n }) {
	let { agents: r, metrics: i, agentsSource: a, metricsSource: o, error: s } = U(), c = a === "fixture" || o === "fixture", l = r.filter((e) => e.status === "healthy").length, u = r.filter((e) => e.status === "degraded").length, d = r.filter((e) => e.status === "offline").length, p = r.reduce((e, t) => e + (t.invocationsLast24h ?? 0), 0), m = r.filter((e) => e.avgLatencyMs).length > 0 ? Math.round(r.reduce((e, t) => e + (t.avgLatencyMs ?? 0), 0) / r.filter((e) => e.avgLatencyMs).length) : 0, h = [...new Set(r.flatMap((e) => e.guardrails))];
	return /* @__PURE__ */ P("div", {
		className: e("space-y-6", n),
		children: [
			c && /* @__PURE__ */ N(f, {
				variant: "warning",
				title: "Sample data",
				"data-testid": "agents-fixture-banner",
				children: s ? `The agent registry could not be reached (${s}). The figures below are built-in sample data, not your fleet.` : "No agent registry is configured, so the figures below are built-in sample data, not your fleet."
			}),
			/* @__PURE__ */ P("div", {
				className: "grid grid-cols-2 md:grid-cols-5 gap-3",
				children: [
					/* @__PURE__ */ N(G, {
						label: "Total Agents",
						value: r.length
					}),
					/* @__PURE__ */ N(G, {
						label: "Healthy",
						value: l,
						color: "emerald"
					}),
					/* @__PURE__ */ N(G, {
						label: "Degraded",
						value: u,
						color: "amber"
					}),
					/* @__PURE__ */ N(G, {
						label: "Offline",
						value: d,
						color: "red"
					}),
					/* @__PURE__ */ N(G, {
						label: "Invocations (24h)",
						value: p
					})
				]
			}),
			/* @__PURE__ */ P("div", {
				className: "flex items-center justify-between px-1",
				children: [/* @__PURE__ */ P("div", {
					className: "text-xs text-neutral",
					children: [
						"Avg latency: ",
						/* @__PURE__ */ P("span", {
							className: "font-medium text-text-primary",
							children: [m, "ms"]
						}),
						" · ",
						"Metrics tracked: ",
						/* @__PURE__ */ P("span", {
							className: "font-medium text-text-primary",
							children: [i.length, " agents"]
						})
					]
				}), /* @__PURE__ */ N(se, { guardrails: h })]
			}),
			/* @__PURE__ */ N("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
				children: r.map((e) => /* @__PURE__ */ N(oe, {
					agent: e,
					metrics: i.find((t) => t.agentId === e.id),
					onClick: () => t?.(e.id)
				}, e.id))
			})
		]
	});
}
function G({ label: t, value: n, color: r }) {
	return /* @__PURE__ */ P("div", {
		className: "border border-border rounded-lg p-3 bg-surface",
		children: [/* @__PURE__ */ N("div", {
			className: "text-[10px] uppercase text-text-tertiary mb-1",
			children: t
		}), /* @__PURE__ */ N("div", {
			className: e("text-xl font-semibold", r === "emerald" ? "text-success-fg" : r === "amber" ? "text-warning-fg" : r === "red" ? "text-danger-fg" : "text-text-primary"),
			children: n
		})]
	});
}
//#endregion
//#region src/components/agents/AgentDetailPage.tsx
function le({ agentId: t, trace: n, onBack: r, className: i }) {
	let { getAgent: a, getMetrics: o } = U(), s = a(t), c = o(t);
	return s ? /* @__PURE__ */ P("div", {
		className: e("space-y-6", i),
		children: [
			/* @__PURE__ */ P("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ P("div", { children: [
					r && /* @__PURE__ */ N("button", {
						"data-ui-part": "",
						className: "text-xs text-info-fg hover:underline mb-2 block",
						onClick: r,
						children: "← Back"
					}),
					/* @__PURE__ */ P("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ N("span", {
							className: "text-2xl",
							children: "🤖"
						}), /* @__PURE__ */ P("div", { children: [/* @__PURE__ */ N("h2", {
							className: "text-lg font-semibold text-text-primary",
							children: s.name
						}), /* @__PURE__ */ N("div", {
							className: "text-xs text-neutral font-mono",
							children: s.id
						})] })]
					}),
					s.description && /* @__PURE__ */ N("p", {
						className: "text-sm text-text-secondary mt-2",
						children: s.description
					})
				] }), /* @__PURE__ */ N(de, { status: s.status })]
			}),
			/* @__PURE__ */ P("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					/* @__PURE__ */ P(K, {
						title: "Configuration",
						children: [
							/* @__PURE__ */ N(q, {
								label: "Protocol",
								value: s.protocol ? s.protocol.toUpperCase() : "—"
							}),
							/* @__PURE__ */ N(q, {
								label: "Model",
								value: s.model
							}),
							/* @__PURE__ */ N(q, {
								label: "Endpoint",
								value: s.endpoint,
								mono: !0
							})
						]
					}),
					/* @__PURE__ */ N(K, {
						title: "Tools",
						children: /* @__PURE__ */ N("div", {
							className: "flex flex-wrap gap-1",
							children: (Array.isArray(s.tools) ? s.tools : []).map((e) => /* @__PURE__ */ N("span", {
								className: "text-[11px] px-2 py-0.5 bg-surface-hover rounded font-mono text-text-primary",
								children: e
							}, e))
						})
					}),
					/* @__PURE__ */ N(K, {
						title: "Guardrails",
						children: /* @__PURE__ */ N(se, { guardrails: s.guardrails })
					}),
					c && /* @__PURE__ */ P(K, {
						title: "Metrics (24h)",
						children: [
							/* @__PURE__ */ N(q, {
								label: "Invocations",
								value: String(c.invocationsLast24h)
							}),
							/* @__PURE__ */ N(q, {
								label: "Errors",
								value: String(c.errorsLast24h)
							}),
							/* @__PURE__ */ N(q, {
								label: "Avg Latency",
								value: `${c.avgLatencyMs}ms`
							}),
							/* @__PURE__ */ N(q, {
								label: "P99 Latency",
								value: `${c.p99LatencyMs}ms`
							}),
							/* @__PURE__ */ N(q, {
								label: "Tokens In",
								value: ue(c.tokensInLast24h)
							}),
							/* @__PURE__ */ N(q, {
								label: "Tokens Out",
								value: ue(c.tokensOutLast24h)
							}),
							/* @__PURE__ */ N(q, {
								label: "Guardrail Blocks",
								value: String(c.guardrailBlocksLast24h)
							})
						]
					})
				]
			}),
			n && /* @__PURE__ */ P("div", { children: [/* @__PURE__ */ N("h3", {
				className: "text-sm font-medium text-text-primary mb-2",
				children: "Recent Trace"
			}), /* @__PURE__ */ N(S, { trace: n })] })
		]
	}) : /* @__PURE__ */ P("div", {
		className: e("text-center py-12", i),
		children: [/* @__PURE__ */ P("div", {
			className: "text-text-tertiary text-sm",
			children: ["Agent not found: ", t]
		}), r && /* @__PURE__ */ N("button", {
			"data-ui-part": "",
			className: "mt-2 text-xs text-info-fg hover:underline",
			onClick: r,
			children: "Back to dashboard"
		})]
	});
}
function ue(e) {
	return typeof e == "number" && Number.isFinite(e) ? e.toLocaleString() : "—";
}
function de({ status: t }) {
	return /* @__PURE__ */ N("span", {
		className: e("text-xs font-medium px-2.5 py-1 rounded-full", {
			healthy: "bg-success-bg text-success-fg",
			degraded: "bg-warning-bg text-warning-fg",
			offline: "bg-danger-bg text-danger-fg",
			deploying: "bg-info-bg text-info-fg"
		}[t] ?? "bg-surface-hover text-text-primary"),
		children: t
	});
}
function K({ title: e, children: t }) {
	return /* @__PURE__ */ P("div", {
		className: "border border-border rounded-lg p-4 bg-surface",
		children: [/* @__PURE__ */ N("h4", {
			className: "text-xs font-medium text-neutral uppercase mb-3",
			children: e
		}), t]
	});
}
function q({ label: t, value: n, mono: r }) {
	return /* @__PURE__ */ P("div", {
		className: "flex items-baseline justify-between py-1 text-[12px]",
		children: [/* @__PURE__ */ N("span", {
			className: "text-neutral",
			children: t
		}), /* @__PURE__ */ N("span", {
			className: e("text-text-primary", r && "font-mono text-[11px] break-all text-right max-w-[60%]"),
			children: n
		})]
	});
}
//#endregion
//#region src/components/agents/components/AgentFlowCanvas.tsx
function fe(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.id, 0), r.set(t.id, 0);
	for (let e of t) n.set(e.from, (n.get(e.from) ?? 0) + 1), r.set(e.to, (r.get(e.to) ?? 0) + 1);
	let i = [
		e.filter((e) => (r.get(e.id) ?? 0) === 0),
		e.filter((e) => (r.get(e.id) ?? 0) > 0 && (n.get(e.id) ?? 0) > 0),
		e.filter((e) => (n.get(e.id) ?? 0) === 0 && (r.get(e.id) ?? 0) > 0)
	].filter((e) => e.length > 0), a = [];
	for (let e = 0; e < i.length; e++) {
		let t = i[e], n = -((t.length - 1) * 120) / 2;
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			a.push({
				id: i.id,
				position: {
					x: e * 300,
					y: n + r * 120
				},
				data: { label: i.name },
				type: "default",
				style: {
					background: i.status === "offline" ? "var(--color-danger-bg)" : i.status === "degraded" ? "var(--color-warning-bg)" : "var(--color-success-bg)",
					border: `2px solid ${i.status === "offline" ? "var(--color-danger-border)" : i.status === "degraded" ? "var(--color-warning-border)" : "var(--color-success-border)"}`,
					borderRadius: 8,
					padding: "8px 16px",
					fontSize: 13,
					fontWeight: 500,
					width: 180
				}
			});
		}
	}
	return a;
}
function pe(e, t) {
	let n = new Set(t.map((e) => e.id));
	return e.filter((e) => n.has(e.from) && n.has(e.to)).map((e, n) => {
		let r = t.find((t) => t.id === e.from)?.protocol === "a2a";
		return {
			id: `edge-${n}`,
			source: e.from,
			target: e.to,
			animated: r,
			style: {
				stroke: r ? "var(--color-info)" : "var(--color-text-tertiary)",
				strokeWidth: r ? 2 : 1.5
			},
			label: r ? "A2A" : void 0,
			labelStyle: {
				fontSize: 10,
				fill: "var(--color-neutral)",
				fontWeight: 500
			},
			markerEnd: {
				type: te.ArrowClosed,
				width: 16,
				height: 16,
				color: r ? "var(--color-info)" : "var(--color-text-tertiary)"
			}
		};
	});
}
var me = [];
function he({ agents: t, edges: n = me, onAgentClick: r, className: i }) {
	let a = k(() => fe(t, n), [t, n]), o = k(() => pe(n, t), [n, t]);
	return /* @__PURE__ */ N("div", {
		className: e("w-full h-[500px]", i),
		children: /* @__PURE__ */ P(ne, {
			nodes: a,
			edges: o,
			onNodeClick: (e, t) => {
				r?.(t.id);
			},
			fitView: !0,
			fitViewOptions: { padding: .3 },
			proOptions: { hideAttribution: !0 },
			children: [/* @__PURE__ */ N(F, {
				gap: 20,
				size: 1,
				color: "var(--color-border)"
			}), /* @__PURE__ */ N(I, { showInteractive: !1 })]
		})
	});
}
//#endregion
//#region src/components/agents/AgentFlowPage.tsx
var ge = [
	{
		from: "orgiq-supervisor",
		to: "orgiq-search"
	},
	{
		from: "orgiq-supervisor",
		to: "orgiq-advisor"
	},
	{
		from: "orgiq-advisor",
		to: "orgiq-search"
	},
	{
		from: "orgiq-advisor",
		to: "orgiq-scoring"
	},
	{
		from: "orgiq-ingestion",
		to: "orgiq-graph-builder"
	},
	{
		from: "orgiq-graph-builder",
		to: "orgiq-scoring"
	}
];
function _e({ edges: t = ge, onAgentClick: n, className: r }) {
	let { agents: i } = U(), a = i.filter((e) => e.protocol === "a2a"), o = i.filter((e) => e.protocol === "direct");
	return /* @__PURE__ */ P("div", {
		className: e("space-y-4", r),
		children: [/* @__PURE__ */ P("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ P("div", { children: [/* @__PURE__ */ N("h2", {
				className: "text-lg font-semibold text-text-primary",
				children: "Agent Flow (A2A)"
			}), /* @__PURE__ */ P("p", {
				className: "text-xs text-neutral",
				children: [
					a.length,
					" A2A agents · ",
					o.length,
					" direct agents ·",
					" ",
					t.length,
					" connections"
				]
			})] }), /* @__PURE__ */ P("div", {
				className: "flex items-center gap-3 text-[10px] text-neutral",
				children: [/* @__PURE__ */ P("span", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ N("span", { className: "w-3 h-0.5 bg-info inline-block" }), " A2A (animated)"]
				}), /* @__PURE__ */ P("span", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ N("span", { className: "w-3 h-0.5 bg-surface-emphasis inline-block" }), " Direct"]
				})]
			})]
		}), /* @__PURE__ */ N("div", {
			className: "border border-border rounded-lg overflow-hidden",
			children: /* @__PURE__ */ N(he, {
				agents: i,
				edges: t,
				onAgentClick: n
			})
		})]
	});
}
//#endregion
//#region src/components/agents/jsonPatch.ts
function ve(e, t) {
	let n = e;
	for (let e of t) {
		if (typeof n != "object" || !n) return;
		n = n[e];
	}
	return n;
}
function J(e, t, n) {
	if (t.length === 0) return n;
	let r = Array.isArray(e) ? [...e] : { ...e }, i = t[0];
	return r[i] = t.length === 1 ? n : J(r[i], t.slice(1), n), r;
}
function ye(e, t) {
	if (t.length === 0) return;
	let n = Array.isArray(e) ? [...e] : { ...e };
	return t.length === 1 ? delete n[t[0]] : n[t[0]] = ye(n[t[0]], t.slice(1)), n;
}
function be(e) {
	return !e || e === "/" ? [] : e.replace(/^\//, "").split("/").map((e) => e.replace(/~1/g, "/").replace(/~0/g, "~"));
}
function xe(e, t) {
	let n = e;
	for (let e of t) try {
		let t = be(e.path);
		switch (e.op) {
			case "add":
			case "replace":
				n = J(n, t, e.value);
				break;
			case "remove":
				n = ye(n, t);
				break;
			case "copy": {
				let r = be(e.from ?? "");
				n = J(n, t, ve(n, r));
				break;
			}
			case "move": {
				let r = be(e.from ?? ""), i = ve(n, r);
				n = ye(n, r), n = J(n, t, i);
				break;
			}
			case "test": {
				let r = ve(n, t);
				JSON.stringify(r) !== JSON.stringify(e.value) && console.warn("[useAgUiStream] JSON Patch test op failed at", e.path);
				break;
			}
			default: console.warn("[useAgUiStream] Unsupported JSON Patch op:", e.op);
		}
	} catch (t) {
		console.warn("[useAgUiStream] JSON Patch op error:", e, t);
	}
	return n;
}
//#endregion
//#region src/components/agents/agUiConversation.ts
var Se = {
	messages: [],
	openMessageId: null,
	state: void 0,
	threadId: null,
	runId: null,
	isStreaming: !1,
	error: null
};
function Ce() {
	return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function we({ messages: e, openMessageId: t }) {
	return e.find((e) => e.id === t)?.content ?? "";
}
function Te({ messages: e }) {
	return e.flatMap((e) => e.toolCalls.filter((e) => e.status === "streaming"));
}
var Y = (e, t, n) => t === null ? e : {
	...e,
	messages: e.messages.map((e) => e.id === t ? n(e) : e)
}, X = (e, t, n) => ({
	...e,
	messages: e.messages.map((e) => e.toolCalls.some((e) => e.id === t) ? {
		...e,
		toolCalls: e.toolCalls.map((e) => e.id === t ? n(e) : e)
	} : e)
});
function Z({ messages: e, openMessageId: t }, n) {
	let r = e.find((e) => e.id === n);
	return r ? r.isStreaming ? r.id : null : t;
}
var Ee = (e, t, n) => Y(e, t, (e) => ({
	...e,
	content: e.content + n
})), De = (e, t) => ({
	...Y(e, t, (e) => ({
		...e,
		isStreaming: !1
	})),
	openMessageId: e.openMessageId === t ? null : e.openMessageId
});
function Q(e, t = Date.now()) {
	return {
		...e,
		openMessageId: null,
		isStreaming: !1,
		messages: e.messages.map((e) => {
			let n = e.toolCalls.some((e) => e.status === "streaming");
			return !e.isStreaming && !n ? e : {
				...e,
				isStreaming: !1,
				toolCalls: e.toolCalls.map((e) => e.status === "streaming" ? {
					...e,
					status: "error",
					endedAt: e.endedAt ?? t
				} : e)
			};
		})
	};
}
function Oe(e, t) {
	return {
		...e,
		messages: t,
		openMessageId: t.filter((e) => e.isStreaming).at(-1)?.id ?? null
	};
}
function ke(e, t, n, { name: r, context: i } = {}) {
	let a = e.messages.find((e) => e.id === t);
	return a && (a.isStreaming || a.content !== "") ? e : {
		...e,
		openMessageId: t,
		messages: a ? e.messages.map((e) => e === a ? {
			...e,
			isStreaming: !0
		} : e) : [...e.messages, {
			id: t,
			role: n,
			...r ? { name: r } : {},
			...i?.length ? { context: i } : {},
			content: "",
			isStreaming: !0,
			toolCalls: []
		}]
	};
}
function Ae(e, t) {
	let { messages: n, openMessageId: r } = e;
	if (n.some((e) => e.toolCalls.some((e) => e.id === t.id))) return e;
	let i = n.at(-1), a = n.find((e) => e.id === t.parentMessageId) ?? n.find((e) => e.id === r) ?? (t.parentMessageId === void 0 && i?.role === "assistant" ? i : void 0);
	return a ? Y(e, a.id, (e) => ({
		...e,
		toolCalls: [...e.toolCalls, t]
	})) : {
		...e,
		messages: [...n, {
			id: t.parentMessageId ?? `tools-${t.id}`,
			role: "assistant",
			content: "",
			isStreaming: !1,
			toolCalls: [t]
		}]
	};
}
function je(e) {
	let t = e;
	if (typeof t == "string" && t.trimStart().startsWith("{")) try {
		t = JSON.parse(t);
	} catch {
		return null;
	}
	if (typeof t != "object" || !t) return null;
	let { refused: n, error: r } = t;
	return typeof n == "string" ? {
		status: "error",
		refusal: n
	} : typeof r == "string" ? {
		status: "error",
		failure: r
	} : null;
}
function Me(e, t) {
	let n = t.timestamp ?? Date.now();
	switch (t.type) {
		case "RUN_STARTED": return {
			...e,
			threadId: t.threadId,
			runId: t.runId,
			isStreaming: !0,
			error: null
		};
		case "RUN_FINISHED": return Q(e, n);
		case "RUN_ERROR": return {
			...Q(e, n),
			error: t.message
		};
		case "TEXT_MESSAGE_START": return ke(e, t.messageId ?? Ce(), t.role, t);
		case "TEXT_MESSAGE_CONTENT": return Ee(e, Z(e, t.messageId), t.delta);
		case "TEXT_MESSAGE_END": return De(e, Z(e, t.messageId));
		case "TEXT_MESSAGE_CHUNK": {
			let n = t.messageId ?? e.openMessageId ?? Ce(), r = n === e.openMessageId ? e : ke(De(e, e.openMessageId), n, t.role ?? "assistant");
			return t.delta ? Ee(r, Z(r, n), t.delta) : r;
		}
		case "TOOL_CALL_START": return Ae(e, {
			id: t.toolCallId,
			name: t.toolCallName,
			args: "",
			status: "streaming",
			startedAt: n,
			parentMessageId: t.parentMessageId
		});
		case "TOOL_CALL_ARGS": return X(e, t.toolCallId, (e) => e.status === "streaming" ? {
			...e,
			args: e.args + t.delta
		} : e);
		case "TOOL_CALL_END": return X(e, t.toolCallId, (e) => e.status === "streaming" ? {
			...e,
			status: "completed",
			endedAt: n
		} : e);
		case "TOOL_CALL_RESULT": return X(e, t.toolCallId, (e) => ({
			...e,
			...e.status === "streaming" ? {
				status: "completed",
				endedAt: n
			} : null,
			result: t.content,
			...je(t.content)
		}));
		case "TOOL_CALL_CHUNK": {
			let { toolCallId: r, toolCallName: i, delta: a = "" } = t;
			return r ? X(i ? Ae(e, {
				id: r,
				name: i,
				args: "",
				status: "streaming",
				startedAt: n,
				parentMessageId: t.parentMessageId
			}) : e, r, (e) => ({
				...e,
				args: e.args + a
			})) : e;
		}
		case "STATE_SNAPSHOT": return {
			...e,
			state: t.snapshot
		};
		case "STATE_DELTA": return {
			...e,
			state: xe(e.state, t.delta)
		};
		case "MESSAGES_SNAPSHOT": return Oe(e, t.messages);
		case "REASONING_MESSAGE_START": return Y(e, Z(e, t.messageId), (e) => ({
			...e,
			reasoning: ""
		}));
		case "REASONING_MESSAGE_CONTENT": return Y(e, Z(e, t.messageId), (e) => ({
			...e,
			reasoning: (e.reasoning ?? "") + t.delta
		}));
		case "STEP_STARTED":
		case "STEP_FINISHED":
		case "ACTIVITY_SNAPSHOT":
		case "ACTIVITY_DELTA":
		case "REASONING_MESSAGE_END":
		case "REASONING_START":
		case "REASONING_END":
		case "REASONING_MESSAGE_CHUNK":
		case "REASONING_ENCRYPTED_VALUE":
		case "RAW":
		case "CUSTOM":
		case "META_EVENT": return e;
		default: return console.warn("[applyAgUiEvent] Unhandled event type:", t.type), e;
	}
}
//#endregion
//#region src/components/agents/hooks/useAgUiStream.ts
function Ne({ url: e, threadId: t, headers: n, extraBody: r, onEvent: i }) {
	let [a, o] = j(() => ({
		...Se,
		threadId: t ?? null
	})), s = A(a), c = T((e) => {
		s.current = e(s.current), o(s.current);
	}, []), l = A(null), u = A(!1), d = T((e) => {
		i?.(e), (e.type === "RUN_FINISHED" || e.type === "RUN_ERROR") && (u.current = !0), c((t) => Me(t, e));
	}, [i, c]), f = T((e) => {
		let t = [], n = e.split("\n"), r = "";
		for (let e of n) {
			if (e === "" || e.startsWith(":")) {
				if (e === "" && r) {
					try {
						t.push(JSON.parse(r));
					} catch {}
					r = "";
				}
				continue;
			}
			e.startsWith("data: ") && (r += e.slice(6));
		}
		return t;
	}, []), p = T(() => {
		l.current?.abort(), l.current = null, c((e) => Q(e));
	}, [c]), m = T(async (t, i) => {
		l.current?.abort();
		let a = Q(s.current), o = a.threadId, p = new AbortController();
		l.current = p, u.current = !1;
		let m = {
			id: Ce(),
			role: "user",
			content: t,
			isStreaming: !1,
			toolCalls: []
		};
		c(() => ({
			...a,
			error: null,
			isStreaming: !0,
			messages: [...a.messages, m]
		}));
		try {
			let a = await fetch(e, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "text/event-stream",
					...n
				},
				body: JSON.stringify({
					message: t,
					threadId: o ?? void 0,
					...r,
					...i?.extraBody
				}),
				signal: p.signal
			});
			if (!a.ok) throw Error(`HTTP ${a.status}: ${a.statusText}`);
			let m = a.body?.getReader();
			if (!m) throw Error("No response body");
			let h = new TextDecoder(), g = "";
			for (;;) {
				let { done: e, value: t } = await m.read();
				if (e) break;
				g += h.decode(t, { stream: !0 });
				let n = g.lastIndexOf("\n\n");
				if (n !== -1) {
					let e = g.slice(0, n + 2);
					g = g.slice(n + 2);
					for (let t of f(e)) d(t);
				}
			}
			if (g.trim()) for (let e of f(g + "\n\n")) d(e);
			if (l.current === p) {
				let e = !u.current && s.current.openMessageId !== null;
				c((t) => ({
					...Q(t),
					error: e ? "Stream ended before the response was complete" : t.error
				}));
			}
		} catch (e) {
			if (e instanceof Error && e.name === "AbortError") return;
			let t = e instanceof Error ? e.message : "Stream failed";
			c((e) => ({
				...Q(e),
				error: t
			}));
		}
	}, [
		e,
		n,
		r,
		f,
		d,
		c
	]), h = T((e, t) => {
		p(), u.current = !1, c((n) => Oe({
			...n,
			threadId: e,
			runId: null,
			error: null
		}, t));
	}, [p, c]), g = T(() => {
		l.current?.abort(), l.current = null, u.current = !1, c(() => Se);
	}, [c]);
	return D(() => () => l.current?.abort(), []), {
		messages: a.messages,
		streamingText: we(a),
		activeToolCalls: k(() => Te(a), [a]),
		state: a.state,
		threadId: a.threadId,
		runId: a.runId,
		isStreaming: a.isStreaming,
		error: a.error,
		sendMessage: m,
		cancelStream: p,
		reset: g,
		loadHistory: h
	};
}
//#endregion
//#region src/components/agents/components/ToolCallRenderer.tsx
var Pe = {
	streaming: {
		icon: "⏳",
		box: "border-info-border bg-info-bg/50",
		mark: "animate-pulse",
		word: "Running"
	},
	completed: {
		icon: "✓",
		box: "border-border bg-surface-panel",
		mark: "text-success-fg",
		word: "Done"
	},
	error: {
		icon: "✗",
		box: "border-danger-border bg-danger-bg/50",
		mark: "text-danger-fg",
		word: "Failed"
	},
	refused: {
		icon: "⊘",
		box: "border-warning-border bg-warning-bg/50",
		mark: "text-warning-fg",
		word: "Not allowed"
	}
};
function Fe({ toolCall: t, summary: n, className: r }) {
	let [i, a] = j(!1), o = O(), s = t.endedAt == null ? null : t.endedAt - t.startedAt, c = Pe[t.refusal === void 0 ? t.status : "refused"], l = t.refusal ?? t.failure;
	return /* @__PURE__ */ P("div", {
		className: e("border rounded text-xs overflow-hidden", c.box, r),
		children: [
			/* @__PURE__ */ P("button", {
				"data-ui-part": "",
				type: "button",
				"aria-expanded": i,
				"aria-controls": i ? o : void 0,
				className: "flex items-center gap-2 w-full px-2 py-1.5 text-left hover:bg-surface-hover/50 transition-colors",
				onClick: () => a(!i),
				children: [
					/* @__PURE__ */ N("span", {
						role: "img",
						"aria-label": c.word,
						title: c.word,
						className: e("w-3 shrink-0 text-center", c.mark),
						children: c.icon
					}),
					/* @__PURE__ */ N("span", {
						className: e("min-w-0 truncate text-text-primary font-medium", n === void 0 && "font-mono"),
						children: n ?? t.name
					}),
					s != null && /* @__PURE__ */ N("span", {
						className: "text-text-tertiary ml-auto shrink-0 tabular-nums",
						children: s < 1e3 ? `${s}ms` : b(s)
					}),
					/* @__PURE__ */ N("span", {
						"aria-hidden": "true",
						className: e("text-text-tertiary shrink-0", s == null && "ml-auto"),
						children: i ? "▾" : "▸"
					})
				]
			}),
			l !== void 0 && /* @__PURE__ */ N("p", {
				className: "m-0 pb-1.5 pl-7 pr-2 text-text-secondary",
				children: l
			}),
			i && /* @__PURE__ */ P("div", {
				id: o,
				className: "px-2 pb-2 space-y-1 border-t border-border-subtle font-mono",
				children: [
					n !== void 0 && /* @__PURE__ */ N("div", {
						className: "mt-1 text-text-secondary",
						children: t.name
					}),
					t.args && /* @__PURE__ */ N(Ie, {
						label: "args",
						children: Le(t.args)
					}),
					t.result != null && /* @__PURE__ */ N(Ie, {
						label: "result",
						children: Re(t.result)
					})
				]
			})
		]
	});
}
function Ie({ label: e, children: t }) {
	return /* @__PURE__ */ P("div", { children: [/* @__PURE__ */ N("div", {
		className: "text-[10px] text-text-tertiary uppercase mt-1",
		children: e
	}), /* @__PURE__ */ N("pre", {
		className: "text-[11px] text-text-secondary whitespace-pre-wrap break-all max-h-[100px] overflow-y-auto",
		children: t
	})] });
}
function Le(e) {
	try {
		return JSON.stringify(JSON.parse(e), null, 2);
	} catch {
		return e;
	}
}
function Re(e) {
	if (typeof e == "string") return Le(e);
	try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
}
//#endregion
//#region src/components/agents/components/AgUiReasoningBlock.tsx
function ze({ reasoning: t, isStreaming: n = !1, defaultOpen: r = !1, className: i }) {
	let [a, o] = j(r);
	if (!t || !t.trim()) return null;
	let s = t.split(/\s+/).filter(Boolean).length;
	return /* @__PURE__ */ P("div", {
		className: e("border border-dashed border-border-emphasis py-2 px-2.5 rounded max-w-full mb-1.5", i),
		children: [/* @__PURE__ */ P("button", {
			"data-ui-part": "",
			type: "button",
			onClick: () => o((e) => !e),
			className: "flex items-center w-full bg-transparent border-none p-0 cursor-pointer gap-1.5 text-left",
			children: [
				/* @__PURE__ */ N("span", {
					className: "text-[10px] text-text-secondary select-none leading-none w-3 inline-block shrink-0",
					children: a ? "▾" : "▸"
				}),
				/* @__PURE__ */ N("span", {
					className: "text-[12px] font-medium text-text-primary flex-1 select-none",
					children: n ? "Thinking…" : "Reasoning"
				}),
				/* @__PURE__ */ P("span", {
					className: "text-[11px] text-text-tertiary bg-surface border border-border rounded-[10px] py-px px-[7px] select-none shrink-0",
					children: [s, " tok"]
				})
			]
		}), a && /* @__PURE__ */ N("div", {
			className: "max-h-[240px] overflow-y-auto pt-2",
			children: /* @__PURE__ */ P("pre", {
				className: "m-0 font-[inherit] text-[12px] text-text-secondary whitespace-pre-wrap break-words leading-[1.6]",
				children: [t, n && /* @__PURE__ */ N("span", { className: "inline-block w-1.5 h-1.5 rounded-full bg-text-secondary ml-1 align-middle [animation:agui-reasoning-pulse_1.4s_ease-in-out_infinite]" })]
			})
		})]
	});
}
//#endregion
//#region src/components/agents/components/StreamingChatPanel.tsx
var Be = 28, Ve = "mt-1 py-2 px-3 text-sm text-text-primary leading-normal break-words", He = ({ text: t, more: n }) => /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N(p, {
	scale: "sm",
	className: e("[&>*:last-child]:mb-0", n && "inline [&>p:last-child]:inline"),
	markdown: t
}), n && /* @__PURE__ */ N("span", {
	className: "inline-block animate-pulse ml-0.5 text-info-fg",
	children: "▊"
})] }), Ue = 48;
function We({ messages: t, isStreaming: n, streamingText: r = "", activeToolCalls: i = [], error: o, onSend: s, onCancel: c, placeholder: l = "Send a message to the agent...", title: u = "Agent Chat", agentName: d = "Agent", personName: f = "You", fill: p = !1, aboveComposer: m, describeToolCall: h, className: g }) {
	let [v, y] = j(""), b = A(null), S = A(null), C = k(() => new Set(t.flatMap((e) => e.toolCalls.map((e) => e.id))), [t]), w = k(() => i.filter((e) => !C.has(e.id)), [i, C]), T = A(!0), E = () => {
		let e = b.current;
		e && (T.current = e.scrollHeight - e.scrollTop - e.clientHeight < Ue);
	};
	D(() => {
		b.current && T.current && (b.current.scrollTop = b.current.scrollHeight);
	}, [
		t,
		i,
		r
	]);
	let O = A(!1);
	D(() => {
		n || !O.current || (O.current = !1, document.activeElement === document.body && S.current?.querySelector("textarea")?.focus());
	}, [n]);
	function ee() {
		let e = v.trim();
		!e || n || !s || (T.current = !0, O.current = !0, s(e), y(""));
	}
	let M = /* @__PURE__ */ N(_, {
		name: d,
		icon: /* @__PURE__ */ N(a, {}),
		tone: "accent",
		size: Be,
		showTitle: !1
	}), F = (e) => e.role === "user" ? e.name ?? f : d, I = (e) => /* @__PURE__ */ N("div", {
		className: "mt-1.5 flex flex-col gap-1",
		children: e.map((e) => /* @__PURE__ */ N(Fe, {
			toolCall: e,
			summary: h?.(e)
		}, e.id))
	});
	return /* @__PURE__ */ P("div", {
		className: e("flex flex-col border border-border rounded-lg bg-surface overflow-hidden", p && "h-full min-h-0", g),
		children: [
			/* @__PURE__ */ P("div", {
				className: "px-4 py-3 border-b border-border flex items-center justify-between",
				children: [/* @__PURE__ */ N("span", {
					className: "font-semibold text-sm text-text-primary",
					children: u
				}), n && /* @__PURE__ */ P("span", {
					className: "flex items-center gap-1.5 text-xs text-info-fg",
					children: [/* @__PURE__ */ N("span", { className: "w-1.5 h-1.5 rounded-full bg-info animate-pulse" }), "Streaming"]
				})]
			}),
			/* @__PURE__ */ P("div", {
				ref: b,
				onScroll: E,
				className: e("flex-1 overflow-y-auto p-4 flex flex-col gap-4", p ? "min-h-0" : "min-h-[300px] max-h-[500px]"),
				children: [
					t.length === 0 && !n && /* @__PURE__ */ N("div", {
						className: "text-sm text-text-tertiary text-center mt-[60px]",
						children: "Messages will appear here as you interact with the agent..."
					}),
					t.map((r, i) => {
						let a = r.role === "user", o = F(r), s = t[i - 1], c = !!s && s.role === "user" === a && F(s) === o;
						return /* @__PURE__ */ P("div", {
							className: e("flex gap-2.5", c && "-mt-2"),
							children: [/* @__PURE__ */ N("div", {
								className: "w-7 shrink-0",
								children: !c && (a ? /* @__PURE__ */ N(_, {
									name: o,
									size: Be,
									showTitle: !1
								}) : M)
							}), /* @__PURE__ */ P("div", {
								className: "flex-1 min-w-0",
								children: [
									!c && /* @__PURE__ */ N("div", {
										className: "font-semibold text-xs leading-7 text-text-primary",
										children: o
									}),
									r.role === "assistant" && r.reasoning && /* @__PURE__ */ N(ze, {
										reasoning: r.reasoning,
										isStreaming: r.isStreaming && n,
										defaultOpen: !1
									}),
									(r.content || r.isStreaming) && /* @__PURE__ */ N("div", {
										className: e(Ve, c && "mt-0", a ? "whitespace-pre-wrap bg-primary-bg rounded-[12px_4px_12px_12px]" : "bg-surface-hover rounded-[4px_12px_12px_12px]"),
										children: a ? r.content : /* @__PURE__ */ N(He, {
											text: r.content,
											more: !!r.isStreaming
										})
									}),
									r.toolCalls.length > 0 && I(r.toolCalls)
								]
							})]
						}, r.id);
					}),
					w.length > 0 && /* @__PURE__ */ P("div", {
						className: "flex gap-2.5",
						children: [M, /* @__PURE__ */ N("div", {
							className: "flex-1 min-w-0",
							children: I(w)
						})]
					}),
					r && !t.some((e) => e.isStreaming) && /* @__PURE__ */ P("div", {
						className: "flex gap-2.5",
						children: [M, /* @__PURE__ */ N("div", {
							className: e(Ve, "flex-1 bg-surface-hover rounded-[4px_12px_12px_12px]"),
							children: /* @__PURE__ */ N(He, {
								text: r,
								more: !0
							})
						})]
					}),
					n && i.length === 0 && !r && t.length > 0 && !t[t.length - 1]?.isStreaming && /* @__PURE__ */ P("div", {
						className: "flex items-center gap-2 py-1",
						children: [/* @__PURE__ */ P("div", {
							className: "flex gap-[3px] py-1.5 px-3 bg-surface-hover rounded-xl",
							children: [
								/* @__PURE__ */ N("span", { className: "w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:0ms]" }),
								/* @__PURE__ */ N("span", { className: "w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:150ms]" }),
								/* @__PURE__ */ N("span", { className: "w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:300ms]" })
							]
						}), /* @__PURE__ */ N("span", {
							className: "text-xs text-text-secondary",
							children: `${d} is thinking...`
						})]
					})
				]
			}),
			o && /* @__PURE__ */ N("div", {
				role: "alert",
				className: "px-4 py-2 bg-danger-bg border-t border-danger-border text-xs text-danger-fg",
				children: o
			}),
			m != null && /* @__PURE__ */ N("div", {
				className: "border-t border-border px-4 py-2.5",
				children: m
			}),
			s && /* @__PURE__ */ N("div", {
				ref: S,
				children: /* @__PURE__ */ N(x, {
					multiline: !0,
					value: v,
					onChange: y,
					onSubmit: ee,
					onStop: n ? c : void 0,
					disabled: n,
					placeholder: n ? "Waiting for response..." : l,
					submitLabel: "Send"
				})
			})
		]
	});
}
//#endregion
//#region src/components/agents/AgentInvokePage.tsx
function Ge({ defaultAgentId: t, baseUrl: n = "/api/agents", className: r }) {
	let { agents: i } = U(), [a, o] = j(t ?? i[0]?.id ?? ""), [s, c] = j([]), { messages: l, isStreaming: u, streamingText: d, activeToolCalls: f, error: p, sendMessage: m, cancelStream: h, reset: g } = Ne({
		url: `${n}/${a}/invoke`,
		onEvent: (e) => c((t) => [...t, e])
	}), _ = i.find((e) => e.id === a);
	return /* @__PURE__ */ P("div", {
		className: e("flex h-full min-h-[500px]", r),
		children: [/* @__PURE__ */ P("div", {
			className: "w-[240px] border-r border-border bg-surface flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ N("div", {
					className: "py-3 px-4 border-b border-border font-semibold text-[13px] text-neutral uppercase tracking-[0.05em]",
					children: "Agents"
				}),
				/* @__PURE__ */ N("div", {
					className: "flex-1 py-2 overflow-y-auto",
					children: i.map((t) => /* @__PURE__ */ P("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => {
							o(t.id), g(), c([]);
						},
						className: e("w-full text-left bg-transparent font-[inherit] py-2 px-4 flex items-center justify-between transition-all duration-150 ease-in-out border-l-[3px]", t.status === "offline" ? "cursor-not-allowed opacity-50" : "cursor-pointer", a === t.id ? "bg-surface-hover border-l-primary" : "bg-transparent border-l-transparent"),
						children: [/* @__PURE__ */ P("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ N("div", {
								className: "text-[14px] text-text-primary truncate",
								children: t.name
							}), /* @__PURE__ */ P("div", {
								className: "text-[11px] text-text-tertiary",
								children: [
									t.protocol.toUpperCase(),
									" · ",
									t.model
								]
							})]
						}), /* @__PURE__ */ N("span", { className: e("w-2 h-2 rounded-full shrink-0", t.status === "healthy" ? "bg-success" : t.status === "degraded" ? "bg-warning" : "bg-danger") })]
					}, t.id))
				}),
				_ && /* @__PURE__ */ P("div", {
					className: "py-3 px-4 border-t border-border text-[11px]",
					children: [
						/* @__PURE__ */ N("div", {
							className: "text-neutral mb-1.5",
							children: "Tools:"
						}),
						/* @__PURE__ */ N("div", {
							className: "flex flex-wrap gap-1",
							children: _.tools.map((e) => /* @__PURE__ */ N("span", {
								className: "py-0.5 px-1.5 bg-surface-hover rounded text-[10px] text-text-secondary font-mono",
								children: e
							}, e))
						}),
						_.guardrails.length > 0 && /* @__PURE__ */ P("div", {
							className: "mt-2",
							children: [/* @__PURE__ */ N("div", {
								className: "text-neutral mb-1",
								children: "Guardrails:"
							}), _.guardrails.map((e) => /* @__PURE__ */ P("div", {
								className: "text-[10px] text-warning-fg font-mono",
								children: ["🛡️ ", e]
							}, e))]
						})
					]
				}),
				/* @__PURE__ */ N("div", {
					className: "py-2 px-4 border-t border-border",
					children: /* @__PURE__ */ N("button", {
						"data-ui-part": "",
						onClick: () => {
							g(), c([]);
						},
						className: "w-full py-1.5 text-[12px] text-neutral bg-surface-panel border border-border rounded-md cursor-pointer",
						children: "Reset Session"
					})
				})
			]
		}), /* @__PURE__ */ P("div", {
			className: "flex-1 flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ N(We, {
				messages: l,
				isStreaming: u,
				streamingText: d,
				activeToolCalls: f,
				error: p,
				onSend: m,
				onCancel: h,
				className: "flex-1 border-0 rounded-none"
			}), s.length > 0 && /* @__PURE__ */ P("details", {
				className: "border-t border-border bg-surface-panel",
				children: [/* @__PURE__ */ P("summary", {
					className: "py-2 px-4 text-[12px] text-neutral cursor-pointer font-medium",
					children: [
						"Event Log (",
						s.length,
						" events)"
					]
				}), /* @__PURE__ */ N("div", {
					className: "max-h-[150px] overflow-y-auto pt-1 px-4 pb-2 font-mono text-[10px]",
					children: s.map((e, t) => /* @__PURE__ */ P("div", {
						className: "flex gap-2 text-text-secondary py-px",
						children: [
							/* @__PURE__ */ N("span", {
								className: "text-text-tertiary w-5 text-right shrink-0",
								children: t + 1
							}),
							/* @__PURE__ */ N("span", {
								className: "text-text-primary w-[150px] shrink-0 font-medium",
								children: e.type
							}),
							/* @__PURE__ */ N("span", {
								className: "text-neutral overflow-hidden text-ellipsis whitespace-nowrap",
								children: e.type === "TEXT_MESSAGE_CONTENT" || e.type === "TOOL_CALL_ARGS" || e.type === "TEXT_MESSAGE_CHUNK" && e.delta ? `"${e.delta.slice(0, 60)}"` : e.type === "TOOL_CALL_START" ? e.toolCallName : e.type === "RUN_ERROR" ? e.message : ""
							})
						]
					}, t))
				})]
			})]
		})]
	});
}
//#endregion
//#region src/components/agents/hooks/useAgentRegistry.ts
function Ke({ baseUrl: e, pollIntervalMs: t = 3e4, enabled: n = !0 } = {}) {
	let [r, i] = j(L), [a, o] = j("fixture"), [s, c] = j(!1), [l, u] = j(null), d = T(async () => {
		if (!e) {
			i(L), o("fixture");
			return;
		}
		c(!0), u(null);
		try {
			let t = await fetch(`${e}/agents`);
			if (!t.ok) throw Error(`HTTP ${t.status}`);
			let n = await t.json();
			i(n), o("remote");
		} catch (e) {
			u(e instanceof Error ? e.message : "Failed to fetch agents");
		} finally {
			c(!1);
		}
	}, [e]);
	return D(() => {
		if (!n || (d(), !e || t <= 0)) return;
		let r = setInterval(d, t);
		return () => clearInterval(r);
	}, [
		n,
		d,
		e,
		t
	]), {
		agents: r,
		source: a,
		isLoading: s,
		error: l,
		refresh: d,
		getAgent: T((e) => r.find((t) => t.id === e), [r]),
		healthyCount: r.filter((e) => e.status === "healthy").length,
		degradedCount: r.filter((e) => e.status === "degraded").length,
		offlineCount: r.filter((e) => e.status === "offline").length
	};
}
//#endregion
//#region src/components/agents/hooks/useAgentMetrics.ts
function qe({ baseUrl: e, agentId: t, pollIntervalMs: n = 6e4, enabled: r = !0 } = {}) {
	let [i, a] = j(R), [o, s] = j("fixture"), [c, l] = j(!1), [u, d] = j(null), f = A(0), p = T(async () => {
		let n = ++f.current, r = () => f.current === n;
		if (!e) {
			a(R), s("fixture");
			return;
		}
		l(!0), d(null);
		try {
			let n = t ? `${e}/agents/${t}/metrics` : `${e}/agents/metrics`, i = await fetch(n);
			if (!i.ok) throw Error(`HTTP ${i.status}`);
			let o = await i.json();
			if (!r()) return;
			a(o), s("remote");
		} catch (e) {
			if (!r()) return;
			d(e instanceof Error ? e.message : "Failed to fetch metrics");
		} finally {
			r() && l(!1);
		}
	}, [e, t]);
	return D(() => {
		if (!r || (p(), !e || n <= 0)) return;
		let t = setInterval(p, n);
		return () => clearInterval(t);
	}, [
		r,
		p,
		e,
		n
	]), {
		metrics: i,
		source: o,
		isLoading: c,
		error: u,
		refresh: p,
		getMetricsForAgent: T((e) => i.find((t) => t.agentId === e), [i]),
		totalInvocations24h: k(() => i.reduce((e, t) => e + t.invocationsLast24h, 0), [i]),
		totalErrors24h: k(() => i.reduce((e, t) => e + t.errorsLast24h, 0), [i]),
		avgLatencyMs: k(() => i.length === 0 ? 0 : Math.round(i.reduce((e, t) => e + t.avgLatencyMs, 0) / i.length), [i])
	};
}
//#endregion
//#region src/components/agents/hooks/useA2ASession.ts
function Je() {
	return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function Ye({ baseUrl: e, participants: t } = {}) {
	let [n, r] = j(null), [i, a] = j([]), o = A(null), s = T((e) => {
		let t = `a2a-${Je()}`;
		o.current = t;
		let n = {
			sessionId: t,
			participants: e,
			messages: [],
			startedAt: (/* @__PURE__ */ new Date()).toISOString(),
			status: "active"
		};
		r(n), a([]);
	}, []), c = T((e, t, i) => {
		if (!n || n.status !== "active") return;
		let o = {
			id: `msg-${Je()}`,
			from: e,
			to: t,
			content: i,
			protocol: "a2a",
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		};
		a((e) => [...e, o]), r((e) => e && {
			...e,
			messages: [...e.messages, o]
		});
	}, [n]), l = T(() => {
		r((e) => e && {
			...e,
			status: "completed"
		}), o.current = null;
	}, []);
	return t && !n && s(t), {
		session: n,
		messages: i,
		isActive: n?.status === "active",
		startSession: s,
		sendMessage: c,
		endSession: l
	};
}
//#endregion
//#region src/components/agents/components/AgentDirectory.tsx
var Xe = [
	"healthy",
	"degraded",
	"offline",
	"deploying"
];
function Ze({ agents: t, metricsById: n, filters: r = Xe, selectedId: i = null, onSelect: a, emptyMessage: o = "No agents match your filter.", className: s }) {
	let [c, l] = j(""), [u, d] = j(null), f = k(() => {
		let e = c.trim().toLowerCase();
		return t.filter((t) => u && t.status !== u ? !1 : !e || t.name.toLowerCase().includes(e) || t.id.toLowerCase().includes(e) || (t.description?.toLowerCase().includes(e) ?? !1));
	}, [
		t,
		c,
		u
	]);
	return /* @__PURE__ */ P("div", {
		className: e("flex flex-col gap-3", s),
		children: [/* @__PURE__ */ P("div", {
			className: "flex flex-col gap-2 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ N(m, {
				type: "search",
				value: c,
				onChange: (e) => l(e.target.value),
				placeholder: "Search agents…",
				"aria-label": "Search agents",
				className: "flex-1"
			}), /* @__PURE__ */ P("div", {
				className: "flex flex-wrap items-center gap-1",
				role: "group",
				"aria-label": "Filter by status",
				children: [/* @__PURE__ */ N("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => d(null),
					className: e("rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors", u === null ? "border-surface-inverse bg-surface-inverse text-text-inverse" : "border-border-emphasis bg-surface text-text-secondary hover:bg-surface-panel"),
					children: "All"
				}), r.map((t) => /* @__PURE__ */ N("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => d(u === t ? null : t),
					"aria-pressed": u === t,
					className: e("rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize transition-colors", u === t ? "border-surface-inverse bg-surface-inverse text-text-inverse" : "border-border-emphasis bg-surface text-text-secondary hover:bg-surface-panel"),
					children: t
				}, t))]
			})]
		}), f.length === 0 ? /* @__PURE__ */ N("div", {
			className: "rounded-md border border-dashed border-border-emphasis bg-surface-panel px-4 py-8 text-center text-sm text-neutral",
			children: o
		}) : /* @__PURE__ */ N("div", {
			className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
			children: f.map((e) => /* @__PURE__ */ N(oe, {
				agent: e,
				metrics: n?.[e.id],
				selected: i === e.id,
				onClick: a ? () => a(e) : void 0
			}, e.id))
		})]
	});
}
//#endregion
//#region src/components/agents/components/ConversationHistory.tsx
function Qe(e) {
	let t = e.find((e) => e.role === "user" && e.content.trim().length > 0);
	if (t) {
		let e = t.content.trim().replace(/\s+/g, " ");
		return e.length > 80 ? `${e.slice(0, 77)}…` : e;
	}
	return "New conversation";
}
function $e(e) {
	let t = [...e].reverse().find((e) => e.role === "assistant" && e.content.trim().length > 0);
	if (!t) return null;
	let n = t.content.trim().replace(/\s+/g, " ");
	return n.length > 120 ? `${n.slice(0, 117)}…` : n;
}
function et({ sessions: t, activeThreadId: n = null, onResume: r, onDelete: i, emptyMessage: a = "No prior conversations.", className: o }) {
	return t.length === 0 ? /* @__PURE__ */ N("div", {
		className: e("rounded-md border border-dashed border-border-emphasis bg-surface-panel px-4 py-6 text-center text-sm text-neutral", o),
		children: a
	}) : /* @__PURE__ */ N("ul", {
		className: e("flex flex-col gap-1", o),
		"aria-label": "Prior conversations",
		children: t.map((t) => {
			let a = n === t.threadId, o = Qe(t.messages), s = $e(t.messages);
			return /* @__PURE__ */ P("li", {
				className: e("group flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors", a ? "border-info bg-info-bg/60" : "border-border bg-surface hover:border-border-emphasis hover:bg-surface-panel"),
				children: [/* @__PURE__ */ P("button", {
					"data-ui-part": "",
					type: "button",
					onClick: r ? () => r(t) : void 0,
					disabled: !r,
					className: "flex min-w-0 flex-1 flex-col items-start gap-0.5 text-left disabled:cursor-default",
					children: [
						/* @__PURE__ */ N("span", {
							className: "w-full truncate font-medium text-text-primary",
							children: o
						}),
						s && /* @__PURE__ */ N("span", {
							className: "w-full truncate text-xs text-neutral",
							children: s
						}),
						/* @__PURE__ */ P("span", {
							className: "text-[10px] uppercase tracking-wide text-text-tertiary",
							children: [
								t.messages.length,
								" msg",
								t.messages.length === 1 ? "" : "s"
							]
						})
					]
				}), i && /* @__PURE__ */ N("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => i(t),
					"aria-label": `Delete conversation ${o}`,
					className: "shrink-0 rounded-md px-2 py-1 text-xs text-neutral opacity-0 hover:bg-surface-hover hover:text-danger-fg focus:opacity-100 group-hover:opacity-100",
					children: "Delete"
				})]
			}, t.threadId);
		})
	});
}
//#endregion
//#region src/components/agents/codingAgent.ts
var tt = /(?<!\\)(?:\\\\)*\\(?:u[0-9a-fA-F]{0,3})?$/, nt = [
	"path",
	"file_path",
	"file"
], rt = /"((?:[^"\\]|\\.)*)"\s*:\s*(?:"((?:[^"\\]|\\.)*)("|$)|(-?\d+(?:\.\d+)?|true|false|null)(?=\s*[,}]))/gs;
function it(e) {
	try {
		let t = JSON.parse(e || "{}");
		return typeof t == "object" && t && !Array.isArray(t) ? t : {};
	} catch {}
	let t = {};
	for (let [, n, r, i, a] of e.replace(tt, (e) => e.replace(/\\(?:u[0-9a-fA-F]{0,3})?$/, "")).matchAll(rt)) if (!(i === "" && nt.includes(n))) try {
		t[JSON.parse(`"${n}"`)] = JSON.parse(a === void 0 ? `"${r}"` : a);
	} catch {}
	return t;
}
var $ = (e, ...t) => {
	for (let n of t) if (typeof e[n] == "string") return e[n];
	return "";
}, at = ({ result: e }) => typeof e == "string" ? e : void 0;
function ot(e) {
	let t = it(e.args), n = $(t, ...nt);
	switch (e.name) {
		case "list_files":
		case "Glob":
		case "LS": return {
			kind: "look",
			what: "the list of files"
		};
		case "search_files":
		case "Grep": return {
			kind: "look",
			what: `for "${$(t, "pattern", "query")}"`
		};
		case "read_file":
		case "Read": return {
			kind: "read",
			file: n
		};
		case "write_file":
		case "Write": return {
			kind: "write",
			file: n,
			text: $(t, "content", "text")
		};
		case "edit_file":
		case "Edit": return {
			kind: "edit",
			file: n,
			old: $(t, "old", "old_string"),
			text: $(t, "new", "new_string")
		};
		case "run_command":
		case "Bash": {
			let n = at(e);
			return {
				kind: "run",
				command: $(t, "command"),
				...n === void 0 ? {} : { output: n }
			};
		}
		default: return;
	}
}
var st = "Stopped before it was done.";
function ct(e, t, n) {
	return e.refusal === void 0 ? e.failure === void 0 ? e.status === "error" ? {
		state: "stopped",
		reason: st
	} : e.status === "streaming" ? { state: "running" } : { state: t && e.result === void 0 && !n ? "running" : "done" } : {
		state: "failed",
		reason: e.failure
	} : {
		state: "refused",
		reason: e.refusal
	};
}
var lt = 4e6, ut = (e) => e === "" ? [] : e.replace(/\n$/, "").split("\n");
function dt(e, t) {
	let n = ut(e), r = ut(t), i = 0;
	for (; i < n.length && i < r.length && n[i] === r[i];) i += 1;
	let a = 0;
	for (; a < n.length - i && a < r.length - i && n[n.length - 1 - a] === r[r.length - 1 - a];) a += 1;
	let o = n.slice(i, n.length - a), s = r.slice(i, r.length - a), c = n.slice(0, i).map((e) => ({
		kind: "ctx",
		line: e
	}));
	if (o.length * s.length > lt) c.push(...o.map((e) => ({
		kind: "del",
		line: e
	})), ...s.map((e) => ({
		kind: "add",
		line: e
	})));
	else {
		let e = s.length + 1, t = new Uint32Array((o.length + 1) * e);
		for (let n = o.length - 1; n >= 0; --n) for (let r = s.length - 1; r >= 0; --r) t[n * e + r] = o[n] === s[r] ? t[(n + 1) * e + r + 1] + 1 : Math.max(t[(n + 1) * e + r], t[n * e + r + 1]);
		let n = 0, r = 0;
		for (; n < o.length || r < s.length;) n < o.length && r < s.length && o[n] === s[r] ? (c.push({
			kind: "ctx",
			line: o[n]
		}), n += 1, r += 1) : n < o.length && (r === s.length || t[(n + 1) * e + r] >= t[n * e + r + 1]) ? (c.push({
			kind: "del",
			line: o[n]
		}), n += 1) : (c.push({
			kind: "add",
			line: s[r]
		}), r += 1);
	}
	return c.push(...n.slice(n.length - a).map((e) => ({
		kind: "ctx",
		line: e
	}))), c;
}
var ft = (e) => ({
	added: e.filter((e) => e.kind === "add").length,
	removed: e.filter((e) => e.kind === "del").length
}), pt = 3;
function mt(e) {
	let t = [], n = e.map(() => !1);
	e.forEach((t, r) => {
		if (t.kind !== "ctx") for (let t = Math.max(0, r - pt); t <= Math.min(e.length - 1, r + pt); t += 1) n[t] = !0;
	});
	let r = 1, i = 1;
	for (let a = 0; a < e.length;) {
		if (!n[a]) {
			r += 1, i += 1, a += 1;
			continue;
		}
		let o = a;
		for (; o < e.length && n[o];) o += 1;
		let s = e.slice(a, o), c = s.filter((e) => e.kind !== "add").length, l = s.filter((e) => e.kind !== "del").length;
		t.push(`@@ -${r},${c} +${i},${l} @@`, ...s.map((e) => `${e.kind === "add" ? "+" : e.kind === "del" ? "-" : " "}${e.line}`)), r += c, i += l, a = o;
	}
	return t;
}
function ht(e) {
	e.now !== null && e.now !== e.base && e.done.push(dt(e.base, e.now));
}
function gt(e) {
	return _t(e).changed;
}
function _t(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e) => {
		let n = t.get(e) ?? {
			base: "",
			now: null,
			done: [],
			created: !1,
			placed: !0,
			touched: !1
		};
		return t.set(e, n), n;
	};
	for (let { id: t, step: i, state: a } of e) if (a === "done") {
		if (i.kind === "read" && i.text !== void 0) {
			let e = r(i.file);
			e.now !== i.text && (ht(e), e.base = e.now = i.text);
		}
		if (i.kind === "write") {
			let e = r(i.file);
			(e.now !== null || i.created) && n.set(t, ft(dt(e.now ?? "", i.text))), e.now === null && Object.assign(e, {
				base: "",
				done: [],
				created: i.created ?? !1
			}), Object.assign(e, {
				now: i.text,
				touched: !0
			});
		}
		if (i.kind === "edit") {
			let e = r(i.file);
			n.set(t, ft(dt(i.old, i.text)));
			let a = e.now !== null && i.old !== "" ? e.now.indexOf(i.old) : -1;
			if (e.touched = !0, e.now !== null && a >= 0) {
				e.now = e.now.slice(0, a) + i.text + e.now.slice(a + i.old.length);
				continue;
			}
			ht(e), e.done.push(dt(i.old, i.text)), Object.assign(e, {
				now: null,
				placed: !1
			});
		}
	}
	let i = [];
	for (let [e, n] of t) {
		if (!n.touched) continue;
		ht(n);
		let t = n.done.map(ft), r = t.reduce((e, t) => e + t.added, 0), a = t.reduce((e, t) => e + t.removed, 0);
		if (r + a === 0) continue;
		let o = [`diff --git a/${e} b/${e}`, ...n.created ? ["new file mode 100644"] : []];
		i.push({
			file: e,
			added: r,
			removed: a,
			created: n.created,
			placed: n.placed,
			diff: [...o, ...n.done.flatMap(mt)].join("\n")
		});
	}
	return {
		changed: i,
		counts: n
	};
}
function vt(e, t, n) {
	let r = [];
	return e.forEach((i, a) => {
		if (i.role === "user") {
			r.push({
				id: i.id,
				request: i,
				items: []
			});
			return;
		}
		if (i.role !== "assistant") return;
		r.length || r.push({
			id: i.id,
			request: null,
			items: []
		});
		let { items: o } = r.at(-1);
		(i.content.trim() || i.reasoning?.trim()) && o.push({
			kind: "text",
			message: i
		});
		let s = e.slice(a + 1).some((e) => e.content !== "" || e.toolCalls.length > 0);
		for (let e of i.toolCalls) o.push({
			kind: "step",
			shown: {
				id: e.id,
				step: n(e),
				...ct(e, t, s)
			}
		});
	}), r;
}
var yt = (e) => e.flatMap((e) => e.items.flatMap((e) => e.kind === "step" ? [e.shown] : []));
function bt({ step: e, state: t }) {
	let n = (e, n, r) => t === "running" ? e : t === "done" ? n : r;
	switch (e.kind) {
		case "read": return {
			verb: n("Reading", "Read", "Could not read"),
			rest: e.file || "a file"
		};
		case "look": return {
			verb: n("Looking", "Looked", "Could not look"),
			rest: e.what.startsWith("for ") ? e.what : `at ${e.what}`
		};
		case "write": return {
			verb: n("Writing", e.created ? "Created" : "Wrote", "Could not write"),
			rest: e.file || "a file"
		};
		case "edit": return {
			verb: n("Editing", "Edited", "Could not edit"),
			rest: e.file || "a file"
		};
		case "run": return {
			verb: n("Running", "Ran", t === "stopped" ? "Stopped" : "Could not run"),
			rest: e.command.split("\n")[0].trim() || "a command"
		};
		case "other": return {
			verb: n(e.doing, e.did, e.couldNot),
			rest: ""
		};
	}
}
//#endregion
//#region src/components/agents/components/CodingAgentSteps.tsx
var xt = {
	ts: ["TS", "text-info-fg"],
	tsx: ["TS", "text-info-fg"],
	js: ["JS", "text-warning-fg"],
	jsx: ["JS", "text-warning-fg"],
	mjs: ["JS", "text-warning-fg"],
	json: ["{}", "text-warning-fg"],
	css: ["#", "text-info-fg"],
	html: ["<>", "text-danger-fg"],
	md: ["M", "text-info-fg"],
	py: ["PY", "text-info-fg"],
	ipynb: ["NB", "text-warning-fg"],
	csv: ["CSV", "text-success-fg"],
	rs: ["RS", "text-danger-fg"]
};
function St({ file: t }) {
	let r = xt[t.split(".").at(-1)?.toLowerCase() ?? ""];
	return r ? /* @__PURE__ */ N("span", {
		"aria-hidden": "true",
		className: e("shrink-0 font-mono text-[10px] font-bold leading-none", r[1]),
		children: r[0]
	}) : /* @__PURE__ */ N(n, {
		size: 12,
		className: "shrink-0 text-text-tertiary"
	});
}
var Ct = "inline-flex h-5 min-w-0 max-w-full items-center gap-1 rounded border border-border bg-surface-inset px-1.5 text-xs text-text-primary";
function wt({ file: t, onOpen: n, children: r }) {
	let i = /* @__PURE__ */ P(M, { children: [
		/* @__PURE__ */ N(St, { file: t }),
		/* @__PURE__ */ N("span", {
			className: "min-w-0 truncate [direction:rtl]",
			children: /* @__PURE__ */ N("bdi", { children: t })
		}),
		r
	] });
	return n ? /* @__PURE__ */ N("button", {
		"data-ui-part": "",
		type: "button",
		title: `Open ${t}`,
		onClick: () => n(t),
		className: e(Ct, "cursor-pointer hover:border-border-emphasis hover:bg-surface-hover"),
		children: i
	}) : /* @__PURE__ */ N("span", {
		className: Ct,
		title: t,
		children: i
	});
}
function Tt({ added: t, removed: n, className: r }) {
	return /* @__PURE__ */ P("span", {
		className: e("shrink-0 font-mono text-xs tabular-nums", r),
		children: [
			/* @__PURE__ */ P("span", {
				className: "text-success-fg",
				children: ["+", t]
			}),
			" ",
			/* @__PURE__ */ P("span", {
				className: "text-danger-fg",
				children: ["-", n]
			})
		]
	});
}
var Et = {
	running: "Working on it",
	done: "Done",
	refused: "Not allowed",
	failed: "Failed",
	stopped: "Stopped"
};
function Dt({ state: e }) {
	return /* @__PURE__ */ P("span", {
		role: "img",
		"aria-label": Et[e],
		title: Et[e],
		className: "grid h-4 w-4 shrink-0 place-items-center",
		children: [
			e === "running" && /* @__PURE__ */ N(g, {
				size: "sm",
				decorative: !0,
				className: "h-3 w-3"
			}),
			e === "done" && /* @__PURE__ */ N(l, {
				size: 13,
				className: "text-success-fg"
			}),
			e === "refused" && /* @__PURE__ */ N(i, {
				size: 13,
				className: "text-warning-fg"
			}),
			e === "failed" && /* @__PURE__ */ N(s, {
				size: 13,
				className: "text-danger-fg"
			}),
			e === "stopped" && /* @__PURE__ */ N(r, {
				size: 13,
				className: "text-text-tertiary"
			})
		]
	});
}
var Ot = "flex min-h-6 min-w-0 items-center gap-1.5 text-xs text-text-secondary", kt = ({ children: e }) => /* @__PURE__ */ N("p", {
	className: "m-0 pb-0.5 pl-5.5 text-xs leading-normal text-text-tertiary",
	children: e
}), At = (e) => e.replace(/\x1b\[[0-9;?]*[A-Za-z]|\x1b\][^\x07]*\x07/g, "");
function jt({ shown: e }) {
	let [t, n] = j(!1), r = O(), { step: i, state: a } = e;
	if (i.kind !== "run") return null;
	let { verb: o, rest: s } = bt(e), l = a === "done" && i.exitCode !== void 0 && i.exitCode !== 0;
	return /* @__PURE__ */ P("div", {
		className: "my-1 overflow-hidden rounded-md border border-border bg-terminal-bg",
		"data-testid": "coding-agent-terminal",
		"data-state": a,
		children: [/* @__PURE__ */ P("button", {
			"data-ui-part": "",
			type: "button",
			"aria-expanded": t,
			"aria-controls": t ? r : void 0,
			onClick: () => n(!t),
			className: "flex min-h-7 w-full min-w-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-2 text-left text-xs text-text-secondary hover:bg-surface-hover",
			children: [
				/* @__PURE__ */ N(Dt, { state: l ? "failed" : a }),
				/* @__PURE__ */ N("span", {
					className: "shrink-0",
					children: o
				}),
				/* @__PURE__ */ N("code", {
					className: "min-w-0 flex-1 truncate font-mono text-xs text-text-primary",
					children: s
				}),
				l && /* @__PURE__ */ P("span", {
					className: "shrink-0 text-danger-fg",
					children: ["exit ", i.exitCode]
				}),
				/* @__PURE__ */ N(c, {
					dir: t ? "down" : "right",
					size: 12,
					className: "shrink-0 text-text-tertiary"
				})
			]
		}), t && /* @__PURE__ */ P("pre", {
			id: r,
			tabIndex: 0,
			className: "m-0 max-h-64 overflow-auto border-0 border-t border-solid border-border px-3 py-2 font-mono text-xs leading-relaxed text-terminal-fg",
			children: [
				/* @__PURE__ */ N("span", {
					className: "text-text-tertiary",
					children: "$ "
				}),
				i.command,
				"\n",
				i.output === void 0 ? a === "running" ? "…" : "" : At(i.output)
			]
		})]
	});
}
function Mt({ shown: e, counts: t, why: n, onOpenFile: r }) {
	let { step: i, state: a, reason: o } = e, { verb: s, rest: c } = bt(e), l = "file" in i ? i.file : "", u = a === "running" && (i.kind === "write" || i.kind === "edit") && i.text ? {
		added: i.text.split("\n").length,
		removed: 0
	} : void 0;
	return /* @__PURE__ */ P("div", {
		"data-testid": "coding-agent-step",
		"data-state": a,
		"data-kind": i.kind,
		children: [i.kind === "run" ? /* @__PURE__ */ N(jt, { shown: e }) : /* @__PURE__ */ P("div", {
			className: Ot,
			children: [
				/* @__PURE__ */ N(Dt, { state: a }),
				/* @__PURE__ */ N("span", {
					className: "shrink-0",
					children: s
				}),
				l ? /* @__PURE__ */ N(wt, {
					file: l,
					...a === "done" && r ? { onOpen: r } : {}
				}) : /* @__PURE__ */ N("span", {
					className: "min-w-0 truncate",
					title: c,
					children: c
				}),
				(t ?? u) && /* @__PURE__ */ N(Tt, { ...t ?? u })
			]
		}), n && o !== void 0 && /* @__PURE__ */ N(kt, { children: o })]
	});
}
function Nt({ steps: t, onOpenFile: n }) {
	let [r, i] = j(!1), a = O(), o = [...new Set(t.flatMap(({ step: e }) => e.kind === "read" ? [e.file] : []))];
	return /* @__PURE__ */ P("div", {
		"data-testid": "coding-agent-reads",
		children: [/* @__PURE__ */ P("button", {
			"data-ui-part": "",
			type: "button",
			"aria-expanded": r,
			"aria-controls": r ? a : void 0,
			onClick: () => i(!r),
			className: e(Ot, "w-full cursor-pointer border-0 bg-transparent p-0 text-left hover:text-text-primary"),
			children: [
				/* @__PURE__ */ N(Dt, { state: "done" }),
				/* @__PURE__ */ P("span", { children: [
					"Read ",
					o.length,
					" files"
				] }),
				/* @__PURE__ */ N(c, {
					dir: r ? "down" : "right",
					size: 12,
					className: "shrink-0 text-text-tertiary"
				})
			]
		}), r && /* @__PURE__ */ N("div", {
			id: a,
			className: "flex min-w-0 flex-wrap gap-1 pb-1 pl-5.5",
			children: o.map((e) => /* @__PURE__ */ N(wt, {
				file: e,
				...n ? { onOpen: n } : {}
			}, e))
		})]
	});
}
var Pt = ({ step: e, state: t }) => t === "done" && (e.kind === "read" || e.kind === "look"), Ft = (e) => new Set(e.flatMap(({ step: e }) => e.kind === "read" ? [e.file] : [])).size;
function It({ steps: e, counts: t, onOpenFile: n }) {
	let r = n ? { onOpenFile: n } : {}, i = [];
	for (let n = 0; n < e.length;) {
		let a = n;
		for (; a < e.length && Pt(e[a]);) a += 1;
		let o = e.slice(n, a);
		if (Ft(o) > 1) {
			i.push(/* @__PURE__ */ N(Nt, {
				steps: o,
				...r
			}, o[0].id)), n = a;
			continue;
		}
		let s = e[n], c = t.get(s.id);
		i.push(/* @__PURE__ */ N(Mt, {
			shown: s,
			why: s.reason !== e[n + 1]?.reason,
			...c ? { counts: c } : {},
			...r
		}, s.id)), n += 1;
	}
	return /* @__PURE__ */ N("div", {
		className: "flex min-w-0 flex-col",
		children: i
	});
}
//#endregion
//#region src/components/agents/components/CodingAgentChanges.tsx
var Lt = "flex w-full min-w-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-2 text-left text-xs text-text-secondary hover:bg-surface-hover hover:text-text-primary";
function Rt({ changed: t }) {
	let [n, r] = j(!1), [i, a] = j(null), o = O(), s = (e) => t.reduce((t, n) => t + n[e], 0);
	return /* @__PURE__ */ P("section", {
		"aria-label": "Changed files",
		"data-testid": "coding-agent-changes",
		className: "mx-2 overflow-hidden rounded-t-lg border border-b-0 border-border bg-surface-panel",
		children: [/* @__PURE__ */ P("button", {
			"data-ui-part": "",
			type: "button",
			"aria-expanded": n,
			"aria-controls": n ? o : void 0,
			onClick: () => r(!n),
			className: e(Lt, "h-7"),
			children: [
				/* @__PURE__ */ N(c, {
					dir: n ? "down" : "right",
					size: 12,
					className: "shrink-0 text-text-tertiary"
				}),
				/* @__PURE__ */ P("span", {
					className: "font-medium",
					children: [
						t.length,
						" ",
						t.length === 1 ? "file" : "files",
						" changed"
					]
				}),
				/* @__PURE__ */ N(Tt, {
					added: s("added"),
					removed: s("removed")
				})
			]
		}), n && /* @__PURE__ */ N("ul", {
			id: o,
			className: "m-0 max-h-[45vh] list-none overflow-y-auto border-0 border-t border-solid border-border p-0",
			children: t.map(({ file: t, added: n, removed: r, created: o, diff: s, placed: l }) => {
				let u = t.lastIndexOf("/") + 1, d = i === t;
				return /* @__PURE__ */ P("li", {
					"data-testid": "coding-agent-changed-file",
					children: [/* @__PURE__ */ P("button", {
						"data-ui-part": "",
						type: "button",
						"aria-expanded": d,
						title: t,
						onClick: () => a(d ? null : t),
						className: e(Lt, "h-7 pl-4", d && "bg-surface-hover text-text-primary"),
						children: [
							/* @__PURE__ */ N(c, {
								dir: d ? "down" : "right",
								size: 12,
								className: "shrink-0 text-text-tertiary"
							}),
							/* @__PURE__ */ N(St, { file: t }),
							/* @__PURE__ */ N("span", {
								className: "shrink-0 text-text-primary",
								children: t.slice(u)
							}),
							/* @__PURE__ */ N("span", {
								className: "min-w-0 flex-1 truncate text-text-tertiary",
								children: t.slice(0, Math.max(0, u - 1))
							}),
							o && /* @__PURE__ */ N("span", {
								className: "shrink-0 text-success-fg",
								children: "new"
							}),
							/* @__PURE__ */ N(Tt, {
								added: n,
								removed: r
							})
						]
					}), d && /* @__PURE__ */ N(y, {
						bare: !0,
						lineNumbers: l ? "new" : "none",
						diff: s,
						className: "border-0 border-y border-solid border-border",
						"data-testid": "coding-agent-diff"
					})]
				}, t);
			})
		})]
	});
}
//#endregion
//#region src/components/agents/components/CodingAgentInput.tsx
function zt({ label: e, name: t, description: n, testId: r }) {
	return /* @__PURE__ */ N(h, {
		trigger: /* @__PURE__ */ P("span", {
			className: "inline-flex min-w-0 items-center gap-1",
			children: [/* @__PURE__ */ N("span", {
				className: "truncate",
				children: t
			}), /* @__PURE__ */ N(c, {
				dir: "down",
				size: 10
			})]
		}),
		triggerLabel: `${e}: ${t}`,
		triggerTestId: r,
		buttonVariant: "ghost",
		triggerClassName: "h-6 min-w-0 max-w-44 px-1.5 text-xs font-normal text-text-secondary",
		sections: [{
			label: e,
			items: [{
				label: t,
				checked: !0,
				onSelect: () => {},
				...n ? { description: n } : {}
			}]
		}]
	});
}
function Bt({ onSend: t, onStop: n, working: r, placeholder: i, context: a, onRemoveContext: o, mode: c, model: l }) {
	let [d, f] = j(""), p = A(null), m = !r && d.trim() !== "", h = () => {
		m && (t(d.trim()), f(""), p.current?.focus());
	};
	return /* @__PURE__ */ P("div", {
		className: "flex flex-col rounded-lg border border-border-field bg-surface-inset focus-within:border-primary",
		"data-testid": "coding-agent-input",
		children: [
			a.length > 0 && /* @__PURE__ */ N("div", {
				className: "flex flex-wrap gap-1 px-2 pt-2",
				"aria-label": "Goes with your request",
				role: "group",
				children: a.map((e) => /* @__PURE__ */ P("span", {
					title: e,
					className: "inline-flex h-5 min-w-0 max-w-full items-center gap-1 rounded border border-border-field pl-1.5 pr-0.5 text-xs text-text-secondary",
					"data-testid": "coding-agent-context",
					children: [
						/* @__PURE__ */ N(St, { file: e }),
						/* @__PURE__ */ N("span", {
							className: "min-w-0 truncate",
							children: e.slice(e.lastIndexOf("/") + 1)
						}),
						o ? /* @__PURE__ */ N("button", {
							"data-ui-part": "",
							type: "button",
							"aria-label": `Leave out ${e}`,
							onClick: () => o(e),
							className: "grid h-4 w-4 shrink-0 cursor-pointer place-items-center rounded border-0 bg-transparent p-0 text-text-tertiary hover:bg-surface-hover hover:text-text-primary",
							children: /* @__PURE__ */ N(s, { size: 10 })
						}) : /* @__PURE__ */ N("span", { className: "w-0.5" })
					]
				}, e))
			}),
			/* @__PURE__ */ N(v, {
				ref: p,
				"aria-label": "Message",
				value: d,
				onChange: (e) => f(e.target.value),
				onKeyDown: (e) => {
					e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || (e.preventDefault(), h());
				},
				placeholder: i,
				autoResize: !0,
				minRows: 1,
				maxRows: 9,
				className: "border-0 bg-transparent px-3 py-2 shadow-none focus:border-0 focus:bg-transparent focus:outline-none focus:ring-0 focus-visible:ring-0"
			}),
			/* @__PURE__ */ P("div", {
				className: "flex min-w-0 items-center gap-0.5 px-1.5 pb-1.5",
				children: [
					/* @__PURE__ */ N(zt, {
						label: "Mode",
						name: c.name,
						testId: "coding-agent-mode",
						...c.description ? { description: c.description } : {}
					}),
					l && /* @__PURE__ */ N(zt, {
						label: "Model",
						name: l,
						testId: "coding-agent-model"
					}),
					/* @__PURE__ */ N("span", { className: "flex-1" }),
					r && n ? /* @__PURE__ */ N("button", {
						"data-ui-part": "",
						type: "button",
						"aria-label": "Stop",
						title: "Stop",
						onClick: n,
						className: "grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-text-primary text-surface hover:opacity-85",
						children: /* @__PURE__ */ N("span", {
							"aria-hidden": "true",
							className: "h-2.5 w-2.5 rounded-[2px] bg-current"
						})
					}) : /* @__PURE__ */ N("button", {
						"data-ui-part": "",
						type: "button",
						"aria-label": "Send",
						title: "Send (Enter)",
						onClick: h,
						disabled: !m,
						className: e("grid h-7 w-7 shrink-0 place-items-center rounded-full border-0", m ? "cursor-pointer bg-primary text-on-primary hover:bg-primary-hover" : "cursor-default bg-surface-emphasis text-text-tertiary"),
						children: /* @__PURE__ */ N(u, { size: 14 })
					})
				]
			})
		]
	});
}
//#endregion
//#region src/components/agents/components/CodingAgentPanel.tsx
var Vt = {
	name: "Agent",
	description: "Reads, edits and runs the files here."
}, Ht = 48, Ut = w(function({ message: e, streaming: t }) {
	return /* @__PURE__ */ P("div", {
		"data-testid": "coding-agent-text",
		children: [e.reasoning && /* @__PURE__ */ N(ze, {
			reasoning: e.reasoning,
			isStreaming: t
		}), e.content && /* @__PURE__ */ N(p, {
			scale: "sm",
			codeBlocks: "titled",
			images: !1,
			markdown: e.content,
			className: "[&>*:last-child]:mb-0"
		})]
	});
});
function Wt({ message: e, name: t, onOpenFile: n }) {
	return /* @__PURE__ */ P("div", {
		className: "flex min-w-0 flex-col gap-1.5",
		"data-testid": "coding-agent-request",
		children: [
			t && /* @__PURE__ */ N("span", {
				className: "text-xs text-text-tertiary",
				children: t
			}),
			/* @__PURE__ */ N("div", {
				className: "whitespace-pre-wrap break-words rounded-lg border border-border bg-surface-inset px-3 py-2 text-sm leading-normal text-text-primary",
				children: e.content
			}),
			!!e.context?.length && /* @__PURE__ */ N("div", {
				className: "flex min-w-0 flex-wrap gap-1",
				children: e.context.map((e) => /* @__PURE__ */ N(wt, {
					file: e,
					...n ? { onOpen: n } : {}
				}, e))
			})
		]
	});
}
function Gt(e) {
	let t = [];
	for (let n of e) {
		let e = t.at(-1);
		n.kind === "text" ? t.push(n.message) : Array.isArray(e) ? e.push(n.shown) : t.push([n.shown]);
	}
	return t;
}
function Kt({ turn: e, asker: t, agentName: n, counts: r, isOn: i, onOpenFile: a }) {
	let o = a ? { onOpenFile: a } : {};
	return /* @__PURE__ */ P("section", {
		className: "flex min-w-0 flex-col gap-3",
		"data-testid": "coding-agent-turn",
		children: [e.request && /* @__PURE__ */ N(Wt, {
			message: e.request,
			...t ? { name: t } : {},
			...o
		}), (e.items.length > 0 || i) && /* @__PURE__ */ P("div", {
			className: "flex min-w-0 flex-col gap-2",
			children: [/* @__PURE__ */ P("div", {
				className: "flex items-center gap-1.5 text-xs font-semibold text-text-primary",
				children: [/* @__PURE__ */ N("span", {
					className: "grid h-5 w-5 place-items-center rounded-full border border-border bg-surface-inset text-primary-fg",
					children: /* @__PURE__ */ N(d, { size: 12 })
				}), n]
			}), Gt(e.items).map((e) => Array.isArray(e) ? /* @__PURE__ */ N(It, {
				steps: e,
				counts: r,
				...o
			}, e[0].id) : /* @__PURE__ */ N(Ut, {
				message: e,
				streaming: i && e.isStreaming
			}, e.id))]
		})]
	});
}
function qt({ messages: n, isStreaming: r, error: a = null, onSend: c, onCancel: l, describeStep: f, onOpenFile: p, context: m = [], onRemoveContext: h, model: g, mode: _ = Vt, notice: v, title: y = "Chat", agentName: b = "Agent", placeholder: x = "Ask the agent to build, change or explain something", onNewChat: S, onClose: C, tone: w = "page", className: T, "data-testid": E = "coding-agent-panel" }) {
	let O = k(() => {
		let e = /* @__PURE__ */ new WeakMap();
		return (t) => {
			let n = e.get(t) ?? f?.(t) ?? ot(t) ?? {
				kind: "other",
				doing: t.name,
				did: t.name,
				couldNot: t.name
			};
			return e.set(t, n), n;
		};
	}, [f]), M = k(() => vt(n, r, O), [
		n,
		r,
		O
	]), F = yt(M), I = F.filter((e) => e.state === "done").map((e) => e.id).join(), { changed: te, counts: ne } = k(() => _t(F), [I, O]), L = F.filter((e) => e.state === "running").at(-1), R = L ? bt(L) : null, z = new Set(n.flatMap((e) => e.role === "user" && e.name ? [e.name] : [])), B = A(null), V = A(!0), [re, H] = j(!1), U = A(""), ie = (e) => `${e.clientWidth} ${e.clientHeight}`, W = () => {
		let e = B.current;
		e && (U.current = ie(e), e.scrollTop = e.scrollHeight);
	}, ae = () => {
		let e = B.current;
		if (e) {
			if (V.current && ie(e) !== U.current) return W();
			V.current = e.scrollHeight - e.scrollTop - e.clientHeight < Ht, H(!V.current);
		}
	};
	ee(() => {
		V.current && W();
	}, [
		n,
		r,
		a
	]), D(() => {
		if (typeof ResizeObserver > "u" || !B.current) return;
		let e = new ResizeObserver(() => {
			V.current && W();
		});
		return e.observe(B.current), () => e.disconnect();
	}, []);
	let oe = (e) => {
		V.current = !0, H(!1), c?.(e);
	};
	return /* @__PURE__ */ P("div", {
		className: e("flex h-full min-h-0 min-w-0 flex-col bg-surface text-text-primary", T),
		"data-testid": E,
		"data-working": r,
		...w === "dark" ? {
			"data-theme": "dark",
			"data-editor-tone": "dark"
		} : {},
		children: [
			/* @__PURE__ */ P("header", {
				className: "flex h-9 shrink-0 items-center gap-0.5 border-0 border-b border-solid border-border pl-3 pr-1",
				children: [
					/* @__PURE__ */ N("h2", {
						className: "m-0 flex-1 truncate text-xs font-semibold text-text-primary",
						children: y
					}),
					S && /* @__PURE__ */ N(t, {
						size: "sm",
						"aria-label": "New chat",
						title: "New chat",
						icon: /* @__PURE__ */ N(o, { size: 15 }),
						onClick: S,
						disabled: r
					}),
					C && /* @__PURE__ */ N(t, {
						size: "sm",
						"aria-label": `Close ${y}`,
						title: "Close",
						icon: /* @__PURE__ */ N(s, { size: 14 }),
						onClick: C
					})
				]
			}),
			/* @__PURE__ */ P("div", {
				className: "relative min-h-0 flex-1",
				children: [/* @__PURE__ */ P("div", {
					ref: B,
					onScroll: ae,
					role: "region",
					"aria-label": "Conversation",
					tabIndex: 0,
					className: "flex h-full flex-col gap-5 overflow-y-auto px-3 py-3 outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-primary",
					children: [
						M.length === 0 && /* @__PURE__ */ P("div", {
							className: "m-auto flex max-w-64 flex-col items-center gap-2 text-center",
							"data-testid": "coding-agent-empty",
							children: [
								/* @__PURE__ */ N(d, {
									size: 32,
									className: "text-text-tertiary"
								}),
								/* @__PURE__ */ P("p", {
									className: "m-0 text-base font-semibold text-text-primary",
									children: ["Build with ", b === "Agent" ? "the agent" : b]
								}),
								_.description && /* @__PURE__ */ N("p", {
									className: "m-0 text-xs leading-normal text-text-tertiary",
									children: _.description
								})
							]
						}),
						M.map((e, t) => /* @__PURE__ */ N(Kt, {
							turn: e,
							agentName: b,
							counts: ne,
							isOn: r && t === M.length - 1,
							...z.size > 1 && e.request?.name ? { asker: e.request.name } : {},
							...p ? { onOpenFile: p } : {}
						}, e.id)),
						/* @__PURE__ */ N("div", {
							role: "status",
							className: e("sticky bottom-0 -mt-3 flex min-h-6 min-w-0 items-center gap-1.5 bg-surface text-xs", !r && "hidden"),
							"data-testid": "coding-agent-status",
							children: r && /* @__PURE__ */ P("span", {
								className: "uic-agent-working min-w-0 truncate",
								children: ["Working…", R && ` ${R.verb} ${R.rest}`]
							})
						})
					]
				}), re && /* @__PURE__ */ N("button", {
					"data-ui-part": "",
					type: "button",
					"aria-label": "Go to the latest",
					title: "Go to the latest",
					onClick: () => {
						V.current = !0, H(!1), W();
					},
					className: "absolute bottom-3 right-4 grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-solid border-border-emphasis bg-surface-panel text-text-primary shadow-md hover:bg-surface-hover",
					children: /* @__PURE__ */ N(u, {
						size: 14,
						className: "rotate-180"
					})
				})]
			}),
			/* @__PURE__ */ P("div", {
				className: "flex shrink-0 flex-col px-3 pb-3 pt-1",
				children: [
					a && /* @__PURE__ */ P("div", {
						role: "alert",
						className: "mb-2 flex items-start gap-1.5 rounded-md border border-danger-border px-2 py-1.5 text-xs leading-normal text-danger-fg",
						children: [/* @__PURE__ */ N(i, {
							size: 13,
							className: "mt-0.5 shrink-0"
						}), a]
					}),
					v != null && /* @__PURE__ */ N("div", {
						className: "pb-2",
						children: v
					}),
					te.length > 0 && /* @__PURE__ */ N(Rt, { changed: te }),
					c && /* @__PURE__ */ N(Bt, {
						onSend: oe,
						working: r,
						placeholder: x,
						context: m,
						mode: _,
						...l ? { onStop: l } : {},
						...h ? { onRemoveContext: h } : {},
						...g ? { model: g } : {}
					})
				]
			})
		]
	});
}
//#endregion
//#region src/components/agents/components/PolicyDecisionLog.tsx
function Jt({ decisions: t, className: n, maxItems: r = 50 }) {
	let i = t.slice(0, r);
	return /* @__PURE__ */ P("div", {
		className: e("border border-border rounded-lg overflow-hidden bg-surface", n),
		children: [/* @__PURE__ */ P("div", {
			className: "flex items-center justify-between px-3 py-2 border-b border-border bg-surface-panel",
			children: [/* @__PURE__ */ N("span", {
				className: "text-xs font-medium text-text-primary",
				children: "Policy Decisions"
			}), /* @__PURE__ */ P("span", {
				className: "text-[10px] text-text-tertiary",
				children: [t.length, " total"]
			})]
		}), i.length === 0 ? /* @__PURE__ */ N("div", {
			className: "px-3 py-6 text-center text-xs text-text-tertiary",
			children: "No decisions recorded"
		}) : /* @__PURE__ */ N("div", {
			className: "max-h-[250px] overflow-y-auto divide-y divide-border-subtle",
			children: i.map((t) => /* @__PURE__ */ P("div", {
				className: "flex items-center gap-2 px-3 py-2",
				children: [
					/* @__PURE__ */ N("span", {
						className: e("shrink-0 w-5 h-5 flex items-center justify-center rounded text-[10px] font-bold", t.decision === "allow" ? "bg-success-bg text-success-fg" : "bg-danger-bg text-danger-fg"),
						children: t.decision === "allow" ? "✓" : "✗"
					}),
					/* @__PURE__ */ P("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ P("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ N("span", {
									className: "text-[11px] font-medium text-text-primary truncate",
									children: t.action
								}),
								/* @__PURE__ */ N("span", {
									className: "text-[10px] text-text-tertiary",
									children: "on"
								}),
								/* @__PURE__ */ N("span", {
									className: "text-[11px] font-mono text-text-secondary truncate",
									children: t.resource
								})
							]
						}), /* @__PURE__ */ P("div", {
							className: "flex items-center gap-1.5 text-[10px] text-text-tertiary",
							children: [
								/* @__PURE__ */ P("span", { children: ["by ", t.principal] }),
								/* @__PURE__ */ N("span", { children: "·" }),
								/* @__PURE__ */ N("span", {
									className: "font-mono",
									children: t.policyId
								}),
								t.reason && /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N("span", { children: "·" }), /* @__PURE__ */ N("span", {
									className: "italic",
									children: t.reason
								})] })
							]
						})]
					}),
					/* @__PURE__ */ N("span", {
						className: "text-[10px] text-text-tertiary shrink-0",
						children: Yt(t.timestamp)
					})
				]
			}, t.id))
		})]
	});
}
function Yt(e) {
	try {
		let t = new Date(e);
		return `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}:${t.getSeconds().toString().padStart(2, "0")}`;
	} catch {
		return "";
	}
}
//#endregion
//#region src/components/agents/components/MemoryInspector.tsx
function Xt({ entries: t, className: n, onDelete: r }) {
	let [i, a] = j("all"), [o, s] = j(""), c = t.filter((e) => !(i !== "all" && e.scope !== i || o && !e.key.toLowerCase().includes(o.toLowerCase()) && !e.value.toLowerCase().includes(o.toLowerCase()))), l = t.filter((e) => e.scope === "session").length, u = t.filter((e) => e.scope === "long-term").length;
	return /* @__PURE__ */ P("div", {
		className: e("border border-border rounded-lg overflow-hidden bg-surface", n),
		children: [
			/* @__PURE__ */ P("div", {
				className: "flex items-center justify-between px-3 py-2 border-b border-border bg-surface-panel",
				children: [/* @__PURE__ */ N("span", {
					className: "text-xs font-medium text-text-primary",
					children: "Memory Inspector"
				}), /* @__PURE__ */ P("span", {
					className: "text-[10px] text-text-tertiary",
					children: [
						l,
						" session · ",
						u,
						" long-term"
					]
				})]
			}),
			/* @__PURE__ */ P("div", {
				className: "flex items-center gap-2 px-3 py-2 border-b border-border-subtle",
				children: [/* @__PURE__ */ N(m, {
					"aria-label": "Search keys/values",
					size: "sm",
					value: o,
					onChange: (e) => s(e.target.value),
					placeholder: "Search keys/values...",
					className: "flex-1 text-[11px]"
				}), /* @__PURE__ */ N("div", {
					className: "flex text-[10px] border border-border rounded overflow-hidden",
					children: [
						"all",
						"session",
						"long-term"
					].map((t) => /* @__PURE__ */ N("button", {
						"data-ui-part": "",
						className: e("px-2 py-0.5 transition-colors", i === t ? "bg-info text-white" : "text-neutral hover:bg-surface-hover"),
						onClick: () => a(t),
						children: t
					}, t))
				})]
			}),
			c.length === 0 ? /* @__PURE__ */ N("div", {
				className: "px-3 py-6 text-center text-xs text-text-tertiary",
				children: t.length === 0 ? "No memory entries" : "No matches"
			}) : /* @__PURE__ */ N("div", {
				className: "max-h-[300px] overflow-y-auto divide-y divide-border-subtle",
				children: c.map((t) => /* @__PURE__ */ P("div", {
					className: "px-3 py-2 group",
					children: [
						/* @__PURE__ */ P("div", {
							className: "flex items-center justify-between mb-0.5",
							children: [/* @__PURE__ */ P("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ N("span", {
										className: e("text-[9px] uppercase px-1 py-0.5 rounded font-medium", t.scope === "session" ? "bg-info-bg text-info-fg" : "bg-accent-bg text-accent-fg"),
										children: t.scope
									}),
									t.namespace && /* @__PURE__ */ P("span", {
										className: "text-[10px] text-text-tertiary font-mono",
										children: [t.namespace, "/"]
									}),
									/* @__PURE__ */ N("span", {
										className: "text-[11px] font-medium text-text-primary font-mono",
										children: t.key
									})
								]
							}), r && /* @__PURE__ */ N("button", {
								"data-ui-part": "",
								className: "text-[10px] text-danger-fg hover:text-danger-fg opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity",
								onClick: () => r(t.id),
								children: "delete"
							})]
						}),
						/* @__PURE__ */ N("pre", {
							className: "text-[11px] text-text-secondary font-mono whitespace-pre-wrap break-all max-h-[60px] overflow-y-auto",
							children: Zt(t.value)
						}),
						/* @__PURE__ */ P("div", {
							className: "flex items-center gap-2 mt-0.5 text-[10px] text-text-tertiary",
							children: [/* @__PURE__ */ P("span", { children: ["Created ", Qt(t.createdAt)] }), t.ttl && /* @__PURE__ */ P("span", { children: [
								"· TTL ",
								t.ttl,
								"s"
							] })]
						})
					]
				}, t.id))
			})
		]
	});
}
function Zt(e) {
	try {
		return JSON.stringify(JSON.parse(e), null, 2);
	} catch {
		return e;
	}
}
function Qt(e) {
	try {
		return new Date(e).toLocaleString(void 0, {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return e;
	}
}
//#endregion
export { ze as AgUiReasoningBlock, oe as AgentCard, le as AgentDetailPage, Ze as AgentDirectory, he as AgentFlowCanvas, _e as AgentFlowPage, Ge as AgentInvokePage, ce as AgentsDashboardPage, ie as AgentsLayout, H as AgentsProvider, qt as CodingAgentPanel, et as ConversationHistory, Se as EMPTY_AG_UI_CONVERSATION, se as GuardrailBadge, Xt as MemoryInspector, Jt as PolicyDecisionLog, We as StreamingChatPanel, Fe as ToolCallRenderer, S as TraceTimeline, Me as applyAgUiEvent, gt as changedFilesOf, ot as describeCodingStep, L as fixtureAgents, R as fixtureMetrics, V as fixtureTrace, it as partialToolArgs, Te as runningToolCallsOf, we as streamingTextOf, Ye as useA2ASession, Ne as useAgUiStream, qe as useAgentMetrics, Ke as useAgentRegistry, U as useAgentsContext };
