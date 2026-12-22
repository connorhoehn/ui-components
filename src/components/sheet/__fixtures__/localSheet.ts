// A sheet kept in memory, for stories and tests: what a host's own store does
// for `SheetGrid`, in as few lines as show it. The real one, with formulas and
// other people, is `@connorhoehn/realtime-modules/sheet`.

import { useEffect, useMemo, useState } from 'react';
import { useEventCallback } from '../../../hooks/useEventCallback';
import { COLUMN_KINDS, valueToText } from '../columnKinds';
import { cellKey } from '../SheetRow';
import { isSheetError, type SheetApplyResult, type SheetCell, type SheetCellRef, type SheetColumn, type SheetEvaluate, type SheetFilter, type SheetOp, type SheetSnapshot, type SheetValue, type SheetView } from '../sheetTypes';

type Cells = ReadonlyMap<string, SheetValue>;
export interface LocalSheetState { columns: SheetColumn[]; rowIds: string[]; cells: Cells }

export function snapshotOf({ columns, rowIds, cells }: LocalSheetState): SheetSnapshot {
  const read = (rowId: string, colId: string): SheetCell | undefined => {
    const raw = cells.get(cellKey(rowId, colId));
    if (raw === undefined || raw === null) return undefined;
    if (typeof raw === 'string' && raw.startsWith('=')) return { v: null, f: raw };
    const column = columns.find((candidate) => candidate.id === colId);
    // A column's type is how its cells are read, so changing it rewrites nothing.
    return { v: column ? COLUMN_KINDS[column.type].parse(valueToText(raw), column) : raw };
  };
  return { columns, rowIds, cell: read };
}

/** `=SUM(Title)`, `=AVERAGE(Title)` and `=[Title] * 2`: enough for the stories. */
export function evaluatorOf(snapshot: SheetSnapshot): SheetEvaluate {
  const byTitle = (title: string) => snapshot.columns.find((column) => column.title.toLowerCase() === title.trim().toLowerCase());
  return (rowId, colId) => {
    const source = snapshot.cell(rowId, colId)?.f ?? '';
    const total = /^=\s*(SUM|AVERAGE)\((.+)\)$/i.exec(source);
    const product = /^=\s*\[(.+)\]\s*\*\s*([\d.]+)$/.exec(source);
    const title = total?.[2] ?? product?.[1];
    if (title === undefined) return { error: 'syntax', message: `This formula cannot be read: ${source}` };
    const column = byTitle(title);
    if (!column) return { error: 'name', message: `There is no column called ${title.trim()}` };
    if (product) {
      const value = snapshot.cell(rowId, column.id)?.v;
      return typeof value === 'number' ? value * Number(product[2]) : { error: 'value', message: `${title} is not a number in this row` };
    }
    const numbers = snapshot.rowIds.map((id) => snapshot.cell(id, column.id)?.v).filter((value): value is number => typeof value === 'number');
    const sum = numbers.reduce((so, value) => so + value, 0);
    return total?.[1].toUpperCase() === 'SUM' ? sum : sum / Math.max(1, numbers.length);
  };
}

function matches(value: SheetValue, filter: SheetFilter): boolean {
  const text = valueToText(value).toLowerCase();
  const wanted = Array.isArray(filter.value) ? '' : valueToText(filter.value ?? null).toLowerCase();
  switch (filter.op) {
    case 'is': return text === wanted;
    case 'is-not': return text !== wanted;
    case 'contains': return text.includes(wanted);
    case 'gt': return value !== null && value > (filter.value as string | number);
    case 'lt': return value !== null && value < (filter.value as string | number);
    case 'empty': return text === '';
    case 'not-empty': return text !== '';
    case 'one-of': return Array.isArray(filter.value) && filter.value.includes(valueToText(value));
  }
}

export function rowsOf(snapshot: SheetSnapshot, evaluate: SheetEvaluate, view: SheetView): string[] {
  const read = (rowId: string, colId: string): SheetValue => {
    const cell = snapshot.cell(rowId, colId);
    const result = cell?.f === undefined ? cell?.v ?? null : evaluate(rowId, colId);
    return isSheetError(result) ? null : result;
  };
  const query = view.query.trim().toLowerCase();
  const rows = snapshot.rowIds.filter((rowId) => view.filters.every((filter) => matches(read(rowId, filter.colId), filter))
    && (query === '' || snapshot.columns.some((column) => COLUMN_KINDS[column.type].format(read(rowId, column.id)).toLowerCase().includes(query))));
  const [sort] = view.sort;
  if (!sort) return rows;
  return rows.sort((a, b) => {
    const [x, y] = [read(a, sort.colId), read(b, sort.colId)];
    if (x === null || y === null) return (x === null ? 1 : 0) - (y === null ? 1 : 0);
    const order = typeof x === 'number' && typeof y === 'number' ? x - y : valueToText(x).localeCompare(valueToText(y));
    return sort.dir === 'asc' ? order : -order;
  });
}

