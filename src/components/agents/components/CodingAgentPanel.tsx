import { memo, useLayoutEffect, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import type { AgUiMessage, AgUiToolCall } from '../../../types/agents';
import { MarkdownView } from '../../shared/MarkdownView';
import { IconButton } from '../../ui/IconButton';
import { ArrowUpIcon, CloseIcon, PlusIcon, SparkleIcon, WarningIcon } from '../../ui/Icons';
import { describeCodingStep, followFiles, stepsOf, turnsOf, wordsOf, type CodingAgentStep, type CodingAgentTurn, type LineCounts, type ShownStep, type TurnItem } from '../codingAgent';
import { AgUiReasoningBlock } from './AgUiReasoningBlock';
import { CodingAgentChanges } from './CodingAgentChanges';
import { CodingAgentInput } from './CodingAgentInput';
import { FilePill, StepList } from './CodingAgentSteps';

export interface CodingAgentPanelProps {
  /** The conversation: `useAgUiStream`, or `applyAgUiEvent` for a stream of your own. */
  messages: AgUiMessage[];
  isStreaming: boolean;
  error?: string | null;
  /** Ask for something. Leave out for somebody who only watches: there is then no input. */
  onSend?: (content: string) => void;
  /** Stop the turn that is going on. */
  onCancel?: () => void;
  /**
   * What a tool call does. Undefined for a call falls back to `describeCodingStep`, which knows the usual names, and then to
   * the tool's own name.
   */
  describeStep?: (call: AgUiToolCall) => CodingAgentStep | undefined;
  /** A file's name was pressed. Without it the names are only names. */
  onOpenFile?: (file: string) => void;
  /** Files that go with the next request, by their paths: the one open now. The host sends them along. */
  context?: readonly string[];
  /** Leave one of them out. Without it they cannot be. */
  onRemoveContext?: (file: string) => void;
  /** The model's name, as whoever runs it says. Without it there is no model control. */
  model?: string;
  /** What the agent may do. Default "Agent", which reads, edits and runs. */
  mode?: { name: string; description?: string };
  /** Over the input: what is still needed first, a notice. */
  notice?: ReactNode;
  /** Default "Chat". */
  title?: string;
  /** Default "Agent". */
  agentName?: string;
  placeholder?: string;
  /** Begins a new conversation. Without it there is no such button. */
  onNewChat?: () => void;
  onClose?: () => void;
  /** `page` (default) follows the page's theme. `dark` is dark on any page, beside an editor that is. */
  tone?: 'page' | 'dark';
  className?: string;
  'data-testid'?: string;
}

const AGENT_MODE = { name: 'Agent', description: 'Reads, edits and runs the files here.' };
/** How far from the end still counts as reading along. */
const FOLLOW_WITHIN = 48;

const Said = memo(function Said({ message, streaming }: { message: AgUiMessage; streaming: boolean }) {
  return (
    <div data-testid="coding-agent-text">
      {message.reasoning && <AgUiReasoningBlock reasoning={message.reasoning} isStreaming={streaming} />}
      {/* No pictures: fetching one would tell its host who reads, and an agent's text must not decide that. */}
      {message.content && <MarkdownView scale="sm" codeBlocks="titled" images={false} markdown={message.content} className="[&>*:last-child]:mb-0" />}
    </div>
  );
});

function Request({ message, name, onOpenFile }: { message: AgUiMessage; name?: string; onOpenFile?: (file: string) => void }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5" data-testid="coding-agent-request">
      {name && <span className="text-xs text-text-tertiary">{name}</span>}
      <div className="whitespace-pre-wrap break-words rounded-lg border border-border bg-surface-inset px-3 py-2 text-sm leading-normal text-text-primary">{message.content}</div>
      {!!message.context?.length && <div className="flex min-w-0 flex-wrap gap-1">{message.context.map((file) => <FilePill key={file} file={file} {...(onOpenFile ? { onOpen: onOpenFile } : {})} />)}</div>}
    </div>
  );
}

