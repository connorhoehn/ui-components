// The marks an agent wears wherever it is drawn: its number, its pulse, what
// it waits for. One spelling, so a row in the tree and a pane read as one.

import { useEffect, useRef, useState } from 'react';
import { cn } from '../../../lib/cn';
import { Button } from '../../ui/Button';
import type { AgentPulse, AgentWaiting } from '../lib/agentRun';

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
        {/* A command breaks between its words: "--" and its flag on two lines read as two things. */}
        {approval ? waiting.text.split(/(\s+)/).map((part, i) => (i % 2 ? part : <span key={i} className="inline-block max-w-full break-words">{part}</span>)) : waiting.text}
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
