// ui-components/src/components/diagram/traffic.ts
//
// The pure half of the traffic layer: where a scene point is on screen, where
// a dot is along an arrow, and how many dots a drawing may have. No DOM and no
// canvas, so all of it is tested directly. `paintTraffic.ts` draws the result
// and `DiagramTrafficLayer.tsx` runs the clock.
//
// Dots are emitted at the start of an arrow and travel to its end, rather than
// being spaced from a formula. That is what lets the traffic change several
// times a second without a jump: a new rate changes how fast dots leave and
// move, and every dot already on the line carries on from where it is.

import type { DiagramCamera } from './camera';
import type { DiagramTrafficFlow, DiagramTrafficNode, DiagramTrafficState } from './types';

/** Most dots on the board at once, over every arrow. */
export const TRAFFIC_DOT_CAP = 480;

/**
 * Where along its arrow a dot that fails turns to the error colour: almost at
 * once, so an arrow on which everything fails does not look half successful.
 */
export const FAIL_FROM = 0.06;
/** Where it starts to shrink, and where it is gone: short of the far end. */
const FAIL_SHRINK_FROM = 0.8;
export const FAIL_GONE = 0.94;

/** Scene units a second, for the quietest and the busiest arrow. */
const SLOWEST = 80;
const FASTEST = 220;
/** Scene units between two dots, for the quietest and the busiest arrow. */
const WIDEST = 84;
const CLOSEST = 18;

/** `value` as a share: 0 to 1, and 0 for anything that is not a number. */
export function share(value: number): number {
    return value > 0 ? Math.min(1, value) : 0;
}

/** A scene point on screen, in CSS pixels from the canvas's own top-left corner. */
export function toScreen(camera: DiagramCamera, x: number, y: number): [number, number] {
    return [(x + camera.scrollX) * camera.zoom, (y + camera.scrollY) * camera.zoom];
}

/** An arrow's line with its length worked out once. */
export interface MeasuredLine {
    points: ReadonlyArray<readonly [number, number]>;
    /** Distance from the start to each point. */
    upTo: readonly number[];
    length: number;
}

export function measureLine(points: MeasuredLine['points']): MeasuredLine {
    const upTo: number[] = [];
    let length = 0;
    points.forEach(([x, y], i) => {
        if (i > 0) length += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
        upTo.push(length);
    });
    return { points, upTo, length };
}

/** A place on a line, with the unit vector pointing to its left. */
export interface LinePlace {
    x: number;
    y: number;
    nx: number;
    ny: number;
}

/** The place `at` (0 to 1) of the way along a line. */
export function placeAlong(line: MeasuredLine, at: number): LinePlace {
    const { points, upTo, length } = line;
    const distance = share(at) * length;
    let i = 1;
    while (i < points.length - 1 && upTo[i] < distance) i += 1;
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const step = upTo[i] - upTo[i - 1];
    if (step === 0) return { x: ax, y: ay, nx: 0, ny: 0 };
    const along = (distance - upTo[i - 1]) / step;
    return {
        x: ax + (bx - ax) * along,
        y: ay + (by - ay) * along,
        nx: (by - ay) / step,
        ny: (ax - bx) / step,
    };
}

/**
 * Which side of its arrow each flow keeps to: -1 or 1 when reads and writes
 * share one arrow, 0 when a flow has the arrow to itself.
 */
export function laneSides(flows: readonly DiagramTrafficFlow[]): number[] {
    const keys = flows.map((flow) => flow.points.join(' '));
    const kinds = new Map<string, Set<string>>();
    flows.forEach((flow, i) => {
        if (share(flow.rate) === 0) return;
        const seen = kinds.get(keys[i]) ?? new Set<string>();
        kinds.set(keys[i], seen.add(flow.kind));
    });
    return flows.map((flow, i) => {
        if ((kinds.get(keys[i])?.size ?? 0) < 2) return 0;
        return flow.kind === 'read' ? -1 : 1;
    });
}

