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

  it('something to do is done and not asked', () => {
    const onNotAsked = vi.fn();
    const { onAsked } = setup({ ask: { id: 'deploy', text: 'A server is deployed', minute: 12, change: true }, onNotAsked });
    fireEvent.click(screen.getByRole('button', { name: 'Leave out: A server is deployed' }));
    expect(onNotAsked).toHaveBeenCalledWith('deploy');
    expect(screen.getByTestId('desk-ask')).toHaveTextContent(/^To do/);
    expect(screen.queryByText('Asked')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Do it now: A server is deployed' }));
    expect(onAsked).toHaveBeenCalledWith('deploy');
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

  it('has a question about what the person just did, with what it is about, and may leave it', () => {
    const onNotAsked = vi.fn();
    const { onAsked, update } = setup({ ask: { id: 'why-this', text: 'What else could you have changed?', about: 'Edited src/sorter.cpp, 7:40' }, onNotAsked });
    expect(screen.getByTestId('desk-ask')).toHaveTextContent(/Now.*What else could you have changed\?Edited src\/sorter\.cpp, 7:40/);
    expect(screen.getByText('Time to ask: What else could you have changed?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Do not ask: What else could you have changed?' }));
    fireEvent.click(screen.getByRole('button', { name: 'Mark as asked: What else could you have changed?' }));
    expect([onNotAsked.mock.calls, onAsked.mock.calls]).toEqual([[['why-this']], [['why-this']]]);
    update({ ask: { id: 'assumed', text: 'What did you assume?', minute: 30 }, onNotAsked });
    expect(screen.queryByTestId('desk-not-asked')).toBeNull();
  });

  it('has the groundwork in the team’s place until the team is in', async () => {
    const onBringIn = vi.fn(() => Promise.reject(new Error('The groundwork is over already.')));
    const groundwork = { says: 'Take your time.', until: 10, steps: [{ id: 'crash', state: 'passed' as const, name: 'Make it crash' }, { id: 'plan', state: 'waiting' as const, name: 'Say your plan' }] };
    const { update } = setup({ groundwork, onBringIn });
    expect(screen.queryByTestId('desk-team')).toBeNull();
    expect(screen.getByTestId('desk-groundwork')).toHaveTextContent(/Take your time\..*Make it crash.*Say your plan.*The team comes in at 10:00 at the latest/);
    fireEvent.click(screen.getByRole('button', { name: 'Bring the team in' }));
    expect(await screen.findByText('The groundwork is over already.')).toBeInTheDocument();
    update({ groundwork, onBringIn: undefined });
    expect(screen.queryByRole('button', { name: 'Bring the team in' })).toBeNull();
    update({ groundwork: undefined });
    expect(screen.getByTestId('desk-team')).toBeInTheDocument();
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
