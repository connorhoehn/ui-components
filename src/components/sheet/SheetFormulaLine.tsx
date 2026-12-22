// src/components/sheet/SheetFormulaLine.tsx
//
// The thin line above the grid: which cell is active, and what was typed into
// it (the formula, where the cell itself shows the result). Typing here is the
// same edit as typing in the cell.

import { Input } from '../forms/Input';
import { T } from '../shared/Text';
import { endsEdit, finishEdit, SHEET_LINE } from './SheetCellEditor';
import type { SheetCommands } from './useSheetCommands';

export interface SheetFormulaLineProps {
  /** "Headcount 3"; empty while no cell is active. */
  place: string;
  text: string;
  locked: boolean;
  commands: SheetCommands;
  /** The field took the keyboard: an edit of the active cell starts, or moves here from the cell. */
  onEnter: () => void;
  onText: (text: string) => void;
}

export function SheetFormulaLine({ place, text, locked, commands, onEnter, onText }: SheetFormulaLineProps) {
  return (
    <div className="flex h-8 items-center border-b border-border bg-surface">
      <T size="xs" weight="medium" tone="secondary" truncate className="w-36 shrink-0 px-2 @max-[30rem]:w-24" data-testid="sheet-place">{place}</T>
      <span aria-hidden="true" className="border-l border-border px-2 font-code text-xs italic text-text-tertiary">fx</span>
      <Input
        size="sm"
        value={text}
        readOnly={locked}
        disabled={place === ''}
        aria-label={place === '' ? 'Cell content' : `Content of ${place}`}
        autoComplete="off"
        spellCheck={false}
        {...{ [SHEET_LINE]: '' }}
        data-testid="sheet-line"
        onFocus={onEnter}
        onChange={(event) => onText(event.target.value)}
        onKeyDown={(event) => { finishEdit(event, commands); }}
        onBlur={(event) => { if (endsEdit(event)) commands.commitEdit(); }}
        className="h-full min-w-0 flex-1 rounded-none border-0 bg-surface px-1 text-sm focus:ring-0 pointer-coarse:text-base"
      />
    </div>
  );
}
