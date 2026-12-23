// What a coding agent's tool calls come to: each call as a step a person can
// read ("Edited src/App.tsx +12 -3"), and all of them together as the files
// that were changed. Read from the calls' own arguments and results, so any
// agent with tools like these can be shown (CodingAgentPanel). Pure: no React.

import type { AgUiMessage, AgUiToolCall } from '../../types/agents';

/** What one tool call did, for `CodingAgentPanel`. */
export type CodingAgentStep =
  /** `text`: the whole file, when the result held all of it. With it a later edit can be placed on its real lines. */
  | { kind: 'read'; file: string; text?: string }
  /** Looked at something that is not one file: `what` is "the list of files". */
  | { kind: 'look'; what: string }
  /** The whole file, new or written over. `created` when it was not there before, if that is known. */
  | { kind: 'write'; file: string; text: string; created?: boolean }
  /** One piece of a file put in place of another. An empty `old` adds the piece. */
  | { kind: 'edit'; file: string; old: string; text: string }
  /** Something that was run. `exitCode` when it ended with one. */
  | { kind: 'run'; command: string; output?: string; exitCode?: number }
  /** Any other thing, in words: while it runs, when it is done, and when it could not be done. */
  | { kind: 'other'; doing: string; did: string; couldNot: string };

export type CodingAgentStepState = 'running' | 'done' | 'refused' | 'failed' | 'stopped';

// ── The calls ────────────────────────────────────────────────────────────────

const ESCAPE_CUT = /(?<!\\)(?:\\\\)*\\(?:u[0-9a-fA-F]{0,3})?$/;
const FILE_FIELDS = ['path', 'file_path', 'file'];
const FIELD = /"((?:[^"\\]|\\.)*)"\s*:\s*(?:"((?:[^"\\]|\\.)*)("|$)|(-?\d+(?:\.\d+)?|true|false|null)(?=\s*[,}]))/gs;

/**
 * A call's arguments while they are still arriving: `{"path":"src/App.tsx","content":"import {` gives both fields, the
 * second as far as it has come. The name of a file is left out until all of it is here, or half a name would look like another
 * file. Strings, numbers and booleans at the top level only.
 */
export function partialToolArgs(args: string): Record<string, unknown> {
  try {
    const whole = JSON.parse(args || '{}') as unknown;
    return whole !== null && typeof whole === 'object' && !Array.isArray(whole) ? (whole as Record<string, unknown>) : {};
  } catch { /* not all of it is here */ }
  const found: Record<string, unknown> = {};
  for (const [, name, text, end, plain] of args.replace(ESCAPE_CUT, (cut) => cut.replace(/\\(?:u[0-9a-fA-F]{0,3})?$/, '')).matchAll(FIELD)) {
    if (end === '' && FILE_FIELDS.includes(name!)) continue;
    try { found[JSON.parse(`"${name}"`) as string] = plain === undefined ? JSON.parse(`"${text}"`) : JSON.parse(plain); } catch { /* half a character */ }
  }
  return found;
}

const textIn = (args: Record<string, unknown>, ...names: string[]): string => {
  for (const name of names) if (typeof args[name] === 'string') return args[name];
  return '';
};
const resultText = ({ result }: AgUiToolCall): string | undefined => (typeof result === 'string' ? result : undefined);

/**
 * The tools most coding agents have, by their usual names (`read_file` or `Read`, `edit_file` or `Edit`, `run_command` or
 * `Bash`…). Undefined for any other: the host says what its own tools do.
 */
