import { TEAM_COLUMNS } from '../__fixtures__/teamSheet';
import { evaluatorOf, sheetState, snapshotOf } from '../__fixtures__/localSheet';
import { kindOf, readDate, readInput, readNumber } from '../columnKinds';
import { fromTsv, toTsv } from '../sheetClipboard';
import { cellSource, choicesFrom, clearBlock, fillDown, newColumnTitle, pasteBlock, readBlock, totalsOf } from '../sheetEdits';
import { filterLabel, withFilter } from '../sheetFilters';
import { cellAt, geometryOf, scrollToShow } from '../sheetGeometry';
import { jumpFrom, stepInRect } from '../sheetRange';
import type { SheetColumn, SheetValue } from '../sheetTypes';

const COLUMNS: SheetColumn[] = [
  { id: 'a', title: 'A', type: 'text' },
  { id: 'b', title: 'B', type: 'number' },
  { id: 'c', title: 'C', type: 'number', readOnly: true },
];
const surfaceOf = (rows: SheetValue[][], columns = COLUMNS) => {
  const snapshot = snapshotOf(sheetState(columns, rows));
  return { snapshot, rowIds: snapshot.rowIds, evaluate: evaluatorOf(snapshot) };
};
const rect = (top: number, left: number, bottom = top, right = left) => ({ top, left, bottom, right });

describe('tab-separated text', () => {
  it('goes there and back, tabs, line breaks and quotes included', () => {
    const block = [['plain', 'two\nlines', 'a\ttab'], ['5" pipe', '"quoted"', '']];
    expect(fromTsv(toTsv(block))).toEqual(block);
  });

  it('reads what Excel writes: CRLF, a closing line break and a cell in quotes', () => {
    expect(fromTsv('a\tb\r\n"one\r\ntwo"\t"say ""hi"""\r\n')).toEqual([['a', 'b'], ['one\ntwo', 'say "hi"']]);
  });

  it('leaves a quote inside a cell and an unclosed one as they are', () => {
    expect(fromTsv('5"\t"open')).toEqual([['5"', '"open']]);
  });
});

describe('typed text', () => {
  it.each([['1,200', 1200], ['$45.50', 45.5], ['12%', 0.12], ['(30)', -30], ['$ (1,030.50)', -1030.5], ['-4', -4], ['three', null], ['', null], ['3,5', null], ['1,2000', null]])('reads %s as a number', (text, value) => {
    expect(readNumber(text)).toBe(value);
  });

  it('reads the dates a person can mean only one way', () => {
    const today = new Date(2026, 5, 1);
    expect(readDate('2026-2-9', today)).toBe('2026-02-09');
    expect(readDate('9 Feb 2026', today)).toBe('2026-02-09');
    expect(readDate('2026-02-30', today)).toBeNull();
    expect(readDate('next month', today)).toBeNull();
  });

  it('keeps a formula in any column, and keeps text a column cannot read, which is then its problem', () => {
    const days: SheetColumn = { id: 'd', title: 'Days', type: 'number' };
    expect(readInput(days, '=[Rate] * 2')).toBe('=[Rate] * 2');
    expect(readInput(days, 'three')).toBe('three');
    expect(kindOf(days).problem('three', days)).toMatch(/three/);
    expect(kindOf(days).problem(3, days)).toBeNull();
  });
});

describe('paste', () => {
  it('repeats one cell over the whole range', () => {
    const { edits } = pasteBlock(surfaceOf([['x', 1], ['y', 2], ['z', 3]]), rect(0, 1, 2), [['7']]);
    expect(edits).toEqual(['row-1', 'row-2', 'row-3'].map((rowId) => ({ rowId, colId: 'b', value: 7 })));
  });

  it('passes over a read-only column, asks for the rows it is short of and says what it left out', () => {
    const paste = pasteBlock(surfaceOf([['x', 1], ['y', 2]]), rect(1, 0), [['p', '1', '2', 'extra'], ['q', '3', '4', 'extra']]);
    expect(paste.edits).toEqual([{ rowId: 'row-2', colId: 'a', value: 'p' }, { rowId: 'row-2', colId: 'b', value: 1 }]);
    expect(paste.extraRows).toEqual([[{ colId: 'a', value: 'q' }, { colId: 'b', value: 3 }]]);
    expect(paste.droppedColumns).toBe(1);
    expect(paste.covers).toEqual(rect(1, 0, 1, 2));
  });
});

