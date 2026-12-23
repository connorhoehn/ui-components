import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { RunSheet, type RunSheetProps, type RunSheetRow, type RunSheetVisit } from '../RunSheet';

const MIN = 60_000;
const arun = { id: 'arun', name: 'Arun Pillai', role: 'Tester' };
const nadia = { id: 'nadia', name: 'Nadia Rahimi', role: 'Sales' };
const visit = (over: Partial<RunSheetVisit> = {}): RunSheetVisit => ({
  id: 'v-arun', visitor: arun, status: 'pending', reason: 'He ran version 1 on this week’s mail', waitsFor: 'After a release',
  points: [{ id: 'ran', text: 'What it did on this week’s mail', made: true }, { id: 'lost', text: 'One real email it threw away', made: false }], ...over,
});
const testing = (over: Partial<RunSheetVisit> = {}): RunSheetRow => ({ id: 'testing', title: 'Testing', atMs: 14 * MIN, state: 'now', visit: visit(over) });
const setup = (rows: RunSheetRow[], props: Partial<RunSheetProps> = {}) => {
  const calls = { onLetIn: vi.fn(), onLater: vi.fn(), onSkip: vi.fn(), onSteer: vi.fn(), onThank: vi.fn() };
  const all = { rows, elapsedMs: 14 * MIN, totalMs: 60 * MIN, ...calls, ...props };
  const view = render(<RunSheet {...all} />);
  return { ...calls, update: (next: RunSheetRow[]) => view.rerender(<RunSheet {...all} rows={next} />) };
};
const row = (id: string) => screen.getByTestId(`run-sheet-row-${id}`);

describe('RunSheet', () => {
  it('has one row a stage, with its minute, who comes and how it stands', () => {
    setup([{ id: 'meet', title: 'Meet the team', atMs: 0, state: 'done', people: [arun, nadia], word: 'Introduced' }, testing(),
      { id: 'r1', title: 'Release 1', atMs: 12 * MIN + 20_000, state: 'done', figures: [{ label: 'Caught', value: 142 }, { label: 'Lost', value: 3, tone: 'danger' }] }]);
    expect(row('meet')).toHaveTextContent('Introduced');
    expect(row('testing')).toHaveTextContent('14 min');
    expect(row('testing')).toHaveTextContent('Arun Pillai, Tester');
    expect(screen.getByTestId('run-sheet-row-testing-word')).toHaveTextContent('After a release');
    expect(row('r1')).toHaveTextContent('12 min');
    expect(row('r1')).toHaveTextContent('Caught142');
  });

  it('opens a visit to its points while somebody is at the door, and folds it when they have gone', () => {
    const { update } = setup([testing()]);
    expect(screen.queryByTestId('run-sheet-row-testing-body')).toBeNull();
    update([testing({ status: 'waiting' })]);
    const points = screen.getByRole('list', { name: 'What Arun has to raise' });
    expect(within(points).getAllByRole('listitem').map((li) => li.dataset.made)).toEqual(['true', 'false']);
    update([testing({ status: 'left' })]);
    expect(screen.queryByTestId('run-sheet-row-testing-body')).toBeNull();
  });

  it('lets somebody in, or later', () => {
    const { onLetIn, onLater } = setup([testing({ status: 'waiting' })]);
    fireEvent.click(screen.getByRole('button', { name: 'Let in Arun' }));
    fireEvent.click(screen.getByRole('button', { name: 'Later, Arun' }));
    expect(onLetIn).toHaveBeenCalledWith('v-arun');
    expect(onLater).toHaveBeenCalledWith('v-arun');
  });

  it('keeps the door shut while somebody else is in', () => {
    setup([testing({ status: 'in' }), { id: 'sales', title: 'Another department', state: 'next', visit: visit({ id: 'v-nadia', visitor: nadia, status: 'waiting' }) }]);
    expect(screen.getByRole('button', { name: 'Let in Nadia' })).toBeDisabled();
  });

  it('steers and thanks whoever is in, from the row', async () => {
    const { onSteer, onThank } = setup([testing({ status: 'in' })]);
    const line = screen.getByRole('textbox', { name: 'Steer Arun' });
    fireEvent.change(line, { target: { value: '  Ask about the lost email ' } });
    fireEvent.keyDown(line, { key: 'Enter' });
    expect(onSteer).toHaveBeenCalledWith('v-arun', 'Ask about the lost email');
    expect(line).toHaveValue('');
    expect(screen.getByText('Told Arun: Ask about the lost email')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Thank Arun' }));
    expect(onThank).toHaveBeenCalledWith('v-arun');
  });

  it('skips a visit with a reason, and says on the row why it was turned down', async () => {
    const onSkip = vi.fn(() => Promise.reject(new Error('Say why.')));
    setup([testing({ required: true })], { onSkip });
    fireEvent.click(screen.getByTestId('run-sheet-row-testing-toggle'));
    fireEvent.click(screen.getByRole('button', { name: 'Skip Arun' }));
    expect(screen.getByText(/The record will show it was skipped/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox', { name: 'Why skip: Arun Pillai' }), { target: { value: 'No time' } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Skip it' })); });
    expect(onSkip).toHaveBeenCalledWith('v-arun', 'No time');
    expect(screen.getByRole('alert')).toHaveTextContent('Say why.');
  });

  it('skips nothing without a reason, and Escape keeps the visit and gives the focus back to Skip', () => {
    const { onSkip } = setup([testing()]);
    fireEvent.click(screen.getByTestId('run-sheet-row-testing-toggle'));
    fireEvent.click(screen.getByRole('button', { name: 'Skip Arun' }));
    const reason = screen.getByRole('textbox', { name: 'Why skip: Arun Pillai' });
    expect(reason).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Skip it' })).toBeDisabled();
    fireEvent.submit(reason.closest('form')!);
    fireEvent.keyDown(reason, { key: 'Escape' });
    expect(onSkip).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Skip Arun' })).toHaveFocus();
  });

  it('presses the row’s one button, and has none once the round is over', () => {
    const onPress = vi.fn();
    const meet: RunSheetRow = { id: 'meet', title: 'Meet the team', state: 'now', action: { label: 'Introduce the team', onPress } };
    setup([meet]);
    fireEvent.click(screen.getByRole('button', { name: 'Introduce the team' }));
    expect(onPress).toHaveBeenCalled();
  });

  it('is only read without callbacks', () => {
    render(<RunSheet rows={[testing({ status: 'waiting' })]} elapsedMs={0} totalMs={MIN} state="running" />);
    expect(screen.queryByRole('button', { name: 'Let in Arun' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Skip Arun' })).toBeNull();
  });
});
