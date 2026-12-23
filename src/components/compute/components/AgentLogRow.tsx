import { memo, useState } from 'react';
import { cn } from '../../../lib/cn';
import type { TaskStep } from '../hooks/useComputeTask';
import { outcomeLines, previewLines } from '../lib/outputLines';
import { LogText } from './LogText';

/** Output lines shown before a person opens the call. */
const PREVIEW_LINES = 4;

export type CallState = 'running' | 'done' | 'failed' | 'unknown';

const GLYPH: Record<CallState, { glyph: string; className: string; word: string }> = {
  running: { glyph: '◌', className: 'text-code-blue animate-pulse motion-reduce:animate-none', word: 'running' },
  done: { glyph: '✓', className: 'text-code-green', word: 'done' },
  failed: { glyph: '✗', className: 'text-code-red', word: 'failed' },
  // The run is over and nobody said how this call ended.
  unknown: { glyph: '·', className: 'text-code-muted', word: 'no result' },
};

export interface AgentLogRowProps {
  step: TaskStep;
  state: CallState;
  time: (at: number) => string;
  /** The tool, paths, results, measures and flags each in their own colour. */
  colored?: boolean;
}

const TIME = 'shrink-0 text-code-muted tabular-nums';

/**
 * One tool call: a single line, cut at the pane's edge, and what it printed
 * under it, the end of it when it failed. Open, both are whole.
 */
export const AgentLogRow = memo(function AgentLogRow({ step, state, time, colored = false }: AgentLogRowProps) {
  const [open, setOpen] = useState(false);
  const glyph = GLYPH[state];
  const whole = step.full ?? step.text;
  const line = whole.replace(/\s+/g, ' ');
  const lines = step.outcome ? outcomeLines(step.outcome) : [];
  const failed = state === 'failed';
  const hidden = Math.max(0, lines.length - PREVIEW_LINES);
  const shown = open ? lines : previewLines(lines, failed, PREVIEW_LINES);
  const more = hidden > 0 && !open && <span className="text-code-muted">… {hidden} more {hidden === 1 ? 'line' : 'lines'}</span>;
  return (
    <>
      <button
        data-ui-part=""
        type="button"
        aria-expanded={open}
        onClick={() => { if (!globalThis.getSelection?.()?.toString()) setOpen((v) => !v); }}
        className="flex gap-2 w-full min-w-0 p-0 m-0 bg-transparent border-none text-left font-[inherit] text-[length:inherit] leading-[inherit] cursor-pointer select-text rounded-sm hover:bg-code-surface/50 focus-visible:outline-1 focus-visible:outline-code-blue"
      >
        <span className={TIME}>{time(step.at)}</span>
        <span aria-hidden="true" className={cn('shrink-0 w-3', glyph.className)}>{glyph.glyph}</span>
        <span className="sr-only">{glyph.word}: </span>
        <span className={cn('shrink-0', colored ? 'text-code-mauve' : 'text-code-text')}>{step.tool}</span>
        <span className={cn('min-w-0 text-code-subtle', open ? 'whitespace-pre-wrap break-words' : 'truncate')}>
          {colored ? <LogText text={open ? whole : line} /> : open ? whole : line}
        </span>
      </button>
      {step.outcome && shown.length > 0 && (
        <div data-testid="agent-log-output" data-ok={step.outcome.ok} className="flex gap-2 min-w-0 pt-1">
          <span className={TIME}>{time(step.outcome.at)}</span>
          <span aria-hidden="true" className="shrink-0 w-3 text-code-muted">·</span>
          <div className={cn('min-w-0 flex-1 flex flex-col gap-0.5', failed && !colored ? 'text-code-red' : 'text-code-subtle')}>
            {failed && more}
            {shown.map((l, i) => (
              <span key={i} className={open ? 'whitespace-pre-wrap break-words' : 'truncate whitespace-pre'}>{colored ? <LogText text={l} /> : l}</span>
            ))}
            {!failed && more}
          </div>
        </div>
      )}
    </>
  );
});
