// What moves in `VoiceOverlay`: a ground in the page's own colour with soft
// round lights rising through it, slow as embers in still air. Both have one
// shape, a low fire that climbs the side walls and breathes over seconds.
//
// One 2D canvas, not a node per bubble: terminals may be tailing under it.
// Measures are CSS px with y counted up from the foot of the band. Nothing is
// born or dies in sight: a bubble's light is a smooth function of its place,
// the shape and the voice, so none of them can make it jump.

import { random } from './voiceWaveEngine';

/** What the field does: swell with the level, let a slow swell pass left to right, or calm down. */
export type BubbleMood = 'hear' | 'think' | 'settle';

/** The ground, three near greys for the bubbles and one for the thread: any CSS colours. */
export interface BubblePalette { ground: string; hues: readonly [string, string, string]; core: string }

/** A box in the band's own px, y counted up from its foot. */
export interface WordsBox { left: number; right: number; top: number }

interface Bubble {
  x: number; y: number;
  /** Px a second when nobody speaks. */
  speed: number;
  size: number; hue: number;
  /** Its own slow sway: how wide, how fast, where in it. */
  sway: number; rate: number; turn: number;
  /** How far up the shape it stays alight, as a share of the shape's height. */
  top: number;
  /** Lit only when the voice is at least about this loud. 0: always. */
  loud: number;
}
/** A faint curve through a few near bubbles. */
interface Thread { path: Bubble[]; born: number }

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => { const t = clamp01(n); return t * t * (3 - 2 * t); };
const ease = (dt: number, seconds: number) => 1 - Math.exp(-dt / seconds);
/** The larger of two, without a corner where they cross. */
const softMax = (a: number, b: number) => (a + b + Math.sqrt((a - b) ** 2 + 900)) / 2;

/** Those always there, and those a voice brings out. */
export function bubbleCount(width: number): { quiet: number; loud: number } {
  const quiet = Math.round(Math.min(220, 15 + width * 0.108));
  return { quiet, loud: Math.round(quiet * 0.8) };
}

const STAMP = 96;
/** The disc's edge within its stamp; the rest is its glow. */
const RIM = 0.58;
const stamps = new Map<string, HTMLCanvasElement>();

/** A bubble once, to be stamped: a soft disc, a hint of a rim, a glow outside. */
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
  mask.addColorStop(0, 'rgba(0,0,0,0.4)');
  mask.addColorStop(RIM * 0.6, 'rgba(0,0,0,0.44)');
  mask.addColorStop(RIM * 0.86, 'rgba(0,0,0,0.47)');
  mask.addColorStop(RIM * 1.16, 'rgba(0,0,0,0.13)');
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
 * How high the shape stands over `x` at time `t` (seconds), in px: broad
 * tongues, each some 4 to 8 seconds coming and going. A voice lifts all a
 * little. Never more than `height`.
 */
export function flameHeight(x: number, t: number, level: number, width: number, height: number): number {
  // A narrow page has lower walls: at full height they would close over it.
  const wall = height * 0.84 * Math.min(1, 0.6 + width / 2800);
  const middle = Math.min(wall, height * 0.3);
  const breath = 0.68 * noise(x / 300 + 40, t * 0.19) + 0.32 * noise(x / 150 + 90, t * 0.24);
  return (middle + (wall - middle) * wallAt(x, width)) * (0.8 + 0.36 * breath) * (0.9 + 0.16 * level);
}

/** Px between two readings of the shape. */
const STEP = 16;
/** The ground is a small picture stretched over the band: px of the band to one of its own. */
const COARSE = 6;
/** How much of the page the ground covers at the foot. */
const COVER = 0.86;
/** And how much right behind the words. */
const COVER_WORDS = 0.95;
/** Seconds the light takes to follow a voice, and the shape after it: they swell, they never jump. */
const SWELL = 0.6;
const SHAPE_SWELL = 1.4;
/** What is left of the shape's height, and of its ground, at rest. */
const EMBER = 0.4;
/** Seconds the swell of thinking takes across the band. */
const CROSSING = 4.5;
const THREAD_FADE = 0.5;
const THREAD_LIFE = 1.6;

