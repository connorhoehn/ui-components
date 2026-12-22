// src/components/sheet/sheetGeometry.ts
//
// Where things are, in pixels. Every row has one height, so a row's place is
// arithmetic and 5,000 of them need no measuring.

import { columnWidth } from './columnKinds';
import { clamp, type SheetPoint } from './sheetRange';
import type { SheetColumn } from './sheetTypes';

export const MIN_COLUMN_WIDTH = 48;
export const MAX_COLUMN_WIDTH = 640;

/** A row's height, taller where a finger has to land on it. The header is as tall. */
export const rowHeightFor = (touch: boolean) => (touch ? 40 : 32);

/** One step of a keyboard resize. */
export const RESIZE_STEP = 16;

// The frozen first column may take this much of the grid's width. On a phone
// a 260px name column would otherwise leave nothing to scroll.
const FROZEN_SHARE = 0.4;
/** The most columns that stay: each needs a class of its own (`sheetFrozen`). */
export const MAX_FROZEN = 3;

export interface SheetGeometry {
  rowHeight: number;
  headerHeight: number;
  /** The row-number column. */
  gutter: number;
  widths: readonly number[];
  /** Each column's left edge in the content, and after the last one the content's width. */
  edges: readonly number[];
  /** How many columns stay while the rest scrolls: what was asked for, fewer when they would take more than their share. */
  frozenCount: number;
  /** What the gutter and those columns cover. */
  frozen: number;
  /** The CSS `grid-template-columns` every row is drawn with. */
  template: string;
}

export function geometryOf(
  columns: readonly SheetColumn[],
  { ownWidths, touch, gridWidth, frozenColumns = 1 }: { ownWidths: Readonly<Record<string, number>>; touch: boolean; gridWidth: number; frozenColumns?: number },
): SheetGeometry {
  const gutter = touch ? 48 : 52;
  const widths = columns.map((column, at) => {
    const width = ownWidths[column.id] ?? columnWidth(column);
    return at === 0 && gridWidth > 0 ? Math.min(width, Math.max(96, Math.round(gridWidth * FROZEN_SHARE))) : width;
  });
  const edges = [gutter];
  for (const width of widths) edges.push(edges[edges.length - 1] + width);
  let frozenCount = clamp(frozenColumns, 1, Math.max(1, Math.min(MAX_FROZEN, widths.length)));
  while (frozenCount > 1 && gridWidth > 0 && edges[frozenCount] > gridWidth * FROZEN_SHARE) frozenCount -= 1;
  return {
    rowHeight: rowHeightFor(touch),
    headerHeight: rowHeightFor(touch),
    gutter,
    widths,
    edges,
    frozenCount,
    frozen: edges[Math.min(frozenCount, widths.length)],
    template: [gutter, ...widths].map((width) => `${width}px`).join(' '),
  };
}

export const boundedWidth = (width: number) => clamp(Math.round(width), MIN_COLUMN_WIDTH, MAX_COLUMN_WIDTH);

/** The part of the content the scroller shows. */
export interface SheetScroll {
  top: number;
  left: number;
  width: number;
  height: number;
}

/** The scroll position that brings a cell clear of the frozen header and column, moving no more than it must. */
export function scrollToShow(geometry: SheetGeometry, scroll: SheetScroll, { row, col }: SheetPoint): { top: number; left: number } {
  let { top, left } = scroll;
  if (row >= 0) {
    const cellTop = row * geometry.rowHeight;
    const shown = scroll.height - geometry.headerHeight;
    if (cellTop < top) top = cellTop;
    else if (cellTop + geometry.rowHeight > top + shown) top = cellTop + geometry.rowHeight - shown;
  }
  if (col >= geometry.frozenCount) {
    if (geometry.edges[col] - geometry.frozen < left) left = geometry.edges[col] - geometry.frozen;
    else if (geometry.edges[col + 1] > left + scroll.width) {
      left = Math.min(geometry.edges[col + 1] - scroll.width, geometry.edges[col] - geometry.frozen);
    }
  }
  return { top, left };
}

/** The cell under a point measured from the scroller's own top left corner, the nearest one when it is outside. */
export function cellAt(geometry: SheetGeometry, scroll: SheetScroll, x: number, y: number, rowCount: number): SheetPoint {
  const row = clamp(Math.floor((y - geometry.headerHeight + scroll.top) / geometry.rowHeight), 0, rowCount - 1);
  const along = x < geometry.frozen ? x : x + scroll.left;
  const right = geometry.edges.findIndex((edge) => along < edge);
  return { row, col: clamp((right < 0 ? geometry.edges.length : right) - 1, 0, geometry.widths.length - 1) };
}
