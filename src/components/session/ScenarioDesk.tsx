// ScenarioDesk — what a facilitator looks at while somebody works in a scripted
// round: what that person is doing, as it happens; what has been seen of what
// they should do; and what comes next. Everything the facilitator can do is
// here, and only what they need now is in sight: the prepared answers are
// behind one button, and the later events behind the next one.
//
// The round's acts are `ScenarioControls`' and work the same way: a callback
// that returns a promise holds its control until it settles, a rejected one has
// its message shown where the press was, and one that is left out has no control.
//
// Two columns from 40rem of its own width, one below that. It is as tall as its
// content: the page around it scrolls, and the clock's row stays at the top.

import { useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { ChatIcon } from '../ui/Icons';
import { CHECKS_SEEN, CheckResults, type CheckResult } from '../shared/CheckResults';
import LiveRegion from '../shared/LiveRegion';
import { SectionLabel } from '../shared/SectionLabel';
import { T } from '../shared/Text';
import { ScenarioAnswers } from './ScenarioAnswers';
import { deflectKey, factKey, type ScenarioControlsProps } from './ScenarioControls';
import { comingEvents, dueWord, EventRow } from './ScenarioEventRow';
import { ScenarioClockBar, useScenarioClock } from './scenarioParts';
import { SessionFeed, type SessionFeedItem } from './SessionFeed';
import { usePendingKeys } from './usePendingKeys';

export interface ScenarioDeskProps extends Omit<ScenarioControlsProps, 'visibleEvents'> {
  /** What the person has done, the newest first. */
  feed: readonly SessionFeedItem[];
  /** What they should be seen to do. Leave out for a round that has no such list. */
  checks?: readonly CheckResult[];
  /** At the end of the clock's row: ending the round. */
  end?: ReactNode;
  /** `data-testid` of the feed. Default `<data-testid>-feed`. */
  feedTestId?: string;
}

export function ScenarioDesk({
  events, facts = [], feed, checks = [], end, state = 'running', elapsedMs, totalMs, pace = 1,
  onFire, onHold, onRelease, onSkip, onHoldAll, onReleaseAll, onSayFact, onDeflect,
  'aria-label': label = 'The round', className, 'data-testid': testId = 'scenario-desk', feedTestId = `${testId}-feed`,
}: ScenarioDeskProps) {
  const clock = useScenarioClock(elapsedMs, state === 'running', pace);
  const ended = state === 'ended';
  const { pending, refused, run } = usePendingKeys();
  const refusalOf = (key: string) => (refused?.key === key ? refused.sentence : undefined);
  const [answering, setAnswering] = useState(false);
  const [later, setLater] = useState(false);
  const answersRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const coming = useMemo(() => comingEvents(events), [events]);
  const toggleAll = state === 'held' ? onReleaseAll : onHoldAll;
  const canAnswer = !ended && facts.length > 0 && !!(onSayFact || onDeflect);
  const due = coming.find((e) => e.status === 'due');
  const closeAnswers = () => { setAnswering(false); answersRef.current?.focus(); };

  return (
    <section aria-label={label} data-testid={testId} data-state={state} className={cn('@container min-w-0 bg-surface text-text-primary', className)}>
      <ScenarioClockBar
        clock={clock} totalMs={totalMs} state={state} busy={pending.has('all')} refusal={refusalOf('all')} className="sticky top-0 z-10 rounded-t-md bg-surface"
        onToggle={toggleAll && (() => run('all', toggleAll))} testId={testId}
        before={canAnswer && (
          <Button ref={answersRef} size="sm" variant="ghost" icon={<ChatIcon />} aria-expanded={answering} onClick={() => setAnswering((on) => !on)} data-testid={`${testId}-answer`}>
            Answer for a teammate
          </Button>
        )}
        after={end}
      />
      <div className="grid grid-cols-1 @[40rem]:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div className="min-w-0">
          {answering && canAnswer && (
            <ScenarioAnswers
              facts={facts} busy={(key) => pending.has(key)} refusalOf={refusalOf} onClose={closeAnswers} testId={testId}
              onSay={onSayFact && ((id) => run(factKey(id), () => onSayFact(id)))}
              onDeflect={onDeflect && ((id) => run(deflectKey(id), () => onDeflect(id)))}
            />
          )}
          <Part title={ended ? 'What happened' : 'Now'} />
          <SessionFeed items={feed} aria-label={ended ? 'What happened' : 'Now'} className="pb-2" data-testid={feedTestId} />
        </div>
        <div className="min-w-0 border-t border-border @[40rem]:border-l @[40rem]:border-t-0">
          {checks.length > 0 && (
            <div className={cn('pb-2', !ended && 'border-b border-border')}>
              <Part title="Checks" />
              <CheckResults checks={checks} label="Checks" words={CHECKS_SEEN} wrap className="px-3" data-testid={`${testId}-checks`} />
            </div>
          )}
          {!ended && <>
            <Part title="Next" />
            <ol ref={listRef} tabIndex={-1} aria-label="Next" className="m-0 list-none divide-y divide-border-subtle p-0 outline-none">
              {(later ? coming : coming.slice(0, 1)).map((event, index) => (
                <EventRow
                  key={event.id} event={event} clock={clock} busy={pending.has(event.id)} refusal={refusalOf(event.id)}
                  spelledOut={index === 0} fireLabel="Now" testId={`${testId}-event-${event.id}`}
                  onFire={onFire && (() => run(event.id, () => onFire(event.id)))}
                  onHold={onHold && (() => run(event.id, () => onHold(event.id)))}
                  onRelease={onRelease && (() => run(event.id, () => onRelease(event.id)))}
                  onSkip={onSkip && ((reason) => {
                    // The row leaves with the event, so the list keeps the reader's place.
                    listRef.current?.focus();
                    run(event.id, () => onSkip(event.id, reason));
                  })}
                />
              ))}
            </ol>
            {coming.length === 0 && <T as="p" size="sm" tone="secondary" className="px-3 pb-3">Nothing more is planned.</T>}
            {coming.length > 1 && (
              <Button size="sm" variant="link" className="mx-3 mb-2" aria-expanded={later} onClick={() => setLater((on) => !on)} data-testid={`${testId}-more`}>
                {later ? 'Only the next' : `${coming.length - 1} more`}
              </Button>
            )}
          </>}
        </div>
      </div>
      <LiveRegion message={due && !ended ? `${dueWord(due)}: ${due.who ? `${due.who}, ` : ''}${due.what}` : ''} />
    </section>
  );
}

const Part = ({ title }: { title: string }) => <div className="px-3 pb-1 pt-2.5"><SectionLabel>{title}</SectionLabel></div>;

export default ScenarioDesk;
