import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { cn } from '../../lib/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import {
  WavePainter, joinFrameLoop, readLevel, type VoiceLevel, type VoiceWaveState, type WavePalette,
} from './voiceWaveEngine';

export interface VoiceWaveProps {
  /** Default `rest`, a quiet drift. */
  state?: VoiceWaveState;
  /**
   * Loudness 0 to 1, followed while `listening` and `speaking`. A function is
   * read once per frame, so a microphone meter need not re-render React.
   */
  level?: VoiceLevel;
  /** Size in CSS px (a number) or any CSS length. Absent, the wave fills its parent. */
  width?: number | string;
  height?: number | string;
  /**
   * `theme` (default) draws in the host's primary and info colours; `current`
   * in the text colour around it, for a wave on a filled button.
   */
  tone?: 'theme' | 'current';
  /** Names the wave for a screen reader. Absent, it is decoration and hidden from one. */
  label?: string;
  className?: string;
  'data-testid'?: string;
}

function paletteOf(element: Element, tone: 'theme' | 'current'): WavePalette {
  const style = getComputedStyle(element);
  const ink = style.color || 'currentColor';
  if (tone === 'current') return { main: ink, second: ink, off: ink };
  const token = (name: string) => style.getPropertyValue(name).trim() || ink;
  return { main: token('--color-primary'), second: token('--color-info'), off: token('--color-text-tertiary') };
}

/** Rest drifts slowly enough that half the frames are plenty. */
const REST_INTERVAL_MS = 32;
const PALETTE_INTERVAL_MS = 500;

/**
 * The living mark of a voice: soft dots along a moving wave that fades out
 * along its length. It drifts at rest, follows the sound level while listening
 * and speaking, and sends a bright knot to and fro while thinking. From a 20px
 * glyph in a button to a 200px strip.
 *
 * All waves share one frame loop; one that is off screen, in a hidden tab or
 * `off` takes no part in it. Under `prefers-reduced-motion` each state is one
 * still picture.
 */
export function VoiceWave({
  state = 'rest', level, width, height, tone = 'theme', label, className, 'data-testid': testId = 'voice-wave',
}: VoiceWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const levelRef = useRef(level);
  levelRef.current = level;
  const painterRef = useRef<WavePainter | null>(null);
  painterRef.current ??= new WavePainter(state);
  /** Set by the effect: look again at whether to move, and draw. */
  const refreshRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const painter = painterRef.current;
    if (!canvas || !context || !painter) return;

    let leave: (() => void) | null = null;
    let visible = typeof IntersectionObserver === 'undefined';
    let box = { width: 0, height: 0, ratio: 1 };
    let palette = paletteOf(canvas, tone);
    let paletteAt = 0;
    let drawnAt = 0;

    const measure = () => {
      const ratio = Math.min(2, globalThis.devicePixelRatio || 1);
      box = { width: canvas.clientWidth, height: canvas.clientHeight, ratio };
      const w = Math.max(1, Math.round(box.width * ratio));
      const h = Math.max(1, Math.round(box.height * ratio));
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
    };
    const draw = () => {
      if (box.width > 0 && box.height > 0) painter.draw(context, box.width, box.height, box.ratio, palette);
    };
    const stop = () => { leave?.(); leave = null; painter.pause(); };
    const tick = (now: number) => {
      if (painter.state === 'rest' && now - drawnAt < REST_INTERVAL_MS - 4) return;
      drawnAt = now;
      if (now - paletteAt > PALETTE_INTERVAL_MS) { palette = paletteOf(canvas, tone); paletteAt = now; }
      painter.advance(now, readLevel(levelRef.current));
      draw();
      if (painter.settled) stop();
    };
    const refresh = () => {
      if (!visible) { stop(); return; }
      palette = paletteOf(canvas, tone);
      if (reduced) { stop(); painter.still(); draw(); return; }
      if (painter.settled) { stop(); draw(); return; }
      leave ??= joinFrameLoop(tick);
    };
    refreshRef.current = refresh;

    const sizes = new ResizeObserver(() => { measure(); if (visible) { draw(); } });
    sizes.observe(canvas);
    const sight = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1]?.isIntersecting ?? true;
      refresh();
    });
    sight?.observe(canvas);
    // A still or switched-off wave is outside the loop, so it hears of a theme
    // change here; a moving one re-reads its colours as it goes.
    const themes = new MutationObserver(() => { if (visible && !leave) refresh(); });
    for (const root of [document.documentElement, document.body]) {
      themes.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
    }
    measure();
    refresh();
    return () => {
      stop();
      sizes.disconnect();
      sight?.disconnect();
      themes.disconnect();
      refreshRef.current = () => {};
    };
  }, [reduced, tone]);

  useLayoutEffect(() => {
    if (painterRef.current) painterRef.current.state = state;
    refreshRef.current();
  }, [state]);

  const size: CSSProperties | undefined = width === undefined && height === undefined
    ? undefined
    : { ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }) };
  return (
    <canvas
      ref={canvasRef}
      data-testid={testId}
      data-state={state}
      data-motion={reduced ? 'still' : 'moving'}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      style={size}
      className={cn('block pointer-events-none', width === undefined && 'w-full', height === undefined && 'h-full', className)}
    />
  );
}

export default VoiceWave;
