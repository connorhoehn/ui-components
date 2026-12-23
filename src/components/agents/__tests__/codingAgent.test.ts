import { describe, expect, it } from 'vitest';
import type { AgUiToolCall } from '../../../types/agents';
import { applyAgUiEvent, EMPTY_AG_UI_CONVERSATION } from '../agUiConversation';
import { changedFilesOf, describeCodingStep, lineDiff, countLines, partialToolArgs, stateOf, turnsOf, type CodingAgentStep, type ShownStep } from '../codingAgent';
import { codingAgentRecording } from '../fixtures/codingAgentRecording';
import { parseUnifiedDiff } from '../../shared/DiffViewer';

const done = (...steps: CodingAgentStep[]): ShownStep[] => steps.map((step, i) => ({ id: `s${i}`, step, state: 'done' }));
const call = (over: Partial<AgUiToolCall>): AgUiToolCall => ({ id: 'c', name: 'run_command', args: '{}', status: 'completed', startedAt: 0, ...over });

describe('partialToolArgs', () => {
  it('reads what has come so far, at every cut', () => {
    const whole = JSON.stringify({ path: 'src/A "b".ts', content: 'one\n\ttwo \\ é "x"', timeoutSeconds: 30, all: true });
    for (let n = 0; n <= whole.length; n += 1) {
      const { path, content } = partialToolArgs(whole.slice(0, n)) as { path?: string; content?: string };
      if (path !== undefined) expect('src/A "b".ts'.startsWith(path)).toBe(true);
      if (content !== undefined) expect('one\n\ttwo \\ é "x"'.startsWith(content)).toBe(true);
    }
    expect(partialToolArgs(whole)).toEqual(JSON.parse(whole));
    expect(partialToolArgs('{"path":"src/App.tsx","content":"import {\\n  a')).toEqual({ path: 'src/App.tsx', content: 'import {\n  a' });
  });
  it('is empty for what is no object', () => {
    expect(partialToolArgs('')).toEqual({});
    expect(partialToolArgs('[1,2]')).toEqual({});
  });
});

describe('lineDiff', () => {
  it('counts what was added and taken away', () => {
    expect(countLines(lineDiff('a\nb\nc\n', 'a\nB\nc\nd\n'))).toEqual({ added: 2, removed: 1 });
    expect(countLines(lineDiff('', 'a\nb\n'))).toEqual({ added: 2, removed: 0 });
    expect(countLines(lineDiff('same', 'same'))).toEqual({ added: 0, removed: 0 });
  });
});

describe('changedFilesOf', () => {
  const numbered = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`).join('\n');

  it('puts an edit of a file that was read on its real lines', () => {
    const [file] = changedFilesOf(done({ kind: 'read', file: 'a.ts', text: numbered }, { kind: 'edit', file: 'a.ts', old: 'line 20', text: 'line twenty\nand more' }));
    expect(file).toMatchObject({ file: 'a.ts', added: 2, removed: 1, created: false, placed: true });
    const [parsed] = parseUnifiedDiff(file!.diff);
    expect(parsed).toMatchObject({ path: 'a.ts', adds: 2, dels: 1 });
    expect(parsed!.lines.find((l) => l.kind === 'del')).toMatchObject({ oldNo: 20, text: 'line 20' });
    expect(parsed!.lines.filter((l) => l.kind === 'ctx')).toHaveLength(6);
  });
  it('counts two edits of one file once, and what was put back not at all', () => {
    const steps = done(
      { kind: 'read', file: 'a.ts', text: numbered },
      { kind: 'edit', file: 'a.ts', old: 'line 20', text: 'x' }, { kind: 'edit', file: 'a.ts', old: 'x', text: 'y' },
    );
    expect(changedFilesOf(steps)).toMatchObject([{ added: 1, removed: 1 }]);
    expect(changedFilesOf([...steps, ...done({ kind: 'edit', file: 'a.ts', old: 'y', text: 'line 20' })])).toEqual([]);
  });
  it('shows the pieces of a file it never saw whole, and says that their place is not known', () => {
    expect(changedFilesOf(done({ kind: 'edit', file: 'big.csv', old: 'a', text: 'b' }, { kind: 'edit', file: 'big.csv', old: 'c', text: 'd\ne' }))).toMatchObject([{ added: 3, removed: 2, placed: false }]);
  });
  it('does not count what a person wrote in between', () => {
    const steps = done(
      { kind: 'write', file: 'intent.md', text: 'one\n', created: true },
      { kind: 'read', file: 'intent.md', text: 'one\ntheirs\ntheirs too\n' },
      { kind: 'edit', file: 'intent.md', old: 'one', text: 'one\ntwo' },
    );
    expect(changedFilesOf(steps)).toMatchObject([{ added: 2, removed: 0, created: true }]);
  });
  it('leaves out what was refused, failed or is not done', () => {
    expect(changedFilesOf([{ id: 'a', state: 'refused', step: { kind: 'write', file: 'a', text: 'x' } }, { id: 'b', state: 'running', step: { kind: 'write', file: 'b', text: 'x' } }])).toEqual([]);
  });
});

describe('stateOf', () => {
  it('is running until its result is here, the turn ends or the agent goes on', () => {
    expect(stateOf(call({}), true, false).state).toBe('running');
    expect(stateOf(call({}), true, true).state).toBe('done');
    expect(stateOf(call({}), false, false).state).toBe('done');
    expect(stateOf(call({ result: 'ok' }), true, false).state).toBe('done');
    expect(stateOf(call({ status: 'error', refusal: 'Not yet.' }), true, false)).toEqual({ state: 'refused', reason: 'Not yet.' });
    expect(stateOf(call({ status: 'error' }), false, false)).toMatchObject({ state: 'stopped' });
  });
});

it('a recorded conversation is one turn, with the files the person sent along', () => {
  const { messages, isStreaming } = codingAgentRecording.reduce(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION);
  const turns = turnsOf(messages, isStreaming, (c) => describeCodingStep(c)!);
  expect(turns).toHaveLength(1);
  expect(turns[0]!.request).toMatchObject({ context: ['intent.md'], name: 'Dana' });
  expect(turns[0]!.items.filter((i) => i.kind === 'step')).toHaveLength(11);
});
