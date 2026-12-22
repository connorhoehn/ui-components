// src/components/sheet/columnKinds.tsx
//
// What each column type knows: how text typed or pasted into it is read, how a
// value is shown and copied, what makes a value wrong for it, which filters it
// offers, and how a cell of it is edited. One entry per type, so a new type is
// one more entry here and nothing else in the grid asks which type a column is.

import type { ReactNode } from 'react';
import { localDateKey, parseIsoDateLocal } from '../../lib/dateOnly';
import Chip from '../shared/Chip';
import type { ChipTone } from '../shared/Chip';
import { CheckIcon } from '../ui/Icons';
import { cn } from '../../lib/cn';
import { sheetPart } from './sheetParts';
import type { SheetColumn, SheetColumnType, SheetFilterOp, SheetValue } from './sheetTypes';

/** One condition a column's filter form offers. */
export interface SheetFilterChoice {
  op: SheetFilterOp;
  /** Reads after the column's title: "Headcount" + "is more than" + "5". */
  label: string;
  /** What the person fills in. `none` asks for nothing. */
  input: 'none' | 'text' | 'number' | 'date' | 'choices';
  /** The value itself, for a condition that asks for nothing but still compares. */
  value?: string;
}

export interface SheetColumnKind {
  label: string;
  /** Default width in pixels. */
  width: number;
  align: 'left' | 'right' | 'center';
  sortLabels: { asc: string; desc: string };
  filters: readonly SheetFilterChoice[];
  /** `text` types into the cell, `choices` picks from the column's list, `toggle` flips it in one press. */
  edit: 'text' | 'choices' | 'toggle';
  /** Text typed or pasted into the column. Text it cannot read comes back unchanged, and `problem` then names it. */
  parse(text: string, column: SheetColumn): SheetValue;
  /** The value as a person reads it. */
  format(value: SheetValue): string;
  /** Why the value does not belong in the column, or null. */
  problem(value: SheetValue, column: SheetColumn): string | null;
  /** The cell's drawing, when it is more than its text. */
  draw?(value: SheetValue, column: SheetColumn): ReactNode;
}

const EMPTY_FILTERS: readonly SheetFilterChoice[] = [
  { op: 'empty', label: 'is empty', input: 'none' },
  { op: 'not-empty', label: 'is not empty', input: 'none' },
];

const NUMBER_FORMAT = new Intl.NumberFormat(undefined, { maximumFractionDigits: 10 });
const DATE_FORMAT = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
/** Whether the viewer writes the day before the month, for a typed "3/4/2026". */
const DAY_FIRST = (() => {
  const order = DATE_FORMAT.formatToParts(new Date(2026, 0, 2)).map((part) => part.type);
  return order.indexOf('day') < order.indexOf('month');
})();

/**
 * "1,250", "$40", "12%", "1e3" and a ledger's "(30)" as numbers; null when the
 * text is not one. A comma only counts between thousands: "3,5" is three and a
 * half to half the world, so it stays text rather than becoming 35.
 */
