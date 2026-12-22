import {
    FAIL_FROM,
    FAIL_GONE,
    advanceDots,
    dotSize,
    laneSides,
    measureLine,
    placeAlong,
    arrowLabels,
    glowOf,
    nextPulse,
    partEdge,
    partForm,
    pulseMoves,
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

describe('partForm', () => {
    const wide = (text: string) => text.length * 8;
    const node = { id: 'p', box: { x: 0, y: 0, width: 144, height: 84 }, load: 0.4, state: 'ok' as const, text: '', elementIds: ['card', 'icon', 'name'] };
    const card = { id: 'card', type: 'rectangle', x: 40, y: 0, width: 64, height: 84, strokeColor: 'transparent' };
    const icon = { id: 'icon', type: 'line', x: 50, y: 10, width: 20, height: 20, strokeWidth: 2.5, points: [[0, 0], [20, 0], [20, 20], [0, 0]] as Array<[number, number]> };
    const name = { id: 'name', type: 'text', x: 0, y: 62, width: 144, height: 18, text: 'Cache', textAlign: 'center' };
    const on = (...els: Array<{ id: string }>) => new Map(els.map((el) => [el.id, el as never]));

    it('is the icon’s lines and the words where nobody sees the shape', () => {
        const form = partForm(on(card, icon, name), node, wide);
        expect(form.edge).toBeNull();
        expect(form.lines).toEqual([{ points: [[50, 10], [70, 10], [70, 30], [50, 10]], closed: true, width: 2.5 }]);
        // As wide as the word and in the middle, not as wide as its element.
        expect(form.words).toEqual([{ x: 52, y: 62, width: 40, height: 18 }]);
    });

    it('is the edge of a shape somebody drew, and of a part whose elements are not named', () => {
        expect(partForm(on({ ...card, strokeColor: '#1e1e1e' } as never, icon, name), node, wide).edge).not.toBeNull();
        expect(partForm(on(card, icon, name), { ...node, elementIds: undefined }, wide).edge).not.toBeNull();
    });
});

it('arrowLabels finds the words on arrows and lines where Excalidraw draws them, and not those in a box', () => {
    const text = (id: string, containerId: string) => ({ id, type: 'text', x: 500, y: 500, width: 40, height: 20, containerId });
    const arrow = (id: string, points: Array<[number, number]>) => ({ id, type: 'arrow', x: 100, y: 0, width: 9, height: 9, points });
    const board = [arrow('a', [[0, 0], [200, 100]]), arrow('c', [[0, 0], [50, 80], [200, 0]]), { id: 'b', type: 'rectangle', x: 0, y: 0, width: 9, height: 9 }, text('ta', 'a'), text('tc', 'c'), text('tb', 'b')];
    // Where the arrow is now, not where the label was last written down.
    expect(arrowLabels(new Map(board.map((el) => [el.id, el])))).toEqual([
        { x: 180, y: 40, width: 40, height: 20 },
        { x: 130, y: 70, width: 40, height: 20 },
    ]);
});

describe('the pulse', () => {
    const glow = (state: 'ok' | 'busy' | 'over' | 'down', from: 'ok' | 'busy' | 'over' | 'down' | null = null) =>
        (now: number, still = false) => glowOf({ state, since: 0, from }, now, still);

    it('of a part that is well comes once and goes, also when it recovers', () => {
        for (const well of [glow('ok'), glow('ok', 'over'), glow('ok', 'down')]) {
            expect(well(500)).toBeGreaterThan(0.6);
            expect(well(2000)).toBe(0);
        }
        // Down from near its limit is not a recovery worth a mark.
        expect(glow('ok', 'busy')(500)).toBe(0);
    });

    it('beats twice past the limit for each time near it, on one clock', () => {
        const beats = (at: (now: number) => number) => {
            const seen = Array.from({ length: 660 }, (_, i) => at(4400 + i * 10));
            return seen.filter((v, i) => i > 0 && i < seen.length - 1 && v > seen[i - 1] && v >= seen[i + 1]).length;
        };
        expect([beats(glow('busy')), beats(glow('over'))]).toEqual([3, 6]);
        // A part that came to it later is at the same place in the beat.
        expect(glowOf({ state: 'over', since: 3000, from: 'ok' }, 9000, false)).toBe(glow('over')(9000));
    });

    it('flashes as a part goes down and then holds still', () => {
        expect(glow('down', 'ok')(0)).toBe(1);
        expect(glow('down', 'ok')(1000)).toBe(glow('down', 'ok')(5000));
        expect(pulseMoves({ state: 'down', since: 0, from: 'ok' }, 5000)).toBe(false);
    });

    it('with reduced motion is a still mark on the parts in trouble only', () => {
        expect(glow('ok')(500, true)).toBe(0);
        expect(glow('over')(100, true)).toBe(glow('over')(700, true));
    });

    it('goes on through new numbers in the same state, and starts again with a new one', () => {
        const first = nextPulse(undefined, 'busy', 10);
        expect(nextPulse(first, 'busy', 500)).toBe(first);
        expect(nextPulse(first, 'over', 500)).toEqual({ state: 'over', since: 500, from: 'busy' });
    });
});
