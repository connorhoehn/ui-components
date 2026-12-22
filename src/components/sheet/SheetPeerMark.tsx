// src/components/sheet/SheetPeerMark.tsx
//
// Another person's place in the sheet: their colour round the cell and their
// name on its corner. The colour is data sent with their presence, so it is a
// literal and the ink on it is worked out from it.

import { inkOn } from '../../lib/luminance';
import { cn } from '../../lib/cn';
import type { SheetPeer } from './sheetTypes';

export interface SheetPeerMarkProps {
  peers: readonly SheetPeer[];
  /** The first row has no room above it, so the name sits inside the cell. */
  inside: boolean;
  /** The corner away from the column's values, so the name covers none in the cell above. */
  corner: 'left' | 'right';
}

export function SheetPeerMark({ peers, inside, corner }: SheetPeerMarkProps) {
  const [first] = peers;
  const names = peers.map((peer) => (peer.editing ? `${peer.name}, typing` : peer.name)).join(' and ');
  return (
    <span data-sheet-peer="" className="pointer-events-none absolute inset-0 z-[1] border-2" style={{ borderColor: first.color }}>
      <span
        className={cn(
          'absolute max-w-[8rem] truncate px-1 text-[10px] leading-[13px] font-medium',
          corner === 'left' ? 'left-[-2px]' : 'right-[-2px]',
          inside ? 'top-[-2px]' : 'top-[-14px] rounded-t-sm',
        )}
        style={{ background: first.color, color: inkOn(first.color) }}
      >
        {first.name}
        {peers.length > 1 && ` +${peers.length - 1}`}
        {first.editing && ' …'}
      </span>
      <span className="sr-only">{names} here</span>
    </span>
  );
}
