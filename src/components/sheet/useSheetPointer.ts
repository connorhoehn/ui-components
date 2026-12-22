// src/components/sheet/useSheetPointer.ts
//
// Mouse, pen and finger. A mouse selects on press and drags out a range; a
// finger scrolls, so it selects on tap, and a tap on the active cell opens it.
// The two drags that a finger also makes, filling down and resizing, start on
// their own handles.
//
// The cell under the pointer is worked out from the geometry, not from the
// element under it: a drag past the edge scrolls, and rows it passes are not in
// the page yet.

import { useRef, useState, type MouseEvent, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import { cellAt, type SheetGeometry } from './sheetGeometry';
import { SHEET_PART, type SheetPart } from './sheetParts';
import type { SheetPoint, SheetRect } from './sheetRange';
import type { SheetCommands } from './useSheetCommands';
import type { SheetSelection } from './useSheetSelection';
import type { SheetViewport } from './useSheetViewport';

export interface SheetPointerHost {
  scroller: RefObject<HTMLElement | null>;
  geometry: SheetGeometry;
  viewport: SheetViewport;
  selection: SheetSelection;
  commands: SheetCommands;
  rowCount: number;
  columnCount: number;
}

export interface SheetPointer {
  /** The last row a fill under way would reach, or null. */
  fillRow: number | null;
  onPointerDown(event: ReactPointerEvent<HTMLElement>): void;
  onClick(event: MouseEvent<HTMLElement>): void;
  onDoubleClick(event: MouseEvent<HTMLElement>): void;
}

interface Hit {
  part: SheetPart;
  point: SheetPoint;
}

/** Speed of a drag held past the grid's edge, in pixels a frame. */
const EDGE_SPEED = 14;

export function useSheetPointer(host: SheetPointerHost): SheetPointer {
  const { scroller, geometry, viewport, selection, commands, rowCount, columnCount } = host;
  const [fillRow, setFillRow] = useState<number | null>(null);
  const pointerType = useRef('mouse');

  const hitOf = (event: { target: EventTarget }): Hit | null => {
    const el = event.target instanceof Element ? event.target.closest<HTMLElement>(`[${SHEET_PART}]`) : null;
    const place = el?.closest<HTMLElement>('[data-row][data-col]');
    if (!el || !place) return null;
    return { part: el.getAttribute(SHEET_PART) as SheetPart, point: { row: Number(place.dataset.row), col: Number(place.dataset.col) } };
  };

  /** Follows the pointer until it is released, scrolling while it is held past an edge. */
  const drag = (event: ReactPointerEvent<HTMLElement>, onMove: (at: SheetPoint) => void, onEnd?: () => void) => {
    const el = scroller.current;
    if (!el) return;
    const pointer = { x: event.clientX, y: event.clientY };
    let frame = 0;
    const update = () => {
      const box = el.getBoundingClientRect();
      onMove(cellAt(geometry, viewport.readScroll(), pointer.x - box.left, pointer.y - box.top, rowCount));
    };
    const pushAtEdge = () => {
      const box = el.getBoundingClientRect();
      const down = pointer.y > box.bottom ? EDGE_SPEED : pointer.y < box.top + geometry.headerHeight ? -EDGE_SPEED : 0;
      const across = pointer.x > box.right ? EDGE_SPEED : pointer.x < box.left ? -EDGE_SPEED : 0;
      if (box.height > 0 && (down || across)) {
        const { top, left } = viewport.readScroll();
        viewport.scrollTo({ top: Math.max(0, top + down), left: Math.max(0, left + across) });
        update();
      }
      frame = requestAnimationFrame(pushAtEdge);
    };
    const move = (next: PointerEvent) => {
      pointer.x = next.clientX;
      pointer.y = next.clientY;
      update();
    };
    const end = (next: PointerEvent) => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      if (next.type === 'pointerup') onEnd?.();
      setFillRow(null);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    frame = requestAnimationFrame(pushAtEdge);
  };

  const dragFill = (event: ReactPointerEvent<HTMLElement>, rect: SheetRect) => {
    let reached = rect.bottom;
    drag(event, ({ row }) => {
      reached = Math.max(rect.bottom, row);
      setFillRow(reached > rect.bottom ? reached : null);
    }, () => commands.fillTo(reached));
  };

  const lastRow = rowCount - 1;
  const lastCol = columnCount - 1;

  /** Selects what was pressed: a cell, a row by its number, a column by its title, or everything. */
  const press = ({ part, point }: Hit, extend: boolean) => {
    const start = selection.ends?.from;
    if (part === 'corner') return selection.selectRange({ row: 0, col: 0 }, { row: lastRow, col: lastCol });
    if (part === 'gutter') {
      return selection.selectRange({ row: extend && start ? start.row : point.row, col: 0 }, { row: point.row, col: lastCol });
    }
    if (part === 'header') {
      if (rowCount === 0) return commands.goTo(point);
      return selection.selectRange({ row: 0, col: extend && start ? start.col : point.col }, { row: lastRow, col: point.col });
    }
    if (extend) return selection.extendTo(point);
    return commands.goTo(point);
  };

  return {
    fillRow,
    onPointerDown: (event) => {
      pointerType.current = event.pointerType || 'mouse';
      const hit = hitOf(event);
      if (!hit || event.button !== 0) return;
      if (hit.part === 'fill') {
        event.preventDefault();
        if (selection.rect) dragFill(event, selection.rect);
        return;
      }
      if (pointerType.current === 'touch') return;
      press(hit, event.shiftKey);
      if (event.shiftKey || (hit.part !== 'cell' && hit.part !== 'gutter')) return;
      drag(event, (at) => (hit.part === 'cell'
        ? selection.extendTo(at)
        : selection.selectRange({ row: hit.point.row, col: 0 }, { row: at.row, col: lastCol })));
    },
    onClick: (event) => {
      const hit = hitOf(event);
      if (!hit) return;
      if (hit.part === 'check') return commands.toggle(hit.point);
      if (pointerType.current !== 'touch' || hit.part === 'fill') return;
      const { active, rect } = selection;
      const again = hit.part === 'cell' && rect !== null && active?.row === hit.point.row && active.col === hit.point.col;
      if (again) commands.startEdit(hit.point);
      else press(hit, false);
    },
    onDoubleClick: (event) => {
      const hit = hitOf(event);
      if (hit?.part === 'cell' && pointerType.current !== 'touch') commands.startEdit(hit.point);
    },
  };
}
