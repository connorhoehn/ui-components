import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VoiceConfirmCard } from '../VoiceTurnStrip';
import { VoiceOverlay } from '../VoiceOverlay';
import { BubbleField, bubbleCount, flameHeight } from '../voiceBubbleEngine';
import { animatedWaves } from '../voiceWaveEngine';

const drawImage = vi.fn();
const stroke = vi.fn();
const context = {
  drawImage, stroke, clearRect: () => {}, fillRect: () => {}, setTransform: () => {}, beginPath: () => {}, moveTo: () => {}, lineTo: () => {}, quadraticCurveTo: () => {}, putImageData: () => {},
  getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }),
  createRadialGradient: () => ({ addColorStop: () => {} }),
} as unknown as CanvasRenderingContext2D;
const PALETTE = { ground: 'gray', hues: ['red', 'green', 'blue'], core: 'white' } as const;

beforeEach(() => {
  vi.useFakeTimers();
  drawImage.mockReset();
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

  it('holds a card in the words\' place whatever the state, with the exact command, and goes with it', () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const command = 'node compact.mjs --drop-segments';
    const card = <VoiceConfirmCard pending={{ title: 'Let 2 run this?', command, onConfirm, onCancel }} />;
    const level = vi.fn(() => 1);
    const { rerender } = render(<VoiceOverlay state="rest" level={level} card={card} />);
    expect(screen.getByTestId('voice-overlay')).toHaveAttribute('data-asks');
    expect(screen.getByTestId('voice-confirm-card-command')).toHaveTextContent(command);
    expect(screen.getByRole('group')).toHaveFocus();
    // The bubbles rest: nobody's voice moves them.
    act(() => { vi.advanceTimersByTime(100); });
    expect(level).not.toHaveBeenCalled();
    rerender(<VoiceOverlay state="speaking" answer="Yes or no?" card={card} />);
    expect(screen.getByTestId('voice-overlay-card')).toHaveTextContent('Yes or no?');
    fireEvent.keyDown(screen.getByRole('group'), { key: 'Escape' });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
    rerender(<VoiceOverlay state="rest" />);
    expect(screen.queryByTestId('voice-overlay-card')).toBeNull();
    act(() => { vi.advanceTimersByTime(700); });
    expect(screen.queryByTestId('voice-overlay')).toBeNull();
  });

  it('is a still picture with the words for someone who asked for less motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((media) => ({ matches: true, media, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList);
    render(<VoiceOverlay state="listening" words="go on" />);
    expect(screen.getByTestId('voice-overlay')).toHaveAttribute('data-motion', 'still');
    expect(drawImage).toHaveBeenCalled();
    expect(animatedWaves()).toBe(0);
    expect(screen.getByTestId('voice-overlay-words')).toHaveTextContent('go on');
  });
});

describe('flameHeight', () => {
  const mean = (x: number, level: number) => Array.from({ length: 200 }, (_, i) => flameHeight(x, i * 0.7, level, 1920, 367)).reduce((a, b) => a + b) / 200;
  it('is low in the middle and climbs both walls, higher with a voice, and never the same', () => {
    expect(mean(960, 0.7)).toBeLessThan(130);
    expect(mean(10, 0.7)).toBeGreaterThan(mean(960, 0.7) * 2.4);
    expect(mean(1910, 0.7)).toBeGreaterThan(mean(960, 0.7) * 2.4);
    expect(mean(10, 0.9)).toBeGreaterThan(mean(10, 0) * 1.1);
    expect(Math.abs(flameHeight(10, 1, 0, 1920, 367) - flameHeight(10, 3, 0, 1920, 367))).toBeGreaterThan(5);
  });
});

describe('BubbleField', () => {
  interface Seen { x: number; y: number; size: number; alpha: number }
  const start = () => {
    const field = new BubbleField();
    field.resize(1200, 300);
    let now = 1000;
    return {
      field,
      /** One frame later: the bubbles as drawn. The ground is the one with nine arguments. */
      frame(level: number): Seen[] {
        now += 1000 / 60;
        field.advance(now, level);
        const seen: Seen[] = [];
        drawImage.mockImplementation((...a: number[]) => { if (a.length === 5) seen.push({ x: a[1]! + a[3]! / 2, y: a[2]! + a[3]! / 2, size: a[3]!, alpha: context.globalAlpha }); });
        field.draw(context, 1, PALETTE);
        return seen;
      },
    };
  };
  const light = (seen: Seen[]) => seen.reduce((sum, b) => sum + b.alpha, 0);

  it('is full of bubbles on its first frame, and brighter with a voice', () => {
    const { frame } = start();
    const quiet = frame(0);
    expect(quiet.length).toBeGreaterThan(bubbleCount(1200).quiet * 0.35);
    for (let i = 0; i < 180; i++) frame(0.8);
    expect(light(frame(0.8))).toBeGreaterThan(light(quiet) * 1.3);
  });

  it('never jumps: not with a syllable, not when it starts to think, not when the answer comes', () => {
    const { field, frame } = start();
    field.words = { left: 500, right: 700, top: 52 };
    let before = frame(0);
    let [furthest, brightest, swell] = [0, 0, 0];
    for (let i = 1; i < 900; i++) {
      field.mood = i < 400 ? 'hear' : i < 650 ? 'think' : 'settle';
      if (i === 200) field.words = { left: 300, right: 900, top: 76 };
      // A voice at its worst: all or nothing, four times a second.
      const now = frame(i % 15 < 8 ? 1 : 0);
      swell = Math.max(swell, Math.abs(light(now) - light(before)) / light(before));
      for (const b of now) {
        const same = before.reduce<{ far: number; b?: Seen }>((best, c) => { const far = Math.hypot(b.x - c.x, b.y - c.y) + Math.abs(b.size - c.size); return far < best.far ? { far, b: c } : best; }, { far: Infinity });
        // One that was too faint to draw a frame ago has no place to compare with.
        if (b.alpha > 0.03) { furthest = Math.max(furthest, same.far); brightest = Math.max(brightest, Math.abs(b.alpha - (same.b?.alpha ?? 0))); }
      }
      before = now;
    }
    expect(furthest).toBeLessThan(1.5);
    expect(brightest).toBeLessThan(0.05);
    expect(swell).toBeLessThan(0.05);
  });

  it('has a thread now and then when it is loud, one at a time, and none when it is quiet', () => {
    const { frame } = start();
    for (let i = 0; i < 600; i++) frame(0);
    expect(stroke).not.toHaveBeenCalled();
    let drawn = 0;
    for (let i = 0; i < 1200; i++) { stroke.mockClear(); frame(0.9); expect(stroke.mock.calls.length).toBeLessThan(2); drawn += stroke.mock.calls.length; }
    expect(drawn).toBeGreaterThan(60);
    expect(drawn).toBeLessThan(700);
  });
});
