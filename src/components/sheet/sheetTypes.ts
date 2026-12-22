// src/components/sheet/sheetTypes.ts
//
// The shapes a sheet is made of. They are the same shapes as
// `@connorhoehn/realtime-modules/sheet`, declared here so this entry point does
// not need that package: a host may feed `SheetGrid` from a shared document,
// from its own store or from a CSV file. A type test in
// `src/integrations/realtime-modules` proves the two stay the same.
//
// Rows and columns have stable ids and nothing addresses a cell by position,
// so sorting, inserting and two people editing never move a value under
// someone.

export type SheetColumnType = 'text' | 'number' | 'date' | 'choice' | 'check';

export interface SheetColumn {
  id: string;
  title: string;
  type: SheetColumnType;
  /** Pixels. Omitted: the type's own default width. */
  width?: number;
  /** The allowed values of a `choice` column. */
  choices?: string[];
  readOnly?: boolean;
}

/** What a cell can hold. A `date` is the string `YYYY-MM-DD`. */
export type SheetValue = string | number | boolean | null;

export interface SheetCell {
  v: SheetValue;
  /** The formula as typed, "=SUM(Headcount)". The grid then shows what `evaluate` gives, not `v`. */
  f?: string;
  by?: string;
  at?: number;
}

/** `syntax`: it cannot be read. `name`: a column is missing. `value`: the wrong kind of value. `divide`: by zero. `cycle`: it depends on itself. */
export type SheetErrorCode = 'syntax' | 'name' | 'value' | 'divide' | 'cycle';

/** Why a formula has no value. */
export interface SheetError {
  error: SheetErrorCode;
  /** One plain sentence for the person looking at the cell. */
  message: string;
}

/** One reading of a sheet. A new object whenever anything in it changed: the grid redraws on identity. */
export interface SheetSnapshot {
  columns: SheetColumn[];
  /** Every row, in the sheet's own order (not the view's). */
  rowIds: string[];
  cell(rowId: string, colId: string): SheetCell | undefined;
}

export type SheetFilterOp = 'is' | 'is-not' | 'contains' | 'gt' | 'lt' | 'empty' | 'not-empty' | 'one-of';

export interface SheetFilter {
  colId: string;
  op: SheetFilterOp;
  value?: string | number | string[];
}

export interface SheetSort {
  colId: string;
  dir: 'asc' | 'desc';
}

export interface SheetView {
  sort: SheetSort[];
  filters: SheetFilter[];
  /** The text in the Find field. */
  query: string;
}

export interface SheetCellRef {
  rowId: string;
  colId: string;
}

/**
 * One change to a sheet. A `set` value starting with "=" is a formula, and one
 * starting with an apostrophe is the text after it. A column's type is how its
 * cells are read, so changing it is one op and no cell is rewritten.
 */
export type SheetOp =
  | { op: 'set'; cells: { rowId: string; colId: string; value: SheetValue }[] }
  | { op: 'insert-rows'; before?: string; count: number }
  | { op: 'delete-rows'; rowIds: string[] }
  | { op: 'insert-column'; before?: string; column: Omit<SheetColumn, 'id'> }
  | { op: 'update-column'; colId: string; patch: Partial<SheetColumn> }
  | { op: 'delete-column'; colId: string }
  | { op: 'apply-order'; rowIds: string[] };

/** What came of a list of ops. */
export interface SheetApplyResult {
  /** Ids of the rows and columns the ops made, in order. */
  inserted: string[];
  /** What was not done, and why. Everything else was. */
  refused: { op: number; message: string }[];
}

/** Someone else in the sheet. */
export interface SheetPeer {
  id: string;
  name: string;
  /** Literal colour (data, not a token). */
  color: string;
  rowId?: string;
  colId?: string;
  editing?: boolean;
}

export type SheetEvaluate = (rowId: string, colId: string) => SheetValue | SheetError;

export function isSheetError(value: SheetValue | SheetError): value is SheetError {
  return typeof value === 'object' && value !== null;
}
