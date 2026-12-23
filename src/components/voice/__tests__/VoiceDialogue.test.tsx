import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VoiceDialogue } from '../VoiceDialogue';
import { VoiceConfirmCard } from '../VoiceTurnStrip';
import { dialogueStand, dialogueWindow, inTime, lastExchange, mostBack, shortWords, type VoiceDialogueRow } from '../voiceDialogueModel';

const you = (id: string, text: string, at?: number, arriving = false): VoiceDialogueRow => ({ id, kind: 'speech', speaker: { name: 'You', role: 'person' }, text, at, arriving });
const coordinator = (id: string, text: string, at?: number): VoiceDialogueRow => ({ id, kind: 'speech', speaker: { name: 'Coordinator', role: 'coordinator' }, text, at });
const did = (id: string, text: string, at?: number): VoiceDialogueRow => ({ id, kind: 'activity', text, at });
const ids = (rows: readonly { id: string }[]) => rows.map((r) => r.id);
const SIX = [you('a', 'One.', 1), did('b', 'Did it', 2), coordinator('c', 'Two.', 3), you('d', 'Three.', 4), did('e', 'Did more', 5), coordinator('f', 'Four.', 6)];

describe('the rows of a dialogue', () => {
  it('stand by their time; at the same moment, and without a time, as they were given', () => {
    expect(ids(inTime([coordinator('late', 'x', 9), you('a', 'x', 5), did('b', 'x', 5), you('c', 'x')]))).toEqual(['a', 'b', 'c', 'late']);
  });

  it('grow paler upward, four at a time', () => {
    expect(dialogueWindow(SIX).map((i) => i.depth)).toEqual(['gone', 'gone', 3, 2, 1, 0]);
    expect(dialogueWindow(SIX.slice(0, 2)).map((i) => i.depth)).toEqual([1, 0]);
  });

  it('leave the last place, and the room of two, to a card that waits', () => {
    expect(dialogueWindow(SIX, { waiting: true }).map((i) => i.depth)).toEqual(['gone', 'gone', 'gone', 'gone', 2, 1]);
    expect(mostBack(6, true)).toBe(4);
  });

  it('roll back until the oldest stand in a full window, and no further', () => {
    expect(mostBack(6)).toBe(2);
    expect(dialogueWindow(SIX, { back: 1 }).map((i) => i.depth)).toEqual(['gone', 3, 2, 1, 0, 'ahead']);
    expect(dialogueWindow(SIX, { back: 9 }).map((i) => i.depth)).toEqual([3, 2, 1, 0, 'ahead', 'ahead']);
  });

  it('leave the last exchange at rest: the words, not what was done for them', () => {
    expect(ids(lastExchange(SIX))).toEqual(['d', 'f']);
    expect(ids(lastExchange(SIX.slice(0, 5)))).toEqual(['d', 'e']);
    expect(ids(lastExchange([coordinator('c', 'Hello.')]))).toEqual(['c']);
  });

  it('stand open for a voice, a card or what is still being read; else one line or nothing', () => {
    const still = { busy: false, waiting: false, reading: false, opened: false, hasRows: true, hint: false, rest: 'line' as const };
    expect(dialogueStand(still)).toBe('rest');
    expect(dialogueStand({ ...still, rest: 'away' })).toBe('away');
    expect(dialogueStand({ ...still, hasRows: false })).toBe('away');
    for (const on of ['busy', 'waiting', 'reading', 'opened'] as const) expect(dialogueStand({ ...still, [on]: true })).toBe('open');
    expect(dialogueStand({ ...still, hasRows: false, reading: true })).toBe('away');
  });

  it('are one or two sentences long', () => {
    expect(shortWords('One. Two! Three?')).toBe('One. Two!');
    expect(shortWords('v1.2 is out')).toBe('v1.2 is out');
    const long = `${'word '.repeat(80)}end.`;
    expect(shortWords(long).length).toBeLessThanOrEqual(221);
    expect(shortWords(long)).toMatch(/word…$/);
  });
});

