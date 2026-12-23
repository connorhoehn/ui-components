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

import { useId, useMemo, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { CheckIcon } from '../ui/Icons';
import LiveRegion from '../shared/LiveRegion';
import { SearchInput } from '../shared/SearchInput';
import { SectionLabel } from '../shared/SectionLabel';
import { T } from '../shared/Text';
import { comingEvents, dueWord, EventRow, type ScenarioControlEvent } from './ScenarioEventRow';
import { Refused, ScenarioClockBar, useScenarioClock, type Act, type ScenarioClockProps } from './scenarioParts';
import { usePendingKeys } from './usePendingKeys';

export type { ScenarioControlEvent, ScenarioEventStatus } from './ScenarioEventRow';

export interface ScenarioControlFact {
  id: string;
  /** Who knows it. Facts are grouped by holder, in the order the holders first appear. */
  holder: { id: string; name: string; role?: string; /** The address of their picture. */ portrait?: string };
  text: string;
  /** What someone would ask about to hear it: "team size", "budget". Searched, and shown above the text. */
  topics?: readonly string[];
  said?: boolean;
}

export interface ScenarioControlsProps extends ScenarioClockProps {
  /** Every event, in any order: due first, then by time, then those that wait for something. */
  events: readonly ScenarioControlEvent[];
  facts?: readonly ScenarioControlFact[];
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
      <ScenarioClockBar
        clock={clock} totalMs={totalMs} state={state} busy={pending.has('all')} refusal={refusalOf('all')}
        onToggle={toggleAll && (() => run('all', toggleAll))} testId={testId}
      />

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

/** Facts and events share one pending set, and the host's ids may collide across the two. */
export const factKey = (id: string) => `fact:${id}`;
export const deflectKey = (id: string) => `deflect:${id}`;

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
