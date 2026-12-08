// src/components/forms/InlineEditableText.tsx
//
// Text that reads as text until it is clicked, then edits in place, on one line or (multiline) several.
//
// For a value that belongs in a header line rather than a form — a deck's
// title, a board's name. A labelled `<Input>` in a header turns the header
// into a form, and a form is what people fill in; this keeps the value looking
// like what it is (a title) and makes editing it one click away.
//
// Enter or blur commits; Escape puts the old value back. Only a changed value
// is committed, and an empty one is refused when `required` — a title that
// was cleared by accident should not be the title.

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';
import { Input, type InputSize } from './Input';
import { Textarea } from './Textarea';

export interface InlineEditableTextProps {
  value: string;
  /** Called once per edit, with the committed value (trimmed). */
  onCommit: (value: string) => void;
  /** Accessible name, used as the edit button's and the input's label. */
  label: string;
  /** Shown in place of an empty value, and in the empty input. */
  placeholder?: string;
  maxLength?: number;
  /** An empty value is refused (the old one comes back). Default false. */
  required?: boolean;
  disabled?: boolean;
  size?: InputSize;
  /** `'title'` reads as a heading; `'muted'` as secondary text. */
  tone?: 'title' | 'muted';
  /**
   * While editing, size the input to its value (`field-sizing: content`)
   * instead of the Input's full width, so whatever sits after it on the row
   * — a status pill — stays beside the words rather than being pushed to the
   * row's end. The display state already sizes to its text.
   */
  fitContent?: boolean;
  /**
   * Measure exactly like the text it stands in for (a page title inside its
   * heading): no padding, border or control height on the display or the
   * input, so the editable title takes the read-only title's width, shows in
   * full when there is room, truncates only when there is not, and does not
   * make its row taller. A hover tint and an underline mark it editable; the
   * input sizes to its value (`field-sizing: content`), capped at its
   * container. Default false keeps the padded look. Since 2.554.1.
   */
  bare?: boolean;
  /**
   * Edit in a growing multi-line box (a note, a description). Enter adds a
   * line; Cmd/Ctrl+Enter or blur saves; Escape puts the old value back. The
   * display keeps the line breaks and wraps instead of truncating. Default
   * false: one line, Enter saves. Since 2.553.0.
   */
  multiline?: boolean;
  /** Multi-line only: the box's starting height in rows. Default 3. */
  rows?: number;
  className?: string;
  'data-testid'?: string;
}

const TONE: Record<'title' | 'muted', string> = {
  title: 'text-[14px] font-semibold text-text-primary',
  muted: 'text-[12px] text-text-secondary',
};

export function InlineEditableText({
  value,
  onCommit,
  label,
  placeholder,
  maxLength,
  required = false,
  disabled = false,
  size = 'sm',
  tone = 'title',
  fitContent = false,
  bare = false,
  multiline = false,
  rows = 3,
  className,
  'data-testid': testId = 'inline-editable-text',
}: InlineEditableTextProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // Enter and Escape end the edit from the keyboard: the input unmounts and
  // focus would fall to <body>, dropping a keyboard user out of the page.
  // Send it back to the button instead. A blur (Tab or a click elsewhere)
  // already put focus where the user wanted it, so it is left alone.
  const refocusRef = useRef(false);

  useEffect(() => {
    if (!editing) setDraft(value);
  }, [value, editing]);

  useEffect(() => {
    if (editing) (multiline ? areaRef.current : inputRef.current)?.select();
    else if (refocusRef.current) {
      refocusRef.current = false;
      buttonRef.current?.focus();
    }
  }, [editing]);

  const commit = () => {
    setEditing(false);
    const next = draft.trim();
    if (required && !next) { setDraft(value); return; }
    if (next !== value) onCommit(next);
  };

  if (editing && multiline) {
    return (
      <Textarea
        ref={areaRef}
        rows={rows}
        autoResize
        value={draft}
        aria-label={label}
        placeholder={placeholder}
        maxLength={maxLength}
        autoFocus
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event: KeyboardEvent<HTMLTextAreaElement>) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) { event.preventDefault(); refocusRef.current = true; commit(); }
          if (event.key === 'Escape') { event.preventDefault(); refocusRef.current = true; setDraft(value); setEditing(false); }
        }}
        className={cn('min-w-0', className)}
        data-testid={`${testId}-input`}
        data-multiline=""
      />
    );
  }

  if (editing) {
    return (
      <Input
        ref={inputRef}
        size={size}
        value={draft}
        aria-label={label}
        placeholder={placeholder}
        maxLength={maxLength}
        autoFocus
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          if (event.key === 'Enter') { event.preventDefault(); refocusRef.current = true; commit(); }
          if (event.key === 'Escape') { event.preventDefault(); refocusRef.current = true; setDraft(value); setEditing(false); }
        }}
        className={cn(
          'min-w-0',
          (fitContent || bare) && 'w-auto min-w-[8ch] [field-sizing:content]',
          bare && 'h-auto max-w-full rounded-sm border-0 bg-surface-hover p-0 font-[inherit] focus:ring-0 shadow-[inset_0_-2px_0_var(--color-info)]',
          className,
        )}
        data-testid={`${testId}-input`}
        {...(bare ? { 'data-bare': '' } : {})}
      />
    );
  }

  return (
    <button
      data-ui-part=""
      ref={buttonRef}
      type="button"
      disabled={disabled}
      onClick={() => setEditing(true)}
      aria-label={`${label}: ${value || placeholder || 'empty'}. Click to edit.`}
      title="Click to edit"
      data-testid={testId}
      {...(bare ? { 'data-bare': '' } : {})}
      className={cn(
        // The 1px border plus px-1 pad the hover box; the matching negative
        // margin keeps the read-state text on the column's inset grid, flush
        // with the text above and below it.
        'min-w-0 -mx-[5px] rounded border border-transparent bg-transparent px-1 py-0.5 text-left font-[inherit]',
        'hover:border-border hover:bg-surface-hover focus-visible:border-primary focus-visible:outline-none disabled:cursor-default disabled:hover:border-transparent disabled:hover:bg-transparent',
        multiline ? 'whitespace-pre-wrap break-words' : 'truncate',
        TONE[tone],
        // After the tone, so the heading's own size, weight and colour win.
        bare && 'mx-0 max-w-full rounded-sm border-0 p-0 align-bottom text-[length:inherit] font-[inherit] leading-[inherit] text-inherit focus-visible:underline focus-visible:decoration-primary focus-visible:decoration-2 focus-visible:underline-offset-4',
        !value && 'italic text-text-tertiary',
        className,
      )}
    >
      {value || placeholder}
    </button>
  );
}

export default InlineEditableText;
