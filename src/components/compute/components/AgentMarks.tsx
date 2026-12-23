// The marks an agent wears wherever it is drawn: its number, its pulse, what
// it waits for. One spelling, so a row in the tree and a pane read as one.

import { useEffect, useRef, useState } from 'react';
import { cn } from '../../../lib/cn';
import { commandWords } from '../../../lib/commandWords';
import { Button } from '../../ui/Button';
import { DocumentIcon, GlobeIcon, ImageIcon } from '../../ui/Icons';
import { outputsOf, type AgentOutput, type AgentOutputKind, type AgentPulse, type AgentWaiting } from '../lib/agentRun';

export function AgentNumber({ value, active = false, tone = 'surface' }: { value: number; active?: boolean; tone?: 'surface' | 'code' }) {
  return (
    <span
      data-testid="agent-number"
      className={cn(
        'shrink-0 inline-flex items-center justify-center h-4.5 min-w-4.5 px-1 rounded text-[11px] leading-none font-semibold tabular-nums',
        // Greys only: the focused one is the strong grey.
        tone === 'code' ? (active ? 'bg-code-subtle text-code-bg' : 'bg-code-raised text-code-text')
          : active ? 'bg-text-secondary text-surface' : 'bg-text-primary/8 text-text-secondary',
      )}
    >
      {value}
    </span>
  );
}

/** Two flashes start at least this far apart. */
const PULSE_GAP_MS = 1_000;
/** A pulse older than this is history: a pane opened later does not flash for it. */
const PULSE_FRESH_MS = 3_000;

/**
 * One soft flash of the ground it lies on, or, while `stuck`, a thin edge that stays. It
 * only animates opacity, over the content and out of the pointer's way, so
 * nothing under it is drawn again.
 */
export function PulseGround({ pulse, className }: { pulse?: AgentPulse | null | undefined; className?: string }) {
  const [shown, setShown] = useState<AgentPulse | null>(null);
  const lastAt = useRef(0);
  const kind = pulse?.kind;
  const at = pulse?.at;
  useEffect(() => {
    if (!kind || at === undefined) { setShown(null); return; }
    if (kind !== 'stuck') {
      const now = Date.now();
      if (now - at > PULSE_FRESH_MS) { setShown(null); return; }
      if (now - lastAt.current < PULSE_GAP_MS) return;
      lastAt.current = now;
    }
    setShown({ kind, at });
  }, [kind, at]);
  if (!shown) return null;
  return (
    <span
      // A new element starts the animation again; the edge just stays.
      key={shown.kind === 'stuck' ? 'stuck' : `${shown.kind}-${shown.at}`}
      aria-hidden="true"
      data-testid="agent-pulse"
      data-pulse={shown.kind}
      className={cn('uic-agent-pulse absolute inset-0 pointer-events-none rounded-[inherit]', className)}
    />
  );
}

const OUTPUT: Record<AgentOutputKind, { Icon: typeof GlobeIcon; one: string; many: string }> = {
  page: { Icon: GlobeIcon, one: 'page', many: 'pages' },
  image: { Icon: ImageIcon, one: 'image', many: 'images' },
  report: { Icon: DocumentIcon, one: 'report', many: 'reports' },
};
const OUTPUT_KINDS = Object.keys(OUTPUT) as AgentOutputKind[];

export const outputIcon = (kind: AgentOutputKind) => OUTPUT[kind].Icon;
/** `1 page, 2 images`, or nothing. */
export const outputWords = (outputs: readonly AgentOutput[] | null | undefined): string => OUTPUT_KINDS.flatMap((kind) => {
  const n = outputsOf(outputs, kind).length;
  return n ? [`${n} ${n === 1 ? OUTPUT[kind].one : OUTPUT[kind].many}`] : [];
}).join(', ');

export interface OutputMarksProps {
  outputs: readonly AgentOutput[] | null | undefined;
  /** Whose they are, for the button's name. */
  name: string;
  /** Absent, they only say that there is something. */
  onOpen?: ((kind: AgentOutputKind) => void) | undefined;
  tone?: 'surface' | 'code';
}

