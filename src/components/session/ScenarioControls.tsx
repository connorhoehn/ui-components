// ScenarioControls — what a facilitator sees while a scripted scenario runs:
// the clock, the next few events with who, what and when, and the facts the
// people in the scene can be asked for. It sits beside a live call at 360px,
// so it is one compact list with hairlines, not a stack of cards.
//
// The event that is due is the one thing that stands out: a tinted row, the
// word "Now" (or "Your cue" when only the facilitator can set it off) and its
// three controls spelled out. Every other row keeps the same three as quiet
// icons, and a held one spells out Release. Skip asks for a reason on the row itself, because a dialog would
// cover the call and hide the event being decided about.
//
// Controlled: the host keeps the scenario's state and passes it down. Nothing
// is moved, removed or marked here until new props say so. A callback that
// returns a promise holds its control until the promise settles, so a cue is
// never sent twice; one that is rejected with an Error has its message shown
// where the click was, until the next one. A callback left out removes its control, which makes the
// same component a read-only view for everyone else.
//
// The events keep to the top half when the host gives the panel a height, so
// the due event stays in sight while the facilitator looks for a fact.

import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';
import { formatClock } from '../../lib/formatClock';
import { Input } from '../forms/Input';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { CheckIcon, PauseCircleIcon, PlayCircleIcon, SkipIcon } from '../ui/Icons';
import LiveRegion from '../shared/LiveRegion';
import { SearchInput } from '../shared/SearchInput';
import { SectionLabel } from '../shared/SectionLabel';
import { T } from '../shared/Text';
import { Tooltip } from '../shared/Tooltip';
import { usePendingKeys } from './usePendingKeys';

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

export interface ScenarioControlFact {
  id: string;
  /** Who knows it. Facts are grouped by holder, in the order the holders first appear. */
  holder: { id: string; name: string; role?: string };
  text: string;
  /** What someone would ask about to hear it: "team size", "budget". Searched, and shown above the text. */
  topics?: readonly string[];
  said?: boolean;
}

type Act = void | Promise<unknown>;

