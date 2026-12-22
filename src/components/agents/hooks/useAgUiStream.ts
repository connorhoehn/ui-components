import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import type { AgUiEvent, AgUiMessage, AgUiToolCall } from '../../../types/agents';
import {
  applyAgUiEvent,
  createMessageId,
  EMPTY_AG_UI_CONVERSATION,
  runningToolCallsOf,
  settleAgUiTurn,
  streamingTextOf,
  withMessages,
  type AgUiConversation,
} from '../agUiConversation';

export interface UseAgUiStreamOptions {
  url: string;
  threadId?: string;
  headers?: Record<string, string>;
  /** Extra fields merged into the POST body alongside `message` and `threadId`. */
  extraBody?: Record<string, unknown>;
  onEvent?: (event: AgUiEvent) => void;
}

export interface UseAgUiStreamReturn {
  messages: AgUiMessage[];
  streamingText: string;
  activeToolCalls: AgUiToolCall[];
  state: unknown;
  threadId: string | null;
  runId: string | null;
  isStreaming: boolean;
  error: string | null;
  sendMessage: (content: string, opts?: { extraBody?: Record<string, unknown> }) => void;
  cancelStream: () => void;
  reset: () => void;
  loadHistory: (threadId: string, messages: AgUiMessage[]) => void;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAgUiStream({
  url,
  threadId: initialThreadId,
  headers,
  extraBody: hookExtraBody,
  onEvent,
}: UseAgUiStreamOptions): UseAgUiStreamReturn {
  const [conversation, setConversation] = useState<AgUiConversation>(() => ({
    ...EMPTY_AG_UI_CONVERSATION,
    threadId: initialThreadId ?? null,
  }));
  // The read loop outlives the render that started it, so it works on the
  // latest conversation here and hands each result to React.
  const latest = useRef(conversation);
  const update = useCallback((next: (now: AgUiConversation) => AgUiConversation) => {
    latest.current = next(latest.current);
    setConversation(latest.current);
  }, []);

  const abortRef = useRef<AbortController | null>(null);
  // Whether the current run produced a terminal lifecycle event
  // (RUN_FINISHED / RUN_ERROR). Read once the read loop drains, to tell a
  // clean end-of-stream from a truncated one.
  const sawTerminalRef = useRef(false);

  const processEvent = useCallback(
    (event: AgUiEvent) => {
      // Always forward first, then mutate state
      onEvent?.(event);
      if (event.type === 'RUN_FINISHED' || event.type === 'RUN_ERROR') sawTerminalRef.current = true;
      update((now) => applyAgUiEvent(now, event));
    },
    [onEvent, update],
  );

  const parseSSE = useCallback((chunk: string): AgUiEvent[] => {
    const events: AgUiEvent[] = [];
    const lines = chunk.split('\n');
    let data = '';

    for (const line of lines) {
      // Skip empty lines and SSE comment lines
      if (line === '' || line.startsWith(':')) {
        if (line === '' && data) {
          try {
            events.push(JSON.parse(data) as AgUiEvent);
          } catch {
            // skip malformed events
          }
          data = '';
        }
        continue;
      }
      if (line.startsWith('data: ')) {
        data += line.slice(6);
      }
    }
    return events;
  }, []);

  const cancelStream = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    update((now) => settleAgUiTurn(now));
  }, [update]);

  const sendMessage = useCallback(
    async (content: string, opts?: { extraBody?: Record<string, unknown> }) => {
      // Settle the previous turn before superseding it. Without this, sending
      // a second message while the first was still streaming left the first
      // assistant bubble blinking forever and its tool calls pinned at ⏳.
      abortRef.current?.abort();
      const settled = settleAgUiTurn(latest.current);
      const threadId = settled.threadId;

      const controller = new AbortController();
      abortRef.current = controller;
      sawTerminalRef.current = false;

      const userMsg: AgUiMessage = {
        id: createMessageId(),
        role: 'user',
        content,
        isStreaming: false,
        toolCalls: [],
      };
      update(() => ({ ...settled, error: null, isStreaming: true, messages: [...settled.messages, userMsg] }));

      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'text/event-stream',
            ...headers,
          },
          body: JSON.stringify({
            message: content,
            threadId: threadId ?? undefined,
            ...hookExtraBody,
            ...opts?.extraBody,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error('No response body');

        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });

          const lastBoundary = buffer.lastIndexOf('\n\n');
          if (lastBoundary !== -1) {
            const complete = buffer.slice(0, lastBoundary + 2);
            buffer = buffer.slice(lastBoundary + 2);
            for (const event of parseSSE(complete)) {
              processEvent(event);
            }
          }
        }

        // Flush any remaining data in the buffer
        if (buffer.trim()) {
          for (const event of parseSSE(buffer + '\n\n')) {
            processEvent(event);
          }
        }

        // The socket closed. A well-behaved server closes only after
        // RUN_FINISHED / RUN_ERROR, but a proxy timeout or a crashed worker
        // just drops the connection — and previously nothing reset
        // `isStreaming`, so the composer stayed disabled and the assistant
        // bubble kept its blinking cursor until the user reloaded.
        //
        // The `abortRef` check is the staleness guard: a superseded stream
        // must never settle the turn that replaced it.
        if (abortRef.current === controller) {
          const truncatedMidMessage =
            !sawTerminalRef.current && latest.current.openMessageId !== null;
          update((now) => ({
            ...settleAgUiTurn(now),
            // A message was still open when the socket died. Silently keeping
            // the partial text would present a truncated answer as complete.
            error: truncatedMidMessage ? 'Stream ended before the response was complete' : now.error,
          }));
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Stream failed';
        update((now) => ({ ...settleAgUiTurn(now), error: message }));
      }
    },
    [url, headers, hookExtraBody, parseSSE, processEvent, update],
  );

  const loadHistory = useCallback(
    (tid: string, historyMessages: AgUiMessage[]) => {
      cancelStream();
      sawTerminalRef.current = false;
      update((now) => withMessages({ ...now, threadId: tid, runId: null, error: null }, historyMessages));
    },
    [cancelStream, update],
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    sawTerminalRef.current = false;
    update(() => EMPTY_AG_UI_CONVERSATION);
  }, [update]);

  // Unmount: abort any in-flight SSE stream.
  //
  // Every other cancel path here is user-driven (cancelStream, reset, or the
  // next sendMessage). Without this, unmounting mid-stream — navigating away
  // from an agent page while a response streams — leaves the read loop running
  // against a live connection for the life of the page, pushing setState into
  // a dead component on every event.
  useEffect(() => () => abortRef.current?.abort(), []);

  return {
    messages: conversation.messages,
    streamingText: streamingTextOf(conversation),
    activeToolCalls: useMemo(() => runningToolCallsOf(conversation), [conversation]),
    state: conversation.state,
    threadId: conversation.threadId,
    runId: conversation.runId,
    isStreaming: conversation.isStreaming,
    error: conversation.error,
    sendMessage,
    cancelStream,
    reset,
    loadHistory,
  };
}
