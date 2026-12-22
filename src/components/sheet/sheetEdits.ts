// src/components/sheet/sheetEdits.ts
//
// The edits that touch a block of cells at once (copy, paste, clear, fill), as
// plain functions from the sheet and a range to the cells to set. A read-only
// column is never written: a paste or a fill across one passes over it.

import { kindOf, readInput, valueToText } from './columnKinds';
import { colsIn, rowsIn, type SheetRect } from './sheetRange';
import {
  isSheetError,
  type SheetColumn,
  type SheetError,
  type SheetEvaluate,
  type SheetSnapshot,
  type SheetValue,
} from './sheetTypes';

export type SheetCellEdit = { rowId: string; colId: string; value: SheetValue };

/** The sheet as it is drawn: its data and the rows of the view, in order. */
export interface SheetSurface {
  snapshot: SheetSnapshot;
  rowIds: readonly string[];
  evaluate?: SheetEvaluate;
}

/** What the person typed into the cell: its formula, or its value as text. */
export function cellSource({ snapshot }: Pick<SheetSurface, 'snapshot'>, rowId: string, colId: string): string {
  const cell = snapshot.cell(rowId, colId);
  if (cell?.f !== undefined) return cell.f;
  const text = valueToText(cell?.v ?? null);
  // Text that begins like a formula keeps the apostrophe that says it is not one.
  return text.startsWith('=') ? `'${text}` : text;
}

/** What the cell comes to: a formula's result (or why it has none), else the value. */
export function cellResult({ snapshot, evaluate }: Pick<SheetSurface, 'snapshot' | 'evaluate'>, rowId: string, colId: string): SheetValue | SheetError {
  const cell = snapshot.cell(rowId, colId);
  if (cell?.f !== undefined && evaluate) return evaluate(rowId, colId);
  return cell?.v ?? null;
}

/** What is wrong with a cell, or null: its formula failed, or its value does not belong in the column. */
export function cellProblem(result: SheetValue | SheetError, column: SheetColumn): string | null {
  return isSheetError(result) ? result.message : kindOf(column).problem(result, column);
}

/** What stands in a cell whose formula failed: "#DIVIDE". */
export const errorMark = (error: SheetError) => `#${error.error.toUpperCase()}`;

/** The block as text, twice: the results another program should get, and the sources a paste back into a sheet should. */
export function readBlock(surface: SheetSurface, rect: SheetRect): { results: string[][]; sources: string[][] } {
  const results: string[][] = [];
  const sources: string[][] = [];
  const columns = surface.snapshot.columns.slice(rect.left, rect.right + 1);
  for (let row = rect.top; row <= rect.bottom; row++) {
    const rowId = surface.rowIds[row];
    results.push(columns.map((column) => {
      const result = cellResult(surface, rowId, column.id);
      return isSheetError(result) ? errorMark(result) : valueToText(result);
    }));
    sources.push(columns.map((column) => cellSource(surface, rowId, column.id)));
  }
  return { results, sources };
}

export interface SheetPaste {
  edits: SheetCellEdit[];
  /** Pasted rows past the view's last one, for rows the grid adds. */
  extraRows: { colId: string; value: SheetValue }[][];
  /** The range the paste covers, cut at the view's last row and column. */
  covers: SheetRect;
  /** Pasted columns past the sheet's last one. They are left out. */
  droppedColumns: number;
}

/**
 * A block laid over a range from its top left cell. When the range is a whole
 * number of blocks (one copied cell onto ten), the block repeats to fill it.
 */
export function pasteBlock({ snapshot, rowIds }: SheetSurface, rect: SheetRect, block: readonly (readonly string[])[]): SheetPaste {
  const blockCols = Math.max(...block.map((cells) => cells.length));
  const repeats = rowsIn(rect) % block.length === 0 && colsIn(rect) % blockCols === 0;
  const rows = repeats ? rowsIn(rect) : block.length;
  const cols = repeats ? colsIn(rect) : blockCols;
  const columns = snapshot.columns.slice(rect.left, rect.left + cols);
  const edits: SheetCellEdit[] = [];
  const extraRows: SheetPaste['extraRows'] = [];
  for (let down = 0; down < rows; down++) {
    const cells = columns.flatMap((column, across) => {
      const text = block[down % block.length][across % blockCols];
      return column.readOnly || text === undefined ? [] : [{ colId: column.id, value: readInput(column, text) }];
    });
    const rowId = rowIds[rect.top + down];
    if (rowId === undefined) extraRows.push(cells);
    else edits.push(...cells.map((cell) => ({ rowId, ...cell })));
  }
  return {
    edits,
    extraRows,
    covers: {
      top: rect.top,
      left: rect.left,
      bottom: Math.min(rect.top + rows, rowIds.length) - 1,
      right: rect.left + columns.length - 1,
    },
    droppedColumns: cols - columns.length,
  };
}