export interface ScenarioControlsProps {
  /** Every event, in any order: due first, then by time, then those that wait for something. */
  events: readonly ScenarioControlEvent[];
  facts?: readonly ScenarioControlFact[];
  /** `held`: everything is on hold and the clock stands still. `ended`: nothing more can be sent. Default `running`. */
  state?: 'running' | 'held' | 'ended';
  /** Time on the scenario's clock as these props were made; the panel counts on from it while `running`. */
  elapsedMs: number;
  /** How long the scenario is meant to take. */
  totalMs: number;
  /** Scenario time per real time, for a rehearsal at double speed. Default 1. */
  pace?: number;
  /** How many coming events show before "Show more". Default 4. */
  visibleEvents?: number;
  onFire?: (eventId: string) => Act;
  onHold?: (eventId: string) => Act;
  onRelease?: (eventId: string) => Act;
  onSkip?: (eventId: string, reason: string) => Act;
  onHoldAll?: () => Act;
  onReleaseAll?: () => Act;
  onSayFact?: (factId: string) => Act;
  /** The person was asked for something that is no fact here, and says so. A "Doesn't know" beside each holder's name. */
  onDeflect?: (holderId: string) => Act;
  /** Accessible name of the panel. Default "Scenario controls". */
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

/** Scenario time now: counts on from the last value the host gave, at the scenario's pace. */
function useScenarioClock(elapsedMs: number, running: boolean, pace: number): number {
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

const isSettled = (e: ScenarioControlEvent) => e.status === 'fired' || e.status === 'skipped';

/** The coming events: due first, then by time, then those waiting for something, each in the order given. */
function comingEvents(events: readonly ScenarioControlEvent[]): ScenarioControlEvent[] {
  const rank = (e: ScenarioControlEvent) => (e.status === 'due' ? -1 : e.atMs ?? Number.POSITIVE_INFINITY);
  return events.filter((e) => !isSettled(e)).sort((a, b) => (rank(a) === rank(b) ? 0 : rank(a) - rank(b)));
}

/** Every word of the query, anywhere in the fact, its topics or its holder. */
function factMatches(fact: ScenarioControlFact, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = [fact.text, ...(fact.topics ?? []), fact.holder.name, fact.holder.role ?? ''].join(' ').toLowerCase();
  return words.every((word) => text.includes(word));
}

export function ScenarioControls({
  events,
  facts = [],
  state = 'running',
  elapsedMs,
  totalMs,
  pace = 1,
  visibleEvents = 4,
  onFire,
  onHold,
  onRelease,
  onSkip,
  onHoldAll,
  onReleaseAll,
  onSayFact,
  onDeflect,
  'aria-label': label = 'Scenario controls',
  className,
  'data-testid': testId = 'scenario-controls',
}: ScenarioControlsProps) {
  const clock = useScenarioClock(elapsedMs, state === 'running', pace);
  const left = totalMs - clock;
  const held = state === 'held';
  const ended = state === 'ended';
  const { pending, refused, run } = usePendingKeys();
  const refusalOf = (key: string) => (refused?.key === key ? refused.sentence : undefined);
  const [showAll, setShowAll] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  const coming = useMemo(() => comingEvents(events), [events]);
  const shown = showAll ? coming : coming.slice(0, visibleEvents);
  const fired = events.filter((e) => e.status === 'fired').length;
  const skipped = events.filter((e) => e.status === 'skipped').length;
  const due = coming.find((e) => e.status === 'due');
  const settled = [fired && `${fired} done`, skipped && `${skipped} skipped`].filter(Boolean).join(', ');
  const toggleAll = held ? onReleaseAll : onHoldAll;

  return (
    <section
      aria-label={label}
      data-testid={testId}
      data-state={state}
      className={cn('flex h-full min-h-0 min-w-0 flex-col bg-surface text-text-primary', className)}
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-border px-3 py-2">
        <div role="timer" className="flex min-w-0 flex-1 items-baseline gap-2" data-testid={`${testId}-clock`}>
          <T size="sm" weight="semibold" tabular>{formatClock(clock)}</T>
          <T size="xs" tone={left < 0 && !ended ? 'warning' : 'secondary'} tabular truncate>
            {ended ? 'Ended' : left < 0 ? `${formatClock(-left)} over` : `${formatClock(left)} left`}
          </T>
        </div>
        {held && <T size="xs" weight="medium" tone="warning">On hold</T>}
        {!ended && toggleAll && (
          <Button
            size="sm"
            variant={held ? 'primary' : 'secondary'}
            disabled={pending.has('all')}
            onClick={() => run('all', toggleAll)}
            data-testid={`${testId}-hold-all`}
          >
            {held ? 'Release all' : 'Hold all'}
          </Button>
        )}
      </div>
      <Refused sentence={refusalOf('all')} className="px-3 pt-2" />

      <div className="max-h-1/2 shrink-0 overflow-y-auto">
        <ol ref={listRef} tabIndex={-1} aria-label="Coming events" className="m-0 list-none divide-y divide-border-subtle p-0 outline-none">
          {shown.map((event) => (
            <EventRow
              key={event.id}
              event={event}
              clock={clock}
              busy={pending.has(event.id)}
              refusal={refusalOf(event.id)}
              {...(ended ? {} : {
                onFire: onFire && (() => run(event.id, () => onFire(event.id))),
                onHold: onHold && (() => run(event.id, () => onHold(event.id))),
                onRelease: onRelease && (() => run(event.id, () => onRelease(event.id))),
                onSkip: onSkip && ((reason: string) => {
                  // The row leaves with the event, so the list keeps the reader's place.
                  listRef.current?.focus();
                  run(event.id, () => onSkip(event.id, reason));
                }),
              })}
              testId={`${testId}-event-${event.id}`}
            />
          ))}
        </ol>
        {coming.length === 0 && <T as="p" size="sm" tone="secondary" className="px-3 py-3">Nothing left to come.</T>}
        {(settled || coming.length > visibleEvents) && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5">
            <T size="xs" tone="tertiary" data-testid={`${testId}-settled`}>{settled}</T>
            {coming.length > visibleEvents && (
              <Button size="sm" variant="link" aria-expanded={showAll} onClick={() => setShowAll((all) => !all)} data-testid={`${testId}-more`}>
                {showAll ? 'Show fewer' : `Show ${coming.length - visibleEvents} more`}
              </Button>
            )}
          </div>
        )}
      </div>

      {facts.length > 0 && (
        <FactList
          facts={facts}
          pending={pending}
          onSay={ended || !onSayFact ? undefined : (id) => run(factKey(id), () => onSayFact(id))}
          onDeflect={ended || !onDeflect ? undefined : (id) => run(deflectKey(id), () => onDeflect(id))}
          refusalOf={refusalOf}
          testId={testId}
        />
      )}
      <LiveRegion message={due && !ended ? `${dueWord(due)}: ${due.who ? `${due.who}, ` : ''}${due.what}` : ''} />
    </section>
  );
}

const dueWord = (event: ScenarioControlEvent) => (event.cue ? 'Your cue' : 'Now');
/** Facts and events share one pending set, and the host's ids may collide across the two. */
const factKey = (id: string) => `fact:${id}`;
const deflectKey = (id: string) => `deflect:${id}`;

/** Why the last act was turned down, on the spot it was tried. */
function Refused({ sentence, className }: { sentence?: string; className?: string }) {
  return sentence ? <T as="p" role="alert" size="xs" tone="danger" className={className}>{sentence}</T> : null;
}

interface EventRowProps {
  event: ScenarioControlEvent;
  clock: number;
  busy: boolean;
  refusal?: string;
  onFire?: () => void;
  onHold?: () => void;
  onRelease?: () => void;
  onSkip?: (reason: string) => void;
  testId: string;
}

function EventRow({ event, clock, busy, refusal, onFire, onHold, onRelease, onSkip, testId }: EventRowProps) {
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
  const when = isDue
    ? dueWord(event)
    : isHeld
      ? 'Held'
      : event.atMs == null ? 'Later' : `in ${formatClock(Math.max(0, event.atMs - clock))}`;
  const actions = [
    { key: 'fire', label: 'Fire now', icon: <PlayCircleIcon />, act: onFire },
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
          {!isDue && !asking && (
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
        {isDue && !asking && actions.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {actions.map((action) => (
              <Button
                key={action.key}
                {...(action.key === 'skip' ? { ref: skipRef } : {})}
                size="sm"
                variant={action.key === 'fire' ? 'primary' : 'secondary'}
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

/** The reason for a skip, asked on the row: Enter skips, Escape keeps the event. */
function SkipReason({ what, required, onSkip, onCancel, testId }: {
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

function FactList({ facts, pending, onSay, onDeflect, refusalOf, testId }: {
  facts: readonly ScenarioControlFact[];
  pending: ReadonlySet<string>;
  onSay?: (factId: string) => void;
  onDeflect?: (holderId: string) => void;
  refusalOf: (key: string) => string | undefined;
  testId: string;
}) {
  const [query, setQuery] = useState('');
  const headingId = useId();
  const groups = useMemo(() => {
    const byHolder = new Map<string, { holder: ScenarioControlFact['holder']; facts: ScenarioControlFact[] }>();
    for (const fact of facts) {
      if (!factMatches(fact, query)) continue;
      const group = byHolder.get(fact.holder.id);
      if (group) group.facts.push(fact);
      else byHolder.set(fact.holder.id, { holder: fact.holder, facts: [fact] });
    }
    return [...byHolder.values()];
  }, [facts, query]);
  const said = facts.filter((fact) => fact.said).length;

  return (
    <section aria-labelledby={headingId} className="flex min-h-0 flex-1 flex-col border-t border-border">
      <div className="flex shrink-0 flex-col gap-1.5 px-3 pb-2 pt-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <span id={headingId}><SectionLabel case="sentence">If they ask</SectionLabel></span>
          <T size="xs" tone="tertiary" tabular>{`${said} of ${facts.length} said`}</T>
        </div>
        <SearchInput value={query} onChange={setQuery} placeholder="Search what people know" data-testid={`${testId}-fact-search`} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        {groups.length === 0 && <T as="p" size="sm" tone="secondary" className="px-3 py-2">{`Nobody knows anything about “${query.trim()}”.`}</T>}
        {groups.map(({ holder, facts: held }) => (
          <section key={holder.id} aria-label={holder.name} className="px-3 pt-2">
            <div className="flex min-h-7 items-center gap-2">
              <T as="p" size="xs" weight="semibold" truncate className="min-w-0 flex-1">
                {holder.name}
                {holder.role && <span className="font-normal text-text-tertiary">{`, ${holder.role}`}</span>}
              </T>
              {onDeflect && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="shrink-0"
                  disabled={pending.has(deflectKey(holder.id))}
                  aria-label={`${holder.name} doesn’t know`}
                  onClick={() => onDeflect(holder.id)}
                  data-testid={`${testId}-deflect-${holder.id}`}
                >
                  Doesn’t know
                </Button>
              )}
            </div>
            <Refused sentence={refusalOf(deflectKey(holder.id))} />
            <ul className="m-0 list-none divide-y divide-border-subtle p-0">
              {held.map((fact) => (
                <FactRow
                  key={fact.id}
                  fact={fact}
                  busy={pending.has(factKey(fact.id))}
                  refusal={refusalOf(factKey(fact.id))}
                  onSay={onSay && (() => onSay(fact.id))}
                  testId={`${testId}-fact-${fact.id}`}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

function FactRow({ fact, busy, refusal, onSay, testId }: { fact: ScenarioControlFact; busy: boolean; refusal?: string; onSay?: () => void; testId: string }) {
  return (
    <li className="flex items-start gap-2 py-1.5" data-said={fact.said ? 'true' : undefined} data-testid={testId}>
      <div className="min-w-0 flex-1">
        {(fact.said || (fact.topics?.length ?? 0) > 0) && (
          <div className="flex min-w-0 items-center gap-1.5">
            {fact.said && (
              <span className="inline-flex shrink-0 items-center gap-0.5 text-success-fg">
                <CheckIcon size={12} />
                <T size="xs" weight="medium" tone="inherit">Said</T>
              </span>
            )}
            <T size="xs" tone="tertiary" truncate>{fact.topics?.join(', ')}</T>
          </div>
        )}
        <T as="p" size="sm" tone={fact.said ? 'secondary' : 'primary'} clamp={3}>{fact.text}</T>
        <Refused sentence={refusal} className="mt-1" />
      </div>
      {onSay && (
        <Button
          size="sm"
          variant={fact.said ? 'ghost' : 'secondary'}
          className="shrink-0"
          disabled={busy}
          aria-label={`${fact.said ? 'Say again' : 'Say it'}: ${fact.text}`}
          onClick={onSay}
          data-testid={`${testId}-say`}
        >
          {fact.said ? 'Say again' : 'Say it'}
        </Button>
      )}
    </li>
  );
}

export default ScenarioControls;
