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
import type { DiagramTrafficFlow, DiagramTrafficNode } from './types';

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

/** The fields of an element on the board that an outline needs. */
export interface EdgeElement {
    type?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    isDeleted?: boolean;
    roughness?: number;
    roundness?: { type: number; value?: number } | null;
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
