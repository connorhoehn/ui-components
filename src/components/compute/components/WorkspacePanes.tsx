// The two read-only pane kinds the workspace lab adds beside the terminal.
//
// Both read the SAME stream the classic tail pane reads (`useComputeTail`,
// i.e. the box's `/tail` SSE), because there is only one honest source for
// "what is happening on that box": whatever it is emitting. They are two
// readings of it, not two feeds.
//
//   Bot logs — every step as a timestamped log line, for skimming a bot's
//              output: follow or pause, filter to one source, search, and a
//              footer with the live byte rate so a silent pane and a stalled
//              stream are told apart.
//   Agent    — the same steps as a task checklist: what the agent has done
//              (✓), what it is doing now (◌), and how long the run has gone.
//
// Neither costs a shell slot, so a window can watch several boxes this way
// while one terminal does the typing.

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { cn } from '../../../lib/cn';
import Chip from '../../shared/Chip';
import InlineAlert from '../../shared/InlineAlert';
import { Link } from '../../shared/Link';
import { Button } from '../../ui/Button';
import { LogStream, type LogLevel, type LogLine } from '../../shared/LogStream';
import { DropdownMenu } from '../../shared/DropdownMenu';
import { StatusDot } from '../../shared/StatusDot';
import { SearchInput } from '../../shared/SearchInput';
import { SearchIcon } from '../../ui/Icons';
import { useCompute } from '../context/ComputeContext';
import { useComputeTail } from '../hooks/useComputeTail';
import { withOutputLines } from '../lib/outputLines';
import type { PlanItem, TaskStep } from '../hooks/useComputeTask';
import { runInstructionAsTasks, useLabInstruct } from '../context/LabInstructContext';
import { isLocalComputer } from '../lib/fleetSummary';
import type { AgentLogDetail, PaneKindContext } from '../lib/paneKinds';
import { agentElapsedMs, type PaneEventSource } from '../lib/agentRun';
import type { PaneSubject } from '../lib/labView';
import { AgentLogRow, type CallState } from './AgentLogRow';
import { WaitingLine } from './AgentMarks';
import { LogText } from './LogText';
import { PROMPT_SIGN, TerminalPrompt } from './TerminalPrompt';
import { statusOf } from '../lib/status';
import type { Computer } from '../types';

/** `08:08:41` — the log's own clock, local time, seconds resolution. */
export function clockTime(at: number): string {
  const d = new Date(at);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

/** `4:12`, `1:02:09` — elapsed time as a run clock reads it. */
export function elapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/** Severity of a step, read the way a log reader expects it. */
export function stepLevel(step: TaskStep): LogLevel {
  if (step.kind === 'error' || step.output === 'failed') return 'error';
  if (step.kind === 'job_end') return step.jobOk === false ? 'error' : 'info';
  if (step.kind === 'meta') return 'debug';
  if (step.kind === 'gate') return 'warn';
  // Text the agent wrote about a problem is still the agent talking, but a
  // reader scanning for trouble wants it lifted out of the INFO wall.
  if (step.kind === 'text' && /\b(warn|warning|retry|retrying|timed out|slow)\b/i.test(step.text)) return 'warn';
  return 'info';
}

/** What emitted a step — the source column and the filter's vocabulary. */
export function stepSource(step: TaskStep): string {
  if (step.kind === 'tool') return step.tool ?? 'tool';
  if (step.kind === 'job' || step.kind === 'job_end') return step.jobKind ?? 'dispatcher';
  if (step.kind === 'meta') return 'runtime';
  if (step.kind === 'result') return 'result';
  if (step.kind === 'error') return 'error';
  if (step.kind === 'gate') return 'gate';
  if (step.kind === 'delivery') return 'delivery';
  return 'agent';
}

/**
 * Bytes per second over the trailing window, from the steps' own timestamps.
 *
 * Measured on the text that arrived, not guessed from a frame count: "2.4
 * KB/s" means that much log reached this pane in the last ten seconds, and a
 * stream that has gone quiet reads 0 B/s rather than its lifetime average.
 */
export function byteRate(steps: readonly TaskStep[], now: number, windowMs = 10_000): number {
  let bytes = 0;
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const step = steps[i]!;
    if (now - step.at > windowMs) break;
    bytes += step.text.length + (step.tool?.length ?? 0);
  }
  return bytes / (windowMs / 1000);
}

