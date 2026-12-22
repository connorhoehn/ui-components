// src/components/sheet/useSheetSelection.ts
//
// The active cell and the selected range. Both are kept by row and column id,
// so they stay on their cells when rows are inserted above or sorted, and are
// handed out as positions in the view, which is what moving and drawing need.

import { useCallback, useMemo, useState } from 'react';
import { clamp, HEADER_ROW, rectOf, type SheetPoint, type SheetRect } from './sheetRange';
import type { SheetColumn } from './sheetTypes';

/** A cell by id. `at` is where it was, for the nearest cell to fall back to once it is gone. */
interface Mark {
  /** Undefined: the header row. */
  rowId?: string;
  colId: string;
  at: SheetPoint;
}

interface Selection {
  active: Mark;
  /** The range runs between these two; the active cell is one of its cells. */
  from: Mark;
  to: Mark;
}

export interface SheetSelection {
  /** The active cell's position (row -1: a column header), or null for a sheet with no columns. */
  active: SheetPoint | null;
  /** The selected cells; null while a header is active or the view has no rows. */
  rect: SheetRect | null;
  /** The two ends of the range. `to` is the one Shift with an arrow moves. */
  ends: { from: SheetPoint; to: SheetPoint } | null;
  /** Makes one cell active and the whole selection. */
  select(point: SheetPoint): void;
  /** Makes a cell just inserted active; its row or column may arrive with the next snapshot. */
  selectInserted(cell: { rowId: string; colId: string }): void;
  /** Stretches the range from its first end to here. */
  extendTo(point: SheetPoint): void;
  /** Selects a range; the active cell is its first end unless given. */
  selectRange(from: SheetPoint, to: SheetPoint, active?: SheetPoint): void;
  /** Moves the active cell inside the range it is in. */
  moveWithin(point: SheetPoint): void;
}

export function useSheetSelection(columns: readonly SheetColumn[], rowIds: readonly string[]): SheetSelection {
  const [selection, setSelection] = useState<Selection | null>(null);
  const [seenRows, setSeenRows] = useState(rowIds);
  const rowAt = useMemo(() => new Map(rowIds.map((id, at) => [id, at])), [rowIds]);
  const colAt = useMemo(() => new Map(columns.map((column, at) => [column.id, at])), [columns]);

  const positionOf = (mark: Mark): SheetPoint => ({
    row: mark.rowId === undefined ? HEADER_ROW : rowAt.get(mark.rowId) ?? clamp(mark.at.row, HEADER_ROW, rowIds.length - 1),
    col: colAt.get(mark.colId) ?? clamp(mark.at.col, 0, columns.length - 1),
  });

  const markAt = useCallback((point: SheetPoint): Mark => {
    const at = { row: clamp(point.row, HEADER_ROW, rowIds.length - 1), col: clamp(point.col, 0, columns.length - 1) };
    return { rowId: at.row === HEADER_ROW ? undefined : rowIds[at.row], colId: columns[at.col].id, at };
  }, [columns, rowIds]);

  // A sort or a filter can put other rows between the two ends of a range. A
  // range the person did not choose must not be what Delete then clears, so it
  // shrinks to its active cell.
  if (rowIds !== seenRows) {
    setSeenRows(rowIds);
    if (selection && !sameRows(selection, seenRows, rowIds, rowAt)) {
      setSelection({ active: selection.active, from: selection.active, to: selection.active });
    }
  }

  const select = useCallback((point: SheetPoint) => {
    if (columns.length === 0) return;
    const mark = markAt(point);
    setSelection({ active: mark, from: mark, to: mark });
  }, [columns.length, markAt]);

  const selectInserted = useCallback((cell: { rowId: string; colId: string }) => {
    const mark: Mark = { ...cell, at: { row: rowIds.length, col: 0 } };
    setSelection({ active: mark, from: mark, to: mark });
  }, [rowIds.length]);

  const extendTo = useCallback((point: SheetPoint) => {
    if (columns.length === 0) return;
    const to = markAt({ row: Math.max(0, point.row), col: point.col });
    setSelection((was) => (was && was.from.rowId !== undefined ? { ...was, to } : { active: to, from: to, to }));
  }, [columns.length, markAt]);

  const selectRange = useCallback((from: SheetPoint, to: SheetPoint, active: SheetPoint = from) => {
    if (columns.length === 0 || rowIds.length === 0) return;
    setSelection({ active: markAt(active), from: markAt(from), to: markAt(to) });
  }, [columns.length, rowIds.length, markAt]);

  const moveWithin = useCallback((point: SheetPoint) => {
    setSelection((was) => (was ? { ...was, active: markAt(point) } : was));
  }, [markAt]);

  if (columns.length === 0) {
    return { active: null, rect: null, ends: null, select, selectInserted, extendTo, selectRange, moveWithin };
  }
  // Before anything is selected the first cell is the active one, so the
  // keyboard has somewhere to start.
  const start = markAt({ row: 0, col: 0 });
  const current = selection ?? { active: start, from: start, to: start };
  const active = positionOf(current.active);
  const ends = { from: positionOf(current.from), to: positionOf(current.to) };
  const onCells = active.row !== HEADER_ROW && ends.from.row !== HEADER_ROW && ends.to.row !== HEADER_ROW;
  return {
    active,
    ends: onCells ? ends : null,
    rect: onCells ? rectOf(ends.from, ends.to) : null,
    select,
    selectInserted,
    extendTo,
    selectRange,
    moveWithin,
  };
}

/** Whether a range still holds the rows it held, less any deleted and with any newly added between them. */
function sameRows(selection: Selection, before: readonly string[], after: readonly string[], afterAt: ReadonlyMap<string, number>): boolean {
  const { from, to } = selection;
  if (from.rowId === to.rowId) return true;
  const [fromBefore, toBefore] = [before.indexOf(from.rowId ?? ''), before.indexOf(to.rowId ?? '')];
  const [fromAfter, toAfter] = [afterAt.get(from.rowId ?? ''), afterAt.get(to.rowId ?? '')];
  if (fromBefore < 0 || toBefore < 0 || fromAfter === undefined || toAfter === undefined) return false;
  const chosen = new Set(before.slice(Math.min(fromBefore, toBefore), Math.max(fromBefore, toBefore) + 1));
  const known = new Set(before);
  const now = after.slice(Math.min(fromAfter, toAfter), Math.max(fromAfter, toAfter) + 1);
  if (now.some((id) => known.has(id) && !chosen.has(id))) return false;
  const nowSet = new Set(now);
  return [...chosen].every((id) => nowSet.has(id) || !afterAt.has(id));
}
