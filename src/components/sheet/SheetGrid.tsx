// src/components/sheet/SheetGrid.tsx
//
// A spreadsheet: free cells in typed columns, edited in place with the keyboard
// people know from Excel and Google Sheets, with other people's cursors in it.
// It is not `DataTable`, whose rows are records with fixed columns.
//
// Controlled, and free of any store: the host gives one snapshot of the sheet,
// the rows of the person's view in order, and that view; every change leaves as
// `onOps`. What the grid keeps to itself is what only this person has: the
// active cell, the selection, the draft being typed, the scroll position.
//
// The scroller is the `role="grid"` element and holds focus; the active cell is
// named by `aria-activedescendant` and is always in the page, however far away
// the rest of the grid has been scrolled.

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { flushSync } from 'react-dom';
import { useEventCallback } from '../../hooks/useEventCallback';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { cn } from '../../lib/cn';
import EmptyState from '../shared/EmptyState';
import VisuallyHidden from '../shared/VisuallyHidden';
import { SheetChoicesForm, SheetFilterForm } from './SheetColumnForms';
import { cellProblem, cellResult, cellSource, totalsOf, type SheetSurface } from './sheetEdits';
import { EMPTY_SHEET_VIEW, withFilter, withoutColumnFilters } from './sheetFilters';
import { SheetFormulaLine } from './SheetFormulaLine';
import { boundedWidth, geometryOf, RESIZE_STEP, rowHeightFor, scrollToShow } from './sheetGeometry';
import { SheetHeader } from './SheetHeader';
import { columnMenu, rowMenu } from './sheetMenus';
import { cellsIn, HEADER_ROW, isInRows, rowsIn, type SheetPoint, type SheetRect } from './sheetRange';
import { bandOf, cellId, cellKey, SheetRow } from './SheetRow';
import { SheetStatusLine } from './SheetStatusLine';
import { SheetToolbar } from './SheetToolbar';
import type {
  SheetApplyResult,
  SheetCellRef,
  SheetColumn,
  SheetEvaluate,
  SheetOp,
  SheetPeer,
  SheetSnapshot,
  SheetView,
} from './sheetTypes';
import { useSheetCommands } from './useSheetCommands';
import { useSheetEditing } from './useSheetEditing';
import { useSheetKeys } from './useSheetKeys';
import { useSheetPointer } from './useSheetPointer';
import { useSheetSelection } from './useSheetSelection';
import { useSheetViewport } from './useSheetViewport';

export interface SheetGridProps {
  /** The sheet as it is now. A new object whenever anything in it changed. */
  snapshot: SheetSnapshot;
  /** The rows to show, already sorted and filtered by `view`, in order. */
  rowIds: readonly string[];
  /** This person's sort, filters and Find text. */
  view: SheetView;
  onViewChange: (view: SheetView) => void;
  /**
   * A change the person made. Give back what came of it: the ids let a new row
   * be selected, a new column be named and a paste run past the last row, and a
   * refusal is shown in its own words.
   */
  onOps: (ops: SheetOp[]) => SheetApplyResult | void;
  /** A formula cell's result. Without it a formula cell shows its `v`. */
  evaluate?: SheetEvaluate;
  /** The other people in the sheet. */
  peers?: readonly SheetPeer[];
  /** The cell this person is on, for the others to see; null while on a column header. */
  onActiveCellChange?: (cell: (SheetCellRef & { editing: boolean }) | null) => void;
  /** Cells to highlight for a moment: pass the ones just changed by someone else, a new list for each change. */
  changedCells?: readonly SheetCellRef[];
  /** Cmd or Ctrl with Z, and the toolbar's button. */
  onUndo?: () => void;
  onRedo?: () => void;
  /** Offers "Apply for everyone" while the view is sorted: this person's order becomes the sheet's. */
  onApplyForEveryone?: () => void;
  /** Nothing can be changed. Sorting, filtering and finding stay, since they are the reader's own view. */
  readOnly?: boolean;
  /**
   * How many columns stay while the rest scrolls sideways (1 to 3, default 1),
   * or how to tell from the columns: an id alone does not say which row it is,
   * so a sheet that starts with one keeps the name beside it too. Fewer stay
   * where they would take more than 40% of the grid (a phone). Since 2.576.0.
   */
  frozenColumns?: number | ((columns: readonly SheetColumn[]) => number);
  /** Names the sheet. */
  'aria-label': string;
  /** The grid fills its container's height; give the container (or this) one. */
  className?: string;
  'data-testid'?: string;
}

