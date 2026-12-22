import { vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import type { ReactNode } from 'react';

// The board's view options: follow-contain, the opening fit, the person's own
// camera input, and where Excalidraw's help "?" sits.

const updateScene = vi.fn();
let appState: Record<string, unknown> = {};
let sceneElements: Array<Record<string, unknown>> = [];
let initialData: unknown;
let onChange: ((els: unknown[], state: Record<string, unknown>) => void) | undefined;

vi.mock('@excalidraw/excalidraw', () => ({
    Excalidraw: ({
        excalidrawAPI,
        initialData: start,
        onChange: change,
        children,
    }: {
        excalidrawAPI?: (api: unknown) => void;
        initialData?: unknown;
        onChange?: typeof onChange;
        children?: ReactNode;
    }) => {
        onChange = change;
        initialData = start;
        excalidrawAPI?.({
            updateScene,
            getSceneElementsIncludingDeleted: () => sceneElements,
            getAppState: () => appState,
            scrollToContent: () => {},
        });
        return <div data-testid="excalidraw">{children}</div>;
    },
    Footer: ({ children }: { children?: ReactNode }) => <div data-testid="excalidraw-footer">{children}</div>,
    reconcileElements: (els: unknown) => els,
    CaptureUpdateAction: { NEVER: 'never', IMMEDIATELY: 'immediately' },
}));

vi.mock('@excalidraw/excalidraw/index.css', () => ({}));

let participants: Array<Record<string, unknown>> = [];
const publishPresence = vi.fn();

vi.mock('@connorhoehn/realtime-modules/adapters/excalidraw', () => ({
    useCollaborativeDiagram: () => ({
        binding: {},
        ready: true,
        collaborators: [],
        participants,
        commitLocal: vi.fn(),
        publishPresence,
        readAll: () => sceneElements,
    }),
}));

vi.mock('../DiagramPresenceBar', () => ({
    DiagramPresenceBar: () => null as ReactNode,
}));

const { default: ExcalidrawCanvas } = await import('../ExcalidrawCanvas');
type Props = Parameters<typeof ExcalidrawCanvas>[0];

function renderCanvas(props: Partial<Props> = {}) {
    return render(
        <ExcalidrawCanvas ydoc={{} as never} awareness={null} user={{ displayName: 'Al', color: '#00f' }} {...props} />,
    );
}

function cameraWrites() {
    return updateScene.mock.calls
        .map(([arg]) => (arg as { appState?: Record<string, unknown> })?.appState)
        .filter((s): s is { scrollX: number; scrollY: number; zoom: { value: number } } => !!s && 'scrollX' in s);
}

beforeEach(() => {
    updateScene.mockClear();
    publishPresence.mockClear();
    appState = { width: 1188, height: 498 };
    sceneElements = [];
    participants = [];
});

describe('followFit', () => {
    const lead = {
        clientId: '7',
        userId: 'cand',
        displayName: 'Cand',
        color: '#f00',
        viewport: { scrollX: 46, scrollY: 114, zoom: 0.7, width: 1280, height: 600 },
    };

    it('contain zooms out so the whole followed view fits', () => {
        participants = [lead];
        renderCanvas({ followUserId: 'cand', followFit: 'contain' });
        const last = cameraWrites().at(-1)!;
        expect(last.zoom.value).toBeLessThan(0.7);
        // Their right edge (scene x = -46 + 1280 / 0.7) is on this canvas.
        expect(-last.scrollX + 1188 / last.zoom.value).toBeGreaterThanOrEqual(-46 + 1280 / 0.7 - 0.01);
    });

    it('contain fits the followed view again when this canvas has another size', () => {
        participants = [lead];
        vi.useFakeTimers();
        renderCanvas({ followUserId: 'cand', followFit: 'contain' });
        act(() => void vi.advanceTimersByTime(100));
        const own = { scrollX: 0, scrollY: 0, zoom: { value: 1 }, height: 498 };
        for (const width of [1188, 600]) {
            appState = { ...own, width };
            act(() => onChange?.([], appState));
        }
        updateScene.mockClear();
        act(() => void vi.advanceTimersByTime(400));
        vi.useRealTimers();
        const last = cameraWrites().at(-1)!;
        expect(-last.scrollX + 600 / last.zoom.value).toBeGreaterThanOrEqual(-46 + 1280 / 0.7 - 0.01);
    });

    it('mirrors a peer that publishes no canvas size', () => {
        participants = [{ ...lead, viewport: { scrollX: 46, scrollY: 114, zoom: 0.7 } }];
        renderCanvas({ followUserId: 'cand', followFit: 'contain' });
        expect(cameraWrites()).toContainEqual({ scrollX: 46, scrollY: 114, zoom: { value: 0.7 } });
    });

    it('publishes this canvas size with its camera', () => {
        renderCanvas();
        act(() => onChange?.([], { scrollX: 1, scrollY: 2, zoom: { value: 1 }, width: 800, height: 400 }));
        expect(publishPresence).toHaveBeenCalledWith({
            viewport: { scrollX: 1, scrollY: 2, zoom: 1, width: 800, height: 400 },
        });
    });
});

describe('onViewportInput', () => {
    it('fires for the person’s own pan, not for the first report', () => {
        const onViewportInput = vi.fn();
        renderCanvas({ onViewportInput });
        act(() => onChange?.([], { scrollX: 0, scrollY: 0, zoom: { value: 1 } }));
        expect(onViewportInput).not.toHaveBeenCalled();
        act(() => onChange?.([], { scrollX: 80, scrollY: 0, zoom: { value: 1 } }));
        expect(onViewportInput).toHaveBeenCalledTimes(1);
    });
});

describe('fitOnOpen', () => {
    it('fits the scene once it has elements', async () => {
        sceneElements = [{ id: 'a', x: 0, y: 0, width: 100, height: 100 }];
        renderCanvas({ fitOnOpen: true });
        await act(async () => {});
        expect(cameraWrites()).toContainEqual({ scrollX: 544, scrollY: 199, zoom: { value: 1 } });
    });

    it('opens on a region’s top-left at a readable floor', async () => {
        sceneElements = [
            { id: 'mt-a-1', x: 200, y: 300, width: 4000, height: 3000 },
            { id: 'other', x: 9000, y: 9000, width: 10, height: 10 },
        ];
        renderCanvas({ fitOnOpen: { elementIdPrefix: 'mt-a-', minZoom: 0.6, margin: 0 } });
        await act(async () => {});
        expect(cameraWrites()).toContainEqual({ scrollX: -200, scrollY: -300, zoom: { value: 0.6 } });
    });

    it('does nothing when off', async () => {
        sceneElements = [{ id: 'a', x: 0, y: 0, width: 100, height: 100 }];
        renderCanvas();
        await act(async () => {});
        expect(cameraWrites()).toEqual([]);
    });
});

describe('fit (on demand)', () => {
    it('fits each new key, after the person moved the view, and not again for the same key', async () => {
        sceneElements = [{ id: 'a', x: 0, y: 0, width: 100, height: 100 }];
        const { rerender } = renderCanvas({ fit: { key: 1 } });
        await act(async () => {});
        expect(cameraWrites()).toContainEqual({ scrollX: 544, scrollY: 199, zoom: { value: 1 } });
        updateScene.mockClear();
        // The person pans away; the same key does not move them back.
        act(() => onChange?.([], { ...appState, scrollX: 10, scrollY: 10 }));
        const props = { ydoc: {} as never, awareness: null, user: { displayName: 'Al', color: '#00f' } };
        rerender(<ExcalidrawCanvas {...props} fit={{ key: 1 }} />);
        await act(async () => {});
        expect(cameraWrites()).toEqual([]);
        rerender(<ExcalidrawCanvas {...props} fit={{ key: 2, elementIds: ['a'] }} />);
        await act(async () => {});
        expect(cameraWrites()).toContainEqual({ scrollX: 544, scrollY: 199, zoom: { value: 1 } });
    });

    it('waits for the targets to arrive', async () => {
        vi.useFakeTimers();
        try {
            renderCanvas({ fit: { key: 'k', elementIdPrefix: 'mt-' } });
            await act(async () => {});
            expect(cameraWrites()).toEqual([]);
            sceneElements = [{ id: 'mt-1', x: 0, y: 0, width: 100, height: 100 }];
            await act(async () => { await vi.advanceTimersByTimeAsync(150); });
            expect(cameraWrites()).toContainEqual({ scrollX: 544, scrollY: 199, zoom: { value: 1 } });
        } finally {
            vi.useRealTimers();
        }
    });
});

describe('drawingStyle', () => {
    it('leaves Excalidraw’s own start alone by default', () => {
        renderCanvas();
        expect(initialData).toBeUndefined();
    });

    it('clean starts new shapes straight, thin and in a plain font, and touches no element', () => {
        renderCanvas({ drawingStyle: 'clean' });
        expect(initialData).toEqual({
            appState: {
                currentItemRoughness: 0,
                currentItemStrokeWidth: 1,
                currentItemRoundness: 'round',
                currentItemEndArrowhead: 'triangle',
                currentItemFontFamily: 2,
                currentItemFontSize: 16,
                currentItemStrokeColor: '#334155',
            },
        });
    });

    it('is read once: a later render never puts the person’s own choice back', () => {
        const props = { ydoc: {} as never, awareness: null, user: { displayName: 'Al', color: '#00f' } };
        const { rerender } = render(<ExcalidrawCanvas {...props} drawingStyle="clean" />);
        const first = initialData;
        rerender(<ExcalidrawCanvas {...props} drawingStyle="sketch" editable={false} />);
        expect(initialData).toBe(first);
        expect(updateScene.mock.calls.filter(([arg]) => 'currentItemRoughness' in ((arg as { appState?: object }).appState ?? {}))).toEqual([]);
    });
});

describe('helpButton', () => {
    it('leaves Excalidraw’s corner button alone by default', () => {
        renderCanvas();
        expect(screen.getByTestId('excalidraw-canvas').className).not.toContain('help-icon');
        expect(screen.queryByTestId('excalidraw-footer')).toBeNull();
    });

    it('hides it with a rule scoped to this canvas', () => {
        renderCanvas({ helpButton: 'hidden' });
        expect(screen.getByTestId('excalidraw-canvas').className).toContain('[&_.help-icon:not([data-ui-help])]:hidden!');
        expect(screen.queryByRole('button', { name: 'Help' })).toBeNull();
    });

    it('moves it into the footer, where it opens the help dialog', () => {
        renderCanvas({ helpButton: 'start' });
        fireEvent.click(screen.getByRole('button', { name: 'Help' }));
        expect(updateScene).toHaveBeenCalledWith({ appState: { openDialog: { name: 'help' } } });
    });
});

describe('toolbar', () => {
    it('floats the host’s toolbar at the bottom right, and takes no input beside it', () => {
        renderCanvas({ toolbar: <button type="button">Peak</button> });
        expect(screen.getByRole('button', { name: 'Peak' })).toBeInTheDocument();
        expect(screen.getByTestId('diagram-toolbar')).toHaveClass('pointer-events-none', 'bottom-0');
    });
});

describe('place', () => {
    const shapes = [
        { id: 'k-card', type: 'rectangle', x: 0, y: 0, width: 64, height: 84, groupIds: ['k'] },
        { id: 'k-name', type: 'text', x: -40, y: 62, width: 144, height: 18, groupIds: ['k'] },
    ];
    const placed = () => updateScene.mock.calls.map(([arg]) => arg).filter((arg) => arg.elements && arg.captureUpdate === 'immediately');

    beforeEach(() => {
        appState = { width: 1188, height: 498, scrollX: 0, scrollY: 0, zoom: { value: 1 } };
    });

    it('puts the shapes near the middle, together, selected, as an edit that can be undone', () => {
        renderCanvas({ place: { key: 1, elements: shapes } });
        expect(placed()).toHaveLength(1);
        const [{ elements, appState: state }] = placed();
        const [card, name] = elements;
        expect(name.x - card.x).toBe(-40);
        expect(card.x + 32).toBeCloseTo(1188 / 2, 0);
        expect(state).toMatchObject({ selectedElementIds: { 'k-card': true, 'k-name': true }, selectedGroupIds: { k: true } });
    });

    it('places once for each key, and never on a board that is only shown', () => {
        const { rerender } = renderCanvas({ place: { key: 1, elements: shapes } });
        const again = (place: Props['place'], editable = true) =>
            rerender(<ExcalidrawCanvas ydoc={{} as never} awareness={null} user={{ displayName: 'Al', color: '#00f' }} place={place} editable={editable} />);
        again({ key: 1, elements: shapes });
        expect(placed()).toHaveLength(1);
        again({ key: 2, elements: shapes });
        expect(placed()).toHaveLength(2);
        again({ key: 3, elements: shapes }, false);
        expect(placed()).toHaveLength(2);
    });
});

describe('keepInView', () => {
    const wide = { scrollX: 0, scrollY: 0, zoom: { value: 1 }, width: 1188, height: 498 };
    const drawing = [{ id: 'a', type: 'rectangle', x: 100, y: 100, width: 900, height: 200 }];
    /** The canvas as it is, then narrower by a pane, and the wait until that is done. */
    const narrow = (state: Record<string, unknown> = {}) => {
        vi.useFakeTimers();
        sceneElements = drawing;
        appState = { ...wide };
        act(() => onChange?.([], appState));
        updateScene.mockClear();
        appState = { ...wide, width: 800, ...state };
        act(() => onChange?.([], appState));
        act(() => void vi.advanceTimersByTime(400));
        vi.useRealTimers();
        return cameraWrites();
    };

    it('brings a drawing that no longer fits back into view, once', () => {
        renderCanvas({ keepInView: true });
        const [camera, ...more] = narrow();
        expect(more).toHaveLength(0);
        expect((100 + camera.scrollX) * camera.zoom.value).toBeGreaterThanOrEqual(0);
        expect((1000 + camera.scrollX) * camera.zoom.value).toBeLessThanOrEqual(800);
    });

    it('gives the view from before back once there is room, unless the person has moved since', () => {
        renderCanvas({ keepInView: true });
        const [took] = narrow();
        vi.useFakeTimers();
        const at = (state: Record<string, unknown>) => {
            appState = state;
            act(() => onChange?.([], appState));
        };
        const grown = (camera: typeof took) => {
            at({ ...camera, width: 800, height: 498 });
            updateScene.mockClear();
            at({ ...camera, width: 1188, height: 498 });
            act(() => void vi.advanceTimersByTime(400));
            return cameraWrites();
        };
        expect(grown(took)).toEqual([{ scrollX: 0, scrollY: 0, zoom: { value: 1 } }]);
        expect(grown({ ...took, scrollX: took.scrollX + 5 })).toEqual([]);
        vi.useRealTimers();
    });

    it('leaves the view alone while the person has a hand on the board, and where it was not asked for', () => {
        renderCanvas({ keepInView: true });
        expect(narrow({ cursorButton: 'down' })).toEqual([]);
    });

    it('does nothing where the host did not ask', () => {
        renderCanvas();
        expect(narrow()).toEqual([]);
    });
});

it('topRight: false leaves the corner to the canvas', () => {
    renderCanvas({ topRight: false });
    expect(screen.getByTestId('excalidraw-canvas').className).toContain('[&_.UserList]:hidden!');
});

it('offers no strokes and fills for a part, whose shape nobody sees', () => {
    renderCanvas();
    const pick = (el: Record<string, unknown>) => act(() => onChange?.([{ id: 'a', type: 'rectangle', ...el }], { ...appState, selectedElementIds: { a: true } }));
    pick({ strokeColor: 'transparent' });
    expect(screen.getByTestId('excalidraw-canvas')).toHaveAttribute('data-part-selected');
    pick({ strokeColor: '#1e1e1e' });
    expect(screen.getByTestId('excalidraw-canvas')).not.toHaveAttribute('data-part-selected');
});
