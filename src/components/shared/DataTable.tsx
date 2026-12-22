// src/components/shared/DataTable.tsx
//
// Generic admin-grade data table: sort, filter, pagination, row actions,
// loading + empty states. Builds on the lower-level Table primitives in
// src/components/ui/Table.tsx.
//
// Designed to replace hand-rolled `<table>` patterns across admin shells
// (RunsTable, ActiveRunsTable, EntityTable, identity list pages, etc).

import { isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { CollectionToolbar } from './CollectionToolbar';
import { IconButton } from '../ui/IconButton';
import { ChevronIcon } from '../ui/Icons';
import { Tooltip } from './Tooltip';
import { Button } from '../ui/Button';
import { Stack } from '../ui/Stack';
import InlinePopover from './InlinePopover';
import { KeyValue } from './KeyValue';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableTh,
  TableTd,
  type TableSize,
} from '../ui/Table';
import { STRIPE_FILL_CLASS } from '../ui/tableStripe';

export interface DataTableColumn<T> {
  /** Stable id for the column. When `accessor` is omitted, used as the data key on T. */
  key: string;
  /** Header label. */
  header: ReactNode;
  /** Optional cell renderer. If absent, the value at `key` is rendered as a string. */
  render?: (row: T, rowIndex: number) => ReactNode;
  /**
   * Optional sort comparator. If absent but `sortable=true`, the default
   * comparator compares numbers/bigints/Dates/booleans by VALUE and everything
   * else by `String(...)`. (It used to stringify unconditionally, which sorted a
   * numeric column lexicographically — 1, 10, 100, 2, 9 — and a Date column by
   * weekday name.)
   */
  compare?: (a: T, b: T) => number;
  /** Optional filter accessor. If absent but `filterable=true`, filters by `String(row[key])`. */
  getFilterText?: (row: T) => string;
  sortable?: boolean;
  /** Include this column's text in the global search box. Default: true if a search box is shown. */
  filterable?: boolean;
  width?: string;
  /**
   * The narrowest this column draws in the table form (since 2.538.0), as a CSS
   * length (`'12rem'`, `'160px'`). When the columns' minimums add up to more
   * than the box, the table keeps them and scrolls sideways inside its own
   * scroller instead of squeezing every column until its text wraps, which is
   * also what lets `stickyFirstColumn` pin. Set on the column's header cell
   * (`min-width`, `data-min-width` on it); `data-min-width-columns` on the
   * `<table>`. Ignored in the stacked card form.
   */
  minWidth?: string;
  align?: 'left' | 'right' | 'center';
  /** A number column: right-aligned header and cells, tabular figures. Since 2.434.0. */
  numeric?: boolean;
  /** The label a stacked card (`narrow`) puts before this column's value. Default: `header` when it is a string, else `key`. Since 2.515.3. */
  label?: string;
  /**
   * Leave this column out of the stacked card form (`narrow` under 40rem, or `responsiveColumns`' forced stack),
   * for a value another cell already carries there, such as a row number the title cell shows on a phone
   * (since 2.536.1). The table form is unchanged.
   */
  hideInCards?: boolean;
  /**
   * This row's label in the stacked card form, in place of `label` (since 2.536.2): "Episode 13" for a title cell
   * that carries the number a `hideInCards` column shows in the table.
   */
  cardLabel?: (row: T) => string;
  /**
   * Cut this column's cells to one line with an ellipsis instead of letting a
   * long value widen the table (since 2.515.12). The cell takes the column's
   * share of the width (`width` when given, else what is left), and the full
   * text is the cell's `title`: the raw value when it is a string or number,
   * else `getFilterText(row)`, else the rendered cell's text. `data-truncate`
   * on the cell.
   *
   * Since 2.518.0 (narrow batch) the full text is a `Tooltip` on hover and on
   * focus (a link in the cell is reachable by keyboard, which a native
   * `title` never was), shown only when the text is actually cut; the cell
   * carries it as `data-full-text` instead of `title`.
   */
  truncate?: boolean;
  /**
   * With `truncate` (since 2.518.0): `two-lines` lets the value wrap onto a
   * second line before it is cut (a line clamp), for titles that are the
   * row's name — a decision, an initiative. Default `one-line`.
   *
   * `prose` (since NEXT, without `truncate`): the cell wraps its text in full,
   * whatever the table's `rowHeight`, inside a column no wider than
   * `maxWidth` (default `28rem`), for a column of sentences that would
   * otherwise run off the table. `data-wrap="prose"` on the cell.
   */
  wrap?: 'one-line' | 'two-lines' | 'prose';
  /**
   * With `wrap: 'prose'` (since NEXT): the widest the cell's text runs before
   * it wraps, as a CSS length. Default `28rem`.
   */
  maxWidth?: string;
  /**
   * With `responsiveColumns` on the table (since 2.516.0): `1` (and the
   * default) is always shown; higher numbers hide first as the table's own
   * width narrows (the highest number first, the rightmost first on a tie).
   */
  priority?: number;
  /**
   * The `key` of the `columnGroups` entry this column sits under (since
   * NEXT): adjacent columns with the same group share one cell in a header
   * row above the column headers ("Round 1" over its interviewers). A column
   * with no group gets an empty cell there. Ignored unless some column has a
   * group.
   */
  group?: string;
  className?: string;
}

/**
 * One group in the header row above the column headers (since 2.537.0): one
 * interview round over a column per interviewer. Its cell spans the adjacent
 * shown columns whose `group` is its `key`.
 */
export interface DataTableColumnGroup {
  /** Matches `DataTableColumn.group`. */
  key: string;
  /** The group's header text. Default: the key. */
  header: ReactNode;
  /** Default `center`. */
  align?: 'left' | 'right' | 'center';
  className?: string;
}

/**
 * How tall a body row is (`DataTable rowHeight`). `fixed` (default): the
 * table's density sets it (at `sm`, every row 44px on one line). `content`
 * (works since 2.537.0; before, it only set an attribute): each row is as tall as
 * its content, prose wraps inside its cell (no ellipsis) and the cells align
 * to the top. A `truncate` column still truncates.
 */
export type DataTableRowHeight = 'fixed' | 'content';

/** Header letter case (since 2.515.12). `upper` (default): caps with wide tracking. `sentence`: the header text as written. */
export type DataTableHeaderCase = 'upper' | 'sentence';

