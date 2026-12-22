// One turn as it came down the wire: an agent that looks before it speaks,
// writes a file, is told it may not do something, and hits a call that fails.
// Used by the StreamingChatPanel stories and the conversation's tests.

import type { AgUiEvent } from '../../../types/agents';

const START = Date.UTC(2026, 0, 12, 14, 31);
let at = START;
/** Stamps an event `after` milliseconds later than the one before it. */
const after = <E extends AgUiEvent>(ms: number, event: E): E => ({ ...event, timestamp: (at += ms) });

const call = (id: string, name: string, args: Record<string, unknown>, took: number, result: unknown): AgUiEvent[] => [
  after(250, { type: 'TOOL_CALL_START', toolCallId: id, toolCallName: name }),
  after(40, { type: 'TOOL_CALL_ARGS', toolCallId: id, delta: JSON.stringify(args) }),
  after(took, { type: 'TOOL_CALL_END', toolCallId: id }),
  after(5, { type: 'TOOL_CALL_RESULT', messageId: `result-${id}`, toolCallId: id, content: result }),
];
const says = (id: string, text: string, role: 'user' | 'assistant' = 'assistant'): AgUiEvent[] => [
  after(300, { type: 'TEXT_MESSAGE_START', messageId: id, role }),
  ...(text.match(/\S+\s*/g) ?? []).map((delta) => after(45, { type: 'TEXT_MESSAGE_CONTENT', messageId: id, delta })),
  after(20, { type: 'TEXT_MESSAGE_END', messageId: id }),
];

export const agUiRecording: readonly AgUiEvent[] = [
  after(0, { type: 'RUN_STARTED', threadId: 'thread-1', runId: 'run-1' }),
  after(0, { type: 'STATE_SNAPSHOT', snapshot: { files: { 'brief.md': true, 'teams.csv': true } } }),
  ...says('m1', 'Compare the brief with the team list and draft the schedule. Then let the depot leads know.', 'user'),
  ...call('t1', 'read_file', { path: 'brief.md' }, 180, { text: 'Move 92 teams by the end of March.' }),
  ...call('t2', 'read_file', { path: 'teams.csv' }, 260, { rows: 94, columns: ['team', 'region', 'headcount'] }),
  ...says('m2', 'The brief says 92 teams and the list has 94. Two rows are the same depot spelled two ways, "North" and "NORTH ". I will treat them as one and say so in the schedule.'),
  ...call('t3', 'run_code', { language: 'python', code: 'teams.groupby("region").headcount.sum()' }, 2300, { error: "The column 'region' holds two spellings of North, so the totals do not add up." }),
  ...call('t4', 'write_file', { path: 'schedule.csv', rows: 92 }, 420, { written: 'schedule.csv' }),
  after(5, { type: 'STATE_DELTA', delta: [{ op: 'add', path: '/files/schedule.csv', value: true }] }),
  ...call('t5', 'send_message', { to: 'depot-leads' }, 60, { refused: 'Messages can only be sent by a person here.' }),
  ...says('m3', 'schedule.csv is ready, with the two spellings merged. I may not send messages, so here is one line you can send: "The draft schedule is in the shared folder; please check your depot by Thursday."'),
  after(50, { type: 'RUN_FINISHED' }),
];
