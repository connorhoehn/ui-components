// VisitorDesk — a simulated person is in the room, and this is what the person who runs the round has for them: what they still have to
// raise, one line to steer them with, and Thank them. `RunSheet` draws it under the visit's row and `VisitorCard` over the page.
//
// The steer is private: the visitor hears it, the room does not. What was passed on last stays under the line, so it is known to have gone.

import { useState } from 'react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { ChatComposer } from '../shared/ChatComposer';
import { CheckMark } from '../shared/CheckMark';
import { T } from '../shared/Text';
import VisuallyHidden from '../shared/VisuallyHidden';
import { Refused, type Act } from './scenarioParts';
import { usePendingKeys } from './usePendingKeys';

/** Somebody simulated. */
export interface Visitor {
  id: string;
  name: string;
  role?: string;
  pictureUrl?: string;
}

/** Something a visitor has to say or ask before they go. */
export interface VisitPoint {
  id: string;
  text: string;
  made: boolean;
}

export const firstName = (name: string): string => name.trim().split(/\s+/)[0] ?? name;

export function VisitPoints({ points, label, className, 'data-testid': testId = 'visit-points' }: { points: readonly VisitPoint[]; label: string; className?: string; 'data-testid'?: string }) {
  return (
    <ul aria-label={label} className={cn('m-0 flex list-none flex-col gap-1.5 p-0', className)} data-testid={testId}>
      {points.map((point) => (
        <li key={point.id} className="flex min-w-0 items-start gap-2" data-point={point.id} data-made={point.made ? 'true' : 'false'}>
          <CheckMark state={point.made ? 'passed' : 'waiting'} className="mt-0.5" />
          <VisuallyHidden>{point.made ? 'Raised:' : 'Still to raise:'}</VisuallyHidden>
          <T size="sm" tone={point.made ? 'secondary' : 'primary'} clamp={2} title={point.text}>{point.text}</T>
        </li>
      ))}
    </ul>
  );
}

export interface VisitorDeskProps {
  visitor: Visitor;
  /** What they have to raise. None: somebody who was only asked a question. */
  points?: readonly VisitPoint[];
  /** The words to the visitor; without it nobody here can steer. */
  onSteer?: (words: string) => Act;
  /** What the line reads while it is empty: "Ask him about the lost email". Default "Steer Arun". */
  steerHint?: string;
  /** The longest steer. Default 200. */
  steerMax?: number;
  /** They finish and leave. */
  onThank?: () => Act;
  className?: string;
  'data-testid'?: string;
}

export function VisitorDesk({ visitor, points = [], onSteer, steerHint, steerMax = 200, onThank, className, 'data-testid': testId = 'visitor-desk' }: VisitorDeskProps) {
  const first = firstName(visitor.name);
  const [words, setWords] = useState('');
  const [passedOn, setPassedOn] = useState('');
  const { pending, refused, run } = usePendingKeys();
  const steer = () => {
    const said = words.replace(/\s+/g, ' ').trim();
    if (!said || !onSteer) return;
    run('steer', () => {
      const act = onSteer(said);
      const gone = () => { setWords(''); setPassedOn(said); };
      if (!act) { gone(); return act; }
      return act.then(gone);
    });
  };
  return (
    <div className={cn('flex min-w-0 flex-col gap-3', className)} data-testid={testId}>
      {points.length > 0 && <VisitPoints points={points} label={`What ${first} has to raise`} data-testid={`${testId}-points`} />}
      {onSteer && (
        <div className="flex min-w-0 flex-col gap-1">
          <ChatComposer
            className="min-w-0 border-0 bg-transparent p-0 [&_input]:min-w-0"
            value={words} onChange={(v) => setWords(v.slice(0, steerMax))} onSubmit={steer} disabled={pending.has('steer')}
            placeholder={steerHint ?? `Steer ${first}`} aria-label={`Tell ${first}, privately`} submitAriaLabel={`Tell ${first}`}
          />
          {passedOn && !refused && <T as="p" size="xs" tone="secondary" truncate title={passedOn} data-testid={`${testId}-passed-on`}>{`Told ${first}: ${passedOn}`}</T>}
        </div>
      )}
      <Refused sentence={refused?.sentence} />
      {onThank && (
        <Button variant="secondary" size="sm" className="self-start" disabled={pending.has('thank')} title={`${first} finishes and leaves`} onClick={() => run('thank', onThank)} data-testid={`${testId}-thank`}>
          {`Thank ${first}`}
        </Button>
      )}
    </div>
  );
}

export default VisitorDesk;
