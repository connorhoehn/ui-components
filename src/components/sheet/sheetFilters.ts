// src/components/sheet/sheetFilters.ts
//
// The view a person has of a sheet: its sort and its filters, and the words
// they are shown with.

import { kindOf, type SheetFilterChoice } from './columnKinds';
import type { SheetColumn, SheetFilter, SheetFilterOp, SheetSort, SheetView } from './sheetTypes';

export const EMPTY_SHEET_VIEW: SheetView = { sort: [], filters: [], query: '' };

// The words for a condition the column's own list does not hold: the column
// changed type since, or the filter was set by something other than this form.
const OP_WORDS: Record<SheetFilterOp, string> = {
  is: 'is',
  'is-not': 'is not',
  contains: 'contains',
  gt: 'is more than',
  lt: 'is less than',
  empty: 'is empty',
  'not-empty': 'is not empty',
  'one-of': 'is',
};

/** The condition of the column's form that made this filter. */
export function filterChoiceOf(column: SheetColumn, filter: SheetFilter): SheetFilterChoice | undefined {
  return kindOf(column).filters.find((choice) => choice.op === filter.op && (choice.value === undefined || choice.value === filter.value));
}

/** "Headcount is more than 5". */
export function filterLabel(column: SheetColumn, filter: SheetFilter): string {
  const choice = filterChoiceOf(column, filter);
  const words = `${column.title} ${choice?.label ?? OP_WORDS[filter.op]}`;
  if (choice?.input === 'none' || filter.value === undefined) return words;
  if (Array.isArray(filter.value)) return `${words} ${filter.value.join(' or ')}`;
  return `${words} ${kindOf(column).format(filter.value)}`;
}

/** "Sorted by Headcount, largest first" from the column type's own words. */
export function sortLabel(column: SheetColumn, sort: SheetSort): string {
  return kindOf(column).sortLabels[sort.dir].replace(/^Sort /, `${column.title}, `);
}

const isBound = (filter: SheetFilter) => filter.op === 'gt' || filter.op === 'lt';

/**
 * The filters after setting one. A column has one condition at a time, with
 * one exception: a "more than" and a "less than" together make a range.
 */
export function withFilter(filters: readonly SheetFilter[], next: SheetFilter): SheetFilter[] {
  const kept = filters.filter((filter) => filter.colId !== next.colId
    || (isBound(filter) && isBound(next) && filter.op !== next.op));
  return [...kept, next];
}

export function withoutColumnFilters(filters: readonly SheetFilter[], colId: string): SheetFilter[] {
  return filters.filter((filter) => filter.colId !== colId);
}

/** Whether the view differs from the sheet's own order and rows, the Find text aside. */
export function isArranged(view: SheetView): boolean {
  return view.sort.length > 0 || view.filters.length > 0;
}
