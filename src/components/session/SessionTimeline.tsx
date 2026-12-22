// SessionTimeline — a session's log as something a person can read: phases with
// the time spent in each, one line per entry (when, who, what), and stretches
// of the same thing by the same person folded into one line, "14 edits by Sam
// over 3 min". A band on top shows when things happened. For the record of a
// meeting, a run, a rehearsal: anything that wrote down who did what and when.
//
// The host says what its kinds are: label, icon, tone and whether they fold
// come from `kinds`, and there is no list of kinds in here. A new kind is an
// entry in the host's registry, not a change to this file.
//
// Times are milliseconds on one scale of the host's choosing (epoch or an
// offset); the timeline shows them as a clock from `startAt`. `onSeek` hands
// one back, so a recording beside the record can move there: from a line's
// time, from the selected entry, or from a press on the band. `currentAt` is
// the other direction, the recording's position marked on the band and list.
//
// Give it a height. Only the rows in view are drawn, so a log of 2,000 entries
// scrolls and filters like one of 40.
//
// Keys: Up / Down / Home / End move between lines, Enter selects, Right opens
// a folded stretch and Left closes it. The list is one tab stop.

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { formatClock } from '../../lib/formatClock';
import { useEventCallback } from '../../hooks/useEventCallback';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { ChevronIcon, CloseIcon, PlayCircleIcon } from '../ui/Icons';
import { FilterChip } from '../shared/FilterChip';
import { FilterPopover } from '../shared/FilterPopover';
import { SectionLabel } from '../shared/SectionLabel';
import { T } from '../shared/Text';
import VisuallyHidden from '../shared/VisuallyHidden';
import { TONE_SOLID_BG, TONE_TEXT, toneKey } from '../shared/tones';
import { formatDuration } from '../work/EstimateRow';
import { SessionOverviewBand } from './SessionOverviewBand';
import {
  kindOf,
  lastAtOrBefore,
  timelineRows,
  type SessionTimelineActor,
  type SessionTimelineEntry,
  type SessionTimelineKind,
  type SessionTimelinePhase,
  type TimelineRow,
} from './sessionTimelineModel';
import { useRowWindow } from './useRowWindow';

export type { SessionTimelineActor, SessionTimelineEntry, SessionTimelineKind, SessionTimelinePhase } from './sessionTimelineModel';

