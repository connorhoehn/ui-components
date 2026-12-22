// src/components/sheet/useSheetCommands.ts
//
// What a person can do to a sheet, apart from how they ask for it: the
// keyboard, the pointer and the menus all call these. Every change leaves as
// `onOps`; nothing here keeps a copy of the data.

import { useRef, useState } from 'react';
import { useEventCallback } from '../../hooks/useEventCallback';
import { kindOf, readInput } from './columnKinds';
import { fromTsv, toTsv } from './sheetClipboard';
import { cellSource, choicesFrom, clearBlock, fillDown, newColumnTitle, pasteBlock, readBlock, type SheetCellEdit, type SheetSurface } from './sheetEdits';
import { cellsIn, clamp, rowsIn, stepInRect, type SheetPoint, type SheetRect } from './sheetRange';
import type { SheetApplyResult, SheetColumn, SheetColumnType, SheetOp } from './sheetTypes';
import type { SheetEdit, SheetEditing } from './useSheetEditing';
import type { SheetSelection } from './useSheetSelection';

export interface SheetCommandHost {
  surface: SheetSurface;
  readOnly: boolean;
  selection: SheetSelection;
  editing: SheetEditing;
  onOps: (ops: SheetOp[]) => SheetApplyResult | void;
  /** Tells the person what happened, on screen and to a screen reader. */
  say: (message: string) => void;
  /** Puts the keyboard back on the grid. */
  focusGrid: () => void;
  /** Opens a new column's title for typing. */
  renameColumn: (colId: string) => void;
}

export interface SheetCommands {
  focusGrid(): void;
  goTo(point: SheetPoint): void;
  startEdit(point: SheetPoint, how?: Partial<Pick<SheetEdit, 'text' | 'origin' | 'replace'>>): void;
  /** Saves the draft and, when asked, moves on: `col` down the column (Enter), `row` along the row (Tab). */
  commitEdit(advance?: { along: 'row' | 'col'; by: 1 | -1 }): void;
  cancelEdit(): void;
  advance(along: 'row' | 'col', by: 1 | -1): void;
  toggle(point: SheetPoint): void;
  clear(): void;
  copy(clipboard: DataTransfer): void;
  cut(clipboard: DataTransfer): void;
  paste(text: string): void;
  fillTo(row: number): void;
  /** Repeats the range's first row down through it, the keyboard's way to fill. */
  fillRange(): void;
  insertRows(side: 'above' | 'below'): void;
  addRow(): void;
  deleteRows(): void;
  insertColumn(beside?: { colId: string; side: 'left' | 'right' }): void;
  updateColumn(colId: string, patch: Partial<Omit<SheetColumn, 'id' | 'type'>>): void;
  changeColumnType(column: SheetColumn, type: SheetColumnType): void;
  deleteColumn(column: SheetColumn): void;
}

const counted = (count: number, noun: string) => `${count.toLocaleString()} ${noun}${count === 1 ? '' : 's'}`;