/** What was said and done, with the steps between two pieces of text together. */
function stretches(items: readonly TurnItem[]): (AgUiMessage | ShownStep[])[] {
  const out: (AgUiMessage | ShownStep[])[] = [];
  for (const item of items) {
    const last = out.at(-1);
    if (item.kind === 'text') out.push(item.message);
    else if (Array.isArray(last)) last.push(item.shown);
    else out.push([item.shown]);
  }
  return out;
}

function Turn({ turn, asker, agentName, counts, isOn, onOpenFile }: {
  turn: CodingAgentTurn; asker?: string; agentName: string; counts: ReadonlyMap<string, LineCounts>; isOn: boolean; onOpenFile?: (file: string) => void;
}) {
  const open = onOpenFile ? { onOpenFile } : {};
  return (
    <section className="flex min-w-0 flex-col gap-3" data-testid="coding-agent-turn">
      {turn.request && <Request message={turn.request} {...(asker ? { name: asker } : {})} {...open} />}
      {(turn.items.length > 0 || isOn) && (
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
            <span className="grid h-5 w-5 place-items-center rounded-full border border-border bg-surface-inset text-primary-fg"><SparkleIcon size={12} /></span>
            {agentName}
          </div>
          {stretches(turn.items).map((s) => (Array.isArray(s)
            ? <StepList key={s[0]!.id} steps={s} counts={counts} {...open} />
            : <Said key={s.id} message={s} streaming={isOn && s.isStreaming} />))}
        </div>
      )}
    </section>
  );
}

/**
 * A coding agent beside an editor: a person's request in a box, the answer as text over the whole width, each tool call as
 * one quiet line (a command as a small terminal), the files that were changed with their lines, and an input that says what
 * goes with a request, what the agent may do and which model it is.
 */
