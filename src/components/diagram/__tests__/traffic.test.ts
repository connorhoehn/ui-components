import {
    FAIL_FROM,
    FAIL_GONE,
    advanceDots,
    dotSize,
    laneSides,
    measureLine,
    placeAlong,
    partEdge,
    planDots,
    sliceLine,
    startDots,
    toScreen,
} from '../traffic';
import type { DiagramTrafficFlow } from '../types';

const flow = (over: Partial<DiagramTrafficFlow>): DiagramTrafficFlow => ({
    id: 'f',
    points: [[0, 0], [100, 0]],
    kind: 'read',
    rate: 1,
    failing: 0,
    ...over,
});

describe('toScreen', () => {
    it('is (scene + scroll) * zoom', () => {
        expect(toScreen({ scrollX: 100, scrollY: -20, zoom: 0.5 }, 60, 40)).toEqual([80, 10]);
    });
});

describe('a line', () => {
    const corner = measureLine([[0, 0], [100, 0], [100, 300]]);

    it('is measured along its corners', () => {
        expect(corner.length).toBe(400);
        expect(placeAlong(corner, 0)).toMatchObject({ x: 0, y: 0 });
        expect(placeAlong(corner, 0.25)).toMatchObject({ x: 100, y: 0 });
        expect(placeAlong(corner, 0.625)).toMatchObject({ x: 100, y: 150 });
        expect(placeAlong(corner, 1)).toMatchObject({ x: 100, y: 300 });
    });

    it('stays on the line past either end and through a repeated point', () => {
        expect(placeAlong(corner, 4)).toMatchObject({ x: 100, y: 300 });
        const repeated = measureLine([[0, 0], [0, 0], [10, 0]]);
        expect(placeAlong(repeated, 0)).toMatchObject({ x: 0, y: 0 });
        expect(placeAlong(repeated, 0.5)).toMatchObject({ x: 5, y: 0 });
    });

    it('slices with the corners in between', () => {
        expect(sliceLine(corner, 0.125, 0.5)).toEqual([[50, 0], [100, 0], [100, 100]]);
    });
});

describe('laneSides', () => {
    it('parts reads from writes on one arrow and centres a flow alone on its arrow', () => {
        const alone: DiagramTrafficFlow['points'] = [[0, 50], [100, 50]];
        expect(
            laneSides([flow({}), flow({ kind: 'write' }), flow({ points: alone })]),
        ).toEqual([-1, 1, 0]);
    });

    it('does not make room for a flow that draws nothing', () => {
        expect(laneSides([flow({}), flow({ kind: 'write', rate: 0 })])[0]).toBe(0);
    });
});

describe('planDots', () => {
    it('sends more dots, faster, along a busier arrow and none along an idle one', () => {
        const [idle, quiet, busy] = planDots([0, 0.1, 1].map((rate) => ({ length: 200, rate })));
        expect(idle.perSecond).toBe(0);
        expect(quiet.perSecond).toBeGreaterThan(0);
        expect(busy.perSecond).toBeGreaterThan(quiet.perSecond);
        expect(busy.speed).toBeGreaterThan(quiet.speed);
    });

    it('thins a big drawing evenly to stay under the cap', () => {
        const flows = Array.from({ length: 200 }, (_, i) => ({ length: 400, rate: i % 2 ? 1 : 0.2 }));
        const free = planDots(flows, Infinity);
        const capped = planDots(flows, 300);
        // Dots on a line at once: how many leave a second, times the seconds each takes.
        const held = capped.reduce((sum, plan) => sum + (plan.perSecond * 400) / plan.speed, 0);
        expect(held).toBeCloseTo(300);
        expect(capped[1].perSecond / capped[0].perSecond).toBeCloseTo(free[1].perSecond / free[0].perSecond);
    });

    it('draws nothing for a line with no length or a rate that is not a number', () => {
        expect(planDots([{ length: 0, rate: 1 }, { length: 10, rate: NaN }]).map((p) => p.perSecond)).toEqual([0, 0]);
    });
});

