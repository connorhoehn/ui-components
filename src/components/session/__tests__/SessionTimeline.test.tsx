import { fireEvent, render, screen, within } from '@testing-library/react';
import { SessionTimeline, type SessionTimelineEntry, type SessionTimelineKind, type SessionTimelineProps } from '../SessionTimeline';
import { overviewBars, timelineRows } from '../sessionTimelineModel';

const MIN = 60_000;
const KINDS: Record<string, SessionTimelineKind> = {
  edit: { label: 'Edit', plural: 'edits' },
  event: { label: 'Event', tone: 'info' },
  failure: { label: 'Failed run', tone: 'danger' },
};
const ACTORS = [{ id: 'sam', name: 'Sam' }, { id: 'lee', name: 'Lee' }];
const entry = (id: string, at: number, kind = 'event', actorId = 'sam'): SessionTimelineEntry => ({ id, at, kind, actorId, summary: `Summary of ${id}` });
const edits = (n: number, from: number, every: number, actorId = 'sam') => Array.from({ length: n }, (_, i) => entry(`${actorId}-edit-${from}-${i}`, from + i * every, 'edit', actorId));

const setup = (props: Partial<SessionTimelineProps> = {}) => {
  const all: SessionTimelineProps = { entries: [], actors: ACTORS, kinds: KINDS, startAt: 0, ...props };
  const view = render(<SessionTimeline {...all} />);
  return { ...view, update: (next: Partial<SessionTimelineProps>) => view.rerender(<SessionTimeline {...all} {...next} />) };
};
const lines = () => [...document.querySelectorAll('li')].map((li) => li.dataset.testid!.replace('session-timeline-', ''));

describe('SessionTimeline rows', () => {
  it('writes a phase with its time spent, then who did what and when', () => {
    setup({
      entries: [entry('b', 9 * MIN, 'event', 'lee'), entry('a', 1 * MIN)],
      phases: [{ id: 'one', title: 'Reading', startAt: 0 }, { id: 'two', title: 'Planning', startAt: 8 * MIN }],
      endAt: 20 * MIN,
    });
    expect(lines()).toEqual(['phase:one', 'a', 'phase:two', 'b']);
    expect(screen.getByTestId('session-timeline-phase:one')).toHaveTextContent('0:00Reading8 min1 entry');
    expect(screen.getByTestId('session-timeline-phase:two')).toHaveTextContent('12 min');
    expect(screen.getByTestId('session-timeline-b')).toHaveTextContent('9:00Event:LeeSummary of b');
  });

  it('folds a stretch of the same thing by one person, and opens it', () => {
    setup({ entries: [...edits(14, 0, 180_000 / 13), entry('after', 4 * MIN)] });
    const run = screen.getByRole('button', { name: '14 edits by Sam over 3 min' });
    expect(run).toHaveAttribute('aria-expanded', 'false');
    expect(lines()).toHaveLength(2);
    fireEvent.click(run);
    expect(run).toHaveAttribute('aria-expanded', 'true');
    expect(lines()).toHaveLength(16);
  });

  it('folds only kinds the host gave a plural, and not across people or long pauses', () => {
    const rows = (entries: SessionTimelineEntry[]) =>
      timelineRows({ entries, phases: [], kinds: KINDS, openRuns: new Set(), endAt: 0 }).map((row) => (row.type === 'run' ? row.entries.length : row.type));
    expect(rows([entry('a', 0), entry('b', 1), entry('c', 2)])).toEqual(['entry', 'entry', 'entry']);
    expect(rows([...edits(3, 0, 1), ...edits(3, 10, 1, 'lee')])).toEqual([3, 3]);
    expect(rows([...edits(3, 0, 1), ...edits(3, 3 * MIN, 1)])).toEqual([3, 3]);
    expect(rows(edits(2, 0, 1))).toEqual(['entry', 'entry']);
  });

  it('shows a kind or a person the host did not describe by its own key', () => {
    setup({ entries: [entry('a', 0, 'constructor', 'visitor')] });
    expect(screen.getByTestId('session-timeline-a')).toHaveTextContent('constructor:visitor');
  });

  it('says so when nothing was recorded', () => {
    setup();
    expect(screen.getByText('Nothing was recorded.')).toBeInTheDocument();
  });
});

describe('SessionTimeline filter', () => {
  it('narrows by who and by what, and clears', () => {
    setup({ entries: [entry('a', 0), entry('b', 1, 'failure'), entry('c', 2, 'failure', 'lee')] });
    fireEvent.click(screen.getByTestId('session-timeline-filter-trigger'));
    fireEvent.click(within(screen.getByRole('group', { name: 'What' })).getByRole('button', { name: 'Failed run 2' }));
    expect(lines()).toEqual(['b', 'c']);
    fireEvent.click(within(screen.getByRole('group', { name: 'Who' })).getByRole('button', { name: 'Lee 1' }));
    expect(lines()).toEqual(['c']);
    expect(screen.getByTestId('session-timeline-count')).toHaveTextContent('1 of 3 entries');
    fireEvent.click(screen.getByTestId('session-timeline-filter-clear'));
    expect(lines()).toEqual(['a', 'b', 'c']);
  });
});

