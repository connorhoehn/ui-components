// src/components/sheet/SheetRow.tsx
//
// One drawn row: its number, then its cells. Memoised, and handed only what
// concerns this row, so moving the selection redraws the rows it left and
// entered and scrolling draws only the rows that come into sight.

import { memo, type CSSProperties } from 'react';
import { DropdownMenu, type DropdownMenuSection } from '../shared/DropdownMenu';
import { Tooltip } from '../shared/Tooltip';
import { MoreIcon } from '../ui/Icons';
import { cn } from '../../lib/cn';
import { kindOf } from './columnKinds';
import { SheetCellEditor } from './SheetCellEditor';
import { SheetPeerMark } from './SheetPeerMark';
import { cellProblem, cellResult, errorMark } from './sheetEdits';
import { sheetPart } from './sheetParts';
import { isInRows, type SheetRect } from './sheetRange';
import { isSheetError, type SheetEvaluate, type SheetPeer, type SheetSnapshot } from './sheetTypes';
import type { SheetCommands } from './useSheetCommands';
import type { SheetEdit } from './useSheetEditing';

/** The columns of a band across the row: the selection, or a fill under way. */
export interface SheetBand {
  left: number;
  right: number;
  /** The row is the band's first or last one, so its edge is drawn there. */
  top: boolean;
  bottom: boolean;
}

export interface SheetRowProps {
  /** Prefix of the cells' ids, which the grid's `aria-activedescendant` names. */
  uid: string;
  rowId: string;
  row: number;
  height: number;
  /** How many columns stay while the rest scrolls. */
  frozen: number;
  snapshot: SheetSnapshot;
  evaluate?: SheetEvaluate;
  readOnly: boolean;
  /** The active cell's column when it is in this row, else -1. */
  activeCol: number;
  selected: SheetBand | null;
  filling: SheetBand | null;
  /** Where the fill handle sits; -1 when it is not in this row. */
  handleCol: number;
  edit: SheetEdit | null;
  peers?: readonly SheetPeer[];
  changed?: ReadonlySet<string>;
  /** The Find text, lower case; cells holding it are tinted. */
  query: string;
  /** The menu of the active row, else undefined. */
  menu?: DropdownMenuSection[];
  commands: SheetCommands;
  onText: (text: string) => void;
}

/** What a selection means for one row, or null when it does not reach it. */
export function bandOf(rect: SheetRect | null, row: number): SheetBand | null {
  if (!rect || !isInRows(rect, row)) return null;
  return { left: rect.left, right: rect.right, top: row === rect.top, bottom: row === rect.bottom };
}

export const cellId = (uid: string, row: number, col: number) => `${uid}-${row}-${col}`;
export const cellKey = (rowId: string, colId: string) => `${rowId}\n${colId}`;

const FROZEN_LEFT = ['left-(--sheet-gutter)', 'left-(--sheet-left-1)', 'left-(--sheet-left-2)'] as const;
/** A column that stays in place, and the line after the last of them. */
export const frozenColumn = (col: number, frozen: number) => cn('sticky z-[2]', FROZEN_LEFT[col], col === frozen - 1 && 'border-r-border-emphasis');

const ALIGN = { left: 'justify-start', right: 'justify-end text-right tabular-nums', center: 'justify-center' } as const;

