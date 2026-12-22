// What moves in `VoiceOverlay`: a scrim in the page's own ground colour and
// soft round lights rising through it, slow as embers in still air. Both have
// one shape, a low fire that climbs the side walls and breathes.
//
// The scrim is a tiny picture stretched by the browser, the lights one 2D
// canvas: terminals may be tailing under it. Measures are CSS px with y
// counted up from the foot of the band.

import { random } from './voiceWaveEngine';

/** What the field does: drift with the level on top, run left to right, or sink and go out. */
export type BubbleMood = 'hear' | 'think' | 'settle';

/** Three near greys for the bubbles and a paler one for the thread: any CSS colours. */
export interface BubblePalette { hues: readonly [string, string, string]; core: string }

interface Bubble {
  /** Where it left the edge, and how far it has drifted from there. */
  x: number; drift: number; y: number;
  /** Its way from the edge to nothing, 0 to 1, and the seconds that takes. */
  way: number; seconds: number;
  /** How far up it gets, as a share of the flame where it is. */
  top: number;
  size: number; hue: number; turn: number;
  /** Comes out only when the voice is at least this loud. 0: always there. */
  loud: number;
  /** Waiting under the edge for its turn. */
  waits: boolean;
}
/** A faint thread between a few near bubbles. */
interface Thread { path: Bubble[]; born: number }

const THREAD_SECONDS = 1.4;
/** Seconds the level takes to follow a voice: it swells, it never jumps. */
const SWELL = 0.6;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => { const t = clamp01(n); return t * t * (3 - 2 * t); };
const ease = (dt: number, seconds: number) => 1 - Math.exp(-dt / seconds);

/** Those always there, and those that come with the voice. */
export function bubbleCount(width: number): { quiet: number; loud: number } {
  const quiet = Math.round(Math.min(210, 18 + width * 0.1));
  return { quiet, loud: Math.round(quiet * 0.7) };
}

const STAMP = 96;
/** The disc's edge within its stamp; the rest is its glow. */
const RIM = 0.6;
const stamps = new Map<string, HTMLCanvasElement>();

/** A bubble once, to be stamped: a soft disc with a hint of a rim. */
function bubbleStamp(color: string): HTMLCanvasElement | null {
  const known = stamps.get(color);
  if (known) return known;
  const canvas = document.createElement('canvas');
  canvas.width = STAMP;
  canvas.height = STAMP;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const c = STAMP / 2;
  const mask = context.createRadialGradient(c, c, 0, c, c, c);
  mask.addColorStop(0, 'rgba(0,0,0,0.3)');
  mask.addColorStop(RIM * 0.6, 'rgba(0,0,0,0.34)');
  mask.addColorStop(RIM * 0.9, 'rgba(0,0,0,0.46)');
  mask.addColorStop(RIM * 1.14, 'rgba(0,0,0,0.12)');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = mask;
  context.fillRect(0, 0, STAMP, STAMP);
  // Colour the mask: takes any CSS colour, with no parsing of it.
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = color;
  context.fillRect(0, 0, STAMP, STAMP);
  if (stamps.size > 20) stamps.clear();
  stamps.set(color, canvas);
  return canvas;
}