export function describeCodingStep(call: AgUiToolCall): CodingAgentStep | undefined {
  const args = partialToolArgs(call.args);
  const file = textIn(args, ...FILE_FIELDS);
  switch (call.name) {
    case 'list_files': case 'Glob': case 'LS':
      return { kind: 'look', what: 'the list of files' };
    case 'search_files': case 'Grep':
      return { kind: 'look', what: `for "${textIn(args, 'pattern', 'query')}"` };
    case 'read_file': case 'Read':
      return { kind: 'read', file };
    case 'write_file': case 'Write':
      return { kind: 'write', file, text: textIn(args, 'content', 'text') };
    case 'edit_file': case 'Edit':
      return { kind: 'edit', file, old: textIn(args, 'old', 'old_string'), text: textIn(args, 'new', 'new_string') };
    case 'run_command': case 'Bash': {
      const output = resultText(call);
      return { kind: 'run', command: textIn(args, 'command'), ...(output === undefined ? {} : { output }) };
    }
    default:
      return undefined;
  }
}

/** What the panel shows of one call: what it did, and how that went. */
export interface ShownStep {
  id: string;
  step: CodingAgentStep;
  state: CodingAgentStepState;
  /** Why it was refused, failed or ended early. */
  reason?: string;
}

const STOPPED = 'Stopped before it was done.';

/**
 * A call is over when its result is here. The end of its arguments (TOOL_CALL_END) is where most agents only begin to do
 * it, so until the result comes, or the agent says or does something after it, it is still running.
 */
export function stateOf(call: AgUiToolCall, turnIsOn: boolean, somethingFollows: boolean): Pick<ShownStep, 'state' | 'reason'> {
  if (call.refusal !== undefined) return { state: 'refused', reason: call.refusal };
  if (call.failure !== undefined) return { state: 'failed', reason: call.failure };
  if (call.status === 'error') return { state: 'stopped', reason: STOPPED };
  if (call.status === 'streaming') return { state: 'running' };
  return { state: turnIsOn && call.result === undefined && !somethingFollows ? 'running' : 'done' };
}

// ── Lines added and taken away ───────────────────────────────────────────────

export interface DiffPart { kind: 'add' | 'del' | 'ctx'; line: string }

/** The largest table the exact comparison may fill. Past it a changed stretch counts as replaced whole. */
const MOST_CELLS = 4_000_000;
const linesOf = (text: string): string[] => (text === '' ? [] : text.replace(/\n$/, '').split('\n'));