export interface SessionTimelineProps {
  entries: readonly SessionTimelineEntry[];
  /** Everyone and everything that acts, by id. An entry whose actor is missing shows the id. */
  actors: readonly SessionTimelineActor[];
  /** The host's registry of kinds. A kind that is not in it shows its own key. */
  kinds: Readonly<Record<string, SessionTimelineKind>>;
  phases?: readonly SessionTimelinePhase[];
  /** Zero on the clock. */
  startAt: number;
  /** Default: the last entry. */
  endAt?: number;
  /** The selected entry, controlled. Setting it brings the entry into view, opening its stretch or clearing the filter if it must. */
  selectedId?: string | null;
  onSelect?: (entry: SessionTimelineEntry | null) => void;
  /** More about the selected entry, in a panel under the list. Without it a selection is only a highlight. */
  renderDetail?: (entry: SessionTimelineEntry) => ReactNode;
  /** Move a recording to this moment. Without it, times are plain text. */
  onSeek?: (at: number) => void;
  /** Where the recording is now. */
  currentAt?: number;
  /** Accessible name. Default "Session timeline". */
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

const ROW_HEIGHT = { phase: 40, run: 32, entry: 32 } as const;
const NO_PHASES: readonly SessionTimelinePhase[] = [];
const EMPTY: ReadonlySet<string> = new Set();

function toggled(set: ReadonlySet<string>, key: string): ReadonlySet<string> {
  const next = new Set(set);
  if (!next.delete(key)) next.add(key);
  return next;
}

const countOf = (n: number) => (n === 1 ? '1 entry' : `${n} entries`);

/** Each distinct value with how many entries carry it, most first. */
function tally(entries: readonly SessionTimelineEntry[], of: 'actorId' | 'kind'): [string, number][] {
  const counts = new Map<string, number>();
  for (const entry of entries) counts.set(entry[of], (counts.get(entry[of]) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}

export function SessionTimeline({
  entries: given,
  actors,
  kinds,
  phases = NO_PHASES,
  startAt,
  endAt: givenEnd,
  selectedId: controlledSelection,
  onSelect,
  renderDetail,
  onSeek,
  currentAt,
  'aria-label': label = 'Session timeline',
  className,
  'data-testid': testId = 'session-timeline',
}: SessionTimelineProps) {
  const [ownSelection, setOwnSelection] = useState<string | null>(null);
  const selectedId = controlledSelection === undefined ? ownSelection : controlledSelection;
  const [onlyActors, setOnlyActors] = useState<ReadonlySet<string>>(EMPTY);
  const [onlyKinds, setOnlyKinds] = useState<ReadonlySet<string>>(EMPTY);
  const [openRuns, setOpenRuns] = useState<ReadonlySet<string>>(EMPTY);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const entries = useMemo(() => [...given].sort((a, b) => a.at - b.at), [given]);
  const endAt = givenEnd ?? entries.at(-1)?.at ?? startAt;
  const names = useMemo(() => new Map(actors.map((actor) => [actor.id, actor.name])), [actors]);
  const actorCounts = useMemo(() => tally(entries, 'actorId'), [entries]);
  const kindCounts = useMemo(() => tally(entries, 'kind'), [entries]);
  const filters = onlyActors.size + onlyKinds.size;
  const shown = useMemo(
    () => (filters === 0 ? entries : entries.filter((e) => (!onlyActors.size || onlyActors.has(e.actorId)) && (!onlyKinds.size || onlyKinds.has(e.kind)))),
    [entries, filters, onlyActors, onlyKinds],
  );
  const rows = useMemo(() => timelineRows({ entries: shown, phases, kinds, openRuns, endAt }), [shown, phases, kinds, openRuns, endAt]);
  const heights = useMemo(() => rows.map((row) => ROW_HEIGHT[row.type]), [rows]);
  const { scrollerRef, onScroll, tops, total, first, last, scrollToRow } = useRowWindow(heights);

  const clearFilters = () => { setOnlyActors(EMPTY); setOnlyKinds(EMPTY); };

  // A selection, the host's or the reader's, is brought into view once. Rows
  // may first have to change for it to exist (its stretch opens, the filter
  // clears), so the wish is kept until a render can grant it.
  const reveal = useRef<string | null>(null);
  const lastSelected = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (lastSelected.current !== selectedId) {
      lastSelected.current = selectedId;
      reveal.current = selectedId;
    }
    const id = reveal.current;
    if (id === null) return;
    const index = rows.findIndex((row) => row.type === 'entry' && row.key === id);
    if (index >= 0) {
      reveal.current = null;
      setActiveKey(id);
      scrollToRow(index);
      return;
    }
    const run = rows.find((row) => row.type === 'run' && row.entries.some((entry) => entry.id === id));
    if (run) setOpenRuns((open) => new Set(open).add(run.key));
    else if (filters > 0 && entries.some((entry) => entry.id === id)) clearFilters();
    else reveal.current = null;
  }, [selectedId, rows, filters, entries, scrollToRow]);

  const select = (entry: SessionTimelineEntry | null) => {
    if (controlledSelection === undefined) setOwnSelection(entry?.id ?? null);
    onSelect?.(entry);
  };

  // One tab stop: the active line, or the first line that can be used.
  const foundActive = rows.findIndex((row) => row.key === activeKey);
  const activeIndex = foundActive >= 0 ? foundActive : rows.findIndex((row) => row.type !== 'phase');
  const moveFocus = useRef(false);
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    scrollerRef.current?.querySelector<HTMLElement>('[data-active="true"] [data-line]')?.focus({ preventScroll: true });
  });
  const goTo = (index: number) => {
    const row = rows[index];
    if (!row) return;
    moveFocus.current = true;
    setActiveKey(row.key);
    scrollToRow(index);
  };
  const step = (from: number, by: 1 | -1) => {
    let index = from + by;
    while (rows[index]?.type === 'phase') index += by;
    return index;
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const row = rows[activeIndex];
    if (!row) return;
    const act = {
      ArrowDown: () => goTo(step(activeIndex, 1)),
      ArrowUp: () => goTo(step(activeIndex, -1)),
      Home: () => goTo(step(-1, 1)),
      End: () => goTo(step(rows.length, -1)),
      ArrowRight: () => { if (row.type === 'run' && !row.open) toggleRun(row.key); },
      ArrowLeft: () => {
        if (row.type === 'run' && row.open) toggleRun(row.key);
        else if (row.type === 'entry' && row.runKey) goTo(rows.findIndex((other) => other.key === row.runKey));
      },
    }[event.key];
    if (!act) return;
    event.preventDefault();
    act();
  };

  const toggleRun = useEventCallback((key: string) => { setActiveKey(key); setOpenRuns((open) => toggled(open, key)); });
  const chooseEntry = useEventCallback((entry: SessionTimelineEntry) => { setActiveKey(entry.id); select(entry.id === selectedId ? null : entry); });
  const seek = useEventCallback((at: number) => onSeek?.(at));
  const pickOnBand = (at: number) => {
    const index = rows.findIndex((row) => row.type !== 'phase' && row.at >= at);
    const target = index >= 0 ? index : step(rows.length, -1);
    if (rows[target]) { setActiveKey(rows[target].key); scrollToRow(target, 'start'); }
    onSeek?.(at);
  };

  const currentIndex = currentAt === undefined ? -1 : lastAtOrBefore(rows, currentAt);
  const drawn: number[] = [];
  for (let index = first; index <= last; index += 1) drawn.push(index);
  // The active line stays in the document while it is out of view, or focus would be lost by scrolling.
  if (activeIndex >= 0 && (activeIndex < first || activeIndex > last)) drawn.push(activeIndex);

  const selected = renderDetail && selectedId !== null ? entries.find((entry) => entry.id === selectedId) : undefined;
  const count = filters ? `${shown.length} of ${countOf(entries.length)}` : countOf(entries.length);

  return (
    <section aria-label={label} data-testid={testId} className={cn('@container flex h-full min-h-0 min-w-0 flex-col bg-surface text-text-primary', className)}>
      <div className="flex shrink-0 flex-col gap-2 border-b border-border px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <T size="xs" tone="secondary" tabular data-testid={`${testId}-count`}>{`${count} in ${formatDuration(endAt - startAt)}`}</T>
          <FilterPopover size="sm" placement="bottom-end" activeCount={filters} onClear={clearFilters} data-testid={`${testId}-filter`}>
            <FilterGroup title="Who" counts={actorCounts} chosen={onlyActors} onChange={setOnlyActors} labelOf={(id) => names.get(id) ?? id} />
            <FilterGroup title="What" counts={kindCounts} chosen={onlyKinds} onChange={setOnlyKinds} labelOf={(kind) => kindOf(kinds, kind).label} />
          </FilterPopover>
        </div>
        <SessionOverviewBand
          entries={shown}
          phases={phases}
          kinds={kinds}
          startAt={startAt}
          endAt={endAt}
          currentAt={currentAt}
          label={`When things happened, over ${formatDuration(endAt - startAt)}`}
          onPick={pickOnBand}
          data-testid={`${testId}-band`}
        />
      </div>

      <div ref={scrollerRef} onScroll={onScroll} className="relative min-h-0 flex-1 overflow-y-auto" data-testid={`${testId}-list`}>
        {shown.length === 0 && (
          <T as="p" size="sm" tone="secondary" className="px-3 py-3">
            {entries.length ? 'Nothing matches the filter.' : 'Nothing was recorded.'}
          </T>
        )}
        {/* The rows' own heights add up to this, so the scrollbar is right while most rows are not drawn. */}
        {shown.length > 0 && (
          <ul className="relative m-0 list-none p-0" style={{ height: total }} onKeyDown={onKeyDown}>
            {drawn.map((index) => {
              const row = rows[index]!;
              const actorId = row.type === 'entry' ? row.entry.actorId : row.type === 'run' ? row.entries[0]!.actorId : undefined;
              return (
                <TimelineLine
                  key={row.key}
                  row={row}
                  top={tops[index]!}
                  position={index + 1}
                  size={rows.length}
                  actor={actorId === undefined ? '' : names.get(actorId) ?? actorId}
                  kinds={kinds}
                  startAt={startAt}
                  active={index === activeIndex}
                  current={index === currentIndex}
                  selected={row.type === 'entry' && row.key === selectedId}
                  onToggleRun={toggleRun}
                  onChoose={chooseEntry}
                  onSeek={onSeek ? seek : undefined}
                  testId={testId}
                />
              );
            })}
          </ul>
        )}
      </div>

      {selected && (
        <section aria-label="Selected entry" className="flex max-h-2/5 shrink-0 flex-col gap-1.5 overflow-y-auto border-t border-border px-3 py-2.5" data-testid={`${testId}-detail`}>
          <div className="flex items-center gap-2">
            <KindMark kind={kindOf(kinds, selected.kind)} />
            <T size="xs" tone="secondary" truncate className="flex-1">
              {`${names.get(selected.actorId) ?? selected.actorId}, ${formatClock(selected.at - startAt)}`}
            </T>
            {onSeek && (
              <Button size="sm" variant="secondary" icon={<PlayCircleIcon />} onClick={() => onSeek(selected.at)} data-testid={`${testId}-detail-seek`}>
                Play from here
              </Button>
            )}
            <IconButton size="sm" aria-label="Close the entry" icon={<CloseIcon />} onClick={() => select(null)} />
          </div>
          <T as="p" size="sm" weight="medium" wrap>{selected.summary}</T>
          {renderDetail?.(selected)}
        </section>
      )}
    </section>
  );
}