export interface DataTableProps<T> {
  /**
   * Document tables may wrap prose; ordinary collection rows retain their
   * fixed rhythm. `content` (fixed in NEXT: it used to set only
   * `data-ui-table-rows`, so a compact table's cells kept their fixed height
   * and one line): rows grow to their content and prose wraps, top-aligned,
   * with no ellipsis. See `DataTableRowHeight`.
   */
  rowHeight?: DataTableRowHeight;
  /**
   * A header row above the column headers that spans groups of columns (since
   * NEXT): pair it with `columns[].group`. Drawn only when some column has a
   * group; hidden with the header in the stacked card form. Each group cell
   * is a `<th scope="colgroup">` with `data-column-group="<key>"`.
   */
  columnGroups?: DataTableColumnGroup[];
  /**
   * Pin the first column to the left edge while a wide table scrolls sideways
   * (since 2.537.0), for tables whose first column names the row (a candidate
   * beside a column per interviewer). Its cells carry `data-sticky-column`
   * and keep the row's stripe, selection and hover fill. Off in the card form.
   * Default false.
   */
  stickyFirstColumn?: boolean;
  data: T[];
  columns: DataTableColumn<T>[];
  /** Stable id for each row. Used as React key. */
  keyField: (row: T) => string;
  onRowClick?: (row: T) => void;
  /** A `data-testid` for each body row (2.552.0), e.g. `(r) => \`call-log-row-${r.id}\``. */
  rowTestId?: (row: T) => string | undefined;
  /** Extra classes for one body row (2.552.0): a tone for a row's state. Wins over the stripe. */
  rowClassName?: (row: T) => string | undefined;
  /** Per-row trailing action cell (buttons, menu, etc.). */
  rowActions?: (row: T) => ReactNode;
  /**
   * The actions column's header text (since 2.516.1). Default "Actions"
   * (unchanged). It is also the column's accessible name when
   * `rowActionsHeaderHidden`.
   */
  rowActionsHeader?: ReactNode;
  /**
   * Draw the actions column with an empty visible header (since 2.516.1): the
   * header text stays as screen-reader-only text, so the column keeps its
   * name. Default false (the visible "Actions" header, unchanged). Marker
   * `data-row-actions-header="visible|hidden"` on the header cell.
   */
  rowActionsHeaderHidden?: boolean;
  /** Show a global search input. Default: false. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Page size. Pagination is shown when data.length > pageSize. */
  pageSize?: number;
  emptyMessage?: ReactNode;
  loading?: boolean;
  loadingRows?: number;
  /**
   * Drop the table's own border/rounding so a composite (e.g. a Card-framed
   * table like identity's EntityTable) can provide the frame instead.
   */
  frameless?: boolean;
  /**
   * Tint alternate rows so the eye can track one row across a wide table.
   *
   * `surface-inset` is the tint, at full strength — about 2% off `surface`,
   * which is a reading aid you feel rather than see. Half that (the first
   * attempt) measured ~1% and was simply invisible: a stripe nobody can
   * perceive is not a subtle stripe, it is a no-op with a prop attached.
   *
   * It stays lighter than `surface-panel`, the hover fill, so hover still
   * reads as the darker row — a stripe that fights the hover state is worse
   * than no stripe, because it makes the row under the pointer ambiguous.
   * Both are tokens, so the relationship holds in dark mode too.
   *
   * Default `true` since 2.504.0 (was `false`): an unstriped wide table is
   * the default nobody should get by accident. Pass `striped={false}` to opt
   * out, e.g. for a two-row summary table.
   */
  striped?: boolean;
  /**
   * Row density, forwarded to `Table`. `sm` (since 2.434.0): every row 44px
   * on one line, a 12px semibold caps header — the app's list step. `xs`
   * (since 2.545.0): the same with 36px rows, the dense step.
   */
  size?: TableSize;
  /**
   * Declares that this table's rows open nothing, and why ("Revisions are
   * read-only snapshots of this submission"). Ignored when `onRowClick` is
   * set. Emitted as `data-collection-rows="static"` +
   * `data-collection-rows-reason` so a rendered-UI audit can require every
   * other collection's rows to be activatable. Since 2.442.0.
   */
  staticRows?: string;
  /**
   * The narrow form (since 2.515.3): under 40rem of the table's own width
   * (a container query, like `ListRailLayout narrow`) each row becomes a
   * stacked card of label/value pairs, the label being the column's `label`
   * (else its string `header`, else `key`). Chosen over a sticky-column
   * scroller because a table's first column rarely identifies a row by
   * itself, and a card reads at 390px without a horizontal gesture. The header
   * row is visually hidden there (sorting is unavailable in the card form);
   * the DOM is the same table, so tests, row clicks and keyboard are unchanged.
   * Default `false`: the table keeps scrolling inside its own box.
   */
  narrow?: boolean;
  /**
   * The table's accessible name (since 2.515.10), on the `<table>` element.
   * A page with two tables (Jobs and Workers) needs each named for a screen
   * reader and for `getByRole('table', { name })`.
   */
  'aria-label'?: string;
  /** The id of the visible heading that names the table (since 2.515.10), on the `<table>`. Wins over `aria-label` for assistive tech, as ARIA says. */
  'aria-labelledby'?: string;
  /**
   * The selected row's key (`keyField(row)`) (since 2.515.10): the row the
   * page's inspector shows. It is tinted with the selection token
   * (`bg-primary-bg`, over the stripe), carries `aria-selected="true"` and
   * `data-selected`; while a selection is in use (this or `isRowSelected`
   * given) every other row carries `aria-selected="false"`. `null`: nothing
   * selected. Display only: the host still owns the selection
   * (`onRowClick`).
   */
  selectedKey?: string | null;
  /**
   * Reveal `selectedKey` after selection or data arrival, and when the table
   * changes width (including its card layout). Chooses the row's page without
   * moving keyboard focus. Default false; selection otherwise only highlights.
   * Manual scrolling and paging remain free until the selection, sort/filter
   * result or layout changes. Applies only to the single-key selection.
   */
  revealSelection?: boolean;
  /** The predicate form of `selectedKey`, for more than one selected row (since 2.515.10). `selectedKey` wins when both are given. */
  isRowSelected?: (row: T) => boolean;
  /**
   * Column header letter case (since 2.515.12). `upper` (default, unchanged):
   * 12px semibold caps with wide tracking. `sentence`: the header as written
   * ("Episode", "Outline / Synopsis"), normal tracking, same size and weight.
   * `data-header-case` on the `<thead>`.
   */
  headerCase?: DataTableHeaderCase;
  /**
   * Column priorities (since 2.516.0): as the table's own box narrows, the
   * columns with a `priority` above 1 hide, the highest number first, until
   * the rest fit without a horizontal scroll. Measured with a ResizeObserver
   * on the table's scroller rather than a container query: whether a column
   * fits depends on its content, which a fixed breakpoint cannot know. Each
   * row then gets a "+N columns" button whose popover lists that row's hidden
   * values. Sorting, selection and row clicks are unchanged; the hidden
   * columns' keys are on the root as `data-hidden-columns`. With `narrow`,
   * the stacked card form (under 40rem) shows every column again. Default
   * `false`.
   *
   * Since 2.517.0: the "+N" column has a visible "More" header and a quiet
   * regular-weight control; at most half the columns hide, and a table that
   * would hide more (or still overflows with every hideable column gone)
   * switches to the stacked card form instead (`data-stacked` on the root), so
   * it never overflows its box. The fit starts over from every column shown
   * when the box's width, the shown rows, the columns or the fonts change, so
   * a column hidden for wide content returns when the content narrows.
   */
  responsiveColumns?: boolean;
  /**
   * Column widths the person sets (since 2.568.0): each header carries a
   * drag handle on its right edge; dragging sets that column's width (48px at
   * least), a double click on the handle gives the column back its own width.
   * A string is also the key the widths are kept under in `localStorage`, so
   * the table opens as it was left; `true` keeps them for the visit only.
   * `data-resizable-columns` on the root, `data-column-resize="<key>"` on a
   * handle. Default `false`.
   */
  resizableColumns?: boolean | string;
  /**
   * Where the hidden columns of `responsiveColumns` are reached (since
   * 2.519.0). `row` (default, unchanged): every row carries a "+N columns"
   * button. `header`: ONE control in the "More" header lists the hidden
   * columns for the whole table; choosing one swaps it in for the
   * lowest-priority column still shown (or, with none left to swap, switches
   * to the stacked card form). Rows then carry no "+N" link: each row's
   * hidden values open from a quiet chevron in its "More" cell.
   */
  hiddenColumnsControl?: DataTableHiddenColumnsControl;
  /**
   * Expandable rows (since 2.557.0). A row for which this returns a non-empty
   * array gets a chevron in a leading column; open, its children show as rows
   * of the SAME table under the SAME headers, indented one step in the first
   * column (`aria-level` 2, the parent carries `aria-expanded`). Children are
   * keyed by `keyField` like any row, are one level deep (their own children
   * are not asked for), and follow their parent through sorting, search and
   * paging: sort and search apply to the top-level rows. Striping continues
   * through the children. Absent, the table is unchanged.
   */
  rowChildren?: (row: T) => T[] | undefined;
  /** Controlled: the keys of the open rows. Pair with `onExpandedChange`. */
  expandedKeys?: readonly string[];
  /** Called with the next set of open keys when a chevron is pressed. */
  onExpandedChange?: (keys: string[]) => void;
  /** Uncontrolled: the keys open at first render. */
  defaultExpanded?: readonly string[];
  /**
   * Per-column overrides for a child row, by column key: its own `render`
   * (given the child, its parent and its index under the parent) and a
   * `colSpan` so one child cell can run across the columns after it.
   */
  childColumns?: Record<string, DataTableChildColumn<T>>;
  /**
   * Where a child row's first cell starts (since 2.568.1). `step` (default):
   * one step in from its parent's. `none`: in line with its parent's, for a
   * group row over rows of the same kind, where the open chevron already says
   * what belongs to it and a step in only costs width.
   */
  childIndent?: 'step' | 'none';
  className?: string;
  'data-testid'?: string;
}