/** The part of a line between two shares of its length, corners kept. */
export function sliceLine(line: MeasuredLine, from: number, to: number): Array<readonly [number, number]> {
    const start = placeAlong(line, from);
    const end = placeAlong(line, to);
    const corners = line.points.filter(
        (_, i) => line.upTo[i] > from * line.length && line.upTo[i] < to * line.length,
    );
    return [[start.x, start.y], ...corners, [end.x, end.y]];
}

/** How one arrow's dots leave and move. */
export interface DotPlan {
    /** Scene units a second. */
    speed: number;
    /** Dots leaving a second. 0 for an arrow that draws nothing. */
    perSecond: number;
}

/**
 * Speed and count for every arrow, by its rate. When the drawing would hold
 * more dots than `cap`, every arrow is thinned by the same factor, so the busy
 * ones still look busier than the quiet ones.
 */
export function planDots(
    flows: ReadonlyArray<{ length: number; rate: number }>,
    cap: number = TRAFFIC_DOT_CAP,
): DotPlan[] {
    let total = 0;
    const plans = flows.map(({ length, rate }) => {
        const busy = share(rate);
        if (busy === 0 || !(length > 0)) return { speed: 0, perSecond: 0 };
        const speed = SLOWEST + (FASTEST - SLOWEST) * busy;
        const spacing = WIDEST + (CLOSEST - WIDEST) * busy;
        total += length / spacing;
        return { speed, perSecond: speed / spacing };
    });
    if (total <= cap) return plans;
    return plans.map((plan) => ({ ...plan, perSecond: (plan.perSecond * cap) / total }));
}

export interface TrafficDot {
    /** 0 at the arrow's start, 1 at its end. */
    at: number;
    /** Undecided until `FAIL_FROM`, so a failure shows on dots already under way. */
    fails?: boolean;
}

/** One arrow's dots, kept from frame to frame. Oldest (furthest along) first. */
export interface FlowDots {
    dots: TrafficDot[];
    /** How much of the next dot is due, 0 to 1. */
    due: number;
    /** How much of the next failure is due, 0 to 1. */
    failDue: number;
}

export function startDots(due = 0): FlowDots {
    return { dots: [], due, failDue: 0 };
}

/**
 * Moves one arrow's dots on by `seconds`: moves them, settles which fail,
 * drops the ones that are done and lets new ones leave while there is `room`.
 */
export function advanceDots(
    flow: FlowDots,
    plan: DotPlan,
    line: { length: number; failing: number },
    seconds: number,
    room: number,
): void {
    if (plan.perSecond === 0) {
        flow.dots = [];
        return;
    }
    const step = (plan.speed * seconds) / line.length;
    const failing = share(line.failing);
    flow.dots = flow.dots.filter((dot) => {
        dot.at += step;
        if (dot.fails === undefined && dot.at >= FAIL_FROM) {
            // Counted out evenly, not by chance: a 0.25 share is every fourth dot.
            flow.failDue += failing;
            dot.fails = flow.failDue >= 1 - 1e-9;
            if (dot.fails) flow.failDue = Math.max(0, flow.failDue - 1);
        }
        return dot.at < (dot.fails ? FAIL_GONE : 1);
    });
    flow.due += plan.perSecond * seconds;
    let free = room - flow.dots.length;
    while (flow.due >= 1) {
        flow.due -= 1;
        // It left part way through this step, so it is already that far along.
        const at = ((flow.due / plan.perSecond) * plan.speed) / line.length;
        if (free > 0 && at < FAIL_FROM) {
            flow.dots.push({ at });
            free -= 1;
        }
    }
}

/** A dot's size, 0 to 1: full until it fails, then shrinking to nothing. */
export function dotSize(dot: TrafficDot): number {
    if (!dot.fails || dot.at <= FAIL_SHRINK_FROM) return 1;
    return share((FAIL_GONE - dot.at) / (FAIL_GONE - FAIL_SHRINK_FROM));
}

