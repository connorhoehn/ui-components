// src/components/shared/PeopleGrid.tsx
//
// The people somebody is about to work with, introduced in a row that wraps:
// a round picture, the name, what they are, and one short line about them
// ("Ask her what the team needs on Monday"). Every column is the same width
// and every picture the same size, so the row reads as one group.
//
// `CaptionedAvatar` is one small centred card to pick; `ActivePeopleGrid`
// (social) is a rail's "who is around" with first names only; neither has room
// for a line of text.

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Avatar } from './Avatar';
import { T } from './Text';

export interface PeopleGridPerson {
  id: string;
  name: string;
  /** What they are: "Product manager". */
  role?: ReactNode;
  /** One short line about them. */
  line?: ReactNode;
  /** The picture. Absent: `mark`, else the initials. */
  src?: string;
  /** Drawn in place of the picture (an `AssistantMark`). */
  mark?: ReactNode;
  /** Heard now: a ring round the picture, for as long as they introduce themselves. Since 2.576.0. */
  speaking?: boolean;
  /** One thing to do with them, under their name: "Ask Arun". Since 2.576.0. */
  action?: { label: string; onPress: () => void; disabled?: boolean; title?: string };
  /** How they are now, in the action's place: "In the room". Since 2.576.0. */
  state?: string;
}

export interface PeopleGridProps {
  people: readonly PeopleGridPerson[];
  /** A picture's diameter in px. Default 64. */
  size?: number;
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

export function PeopleGrid({ people, size = 64, 'aria-label': ariaLabel = 'People', className, 'data-testid': testId = 'people-grid' }: PeopleGridProps) {
  return (
    <ul aria-label={ariaLabel} className={cn('m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,7.5rem),1fr))] gap-x-6 gap-y-7 p-0', className)} data-testid={testId}>
      {people.map((p) => (
        <li key={p.id} className="flex min-w-0 flex-col items-start" data-testid={`${testId}-person`} data-person={p.id} data-speaking={p.speaking ? 'true' : undefined}>
          <span className={cn('inline-flex rounded-full ring-offset-2 ring-offset-surface transition-shadow', p.speaking && 'ring-2 ring-success')}>
            {p.mark ?? <Avatar name={p.name} {...(p.src ? { src: p.src } : {})} size={size} showTitle={false} />}
          </span>
          <T as="p" size="sm" weight="semibold" wrap className="mt-3">{p.name}</T>
          {p.role != null && <T as="p" size="sm" tone="secondary" wrap>{p.role}</T>}
          {p.line != null && <T as="p" size="sm" wrap className="mt-1.5">{p.line}</T>}
          {p.state ? <T size="xs" weight="medium" tone="success" className="mt-1">{p.state}</T>
            : p.action && <Button variant="link" size="sm" className="mt-1" disabled={p.action.disabled} title={p.action.title} onClick={p.action.onPress} data-testid={`${testId}-ask`}>{p.action.label}</Button>}
        </li>
      ))}
    </ul>
  );
}

export default PeopleGrid;
