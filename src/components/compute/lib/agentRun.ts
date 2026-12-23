// A run of agents: who works for whom, and what each one did.
//
// A run is a tree of nodes (a coordinator and the agents it sent out) and a
// numbered stream of events per node. Several nodes can share one computer, so
// a pane showing a node is identified by the node and brings its own events:
// the computer's `/tail` would mix them.

import type { ComputeStatus } from '../types';
import type { StreamEvent } from './computeClient';

export type AgentRunNodeKind = 'coordinator' | 'agent' | 'step';
export type AgentRunState = 'queued' | 'running' | 'waiting' | 'done' | 'failed' | 'stopped';

/** The four steps of a piece of work, in order. */
export type AgentStepId = 'design' | 'develop' | 'test' | 'finish';

/** Something an agent cannot go on without: a command to allow, or a question. */
export interface AgentWaiting {
  kind: 'approval' | 'question';
  /** The command, or the question. */
  text: string;
}

/** One acceptance criterion of the run's work item. */
export interface AgentCriterion {
  id: string;
  title: string;
  /** `met` only when its check passed. */
  state: 'open' | 'working' | 'met' | 'failed';
  step?: AgentStepId | null;
  /** What was done in each step; shown while the criterion is open. Default: the four names, from `step`. */
  steps?: readonly AgentCriterionStep[];
}

export interface AgentCriterionStep {
  id: string;
  label: string;
  /** What it did or does, in a few words. */
  detail?: string | null;
  state: 'done' | 'current' | 'todo' | 'failed';
  /** ISO timestamp. */
  startedAt?: string | null;
  endedAt?: string | null;
}

/** A nudge for the eye. A new `at` plays it again. */
export interface AgentPulse {
  /** A message arrived; something happened after a quiet spell; or it waits for a person, which keeps an amber edge until it is taken away. */
  kind: 'message' | 'activity' | 'stuck';
  /** When it happened, as `Date.now()`. */
  at: number;
}

export type AgentOutputKind = 'page' | 'image' | 'report';

/** Something an agent made that a person can look at. */
export interface AgentOutput {
  id: string;
  kind: AgentOutputKind;
  title: string;
  /** ISO timestamp. */
  updatedAt?: string | null;
  /** A new one loads it again, without a blank in between. */
  version?: string | number | null;
  /**
   * What a pane shows: a page in a sandboxed frame, an image. Built by the
   * server from the output's id, never from what the agent wrote. A report
   * needs none (see `PanePreview.load`).
   */
  url?: string | null;
  /**
   * Where "Open in a browser tab" goes; without it there is no such button. In
   * a tab of its own nothing here holds the page back any more, so set it only
   * for a route that itself answers with `Content-Security-Policy: sandbox
   * allow-scripts`. That goes for an image too: an SVG can hold a script.
   */
  openUrl?: string | null;
}

/** The outputs of one kind, the newest first; those without a time come last, as given. */
export function outputsOf(outputs: readonly AgentOutput[] | null | undefined, kind: AgentOutputKind): AgentOutput[] {
  const at = (o: AgentOutput) => Date.parse(o.updatedAt ?? '') || 0;
  return (outputs ?? []).filter((o) => o.kind === kind).sort((a, b) => at(b) - at(a));
}

/** One agent of a run. A number nobody knows is null, and is not drawn. */
export interface AgentRunNode {
  id: string;
  parentId: string | null;
  kind: AgentRunNodeKind;
  name: string;
  /** What it was sent to do, in a few words. */
  task?: string | null;
  state: AgentRunState;
  /** ISO timestamp. */
  startedAt?: string | null;
  endedAt?: string | null;
  tokens?: number | null;
  toolCalls?: number | null;
  model?: string | null;
  /** The computer it runs on, when the fleet has one for it. */
  machineId?: string | null;
  costUsd?: number | null;
  /** The agent's one number, the same in the tree and on its pane, for people to say. Keep it for the whole run. */
  number?: number | null;
  /** The criterion it works on. */
  criterionId?: string | null;
  step?: AgentStepId | null;
  /** One short thing that is true right now: `17 of 18 passing`. */
  fact?: string | null;
  /** What it waits for while its state is `waiting`. */
  waiting?: AgentWaiting | null;
  /** What it made that can be looked at. */
  outputs?: readonly AgentOutput[] | null;
}

