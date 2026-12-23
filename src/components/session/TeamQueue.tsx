// TeamQueue — who of the team wants to say something: one card, for whoever leads the round and glances at it while they talk. It has the
// first of them, the words they will say and why; Let in has them said, Not now does not. Who waits behind is a row of small faces.
//
// The card's place keeps its height, so nothing under it moves as hands come and go. A hand that goes up is said once, politely. The
// keyboard stays near: when a card leaves with the focus in it, pressed or not, the focus is on the card's place, one Tab from the next.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { cn } from '../../lib/cn';
import { Avatar, AvatarGroup } from '../shared/Avatar';
import LiveRegion from '../shared/LiveRegion';
import { SectionLabel } from '../shared/SectionLabel';
import { T } from '../shared/Text';
import { Button } from '../ui/Button';
import { Refused, type Act } from './scenarioParts';
import { firstName } from './VisitorDesk';
import { usePendingKeys } from './usePendingKeys';

export interface TeamQueueHand {
  id: string;
  name: string;
  role?: string;
  /** The address of their picture. */
  portrait?: string;
  /** What they will say. Three lines are shown. */
  words: ReactNode;
  /** Why they want to say it, in one line: "Planned for minute 12". */
  why: string;
}

export interface TeamQueueProps {
  /** The first one has the card. */
  hands: readonly TeamQueueHand[];
  /** Has the words said. A promise that is rejected with an Error has its message shown on the card. */
  onLetIn?: (id: string) => Act;
  onNotNow?: (id: string) => Act;
  /** Asks whether somebody has something to add. */
  onAnyoneElse?: () => Act;
  /** Said in place of the card while nobody wants to speak. Default "Nobody is waiting". */
  empty?: string;
  className?: string;
  'data-testid'?: string;
}

/** How many faces stand behind the card before the rest is a count. */
const FACES = 3;

export function TeamQueue({ hands, onLetIn, onNotNow, onAnyoneElse, empty = 'Nobody is waiting', className, 'data-testid': testId = 'team-queue' }: TeamQueueProps) {
  const { pending, refused, run } = usePendingKeys();
  const placeRef = useRef<HTMLDivElement>(null);
  const [hand, ...behind] = hands;
  const busy = pending.has('anyone');
  return (
    <section aria-label="The team" className={cn('min-w-0 text-text-primary', className)} data-testid={testId}>
      <div className="flex min-h-7 items-center justify-between gap-2">
        <SectionLabel>The team</SectionLabel>
        {onAnyoneElse && (
          <Button size="sm" variant="ghost" className="-mr-2.5 aria-disabled:opacity-50" aria-disabled={busy} onClick={() => { if (!busy) run('anyone', onAnyoneElse); }} data-testid={`${testId}-anyone`}>
            Anyone else?
          </Button>
        )}
      </div>
      <Refused sentence={refused?.sentence} className="pb-1" />
      <div ref={placeRef} role="group" aria-label="Who wants to speak" tabIndex={-1} className="mt-1 grid min-h-46.5 outline-none">
        {hand
          ? <HandCard key={hand.id} hand={hand} behind={behind} onLetIn={onLetIn} onNotNow={onNotNow} placeRef={placeRef} testId={testId} />
          : <T as="p" size="sm" tone="secondary" role="status" className="self-start" data-testid={`${testId}-empty`}>{empty}</T>}
      </div>
      <LiveRegion message={useSaid(hands)} data-testid={`${testId}-said`} />
    </section>
  );
}

/** Each hand once, as it goes up, wherever it stands in the queue. */
function useSaid(hands: readonly TeamQueueHand[]): string {
  const [said, setSaid] = useState('');
  const up = useRef<ReadonlySet<string>>(new Set());
  useEffect(() => {
    const fresh = hands.filter(({ id }) => !up.current.has(id));
    up.current = new Set(hands.map(({ id }) => id));
    if (fresh.length > 0) setSaid(fresh.map(({ name, why }) => `${name} wants to speak. ${why}.`).join(' '));
    else if (hands.length === 0) setSaid('');
  }, [hands]);
  return said;
}

function HandCard({ hand, behind, onLetIn, onNotNow, placeRef, testId }: {
  hand: TeamQueueHand;
  behind: readonly TeamQueueHand[];
  onLetIn?: (id: string) => Act;
  onNotNow?: (id: string) => Act;
  /** What stays when the card goes: it has the focus then, if the card had it. */
  placeRef: RefObject<HTMLDivElement | null>;
  testId: string;
}) {
  const { pending, refused, run } = usePendingKeys();
  const cardRef = useRef<HTMLDivElement>(null);
  // Before the card is taken off the page: afterwards the browser has let go of the focus already.
  useLayoutEffect(() => {
    const card = cardRef.current;
    return () => { if (card?.contains(document.activeElement)) placeRef.current?.focus({ preventScroll: true }); };
  }, [placeRef]);
  const busy = pending.size > 0;
  const first = firstName(hand.name);
  const next = [...new Map(behind.map(({ name, portrait }) => [name, { name, src: portrait }])).values()];
  // Not `disabled`: the pressed button keeps the focus while it waits, and has it again when it is refused.
  const press = (key: string, act: (id: string) => Act) => () => { if (!busy) run(key, () => act(hand.id)); };
  return (
    <div ref={cardRef} className="flex min-w-0 flex-col rounded-md border border-border bg-surface-inset p-3" data-hand={hand.id} data-testid={`${testId}-card`}>
      <div className="flex min-w-0 items-center gap-2">
        <Avatar name={hand.name} src={hand.portrait} size={32} showTitle={false} />
        <div className="min-w-0 flex-1">
          <T as="p" size="sm" weight="semibold" truncate>{hand.name}</T>
          {hand.role && <T as="p" size="xs" tone="secondary" truncate>{hand.role}</T>}
        </div>
      </div>
      <T as="p" size="sm" clamp={3} className="mt-2" data-testid={`${testId}-words`}>{hand.words}</T>
      <div className="mt-auto pt-1">
        {refused ? <Refused sentence={refused.sentence} /> : <T as="p" size="xs" tone="secondary" truncate data-testid={`${testId}-why`}>{hand.why}</T>}
        <div className="mt-2 flex min-h-7 items-center gap-1">
          {onLetIn && <Button size="sm" variant="primary" className="aria-disabled:opacity-50" aria-disabled={busy} aria-label={`Let in ${first}`} onClick={press('let-in', onLetIn)} data-testid={`${testId}-let-in`}>Let in</Button>}
          {onNotNow && <Button size="sm" variant="ghost" className="aria-disabled:opacity-50" aria-disabled={busy} aria-label={`Not now, ${first}`} onClick={press('not-now', onNotNow)} data-testid={`${testId}-not-now`}>Not now</Button>}
          {next.length > 0 && (
            <div role="img" aria-label={`Waiting next: ${next.map(({ name }) => name).join(', ')}`} className="ml-auto flex" data-testid={`${testId}-behind`}>
              <AvatarGroup items={next} maxVisible={FACES} size={24} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeamQueue;
