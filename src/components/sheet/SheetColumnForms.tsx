// src/components/sheet/SheetColumnForms.tsx
//
// The two small forms that open at a column's header: its filter, and the list
// of a choice column. Both are the library's `PopoverForm`, beside the column
// they are about, with the sheet still in view.

import { useState, type RefObject } from 'react';
import { Checkbox } from '../forms/Checkbox';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';
import { PopoverField, PopoverForm } from '../shared/PopoverForm';
import TagEditor from '../shared/TagEditor';
import { T } from '../shared/Text';
import { kindOf, readNumber, valueToText, type SheetFilterChoice } from './columnKinds';
import { filterChoiceOf } from './sheetFilters';
import type { SheetColumn, SheetFilter } from './sheetTypes';

interface ColumnFormProps {
  column: SheetColumn;
  anchor: RefObject<HTMLElement | null>;
  onClose: () => void;
}

/** The value the form's field holds as the filter's, or undefined when it is not filled in. */
function filterValue(input: SheetFilterChoice['input'], text: string, picked: string[]): SheetFilter['value'] {
  switch (input) {
    case 'choices': return picked.length > 0 ? picked : undefined;
    case 'number': return readNumber(text) ?? undefined;
    default: return text.trim() || undefined;
  }
}

export function SheetFilterForm({ column, anchor, current, onApply, onClose }: ColumnFormProps & {
  /** The column's filter, to change it. */
  current?: SheetFilter;
  onApply: (filter: SheetFilter) => void;
}) {
  const { filters } = kindOf(column);
  const [at, setAt] = useState(() => Math.max(0, filters.indexOf((current && filterChoiceOf(column, current)) ?? filters[0])));
  const [text, setText] = useState(() => (current === undefined || Array.isArray(current.value) ? '' : valueToText(current.value ?? null)));
  const [picked, setPicked] = useState<string[]>(() => (Array.isArray(current?.value) ? current.value : []));
  const choice = filters[at];
  const value = choice.input === 'none' ? choice.value : filterValue(choice.input, text, picked);
  const ready = choice.input === 'none' || value !== undefined;

  return (
    <PopoverForm
      open
      anchor={anchor}
      title={`Filter ${column.title}`}
      submitLabel="Apply"
      submitDisabled={!ready}
      onSubmit={() => {
        onApply(value === undefined ? { colId: column.id, op: choice.op } : { colId: column.id, op: choice.op, value });
        onClose();
      }}
      onClose={onClose}
      width="sm"
      data-testid="sheet-filter-form"
    >
      <Select
        size="sm"
        aria-label="Condition"
        value={String(at)}
        options={filters.map((option, index) => ({ value: String(index), label: option.label }))}
        onChange={(event) => setAt(Number(event.target.value))}
      />
      {choice.input === 'choices' && (
        <div role="group" aria-label="Choices" className="uic-menu-group-scroll flex flex-col gap-1.5">
          {(column.choices ?? []).map((option) => (
            <label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-text-primary">
              <Checkbox
                checked={picked.includes(option)}
                onChange={(on) => setPicked((was) => (on ? [...was, option] : was.filter((other) => other !== option)))}
              />
              {option}
            </label>
          ))}
          {(column.choices ?? []).length === 0 && <T size="xs" tone="tertiary">This column has no choices yet</T>}
        </div>
      )}
      {(choice.input === 'text' || choice.input === 'number' || choice.input === 'date') && (
        <Input
          size="sm"
          type={choice.input === 'date' ? 'date' : 'text'}
          inputMode={choice.input === 'number' ? 'decimal' : undefined}
          aria-label="Value"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      )}
    </PopoverForm>
  );
}

export function SheetChoicesForm({ column, anchor, onSave, onClose }: ColumnFormProps & { onSave: (choices: string[]) => void }) {
  const [choices, setChoices] = useState(column.choices ?? []);
  return (
    <PopoverForm
      open
      anchor={anchor}
      title={`Choices of ${column.title}`}
      submitLabel="Save"
      onSubmit={() => {
        onSave(choices);
        onClose();
      }}
      onClose={onClose}
      data-testid="sheet-choices-form"
    >
      <PopoverField label="Choices" hint="Press Enter after each one">
        <TagEditor value={choices} onChange={setChoices} lowercase={false} placeholder="Add a choice" />
      </PopoverField>
    </PopoverForm>
  );
}