function FilterGroup({ title, counts, chosen, onChange, labelOf }: {
  title: string;
  counts: readonly [string, number][];
  chosen: ReadonlySet<string>;
  onChange: (next: ReadonlySet<string>) => void;
  labelOf: (key: string) => string;
}) {
  return (
    <div role="group" aria-label={title} className="flex flex-col gap-1.5">
      <SectionLabel case="sentence">{title}</SectionLabel>
      <div className="flex flex-wrap gap-1.5">
        {counts.map(([key, count]) => (
          <FilterChip key={key} active={chosen.has(key)} onClick={() => onChange(toggled(chosen, key))}>
            {`${labelOf(key)} ${count}`}
          </FilterChip>
        ))}
      </div>
    </div>
  );
}

/** The kind's icon in its tone, or a dot for a kind without one; its label is for screen readers. */
function KindMark({ kind }: { kind: SessionTimelineKind }) {
  const tone = toneKey(kind.tone ?? 'neutral');
  return (
    <span className={cn('grid size-4 shrink-0 place-items-center [&_svg]:size-4', TONE_TEXT[tone])} title={kind.label}>
      {kind.icon ?? <span className={cn('size-1.5 rounded-full', TONE_SOLID_BG[tone])} />}
      <VisuallyHidden>{`${kind.label}:`}</VisuallyHidden>
    </span>
  );
}