/** A column's form in a child row of an expandable `DataTable` (`childColumns`). */
export interface DataTableChildColumn<T> {
  render?: (child: T, parent: T, childIndex: number) => ReactNode;
  /** How many shown columns this cell covers, itself included (default 1). */
  colSpan?: number;
}

// A child row's first cell: one step in from its parent's.
const CHILD_INDENT = 'block min-w-0 pl-6';

// The narrow form's classes are written out whole (Tailwind scans source text).
const NARROW_TABLE = '[--ui-table-layout:table] @max-[40rem]:block @max-[40rem]:[--ui-table-layout:cards]';
const NARROW_HEAD = '@max-[40rem]:sr-only';
const NARROW_BODY = '@max-[40rem]:block';
const NARROW_ROW = '@max-[40rem]:block @max-[40rem]:px-3 @max-[40rem]:py-2';
const NARROW_CELL = '@max-[40rem]:flex @max-[40rem]:h-auto @max-[40rem]:items-baseline @max-[40rem]:justify-between @max-[40rem]:gap-4 @max-[40rem]:whitespace-normal @max-[40rem]:px-0 @max-[40rem]:py-1 @max-[40rem]:text-right @max-[40rem]:before:shrink-0 @max-[40rem]:before:text-left @max-[40rem]:before:text-xs @max-[40rem]:before:font-semibold @max-[40rem]:before:uppercase @max-[40rem]:before:tracking-wide @max-[40rem]:before:text-text-secondary @max-[40rem]:before:content-[attr(data-label)]';

// `headerCase="sentence"`: drops the caps and the wide tracking (tailwind-merge
// replaces Table's `uppercase tracking-wide`).
const SENTENCE_HEADER = 'normal-case tracking-normal';
// A truncating column: `max-w-0` lets an auto-layout table give the cell the
// column's share instead of its content's width; the inner span cuts the
// text. The narrow (stacked card) form undoes the cap.
const TRUNCATE_CELL = 'max-w-0 overflow-hidden whitespace-nowrap @max-[40rem]:max-w-none';
// `rowHeight="content"`: undoes the compact cell's single line (tailwind-merge
// replaces `Table`'s `whitespace-nowrap`), so prose wraps; the row aligns to
// its top line. It keeps `Table`'s `h-[…]`: a cell's height is a floor, so a
// row that wraps grows but a one-line row stays 44px at `sm` (lib-batch2: it
// was `h-auto` with 8px padding, 37–41px rows beside the 44px family). 12px
// block padding at `sm` puts a one-line row's text where a fixed row's sits.
const CONTENT_CELL = 'whitespace-normal break-words align-top [[data-size=sm]_&]:py-3';
// `stickyFirstColumn`: the cell inherits the row's fill (stripe, selection,
// hover) so the columns scrolling under it never show through; an inset
// shadow draws its edge (a collapsed border would not travel with it).
const STICKY_CELL = 'sticky left-0 z-[1] bg-inherit shadow-[inset_-1px_0_0_var(--color-border)]';
const STICKY_HEAD = 'sticky left-0 z-[2] bg-surface-panel shadow-[inset_-1px_0_0_var(--color-border)]';
const STICKY_OFF_NARROW = '@max-[40rem]:static @max-[40rem]:shadow-none';

interface GroupRun { key: string | null; span: number; group?: DataTableColumnGroup; first: boolean }

/** Adjacent shown columns with the same group, in order; `stickyFirst` keeps the first column a run of its own. */
function columnGroupRuns<T>(shown: DataTableColumn<T>[], groups: DataTableColumnGroup[] | undefined, stickyFirst = false): GroupRun[] {
  const byKey = new Map((groups ?? []).map((g) => [g.key, g]));
  const runs: GroupRun[] = [];
  shown.forEach((col, i) => {
    const key = col.group ?? null;
    const last = runs[runs.length - 1];
    if (last && last.key === key && !(stickyFirst && i === 1)) { last.span += 1; return; }
    runs.push({ key, span: 1, first: i === 0, ...(key != null ? { group: byKey.get(key) ?? { key, header: key } } : {}) });
  });
  return runs;
}
// Two lines, then the clamp: the cell wraps (no nowrap) and the inner span clamps.
const CLAMP_CELL = 'max-w-0 overflow-hidden @max-[40rem]:max-w-none';
const CLAMP_TEXT = 'line-clamp-2 whitespace-normal break-words';
// `wrap: 'prose'`: the cell drops the compact row's single line; its fixed
// height stays as the row's floor (a td grows past `height`, lib-batch2); the
// inner block caps the line length (`maxWidth`, default 28rem).
const PROSE_CELL = 'whitespace-normal break-words';
const PROSE_TEXT = 'block max-w-[var(--datatable-prose-max,28rem)] whitespace-normal break-words';

/** The full text a truncating cell shows as its `title`. */
function truncateTitle<T>(col: DataTableColumn<T>, row: T, content: ReactNode): string {
  const raw = (row as Record<string, unknown>)[col.key];
  if (!col.render && raw != null && typeof raw !== 'object') return String(raw);
  if (typeof content === 'string' || typeof content === 'number') return String(content);
  if (col.getFilterText) return col.getFilterText(row);
  return nodeToFilterText(content).replace(/\s+/g, ' ').trim();
}

function columnLabel<T>(col: DataTableColumn<T>): string {
  return col.label ?? (typeof col.header === 'string' ? col.header : col.key);
}

/** A row's name for the hidden-columns popover: its first shown column's text. */
function rowName<T>(col: DataTableColumn<T> | undefined, row: T, rowIndex: number): string {
  if (!col) return '';
  if (col.getFilterText) return col.getFilterText(row);
  const raw = (row as Record<string, unknown>)[col.key];
  if (raw != null && typeof raw !== 'object') return String(raw);
  return col.render ? nodeToFilterText(col.render(row, rowIndex)).replace(/\s+/g, ' ').trim() : '';
}

/** The order columns hide in: highest `priority` first, the rightmost first on a tie. */
function hideOrder<T>(columns: DataTableColumn<T>[]): string[] {
  return columns
    .map((col, index) => ({ key: col.key, p: col.priority ?? 1, index }))
    .filter((c) => c.p > 1)
    .sort((a, b) => b.p - a.p || b.index - a.index)
    .map((c) => c.key);
}

