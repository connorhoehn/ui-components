// What the two pages that run a scenario share (`ScenarioControls`, `RunSheet`): its clock, why a press was turned down, and the reason
// for a skip, asked where the press was.

import { useEffect, useId, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { formatClock } from '../../lib/formatClock';
import { Input } from '../forms/Input';
import { Button } from '../ui/Button';
import { T } from '../shared/Text';

/** A callback that returns a promise holds its control until it settles; one rejected with an Error has its message shown there. */
export type Act = void | Promise<unknown>;

export interface ScenarioClockProps {
  /** `held`: everything is on hold and the clock stands still. `ended`: nothing more can be sent. Default `running`. */
  state?: 'running' | 'held' | 'ended';
  /** Time on the scenario's clock as these props were made; the panel counts on from it while `running`. */
  elapsedMs: number;
  /** How long the scenario is meant to take. */
  totalMs: number;
  /** Scenario time per real time, for a rehearsal at double speed. Default 1. */
  pace?: number;
}

/** Scenario time now: counts on from the last value the host gave, at the scenario's pace. */
export function useScenarioClock(elapsedMs: number, running: boolean, pace: number): number {
  const [anchor, setAnchor] = useState(() => ({ elapsedMs, running, pace, at: Date.now() }));
  const [now, setNow] = useState(anchor.at);
  if (anchor.elapsedMs !== elapsedMs || anchor.running !== running || anchor.pace !== pace) {
    const at = Date.now();
    setAnchor({ elapsedMs, running, pace, at });
    setNow(at);
  }
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running]);
  return running ? elapsedMs + Math.max(0, now - anchor.at) * pace : elapsedMs;
}

/** The clock, what is left, and the hold on everything. */
export function ScenarioClockBar({ clock, totalMs, state, busy, refusal, onToggle, before, after, className, testId }: {
  clock: number;
  totalMs: number;
  state: 'running' | 'held' | 'ended';
  busy: boolean;
  refusal?: string;
  onToggle?: () => void;
  /** Other acts on the whole round, on either side of Hold all. */
  before?: ReactNode;
  after?: ReactNode;
  className?: string;
  testId: string;
}) {
  const left = totalMs - clock;
  const held = state === 'held';
  const ended = state === 'ended';
  return (
    <>
      <div className={cn('flex shrink-0 items-center gap-2 border-b border-border px-3 py-2', className)}>
        <div role="timer" className="flex min-w-0 flex-1 items-baseline gap-2" data-testid={`${testId}-clock`}>
          <T size="sm" weight="semibold" tabular>{formatClock(clock)}</T>
          <T size="xs" tone={left < 0 && !ended ? 'warning' : 'secondary'} tabular truncate>
            {ended ? 'Ended' : left < 0 ? `${formatClock(-left)} over` : `${formatClock(left)} left`}
          </T>
        </div>
        {held && <T size="xs" weight="medium" tone="warning">On hold</T>}
        {before}
        {!ended && onToggle && (
          <Button size="sm" variant={held ? 'primary' : 'secondary'} disabled={busy} onClick={onToggle} data-testid={`${testId}-hold-all`}>
            {held ? 'Release all' : 'Hold all'}
          </Button>
        )}
        {after}
      </div>
      <Refused sentence={refusal} className="px-3 pt-2" />
    </>
  );
}

/** Why the last act was turned down, on the spot it was tried. */
export function Refused({ sentence, className }: { sentence?: string; className?: string }) {
  return sentence ? <T as="p" role="alert" size="xs" tone="danger" className={className}>{sentence}</T> : null;
}

/** The reason for a skip, asked on the row: Enter skips, Escape keeps the event. */
export function SkipReason({ what, required, onSkip, onCancel, testId }: {
  what: string;
  required: boolean;
  onSkip: (reason: string) => void;
  onCancel: () => void;
  testId: string;
}) {
  const [reason, setReason] = useState('');
  const noteId = useId();
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (reason.trim()) onSkip(reason.trim());
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    onCancel();
  };
  return (
    <form className="mt-2 flex flex-col gap-1.5" onSubmit={submit} onKeyDown={onKeyDown} data-testid={`${testId}-skip-reason`}>
      <Input
        autoFocus
        size="sm"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Why skip it?"
        aria-label={`Why skip: ${what}`}
        aria-describedby={required ? noteId : undefined}
      />
      {required && <T as="p" id={noteId} size="xs" tone="secondary">The scenario counts on this one. The record will show it was skipped.</T>}
      <div className="flex gap-1.5">
        <Button type="submit" size="sm" variant="primary" disabled={!reason.trim()}>Skip it</Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>Keep it</Button>
      </div>
    </form>
  );
}
