// ui-components/src/components/video/CallFaces.tsx
//
// The people in a call as small round live pictures in a row's height: the
// camera when it is on, else the portrait or the initials, and a ring on
// whoever speaks. For a page that gives its room to the work and keeps the
// call in one line of its header. The whole group is one button when `onOpen`
// is given: it brings the call's tiles.
//
// It only looks at the call. The call's media stays where the call dock is
// mounted; a face's `video` is a second, muted view of the same stream
// (`createCallBlockHost` returns this bound to the call as `CallFaces`).

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Avatar } from '../shared/Avatar';
import { Tooltip } from '../shared/Tooltip';

export interface CallFace {
  id: string;
  name: string;
  /** A muted video element of the person's camera; absent while the camera is off. */
  video?: ReactNode;
  /** The picture without a camera. Absent: the initials. */
  pictureUrl?: string;
  speaking?: boolean;
  /** A blue ring and what it means ("Talking to Milo"), over the speaking ring. */
  highlight?: { label: string };
}

export interface CallFacesProps {
  /** The people shown, by place. */
  people: readonly CallFace[];
  /** The names of the others in the call: a `+N` after them. */
  rest?: readonly string[];
  /** A picture's diameter in px. Default 28. */
  size?: number;
  /** Brings the call's tiles; the group is one button then. */
  onOpen?: () => void;
  /** The button's name and tooltip. Default "Show the call". */
  openLabel?: string;
  className?: string;
  'data-testid'?: string;
}

export function CallFaces({
  people, rest = [], size = 28, onOpen, openLabel = 'Show the call', className, 'data-testid': testId = 'call-faces',
}: CallFacesProps) {
  if (people.length === 0) return null;
  const names = [...people.map((p) => p.name), ...rest].join(', ');
  const faces = (
    <>
      {people.map((p) => (
        <span
          key={p.id}
          title={p.highlight ? `${p.name}: ${p.highlight.label}` : p.name}
          className={cn(
            'relative inline-flex shrink-0 rounded-full ring-offset-1 ring-offset-surface transition-shadow',
            p.highlight ? 'ring-2 ring-info' : p.speaking && 'ring-2 ring-success',
          )}
          data-testid={`${testId}-face`}
          data-person={p.id}
          data-speaking={p.speaking ? 'true' : 'false'}
          data-track-kind={p.video ? 'camera' : p.pictureUrl ? 'portrait' : 'avatar'}
        >
          {p.video
            ? <span className="block overflow-hidden rounded-full bg-video-tile [&_video]:h-full [&_video]:w-full [&_video]:object-cover" style={{ width: size, height: size }}>{p.video}</span>
            : <Avatar name={p.name} {...(p.pictureUrl ? { src: p.pictureUrl } : {})} size={size} showTitle={false} />}
        </span>
      ))}
      {rest.length > 0 && (
        <span
          title={rest.join(', ')}
          data-testid={`${testId}-more`}
          className="grid shrink-0 place-items-center rounded-full bg-surface-hover text-xs font-medium tabular-nums text-text-secondary"
          style={{ width: size, height: size }}
        >{`+${rest.length}`}</span>
      )}
    </>
  );
  const row = 'inline-flex shrink-0 items-center gap-1.5';
  if (!onOpen) return <span role="img" aria-label={`In the call: ${names}`} className={cn(row, className)} data-testid={testId}>{faces}</span>;
  return (
    <Tooltip content={openLabel} placement="bottom">
      <button
        data-ui-part=""
        type="button"
        onClick={onOpen}
        aria-label={`${openLabel}: ${names}`}
        className={cn(row, 'cursor-pointer rounded-full border-0 bg-transparent p-1 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary', className)}
        data-testid={testId}
      >
        {faces}
      </button>
    </Tooltip>
  );
}

export default CallFaces;