export function formatRate(bytesPerSecond: number): string {
  if (bytesPerSecond >= 1024) return `${(bytesPerSecond / 1024).toFixed(1)} KB/s`;
  return `${Math.round(bytesPerSecond)} B/s`;
}

/** A clock that ticks only while something is moving. */
export function useNow(active: boolean, intervalMs = 1_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [active, intervalMs]);
  return now;
}

// ── Bot logs ────────────────────────────────────────────────────────────────

export interface LogsPaneProps {
  computer: Computer;
  registerPane?: PaneKindContext['registerPane'];
  /** The pane's own events, in place of the computer's `/tail`. */
  events?: PaneEventSource | undefined;
  /** `results` keeps what each tool call printed and whether it failed. Default `steps`. */
  log?: AgentLogDetail | undefined;
  className?: string;
}

const ALL_SOURCES = '';

export function LogsPane({ computer, registerPane, events, log = 'steps', className }: LogsPaneProps) {
  const { client } = useCompute();
  const heard = useComputeTail({ client, boxId: computer.id, source: events, results: log === 'results' });
  const tail = useMemo(() => ({ ...heard, steps: withOutputLines(heard.steps) }), [heard]);
  const [paused, setPaused] = useState(false);
  // Paused means the view holds still — not merely that it stops scrolling.
  // The steps keep arriving underneath and are counted, so resuming shows
  // what was missed rather than pretending nothing happened.
  const [frozenAt, setFrozenAt] = useState<number | null>(null);
  const [source, setSource] = useState(ALL_SOURCES);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const now = useNow(tail.connected && !paused);

  useEffect(() => {
    if (!registerPane) return;
    registerPane({ focus: () => rootRef.current?.querySelector<HTMLElement>('[role="log"]')?.focus() });
    return () => registerPane(null);
  }, [registerPane]);

  const steps = frozenAt == null ? tail.steps : tail.steps.slice(0, frozenAt);
  const missed = frozenAt == null ? 0 : tail.steps.length - frozenAt;
  const sources = useMemo(
    () => [...new Set(tail.steps.map(stepSource))].sort(),
    [tail.steps],
  );

  const lines = useMemo<LogLine[]>(() => {
    const needle = query.trim().toLowerCase();
    return steps
      .map((step, index) => ({ step, index }))
      .filter(({ step }) => !source || stepSource(step) === source)
      .filter(({ step }) => !needle || `${step.tool ?? ''} ${step.text}`.toLowerCase().includes(needle))
      .map(({ step, index }) => ({
        id: `${index}`,
        timestamp: clockTime(step.at),
        level: stepLevel(step),
        source: stepSource(step),
        // The tool already leads the line as its source; repeating it in the
        // message read "[Bash] Bash npm test".
        message: step.text,
      }));
  }, [steps, source, query]);

  const togglePause = () => {
    if (paused) {
      setPaused(false);
      setFrozenAt(null);
    } else {
      setPaused(true);
      setFrozenAt(tail.steps.length);
    }
  };

  const rate = byteRate(tail.steps, now);

  return (
    <div ref={rootRef} data-testid="logs-pane" className={cn('@container flex flex-col h-full min-h-0 bg-code-bg', className)}>
      <div className="shrink-0 flex items-center gap-2 px-2 py-1 border-b border-code-border text-[11px] font-mono">
        <DropdownMenu
          trigger={<span className="text-[11px] font-mono whitespace-nowrap">{source || 'all sources'} ▾</span>}
          triggerLabel="Log source"
          triggerVariant="link"
          sections={[{
            items: [
              { label: 'All sources', active: !source, onSelect: () => setSource(ALL_SOURCES) },
              ...sources.map((s) => ({ label: s, active: s === source, onSelect: () => setSource(s) })),
            ],
          }]}
        />
        {searching ? (
          <SearchInput
            value={query}
            onChange={setQuery}
            onClear={() => { setQuery(''); setSearching(false); }}
            placeholder="Filter lines…"
            className="w-40"
          />
        ) : (
          <button
            data-ui-part=""
            type="button"
            onClick={() => setSearching(true)}
            aria-label="Search the log"
            title="Search the log"
            className="inline-flex bg-transparent border-none cursor-pointer text-code-muted hover:text-code-text p-0"
          >
            <SearchIcon size={13} />
          </button>
        )}
        <span className="flex-1" />
        <span data-testid="logs-pane-following" className="hidden @[16rem]:inline-flex items-center gap-1 text-code-muted whitespace-nowrap">
          <StatusDot size="xs" color={paused ? 'var(--color-text-tertiary)' : 'var(--color-success)'} pulse={!paused && tail.running} />
          {paused ? `Paused${missed > 0 ? ` · ${missed} new` : ''}` : tail.connected ? 'Following live' : 'Not connected'}
        </span>
      </div>

      <LogStream
        lines={lines}
        follow={!paused}
        title={null}
        tone="transparent"
        showSource
        className="flex-1 min-h-0 rounded-none border-0 shadow-none"
        emptyMessage={
          tail.error
            ?? (computer.currentTask ? `waiting for output · ${computer.currentTask}` : 'Nothing has been logged on this computer yet.')
        }
        data-testid="logs-pane-stream"
      />

      <div className="shrink-0 flex items-center gap-2 px-2 py-1 border-t border-code-border text-[11px] font-mono text-code-muted">
        <StatusDot size="xs" color={paused ? 'var(--color-text-tertiary)' : 'var(--color-success)'} />
        <span data-testid="logs-pane-rate" className="tabular-nums">
          {paused ? 'Paused' : 'Following'} · {formatRate(rate)}
        </span>
        <span className="flex-1" />
        <button
          data-ui-part=""
          type="button"
          onClick={togglePause}
          aria-pressed={paused}
          data-testid="logs-pane-pause"
          className="bg-transparent border border-code-border rounded px-1.5 py-0.5 cursor-pointer text-code-text hover:bg-code-surface"
        >
          {paused ? '▶ Resume' : '⏸ Pause'}
        </button>
      </div>
    </div>
  );
}

