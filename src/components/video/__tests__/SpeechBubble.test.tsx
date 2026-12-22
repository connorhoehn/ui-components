import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SpeechBubble, speechBubblePlace } from '../SpeechBubble';
import { NO_SLOTS, seatCall } from '../callSlots';

const view = { width: 1440, height: 900 };

describe('SpeechBubble (2.573.0)', () => {
  it('stands under a face and inside the window, or beside a tile on the side with the room', () => {
    expect(speechBubblePlace({ left: 1380, top: 8, right: 1408, bottom: 36 }, 'below', 90, view)).toMatchObject({ left: 1104, top: 46 });
    expect(speechBubblePlace({ left: 1280, top: 52, right: 1424, bottom: 133 }, 'beside', 90, view)).toMatchObject({ left: 950, top: 52, tip: { right: -6 } });
    expect(speechBubblePlace({ left: 16, top: 840, right: 160, bottom: 884 }, 'beside', 90, view)).toMatchObject({ left: 170, top: 794 });
    expect(speechBubblePlace(null, 'below', 90, view)).toEqual({ left: 1104, top: 16, tip: null });
  });

  it('stands over a button at the foot of the page, and under it where there is no room', () => {
    expect(speechBubblePlace({ left: 1384, top: 800, right: 1424, bottom: 840 }, 'above', 90, view)).toMatchObject({ left: 1104, top: 700, tip: { left: 294, bottom: -6 } });
    // Beside an open pane, in line with the button rather than over the pane.
    expect(speechBubblePlace({ left: 1044, top: 800, right: 1084, bottom: 840 }, 'above', 90, view)).toMatchObject({ left: 764, tip: { left: 294 } });
    expect(speechBubblePlace({ left: 40, top: 800, right: 80, bottom: 840 }, 'above', 90, view)).toMatchObject({ left: 40, tip: { left: 14 } });
    expect(speechBubblePlace({ left: 1384, top: 60, right: 1424, bottom: 100 }, 'above', 90, view)).toMatchObject({ top: 110, tip: { top: -6 } });
  });

  it('says what they are after their name', () => {
    render(<SpeechBubble name="Arun Pillai" role="Tester" text="Hi." anchor={() => null} onClose={vi.fn()} />);
    expect(screen.getByTestId('speech-bubble')).toHaveTextContent('Arun Pillai, TesterHi.');
  });

  it('is cut at four lines unless every word is wanted', () => {
    const { rerender } = render(<SpeechBubble name="Milo" text="Tell me about a time." anchor={() => null} onClose={vi.fn()} />);
    expect(screen.getByTestId('speech-bubble-words')).toHaveClass('line-clamp-4');
    rerender(<SpeechBubble name="Milo" text="Tell me about a time." anchor={() => null} onClose={vi.fn()} whole />);
    expect(screen.getByTestId('speech-bubble-words')).not.toHaveClass('line-clamp-4');
  });

  it('the words open the chat, a file has Open, × closes, and the pointer holds it', () => {
    const onOpen = vi.fn(), onClose = vi.fn(), onHold = vi.fn(), onFile = vi.fn();
    render(<SpeechBubble name="Priya" text="Look at row 40." file={{ title: 'feedback.csv', onOpen: onFile }} anchor={() => null} onOpen={onOpen} onClose={onClose} onHold={onHold} />);
    fireEvent.click(screen.getByTestId('speech-bubble-open'));
    fireEvent.click(screen.getByRole('button', { name: 'Open feedback.csv' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    fireEvent.pointerEnter(screen.getByTestId('speech-bubble'));
    expect([onOpen, onFile, onClose].map((f) => f.mock.calls.length)).toEqual([1, 1, 1]);
    expect(onHold).toHaveBeenLastCalledWith(true);
    expect(document.body).toHaveFocus();
  });
});

describe('seatCall (2.573.0)', () => {
  const people = ['a', 'b', 'c', 'd', 'e', 'f'];
  it('shows four, and a new speaker takes the place of whoever was quiet the longest', () => {
    let s = seatCall(NO_SLOTS, people, []);
    expect(s.shown).toEqual(['a', 'b', 'c', 'd']);
    s = seatCall(seatCall(s, people, ['d']), people, ['a']);
    s = seatCall(s, people, ['e']);
    expect(s.shown).toEqual(['a', 'b', 'e', 'd']);
    s = seatCall(s, people, ['f']);
    expect(s.shown).toEqual(['a', 'f', 'e', 'd']);
  });
  it('nobody moves when somebody already shown speaks, and the same answer is the same object', () => {
    const s = seatCall(seatCall(NO_SLOTS, people, []), people, ['c']);
    expect(s.shown).toEqual(['a', 'b', 'c', 'd']);
    expect(seatCall(s, people, ['c'])).toBe(s);
  });
  it('somebody who left gives the place up', () => {
    const s = seatCall(seatCall(NO_SLOTS, people, []), ['a', 'c', 'd', 'e'], []);
    expect(s.shown).toEqual(['a', 'c', 'd', 'e']);
  });
});