describe('partEdge', () => {
    const box = { x: 10, y: 20, width: 140, height: 116 };
    const drawn = { ...box, type: 'rectangle', roughness: 0, roundness: { type: 3, value: 14 } };

    it('lies on a clean shape’s own edge, with that shape’s corners', () => {
        expect(partEdge([drawn], box)).toEqual({ shape: 'rectangle', radius: 14, gap: 0 });
        // Excalidraw's own rounding: a quarter of the short side up to 32, and none without roundness.
        expect(partEdge([{ ...drawn, roundness: { type: 3 } }], box).radius).toBe(29);
        expect(partEdge([{ ...drawn, roundness: null }], box).radius).toBe(0);
        expect(partEdge([{ ...drawn, type: 'ellipse' }], box)).toMatchObject({ shape: 'ellipse', gap: 0 });
    });

    it('runs outside a hand-drawn shape, and round a part made of several', () => {
        expect(partEdge([{ ...drawn, roughness: 1 }], box)).toEqual({ shape: 'rectangle', radius: 21, gap: 7 });
        expect(partEdge([{ ...drawn, type: 'diamond' }], box).gap).toBe(7);
        const several = { shape: 'rectangle', radius: 14, gap: 8 };
        expect(partEdge([{ ...drawn, height: 60 }], box)).toEqual(several);
        expect(partEdge([{ ...drawn, isDeleted: true }], box)).toEqual(several);
    });
});

describe('advanceDots', () => {
    const line = { length: 400, failing: 0 };
    const [plan] = planDots([{ length: 400, rate: 0.5 }]);
    const run = (dots = startDots(), over = {}, seconds = 5, room = 1000) => {
        for (let t = 0; t < seconds; t += 1 / 60) advanceDots(dots, plan, { ...line, ...over }, 1 / 60, room);
        return dots;
    };

    it('fills the line and holds it at the planned count', () => {
        expect(run().dots.length).toBeCloseTo((plan.perSecond * 400) / plan.speed, -1);
        expect(run().dots.every((dot) => dot.at >= 0 && dot.at < 1)).toBe(true);
    });

    it('carries dots on from where they are when the traffic changes', () => {
        const dots = run();
        const before = dots.dots.map((dot) => dot.at);
        const [faster] = planDots([{ length: 400, rate: 1 }]);
        advanceDots(dots, faster, line, 1 / 60, 1000);
        const step = faster.speed / 60 / 400;
        const after = dots.dots.map((dot) => dot.at);
        before.filter((at) => at + step < 1).forEach((at) => {
            expect(after.some((next) => Math.abs(next - at - step) < 1e-9)).toBe(true);
        });
    });

    it('fails the given share, and those die before the far end', () => {
        const dots = startDots();
        const decided = new Map<object, boolean>();
        for (let i = 0; i < 60 * 40; i += 1) {
            advanceDots(dots, plan, { ...line, failing: 0.25 }, 1 / 60, 1000);
            dots.dots.forEach((dot) => dot.fails !== undefined && decided.set(dot, dot.fails));
        }
        const failed = [...decided.values()].filter(Boolean).length;
        expect(failed / decided.size).toBeCloseTo(0.25, 1);
        const all = run(startDots(), { failing: 1 }).dots;
        expect(all.every((dot) => dot.at < FAIL_GONE)).toBe(true);
        expect(all.filter((dot) => dot.at >= FAIL_FROM).every((dot) => dot.fails)).toBe(true);
        // With everything failing, nearly every dot on the arrow shows it.
        expect(all.filter((dot) => dot.fails).length / all.length).toBeGreaterThan(0.85);
        expect(dotSize({ at: FAIL_GONE - 0.01, fails: true })).toBeLessThan(0.2);
        expect(dotSize({ at: FAIL_GONE - 0.01, fails: false })).toBe(1);
    });

    it('never holds more dots than there is room for, and clears when the line goes idle', () => {
        const dots = run(startDots(), {}, 5, 3);
        expect(dots.dots).toHaveLength(3);
        advanceDots(dots, { speed: 0, perSecond: 0 }, line, 1 / 60, 3);
        expect(dots.dots).toEqual([]);
    });
});