export function readNumber(text: string): number | null {
  const bare = text.trim().replace(/[\s\u00a0]/g, '').replace(/^([-+]?[$€£¥]?)\((.+)\)$/, '$1-$2');
  const match = /^([-+]?)[$€£¥]?([-+]?(?:\d{1,3}(?:,\d{3})+(?:\.\d*)?|\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%?)$/i.exec(bare);
  if (!match) return null;
  const value = Number(`${match[1]}${match[2].replaceAll(',', '')}`);
  if (!Number.isFinite(value)) return null;
  return match[3] ? value / 100 : value;
}

/** A typed or pasted date as `YYYY-MM-DD`; null when the text is not one. */
export function readDate(text: string, today: Date = new Date()): string | null {
  const trimmed = text.trim();
  const iso = parseIsoDateLocal(/^\d{4}-\d{2}-\d{2}(T|$)/.test(trimmed) ? trimmed : null);
  if (iso) return localDateKey(iso);
  const numeric = /^(\d{1,4})[/.-](\d{1,2})[/.-](\d{1,4})$/.exec(trimmed);
  if (numeric) {
    const [a, b, c] = [Number(numeric[1]), Number(numeric[2]), Number(numeric[3])];
    if (numeric[1].length === 4) return dateKey(a, b, c);
    const year = numeric[3].length <= 2 ? 2000 + c : c;
    // A number above 12 can only be the day, whichever way the viewer writes dates.
    const dayFirst = a > 12 || (b <= 12 && DAY_FIRST);
    return dayFirst ? dateKey(year, b, a) : dateKey(year, a, b);
  }
  if (/\d/.test(trimmed) && /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i.test(trimmed)) {
    const spelled = new Date(/\b\d{4}\b/.test(trimmed) ? trimmed : `${trimmed} ${today.getFullYear()}`);
    if (!Number.isNaN(spelled.getTime())) return localDateKey(spelled);
  }
  return null;
}

function dateKey(year: number, month: number, day: number): string | null {
  const key = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return parseIsoDateLocal(key) ? key : null;
}

function readCheck(text: string): boolean | null {
  const word = text.trim().toLowerCase();
  if (['true', 'yes', 'y', 'x', '1', '✓'].includes(word)) return true;
  if (['false', 'no', 'n', '0'].includes(word)) return false;
  return null;
}

/** The value as plain text, the way it is typed, copied and shown in the formula line. */
export function valueToText(value: SheetValue): string {
  if (value === null) return '';
  if (typeof value === 'boolean') return value ? 'TRUE' : 'FALSE';
  return String(value);
}

const quoted = (value: SheetValue) => `“${valueToText(value)}”`;

// A choice keeps its colour by its place in the list, as a label does on a board.
const CHOICE_TONES: readonly ChipTone[] = ['info', 'success', 'caution', 'accent', 'neutral', 'warning', 'danger'];

export const COLUMN_KINDS: Record<SheetColumnType, SheetColumnKind> = {
  text: {
    label: 'Text',
    width: 160,
    align: 'left',
    sortLabels: { asc: 'Sort A to Z', desc: 'Sort Z to A' },
    filters: [
      { op: 'contains', label: 'contains', input: 'text' },
      { op: 'is', label: 'is', input: 'text' },
      { op: 'is-not', label: 'is not', input: 'text' },
      ...EMPTY_FILTERS,
    ],
    edit: 'text',
    parse: (text) => (text === '' ? null : text),
    // A formula may put a number in a text column.
    format: (value) => (typeof value === 'number' ? NUMBER_FORMAT.format(value) : valueToText(value)),
    problem: () => null,
  },
  number: {
    label: 'Number',
    width: 120,
    align: 'right',
    sortLabels: { asc: 'Sort smallest first', desc: 'Sort largest first' },
    filters: [
      { op: 'gt', label: 'is more than', input: 'number' },
      { op: 'lt', label: 'is less than', input: 'number' },
      { op: 'is', label: 'is', input: 'number' },
      { op: 'is-not', label: 'is not', input: 'number' },
      ...EMPTY_FILTERS,
    ],
    edit: 'text',
    parse: (text) => (text.trim() === '' ? null : (readNumber(text) ?? text)),
    format: (value) => (typeof value === 'number' ? NUMBER_FORMAT.format(value) : valueToText(value)),
    problem: (value) => (value === null || typeof value === 'number' ? null : `${quoted(value)} is not a number`),
  },
  date: {
    label: 'Date',
    width: 130,
    align: 'left',
    sortLabels: { asc: 'Sort oldest first', desc: 'Sort newest first' },
    filters: [
      { op: 'gt', label: 'is after', input: 'date' },
      { op: 'lt', label: 'is before', input: 'date' },
      { op: 'is', label: 'is on', input: 'date' },
      ...EMPTY_FILTERS,
    ],
    edit: 'text',
    parse: (text) => (text.trim() === '' ? null : (readDate(text) ?? text)),
    format: (value) => {
      const date = typeof value === 'string' && readDate(value) === value ? parseIsoDateLocal(value) : null;
      return date ? DATE_FORMAT.format(date) : valueToText(value);
    },
    problem: (value) => (value === null || (typeof value === 'string' && readDate(value) === value)
      ? null
      : `${quoted(value)} is not a date. Type it like 2026-03-04`),
  },
  choice: {
    label: 'Choice',
    width: 140,
    align: 'left',
    sortLabels: { asc: 'Sort A to Z', desc: 'Sort Z to A' },
    filters: [
      { op: 'one-of', label: 'is', input: 'choices' },
      { op: 'contains', label: 'contains', input: 'text' },
      ...EMPTY_FILTERS,
    ],
    edit: 'choices',
    parse: (text, column) => {
      const typed = text.trim();
      if (typed === '') return null;
      return column.choices?.find((choice) => choice.toLowerCase() === typed.toLowerCase()) ?? typed;
    },
    format: valueToText,
    problem: (value, column) => {
      const choices = column.choices ?? [];
      if (value === null || choices.includes(valueToText(value))) return null;
      return choices.length > 0
        ? `${quoted(value)} is not one of the choices: ${choices.join(', ')}`
        : `${quoted(value)} is not a choice yet. Add it from the column menu`;
    },
    draw: (value, column) => {
      const at = (column.choices ?? []).indexOf(valueToText(value));
      if (value === null || at < 0) return valueToText(value);
      return <Chip size="sm" tone={CHOICE_TONES[at % CHOICE_TONES.length]} className="max-w-full truncate">{valueToText(value)}</Chip>;
    },
  },
  check: {
    label: 'Checkbox',
    width: 96,
    align: 'center',
    sortLabels: { asc: 'Sort unticked first', desc: 'Sort ticked first' },
    filters: [
      { op: 'is', label: 'is ticked', input: 'none', value: 'true' },
      { op: 'is-not', label: 'is not ticked', input: 'none', value: 'true' },
    ],
    edit: 'toggle',
    parse: (text) => (text.trim() === '' ? null : (readCheck(text) ?? text)),
    format: (value) => (typeof value === 'boolean' ? (value ? 'Yes' : 'No') : valueToText(value)),
    problem: (value) => (value === null || typeof value === 'boolean' ? null : `${quoted(value)} is not yes or no`),
    draw: (value) => {
      if (value !== null && typeof value !== 'boolean') return valueToText(value);
      return (
        <span
          {...sheetPart('check')}
          aria-hidden="true"
          className={cn(
            'inline-flex size-4 items-center justify-center rounded-sm border pointer-coarse:size-5',
            value ? 'border-primary bg-primary text-on-primary' : 'border-border-emphasis bg-surface',
          )}
        >
          {value && <CheckIcon size={12} />}
        </span>
      );
    },
  },
};

export const COLUMN_TYPES = Object.keys(COLUMN_KINDS) as SheetColumnType[];

export function kindOf(column: SheetColumn): SheetColumnKind {
  return COLUMN_KINDS[column.type];
}

export function columnWidth(column: SheetColumn): number {
  return column.width ?? kindOf(column).width;
}

/** What typed or pasted text becomes in this column. A formula stays the text it is. */
export function readInput(column: SheetColumn, text: string): SheetValue {
  return text.startsWith('=') ? text : kindOf(column).parse(text, column);
}

