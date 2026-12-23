import { useEffect, useRef, type RefObject } from 'react';
import { BubbleField, type BubbleMood, type BubblePalette } from './voiceBubbleEngine';
import { joinFrameLoop, readLevel, type VoiceLevel, type VoiceWaveState } from './voiceWaveEngine';

/** The lights are soft: past this many pixels per CSS pixel nobody sees the difference, and the fill costs. */
const MAX_RATIO = 1.5;

const MOOD: Record<VoiceWaveState, BubbleMood> = { listening: 'hear', thinking: 'think', speaking: 'settle', rest: 'settle', off: 'settle' };

function paletteOf(element: Element): BubblePalette {
  const style = getComputedStyle(element);
  const token = (name: string) => style.getPropertyValue(name).trim() || style.color;
  return { ground: token('--uic-voice-ground'), hues: [token('--uic-bubble-grey'), token('--uic-bubble-slate'), token('--uic-bubble-stone')], core: token('--uic-bubble-core') };
}

/**
 * What stands behind the words of `VoiceOverlay` and `VoiceDialogue`: bubbles
 * on one canvas, with a scrim under them unless `calm`, where the box has a
 * ground of its own and cuts them at its edge. `textRef` is where the words
 * are, so that the bubbles stay back there; `resting` holds the bubbles while
 * something is asked; `still` is one picture.
 */
export function VoiceField({ state, level, textRef, still, resting, calm = false }: { calm?: boolean; resting: boolean; state: VoiceWaveState; level: VoiceLevel | undefined; textRef: RefObject<HTMLElement | null>; still: boolean }) {
  const fieldRef = useRef<BubbleField | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pictureRef = useRef<(() => void) | null>(null);
  const now = useRef({ state, level, resting });
  now.current = { state, level, resting };
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const field = new BubbleField(calm);
    fieldRef.current = field;
    const palette = paletteOf(canvas);
    let ratio = 1;
    const measure = () => {
      ratio = Math.min(MAX_RATIO, globalThis.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      field.resize(canvas.clientWidth, canvas.clientHeight);
      if (still) picture();
    };
    const picture = () => { field.settle(); field.draw(context, ratio, palette); };
    pictureRef.current = still ? picture : null;
    measure();
    const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    sizes?.observe(canvas);
    const leave = still ? null : joinFrameLoop((time) => {
      const { resting: waits, state: does, level: loud } = now.current;
      field.mood = waits ? 'settle' : MOOD[does];
      field.advance(time, waits ? 0 : readLevel(loud));
      field.draw(context, ratio, palette);
    });
    return () => { leave?.(); sizes?.disconnect(); };
  }, [still, calm]);
  // The words change only with a render, so they are measured then and not per frame.
  useEffect(() => {
    const field = fieldRef.current;
    const band = canvasRef.current?.getBoundingClientRect();
    const text = textRef.current?.getBoundingClientRect();
    if (!field) return;
    field.words = band && text ? { left: text.left - band.left, right: text.right - band.left, top: band.bottom - text.top } : null;
    pictureRef.current?.();
  });
  // Taller than any band and cut by it: a row that comes or goes does not resize the canvas.
  if (calm) return <canvas ref={canvasRef} aria-hidden="true" data-testid="voice-overlay-bubbles" className="absolute inset-x-0 bottom-0 block w-full h-80 pointer-events-none" />;
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 uic-voice-overlay-blur" />
      <canvas ref={canvasRef} aria-hidden="true" data-testid="voice-overlay-bubbles" className="absolute inset-0 block w-full h-full uic-voice-overlay-field" />
    </>
  );
}