/** What a part's outline follows: the shape it is drawn as, how round its corners are, and how far outside it to run (scene units). */
export interface PartEdge {
    shape: 'rectangle' | 'ellipse' | 'diamond';
    radius: number;
    gap: number;
}

/** The fields of an element on the board that the traffic layer needs. */
export interface EdgeElement {
    id?: string;
    type?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    isDeleted?: boolean;
    roughness?: number;
    roundness?: { type: number; value?: number } | null;
    strokeColor?: string;
    strokeWidth?: number;
    points?: ReadonlyArray<readonly [number, number]>;
    text?: string;
    fontSize?: number;
    textAlign?: string;
    containerId?: string | null;
}

/** Excalidraw's own rule for a rectangle's corners: a quarter of its short side, up to a fixed size when it has one (type 3). */
function cornerOf({ width, height, roundness }: EdgeElement): number {
    if (!roundness) return 0;
    const quarter = Math.min(Math.abs(width), Math.abs(height)) / 4;
    return roundness.type === 3 ? Math.min(quarter, roundness.value ?? 32) : quarter;
}

/**
 * The edge a part's outline follows. A part whose box is one clean shape is
 * outlined on that shape's own edge, so the state takes the place of its line.
 * One drawn with a wobble, a diamond with its points rounded off, or a part made
 * of several shapes is outlined a little way outside, clear of what is there.
 */
export function partEdge(elements: readonly EdgeElement[], box: DiagramTrafficNode['box']): PartEdge {
    const same = (a: number, b: number) => Math.abs(a - b) < 1;
    const own = elements.find(
        (el) =>
            !el.isDeleted &&
            (el.type === 'rectangle' || el.type === 'ellipse' || el.type === 'diamond') &&
            same(el.x, box.x) &&
            same(el.y, box.y) &&
            same(el.width, box.width) &&
            same(el.height, box.height),
    );
    if (!own) return { shape: 'rectangle', radius: 14, gap: 8 };
    const gap = own.roughness || (own.type === 'diamond' && own.roundness) ? 7 : 0;
    return { shape: own.type as PartEdge['shape'], radius: cornerOf(own) + gap, gap };
}

// ── a part's form ────────────────────────────────────────────────────────────

/** A box in scene units. */
export type SceneBox = DiagramTrafficNode['box'];

/**
 * What a part's state is drawn on. A part that is an icon with a name has no
 * edge anyone sees, so the state follows the icon's own lines; any
 * other part has it on its edge (`partEdge`).
 */
export interface PartForm {
    edge: PartEdge | null;
    /** The icon's lines, in scene units; `closed` for one that ends where it began. */
    lines: ReadonlyArray<{ points: ReadonlyArray<readonly [number, number]>; closed: boolean; width: number }>;
    /** Where the words are, by their own width and not their element's: traffic passes under them. */
    words: readonly SceneBox[];
}

const SHAPES: ReadonlySet<string | undefined> = new Set(['rectangle', 'ellipse', 'diamond']);

/** `width` measures a line of text at a font size, in scene units. */
export function partForm(
    elements: ReadonlyMap<string, EdgeElement>,
    node: DiagramTrafficNode,
    width: (text: string, fontSize: number) => number,
): PartForm {
    const own = (node.elementIds ?? []).flatMap((id) => elements.get(id) ?? []).filter((el) => !el.isDeleted);
    const seen = own.some((el) => SHAPES.has(el.type) && el.strokeColor !== 'transparent');
    const lines = own.flatMap((el) => {
        if (el.type !== 'line' || !el.points || el.points.length < 2) return [];
        const points = el.points.map(([x, y]) => [el.x + x, el.y + y] as const);
        const [first, last] = [points[0], points[points.length - 1]];
        return [{ points, closed: Math.hypot(first[0] - last[0], first[1] - last[1]) < 1, width: el.strokeWidth ?? 1 }];
    });
    if (seen || lines.length === 0) return { edge: partEdge([...elements.values()], node.box), lines: [], words: [] };
    const words = own.flatMap((el) => {
        if (el.type !== 'text' || !el.text) return [];
        const wide = Math.min(el.width, Math.max(...el.text.split('\n').map((line) => width(line, el.fontSize ?? 16))));
        return [{ x: el.textAlign === 'center' ? el.x + (el.width - wide) / 2 : el.x, y: el.y, width: wide, height: el.height }];
    });
    return { edge: null, lines, words };
}