/** What an agent made: a globe, a picture, a document, with a count from two on. One pulses once when something is added to it. */
export function OutputMarks({ outputs, name, onOpen, tone = 'surface' }: OutputMarksProps) {
  const known = useRef<Set<string> | null>(null);
  const [news, setNews] = useState<Partial<Record<AgentOutputKind, number>>>({});
  useEffect(() => {
    const before = known.current;
    known.current = new Set([...(before ?? []), ...(outputs ?? []).map((o) => o.id)]);
    // What was there when the row was first drawn is not news.
    const added = before ? (outputs ?? []).filter((o) => !before.has(o.id)) : [];
    if (added.length) setNews((was) => added.reduce((all, o) => ({ ...all, [o.kind]: (was[o.kind] ?? 0) + 1 }), was));
  }, [outputs]);
  if (!outputs?.length) return null;
  const box = 'h-5 min-w-5 px-0.5 inline-flex items-center justify-center gap-0.5 rounded text-[11px] leading-none tabular-nums';
  return (
    <span data-testid="agent-outputs" className={cn('shrink-0 inline-flex items-center', tone === 'code' ? 'text-code-subtle' : 'text-text-secondary')}>
      {OUTPUT_KINDS.map((kind) => {
        const all = outputsOf(outputs, kind);
        if (!all.length) return null;
        const { Icon, one, many } = OUTPUT[kind];
        const count = all.length > 1 ? `${all.length} ${many}` : one;
        const titles = all.map((o) => o.title).join('\n');
        const fresh = news[kind];
        // A new element starts the pulse again; the button around it stays, and keeps the keyboard.
        const inside = <span key={fresh ?? 0} {...(fresh ? { 'data-new': '' } : {})} className="uic-agent-output inline-flex items-center gap-0.5 rounded"><Icon size={14} />{all.length > 1 && <span>{all.length}</span>}</span>;
        if (!onOpen) {
          return <span key={kind} data-output={kind} aria-hidden="true" title={titles} className={box}>{inside}</span>;
        }
        return (
          <button
            key={kind} type="button" data-ui-part="" data-output={kind}
            aria-label={`Show ${count === one ? `the ${one}` : count} of ${name}`} title={titles}
            onClick={(e) => { e.stopPropagation(); onOpen(kind); }}
            className={cn(box, 'm-0 border-none bg-transparent cursor-pointer text-inherit', tone === 'code'
              ? 'hover:text-code-text hover:bg-code-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-code-blue'
              : 'hover:text-text-primary hover:bg-text-primary/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-field')}
          >
            {inside}
          </button>
        );
      })}
    </span>
  );
}

export interface WaitingLineProps {
  waiting: AgentWaiting;
  name: string;
  /** Absent, the line only says what is waited for. */
  onDecide?: ((decision: 'approve' | 'reject') => void | Promise<void>) | undefined;
}

/** What an agent waits for, whole: nobody should allow a command cut short. */
export function WaitingLine({ waiting, name, onDecide }: WaitingLineProps) {
  const [busy, setBusy] = useState(false);
  const approval = waiting.kind === 'approval';
  const decide = async (decision: 'approve' | 'reject') => {
    setBusy(true);
    try { await onDecide?.(decision); } finally { setBusy(false); }
  };
  return (
    <div
      role="group"
      aria-label={`${name} ${approval ? 'needs approval' : 'has a question'}`}
      data-testid="lab-pane-waiting"
      data-waiting={waiting.kind}
      className="shrink-0 flex flex-wrap items-center gap-x-2 gap-y-1.5 px-2.5 py-1.5 border-t border-code-peach/40 bg-code-peach/10 text-[12px]"
    >
      <span className="flex gap-2 min-w-0 grow basis-40 leading-5">
      <span aria-hidden="true" className="shrink-0 font-mono font-semibold text-code-peach">{approval ? '$' : '?'}</span>
      <span className={cn('min-w-0 flex-1 max-h-24 overflow-y-auto break-words text-code-text', approval && 'font-mono')}>
        {approval ? commandWords(waiting.text) : waiting.text}
      </span>
      </span>
      {approval && onDecide && (
        <span className="shrink-0 inline-flex gap-1.5">
          <Button size="sm" tone="code" variant="primary" disabled={busy} aria-label={`Approve for ${name}`} onClick={() => void decide('approve')}>Approve</Button>
          <Button size="sm" tone="code" variant="secondary" disabled={busy} aria-label={`Reject for ${name}`} onClick={() => void decide('reject')}>Reject</Button>
        </span>
      )}
    </div>
  );
}
