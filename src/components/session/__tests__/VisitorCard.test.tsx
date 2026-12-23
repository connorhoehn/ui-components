import { act, fireEvent, render, screen } from '@testing-library/react';
import { VisitorCard } from '../VisitorCard';
import { ReleaseControl } from '../ReleaseControl';
import { CheckpointList } from '../CheckpointList';

const arun = { id: 'arun', name: 'Arun Pillai', role: 'Tester' };

describe('VisitorCard', () => {
  it('is nothing while there is nobody, and says politely who wants to join', () => {
    const { rerender } = render(<VisitorCard visitor={null} />);
    expect(screen.queryByTestId('visitor-card')).toBeNull();
    rerender(<VisitorCard visitor={{ ...arun, state: 'waiting' }} reason="He ran version 1" onLetIn={() => undefined} />);
    expect(screen.getByTestId('visitor-card-said')).toHaveTextContent('Arun Pillai, Tester, wants to join. He ran version 1');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('is not drawn while the page in front has the same, and still says who wants to join', () => {
    render(<VisitorCard visitor={{ ...arun, state: 'waiting' }} onLetIn={() => undefined} elsewhere />);
    expect(screen.queryByTestId('visitor-card')).toBeNull();
    expect(screen.getByTestId('visitor-card-said')).toHaveTextContent('Arun Pillai, Tester, wants to join.');
  });

  it('can be about somebody who is there and wants to speak, with what they will say', () => {
    render(<VisitorCard visitor={{ ...arun, state: 'waiting' }} wants="wants to speak" reason="It threw away a real email." onLetIn={() => undefined} onLater={() => undefined} laterLabel="Not now" />);
    expect(screen.getByTestId('visitor-card-said')).toHaveTextContent('Arun Pillai, Tester, wants to speak. It threw away a real email.');
    expect(screen.getByTestId('visitor-card')).toHaveTextContent('wants to speak · Tester');
    expect(screen.getByRole('button', { name: 'Not now, Arun' })).toHaveTextContent('Not now');
  });

  it('holds its buttons until the answer, and says why it was turned down', async () => {
    let refuse: (e: Error) => void = () => undefined;
    const onLetIn = vi.fn(() => new Promise<void>((_, no) => { refuse = no; }));
    render(<VisitorCard visitor={{ ...arun, state: 'waiting' }} onLetIn={onLetIn} onLater={() => undefined} />);
    fireEvent.click(screen.getByRole('button', { name: 'Let in Arun' }));
    expect(screen.getByRole('button', { name: 'Let in Arun' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Later, Arun' })).toBeDisabled();
    await act(async () => refuse(new Error('Kath is still in the room.')));
    expect(screen.getByRole('alert')).toHaveTextContent('Kath is still in the room.');
  });

  it('is moved by the arrow keys, and not by those in its own line', () => {
    render(<VisitorCard visitor={{ ...arun, state: 'in' }} points={[{ id: 'a', text: 'A point', made: false }]} onSteer={() => undefined} />);
    const card = screen.getByTestId('visitor-card');
    const at = () => card.style.top;
    const before = at();
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'ArrowDown' });
    expect(at()).toBe(before);
    fireEvent.keyDown(card, { key: 'ArrowDown' });
    expect(at()).not.toBe(before);
  });
});

describe('ReleaseControl', () => {
  it('shows the last version, the check, and why it did not start', () => {
    const onRelease = vi.fn();
    const { rerender } = render(<ReleaseControl state="out" version="Version 1, 14:32" onRelease={onRelease} />);
    expect(screen.getByTestId('release-control-version')).toHaveTextContent('Version 1, 14:32');
    fireEvent.click(screen.getByRole('button', { name: 'Release' }));
    expect(onRelease).toHaveBeenCalledTimes(1);
    rerender(<ReleaseControl state="running" version="Version 2" onRelease={onRelease} />);
    expect(screen.getByRole('button', { name: 'Checking' })).toBeDisabled();
    rerender(<ReleaseControl state="refused" version="Version 2" problem="is_spam is not defined" onRelease={onRelease} />);
    expect(screen.getByTestId('release-control-problem')).toHaveTextContent('is_spam is not defined');
  });
});

describe('CheckpointList', () => {
  it('gives a point one line, and the whole of it to whoever points at it', () => {
    render(<VisitorCard visitor={{ ...arun, state: 'in' }} points={[{ id: 'a', text: 'One lost email', detail: 'Read out one real email that it threw away.', made: false }, { id: 'b', text: 'What happened?', made: true }]} />);
    expect(screen.getByText('One lost email')).toHaveAttribute('title', 'Read out one real email that it threw away.');
    expect(screen.getByText('One lost email')).toHaveClass('truncate');
    expect(screen.getByText('What happened?')).toHaveAttribute('title', 'What happened?');
  });

  it('opens a checkpoint to its points and the answers, which lead to their moments', () => {
    const onOpen = vi.fn();
    render(<CheckpointList answeredBy="Sam" checkpoints={[{ id: 'c', title: 'Testing', visitor: arun, time: '14:02', points: [{ id: 'a', text: 'Ran it', made: true }, { id: 'b', text: 'The lost email', made: false }],
      answers: [{ id: 'x', time: '14:40', text: 'I would look at the subject first.', onOpen }], rating: '3 of 4' }]} />);
    const row = screen.getByTestId('checkpoint-list-c-toggle');
    expect(row).toHaveTextContent('1 of 2 raised');
    expect(row).toHaveTextContent('3 of 4');
    fireEvent.click(row);
    expect(screen.getByRole('list', { name: 'What Sam answered' })).toHaveTextContent('I would look at the subject first.');
    fireEvent.click(screen.getByRole('button', { name: /Go to 14:40/ }));
    expect(onOpen).toHaveBeenCalled();
  });
});
