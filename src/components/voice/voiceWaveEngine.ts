// The drawing behind `VoiceWave`: soft dots along a moving wave on a 2D canvas.
//
// Every wave on the page shares ONE animation frame loop, and a wave takes part
// in it only while it is on screen, in a visible tab and moving. A page with a
// wave in each button costs one `requestAnimationFrame`, and none at all when
// they are scrolled away, off, or the person asked for less motion.

import type { VoicePhase } from './voiceTypes';

/** What the wave says: at rest, hearing you, working, talking, or switched off. */
export type VoiceWaveState = 'off' | 'rest' | 'listening' | 'thinking' | 'speaking';

export const VOICE_WAVE_STATES: readonly VoiceWaveState[] = ['off', 'rest', 'listening', 'thinking', 'speaking'];

/** The wave for a voice session's phase. */
export function voiceWaveState(phase: VoicePhase): VoiceWaveState {
  switch (phase) {
    case 'listening': return 'listening';
    case 'speaking': return 'speaking';
    case 'connecting':
    case 'thinking':
    case 'executing': return 'thinking';
    case 'confirming': return 'rest';
    default: return 'off';
  }
}

/** A loudness, or a function read once per frame, so a meter need not re-render React. */
export type VoiceLevel = number | (() => number);

const clamp01 = (n: number): number => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0);
export const readLevel = (level: VoiceLevel | undefined): number => (
  level === undefined ? 0 : clamp01(typeof level === 'function' ? level() : level)
);

/**
 * A believable loudness of someone talking at `ms`: syllables inside phrases,
 * with a breath between them. The same time always gives the same level, so a
 * story and a picture can use it in place of a microphone.
 */
export function simulateVoiceLevel(ms: number): number {
  const t = ms / 1000;
  const phrase = clamp01(0.62 + 0.75 * Math.sin(t * 1.35));
  const syllable = 0.55 + 0.3 * Math.sin(t * 13.1) + 0.2 * Math.sin(t * 7.7 + 1.3);
  return clamp01(phrase * syllable);
}

// ── Shared loop ─────────────────────────────────────────────────────────────

type Tick = (now: number) => void;
const ticks = new Set<Tick>();
let frame = 0;

function run(now: number) {
  frame = 0;
  for (const tick of [...ticks]) tick(now);
  schedule();
}
function schedule() {
  if (frame || ticks.size === 0 || (typeof document !== 'undefined' && document.hidden)) return;
  frame = requestAnimationFrame(run);
}
let watchingTab = false;

