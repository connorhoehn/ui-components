import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { ScenarioControls, type ScenarioControlEvent, type ScenarioControlFact, type ScenarioControlsProps } from '../ScenarioControls';

const MIN = 60_000;
const event = (id: string, over: Partial<ScenarioControlEvent> = {}): ScenarioControlEvent => ({ id, status: 'pending', what: `What ${id} is`, who: 'Dana', ...over });
const dana = { id: 'dana', name: 'Dana Whitlock', role: 'Program lead' };
const omar = { id: 'omar', name: 'Omar Reyes' };
const FACTS: ScenarioControlFact[] = [
  { id: 'teams', holder: dana, topics: ['team count'], text: 'There are a hundred teams.', said: true },
  { id: 'coaches', holder: omar, topics: ['capacity'], text: 'Nine coaches, eight teams each.' },
  { id: 'steering', holder: dana, text: 'Two of five have never seen the program.' },
];

const setup = (props: Partial<ScenarioControlsProps> = {}) => {
  const calls = { onFire: vi.fn(), onHold: vi.fn(), onRelease: vi.fn(), onSkip: vi.fn(), onHoldAll: vi.fn(), onReleaseAll: vi.fn(), onSayFact: vi.fn() };
  const all: ScenarioControlsProps = { events: [], elapsedMs: 0, totalMs: 60 * MIN, ...calls, ...props };
  const view = render(<ScenarioControls {...all} />);
  return { ...calls, ...view, update: (next: Partial<ScenarioControlsProps>) => view.rerender(<ScenarioControls {...all} {...next} />) };
};
const rows = () => within(screen.getByRole('list', { name: 'Coming events' })).queryAllByRole('listitem').map((li) => li.dataset.testid!.replace('scenario-controls-event-', ''));

