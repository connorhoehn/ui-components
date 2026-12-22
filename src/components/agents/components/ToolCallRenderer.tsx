import { useId, useState } from 'react';
import { cn } from '../../../lib/cn';
import type { AgUiToolCall } from '../../../types/agents';
import { formatDuration } from '../../work/EstimateRow';

interface ToolCallRendererProps {
  toolCall: AgUiToolCall;
  /** What the call does, in words: "Read teams.csv". Default: the tool's name, which is then what the details show. */
  summary?: string;
  className?: string;
}

/** A refused call is not a fault, so it does not look like one. */
const LOOKS = {
  streaming: { icon: '⏳', box: 'border-info-border bg-info-bg/50', mark: 'animate-pulse', word: 'Running' },
  completed: { icon: '✓', box: 'border-border bg-surface-panel', mark: 'text-success-fg', word: 'Done' },
  error: { icon: '✗', box: 'border-danger-border bg-danger-bg/50', mark: 'text-danger-fg', word: 'Failed' },
  refused: { icon: '⊘', box: 'border-warning-border bg-warning-bg/50', mark: 'text-warning-fg', word: 'Not allowed' },
} as const;

export function ToolCallRenderer({ toolCall, summary, className }: ToolCallRendererProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();

  const duration = toolCall.endedAt != null ? toolCall.endedAt - toolCall.startedAt : null;
  const look = LOOKS[toolCall.refusal === undefined ? toolCall.status : 'refused'];
  const reason = toolCall.refusal ?? toolCall.failure;

  return (
    <div className={cn('border rounded text-xs overflow-hidden', look.box, className)}>
      <button
        data-ui-part=""
        type="button"
        aria-expanded={expanded}
        aria-controls={expanded ? detailsId : undefined}
        className="flex items-center gap-2 w-full px-2 py-1.5 text-left hover:bg-surface-hover/50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <span role="img" aria-label={look.word} title={look.word} className={cn('w-3 shrink-0 text-center', look.mark)}>
          {look.icon}
        </span>
        <span className={cn('min-w-0 truncate text-text-primary font-medium', summary === undefined && 'font-mono')}>{summary ?? toolCall.name}</span>
        {duration != null && (
          <span className="text-text-tertiary ml-auto shrink-0 tabular-nums">{duration < 1000 ? `${duration}ms` : formatDuration(duration)}</span>
        )}
        <span aria-hidden="true" className={cn('text-text-tertiary shrink-0', duration == null && 'ml-auto')}>{expanded ? '▾' : '▸'}</span>
      </button>

      {/* Why it did not happen is the part the reader needs, so it is not behind the details. */}
      {reason !== undefined && <p className="m-0 pb-1.5 pl-7 pr-2 text-text-secondary">{reason}</p>}

      {expanded && (
        <div id={detailsId} className="px-2 pb-2 space-y-1 border-t border-border-subtle font-mono">
          {summary !== undefined && <div className="mt-1 text-text-secondary">{toolCall.name}</div>}
          {toolCall.args && <Detail label="args">{formatJson(toolCall.args)}</Detail>}
          {toolCall.result != null && <Detail label="result">{formatUnknown(toolCall.result)}</Detail>}
        </div>
      )}
    </div>
  );
}

function Detail({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <div className="text-[10px] text-text-tertiary uppercase mt-1">{label}</div>
      <pre className="text-[11px] text-text-secondary whitespace-pre-wrap break-all max-h-[100px] overflow-y-auto">{children}</pre>
    </div>
  );
}

function formatJson(str: string): string {
  try {
    return JSON.stringify(JSON.parse(str), null, 2);
  } catch {
    return str;
  }
}

function formatUnknown(value: unknown): string {
  if (typeof value === 'string') return formatJson(value);
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}
