// The timeline's arithmetic, apart from its drawing: which rows a log becomes
// (phases, single entries, folded runs) and how the overview band counts them.

import type { ReactNode } from 'react';
import { TONES, toneKey, type Tone, type ToneOrAlias } from '../shared/tones';

export interface SessionTimelineEntry {
  id: string;
  /** When it happened, in milliseconds, on the same scale as the session's `startAt`. */
  at: number;
  actorId: string;
  /** A key of the host's `kinds`. */
  kind: string;
  /** One line: "Changed Headcount for Depot North to 94". */
  summary: string;
}

export interface SessionTimelineActor {
  id: string;
  name: string;
}

/** What the host knows about a kind of entry. The timeline holds no list of kinds of its own. */
export interface SessionTimelineKind {
  /** "Edit": the filter's name, and what the icon says to a screen reader. */
  label: string;
  icon?: ReactNode;
  /** Colours the icon and the overview band. Default `neutral`. */
  tone?: ToneOrAlias;
  /**
   * The plural, "edits". A kind that has one folds: a stretch of them by one
   * person reads "14 edits by Sam over 3 min". Leave it out for a kind whose
   * every entry should be seen.
   */
  plural?: string;
}

export interface SessionTimelinePhase {
  id: string;
  title: string;
  startAt: number;
  /** Defaults to the next phase's start, or the session's end. */
  endAt?: number;
}

export type TimelineRow =
  | { type: 'phase'; key: string; at: number; phase: SessionTimelinePhase; spentMs: number; count: number }
  | { type: 'run'; key: string; at: number; entries: readonly SessionTimelineEntry[]; open: boolean }
  | { type: 'entry'; key: string; at: number; entry: SessionTimelineEntry; runKey?: string };

/** Fewer than this many reads better as separate lines. */
const RUN_MIN = 3;
/** A pause longer than this ends a run: "3 edits over 20 min" would hide that nothing happened in between. */
const RUN_GAP_MS = 2 * 60_000;

/** A kind the host did not describe still reads: its own key, no colour, never folded. */
export function kindOf(kinds: Readonly<Record<string, SessionTimelineKind>>, kind: string): SessionTimelineKind {
  return Object.hasOwn(kinds, kind) ? kinds[kind]! : { label: kind };
}

/** Index of the last item at or before `at` (items in time order), or -1. */
export function lastAtOrBefore(items: readonly { at: number }[], at: number): number {
  let lo = 0;
  let hi = items.length - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (items[mid]!.at <= at) { found = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return found;
}

/** Stretches of the same thing by the same person; everything else stands alone. */
function runsOf(entries: readonly SessionTimelineEntry[], kinds: Readonly<Record<string, SessionTimelineKind>>): SessionTimelineEntry[][] {
  const groups: SessionTimelineEntry[][] = [];
  for (const entry of entries) {
    const group = groups.at(-1);
    const last = group?.at(-1);
    const continues = last !== undefined
      && kindOf(kinds, entry.kind).plural !== undefined
      && last.kind === entry.kind
      && last.actorId === entry.actorId
      && entry.at - last.at <= RUN_GAP_MS;
    if (continues) group!.push(entry);
    else groups.push([entry]);
  }
  return groups;
}

export interface TimelineRowsInput {
  /** In time order, already filtered. */
  entries: readonly SessionTimelineEntry[];
  /** In time order. */
  phases: readonly SessionTimelinePhase[];
  kinds: Readonly<Record<string, SessionTimelineKind>>;
  openRuns: ReadonlySet<string>;
  endAt: number;
}

export function timelineRows({ entries, phases, kinds, openRuns, endAt }: TimelineRowsInput): TimelineRow[] {
  const rows: TimelineRow[] = [];
  const pushEntries = (slice: readonly SessionTimelineEntry[]) => {
    for (const group of runsOf(slice, kinds)) {
      const first = group[0]!;
      if (group.length < RUN_MIN) {
        for (const entry of group) rows.push({ type: 'entry', key: entry.id, at: entry.at, entry });
        continue;
      }
      // Named by its first entry, so a live run keeps its open state while it grows.
      const key = `run:${first.id}`;
      const open = openRuns.has(key);
      rows.push({ type: 'run', key, at: first.at, entries: group, open });
      if (open) for (const entry of group) rows.push({ type: 'entry', key: entry.id, at: entry.at, entry, runKey: key });
    }
  };

  let from = 0;
  const takeUntil = (at: number) => {
    let to = from;
    while (to < entries.length && entries[to]!.at < at) to += 1;
    const slice = entries.slice(from, to);
    from = to;
    return slice;
  };

  pushEntries(takeUntil(phases[0]?.startAt ?? Number.POSITIVE_INFINITY));
  phases.forEach((phase, index) => {
    const next = phases[index + 1]?.startAt;
    const slice = takeUntil(next ?? Number.POSITIVE_INFINITY);
    rows.push({
      type: 'phase', key: `phase:${phase.id}`, at: phase.startAt, phase,
      spentMs: Math.max(0, (phase.endAt ?? next ?? endAt) - phase.startAt), count: slice.length,
    });
    pushEntries(slice);
  });
  return rows;
}

export interface OverviewBar {
  /** Position from the left, in bins. */
  bin: number;
  /** Per tone, from the bottom up, each a share of the band's height. */
  parts: { tone: Tone; height: number }[];
}

/**
 * The band's bars: how much happened in each slice of the session, coloured by
 * kind. Heights go by square root, so one failure beside sixty edits is still
 * tall enough to see.
 */
export function overviewBars(
  entries: readonly SessionTimelineEntry[],
  kinds: Readonly<Record<string, SessionTimelineKind>>,
  startAt: number,
  endAt: number,
  bins: number,
): OverviewBar[] {
  const span = Math.max(1, endAt - startAt);
  const counts = new Map<number, Map<Tone, number>>();
  let most = 0;
  for (const entry of entries) {
    const bin = Math.min(bins - 1, Math.max(0, Math.floor(((entry.at - startAt) / span) * bins)));
    const tones = counts.get(bin) ?? new Map<Tone, number>();
    counts.set(bin, tones);
    const tone = toneKey(kindOf(kinds, entry.kind).tone ?? 'neutral');
    tones.set(tone, (tones.get(tone) ?? 0) + 1);
    let total = 0;
    for (const n of tones.values()) total += n;
    most = Math.max(most, total);
  }
  return [...counts].map(([bin, tones]) => {
    const weights = TONES.filter((tone) => tones.has(tone)).map((tone) => ({ tone, weight: Math.sqrt(tones.get(tone)!) }));
    const sum = weights.reduce((all, part) => all + part.weight, 0);
    const total = [...tones.values()].reduce((all, n) => all + n, 0);
    const height = Math.sqrt(total / most);
    return { bin, parts: weights.map(({ tone, weight }) => ({ tone, height: (height * weight) / sum })) };
  });
}
