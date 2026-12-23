// What a stream of AG-UI events adds up to: the messages, their tool calls, the
// agent's shared state, whether a run is on. One pure step per event, so the
// same rules serve a page that sends and reads its own run (`useAgUiStream`),
// a second person watching the same run, and a recording played back:
//
//   const [conversation, apply] = useReducer(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION);
//
// Events may be delivered twice. A message or tool call that is already here is
// not opened again, and text for a message that has ended is ignored. Only text
// for the message still being written cannot be told from new text, so a stream
// that resumes in the middle of one should begin with a MESSAGES_SNAPSHOT.

import type { AgUiEvent, AgUiMessage, AgUiRole, AgUiToolCall } from '../../types/agents';
import { applyJsonPatch } from './jsonPatch';

export interface AgUiConversation {
  messages: AgUiMessage[];
  /** The message text is arriving for; null between messages. */
  openMessageId: string | null;
  /** The agent's shared state, from STATE_SNAPSHOT and STATE_DELTA. */
  state: unknown;
  threadId: string | null;
  runId: string | null;
  /** A run is on, here or (for a watcher) started by someone else. */
  isStreaming: boolean;
  error: string | null;
}

export const EMPTY_AG_UI_CONVERSATION: AgUiConversation = {
  messages: [],
  openMessageId: null,
  state: undefined,
  threadId: null,
  runId: null,
  isStreaming: false,
  error: null,
};

export function createMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/** The text of the message being written, '' between messages. */
export function streamingTextOf({ messages, openMessageId }: AgUiConversation): string {
  return messages.find((message) => message.id === openMessageId)?.content ?? '';
}

/** The calls still running, in every message. */
export function runningToolCallsOf({ messages }: AgUiConversation): AgUiToolCall[] {
  return messages.flatMap((message) => message.toolCalls.filter((call) => call.status === 'streaming'));
}

const updateMessage = (conversation: AgUiConversation, id: string | null, update: (message: AgUiMessage) => AgUiMessage): AgUiConversation =>
  id === null ? conversation : { ...conversation, messages: conversation.messages.map((message) => (message.id === id ? update(message) : message)) };

const updateToolCall = (conversation: AgUiConversation, id: string, update: (call: AgUiToolCall) => AgUiToolCall): AgUiConversation => ({
  ...conversation,
  messages: conversation.messages.map((message) =>
    message.toolCalls.some((call) => call.id === id)
      ? { ...message, toolCalls: message.toolCalls.map((call) => (call.id === id ? update(call) : call)) }
      : message),
});

/** The message an event about text belongs to: the one it names while that is being written, else the open one. */
function writtenMessage({ messages, openMessageId }: AgUiConversation, messageId: string | undefined): string | null {
  const named = messages.find((message) => message.id === messageId);
  if (!named) return openMessageId;
  return named.isStreaming ? named.id : null;
}

const appendText = (conversation: AgUiConversation, id: string | null, delta: string): AgUiConversation =>
  updateMessage(conversation, id, (message) => ({ ...message, content: message.content + delta }));

/** Marks a message as said in full. */
const closeMessage = (conversation: AgUiConversation, id: string | null): AgUiConversation => ({
  ...updateMessage(conversation, id, (message) => ({ ...message, isStreaming: false })),
  openMessageId: conversation.openMessageId === id ? null : conversation.openMessageId,
});

/**
 * Ends the turn, whichever way it ended: finished, failed, cancelled, replaced
 * by the next one, or cut off. A tool call that never reported its end is
 * marked an error: calling it completed would invent a result.
 */
export function settleAgUiTurn(conversation: AgUiConversation, at: number = Date.now()): AgUiConversation {
  return {
    ...conversation,
    openMessageId: null,
    isStreaming: false,
    messages: conversation.messages.map((message) => {
      const stranded = message.toolCalls.some((call) => call.status === 'streaming');
      if (!message.isStreaming && !stranded) return message;
      return {
        ...message,
        isStreaming: false,
        toolCalls: message.toolCalls.map((call) => (call.status === 'streaming' ? { ...call, status: 'error', endedAt: call.endedAt ?? at } : call)),
      };
    }),
  };
}

/** The same conversation with these messages instead, open at the one still being written. */
export function withMessages(conversation: AgUiConversation, messages: AgUiMessage[]): AgUiConversation {
  return { ...conversation, messages, openMessageId: messages.filter((message) => message.isStreaming).at(-1)?.id ?? null };
}

function openMessage(conversation: AgUiConversation, id: string, role: AgUiRole, { name, context }: Pick<AgUiMessage, 'name' | 'context'> = {}): AgUiConversation {
  const existing = conversation.messages.find((message) => message.id === id);
  // Only a message that has said nothing yet (it was made to hold a tool call) can still be opened.
  if (existing && (existing.isStreaming || existing.content !== '')) return conversation;
  return {
    ...conversation,
    openMessageId: id,
    messages: existing
      ? conversation.messages.map((message) => (message === existing ? { ...message, isStreaming: true } : message))
      : [...conversation.messages, { id, role, ...(name ? { name } : {}), ...(context?.length ? { context } : {}), content: '', isStreaming: true, toolCalls: [] }],
  };
}

/**
 * Puts a call under a message: the parent it names, the one being written, or
 * the assistant's last. An agent that acts before it speaks has none of these,
 * so its calls get a message of their own, without text, and stay in the record.
 */
