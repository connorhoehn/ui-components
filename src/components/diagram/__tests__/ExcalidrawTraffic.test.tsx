import { vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import type { ReactNode } from 'react';
import type { DiagramTraffic } from '../types';

// The traffic layer over the board: it is there only with traffic, it takes no
// input, it runs one loop however often the traffic changes, and it never
// renders the editor again.

const editorRendered = vi.fn();
/** The one shape on the board: the part the traffic is about. */
const CARD = { id: 'c', type: 'rectangle', x: 0, y: 0, width: 200, height: 80, roughness: 0, roundness: { type: 3, value: 14 } };
let scene: unknown[] = [CARD];

vi.mock('@excalidraw/excalidraw', () => ({
    Excalidraw: ({ excalidrawAPI }: { excalidrawAPI?: (api: unknown) => void }) => {
        editorRendered();
        excalidrawAPI?.({
            updateScene: () => {},
            getSceneElementsIncludingDeleted: () => scene,
            getAppState: () => ({ scrollX: 100, scrollY: 20, zoom: { value: 0.5 }, width: 800, height: 400 }),
            scrollToContent: () => {},
        });
        return <div data-testid="excalidraw" />;
    },
    Footer: () => null as ReactNode,
    reconcileElements: (els: unknown) => els,
    CaptureUpdateAction: { NEVER: 'never' },
}));

vi.mock('@excalidraw/excalidraw/index.css', () => ({}));

const hook = {
    binding: {},
    ready: true,
    collaborators: [],
    participants: [],
    commitLocal: vi.fn(),
    publishPresence: vi.fn(),
    readAll: () => [],
};
vi.mock('@connorhoehn/realtime-modules/adapters/excalidraw', () => ({ useCollaborativeDiagram: () => hook }));

vi.mock('../DiagramPresenceBar', () => ({ DiagramPresenceBar: () => null as ReactNode }));

const { default: ExcalidrawCanvas } = await import('../ExcalidrawCanvas');

const board = (traffic: DiagramTraffic | null | undefined) => (
    <ExcalidrawCanvas
        ydoc={{} as never}
        awareness={null}
        user={{ displayName: 'Al', color: '#00f' }}
        // New functions on every render, as a host writes them.
        onSceneChange={() => {}}
        onExcalidrawAPI={() => {}}
        traffic={traffic}
    />
);

const traffic = (load: number, rate = 1): DiagramTraffic => ({
    nodes: [
        { id: 'db', box: { x: 0, y: 0, width: 200, height: 80 }, load, state: load > 1 ? 'over' : 'ok', text: `${load}x` },
    ],
    flows: [{ id: 'a', points: [[-400, 40], [0, 40]], kind: 'read', rate, failing: 0 }],
});

let frames: Map<number, FrameRequestCallback>;
let clock: number;
const paint = { arc: vi.fn(), fillText: vi.fn(), quadraticCurveTo: vi.fn(), setLineDash: vi.fn(), lineTo: vi.fn() };

/** Runs the frames that are due, as the browser would. */
function nextFrames(count: number) {
    act(() => {
        for (let i = 0; i < count; i += 1) {
            const due = [...frames.values()];
            frames.clear();
            clock += 16;
            due.forEach((callback) => callback(clock));
        }
    });
}

beforeEach(() => {
    scene = [CARD];
    frames = new Map();
    clock = 0;
    let id = 0;
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        id += 1;
        frames.set(id, callback);
        return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (handle: number) => frames.delete(handle));
    vi.spyOn(HTMLCanvasElement.prototype, 'clientWidth', 'get').mockReturnValue(800);
    vi.spyOn(HTMLCanvasElement.prototype, 'clientHeight', 'get').mockReturnValue(400);
    Object.values(paint).forEach((fn) => fn.mockClear());
    const ctx = new Proxy({ ...paint, measureText: () => ({ width: 40 }) } as Record<string, unknown>, {
        get: (target, name: string) => target[name] ?? (() => {}),
    });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    editorRendered.mockClear();
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe('traffic', () => {
    it('mounts nothing and runs no loop without traffic', () => {
        const { rerender } = render(board(undefined));
        rerender(board(null));
        expect(screen.queryByTestId('diagram-traffic')).toBeNull();
        expect(frames.size).toBe(0);
    });

    it('is a picture over the board: hidden from assistive technology and from the pointer', () => {
        render(board(traffic(0.4)));
        const layer = screen.getByTestId('diagram-traffic');
        expect(layer).toHaveAttribute('aria-hidden', 'true');
        expect(layer).toHaveClass('pointer-events-none');
    });

    it('draws a part and its text through the canvas’s own camera', () => {
        render(board(traffic(3.1)));
        // Its pulse comes in over the first frames.
        nextFrames(20);
        // On the shape's own edge: the box from (100, 20) scrolled, at half size, its corners at half size too.
        expect(paint.quadraticCurveTo.mock.calls.slice(-4)).toEqual([
            [150, 10, 150, 17],
            [150, 50, 143, 50],
            [50, 50, 50, 43],
            [50, 10, 57, 10],
        ]);
        expect(paint.fillText.mock.calls[0].slice(0, 2)).toEqual(['3.1x', 100]);
    });

    it('finds the shape when the board loads after the traffic', () => {
        scene = [];
        render(board(traffic(0.4)));
        nextFrames(5);
        expect(paint.quadraticCurveTo.mock.calls[0]).toEqual([154, 6, 154, 13]);
        scene = [CARD];
        paint.quadraticCurveTo.mockClear();
        nextFrames(1);
        expect(paint.quadraticCurveTo.mock.calls[0]).toEqual([150, 10, 150, 17]);
    });

    it('takes new traffic without a second loop, without restarting the dots or rendering the editor', () => {
        const { rerender } = render(board(traffic(0.4, 0.5)));
        nextFrames(60);
        const furthest = () => Math.max(...paint.arc.mock.calls.map(([x]) => x as number));
        const before = furthest();
        const rendered = editorRendered.mock.calls.length;
        paint.arc.mockClear();
        for (let i = 0; i < 5; i += 1) rerender(board(traffic(0.5 + i, 0.6)));
        expect(frames.size).toBe(1);
        nextFrames(1);
        expect(furthest()).toBeGreaterThan(before);
        expect(editorRendered).toHaveBeenCalledTimes(rendered);
    });

    it('stops while the tab is hidden and when the traffic goes', () => {
        const { rerender } = render(board(traffic(0.4)));
        const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
        act(() => void document.dispatchEvent(new Event('visibilitychange')));
        expect(frames.size).toBe(0);
        hidden.mockReturnValue(false);
        act(() => void document.dispatchEvent(new Event('visibilitychange')));
        expect(frames.size).toBe(1);
        rerender(board(null));
        expect(frames.size).toBe(0);
    });

    it('holds still with reduced motion: dashed lines, and no repaint of an unchanged picture', () => {
        vi.spyOn(window, 'matchMedia').mockReturnValue({
            matches: true,
            addEventListener: () => {},
            removeEventListener: () => {},
        } as never);
        render(board(traffic(0.4)));
        nextFrames(30);
        expect(paint.arc).not.toHaveBeenCalled();
        expect(paint.setLineDash).toHaveBeenCalledWith([9, 5]);
        expect(paint.fillText).toHaveBeenCalledTimes(1);
    });

    it('leaves a part that is well alone after its one pulse, and marks an icon by its own lines', () => {
        const icon = { id: 'i', type: 'line', x: 80, y: 10, width: 40, height: 0, strokeWidth: 2, points: [[0, 0], [40, 0]] };
        scene = [{ ...CARD, strokeColor: 'transparent' }, icon];
        const of = (load: number): DiagramTraffic => ({ nodes: [{ ...traffic(load).nodes[0], elementIds: ['c', 'i'] }], flows: [] });
        const { rerender } = render(board(of(0.4)));
        nextFrames(120);
        expect(paint.quadraticCurveTo).not.toHaveBeenCalled();
        paint.lineTo.mockClear();
        rerender(board(of(0.5)));
        nextFrames(10);
        expect(paint.lineTo).not.toHaveBeenCalled();
        rerender(board(of(3)));
        nextFrames(20);
        // The icon's line from (180, 30) scrolled, at half size.
        expect(paint.lineTo).toHaveBeenCalledWith(110, 15);
    });
});
