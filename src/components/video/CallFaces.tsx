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

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/cn';
import { Avatar } from '../shared/Avatar';
import { T } from '../shared/Text';
import { Tooltip } from '../shared/Tooltip';
import { WaveformIcon } from '../ui/Icons';
import { SIMULATED_LABEL } from './GeneratedVoiceMark';

export interface CallFace {
  id: string;
  name: string;
  /** A muted video element of the person's camera; absent while the camera is off. */
  video?: ReactNode;
  /** The picture without a camera. Absent: the initials. */
  pictureUrl?: string;
  speaking?: boolean;
  /** What they are here: in the tooltip, and beside the name while they arrive. Since 2.576.0. */
  role?: string;
  /**
   * They are played, and come and go: a small mark on the picture, "Simulated" in the name, and for a few seconds after one of them comes
   * in their name and role under the picture. Since 2.576.0.
   */
  simulated?: boolean;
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
  /** False while something else says who has just come in (their first words, in a bubble under the same face). Default true. Since 2.576.0. */
  arrivals?: boolean;
  className?: string;
  'data-testid'?: string;
}

export function CallFaces({
  people, rest = [], size = 28, onOpen, openLabel = 'Show the call', arrivals = true, className, 'data-testid': testId = 'call-faces',
}: CallFacesProps) {
  const arrived = useArrival(people);
  if (people.length === 0) return null;
  const names = [...people.map((p) => (p.simulated ? `${p.name} (${SIMULATED_LABEL.toLowerCase()})` : p.name)), ...rest].join(', ');
  const faces = (
    <>
      {people.map((p) => (
        <span
          key={p.id}
          title={p.highlight ? `${p.name}: ${p.highlight.label}` : [[p.name, p.role].filter(Boolean).join(', '), p.simulated && SIMULATED_LABEL].filter(Boolean).join(' · ')}
          className={cn(
            'relative inline-flex shrink-0 rounded-full ring-offset-1 ring-offset-surface transition-shadow',
            p.highlight ? 'ring-2 ring-info' : p.speaking && 'ring-2 ring-success',
          )}
          data-testid={`${testId}-face`}
          data-person={p.id}
          data-speaking={p.speaking ? 'true' : 'false'}
          data-simulated={p.simulated ? 'true' : undefined}
          data-track-kind={p.video ? 'camera' : p.pictureUrl ? 'portrait' : 'avatar'}
        >
          {p.video
            ? <span className="block overflow-hidden rounded-full bg-video-tile [&_video]:h-full [&_video]:w-full [&_video]:object-cover" style={{ width: size, height: size }}>{p.video}</span>
            : <Avatar name={p.name} {...(p.pictureUrl ? { src: p.pictureUrl } : {})} size={size} showTitle={false} />}
          {p.simulated && (
            <span aria-hidden="true" className="absolute -bottom-0.5 -right-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-text-primary text-surface ring-1 ring-surface" data-testid={`${testId}-simulated`}>
              <WaveformIcon size={9} />
            </span>
          )}
          {arrivals && arrived === p.id && <Arrival name={p.name} role={p.role} testId={`${testId}-arrival`} />}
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

const ARRIVAL_MS = 5_000;

/** The simulated person who came in while this was up, for a few seconds. Several at once are an introduction, and say who they are themselves. */
function useArrival(people: readonly CallFace[]): string | null {
  const known = useRef<ReadonlySet<string> | null>(null);
  const [arrived, setArrived] = useState<string | null>(null);
  const ids = people.filter((p) => p.simulated).map((p) => p.id).join('\n');
  useEffect(() => {
    const now = new Set(ids ? ids.split('\n') : []);
    const fresh = known.current ? [...now].filter((id) => !known.current!.has(id)) : [];
    known.current = now;
    if (fresh.length === 1) setArrived(fresh[0]!);
  }, [ids]);
  useEffect(() => {
    if (!arrived) return undefined;
    const timer = setTimeout(() => setArrived(null), ARRIVAL_MS);
    return () => clearTimeout(timer);
  }, [arrived]);
  return arrived;
}

/** Who came in, under their picture and over the page: the row keeps its width. */
function Arrival({ name, role, testId }: { name: string; role?: string; testId: string }) {
  const from = useRef<HTMLSpanElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState<{ left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    const face = from.current?.parentElement;
    if (!face) return undefined;
    const put = () => {
      const r = face.getBoundingClientRect();
      const width = note.current?.offsetWidth ?? 0;
      setAt({ left: Math.max(8, Math.min((r.left + r.right - width) / 2, window.innerWidth - width - 8)), top: r.bottom + 8 });
    };
    put();
    window.addEventListener('resize', put);
    return () => window.removeEventListener('resize', put);
  }, []);
  return (
    <>
      <span ref={from} hidden />
      {createPortal(
        <div ref={note} style={at ?? { left: -9999, top: -9999 }} className="pointer-events-none fixed z-[10005] rounded-lg border border-border bg-surface px-3 py-1.5 text-center shadow-lg" data-testid={testId}>
          <T as="p" size="sm" weight="semibold" className="whitespace-nowrap">{name}</T>
          <T as="p" size="xs" tone="secondary" className="whitespace-nowrap">{[role, SIMULATED_LABEL].filter(Boolean).join(' · ')}</T>
        </div>,
        document.body,
      )}
    </>
  );
}

export default CallFaces;