/** Empties the filled cells of a range. */
export function clearBlock({ snapshot, rowIds }: SheetSurface, rect: SheetRect): SheetCellEdit[] {
  const columns = snapshot.columns.slice(rect.left, rect.right + 1).filter((column) => !column.readOnly);
  return rowIds.slice(rect.top, rect.bottom + 1).flatMap((rowId) => columns
    .filter((column) => cellSource({ snapshot }, rowId, column.id) !== '')
    .map((column) => ({ rowId, colId: column.id, value: null })));
}

/**
 * The cells under a range filled from it, down to `toRow`. Two or more numbers
 * in even steps carry on (1, 2 gives 3, 4); anything else repeats, formulas as
 * they are written, since a formula names columns and not positions.
 */
export function fillDown(surface: SheetSurface, rect: SheetRect, toRow: number): SheetCellEdit[] {
  const { snapshot, rowIds } = surface;
  return snapshot.columns.slice(rect.left, rect.right + 1).filter((column) => !column.readOnly).flatMap((column) => {
    const source = rowIds.slice(rect.top, rect.bottom + 1).map((rowId) => snapshot.cell(rowId, column.id));
    const step = evenStep(source.map((cell) => (cell?.f === undefined ? cell?.v ?? null : null)));
    return rowIds.slice(rect.bottom + 1, toRow + 1).map((rowId, down) => {
      const from = source[down % source.length];
      const value = step === null
        ? from?.f ?? from?.v ?? null
        : tidy((source[source.length - 1]?.v as number) + step * (down + 1));
      return { rowId, colId: column.id, value };
    });
  });
}

function evenStep(values: readonly SheetValue[]): number | null {
  if (values.length < 2 || !values.every((value): value is number => typeof value === 'number')) return null;
  const step = tidy(values[1] - values[0]);
  return values.every((value, at) => at === 0 || tidy(value - values[at - 1]) === step) ? step : null;
}

/** 0.1 + 0.2 as 0.3. */
const tidy = (value: number) => Number(value.toPrecision(12));

export interface SheetTotals {
  cells: number;
  numbers: number;
  sum: number;
}

// Adding up a range is cheap per cell but the whole of a full sheet is 300,000
// of them; past this many the status line shows the size alone.
const TOTALS_LIMIT = 50_000;

export function totalsOf(surface: SheetSurface, rect: SheetRect): SheetTotals {
  const totals: SheetTotals = { cells: rowsIn(rect) * colsIn(rect), numbers: 0, sum: 0 };
  if (totals.cells > TOTALS_LIMIT) return totals;
  const columns = surface.snapshot.columns.slice(rect.left, rect.right + 1);
  for (const rowId of surface.rowIds.slice(rect.top, rect.bottom + 1)) {
    for (const column of columns) {
      const result = cellResult(surface, rowId, column.id);
      if (typeof result !== 'number') continue;
      totals.numbers += 1;
      totals.sum += result;
    }
  }
  return { ...totals, sum: tidy(totals.sum) };
}

// A column of free text has as many values as rows; past this it is not a list to choose from.
const MOST_CHOICES = 50;

/** The values a column already holds, as the choices to start with when it becomes a choice column. */
export function choicesFrom(snapshot: SheetSnapshot, column: SheetColumn): string[] {
  const found = new Set(column.choices);
  for (const rowId of snapshot.rowIds) {
    if (found.size >= MOST_CHOICES) break;
    const text = valueToText(snapshot.cell(rowId, column.id)?.v ?? null).trim();
    if (text) found.add(text);
  }
  return [...found];
}

/** "Column 4": a title no other column has, since a formula names its columns by title. */
export function newColumnTitle(columns: readonly SheetColumn[]): string {
  const taken = new Set(columns.map((column) => column.title.toLowerCase()));
  let at = columns.length + 1;
  while (taken.has(`column ${at}`)) at++;
  return `Column ${at}`;
}
