// Tail whatever is running on a box, without owning it.
//
// The distinction that matters: dispatching a task and *watching* one are
// different jobs. A shell pane owns its session and takes input. A tail is
// read-only and free — it is how you watch six boxes at once, including runs
// nobody in this browser started (a cron bot, a dispatcher, another operator).
//
// The server replays a ring buffer before going live, so opening a tail
// mid-run shows what already happened rather than starting from silence.

import { useEffect, useRef, useState } from 'react';
import type { ComputeClient, StreamEvent } from '../lib/computeClient';
import type { PaneEventSource } from '../lib/agentRun';
import type { ComputeRunResult } from '../types';
import { deliveryStep, gateStep, toolStep, type TaskStep } from './useComputeTask';

export interface UseComputeTailOptions {
  client: ComputeClient;
  /** Registry id of the box to tail. Null closes any open stream. */
  boxId: string | null;
  /** Retained steps. Older ones drop — this is a live view, not a log store. */
  maxSteps?: number;
  enabled?: boolean;
  /** Read these events in place of the box's `/tail`. Followed anew when its `id` changes. */
  source?: PaneEventSource | null | undefined;
  /** Keep what each tool call printed and whether it failed, on the call's own step (`outcome`). Default false. */
  results?: boolean;
}

export interface UseComputeTailResult {
  steps: TaskStep[];
  /** True once the stream is open. */
  connected: boolean;
  /** A run is in flight on the box, as far as the stream has said. */
  running: boolean;
  result: ComputeRunResult | null;
  error: string | null;
}

/**
 * Reduce one raw frame to zero or more renderable steps.
 *
 * Shared vocabulary with `useComputeTask` — the tail sees everything the task
 * stream does, plus `task_started`, `job_started` and `job_finished`, which
 * only ever appear here (a run driven from this browser doesn't need a
 * dispatcher to announce its own start or end to itself).
 */
export function reduceTailFrame(event: StreamEvent): { steps: Omit<TaskStep, 'at'>[]; result?: ComputeRunResult; running?: boolean; error?: string } {
  const type = event['type'];

  // The dispatcher's own frame, wrapping the box from OUTSIDE the CLI
  // stream — it is what answers "why did this box suddenly start working"
  // for a run nobody in this browser dispatched. Rendered as a banner, not a
  // plain row, so it reads as the start of an arc rather than one more step.
  if (type === 'job_started') {
    const title = String(event['title'] ?? 'job started');
    const jobKind = event['kind'];
    return {
      steps: [{ kind: 'job', text: title, jobKind: typeof jobKind === 'string' && jobKind ? jobKind : undefined }],
      running: true,
    };
  }

  // Closes the arc `job_started` opened. Distinct from `devbox_end` /
  // `devbox_error`, which are the CONTAINER's terminal signal — this is the
  // dispatcher's, and can arrive after either (or after neither, on a
  // timeout). `ok` is absent-safe: only an explicit `false` reads as failed.
  if (type === 'job_finished') {
    const ok = event['ok'] !== false;
    return { steps: [{ kind: 'job_end', text: ok ? 'job finished' : 'job failed', jobOk: ok }], running: false };
  }

  if (type === 'task_started') {
    return { steps: [{ kind: 'meta', text: String(event['prompt'] ?? 'run started') }], running: true };
  }

  if (type === 'devbox_start') {
    const model = event['model'];
    return {
      steps: typeof model === 'string' && model ? [{ kind: 'meta', text: `model: ${model}` }] : [],
      running: true,
    };
  }

  if (type === 'assistant') {
    const content = ((event['message'] as { content?: unknown[] })?.content ?? []) as Record<string, unknown>[];
    const steps: Omit<TaskStep, 'at'>[] = [];
    for (const block of content) {
      if (block['type'] === 'tool_use') {
        const tool = String(block['name'] ?? 'tool');
        steps.push(toolStep(tool, (block['input'] ?? {}) as Record<string, unknown>));
      } else if (block['type'] === 'text') {
        const text = String(block['text'] ?? '').trim();
        if (text) steps.push({ kind: 'text', text });
      }
    }
    return { steps, running: true };
  }

  if (type === 'devbox_raw') {
    const text = String(event['text'] ?? '').trim();
    return { steps: text ? [{ kind: 'text', text }] : [] };
  }

  // A governed dispatch held at a budget gate. Not an error: nothing ran,
  // and the run is waiting on a person to raise a limit or confirm past it.
  if (type === 'gate_refused') return { steps: [gateStep(event)], running: false };

  // The run's change, captured for review. Arrives around the run's close;
  // it says nothing about whether the run is still going.
  if (type === 'delivery') return { steps: [deliveryStep(event)] };

  if (type === 'devbox_error') {
    const message = String(event['error'] ?? 'the box reported an error');
    return { steps: [{ kind: 'error', text: message }], running: false, error: message };
  }

  if (type === 'devbox_end') {
    const timedOut = event['timed_out'] === true;
    const exitCode = Number(event['exit_code'] ?? 0);
    const stderr = String(event['stderr'] ?? '').trim();
    // A timeout produces no `result` frame at all, so this has to be terminal
    // or the tail sits at "running" forever on a run that is long dead.
    if (timedOut || exitCode !== 0) {
      const message = timedOut ? 'timed out — the container killed the run' : `exited ${exitCode}`;
      const steps: Omit<TaskStep, 'at'>[] = [{ kind: 'error', text: message }];
      if (stderr) steps.push({ kind: 'text', text: stderr });
      return { steps, running: false, error: message };
    }
    return { steps: [], running: false };
  }

  if (type === 'result') {
    const result: ComputeRunResult = {
      subtype: String(event['subtype'] ?? 'success'),
      turns: Number(event['num_turns'] ?? 0),
      durationMs: Number(event['duration_ms'] ?? 0),
      costUsd: Number(event['total_cost_usd'] ?? 0),
    };
    const summary = typeof event['result'] === 'string' ? event['result'].trim() : '';
    return {
      steps: [{
        kind: 'result',
        text: `${result.turns} turns · ${(result.durationMs / 1000).toFixed(0)}s · $${result.costUsd.toFixed(4)}`,
        result,
        ...(summary ? { summary } : {}),
      }],
      result,
      running: false,
    };
  }

  // The owner's words to an agent. They start nothing by themselves.
  if (type === 'agent_said') {
    const text = String(event['text'] ?? '').trim();
    return { steps: text ? [{ kind: 'said', text }] : [] };
  }

  // An agent of a run changed state. Only an ending with words is a row.
  if (type === 'agent_state') {
    const state = String(event['state'] ?? '');
    if (state === 'failed') return { steps: [{ kind: 'error', text: 'failed' }], running: false };
    if (state === 'stopped') return { steps: [{ kind: 'meta', text: 'stopped' }], running: false };
    return { steps: [], running: state === 'running' };
  }

  // Anything else — a frame type this version does not know — is ignored,
  // never rendered as a guess and never an error.
  return { steps: [] };
}

