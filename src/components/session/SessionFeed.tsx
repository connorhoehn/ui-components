// SessionFeed — what somebody is doing right now, for the person who watches
// them: the newest thing on top, one line each, with its time, an icon, what it
// was and how it went. A command stands in monospace with the start of what it
// printed; a question has its answer under it, with the face of whoever gave it.
//
// A question nobody has answered can carry an `offer`: words that are ready,
// and one button that has them said.
//
// The host decides what is one line. Three times the same thing is one item with
// `times: 3`, and an item that is still going keeps its id as it changes, so the
// row stays where it is and only its end is written.
//
// It is as tall as its lines; the page around it scrolls. For the record
// afterwards, with filters, phases and a recording beside it, use
// `SessionTimeline`.

import { useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { formatClock } from '../../lib/formatClock';
import { Button } from '../ui/Button';
import { Avatar } from '../shared/Avatar';
import { CheckMark } from '../shared/CheckMark';
import { T } from '../shared/Text';
import VisuallyHidden from '../shared/VisuallyHidden';
import { Refused, type Act } from './scenarioParts';
import { usePendingKeys } from './usePendingKeys';

export interface SessionFeedPerson {
  name: string;
  /** The address of their picture. */
  portrait?: string;
}

export interface SessionFeedItem {
  id: string;
  /** Milliseconds on the session's clock. */
  atMs: number;
  icon: ReactNode;
  /** What was done, asked or typed. */
  what: string;
  /** `what` is something that was typed, such as a command. */
  code?: boolean;
  /** Where it was typed, when that is not the usual place: "gdb". */
  mark?: string;
  /** How it went. Leave out for what cannot go wrong, such as opening a file. */
  state?: 'done' | 'failed' | 'running';
  /** What came of it, after it on the same line: the first line a command printed. */
  detail?: string;
  /** How many times in a row. Shown from 2 on. */
  times?: number;
  /** Part of the setting, not something the person did: drawn quieter. */
  quiet?: boolean;
  /** What somebody answered, on a line of its own. */
  reply?: { from: SessionFeedPerson; text: string };
  /** An answer that is ready and that nobody has given. */
  offer?: { from: SessionFeedPerson; text: string; label?: string; onTake: () => Act; testId?: string };
}

export interface SessionFeedProps {
  /** The newest first. */
  items: readonly SessionFeedItem[];
  /** Accessible name, such as "Now". */
  'aria-label': string;
  /** Said while there is nothing. Default "Nothing yet." */
  empty?: string;
  /** How many lines show before "Show earlier". Default 40. */
  visible?: number;
  className?: string;
  'data-testid'?: string;
}

const SAID = { done: 'Worked', failed: 'Failed', running: 'Running' } as const;
const MARK = { done: 'passed', failed: 'failed', running: 'running' } as const;

export function SessionFeed({ items, 'aria-label': label, empty = 'Nothing yet.', visible = 40, className, 'data-testid': testId = 'session-feed' }: SessionFeedProps) {
  const [all, setAll] = useState(false);
  // What was there when the feed opened does not arrive; what comes later does.
  const [there] = useState(() => new Set(items.map(({ id }) => id)));
  const { pending, refused, run } = usePendingKeys();
  const shown = all ? items : items.slice(0, visible);
  return (
    <div className={cn('min-w-0', className)}>
      <ol role="log" aria-label={label} className="m-0 list-none p-0" data-testid={testId}>
        {shown.map((item) => (
          <FeedRow
            key={item.id}
            item={item}
            arrives={!there.has(item.id)}
            busy={pending.has(item.id)}
            refusal={refused?.key === item.id ? refused.sentence : undefined}
            onTake={() => item.offer && run(item.id, item.offer.onTake)}
            testId={testId}
          />
        ))}
        {items.length === 0 && <li className="px-3 py-2"><T size="sm" tone="secondary">{empty}</T></li>}
      </ol>
      {items.length > visible && (
        <Button size="sm" variant="link" className="mx-3 my-1" aria-expanded={all} onClick={() => setAll((on) => !on)} data-testid={`${testId}-all`}>
          {all ? 'Show the newest' : `Show ${items.length - visible} earlier`}
        </Button>
      )}
    </div>
  );
}

function FeedRow({ item, arrives, busy, refusal, onTake, testId }: { item: SessionFeedItem; arrives: boolean; busy: boolean; refusal?: string; onTake: () => void; testId: string }) {
  const { atMs, icon, what, code, mark, state, detail, times = 1, quiet, reply, offer } = item;
  return (
    <li
      className={cn('grid grid-cols-[2rem_1rem_minmax(0,1fr)_1rem] gap-x-2 px-3 py-1.5', arrives && 'transcript-line-enter', offer && 'bg-primary-bg')}
      data-testid={`${testId}-item`}
      data-item={item.id}
      data-state={state}
    >
      <T size="xs" tone="tertiary" tabular className="self-start leading-5">{formatClock(atMs)}</T>
      <span aria-hidden className={cn('flex h-5 items-center', quiet ? 'text-text-tertiary' : 'text-text-secondary')}>{icon}</span>
      {/* What was typed keeps its place, and what it printed takes what is left of the line; words that leave no room have theirs below. */}
      <div className={cn('flex min-w-0 items-baseline gap-x-2', !code && 'flex-wrap')}>
        <T
          size={code ? 'xs' : 'sm'}
          tone={quiet ? 'secondary' : 'primary'}
          weight={code ? 'medium' : 'normal'}
          {...(code ? { truncate: true, title: what } : { clamp: 2 })}
          className={cn('min-w-0 leading-5', code && 'font-mono', code && detail && 'max-w-[60%] shrink-0')}
        >
          {what}
        </T>
        {mark && <T size="xs" tone="secondary" className="shrink-0 rounded-sm border border-border px-1 leading-4">{mark}</T>}
        {times > 1 && <T size="xs" tone="secondary" tabular className="shrink-0">{`×${times}`}</T>}
        {detail && <T size="xs" tone={state === 'failed' ? 'danger' : 'secondary'} truncate title={detail} className={cn('min-w-0 grow leading-5', code ? 'basis-0 font-mono' : 'basis-40')}>{detail}</T>}
      </div>
      <span className="flex h-5 items-center">{state && <><CheckMark state={MARK[state]} /><VisuallyHidden>{SAID[state]}</VisuallyHidden></>}</span>
      {reply && (
        <div className="col-span-2 col-start-3 mt-1 flex min-w-0 gap-2" data-testid={`${testId}-reply`}>
          <Avatar name={reply.from.name} src={reply.from.portrait} size={20} showTitle={false} />
          <T size="sm" tone="secondary" clamp={3} className="min-w-0 leading-5"><span className="font-medium text-text-primary">{reply.from.name}</span>{` ${reply.text}`}</T>
        </div>
      )}
      {offer && (
        <div className="col-span-2 col-start-3 mt-1 flex min-w-0 items-start gap-2" data-testid={`${testId}-offer`}>
          <Avatar name={offer.from.name} src={offer.from.portrait} size={20} showTitle={false} />
          <T size="sm" clamp={3} className="min-w-0 flex-1 leading-5"><span className="font-medium">{offer.from.name}</span>{` ${offer.text}`}</T>
          <Button size="sm" variant="primary" className="shrink-0" disabled={busy} onClick={onTake} aria-label={`${offer.label ?? 'Say it'}: ${offer.text}`} data-testid={offer.testId ?? `${testId}-take`}>
            {offer.label ?? 'Say it'}
          </Button>
        </div>
      )}
      <Refused sentence={refusal} className="col-span-2 col-start-3 mt-1" />
    </li>
  );
}

export default SessionFeed;