/** One thing a node did. */
export interface AgentRunEvent {
  nodeId: string;
  /** Rising within a node; a repeat is dropped. */
  seq: number;
  /** ISO timestamp. */
  at: string;
  /** `said`: the owner's own words to it. */
  kind: 'tool' | 'result' | 'text' | 'state' | 'said';
  tool?: string;
  /** The tool's input: its argument object, or just the command or path. */
  input?: string | Record<string, unknown>;
  /**
   * Ties a `result` to its `tool` when several calls run at once. Absent, a
   * result closes the oldest open call of the same `tool`.
   */
  callId?: string;
  /** `result`: false when the call failed. */
  ok?: boolean;
  /** `result`: what it printed. `text`: what the agent said. `said`: what it was told. `state`: the new state. */
  text?: string;
}

/** Where a pane sends what it hears from its source. */
export interface PaneEventSink {
  /** The connection is up, or lost. */
  connected: (connected: boolean) => void;
  /** Frames in the vocabulary of a computer's `/tail`, oldest first. */
  frames: (frames: readonly StreamEvent[]) => void;
  /** One line in place of the empty pane: why there is nothing to show. */
  error?: (message: string | null) => void;
}

/**
 * A pane's own events, in place of its computer's `/tail`. `subscribe` replays
 * what already happened, then stays live until the returned function is called.
 * A pane subscribes again only when `id` changes, so the object may be rebuilt
 * on every render.
 */
export interface PaneEventSource {
  id: string;
  subscribe: (sink: PaneEventSink) => () => void;
}

/** One agent-run event as a `/tail` frame. */
export function agentRunFrame(event: AgentRunEvent): StreamEvent {
  const ts = event.at;
  const id = event.callId;
  switch (event.kind) {
    case 'tool': {
      const input = typeof event.input === 'string' ? { command: event.input } : event.input ?? {};
      return { ts, type: 'assistant', message: { content: [{ type: 'tool_use', ...(id ? { id } : {}), name: event.tool ?? 'tool', input }] } };
    }
    case 'result':
      return {
        ts,
        type: 'user',
        message: {
          content: [{
            type: 'tool_result', ...(id ? { tool_use_id: id } : {}), ...(event.tool ? { tool_name: event.tool } : {}),
            content: event.text ?? '', is_error: event.ok === false,
          }],
        },
      };
    case 'said':
      return { ts, type: 'agent_said', text: event.text ?? '' };
    case 'state':
      return { ts, type: 'agent_state', state: event.text ?? '' };
    default:
      return { ts, type: 'assistant', message: { content: [{ type: 'text', text: event.text ?? '' }] } };
  }
}

export interface AgentRunEventSink {
  events: (events: readonly AgentRunEvent[]) => void;
  connected: (connected: boolean) => void;
  error: (message: string | null) => void;
}

/**
 * A pane's source over agent-run events. `start` loads and follows a node's
 * events and returns how to stop; events already seen (by `seq`) are dropped,
 * so a reconnect may replay from anywhere.
 */
export function agentRunEventSource(id: string, start: (sink: AgentRunEventSink) => () => void): PaneEventSource {
  return {
    id,
    subscribe: (sink) => {
      let seen = Number.NEGATIVE_INFINITY;
      return start({
        connected: sink.connected,
        error: (message) => sink.error?.(message),
        events: (events) => {
          const fresh: StreamEvent[] = [];
          for (const event of [...events].sort((a, b) => a.seq - b.seq)) {
            if (event.seq <= seen) continue;
            seen = event.seq;
            fresh.push(agentRunFrame(event));
          }
          if (fresh.length) sink.frames(fresh);
        },
      });
    },
  };
}

/** The computer status that stands for a node's state. */
export const AGENT_RUN_STATUS: Record<AgentRunState, ComputeStatus> = {
  queued: 'provisioning', running: 'running', waiting: 'waiting', done: 'idle', failed: 'error', stopped: 'stopped',
};

export interface AgentRunRow { node: AgentRunNode; depth: number; /** For each level above, whether its line goes on below this row. */ lines: boolean[]; last: boolean; hasChildren: boolean }

/**
 * A run's nodes in tree order, each parent before its children and siblings as
 * given. A node whose parent is missing stands at the top; a loop is cut.
 */