/** Longest command or output a pane keeps; more is a file, not a log line. */
const KEEP_CHARS = 20_000;
const keep = (text: string) => (text.length > KEEP_CHARS ? `${text.slice(0, KEEP_CHARS)}\n…` : text);

/** Words of a `tool_result`: a string, or a list of text blocks. */
function resultText(content: unknown): string {
  if (typeof content === 'string') return content;
  if (!Array.isArray(content)) return '';
  return (content as Record<string, unknown>[])
    .map((part) => (typeof part?.['text'] === 'string' ? part['text'] : ''))
    .filter(Boolean)
    .join('\n');
}

const blocksOf = (event: StreamEvent) => {
  const content = (event['message'] as { content?: unknown })?.content;
  return Array.isArray(content) ? (content as Record<string, unknown>[]) : [];
};

/** The call's whole target, where `summarizeTool` keeps one short line of it. */
function wholeInput(input: Record<string, unknown>): string {
  for (const key of ['file_path', 'path', 'notebook_path', 'command', 'pattern', 'url', 'query', 'prompt', 'description']) {
    const value = input[key];
    if (typeof value === 'string' && value.trim()) return keep(value.trim());
  }
  return '';
}

/**
 * Add one frame to the steps, keeping tool results: a call carries its whole
 * input, and the result that answers it lands on the call itself. Everything
 * else is `reduceTailFrame`.
 */
