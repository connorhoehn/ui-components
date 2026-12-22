// src/components/sheet/sheetMenus.ts
//
// What the column menu and the row menu offer. A reader still sorts and
// filters: that is their own view and changes nothing for anyone.

import type { DropdownMenuItem, DropdownMenuSection } from '../shared/DropdownMenu';
import { COLUMN_KINDS, COLUMN_TYPES, kindOf } from './columnKinds';
import type { SheetColumn, SheetColumnType, SheetSort, SheetView } from './sheetTypes';

export interface ColumnMenuActions {
  sort: (sort: SheetSort | null) => void;
  filter: () => void;
  clearFilter: () => void;
  rename: () => void;
  changeType: (type: SheetColumnType) => void;
  editChoices: () => void;
  insert: (side: 'left' | 'right') => void;
  remove: () => void;
}

export function columnMenu(column: SheetColumn, view: SheetView, readOnly: boolean, act: ColumnMenuActions): DropdownMenuSection[] {
  const { sortLabels } = kindOf(column);
  const dir = view.sort.find((sort) => sort.colId === column.id)?.dir;
  const filtered = view.filters.some((filter) => filter.colId === column.id);
  const sorting = (['asc', 'desc'] as const).map((way): DropdownMenuItem => ({
    label: sortLabels[way],
    checked: dir === way,
    onSelect: () => act.sort(dir === way ? null : { colId: column.id, dir: way }),
  }));
  const seeing: DropdownMenuItem[] = [...sorting, { label: filtered ? 'Change filter' : 'Filter', onSelect: act.filter }];
  if (filtered) seeing.push({ label: 'Clear filter', onSelect: act.clearFilter });
  if (readOnly) return [{ items: seeing }];

  const inserting: DropdownMenuItem[] = [
    { label: 'Insert column left', onSelect: () => act.insert('left') },
    { label: 'Insert column right', onSelect: () => act.insert('right') },
  ];
  if (column.readOnly) return [{ items: seeing }, { items: inserting }];

  const shaping: DropdownMenuItem[] = [
    { label: 'Rename', trailing: 'F2', onSelect: act.rename },
    {
      label: 'Change type',
      submenu: [{
        items: COLUMN_TYPES.map((type) => ({
          label: COLUMN_KINDS[type].label,
          checked: type === column.type,
          onSelect: () => { if (type !== column.type) act.changeType(type); },
        })),
      }],
    },
  ];
  if (kindOf(column).edit === 'choices') shaping.push({ label: 'Edit choices', onSelect: act.editChoices });
  return [
    { items: seeing },
    { items: shaping },
    { items: inserting },
    {
      items: [{
        label: 'Delete column',
        danger: true,
        confirm: { question: `Delete ${column.title}?`, confirmLabel: 'Delete', tone: 'destructive' },
        onSelect: act.remove,
      }],
    },
  ];
}

export interface RowMenuActions {
  insert: (side: 'above' | 'below') => void;
  remove: () => void;
}

/** `count` is how many rows the selection spans; the menu acts on all of them. */
export function rowMenu(count: number, act: RowMenuActions): DropdownMenuSection[] {
  const rows = count === 1 ? 'row' : `${count.toLocaleString()} rows`;
  return [
    {
      items: [
        { label: `Insert ${rows} above`, onSelect: () => act.insert('above') },
        { label: `Insert ${rows} below`, onSelect: () => act.insert('below') },
      ],
    },
    { items: [{ label: `Delete ${rows}`, danger: true, onSelect: act.remove }] },
  ];
}