export class BubbleField {
  private bubbles: Bubble[] = [];
  private thread: Thread | null = null;
  private threadAfter = 1.5;
  private readonly next = random(23);
  private time = 0;
  private last = 0;
  /** The level goes through two of these, so that even its slope is smooth. */
  private rising = 0;
  private level = 0;
  private shape = 0;
  private think = 0;
  private crossing = 0;
  private light = 1;
  /** The shape's height every `STEP` px, taken once a frame. */
  private flames = new Float32Array(0);
  private width = 0;
  private height = 0;
  /** Where the words are, following `words` so that a new line does not move the ground at once. */
  private room = { middle: 0, half: 0, top: 0 };
  private coarse: { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D; image: ImageData; color: string } | null = null;
  mood: BubbleMood = 'hear';
  /** Burnt down to an ember: nobody speaks, and it stays for a while, low and faint. */
  ember = false;
  /** 1 the whole fire, `EMBER` what is left of it at rest. */
  private stature = 1;
  /** Where the words are: the ground stands high enough behind them and the bubbles stay back. None yet: room for a first line is kept. */
  words: WordsBox | null = null;

  /** Past this nothing is ever lit over `x`. */
  private ceiling(x: number): number { return (this.height * (0.42 + 0.58 * wallAt(x, this.width))); }

  private place(b: Bubble) {
    const { next, width } = this;
    // Half of them by the walls: there is more to fill there.
    const side = Math.min(width * 0.26, 460) * next() ** 1.2;
    b.x = next() < 0.45 ? next() * width : next() < 0.5 ? side : width - side;
    b.speed = (5 + next() * 5) * (1 + 1.1 * wallAt(b.x, width));
    b.size = 7 + next() ** 1.5 * 18;
    b.y = -b.size;
    b.hue = Math.floor(next() * 3);
    b.sway = 5 + next() * 9;
    b.rate = (Math.PI * 2) / (9 + next() * 8);
    b.turn = next() * Math.PI * 2;
    b.top = 0.65 + 0.35 * next();
  }

  resize(width: number, height: number) {
    if (width === this.width && height === this.height) return;
    this.width = width;
    this.height = height;
    this.flames = new Float32Array(Math.ceil(Math.max(1, width) / STEP) + 2);
    this.coarse = null;
    this.thread = null;
    const count = bubbleCount(width);
    this.bubbles = Array.from({ length: count.quiet + count.loud }, (_, i) => {
      const b = { loud: i < count.quiet ? 0 : 0.1 + 0.5 * this.next() } as Bubble;
      this.place(b);
      // Each somewhere on its way already: the band opens full, not empty.
      b.y = this.next() * this.ceiling(b.x);
      return b;
    });
    this.settle();
  }

  /** Make room for the words at once: for a picture that stands still. */
  settle() {
    this.followWords(1);
    this.takeShape();
  }

  /** `share` of the way from the room there is to the room the words need. */
  private followWords(share: number) {
    const { words, room, width } = this;
    const now = words
      ? { middle: (words.left + words.right) / 2, half: (words.right - words.left) / 2, top: words.top }
      : { middle: width / 2, half: Math.min(width * 0.3, 140), top: 52 };
    room.middle += (now.middle - room.middle) * share;
    room.half += (now.half - room.half) * share;
    room.top += (now.top - room.top) * share;
  }

  /** 1 over the words, falling to 0 over `beside` px next to them. */
  private overWords(x: number, beside = 260): number {
    return 1 - smooth((Math.abs(x - this.room.middle) - this.room.half) / beside);
  }

  private takeShape() {
    const { flames, width, height, time, shape } = this;
    for (let i = 0; i < flames.length; i++) {
      const x = i * STEP;
      const flame = flameHeight(x, time, shape, width, height) * (1 + 0.2 * this.passing(x));
      // Far to the sides, so that it is a level middle and not a hill of its own.
      const over = this.overWords(x, Math.max(260, width * 0.32));
      const lifted = over > 0.001 ? flame + (softMax(flame, this.room.top * 2.4) - flame) * over : flame;
      flames[i] = Math.max(1, Math.min(height, lifted) * this.stature);
    }
  }