let made = 0;

export function applyOps(state: LocalSheetState, ops: readonly SheetOp[]): { state: LocalSheetState; result: SheetApplyResult; changed: SheetCellRef[] } {
  let { columns, rowIds } = state;
  const cells = new Map(state.cells);
  const inserted: string[] = [];
  const changed: SheetCellRef[] = [];
  const insertAt = <V,>(list: readonly V[], at: number, items: V[]) => (at < 0 ? [...list, ...items] : [...list.slice(0, at), ...items, ...list.slice(at)]);
  for (const op of ops) {
    if (op.op === 'set') {
      for (const { rowId, colId, value } of op.cells) {
        cells.set(cellKey(rowId, colId), value === '' ? null : value);
        changed.push({ rowId, colId });
      }
    } else if (op.op === 'insert-rows') {
      const ids = Array.from({ length: op.count }, () => `row-new-${++made}`);
      rowIds = insertAt(rowIds, rowIds.indexOf(op.before ?? ''), ids);
      inserted.push(...ids);
    } else if (op.op === 'delete-rows') rowIds = rowIds.filter((id) => !op.rowIds.includes(id));
    else if (op.op === 'insert-column') {
      const id = `col-new-${++made}`;
      columns = insertAt(columns, columns.findIndex((column) => column.id === op.before), [{ id, ...op.column }]);
      inserted.push(id);
    } else if (op.op === 'update-column') columns = columns.map((column) => (column.id === op.colId ? { ...column, ...op.patch } : column));
    else if (op.op === 'delete-column') columns = columns.filter((column) => column.id !== op.colId);
    else rowIds = [...op.rowIds, ...rowIds.filter((id) => !op.rowIds.includes(id))];
  }
  return { state: { columns, rowIds, cells }, result: { inserted, refused: [] }, changed };
}

/** Rows of values, one per column, as a sheet's state. Row ids are `row-1` and up. */
export function sheetState(columns: SheetColumn[], rows: readonly (readonly SheetValue[])[]): LocalSheetState {
  const cells = new Map<string, SheetValue>();
  const rowIds = rows.map((values, at) => {
    const rowId = `row-${at + 1}`;
    values.forEach((value, col) => cells.set(cellKey(rowId, columns[col].id), value));
    return rowId;
  });
  return { columns, rowIds, cells };
}

/** The state and handlers a `SheetGrid` takes, for one person at one in-memory sheet with undo. */
export function useLocalSheet(initial: LocalSheetState, initialView: SheetView) {
  const [history, setHistory] = useState({ past: [] as LocalSheetState[], now: initial, future: [] as LocalSheetState[] });
  const [view, setView] = useState(initialView);
  const [latest] = useState({ now: initial });
  const snapshot = useMemo(() => snapshotOf(history.now), [history.now]);
  const evaluate = useMemo(() => evaluatorOf(snapshot), [snapshot]);
  const rowIds = useMemo(() => rowsOf(snapshot, evaluate, view), [snapshot, evaluate, view]);
  const put = (next: typeof history) => { latest.now = next.now; setHistory(next); };
  const onOps = (ops: SheetOp[]) => {
    const before = latest.now;
    const { state, result } = applyOps(before, ops);
    latest.now = state;
    setHistory((was) => ({ past: [...was.past, before], now: state, future: [] }));
    return result;
  };
  return {
    snapshot,
    rowIds,
    evaluate,
    view,
    onViewChange: setView,
    onOps,
    onUndo: () => { const last = history.past[history.past.length - 1]; if (last) put({ past: history.past.slice(0, -1), now: last, future: [history.now, ...history.future] }); },
    onRedo: () => { const [next, ...rest] = history.future; if (next) put({ past: [...history.past, history.now], now: next, future: rest }); },
    onApplyForEveryone: () => { onOps([{ op: 'apply-order', rowIds }]); setView((was) => ({ ...was, sort: [] })); },
  };
}

/** Runs `step` every `ms`, with a count, for the stories' simulated colleague. */
export function useEvery(ms: number, step: (count: number) => void) {
  const latest = useEventCallback(step);
  useEffect(() => {
    let count = 0;
    const timer = window.setInterval(() => latest(count++), ms);
    return () => window.clearInterval(timer);
  }, [ms, latest]);
}
