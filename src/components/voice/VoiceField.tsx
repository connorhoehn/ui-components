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
 * The fire behind the words of `VoiceOverlay` and `VoiceDialogue`: a ground that
 * climbs the side walls and fades out upward, with bubbles going up through it, on
 * one canvas. `textRef` is where a single line of words is, so that the ground
 * stands high enough behind it; `resting` holds the bubbles while something is
 * asked; `ember` lets it burn down; `still` is one picture.
 */
export function VoiceField({ state, level, textRef, still, resting, ember = false }: { ember?: boolean; resting: boolean; state: VoiceWaveState; level: VoiceLevel | undefined; textRef?: RefObject<HTMLElement | null>; still: boolean }) {
  const fieldRef = useRef<BubbleField | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pictureRef = useRef<(() => void) | null>(null);
  const now = useRef({ state, level, resting, ember });
  now.current = { state, level, resting, ember };
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const field = new BubbleField();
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
      const { resting: waits, state: does, level: loud, ember: low } = now.current;
      field.mood = waits ? 'settle' : MOOD[does];
      field.ember = low;
      field.advance(time, waits ? 0 : readLevel(loud));
      field.draw(context, ratio, palette);
    });
    return () => { leave?.(); sizes?.disconnect(); };
  }, [still]);
  // The words change only with a render, so they are measured then and not per frame.
  useEffect(() => {
    const field = fieldRef.current;
    const band = canvasRef.current?.getBoundingClientRect();
    const text = textRef?.current?.getBoundingClientRect();
    if (!field) return;
    field.words = band && text ? { left: text.left - band.left, right: text.right - band.left, top: band.bottom - text.top } : null;
    pictureRef.current?.();
  });
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 uic-voice-overlay-blur" />
      <canvas ref={canvasRef} aria-hidden="true" data-testid="voice-overlay-bubbles" className="absolute inset-0 block w-full h-full uic-voice-overlay-field" />
    </>
  );
}
