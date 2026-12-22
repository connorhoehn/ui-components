// CheckpointList — a round's checkpoints when it is over, one row each: when, who came, how many of their points were made, and how it was
// rated. A row opens to the points, each with its mark, and to what was answered, in the person's own words, each with the time that leads
// to its moment. The run sheet (`RunSheet`) is the same round while it runs.

import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Avatar } from '../shared/Avatar';
import { T } from '../shared/Text';
import { Button } from '../ui/Button';
import { ChevronIcon } from '../ui/Icons';
import { VisitPoints, firstName, type VisitPoint, type Visitor } from './VisitorDesk';

export interface CheckpointAnswer {
  id: string;
  /** The time as it is shown: "14:32". */
  time: string;
  text: string;
  /** Goes to the moment. */
  onOpen?: () => void;
}

export interface Checkpoint {
  id: string;
  title: string;
  visitor: Visitor;
  /** When they came: "14:02". Missing when they did not. */
  time?: string;
  /** Said in place of the count for a visit that was not: "Skipped". */
  missed?: string;
  points: readonly VisitPoint[];
  answers: readonly CheckpointAnswer[];
  /** How it was rated, at the end of the row. */
  rating?: ReactNode;
}

export interface CheckpointListProps {
  checkpoints: readonly Checkpoint[];
  /** Whose words the answers are: "What Sam answered". */
  answeredBy?: string;
  /** Default "Checkpoints". */
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

export function CheckpointList({ checkpoints, answeredBy, 'aria-label': label = 'Checkpoints', className, 'data-testid': testId = 'checkpoint-list' }: CheckpointListProps) {
  return (
    <ol aria-label={label} className={cn('@container m-0 list-none divide-y divide-border-subtle border-y border-border-subtle p-0', className)} data-testid={testId}>
      {checkpoints.map((c) => <Row key={c.id} checkpoint={c} answeredBy={answeredBy} testId={`${testId}-${c.id}`} />)}
    </ol>
  );
}

function Row({ checkpoint: c, answeredBy, testId }: { checkpoint: Checkpoint; answeredBy?: string; testId: string }) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();
  const made = c.points.filter((p) => p.made).length;
  return (
    <li data-testid={testId} data-missed={c.missed ? 'true' : undefined}>
      <button
        data-ui-part=""
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
        className="grid w-full cursor-pointer grid-cols-[2.75rem_1.5rem_minmax(0,1fr)_auto] items-center gap-x-3 border-0 bg-transparent px-1 py-2 text-left text-text-primary hover:bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        data-testid={`${testId}-toggle`}
      >
        <T size="xs" tone="secondary" tabular className="text-right">{c.time ?? '–'}</T>
        <Avatar name={c.visitor.name} {...(c.visitor.pictureUrl ? { src: c.visitor.pictureUrl } : {})} size={24} showTitle={false} />
        <span className="min-w-0">
          <T as="span" size="sm" weight="medium" truncate className="block">
            {c.title}
            <ChevronIcon size={12} dir="right" className={cn('ml-1.5 inline-block align-[-1px] text-text-tertiary transition-transform duration-150', open && 'rotate-90')} />
          </T>
          <T as="span" size="xs" tone={c.missed ? 'warning' : 'secondary'} truncate className="block">{`${c.visitor.name}${c.visitor.role ? `, ${c.visitor.role}` : ''} · ${c.missed ?? `${made} of ${c.points.length} raised`}`}</T>
        </span>
        <span className="flex items-center justify-end">{c.rating}</span>
      </button>
      {open && (
        <div id={bodyId} className="flex max-w-xl flex-col gap-3 pb-3 pl-[4.25rem] pr-1 pt-1" data-testid={`${testId}-body`}>
          <VisitPoints points={c.points} label={`What ${firstName(c.visitor.name)} had to raise`} />
          {c.answers.length > 0 && (
            <ul aria-label={answeredBy ? `What ${answeredBy} answered` : 'The answers'} className="m-0 flex list-none flex-col gap-1.5 border-l-2 border-border-subtle p-0 pl-3">
              {c.answers.map((a) => (
                <li key={a.id} className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-x-2">
                  {a.onOpen
                    ? <Button variant="link" size="sm" className="justify-self-start tabular-nums" aria-label={`Go to ${a.time}: ${a.text}`} onClick={a.onOpen} data-testid={`${testId}-answer`}>{a.time}</Button>
                    : <T size="xs" tone="secondary" tabular>{a.time}</T>}
                  <T size="sm" wrap>{a.text}</T>
                </li>
              ))}
            </ul>
          )}
          {c.answers.length === 0 && !c.missed && <T as="p" size="sm" tone="secondary">Nothing was answered.</T>}
        </div>
      )}
    </li>
  );
}

export default CheckpointList;