function SheetRowView({
  uid, rowId, row, height, frozen, snapshot, evaluate, readOnly, activeCol, selected, filling, handleCol, edit, peers, changed, query, menu, commands, onText,
}: SheetRowProps) {
  const place: CSSProperties = { top: row * height, height };
  return (
    <div role="row" aria-rowindex={row + 2} data-sheet-row={rowId} className="absolute left-0 grid grid-cols-(--sheet-columns)" style={place}>
      <div
        role="rowheader"
        aria-colindex={1}
        data-row={row}
        data-col={0}
        {...sheetPart('gutter')}
        className={cn(
          'sticky left-0 z-[2] flex select-none items-center border-b border-r border-border bg-surface-panel pl-1.5 text-xs tabular-nums text-text-tertiary',
          selected && 'bg-surface-emphasis font-medium text-text-primary',
        )}
      >
        <span className="min-w-0 flex-1 text-right">{row + 1}</span>
        <span
          className="flex w-5 shrink-0 justify-center"
          onMouseDown={(event) => event.preventDefault()}
          // A press on the row's number selects that one row; the menu is for every selected row.
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          {menu && (
            <DropdownMenu
              trigger={<MoreIcon size={14} className="rotate-90" />}
              triggerLabel={`Row ${row + 1} actions`}
              triggerVariant="link"
              triggerClassName="h-5 w-4 p-0"
              triggerTabIndex={-1}
              triggerAttributes={{ 'data-sheet-row-menu': '' }}
              sections={menu}
              data-testid="sheet-row-menu"
            />
          )}
        </span>
      </div>
      {snapshot.columns.map((column, col) => {
        const result = cellResult({ snapshot, evaluate }, rowId, column.id);
        const problem = cellProblem(result, column);
        const kind = kindOf(column);
        const text = isSheetError(result) ? errorMark(result) : kind.format(result);
        const isSelected = selected !== null && col >= selected.left && col <= selected.right;
        const isFilling = !isSelected && filling !== null && col >= filling.left && col <= filling.right;
        const band = isSelected ? selected : isFilling ? filling : null;
        const isActive = col === activeCol;
        const locked = readOnly || column.readOnly === true;
        const editing = edit?.colId === column.id ? edit : null;
        const here = peers?.filter((peer) => peer.colId === column.id);
        const found = query !== '' && text.toLowerCase().includes(query);
        const content = editing?.origin === 'line' ? editing.text : problem ? text : kind.draw && !isSheetError(result) ? kind.draw(result, column) : text;
        const body = (
          <span className={cn('flex h-full min-w-0 items-center px-2', ALIGN[kind.align])}>
            {typeof content === 'string' ? <span className="truncate">{content}</span> : content}
          </span>
        );
        return (
          <div
            key={column.id}
            role="gridcell"
            id={cellId(uid, row, col)}
            aria-colindex={col + 2}
            aria-selected={isSelected}
            aria-readonly={locked || undefined}
            aria-invalid={problem !== null || undefined}
            data-row={row}
            data-col={col}
            {...sheetPart('cell')}
            className={cn(
              'group/cell relative min-w-0 cursor-cell select-none border-b border-r border-border-subtle bg-surface text-sm text-text-primary hover:bg-surface-hover',
              col < frozen && cn(frozenColumn(col, frozen), 'font-medium'),
              column.readOnly && 'bg-surface-inset text-text-secondary',
              found && 'bg-warning-bg hover:bg-warning-bg',
              problem !== null && 'bg-danger-callout text-danger-fg hover:bg-danger-callout',
              editing && 'z-[3]',
            )}
          >
            {changed?.has(cellKey(rowId, column.id)) && <span aria-hidden="true" data-sheet-changed="" className="sheet-cell-changed" />}
            {problem === null ? body : (
              <Tooltip content={problem} triggerClassName="block h-full min-w-0" placement="bottom">{body}</Tooltip>
            )}
            {problem !== null && (
              <>
                <span aria-hidden="true" className="absolute right-0 top-0 border-l-[7px] border-t-[7px] border-l-transparent border-t-danger" />
                <span className="sr-only">Error: {problem}</span>
              </>
            )}
            {kind.edit === 'toggle' && <span className="sr-only">{text || 'No'}</span>}
            {band && (
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0 border-primary',
                  isSelected && !isActive && 'bg-primary/10',
                  isFilling && 'border-dashed',
                  bandEdges(band, col),
                )}
              />
            )}
            {isActive && <span aria-hidden="true" data-sheet-active="" className="pointer-events-none absolute inset-0 border-2 border-primary" />}
            {here && here.length > 0 && <SheetPeerMark peers={here} inside={row === 0} corner={kind.align === 'left' ? 'right' : 'left'} />}
            {col === handleCol && !editing && (
              <span
                aria-hidden="true"
                title="Drag down to fill"
                {...sheetPart('fill')}
                className={cn(
                  'absolute bottom-0 right-0 z-[1] size-2 cursor-crosshair touch-none border-l border-t border-surface bg-primary',
                  // A finger gets room round it; drawn that big it would cover the value.
                  'pointer-coarse:size-2.5 pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 pointer-coarse:after:content-[""]',
                )}
              />
            )}
            {editing?.origin === 'cell' && (
              <SheetCellEditor edit={editing} column={column} label={`${column.title}, row ${row + 1}`} commands={commands} onText={onText} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function bandEdges(band: SheetBand, col: number): string {
  return cn(band.top && 'border-t', band.bottom && 'border-b', col === band.left && 'border-l', col === band.right && 'border-r');
}

const sameBand = (a: SheetBand | null, b: SheetBand | null) => a === b
  || (a !== null && b !== null && a.left === b.left && a.right === b.right && a.top === b.top && a.bottom === b.bottom);

export const SheetRow = memo(SheetRowView, (was, is) => (Object.keys(is) as (keyof SheetRowProps)[]).every((prop) => (
  // The bands are worked out on every draw; the row cares what they say.
  prop === 'selected' || prop === 'filling' ? sameBand(was[prop], is[prop]) : was[prop] === is[prop]
)));