export function CodingAgentPanel({
  messages, isStreaming, error = null, onSend, onCancel, describeStep, onOpenFile, context = [], onRemoveContext, model, mode = AGENT_MODE, notice,
  title = 'Chat', agentName = 'Agent', placeholder = 'Ask the agent to build, change or explain something', onNewChat, onClose, tone = 'page', className,
  'data-testid': testId = 'coding-agent-panel',
}: CodingAgentPanelProps) {
  // A call that has not changed keeps its step, so its lines are compared once and not with every word that arrives.
  const describe = useMemo(() => {
    const known = new WeakMap<AgUiToolCall, CodingAgentStep>();
    return (call: AgUiToolCall): CodingAgentStep => {
      const step = known.get(call) ?? describeStep?.(call) ?? describeCodingStep(call) ?? { kind: 'other', doing: call.name, did: call.name, couldNot: call.name };
      known.set(call, step);
      return step;
    };
  }, [describeStep]);
  const turns = useMemo(() => turnsOf(messages, isStreaming, describe), [messages, isStreaming, describe]);
  const steps = stepsOf(turns);
  const done = steps.filter((s) => s.state === 'done').map((s) => s.id).join();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- only a step that is done changes a file, and `done` names those
  const { changed, counts } = useMemo(() => followFiles(steps), [done, describe]);

  const running = steps.filter((s) => s.state === 'running').at(-1);
  const now = running ? wordsOf(running) : null;
  const askers = new Set(messages.flatMap((m) => (m.role === 'user' && m.name ? [m.name] : [])));

  // Follow the end while the reader is there, and leave them be once they have scrolled up.
  const flow = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const [away, setAway] = useState(false);
  const box = useRef('');
  const sizeOf = (el: HTMLElement) => `${el.clientWidth} ${el.clientHeight}`;
  const toEnd = () => {
    const el = flow.current;
    if (!el) return;
    box.current = sizeOf(el);
    el.scrollTop = el.scrollHeight;
  };
  const onScroll = () => {
    const el = flow.current;
    if (!el) return;
    // A panel that got narrower has longer text and is no longer at its end, and nobody scrolled.
    if (following.current && sizeOf(el) !== box.current) return toEnd();
    following.current = el.scrollHeight - el.scrollTop - el.clientHeight < FOLLOW_WITHIN;
    setAway(!following.current);
  };
  useLayoutEffect(() => { if (following.current) toEnd(); }, [messages, isStreaming, error]);
  // What stands under it (the input, the list of files) grows and takes its height.
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || !flow.current) return undefined;
    const watch = new ResizeObserver(() => { if (following.current) toEnd(); });
    watch.observe(flow.current);
    return () => watch.disconnect();
  }, []);
  const send = (content: string) => { following.current = true; setAway(false); onSend?.(content); };

  return (
    <div className={cn('flex h-full min-h-0 min-w-0 flex-col bg-surface text-text-primary', className)} data-testid={testId} data-working={isStreaming}
      {...(tone === 'dark' ? { 'data-theme': 'dark', 'data-editor-tone': 'dark' } : {})}>
      <header className="flex h-9 shrink-0 items-center gap-0.5 border-0 border-b border-solid border-border pl-3 pr-1">
        <h2 className="m-0 flex-1 truncate text-xs font-semibold text-text-primary">{title}</h2>
        {onNewChat && <IconButton size="sm" aria-label="New chat" title="New chat" icon={<PlusIcon size={15} />} onClick={onNewChat} disabled={isStreaming} />}
        {onClose && <IconButton size="sm" aria-label={`Close ${title}`} title="Close" icon={<CloseIcon size={14} />} onClick={onClose} />}
      </header>

      <div className="relative min-h-0 flex-1">
        <div ref={flow} onScroll={onScroll} role="region" aria-label="Conversation" tabIndex={0} className="flex h-full flex-col gap-5 overflow-y-auto px-3 py-3 outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-primary">
          {turns.length === 0 && (
            <div className="m-auto flex max-w-64 flex-col items-center gap-2 text-center" data-testid="coding-agent-empty">
              <SparkleIcon size={32} className="text-text-tertiary" />
              <p className="m-0 text-base font-semibold text-text-primary">Build with {agentName === 'Agent' ? 'the agent' : agentName}</p>
              {mode.description && <p className="m-0 text-xs leading-normal text-text-tertiary">{mode.description}</p>}
            </div>
          )}
          {turns.map((turn, i) => (
            <Turn key={turn.id} turn={turn} agentName={agentName} counts={counts} isOn={isStreaming && i === turns.length - 1}
              {...(askers.size > 1 && turn.request?.name ? { asker: turn.request.name } : {})} {...(onOpenFile ? { onOpenFile } : {})} />
          ))}
          {/* Announced, and in view even from further up: the one line that says that it is still at it, and at what. */}
          <div role="status" className={cn('sticky bottom-0 -mt-3 flex min-h-6 min-w-0 items-center gap-1.5 bg-surface text-xs', !isStreaming && 'hidden')} data-testid="coding-agent-status">
            {isStreaming && <span className="uic-agent-working min-w-0 truncate">Working…{now && ` ${now.verb} ${now.rest}`}</span>}
          </div>
        </div>
        {away && (
          <button data-ui-part="" type="button" aria-label="Go to the latest" title="Go to the latest" onClick={() => { following.current = true; setAway(false); toEnd(); }}
            className="absolute bottom-3 right-4 grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-solid border-border-emphasis bg-surface-panel text-text-primary shadow-md hover:bg-surface-hover">
            <ArrowUpIcon size={14} className="rotate-180" />
          </button>
        )}
      </div>

      <div className="flex shrink-0 flex-col px-3 pb-3 pt-1">
        {error && (
          <div role="alert" className="mb-2 flex items-start gap-1.5 rounded-md border border-danger-border px-2 py-1.5 text-xs leading-normal text-danger-fg">
            <WarningIcon size={13} className="mt-0.5 shrink-0" />{error}
          </div>
        )}
        {notice != null && <div className="pb-2">{notice}</div>}
        {changed.length > 0 && <CodingAgentChanges changed={changed} />}
        {onSend && (
          <CodingAgentInput onSend={send} working={isStreaming} placeholder={placeholder} context={context} mode={mode}
            {...(onCancel ? { onStop: onCancel } : {})} {...(onRemoveContext ? { onRemoveContext } : {})} {...(model ? { model } : {})} />
        )}
      </div>
    </div>
  );
}
