// One event a facilitator has still to come: when, who, what, and its acts. `ScenarioControls` has a list of them and `ScenarioDesk` the
// next one.

import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { formatClock } from '../../lib/formatClock';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { PauseCircleIcon, PlayCircleIcon, SkipIcon } from '../ui/Icons';
import { T } from '../shared/Text';
import { Tooltip } from '../shared/Tooltip';
import { Refused, SkipReason } from './scenarioParts';

export type ScenarioEventStatus = 'pending' | 'due' | 'held' | 'fired' | 'skipped';

export interface ScenarioControlEvent {
  id: string;
  status: ScenarioEventStatus;
  /** What happens: the line that is spoken, the file that arrives. */
  what: string;
  /** Who says or sends it. Leave out for something nobody in the scene does. */
  who?: string;
  /** When it is expected, in milliseconds on the scenario's clock. Leave out while it waits for something. */
  atMs?: number;
  /** What it waits for when it has no time: "Once the team list is opened". */
  waitsFor?: string;
  /** Only the facilitator sets it off, so it reads "Your cue" when it is due. */
  cue?: boolean;
  /** The scenario counts on it: the reason field says that skipping it stays on the record. */
  required?: boolean;
}

const isSettled = (e: ScenarioControlEvent) => e.status === 'fired' || e.status === 'skipped';

/** The coming events: due first, then by time, then those waiting for something, each in the order given. */
export function comingEvents(events: readonly ScenarioControlEvent[]): ScenarioControlEvent[] {
  const rank = (e: ScenarioControlEvent) => (e.status === 'due' ? -1 : e.atMs ?? Number.POSITIVE_INFINITY);
  return events.filter((e) => !isSettled(e)).sort((a, b) => (rank(a) === rank(b) ? 0 : rank(a) - rank(b)));
}

export const dueWord = (event: ScenarioControlEvent) => (event.cue ? 'Your cue' : 'Now');

interface EventRowProps {
  event: ScenarioControlEvent;
  clock: number;
  busy: boolean;
  refusal?: string;
  onFire?: () => void;
  onHold?: () => void;
  onRelease?: () => void;
  onSkip?: (reason: string) => void;
  /** The acts as buttons with words though it is not due: the one row of a short list. */
  spelledOut?: boolean;
  fireLabel?: string;
  testId: string;
}

export function EventRow({ event, clock, busy, refusal, onFire, onHold, onRelease, onSkip, spelledOut = false, fireLabel = 'Fire now', testId }: EventRowProps) {
  const [asking, setAsking] = useState(false);
  const skipRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  useEffect(() => {
    if (asking || !returnFocus.current) return;
    returnFocus.current = false;
    skipRef.current?.focus();
  }, [asking]);

  const isDue = event.status === 'due';
  const isHeld = event.status === 'held';
  const inWords = isDue || spelledOut;
  const when = isDue
    ? dueWord(event)
    : isHeld
      ? 'Held'
      : event.atMs == null ? 'Later' : `in ${formatClock(Math.max(0, event.atMs - clock))}`;
  const actions = [
    { key: 'fire', label: fireLabel, icon: <PlayCircleIcon />, act: onFire },
    { key: 'hold', label: 'Hold', icon: <PauseCircleIcon />, act: isHeld ? undefined : onHold },
    { key: 'skip', label: 'Skip', icon: <SkipIcon />, act: onSkip && (() => setAsking(true)) },
  ].filter((action) => action.act);
  const name = (action: string) => `${action}: ${event.what}`;

  return (
    <li
      data-status={event.status}
      data-testid={testId}
      className={cn('group/event grid grid-cols-[3.75rem_minmax(0,1fr)] gap-x-2 px-3 py-2', isDue && 'bg-primary-bg')}
    >
      <T
        size="xs"
        weight={isDue || isHeld ? 'semibold' : 'normal'}
        tone={isHeld ? 'warning' : isDue ? 'inherit' : 'secondary'}
        tabular
        className={cn('h-7 whitespace-nowrap', isDue && 'text-primary-fg')}
      >
        {when}
      </T>
      <div className="min-w-0">
        <div className="flex h-7 items-center gap-1">
          <T size="xs" weight="medium" tone="secondary" truncate className="flex-1">{event.who ?? 'Scenario'}</T>
          {isHeld && !asking && onRelease && (
            <Button size="sm" variant="secondary" aria-label={name('Release')} disabled={busy} onClick={onRelease} data-testid={`${testId}-release`}>
              Release
            </Button>
          )}
          {!inWords && !asking && (
            <div className="flex items-center opacity-60 transition-opacity focus-within:opacity-100 group-hover/event:opacity-100">
              {actions.map((action) => (
                <Tooltip key={action.key} content={action.label}>
                  <IconButton
                    {...(action.key === 'skip' ? { ref: skipRef } : {})}
                    size="sm"
                    aria-label={name(action.label)}
                    icon={action.icon}
                    disabled={busy}
                    onClick={action.act}
                    data-testid={`${testId}-${action.key}`}
                  />
                </Tooltip>
              ))}
            </div>
          )}
        </div>
        <T as="p" size="sm" weight={isDue ? 'medium' : 'normal'} clamp={isDue ? 3 : 2}>{event.what}</T>
        {event.waitsFor && !isDue && <T as="p" size="xs" tone="tertiary" className="mt-0.5">{event.waitsFor}</T>}
        {inWords && !asking && actions.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {actions.map((action) => (
              <Button
                key={action.key}
                {...(action.key === 'skip' ? { ref: skipRef } : {})}
                size="sm"
                variant={action.key === 'fire' && isDue ? 'primary' : action.key === 'skip' && !isDue ? 'ghost' : 'secondary'}
                aria-label={name(action.label)}
                disabled={busy}
                onClick={action.act}
                data-testid={`${testId}-${action.key}`}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
        {asking && onSkip && (
          <SkipReason
            what={event.what}
            required={event.required ?? false}
            onSkip={(reason) => { setAsking(false); onSkip(reason); }}
            onCancel={() => { returnFocus.current = true; setAsking(false); }}
            testId={testId}
          />
        )}
        <Refused sentence={refusal} className="mt-1" />
      </div>
    </li>
  );
}
