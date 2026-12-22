import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VoiceWave } from '../VoiceWave';
import { VoiceHoldButton } from '../VoiceHoldButton';
import { animatedWaves, dotCount, simulateVoiceLevel, voiceWaveState } from '../voiceWaveEngine';

/** A 2D context that takes every call; `drawImage` counts the dots stamped. */
function stubContext() {
  const drawImage = vi.fn();
  const gradient = { addColorStop: () => {} };
  const context = {
    drawImage, clearRect: vi.fn(), fillRect: vi.fn(), setTransform: vi.fn(), createRadialGradient: () => gradient,
  } as unknown as CanvasRenderingContext2D;
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as never);
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(60);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(20);
  return { drawImage };
}

let frames: FrameRequestCallback[] = [];
const step = (ms: number) => act(() => { const due = frames; frames = []; due.forEach((f) => f(ms)); });

beforeEach(() => {
  frames = [];
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => { frames.push(f); return frames.length; });
  vi.stubGlobal('cancelAnimationFrame', () => { frames = []; });
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

const reduceMotion = () => vi.spyOn(window, 'matchMedia').mockImplementation((media) => ({
  matches: true, media, addEventListener: () => {}, removeEventListener: () => {},
}) as unknown as MediaQueryList);

describe('VoiceWave', () => {
  it('shares one frame loop between waves and leaves it on unmount', () => {
    stubContext();
    const { unmount } = render(<><VoiceWave /><VoiceWave state="thinking" /></>);
    expect(animatedWaves()).toBe(2);
    expect(frames).toHaveLength(1);
    unmount();
    expect(animatedWaves()).toBe(0);
  });

  it('reads the level each frame while listening, without a re-render', () => {
    const { drawImage } = stubContext();
    const level = vi.fn(() => 0.8);
    render(<VoiceWave state="listening" level={level} />);
    step(100); step(200);
    expect(level).toHaveBeenCalledTimes(2);
    expect(drawImage).toHaveBeenCalled();
  });

  it('draws nothing off screen and starts when it comes into view', () => {
    const { drawImage } = stubContext();
    let see: (entries: { isIntersecting: boolean }[]) => void = () => {};
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: typeof see) { see = callback; }
      observe() {} disconnect() {}
    });
    render(<VoiceWave />);
    expect(animatedWaves()).toBe(0);
    expect(drawImage).not.toHaveBeenCalled();
    act(() => see([{ isIntersecting: true }]));
    expect(animatedWaves()).toBe(1);
    act(() => see([{ isIntersecting: false }]));
    expect(animatedWaves()).toBe(0);
  });

  it('holds still under prefers-reduced-motion, and still shows a change of state', () => {
    const { drawImage } = stubContext();
    reduceMotion();
    const { rerender } = render(<VoiceWave state="rest" />);
    expect(animatedWaves()).toBe(0);
    expect(screen.getByTestId('voice-wave').dataset['motion']).toBe('still');
    const before = drawImage.mock.calls.length;
    expect(before).toBeGreaterThan(0);
    rerender(<VoiceWave state="speaking" />);
    expect(drawImage.mock.calls.length).toBeGreaterThan(before);
    expect(animatedWaves()).toBe(0);
  });

  it('comes to rest when switched off', () => {
    stubContext();
    const { rerender } = render(<VoiceWave state="listening" level={1} />);
    step(100); step(200);
    rerender(<VoiceWave state="off" level={1} />);
    for (let ms = 300; ms < 5_000; ms += 100) step(ms);
    expect(animatedWaves()).toBe(0);
  });

  it('is decoration unless it is named', () => {
    const { rerender } = render(<VoiceWave />);
    expect(screen.queryByRole('img')).toBeNull();
    rerender(<VoiceWave label="Milo is speaking" />);
    expect(screen.getByRole('img', { name: 'Milo is speaking' })).toBeTruthy();
  });

  it('scales its dots with the surface, simulates within 0 and 1, and maps session phases', () => {
    expect(dotCount(20, 20)).toBeLessThan(dotCount(500, 200));
    expect(dotCount(5000, 5000)).toBe(420);
    for (let ms = 0; ms < 9_000; ms += 37) {
      expect(simulateVoiceLevel(ms)).toBeGreaterThanOrEqual(0);
      expect(simulateVoiceLevel(ms)).toBeLessThanOrEqual(1);
    }
    expect(['connecting', 'listening', 'executing', 'speaking', 'ended'].map((p) => voiceWaveState(p as never)))
      .toEqual(['thinking', 'listening', 'thinking', 'speaking', 'off']);
  });
});