  private flameAt(x: number): number {
    const { flames } = this;
    const column = Math.min(flames.length - 1.001, Math.max(0, x / STEP));
    const from = Math.floor(column);
    return flames[from]! + (flames[from + 1]! - flames[from]!) * (column - from);
  }

  /** The swell that goes left to right while it thinks, 0 to 1 over `x`. It comes in and leaves out of sight. */
  private passing(x: number): number {
    if (this.think < 0.004) return 0;
    const front = (this.crossing * 1.8 - 0.4) * this.width;
    return this.think * Math.exp(-(((x - front) / (this.width * 0.17)) ** 2));
  }

  advance(now: number, level: number) {
    const dt = this.last ? Math.min(0.05, Math.max(0, now - this.last) / 1000) : 0;
    this.last = now;
    this.time += dt;
    this.rising += ((this.mood === 'hear' ? level : 0) - this.rising) * ease(dt, SWELL / 2);
    this.level += (this.rising - this.level) * ease(dt, SWELL / 2);
    this.shape += (this.level - this.shape) * ease(dt, SHAPE_SWELL);
    this.think += ((this.mood === 'think' ? 1 : 0) - this.think) * ease(dt, 0.45);
    this.light += ((this.mood === 'settle' ? 0.6 : 1) - this.light) * ease(dt, 0.8);
    // It starts a little way in, so that letting go is answered soon.
    if (this.mood === 'think' || this.think > 0.02) this.crossing = (this.crossing + dt / CROSSING) % 1;
    else this.crossing = 0.12;
    this.stature += ((this.ember ? EMBER : 1) - this.stature) * ease(dt, 0.9);
    this.followWords(ease(dt, 0.45));
    this.takeShape();
    const pace = dt * (1 + 0.45 * this.level) * (0.75 + 0.25 * this.light);
    for (const b of this.bubbles) {
      b.y += b.speed * pace;
      if (b.y > this.ceiling(b.x)) this.place(b);
    }
    this.spin();
  }

  /** Where a bubble is now: its way up, its sway, a lean inward by the walls, a nudge as the swell passes. */
  private spot(b: Bubble): number {
    const { width, time } = this;
    const lean = (b.x < width / 2 ? 1 : -1) * wallAt(b.x, width) * b.y * 0.14;
    return b.x + Math.sin(time * b.rate + b.turn) * b.sway + lean + 14 * this.passing(b.x);
  }

  private lightOf(b: Bubble, x: number): number {
    const flame = this.flameAt(x);
    const up = b.y / (flame * b.top);
    if (up >= 1) return 0;
    const voice = b.loud ? smooth((this.level - b.loud + 0.2) / 0.4) : 1;
    if (voice === 0) return 0;
    // They stay back where the words are.
    const behind = b.y < this.room.top + 60 ? this.overWords(x) * (1 - smooth((b.y - this.room.top) / 60)) : 0;
    return voice * smooth((b.y + b.size) / 46) * (1 - smooth((up - 0.45) / 0.55)) * (1 - 0.8 * behind);
  }

  /** Now and then, when it is loud, one thread; never two. */
  private spin() {
    if (this.thread) {
      if (this.time - this.thread.born > THREAD_LIFE) { this.thread = null; this.threadAfter = this.time + 3 + this.next() * 3; }
      return;
    }
    if (this.level < 0.36 || this.time < this.threadAfter) return;
    this.threadAfter = this.time + 0.3;
    const lit = this.bubbles.map((b) => ({ b, x: this.spot(b) })).filter(({ b, x }) => this.lightOf(b, x) > 0.35 && this.overWords(x) < 0.05);
    const first = lit[Math.floor(this.next() * lit.length)];
    if (!first) return;
    const path = [first];
    const way = first.x < this.width / 2 ? 1 : -1;
    while (path.length < 4) {
      const at = path[path.length - 1]!;
      const near = lit
        .map((c) => ({ c, along: (c.x - at.x) * way, up: Math.abs(c.b.y - at.b.y) }))
        .filter(({ along, up }) => along > 26 && along < 120 && up < along * 0.8)
        .sort((p, q) => p.along + p.up - q.along - q.up)[0];
      if (!near) break;
      path.push(near.c);
    }
    if (path.length > 2) this.thread = { path: path.map(({ b }) => b), born: this.time };
  }

