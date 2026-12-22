import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '../../../lib/cn';
import { useCompute } from '../context/ComputeContext';
import { runInstructionAsTasks, useLabInstruct } from '../context/LabInstructContext';
import type { Computer } from '../types';
import type { PaneHandle } from '../lib/paneKinds';

export const PROMPT_SIGN = '❯';

export interface TerminalPromptProps {
  computer: Computer;
  paneId?: string | undefined;
  /** Gets how to put the keyboard here, null when it goes. */
  onReady: (focus: PaneHandle['focus'] | null) => void;
}

/**
 * The last line of an agent's terminal, to type to it. It stands right after
 * the log and is drawn as one more line of it. Enter sends through the lab's
 * route; what was not taken stays, with the reason under it.
 */
export function TerminalPrompt({ computer, paneId, onReady }: TerminalPromptProps) {
  const { client } = useCompute();
  const route = useLabInstruct();
  const ref = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const sent = useRef<string[]>([]);
  /** How far back Up has gone; 0 is the line being written. */
  const back = useRef(0);
  const draft = useRef('');

  useEffect(() => {
    onReady(() => ref.current?.focus());
    return () => onReady(null);
  }, [onReady]);

  const send = async () => {
    const line = text.trim();
    if (!line || sending) return;
    setSending(true);
    setProblem(null);
    try {
      const outcome = route ? await route(line, [computer], paneId) : await runInstructionAsTasks(client, line, [computer]);
      if ((outcome?.delivered ?? 1) > 0) {
        if (sent.current[sent.current.length - 1] !== line) sent.current.push(line);
        back.current = 0;
        setText('');
      } else setProblem(outcome?.detail ?? `${computer.label} did not take that.`);
    } catch (err) {
      setProblem(err instanceof Error && err.message ? err.message : 'Not sent.');
    } finally {
      setSending(false);
    }
  };

  const recall = (by: 1 | -1): boolean => {
    const to = back.current + by;
    if (to < 0 || to > sent.current.length) return false;
    if (back.current === 0) draft.current = text;
    back.current = to;
    setText(to === 0 ? draft.current : sent.current[sent.current.length - to]!);
    return true;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter that ends a composed character is not a line.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send();
    } else if (event.key === 'Escape') {
      event.currentTarget.blur();
    } else if (!sending && (event.key === 'ArrowUp' || event.key === 'ArrowDown') && !event.metaKey && !event.altKey && !event.shiftKey && !text.includes('\n')) {
      if (recall(event.key === 'ArrowUp' ? 1 : -1)) event.preventDefault();
    }
  };

  return (
    <>
      <div data-testid="terminal-prompt" data-takes-escape="" className="group/prompt shrink-0 flex gap-2 px-3 pt-1 pb-2 leading-5">
        <span aria-hidden="true" className="shrink-0 text-code-muted group-focus-within/prompt:text-code-text">{PROMPT_SIGN}</span>
        <div className="min-w-0 flex-1">
          <textarea
            ref={ref}
            data-ui-part=""
            rows={1}
            value={text}
            readOnly={sending}
            aria-label={`Prompt for ${computer.label}`}
            aria-invalid={problem ? true : undefined}
            placeholder={`tell the ${computer.label} what to do`}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => { back.current = 0; setText(e.target.value); if (problem) setProblem(null); }}
            onKeyDown={onKeyDown}
            className={cn(
              'block w-full min-h-5 max-h-30 [field-sizing:content] resize-none m-0 p-0 border-none bg-transparent outline-none',
              'font-[inherit] text-[length:inherit] leading-5 text-code-text caret-code-text placeholder:text-code-comment',
              sending && 'opacity-60',
            )}
          />
          {problem && <p role="alert" data-testid="terminal-prompt-problem" className="m-0 break-words text-code-red">{problem}</p>}
        </div>
      </div>
      {/* The empty rest of the terminal is a way to the prompt, as in any shell. */}
      <div aria-hidden="true" data-testid="terminal-prompt-rest" className="flex-1 min-h-0 cursor-text" onMouseDown={(e) => { e.preventDefault(); ref.current?.focus(); }} />
    </>
  );
}
