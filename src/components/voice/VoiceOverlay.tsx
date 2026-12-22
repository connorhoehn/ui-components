import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { cn } from '../../lib/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { BubbleField, type BubbleMood, type BubblePalette } from './voiceBubbleEngine';
import { joinFrameLoop, readLevel, type VoiceLevel, type VoiceWaveState } from './voiceWaveEngine';

export interface VoiceOverlayProps {
  /** `listening`, `thinking` and `speaking` show the band; `rest` and `off` let it fade, with the text it last held. */
  state: VoiceWaveState;
  /** Loudness 0 to 1. Pass a function: it is read once per frame and React does nothing. */
  level?: VoiceLevel;
  /** What was heard so far. */
  words?: string;
  /** The short reply. It takes the place of the words. */
  answer?: string | null;
  /** The most the band may climb at the side walls, in CSS px. By itself a third of the container, up to 26rem. */
  height?: number;
  className?: string;
  'data-testid'?: string;
}

const FADE_MS = 600;
/** The lights are soft: past this many pixels per CSS pixel nobody sees the difference, and the fill costs. */
const MAX_RATIO = 1.5;

const MOOD: Record<VoiceWaveState, BubbleMood> = { listening: 'hear', thinking: 'think', speaking: 'settle', rest: 'settle', off: 'settle' };

function paletteOf(element: Element): BubblePalette {
  const style = getComputedStyle(element);
  const token = (name: string) => style.getPropertyValue(name).trim() || style.color;
  return { hues: [token('--uic-bubble-grey'), token('--uic-bubble-blue'), token('--uic-bubble-violet')], core: token('--uic-bubble-core') };
}

function Field({ state, level, textRef, still }: { state: VoiceWaveState; level: VoiceLevel | undefined; textRef: RefObject<HTMLElement | null>; still: boolean }) {
  const groundRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<BubbleField | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const now = useRef({ state, level });
  now.current = { state, level };
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const ground = groundRef.current?.getContext('2d');
    if (!canvas || !context || !ground) return;
    const field = new BubbleField();
    fieldRef.current = field;
    const palette = paletteOf(canvas);
    const groundColor = getComputedStyle(canvas).getPropertyValue('--uic-voice-ground').trim() || 'gray';
    let ratio = 1;
    const measure = () => {
      ratio = Math.min(MAX_RATIO, globalThis.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      field.resize(canvas.clientWidth, canvas.clientHeight);
      if (still) field.drawGround(ground, groundColor);
    };
    measure();
    const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    sizes?.observe(canvas);
    let frames = 0;
    const leave = still ? null : joinFrameLoop((time) => {
      field.mood = MOOD[now.current.state];
      field.advance(time, readLevel(now.current.level));
      field.draw(context, ratio, palette);
      // The scrim breathes over seconds: every third frame is more than enough.
      if (frames++ % 3 === 0) field.drawGround(ground, groundColor);
    });
    return () => { leave?.(); sizes?.disconnect(); };
  }, [still]);
  // The words change only with a render, so they are measured then and not per frame.
  useEffect(() => {
    const field = fieldRef.current;
    const band = canvasRef.current?.getBoundingClientRect();
    const text = textRef.current?.getBoundingClientRect();
    if (field) field.words = band && text ? { left: text.left - band.left - 24, right: text.right - band.left + 24, top: band.bottom - text.top + 8, bottom: band.bottom - text.bottom - 6 } : null;
  });
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 uic-voice-overlay-blur" />
      <canvas ref={groundRef} aria-hidden="true" data-testid="voice-overlay-ground" className="absolute inset-0 block w-full h-full" />
      <canvas ref={canvasRef} aria-hidden="true" data-testid="voice-overlay-bubbles" className="absolute inset-0 block w-full h-full" />
    </>
  );
}

/**
 * A voice over the page: a scrim in the page's own ground colour rises from the
 * foot of its container, low in the middle and higher at the side walls, with
 * soft grey bubbles going slowly up through it and the words in the middle as a
 * line of a shell. A voice makes it swell; while it thinks a slow light goes
 * left to right; the answer takes the words' place; then all of it fades. It
 * takes no room and no pointer.
 *
 * Make it the last child of a `relative` box. Its motion is two canvases of its
 * own that exist only while the band shows, so nothing under it is drawn
 * again. With reduced motion there is the scrim, standing still.
 */
export function VoiceOverlay({
  state, level, words = '', answer = null, height, className, 'data-testid': testId = 'voice-overlay',
}: VoiceOverlayProps) {
  const on = state === 'listening' || state === 'thinking' || state === 'speaking';
  const [mounted, setMounted] = useState(on);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (on) { setMounted(true); return; }
    const timer = setTimeout(() => setMounted(false), FADE_MS);
    return () => clearTimeout(timer);
  }, [on]);

  // The host may clear the text as it lets go; the band leaves with it still there.
  const textRef = useRef<HTMLParagraphElement>(null);
  const held = useRef({ words: '', answer: null as string | null });
  if (on) held.current = { words, answer };
  const said = held.current;
  const reply = said.answer?.trim() || null;
  const text = reply ?? said.words.trim();

  const size: CSSProperties | undefined = height == null ? undefined : { height };
  if (!on && !mounted) return null;
  return (
    <div
      data-testid={testId}
      data-state={on ? state : 'leaving'}
      data-motion={reduced ? 'still' : 'moving'}
      className={cn('uic-voice-overlay absolute inset-x-0 bottom-0 z-20 h-[min(34%,26rem)] overflow-hidden pointer-events-none', !on && 'uic-voice-overlay-out', className)}
      style={size}
    >
      <Field state={state} level={level} textRef={textRef} still={reduced} />
      <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pb-7">
        {text && (
          <p
            ref={textRef}
            key={reply ? 'answer' : 'words'}
            data-testid={reply ? 'voice-overlay-answer' : 'voice-overlay-words'}
            data-settled={!reply && state !== 'listening' ? '' : undefined}
            {...(reply ? { role: 'status', 'data-answer': '' } : {})}
            className="uic-voice-overlay-text relative m-0 max-w-[min(56rem,100%)] text-center text-balance font-mono font-normal text-base leading-6"
          >
            {reply ? <span>{reply}</span> : text.split(/\s+/).map((word, i) => (
              // By place and word: a word heard again as another one comes in anew, the rest stand still.
              <span key={`${i}-${word}`} className="uic-voice-overlay-word">{i > 0 ? ' ' : ''}{word}</span>
            ))}
            {!reply && state === 'listening' && <span aria-hidden="true" className="uic-voice-overlay-caret" />}
          </p>
        )}
      </div>
    </div>
  );
}

export default VoiceOverlay;
