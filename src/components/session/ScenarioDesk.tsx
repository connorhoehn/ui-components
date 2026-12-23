// ScenarioDesk — what a facilitator looks at while somebody works in a scripted
// round: what that person is doing, as it happens; what the facilitator asks
// next, a planned question or one about what the person just did; who of the
// team wants to say something; and what has been seen of what the person should
// do. A round may begin with groundwork, and until that is over its steps stand
// in the team's place. The round goes on when nothing here is pressed.
//
// A callback that returns a promise holds its control until it settles, a
// rejected one has its message shown where the press was, and one that is left
// out has no control.
//
// Two columns from 40rem of its own width; below that one, with what to ask and the team first.
// It is as tall as its content: the page around it scrolls, and the clock's row
// stays at the top.

import { useRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { CheckMark } from '../shared/CheckMark';
import { CHECKS_SEEN, CheckResults, type CheckResult } from '../shared/CheckResults';
import LiveRegion from '../shared/LiveRegion';
import { SectionLabel } from '../shared/SectionLabel';
import { T } from '../shared/Text';
import { Refused, ScenarioClockBar, useScenarioClock, type Act, type ScenarioClockProps } from './scenarioParts';
import { SessionFeed, type SessionFeedItem } from './SessionFeed';
import { TeamQueue, type TeamQueueHand, type TeamQueueProps } from './TeamQueue';
import { usePendingKeys } from './usePendingKeys';

export interface ScenarioDeskProps extends ScenarioClockProps, Pick<TeamQueueProps, 'onLetIn' | 'onNotNow' | 'onAnyoneElse'> {
  /** What the person has done, the newest first. */
  feed: readonly SessionFeedItem[];
  /** Who of the team wants to speak, the next one first. */
  hands: readonly TeamQueueHand[];
  /** Said while nobody of the team wants to speak. Default "Nobody is waiting". */
  emptyWords?: string;
  /** What the facilitator asks next themselves: a planned question with the round's minute for it, or one about something the person just did. */
  ask?: ScenarioDeskAsk;
  /** They asked it. */
  onAsked?: (id: string) => Act;
  /** They will not ask it, or do it. Only a question with `about` and a `change` have this. */
  onNotAsked?: (id: string) => Act;
  /** The quiet beginning, while it lasts: the team is not in yet, and their part of the page has this instead. */
  groundwork?: ScenarioDeskGroundwork;
  /** Ends the groundwork. */
  onBringIn?: () => Act;
  /** What the person should be seen to do. Leave out for a round that has no such list. */
  checks?: readonly CheckResult[];
  onHoldAll?: () => Act;
  onReleaseAll?: () => Act;
  /** At the end of the clock's row: ending the round. */
  end?: ReactNode;
  /** Accessible name. Default "The round". */
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
  /** `data-testid` of the feed. Default `<data-testid>-feed`. */
  feedTestId?: string;
}

export type ScenarioDeskAsk = {
  id: string; text: string;
  /** It is not said but done: something changes where the round is worked on when they press "Do it now". */
  change?: boolean;
} & (
  | { minute: number; about?: undefined }
  /** What the person did that the question is about: "Edited src/sorter.cpp, 12:40". It is asked now. */
  | { about: string; minute?: undefined }
);

export interface ScenarioDeskGroundwork {
  /** What the facilitator says to begin with. */
  says: string;
  steps: readonly CheckResult[];
  /** The round's minute the team comes in at the latest. */
  until: number;
}

const MINUTE_MS = 60_000;

export function ScenarioDesk({
  feed, hands, emptyWords, ask, checks = [], end, state = 'running', elapsedMs, totalMs, pace = 1,
  onLetIn, onNotNow, onAnyoneElse, onAsked, onNotAsked, groundwork, onBringIn, onHoldAll, onReleaseAll,
  'aria-label': label = 'The round', className, 'data-testid': testId = 'scenario-desk', feedTestId = `${testId}-feed`,
}: ScenarioDeskProps) {
  const clock = useScenarioClock(elapsedMs, state === 'running', pace);
  const ended = state === 'ended';
  const { pending, refused, run } = usePendingKeys();
  const refusalOf = (key: string) => (refused?.key === key ? refused.sentence : undefined);
  const teamRef = useRef<HTMLDivElement>(null);
  const toggleAll = state === 'held' ? onReleaseAll : onHoldAll;
  const askNow = !!ask && (ask.minute === undefined || clock >= ask.minute * MINUTE_MS);
  // The line goes with the press, so this part of the page keeps the reader's place.
  const settle = (key: string, act: () => Act) => () => { teamRef.current?.focus({ preventScroll: true }); run(key, act); };

  return (
    <section aria-label={label} data-testid={testId} data-state={state} className={cn('@container min-w-0 bg-surface text-text-primary', className)}>
      <ScenarioClockBar
        clock={clock} totalMs={totalMs} state={state} busy={pending.has('all')} refusal={refusalOf('all')} className="sticky top-0 z-10 rounded-t-md bg-surface"
        onToggle={toggleAll && (() => run('all', toggleAll))} testId={testId} after={end}
      />
      <div className="grid grid-cols-1 @[40rem]:grid-cols-[minmax(0,1fr)_17.5rem] @[40rem]:grid-rows-[auto_1fr]">
        {!ended && (
          <div ref={teamRef} role="group" aria-label="Next" tabIndex={-1} className="min-w-0 border-b border-border px-3 py-2 outline-none @[40rem]:col-start-2 @[40rem]:border-l">
            {ask && (
              <div className="mb-3" data-testid={`${testId}-ask`} data-about={ask.about === undefined ? undefined : ''}>
                <div className="flex min-h-7 items-center gap-2">
                  <SectionLabel>{ask.change ? 'To do' : 'To ask'}</SectionLabel>
                  <T size="xs" tone={askNow ? 'primary' : 'secondary'} weight={askNow ? 'semibold' : 'normal'} tabular className="flex-1">{askNow ? 'Now' : `Minute ${Math.ceil(ask.minute ?? 0)}`}</T>
                  {(ask.about !== undefined || ask.change) && onNotAsked && (
                    <Button size="sm" variant="ghost" disabled={pending.has(ask.id)} aria-label={`${ask.change ? 'Leave out' : 'Do not ask'}: ${ask.text}`} onClick={settle(ask.id, () => onNotAsked(ask.id))} data-testid={`${testId}-not-asked`}>
                      Not now
                    </Button>
                  )}
                  {onAsked && (
                    <Button
                      size="sm" disabled={pending.has(ask.id)}
                      {...(ask.change ? { variant: 'secondary', 'aria-label': `Do it now: ${ask.text}` }
                        : { variant: 'ghost', className: '-mr-2.5', icon: <CheckMark state={pending.has(ask.id) ? 'passed' : 'waiting'} />, 'aria-label': `Mark as asked: ${ask.text}` })}
                      onClick={settle(ask.id, () => onAsked(ask.id))} data-testid={`${testId}-asked`}
                    >
                      {ask.change ? 'Do it now' : 'Asked'}
                    </Button>
                  )}
                </div>
                <T as="p" size="sm" clamp={3}>{ask.text}</T>
                {ask.about !== undefined && <T as="p" size="xs" tone="secondary" truncate className="mt-1" data-testid={`${testId}-ask-about`}>{ask.about}</T>}
                <Refused sentence={refusalOf(ask.id)} className="mt-1" />
              </div>
            )}
            {groundwork
              ? <Groundwork {...groundwork} busy={pending.has('bring-in')} refusal={refusalOf('bring-in')} onBringIn={onBringIn && settle('bring-in', onBringIn)} testId={`${testId}-groundwork`} />
              : <TeamQueue hands={hands} empty={emptyWords} onLetIn={onLetIn} onNotNow={onNotNow} onAnyoneElse={onAnyoneElse} data-testid={`${testId}-team`} />}
          </div>
        )}
        <div className="min-w-0 @[40rem]:col-start-1 @[40rem]:row-span-2 @[40rem]:row-start-1">
          <Part title={ended ? 'What happened' : 'Now'} />
          <SessionFeed items={feed} aria-label={ended ? 'What happened' : 'Now'} className="pb-2" data-testid={feedTestId} />
        </div>
        <div className="min-w-0 border-t border-border @[40rem]:col-start-2 @[40rem]:border-l @[40rem]:border-t-0">
          {checks.length > 0 && <>
            <Part title="Checks" />
            <CheckResults checks={checks} label="Checks" words={CHECKS_SEEN} wrap className="px-3 pb-2" data-testid={`${testId}-checks`} />
          </>}
        </div>
      </div>
      <LiveRegion message={askNow && !ended ? `Time to ask: ${ask.text}` : ''} />
    </section>
  );
}

/** What the person does before the team comes in, and what the facilitator says to begin with. */
function Groundwork({ says, steps, until, busy, refusal, onBringIn, testId }: ScenarioDeskGroundwork & { busy: boolean; refusal?: string; onBringIn?: () => void; testId: string }) {
  return (
    <section aria-label="Groundwork" data-testid={testId}>
      <div className="flex min-h-7 items-center justify-between gap-2">
        <SectionLabel>Groundwork</SectionLabel>
        {onBringIn && <Button size="sm" variant="ghost" className="-mr-2.5" disabled={busy} onClick={onBringIn} data-testid={`${testId}-bring-in`}>Bring the team in</Button>}
      </div>
      <Refused sentence={refusal} className="pb-1" />
      <T as="p" size="sm" clamp={3} className="mb-2">{says}</T>
      <CheckResults checks={steps} label="Groundwork" words={CHECKS_SEEN} wrap data-testid={`${testId}-steps`} />
      <T as="p" size="xs" tone="secondary" tabular className="mt-1">{`The team comes in at ${until}:00 at the latest`}</T>
    </section>
  );
}

const Part = ({ title }: { title: string }) => <div className="px-3 pb-1 pt-2.5"><SectionLabel>{title}</SectionLabel></div>;

export default ScenarioDesk;
