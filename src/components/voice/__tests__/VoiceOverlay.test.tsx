import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VoiceOverlay } from '../VoiceOverlay';
import { BubbleField, bubbleCount, flameHeight } from '../voiceBubbleEngine';
import { animatedWaves } from '../voiceWaveEngine';

const drawImage = vi.fn();
const stroke = vi.fn();
const context = {
  drawImage, stroke, clearRect: () => {}, fillRect: () => {}, setTransform: () => {}, beginPath: () => {}, moveTo: () => {}, lineTo: () => {},
  createRadialGradient: () => ({ addColorStop: () => {} }),
} as unknown as CanvasRenderingContext2D;
const PALETTE = { hues: ['red', 'green', 'blue'], core: 'white' } as const;

beforeEach(() => {
  vi.useFakeTimers();
  drawImage.mockClear();
  stroke.mockClear();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as never);
});
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe('VoiceOverlay', () => {
  it('shows the words, then the answer in their place, then fades with it and is gone', () => {
    const { rerender } = render(<VoiceOverlay state="listening" words="approve on two" />);
    expect(screen.getByTestId('voice-overlay-words')).toHaveTextContent('approve on two');
    expect(animatedWaves()).toBe(1);
    rerender(<VoiceOverlay state="thinking" words="approve on two" />);
    expect(screen.getByTestId('voice-overlay-words')).toHaveAttribute('data-settled');
    rerender(<VoiceOverlay state="speaking" words="approve on two" answer="2 approved." />);
    expect(screen.queryByTestId('voice-overlay-words')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('2 approved.');
    rerender(<VoiceOverlay state="rest" />);
    expect(screen.getByTestId('voice-overlay')).toHaveTextContent('2 approved.');
    act(() => { vi.advanceTimersByTime(700); });
    expect(screen.queryByTestId('voice-overlay')).toBeNull();
    expect(animatedWaves()).toBe(0);
  });

  it('is a still gradient with the words for someone who asked for less motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((media) => ({ matches: true, media, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList);
    render(<VoiceOverlay state="listening" words="go on" />);
    expect(screen.getByTestId('voice-overlay')).toHaveAttribute('data-motion', 'still');
    expect(screen.queryByTestId('voice-overlay-bubbles')).toBeNull();
    expect(screen.getByTestId('voice-overlay-words')).toHaveTextContent('go on');
  });
});

describe('flameHeight', () => {
  const mean = (x: number, level: number) => Array.from({ length: 200 }, (_, i) => flameHeight(x, i * 0.7, level, 1920, 367)).reduce((a, b) => a + b) / 200;
  it('is low in the middle and climbs both walls, higher with a voice, and never the same', () => {
    expect(mean(960, 0.7)).toBeLessThan(130);
    expect(mean(10, 0.7)).toBeGreaterThan(mean(960, 0.7) * 2.4);
    expect(mean(1910, 0.7)).toBeGreaterThan(mean(960, 0.7) * 2.4);
    expect(mean(10, 0.9)).toBeGreaterThan(mean(10, 0) * 1.3);
    expect(Math.abs(flameHeight(10, 1, 0, 1920, 367) - flameHeight(10, 3, 0, 1920, 367))).toBeGreaterThan(5);
  });
});

describe('BubbleField', () => {
  const run = (level: number, seconds: number) => {
    const field = new BubbleField();
    field.resize(1200, 180);
    let now = 1000;
    for (let i = 0; i < seconds * 60; i++) { now += 1000 / 60; field.advance(now, level); }
    drawImage.mockClear();
    stroke.mockClear();
    field.draw(context, 1, PALETTE);
    return drawImage.mock.calls.length;
  };
  it('is full of bubbles on its first frame', () => {
    expect(run(0, 0)).toBeGreaterThan(bubbleCount(1200).quiet * 0.7);
  });
  it('has more of them, and sparks, with a loud voice', () => {
    const quiet = run(0, 4);
    expect(stroke).not.toHaveBeenCalled();
    expect(run(0.9, 4)).toBeGreaterThan(quiet * 1.4);
    expect(stroke).toHaveBeenCalled();
  });
});
