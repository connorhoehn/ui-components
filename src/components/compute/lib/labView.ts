// The lab's layout as data a host holds: which panes are open, what each one
// shows, which has the focus and how they are arranged.

import type { ReactNode } from 'react';
import { outputsOf, type AgentOutput, type AgentOutputKind, type AgentRunNode, type AgentRunState, type AgentWaiting, type PaneEventSource } from './agentRun';
import {
  arrangePanes, closePane, findLeaf, leadRows, listLeaves, makeLeaf, splitPane, updateLeaf, type PaneArrangement, type PaneNode,
} from './paneTree';

/** Who a pane is about, when that is not simply its computer. */
export interface PaneSubject {
  /** The name in the pane's header. */
  name: string;
  state?: AgentRunState;
  /** Drawn as a line over the agent's log. Leave out where the page already says it. */
  task?: string | null;
  model?: string | null;
  costUsd?: number | null;
  startedAt?: string | null;
  endedAt?: string | null;
  /** The run's tool calls so far; the pane itself keeps only the latest. */
  toolCalls?: number | null;
  /** What it waits for; an approval gets buttons when the lab has `onDecide`. */
  waiting?: AgentWaiting | null;
}

/** What a preview pane shows: an agent's outputs of one kind. */
export interface PanePreview {
  kind: AgentOutputKind;
  outputs: readonly AgentOutput[];
  /** The one shown, held by the host; null is the newest. Leave out and the pane holds it, starting with the newest. */
  outputId?: string | null;
  /** A person picked another one; null when that is the newest, which is then followed. */
  onOutputChange?: (outputId: string | null) => void;
  /** A report's text, as Markdown. Called again for a new `version`. */
  load?: (output: AgentOutput, signal: AbortSignal) => Promise<string>;
}

/** The output a preview shows, given what was picked in it. */
export function previewedOutput(preview: PanePreview, picked: string | null | undefined): AgentOutput | null {
  const all = outputsOf(preview.outputs, preview.kind);
  const id = preview.outputId !== undefined ? preview.outputId : picked;
  return all.find((o) => o.id === id) ?? all[0] ?? null;
}

/** One open pane. */
export interface LabPaneSpec {
  /** The pane's identity, and its shell's: keep it stable and a terminal reattaches. */
  id: string;
  /** The computer it runs on. Several panes may name the same one; null when there is none, which leaves out the shell. */
  computerId?: string | null;
  /** A registered pane kind. Default: the first one that applies. */
  kindId?: string;
  /** Default: the computer. */
  subject?: PaneSubject;
  /** The pane's own events. Default: the computer's `/tail`. */
  events?: PaneEventSource;
  /** Drawn first in a compact header, for people to say: "approve on 2". Keep it while panes come and go. */
  number?: number | null;
  /**
   * What the pane belongs to, widest first: `['orders-store', 'coordinator']`.
   * A compact header has it after the state, on the same row; where there is no
   * room the last one goes first.
   */
  context?: readonly string[];
  /**
   * With `paneHeader="compact"`: a small faint mark over the pane's top right
   * corner. It takes no room and is hidden while the newest line is under it.
   * Default: the subject's model, but none on a pane with a `prompt`. Null leaves it out.
   */
  overlay?: ReactNode;
  /**
   * A prompt at the end of the agent's log, as in a shell: Enter hands the line
   * to the lab's `onInstruct` with this pane. For the one agent a person
   * drives; the others are watched. Agent panes only.
   */
  prompt?: boolean;
  /** Marks in a compact header: a globe, a picture, a document. */
  outputs?: readonly AgentOutput[];
  /** The id of the pane it belongs next to. */
  beside?: string;
  /** Shows what an agent made in place of a pane kind. See `agentOutputPane`. */
  preview?: PanePreview;
}

/** `lead` has the first pane large and the others beside it. `custom` is the person's own splits; the others are laid out from the list of panes. */
export type LabArrangement = PaneArrangement | 'custom';

/** The lab as a host controls it. */
export interface LabView {
  panes: readonly LabPaneSpec[];
  /** Default: the first pane. */
  focusedPaneId?: string | null;
  /** The one pane drawn over the whole field. */
  expandedPaneId?: string | null;
  /** Default `grid`: two across. */
  arrangement?: LabArrangement;
}

export interface LabViewChange {
  reason: 'focus' | 'close' | 'add' | 'kind' | 'computer' | 'arrange' | 'expand';
  /** The pane it happened to: the closed one, the new one, the one focused. */
  paneId: string | null;
}