describe('VoiceDialogue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null as never);
  });
  afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });
  const shown = () => screen.getAllByTestId('voice-dialogue-row').filter((r) => !r.hasAttribute('aria-hidden')).map((r) => within(r).getByTestId('voice-dialogue-words').textContent);

  it('grows the person\'s row, rolls in the answer, and shrinks to one line when it was read', () => {
    const { rerender } = render(<VoiceDialogue state="listening" rows={[you('a', 'How far', 1, true)]} />);
    expect(shown()).toEqual(['How far']);
    rerender(<VoiceDialogue state="listening" rows={[you('a', 'How far is two?', 1, true)]} />);
    expect(shown()).toEqual(['How far is two?']);
    rerender(<VoiceDialogue state="speaking" rows={[you('a', 'How far is two?', 1), coordinator('b', 'Two runs its tests.', 2)]} />);
    const rows = screen.getAllByTestId('voice-dialogue-row');
    expect(rows.map((r) => r.dataset.depth)).toEqual(['1', '0']);
    expect(rows[1]).toHaveAttribute('data-new');
    expect(screen.getByRole('status')).toHaveTextContent('Coordinator: Two runs its tests.');
    rerender(<VoiceDialogue state="rest" rows={[you('a', 'How far is two?', 1), coordinator('b', 'Two runs its tests.', 2)]} />);
    expect(screen.getByTestId('voice-dialogue')).toHaveAttribute('data-stand', 'open');
    act(() => { vi.advanceTimersByTime(3_300); });
    expect(screen.getByTestId('voice-dialogue')).toHaveAttribute('data-stand', 'rest');
    act(() => { vi.advanceTimersByTime(700); });
    expect(screen.queryByRole('log')).toBeNull();
    expect(screen.getByTestId('voice-dialogue-line')).toHaveTextContent('How far is two?');
    fireEvent.click(screen.getByRole('button', { name: 'Show the dialogue' }));
    expect(shown()).toHaveLength(2);
  });

  it('keeps the dialogue over a card that asks, which is its last row', () => {
    const onConfirm = vi.fn();
    render(<VoiceDialogue state="rest" rows={SIX} card={<VoiceConfirmCard pending={{ title: 'Let 2 run this?', onConfirm, onCancel: () => {} }} />} />);
    expect(shown()).toEqual(['Did more', 'Four.']);
    const card = screen.getByTestId('voice-dialogue-card');
    expect(screen.getByRole('log').compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(within(card).getByRole('button', { name: 'Confirm' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('rolls back with the wheel and the arrow keys, and comes back for something new', () => {
    const { rerender } = render(<VoiceDialogue state="speaking" rows={SIX} />);
    const log = screen.getByRole('log');
    fireEvent.wheel(log, { deltaY: -50 });
    expect(shown()).toEqual(['Did it', 'Two.', 'Three.', 'Did more']);
    fireEvent.pointerOver(log);
    fireEvent.keyDown(document.body, { key: 'ArrowUp' });
    expect(shown()[0]).toBe('One.');
    fireEvent.keyDown(document.body, { key: 'ArrowDown' });
    expect(shown()[0]).toBe('Did it');
    rerender(<VoiceDialogue state="speaking" rows={[...SIX, you('g', 'New.', 7)]} />);
    expect(shown().at(-1)).toBe('New.');
  });

  it('goes away at rest where the page wants its foot, at once or after a while, and takes no pointer then', () => {
    const { rerender, container } = render(<VoiceDialogue state="rest" rest="away" rows={SIX} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<VoiceDialogue state="rest" restForMs={5_000} rows={SIX} />);
    expect(screen.getByTestId('voice-dialogue-line')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(5_100); });
    act(() => { vi.advanceTimersByTime(700); });
    expect(container).toBeEmptyDOMElement();
  });

  it('stands open for another conversation until all that shows of it can have been read', () => {
    const { rerender } = render(<VoiceDialogue state="rest" rows={[you('x', 'Now.', 9)]} />);
    const earlier = [you('a', 'Add that the compaction test has to pass twice in a row before the merge.', 1), did('b', 'Added to the note', 2), you('c', 'Ask Priya who signs off the release.', 3), did('d', 'Added', 4)];
    rerender(<VoiceDialogue state="rest" rows={earlier} />);
    act(() => { vi.advanceTimersByTime(5_000); });
    expect(shown()).toHaveLength(4);
    act(() => { vi.advanceTimersByTime(8_000); });
    expect(screen.getByTestId('voice-dialogue-line')).toBeInTheDocument();
  });

  it('keeps its control in one place while a hold raises it, so that the hold is not lost', () => {
    const { rerender } = render(<VoiceDialogue state="rest" rows={[]} hint="Hold Space to talk" control={<button type="button">Hold</button>} />);
    const button = screen.getByRole('button', { name: 'Hold' });
    expect(screen.getByTestId('voice-dialogue')).toHaveAttribute('data-stand', 'rest');
    rerender(<VoiceDialogue state="listening" rows={[you('a', 'Add', 1, true)]} control={<button type="button">Hold</button>} />);
    expect(screen.getByRole('button', { name: 'Hold' })).toBe(button);
  });

  it('stands on a composer docked at the foot of its page, and on none that is out of reach', () => {
    const box = (top: number, bottom: number) => ({ top, bottom, left: 0, right: 800, width: 800, height: bottom - top, x: 0, y: top, toJSON: () => ({}) }) as DOMRect;
    vi.spyOn(HTMLElement.prototype, 'offsetParent', 'get').mockImplementation(function parent(this: HTMLElement) { return this.parentElement; });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function rect(this: HTMLElement) { return this.dataset.uicKeepout ? box(700, 790) : box(0, 800); });
    const page = (inert: boolean) => <div><div inert={inert}><div data-uic-keepout="bottom" /></div><VoiceDialogue state="listening" rows={SIX} /></div>;
    const { unmount } = render(page(false));
    expect(screen.getByTestId('voice-dialogue-place')).toHaveStyle({ bottom: '108px' });
    unmount();
    render(page(true));
    expect(screen.getByTestId('voice-dialogue-place').style.bottom).toBe('');
  });

  it('floats: no edge, no ground of its own, nothing in the way of the page, the same box whatever it says', () => {
    const { rerender } = render(<VoiceDialogue state="listening" rows={[you('a', 'One', 1, true)]} />);
    const box = screen.getByTestId('voice-dialogue');
    const fire = screen.getByTestId('voice-dialogue-band');
    const classes = () => [box.className, fire.className, screen.getByTestId('voice-dialogue-place').className].join(' ');
    const first = classes();
    expect(first).not.toMatch(/\b(border|bg-|shadow)/);
    expect(box).toHaveClass('pointer-events-none', 'absolute', 'inset-0');
    rerender(<VoiceDialogue state="speaking" rows={SIX} card={<p>Sure?</p>} hint="Answering" />);
    expect(classes()).toBe(first);
    expect(box.getAttribute('style')).toBeNull();
  });

  it('burns down to an ember at rest, and goes with the words', () => {
    const { rerender } = render(<VoiceDialogue state="speaking" rows={SIX} />);
    expect(screen.getByTestId('voice-dialogue-band')).toHaveAttribute('data-state', 'speaking');
    rerender(<VoiceDialogue state="rest" rows={SIX} />);
    act(() => { vi.advanceTimersByTime(13_000); });
    expect(screen.getByTestId('voice-dialogue-band')).toHaveAttribute('data-state', 'ember');
    rerender(<VoiceDialogue state="rest" rest="away" rows={SIX} />);
    act(() => { vi.advanceTimersByTime(700); });
    expect(screen.queryByTestId('voice-dialogue-band')).toBeNull();
  });

  it('gives a flush card its frame: the buttons beside the title, after a note when there is one', () => {
    const pending = { title: 'Let 2 run this?', detail: 'npm test', onConfirm: () => {}, onCancel: () => {} };
    const { rerender } = render(<VoiceConfirmCard flush pending={pending} />);
    const before = (a: HTMLElement, b: HTMLElement) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(before(screen.getByRole('button', { name: 'Confirm' }), screen.getByText('npm test'))).toBe(true);
    rerender(<VoiceConfirmCard flush pending={{ ...pending, noteDefault: 'Yes' }} />);
    expect(before(screen.getByRole('textbox'), screen.getByRole('button', { name: 'Confirm' }))).toBe(true);
  });

  it('has no field to type in, but for what a host puts at its foot', () => {
    const { rerender, container } = render(<VoiceDialogue state="listening" rows={SIX} hint="Listening" />);
    expect(container.querySelector('input, textarea')).toBeNull();
    rerender(<VoiceDialogue state="rest" rest="away" rows={[]} foot={<input aria-label="Write, or ask" />} />);
    expect(screen.getByLabelText('Write, or ask')).toBeInTheDocument();
  });
});