// ── Agent ───────────────────────────────────────────────────────────────────

export interface AgentPaneProps {
  computer: Computer;
  registerPane?: PaneKindContext['registerPane'];
  /** The pane's own events, in place of the computer's `/tail`. */
  events?: PaneEventSource | undefined;
  /**
   * `results`: one line per tool call, whole on a click, with what it printed under it
   * (red when it failed), and the view stays put while someone reads further up.
   * Default `steps`.
   */
  log?: AgentLogDetail | undefined;
  /** The agent of a run this pane is about; its state and times win over the computer's. */
  subject?: PaneSubject | undefined;
  /** Sent with a reply, so a host knows which pane it came from. */
  paneId?: string | undefined;
  /** Paths, results, measures and flags each in their own colour. */
  colored?: boolean | undefined;
  /** Without the bar under the log. */
  bare?: boolean | undefined;
  /** False says what is asked with no field to answer in. Default true. */
  reply?: boolean | undefined;
  /** A prompt after the last line, to type to the agent. Default false. */
  prompt?: boolean | undefined;
  className?: string;
}

/**
 * The current run's steps — everything since the last run boundary.
 *
 * A box that has run five tasks has five runs in its tail; the checklist is
 * about the one in front of you. A boundary is a dispatcher job start or a
 * `task_started` meta step, whichever came last.
 */
export function currentRun(steps: readonly TaskStep[]): TaskStep[] {
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const step = steps[i]!;
    if (step.kind === 'job') return steps.slice(i);
  }
  return [...steps];
}

/**
 * The run's plan: the latest `TodoWrite` in these steps. A later one
 * replaces an earlier one outright — the agent rewrites the whole list each
 * time, so merging would resurrect items it dropped.
 */