// A hidden column's cells: gone in the table, back in the stacked card form.
const HIDDEN_COLUMN = 'hidden';
const HIDDEN_COLUMN_NARROW = 'hidden @max-[40rem]:flex';
// The "+N columns" cell has nothing to add in the card form, which shows every column.
const MORE_CELL_NARROW = '@max-[40rem]:hidden';

// The stacked form forced by `responsiveColumns` (since 2.517.0): the narrow
// form's classes without the container query, for a table whose columns no
// longer fit even with the hideable ones gone.
const STACK_TABLE = 'block [--ui-table-layout:cards]';
const STACK_HEAD = 'sr-only';
const STACK_BODY = 'block';
const STACK_ROW = 'block px-3 py-2';
const STACK_CELL = 'flex h-auto max-w-none items-baseline justify-between gap-4 whitespace-normal px-0 py-1 text-right before:shrink-0 before:text-left before:text-xs before:font-semibold before:uppercase before:tracking-wide before:text-text-secondary before:content-[attr(data-label)]';

interface ResponsiveColumnsState {
  /** How many of the hide-order columns are hidden (0 while stacked). */
  hidden: number;
  /** The table shows as stacked cards: more than half its columns would hide, or it overflows with every hideable column gone. */
  stacked: boolean;
}

/**
 * Fits the table to its box. Starting from every column shown, it hides one
 * hide-order column per pass while the scroller overflows (its scrollWidth
 * already counts the "+N" column, the cell padding and the table's border),
 * at most half the columns; one more pass switches to the stacked form. The
 * passes run in layout effects, so the reader never sees the intermediate
 * states. It starts over from every column shown whenever the box's width,
 * the rows (data, sort, search, page), the columns, the cells' text or the
 * loaded fonts change,
 * so a column hidden for wide content comes back once the content narrows.
 */
function useResponsiveColumns(
  enabled: boolean,
  candidates: number,
  total: number,
  rootRef: React.RefObject<HTMLDivElement | null>,
  contentKey: unknown,
): ResponsiveColumnsState {
  const maxHide = Math.min(candidates, Math.floor(total / 2));
  const [step, setStep] = useState(0);
  const [tick, setTick] = useState(0);
  const pendingReset = useRef(false);
  const lastKey = useRef<unknown>(contentKey);

  useEffect(() => {
    if (!enabled) return undefined;
    let live = true;
    const remeasure = () => {
      if (!live) return;
      pendingReset.current = true;
      setTick((t) => t + 1);
    };
    // Web fonts landing after the first pass change every cell's width.
    if (typeof document !== 'undefined' && document.fonts?.ready) void document.fonts.ready.then(remeasure, () => undefined);
    if (typeof ResizeObserver === 'undefined') return () => { live = false; };
    const scroller = rootRef.current?.querySelector<HTMLElement>('[data-table-scroller]');
    if (!scroller) return () => { live = false; };
    // Width only: hiding a column changes the rows' height, which must not restart the fit.
    let lastWidth = -1;
    const ro = new ResizeObserver(() => {
      const w = scroller.clientWidth;
      if (!live || w === lastWidth) return;
      lastWidth = w;
      remeasure();
    });
    ro.observe(scroller);
    // A cell's content can change with the same rows: a render that reads the
    // host's other state (an initiative's name arriving after the rows). The
    // data cells' text is the signature, the "+N" cells left out and hidden
    // cells kept in, so the fit's own passes never look like a change.
    let lastText: string | null = null;
    let frame = 0;
    const cellText = () => Array.from(scroller.querySelectorAll('tbody td:not([data-column-more])'), (td) => td.textContent ?? '').join('\u0001');
    const mo = typeof MutationObserver === 'undefined' ? null : new MutationObserver(() => {
      if (frame || typeof requestAnimationFrame === 'undefined') return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!live) return;
        const text = cellText();
        if (lastText !== null && text !== lastText) remeasure();
        lastText = text;
      });
    });
    lastText = cellText();
    mo?.observe(scroller, { subtree: true, childList: true, characterData: true });
    return () => { live = false; ro.disconnect(); mo?.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [enabled, rootRef]);

  useLayoutEffect(() => {
    if (!enabled) return;
    if (lastKey.current !== contentKey) {
      lastKey.current = contentKey;
      pendingReset.current = true;
    }
    if (pendingReset.current) {
      pendingReset.current = false;
      if (step !== 0) {
        setStep(0);
        return;
      }
    }
    const scroller = rootRef.current?.querySelector<HTMLElement>('[data-table-scroller]');
    if (!scroller) return;
    const avail = scroller.clientWidth;
    if (avail <= 0) return;
    if (scroller.scrollWidth > avail + 1 && step <= maxHide) setStep(step + 1);
  });
  // `tick` only re-renders so the layout effect above measures again.
  void tick;
  if (!enabled) return { hidden: 0, stacked: false };
  const stacked = step > maxHide;
  return { hidden: stacked ? 0 : step, stacked };
}

/** Where a responsive table's hidden columns are reached. Since 2.519.0. */
export type DataTableHiddenColumnsControl = 'row' | 'header';

/** The table-wide hidden-columns control in the "More" header (`hiddenColumnsControl="header"`). */
function HiddenColumnsHeaderControl({ columns, onChoose, onStack }: {
  columns: { key: string; label: string }[];
  onChoose: (key: string) => void;
  onStack?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const count = columns.length;
  return (
    <>
      <Button
        ref={ref}
        variant="ghost"
        size="sm"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`${count} hidden ${count === 1 ? 'column' : 'columns'}: choose one to show`}
        onClick={() => setOpen((o) => !o)}
        data-testid="datatable-more-header-control"
        className="gap-1 whitespace-nowrap font-normal normal-case tracking-normal text-text-secondary"
      >
        {`+${count} ${count === 1 ? 'column' : 'columns'}`}
        <ChevronIcon dir="down" />
      </Button>
      <InlinePopover
        trigger={ref}
        open={open}
        onClose={close}
        placement="bottom-end"
        aria-label="Hidden columns"
        kind="datatable-hidden-columns-menu"
        data-testid="datatable-more-header-menu"
        className="max-w-80 p-1"
      >
        <Stack gap="none">
          {columns.map((col) => (
            <Button
              key={col.key}
              variant="ghost"
              size="sm"
              className="justify-start font-normal"
              onClick={() => { setOpen(false); onChoose(col.key); }}
              data-testid={`datatable-more-header-show-${col.key}`}
            >
              {`Show ${col.label}`}
            </Button>
          ))}
          {onStack ? (
            <Button
              variant="ghost"
              size="sm"
              className="justify-start font-normal"
              onClick={() => { setOpen(false); onStack(); }}
              data-testid="datatable-more-header-stack"
            >
              Show every column as cards
            </Button>
          ) : null}
        </Stack>
      </InlinePopover>
    </>
  );
}

interface HiddenColumnsCellProps {
  count: number;
  items: { label: string; value: ReactNode }[];
  rowLabel: string;
  testId: string;
  /** `chevron`: a quiet icon control instead of the "+N columns" link (`hiddenColumnsControl="header"`). */
  variant?: 'link' | 'chevron';
}

