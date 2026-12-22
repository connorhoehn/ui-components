import { f as e } from "./Button-CNs6s-fA.js";
import { c as t } from "./Icons-189DcrPS.js";
import { t as n } from "./Banner-D4D3oJmY.js";
import { t as r } from "./MarkdownView-sFXCkgue.js";
import { t as i } from "./Input-CGBClXJ7.js";
import { n as a } from "./Avatar-DbK3VfHy.js";
import { i as o, s } from "./EstimateRow-DJ0DYcT0.js";
/* empty css               */
import { t as c } from "./TraceTimeline-iyDePJCL.js";
import { createContext as l, useCallback as u, useContext as d, useEffect as f, useId as p, useMemo as m, useRef as h, useState as g } from "react";
import { Fragment as _, jsx as v, jsxs as y } from "react/jsx-runtime";
import { Background as b, Controls as x, MarkerType as S, ReactFlow as C } from "@xyflow/react";
//#region src/components/agents/fixtures/agentsFixture.ts
var w = [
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
], T = [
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
], E = /* @__PURE__ */ new Date("2026-05-08T15:00:00Z");
function D(e) {
	let t = e.startTime ?? E.toISOString(), n = e.durationMs ?? 100, r = e.endTime ?? new Date(new Date(t).getTime() + n).toISOString();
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
var O = {
	traceId: "trace-001",
	rootSpanId: "span-root",
	agentId: "orgiq-supervisor",
	startedAt: E.toISOString(),
	totalDurationMs: 3200,
	spans: [
		D({
			spanId: "span-root",
			name: "supervisor.invoke",
			kind: "agent",
			durationMs: 3200
		}),
		D({
			spanId: "span-guard",
			parentSpanId: "span-root",
			name: "guardrail.evaluate",
			kind: "guardrail",
			durationMs: 120,
			startTime: new Date(E.getTime() + 50).toISOString()
		}),
		D({
			spanId: "span-route",
			parentSpanId: "span-root",
			name: "supervisor.route",
			kind: "internal",
			durationMs: 80,
			startTime: new Date(E.getTime() + 180).toISOString()
		}),
		D({
			spanId: "span-search",
			parentSpanId: "span-root",
			name: "search-agent.invoke",
			kind: "agent",
			durationMs: 2100,
			startTime: new Date(E.getTime() + 270).toISOString()
		}),
		D({
			spanId: "span-kb",
			parentSpanId: "span-search",
			name: "knowledge-base.retrieve",
			kind: "retrieval",
			durationMs: 450,
			startTime: new Date(E.getTime() + 300).toISOString()
		}),
		D({
			spanId: "span-llm",
			parentSpanId: "span-search",
			name: "bedrock.invoke_model",
			kind: "llm",
			durationMs: 1400,
			startTime: new Date(E.getTime() + 800).toISOString()
		}),
		D({
			spanId: "span-graph",
			parentSpanId: "span-search",
			name: "neptune.execute_query",
			kind: "tool",
			durationMs: 200,
			startTime: new Date(E.getTime() + 2250).toISOString()
		}),
		D({
			spanId: "span-summary",
			parentSpanId: "span-root",
			name: "supervisor.summarize",
			kind: "llm",
			durationMs: 700,
			startTime: new Date(E.getTime() + 2450).toISOString()
		})
	]
}, k = l(null);
function A({ children: e, agents: t, metrics: n, baseUrl: r }) {
	let [i, a] = g(t ?? w), [o, s] = g(n ?? T), [c, l] = g([]), [d, p] = g([]), [_, y] = g(null), [b, x] = g(t ? "provided" : "fixture"), [S, C] = g(n ? "provided" : "fixture"), [E, D] = g(!1), [O, A] = g(null), j = h(0);
	f(() => {
		t && (a(t), x("provided"));
	}, [t]), f(() => {
		n && (s(n), C("provided"));
	}, [n]);
	let M = u(async () => {
		if (!r || t && n) return;
		let e = ++j.current, i = () => j.current === e;
		D(!0), A(null);
		let o = async (e) => {
			let t = await fetch(`${r}${e}`);
			if (!t.ok) throw Error(`HTTP ${t.status}`);
			return await t.json();
		}, c = [];
		if (!t) try {
			let e = await o("/agents");
			i() && (a(e), x("remote"));
		} catch (e) {
			c.push(e instanceof Error ? e.message : "Failed to fetch agents");
		}
		if (!n) try {
			let e = await o("/agents/metrics");
			i() && (s(e), C("remote"));
		} catch (e) {
			c.push(e instanceof Error ? e.message : "Failed to fetch metrics");
		}
		i() && (c.length > 0 && A(c.join("; ")), D(!1));
	}, [
		r,
		t,
		n
	]);
	f(() => (M(), () => {
		j.current += 1;
	}), [M]);
	let N = u(() => {
		if (r) {
			M();
			return;
		}
		a(t ?? w), s(n ?? T), x(t ? "provided" : "fixture"), C(n ? "provided" : "fixture");
	}, [
		r,
		M,
		t,
		n
	]), P = u((e) => {
		y(e);
	}, []), F = u((e) => i.find((t) => t.id === e), [i]), I = u((e) => o.find((t) => t.agentId === e), [o]), L = m(() => ({
		agents: i,
		metrics: o,
		sessions: c,
		a2aSessions: d,
		selectedAgentId: _,
		selectAgent: P,
		refreshAgents: N,
		getAgent: F,
		getMetrics: I,
		agentsSource: b,
		metricsSource: S,
		isLoading: E,
		error: O
	}), [
		i,
		o,
		c,
		d,
		_,
		P,
		N,
		F,
		I,
		b,
		S,
		E,
		O
	]);
	return /* @__PURE__ */ v(k.Provider, {
		value: L,
		children: e
	});
}
function j() {
	let e = d(k);
	if (!e) throw Error("useAgentsContext must be used within AgentsProvider");
	return e;
}
//#endregion
//#region src/components/agents/AgentsLayout.tsx
function M({ children: e, agents: t, metrics: n, baseUrl: r }) {
	return /* @__PURE__ */ v(A, {
		agents: t,
		metrics: n,
		baseUrl: r,
		children: /* @__PURE__ */ v("div", {
			className: "flex flex-col h-full",
			children: e
		})
	});
}
//#endregion
//#region src/components/agents/components/AgentCard.tsx
var N = {
	healthy: "bg-success-bg text-success-fg",
	degraded: "bg-warning-bg text-warning-fg",
	offline: "bg-danger-bg text-danger-fg",
	deploying: "bg-info-bg text-info-fg"
}, P = {
	healthy: "bg-success",
	degraded: "bg-warning",
	offline: "bg-danger",
	deploying: "bg-info"
};
function F({ agent: t, metrics: n, selected: r, onClick: i }) {
	return /* @__PURE__ */ y(i ? "button" : "div", {
		type: i ? "button" : void 0,
		className: e("flex flex-col w-full text-left font-[inherit] border rounded-lg transition-all overflow-hidden", i && "cursor-pointer hover:shadow-sm", r ? "border-info bg-info-bg/50 shadow-sm" : e("border-border bg-surface", i && "hover:border-border-emphasis")),
		onClick: i,
		children: [/* @__PURE__ */ v("div", {
			className: e("flex items-center justify-end px-3 py-1.5", t.status === "healthy" && "bg-success-bg", t.status === "degraded" && "bg-warning-bg", t.status === "offline" && "bg-danger-bg", t.status === "deploying" && "bg-info-bg"),
			children: /* @__PURE__ */ y("span", {
				className: e("inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full", N[t.status]),
				children: [/* @__PURE__ */ v("span", { className: e("w-1.5 h-1.5 rounded-full", P[t.status]) }), t.status]
			})
		}), /* @__PURE__ */ y("div", {
			className: "p-4 pt-3",
			children: [
				/* @__PURE__ */ y("div", {
					className: "flex items-center gap-2 mb-1",
					children: [/* @__PURE__ */ v("span", {
						className: "text-lg shrink-0",
						children: "🤖"
					}), /* @__PURE__ */ y("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ v("div", {
							className: "font-medium text-sm text-text-primary truncate",
							children: t.name
						}), /* @__PURE__ */ v("div", {
							className: "text-xs text-neutral font-mono truncate",
							children: t.id
						})]
					})]
				}),
				t.description && /* @__PURE__ */ v("p", {
					className: "text-xs text-text-secondary mb-3 line-clamp-2",
					children: t.description
				}),
				/* @__PURE__ */ y("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-neutral",
					children: [
						/* @__PURE__ */ v("span", {
							className: "font-mono uppercase text-[10px] px-1.5 py-0.5 bg-surface-hover rounded shrink-0",
							children: t.protocol
						}),
						/* @__PURE__ */ v("span", {
							className: "truncate",
							children: t.model
						}),
						n && /* @__PURE__ */ y(_, { children: [
							/* @__PURE__ */ v("span", {
								className: "text-text-disabled",
								children: "|"
							}),
							/* @__PURE__ */ y("span", {
								className: "shrink-0",
								children: [n.invocationsLast24h, " inv/24h"]
							}),
							/* @__PURE__ */ y("span", {
								className: "shrink-0",
								children: [n.avgLatencyMs, "ms avg"]
							})
						] }),
						!n && t.avgLatencyMs != null && /* @__PURE__ */ y(_, { children: [
							/* @__PURE__ */ v("span", {
								className: "text-text-disabled",
								children: "|"
							}),
							/* @__PURE__ */ y("span", {
								className: "shrink-0",
								children: [t.invocationsLast24h ?? 0, " inv/24h"]
							}),
							/* @__PURE__ */ y("span", {
								className: "shrink-0",
								children: [t.avgLatencyMs, "ms avg"]
							})
						] })
					]
				}),
				t.tools.length > 0 && /* @__PURE__ */ y("div", {
					className: "flex flex-wrap gap-1 mt-2",
					children: [t.tools.slice(0, 4).map((e) => /* @__PURE__ */ v("span", {
						className: "text-[10px] px-1.5 py-0.5 bg-surface-hover text-text-secondary rounded font-mono",
						children: e
					}, e)), t.tools.length > 4 && /* @__PURE__ */ y("span", {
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
function I({ guardrails: t, className: n, compact: r }) {
	return t.length === 0 ? /* @__PURE__ */ v("span", {
		className: e("text-[10px] text-text-tertiary italic", n),
		children: "No guardrails"
	}) : r ? /* @__PURE__ */ y("span", {
		className: e("inline-flex items-center gap-1 text-[10px]", n),
		children: [/* @__PURE__ */ v("span", {
			className: "text-warning-fg",
			children: "🛡️"
		}), /* @__PURE__ */ v("span", {
			className: "text-text-secondary",
			children: t.length
		})]
	}) : /* @__PURE__ */ v("div", {
		className: e("flex flex-wrap gap-1", n),
		children: t.map((e) => /* @__PURE__ */ y("span", {
			className: "inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 bg-warning-bg border border-warning-border text-warning-fg rounded font-mono",
			children: ["🛡️ ", e]
		}, e))
	});
}
//#endregion
//#region src/components/agents/AgentsDashboardPage.tsx
function L({ onAgentClick: t, className: r }) {
	let { agents: i, metrics: a, agentsSource: o, metricsSource: s, error: c } = j(), l = o === "fixture" || s === "fixture", u = i.filter((e) => e.status === "healthy").length, d = i.filter((e) => e.status === "degraded").length, f = i.filter((e) => e.status === "offline").length, p = i.reduce((e, t) => e + (t.invocationsLast24h ?? 0), 0), m = i.filter((e) => e.avgLatencyMs).length > 0 ? Math.round(i.reduce((e, t) => e + (t.avgLatencyMs ?? 0), 0) / i.filter((e) => e.avgLatencyMs).length) : 0, h = [...new Set(i.flatMap((e) => e.guardrails))];
	return /* @__PURE__ */ y("div", {
		className: e("space-y-6", r),
		children: [
			l && /* @__PURE__ */ v(n, {
				variant: "warning",
				title: "Sample data",
				"data-testid": "agents-fixture-banner",
				children: c ? `The agent registry could not be reached (${c}). The figures below are built-in sample data, not your fleet.` : "No agent registry is configured, so the figures below are built-in sample data, not your fleet."
			}),
			/* @__PURE__ */ y("div", {
				className: "grid grid-cols-2 md:grid-cols-5 gap-3",
				children: [
					/* @__PURE__ */ v(R, {
						label: "Total Agents",
						value: i.length
					}),
					/* @__PURE__ */ v(R, {
						label: "Healthy",
						value: u,
						color: "emerald"
					}),
					/* @__PURE__ */ v(R, {
						label: "Degraded",
						value: d,
						color: "amber"
					}),
					/* @__PURE__ */ v(R, {
						label: "Offline",
						value: f,
						color: "red"
					}),
					/* @__PURE__ */ v(R, {
						label: "Invocations (24h)",
						value: p
					})
				]
			}),
			/* @__PURE__ */ y("div", {
				className: "flex items-center justify-between px-1",
				children: [/* @__PURE__ */ y("div", {
					className: "text-xs text-neutral",
					children: [
						"Avg latency: ",
						/* @__PURE__ */ y("span", {
							className: "font-medium text-text-primary",
							children: [m, "ms"]
						}),
						" · ",
						"Metrics tracked: ",
						/* @__PURE__ */ y("span", {
							className: "font-medium text-text-primary",
							children: [a.length, " agents"]
						})
					]
				}), /* @__PURE__ */ v(I, { guardrails: h })]
			}),
			/* @__PURE__ */ v("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
				children: i.map((e) => /* @__PURE__ */ v(F, {
					agent: e,
					metrics: a.find((t) => t.agentId === e.id),
					onClick: () => t?.(e.id)
				}, e.id))
			})
		]
	});
}
function R({ label: t, value: n, color: r }) {
	return /* @__PURE__ */ y("div", {
		className: "border border-border rounded-lg p-3 bg-surface",
		children: [/* @__PURE__ */ v("div", {
			className: "text-[10px] uppercase text-text-tertiary mb-1",
			children: t
		}), /* @__PURE__ */ v("div", {
			className: e("text-xl font-semibold", r === "emerald" ? "text-success-fg" : r === "amber" ? "text-warning-fg" : r === "red" ? "text-danger-fg" : "text-text-primary"),
			children: n
		})]
	});
}
//#endregion
//#region src/components/agents/AgentDetailPage.tsx
function ee({ agentId: t, trace: n, onBack: r, className: i }) {
	let { getAgent: a, getMetrics: o } = j(), s = a(t), l = o(t);
	return s ? /* @__PURE__ */ y("div", {
		className: e("space-y-6", i),
		children: [
			/* @__PURE__ */ y("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ y("div", { children: [
					r && /* @__PURE__ */ v("button", {
						"data-ui-part": "",
						className: "text-xs text-info-fg hover:underline mb-2 block",
						onClick: r,
						children: "← Back"
					}),
					/* @__PURE__ */ y("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ v("span", {
							className: "text-2xl",
							children: "🤖"
						}), /* @__PURE__ */ y("div", { children: [/* @__PURE__ */ v("h2", {
							className: "text-lg font-semibold text-text-primary",
							children: s.name
						}), /* @__PURE__ */ v("div", {
							className: "text-xs text-neutral font-mono",
							children: s.id
						})] })]
					}),
					s.description && /* @__PURE__ */ v("p", {
						className: "text-sm text-text-secondary mt-2",
						children: s.description
					})
				] }), /* @__PURE__ */ v(ne, { status: s.status })]
			}),
			/* @__PURE__ */ y("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					/* @__PURE__ */ y(z, {
						title: "Configuration",
						children: [
							/* @__PURE__ */ v(B, {
								label: "Protocol",
								value: s.protocol ? s.protocol.toUpperCase() : "—"
							}),
							/* @__PURE__ */ v(B, {
								label: "Model",
								value: s.model
							}),
							/* @__PURE__ */ v(B, {
								label: "Endpoint",
								value: s.endpoint,
								mono: !0
							})
						]
					}),
					/* @__PURE__ */ v(z, {
						title: "Tools",
						children: /* @__PURE__ */ v("div", {
							className: "flex flex-wrap gap-1",
							children: (Array.isArray(s.tools) ? s.tools : []).map((e) => /* @__PURE__ */ v("span", {
								className: "text-[11px] px-2 py-0.5 bg-surface-hover rounded font-mono text-text-primary",
								children: e
							}, e))
						})
					}),
					/* @__PURE__ */ v(z, {
						title: "Guardrails",
						children: /* @__PURE__ */ v(I, { guardrails: s.guardrails })
					}),
					l && /* @__PURE__ */ y(z, {
						title: "Metrics (24h)",
						children: [
							/* @__PURE__ */ v(B, {
								label: "Invocations",
								value: String(l.invocationsLast24h)
							}),
							/* @__PURE__ */ v(B, {
								label: "Errors",
								value: String(l.errorsLast24h)
							}),
							/* @__PURE__ */ v(B, {
								label: "Avg Latency",
								value: `${l.avgLatencyMs}ms`
							}),
							/* @__PURE__ */ v(B, {
								label: "P99 Latency",
								value: `${l.p99LatencyMs}ms`
							}),
							/* @__PURE__ */ v(B, {
								label: "Tokens In",
								value: te(l.tokensInLast24h)
							}),
							/* @__PURE__ */ v(B, {
								label: "Tokens Out",
								value: te(l.tokensOutLast24h)
							}),
							/* @__PURE__ */ v(B, {
								label: "Guardrail Blocks",
								value: String(l.guardrailBlocksLast24h)
							})
						]
					})
				]
			}),
			n && /* @__PURE__ */ y("div", { children: [/* @__PURE__ */ v("h3", {
				className: "text-sm font-medium text-text-primary mb-2",
				children: "Recent Trace"
			}), /* @__PURE__ */ v(c, { trace: n })] })
		]
	}) : /* @__PURE__ */ y("div", {
		className: e("text-center py-12", i),
		children: [/* @__PURE__ */ y("div", {
			className: "text-text-tertiary text-sm",
			children: ["Agent not found: ", t]
		}), r && /* @__PURE__ */ v("button", {
			"data-ui-part": "",
			className: "mt-2 text-xs text-info-fg hover:underline",
			onClick: r,
			children: "Back to dashboard"
		})]
	});
}
function te(e) {
	return typeof e == "number" && Number.isFinite(e) ? e.toLocaleString() : "—";
}
function ne({ status: t }) {
	return /* @__PURE__ */ v("span", {
		className: e("text-xs font-medium px-2.5 py-1 rounded-full", {
			healthy: "bg-success-bg text-success-fg",
			degraded: "bg-warning-bg text-warning-fg",
			offline: "bg-danger-bg text-danger-fg",
			deploying: "bg-info-bg text-info-fg"
		}[t] ?? "bg-surface-hover text-text-primary"),
		children: t
	});
}
function z({ title: e, children: t }) {
	return /* @__PURE__ */ y("div", {
		className: "border border-border rounded-lg p-4 bg-surface",
		children: [/* @__PURE__ */ v("h4", {
			className: "text-xs font-medium text-neutral uppercase mb-3",
			children: e
		}), t]
	});
}
function B({ label: t, value: n, mono: r }) {
	return /* @__PURE__ */ y("div", {
		className: "flex items-baseline justify-between py-1 text-[12px]",
		children: [/* @__PURE__ */ v("span", {
			className: "text-neutral",
			children: t
		}), /* @__PURE__ */ v("span", {
			className: e("text-text-primary", r && "font-mono text-[11px] break-all text-right max-w-[60%]"),
			children: n
		})]
	});
}
//#endregion
//#region src/components/agents/components/AgentFlowCanvas.tsx
function re(e, t) {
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
function ie(e, t) {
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
				type: S.ArrowClosed,
				width: 16,
				height: 16,
				color: r ? "var(--color-info)" : "var(--color-text-tertiary)"
			}
		};
	});
}
var ae = [];
function V({ agents: t, edges: n = ae, onAgentClick: r, className: i }) {
	let a = m(() => re(t, n), [t, n]), o = m(() => ie(n, t), [n, t]);
	return /* @__PURE__ */ v("div", {
		className: e("w-full h-[500px]", i),
		children: /* @__PURE__ */ y(C, {
			nodes: a,
			edges: o,
			onNodeClick: (e, t) => {
				r?.(t.id);
			},
			fitView: !0,
			fitViewOptions: { padding: .3 },
			proOptions: { hideAttribution: !0 },
			children: [/* @__PURE__ */ v(b, {
				gap: 20,
				size: 1,
				color: "var(--color-border)"
			}), /* @__PURE__ */ v(x, { showInteractive: !1 })]
		})
	});
}
//#endregion
//#region src/components/agents/AgentFlowPage.tsx
var oe = [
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
function se({ edges: t = oe, onAgentClick: n, className: r }) {
	let { agents: i } = j(), a = i.filter((e) => e.protocol === "a2a"), o = i.filter((e) => e.protocol === "direct");
	return /* @__PURE__ */ y("div", {
		className: e("space-y-4", r),
		children: [/* @__PURE__ */ y("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ y("div", { children: [/* @__PURE__ */ v("h2", {
				className: "text-lg font-semibold text-text-primary",
				children: "Agent Flow (A2A)"
			}), /* @__PURE__ */ y("p", {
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
			})] }), /* @__PURE__ */ y("div", {
				className: "flex items-center gap-3 text-[10px] text-neutral",
				children: [/* @__PURE__ */ y("span", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ v("span", { className: "w-3 h-0.5 bg-info inline-block" }), " A2A (animated)"]
				}), /* @__PURE__ */ y("span", {
					className: "flex items-center gap-1",
					children: [/* @__PURE__ */ v("span", { className: "w-3 h-0.5 bg-surface-emphasis inline-block" }), " Direct"]
				})]
			})]
		}), /* @__PURE__ */ v("div", {
			className: "border border-border rounded-lg overflow-hidden",
			children: /* @__PURE__ */ v(V, {
				agents: i,
				edges: t,
				onAgentClick: n
			})
		})]
	});
}
//#endregion
//#region src/components/agents/jsonPatch.ts
function H(e, t) {
	let n = e;
	for (let e of t) {
		if (typeof n != "object" || !n) return;
		n = n[e];
	}
	return n;
}
function U(e, t, n) {
	if (t.length === 0) return n;
	let r = Array.isArray(e) ? [...e] : { ...e }, i = t[0];
	return r[i] = t.length === 1 ? n : U(r[i], t.slice(1), n), r;
}
function W(e, t) {
	if (t.length === 0) return;
	let n = Array.isArray(e) ? [...e] : { ...e };
	return t.length === 1 ? delete n[t[0]] : n[t[0]] = W(n[t[0]], t.slice(1)), n;
}
function G(e) {
	return !e || e === "/" ? [] : e.replace(/^\//, "").split("/").map((e) => e.replace(/~1/g, "/").replace(/~0/g, "~"));
}
function ce(e, t) {
	let n = e;
	for (let e of t) try {
		let t = G(e.path);
		switch (e.op) {
			case "add":
			case "replace":
				n = U(n, t, e.value);
				break;
			case "remove":
				n = W(n, t);
				break;
			case "copy": {
				let r = G(e.from ?? "");
				n = U(n, t, H(n, r));
				break;
			}
			case "move": {
				let r = G(e.from ?? ""), i = H(n, r);
				n = W(n, r), n = U(n, t, i);
				break;
			}
			case "test": {
				let r = H(n, t);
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
var K = {
	messages: [],
	openMessageId: null,
	state: void 0,
	threadId: null,
	runId: null,
	isStreaming: !1,
	error: null
};
function q() {
	return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function J({ messages: e, openMessageId: t }) {
	return e.find((e) => e.id === t)?.content ?? "";
}
function Y({ messages: e }) {
	return e.flatMap((e) => e.toolCalls.filter((e) => e.status === "streaming"));
}
var X = (e, t, n) => t === null ? e : {
	...e,
	messages: e.messages.map((e) => e.id === t ? n(e) : e)
}, Z = (e, t, n) => ({
	...e,
	messages: e.messages.map((e) => e.toolCalls.some((e) => e.id === t) ? {
		...e,
		toolCalls: e.toolCalls.map((e) => e.id === t ? n(e) : e)
	} : e)
});
function Q({ messages: e, openMessageId: t }, n) {
	let r = e.find((e) => e.id === n);
	return r ? r.isStreaming ? r.id : null : t;
}
var le = (e, t, n) => X(e, t, (e) => ({
	...e,
	content: e.content + n
})), ue = (e, t) => ({
	...X(e, t, (e) => ({
		...e,
		isStreaming: !1
	})),
	openMessageId: e.openMessageId === t ? null : e.openMessageId
});
function $(e, t = Date.now()) {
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
function de(e, t) {
	return {
		...e,
		messages: t,
		openMessageId: t.filter((e) => e.isStreaming).at(-1)?.id ?? null
	};
}
function fe(e, t, n, r) {
	let i = e.messages.find((e) => e.id === t);
	return i && (i.isStreaming || i.content !== "") ? e : {
		...e,
		openMessageId: t,
		messages: i ? e.messages.map((e) => e === i ? {
			...e,
			isStreaming: !0
		} : e) : [...e.messages, {
			id: t,
			role: n,
			...r ? { name: r } : {},
			content: "",
			isStreaming: !0,
			toolCalls: []
		}]
	};
}
function pe(e, t) {
	let { messages: n, openMessageId: r } = e;
	if (n.some((e) => e.toolCalls.some((e) => e.id === t.id))) return e;
	let i = n.at(-1), a = n.find((e) => e.id === t.parentMessageId) ?? n.find((e) => e.id === r) ?? (t.parentMessageId === void 0 && i?.role === "assistant" ? i : void 0);
	return a ? X(e, a.id, (e) => ({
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
function me(e) {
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
function he(e, t) {
	let n = t.timestamp ?? Date.now();
	switch (t.type) {
		case "RUN_STARTED": return {
			...e,
			threadId: t.threadId,
			runId: t.runId,
			isStreaming: !0,
			error: null
		};
		case "RUN_FINISHED": return $(e, n);
		case "RUN_ERROR": return {
			...$(e, n),
			error: t.message
		};
		case "TEXT_MESSAGE_START": return fe(e, t.messageId ?? q(), t.role, t.name);
		case "TEXT_MESSAGE_CONTENT": return le(e, Q(e, t.messageId), t.delta);
		case "TEXT_MESSAGE_END": return ue(e, Q(e, t.messageId));
		case "TEXT_MESSAGE_CHUNK": {
			let n = t.messageId ?? e.openMessageId ?? q(), r = n === e.openMessageId ? e : fe(ue(e, e.openMessageId), n, t.role ?? "assistant");
			return t.delta ? le(r, Q(r, n), t.delta) : r;
		}
		case "TOOL_CALL_START": return pe(e, {
			id: t.toolCallId,
			name: t.toolCallName,
			args: "",
			status: "streaming",
			startedAt: n,
			parentMessageId: t.parentMessageId
		});
		case "TOOL_CALL_ARGS": return Z(e, t.toolCallId, (e) => e.status === "streaming" ? {
			...e,
			args: e.args + t.delta
		} : e);
		case "TOOL_CALL_END": return Z(e, t.toolCallId, (e) => e.status === "streaming" ? {
			...e,
			status: "completed",
			endedAt: n
		} : e);
		case "TOOL_CALL_RESULT": return Z(e, t.toolCallId, (e) => ({
			...e,
			...e.status === "streaming" ? {
				status: "completed",
				endedAt: n
			} : null,
			result: t.content,
			...me(t.content)
		}));
		case "TOOL_CALL_CHUNK": {
			let { toolCallId: r, toolCallName: i, delta: a = "" } = t;
			return r ? Z(i ? pe(e, {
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
			state: ce(e.state, t.delta)
		};
		case "MESSAGES_SNAPSHOT": return de(e, t.messages);
		case "REASONING_MESSAGE_START": return X(e, Q(e, t.messageId), (e) => ({
			...e,
			reasoning: ""
		}));
		case "REASONING_MESSAGE_CONTENT": return X(e, Q(e, t.messageId), (e) => ({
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
function ge({ url: e, threadId: t, headers: n, extraBody: r, onEvent: i }) {
	let [a, o] = g(() => ({
		...K,
		threadId: t ?? null
	})), s = h(a), c = u((e) => {
		s.current = e(s.current), o(s.current);
	}, []), l = h(null), d = h(!1), p = u((e) => {
		i?.(e), (e.type === "RUN_FINISHED" || e.type === "RUN_ERROR") && (d.current = !0), c((t) => he(t, e));
	}, [i, c]), _ = u((e) => {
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
	}, []), v = u(() => {
		l.current?.abort(), l.current = null, c((e) => $(e));
	}, [c]), y = u(async (t, i) => {
		l.current?.abort();
		let a = $(s.current), o = a.threadId, u = new AbortController();
		l.current = u, d.current = !1;
		let f = {
			id: q(),
			role: "user",
			content: t,
			isStreaming: !1,
			toolCalls: []
		};
		c(() => ({
			...a,
			error: null,
			isStreaming: !0,
			messages: [...a.messages, f]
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
				signal: u.signal
			});
			if (!a.ok) throw Error(`HTTP ${a.status}: ${a.statusText}`);
			let f = a.body?.getReader();
			if (!f) throw Error("No response body");
			let m = new TextDecoder(), h = "";
			for (;;) {
				let { done: e, value: t } = await f.read();
				if (e) break;
				h += m.decode(t, { stream: !0 });
				let n = h.lastIndexOf("\n\n");
				if (n !== -1) {
					let e = h.slice(0, n + 2);
					h = h.slice(n + 2);
					for (let t of _(e)) p(t);
				}
			}
			if (h.trim()) for (let e of _(h + "\n\n")) p(e);
			if (l.current === u) {
				let e = !d.current && s.current.openMessageId !== null;
				c((t) => ({
					...$(t),
					error: e ? "Stream ended before the response was complete" : t.error
				}));
			}
		} catch (e) {
			if (e instanceof Error && e.name === "AbortError") return;
			let t = e instanceof Error ? e.message : "Stream failed";
			c((e) => ({
				...$(e),
				error: t
			}));
		}
	}, [
		e,
		n,
		r,
		_,
		p,
		c
	]), b = u((e, t) => {
		v(), d.current = !1, c((n) => de({
			...n,
			threadId: e,
			runId: null,
			error: null
		}, t));
	}, [v, c]), x = u(() => {
		l.current?.abort(), l.current = null, d.current = !1, c(() => K);
	}, [c]);
	return f(() => () => l.current?.abort(), []), {
		messages: a.messages,
		streamingText: J(a),
		activeToolCalls: m(() => Y(a), [a]),
		state: a.state,
		threadId: a.threadId,
		runId: a.runId,
		isStreaming: a.isStreaming,
		error: a.error,
		sendMessage: y,
		cancelStream: v,
		reset: x,
		loadHistory: b
	};
}
//#endregion
//#region src/components/agents/components/ToolCallRenderer.tsx
var _e = {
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
function ve({ toolCall: t, summary: n, className: r }) {
	let [i, a] = g(!1), s = p(), c = t.endedAt == null ? null : t.endedAt - t.startedAt, l = _e[t.refusal === void 0 ? t.status : "refused"], u = t.refusal ?? t.failure;
	return /* @__PURE__ */ y("div", {
		className: e("border rounded text-xs overflow-hidden", l.box, r),
		children: [
			/* @__PURE__ */ y("button", {
				"data-ui-part": "",
				type: "button",
				"aria-expanded": i,
				"aria-controls": i ? s : void 0,
				className: "flex items-center gap-2 w-full px-2 py-1.5 text-left hover:bg-surface-hover/50 transition-colors",
				onClick: () => a(!i),
				children: [
					/* @__PURE__ */ v("span", {
						role: "img",
						"aria-label": l.word,
						title: l.word,
						className: e("w-3 shrink-0 text-center", l.mark),
						children: l.icon
					}),
					/* @__PURE__ */ v("span", {
						className: e("min-w-0 truncate text-text-primary font-medium", n === void 0 && "font-mono"),
						children: n ?? t.name
					}),
					c != null && /* @__PURE__ */ v("span", {
						className: "text-text-tertiary ml-auto shrink-0 tabular-nums",
						children: c < 1e3 ? `${c}ms` : o(c)
					}),
					/* @__PURE__ */ v("span", {
						"aria-hidden": "true",
						className: e("text-text-tertiary shrink-0", c == null && "ml-auto"),
						children: i ? "▾" : "▸"
					})
				]
			}),
			u !== void 0 && /* @__PURE__ */ v("p", {
				className: "m-0 pb-1.5 pl-7 pr-2 text-text-secondary",
				children: u
			}),
			i && /* @__PURE__ */ y("div", {
				id: s,
				className: "px-2 pb-2 space-y-1 border-t border-border-subtle font-mono",
				children: [
					n !== void 0 && /* @__PURE__ */ v("div", {
						className: "mt-1 text-text-secondary",
						children: t.name
					}),
					t.args && /* @__PURE__ */ v(ye, {
						label: "args",
						children: be(t.args)
					}),
					t.result != null && /* @__PURE__ */ v(ye, {
						label: "result",
						children: xe(t.result)
					})
				]
			})
		]
	});
}
function ye({ label: e, children: t }) {
	return /* @__PURE__ */ y("div", { children: [/* @__PURE__ */ v("div", {
		className: "text-[10px] text-text-tertiary uppercase mt-1",
		children: e
	}), /* @__PURE__ */ v("pre", {
		className: "text-[11px] text-text-secondary whitespace-pre-wrap break-all max-h-[100px] overflow-y-auto",
		children: t
	})] });
}
function be(e) {
	try {
		return JSON.stringify(JSON.parse(e), null, 2);
	} catch {
		return e;
	}
}
function xe(e) {
	if (typeof e == "string") return be(e);
	try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
}
//#endregion
//#region src/components/agents/components/AgUiReasoningBlock.tsx
function Se({ reasoning: t, isStreaming: n = !1, defaultOpen: r = !1, className: i }) {
	let [a, o] = g(r);
	if (!t || !t.trim()) return null;
	let s = t.split(/\s+/).filter(Boolean).length;
	return /* @__PURE__ */ y("div", {
		className: e("border border-dashed border-border-emphasis py-2 px-2.5 rounded max-w-full mb-1.5", i),
		children: [/* @__PURE__ */ y("button", {
			"data-ui-part": "",
			type: "button",
			onClick: () => o((e) => !e),
			className: "flex items-center w-full bg-transparent border-none p-0 cursor-pointer gap-1.5 text-left",
			children: [
				/* @__PURE__ */ v("span", {
					className: "text-[10px] text-text-secondary select-none leading-none w-3 inline-block shrink-0",
					children: a ? "▾" : "▸"
				}),
				/* @__PURE__ */ v("span", {
					className: "text-[12px] font-medium text-text-primary flex-1 select-none",
					children: n ? "Thinking…" : "Reasoning"
				}),
				/* @__PURE__ */ y("span", {
					className: "text-[11px] text-text-tertiary bg-surface border border-border rounded-[10px] py-px px-[7px] select-none shrink-0",
					children: [s, " tok"]
				})
			]
		}), a && /* @__PURE__ */ v("div", {
			className: "max-h-[240px] overflow-y-auto pt-2",
			children: /* @__PURE__ */ y("pre", {
				className: "m-0 font-[inherit] text-[12px] text-text-secondary whitespace-pre-wrap break-words leading-[1.6]",
				children: [t, n && /* @__PURE__ */ v("span", { className: "inline-block w-1.5 h-1.5 rounded-full bg-text-secondary ml-1 align-middle [animation:agui-reasoning-pulse_1.4s_ease-in-out_infinite]" })]
			})
		})]
	});
}
//#endregion
//#region src/components/agents/components/StreamingChatPanel.tsx
var Ce = 28, we = "mt-1 py-2 px-3 text-sm text-text-primary leading-normal break-words", Te = ({ text: t, more: n }) => /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ v(r, {
	scale: "sm",
	className: e("[&>*:last-child]:mb-0", n && "inline [&>p:last-child]:inline"),
	markdown: t
}), n && /* @__PURE__ */ v("span", {
	className: "inline-block animate-pulse ml-0.5 text-info-fg",
	children: "▊"
})] }), Ee = 48;
function De({ messages: n, isStreaming: r, streamingText: i = "", activeToolCalls: o = [], error: c, onSend: l, onCancel: u, placeholder: d = "Send a message to the agent...", title: p = "Agent Chat", agentName: _ = "Agent", personName: b = "You", fill: x = !1, aboveComposer: S, describeToolCall: C, className: w }) {
	let [T, E] = g(""), D = h(null), O = h(null), k = m(() => new Set(n.flatMap((e) => e.toolCalls.map((e) => e.id))), [n]), A = m(() => o.filter((e) => !k.has(e.id)), [o, k]), j = h(!0), M = () => {
		let e = D.current;
		e && (j.current = e.scrollHeight - e.scrollTop - e.clientHeight < Ee);
	};
	f(() => {
		D.current && j.current && (D.current.scrollTop = D.current.scrollHeight);
	}, [
		n,
		o,
		i
	]);
	let N = h(!1);
	f(() => {
		r || !N.current || (N.current = !1, document.activeElement === document.body && O.current?.querySelector("textarea")?.focus());
	}, [r]);
	function P() {
		let e = T.trim();
		!e || r || !l || (j.current = !0, N.current = !0, l(e), E(""));
	}
	let F = /* @__PURE__ */ v(a, {
		name: _,
		icon: /* @__PURE__ */ v(t, {}),
		tone: "accent",
		size: Ce,
		showTitle: !1
	}), I = (e) => e.role === "user" ? e.name ?? b : _, L = (e) => /* @__PURE__ */ v("div", {
		className: "mt-1.5 flex flex-col gap-1",
		children: e.map((e) => /* @__PURE__ */ v(ve, {
			toolCall: e,
			summary: C?.(e)
		}, e.id))
	});
	return /* @__PURE__ */ y("div", {
		className: e("flex flex-col border border-border rounded-lg bg-surface overflow-hidden", x && "h-full min-h-0", w),
		children: [
			/* @__PURE__ */ y("div", {
				className: "px-4 py-3 border-b border-border flex items-center justify-between",
				children: [/* @__PURE__ */ v("span", {
					className: "font-semibold text-sm text-text-primary",
					children: p
				}), r && /* @__PURE__ */ y("span", {
					className: "flex items-center gap-1.5 text-xs text-info-fg",
					children: [/* @__PURE__ */ v("span", { className: "w-1.5 h-1.5 rounded-full bg-info animate-pulse" }), "Streaming"]
				})]
			}),
			/* @__PURE__ */ y("div", {
				ref: D,
				onScroll: M,
				className: e("flex-1 overflow-y-auto p-4 flex flex-col gap-4", x ? "min-h-0" : "min-h-[300px] max-h-[500px]"),
				children: [
					n.length === 0 && !r && /* @__PURE__ */ v("div", {
						className: "text-sm text-text-tertiary text-center mt-[60px]",
						children: "Messages will appear here as you interact with the agent..."
					}),
					n.map((t, i) => {
						let o = t.role === "user", s = I(t), c = n[i - 1], l = !!c && c.role === "user" === o && I(c) === s;
						return /* @__PURE__ */ y("div", {
							className: e("flex gap-2.5", l && "-mt-2"),
							children: [/* @__PURE__ */ v("div", {
								className: "w-7 shrink-0",
								children: !l && (o ? /* @__PURE__ */ v(a, {
									name: s,
									size: Ce,
									showTitle: !1
								}) : F)
							}), /* @__PURE__ */ y("div", {
								className: "flex-1 min-w-0",
								children: [
									!l && /* @__PURE__ */ v("div", {
										className: "font-semibold text-xs leading-7 text-text-primary",
										children: s
									}),
									t.role === "assistant" && t.reasoning && /* @__PURE__ */ v(Se, {
										reasoning: t.reasoning,
										isStreaming: t.isStreaming && r,
										defaultOpen: !1
									}),
									(t.content || t.isStreaming) && /* @__PURE__ */ v("div", {
										className: e(we, l && "mt-0", o ? "whitespace-pre-wrap bg-primary-bg rounded-[12px_4px_12px_12px]" : "bg-surface-hover rounded-[4px_12px_12px_12px]"),
										children: o ? t.content : /* @__PURE__ */ v(Te, {
											text: t.content,
											more: !!t.isStreaming
										})
									}),
									t.toolCalls.length > 0 && L(t.toolCalls)
								]
							})]
						}, t.id);
					}),
					A.length > 0 && /* @__PURE__ */ y("div", {
						className: "flex gap-2.5",
						children: [F, /* @__PURE__ */ v("div", {
							className: "flex-1 min-w-0",
							children: L(A)
						})]
					}),
					i && !n.some((e) => e.isStreaming) && /* @__PURE__ */ y("div", {
						className: "flex gap-2.5",
						children: [F, /* @__PURE__ */ v("div", {
							className: e(we, "flex-1 bg-surface-hover rounded-[4px_12px_12px_12px]"),
							children: /* @__PURE__ */ v(Te, {
								text: i,
								more: !0
							})
						})]
					}),
					r && o.length === 0 && !i && n.length > 0 && !n[n.length - 1]?.isStreaming && /* @__PURE__ */ y("div", {
						className: "flex items-center gap-2 py-1",
						children: [/* @__PURE__ */ y("div", {
							className: "flex gap-[3px] py-1.5 px-3 bg-surface-hover rounded-xl",
							children: [
								/* @__PURE__ */ v("span", { className: "w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:0ms]" }),
								/* @__PURE__ */ v("span", { className: "w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:150ms]" }),
								/* @__PURE__ */ v("span", { className: "w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:300ms]" })
							]
						}), /* @__PURE__ */ v("span", {
							className: "text-xs text-text-secondary",
							children: `${_} is thinking...`
						})]
					})
				]
			}),
			c && /* @__PURE__ */ v("div", {
				role: "alert",
				className: "px-4 py-2 bg-danger-bg border-t border-danger-border text-xs text-danger-fg",
				children: c
			}),
			S != null && /* @__PURE__ */ v("div", {
				className: "border-t border-border px-4 py-2.5",
				children: S
			}),
			l && /* @__PURE__ */ v("div", {
				ref: O,
				children: /* @__PURE__ */ v(s, {
					multiline: !0,
					value: T,
					onChange: E,
					onSubmit: P,
					onStop: r ? u : void 0,
					disabled: r,
					placeholder: r ? "Waiting for response..." : d,
					submitLabel: "Send"
				})
			})
		]
	});
}
//#endregion
//#region src/components/agents/AgentInvokePage.tsx
function Oe({ defaultAgentId: t, baseUrl: n = "/api/agents", className: r }) {
	let { agents: i } = j(), [a, o] = g(t ?? i[0]?.id ?? ""), [s, c] = g([]), { messages: l, isStreaming: u, streamingText: d, activeToolCalls: f, error: p, sendMessage: m, cancelStream: h, reset: _ } = ge({
		url: `${n}/${a}/invoke`,
		onEvent: (e) => c((t) => [...t, e])
	}), b = i.find((e) => e.id === a);
	return /* @__PURE__ */ y("div", {
		className: e("flex h-full min-h-[500px]", r),
		children: [/* @__PURE__ */ y("div", {
			className: "w-[240px] border-r border-border bg-surface flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ v("div", {
					className: "py-3 px-4 border-b border-border font-semibold text-[13px] text-neutral uppercase tracking-[0.05em]",
					children: "Agents"
				}),
				/* @__PURE__ */ v("div", {
					className: "flex-1 py-2 overflow-y-auto",
					children: i.map((t) => /* @__PURE__ */ y("button", {
						"data-ui-part": "",
						type: "button",
						onClick: () => {
							o(t.id), _(), c([]);
						},
						className: e("w-full text-left bg-transparent font-[inherit] py-2 px-4 flex items-center justify-between transition-all duration-150 ease-in-out border-l-[3px]", t.status === "offline" ? "cursor-not-allowed opacity-50" : "cursor-pointer", a === t.id ? "bg-surface-hover border-l-primary" : "bg-transparent border-l-transparent"),
						children: [/* @__PURE__ */ y("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ v("div", {
								className: "text-[14px] text-text-primary truncate",
								children: t.name
							}), /* @__PURE__ */ y("div", {
								className: "text-[11px] text-text-tertiary",
								children: [
									t.protocol.toUpperCase(),
									" · ",
									t.model
								]
							})]
						}), /* @__PURE__ */ v("span", { className: e("w-2 h-2 rounded-full shrink-0", t.status === "healthy" ? "bg-success" : t.status === "degraded" ? "bg-warning" : "bg-danger") })]
					}, t.id))
				}),
				b && /* @__PURE__ */ y("div", {
					className: "py-3 px-4 border-t border-border text-[11px]",
					children: [
						/* @__PURE__ */ v("div", {
							className: "text-neutral mb-1.5",
							children: "Tools:"
						}),
						/* @__PURE__ */ v("div", {
							className: "flex flex-wrap gap-1",
							children: b.tools.map((e) => /* @__PURE__ */ v("span", {
								className: "py-0.5 px-1.5 bg-surface-hover rounded text-[10px] text-text-secondary font-mono",
								children: e
							}, e))
						}),
						b.guardrails.length > 0 && /* @__PURE__ */ y("div", {
							className: "mt-2",
							children: [/* @__PURE__ */ v("div", {
								className: "text-neutral mb-1",
								children: "Guardrails:"
							}), b.guardrails.map((e) => /* @__PURE__ */ y("div", {
								className: "text-[10px] text-warning-fg font-mono",
								children: ["🛡️ ", e]
							}, e))]
						})
					]
				}),
				/* @__PURE__ */ v("div", {
					className: "py-2 px-4 border-t border-border",
					children: /* @__PURE__ */ v("button", {
						"data-ui-part": "",
						onClick: () => {
							_(), c([]);
						},
						className: "w-full py-1.5 text-[12px] text-neutral bg-surface-panel border border-border rounded-md cursor-pointer",
						children: "Reset Session"
					})
				})
			]
		}), /* @__PURE__ */ y("div", {
			className: "flex-1 flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ v(De, {
				messages: l,
				isStreaming: u,
				streamingText: d,
				activeToolCalls: f,
				error: p,
				onSend: m,
				onCancel: h,
				className: "flex-1 border-0 rounded-none"
			}), s.length > 0 && /* @__PURE__ */ y("details", {
				className: "border-t border-border bg-surface-panel",
				children: [/* @__PURE__ */ y("summary", {
					className: "py-2 px-4 text-[12px] text-neutral cursor-pointer font-medium",
					children: [
						"Event Log (",
						s.length,
						" events)"
					]
				}), /* @__PURE__ */ v("div", {
					className: "max-h-[150px] overflow-y-auto pt-1 px-4 pb-2 font-mono text-[10px]",
					children: s.map((e, t) => /* @__PURE__ */ y("div", {
						className: "flex gap-2 text-text-secondary py-px",
						children: [
							/* @__PURE__ */ v("span", {
								className: "text-text-tertiary w-5 text-right shrink-0",
								children: t + 1
							}),
							/* @__PURE__ */ v("span", {
								className: "text-text-primary w-[150px] shrink-0 font-medium",
								children: e.type
							}),
							/* @__PURE__ */ v("span", {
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
function ke({ baseUrl: e, pollIntervalMs: t = 3e4, enabled: n = !0 } = {}) {
	let [r, i] = g(w), [a, o] = g("fixture"), [s, c] = g(!1), [l, d] = g(null), p = u(async () => {
		if (!e) {
			i(w), o("fixture");
			return;
		}
		c(!0), d(null);
		try {
			let t = await fetch(`${e}/agents`);
			if (!t.ok) throw Error(`HTTP ${t.status}`);
			let n = await t.json();
			i(n), o("remote");
		} catch (e) {
			d(e instanceof Error ? e.message : "Failed to fetch agents");
		} finally {
			c(!1);
		}
	}, [e]);
	return f(() => {
		if (!n || (p(), !e || t <= 0)) return;
		let r = setInterval(p, t);
		return () => clearInterval(r);
	}, [
		n,
		p,
		e,
		t
	]), {
		agents: r,
		source: a,
		isLoading: s,
		error: l,
		refresh: p,
		getAgent: u((e) => r.find((t) => t.id === e), [r]),
		healthyCount: r.filter((e) => e.status === "healthy").length,
		degradedCount: r.filter((e) => e.status === "degraded").length,
		offlineCount: r.filter((e) => e.status === "offline").length
	};
}
//#endregion
//#region src/components/agents/hooks/useAgentMetrics.ts
function Ae({ baseUrl: e, agentId: t, pollIntervalMs: n = 6e4, enabled: r = !0 } = {}) {
	let [i, a] = g(T), [o, s] = g("fixture"), [c, l] = g(!1), [d, p] = g(null), _ = h(0), v = u(async () => {
		let n = ++_.current, r = () => _.current === n;
		if (!e) {
			a(T), s("fixture");
			return;
		}
		l(!0), p(null);
		try {
			let n = t ? `${e}/agents/${t}/metrics` : `${e}/agents/metrics`, i = await fetch(n);
			if (!i.ok) throw Error(`HTTP ${i.status}`);
			let o = await i.json();
			if (!r()) return;
			a(o), s("remote");
		} catch (e) {
			if (!r()) return;
			p(e instanceof Error ? e.message : "Failed to fetch metrics");
		} finally {
			r() && l(!1);
		}
	}, [e, t]);
	return f(() => {
		if (!r || (v(), !e || n <= 0)) return;
		let t = setInterval(v, n);
		return () => clearInterval(t);
	}, [
		r,
		v,
		e,
		n
	]), {
		metrics: i,
		source: o,
		isLoading: c,
		error: d,
		refresh: v,
		getMetricsForAgent: u((e) => i.find((t) => t.agentId === e), [i]),
		totalInvocations24h: m(() => i.reduce((e, t) => e + t.invocationsLast24h, 0), [i]),
		totalErrors24h: m(() => i.reduce((e, t) => e + t.errorsLast24h, 0), [i]),
		avgLatencyMs: m(() => i.length === 0 ? 0 : Math.round(i.reduce((e, t) => e + t.avgLatencyMs, 0) / i.length), [i])
	};
}
//#endregion
//#region src/components/agents/hooks/useA2ASession.ts
function je() {
	return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function Me({ baseUrl: e, participants: t } = {}) {
	let [n, r] = g(null), [i, a] = g([]), o = h(null), s = u((e) => {
		let t = `a2a-${je()}`;
		o.current = t;
		let n = {
			sessionId: t,
			participants: e,
			messages: [],
			startedAt: (/* @__PURE__ */ new Date()).toISOString(),
			status: "active"
		};
		r(n), a([]);
	}, []), c = u((e, t, i) => {
		if (!n || n.status !== "active") return;
		let o = {
			id: `msg-${je()}`,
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
	}, [n]), l = u(() => {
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
var Ne = [
	"healthy",
	"degraded",
	"offline",
	"deploying"
];
function Pe({ agents: t, metricsById: n, filters: r = Ne, selectedId: a = null, onSelect: o, emptyMessage: s = "No agents match your filter.", className: c }) {
	let [l, u] = g(""), [d, f] = g(null), p = m(() => {
		let e = l.trim().toLowerCase();
		return t.filter((t) => d && t.status !== d ? !1 : !e || t.name.toLowerCase().includes(e) || t.id.toLowerCase().includes(e) || (t.description?.toLowerCase().includes(e) ?? !1));
	}, [
		t,
		l,
		d
	]);
	return /* @__PURE__ */ y("div", {
		className: e("flex flex-col gap-3", c),
		children: [/* @__PURE__ */ y("div", {
			className: "flex flex-col gap-2 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ v(i, {
				type: "search",
				value: l,
				onChange: (e) => u(e.target.value),
				placeholder: "Search agents…",
				"aria-label": "Search agents",
				className: "flex-1"
			}), /* @__PURE__ */ y("div", {
				className: "flex flex-wrap items-center gap-1",
				role: "group",
				"aria-label": "Filter by status",
				children: [/* @__PURE__ */ v("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => f(null),
					className: e("rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors", d === null ? "border-surface-inverse bg-surface-inverse text-text-inverse" : "border-border-emphasis bg-surface text-text-secondary hover:bg-surface-panel"),
					children: "All"
				}), r.map((t) => /* @__PURE__ */ v("button", {
					"data-ui-part": "",
					type: "button",
					onClick: () => f(d === t ? null : t),
					"aria-pressed": d === t,
					className: e("rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize transition-colors", d === t ? "border-surface-inverse bg-surface-inverse text-text-inverse" : "border-border-emphasis bg-surface text-text-secondary hover:bg-surface-panel"),
					children: t
				}, t))]
			})]
		}), p.length === 0 ? /* @__PURE__ */ v("div", {
			className: "rounded-md border border-dashed border-border-emphasis bg-surface-panel px-4 py-8 text-center text-sm text-neutral",
			children: s
		}) : /* @__PURE__ */ v("div", {
			className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
			children: p.map((e) => /* @__PURE__ */ v(F, {
				agent: e,
				metrics: n?.[e.id],
				selected: a === e.id,
				onClick: o ? () => o(e) : void 0
			}, e.id))
		})]
	});
}
//#endregion
//#region src/components/agents/components/ConversationHistory.tsx
function Fe(e) {
	let t = e.find((e) => e.role === "user" && e.content.trim().length > 0);
	if (t) {
		let e = t.content.trim().replace(/\s+/g, " ");
		return e.length > 80 ? `${e.slice(0, 77)}…` : e;
	}
	return "New conversation";
}
function Ie(e) {
	let t = [...e].reverse().find((e) => e.role === "assistant" && e.content.trim().length > 0);
	if (!t) return null;
	let n = t.content.trim().replace(/\s+/g, " ");
	return n.length > 120 ? `${n.slice(0, 117)}…` : n;
}
function Le({ sessions: t, activeThreadId: n = null, onResume: r, onDelete: i, emptyMessage: a = "No prior conversations.", className: o }) {
	return t.length === 0 ? /* @__PURE__ */ v("div", {
		className: e("rounded-md border border-dashed border-border-emphasis bg-surface-panel px-4 py-6 text-center text-sm text-neutral", o),
		children: a
	}) : /* @__PURE__ */ v("ul", {
		className: e("flex flex-col gap-1", o),
		"aria-label": "Prior conversations",
		children: t.map((t) => {
			let a = n === t.threadId, o = Fe(t.messages), s = Ie(t.messages);
			return /* @__PURE__ */ y("li", {
				className: e("group flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors", a ? "border-info bg-info-bg/60" : "border-border bg-surface hover:border-border-emphasis hover:bg-surface-panel"),
				children: [/* @__PURE__ */ y("button", {
					"data-ui-part": "",
					type: "button",
					onClick: r ? () => r(t) : void 0,
					disabled: !r,
					className: "flex min-w-0 flex-1 flex-col items-start gap-0.5 text-left disabled:cursor-default",
					children: [
						/* @__PURE__ */ v("span", {
							className: "w-full truncate font-medium text-text-primary",
							children: o
						}),
						s && /* @__PURE__ */ v("span", {
							className: "w-full truncate text-xs text-neutral",
							children: s
						}),
						/* @__PURE__ */ y("span", {
							className: "text-[10px] uppercase tracking-wide text-text-tertiary",
							children: [
								t.messages.length,
								" msg",
								t.messages.length === 1 ? "" : "s"
							]
						})
					]
				}), i && /* @__PURE__ */ v("button", {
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
//#region src/components/agents/components/PolicyDecisionLog.tsx
function Re({ decisions: t, className: n, maxItems: r = 50 }) {
	let i = t.slice(0, r);
	return /* @__PURE__ */ y("div", {
		className: e("border border-border rounded-lg overflow-hidden bg-surface", n),
		children: [/* @__PURE__ */ y("div", {
			className: "flex items-center justify-between px-3 py-2 border-b border-border bg-surface-panel",
			children: [/* @__PURE__ */ v("span", {
				className: "text-xs font-medium text-text-primary",
				children: "Policy Decisions"
			}), /* @__PURE__ */ y("span", {
				className: "text-[10px] text-text-tertiary",
				children: [t.length, " total"]
			})]
		}), i.length === 0 ? /* @__PURE__ */ v("div", {
			className: "px-3 py-6 text-center text-xs text-text-tertiary",
			children: "No decisions recorded"
		}) : /* @__PURE__ */ v("div", {
			className: "max-h-[250px] overflow-y-auto divide-y divide-border-subtle",
			children: i.map((t) => /* @__PURE__ */ y("div", {
				className: "flex items-center gap-2 px-3 py-2",
				children: [
					/* @__PURE__ */ v("span", {
						className: e("shrink-0 w-5 h-5 flex items-center justify-center rounded text-[10px] font-bold", t.decision === "allow" ? "bg-success-bg text-success-fg" : "bg-danger-bg text-danger-fg"),
						children: t.decision === "allow" ? "✓" : "✗"
					}),
					/* @__PURE__ */ y("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ y("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ v("span", {
									className: "text-[11px] font-medium text-text-primary truncate",
									children: t.action
								}),
								/* @__PURE__ */ v("span", {
									className: "text-[10px] text-text-tertiary",
									children: "on"
								}),
								/* @__PURE__ */ v("span", {
									className: "text-[11px] font-mono text-text-secondary truncate",
									children: t.resource
								})
							]
						}), /* @__PURE__ */ y("div", {
							className: "flex items-center gap-1.5 text-[10px] text-text-tertiary",
							children: [
								/* @__PURE__ */ y("span", { children: ["by ", t.principal] }),
								/* @__PURE__ */ v("span", { children: "·" }),
								/* @__PURE__ */ v("span", {
									className: "font-mono",
									children: t.policyId
								}),
								t.reason && /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ v("span", { children: "·" }), /* @__PURE__ */ v("span", {
									className: "italic",
									children: t.reason
								})] })
							]
						})]
					}),
					/* @__PURE__ */ v("span", {
						className: "text-[10px] text-text-tertiary shrink-0",
						children: ze(t.timestamp)
					})
				]
			}, t.id))
		})]
	});
}
function ze(e) {
	try {
		let t = new Date(e);
		return `${t.getHours().toString().padStart(2, "0")}:${t.getMinutes().toString().padStart(2, "0")}:${t.getSeconds().toString().padStart(2, "0")}`;
	} catch {
		return "";
	}
}
//#endregion
//#region src/components/agents/components/MemoryInspector.tsx
function Be({ entries: t, className: n, onDelete: r }) {
	let [a, o] = g("all"), [s, c] = g(""), l = t.filter((e) => !(a !== "all" && e.scope !== a || s && !e.key.toLowerCase().includes(s.toLowerCase()) && !e.value.toLowerCase().includes(s.toLowerCase()))), u = t.filter((e) => e.scope === "session").length, d = t.filter((e) => e.scope === "long-term").length;
	return /* @__PURE__ */ y("div", {
		className: e("border border-border rounded-lg overflow-hidden bg-surface", n),
		children: [
			/* @__PURE__ */ y("div", {
				className: "flex items-center justify-between px-3 py-2 border-b border-border bg-surface-panel",
				children: [/* @__PURE__ */ v("span", {
					className: "text-xs font-medium text-text-primary",
					children: "Memory Inspector"
				}), /* @__PURE__ */ y("span", {
					className: "text-[10px] text-text-tertiary",
					children: [
						u,
						" session · ",
						d,
						" long-term"
					]
				})]
			}),
			/* @__PURE__ */ y("div", {
				className: "flex items-center gap-2 px-3 py-2 border-b border-border-subtle",
				children: [/* @__PURE__ */ v(i, {
					"aria-label": "Search keys/values",
					size: "sm",
					value: s,
					onChange: (e) => c(e.target.value),
					placeholder: "Search keys/values...",
					className: "flex-1 text-[11px]"
				}), /* @__PURE__ */ v("div", {
					className: "flex text-[10px] border border-border rounded overflow-hidden",
					children: [
						"all",
						"session",
						"long-term"
					].map((t) => /* @__PURE__ */ v("button", {
						"data-ui-part": "",
						className: e("px-2 py-0.5 transition-colors", a === t ? "bg-info text-white" : "text-neutral hover:bg-surface-hover"),
						onClick: () => o(t),
						children: t
					}, t))
				})]
			}),
			l.length === 0 ? /* @__PURE__ */ v("div", {
				className: "px-3 py-6 text-center text-xs text-text-tertiary",
				children: t.length === 0 ? "No memory entries" : "No matches"
			}) : /* @__PURE__ */ v("div", {
				className: "max-h-[300px] overflow-y-auto divide-y divide-border-subtle",
				children: l.map((t) => /* @__PURE__ */ y("div", {
					className: "px-3 py-2 group",
					children: [
						/* @__PURE__ */ y("div", {
							className: "flex items-center justify-between mb-0.5",
							children: [/* @__PURE__ */ y("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ v("span", {
										className: e("text-[9px] uppercase px-1 py-0.5 rounded font-medium", t.scope === "session" ? "bg-info-bg text-info-fg" : "bg-accent-bg text-accent-fg"),
										children: t.scope
									}),
									t.namespace && /* @__PURE__ */ y("span", {
										className: "text-[10px] text-text-tertiary font-mono",
										children: [t.namespace, "/"]
									}),
									/* @__PURE__ */ v("span", {
										className: "text-[11px] font-medium text-text-primary font-mono",
										children: t.key
									})
								]
							}), r && /* @__PURE__ */ v("button", {
								"data-ui-part": "",
								className: "text-[10px] text-danger-fg hover:text-danger-fg opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity",
								onClick: () => r(t.id),
								children: "delete"
							})]
						}),
						/* @__PURE__ */ v("pre", {
							className: "text-[11px] text-text-secondary font-mono whitespace-pre-wrap break-all max-h-[60px] overflow-y-auto",
							children: Ve(t.value)
						}),
						/* @__PURE__ */ y("div", {
							className: "flex items-center gap-2 mt-0.5 text-[10px] text-text-tertiary",
							children: [/* @__PURE__ */ y("span", { children: ["Created ", He(t.createdAt)] }), t.ttl && /* @__PURE__ */ y("span", { children: [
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
function Ve(e) {
	try {
		return JSON.stringify(JSON.parse(e), null, 2);
	} catch {
		return e;
	}
}
function He(e) {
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
export { Se as AgUiReasoningBlock, F as AgentCard, ee as AgentDetailPage, Pe as AgentDirectory, V as AgentFlowCanvas, se as AgentFlowPage, Oe as AgentInvokePage, L as AgentsDashboardPage, M as AgentsLayout, A as AgentsProvider, Le as ConversationHistory, K as EMPTY_AG_UI_CONVERSATION, I as GuardrailBadge, Be as MemoryInspector, Re as PolicyDecisionLog, De as StreamingChatPanel, ve as ToolCallRenderer, c as TraceTimeline, he as applyAgUiEvent, w as fixtureAgents, T as fixtureMetrics, O as fixtureTrace, Y as runningToolCallsOf, J as streamingTextOf, Me as useA2ASession, ge as useAgUiStream, Ae as useAgentMetrics, ke as useAgentRegistry, j as useAgentsContext };