export function latestPlan(steps: readonly TaskStep[]): PlanItem[] | null {
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const plan = steps[i]!.plan;
    if (plan) return plan;
  }
  return null;
}

/**
 * What the agent last said — the question a `waiting` box is waiting on.
 *
 * The fleet marks a box `waiting` when its run's last words end with `?`;
 * those words are the last assistant text, or the `result` frame's own
 * summary when the run closed on it. Null when the run said nothing.
 */
export function pendingQuestion(steps: readonly TaskStep[]): string | null {
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const step = steps[i]!;
    if (step.kind === 'result' && step.summary) return step.summary;
    if (step.kind === 'text' && step.text) return step.text;
    // The owner's own words after it are the answer.
    if (step.kind === 'said') return null;
    // A new prompt is a run boundary: what came before it was answered.
    if (step.kind === 'meta' && !step.text.startsWith('model: ')) return null;
  }
  return null;
}

const DONE_GLYPH: Partial<Record<TaskStep['kind'], string>> = {
  tool: '✓',
  result: '✓',
  job_end: '✓',
  error: '✗',
  job: '▶',
  meta: '›',
  text: '·',
  gate: '⚠',
  delivery: '⇪',
};

const PLAN_GLYPH: Record<PlanItem['status'], { glyph: string; className: string; word: string }> = {
  completed: { glyph: '✓', className: 'text-code-green', word: 'done' },
  in_progress: { glyph: '◌', className: 'text-code-blue animate-pulse motion-reduce:animate-none', word: 'in progress' },
  pending: { glyph: '○', className: 'text-code-muted', word: 'pending' },
};

