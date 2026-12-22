// SystemPartIcon — one part of a system drawing (a cache, a queue, a load
// balancer) as a line icon. The drawings are `systemParts.ts`'s, the ones a
// whiteboard's parts are built from.

import type { GlyphProps } from './Icons';
import { SYSTEM_PART_STROKES } from './systemParts';
import type { SystemPart, SystemPartStroke } from './systemParts';

const round = (n: number) => Math.round(n * 100) / 100;
const pathOf = (strokes: readonly SystemPartStroke[]) =>
  strokes.map(({ points }) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join('')).join('');
const PATHS = Object.fromEntries(
  Object.entries(SYSTEM_PART_STROKES).map(([part, strokes]) => [part, { lines: pathOf(strokes), body: pathOf(strokes.filter((s) => s.body)) }]),
) as Record<SystemPart, { lines: string; body: string }>;

export interface SystemPartIconProps extends GlyphProps {
  part: SystemPart;
  /** A light wash of the icon's own colour inside the part's body, for an icon large enough to have an inside. */
  tinted?: boolean;
}

/** The line is as heavy as the plain set's at any size up to 24 px, and no heavier above it. */
export function SystemPartIcon({ part, tinted = false, size = 16, ...rest }: SystemPartIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={round((1.5 * 24) / Math.max(16, Math.min(size, 24)))}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      data-part={part}
      {...rest}
    >
      {tinted && <path d={PATHS[part].body} fill="currentColor" fillOpacity={0.12} stroke="none" />}
      <path d={PATHS[part].lines} />
    </svg>
  );
}
