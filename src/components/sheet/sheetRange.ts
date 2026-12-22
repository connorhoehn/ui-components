// src/components/sheet/sheetRange.ts
//
// Positions in the grid as it is drawn: row and column numbers in the view.
// Selection is kept by id (see `useSheetSelection`) and turned into these for
// moving, drawing and copying. Row -1 is the header row, so the keyboard
// reaches a column's menu the same way it reaches a cell.

export interface SheetPoint {
  row: number;
  col: number;
}

export interface SheetRect {
  top: number;
  left: number;
  bottom: number;
  right: number;
}

export const HEADER_ROW = -1;

export const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

export function rectOf(a: SheetPoint, b: SheetPoint): SheetRect {
  return {
    top: Math.min(a.row, b.row),
    left: Math.min(a.col, b.col),
    bottom: Math.max(a.row, b.row),
    right: Math.max(a.col, b.col),
  };
}

export const rowsIn = (rect: SheetRect) => rect.bottom - rect.top + 1;
export const colsIn = (rect: SheetRect) => rect.right - rect.left + 1;
export const cellsIn = (rect: SheetRect) => rowsIn(rect) * colsIn(rect);
export const isInRows = (rect: SheetRect, row: number) => row >= rect.top && row <= rect.bottom;

/** The next cell inside a selected range, for Tab and Enter: along the row (or column), then on to the next, then round. */
export function stepInRect(rect: SheetRect, from: SheetPoint, along: 'row' | 'col', by: 1 | -1): SheetPoint {
  const [rows, cols] = [rowsIn(rect), colsIn(rect)];
  const [row, col] = [from.row - rect.top, from.col - rect.left];
  const at = along === 'row' ? row * cols + col : col * rows + row;
  const next = (at + by + rows * cols) % (rows * cols);
  return along === 'row'
    ? { row: rect.top + Math.floor(next / cols), col: rect.left + (next % cols) }
    : { row: rect.top + (next % rows), col: rect.left + Math.floor(next / rows) };
}

/**
 * Where Cmd or Ctrl with an arrow lands: the end of the run of filled cells
 * the move starts in, or the next filled cell after a gap, or the edge.
 */
export function jumpFrom(at: number, by: 1 | -1, count: number, isFilled: (index: number) => boolean): number {
  const edge = by === 1 ? count - 1 : 0;
  if (at === edge) return at;
  let next = at + by;
  const inRun = isFilled(at) && isFilled(next);
  while (next !== edge && isFilled(next + (inRun ? by : 0)) === inRun) next += by;
  return next;
}
