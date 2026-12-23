// A coding agent's tool calls as CodingAgentPanel shows them: one quiet line
// each, reads in a row folded into one, and a command as a small terminal.

import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { Spinner } from '../../shared/Spinner';
import { CheckIcon, ChevronIcon, CloseIcon, DocumentIcon, StopCircleIcon, WarningIcon } from '../../ui/Icons';
import { wordsOf, type CodingAgentStepState, type LineCounts, type ShownStep } from '../codingAgent';

/** The letters an editor's file list marks a kind of file with, and their colour. */
const MARKS: Record<string, readonly [letters: string, ink: string]> = {
  ts: ['TS', 'text-info-fg'], tsx: ['TS', 'text-info-fg'], js: ['JS', 'text-warning-fg'], jsx: ['JS', 'text-warning-fg'], mjs: ['JS', 'text-warning-fg'],
  json: ['{}', 'text-warning-fg'], css: ['#', 'text-info-fg'], html: ['<>', 'text-danger-fg'], md: ['M', 'text-info-fg'], py: ['PY', 'text-info-fg'],
  ipynb: ['NB', 'text-warning-fg'], csv: ['CSV', 'text-success-fg'], rs: ['RS', 'text-danger-fg'],
};

export function FileMark({ file }: { file: string }) {
  const mark = MARKS[file.split('.').at(-1)?.toLowerCase() ?? ''];
  if (!mark) return <DocumentIcon size={12} className="shrink-0 text-text-tertiary" />;
  return <span aria-hidden="true" className={cn('shrink-0 font-mono text-[10px] font-bold leading-none', mark[1])}>{mark[0]}</span>;
}

const PILL = 'inline-flex h-5 min-w-0 max-w-full items-center gap-1 rounded border border-border bg-surface-inset px-1.5 text-xs text-text-primary';

/** A file by its path. Long ones keep their end, which is the name. With `onOpen` it is a button. */
export function FilePill({ file, onOpen, children }: { file: string; onOpen?: (file: string) => void; children?: ReactNode }) {
  const inside = <><FileMark file={file} /><span className="min-w-0 truncate [direction:rtl]"><bdi>{file}</bdi></span>{children}</>;
  if (!onOpen) return <span className={PILL} title={file}>{inside}</span>;
  return <button data-ui-part="" type="button" title={`Open ${file}`} onClick={() => onOpen(file)} className={cn(PILL, 'cursor-pointer hover:border-border-emphasis hover:bg-surface-hover')}>{inside}</button>;
}

export function Counts({ added, removed, className }: LineCounts & { className?: string }) {
  return (
    <span className={cn('shrink-0 font-mono text-xs tabular-nums', className)}>
      <span className="text-success-fg">+{added}</span>{' '}<span className="text-danger-fg">-{removed}</span>
    </span>
  );
}

const STATE_WORD: Record<CodingAgentStepState, string> = { running: 'Working on it', done: 'Done', refused: 'Not allowed', failed: 'Failed', stopped: 'Stopped' };

function StateMark({ state }: { state: CodingAgentStepState }) {
  return (
    <span role="img" aria-label={STATE_WORD[state]} title={STATE_WORD[state]} className="grid h-4 w-4 shrink-0 place-items-center">
      {state === 'running' && <Spinner size="sm" decorative className="h-3 w-3" />}
      {state === 'done' && <CheckIcon size={13} className="text-success-fg" />}
      {state === 'refused' && <WarningIcon size={13} className="text-warning-fg" />}
      {state === 'failed' && <CloseIcon size={13} className="text-danger-fg" />}
      {state === 'stopped' && <StopCircleIcon size={13} className="text-text-tertiary" />}
    </span>
  );
}

const ROW = 'flex min-h-6 min-w-0 items-center gap-1.5 text-xs text-text-secondary';
const Why = ({ children }: { children: string }) => <p className="m-0 pb-0.5 pl-5.5 text-xs leading-normal text-text-tertiary">{children}</p>;
/** What a run's output holds for a screen, without the marks that colour a terminal. */
// eslint-disable-next-line no-control-regex
const plain = (output: string) => output.replace(/\x1b\[[0-9;?]*[A-Za-z]|\x1b\][^\x07]*\x07/g, '');

