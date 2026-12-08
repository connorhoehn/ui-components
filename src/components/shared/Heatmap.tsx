// Heatmap — rows of equal cells coloured by a bucketed scale, with a label
// column, column labels and a legend. The usual use is an hour-of-week traffic
// grid (seven day rows by 24 hour columns), but any row-by-column count fits.
//
// It is a real <table>: a screen reader can walk it by row and column, and
// every cell carries its row, column and value as its accessible name and
// hover title. The colour scale is five steps of the primary token, chosen
// by bucket rather than computed, so no style attribute is needed and the
// theme re-tones it.

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import EmptyState from './EmptyState';
import { T } from './Text';

export interface HeatmapRow {
  label: string;
  /** One value per column. Missing values read as zero. */
  values: number[];
}

export interface HeatmapProps {
  rows: HeatmapRow[];
  /** Column names, used for the header and every cell's accessible name. */
  columns: string[];
  /** Top of the scale. Defaults to the largest value in `rows`. */
  max?: number;
  /** Show every nth column name in the header (the rest stay readable by screen readers). Default 1. */
  columnLabelEvery?: number;
  /** How a value is written in titles and the legend. Defaults to `toLocaleString()`. */
  formatValue?: (value: number) => string;
  /** A cell's hover title and accessible name. Defaults to `"<row> <column>: <value>"`. */
  cellLabel?: (row: string, column: string, value: number) => string;
  /** Names the table for screen readers. */
  caption?: string;
  /** Shown when there are no rows or every value is zero. */
  emptyTitle?: string;
  emptyDescription?: ReactNode;
  className?: string;
  'data-testid'?: string;
}

/** Background classes for bucket 0 (no value) through 5 (the top fifth). */
export const HEATMAP_BUCKET_CLASSES = [
  'bg-surface',
  'bg-primary/10',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-primary/95',
] as const;

/** The bucket a value falls in: 0 for nothing, else 1 to 5 by fifths of `max`. */
export function heatmapBucket(value: number, max: number): number {
  if (!(value > 0) || !(max > 0)) return 0;
  return Math.min(5, Math.floor((Math.min(1, value / max)) * 5) + 1);
}

const CELL = 'h-[22px] min-w-[20px] rounded-sm border border-border';

export function Heatmap({
  rows,
  columns,
  max,
  columnLabelEvery = 1,
  formatValue = (v) => v.toLocaleString(),
  cellLabel,
  caption,
  emptyTitle = 'No data yet',
  emptyDescription,
  className,
  'data-testid': testId = 'heatmap',
}: HeatmapProps) {
  const top = max ?? Math.max(0, ...rows.flatMap((r) => r.values));
  if (rows.length === 0 || !(top > 0)) {
    return <EmptyState title={emptyTitle} description={emptyDescription} size="sm" className={className} testId={`${testId}-empty`} />;
  }
  const label = cellLabel ?? ((row: string, column: string, value: number) => `${row} ${column}: ${formatValue(value)}`);
  const every = Math.max(1, Math.floor(columnLabelEvery));

  return (
    <div className={cn('flex flex-col gap-2 overflow-x-auto', className)} data-testid={testId}>
      <table className="w-full table-fixed border-separate border-spacing-0.5">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            <td className="w-10" />
            {columns.map((c, i) => (
              <th key={i} scope="col" className="p-0 text-center font-normal">
                {i % every === 0 ? <T size="xs" tone="tertiary" tabular>{c}</T> : <span className="sr-only">{c}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              <th scope="row" className="p-0 text-left font-normal">
                <T size="xs" weight="semibold" tone="secondary">{row.label}</T>
              </th>
              {columns.map((c, i) => {
                const value = row.values[i] ?? 0;
                const bucket = heatmapBucket(value, top);
                const text = label(row.label, c, value);
                return (
                  <td key={i} className="p-0" title={text} aria-label={text} data-bucket={bucket} data-testid={`${testId}-cell-${r}-${i}`}>
                    <div className={cn(CELL, HEATMAP_BUCKET_CLASSES[bucket])} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center gap-1 pl-10" aria-label={`Scale from 0 to ${formatValue(top)}`} role="img" data-testid={`${testId}-legend`}>
        <T size="xs" tone="tertiary" tabular>0</T>
        {HEATMAP_BUCKET_CLASSES.slice(1).map((cls) => (
          <div key={cls} className={cn(CELL, 'w-5 min-w-0', cls)} />
        ))}
        <T size="xs" tone="tertiary" tabular>{formatValue(top)}</T>
      </div>
    </div>
  );
}

export default Heatmap;