function startToolCall(conversation: AgUiConversation, call: AgUiToolCall): AgUiConversation {
  const { messages, openMessageId } = conversation;
  if (messages.some((message) => message.toolCalls.some((other) => other.id === call.id))) return conversation;
  const last = messages.at(-1);
  const home = messages.find((message) => message.id === call.parentMessageId)
    ?? messages.find((message) => message.id === openMessageId)
    ?? (call.parentMessageId === undefined && last?.role === 'assistant' ? last : undefined);
  if (home) return updateMessage(conversation, home.id, (message) => ({ ...message, toolCalls: [...message.toolCalls, call] }));
  return {
    ...conversation,
    messages: [...messages, { id: call.parentMessageId ?? `tools-${call.id}`, role: 'assistant', content: '', isStreaming: false, toolCalls: [call] }],
  };
}

/**
 * A result that is a refusal or a failure says so in one sentence:
 * `{ "refused": "Schedules can only be read here." }` or `{ "error": "…" }`,
 * as an object or as its JSON text. Anything else is a plain result.
 */
function outcomeOf(content: unknown): Pick<AgUiToolCall, 'status' | 'refusal' | 'failure'> | null {
  let value = content;
  if (typeof value === 'string' && value.trimStart().startsWith('{')) {
    try { value = JSON.parse(value); } catch { return null; }
  }
  if (value === null || typeof value !== 'object') return null;
  const { refused, error } = value as { refused?: unknown; error?: unknown };
  if (typeof refused === 'string') return { status: 'error', refusal: refused };
  if (typeof error === 'string') return { status: 'error', failure: error };
  return null;
}

export function applyAgUiEvent(conversation: AgUiConversation, event: AgUiEvent): AgUiConversation {
  const at = event.timestamp ?? Date.now();
  switch (event.type) {
    case 'RUN_STARTED':
      return { ...conversation, threadId: event.threadId, runId: event.runId, isStreaming: true, error: null };
    case 'RUN_FINISHED':
      return settleAgUiTurn(conversation, at);
    case 'RUN_ERROR':
      return { ...settleAgUiTurn(conversation, at), error: event.message };

    case 'TEXT_MESSAGE_START':
      return openMessage(conversation, event.messageId ?? createMessageId(), event.role as AgUiRole, event);
    case 'TEXT_MESSAGE_CONTENT':
      return appendText(conversation, writtenMessage(conversation, event.messageId), event.delta);
    case 'TEXT_MESSAGE_END':
      return closeMessage(conversation, writtenMessage(conversation, event.messageId));
    case 'TEXT_MESSAGE_CHUNK': {
      // Compact form: a new id starts a message, and its end is implied by the next one.
      const id = event.messageId ?? conversation.openMessageId ?? createMessageId();
      const opened = id === conversation.openMessageId
        ? conversation
        : openMessage(closeMessage(conversation, conversation.openMessageId), id, (event.role ?? 'assistant') as AgUiRole);
      return event.delta ? appendText(opened, writtenMessage(opened, id), event.delta) : opened;
    }

    case 'TOOL_CALL_START':
      return startToolCall(conversation, {
        id: event.toolCallId, name: event.toolCallName, args: '', status: 'streaming', startedAt: at, parentMessageId: event.parentMessageId,
      });
    case 'TOOL_CALL_ARGS':
      return updateToolCall(conversation, event.toolCallId, (call) => (call.status === 'streaming' ? { ...call, args: call.args + event.delta } : call));
    case 'TOOL_CALL_END':
      return updateToolCall(conversation, event.toolCallId, (call) => (call.status === 'streaming' ? { ...call, status: 'completed', endedAt: at } : call));
    case 'TOOL_CALL_RESULT':
      return updateToolCall(conversation, event.toolCallId, (call) => ({
        ...call,
        // Some agents send only the result, which ends the call as well.
        ...(call.status === 'streaming' ? { status: 'completed', endedAt: at } : null),
        result: event.content,
        ...outcomeOf(event.content),
      }));
    case 'TOOL_CALL_CHUNK': {
      const { toolCallId, toolCallName, delta = '' } = event;
      if (!toolCallId) return conversation;
      const started = toolCallName
        ? startToolCall(conversation, { id: toolCallId, name: toolCallName, args: '', status: 'streaming', startedAt: at, parentMessageId: event.parentMessageId })
        : conversation;
      return updateToolCall(started, toolCallId, (call) => ({ ...call, args: call.args + delta }));
    }

    case 'STATE_SNAPSHOT':
      return { ...conversation, state: event.snapshot };
    case 'STATE_DELTA':
      return { ...conversation, state: applyJsonPatch(conversation.state, event.delta) };
    case 'MESSAGES_SNAPSHOT':
      // The server is trusted to send messages in this shape.
      return withMessages(conversation, event.messages as AgUiMessage[]);

    case 'REASONING_MESSAGE_START':
      return updateMessage(conversation, writtenMessage(conversation, event.messageId), (message) => ({ ...message, reasoning: '' }));
    case 'REASONING_MESSAGE_CONTENT':
      return updateMessage(conversation, writtenMessage(conversation, event.messageId), (message) => ({ ...message, reasoning: (message.reasoning ?? '') + event.delta }));

    // Nothing to keep: a host that wants these reads the events themselves.
    case 'STEP_STARTED':
    case 'STEP_FINISHED':
    case 'ACTIVITY_SNAPSHOT':
    case 'ACTIVITY_DELTA':
    case 'REASONING_MESSAGE_END':
    case 'REASONING_START':
    case 'REASONING_END':
    case 'REASONING_MESSAGE_CHUNK':
    case 'REASONING_ENCRYPTED_VALUE':
    case 'RAW':
    case 'CUSTOM':
    case 'META_EVENT':
      return conversation;
    default: {
      const unknown: never = event;
      console.warn('[applyAgUiEvent] Unhandled event type:', (unknown as AgUiEvent).type);
      return conversation;
    }
  }
}