function Terminal({ shown }: { shown: ShownStep }) {
  const [open, setOpen] = useState(false);
  const output = useId();
  const { step, state } = shown;
  if (step.kind !== 'run') return null;
  const { verb, rest } = wordsOf(shown);
  const failed = state === 'done' && step.exitCode !== undefined && step.exitCode !== 0;
  return (
    <div className="my-1 overflow-hidden rounded-md border border-border bg-terminal-bg" data-testid="coding-agent-terminal" data-state={state}>
      <button data-ui-part="" type="button" aria-expanded={open} aria-controls={open ? output : undefined} onClick={() => setOpen(!open)}
        className="flex min-h-7 w-full min-w-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-2 text-left text-xs text-text-secondary hover:bg-surface-hover">
        <StateMark state={failed ? 'failed' : state} />
        <span className="shrink-0">{verb}</span>
        <code className="min-w-0 flex-1 truncate font-mono text-xs text-text-primary">{rest}</code>
        {failed && <span className="shrink-0 text-danger-fg">exit {step.exitCode}</span>}
        <ChevronIcon dir={open ? 'down' : 'right'} size={12} className="shrink-0 text-text-tertiary" />
      </button>
      {open && (
        <pre id={output} tabIndex={0} className="m-0 max-h-64 overflow-auto border-0 border-t border-solid border-border px-3 py-2 font-mono text-xs leading-relaxed text-terminal-fg">
          <span className="text-text-tertiary">$ </span>{step.command}{'\n'}{step.output === undefined ? (state === 'running' ? '…' : '') : plain(step.output)}
        </pre>
      )}
    </div>
  );
}

function Row({ shown, counts, why, onOpenFile }: { shown: ShownStep; counts?: LineCounts; why: boolean; onOpenFile?: (file: string) => void }) {
  const { step, state, reason } = shown;
  const { verb, rest } = wordsOf(shown);
  const file = 'file' in step ? step.file : '';
  // A whole file as it is written: how far it has come.
  const sofar = state === 'running' && (step.kind === 'write' || step.kind === 'edit') && step.text ? { added: step.text.split('\n').length, removed: 0 } : undefined;
  return (
    <div data-testid="coding-agent-step" data-state={state} data-kind={step.kind}>
      {step.kind === 'run' ? <Terminal shown={shown} /> : (
        <div className={ROW}>
          <StateMark state={state} />
          <span className="shrink-0">{verb}</span>
          {file ? <FilePill file={file} {...(state === 'done' && onOpenFile ? { onOpen: onOpenFile } : {})} /> : <span className="min-w-0 truncate" title={rest}>{rest}</span>}
          {(counts ?? sofar) && <Counts {...(counts ?? sofar)!} />}
        </div>
      )}
      {why && reason !== undefined && <Why>{reason}</Why>}
    </div>
  );
}

function FoldedReads({ steps, onOpenFile }: { steps: ShownStep[]; onOpenFile?: (file: string) => void }) {
  const [open, setOpen] = useState(false);
  const list = useId();
  const files = [...new Set(steps.flatMap(({ step }) => (step.kind === 'read' ? [step.file] : [])))];
  return (
    <div data-testid="coding-agent-reads">
      <button data-ui-part="" type="button" aria-expanded={open} aria-controls={open ? list : undefined} onClick={() => setOpen(!open)}
        className={cn(ROW, 'w-full cursor-pointer border-0 bg-transparent p-0 text-left hover:text-text-primary')}>
        <StateMark state="done" />
        <span>Read {files.length} files</span>
        <ChevronIcon dir={open ? 'down' : 'right'} size={12} className="shrink-0 text-text-tertiary" />
      </button>
      {open && <div id={list} className="flex min-w-0 flex-wrap gap-1 pb-1 pl-5.5">{files.map((file) => <FilePill key={file} file={file} {...(onOpenFile ? { onOpen: onOpenFile } : {})} />)}</div>}
    </div>
  );
}

const readsWell = ({ step, state }: ShownStep) => state === 'done' && (step.kind === 'read' || step.kind === 'look');
const filesRead = (steps: ShownStep[]) => new Set(steps.flatMap(({ step }) => (step.kind === 'read' ? [step.file] : []))).size;

/** Steps that came one after another, with nothing said between them. */
export function StepList({ steps, counts, onOpenFile }: { steps: ShownStep[]; counts: ReadonlyMap<string, LineCounts>; onOpenFile?: (file: string) => void }) {
  const open = onOpenFile ? { onOpenFile } : {};
  const rows: ReactNode[] = [];
  for (let i = 0; i < steps.length;) {
    let end = i;
    while (end < steps.length && readsWell(steps[end]!)) end += 1;
    const reads = steps.slice(i, end);
    if (filesRead(reads) > 1) { rows.push(<FoldedReads key={reads[0]!.id} steps={reads} {...open} />); i = end; continue; }
    const shown = steps[i]!, own = counts.get(shown.id);
    // The same reason for several in a row is said once, after the last of them.
    rows.push(<Row key={shown.id} shown={shown} why={shown.reason !== steps[i + 1]?.reason} {...(own ? { counts: own } : {})} {...open} />);
    i += 1;
  }
  return <div className="flex min-w-0 flex-col">{rows}</div>;
}
