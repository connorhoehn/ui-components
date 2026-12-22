// src/components/sheet/sheetMenus.tsx
//
// What the column menu and the row menu offer. A reader still sorts and
// filters: that is their own view and changes nothing for anyone.

import type { DropdownMenuItem, DropdownMenuSection } from '../shared/DropdownMenu';
import { ArrowUpIcon, ChevronIcon, CloseIcon, EditIcon, FilterIcon, ListIcon, SlidersIcon, TrashIcon } from '../ui/Icons';
import { COLUMN_KINDS, COLUMN_TYPES, kindOf } from './columnKinds';
import type { SheetColumn, SheetColumnType, SheetSort, SheetView } from './sheetTypes';

const ICON = 14;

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
  const seeing: DropdownMenuItem[] = (['asc', 'desc'] as const).map((way) => ({
    label: sortLabels[way],
    icon: <ArrowUpIcon size={ICON} className={way === 'desc' ? 'rotate-180' : undefined} />,
    active: dir === way,
    onSelect: () => act.sort({ colId: column.id, dir: way }),
  }));
  if (dir) seeing.push({ label: 'Clear sort', icon: <CloseIcon size={ICON} />, onSelect: () => act.sort(null) });
  seeing.push({ label: filtered ? 'Change filter' : 'Filter', icon: <FilterIcon size={ICON} />, onSelect: act.filter });
  if (filtered) seeing.push({ label: 'Clear filter', icon: <CloseIcon size={ICON} />, onSelect: act.clearFilter });
  if (readOnly) return [{ items: seeing }];

  const inserting: DropdownMenuItem[] = [
    { label: 'Insert column left', icon: <ChevronIcon size={ICON} dir="left" />, onSelect: () => act.insert('left') },
    { label: 'Insert column right', icon: <ChevronIcon size={ICON} dir="right" />, onSelect: () => act.insert('right') },
  ];
  if (column.readOnly) return [{ items: seeing }, { items: inserting }];

  const shaping: DropdownMenuItem[] = [
    { label: 'Rename', icon: <EditIcon size={ICON} />, trailing: 'F2', onSelect: act.rename },
    {
      label: 'Change type',
      icon: <SlidersIcon size={ICON} />,
      submenu: [{
        items: COLUMN_TYPES.map((type) => ({
          label: COLUMN_KINDS[type].label,
          checked: type === column.type,
          onSelect: () => { if (type !== column.type) act.changeType(type); },
        })),
      }],
    },
  ];
  if (kindOf(column).edit === 'choices') shaping.push({ label: 'Edit choices', icon: <ListIcon size={ICON} />, onSelect: act.editChoices });
  return [
    { items: seeing },
    { items: shaping },
    { items: inserting },
    {
      items: [{
        label: 'Delete column',
        icon: <TrashIcon size={ICON} />,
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
        { label: `Insert ${rows} above`, icon: <ChevronIcon size={ICON} dir="up" />, onSelect: () => act.insert('above') },
        { label: `Insert ${rows} below`, icon: <ChevronIcon size={ICON} />, onSelect: () => act.insert('below') },
      ],
    },
    { items: [{ label: `Delete ${rows}`, icon: <TrashIcon size={ICON} />, danger: true, onSelect: act.remove }] },
  ];
}
