import type { AgUiEvent, AgUiMessage } from '../../../types/agents';
import { applyAgUiEvent, EMPTY_AG_UI_CONVERSATION, runningToolCallsOf, streamingTextOf, type AgUiConversation } from '../agUiConversation';
import { agUiRecording } from '../fixtures/agUiRecording';

const play = (events: readonly AgUiEvent[], from: AgUiConversation = EMPTY_AG_UI_CONVERSATION) => events.reduce(applyAgUiEvent, from);
const start = (messageId: string): AgUiEvent => ({ type: 'TEXT_MESSAGE_START', messageId, role: 'assistant' });
const text = (messageId: string, delta: string): AgUiEvent => ({ type: 'TEXT_MESSAGE_CONTENT', messageId, delta });
const end = (messageId: string): AgUiEvent => ({ type: 'TEXT_MESSAGE_END', messageId });
const callStart = (toolCallId: string, parentMessageId?: string): AgUiEvent => ({ type: 'TOOL_CALL_START', toolCallId, toolCallName: 'read_file', parentMessageId, timestamp: 1_000 });
const result = (toolCallId: string, content: unknown): AgUiEvent => ({ type: 'TOOL_CALL_RESULT', messageId: 'r', toolCallId, content, timestamp: 1_400 });
const callsBy = (conversation: AgUiConversation) => conversation.messages.map((message) => [message.id, message.toolCalls.map((call) => call.id)]);

describe('applyAgUiEvent', () => {
  it('adds a recorded run up to what was said, done and refused', () => {
    const done = play(agUiRecording);
    expect(done.isStreaming).toBe(false);
    expect(done.messages.map((message) => message.role)).toEqual(['user', 'assistant', 'assistant', 'assistant']);
    const calls = done.messages.flatMap((message) => message.toolCalls);
    expect(calls.map((call) => call.status)).toEqual(['completed', 'completed', 'error', 'completed', 'error']);
    expect(calls[2]!.failure).toMatch(/two spellings of North/);
    expect(calls[4]!.refusal).toBe('Messages can only be sent by a person here.');
    expect(done.state).toEqual({ files: { 'brief.md': true, 'teams.csv': true, 'schedule.csv': true } });
  });

  it('is on from the run\'s start for someone who only watches, and clears the last error', () => {
    const failed = play([{ type: 'RUN_ERROR', message: 'The model stopped answering.' }]);
    expect(failed.error).toBe('The model stopped answering.');
    const again = play([{ type: 'RUN_STARTED', threadId: 't', runId: 'r2' }], failed);
    expect(again).toMatchObject({ isStreaming: true, error: null, runId: 'r2' });
  });

  it('keeps a call the agent makes before it speaks, and lets the message it names be said later', () => {
    const acted = play([callStart('t1', 'm1')]);
    expect(callsBy(acted)).toEqual([['m1', ['t1']]]);
    expect(runningToolCallsOf(acted).map((call) => call.id)).toEqual(['t1']);
    const spoke = play([start('m1'), text('m1', 'Found it.')], acted);
    expect(callsBy(spoke)).toEqual([['m1', ['t1']]]);
    expect(streamingTextOf(spoke)).toBe('Found it.');
  });

  it('puts a call after a finished answer under that answer', () => {
    expect(callsBy(play([start('m1'), text('m1', 'Let me look.'), end('m1'), callStart('t1')]))).toEqual([['m1', ['t1']]]);
  });

  it('says nothing twice when events are delivered again', () => {
    const once: AgUiEvent[] = [start('m1'), text('m1', 'One.'), callStart('t1'), end('m1')];
    const conversation = play([...once, start('m2'), text('m2', 'Two.'), ...once, text('m2', ' More.')]);
    expect(conversation.messages.map((message) => message.content)).toEqual(['One.', 'Two. More.']);
    expect(callsBy(conversation)).toEqual([['m1', ['t1']], ['m2', []]]);
  });

  it('carries on in the middle of a message after a snapshot', () => {
    const messages: AgUiMessage[] = [{ id: 'm1', role: 'assistant', content: 'Half an', isStreaming: true, toolCalls: [] }];
    const conversation = play([{ type: 'MESSAGES_SNAPSHOT', messages }, text('m1', ' answer')]);
    expect(streamingTextOf(conversation)).toBe('Half an answer');
  });

  it('keeps who wrote a message', () => {
    const conversation = play([{ type: 'TEXT_MESSAGE_START', messageId: 'm1', role: 'user', name: 'Sam Okoro' }, text('m1', 'Hi')]);
    expect(conversation.messages).toMatchObject([{ id: 'm1', name: 'Sam Okoro', content: 'Hi' }]);
  });

  it('closes the message before when compact chunks move on to the next', () => {
    const conversation = play([
      { type: 'TEXT_MESSAGE_CHUNK', messageId: 'm1', role: 'assistant', delta: 'One' },
      { type: 'TEXT_MESSAGE_CHUNK', messageId: 'm2', delta: 'Two' },
    ]);
    expect(conversation.messages.map((message) => [message.content, message.isStreaming])).toEqual([['One', false], ['Two', true]]);
  });

  it('reads a refusal or a failure from an object or its JSON text, and nothing else', () => {
    const outcome = (content: unknown) => {
      const { status, refusal, failure } = play([callStart('t1'), result('t1', content)]).messages[0]!.toolCalls[0]!;
      return { status, refusal, failure };
    };
    expect(outcome({ refused: 'Not here.' })).toEqual({ status: 'error', refusal: 'Not here.', failure: undefined });
    expect(outcome('{"error":"No such file."}')).toEqual({ status: 'error', refusal: undefined, failure: 'No such file.' });
    for (const plain of [{ rows: 3, error: null }, '{ not json', 'refused', null, 7]) expect(outcome(plain).status).toBe('completed');
  });

  it('ends a call that only ever sent its result, timed by the events', () => {
    const call = play([callStart('t1'), result('t1', 'ok')]).messages[0]!.toolCalls[0]!;
    expect(call.endedAt! - call.startedAt).toBe(400);
  });
});
