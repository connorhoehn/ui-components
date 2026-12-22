// The panes of a lab whose layout a host holds.
//
// `PaneTreeView` nests a pane inside its splits, so a pane whose neighbours
// come and go is taken down and put up again: a terminal reconnects and a log
// starts over. That is a price worth paying for a split a person makes now and
// then, not when a tree beside the lab, or a voice, opens and closes panes all
// the time. Here every pane is a sibling placed by its rectangle and keyed by
// its id: it stays mounted through any arrangement, and behind an expanded one.

import { useCallback, useRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import {
  MAX_RATIO, MIN_RATIO, layoutRects, listLeaves, splitRects, type PaneLeaf, type PaneNode, type SplitRect,
} from '../lib/paneTree';

export interface PaneFieldProps {
  node: PaneNode;
  /** This pane covers the field; the others keep running behind it. */
  expandedPaneId?: string | null;
  renderLeaf: (leaf: PaneLeaf) => ReactNode;
  onRatioChange: (splitId: string, ratio: number) => void;
  /** Rows on screen. Up to three share the height of the field; past that each keeps a readable height and the field scrolls. */
  rows?: number;
  /** Every row may go down to the height three share, however many there are. */
  dense?: boolean;
  /** This pane keeps the field's own height and stays in view while the others scroll. */
  pinnedPaneId?: string | null;
  className?: string;
}

/** Half the 8px between two panes. */
const GAP = 4;
const ROW_REM = 17;
/** Three rows share the height down to this each, where a pane still shows some lines. */
const SHARED_ROW_REM = 10;
const pct = (n: number) => `${Math.round(n * 1e5) / 1e3}%`;

export function PaneField({ node, expandedPaneId = null, renderLeaf, onRatioChange, rows = 1, dense = false, pinnedPaneId = null, className }: PaneFieldProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const leaves = new Map(listLeaves(node).map((l) => [l.id, l]));
  // By id, not by place: moving a pane in the DOM would blur its terminal.
  const rects = layoutRects(node).sort((a, b) => (a.id < b.id ? -1 : 1));
  const expanded = expandedPaneId != null && leaves.has(expandedPaneId) ? expandedPaneId : null;

  const drag = useCallback((event: React.PointerEvent, split: SplitRect) => {
    event.preventDefault();
    const row = split.direction === 'row';
    const move = (e: PointerEvent) => {
      const field = fieldRef.current?.getBoundingClientRect();
      if (!field?.width || !field.height) return;
      const at = row ? (e.clientX - field.left) / field.width - split.x : (e.clientY - field.top) / field.height - split.y;
      onRatioChange(split.id, Math.min(MAX_RATIO, Math.max(MIN_RATIO, at / (row ? split.width : split.height))));
    };
    const stop = () => {
      globalThis.removeEventListener('pointermove', move);
      globalThis.removeEventListener('pointerup', stop);
      globalThis.removeEventListener('pointercancel', stop);
    };
    globalThis.addEventListener('pointermove', move);
    globalThis.addEventListener('pointerup', stop);
    globalThis.addEventListener('pointercancel', stop);
  }, [onRatioChange]);

  const scrolls = rows > 2 && !expanded;
  const pinned = scrolls ? pinnedPaneId : null;
  return (
    <div data-testid="lab-pane-field" className={cn('min-h-0 min-w-0 overflow-x-hidden', scrolls ? 'overflow-y-auto' : 'overflow-hidden', pinned != null && '[container-type:size]', className)}>
      <div ref={fieldRef} className="relative w-full" style={{ height: scrolls ? `max(100%, ${rows * (rows > 3 && !dense ? ROW_REM : SHARED_ROW_REM)}rem)` : '100%' }}>
        {rects.map((rect) => {
          const whole = rect.id === expanded;
          const hidden = expanded != null && !whole;
          const edge = (start: number, size: number) => {
            const before = start > 1e-6 ? GAP : 0;
            const after = start + size < 1 - 1e-6 ? GAP : 0;
            return { start: `calc(${pct(start)} + ${before}px)`, size: `calc(${pct(size)} - ${before + after}px)` };
          };
          const x = edge(rect.x, rect.width);
          const y = edge(rect.y, rect.height);
          return (
            <div
              key={rect.id}
              className={cn('flex', rect.id === pinned ? 'sticky' : 'absolute', hidden && 'invisible')}
              style={rect.id === pinned ? { left: 0, top: 0, width: x.size, height: '100cqh' } : whole ? { inset: 0 } : { left: x.start, width: x.size, top: y.start, height: y.size }}
            >
              {renderLeaf(leaves.get(rect.id)!)}
            </div>
          );
        })}
        {!expanded && splitRects(node).map((split) => {
          const row = split.direction === 'row';
          const percent = Math.round(split.ratio * 1000) / 10;
          return (
            <div
              key={split.id}
              role="separator"
              aria-orientation={row ? 'vertical' : 'horizontal'}
              aria-label={`Resize ${row ? 'columns' : 'rows'}`}
              aria-valuenow={percent}
              aria-valuemin={MIN_RATIO * 100}
              aria-valuemax={MAX_RATIO * 100}
              tabIndex={0}
              onPointerDown={(e) => drag(e, split)}
              onKeyDown={(e) => {
                const less = row ? 'ArrowLeft' : 'ArrowUp';
                const greater = row ? 'ArrowRight' : 'ArrowDown';
                if (e.key !== less && e.key !== greater) return;
                e.preventDefault();
                const by = (e.shiftKey ? 0.1 : 0.02) * (e.key === greater ? 1 : -1);
                onRatioChange(split.id, Math.min(MAX_RATIO, Math.max(MIN_RATIO, split.ratio + by)));
              }}
              className={cn(
                'absolute rounded-sm bg-transparent hover:bg-primary/40 focus-visible:bg-primary/60 focus:outline-none transition-colors',
                row ? 'w-2 cursor-col-resize' : 'h-2 cursor-row-resize',
              )}
              style={row
                ? { left: `calc(${pct(split.x + split.width * split.ratio)} - ${GAP}px)`, top: pct(split.y), height: pct(split.height) }
                : { top: `calc(${pct(split.y + split.height * split.ratio)} - ${GAP}px)`, left: pct(split.x), width: pct(split.width) }}
            />
          );
        })}
      </div>
    </div>
  );
}