/**
 * The words on the board's arrows: traffic passes under them. Excalidraw draws a
 * label in the middle of its arrow as the arrow is now, and writes that place
 * into the label only later, so it is worked out here the same way.
 */
export function arrowLabels(elements: ReadonlyMap<string, EdgeElement>): SceneBox[] {
    return [...elements.values()].flatMap((el) => {
        const on = el.type === 'text' && !el.isDeleted && el.containerId ? elements.get(el.containerId) : undefined;
        if (!on || on.isDeleted || (on.type !== 'arrow' && on.type !== 'line')) return [];
        const { width, height } = el;
        const points = on.points ?? [];
        const [before, after] = [points[Math.ceil(points.length / 2) - 1], points[Math.floor(points.length / 2)]];
        if (!before || !after) return [{ x: el.x, y: el.y, width, height }];
        return [{ x: on.x + (before[0] + after[0] - width) / 2, y: on.y + (before[1] + after[1] - height) / 2, width, height }];
    });
}

// ── the pulse ────────────────────────────────────────────────────────────────

/** A part's state, since when, and what it was before that. */
export interface PartPulse {
    state: DiagramTrafficState;
    since: number;
    from: DiagramTrafficState | null;
}

/** The same object while the state is the same, so a pulse under way carries on. */
export function nextPulse(was: PartPulse | undefined, state: DiagramTrafficState, now: number): PartPulse {
    return was?.state === state ? was : { state, since: now, from: was?.state ?? null };
}

/** One soft pulse of a part that is well. */
const WELL_MS = 1100;
/** The flash of a part going down, before its steady state. */
const DOWN_MS = 700;
/** The two beats: a part past its limit pulses twice for each time one near it does, so they fall together. */
const OVER_BEAT_MS = 1100;
const BUSY_BEAT_MS = OVER_BEAT_MS * 2;
/** How long a beat takes to come in when a part first needs one. */
const EASE_MS = 300;

/** 0 to 1 and back, once each `period`; by the clock alone, so every part on it moves together. */
const beat = (now: number, period: number) => 0.5 - 0.5 * Math.cos((2 * Math.PI * now) / period);

/**
 * How strongly a part's state shows at `now`, 0 to 1. A part that is well shows
 * it once, when the run starts and when it is back from trouble, and is then
 * left alone. `still` (reduced motion): only parts in trouble, and no movement.
 */
export function glowOf({ state, since, from }: PartPulse, now: number, still: boolean): number {
    const age = now - since;
    if (still) return { ok: 0, busy: 0.5, over: 0.75, down: 0.75 }[state];
    if (state === 'ok') return from !== 'busy' && age < WELL_MS ? 0.75 * Math.sin((Math.PI * Math.max(0, age)) / WELL_MS) : 0;
    if (state === 'down') return 0.55 + 0.45 * Math.max(0, 1 - age / DOWN_MS) ** 2;
    const comes = Math.min(1, age / EASE_MS);
    return comes * (state === 'over' ? 0.3 + 0.6 * beat(now, OVER_BEAT_MS) : 0.15 + 0.55 * beat(now, BUSY_BEAT_MS));
}

/** Whether the next frame will differ: a part near or past its limit always moves, the others only at first. */
export function pulseMoves({ state, since, from }: PartPulse, now: number): boolean {
    if (state === 'busy' || state === 'over') return true;
    return now - since < (state === 'down' ? DOWN_MS : WELL_MS) + 50 && !(state === 'ok' && from === 'busy');
}
