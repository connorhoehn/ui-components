import { render, screen, fireEvent, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CommandPalette,
  CommandPaletteProvider,
  EXACT_MATCH_SCORE,
  rankPaletteItem,
  useCommandPalette,
  type Command,
  type PaletteRecordGroup,
  type RankPaletteItem,
} from '../CommandPalette';

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
if (typeof globalThis.ResizeObserver === 'undefined') {
  (globalThis as unknown as { ResizeObserver: typeof ResizeObserverMock }).ResizeObserver =
    ResizeObserverMock;
}
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function scrollIntoView() {};
}

const run = vi.fn();
const commands: Command[] = [
  { id: 'open-reqs', label: 'My open requests', run },
  { id: 'teams', label: 'Teams', run },
];

function Opener() {
  const { open } = useCommandPalette();
  return <button onClick={open}>open</button>;
}

function mount(groups: PaletteRecordGroup[], extra: Partial<React.ComponentProps<typeof CommandPalette>> = {}) {
  const onOpenRecord = vi.fn();
  render(
    <CommandPaletteProvider commands={commands} recentsKey={null}>
      <Opener />
      <CommandPalette searchRecords={() => Promise.resolve(groups)} onOpenRecord={onOpenRecord} {...extra} />
    </CommandPaletteProvider>,
  );
  fireEvent.click(screen.getByText('open'));
  return onOpenRecord;
}

async function typeAndSettle(v: string) {
  fireEvent.change(screen.getByTestId('command-palette-input'), { target: { value: v } });
  await act(async () => { await vi.advanceTimersByTimeAsync(250); });
  await act(async () => { await vi.advanceTimersByTimeAsync(0); });
}

async function pressEnter() {
  fireEvent.keyDown(screen.getByTestId('command-palette-input'), { key: 'Enter' });
  await act(async () => { await vi.advanceTimersByTimeAsync(0); });
}

const person = (id: string, title: string): PaletteRecordGroup => ({
  group: 'People',
  items: [{ id, title, kind: 'Person', href: `/people/${id}` }],
});

beforeEach(() => {
  vi.useFakeTimers();
  run.mockClear();
});
afterEach(() => vi.useRealTimers());

describe('rankPaletteItem', () => {
  it('scores an exact title or label above any token or fuzzy match', () => {
    const rec = { type: 'record' as const, group: 'People', record: { id: 'p1', title: 'Rhea Patel', kind: 'Person', href: '/' } };
    expect(rankPaletteItem(rec, '  rhea   PATEL ')).toBe(EXACT_MATCH_SCORE);
    expect(rankPaletteItem(rec, 'rhea')).toBeLessThanOrEqual(1);
    expect(rankPaletteItem({ type: 'command', command: commands[1] }, 'teams')).toBe(EXACT_MATCH_SCORE);
    expect(rankPaletteItem({ type: 'command', command: commands[0] }, 'mor')).toBe(0.1);
  });
});

describe('CommandPalette keyboard selection with records', () => {
  it('Enter opens the first record when the query matches no command', async () => {
    // The host's search matched on a field the palette does not see.
    const onOpen = mount([person('p-9', 'Zed Quux')]);
    await typeAndSettle('zxq');
    const rec = screen.getByTestId('command-palette-record-p-9');
    expect(rec.getAttribute('aria-selected')).toBe('true');
    await pressEnter();
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: 'p-9' }));
    expect(run).not.toHaveBeenCalled();
  });

  it('an exact record title outranks fuzzy command matches', async () => {
    // "ms" fuzzily matches "Teams" and "My open requests".
    const onOpen = mount([person('p-ms', 'MS')]);
    await typeAndSettle('ms');
    expect(screen.getByTestId('command-palette-item-teams')).toBeTruthy();
    const options = screen.getAllByRole('option');
    expect(options[0]).toBe(screen.getByTestId('command-palette-record-p-ms'));
    expect(options[0].getAttribute('aria-selected')).toBe('true');
    await pressEnter();
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: 'p-ms' }));
  });

  it('keeps an exactly matching command first over a record that only contains the query', async () => {
    const onOpen = mount([person('p-t', 'Teams offsite planner')]);
    await typeAndSettle('teams');
    expect(screen.getByTestId('command-palette-item-teams').getAttribute('aria-selected')).toBe('true');
    await pressEnter();
    expect(run).toHaveBeenCalledTimes(1);
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('lets the host rank rows with rankItem', async () => {
    const rankItem = vi.fn<RankPaletteItem>((item, _q, base) =>
      item.type === 'record' ? 5 : item.command.id === 'teams' ? 0 : base,
    );
    const onOpen = mount([person('p-r', 'Somebody')], { rankItem });
    await typeAndSettle('team');
    expect(screen.queryByTestId('command-palette-item-teams')).toBeNull();
    expect(screen.getByTestId('command-palette-record-p-r').getAttribute('aria-selected')).toBe('true');
    expect(rankItem).toHaveBeenCalledWith(expect.objectContaining({ type: 'command' }), 'team', expect.any(Number));
    await pressEnter();
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: 'p-r' }));
  });
});
