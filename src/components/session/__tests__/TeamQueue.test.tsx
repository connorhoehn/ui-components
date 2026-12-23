import { act, fireEvent, render, screen } from '@testing-library/react';
import { TeamQueue, type TeamQueueHand, type TeamQueueProps } from '../TeamQueue';

const kian: TeamQueueHand = { id: 'fact:left-out', name: 'Kian Shah', role: 'Keeps the list', words: 'The other 22 closed last year.', why: 'Asked: “Where are the other 22?”' };
const joe: TeamQueueHand = { id: 'event:gloves', name: 'Joe Park', role: 'Fixes cold rooms', words: 'I’ve got gloves on.', why: 'Planned for minute 15' };
const nadia: TeamQueueHand = { id: 'event:signal', name: 'Nadia Ruiz', words: 'There’s no signal in a cold room.', why: 'Planned for minute 21' };

const setup = (props: Partial<TeamQueueProps> = {}) => {
  const calls = { onLetIn: vi.fn(), onNotNow: vi.fn(), onAnyoneElse: vi.fn() };
  const all: TeamQueueProps = { hands: [kian, joe, nadia], ...calls, ...props };
  const view = render(<TeamQueue {...all} />);
  return { ...calls, update: (hands: TeamQueueHand[], next: Partial<TeamQueueProps> = {}) => view.rerender(<TeamQueue {...all} hands={hands} {...next} />) };
};
const card = () => screen.getByTestId('team-queue-card');
const place = () => screen.getByRole('group', { name: 'Who wants to speak' });

describe('TeamQueue', () => {
  it('has the first hand on the card, with who, the words and why, and the others as faces', () => {
    setup();
    expect(card()).toHaveTextContent(/Kian Shah.*Keeps the list.*The other 22 closed last year\..*Where are the other 22\?/);
    expect(card()).not.toHaveTextContent('gloves');
    expect(screen.getByTestId('team-queue-words')).toHaveClass('line-clamp-3');
    expect(screen.getByRole('img', { name: 'Waiting next: Joe Park, Nadia Ruiz' })).toBeInTheDocument();
    expect(screen.getByTitle('Joe Park')).toBeInTheDocument();
  });

  it('has a face for a person, however many hands they have up', () => {
    setup({ hands: [kian, joe, { ...joe, id: 'fact:door' }] });
    expect(screen.getByRole('img', { name: 'Waiting next: Joe Park' })).toBeInTheDocument();
  });

  it('lets the one on the card in, or not now, and asks for anyone else', () => {
    const { onLetIn, onNotNow, onAnyoneElse } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Let in Kian' }));
    fireEvent.click(screen.getByRole('button', { name: 'Not now, Kian' }));
    fireEvent.click(screen.getByRole('button', { name: 'Anyone else?' }));
    expect([onLetIn.mock.calls, onNotNow.mock.calls, onAnyoneElse.mock.calls]).toEqual([[['fact:left-out']], [['fact:left-out']], [[]]]);
  });

  it('is one line and the button while nobody waits, in a place that keeps its height', () => {
    const { update } = setup();
    expect(place()).toHaveClass('min-h-46.5');
    update([]);
    expect(screen.queryByTestId('team-queue-card')).toBeNull();
    expect(place()).toHaveTextContent(/^Nobody is waiting$/);
    expect(place()).toHaveClass('min-h-46.5');
    update([], { empty: 'Nobody has anything to add' });
    expect(screen.getByTestId('team-queue-empty')).toHaveTextContent('Nobody has anything to add');
    expect(screen.getByRole('button', { name: 'Anyone else?' })).toBeInTheDocument();
  });

  it('takes one press until the answer, and says on the card why it was turned down', async () => {
    let refuse: (e: Error) => void = () => undefined;
    const onLetIn = vi.fn(() => new Promise<void>((_, no) => { refuse = no; }));
    const { onNotNow, update } = setup({ onLetIn });
    const letIn = screen.getByRole('button', { name: 'Let in Kian' });
    letIn.focus();
    fireEvent.click(letIn);
    fireEvent.click(letIn);
    fireEvent.click(screen.getByRole('button', { name: 'Not now, Kian' }));
    expect(letIn).toHaveAttribute('aria-disabled', 'true');
    expect(onLetIn).toHaveBeenCalledTimes(1);
    expect(onNotNow).not.toHaveBeenCalled();
    await act(async () => refuse(new Error('Joe is still speaking.')));
    expect(screen.getByRole('alert')).toHaveTextContent('Joe is still speaking.');
    expect(letIn).toHaveAttribute('aria-disabled', 'false');
    expect(letIn).toHaveFocus();
    // What was said of one hand is not said of the next.
    update([joe]);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('says why nobody could be asked', async () => {
    setup({ hands: [], onAnyoneElse: () => Promise.reject(new Error('The round is on hold.')) });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Anyone else?' })); });
    expect(screen.getByRole('alert')).toHaveTextContent('The round is on hold.');
  });

  it('keeps the keyboard at the card’s place when a card leaves with the focus in it, and lets it be otherwise', () => {
    const { update } = setup();
    screen.getByRole('button', { name: 'Let in Kian' }).focus();
    update([joe, nadia]);
    expect(place()).toHaveFocus();
    const anyone = screen.getByRole('button', { name: 'Anyone else?' });
    anyone.focus();
    update([]);
    expect(anyone).toHaveFocus();
  });

  it('says each hand once, as it goes up', () => {
    const { update } = setup({ hands: [joe] });
    const said = screen.getByTestId('team-queue-said');
    expect(said).toHaveTextContent('Joe Park wants to speak. Planned for minute 15.');
    // Kian goes first and Joe comes back to the front: only Kian is news.
    update([kian, joe]);
    expect(said).toHaveTextContent(/^Kian Shah wants to speak\. Asked: “Where are the other 22\?”\.$/);
    update([joe]);
    expect(said).not.toHaveTextContent('Joe');
    update([]);
    expect(said).toHaveTextContent('');
    update([joe]);
    expect(said).toHaveTextContent('Joe Park wants to speak.');
  });

  it('has nothing to press for somebody who only watches', () => {
    setup({ onLetIn: undefined, onNotNow: undefined, onAnyoneElse: undefined });
    expect(card()).toHaveTextContent('The other 22 closed last year.');
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });
});
