// src/components/sheet/SheetCellEditor.tsx
//
// The field a cell becomes while it is typed into. It covers the cell and grows
// to the right with its text, so a long value is not edited through a slot. A
// choice column's field also drops its list, filtered by what is typed.

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { InlinePopover } from '../shared/InlinePopover';
import { Input } from '../forms/Input';
import { cn } from '../../lib/cn';
import { kindOf } from './columnKinds';
import type { SheetColumn } from './sheetTypes';
import type { SheetCommands } from './useSheetCommands';
import type { SheetEdit } from './useSheetEditing';

/** On the formula line's field: moving there from the cell carries the edit along instead of ending it. */
export const SHEET_LINE = 'data-sheet-line';

/** Whether a field's blur ends the edit: not when the edit moves to the formula line, nor when the whole window lost focus. */
export function endsEdit(event: FocusEvent<HTMLInputElement>): boolean {
  const next = event.relatedTarget;
  if (next instanceof HTMLElement && next.hasAttribute(SHEET_LINE)) return false;
  return document.activeElement !== event.currentTarget;
}

/** The keys that finish an edit from any of its fields; true when the key was one of them. */
export function finishEdit(event: KeyboardEvent, commands: SheetCommands, commit = commands.commitEdit): boolean {
  if (event.nativeEvent.isComposing) return false;
  if (event.key === 'Escape') commands.cancelEdit();
  else if (event.key === 'Enter') commit({ along: 'col', by: event.shiftKey ? -1 : 1 });
  else if (event.key === 'Tab') commit({ along: 'row', by: event.shiftKey ? -1 : 1 });
  else return false;
  event.preventDefault();
  return true;
}

const ARROW_ADVANCE: Record<string, { along: 'row' | 'col'; by: 1 | -1 }> = {
  ArrowUp: { along: 'col', by: -1 },
  ArrowDown: { along: 'col', by: 1 },
  ArrowLeft: { along: 'row', by: -1 },
  ArrowRight: { along: 'row', by: 1 },
};

export interface SheetCellEditorProps {
  edit: SheetEdit;
  column: SheetColumn;
  /** "Headcount, row 3" */
  label: string;
  commands: SheetCommands;
  onText: (text: string) => void;
}

export function SheetCellEditor({ edit, column, label, commands, onText }: SheetCellEditorProps) {
  const field = useRef<HTMLInputElement>(null);
  const listId = useId();
  const picks = kindOf(column).edit === 'choices';
  const all = column.choices ?? [];
  // The whole list until something is typed: opening a cell that says "Analyst" is how you change it.
  const [typed, setTyped] = useState(edit.replace);
  const options = picks && typed ? all.filter((choice) => choice.toLowerCase().includes(edit.text.trim().toLowerCase())) : all;
  const [marked, setMarked] = useState(() => all.indexOf(edit.text));
  const open = picks && !edit.text.startsWith('=');
  const markedOption = open ? options[marked] ?? (typed && edit.text.trim() ? options[0] : undefined) : undefined;

  useEffect(() => {
    const input = field.current;
    if (!input) return;
    input.focus({ preventScroll: true });
    input.setSelectionRange(input.value.length, input.value.length);
  }, []);

  const commit: SheetCommands['commitEdit'] = (next) => {
    if (markedOption !== undefined) onText(markedOption);
    commands.commitEdit(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (finishEdit(event, commands, commit)) return;
    if (open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      if (options.length === 0) return;
      const from = markedOption === undefined ? -1 : options.indexOf(markedOption);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      return setMarked(from < 0 && step < 0 ? options.length - 1 : (from + step + options.length) % options.length);
    }
    const advance = ARROW_ADVANCE[event.key];
    // In a formula the arrows always move the caret: the text is being worked on, not entered.
    if (advance && edit.replace && !edit.text.startsWith('=')) {
      event.preventDefault();
      commit(advance);
    }
  };

  return (
    <>
      <Input
        ref={field}
        size="sm"
        value={edit.text}
        onChange={(event) => {
          setTyped(true);
          setMarked(-1);
          onText(event.target.value);
        }}
        onKeyDown={onKeyDown}
        onBlur={(event) => { if (endsEdit(event)) commands.commitEdit(); }}
        // A press inside the field places the caret; it must not reach the grid as a press on the cell.
        onPointerDown={(event) => event.stopPropagation()}
        aria-label={label}
        autoComplete="off"
        spellCheck={false}
        data-testid="sheet-cell-editor"
        {...(open ? {
          role: 'combobox',
          'aria-expanded': true,
          'aria-controls': listId,
          'aria-autocomplete': 'list' as const,
          'aria-activedescendant': markedOption === undefined ? undefined : `${listId}-${options.indexOf(markedOption)}`,
        } : {})}
        className={cn(
          'absolute left-0 top-0 z-[3] h-full w-auto min-w-full max-w-[24rem] rounded-none border-2 border-primary bg-surface px-1.5',
          'text-sm shadow-md [field-sizing:content] focus:border-primary focus:ring-0 pointer-coarse:text-base',
        )}
      />
      <InlinePopover
        trigger={field}
        open={open}
        // A press anywhere else. Escape is the field's own key and has ended the edit before this.
        onClose={() => commands.commitEdit()}
        offset={2}
        focusOnOpen="none"
        escapeScope="inside"
        trapFocus={false}
        panelRole="none"
        kind="menu"
        className="min-w-[10rem] rounded-lg p-1"
        data-testid="sheet-choices"
      >
        <div role="listbox" id={listId} aria-label={`${column.title} choices`} className="uic-menu-scroll">
          {options.map((choice, at) => (
            <div
              key={choice}
              role="option"
              id={`${listId}-${at}`}
              aria-selected={choice === markedOption}
              // Keeps the field focused through the press: its blur would save the half-typed text.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                onText(choice);
                commands.commitEdit();
                commands.focusGrid();
              }}
              className={cn(
                'flex cursor-pointer items-center rounded px-2 py-1.5 text-sm text-text-primary hover:bg-surface-hover pointer-coarse:py-2.5',
                choice === markedOption && 'bg-surface-hover',
              )}
            >
              {kindOf(column).draw?.(choice, column) ?? choice}
            </div>
          ))}
          {options.length === 0 && (
            <div className="px-2 py-1.5 text-xs text-text-tertiary">
              {all.length === 0 ? 'No choices yet. Add them from the column menu.' : 'Not one of the choices'}
            </div>
          )}
        </div>
      </InlinePopover>
    </>
  );
}
