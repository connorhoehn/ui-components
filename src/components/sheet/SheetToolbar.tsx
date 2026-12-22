// src/components/sheet/SheetToolbar.tsx
//
// The one row above the grid: Find, what the view is sorted and filtered by as
// removable chips, and "Apply for everyone". The chips scroll sideways rather
// than wrap, so the row is one row at any width.

import type { Ref } from 'react';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { RedoIcon, UndoIcon } from '../ui/Icons';
import Chip from '../shared/Chip';
import { SearchInput } from '../shared/SearchInput';
import { filterLabel, sortLabel } from './sheetFilters';
import type { SheetColumn, SheetView } from './sheetTypes';

export interface SheetToolbarProps {
  ref?: Ref<HTMLDivElement>;
  columns: readonly SheetColumn[];
  view: SheetView;
  onViewChange: (view: SheetView) => void;
  /** Enter or Down in the Find field: on to the first match. */
  onLeaveFind: () => void;
  onApplyForEveryone?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
}

export function SheetToolbar({ ref, columns, view, onViewChange, onLeaveFind, onApplyForEveryone, onUndo, onRedo }: SheetToolbarProps) {
  const column = (id: string) => columns.find((candidate) => candidate.id === id);
  const sorts = view.sort.flatMap((sort) => {
    const of = column(sort.colId);
    return of ? [{ key: `sort-${sort.colId}`, label: sortLabel(of, sort), rest: { ...view, sort: view.sort.filter((other) => other !== sort) } }] : [];
  });
  const filters = view.filters.flatMap((filter, at) => {
    const of = column(filter.colId);
    return of ? [{ key: `filter-${filter.colId}-${at}`, label: filterLabel(of, filter), rest: { ...view, filters: view.filters.filter((other) => other !== filter) } }] : [];
  });
  return (
    <div ref={ref} role="group" aria-label="Find and filter" className="flex items-center gap-2 border-b border-border bg-surface px-2 py-1.5">
      <SearchInput
        className="w-44 shrink-0 @max-[30rem]:w-32"
        value={view.query}
        onChange={(query) => onViewChange({ ...view, query })}
        placeholder="Find"
        aria-label="Find in the sheet"
        data-testid="sheet-find"
        onKeyDown={(event) => {
          if (event.key !== 'Enter' && event.key !== 'ArrowDown') return;
          event.preventDefault();
          onLeaveFind();
        }}
      />
      <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none]">
        {[...sorts, ...filters].map(({ key, label, rest }) => (
          <Chip key={key} size="sm" tone="info" className="shrink-0 whitespace-nowrap" onRemove={() => onViewChange(rest)} removeLabel={`Remove: ${label}`}>
            {label}
          </Chip>
        ))}
      </div>
      {/* An order can become the sheet's own; rows left out by a filter are only hidden from this person. */}
      {onApplyForEveryone && view.sort.length > 0 && (
        <Button size="sm" variant="secondary" className="shrink-0" onClick={onApplyForEveryone} data-testid="sheet-apply">Apply for everyone</Button>
      )}
      {onUndo && <IconButton size="sm" variant="ghost" aria-label="Undo" title="Undo" icon={<UndoIcon size={16} />} onClick={onUndo} />}
      {onRedo && <IconButton size="sm" variant="ghost" aria-label="Redo" title="Redo" icon={<RedoIcon size={16} />} onClick={onRedo} />}
    </div>
  );
}