/** A pane for one node of an agent run. The pane's id is the node's, so opening it twice is one pane. */
export function agentRunPane(
  node: AgentRunNode,
  options: { events?: PaneEventSource; kindId?: string; context?: readonly string[]; prompt?: boolean } = {},
): LabPaneSpec {
  return {
    id: node.id,
    computerId: node.machineId ?? null,
    kindId: options.kindId ?? 'agent',
    subject: {
      name: node.name,
      state: node.state,
      model: node.model ?? null,
      costUsd: node.costUsd ?? null,
      startedAt: node.startedAt ?? null,
      endedAt: node.endedAt ?? null,
      toolCalls: node.toolCalls ?? null,
      ...(node.waiting ? { waiting: node.waiting } : {}),
    },
    ...(node.number != null ? { number: node.number } : {}),
    ...(options.context?.length ? { context: options.context } : {}),
    ...(options.events ? { events: options.events } : {}),
    ...(options.prompt ? { prompt: true } : {}),
    ...(node.outputs?.length ? { outputs: node.outputs } : {}),
  };
}

/** A pane for what an agent made, of one kind. One agent and kind is one pane. */
export function agentOutputPane(
  node: AgentRunNode,
  kind: AgentOutputKind,
  options: Pick<PanePreview, 'outputId' | 'onOutputChange' | 'load'> = {},
): LabPaneSpec {
  const preview: PanePreview = { kind, outputs: node.outputs ?? [], ...options };
  return {
    id: `${node.id}:${kind}`,
    computerId: node.machineId ?? null,
    kindId: 'preview',
    subject: { name: previewedOutput(preview, null)?.title ?? node.name },
    ...(node.number != null ? { number: node.number } : {}),
    context: [node.name],
    overlay: null,
    beside: node.id,
    preview,
  };
}

/** The view with this pane right after the one it belongs beside, and in focus. One already open is only focused. */
export function openBeside(view: LabView, pane: LabPaneSpec): LabView {
  const focused = { ...view, focusedPaneId: pane.id, expandedPaneId: view.expandedPaneId === pane.id ? pane.id : null };
  if (view.panes.some((p) => p.id === pane.id)) return focused;
  const at = view.panes.findIndex((p) => p.id === pane.beside);
  const panes = [...view.panes];
  panes.splice(at < 0 ? panes.length : at + 1, 0, pane);
  return { ...focused, panes };
}

const besideOf = (view: LabView): ReadonlyMap<string, string> => new Map(view.panes.flatMap((p) => (p.beside ? [[p.id, p.beside] as const] : [])));

/** The tree as last drawn, so ratios a person dragged survive a render. */
export interface HeldTree { root: PaneNode; arrangement: LabArrangement }

/** The splits for a view: the held ones while they still hold these panes, a fresh arrangement otherwise. */
export function treeForView(view: LabView, held: HeldTree | null): PaneNode | null {
  const panes = view.panes.filter((p, i, all) => all.findIndex((q) => q.id === p.id) === i);
  const leaves = panes.map((p) => makeLeaf(p.id, p.computerId ?? '', p.kindId ?? ''));
  const first = leaves[0];
  if (!first) return null;
  const arrangement = view.arrangement ?? 'grid';
  const heldIds = held ? listLeaves(held.root).map((l) => l.id) : [];
  const same = heldIds.length === leaves.length && leaves.every((l) => heldIds.includes(l.id));

  let root: PaneNode | null = null;
  if (held && held.arrangement === arrangement && same) root = held.root;
  else if (held && arrangement === 'custom') {
    root = held.root;
    for (const id of heldIds) if (!leaves.some((l) => l.id === id) && listLeaves(root).length > 1) root = closePane(root, id);
    if (!leaves.some((l) => findLeaf(root!, l.id))) root = first;
    for (const leaf of leaves) {
      if (findLeaf(root, leaf.id)) continue;
      const all = listLeaves(root);
      root = splitPane(root, all[all.length - 1]!.id, all.length % 2 ? 'row' : 'column', leaf, `split-${leaf.id}`);
    }
  } else {
    // Any tree with these leaves in order will do: `arrangePanes` keeps only them.
    const line = leaves.slice(1).reduce<PaneNode>(
      (a, b, i) => ({ kind: 'split', id: `line-${i}`, direction: 'row', ratio: 0.5, a, b }), first,
    );
    let n = 0;
    root = arrangePanes(line, arrangement === 'custom' ? 'grid' : arrangement, () => `view-${arrangement}-${n++}`, besideOf(view));
  }
  for (const leaf of leaves) root = updateLeaf(root, leaf.id, { computerId: leaf.computerId, kindId: leaf.kindId });
  return root;
}

/** Rows a view needs on screen, for the height past which the field scrolls. */
export function viewRows(arrangement: LabArrangement, count: number, view?: LabView): number {
  if (arrangement === 'lead') return view ? Math.max(1, leadRows(view.panes, besideOf(view)).reduce((sum, r) => sum + r.weight, 0)) : Math.max(1, count - 1);
  if (arrangement === 'rows') return count;
  if (arrangement === 'columns') return 1;
  if (arrangement === 'main') return Math.max(1, count - 1);
  return Math.ceil(count / 2);
}