/** How long a changed cell stays marked. The fade in `styles.css` runs as long. */
const CHANGED_MS = 1600;

const NO_PEERS: readonly SheetPeer[] = [];

/**
 * A spreadsheet: free cells in typed columns, edited in place with the keyboard and the copy and paste of Excel and Google Sheets.
 *
 *   <SheetGrid aria-label="Team tracker" snapshot={snapshot} rowIds={rowIds} evaluate={evaluate}
 *     view={view} onViewChange={setView} onOps={(ops) => sheet.apply(ops)} />
 *
 * Give it a container with a height. `SharedSheet` in
 * `/integrations/realtime-modules` fills these props from a shared document.
 */
export function SheetGrid({
  snapshot,
  rowIds,
  view,
  onViewChange,
  onOps,
  evaluate,
  peers = NO_PEERS,
  onActiveCellChange,
  changedCells,
  onUndo,
  onRedo,
  onApplyForEveryone,
  frozenColumns = 1,
  readOnly = false,
  'aria-label': label,
  className,
  'data-testid': testId = 'sheet-grid',
}: SheetGridProps) {
  const uid = useId();
  const { columns } = snapshot;
  const scroller = useRef<HTMLDivElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const surface = useMemo<SheetSurface>(() => ({ snapshot, rowIds, evaluate }), [snapshot, rowIds, evaluate]);
  const touch = useMediaQuery('(pointer: coarse)');

  // A width being dragged, and the widths a reader sets, which are theirs alone.
  const [ownWidths, setOwnWidths] = useState<Readonly<Record<string, number>>>({});
  const [notice, setNotice] = useState('');
  const [renaming, setRenaming] = useState<string | null>(null);
  const [form, setForm] = useState<{ kind: 'filter' | 'choices'; colId: string } | null>(null);
  const formAnchor = useRef<HTMLElement | null>(null);

  const rowHeight = rowHeightFor(touch);
  const viewport = useSheetViewport(scroller, rowIds.length, rowHeight);
  const geometry = useMemo(
    () => geometryOf(columns, { ownWidths, touch, gridWidth: viewport.size.width, frozenColumns: typeof frozenColumns === 'function' ? frozenColumns(columns) : frozenColumns }),
    [columns, ownWidths, touch, viewport.size.width, frozenColumns],
  );
  const selection = useSheetSelection(columns, rowIds);
  const { active, rect } = selection;
  const editing = useSheetEditing();
  const { edit } = editing;

  const focusGrid = () => scroller.current?.focus({ preventScroll: true });
  const commands = useSheetCommands({
    surface,
    readOnly,
    selection,
    editing,
    onOps,
    say: setNotice,
    focusGrid,
    renameColumn: setRenaming,
  });
  const pointer = useSheetPointer({ scroller, geometry, viewport, selection, commands, rowCount: rowIds.length, columnCount: columns.length });

  const activeColumn = active ? columns[active.col] : undefined;
  const activeRowId = active && active.row !== HEADER_ROW ? rowIds[active.row] : undefined;
  const activeCell = activeColumn && active && activeRowId !== undefined
    ? { place: `${activeColumn.title} ${active.row + 1}`, source: cellSource(surface, activeRowId, activeColumn.id) }
    : null;

  // ---- Following the active cell -------------------------------------------

  // The end of the range that moved last is the one to keep in sight.
  const followed: SheetPoint | null = selection.ends && rect && cellsIn(rect) > 1 ? selection.ends.to : active;
  const touched = useRef(false);
  useLayoutEffect(() => {
    // Not on the first draw: a sheet opens at its top, and opening one must not scroll it.
    if (!touched.current) {
      touched.current = true;
      return;
    }
    if (followed) viewport.scrollTo(scrollToShow(geometry, viewport.readScroll(), followed));
    // Only a move scrolls: a colleague inserting a row above must not.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [followed?.row, followed?.col]);

  const isEditing = edit !== null;
  const reportActive = useEventCallback(onActiveCellChange);
  const activeColId = activeColumn?.id;
  useEffect(() => {
    reportActive(activeRowId !== undefined && activeColId !== undefined
      ? { rowId: activeRowId, colId: activeColId, editing: isEditing }
      : null);
  }, [reportActive, activeRowId, activeColId, isEditing]);

  // A row can leave the view while a cell of it is typed into: deleted by
  // someone, or no longer matching a filter. What was typed is saved if the row
  // still exists; the sheet passes over it if not.
  const editGone = edit !== null && (!rowIds.includes(edit.rowId) || !columns.some((column) => column.id === edit.colId));
  useEffect(() => { if (editGone) commands.commitEdit(); }, [editGone, commands]);

  // ---- Cells changed just now ----------------------------------------------

  const [changed, setChanged] = useState<ReadonlySet<string> | undefined>(undefined);
  useEffect(() => {
    if (!changedCells || changedCells.length === 0) return;
    setChanged(new Set(changedCells.map((cell) => cellKey(cell.rowId, cell.colId))));
    const timer = window.setTimeout(() => setChanged(undefined), CHANGED_MS);
    return () => window.clearTimeout(timer);
  }, [changedCells]);

  const peersByRow = useMemo(() => {
    const byRow = new Map<string, SheetPeer[]>();
    for (const peer of peers) {
      if (peer.rowId === undefined) continue;
      byRow.set(peer.rowId, [...(byRow.get(peer.rowId) ?? []), peer]);
    }
    return byRow;
  }, [peers]);

  // ---- Columns: width, name, menu ------------------------------------------

  const setWidth = (column: SheetColumn, width: number) => {
    if (readOnly) setOwnWidths((was) => ({ ...was, [column.id]: boundedWidth(width) }));
    else commands.updateColumn(column.id, { width: boundedWidth(width) });
    setNotice(`${column.title} is ${boundedWidth(width)} pixels wide`);
  };

  const onResizeStart = (col: number, event: ReactPointerEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const column = columns[col];
    const [from, start] = [event.clientX, geometry.widths[col]];
    let width = start;
    const move = (next: PointerEvent) => {
      width = boundedWidth(start + next.clientX - from);
      setOwnWidths((was) => ({ ...was, [column.id]: width }));
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      if (width === start) return;
      // The dragged width gives way to the one everyone gets.
      if (!readOnly) setOwnWidths((was) => Object.fromEntries(Object.entries(was).filter(([id]) => id !== column.id)));
      setWidth(column, width);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  /** As wide as the widest value on screen and the title. */
  const onResizeToFit = (col: number) => {
    const texts = scroller.current?.querySelectorAll<HTMLElement>(`[data-col="${col}"]:not([role="rowheader"]) .truncate`) ?? [];
    const widest = Math.max(0, ...Array.from(texts, (el) => el.scrollWidth));
    // Room for the cell's padding, and in the header for its menu.
    if (widest > 0) setWidth(columns[col], widest + 34);
  };

  const onRenamed = (column: SheetColumn, title: string | null) => {
    setRenaming(null);
    focusGrid();
    if (title && title !== column.title) commands.updateColumn(column.id, { title });
  };

  const headerOf = (colId: string) => scroller.current?.querySelector<HTMLElement>(`[data-sheet-column="${CSS.escape(colId)}"]`) ?? null;

  /** After the menu that asked for it has closed and handed focus back; opening sooner loses the field's focus to it. */
  const afterMenu = (open: () => void) => { window.setTimeout(open, 0); };

  const openForm = (kind: 'filter' | 'choices', colId: string) => afterMenu(() => {
    formAnchor.current = headerOf(colId);
    setForm({ kind, colId });
  });

  const menuFor = (column: SheetColumn) => columnMenu(column, view, readOnly, {
    sort: (sort) => onViewChange({ ...view, sort: sort ? [sort] : [] }),
    filter: () => openForm('filter', column.id),
    clearFilter: () => onViewChange({ ...view, filters: withoutColumnFilters(view.filters, column.id) }),
    rename: () => afterMenu(() => setRenaming(column.id)),
    changeType: (type) => commands.changeColumnType(column, type),
    editChoices: () => openForm('choices', column.id),
    insert: (side) => afterMenu(() => commands.insertColumn({ colId: column.id, side })),
    remove: () => commands.deleteColumn(column),
  });

  const formColumn = form && columns.find((column) => column.id === form.colId);

  // ---- Keyboard and clipboard ----------------------------------------------

  const press = (selector: string) => scroller.current?.querySelector<HTMLElement>(selector)?.click();
  const onKeyDown = useSheetKeys({
    surface,
    selection,
    commands,
    pageRows: Math.max(1, viewport.shownRows - 2),
    say: setNotice,
    onUndo: readOnly ? undefined : onUndo,
    onRedo: readOnly ? undefined : onRedo,
    onFind: () => toolbar.current?.querySelector('input')?.focus(),
    onOpenMenu: ({ row, col }) => press(row === HEADER_ROW ? `[data-sheet-column-menu="${col}"]` : '[data-sheet-row-menu]'),
    onRename: (colId) => { if (!readOnly && !columns.find((column) => column.id === colId)?.readOnly) setRenaming(colId); },
    onResize: (col, by) => setWidth(columns[col], geometry.widths[col] + by * RESIZE_STEP),
  });

  /** Clipboard events reach the grid from its own fields too; those keep the browser's behaviour. */
  const onClipboard = (act: (clipboard: DataTransfer) => void) => (event: ClipboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    act(event.clipboardData);
  };

  // Safari offers copy only over selected text unless a page says otherwise here.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const allow = (event: Event) => { if (event.target === el) event.preventDefault(); };
    const events = ['beforecopy', 'beforecut', 'beforepaste'];
    events.forEach((name) => el.addEventListener(name, allow));
    return () => events.forEach((name) => el.removeEventListener(name, allow));
  }, []);

  // ---- Drawing ---------------------------------------------------------------

  const setText = useCallback((text: string) => editing.change({ text }), [editing.change]);
  const fillRect: SheetRect | null = rect && pointer.fillRow !== null ? { ...rect, top: rect.bottom + 1, bottom: pointer.fillRow } : null;
  const canFill = rect !== null && !readOnly && !columns.slice(rect.left, rect.right + 1).every((column) => column.readOnly);

  const drawn = useMemo(() => {
    const rows = Array.from({ length: viewport.end - viewport.first }, (_, at) => viewport.first + at);
    // The active cell stays in the page when it is scrolled away: focus points
    // at it, and a draft in it must not be lost.
    const own = active?.row ?? HEADER_ROW;
    if (own >= 0 && own < rowIds.length && (own < viewport.first || own >= viewport.end)) rows.push(own);
    return rows;
  }, [viewport.first, viewport.end, active?.row, rowIds.length]);

  const selectedRows = rect ? rowsIn(rect) : 0;
  const problem = useMemo(
    () => (activeColumn && activeRowId !== undefined ? cellProblem(cellResult(surface, activeRowId, activeColumn.id), activeColumn) : null),
    [surface, activeColumn, activeRowId],
  );
  const totals = useMemo(() => (rect && cellsIn(rect) > 1 ? totalsOf(surface, rect) : null), [surface, rect?.top, rect?.left, rect?.bottom, rect?.right]);

  const contentWidth = geometry.edges[geometry.edges.length - 1];
  const frame = {
    '--sheet-columns': geometry.template,
    '--sheet-gutter': `${geometry.gutter}px`,
    '--sheet-left-1': `${geometry.edges[1] ?? 0}px`,
    '--sheet-left-2': `${geometry.edges[2] ?? 0}px`,
  } as CSSProperties;

  const onContextMenu = (event: ReactMouseEvent<HTMLElement>) => {
    const row = (event.target as Element).closest<HTMLElement>('[role="rowheader"]');
    const header = (event.target as Element).closest<HTMLElement>('[data-sheet-column]');
    if (!row && !header) return;
    event.preventDefault();
    if (header) return press(`[data-sheet-column-menu="${header.dataset.col}"]`);
    const at = Number(row?.dataset.row);
    // The menu's button is only in the active row, so the row is drawn as that first.
    if (!rect || !isInRows(rect, at)) {
      flushSync(() => selection.selectRange({ row: at, col: 0 }, { row: at, col: columns.length - 1 }));
    }
    press('[data-sheet-row-menu]');
  };

  return (
    <div
      className={cn('@container relative flex h-full max-h-dvh min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-surface', className)}
      data-testid={testId}
    >
      <SheetToolbar
        ref={toolbar}
        columns={columns}
        view={view}
        onViewChange={onViewChange}
        onLeaveFind={focusGrid}
        onApplyForEveryone={readOnly ? undefined : onApplyForEveryone}
        onUndo={readOnly ? undefined : onUndo}
        onRedo={readOnly ? undefined : onRedo}
      />
      <SheetFormulaLine
        place={activeCell?.place ?? ''}
        text={edit?.text ?? activeCell?.source ?? ''}
        locked={readOnly || activeColumn?.readOnly === true}
        commands={commands}
        onEnter={() => {
          if (edit) editing.change({ origin: 'line', replace: false });
          else if (active) commands.startEdit(active, { origin: 'line' });
        }}
        onText={setText}
      />
      <div
        ref={scroller}
        role="grid"
        tabIndex={0}
        aria-label={label}
        aria-describedby={`${uid}-help`}
        aria-rowcount={rowIds.length + 1}
        aria-colcount={columns.length + 1}
        aria-multiselectable
        aria-readonly={readOnly || undefined}
        aria-activedescendant={active ? cellId(uid, active.row, active.col) : undefined}
        className="group/grid relative min-h-0 flex-1 overflow-auto overscroll-contain bg-surface-inset outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/30"
        style={frame}
        onScroll={viewport.onScroll}
        onKeyDown={onKeyDown}
        onCopy={onClipboard(commands.copy)}
        onCut={onClipboard(commands.cut)}
        onPaste={onClipboard((clipboard) => commands.paste(clipboard.getData('text/plain')))}
        onPointerDown={pointer.onPointerDown}
        onClick={pointer.onClick}
        onDoubleClick={pointer.onDoubleClick}
        onContextMenu={onContextMenu}
      >
        <div role="rowgroup" className="sticky top-0 z-[4]" style={{ width: contentWidth }}>
          <SheetHeader
            uid={uid}
            columns={columns}
            frozen={geometry.frozenCount}
            height={geometry.headerHeight}
            view={view}
            readOnly={readOnly}
            activeCol={active?.row === HEADER_ROW ? active.col : -1}
            selected={rect}
            renaming={renaming}
            menuFor={menuFor}
            onRenamed={onRenamed}
            onResizeStart={onResizeStart}
            onResizeToFit={onResizeToFit}
          />
        </div>
        <div role="rowgroup" className="relative" style={{ width: contentWidth, height: rowIds.length * geometry.rowHeight }}>
          {drawn.map((row) => {
            const rowId = rowIds[row];
            const isActiveRow = active?.row === row;
            return (
              <SheetRow
                key={rowId}
                uid={uid}
                rowId={rowId}
                row={row}
                height={geometry.rowHeight}
                frozen={geometry.frozenCount}
                snapshot={snapshot}
                evaluate={evaluate}
                readOnly={readOnly}
                activeCol={isActiveRow ? active.col : -1}
                selected={bandOf(rect, row)}
                filling={bandOf(fillRect, row)}
                handleCol={canFill && rect?.bottom === row ? rect.right : -1}
                edit={edit?.rowId === rowId ? edit : null}
                peers={peersByRow.get(rowId)}
                changed={changed}
                query={view.query.trim().toLowerCase()}
                menu={isActiveRow && !readOnly ? rowMenu(selectedRows, { insert: commands.insertRows, remove: commands.deleteRows }) : undefined}
                commands={commands}
                onText={setText}
              />
            );
          })}
        </div>
      </div>
      {rowIds.length === 0 && (
        <EmptyState
          size="sm"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          title={snapshot.rowIds.length > 0 ? 'No rows match' : 'No rows yet'}
          {...(snapshot.rowIds.length > 0
            ? { actionLabel: 'Show all rows', onAction: () => onViewChange({ ...EMPTY_SHEET_VIEW, sort: view.sort }) }
            : readOnly ? {} : { actionLabel: 'Add a row', onAction: commands.addRow })}
        />
      )}
      <SheetStatusLine
        shownRows={rowIds.length}
        allRows={snapshot.rowIds.length}
        notice={notice}
        problem={problem}
        totals={totals}
        onAddRow={readOnly ? undefined : commands.addRow}
        onAddColumn={readOnly ? undefined : () => commands.insertColumn()}
      />
      {form?.kind === 'filter' && formColumn && (
        <SheetFilterForm
          key={formColumn.id}
          column={formColumn}
          anchor={formAnchor}
          current={view.filters.find((filter) => filter.colId === formColumn.id)}
          onApply={(filter) => onViewChange({ ...view, filters: withFilter(view.filters, filter) })}
          onClose={() => setForm(null)}
        />
      )}
      {form?.kind === 'choices' && formColumn && (
        <SheetChoicesForm
          key={formColumn.id}
          column={formColumn}
          anchor={formAnchor}
          onSave={(choices) => commands.updateColumn(formColumn.id, { choices })}
          onClose={() => setForm(null)}
        />
      )}
      <VisuallyHidden id={`${uid}-help`}>
        Arrow keys move, Enter or F2 edits, typing replaces, Shift with an arrow selects. Up from the first row reaches the
        column headers, where Enter opens a column&apos;s menu and Alt with an arrow sets its width. Shift with F10 opens the
        row&apos;s menu. Escape, then Tab, leaves the sheet.
      </VisuallyHidden>
    </div>
  );
}
