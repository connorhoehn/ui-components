// src/components/sheet/SheetStatusLine.tsx
//
// The line under the grid: add a row or a column, how many rows the view shows,
// what just happened or what is wrong with the active cell, and the selection's
// sum and average.

import { Button } from '../ui/Button';
import { PlusIcon } from '../ui/Icons';
import LiveRegion from '../shared/LiveRegion';
import { T } from '../shared/Text';
import { cn } from '../../lib/cn';
import type { SheetTotals } from './sheetEdits';

export interface SheetStatusLineProps {
  shownRows: number;
  allRows: number;
  /** What just happened: also spoken. */
  notice: string;
  /** What is wrong with the active cell. The cell itself says it to a screen reader. */
  problem: string | null;
  totals: SheetTotals | null;
  onAddRow?: () => void;
  onAddColumn?: () => void;
}

const FIGURE = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });

export function SheetStatusLine({ shownRows, allRows, notice, problem, totals, onAddRow, onAddColumn }: SheetStatusLineProps) {
  const rows = shownRows === allRows
    ? `${allRows.toLocaleString()} ${allRows === 1 ? 'row' : 'rows'}`
    : `${shownRows.toLocaleString()} of ${allRows.toLocaleString()} rows`;
  const message = problem ?? notice;
  return (
    <div className="flex h-8 items-center gap-1 border-t border-border bg-surface-panel px-1">
      {onAddRow && <Button size="sm" variant="ghost" className="shrink-0 px-1.5" onClick={onAddRow} aria-label="Add row"><PlusIcon size={12} /> Row</Button>}
      {onAddColumn && <Button size="sm" variant="ghost" className="shrink-0 px-1.5" onClick={onAddColumn} aria-label="Add column"><PlusIcon size={12} /> Column</Button>}
      <T size="xs" tone="tertiary" className={cn('shrink-0 px-1.5', message && '@max-[30rem]:hidden')} data-testid="sheet-row-count">{rows}</T>
      <T size="xs" tone={problem ? 'danger' : 'secondary'} truncate className="flex-1 px-1.5" data-testid="sheet-notice">{message}</T>
      <LiveRegion message={notice} />
      {totals && (
        <T size="xs" tone="secondary" tabular className="shrink-0 gap-3 px-1.5" data-testid="sheet-totals">
          {totals.numbers > 1 && <span>Sum {FIGURE.format(totals.sum)}</span>}
          {totals.numbers > 1 && <span className="@max-[30rem]:hidden">Average {FIGURE.format(totals.sum / totals.numbers)}</span>}
          <span className="@max-[30rem]:hidden">{totals.cells.toLocaleString()} cells</span>
        </T>
      )}
    </div>
  );
}
