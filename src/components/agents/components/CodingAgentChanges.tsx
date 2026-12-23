import { useId, useState } from 'react';
import { cn } from '../../../lib/cn';
import { DiffViewer } from '../../shared/DiffViewer';
import { ChevronIcon } from '../../ui/Icons';
import type { ChangedFile } from '../codingAgent';
import { Counts, FileMark } from './CodingAgentSteps';

const BUTTON = 'flex w-full min-w-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-2 text-left text-xs text-text-secondary hover:bg-surface-hover hover:text-text-primary';

/** "3 files changed +48 -9" on the edge of the input, which opens to the files, each of which opens to its lines. */
export function CodingAgentChanges({ changed }: { changed: ChangedFile[] }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<string | null>(null);
  const list = useId();
  const total = (of: 'added' | 'removed') => changed.reduce((n, c) => n + c[of], 0);
  return (
    <section aria-label="Changed files" data-testid="coding-agent-changes" className="mx-2 overflow-hidden rounded-t-lg border border-b-0 border-border bg-surface-panel">
      <button data-ui-part="" type="button" aria-expanded={open} aria-controls={open ? list : undefined} onClick={() => setOpen(!open)} className={cn(BUTTON, 'h-7')}>
        <ChevronIcon dir={open ? 'down' : 'right'} size={12} className="shrink-0 text-text-tertiary" />
        <span className="font-medium">{changed.length} {changed.length === 1 ? 'file' : 'files'} changed</span>
        <Counts added={total('added')} removed={total('removed')} />
      </button>
      {open && (
        <ul id={list} className="m-0 max-h-[45vh] list-none overflow-y-auto border-0 border-t border-solid border-border p-0">
          {changed.map(({ file, added, removed, created, diff, placed }) => {
            const at = file.lastIndexOf('/') + 1, isShown = shown === file;
            return (
              <li key={file} data-testid="coding-agent-changed-file">
                <button data-ui-part="" type="button" aria-expanded={isShown} title={file} onClick={() => setShown(isShown ? null : file)} className={cn(BUTTON, 'h-7 pl-4', isShown && 'bg-surface-hover text-text-primary')}>
                  <ChevronIcon dir={isShown ? 'down' : 'right'} size={12} className="shrink-0 text-text-tertiary" />
                  <FileMark file={file} />
                  <span className="shrink-0 text-text-primary">{file.slice(at)}</span>
                  <span className="min-w-0 flex-1 truncate text-text-tertiary">{file.slice(0, Math.max(0, at - 1))}</span>
                  {created && <span className="shrink-0 text-success-fg">new</span>}
                  <Counts added={added} removed={removed} />
                </button>
                {isShown && <DiffViewer bare lineNumbers={placed ? 'new' : 'none'} diff={diff} className="border-0 border-y border-solid border-border" data-testid="coding-agent-diff" />}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
