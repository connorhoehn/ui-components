import { act, fireEvent, render, screen } from '@testing-library/react';
import { ScenarioDesk, type ScenarioDeskProps } from '../ScenarioDesk';
import { SessionFeed, type SessionFeedItem } from '../SessionFeed';

const MIN = 60_000;
const line = (id: string, over: Partial<SessionFeedItem> = {}): SessionFeedItem => ({ id, atMs: 4 * MIN, icon: null, what: `did ${id}`, ...over });

function setup(props: Partial<ScenarioDeskProps> = {}) {
  const calls = { onLetIn: vi.fn(), onNotNow: vi.fn(), onAnyoneElse: vi.fn(), onAsked: vi.fn(), onHoldAll: vi.fn(), onReleaseAll: vi.fn() };
  const all: ScenarioDeskProps = {
    feed: [line('b'), line('a')], elapsedMs: 8 * MIN, totalMs: 40 * MIN, 'data-testid': 'desk',
    hands: [{ id: 'event:hi', name: 'Marek Dunn', words: 'So where is it slow?', why: 'Planned for minute 8' }],
    ask: { id: 'assumed', text: 'What did you assume?', minute: 30 }, ...calls, ...props,
  };
  const view = render(<ScenarioDesk {...all} />);
  return { ...calls, update: (next: Partial<ScenarioDeskProps>) => view.rerender(<ScenarioDesk {...all} {...next} />) };
}

describe('ScenarioDesk', () => {
  it('has the team’s queue, whose acts are the host’s', () => {
    const calls = setup();
    expect(screen.getByTestId('desk-team-card')).toHaveTextContent('So where is it slow?');
    fireEvent.click(screen.getByTestId('desk-team-let-in'));
    fireEvent.click(screen.getByTestId('desk-team-not-now'));
    fireEvent.click(screen.getByTestId('desk-team-anyone'));
    expect([calls.onLetIn.mock.calls, calls.onNotNow.mock.calls, calls.onAnyoneElse.mock.calls.length]).toEqual([[['event:hi']], [['event:hi']], 1]);
  });

  it('says what to say while nobody waits', () => {
    const { update } = setup({ hands: [] });
    expect(screen.getByTestId('desk-team-empty')).toHaveTextContent('Nobody is waiting');
    update({ hands: [], emptyWords: 'Nobody has anything to add' });
    expect(screen.getByTestId('desk-team-empty')).toHaveTextContent('Nobody has anything to add');
  });

  it('has the next thing to ask, with its minute until it has come, and the keyboard stays when it was asked', () => {
    const { onAsked, update } = setup();
    const ask = screen.getByTestId('desk-ask');
    expect(ask).toHaveTextContent(/Minute 30.*What did you assume\?/);
    expect(screen.queryByText('Time to ask: What did you assume?')).toBeNull();
    update({ elapsedMs: 30 * MIN });
    expect(ask).toHaveTextContent(/Now.*What did you assume\?/);
    expect(screen.getByText('Time to ask: What did you assume?')).toBeInTheDocument();
    const asked = screen.getByRole('button', { name: 'Mark as asked: What did you assume?' });
    asked.focus();
    fireEvent.click(asked);
    expect(onAsked).toHaveBeenCalledWith('assumed');
    update({ ask: undefined });
    expect(screen.queryByTestId('desk-ask')).toBeNull();
    expect(screen.getByRole('group', { name: 'Next' })).toHaveFocus();
  });

  it('has a whole minute for a question that comes some time after another', () => {
    setup({ ask: { id: 'next', text: 'What would you check?', minute: 43.27 } });
    expect(screen.getByTestId('desk-ask')).toHaveTextContent('Minute 44');
  });

  it('says under the question why it was turned down', async () => {
    setup({ onAsked: () => Promise.reject(new Error('It has already happened.')) });
    await act(async () => { fireEvent.click(screen.getByTestId('desk-asked')); });
    expect(screen.getByTestId('desk-ask')).toHaveTextContent('It has already happened.');
  });

  it('has nothing to press for somebody who watches, and no queue once it is over', () => {
    const { update } = setup({ onLetIn: undefined, onNotNow: undefined, onAnyoneElse: undefined, onAsked: undefined, onHoldAll: undefined, onReleaseAll: undefined });
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(screen.getByTestId('desk-team-card')).toBeInTheDocument();
    update({ state: 'ended' });
    expect(screen.queryByTestId('desk-team')).toBeNull();
    expect(screen.queryByTestId('desk-ask')).toBeNull();
    expect(screen.getByRole('log', { name: 'What happened' })).toBeInTheDocument();
  });

  it('counts the checks as done, missed and still open', () => {
    setup({ state: 'ended', checks: [{ id: 'x', state: 'passed', name: 'Keeps a dump', value: '4:10' }, { id: 'y', state: 'failed', name: 'Measures first' }, { id: 'z', state: 'waiting', name: 'Tests pass' }] });
    expect(screen.getByTestId('desk-checks-summary')).toHaveTextContent('1 missed, 1 done, 1 still open');
  });
});

describe('ScenarioDesk clock', () => {
  beforeEach(() => { vi.useFakeTimers({ now: 1_000_000 }); });
  afterEach(() => { vi.useRealTimers(); });
  const clock = () => screen.getByTestId('desk-clock').textContent;

  it('counts on from the host\'s value at the scenario\'s pace', () => {
    const { update } = setup({ elapsedMs: 10 * MIN, pace: 2 });
    expect(clock()).toBe('10:0030:00 left');
    act(() => { vi.advanceTimersByTime(30_000); });
    expect(clock()).toBe('11:0029:00 left');
    update({ elapsedMs: 20 * MIN, pace: 1 });
    expect(clock()).toBe('20:0020:00 left');
  });

  it('stands still on hold, and says how far over it is', () => {
    const { onHoldAll, onReleaseAll, update } = setup({ elapsedMs: 10 * MIN, state: 'held' });
    act(() => { vi.advanceTimersByTime(30_000); });
    expect(clock()).toBe('10:0030:00 left');
    fireEvent.click(screen.getByRole('button', { name: 'Release all' }));
    update({ elapsedMs: 41 * MIN, state: 'running' });
    expect(clock()).toBe('41:001:00 over');
    fireEvent.click(screen.getByRole('button', { name: 'Hold all' }));
    expect([onReleaseAll.mock.calls.length, onHoldAll.mock.calls.length]).toEqual([1, 1]);
  });

  it('holds its button until the host answers', async () => {
    let answer: () => void = () => undefined;
    setup({ onHoldAll: () => new Promise<void>((done) => { answer = done; }) });
    const hold = screen.getByRole('button', { name: 'Hold all' });
    fireEvent.click(hold);
    expect(hold).toBeDisabled();
    await act(async () => answer());
    expect(hold).toBeEnabled();
  });
});

describe('SessionFeed', () => {
  it('gives a line its end, its count and its answer', () => {
    render(<SessionFeed aria-label="Now" items={[
      line('test', { what: 'cargo test', code: true, state: 'failed', detail: 'running 4 tests', times: 3, mark: 'gdb' }),
      line('ask', { what: 'Is it paid?', reply: { from: { name: 'Renata Costa' }, text: 'Every line.' } }),
    ]} />);
    const [test, ask] = screen.getAllByTestId('session-feed-item');
    expect(test).toHaveTextContent(/cargo test.*gdb.*×3.*running 4 tests.*Failed/);
    expect(ask).toHaveTextContent('Renata Costa Every line.');
  });
});
