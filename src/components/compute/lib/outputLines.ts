import type { TaskStep, ToolOutcome } from '../hooks/useComputeTask';

/** Terminal colour codes and carriage returns are for a terminal. */
// eslint-disable-next-line no-control-regex
const plain = (text: string) => text.replace(/\u001b\[[0-9;?]*[a-zA-Z]/g, '').replace(/\r\n?/g, '\n');

/** What a call printed, as lines without the blank ones. */
export function outcomeLines(outcome: ToolOutcome): string[] {
  return plain(outcome.text).split('\n').map((l) => l.trimEnd()).filter((l) => l.trim());
}

/** The few lines that say it: the end of a failure, the beginning of a success. */
export function previewLines(lines: string[], failed: boolean, count: number): string[] {
  if (lines.length <= count) return lines;
  return failed ? lines.slice(-count) : lines.slice(0, count);
}

const LISTED = 8;

/**
 * Steps as lines for a pane that lists them flat: what a call printed follows
 * it as a line of its own.
 */
export function withOutputLines(steps: readonly TaskStep[]): TaskStep[] {
  if (!steps.some((s) => s.outcome?.text)) return steps as TaskStep[];
  return steps.flatMap((step): TaskStep[] => {
    if (!step.outcome?.text) return [step];
    const { ok, at } = step.outcome;
    const lines = outcomeLines(step.outcome);
    const shown = previewLines(lines, !ok, LISTED);
    const cut = lines.length > shown.length ? [`… ${lines.length - shown.length} more lines`] : [];
    return [step, { kind: 'text', text: (ok ? [...shown, ...cut] : [...cut, ...shown]).join('\n'), at, output: ok ? 'ok' : 'failed' }];
  });
}
