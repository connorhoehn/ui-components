import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { ScenarioDesk, type ScenarioDeskProps } from '../ScenarioDesk';
import { matchingFacts } from '../ScenarioAnswers';
import type { ScenarioControlFact } from '../ScenarioControls';
import { SessionFeed, type SessionFeedItem } from '../SessionFeed';

const MIN = 60_000;
const marek = { id: 'marek', name: 'Marek Dunn', role: 'Wrote it' };
const renata = { id: 'renata', name: 'Renata Costa', role: 'Does the bills' };
const FACTS: ScenarioControlFact[] = [
  { id: 'spaces', holder: marek, topics: ['two spaces', 'broken lines'], text: 'A line can have two spaces in a row.' },
  { id: 'paid', holder: renata, topics: ['money', 'rejected'], text: 'We send the broken lines back, word for word.' },
  { id: 'sample', holder: marek, topics: ['sample'], text: 'I made the sample by hand.' },
  { id: 'friday', holder: marek, topics: ['splitter'], text: 'I wrote it on a Friday.', said: true },
  { id: 'server', holder: renata, topics: ['server'], text: 'It runs at night.' },
];
const line = (id: string, over: Partial<SessionFeedItem> = {}): SessionFeedItem => ({ id, atMs: 4 * MIN, icon: null, what: `did ${id}`, ...over });

function setup(props: Partial<ScenarioDeskProps> = {}) {
  const calls = { onFire: vi.fn(), onHold: vi.fn(), onRelease: vi.fn(), onSkip: vi.fn(), onHoldAll: vi.fn(), onReleaseAll: vi.fn(), onSayFact: vi.fn(), onDeflect: vi.fn() };
  render(<ScenarioDesk
    events={[
      { id: 'late', status: 'pending', what: 'Shows the bill', who: 'Renata Costa', atMs: 20 * MIN },
      { id: 'soon', status: 'pending', what: 'Asks where it is slow', who: 'Marek Dunn', atMs: 10 * MIN },
    ]}
    facts={FACTS} feed={[line('b'), line('a')]} elapsedMs={8 * MIN} totalMs={40 * MIN} data-testid="desk" {...calls} {...props}
  />);
  return calls;
}

describe('ScenarioDesk', () => {
  it('shows the next event alone, with its acts in words, and the later ones behind a button', () => {
    const calls = setup();
    const next = screen.getByRole('list', { name: 'Next' });
    expect(within(next).getAllByRole('listitem')).toHaveLength(1);
    expect(next).toHaveTextContent('in 2:00');
    fireEvent.click(screen.getByTestId('desk-event-soon-fire'));
    fireEvent.click(screen.getByTestId('desk-event-soon-hold'));
    expect([calls.onFire.mock.calls, calls.onHold.mock.calls]).toEqual([[['soon']], [['soon']]]);
    fireEvent.click(screen.getByRole('button', { name: '1 more' }));
    expect(screen.getByTestId('desk-event-late')).toBeInTheDocument();
  });

  it('keeps the prepared answers out of sight, and opens on a few of them without the words that lead to them', () => {
    const calls = setup();
    expect(screen.queryByTestId('desk-fact-spaces')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Answer for a teammate' }));
    const answers = screen.getByTestId('desk-answers');
    expect(within(answers).getAllByRole('listitem')).toHaveLength(4);
    expect(answers).not.toHaveTextContent('two spaces, broken');
    fireEvent.change(screen.getByRole('textbox', { name: 'Search the prepared answers' }), { target: { value: 'is the money right' } });
    fireEvent.click(screen.getByTestId('desk-fact-paid-say'));
    fireEvent.click(screen.getByRole('button', { name: 'Marek Dunn doesn’t know' }));
    expect([calls.onSayFact.mock.calls, calls.onDeflect.mock.calls]).toEqual([[['paid']], [['marek']]]);
  });

  it('has nothing to press for somebody who watches, and nothing to come once it is over', () => {
    setup({ onFire: undefined, onHold: undefined, onSkip: undefined, onRelease: undefined, onHoldAll: undefined, onReleaseAll: undefined, onSayFact: undefined, onDeflect: undefined });
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['1 more']);
  });

  it('counts the checks as done, missed and still open', () => {
    setup({ state: 'ended', checks: [{ id: 'x', state: 'passed', name: 'Keeps a dump', value: '4:10' }, { id: 'y', state: 'failed', name: 'Measures first' }, { id: 'z', state: 'waiting', name: 'Tests pass' }] });
    expect(screen.getByTestId('desk-checks-summary')).toHaveTextContent('1 missed, 1 done, 1 still open');
    expect(screen.queryByRole('list', { name: 'Next' })).toBeNull();
  });
});

describe('matchingFacts', () => {
  it('puts the most words first, and leaves out what lacks one when something has them all', () => {
    expect(matchingFacts(FACTS, 'broken lines').map((f) => f.id)).toEqual(['spaces', 'paid']);
    expect(matchingFacts(FACTS, 'who gets the rejected lines?').map((f) => f.id)[0]).toBe('paid');
    expect(matchingFacts(FACTS, 'zebra')).toEqual([]);
  });
});

describe('SessionFeed', () => {
  it('gives a line its end, its count and its answer', () => {
    render(<SessionFeed aria-label="Now" items={[
      line('test', { what: 'cargo test', code: true, state: 'failed', detail: 'running 4 tests', times: 3, mark: 'gdb' }),
      line('ask', { what: 'Is it paid?', reply: { from: renata, text: 'Every line.' } }),
    ]} />);
    const [test, ask] = screen.getAllByTestId('session-feed-item');
    expect(test).toHaveTextContent(/cargo test.*gdb.*×3.*running 4 tests.*Failed/);
    expect(ask).toHaveTextContent('Renata Costa Every line.');
  });

  it('has an offered answer said once, and says why when it could not be', async () => {
    let refuse = (_: Error) => {};
    const onTake = vi.fn(() => new Promise<void>((_, reject) => { refuse = reject; }));
    render(<SessionFeed aria-label="Now" items={[line('ask', { offer: { from: marek, text: 'By hand.', onTake } })]} />);
    const say = screen.getByRole('button', { name: 'Say it: By hand.' });
    fireEvent.click(say);
    expect(say).toBeDisabled();
    await act(async () => refuse(new Error('The round is on hold.')));
    expect(screen.getByRole('alert')).toHaveTextContent('The round is on hold.');
    expect(onTake).toHaveBeenCalledTimes(1);
  });
});
