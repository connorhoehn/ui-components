// src/components/sheet/useSheetKeys.ts
//
// The keyboard, as people know it from Excel and Google Sheets. The grid itself
// holds focus and points at the active cell, so these run on the grid alone; a
// cell being typed into has its own field and its own keys (`SheetCellEditor`).
//
// Tab moves along the row, as in a spreadsheet, which would leave no way out by
// keyboard. Two ways are kept: Tab at the last cell and Shift+Tab at the first
// leave the grid, and Escape makes the next Tab leave from anywhere.

import { useRef, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { kindOf } from './columnKinds';
import { cellSource, type SheetSurface } from './sheetEdits';
import { cellsIn, clamp, HEADER_ROW, jumpFrom, type SheetPoint } from './sheetRange';
import type { SheetCommands } from './useSheetCommands';
import type { SheetSelection } from './useSheetSelection';

export interface SheetKeysHost {
  surface: SheetSurface;
  selection: SheetSelection;
  commands: SheetCommands;
  /** Rows a Page Up or Page Down moves. */
  pageRows: number;
  say: (message: string) => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onFind: () => void;
  /** Opens the menu of the active column's header, or of the active row. */
  onOpenMenu: (point: SheetPoint) => void;
  onRename: (colId: string) => void;
  onResize: (col: number, by: 1 | -1) => void;
}

const ARROWS: Record<string, { row: -1 | 0 | 1; col: -1 | 0 | 1 }> = {
  ArrowUp: { row: -1, col: 0 },
  ArrowDown: { row: 1, col: 0 },
  ArrowLeft: { row: 0, col: -1 },
  ArrowRight: { row: 0, col: 1 },
};

/** A key an input method or a dead accent starts with: the text it makes comes later. */
const COMPOSING_KEYS = new Set(['Process', 'Dead', 'Unidentified']);

export function useSheetKeys(host: SheetKeysHost): (event: KeyboardEvent<HTMLElement>) => void {
  const { surface, selection, commands, pageRows, say, onUndo, onRedo, onFind, onOpenMenu, onRename, onResize } = host;
  const leaving = useRef(false);

  return (event) => {
    // A key pressed in a cell's own field, a menu button or a chip is not the grid's.
    if (event.target !== event.currentTarget) return;
    const { active, ends, rect } = selection;
    if (!active) return;
    const { snapshot, rowIds } = surface;
    const { columns } = snapshot;
    const last = { row: rowIds.length - 1, col: columns.length - 1 };
    // AltGr, which types @ and [ on many keyboards, also reports Ctrl.
    const command = (event.metaKey || event.ctrlKey) && !event.getModifierState('AltGraph');
    const { key, shiftKey } = event;
    const take = () => event.preventDefault();
    const onHeader = active.row === HEADER_ROW;

    if (key !== 'Tab' && key !== 'Shift') leaving.current = false;

    const move = (point: SheetPoint) => {
      take();
      const to = { row: clamp(point.row, HEADER_ROW, last.row), col: clamp(point.col, 0, last.col) };
      if (shiftKey && !onHeader) selection.extendTo(to);
      else commands.goTo(to);
    };

    const arrow = ARROWS[key];
    if (arrow) {
      if (event.altKey) {
        if (arrow.col !== 0) {
          take();
          onResize(active.col, arrow.col);
        } else if (onHeader && arrow.row === 1) {
          take();
          onOpenMenu(active);
        }
        return;
      }
      // Shift moves the far end of the range; the active cell stays where it is.
      const from = shiftKey && ends ? ends.to : active;
      if (!command || onHeader) return move({ row: from.row + arrow.row, col: from.col + arrow.col });
      const filled = (point: SheetPoint) => cellSource(surface, rowIds[point.row], columns[point.col].id) !== '';
      return move(arrow.col !== 0
        ? { row: from.row, col: jumpFrom(from.col, arrow.col, columns.length, (col) => filled({ row: from.row, col })) }
        : { row: jumpFrom(from.row, arrow.row || 1, rowIds.length, (row) => filled({ row, col: from.col })), col: from.col });
    }

    if (command) {
      switch (key.toLowerCase()) {
        case 'a':
          take();
          return selection.selectRange({ row: 0, col: 0 }, last, onHeader ? undefined : active);
        case 'd':
          take();
          return commands.fillRange();
        case 'f':
          // Most rows are not in the page, so the browser's own Find would miss them.
          take();
          return onFind();
        case 'z':
          take();
          return shiftKey ? onRedo?.() : onUndo?.();
        case 'y':
          take();
          return onRedo?.();
        case 'home':
          return move({ row: 0, col: 0 });
        case 'end':
          return move(last);
        case ' ':
          take();
          return selection.selectRange({ row: 0, col: active.col }, { row: last.row, col: active.col }, onHeader ? undefined : active);
        default:
          // Copy, cut and paste arrive as clipboard events; the rest is the browser's.
          return;
      }
    }

    const from = shiftKey && ends ? ends.to : active;
    switch (key) {
      case 'Home':
        return move({ row: from.row, col: 0 });
      case 'End':
        return move({ row: from.row, col: last.col });
      case 'PageUp':
        return move({ row: Math.max(0, from.row - pageRows), col: from.col });
      case 'PageDown':
        return move({ row: from.row + pageRows, col: from.col });
      case 'Tab': {
        const step = shiftKey ? -1 : 1;
        const several = rect !== null && cellsIn(rect) > 1;
        const edge = shiftKey ? active.row <= 0 && active.col === 0 : active.row === last.row && active.col === last.col;
        if (leaving.current || onHeader || (edge && !several)) return;
        take();
        return commands.advance('row', step);
      }
      case 'Escape':
        if (rect && cellsIn(rect) > 1) return commands.goTo(active);
        leaving.current = true;
        return say('Press Tab to leave the sheet');
      case 'ContextMenu':
        take();
        return onOpenMenu(active);
      case 'F10':
        if (!shiftKey) return;
        take();
        return onOpenMenu(active);
      case 'F2':
        take();
        return onHeader ? onRename(columns[active.col].id) : commands.startEdit(active);
      case 'Enter':
        take();
        if (onHeader) return onOpenMenu(active);
        if (shiftKey) return commands.advance('col', -1);
        return kindOf(columns[active.col]).edit === 'toggle' ? commands.toggle(active) : commands.startEdit(active);
      case 'Delete':
      case 'Backspace':
        take();
        return commands.clear();
      case ' ':
        if (onHeader) {
          take();
          return onOpenMenu(active);
        }
        if (shiftKey) {
          take();
          return selection.selectRange({ row: active.row, col: 0 }, { row: active.row, col: last.col }, active);
        }
        if (kindOf(columns[active.col]).edit === 'toggle') {
          take();
          return commands.toggle(active);
        }
        break;
      default:
    }

    if (onHeader || kindOf(columns[active.col]).edit === 'toggle') return;
    if (COMPOSING_KEYS.has(key)) {
      // Drawn and focused before the key lands, so the composition starts in the field.
      flushSync(() => commands.startEdit(active, { text: '', replace: true }));
      return;
    }
    if (key.length !== 1) return;
    take();
    commands.startEdit(active, { text: key, replace: true });
  };
}
