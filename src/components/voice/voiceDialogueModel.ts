// What `VoiceDialogue` shows of a conversation: which rows, how strong each is,
// and whether it stands open, as one quiet line, or not at all. Pure, so that
// a host's test can ask it the same.

import type { ReactNode } from 'react';

export interface VoiceDialogueSpeaker {
  /** "You", "Coordinator", "compaction", "Milo". */
  name: string;
  /** `person` is whoever holds the key; every other voice is not. */
  role: 'person' | 'coordinator' | 'agent' | 'assistant';
  /** What stands in the round mark: an agent's number. By itself the first letter of the name. */
  mark?: string;
}

interface VoiceDialogueRowBase {
  id: string;
  /** One or two sentences: a longer text is cut to its first ones (`shortWords`). */
  text: string;
  /** When: epoch ms, which also orders the rows, or a text shown as it is. */
  at?: number | string;
  /** Something to press at the end of the row, such as "Undo" or "Stop". */
  action?: { label: string; onAction: () => void };
  /** What was made, to go to. */
  link?: { label: string; href: string; onOpen?: () => void };
  /** It did not work: the text says why. */
  bad?: boolean;
}
/** Somebody's words. `arriving`: they are still coming in. */
export interface VoiceDialogueSpeech extends VoiceDialogueRowBase { kind: 'speech'; speaker: VoiceDialogueSpeaker; arriving?: boolean }
/** Something that was done, or is being done: an icon and one line. */
export interface VoiceDialogueActivity extends VoiceDialogueRowBase { kind: 'activity'; status?: 'running' | 'done' | 'failed'; icon?: ReactNode }
export type VoiceDialogueRow = VoiceDialogueSpeech | VoiceDialogueActivity;

/** How many rows stand at once; a waiting card takes the room of two. */
export const VOICE_DIALOGUE_VISIBLE = 4;
const CARD_ROWS = 2;

const SENTENCE = /[.!?…]+["')\]]*(?=\s|$)/g;
/** The first sentences of an answer, whole; a text with none that end soon is cut at a word. */
export function shortWords(text: string, sentences = 2, most = 220): string {
  const all = text.trim().replace(/\s+/g, ' ');
  let end = 0, count = 0;
  for (const m of all.matchAll(SENTENCE)) {
    const to = m.index + m[0].length;
    if (to > most && count > 0) break;
    end = to;
    if (++count === sentences) break;
  }
  const cut = end > 0 && end <= most ? all.slice(0, end) : all;
  if (cut.length <= most) return cut;
  // At the last whole part of a list or a clause, when most of the room is used by then; else at a word.
  const room = cut.slice(0, most);
  const clause = Math.max(room.lastIndexOf('; '), room.lastIndexOf(', '));
  return `${(clause > most * 0.6 ? room.slice(0, clause) : room.replace(/\s+\S*$/, '')).replace(/[,;:.]+$/, '')}…`;
}

/** Oldest first. At the same moment, and for a row without a time, the order they were given in stays. */
export function inTime(rows: readonly VoiceDialogueRow[]): VoiceDialogueRow[] {
  let last = Number.NEGATIVE_INFINITY;
  return rows
    .map((row, i) => { if (typeof row.at === 'number') last = row.at; return { row, i, at: last }; })
    .sort((a, b) => a.at - b.at || a.i - b.i)
    .map(({ row }) => row);
}

/** 0 is the newest shown and whole; each one over it is paler. `gone`: past the window. `ahead`: newer than what was rolled back to. */
export type VoiceDialogueDepth = 0 | 1 | 2 | 3 | 'gone' | 'ahead';
export interface VoiceDialogueItem { row: VoiceDialogueRow; depth: VoiceDialogueDepth }

/** The furthest one can roll back: the window stays full. */
export const mostBack = (count: number, waiting = false, visible = VOICE_DIALOGUE_VISIBLE): number => Math.max(0, count - (visible - (waiting ? CARD_ROWS : 0)));

/**
 * The rows with their strength, `back` rows rolled up from the newest. A card
 * that waits is the last row, so the newest of the others is one step paler.
 */
export function dialogueWindow(rows: readonly VoiceDialogueRow[], { back = 0, waiting = false, visible = VOICE_DIALOGUE_VISIBLE }: { back?: number; waiting?: boolean; visible?: number } = {}): VoiceDialogueItem[] {
  const all = inTime(rows);
  const from = waiting ? 1 : 0;
  const end = all.length - 1 - Math.min(Math.max(0, back), mostBack(all.length, waiting, visible));
  return all.map((row, i) => {
    const depth = end - i + from;
    return { row, depth: i > end ? 'ahead' : depth < visible - (waiting ? CARD_ROWS - 1 : 0) ? (Math.min(3, depth) as 0 | 1 | 2 | 3) : 'gone' };
  });
}

/** At rest one line is left: the person's last words and what came of them. */
export function lastExchange(rows: readonly VoiceDialogueRow[]): VoiceDialogueRow[] {
  const all = inTime(rows);
  const asked = all.map((r) => r.kind === 'speech' && r.speaker.role === 'person').lastIndexOf(true);
  const after = all.slice(asked + 1);
  const answer = after.filter((r) => r.kind === 'speech').at(-1) ?? after.at(-1);
  return [...(asked >= 0 ? [all[asked]!] : []), ...(answer ? [answer] : [])];
}

/** How long the last words stay after everything is still: as long as they take to read. */
export const readingMs = (text: string): number => Math.min(12_000, Math.max(3_200, text.split(/\s+/).filter(Boolean).length * 330));

export type VoiceDialogueStand = 'open' | 'rest' | 'away';
/** `busy`: somebody speaks or thinks. `waiting`: a card asks. `reading`: the last words are still being read. `opened`: rolled open by hand. */
export function dialogueStand(o: { busy: boolean; waiting: boolean; reading: boolean; opened: boolean; hasRows: boolean; hint: boolean; rest: 'line' | 'away' }): VoiceDialogueStand {
  if (o.busy || o.waiting || ((o.reading || o.opened) && o.hasRows)) return 'open';
  return o.rest === 'line' && (o.hasRows || o.hint) ? 'rest' : 'away';
}