function PlanChecklist({ plan }: { plan: readonly PlanItem[] }) {
  const done = plan.filter((item) => item.status === 'completed').length;
  return (
    <section data-ui-part="" data-testid="agent-pane-plan" aria-label="Plan" className="shrink-0 px-3 py-2 border-b border-code-border">
      <div className="flex items-center gap-2 text-[11px] text-code-muted">
        <span className="font-semibold text-code-text">Plan</span>
        <span data-testid="agent-pane-plan-tally" className="tabular-nums">{done} of {plan.length} done</span>
      </div>
      <ol className="m-0 mt-1 p-0 list-none flex flex-col gap-0.5">
        {plan.map((item, i) => {
          const meta = PLAN_GLYPH[item.status];
          return (
            <li key={`${i}-${item.content}`} data-plan-status={item.status} className="flex gap-2 min-w-0">
              <span aria-hidden="true" className={cn('shrink-0 w-3', meta.className)}>{meta.glyph}</span>
              <span className="sr-only">{meta.word}: </span>
              <span
                className={cn(
                  'min-w-0 break-words',
                  item.status === 'completed' ? 'text-code-muted line-through'
                    : item.status === 'in_progress' ? 'text-code-text' : 'text-code-subtle',
                )}
              >
                {item.status === 'in_progress' && item.activeForm ? item.activeForm : item.content}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

interface QuestionReplyProps {
  computer: Computer;
  question: string;
  paneId?: string | undefined;
  /** An agent of a run is answered through the host's route, whatever it runs on. */
  viaHost?: boolean;
}

/**
 * The question a `waiting` box asked, and a reply that answers it.
 *
 * The reply goes through the lab's instruction route — the host's
 * `onInstruct` when it gave one, the resumed agent task otherwise — so it
 * is exactly what a Nudge aimed at this box would do.
 */
function QuestionReply({ computer, question, paneId, viaHost = false }: QuestionReplyProps) {
  const { client, notify } = useCompute();
  const labRoute = useLabInstruct();
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const laptop = isLocalComputer(computer) && !(viaHost && labRoute);

  const send = async (event?: FormEvent) => {
    event?.preventDefault();
    const reply = text.trim();
    if (!reply || sending || laptop) return;
    setSending(true);
    setProblem(null);
    try {
      const outcome = labRoute
        ? await (viaHost && paneId ? labRoute(reply, [computer], paneId) : labRoute(reply, [computer]))
        : await runInstructionAsTasks(client, reply, [computer]);
      const delivered = outcome?.delivered ?? 1;
      if (delivered > 0) {
        setText('');
        notify({ tone: 'success', title: `Reply sent to ${computer.label}` });
      } else {
        // Kept in the box: a refusal is usually fixed elsewhere, then retried as written.
        setProblem(outcome?.detail ?? `${computer.label} did not take the reply.`);
      }
    } catch (err) {
      setProblem(err instanceof Error ? err.message : 'The reply was not sent.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div data-testid="agent-pane-question" className="shrink-0 px-3 py-2 border-t border-code-border flex flex-col gap-1.5">
      <InlineAlert tone="warning" palette="code" className="text-[12px]">
        <span className="block font-semibold">Needs you</span>
        <span data-testid="agent-pane-question-text" className="block break-words text-code-text">{question}</span>
      </InlineAlert>
      {laptop ? (
        <span className="text-[11px] text-code-muted">
          This laptop has no runtime session to resume — answer it from its own terminal.
        </span>
      ) : (
        <form onSubmit={(e) => void send(e)} className="flex items-end gap-2">
          <textarea
            data-ui-part=""
            data-testid="agent-pane-reply"
            aria-label={`Reply to ${computer.label}`}
            rows={2}
            value={text}
            disabled={sending}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
            placeholder="Answer the agent — ⏎ to send"
            className="flex-1 min-w-0 resize-none rounded border border-code-border bg-code-surface px-2 py-1 text-[12px] text-code-text caret-code-blue placeholder:text-code-raised outline-none focus-visible:ring-1 focus-visible:ring-code-blue disabled:opacity-60"
          />
          <Button type="submit" size="sm" tone="code" variant="primary" disabled={sending || !text.trim()} data-testid="agent-pane-reply-send">
            {sending ? 'Sending…' : 'Reply'}
          </Button>
        </form>
      )}
      {problem && (
        <InlineAlert tone="error" palette="code" className="text-[12px]" data-testid="agent-pane-reply-error">
          {problem}
        </InlineAlert>
      )}
    </div>
  );
}

function GateRow({ step }: { step: TaskStep }) {
  const gate = step.gate!;
  return (
    <div className="min-w-0 flex-1 rounded border border-code-peach/50 bg-code-peach/10 px-2 py-1 text-code-peach">
      <span className="font-semibold">Held at the {gate.gate} gate</span>
      {gate.workItemTitle && <span className="text-code-subtle"> · {gate.workItemTitle}</span>}
      <span className="block break-words text-code-subtle">{gate.error}</span>
      {gate.confirmFlag && <span className="block text-code-muted">needs {gate.confirmFlag}</span>}
    </div>
  );
}

function DeliveryRow({ step }: { step: TaskStep }) {
  const d = step.delivery!;
  return (
    <div className="min-w-0 flex-1 flex flex-wrap items-center gap-x-2 gap-y-1 rounded border border-code-green/40 bg-code-green/10 px-2 py-1">
      <span className="font-semibold text-code-green">Change posted for review</span>
      <span className="min-w-0 break-words text-code-subtle">{d.title}</span>
      {d.commitSha && <Chip size="xs" mono palette="code" tone="neutral">{d.commitSha.slice(0, 7)}</Chip>}
      {d.prUrl ? (
        <Link href={d.prUrl} external className="text-code-blue" data-testid="agent-pane-pr-link">
          {d.prNumber !== undefined ? `PR #${d.prNumber}` : 'Open PR'}
        </Link>
      ) : d.prNumber !== undefined ? (
        <span className="text-code-muted">PR #{d.prNumber}</span>
      ) : null}
    </div>
  );
}

/** Its own component, so a second passing draws the clock and not the whole log. */
function RunClock({ running, subject, started, lastAt }: { running: boolean; subject: PaneSubject | undefined; started: number; lastAt: number }) {
  const now = useNow(running || subject?.state === 'waiting');
  const own = subject?.state
    ? agentElapsedMs({ state: subject.state, startedAt: subject.startedAt ?? null, endedAt: subject.endedAt ?? null }, now)
    : null;
  return (
    <span className="tabular-nums" title="Since this run's first step">
      {running ? '⟳ ' : ''}{elapsed(own ?? (running ? now : lastAt) - started)}
    </span>
  );
}

export function AgentPane({ computer, registerPane, events, log = 'steps', subject, paneId, colored = false, bare = false, reply = true, prompt = false, className }: AgentPaneProps) {
  const { client } = useCompute();
  const results = log === 'results';
  const tail = useComputeTail({
    client, boxId: computer.id, source: events, results, ...(results ? { maxSteps: 600 } : {}),
  });
  const listRef = useRef<HTMLOListElement>(null);
  const status = statusOf(computer);
  // A run's own record of its agent beats what its stream last implied.
  const running = subject?.state ? subject.state === 'running' : tail.running || status === 'running';
  const pinnedRef = useRef(true);
  const toPrompt = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!registerPane) return;
    registerPane({ focus: () => (toPrompt.current ?? (() => listRef.current?.focus()))(), ...(prompt ? { prompt: () => toPrompt.current?.() } : {}) });
    return () => registerPane(null);
  }, [registerPane, prompt]);
  const onPromptReady = useCallback((focus: (() => void) | null | undefined) => { toPrompt.current = focus ?? null; }, []);

  const run = currentRun(tail.steps);
  const plan = latestPlan(run);
  // The plan is drawn above as a checklist; its TodoWrite calls would only
  // repeat it as "✓ TodoWrite" rows in the log below.
  const rows = run.filter((s) => !s.plan);
  useEffect(() => {
    const node = listRef.current;
    if (node && (!results || pinnedRef.current)) node.scrollTop = node.scrollHeight;
  }, [rows.length, results, results ? tail.steps : null]);

  const toolSteps = rows.filter((s) => s.kind === 'tool');
  const lastToolIndex = running ? rows.map((s) => s.kind).lastIndexOf('tool') : -1;
  // Where the stream carries results, a call is open until its own arrives, so
  // two at once both show it; without them the last call stands for the one running.
  const paired = results && rows.some((s) => s.outcome);
  const callState = (step: TaskStep, i: number): CallState => {
    if (step.outcome) return step.outcome.ok ? 'done' : 'failed';
    if (running && (paired || i === lastToolIndex)) return 'running';
    return paired ? 'unknown' : 'done';
  };
  const open = paired ? toolSteps.filter((s) => !s.outcome).length * (running ? 1 : 0) : lastToolIndex >= 0 ? 1 : 0;
  // The pane keeps the latest steps only; a long run's own count is the true one.
  const calls = Math.max(toolSteps.length, subject?.toolCalls ?? 0);
  const time = (value: string | null | undefined) => { const at = Date.parse(value ?? ''); return Number.isFinite(at) ? at : null; };
  const started = time(subject?.startedAt) ?? run[0]?.at ?? null;
  const lastAt = run.reduce((at, s) => Math.max(at, s.outcome?.at ?? s.at), 0);
  const failed = run.some((s) => s.kind === 'error');
  const held = run.some((s) => s.kind === 'gate');
  const question = status === 'waiting' ? (subject?.waiting?.text ?? pendingQuestion(tail.steps) ?? computer.currentTask ?? null) : null;

  return (
    <div data-testid="agent-pane" className={cn('flex flex-col h-full min-h-0 bg-code-bg font-mono text-[12px]', className)}>
      {computer.currentTask && (
        <div className="shrink-0 px-3 py-1.5 border-b border-code-border text-code-subtle truncate" title={computer.currentTask}>
          {computer.currentTask}
        </div>
      )}
      {plan && plan.length > 0 && <PlanChecklist plan={plan} />}
      <ol
        ref={listRef}
        tabIndex={0}
        {...(results ? {
          onScroll: (e) => {
            const el = e.currentTarget;
            pinnedRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 32;
          },
        } : {})}
        aria-label={`Agent steps on ${computer.label}`}
        className={cn(
          'relative min-h-0 overflow-y-auto m-0 px-3 py-2 list-none flex flex-col gap-1 outline-none focus-visible:ring-1 focus-visible:ring-code-blue focus-visible:ring-inset',
          // The prompt comes right after the last line, and stays in view under a long log.
          prompt ? 'flex-initial pb-1' : 'flex-1',
        )}
      >
        {rows.length === 0 && (
          <li className="text-code-muted">
            {tail.error ?? (subject ? (subject.state === 'queued' ? 'Not started yet.' : 'Nothing recorded yet.') : status === 'provisioning'
              ? 'Starting the computer — the agent’s steps appear once it is up.'
              : computer.currentTask ? 'Waiting for the agent’s first step…' : 'No agent run on this computer yet.')}
          </li>
        )}
        {rows.map((step, i) => {
          if (results && step.kind === 'tool') {
            const state = callState(step, i);
            return (
              <li key={step.callId ?? `${step.at}-${i}`} data-step-kind="tool" data-call-state={state} className="min-w-0">
                <AgentLogRow step={step} state={state} time={clockTime} colored={colored} />
              </li>
            );
          }
          if (step.kind === 'said') {
            return (
              <li key={`${step.at}-${i}`} data-step-kind="said" className="flex gap-2 min-w-0 -mx-3 px-3 py-0.5 bg-code-raised/40 text-code-text">
                <span className="shrink-0 text-code-muted tabular-nums">{clockTime(step.at)}</span>
                <span aria-hidden="true" className="shrink-0 w-3">{PROMPT_SIGN}</span>
                <span className="sr-only">You: </span>
                <span className="min-w-0 break-words whitespace-pre-wrap">{step.text}</span>
              </li>
            );
          }
          const inFlight = i === lastToolIndex;
          return (
            <li key={`${step.at}-${i}`} data-step-kind={step.kind} className="flex gap-2 min-w-0">
              <span className="shrink-0 text-code-muted tabular-nums">{clockTime(step.at)}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'shrink-0 w-3',
                  inFlight ? 'text-code-blue animate-pulse'
                    : step.kind === 'error' ? 'text-code-red'
                      : step.kind === 'gate' ? 'text-code-peach'
                        : step.kind === 'tool' || step.kind === 'result' || step.kind === 'delivery' ? 'text-code-green'
                          : 'text-code-muted',
                )}
              >
                {inFlight ? '◌' : DONE_GLYPH[step.kind] ?? '·'}
              </span>
              {step.kind === 'gate' && step.gate ? <GateRow step={step} />
                : step.kind === 'delivery' && step.delivery ? <DeliveryRow step={step} />
                  : (
                    <>
                      {step.tool && <span className={cn('shrink-0', colored ? 'text-code-mauve' : 'text-code-text')}>{step.tool}</span>}
                      <span className={cn('min-w-0 break-words', step.kind === 'error' ? 'text-code-red' : colored && !step.tool ? 'text-code-text' : 'text-code-subtle')}>
                        {colored && step.kind !== 'error' ? <LogText text={step.text} /> : step.text}
                      </span>
                    </>
                  )}
            </li>
          );
        })}
      </ol>
      {prompt && <TerminalPrompt computer={computer} paneId={paneId} onReady={onPromptReady} />}
      {/* An approval, and what is asked where nothing is typed, are the lab's line under any kind of pane. */}
      {question && reply && subject?.waiting?.kind !== 'approval'
        && <QuestionReply computer={computer} question={question} paneId={paneId} viaHost={!!subject} />}
      {question && !reply && !subject?.waiting && <WaitingLine waiting={{ kind: 'question', text: question }} name={computer.label} />}
      {!bare && <div className="shrink-0 flex items-center gap-2 px-3 py-1 border-t border-code-border text-[11px] text-code-muted">
        <span data-testid="agent-pane-tally" className="tabular-nums">
          {calls - open} done
          {open > 0 && ` · ${open} running`}
          {held && ' · held at a gate'}
          {failed && ' · failed'}
        </span>
        <span className="flex-1" />
        {started != null && (
          <RunClock running={running} subject={subject} started={started} lastAt={lastAt} />
        )}
      </div>}
    </div>
  );
}