describe('SessionTimeline selection and seeking', () => {
  it('selects an entry, shows the host\'s detail and closes it', () => {
    const onSelect = vi.fn();
    setup({ entries: [entry('a', 0), entry('b', 1)], onSelect, renderDetail: (e) => <p>{`More on ${e.id}`}</p> });
    fireEvent.click(screen.getByRole('button', { name: /Summary of b/ }));
    expect(onSelect).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'b' }));
    expect(screen.getByRole('region', { name: 'Selected entry' })).toHaveTextContent('More on b');
    fireEvent.click(screen.getByRole('button', { name: 'Close the entry' }));
    expect(onSelect).toHaveBeenLastCalledWith(null);
    expect(screen.queryByRole('region', { name: 'Selected entry' })).toBeNull();
  });

  it('hands back the moment of a line, of the selected entry and of a press on the band', () => {
    const onSeek = vi.fn();
    setup({ entries: [entry('a', 1_000 + MIN), entry('b', 1_000 + 2 * MIN)], startAt: 1_000, endAt: 1_000 + 10 * MIN, onSeek, renderDetail: () => null });
    fireEvent.click(screen.getByRole('button', { name: 'Play from 1:00' }));
    expect(onSeek).toHaveBeenLastCalledWith(1_000 + MIN);
    fireEvent.click(screen.getByRole('button', { name: /Summary of b/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Play from here' }));
    expect(onSeek).toHaveBeenLastCalledWith(1_000 + 2 * MIN);
    const band = screen.getByTestId('session-timeline-band');
    band.getBoundingClientRect = () => ({ left: 100, width: 200 }) as DOMRect;
    fireEvent.pointerDown(band, { clientX: 150 });
    expect(onSeek).toHaveBeenLastCalledWith(1_000 + 2.5 * MIN);
  });

  it('marks the line the recording is at', () => {
    const { update } = setup({ entries: [entry('a', 0), entry('b', MIN)], currentAt: 30_000 });
    expect(screen.getByTestId('session-timeline-a')).toHaveAttribute('aria-current', 'time');
    update({ currentAt: 61_000 });
    expect(screen.getByTestId('session-timeline-b')).toHaveAttribute('aria-current', 'time');
  });

  it('brings an entry the host selects into view, through a closed stretch and a filter', () => {
    const stretch = edits(5, 0, 1);
    const entries = [...stretch, entry('last', MIN, 'failure', 'lee')];
    const { update } = setup({ entries, selectedId: null });
    fireEvent.click(screen.getByTestId('session-timeline-filter-trigger'));
    fireEvent.click(within(screen.getByRole('group', { name: 'Who' })).getByRole('button', { name: 'Lee 1' }));
    expect(lines()).toEqual(['last']);
    update({ entries, selectedId: stretch[3]!.id });
    expect(screen.getByTestId(`session-timeline-${stretch[3]!.id}`)).toHaveAttribute('data-selected', 'true');
  });
});

describe('SessionTimeline keyboard and size', () => {
  it('is one tab stop: arrows move, Right opens a stretch, Left goes back and closes it', () => {
    setup({ entries: [entry('a', 0), ...edits(3, 10, 1)], phases: [{ id: 'one', title: 'Reading', startAt: 0 }] });
    const list = screen.getByRole('list');
    expect(list.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    fireEvent.keyDown(list, { key: 'ArrowDown' });
    const run = screen.getByRole('button', { name: /3 edits by Sam/ });
    expect(run).toHaveFocus();
    fireEvent.keyDown(list, { key: 'ArrowRight' });
    fireEvent.keyDown(list, { key: 'End' });
    expect(screen.getByTestId('session-timeline-sam-edit-10-2')).toContainElement(document.activeElement as HTMLElement);
    fireEvent.keyDown(list, { key: 'ArrowLeft' });
    expect(run).toHaveFocus();
    fireEvent.keyDown(list, { key: 'ArrowLeft' });
    expect(run).toHaveAttribute('aria-expanded', 'false');
  });

  it('draws only the lines in view of a log of 2,000, and still reaches the last one', () => {
    setup({ entries: Array.from({ length: 2_000 }, (_, i) => entry(`e${i}`, i * 1_000)) });
    expect(lines().length).toBeLessThan(60);
    fireEvent.keyDown(screen.getByRole('list'), { key: 'End' });
    expect(screen.getByTestId('session-timeline-e1999')).toContainElement(document.activeElement as HTMLElement);
    expect(lines().length).toBeLessThan(60);
  });
});

describe('overviewBars', () => {
  it('puts what happened in its slice, split by tone, the busiest at full height', () => {
    const bars = overviewBars([entry('a', 0), entry('b', 1), entry('c', 2, 'failure'), entry('d', 99)], KINDS, 0, 100, 10);
    expect(bars.map((bar) => bar.bin)).toEqual([0, 9]);
    expect(bars[0]!.parts.map((part) => part.tone)).toEqual(['danger', 'info']);
    expect(bars[0]!.parts.reduce((sum, part) => sum + part.height, 0)).toBeCloseTo(1);
    expect(bars[1]!.parts[0]!.height).toBeLessThan(1);
  });
});