describe('copy, clear and fill', () => {
  it('copies results for other programs and formulas for this one', () => {
    expect(readBlock(surfaceOf([['x', 4, '=[B] * 5']]), rect(0, 0, 0, 2))).toEqual({ results: [['x', '4', '20']], sources: [['x', '4', '=[B] * 5']] });
  });

  it('keeps text that looks like a formula from becoming one', () => {
    const surface = surfaceOf([['x', 1]]);
    const literal = { ...surface, snapshot: { ...surface.snapshot, cell: () => ({ v: '=not a formula' }) } };
    expect(cellSource(literal, 'row-1', 'a')).toBe("'=not a formula");
  });

  it('clears only filled cells that may be changed', () => {
    expect(clearBlock(surfaceOf([['x', null, 9]]), rect(0, 0, 0, 2))).toEqual([{ rowId: 'row-1', colId: 'a', value: null }]);
  });

  it('carries on even steps and repeats everything else', () => {
    const surface = surfaceOf([['x', 0.1], ['y', 0.2], [null, null], [null, null], [null, null]]);
    expect(fillDown(surface, rect(0, 0, 1, 1), 4).map(({ value }) => value)).toEqual(['x', 'y', 'x', 0.3, 0.4, 0.5]);
    expect(fillDown(surface, rect(0, 1), 2).map(({ value }) => value)).toEqual([0.1, 0.1]);
  });

  it('adds up the numbers of a range, formulas included', () => {
    expect(totalsOf(surfaceOf([['x', 4, '=[B] * 5'], ['y', 'n/a', 1]]), rect(0, 0, 1, 2))).toEqual({ cells: 6, numbers: 3, sum: 25 });
  });
});

describe('columns', () => {
  it('offers a text column its own values as choices', () => {
    const snapshot = snapshotOf(sheetState([{ id: 'a', title: 'A', type: 'text' }], [['Low'], ['High'], ['Low'], [null]]));
    expect(choicesFrom(snapshot, snapshot.columns[0])).toEqual(['Low', 'High']);
  });

  it('names a new column with a number nothing else has', () => {
    expect(newColumnTitle([{ id: '1', title: 'Column 2', type: 'text' }])).not.toBe('Column 2');
  });
});

describe('filters', () => {
  const rate = TEAM_COLUMNS.find(({ id }) => id === 'rate')!;

  it('holds one filter for a column, or the two ends of a range', () => {
    const low = { colId: 'rate', op: 'gt', value: 100 } as const;
    const high = { colId: 'rate', op: 'lt', value: 900 } as const;
    expect(withFilter([low], high)).toEqual([low, high]);
    expect(withFilter([low, high], { colId: 'rate', op: 'empty' })).toEqual([{ colId: 'rate', op: 'empty' }]);
    expect(withFilter([low], { ...low, value: 200 })).toEqual([{ ...low, value: 200 }]);
  });

  it('says a filter in words', () => {
    expect(filterLabel(rate, { colId: 'rate', op: 'gt', value: 100 })).toBe('Day rate is more than 100');
  });
});

describe('ranges and places', () => {
  it('goes round a range, along rows or down columns', () => {
    const block = rect(0, 0, 1, 1);
    expect(stepInRect(block, { row: 0, col: 1 }, 'row', 1)).toEqual({ row: 1, col: 0 });
    expect(stepInRect(block, { row: 1, col: 1 }, 'row', 1)).toEqual({ row: 0, col: 0 });
    expect(stepInRect(block, { row: 0, col: 0 }, 'col', -1)).toEqual({ row: 1, col: 1 });
  });

  it('jumps to the end of a run, then over the gap', () => {
    const filled = [true, true, true, false, false, true];
    const jump = (at: number) => jumpFrom(at, 1, filled.length, (index) => filled[index]);
    expect([jump(0), jump(2), jump(5)]).toEqual([2, 5, 5]);
  });

  it('finds the cell under a point through the frozen column, and scrolls no further than it must', () => {
    const geometry = geometryOf(TEAM_COLUMNS, { ownWidths: {}, touch: false, gridWidth: 800 });
    const scroll = { top: 320, left: 200, width: 800, height: 400 };
    const inFrozen = cellAt(geometry, scroll, geometry.gutter + 10, geometry.rowHeight + 5, 100);
    expect(inFrozen).toEqual({ row: 10, col: 0 });
    expect(cellAt(geometry, scroll, geometry.gutter + geometry.widths[0] + 10, geometry.rowHeight + 5, 100).col).toBeGreaterThan(1);
    expect(scrollToShow(geometry, scroll, { row: 12, col: 0 })).toEqual({ top: 320, left: 200 });
    expect(scrollToShow(geometry, scroll, { row: 2, col: 0 }).top).toBe(64);
  });

  it('keeps the columns it is asked to keep, and only the first where they would take too much of the grid (2.576.0)', () => {
    const wide = geometryOf(TEAM_COLUMNS, { ownWidths: {}, touch: false, gridWidth: 1400, frozenColumns: 2 });
    expect(wide.frozenCount).toBe(2);
    expect(wide.frozen).toBe(wide.edges[2]);
    expect(cellAt(wide, { top: 0, left: 300, width: 1400, height: 400 }, wide.edges[1] + 5, wide.rowHeight + 5, 100).col).toBe(1);
    expect(scrollToShow(wide, { top: 0, left: 300, width: 1400, height: 400 }, { row: 0, col: 1 }).left).toBe(300);
    expect(geometryOf(TEAM_COLUMNS, { ownWidths: {}, touch: true, gridWidth: 360, frozenColumns: 2 }).frozenCount).toBe(1);
  });
});
