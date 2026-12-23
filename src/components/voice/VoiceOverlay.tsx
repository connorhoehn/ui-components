import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { VoiceField } from './VoiceField';
import type { VoiceLevel, VoiceWaveState } from './voiceWaveEngine';

export interface VoiceOverlayProps {
  /** `listening`, `thinking` and `speaking` show the band; `rest` and `off` let it fade, with the text it last held. */
  state: VoiceWaveState;
  /** Loudness 0 to 1. Pass a function: it is read once per frame and React does nothing. */
  level?: VoiceLevel;
  /** What was heard so far. */
  words?: string;
  /** The short reply. It takes the place of the words. */
  answer?: string | null;
  /**
   * Something only a person can answer: a `VoiceConfirmCard` or a
   * `VoiceChoiceCard`. It stands where the words were, whatever the `state`,
   * and takes the pointer and the keyboard; the words or the answer are one
   * line over it, and the bubbles rest until it is gone. One at a time.
   */
  card?: ReactNode;
  /** The most the band may climb at the side walls, in CSS px. By itself a third of the container, up to 26rem. */
  height?: number;
  className?: string;
  'data-testid'?: string;
}

const FADE_MS = 600;
/**
 * A voice over the page: a scrim in the page's own ground colour rises from the
 * foot of its container, low in the middle and higher at the side walls, with
 * soft grey bubbles going slowly up through it and the words in the middle as a
 * line of a shell. A voice makes it swell; while it thinks a slow light goes
 * left to right; the answer takes the words' place; then all of it fades. It
 * takes no room, and no pointer but for a `card` that asks something.
 *
 * Make it the last child of a `relative` box. Its motion is one canvas of its
 * own that exists only while the band shows, so nothing under it is drawn
 * again. With reduced motion it is a still picture.
 */
export function VoiceOverlay({
  state, level, words = '', answer = null, card = null, height, className, 'data-testid': testId = 'voice-overlay',
}: VoiceOverlayProps) {
  const talks = state === 'listening' || state === 'thinking' || state === 'speaking';
  const asks = card != null && card !== false;
  const on = talks || asks;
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
  if (on) held.current = talks || !asks ? { words, answer } : { words: '', answer };
  const said = held.current;
  const reply = said.answer?.trim() || null;
  const text = reply ?? said.words.trim();

  const size: CSSProperties | undefined = height == null ? undefined : { height };
  if (!on && !mounted) return null;
  const line = text && (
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
        );
  const band = (
    <div
      data-testid={testId}
      data-state={on ? state : 'leaving'}
      {...(asks ? { 'data-asks': '' } : {})}
      data-motion={reduced ? 'still' : 'moving'}
      className={cn('uic-voice-overlay absolute inset-x-0 bottom-0 z-20 h-[min(34%,26rem)] overflow-hidden pointer-events-none', !on && 'uic-voice-overlay-out', className)}
      style={size}
    >
      <VoiceField state={state} level={level} textRef={textRef} still={reduced} resting={asks} />
      {!asks && <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pb-7">{line}</div>}
    </div>
  );
  if (!asks) return band;
  return (
    <>
      {band}
      {/* Outside the band, which is cut at its height: a card is as tall as what it asks. */}
      <div data-testid={`${testId}-card`} data-takes-escape="" className="uic-voice-overlay uic-voice-overlay-card absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-7 pointer-events-none">
        {/* Its own ground: a card can be taller than the scrim behind it. */}
        {line && <div className="rounded-md px-2.5 py-0.5 bg-(--uic-voice-ground)">{line}</div>}
        <div className="w-full max-w-[34rem] max-h-[60vh] overflow-y-auto rounded-md p-0.5 pointer-events-auto">{card}</div>
      </div>
    </>
  );
}

export default VoiceOverlay;