export function appendTailFrame(steps: readonly TaskStep[], event: StreamEvent, at: number): TaskStep[] {
  if (event['type'] === 'user') {
    let next: TaskStep[] | null = null;
    for (const block of blocksOf(event)) {
      if (block['type'] !== 'tool_result') continue;
      const id = block['tool_use_id'];
      const name = block['tool_name'];
      const list: TaskStep[] = next ?? [...steps];
      const open = (step: TaskStep) => step.kind === 'tool' && !step.outcome;
      let index = typeof id === 'string' ? list.findIndex((s) => open(s) && s.callId === id) : -1;
      if (index < 0 && typeof id !== 'string') {
        index = list.findIndex((s) => open(s) && (typeof name !== 'string' || s.tool === name));
      }
      if (index < 0) continue;
      list[index] = {
        ...list[index]!,
        outcome: { ok: block['is_error'] !== true, text: keep(resultText(block['content']).trim()), at },
      };
      next = list;
    }
    return next ?? [...steps];
  }
  const added = reduceTailFrame(event).steps.map((step) => ({ ...step, at }) as TaskStep);
  if (event['type'] === 'assistant') {
    const calls = blocksOf(event).filter((b) => b['type'] === 'tool_use');
    let n = 0;
    for (const step of added) {
      if (step.kind !== 'tool') continue;
      const call = calls[n++];
      const full = wholeInput((call?.['input'] ?? {}) as Record<string, unknown>);
      if (full) step.full = full;
      if (typeof call?.['id'] === 'string') step.callId = call['id'];
    }
  }
  // A tally the stream did not give is left out, not written as zero.
  for (const step of added) {
    if (step.kind !== 'result' || !step.result || typeof event['total_cost_usd'] === 'number') continue;
    step.text = `${step.result.turns} turns · ${(step.result.durationMs / 1000).toFixed(0)}s`;
  }
  return [...steps, ...added];
}

export function useComputeTail({
  client,
  boxId,
  maxSteps = 300,
  enabled = true,
  source,
  results = false,
}: UseComputeTailOptions): UseComputeTailResult {
  const [steps, setSteps] = useState<TaskStep[]>([]);
  const [connected, setConnected] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ComputeRunResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const maxRef = useRef(maxSteps);
  maxRef.current = maxSteps;
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const sourceId = source?.id ?? null;

  useEffect(() => {
    if (!enabled || (!boxId && sourceId == null)) {
      setConnected(false);
      return;
    }

    // Switching boxes must not leave the previous box's output on screen
    // attributed to the new one.
    setSteps([]);
    setResult(null);
    setError(null);
    setRunning(false);

    const trim = (list: TaskStep[]) => (list.length > maxRef.current ? list.slice(list.length - maxRef.current) : list);
    const timeOf = (frame: StreamEvent) => {
      // The frame's own `ts` when it carries one: a replayed buffer arrives
      // all at once, and stamping it with arrival time would give a whole run
      // one timestamp. Live frames without `ts` keep arrival.
      const stamped = Date.parse(String(frame['ts'] ?? ''));
      return Number.isFinite(stamped) ? stamped : Date.now();
    };
    const take = (frames: readonly StreamEvent[]) => {
      const timed = frames.map((frame) => ({ frame, at: timeOf(frame), reduced: reduceTailFrame(frame) }));
      if (results) setSteps((prev) => trim(timed.reduce<TaskStep[]>((list, f) => appendTailFrame(list, f.frame, f.at), prev)));
      else if (timed.some((f) => f.reduced.steps.length > 0)) {
        setSteps((prev) => trim([...prev, ...timed.flatMap((f) => f.reduced.steps.map((s) => ({ ...s, at: f.at })))]));
      }
      for (const { reduced } of timed) {
        if (reduced.running !== undefined) setRunning(reduced.running);
        if (reduced.result) setResult(reduced.result);
        if (reduced.error) setError(reduced.error);
      }
    };

    const own = sourceRef.current;
    if (own) {
      let live = true;
      const leave = own.subscribe({
        connected: (up) => { if (live) setConnected(up); },
        frames: (frames) => { if (live) take(frames); },
        error: (message) => { if (live) setError(message); },
      });
      return () => { live = false; leave(); setConnected(false); };
    }

    const target = client.tail(boxId!);
    if (typeof EventSource !== 'function') {
      setError('live tail unavailable in this environment');
      return;
    }

    const stream = new EventSource(target.url, { withCredentials: target.withCredentials });

    stream.onopen = () => setConnected(true);

    stream.onmessage = (message) => {
      let frame: StreamEvent;
      try {
        frame = JSON.parse(message.data as string) as StreamEvent;
      } catch {
        return; // a keepalive or a partial frame
      }
      take([frame]);
    };

    // EventSource retries on its own, so a transient drop is not worth
    // surfacing. A permanent 404 (the box is gone) would otherwise retry
    // forever in silence, so the disconnected state is at least visible.
    stream.onerror = () => setConnected(false);

    return () => {
      stream.close();
      setConnected(false);
    };
  }, [client, boxId, enabled, sourceId, results]);

  return { steps, connected, running, result, error };
}
