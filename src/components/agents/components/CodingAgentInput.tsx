import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { Textarea } from '../../forms/Textarea';
import { DropdownMenu } from '../../shared/DropdownMenu';
import { ArrowUpIcon, ChevronIcon, CloseIcon } from '../../ui/Icons';
import { FileMark } from './CodingAgentSteps';

export interface CodingAgentInputProps {
  onSend: (content: string) => void;
  onStop?: () => void;
  working: boolean;
  placeholder: string;
  /** Files that go with what is asked, by their paths. */
  context: readonly string[];
  onRemoveContext?: (file: string) => void;
  /** What the agent may do. */
  mode: { name: string; description?: string };
  /** The one model, by its name. */
  model?: string;
}

/** A control that says what is chosen, and opens to it: one entry, checked, so nobody has to guess what else there is. */
function Choice({ label, name, description, testId }: { label: string; name: string; description?: string; testId: string }) {
  const trigger: ReactNode = <span className="inline-flex min-w-0 items-center gap-1"><span className="truncate">{name}</span><ChevronIcon dir="down" size={10} /></span>;
  return (
    <DropdownMenu trigger={trigger} triggerLabel={`${label}: ${name}`} triggerTestId={testId} buttonVariant="ghost"
      triggerClassName="h-6 min-w-0 max-w-44 px-1.5 text-xs font-normal text-text-secondary"
      sections={[{ label, items: [{ label: name, checked: true, onSelect: () => {}, ...(description ? { description } : {}) }] }]} />
  );
}

/** The box a person asks in: what goes with it on top, the words, and under them the mode, the model and one round button. */
export function CodingAgentInput({ onSend, onStop, working, placeholder, context, onRemoveContext, mode, model }: CodingAgentInputProps) {
  const [text, setText] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  const canSend = !working && text.trim() !== '';

  const send = () => {
    if (!canSend) return;
    onSend(text.trim());
    setText('');
    field.current?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // While a word is being composed (Japanese, an accent) Enter ends the word.
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    send();
  };

  return (
    <div className="flex flex-col rounded-lg border border-border-field bg-surface-inset focus-within:border-primary" data-testid="coding-agent-input">
      {context.length > 0 && (
        <div className="flex flex-wrap gap-1 px-2 pt-2" aria-label="Goes with your request" role="group">
          {context.map((file) => (
            <span key={file} title={file} className="inline-flex h-5 min-w-0 max-w-full items-center gap-1 rounded border border-border-field pl-1.5 pr-0.5 text-xs text-text-secondary" data-testid="coding-agent-context">
              <FileMark file={file} />
              <span className="min-w-0 truncate">{file.slice(file.lastIndexOf('/') + 1)}</span>
              {onRemoveContext ? (
                <button data-ui-part="" type="button" aria-label={`Leave out ${file}`} onClick={() => onRemoveContext(file)}
                  className="grid h-4 w-4 shrink-0 cursor-pointer place-items-center rounded border-0 bg-transparent p-0 text-text-tertiary hover:bg-surface-hover hover:text-text-primary">
                  <CloseIcon size={10} />
                </button>
              ) : <span className="w-0.5" />}
            </span>
          ))}
        </div>
      )}
      <Textarea ref={field} aria-label="Message" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKeyDown} placeholder={placeholder}
        autoResize minRows={1} maxRows={9} className="border-0 bg-transparent px-3 py-2 shadow-none focus:border-0 focus:bg-transparent focus:outline-none focus:ring-0 focus-visible:ring-0" />
      <div className="flex min-w-0 items-center gap-0.5 px-1.5 pb-1.5">
        <Choice label="Mode" name={mode.name} testId="coding-agent-mode" {...(mode.description ? { description: mode.description } : {})} />
        {model && <Choice label="Model" name={model} testId="coding-agent-model" />}
        <span className="flex-1" />
        {working && onStop ? (
          <button data-ui-part="" type="button" aria-label="Stop" title="Stop" onClick={onStop}
            className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-text-primary text-surface hover:opacity-85">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-current" />
          </button>
        ) : (
          <button data-ui-part="" type="button" aria-label="Send" title="Send (Enter)" onClick={send} disabled={!canSend}
            className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full border-0', canSend ? 'cursor-pointer bg-primary text-on-primary hover:bg-primary-hover' : 'cursor-default bg-surface-emphasis text-text-tertiary')}>
            <ArrowUpIcon size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
