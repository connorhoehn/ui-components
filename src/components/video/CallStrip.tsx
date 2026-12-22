// ui-components/src/components/video/CallStrip.tsx
//
// The call as a narrow column beside the work: small tiles one under the
// other, then whatever the page puts under them (`SpokenLines`). It is a
// column of the page's row, never over the work, and it scrolls inside
// itself. No title row: the page has the buttons that widen it and put it
// away.
//
// Put away (`shown={false}`) it is hidden, not unmounted, so the tiles' media
// elements keep playing and nothing starts again. That is why the page keeps
// it mounted for as long as the call is on.

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface CallStripProps {
  /** The call's tiles: `<CallBlock placement="pane" fit="column" />`. */
  tiles?: ReactNode;
  /** One line over the tiles (the recording note). */
  note?: ReactNode;
  /** What is under the tiles; it has the rest of the height and scrolls. */
  children?: ReactNode;
  /** Default true. */
  shown?: boolean;
  /** `strip` (default): 176px. `wide`: 400px, for the faces. `fill`: the row's whole width, for a phone. */
  size?: 'strip' | 'wide' | 'fill';
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

const WIDTH = { strip: 'w-44 shrink-0', wide: 'w-[25rem] shrink-0', fill: 'min-w-0 flex-1' } as const;

export function CallStrip({ tiles, note, children, shown = true, size = 'strip', 'aria-label': ariaLabel = 'The call', className, 'data-testid': testId = 'call-strip' }: CallStripProps) {
  return (
    <aside
      aria-label={ariaLabel}
      className={cn(shown ? 'flex' : 'hidden', 'h-full min-h-0 flex-col overflow-y-auto border-border bg-surface', size !== 'fill' && 'border-l', WIDTH[size], className)}
      data-testid={testId}
      data-size={size}
      data-shown={shown ? 'true' : 'false'}
    >
      {note != null && note !== false && <div className="shrink-0 px-2 pt-2">{note}</div>}
      {tiles != null && <div className="shrink-0">{tiles}</div>}
      {children != null && <div className="min-h-32 flex-1 overflow-y-auto border-t border-border px-2 py-2.5">{children}</div>}
    </aside>
  );
}

export default CallStrip;