/** Join the loop; returns the way out. */
export function joinFrameLoop(tick: Tick): () => void {
  if (!watchingTab && typeof document !== 'undefined') {
    watchingTab = true;
    document.addEventListener('visibilitychange', schedule);
  }
  ticks.add(tick);
  schedule();
  return () => {
    ticks.delete(tick);
    if (ticks.size === 0 && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
}

/** How many waves are being animated right now. For tests. */
export const animatedWaves = (): number => ticks.size;

// ── Dots ────────────────────────────────────────────────────────────────────

interface Dot { u: number; strand: number; scatter: number; size: number; drift: number; blink: number }

export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Dots for a surface: a few dozen in a button, a few hundred in a strip. */
export function dotCount(width: number, height: number): number {
  return Math.round(Math.min(420, Math.max(26, Math.sqrt(Math.max(0, width * height)) * 1.15)));
}

const STRANDS = 3;

function makeDots(count: number): Dot[] {
  const next = random(7);
  return Array.from({ length: count }, (_, i) => ({
    // Evenly spread, then shaken: pure chance leaves holes a small glyph shows.
    u: (i + next()) / count,
    strand: i % STRANDS,
    scatter: (next() + next() + next()) / 1.5 - 1,
    size: 0.45 + next() ** 3 * 1.35,
    drift: 0.5 + next(),
    blink: next() * Math.PI * 2,
  }));
}

// ── Motion ──────────────────────────────────────────────────────────────────

interface Pose { amplitude: number; band: number; speed: number; light: number; focus: number }

/** How each state holds itself; `listening` and `speaking` add the level on top. */
const POSE: Record<VoiceWaveState, Pose> = {
  off: { amplitude: 0, band: 0.05, speed: 0, light: 0.5, focus: 0 },
  rest: { amplitude: 0.52, band: 0.2, speed: 0.5, light: 0.95, focus: 0 },
  listening: { amplitude: 0.36, band: 0.16, speed: 1.6, light: 0.95, focus: 0 },
  thinking: { amplitude: 0.3, band: 0.2, speed: 1.1, light: 0.95, focus: 1 },
  speaking: { amplitude: 0.5, band: 0.12, speed: 2.4, light: 1, focus: 0 },
};

/** The level a still picture of a state is drawn at. */
const STILL_LEVEL = 0.6;

export interface WavePalette { main: string; second: string; off: string }

type Sprite = HTMLCanvasElement;
const sprites = new Map<string, Sprite>();
const SPRITE = 32;

/** One soft dot of a colour, drawn once and stamped from then on. */
function sprite(color: string): Sprite | null {
  const known = sprites.get(color);
  if (known) return known;
  const canvas = document.createElement('canvas');
  canvas.width = SPRITE;
  canvas.height = SPRITE;
  const context = canvas.getContext('2d');
  if (!context) return null;
  // Solid colour masked by a radial alpha: works for any CSS colour, with no
  // parsing of it.
  const mask = context.createRadialGradient(SPRITE / 2, SPRITE / 2, 0, SPRITE / 2, SPRITE / 2, SPRITE / 2);
  mask.addColorStop(0, 'rgba(0,0,0,1)');
  mask.addColorStop(0.45, 'rgba(0,0,0,0.85)');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = mask;
  context.fillRect(0, 0, SPRITE, SPRITE);
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = color;
  context.fillRect(0, 0, SPRITE, SPRITE);
  if (sprites.size > 40) sprites.clear();
  sprites.set(color, canvas);
  return canvas;
}

const smooth = (a: number, b: number, x: number): number => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export class WavePainter {
  private dots: Dot[] = [];
  private pose: Pose = { ...POSE.rest };
  private level = 0;
  private phase = 0;
  private last = 0;
  state: VoiceWaveState = 'rest';

  constructor(state: VoiceWaveState) {
    this.state = state;
    this.pose = { ...POSE[state] };
  }

  /** Whether another frame would look different. Only `off` comes to rest. */
  get settled(): boolean {
    return this.state === 'off' && this.pose.amplitude < 0.005 && this.level < 0.005;
  }

  /** Move on to `now`. */
  advance(now: number, level: number) {
    const dt = this.last ? Math.min(0.1, (now - this.last) / 1000) : 0;
    this.last = now;
    const target = POSE[this.state];
    const ease = 1 - Math.exp(-dt * 6);
    for (const key of Object.keys(target) as (keyof Pose)[]) this.pose[key] += (target[key] - this.pose[key]) * ease;
    // Quick to rise and slower to fall, as a voice meter reads.
    const heard = this.state === 'listening' || this.state === 'speaking' ? level : 0;
    this.level += (heard - this.level) * (1 - Math.exp(-dt * (heard > this.level ? 22 : 7)));
    this.phase += dt * (this.pose.speed + this.level * 2);
  }

  /** The one frame shown to someone who asked for less motion. */
  still() {
    this.pose = { ...POSE[this.state] };
    this.level = this.state === 'listening' || this.state === 'speaking' ? STILL_LEVEL : 0;
    this.phase = 2;
  }

  /** Forget the clock, so coming back on screen does not jump. */
  pause() { this.last = 0; }

  draw(context: CanvasRenderingContext2D, width: number, height: number, ratio: number, palette: WavePalette) {
    const count = dotCount(width, height);
    if (this.dots.length !== count) this.dots = makeDots(count);
    const { pose, level, phase } = this;
    const off = this.state === 'off';
    const colors = off
      ? [sprite(palette.off), sprite(palette.off), sprite(palette.off)]
      : [sprite(palette.main), sprite(palette.second), sprite(palette.main)];
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const middle = height / 2;
    // A glyph shows one bend of the wave, a long strip several.
    const bends = Math.min(3.2, Math.max(1.2, width / Math.max(1, height) / 2.4));
    const radius = Math.min(3.4, Math.max(1.3, height * 0.026 + 0.8));
    const reach = middle - radius * 1.5;
    const amplitude = Math.min(1, pose.amplitude + level * 0.9);
    // A glyph is too short to lose half of itself to the fade.
    const fade = Math.min(0.94, 0.62 + width / 900);
    const centre = 0.5 + 0.42 * Math.sin(phase * 2.2);

    for (const dot of this.dots) {
      const u = (dot.u + phase * 0.035 * dot.drift) % 1;
      const pinch = Math.sin(Math.PI * Math.min(1, u * 0.8 + 0.2)) ** 0.6;
      const angle = u * bends * Math.PI * 2 - phase * 2 + dot.strand * 0.95;
      const swing = Math.sin(angle) * amplitude * (1 - dot.strand * 0.22);
      let offset = (swing + dot.scatter * (pose.band + level * 0.1)) * pinch;
      let light = pose.light * smooth(0, 0.1, u) * (1 - smooth(0.25, 1, u) * fade) * (1 - smooth(0.86, 0.98, u));
      let size = dot.size;
      if (pose.focus > 0.01) {
        // Thinking: a bright knot goes to and fro along a quiet line.
        const near = Math.exp(-(((u - centre) / 0.17) ** 2));
        light = light * (1 - pose.focus) + pose.focus * smooth(0, 0.1, u) * (1 - smooth(0.85, 1, u)) * (0.2 + near * 0.8);
        size *= 1 + pose.focus * near * 0.45;
        offset *= 1 + pose.focus * (near * 0.9 - 0.35);
      }
      light *= 0.8 + 0.2 * Math.sin(phase * 1.7 + dot.blink);
      const image = colors[dot.strand];
      if (!image || light < 0.02) continue;
      const r = radius * size * (1 + level * 0.25) * 1.45;
      context.globalAlpha = clamp01(light);
      context.drawImage(image, u * width - r, middle + Math.max(-1, Math.min(1, offset)) * reach - r, r * 2, r * 2);
    }
    context.globalAlpha = 1;
  }
}
