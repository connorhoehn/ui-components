// src/components/forms/Input.tsx
//
// Generic text input primitive. Replaces the hand-rolled bare <input> patterns
// scattered across config panels. Supports an optional prefix/suffix icon slot
// for units, search icons, etc.

import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { useDensity } from '../shared/Density';
import { CONTROL_HEIGHT } from '../shared/controlMetrics';
import { cn } from '../../lib/cn';

export type InputSize = 'sm' | 'md';
export type InputType =
  | 'text' | 'number' | 'url' | 'password' | 'email' | 'search'
  | 'date' | 'datetime-local' | 'time';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'prefix'> {
  type?: InputType;
  size?: InputSize;
  /** Node rendered inside the left edge of the input (icon, currency symbol, etc.) */
  prefix?: ReactNode;
  /** Node rendered inside the right edge of the input (unit, clear button, etc.) */
  suffix?: ReactNode;
  /** When true, applies a danger-colored border. */
  invalid?: boolean;
  /** When true, renders the input value in a monospace font (e.g. JSONPath, code). */
  mono?: boolean;
  'data-testid'?: string;
}

const sizeClasses: Record<InputSize, string> = {
  sm: `${CONTROL_HEIGHT.sm} px-2 text-xs`,
  md: `${CONTROL_HEIGHT.md} px-2.5 text-sm`,
};

const slotSizeClasses: Record<InputSize, string> = {
  sm: 'px-1.5',
  md: 'px-2',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    type = 'text',
    size: requestedSize,
    prefix,
    suffix,
    invalid = false,
    disabled = false,
    mono = false,
    className,
    'data-testid': testId,
    'aria-invalid': ariaInvalidProp,
    ...rest
  },
  ref,
) {
  const density = useDensity();
  const size = requestedSize ?? (density === 'compact' ? 'sm' : 'md');
  const hasPrefix = prefix != null;
  const hasSuffix = suffix != null;
  // `invalid` used to be styling only — a red border and nothing in the
  // accessibility tree, so a screen-reader user had no idea the field was
  // rejected. An explicit `aria-invalid` from the caller still wins.
  const ariaInvalid = ariaInvalidProp ?? (invalid || undefined);

  if (!hasPrefix && !hasSuffix) {
    return (
      <input
        data-ui-part=""
        ref={ref}
        type={type}
        disabled={disabled}
        data-testid={testId}
        data-ui-control="input"
        aria-invalid={ariaInvalid}
        className={cn(
          'w-full rounded-md border bg-surface-panel font-inherit text-text-primary',
          'outline-none transition-colors duration-150',
          'placeholder:text-text-placeholder',
          'focus:bg-surface focus:border-info focus:ring-1 focus:ring-info/40',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-surface-hover',
          invalid
            ? 'border-danger focus:border-danger focus:ring-danger/40'
            : 'border-border-emphasis',
          mono && 'font-mono',
          sizeClasses[size],
          className,
        )}
        // A monospace value (a URL, regex, cron, JSONPath) is code: say so, so a
        // rendered-UI audit measures it on the code profile, not as a stray font.
        {...(mono ? { 'data-ui-text': 'code' } : {})}
        {...rest}
      />
    );
  }

  return (
    <div
      className={cn(
        'relative flex w-full items-center rounded-md border bg-surface-panel',
        'transition-colors duration-150',
        'focus-within:bg-surface focus-within:border-info focus-within:ring-1 focus-within:ring-info/40',
        invalid
          ? 'border-danger focus-within:border-danger focus-within:ring-danger/40'
          : 'border-border-emphasis',
        disabled && 'opacity-50 cursor-not-allowed bg-surface-hover',
      )}
    >
      {hasPrefix && (
        <span
          aria-hidden="true"
          className={cn(
            'flex shrink-0 items-center text-text-tertiary',
            slotSizeClasses[size],
          )}
        >
          {prefix}
        </span>
      )}
      <input
        data-ui-part=""
        ref={ref}
        type={type}
        disabled={disabled}
        data-testid={testId}
        data-ui-control="input"
        aria-invalid={ariaInvalid}
        className={cn(
          'flex-1 min-w-0 bg-transparent font-inherit text-text-primary outline-none',
          'placeholder:text-text-placeholder',
          'disabled:cursor-not-allowed',
          hasPrefix ? 'pl-0' : size === 'sm' ? 'pl-2' : 'pl-2.5',
          hasSuffix ? 'pr-0' : size === 'sm' ? 'pr-2' : 'pr-2.5',
          size === 'sm' ? `${CONTROL_HEIGHT.sm} text-xs` : `${CONTROL_HEIGHT.md} text-sm`,
          mono && 'font-mono',
          className,
        )}
        {...(mono ? { 'data-ui-text': 'code' } : {})}
        {...rest}
      />
      {hasSuffix && (
        <span
          aria-hidden="true"
          className={cn(
            'flex shrink-0 items-center text-text-tertiary',
            slotSizeClasses[size],
          )}
        >
          {suffix}
        </span>
      )}
    </div>
  );
});

export default Input;