/** A fixed value in 0..1 for a point of a lattice. */
function lattice(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
/** Smooth noise in 0..1: `x` along the edge, `y` in time. */
function noise(x: number, y: number): number {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [smooth(x - i), smooth(y - j)];
  const low = lattice(i, j) * (1 - u) + lattice(i + 1, j) * u;
  const high = lattice(i, j + 1) * (1 - u) + lattice(i + 1, j + 1) * u;
  return low * (1 - v) + high * v;
}

/** 1 at a side edge, falling away to 0 in the middle. */
export function wallAt(x: number, width: number): number {
  const reach = Math.min(width * 0.2, 380);
  return Math.exp(-((Math.max(0, Math.min(x, width - x)) / reach) ** 1.5));
}

/**
 * How high the flame stands over `x` at time `t` (seconds), in px. Broad
 * tongues, each some 4 to 8 seconds coming and going, and a voice lifts all.
 */
export function flameHeight(x: number, t: number, level: number, width: number, height: number): number {
  // A narrow page has lower walls: at full height they would close over it.
  const wall = height * 0.76 * Math.min(1, 0.6 + width / 2800);
  const middle = Math.min(wall, Math.max(100, height * 0.27));
  const lick = 0.7 * noise(x / 300 + 40, t * 0.17) + 0.3 * noise(x / 140 + 90, t * 0.24);
  return (middle + (wall - middle) * wallAt(x, width)) * (0.72 + 0.4 * lick) * (0.9 + 0.22 * level);
}

/** Px of the page to one of the scrim's, across and up. Stretched, its steps are gone. */
const COARSE_X = 24;
const COARSE_Y = 6;

export class BubbleField {
  private bubbles: Bubble[] = [];
  private thread: Thread | null = null;
  private readonly next = random(23);
  private time = 0;
  private last = 0;
  /** The level goes through two of these, so that even its slope is smooth. */
  private rising = 0;
  private level = 0;
  private think = 0;
  private light = 1;
  /** The flame's height every 16px, taken once a frame: bubbles read between two of them. */
  private flames = new Float32Array(0);
  private width = 0;
  private height = 0;
  mood: BubbleMood = 'hear';
  /** Where the words are, in the band's own px: a thread keeps off them. */
  words: { left: number; right: number; top: number; bottom: number } | null = null;

  private leave(b: Bubble) {
    const { next } = this;
    // Half of them start by the walls: there is more flame to fill there.
    const side = Math.min(this.width * 0.26, 460) * next() ** 1.2;
    b.x = next() < 0.45 ? next() * this.width : next() < 0.5 ? side : this.width - side;
    b.drift = 0;
    b.way = 0;
    b.y = 0;
    // Longer by the walls, though not by as much as the way is: they rise faster there.
    b.seconds = (11 + next() * 13) * (1 + 0.4 * wallAt(b.x, this.width));
    b.top = 0.5 + 0.62 * next() ** 1.2;
    b.size = 7 + next() ** 1.4 * 19;
    b.hue = Math.floor(next() * 3);
    b.turn = next() * Math.PI * 2;
    b.waits = this.level < b.loud;
  }

  resize(width: number, height: number) {
    if (width === this.width && height === this.height) return;
    this.width = width;
    this.height = height;
    this.flames = new Float32Array(Math.ceil(Math.max(1, width) / 16) + 2);
    const count = bubbleCount(width);
    this.thread = null;
    this.bubbles = Array.from({ length: count.quiet + count.loud }, (_, i) => {
      const b = { loud: i < count.quiet ? 0 : 0.12 + 0.5 * this.next() } as Bubble;
      this.leave(b);
      // Each somewhere on its way already: the band opens full, not empty.
      b.way = this.next();
      return b;
    });
  }

  advance(now: number, level: number) {
    const dt = this.last ? Math.min(0.05, (now - this.last) / 1000) : 0;
    this.last = now;
    this.time += dt;
    const { width, height, time: t, flames } = this;
    const settle = this.mood === 'settle';
    this.rising += ((this.mood === 'hear' ? level : 0) - this.rising) * ease(dt, SWELL / 2);
    this.level += (this.rising - this.level) * ease(dt, SWELL / 2);
    this.think += ((this.mood === 'think' ? 1 : 0) - this.think) * ease(dt, 0.9);
    this.light += ((settle ? 0.45 : 1) - this.light) * ease(dt, 0.9);
    const loud = this.level;
    const pace = 0.85 + loud * 0.5;
    for (let i = 0; i < flames.length; i++) flames[i] = flameHeight(i * 16, t, loud, width, height);
    for (const b of this.bubbles) {
      if (b.waits) {
        // A few at a time when the voice starts.
        if (loud < b.loud || this.next() > dt * 1.2) continue;
        b.waits = false;
      }
      b.way += (dt / b.seconds) * pace;
      if (b.way >= 1) { this.leave(b); continue; }
      const at = b.x + b.drift;
      // By the walls they lean inward as they climb; thinking, all of them go slowly to the right.
      const inward = (at < width / 2 ? 1 : -1) * wallAt(at, width) * (3 + 5 * b.way) * (1 - this.think);
      b.drift += dt * (Math.sin(t * 0.22 + b.turn + b.way * 3) * 3.5 + inward + this.think * (30 + 1.5 * b.size));
      const column = Math.min(flames.length - 2, Math.max(0, at / 16));
      const from = Math.floor(column);
      b.y = (flames[from]! + (flames[from + 1]! - flames[from]!) * (column - from)) * b.top * b.way;
    }
    if (this.thread && t - this.thread.born > THREAD_SECONDS) this.thread = null;
    // One every few seconds, and only while it is loud.
    if (!this.thread && loud > 0.4 && this.next() < dt * 0.3) this.thread = this.spin();
  }

  /** A thread from a bubble along its neighbours, always onwards, and off the words. */
  private spin(): Thread | null {
    const { next, bubbles, words } = this;
    const shown = (b: Bubble) => !b.waits && b.way > 0.15 && b.way < 0.6;
    const start = Array.from({ length: 30 }, () => bubbles[Math.floor(next() * bubbles.length)]).find((b) => b && shown(b));
    if (!start) return null;
    const path = [start];
    let course: number | null = null;
    while (path.length < 4) {
      const at = path[path.length - 1]!;
      let best: Bubble | undefined;
      let least = 140;
      let heading = 0;
      for (const b of bubbles) {
        if (!shown(b) || b === at) continue;
        const [ax, bx] = [at.x + at.drift, b.x + b.drift];
        const [dx, dy] = [bx - ax, b.y - at.y];
        const far = Math.hypot(dx, dy);
        const way = Math.atan2(dy, dx);
        if (far < 24 || far >= least || (course != null && Math.cos(way - course) < 0.75)) continue;
        if (words && Math.max(ax, bx) > words.left && Math.min(ax, bx) < words.right && Math.min(at.y, b.y) < words.top) continue;
        least = far; best = b; heading = way;
      }
      if (!best) break;
      path.push(best);
      course = heading;
    }
    return path.length > 2 ? { path, born: this.time } : null;
  }

  draw(context: CanvasRenderingContext2D, ratio: number, palette: BubblePalette) {
    const { width, height, time: t, level: loud, think, light, thread } = this;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const images = palette.hues.map(bubbleStamp);
    // Thinking, a slow swell of light goes from the left to the right.
    const front = (((t * 0.16) % 1.4) - 0.2) * width;
    for (const b of this.bubbles) {
      const image = images[b.hue];
      if (b.waits || !image) continue;
      const x = b.x + b.drift;
      const near = think > 0.02 ? Math.exp(-(((x - front) / (width * 0.16)) ** 2)) * think : 0;
      // In over the first quarter, out over the rest: none is ever seen to start or stop.
      const shown = smooth(b.way / 0.25) * (1 - smooth((b.way - 0.35) / 0.65)) * smooth((width + 60 - x) / 120);
      const alpha = shown * light * (0.62 + 0.14 * loud + 0.28 * near);
      if (alpha < 0.01) continue;
      const r = ((b.size * (1 - 0.6 * smooth((b.way - 0.2) / 0.8)) * (1 + 0.1 * loud)) / 2) / RIM;
      context.globalAlpha = clamp01(alpha);
      context.drawImage(image, x - r, height - b.y - r, r * 2, r * 2);
    }
    if (thread) {
      const shine = Math.sin(Math.PI * clamp01((t - thread.born) / THREAD_SECONDS)) * light;
      const at = thread.path.map((b) => [b.x + b.drift, height - b.y] as const);
      context.beginPath();
      context.moveTo(...at[0]!);
      // Through the middles of its legs, so it bends and has no corner.
      for (let i = 1; i < at.length - 1; i++) {
        const [[x, y], [nx, ny]] = [at[i]!, at[i + 1]!];
        const last = i === at.length - 2;
        context.quadraticCurveTo(x, y, last ? nx : (x + nx) / 2, last ? ny : (y + ny) / 2);
      }
      context.lineCap = 'round';
      context.strokeStyle = palette.core;
      context.globalAlpha = shine * 0.3;
      context.lineWidth = 0.8;
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  /**
   * The scrim, one pixel for a patch of the page: 86% at the foot, held there
   * under the words, then easing to nothing at the flame's height.
   */
  drawGround(context: CanvasRenderingContext2D, color: string) {
    const { width, height, time: t, level } = this;
    const [across, up] = [Math.max(2, Math.ceil(width / COARSE_X)), Math.max(2, Math.ceil(height / COARSE_Y))];
    const { canvas } = context;
    if (canvas.width !== across) canvas.width = across;
    if (canvas.height !== up) canvas.height = up;
    const image = context.createImageData(across, up);
    for (let i = 0; i < across; i++) {
      const top = Math.min(height, 46 + 1.02 * flameHeight((i / (across - 1)) * width, t, level, width, height));
      for (let j = 0; j < up; j++) {
        const y = ((up - 1 - j) / (up - 1)) * height;
        image.data[(j * across + i) * 4 + 3] = 255 * 0.86 * (1 - smooth((y / top - 0.3) / 0.7));
      }
    }
    context.putImageData(image, 0, 0);
    context.globalCompositeOperation = 'source-in';
    context.fillStyle = color;
    context.fillRect(0, 0, across, up);
    context.globalCompositeOperation = 'source-over';
  }
}