  draw(context: CanvasRenderingContext2D, ratio: number, palette: BubblePalette) {
    const { width, height, level, light } = this;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.globalAlpha = 1;
    context.clearRect(0, 0, width, height);
    this.drawGround(context, palette.ground);
    const images = palette.hues.map(bubbleStamp);
    for (const b of this.bubbles) {
      const image = images[b.hue];
      if (!image) continue;
      const x = this.spot(b);
      const near = this.passing(x);
      const alpha = this.lightOf(b, x) * light * (0.44 + 0.2 * level + 0.4 * near);
      if (alpha < 0.004) continue;
      const r = (b.size * (1 - 0.35 * smooth(b.y / height)) * (1 + 0.12 * level + 0.12 * near)) / 2 / RIM;
      context.globalAlpha = clamp01(alpha);
      context.drawImage(image, x - r, height - b.y - r, r * 2, r * 2);
    }
    if (this.thread) this.drawThread(context, this.thread, palette.core);
    context.globalAlpha = 1;
  }

  private drawGround(context: CanvasRenderingContext2D, color: string) {
    const { width, height } = this;
    const columns = Math.ceil(width / STEP) + 1;
    const rows = Math.ceil(height / COARSE) + 1;
    if (!this.coarse || this.coarse.color !== color) {
      const canvas = document.createElement('canvas');
      canvas.width = columns;
      canvas.height = rows;
      const own = canvas.getContext('2d');
      if (!own) return;
      // The colour once, whatever way it is written; after that only its cover changes.
      own.fillStyle = color;
      own.fillRect(0, 0, columns, rows);
      this.coarse = { canvas, context: own, image: own.getImageData(0, 0, columns, rows), color };
    }
    const { canvas, context: own, image } = this.coarse;
    for (let i = 0; i < columns; i++) {
      const flame = this.flames[i]!;
      const over = this.overWords(i * STEP);
      const cover = 255 * (COVER + (COVER_WORDS - COVER) * over) * this.stature;
      // Whole for the first tenth, under the words as high as they stand, then away with no edge at either end.
      const whole = 0.08 + 0.2 * over;
      for (let row = 0; row < rows; row++) {
        const up = ((rows - 1 - row) * COARSE) / flame;
        image.data[(row * columns + i) * 4 + 3] = cover * (1 - smooth((up - whole) / (1 - whole))) ** 1.25;
      }
    }
    own.putImageData(image, 0, 0);
    context.imageSmoothingEnabled = true;
    // From the middle of its first point to the middle of its last.
    context.drawImage(canvas, 0.5, 0.5, columns - 1, rows - 1, 0, height - (rows - 1) * COARSE, (columns - 1) * STEP, (rows - 1) * COARSE);
  }

  private drawThread(context: CanvasRenderingContext2D, thread: Thread, color: string) {
    const age = this.time - thread.born;
    const spots = thread.path.map((b) => [this.spot(b), this.height - b.y] as const);
    context.globalAlpha = 0.2 * this.light * smooth(age / THREAD_FADE) * smooth((THREAD_LIFE - age) / THREAD_FADE);
    context.strokeStyle = color;
    context.lineWidth = 1;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(...spots[0]!);
    // Bent at the bubbles, with no corner anywhere.
    for (let i = 1; i < spots.length - 1; i++) {
      const [x, y] = spots[i]!;
      const [nx, ny] = i === spots.length - 2 ? spots[i + 1]! : [(x + spots[i + 1]![0]) / 2, (y + spots[i + 1]![1]) / 2];
      context.quadraticCurveTo(x, y, nx, ny);
    }
    context.stroke();
  }
}