interface TimelineLineProps {
  row: TimelineRow;
  top: number;
  position: number;
  size: number;
  actor: string;
  kinds: Readonly<Record<string, SessionTimelineKind>>;
  startAt: number;
  active: boolean;
  current: boolean;
  selected: boolean;
  onToggleRun: (key: string) => void;
  onChoose: (entry: SessionTimelineEntry) => void;
  onSeek?: (at: number) => void;
  testId: string;
}

const LINE = 'flex h-full min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-sm border-none bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary';
/** Names line up down the list once there is room for a column of them. */
const ACTOR = 'max-w-[40%] shrink-0 @[36rem]:w-36';

const TimelineLine = memo(function TimelineLine({ row, top, position, size, actor, kinds, startAt, active, current, selected, onToggleRun, onChoose, onSeek, testId }: TimelineLineProps) {
  const place = { top, height: ROW_HEIGHT[row.type] };
  const shared = { style: place, 'aria-setsize': size, 'aria-posinset': position } as const;
  if (row.type === 'phase') {
    return (
      <li {...shared} className="absolute inset-x-0 flex items-center gap-2 border-y border-border-subtle bg-surface-panel px-3" data-testid={`${testId}-${row.key}`}>
        <T size="xs" tone="tertiary" tabular className="w-12 shrink-0">{formatClock(row.at - startAt)}</T>
        <T size="sm" weight="semibold" truncate>{row.phase.title}</T>
        <T size="xs" tone="secondary" tabular className="shrink-0">{formatDuration(row.spentMs)}</T>
        <T size="xs" tone="tertiary" tabular className="ml-auto shrink-0">{countOf(row.count)}</T>
      </li>
    );
  }

  const time = formatClock(row.at - startAt);
  const tabIndex = active ? 0 : -1;
  const kind = kindOf(kinds, row.type === 'run' ? row.entries[0]!.kind : row.entry.kind);
  return (
    <li
      {...shared}
      data-active={active ? 'true' : undefined}
      data-selected={selected ? 'true' : undefined}
      aria-current={current ? 'time' : undefined}
      data-testid={`${testId}-${row.key}`}
      className={cn(
        'absolute inset-x-0 flex items-center gap-2 border-l-2 pl-2.5 pr-3',
        current ? 'border-primary' : 'border-transparent',
        selected ? 'bg-primary-bg' : 'hover:bg-surface-hover',
      )}
    >
      {onSeek ? (
        <button
          type="button"
          data-ui-part=""
          tabIndex={tabIndex}
          aria-label={`Play from ${time}`}
          onClick={() => onSeek(row.at)}
          className="w-12 shrink-0 cursor-pointer border-none bg-transparent p-0 text-left text-xs tabular-nums text-primary-fg hover:underline focus-visible:outline-2 focus-visible:outline-primary"
        >
          {time}
        </button>
      ) : (
        <T size="xs" tone="tertiary" tabular className="w-12 shrink-0">{time}</T>
      )}
      {row.type === 'run' ? (
        <RunLine row={row} kind={kind} actor={actor} tabIndex={tabIndex} onToggle={() => onToggleRun(row.key)} />
      ) : (
        <button type="button" data-ui-part="" data-line="" tabIndex={tabIndex} aria-pressed={selected} onClick={() => onChoose(row.entry)} className={cn(LINE, row.runKey && 'pl-4')}>
          <KindMark kind={kind} />
          <T size="sm" weight="medium" truncate className={ACTOR}>{actor}</T>
          <T size="sm" tone="secondary" truncate className="flex-1">{row.entry.summary}</T>
        </button>
      )}
    </li>
  );
});

/** "14 edits by Sam over 3 min", with Sam in the names' column. */
function RunLine({ row, kind, actor, tabIndex, onToggle }: {
  row: Extract<TimelineRow, { type: 'run' }>;
  kind: SessionTimelineKind;
  actor: string;
  tabIndex: number;
  onToggle: () => void;
}) {
  const what = `${row.entries.length} ${kind.plural}`;
  const over = `over ${formatDuration(row.entries.at(-1)!.at - row.at)}`;
  return (
    <button type="button" data-ui-part="" data-line="" tabIndex={tabIndex} aria-expanded={row.open} aria-label={`${what} by ${actor} ${over}`} onClick={onToggle} className={LINE}>
      <KindMark kind={kind} />
      <T size="sm" weight="medium" truncate className={ACTOR}>{actor}</T>
      <T size="sm" truncate>{`${what} ${over}`}</T>
      <ChevronIcon size={12} dir={row.open ? 'down' : 'right'} className="shrink-0 text-text-tertiary" />
    </button>
  );
}

export default SessionTimeline;