export function agentRunRows(nodes: readonly AgentRunNode[], collapsed?: ReadonlySet<string>): AgentRunRow[] {
  const known = new Set(nodes.map((n) => n.id));
  const children = new Map<string | null, AgentRunNode[]>();
  for (const node of nodes) {
    const parent = node.parentId != null && node.parentId !== node.id && known.has(node.parentId) ? node.parentId : null;
    const list = children.get(parent);
    if (list) list.push(node); else children.set(parent, [node]);
  }
  const rows: AgentRunRow[] = [];
  const placed = new Set<string>();
  const walk = (parent: string | null, depth: number, lines: boolean[]) => {
    const list = (children.get(parent) ?? []).filter((n) => !placed.has(n.id));
    list.forEach((node, i) => {
      placed.add(node.id);
      const last = i === list.length - 1;
      const hasChildren = (children.get(node.id)?.length ?? 0) > 0;
      rows.push({ node, depth, lines, last, hasChildren });
      if (hasChildren && !collapsed?.has(node.id)) walk(node.id, depth + 1, depth === 0 ? [] : [...lines, !last]);
      else if (hasChildren) for (const id of descendants(node.id, children)) placed.add(id);
    });
  };
  walk(null, 0, []);
  // Nodes that only point at each other have no top; show them flat, not never.
  for (const node of nodes) if (!placed.has(node.id)) rows.push({ node, depth: 0, lines: [], last: true, hasChildren: false });
  return rows;
}

function descendants(id: string, children: ReadonlyMap<string | null, AgentRunNode[]>): Set<string> {
  const found = new Set<string>();
  const queue = [id];
  while (queue.length) {
    for (const child of children.get(queue.pop()!) ?? []) if (!found.has(child.id)) { found.add(child.id); queue.push(child.id); }
  }
  return found;
}

const STEPS: readonly { id: AgentStepId; label: string }[] = [
  { id: 'design', label: 'Design' }, { id: 'develop', label: 'Develop' }, { id: 'test', label: 'Test' }, { id: 'finish', label: 'Finish' },
];

/** A criterion's steps: its own, else the four names up to its `step`. None when it has neither. */
export function criterionSteps(criterion: AgentCriterion): readonly AgentCriterionStep[] {
  if (criterion.steps?.length) return criterion.steps;
  const now = STEPS.findIndex((s) => s.id === criterion.step);
  const met = criterion.state === 'met';
  if (now < 0 && !met) return [];
  return STEPS.map((s, i) => ({ ...s, state: met || i < now ? 'done' : i === now ? 'current' : 'todo' }));
}

/** `45s`, `26m`, `1h 26m`: for a list that is read, not watched. */
export function formatAgentTime(ms: number): string {
  const minutes = Math.floor(ms / 60_000);
  if (minutes < 1) return `${Math.max(0, Math.floor(ms / 1000))}s`;
  return minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
}

/** `45s`, `22m 19s`, `1h 26m`. */
export function formatAgentElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  if (total < 60) return `${total}s`;
  if (total < 3600) return `${Math.floor(total / 60)}m ${pad(total % 60)}s`;
  return `${Math.floor(total / 3600)}h ${pad(Math.floor((total % 3600) / 60))}m`;
}

/** `940`, `407.2k`, `1.24M`. */
export function formatAgentTokens(tokens: number): string {
  if (tokens >= 999_950) return `${(tokens / 1_000_000).toFixed(2)}M`;
  if (tokens >= 1_000) return `${(tokens / 1_000).toFixed(1)}k`;
  return String(Math.round(tokens));
}

/** Milliseconds a node has run by `now`, or null when it never started. */
export function agentElapsedMs(node: Pick<AgentRunNode, 'startedAt' | 'endedAt' | 'state'>, now: number): number | null {
  const start = Date.parse(node.startedAt ?? '');
  if (!Number.isFinite(start)) return null;
  const end = Date.parse(node.endedAt ?? '');
  if (Number.isFinite(end)) return Math.max(0, end - start);
  // Over, but nobody recorded when: a clock still counting would be a lie.
  if (node.state === 'done' || node.state === 'failed' || node.state === 'stopped') return null;
  return Math.max(0, now - start);
}
