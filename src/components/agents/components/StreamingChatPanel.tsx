import { useState, useRef, useEffect, useMemo, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import type { AgUiMessage, AgUiToolCall } from '../../../types/agents';
import { Avatar } from '../../shared/Avatar';
import { ChatComposer } from '../../shared/ChatComposer';
import { MarkdownView } from '../../shared/MarkdownView';
import { BotIcon } from '../../ui/Icons';
import { ToolCallRenderer } from './ToolCallRenderer';
import { AgUiReasoningBlock } from './AgUiReasoningBlock';

export interface StreamingChatPanelProps {
  messages: AgUiMessage[];
  isStreaming: boolean;
  streamingText?: string;
  activeToolCalls?: AgUiToolCall[];
  error: string | null;
  /** Send a prompt. Leave out for someone who only watches: there is then no prompt box. */
  onSend?: (content: string) => void;
  onCancel?: () => void;
  placeholder?: string;
  /** Default "Agent Chat". */
  title?: string;
  /** Who is answering. Default "Agent". */
  agentName?: string;
  /** Whose prompts these are, for a message that carries no `name` of its own. Default "You"; a watcher passes the other person's name. */
  personName?: string;
  /** Take the height it is given, for a pane. Otherwise the conversation grows from 300 to 500 pixels. */
  fill?: boolean;
  /** Between the conversation and the prompt box: a list of what is still needed, a notice. */
  aboveComposer?: ReactNode;
  /** One plain line for a call, "Read teams.csv". Return undefined to show the tool's name. */
  describeToolCall?: (call: AgUiToolCall) => string | undefined;
  className?: string;
}

const AVATAR_SIZE = 28;
const BUBBLE = 'mt-1 py-2 px-3 text-sm text-text-primary leading-normal break-words';
/** What the agent says, which is Markdown; the mark at its end while more is coming. A person's prompt is shown as they typed it. */
const Said = ({ text, more }: { text: string; more: boolean }) => (
  <>
    <MarkdownView scale="sm" className={cn('[&>*:last-child]:mb-0', more && 'inline [&>p:last-child]:inline')} markdown={text} />
    {more && <span className="inline-block animate-pulse ml-0.5 text-info-fg">▊</span>}
  </>
);
/** How far from the end still counts as reading along. */
const FOLLOW_WITHIN = 48;

/** A person's conversation with an agent: prompts, streamed answers, and each tool call with its result, its failure or why it was refused. */
export function StreamingChatPanel({
  messages,
  isStreaming,
  streamingText = '',
  activeToolCalls = [],
  error,
  onSend,
  onCancel,
  placeholder = 'Send a message to the agent...',
  title = 'Agent Chat',
  agentName = 'Agent',
  personName = 'You',
  fill = false,
  aboveComposer,
  describeToolCall,
  className,
}: StreamingChatPanelProps) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);

  // `useAgUiStream` puts every running call under a message, and also lists it
  // in `activeToolCalls`. Drawing both lists as given would show it twice, so
  // the block at the end takes only the calls no message has: a host with its
  // own stream may pass some.
  const attachedToolCallIds = useMemo(
    () => new Set(messages.flatMap((m) => m.toolCalls.map((tc) => tc.id))),
    [messages],
  );
  const orphanToolCalls = useMemo(
    () => activeToolCalls.filter((tc) => !attachedToolCallIds.has(tc.id)),
    [activeToolCalls, attachedToolCallIds],
  );

  // Follow the end while the reader is there, and leave them be once they have scrolled up.
  const following = useRef(true);
  const onScroll = () => {
    const el = scrollRef.current;
    if (el) following.current = el.scrollHeight - el.scrollTop - el.clientHeight < FOLLOW_WITHIN;
  };
  useEffect(() => {
    if (scrollRef.current && following.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, activeToolCalls, streamingText]);

  // The field is disabled while the agent answers, which drops the caret; it
  // comes back afterwards unless the person has moved on.
  const resumeTyping = useRef(false);
  useEffect(() => {
    if (isStreaming || !resumeTyping.current) return;
    resumeTyping.current = false;
    if (document.activeElement === document.body) composerRef.current?.querySelector('textarea')?.focus();
  }, [isStreaming]);

  function handleSend() {
    const content = input.trim();
    if (!content || isStreaming || !onSend) return;
    following.current = true;
    resumeTyping.current = true;
    onSend(content);
    setInput('');
  }

  const agentAvatar = <Avatar name={agentName} icon={<BotIcon />} tone="accent" size={AVATAR_SIZE} showTitle={false} />;
  const speakerOf = (message: AgUiMessage) => (message.role === 'user' ? message.name ?? personName : agentName);
  const toolCalls = (calls: AgUiToolCall[]) => (
    <div className="mt-1.5 flex flex-col gap-1">
      {calls.map((tc) => (
        <ToolCallRenderer key={tc.id} toolCall={tc} summary={describeToolCall?.(tc)} />
      ))}
    </div>
  );

  return (
    <div className={cn('flex flex-col border border-border rounded-lg bg-surface overflow-hidden', fill && 'h-full min-h-0', className)}>
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <span className="font-semibold text-sm text-text-primary">{title}</span>
        {isStreaming && (
          <span className="flex items-center gap-1.5 text-xs text-info-fg">
            <span className="w-1.5 h-1.5 rounded-full bg-info animate-pulse" />
            Streaming
          </span>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} onScroll={onScroll} className={cn('flex-1 overflow-y-auto p-4 flex flex-col gap-4', fill ? 'min-h-0' : 'min-h-[300px] max-h-[500px]')}>
        {messages.length === 0 && !isStreaming && (
          <div className="text-sm text-text-tertiary text-center mt-[60px]">
            Messages will appear here as you interact with the agent...
          </div>
        )}

        {messages.map((msg, index) => {
          const isPerson = msg.role === 'user';
          // One name and picture for a stretch by the same speaker.
          const speaker = speakerOf(msg);
          const before = messages[index - 1];
          const continues = !!before && (before.role === 'user') === isPerson && speakerOf(before) === speaker;
          return (
            <div key={msg.id} className={cn('flex gap-2.5', continues && '-mt-2')}>
              <div className="w-7 shrink-0">{!continues && (isPerson ? <Avatar name={speaker} size={AVATAR_SIZE} showTitle={false} /> : agentAvatar)}</div>
              <div className="flex-1 min-w-0">
                {!continues && <div className="font-semibold text-xs leading-7 text-text-primary">{speaker}</div>}
                {msg.role === 'assistant' && msg.reasoning && (
                  <AgUiReasoningBlock
                    reasoning={msg.reasoning}
                    isStreaming={msg.isStreaming && isStreaming}
                    defaultOpen={false}
                  />
                )}
                {/* A message that only holds tool calls has nothing to say, so it has no bubble. */}
                {(msg.content || msg.isStreaming) && (
                  <div className={cn(BUBBLE, continues && 'mt-0', isPerson ? 'whitespace-pre-wrap bg-primary-bg rounded-[12px_4px_12px_12px]' : 'bg-surface-hover rounded-[4px_12px_12px_12px]')}>
                    {isPerson ? msg.content : <Said text={msg.content} more={!!msg.isStreaming} />}
                  </div>
                )}
                {msg.toolCalls.length > 0 && toolCalls(msg.toolCalls)}
              </div>
            </div>
          );
        })}

        {/* Active tool calls not already shown under a message */}
        {orphanToolCalls.length > 0 && (
          <div className="flex gap-2.5">
            {agentAvatar}
            <div className="flex-1 min-w-0">{toolCalls(orphanToolCalls)}</div>
          </div>
        )}

        {/* Live streaming text (in-progress assistant turn, not yet in messages) */}
        {streamingText && !messages.some((m) => m.isStreaming) && (
          <div className="flex gap-2.5">
            {agentAvatar}
            <div className={cn(BUBBLE, 'flex-1 bg-surface-hover rounded-[4px_12px_12px_12px]')}>
              <Said text={streamingText} more />
            </div>
          </div>
        )}

        {/* Typing indicator */}
        {isStreaming && activeToolCalls.length === 0 && !streamingText && messages.length > 0 && !messages[messages.length - 1]?.isStreaming && (
          <div className="flex items-center gap-2 py-1">
            <div className="flex gap-[3px] py-1.5 px-3 bg-surface-hover rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-surface-emphasis animate-bounce [animation-delay:300ms]" />
            </div>
            <span className="text-xs text-text-secondary">{`${agentName} is thinking...`}</span>
          </div>
        )}
      </div>

      {/* Error banner */}
      {error && (
        // The user is sitting waiting for a streamed reply; when the stream
        // fails this banner is the only thing that changes, and without
        // role="alert" a screen-reader user just hears nothing forever.
        <div role="alert" className="px-4 py-2 bg-danger-bg border-t border-danger-border text-xs text-danger-fg">
          {error}
        </div>
      )}

      {aboveComposer != null && <div className="border-t border-border px-4 py-2.5">{aboveComposer}</div>}

      {onSend && (
        <div ref={composerRef}>
          {/* Named "Message", not by its placeholder: that changes while the
              agent answers and is gone once the person types. */}
          <ChatComposer
            multiline
            value={input}
            onChange={setInput}
            onSubmit={handleSend}
            onStop={isStreaming ? onCancel : undefined}
            disabled={isStreaming}
            placeholder={isStreaming ? 'Waiting for response...' : placeholder}
            submitLabel="Send"
          />
        </div>
      )}
    </div>
  );
}
