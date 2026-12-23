// ScenarioDesk — what a facilitator looks at while somebody works in a scripted
// round: what that person is doing, as it happens; who of the team wants to say
// something, and what; what the facilitator asks next themselves; and what has
// been seen of what the person should do. The round goes on when nothing here is
// pressed.
//
// A callback that returns a promise holds its control until it settles, a
// rejected one has its message shown where the press was, and one that is left
// out has no control.
//
// Two columns from 40rem of its own width; below that one, with the team first.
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
  /** What the facilitator asks next themselves, and the round's minute for it. */
  ask?: { id: string; text: string; minute: number };
  /** They asked it. */
  onAsked?: (id: string) => Act;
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

const MINUTE_MS = 60_000;

export function ScenarioDesk({
  feed, hands, emptyWords, ask, checks = [], end, state = 'running', elapsedMs, totalMs, pace = 1,
  onLetIn, onNotNow, onAnyoneElse, onAsked, onHoldAll, onReleaseAll,
  'aria-label': label = 'The round', className, 'data-testid': testId = 'scenario-desk', feedTestId = `${testId}-feed`,
}: ScenarioDeskProps) {
  const clock = useScenarioClock(elapsedMs, state === 'running', pace);
  const ended = state === 'ended';
  const { pending, refused, run } = usePendingKeys();
  const refusalOf = (key: string) => (refused?.key === key ? refused.sentence : undefined);
  const teamRef = useRef<HTMLDivElement>(null);
  const toggleAll = state === 'held' ? onReleaseAll : onHoldAll;
  const askNow = !!ask && clock >= ask.minute * MINUTE_MS;

  return (
    <section aria-label={label} data-testid={testId} data-state={state} className={cn('@container min-w-0 bg-surface text-text-primary', className)}>
      <ScenarioClockBar
        clock={clock} totalMs={totalMs} state={state} busy={pending.has('all')} refusal={refusalOf('all')} className="sticky top-0 z-10 rounded-t-md bg-surface"
        onToggle={toggleAll && (() => run('all', toggleAll))} testId={testId} after={end}
      />
      <div className="grid grid-cols-1 @[40rem]:grid-cols-[minmax(0,1fr)_17.5rem] @[40rem]:grid-rows-[auto_1fr]">
        {!ended && (
          <div ref={teamRef} role="group" aria-label="Next" tabIndex={-1} className="min-w-0 border-b border-border px-3 py-2 outline-none @[40rem]:col-start-2 @[40rem]:border-l">
            <TeamQueue hands={hands} empty={emptyWords} onLetIn={onLetIn} onNotNow={onNotNow} onAnyoneElse={onAnyoneElse} data-testid={`${testId}-team`} />
            {ask && (
              <div className="mt-2" data-testid={`${testId}-ask`}>
                <div className="flex min-h-7 items-center gap-2">
                  <SectionLabel>To ask</SectionLabel>
                  <T size="xs" tone={askNow ? 'primary' : 'secondary'} weight={askNow ? 'semibold' : 'normal'} tabular className="flex-1">{askNow ? 'Now' : `Minute ${Math.ceil(ask.minute)}`}</T>
                  {onAsked && (
                    <Button
                      size="sm" variant="ghost" icon={<CheckMark state={pending.has(ask.id) ? 'passed' : 'waiting'} />} className="-mr-2.5" disabled={pending.has(ask.id)} aria-label={`Mark as asked: ${ask.text}`}
                      // The line goes with the press, so the team's part of the page keeps the reader's place.
                      onClick={() => { teamRef.current?.focus({ preventScroll: true }); run(ask.id, () => onAsked(ask.id)); }}
                      data-testid={`${testId}-asked`}
                    >
                      Asked
                    </Button>
                  )}
                </div>
                <T as="p" size="sm" clamp={3}>{ask.text}</T>
                <Refused sentence={refusalOf(ask.id)} className="mt-1" />
              </div>
            )}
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

const Part = ({ title }: { title: string }) => <div className="px-3 pb-1 pt-2.5"><SectionLabel>{title}</SectionLabel></div>;

export default ScenarioDesk;