/** The lines of `after` against those of `before`, in order. */
export function lineDiff(before: string, after: string): DiffPart[] {
  const a = linesOf(before), b = linesOf(after);
  let head = 0;
  while (head < a.length && head < b.length && a[head] === b[head]) head += 1;
  let tail = 0;
  while (tail < a.length - head && tail < b.length - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail += 1;
  const from = a.slice(head, a.length - tail), to = b.slice(head, b.length - tail);

  const parts: DiffPart[] = a.slice(0, head).map((line) => ({ kind: 'ctx', line }));
  if (from.length * to.length > MOST_CELLS) {
    parts.push(...from.map((line): DiffPart => ({ kind: 'del', line })), ...to.map((line): DiffPart => ({ kind: 'add', line })));
  } else {
    // same[i][j]: how many lines the rests from i and from j have in common.
    const wide = to.length + 1;
    const same = new Uint32Array((from.length + 1) * wide);
    for (let i = from.length - 1; i >= 0; i -= 1) {
      for (let j = to.length - 1; j >= 0; j -= 1) {
        same[i * wide + j] = from[i] === to[j] ? same[(i + 1) * wide + j + 1]! + 1 : Math.max(same[(i + 1) * wide + j]!, same[i * wide + j + 1]!);
      }
    }
    let i = 0, j = 0;
    while (i < from.length || j < to.length) {
      if (i < from.length && j < to.length && from[i] === to[j]) { parts.push({ kind: 'ctx', line: from[i]! }); i += 1; j += 1; }
      else if (i < from.length && (j === to.length || same[(i + 1) * wide + j]! >= same[i * wide + j + 1]!)) { parts.push({ kind: 'del', line: from[i]! }); i += 1; }
      else { parts.push({ kind: 'add', line: to[j]! }); j += 1; }
    }
  }
  parts.push(...a.slice(a.length - tail).map((line): DiffPart => ({ kind: 'ctx', line })));
  return parts;
}

export interface LineCounts { added: number; removed: number }

export const countLines = (parts: readonly DiffPart[]): LineCounts => ({
  added: parts.filter((p) => p.kind === 'add').length,
  removed: parts.filter((p) => p.kind === 'del').length,
});

const CONTEXT = 3;

/** The hunks of a comparison in the form of `git diff`, each with a few lines around it. */
function hunksOf(parts: readonly DiffPart[]): string[] {
  const out: string[] = [];
  const near = parts.map(() => false);
  parts.forEach((p, i) => { if (p.kind !== 'ctx') for (let n = Math.max(0, i - CONTEXT); n <= Math.min(parts.length - 1, i + CONTEXT); n += 1) near[n] = true; });
  let oldNo = 1, newNo = 1;
  for (let i = 0; i < parts.length;) {
    if (!near[i]) { oldNo += 1; newNo += 1; i += 1; continue; }
    let end = i;
    while (end < parts.length && near[end]) end += 1;
    const hunk = parts.slice(i, end);
    const olds = hunk.filter((p) => p.kind !== 'add').length, news = hunk.filter((p) => p.kind !== 'del').length;
    out.push(`@@ -${oldNo},${olds} +${newNo},${news} @@`, ...hunk.map((p) => `${p.kind === 'add' ? '+' : p.kind === 'del' ? '-' : ' '}${p.line}`));
    oldNo += olds; newNo += news; i = end;
  }
  return out;
}

// ── The files that were changed ──────────────────────────────────────────────

export interface ChangedFile extends LineCounts {
  file: string;
  /** It was not there before, as far as the calls tell. */
  created: boolean;
  /** One file of `git diff`, for `DiffViewer`. */
  diff: string;
  /** The whole file was seen before it was changed, so the line numbers in `diff` are the file's own. */
  placed: boolean;
}

/** One file as the calls tell it. `now` is null while what it holds is not known. */
interface Followed { base: string; now: string | null; done: DiffPart[][]; created: boolean; placed: boolean; touched: boolean }

/** What was changed since `base` is one comparison of its own; what comes next is compared with what is there then. */
function settle(file: Followed): void {
  if (file.now !== null && file.now !== file.base) file.done.push(lineDiff(file.base, file.now));
}

/**
 * Every file the steps changed, in the order they were first changed. What a file held is known from the agent having read
 * it whole, or written it. Where it is not, the change is the pieces the agent put in, without their line numbers. What
 * somebody else wrote in between, which shows when the agent reads the file again, is not counted as the agent's.
 */
export function changedFilesOf(steps: readonly ShownStep[]): ChangedFile[] {
  return followFiles(steps).changed;
}

/** The changed files, and what each step alone added and took away, by its id; none for a file written over unseen. */
export function followFiles(steps: readonly ShownStep[]): { changed: ChangedFile[]; counts: Map<string, LineCounts> } {
  const files = new Map<string, Followed>();
  const counts = new Map<string, LineCounts>();
  const follow = (path: string): Followed => {
    const file = files.get(path) ?? { base: '', now: null, done: [], created: false, placed: true, touched: false };
    files.set(path, file);
    return file;
  };
  for (const { id, step, state } of steps) {
    if (state !== 'done') continue;
    if (step.kind === 'read' && step.text !== undefined) {
      const file = follow(step.file);
      if (file.now !== step.text) { settle(file); file.base = file.now = step.text; }
    }
    if (step.kind === 'write') {
      const file = follow(step.file);
      if (file.now !== null || step.created) counts.set(id, countLines(lineDiff(file.now ?? '', step.text)));
      if (file.now === null) Object.assign(file, { base: '', done: [], created: step.created ?? false });
      Object.assign(file, { now: step.text, touched: true });
    }
    if (step.kind === 'edit') {
      const file = follow(step.file);
      counts.set(id, countLines(lineDiff(step.old, step.text)));
      const at = file.now !== null && step.old !== '' ? file.now.indexOf(step.old) : -1;
      file.touched = true;
      if (file.now !== null && at >= 0) { file.now = file.now.slice(0, at) + step.text + file.now.slice(at + step.old.length); continue; }
      settle(file);
      file.done.push(lineDiff(step.old, step.text));
      Object.assign(file, { now: null, placed: false });
    }
  }

  const changed: ChangedFile[] = [];
  for (const [path, file] of files) {
    if (!file.touched) continue;
    settle(file);
    const each = file.done.map(countLines);
    const added = each.reduce((n, c) => n + c.added, 0), removed = each.reduce((n, c) => n + c.removed, 0);
    if (added + removed === 0) continue;
    const head = [`diff --git a/${path} b/${path}`, ...(file.created ? ['new file mode 100644'] : [])];
    changed.push({ file: path, added, removed, created: file.created, placed: file.placed, diff: [...head, ...file.done.flatMap(hunksOf)].join('\n') });
  }
  return { changed, counts };
}

// ── The conversation, a turn at a time ───────────────────────────────────────

export type TurnItem = { kind: 'text'; message: AgUiMessage } | { kind: 'step'; shown: ShownStep };

/** What a person asked, and all the agent said and did about it. The first turn may have no request. */
export interface CodingAgentTurn { id: string; request: AgUiMessage | null; items: TurnItem[] }

export function turnsOf(messages: readonly AgUiMessage[], isStreaming: boolean, describe: (call: AgUiToolCall) => CodingAgentStep): CodingAgentTurn[] {
  const turns: CodingAgentTurn[] = [];
  messages.forEach((message, at) => {
    if (message.role === 'user') { turns.push({ id: message.id, request: message, items: [] }); return; }
    if (message.role !== 'assistant') return;
    if (!turns.length) turns.push({ id: message.id, request: null, items: [] });
    const { items } = turns.at(-1)!;
    if (message.content.trim() || message.reasoning?.trim()) items.push({ kind: 'text', message });
    const follows = messages.slice(at + 1).some((m) => m.content !== '' || m.toolCalls.length > 0);
    for (const call of message.toolCalls) items.push({ kind: 'step', shown: { id: call.id, step: describe(call), ...stateOf(call, isStreaming, follows) } });
  });
  return turns;
}

export const stepsOf = (turns: readonly CodingAgentTurn[]): ShownStep[] => turns.flatMap((t) => t.items.flatMap((i) => (i.kind === 'step' ? [i.shown] : [])));

/** One step in words: "Read visits.csv", "Running npm test", "Could not edit src/App.tsx". */
export function wordsOf({ step, state }: Pick<ShownStep, 'step' | 'state'>): { verb: string; rest: string } {
  const pick = (doing: string, did: string, couldNot: string) => (state === 'running' ? doing : state === 'done' ? did : couldNot);
  switch (step.kind) {
    case 'read': return { verb: pick('Reading', 'Read', 'Could not read'), rest: step.file || 'a file' };
    case 'look': return { verb: pick('Looking', 'Looked', 'Could not look'), rest: step.what.startsWith('for ') ? step.what : `at ${step.what}` };
    case 'write': return { verb: pick('Writing', step.created ? 'Created' : 'Wrote', 'Could not write'), rest: step.file || 'a file' };
    case 'edit': return { verb: pick('Editing', 'Edited', 'Could not edit'), rest: step.file || 'a file' };
    case 'run': return { verb: pick('Running', 'Ran', state === 'stopped' ? 'Stopped' : 'Could not run'), rest: step.command.split('\n')[0]!.trim() || 'a command' };
    case 'other': return { verb: pick(step.doing, step.did, step.couldNot), rest: '' };
  }
}