describe('ScenarioControls events', () => {
  it('lists what is still to come: the due one first, then by time, then what waits for something', () => {
    setup({
      events: [
        event('waits', { waitsFor: 'Once the list is opened' }),
        event('late', { atMs: 30 * MIN }),
        event('gone', { status: 'fired', atMs: 1 }),
        event('soon', { atMs: 14 * MIN }),
        event('due', { status: 'due', atMs: 12 * MIN }),
        event('dropped', { status: 'skipped', atMs: 2 }),
      ],
      elapsedMs: 12 * MIN,
    });
    expect(rows()).toEqual(['due', 'soon', 'late', 'waits']);
    expect(screen.getByTestId('scenario-controls-event-soon')).toHaveTextContent('in 2:00');
    expect(screen.getByTestId('scenario-controls-event-waits')).toHaveTextContent('Once the list is opened');
    expect(screen.getByTestId('scenario-controls-settled')).toHaveTextContent('1 done, 1 skipped');
  });

  it('shows the next few and the rest on request', () => {
    setup({ events: Array.from({ length: 7 }, (_, i) => event(`e${i}`, { atMs: i * MIN })) });
    expect(rows()).toHaveLength(4);
    fireEvent.click(screen.getByRole('button', { name: 'Show 3 more' }));
    expect(rows()).toHaveLength(7);
  });

  it('spells out and announces the due event, and calls it a cue when only the facilitator can send it', () => {
    const { update } = setup({ events: [event('a', { status: 'due' })] });
    expect(screen.getByText('Now')).toBeInTheDocument();
    update({ events: [event('a', { status: 'due', cue: true })] });
    expect(screen.getByText('Your cue')).toBeInTheDocument();
    expect(screen.getByText('Your cue: Dana, What a is')).toBeInTheDocument();
  });

  it('fires, holds and releases the event it is pressed on', () => {
    const { onFire, onHold, onRelease } = setup({ events: [event('a'), event('b', { status: 'held' })] });
    fireEvent.click(screen.getByRole('button', { name: 'Fire now: What a is' }));
    fireEvent.click(screen.getByRole('button', { name: 'Hold: What a is' }));
    fireEvent.click(screen.getByRole('button', { name: 'Release: What b is' }));
    expect(onFire).toHaveBeenCalledWith('a');
    expect(onHold).toHaveBeenCalledWith('a');
    expect(onRelease).toHaveBeenCalledWith('b');
    expect(screen.queryByRole('button', { name: 'Hold: What b is' })).toBeNull();
  });

  it('asks for a reason on the row before it skips, and never without one', () => {
    const { onSkip } = setup({ events: [event('a', { required: true })] });
    fireEvent.click(screen.getByRole('button', { name: 'Skip: What a is' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    const reason = screen.getByRole('textbox', { name: 'Why skip: What a is' });
    expect(reason).toHaveFocus();
    expect(reason).toHaveAccessibleDescription(/record will show it was skipped/);
    expect(screen.getByRole('button', { name: 'Skip it' })).toBeDisabled();
    fireEvent.submit(reason.closest('form')!);
    expect(onSkip).not.toHaveBeenCalled();
    fireEvent.change(reason, { target: { value: '  The call dropped ' } });
    fireEvent.submit(reason.closest('form')!);
    expect(onSkip).toHaveBeenCalledWith('a', 'The call dropped');
    expect(screen.getByRole('list', { name: 'Coming events' })).toHaveFocus();
  });

  it('keeps the event on Escape and gives focus back to Skip', () => {
    const { onSkip } = setup({ events: [event('a')] });
    fireEvent.click(screen.getByRole('button', { name: 'Skip: What a is' }));
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Why skip: What a is' }), { key: 'Escape' });
    expect(onSkip).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Skip: What a is' })).toHaveFocus();
  });

  it('holds an event\'s controls until the host answers, also when it fails', async () => {
    let fail!: () => void;
    const onFire = vi.fn(() => new Promise((_, reject) => { fail = () => reject(new Error('no')); }));
    setup({ events: [event('a')], onFire });
    const fire = screen.getByRole('button', { name: 'Fire now: What a is' });
    fireEvent.click(fire);
    expect(fire).toBeDisabled();
    fireEvent.click(fire);
    expect(onFire).toHaveBeenCalledTimes(1);
    await act(async () => fail());
    expect(fire).toBeEnabled();
  });

  it('says why an act was turned down where the click was, until the next try', async () => {
    let answer: Promise<unknown> = Promise.reject(new Error('It has already happened.'));
    setup({ events: [event('a'), event('b')], facts: FACTS, onFire: () => answer, onDeflect: () => Promise.reject(new Error('Omar has nothing left to say.')) });
    const row = screen.getByTestId('scenario-controls-event-a');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Fire now: What a is' })); });
    expect(within(row).getByRole('alert')).toHaveTextContent('It has already happened.');
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Omar Reyes doesn’t know' })); });
    expect(within(row).queryByRole('alert')).toBeNull();
    expect(within(screen.getByRole('region', { name: 'Omar Reyes' })).getByRole('alert')).toHaveTextContent('Omar has nothing left to say.');
    answer = Promise.resolve();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Fire now: What a is' })); });
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('a person can say they do not know, and only where the host allows it', () => {
    const onDeflect = vi.fn();
    const { update } = setup({ facts: FACTS, onDeflect });
    fireEvent.click(screen.getByRole('button', { name: 'Dana Whitlock doesn’t know' }));
    expect(onDeflect).toHaveBeenCalledWith('dana');
    update({ onDeflect: undefined });
    expect(screen.queryByRole('button', { name: /doesn’t know/ })).toBeNull();
    update({ state: 'ended' });
    expect(screen.queryByRole('button', { name: /doesn’t know/ })).toBeNull();
  });

  it('has no controls when it is given no callbacks, or when the scenario has ended', () => {
    const { unmount } = render(<ScenarioControls events={[event('a')]} facts={FACTS} elapsedMs={0} totalMs={MIN} />);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    unmount();
    setup({ events: [event('a', { status: 'due' })], facts: FACTS, state: 'ended' });
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(screen.getByText('Ended')).toBeInTheDocument();
  });
});

describe('ScenarioControls clock', () => {
  beforeEach(() => { vi.useFakeTimers({ now: 1_000_000 }); });
  afterEach(() => { vi.useRealTimers(); });
  const clock = () => screen.getByTestId('scenario-controls-clock').textContent;

  it('counts on from the host\'s value at the scenario\'s pace', () => {
    const { update } = setup({ elapsedMs: 10 * MIN, pace: 2 });
    expect(clock()).toBe('10:0050:00 left');
    act(() => { vi.advanceTimersByTime(30_000); });
    expect(clock()).toBe('11:0049:00 left');
    update({ elapsedMs: 20 * MIN, pace: 1 });
    expect(clock()).toBe('20:0040:00 left');
  });

  it('stands still on hold, and says how far over it is', () => {
    const { onReleaseAll, update } = setup({ elapsedMs: 10 * MIN, state: 'held' });
    act(() => { vi.advanceTimersByTime(30_000); });
    expect(clock()).toBe('10:0050:00 left');
    fireEvent.click(screen.getByRole('button', { name: 'Release all' }));
    expect(onReleaseAll).toHaveBeenCalled();
    update({ elapsedMs: 61 * MIN, state: 'running' });
    expect(clock()).toBe('1:01:001:00 over');
  });
});

describe('ScenarioControls facts', () => {
  it('groups facts by holder, marks what was said and says one', () => {
    const { onSayFact } = setup({ facts: FACTS });
    const group = screen.getByRole('region', { name: 'Dana Whitlock' });
    expect(within(group).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByTestId('scenario-controls-fact-teams')).toHaveAttribute('data-said', 'true');
    expect(screen.getByText('1 of 3 said')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Say it: Nine coaches, eight teams each.' }));
    expect(onSayFact).toHaveBeenCalledWith('coaches');
    expect(screen.getByRole('button', { name: 'Say again: There are a hundred teams.' })).toBeInTheDocument();
  });

  it('finds a fact by its topic, its words or its holder', () => {
    setup({ facts: FACTS });
    const search = screen.getByTestId('scenario-controls-fact-search');
    fireEvent.change(search, { target: { value: 'capacity' } });
    expect(screen.getByTestId('scenario-controls-fact-coaches')).toBeInTheDocument();
    expect(screen.queryByTestId('scenario-controls-fact-teams')).toBeNull();
    fireEvent.change(search, { target: { value: 'dana five' } });
    expect(screen.getByTestId('scenario-controls-fact-steering')).toBeInTheDocument();
    fireEvent.change(search, { target: { value: 'weather' } });
    expect(screen.getByText('Nobody knows anything about “weather”.')).toBeInTheDocument();
  });
});
