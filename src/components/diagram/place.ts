// ui-components/src/components/diagram/place.ts
//
// Where shapes a host puts on the board go (`place` on the canvas): near the
// middle of what the person sees, clear of what is drawn there. Pure; the
// canvas adds and selects them.

import { isWithin } from './camera';
import type { DiagramSceneRect } from './camera';

/** The fields of an element on the board that this file reads. */
export interface PlacedElement {
    id?: string;
    type?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    isDeleted?: boolean;
    points?: ReadonlyArray<readonly [number, number]>;
}

/** How far the search moves from one try to the next, in scene units. */
const STEP = 20;
/** How far from the middle it looks: past this the board is full, and the middle stands. */
const REACH = 4000;

const overlaps = (a: DiagramSceneRect, b: DiagramSceneRect, clear: number): boolean =>
    a.x < b.x + b.width + clear && b.x < a.x + a.width + clear && a.y < b.y + b.height + clear && b.y < a.y + a.height + clear;

/** A line's own places, close enough together that nothing fits between two of them: its box would claim everything under a diagonal. */
function alongLine(el: PlacedElement): DiagramSceneRect[] {
    const points = el.points ?? [];
    const spots: DiagramSceneRect[] = [];
    for (let i = 1; i < points.length; i += 1) {
        const [ax, ay] = points[i - 1];
        const [bx, by] = points[i];
        const pieces = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / STEP));
        for (let n = 0; n <= pieces; n += 1) {
            spots.push({ x: el.x + ax + ((bx - ax) * n) / pieces, y: el.y + ay + ((by - ay) * n) / pieces, width: 0, height: 0 });
        }
    }
    return spots;
}

/** What is in the way on this board: every shape and text by its box, every line along its length. A frame is not: a part goes into it. */
export function takenPlaces(elements: readonly PlacedElement[]): DiagramSceneRect[] {
    return elements.flatMap((el) => {
        if (el.isDeleted || el.type === 'frame' || el.type === 'magicframe') return [];
        if (el.type === 'arrow' || el.type === 'line') return alongLine(el);
        return [{
            x: Math.min(el.x, el.x + el.width),
            y: Math.min(el.y, el.y + el.height),
            width: Math.abs(el.width),
            height: Math.abs(el.height),
        }];
    });
}

/**
 * The free place for something `width` by `height` that is nearest to the middle of
 * `view`, `clear` away from everything in `taken`: inside the view while there
 * is one, else the nearest outside it.
 */
export function freePlace(
    { width, height }: { width: number; height: number },
    view: DiagramSceneRect,
    taken: readonly DiagramSceneRect[],
    clear: number,
): DiagramSceneRect {
    const middle = { x: view.x + (view.width - width) / 2, y: view.y + (view.height - height) / 2, width, height };
    const away = (r: DiagramSceneRect) => Math.hypot(r.x - middle.x, r.y - middle.y);
    let outside: DiagramSceneRect | null = null;
    // Square rings of tries round the middle, each taken in order of distance.
    for (let ring = 0; ring * STEP <= REACH; ring += 1) {
        const tries: DiagramSceneRect[] = [];
        const at = (dx: number, dy: number) => tries.push({ ...middle, x: middle.x + dx * STEP, y: middle.y + dy * STEP });
        for (let i = -ring; i <= ring; i += 1) {
            at(i, -ring);
            if (ring > 0) at(i, ring);
            if (Math.abs(i) < ring) {
                at(-ring, i);
                at(ring, i);
            }
        }
        const free = tries.filter((t) => !taken.some((b) => overlaps(t, b, clear))).sort((a, b) => away(a) - away(b));
        const seen = free.find((t) => isWithin(t, view));
        if (seen) return seen;
        outside ??= free[0] ?? null;
        if (outside && ring * STEP > Math.max(view.width, view.height) / 2) break;
    }
    return outside ?? middle;
}

/** The frame something at `box` is put into: the topmost one that holds the whole of it. */
export function frameAt(elements: readonly PlacedElement[], box: DiagramSceneRect): string | null {
    return elements.filter((el) => el.type === 'frame' && !el.isDeleted && isWithin(box, el)).at(-1)?.id ?? null;
}