export function useSheetCommands(host: SheetCommandHost): SheetCommands {
  const { surface, readOnly, selection, editing, say, focusGrid, renameColumn } = host;
  const { snapshot, rowIds } = surface;
  const { columns } = snapshot;
  const { active, rect } = selection;
  // Where a run of Tabs began: Enter at its end goes to the next row under it.
  const tabStart = useRef<number | null>(null);
  // What was last copied from here, so pasting it back keeps its formulas.
  const copied = useRef<{ text: string; sources: string[][] } | null>(null);

  /** Sends the ops and gives back the ids of what they inserted. What the sheet refused is said. */
  const run = (ops: SheetOp[]): string[] => {
    const result = ops.length > 0 ? host.onOps(ops) : undefined;
    if (result && result.refused.length > 0) say(result.refused.map(({ message }) => message).join(' '));
    return result?.inserted ?? [];
  };

  const set = (cells: SheetCellEdit[]) => { if (cells.length > 0) run([{ op: 'set', cells }]); };

  /** Why this cell cannot be changed, said aloud; true when it can. */
  const mayChange = (point: SheetPoint): boolean => {
    if (readOnly) say('This sheet is read only');
    else if (columns[point.col]?.readOnly) say(`${columns[point.col].title} is read only`);
    else return point.row >= 0 && point.row < rowIds.length;
    return false;
  };

  const goTo = useEventCallback((point: SheetPoint) => {
    tabStart.current = null;
    say('');
    selection.select(point);
  });

  const startEdit = useEventCallback<[SheetPoint, Partial<Pick<SheetEdit, 'text' | 'origin' | 'replace'>>?], void>((point, how = {}) => {
    if (!mayChange(point)) return;
    const [rowId, colId] = [rowIds[point.row], columns[point.col].id];
    editing.start({ rowId, colId, text: cellSource(surface, rowId, colId), origin: 'cell', replace: false, ...how });
  });

  const takeFocus = useEventCallback(focusGrid);

  const advance = useEventCallback((along: 'row' | 'col', by: 1 | -1) => {
    if (!active) return;
    if (rect && cellsIn(rect) > 1) return selection.moveWithin(stepInRect(rect, active, along, by));
    if (along === 'col') {
      return goTo({ row: clamp(active.row + by, 0, rowIds.length - 1), col: by === 1 ? tabStart.current ?? active.col : active.col });
    }
    const start = tabStart.current ?? active.col;
    const at = clamp(active.row * columns.length + active.col + by, 0, rowIds.length * columns.length - 1);
    goTo({ row: Math.floor(at / columns.length), col: at % columns.length });
    tabStart.current = start;
  });

  const commitEdit = useEventCallback((next?: { along: 'row' | 'col'; by: 1 | -1 }) => {
    const edit = editing.end();
    if (!edit) return;
    const column = columns.find((candidate) => candidate.id === edit.colId);
    if (column && edit.text !== cellSource(surface, edit.rowId, edit.colId)) {
      set([{ rowId: edit.rowId, colId: edit.colId, value: readInput(column, edit.text) }]);
    }
    if (!next) return;
    advance(next.along, next.by);
    focusGrid();
  });

  const cancelEdit = useEventCallback(() => {
    editing.end();
    focusGrid();
  });

  const toggle = useEventCallback((point: SheetPoint) => {
    if (!mayChange(point)) return;
    const [rowId, colId] = [rowIds[point.row], columns[point.col].id];
    set([{ rowId, colId, value: snapshot.cell(rowId, colId)?.v !== true }]);
  });

  /** The selected cells, when there are any that may be changed. */
  const changeable = (): SheetRect | null => {
    if (!rect || rowIds.length === 0) return null;
    if (readOnly || columns.slice(rect.left, rect.right + 1).every((column) => column.readOnly)) {
      mayChange({ row: rect.top, col: rect.left });
      return null;
    }
    return rect;
  };

  const clear = useEventCallback(() => {
    const range = changeable();
    if (range) set(clearBlock(surface, range));
  });

  const copy = useEventCallback((clipboard: DataTransfer) => {
    if (!rect) return;
    const { results, sources } = readBlock(surface, rect);
    const text = toTsv(results);
    clipboard.setData('text/plain', text);
    copied.current = { text, sources };
    say(`Copied ${counted(cellsIn(rect), 'cell')}`);
  });

  const cut = useEventCallback((clipboard: DataTransfer) => {
    copy(clipboard);
    const range = changeable();
    if (!range) return;
    set(clearBlock(surface, range));
    say(`Cut ${counted(cellsIn(range), 'cell')}`);
  });

  const paste = useEventCallback((text: string) => {
    const range = changeable();
    if (!range || text === '') return;
    // Windows hands text back with its own line breaks.
    const own = copied.current?.text === text.replace(/\r\n/g, '\n') ? copied.current.sources : null;
    const pasted = pasteBlock(surface, range, own ?? fromTsv(text));
    const { edits, extraRows, covers, droppedColumns } = pasted;
    set(edits);
    const added = extraRows.length > 0 ? run([{ op: 'insert-rows', count: extraRows.length }]) : [];
    const more = added.flatMap((rowId, at) => (extraRows[at] ?? []).map((cell) => ({ rowId, ...cell })));
    set(more);
    selection.selectRange({ row: covers.top, col: covers.left }, { row: covers.bottom, col: covers.right });
    const droppedRows = extraRows.length - added.length;
    say([
      `Pasted ${counted(edits.length + more.length, 'cell')}`,
      added.length > 0 && `${counted(added.length, 'row')} added`,
      droppedRows > 0 && `${counted(droppedRows, 'row')} did not fit`,
      droppedColumns > 0 && `${counted(droppedColumns, 'column')} did not fit`,
    ].filter(Boolean).join(', '));
  });

  const fill = (range: SheetRect, toRow: number) => {
    set(fillDown(surface, range, toRow));
    selection.selectRange({ row: range.top, col: range.left }, { row: toRow, col: range.right });
    say(`Filled ${counted(toRow - range.bottom, 'row')}`);
  };

  const fillTo = useEventCallback((row: number) => {
    const range = changeable();
    if (range && row > range.bottom) fill(range, Math.min(row, rowIds.length - 1));
  });

  const fillRange = useEventCallback(() => {
    const range = changeable();
    if (range && rowsIn(range) > 1) fill({ ...range, bottom: range.top }, range.bottom);
  });

  const insertAt = (count: number, before?: string) => {
    const [first] = run([before === undefined ? { op: 'insert-rows', count } : { op: 'insert-rows', count, before }]);
    const column = columns[active?.col ?? 0];
    if (first === undefined || !column) return;
    selection.selectInserted({ rowId: first, colId: column.id });
    say(`Added ${counted(count, 'row')}`);
  };

  const insertRows = useEventCallback((side: 'above' | 'below') => {
    if (!rect) return;
    // Beside the row in the sheet's own order, which a sorted view does not show.
    const order = snapshot.rowIds;
    insertAt(rowsIn(rect), side === 'above' ? rowIds[rect.top] : order[order.indexOf(rowIds[rect.bottom]) + 1]);
  });

  const addRow = useEventCallback(() => insertAt(1));

  const deleteRows = useEventCallback(() => {
    if (!rect) return;
    const gone = rowIds.slice(rect.top, rect.bottom + 1);
    run([{ op: 'delete-rows', rowIds: gone }]);
    goTo({ row: rect.top, col: active?.col ?? 0 });
    say(`Deleted ${counted(gone.length, 'row')}`);
  });

  const insertColumn = useEventCallback((beside?: { colId: string; side: 'left' | 'right' }) => {
    const at = beside ? columns.findIndex((column) => column.id === beside.colId) + (beside.side === 'right' ? 1 : 0) : columns.length;
    const before = columns[at]?.id;
    const column = { title: newColumnTitle(columns), type: 'text' as const };
    const [added] = run([before === undefined ? { op: 'insert-column', column } : { op: 'insert-column', before, column }]);
    if (added !== undefined) renameColumn(added);
  });

  const updateColumn = useEventCallback((colId: string, patch: Partial<Omit<SheetColumn, 'id' | 'type'>>) => {
    run([{ op: 'update-column', colId, patch }]);
  });

  const changeColumnType = useEventCallback((column: SheetColumn, type: SheetColumnType) => {
    run([{ op: 'update-column', colId: column.id, patch: type === 'choice' ? { type, choices: choicesFrom(snapshot, column) } : { type } }]);
    say(`${column.title} is now ${kindOf({ ...column, type }).label.toLowerCase()}`);
  });

  const deleteColumn = useEventCallback((column: SheetColumn) => {
    run([{ op: 'delete-column', colId: column.id }]);
    say(`Deleted ${column.title}`);
  });

  // Every one of these keeps its identity, so the bag does too and a row that
  // takes it is not redrawn for it.
  const [commands] = useState<SheetCommands>(() => ({
    focusGrid: takeFocus, goTo, startEdit, commitEdit, cancelEdit, advance, toggle, clear, copy, cut, paste, fillTo, fillRange,
    insertRows, addRow, deleteRows, insertColumn, updateColumn, changeColumnType, deleteColumn,
  }));
  return commands;
}