describe('VoiceHoldButton', () => {
  const setup = (props = {}) => {
    const onHoldStart = vi.fn();
    const onHoldEnd = vi.fn();
    const view = render(<VoiceHoldButton onHoldStart={onHoldStart} onHoldEnd={onHoldEnd} {...props} />);
    return { ...view, onHoldStart, onHoldEnd, button: screen.getByRole('button', { name: 'Hold to talk' }) };
  };
  const ended = (cancelled: boolean, source: string) => expect.objectContaining({ cancelled, source });

  it('talks while the pointer is down', () => {
    const { button, onHoldStart, onHoldEnd } = setup();
    fireEvent.pointerDown(button, { button: 0 });
    expect(onHoldStart).toHaveBeenCalledWith('pointer');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Listening');
    fireEvent.pointerUp(button);
    fireEvent.click(button, { detail: 1 });
    expect(onHoldEnd).toHaveBeenCalledExactlyOnceWith(ended(false, 'pointer'));
    expect(onHoldStart).toHaveBeenCalledTimes(1);
  });

  it('talks while Space is down, once however long the key repeats', () => {
    const { button, onHoldStart, onHoldEnd } = setup();
    fireEvent.keyDown(button, { key: ' ' });
    fireEvent.keyDown(button, { key: ' ', repeat: true });
    expect(onHoldStart).toHaveBeenCalledExactlyOnceWith('keyboard');
    fireEvent.keyUp(button, { key: ' ' });
    expect(onHoldEnd).toHaveBeenCalledExactlyOnceWith(ended(false, 'keyboard'));
  });

  it.each([
    ['Escape', (b: HTMLElement) => fireEvent.keyDown(b, { key: 'Escape' })],
    ['a lost focus', (b: HTMLElement) => fireEvent.blur(b)],
    ['a cancelled pointer', (b: HTMLElement) => fireEvent.pointerCancel(b)],
  ])('cancels on %s', (_name, act_) => {
    const { button, onHoldEnd } = setup();
    fireEvent.pointerDown(button, { button: 0 });
    act_(button);
    expect(onHoldEnd).toHaveBeenCalledExactlyOnceWith(ended(true, 'pointer'));
  });

  it('cancels when it is taken away mid-word', () => {
    const { button, onHoldEnd, unmount } = setup();
    fireEvent.pointerDown(button, { button: 0 });
    unmount();
    expect(onHoldEnd).toHaveBeenCalledWith(ended(true, 'pointer'));
  });

  it("starts and ends on a screen reader's click", () => {
    const { button, onHoldStart, onHoldEnd } = setup();
    fireEvent.click(button, { detail: 0 });
    expect(onHoldStart).toHaveBeenCalledWith('click');
    fireEvent.click(button, { detail: 0 });
    expect(onHoldEnd).toHaveBeenCalledWith(ended(false, 'click'));
  });

  it('does nothing when disabled', () => {
    const { button, onHoldStart } = setup({ disabled: true });
    fireEvent.pointerDown(button, { button: 0 });
    fireEvent.keyDown(button, { key: ' ' });
    expect(onHoldStart).not.toHaveBeenCalled();
  });

  it('plays a think and an answer after a simulated hold', () => {
    vi.useFakeTimers();
    const { button } = setup({ simulate: true });
    fireEvent.pointerDown(button, { button: 0 });
    fireEvent.pointerUp(button);
    expect(button.dataset['state']).toBe('thinking');
    act(() => { vi.advanceTimersByTime(1_500); });
    expect(button.dataset['state']).toBe('speaking');
    act(() => { vi.advanceTimersByTime(3_000); });
    expect(button.dataset['state']).toBe('rest');
    vi.useRealTimers();
  });
});