/** The "+N columns" button (or the row's chevron) and its popover of this row's hidden values. */
function HiddenColumnsButton({ count, items, rowLabel, testId, variant = 'link' }: HiddenColumnsCellProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      {variant === 'chevron' ? (
        <IconButton
          ref={ref}
          size="sm"
          variant="ghost"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={`${count} more ${count === 1 ? 'value' : 'values'} for ${rowLabel}`}
          icon={<ChevronIcon dir={open ? 'up' : 'down'} />}
          onClick={() => setOpen((o) => !o)}
          data-testid={testId}
        />
      ) : <Button
        ref={ref}
        variant="ghost"
        size="sm"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((o) => !o)}
        data-testid={testId}
        // Quieter than the row's own values: regular weight, secondary ink.
        className="whitespace-nowrap font-normal text-text-secondary"
      >
        {`+${count} ${count === 1 ? 'column' : 'columns'}`}
      </Button>}
      <InlinePopover
        trigger={ref}
        open={open}
        onClose={close}
        placement="bottom-end"
        aria-label={`Hidden columns for ${rowLabel}`}
        kind="datatable-hidden-columns"
        data-testid={`${testId}-popover`}
        className="max-w-80 p-3"
      >
        <KeyValue items={items} layout="row" data-testid={`${testId}-values`} />
      </InlinePopover>
    </>
  );
}

const NESTED_CONTROL = 'a[href], button, input, select, textarea, label, summary, [role="button"], [role="checkbox"], [role="link"], [role="menuitem"], [role="switch"], [contenteditable="true"]';

/** True when a row event started on a control inside the row rather than the row itself. */
function fromNestedControl(target: EventTarget | null, row: Element): boolean {
  if (!(target instanceof Element)) return false;
  const control = target.closest(NESTED_CONTROL);
  return !!control && control !== row && row.contains(control);
}

/**
 * Default cell comparator. Values that carry an intrinsic order (number,
 * bigint, Date, boolean) are compared by VALUE; everything else falls back to
 * `localeCompare` on its string form.
 *
 * Stringifying unconditionally is the classic quietly-wrong sort: `String(10)`
 * collates before `String(9)`, so a "failures" column sorted descending puts 9
 * above 100. `NaN`/invalid Dates are treated as equal to each other and sorted
 * after real values so they can't make the comparator return NaN (which leaves
 * the engine free to emit an arbitrary order).
 */
function defaultCellCompare(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') {
    const aBad = Number.isNaN(a);
    const bBad = Number.isNaN(b);
    if (aBad || bBad) return aBad && bBad ? 0 : aBad ? 1 : -1;
    return a < b ? -1 : a > b ? 1 : 0;
  }
  if (typeof a === 'bigint' && typeof b === 'bigint') {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  if (a instanceof Date && b instanceof Date) {
    const at = a.getTime();
    const bt = b.getTime();
    const aBad = Number.isNaN(at);
    const bBad = Number.isNaN(bt);
    if (aBad || bBad) return aBad && bBad ? 0 : aBad ? 1 : -1;
    return at < bt ? -1 : at > bt ? 1 : 0;
  }
  if (typeof a === 'boolean' && typeof b === 'boolean') {
    return a === b ? 0 : a ? 1 : -1;
  }
  return String(a ?? '').localeCompare(String(b ?? ''));
}

/**
 * Cheap ReactNode → text walker used only for the search fallback below. Not
 * a general renderer: it never invokes components, just concatenates string/
 * number leaves and recurses into `props.children`, which is enough to
 * extract the visible text of the common "wrap a formatted value in a span"
 * render function without pulling in `react-dom/server`.
 */
function nodeToFilterText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeToFilterText).join(' ');
  if (isValidElement(node)) {
    const children = (node.props as { children?: ReactNode } | null)?.children;
    return children === undefined ? '' : nodeToFilterText(children);
  }
  return '';
}

// Column keys we've already warned about — module-scoped so the warning
// fires once per column per page load, not once per keystroke.
const warnedSearchColumns = new Set<string>();

/**
 * Text a row contributes to the global search for one column. Priority:
 * `getFilterText` > a primitive `row[key]` > the rendered cell's text (when
 * `render` is set) > `String(value ?? '')` with a one-time dev warning,
 * because at that point the column has no way to be searched at all and a
 * search box that silently matches nothing looks like a bug in the data, not
 * the table.
 */
function filterTextForColumn<T>(col: DataTableColumn<T>, row: T, rowIndex: number): string {
  if (col.getFilterText) return col.getFilterText(row);
  const raw = (row as Record<string, unknown>)[col.key];
  const isPrimitive =
    raw !== null && raw !== undefined && typeof raw !== 'object' && typeof raw !== 'function';
  if (isPrimitive) return String(raw);
  if (col.render) return nodeToFilterText(col.render(row, rowIndex));
  if (process.env.NODE_ENV !== 'production' && !warnedSearchColumns.has(col.key)) {
    warnedSearchColumns.add(col.key);
    console.warn(
      `[DataTable] Column "${col.key}" is searchable but its value lives ` +
        'in neither a primitive row value nor getFilterText, and it has no ' +
        'render function to fall back on — it will never match a search ' +
        'query. Add getFilterText, add render, or set filterable={false}.',
    );
  }
  return String(raw ?? '');
}

function alignClass(a?: 'left' | 'right' | 'center'): string | undefined {
  // The justify utilities align a flex child (`Text`, `Inline`), which text-align does not move (2.531.0).
  if (a === 'right') return 'text-right [&>*]:justify-end';
  if (a === 'center') return 'text-center [&>*]:justify-center';
  return undefined;
}

