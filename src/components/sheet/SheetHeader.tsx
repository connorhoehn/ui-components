// src/components/sheet/SheetHeader.tsx
//
// The header row: each column's title, its sort and filter marks, its menu and
// the handle that sets its width. A title is renamed where it stands.

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { DropdownMenu, type DropdownMenuSection } from '../shared/DropdownMenu';
import { Input } from '../forms/Input';
import { ArrowUpIcon, ChevronIcon, FilterIcon, LockIcon } from '../ui/Icons';
import { cn } from '../../lib/cn';
import { cellId, frozenColumn, type SheetBand } from './SheetRow';
import { sheetPart } from './sheetParts';
import { HEADER_ROW } from './sheetRange';
import type { SheetColumn, SheetView } from './sheetTypes';

export interface SheetHeaderProps {
  uid: string;
  columns: readonly SheetColumn[];
  /** How many columns stay while the rest scrolls. */
  frozen: number;
  height: number;
  view: SheetView;
  readOnly: boolean;
  /** The active header's column, else -1. */
  activeCol: number;
  selected: Pick<SheetBand, 'left' | 'right'> | null;
  /** The column whose title is being typed. */
  renaming: string | null;
  menuFor: (column: SheetColumn) => DropdownMenuSection[];
  onRenamed: (column: SheetColumn, title: string | null) => void;
  onResizeStart: (col: number, event: ReactPointerEvent<HTMLElement>) => void;
  onResizeToFit: (col: number) => void;
}

const SORT_NAME = { asc: 'ascending', desc: 'descending' } as const;

export function SheetHeader({
  uid, columns, frozen, height, view, readOnly, activeCol, selected, renaming, menuFor, onRenamed, onResizeStart, onResizeToFit,
}: SheetHeaderProps) {
  return (
    <div role="row" aria-rowindex={1} className="grid grid-cols-(--sheet-columns)" style={{ height }}>
      <div
        role="columnheader"
        aria-colindex={1}
        data-row={HEADER_ROW}
        data-col={0}
        {...sheetPart('corner')}
        className="sticky left-0 z-[2] cursor-pointer border-b border-r border-border bg-surface-panel hover:bg-surface-hover"
      >
        <span className="sr-only">Row number. Press to select everything</span>
      </div>
      {columns.map((column, col) => {
        const sortedAt = view.sort.findIndex((sort) => sort.colId === column.id);
        const sort = view.sort[sortedAt];
        const filtered = view.filters.some((filter) => filter.colId === column.id);
        const isActive = col === activeCol;
        return (
          <div
            key={column.id}
            role="columnheader"
            id={cellId(uid, HEADER_ROW, col)}
            aria-colindex={col + 2}
            // ARIA allows one sorted column; a second one shows its number.
            aria-sort={sortedAt === 0 ? SORT_NAME[sort.dir] : undefined}
            data-row={HEADER_ROW}
            data-col={col}
            data-sheet-column={column.id}
            {...sheetPart('header')}
            className={cn(
              'group relative flex min-w-0 select-none items-center gap-1 border-b border-r border-border bg-surface-panel pl-2 pr-1.5',
              'text-xs font-semibold text-text-secondary hover:bg-surface-hover',
              col < frozen && frozenColumn(col, frozen),
              selected && col >= selected.left && col <= selected.right && 'bg-surface-emphasis text-text-primary',
            )}
          >
            {renaming === column.id
              ? <TitleField column={column} onDone={(title) => onRenamed(column, title)} />
              : <span className="min-w-0 truncate" title={column.title}>{column.title}</span>}
            {column.readOnly && !readOnly && <LockIcon size={12} className="shrink-0 text-text-tertiary" aria-label="Read only" />}
            {sort && (
              <span className="flex shrink-0 items-center text-primary-fg" aria-hidden="true">
                <ArrowUpIcon size={12} className={sort.dir === 'desc' ? 'rotate-180' : undefined} />
                {view.sort.length > 1 && sortedAt + 1}
              </span>
            )}
            {filtered && (
              <span className="flex shrink-0 text-primary-fg">
                <FilterIcon size={12} />
                <span className="sr-only">, filtered</span>
              </span>
            )}
            <span
              // Over the title's end while the header is pointed at, so a title has the whole width the rest of the time.
              className={cn(
                'absolute right-1.5 flex rounded bg-surface-hover opacity-0 group-hover:opacity-100 has-[[aria-expanded=true]]:opacity-100',
                'pointer-coarse:static pointer-coarse:ml-auto pointer-coarse:bg-transparent pointer-coarse:opacity-100',
                isActive && 'opacity-100',
              )}
              onMouseDown={(event) => event.preventDefault()}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            >
              <DropdownMenu
                trigger={<ChevronIcon size={14} />}
                triggerLabel={`${column.title} column menu`}
                triggerVariant="link"
                triggerClassName="h-5 w-5 p-0"
                triggerTabIndex={-1}
                triggerAttributes={{ 'data-sheet-column-menu': String(col) }}
                sections={menuFor(column)}
                align="end"
                data-testid="sheet-column-menu"
              />
            </span>
            {isActive && <span aria-hidden="true" data-sheet-active="" className="pointer-events-none absolute inset-0 border-2 border-primary" />}
            <span
              // For the pointer alone: Alt with the arrow keys sets the width of the active column.
              aria-hidden="true"
              title="Drag to resize, double-click to fit"
              data-sheet-resize={column.id}
              onPointerDown={(event) => onResizeStart(col, event)}
              onClick={(event) => event.stopPropagation()}
              onDoubleClick={() => onResizeToFit(col)}
              className="absolute inset-y-0 right-0 z-[1] w-1.5 cursor-col-resize touch-none hover:bg-primary/40 active:bg-primary pointer-coarse:w-3"
            />
          </div>
        );
      })}
    </div>
  );
}

function TitleField({ column, onDone }: { column: SheetColumn; onDone: (title: string | null) => void }) {
  const field = useRef<HTMLInputElement>(null);
  const done = useRef(false);
  const finish = (title: string | null) => {
    if (done.current) return;
    done.current = true;
    onDone(title);
  };
  useEffect(() => { field.current?.focus(); field.current?.select(); }, []);
  return (
    <Input
      ref={field}
      size="sm"
      defaultValue={column.title}
      aria-label={`Rename ${column.title}`}
      data-testid="sheet-column-title"
      className="absolute inset-0 z-[1] h-full rounded-none border-2 border-primary bg-surface px-1.5 focus:border-primary focus:ring-0 pointer-coarse:text-base"
      onPointerDown={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
      onBlur={(event) => finish(event.target.value.trim())}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter') finish(event.currentTarget.value.trim());
        else if (event.key === 'Escape') finish(null);
        else return;
        event.preventDefault();
      }}
    />
  );
}