export function DataTable<T>({
  rowHeight = 'fixed',
  columnGroups,
  stickyFirstColumn = false,
  data: dataProp,
  columns: columnsProp,
  keyField,
  onRowClick,
  rowTestId,
  rowClassName,
  rowActions,
  rowActionsHeader = 'Actions',
  rowActionsHeaderHidden = false,
  searchable = false,
  searchPlaceholder = 'Search…',
  pageSize,
  emptyMessage = 'No records.',
  loading = false,
  loadingRows = 5,
  frameless = false,
  size,
  striped = true,
  narrow = false,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  selectedKey,
  revealSelection = false,
  isRowSelected,
  headerCase = 'upper',
  responsiveColumns = false,
  resizableColumns = false,
  hiddenColumnsControl = 'row',
  className,
  'data-testid': testId,
  staticRows,
  rowChildren,
  expandedKeys,
  onExpandedChange,
  defaultExpanded,
  childColumns,
  childIndent = 'step',
}: DataTableProps<T>) {
  const expandable = !!rowChildren;
  const [innerExpanded, setInnerExpanded] = useState<readonly string[]>(() => defaultExpanded ?? []);
  const openKeys = expandedKeys ?? innerExpanded;
  const toggleExpanded = (key: string) => {
    const next = openKeys.includes(key) ? openKeys.filter((k) => k !== key) : [...openKeys, key];
    if (expandedKeys === undefined) setInnerExpanded(next);
    onExpandedChange?.(next);
  };
  const sentenceHeaders = headerCase === 'sentence';
  const selection = selectedKey !== undefined || !!isRowSelected;
  const selectedRow = (row: T): boolean =>
    selectedKey !== undefined ? selectedKey !== null && keyField(row) === selectedKey : !!isRowSelected?.(row);
  // A library's props cross a trust boundary: the types are erased at runtime,
  // and a host that hands us `undefined` (an in-flight fetch, a response shape
  // that changed) used to take down the whole page with a TypeError from
  // `data.filter`, not just this table. Normalising here means a missing prop
  // renders the empty state — which is what the caller almost certainly meant
  // — while the surrounding chrome survives.
  const data = Array.isArray(dataProp) ? dataProp : [];
  const columns = Array.isArray(columnsProp) ? columnsProp : [];
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  // `hiddenColumnsControl="header"`: the column the reader chose to show
  // stays out of the hide order, so another secondary column takes its
  // place or the fit switches to cards. `forceStacked`: they chose
  // the card form because nothing shown was left to swap out.
  const [shownByChoice, setShownByChoice] = useState<string | null>(null);
  const [forceStacked, setForceStacked] = useState(false);
  const order = useMemo(() => {
    if (!responsiveColumns) return [];
    const base = hideOrder(columns);
    return shownByChoice ? base.filter((k) => k !== shownByChoice) : base;
  }, [responsiveColumns, columns, shownByChoice]);
  const columnKeys = columns.map((c) => c.key).join('|');

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    if (!searchable || query.trim() === '') return data;
    const q = query.trim().toLowerCase();
    return data.filter((row, rowIndex) =>
      columns.some((col) => {
        if (col.filterable === false) return false;
        return filterTextForColumn(col, row, rowIndex).toLowerCase().includes(q);
      }),
    );
  }, [data, columns, query, searchable]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col || !col.sortable) return filtered;
    const cmp =
      col.compare ??
      ((a: T, b: T) =>
        defaultCellCompare(
          (a as Record<string, unknown>)[col.key],
          (b as Record<string, unknown>)[col.key],
        ));
    const copy = [...filtered];
    copy.sort((a, b) => (sortDir === 'asc' ? cmp(a, b) : -cmp(a, b)));
    return copy;
  }, [filtered, columns, sortKey, sortDir]);

  const totalPages = pageSize && pageSize > 0 ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const selectedIndex = revealSelection && selectedKey != null ? sorted.findIndex((row) => keyField(row) === selectedKey) : -1;
  const selectedPage = selectedIndex < 0 ? -1 : pageSize && pageSize > 0 ? Math.floor(selectedIndex / pageSize) : 0;
  useLayoutEffect(() => {
    if (!loading && selectedPage >= 0) setPage(selectedPage);
  }, [selectedKey, selectedPage, loading]);
  const safePage = Math.min(page, totalPages - 1);
  const paged = useMemo(() => {
    if (!pageSize || pageSize <= 0) return sorted;
    const start = safePage * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, pageSize, safePage]);
  // The rows drawn, in order: each top-level row, then its children while it
  // is open. `stripe` counts every drawn row, so the bands run on through the
  // children; `rowIndex` is what `render` has always been given (the row's
  // place on the page, or a child's place under its parent).
  const visibleRows = useMemo(() => {
    const out: { row: T; rowIndex: number; stripe: number; parent?: T; kids?: T[] }[] = [];
    paged.forEach((row, rowIndex) => {
      const kids = rowChildren?.(row);
      const has = Array.isArray(kids) && kids.length > 0;
      out.push({ row, rowIndex, stripe: out.length, ...(has ? { kids } : {}) });
      if (has && openKeys.includes(keyField(row))) {
        kids.forEach((child, childIndex) => out.push({ row: child, rowIndex: childIndex, stripe: out.length, parent: row }));
      }
    });
    return out;
  }, [paged, rowChildren, openKeys, keyField]);

  // A new identity whenever the shown rows or the columns change: the fit starts over.
  const contentKey = useMemo(() => ({ paged, columnKeys, shownByChoice }), [paged, columnKeys, shownByChoice]);
  const fit = useResponsiveColumns(responsiveColumns, order.length, columns.length, rootRef, contentKey);
  const stacked = fit.stacked || (responsiveColumns && forceStacked);
  const hidden = useMemo(() => new Set(stacked ? [] : order.slice(0, fit.hidden)), [order, fit.hidden, stacked]);
  const headerControl = hiddenColumnsControl === 'header';
  const chooseHidden = (key: string) => {
    // A swap needs a shown column that is allowed to hide.
    if (order.length > fit.hidden) setShownByChoice(key);
    else setForceStacked(true);
  };
  const hiddenCols = columns.filter((c) => hidden.has(c.key));
  const hideClass = narrow ? HIDDEN_COLUMN_NARROW : HIDDEN_COLUMN;
  const moreColumn = hiddenCols.length > 0;
  const labelled = narrow || stacked;
  const contentRows = rowHeight === 'content';
  const sticky = stickyFirstColumn && !stacked;
  const shownColumns = columns.filter((c) => !hidden.has(c.key));
  const firstKey = shownColumns[0]?.key;
  const stickyCell = (key: string, head = false) =>
    sticky && key === firstKey ? cn(head ? STICKY_HEAD : STICKY_CELL, narrow && STICKY_OFF_NARROW) : undefined;
  const stickyMark = (key: string) => (sticky && key === firstKey ? { 'data-sticky-column': '' } : {});
  const grouped = columns.some((c) => c.group != null);
  const minWidthColumns = !stacked && columns.some((c) => c.minWidth != null);
  const widthsKey = typeof resizableColumns === 'string' ? `datatable-widths:${resizableColumns}` : null;
  const [setWidths, setSetWidths] = useState<Record<string, number>>(() => {
    if (!widthsKey || typeof localStorage === 'undefined') return {};
    try {
      const saved = JSON.parse(localStorage.getItem(widthsKey) || '{}') as Record<string, unknown>;
      return Object.fromEntries(Object.entries(saved).filter(([, v]) => typeof v === 'number' && v >= 48)) as Record<string, number>;
    } catch { return {}; }
  });
  const keepWidths = (next: Record<string, number>) => {
    setSetWidths(next);
    if (widthsKey && typeof localStorage !== 'undefined') try { localStorage.setItem(widthsKey, JSON.stringify(next)); } catch { /* storage is optional */ }
  };
  const startResize = (key: string) => (event: React.PointerEvent<HTMLSpanElement>) => {
    const th = event.currentTarget.closest('th');
    if (!th) return;
    event.preventDefault();
    event.stopPropagation();
    const from = event.clientX, width = th.getBoundingClientRect().width;
    let latest = setWidths;
    const move = (e: PointerEvent) => {
      latest = { ...latest, [key]: Math.max(48, Math.round(width + e.clientX - from)) };
      setSetWidths(latest);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      keepWidths(latest);
      // The click that ends a drag lands on the header (the pointer left the handle): it must not sort the column.
      const swallow = (e: MouseEvent) => { e.stopPropagation(); e.preventDefault(); };
      window.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const resetWidth = (key: string) => keepWidths(Object.fromEntries(Object.entries(setWidths).filter(([k]) => k !== key)));
  const headerStyle = (col: DataTableColumn<T>): CSSProperties | undefined => {
    const set = resizableColumns && !stacked ? setWidths[col.key] : undefined;
    if (set != null) return { width: set, minWidth: set, maxWidth: set };
    return col.width || col.minWidth ? { ...(col.width ? { width: col.width } : {}), ...(col.minWidth && !stacked ? { minWidth: col.minWidth } : {}) } : undefined;
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!revealSelection || selectedKey == null || selectedPage < 0 || loading || !root) return;
    let live = true;
    let frame = 0;
    const reveal = () => {
      if (!live) return;
      cancelAnimationFrame(frame);
      // Let responsive columns and container queries settle before measuring
      // the final row. No focus() call: a notification must not steal typing.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (live) root.querySelector<HTMLElement>('tbody > tr[data-selected]')
            ?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
        });
      });
    };
    reveal();
    let width = root.clientWidth;
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      const next = root.clientWidth;
      if (next === width) return;
      width = next;
      reveal();
    });
    observer?.observe(root);
    if (document.fonts?.ready) void document.fonts.ready.then(reveal, () => undefined);
    return () => { live = false; observer?.disconnect(); cancelAnimationFrame(frame); };
    // Responsive fit resets on a data refresh. Its intermediate hidden/stacked
    // states must not pull readers back after they have scrolled elsewhere.
  }, [revealSelection, selectedKey, selectedPage, loading, safePage, narrow, responsiveColumns, forceStacked]);

  return (
    <div
      ref={rootRef}
      className={cn('flex min-w-0 flex-col gap-3', narrow && '@container', className)}
      data-testid={testId}
      data-responsive-columns={responsiveColumns ? '' : undefined}
      data-hidden-columns={responsiveColumns ? hiddenCols.map((c) => c.key).join(' ') : undefined}
      data-stacked={stacked ? '' : undefined}
      data-reveal-selection={revealSelection ? '' : undefined}
      // The collection composite: an audit reads these to require activatable
      // rows unless the table says, with a reason, that its rows open nothing.
      data-collection-table=""
      data-collection-rows={onRowClick ? 'activatable' : staticRows ? 'static' : undefined}
      data-collection-rows-reason={!onRowClick && staticRows ? staticRows : undefined}
    >
      {searchable && <CollectionToolbar label="Table controls" search={{ value: query, onChange: value => { setQuery(value); setPage(0); }, placeholder: searchPlaceholder, 'aria-label': 'Search', 'data-testid': 'datatable-search' }} />}
      {/* `Table` draws its own horizontal scroller (since 2.446.4), so a wide
          table's spill stays inside the table's box. */}
        <Table data-ui-table-rows={rowHeight} data-ui-table-cards={narrow || stacked ? '' : undefined} {...(size ? { size } : {})} data-sticky-first-column={sticky ? '' : undefined} data-min-width-columns={minWidthColumns ? '' : undefined} className={cn(!frameless && 'border border-border rounded-lg', !frameless && !sticky && 'overflow-hidden', narrow && NARROW_TABLE, stacked && STACK_TABLE)}
          {...(ariaLabel ? { 'aria-label': ariaLabel } : {})} {...(ariaLabelledBy ? { 'aria-labelledby': ariaLabelledBy } : {})}>
        <TableHead className={cn(narrow && NARROW_HEAD, stacked && STACK_HEAD)} data-header-case={headerCase}>
          {grouped && (
            <tr data-column-groups="">
              {expandable && <TableTh aria-hidden="true" className={cn('w-px', sentenceHeaders && SENTENCE_HEADER)} />}
              {columnGroupRuns(shownColumns, columnGroups, sticky).map((run, i) => run.group ? (
                <TableTh key={`group-${run.key}-${i}`} colSpan={run.span} scope="colgroup" data-column-group={run.key ?? undefined}
                  className={cn(sentenceHeaders && SENTENCE_HEADER, alignClass(run.group.align ?? 'center'), !run.first && 'border-l border-border', run.first && sticky && cn(STICKY_HEAD, narrow && STICKY_OFF_NARROW), run.group.className)}>
                  {run.group.header}
                </TableTh>
              ) : (
                <TableTh key={`group-none-${i}`} colSpan={run.span} aria-hidden="true" data-column-group=""
                  className={cn(run.first && sticky && cn(STICKY_HEAD, narrow && STICKY_OFF_NARROW))} />
              ))}
              {(moreColumn || rowActions) && <TableTh aria-hidden="true" colSpan={(moreColumn ? 1 : 0) + (rowActions ? 1 : 0)} />}
            </tr>
          )}
          <tr>
            {/* The expand column keeps the table inset on both sides (lib4): a
                pr-0 first cell sat off the cell grid on every row. */}
            {expandable && (
              <TableTh className={cn('w-px', sentenceHeaders && SENTENCE_HEADER)} data-column-expand="">
                {/* A screen-reader name only: the column has no visible header. */}
                <span className="sr-only">Expand</span>
              </TableTh>
            )}
            {columns.map((col) => {
              const isSorted = col.sortable && sortKey === col.key;
              return (
                <TableTh
                  key={col.key}
                  sortable={col.sortable}
                  sortDirection={isSorted ? sortDir : null}
                  style={headerStyle(col)}
                  {...(col.minWidth && !stacked ? { 'data-min-width': col.minWidth } : {})}
                  numeric={col.numeric}
                  className={cn(sentenceHeaders && SENTENCE_HEADER, alignClass(col.align), col.className, hidden.has(col.key) && HIDDEN_COLUMN, stickyCell(col.key, true), resizableColumns && !stickyCell(col.key, true) && 'relative')}
                  {...stickyMark(col.key)}
                  onClick={col.sortable ? () => toggleSort(col.key) : undefined}
                  data-testid={col.sortable ? `datatable-header-${col.key}` : undefined}
                  data-column={responsiveColumns ? col.key : undefined}
                  {...(hidden.has(col.key) ? { 'data-column-hidden': '' } : {})}
                >
                  {col.header}
                  {resizableColumns && !stacked && (
                    <span
                      // A pointer affordance only, hidden from the accessibility tree: a labelled child would be read
                      // as part of the column header's own name ("Still Resize the Still column").
                      aria-hidden="true"
                      title="Drag to resize; double-click to reset"
                      data-column-resize={col.key}
                      onPointerDown={startResize(col.key)}
                      onClick={(e) => e.stopPropagation()}
                      onDoubleClick={(e) => { e.stopPropagation(); resetWidth(col.key); }}
                      className="absolute inset-y-1 right-0 w-1.5 cursor-col-resize touch-none select-none rounded-full hover:bg-border-strong active:bg-primary"
                    />
                  )}
                </TableTh>
              );
            })}
            {moreColumn && (
              <TableTh className={cn(sentenceHeaders && SENTENCE_HEADER, 'w-px whitespace-nowrap text-right')} data-testid="datatable-more-header" data-column-more="" data-hidden-columns-control={hiddenColumnsControl}>
                {headerControl ? (
                  <HiddenColumnsHeaderControl
                    columns={hiddenCols.map((col) => ({ key: col.key, label: columnLabel(col) }))}
                    onChoose={chooseHidden}
                    onStack={order.length > fit.hidden ? undefined : () => setForceStacked(true)}
                  />
                ) : 'More'}
              </TableTh>
            )}
            {rowActions && (
              <TableTh className={cn(sentenceHeaders && SENTENCE_HEADER, 'text-right')} data-testid="datatable-actions-header" data-row-actions-header={rowActionsHeaderHidden ? 'hidden' : 'visible'}>
                {rowActionsHeaderHidden ? <span className="sr-only">{rowActionsHeader}</span> : rowActionsHeader}
              </TableTh>
            )}
          </tr>
        </TableHead>
        {/* DataTable stripes its data rows itself (odd index), so skeleton and
            empty-state rows never band; the body-level stripe stays off. */}
        <TableBody striped={false} className={cn(narrow && NARROW_BODY, stacked && STACK_BODY)} data-ui-table-striped={striped ? '' : undefined}>
          {loading
            ? Array.from({ length: loadingRows }).map((_, i) => (
                <TableRow key={`skeleton-${i}`} data-testid="datatable-loading-row" className={sticky ? 'bg-surface' : undefined}>
                  {expandable && <TableTd className="w-px" />}
                  {columns.map((col) => (
                    <TableTd key={col.key} numeric={col.numeric} className={cn(alignClass(col.align), hidden.has(col.key) && HIDDEN_COLUMN, stickyCell(col.key))}>
                      <div className="h-4 w-3/4 animate-pulse rounded bg-surface-hover" />
                    </TableTd>
                  ))}
                  {moreColumn && <TableTd data-column-more="" />}
                  {rowActions && (
                    <TableTd className="text-right">
                      <div className="ml-auto h-4 w-16 animate-pulse rounded bg-surface-hover" />
                    </TableTd>
                  )}
                </TableRow>
              ))
            : paged.length === 0
              ? (
                <TableRow>
                  <TableTd
                    colSpan={columns.length - hiddenCols.length + (moreColumn ? 1 : 0) + (rowActions ? 1 : 0) + (expandable ? 1 : 0)}
                    className="text-center text-text-secondary py-8"
                  >
                    {emptyMessage}
                  </TableTd>
                </TableRow>
              )
              : visibleRows.map(({ row, rowIndex, stripe, parent, kids }) => {
                  const selected = selection && selectedRow(row);
                  const key = keyField(row);
                  const open = !!kids && openKeys.includes(key);
                  const firstShown = parent ? shownColumns[0]?.key : undefined;
                  let spanned = 0;
                  return (
                  <TableRow
                    key={key}
                    clickable={!!onRowClick}
                    {...(expandable ? { 'aria-level': parent ? 2 : 1, 'data-row-level': parent ? 2 : 1 } : {})}
                    {...(kids ? { 'aria-expanded': open } : {})}
                    {...(selection ? { 'aria-selected': selected } : {})}
                    {...(selected ? { 'data-selected': '' } : {})}
                    {...(rowTestId?.(row) ? { 'data-testid': rowTestId(row) } : {})}
                    // Striping the ODD rows keeps the first row on the plain
                    // surface, so the table starts flush with the page rather
                    // than opening on a band.
                    className={cn(
                      narrow && NARROW_ROW,
                      stacked && STACK_ROW,
                      // The selection tint wins over the stripe (one background).
                      // A sticky first column inherits the row's fill, so every row needs one,
                      // and an opaque one (cells scroll under it): there the band stays
                      // the `surface-inset` colour instead of the wash.
                      selected ? 'bg-primary-bg hover:bg-primary-bg' : rowClassName?.(row) || (striped && stripe % 2 === 1 ? (sticky ? 'bg-surface-inset' : STRIPE_FILL_CLASS) : sticky ? 'bg-surface' : undefined),
                      // Only a clickable row joins the tab order — a plain
                      // display table has nothing to activate, and adding a
                      // stop with no effect would be a worse keyboard
                      // experience than no stop at all.
                      onRowClick &&
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
                    )}
                    tabIndex={onRowClick ? 0 : undefined}
                    // +2, not +1: row 1 of the ARIA table model is the header
                    // row, so the first body row is row 2.
                    aria-rowindex={onRowClick ? stripe + 2 : undefined}
                    // A control inside the row (a selection checkbox, a link, a
                    // menu) owns its own click and keys: it must not also open
                    // the row, and Space on a focused checkbox must still tick it.
                    onClick={onRowClick ? (e) => { if (!fromNestedControl(e.target, e.currentTarget)) onRowClick(row); } : undefined}
                    onKeyDown={
                      onRowClick
                        ? (e) => {
                            if (e.target !== e.currentTarget) return;
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onRowClick(row);
                            }
                          }
                        : undefined
                    }
                  >
                    {expandable && (
                      <TableTd className="w-px" data-column-expand="" onClick={(e) => e.stopPropagation()}>
                        {kids && (
                          <IconButton
                            size="sm"
                            variant="ghost"
                            aria-label={`${open ? 'Hide' : 'Show'} the rows under ${rowName(shownColumns[0], row, rowIndex) || key}`}
                            aria-expanded={open}
                            icon={<ChevronIcon dir={open ? 'down' : 'right'} />}
                            onClick={() => toggleExpanded(key)}
                            data-testid={`datatable-expand-${key}`}
                          />
                        )}
                      </TableTd>
                    )}
                    {columns.map((col) => {
                      // A child cell covered by an earlier cell's colSpan draws nothing.
                      if (spanned > 0 && !hidden.has(col.key)) { spanned -= 1; return null; }
                      const child = parent ? childColumns?.[col.key] : undefined;
                      const span = child?.colSpan && child.colSpan > 1 && !hidden.has(col.key) ? child.colSpan : undefined;
                      if (span) spanned = span - 1;
                      const content = child?.render && parent
                        ? child.render(row, parent, rowIndex)
                        : col.render
                        ? col.render(row, rowIndex)
                        : String((row as Record<string, unknown>)[col.key] ?? '');
                      const fullText = col.truncate ? truncateTitle(col, row, content) : '';
                      const indent = col.key === firstShown;
                      const prose = !col.truncate && col.wrap === 'prose';
                      const cell = col.truncate ? (
                        <Tooltip content={fullText} disabled={!fullText} onlyWhenTruncated triggerClassName="block min-w-0" data-testid="datatable-cell-tooltip">
                          <span className={cn('block min-w-0', col.wrap === 'two-lines' ? CLAMP_TEXT : 'truncate')}>{content}</span>
                        </Tooltip>
                      ) : prose ? (
                        <span className={PROSE_TEXT} data-wrap-text="" {...(col.maxWidth ? { style: { '--datatable-prose-max': col.maxWidth } as CSSProperties } : {})}>{content}</span>
                      ) : content;
                      return (
                      <TableTd
                        key={col.key}
                        colSpan={span}
                        numeric={col.numeric}
                        className={cn(alignClass(col.align), contentRows && CONTENT_CELL, col.truncate && (col.wrap === 'two-lines' ? CLAMP_CELL : TRUNCATE_CELL), prose && PROSE_CELL, narrow && NARROW_CELL, col.className, stacked && STACK_CELL, hidden.has(col.key) && hideClass, col.hideInCards && narrow && '@max-[40rem]:hidden!', col.hideInCards && stacked && 'hidden!', stickyCell(col.key))}
                        {...stickyMark(col.key)}
                        {...(labelled ? { 'data-label': col.cardLabel?.(row) || columnLabel(col) } : {})}
                        {...(col.truncate ? { 'data-truncate': col.wrap === 'two-lines' ? 'two-lines' : '' } : {})}
                        {...(fullText ? { 'data-full-text': fullText } : {})}
                        {...(prose ? { 'data-wrap': 'prose' } : {})}
                      >
                        {indent && childIndent === 'step' ? <span className={CHILD_INDENT} data-row-indent="">{cell}</span> : cell}
                      </TableTd>
                      );
                    })}
                    {moreColumn && (
                      // The popover is portalled, but its clicks still bubble
                      // through React to this row; they must not open it.
                      <TableTd data-column-more="" className={cn('w-px whitespace-nowrap text-right', narrow && MORE_CELL_NARROW)} onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                        <HiddenColumnsButton
                          count={hiddenCols.length}
                          rowLabel={rowName(columns.find((c) => !hidden.has(c.key)), row, rowIndex) || keyField(row)}
                          testId={`datatable-more-${keyField(row)}`}
                          variant={headerControl ? 'chevron' : 'link'}
                          items={hiddenCols.map((col) => ({
                            label: columnLabel(col),
                            value: col.render ? col.render(row, rowIndex) : String((row as Record<string, unknown>)[col.key] ?? ''),
                          }))}
                        />
                      </TableTd>
                    )}
                    {rowActions && (
                      <TableTd className="text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          {rowActions(row)}
                        </div>
                      </TableTd>
                    )}
                  </TableRow>
                  );
                })}
        </TableBody>
        </Table>
      {pageSize && pageSize > 0 && sorted.length > pageSize && (
        <div className="flex items-center justify-between text-xs text-text-secondary" data-collection-pager>
          <span data-testid="datatable-page-summary">
            Page {safePage + 1} of {totalPages} · {sorted.length} total
          </span>
          <div className="flex gap-1" role="group" aria-label="Pagination">
            <Tooltip content="Previous page"><IconButton size="sm" aria-label="Previous page" icon={<ChevronIcon dir="left" />}
              onClick={() => setPage(Math.max(0, safePage - 1))} disabled={safePage === 0} data-testid="datatable-prev" /></Tooltip>
            <Tooltip content="Next page"><IconButton size="sm" aria-label="Next page" icon={<ChevronIcon dir="right" />}
              onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))} disabled={safePage >= totalPages - 1} data-testid="datatable-next" /></Tooltip>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;
