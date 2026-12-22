// ui-components/src/components/diagram/ExcalidrawCanvas.tsx
//
// The chunk boundary. This is the ONLY module in the library that statically
// imports `@excalidraw/excalidraw`, so `React.lazy(() => import(...))` in
// CollaborativeExcalidraw splits ~1.9MB of editor out of every page that has
// no diagram on it. Do not import this file directly from a barrel.
//
// Everything collaborative is delegated to `useCollaborativeDiagram` from
// realtime-modules. This file is the glue between that hook and Excalidraw's
// imperative API, and nothing more.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
    Excalidraw,
    Footer,
    reconcileElements,
    CaptureUpdateAction,
} from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';
import { useCollaborativeDiagram } from '@connorhoehn/realtime-modules/adapters/excalidraw';
import type { DiagramElement } from '@connorhoehn/realtime-modules/adapters/excalidraw';
import { cn } from '../../lib/cn';
import { useResolvedTheme } from './useResolvedTheme';
import { DiagramPresenceBar } from './DiagramPresenceBar';
import { DiagramTrafficLayer } from './DiagramTrafficLayer';
import type { DiagramFitOptions, DiagramFitRequest, ExcalidrawCanvasProps } from './types';
import { cameraToContain, isWithin, sceneBounds, visibleSceneArea } from './camera';
import type { DiagramCamera, DiagramCanvasSize, DiagramSceneRect } from './camera';
import { partNameAt } from './partName';
import type { NamedElement } from './partName';
import { frameAt, freePlace, takenPlaces } from './place';
import type { PlacedElement } from './place';
import type { EdgeElement } from './traffic';

const NO_ELEMENTS: readonly AnyElement[] = [];

/**
 * `drawingStyle="clean"`: the style panel's first choices. Excalidraw names them
 * by number: roughness 0 is no wobble, width 1 the thin line, font 2 the plain
 * sans one the browser has, so nothing is downloaded for it.
 */
const CLEAN_START = {
    appState: {
        currentItemRoughness: 0,
        currentItemStrokeWidth: 1,
        currentItemRoundness: 'round',
        currentItemEndArrowhead: 'triangle',
        currentItemFontFamily: 2,
        currentItemFontSize: 16,
        currentItemStrokeColor: '#334155',
    },
} as const;

/** What the editor's own bars take of the canvas's top and bottom, in CSS pixels. */
const BARS = { top: 72, bottom: 68 };
/** The scene the person sees between the editor's bars. */
function clearArea({ scrollX, scrollY, zoom }: DiagramCamera, { width, height }: DiagramCanvasSize): DiagramSceneRect {
    return visibleSceneArea({ scrollX, scrollY: scrollY - BARS.top / zoom, zoom }, { width, height: Math.max(0, height - BARS.top - BARS.bottom) });
}
/** The camera that has all of `rect` in that space, no closer than `zoom`. */
function cameraToClear(rect: DiagramSceneRect, { width, height }: DiagramCanvasSize, zoom: number): DiagramCamera {
    const camera = cameraToContain(rect, { width, height: Math.max(1, height - BARS.top - BARS.bottom) }, { zoom, margin: 0.04 });
    return { ...camera, scrollY: camera.scrollY + BARS.top / camera.zoom };
}
/** How long the canvas's size stands still before a change of it counts as done. */
const RESIZED_MS = 150;

/** The invisible shape a part starts with (a host's icon with a name), which a colour picked for the part would draw. */
const isUnseen = (el: { type?: string; strokeColor?: string }) => el.type === 'rectangle' && el.strokeColor === 'transparent';

/** The parts of Excalidraw's state that say the person's hand is on the board. */
interface HandState {
    cursorButton?: 'up' | 'down';
    editingTextElement?: unknown;
    newElement?: unknown;
    multiElement?: unknown;
}
const inHand = (state: HandState) =>
    state.cursorButton === 'down' || !!state.editingTextElement || !!state.newElement || !!state.multiElement;

/** A published camera, with the canvas size it was taken on (absent from older peers). */
type PublishedViewport = DiagramCamera & Partial<DiagramCanvasSize>;

/** The elements `fitOnOpen` frames: all of them, or the named region. */
function fitTargets<T extends { id?: string; isDeleted?: boolean }>(elements: readonly T[], fit: true | DiagramFitOptions): T[] {
    const live = elements.filter((el) => !el.isDeleted);
    if (fit === true) return live;
    if (fit.elementIds?.length) {
        const ids = new Set(fit.elementIds);
        return live.filter((el) => el.id !== undefined && ids.has(el.id));
    }
    if (fit.elementIdPrefix) {
        const prefix = fit.elementIdPrefix;
        return live.filter((el) => el.id?.startsWith(prefix));
    }
    return live;
}

/**
 * Excalidraw's public types are deliberately branded (`OrderedExcalidrawElement`,
 * `RemoteExcalidrawElement`, `SocketId`) to stop callers hand-rolling scenes.
 * The binding speaks plain JSON on purpose — that is what keeps
 * realtime-modules free of an Excalidraw dependency — so the two type systems
 * meet here, in one file, behind these aliases.
 */
type AnyElement = Parameters<typeof reconcileElements>[0][number];
type ExcalidrawAPI = {
    updateScene: (data: Record<string, unknown>) => void;
    getSceneElementsIncludingDeleted: () => readonly AnyElement[];
    getAppState: () => Record<string, unknown>;
    scrollToContent: (target?: unknown, opts?: Record<string, unknown>) => void;
    refresh?: () => void;
};

export default function ExcalidrawCanvas({
    ydoc,
    awareness,
    blockId,
    user,
    editable = true,
    className,
    assetPath,
    onSceneChange,
    followUserId = null,
    followFit = 'mirror',
    onViewportInput,
    fitOnOpen = false,
    fit = null,
    helpButton = 'corner',
    drawingStyle = 'sketch',
    onExcalidrawAPI,
    presenceActions,
    traffic = null,
    toolbar,
    place = null,
    keepInView = false,
    topRight = true,
}: ExcalidrawCanvasProps) {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const theme = useResolvedTheme(hostRef);

    const apiRef = useRef<ExcalidrawAPI | null>(null);
    /** Last camera we published, so a drag does not publish every frame. */
    const lastViewportRef = useRef<PublishedViewport | null>(null);
    /** Latest props read from stable callbacks. */
    const onViewportInputRef = useRef(onViewportInput);
    onViewportInputRef.current = onViewportInput;
    const onSceneChangeRef = useRef(onSceneChange);
    onSceneChangeRef.current = onSceneChange;
    const onExcalidrawAPIRef = useRef(onExcalidrawAPI);
    onExcalidrawAPIRef.current = onExcalidrawAPI;
    const fitOnOpenRef = useRef(fitOnOpen);
    fitOnOpenRef.current = fitOnOpen;
    /** Set once the opening fit has run, or the person moved the view first. */
    const fitDoneRef = useRef(false);
    /** Whether a canvas that got smaller may bring the drawing back into view: asked for, and following nobody. */
    const mayRefitRef = useRef(false);
    mayRefitRef.current = keepInView && !followUserId;
    /** The view before the canvas began to change its size, until that is done with. */
    const resizedFromRef = useRef<PublishedViewport | null>(null);
    const resizedTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    useEffect(() => () => clearTimeout(resizedTimerRef.current), []);
    /** The part whose name is being written, and whether that has begun. */
    const renamingRef = useRef<{ editId: string; groupId: string; begun: boolean } | null>(null);
    /** True only while a followed peer's viewport is being written in. */
    const applyingFollowRef = useRef(false);
    const [apiReady, setApiReady] = useState(false);
    /** From the first render only: Excalidraw reads it once, and a later choice is the person's. */
    const [startWith] = useState(() => (drawingStyle === 'clean' ? CLEAN_START : undefined));

    // Excalidraw resolves its hand-drawn fonts against this global. Left
    // unset it falls back to a public CDN, which is both a network dependency
    // and offline-fragile; hosts that have copied the font files into their
    // own static dir pass `assetPath` and stay entirely local.
    useEffect(() => {
        if (!assetPath || typeof window === 'undefined') return;
        (window as unknown as Record<string, unknown>).EXCALIDRAW_ASSET_PATH = assetPath;
    }, [assetPath]);

    // ---- Remote → canvas ---------------------------------------------------
    // `reconcileElements` is Excalidraw's OWN merge function — the same one its
    // hosted collaboration uses. Reusing it means our remote-apply step has
    // exactly Excalidraw's semantics for version/versionNonce tie-breaks, and
    // in particular it preserves whatever the local user is dragging right now
    // instead of yanking the shape out from under their cursor.
    const applyRemote = useCallback((elements: DiagramElement[]) => {
        const api = apiRef.current;
        if (!api) return;
        const reconciled = reconcileElements(
            api.getSceneElementsIncludingDeleted(),
            elements as unknown as Parameters<typeof reconcileElements>[1],
            api.getAppState() as unknown as Parameters<typeof reconcileElements>[2],
        );
        api.updateScene({
            elements: reconciled,
            // Remote edits are not the local user's undo history.
            captureUpdate: CaptureUpdateAction.NEVER,
        });
    }, []);

    const { ready, collaborators, participants, commitLocal, publishPresence, readAll } =
        useCollaborativeDiagram({
            // `as never`: in this monorepo both ui-components and
            // realtime-modules resolve their own copy of `yjs`, so TS sees two
            // structurally-identical-but-nominally-distinct `Y.Doc` types. The
            // consuming app has exactly one copy and the cast is a no-op there.
            ydoc: ydoc as never,
            awareness,
            blockId,
            user,
            onRemoteElements: applyRemote,
        });

    /**
     * Writes a camera this canvas chose (a follow, the opening fit). The
     * flag makes the onChange echo of the write neither re-published as this
     * person's own view nor reported as their input.
     */
    const applyCamera = useCallback((camera: DiagramCamera) => {
        const api = apiRef.current;
        if (!api) return;
        applyingFollowRef.current = true;
        api.updateScene({
            appState: { scrollX: camera.scrollX, scrollY: camera.scrollY, zoom: { value: camera.zoom } },
            // Being carried somewhere is not something the person should be
            // able to undo — their history is their own edits.
            captureUpdate: CaptureUpdateAction.NEVER,
        });
        // Cleared after onChange has drained, so the echo of our own write is
        // the thing being suppressed and not the user's next real gesture.
        setTimeout(() => {
            applyingFollowRef.current = false;
        }, 0);
    }, []);

    /** This canvas's own size, from Excalidraw's state (0 before layout). */
    const ownCanvas = useCallback((): DiagramCanvasSize | null => {
        const state = apiRef.current?.getAppState() as { width?: number; height?: number } | undefined;
        const width = state?.width ?? 0;
        const height = state?.height ?? 0;
        return width > 0 && height > 0 ? { width, height } : null;
    }, []);

    // ---- Opening fit -------------------------------------------------------
    // Our own camera maths rather than Excalidraw's "zoom to fit": its fit
    // measures the toolbar in window coordinates, which squeezes the result on
    // a canvas that sits lower on the page. Runs once, after hydration sees
    // elements, and never after the person has moved the view.
    /** Point the camera at the fit's targets; false when there are none yet. */
    const frame = useCallback((api: ExcalidrawAPI, canvas: DiagramCanvasSize, fit: true | DiagramFitOptions): boolean => {
        const rect = sceneBounds(
            fitTargets(api.getSceneElementsIncludingDeleted() as unknown as Array<{
                id?: string; x: number; y: number; width: number; height: number; isDeleted?: boolean;
            }>, fit),
        );
        if (!rect) return false;
        const opts = fit === true ? {} : fit;
        applyCamera(
            cameraToContain(rect, canvas, {
                zoom: opts.maxZoom ?? 1,
                minZoom: opts.minZoom,
                margin: opts.margin,
                overflow: 'start',
            }),
        );
        return true;
    }, [applyCamera]);
    const fitOpening = useCallback(() => {
        const fit = fitOnOpenRef.current;
        if (!fit || fitDoneRef.current) return;
        const api = apiRef.current;
        const canvas = ownCanvas();
        if (!api) return;
        if (!canvas) {
            // Excalidraw reports its size after its first layout; try again
            // for a moment rather than fitting into a 0x0 canvas.
            if (fitRetriesRef.current++ < 20) setTimeout(() => fitOpeningRef.current(), 100);
            return;
        }
        if (frame(api, canvas, fit)) fitDoneRef.current = true;
    }, [ownCanvas, frame]);
    const fitRetriesRef = useRef(0);
    const fitOpeningRef = useRef(fitOpening);
    fitOpeningRef.current = fitOpening;

    // ---- On-demand fit (`fit`) ---------------------------------------------
    // Each new key fits once, retrying for a moment until the canvas has a
    // size and the scene has the targets. It also counts as the opening fit.
    const fitKey = fit?.key;
    const fitRequestRef = useRef<DiagramFitRequest | null>(fit);
    fitRequestRef.current = fit;
    useEffect(() => {
        if (fitKey === undefined || !apiReady) return;
        let tries = 0;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const attempt = () => {
            const request = fitRequestRef.current;
            const api = apiRef.current;
            if (!request || request.key !== fitKey || !api) return;
            const canvas = ownCanvas();
            const { key: _key, ...options } = request;
            if (canvas && frame(api, canvas, options)) {
                fitDoneRef.current = true;
                return;
            }
            if (tries++ < 20) timer = setTimeout(attempt, 100);
        };
        attempt();
        return () => { if (timer !== undefined) clearTimeout(timer); };
    }, [fitKey, apiReady, ownCanvas, frame]);

    /** The camera as it is now. */
    const readCamera = useCallback((): DiagramCamera | null => {
        const state = apiRef.current?.getAppState() as
            | { scrollX?: number; scrollY?: number; zoom?: { value: number } }
            | undefined;
        if (!state?.zoom) return null;
        return { scrollX: state.scrollX ?? 0, scrollY: state.scrollY ?? 0, zoom: state.zoom.value };
    }, []);

    // ---- A smaller canvas (`keepInView`) -----------------------------------
    /** Shows what the followed person sees, in this canvas's size; nothing while nobody is followed. */
    const followRef = useRef<() => void>(() => undefined);
    /** The view this canvas took for its size, and the one the person had before. */
    const refitRef = useRef<{ had: DiagramCamera; took: DiagramCamera } | null>(null);
    /** The canvas has its new size: a drawing that was all in view stays in it, and the person's own view is back once it fits. */
    const settleResize = useCallback(() => {
        const from = resizedFromRef.current;
        resizedFromRef.current = null;
        const api = apiRef.current;
        // Excalidraw notes that it is narrow only after it has drawn itself for a
        // new window size, and keeps the wide look until something else changes.
        apiRef.current?.refresh?.();
        followRef.current();
        const canvas = ownCanvas();
        const camera = readCamera();
        if (!mayRefitRef.current || !api || !canvas || !camera || !from?.width || !from.height) return;
        if (inHand(api.getAppState() as HandState)) return;
        const drawing = sceneBounds(api.getSceneElementsIncludingDeleted() as unknown as PlacedElement[]);
        if (!drawing) return;
        // Theirs is what this canvas took it from, for as long as they have not moved it themselves.
        const { had, took } = refitRef.current ?? {};
        const moved = !took || took.scrollX !== camera.scrollX || took.scrollY !== camera.scrollY || took.zoom !== camera.zoom;
        const theirs = moved ? camera : had!;
        refitRef.current = null;
        if (isWithin(drawing, visibleSceneArea(theirs, canvas))) {
            if (!moved) applyCamera(theirs);
        } else if (!moved || isWithin(drawing, visibleSceneArea(from, { width: from.width, height: from.height }))) {
            const next = cameraToClear(drawing, canvas, theirs.zoom);
            refitRef.current = { had: theirs, took: next };
            applyCamera(next);
        }
    }, [ownCanvas, readCamera, applyCamera]);

    // ---- Shapes a host puts on the board (`place`) --------------------------
    const placeKey = place?.key;
    const placeRef = useRef(place);
    placeRef.current = place;
    const placedRef = useRef<string | number | undefined>(undefined);
    useEffect(() => {
        const request = placeRef.current;
        const api = apiRef.current;
        const canvas = ownCanvas();
        const camera = readCamera();
        if (!request || !api || !canvas || !camera || !editable || placedRef.current === placeKey) return;
        const shapes = request.elements as unknown as Array<PlacedElement & { id: string; groupIds?: readonly string[] }>;
        const box = sceneBounds(shapes);
        if (!box) return;
        placedRef.current = placeKey;
        const scene = api.getSceneElementsIncludingDeleted();
        const drawn = scene as unknown as PlacedElement[];
        const view = clearArea(camera, canvas);
        const spot = freePlace(box, view, takenPlaces(drawn), request.clear ?? 24);
        const frameId = frameAt(drawn, spot);
        const placed = shapes.map((el) => ({ ...el, x: el.x + spot.x - box.x, y: el.y + spot.y - box.y, frameId, updated: Date.now() }));
        api.updateScene({
            elements: [...scene, ...placed],
            appState: {
                selectedElementIds: Object.fromEntries(placed.map((el) => [el.id, true])),
                selectedGroupIds: Object.fromEntries(placed.flatMap((el) => (el.groupIds?.length ? [[el.groupIds[el.groupIds.length - 1], true]] : []))),
                editingGroupId: null,
            },
            // The person's own edit, so undo takes it off again.
            captureUpdate: CaptureUpdateAction.IMMEDIATELY,
        });
        if (!isWithin(spot, view)) {
            const [right, bottom] = [Math.max(view.x + view.width, spot.x + spot.width), Math.max(view.y + view.height, spot.y + spot.height)];
            const [x, y] = [Math.min(view.x, spot.x), Math.min(view.y, spot.y)];
            applyCamera(cameraToClear({ x, y, width: right - x, height: bottom - y }, canvas, camera.zoom));
        }
        // The keys go to the board from here: move it, take it off, undo it.
        hostRef.current?.querySelector<HTMLElement>('.excalidraw-container')?.focus({ preventScroll: true });
    }, [placeKey, apiReady, editable, ownCanvas, readCamera, applyCamera]);

    // ---- A part's name ------------------------------------------------------
    // Excalidraw's double click on a group steps into it; on a part it writes
    // the name (partName.ts). The part's name is made the selection just before
    // Excalidraw hears the double click, and it does the rest itself. In the
    // capture phase and flushed, so its handler reads the state set here.
    useEffect(() => {
        const host = hostRef.current;
        if (!host || !editable) return;
        const onDoubleClick = (event: MouseEvent) => {
            const api = apiRef.current;
            const camera = readCamera();
            if (!api || !camera || event.ctrlKey || event.metaKey || !(event.target instanceof HTMLCanvasElement)) return;
            if ((api.getAppState() as { activeTool?: { type?: string } }).activeTool?.type !== 'selection') return;
            const at = event.target.getBoundingClientRect();
            const part = partNameAt(
                api.getSceneElementsIncludingDeleted() as unknown as NamedElement[],
                (event.clientX - at.left) / camera.zoom - camera.scrollX,
                (event.clientY - at.top) / camera.zoom - camera.scrollY,
            );
            if (!part) return;
            renamingRef.current = { ...part, begun: false };
            flushSync(() =>
                api.updateScene({
                    appState: { selectedElementIds: { [part.editId]: true }, selectedGroupIds: {}, editingGroupId: null },
                    captureUpdate: CaptureUpdateAction.NEVER,
                }),
            );
        };
        host.addEventListener('dblclick', onDoubleClick, true);
        return () => host.removeEventListener('dblclick', onDoubleClick, true);
    }, [editable, readCamera]);
    /** The name is written: the whole part is selected again, so moving it takes its icon along. */
    const renamed = useCallback((editId: string, groupId: string) => {
        const api = apiRef.current;
        if (!api) return;
        const selected = Object.keys((api.getAppState() as { selectedElementIds?: Record<string, boolean> }).selectedElementIds ?? {});
        // Something else was clicked to end it: that is what the person wants.
        if (selected.some((id) => id !== editId)) return;
        const part = (api.getSceneElementsIncludingDeleted() as unknown as NamedElement[]).filter(
            (el) => !el.isDeleted && el.groupIds?.includes(groupId),
        );
        api.updateScene({
            appState: {
                selectedElementIds: Object.fromEntries(part.map((el) => [el.id, true])),
                selectedGroupIds: { [groupId]: true },
                editingGroupId: null,
            },
            captureUpdate: CaptureUpdateAction.NEVER,
        });
    }, []);

    // ---- Hydrate the canvas from the shared scene --------------------------
    //
    // ## Why this retries instead of running once
    //
    // This used to be a single attempt behind a `hydratedRef`, and it lost the
    // whole scene on a cold open. Two things have to line up and neither is
    // ordered with respect to the other:
    //
    //   * the shared scene arrives when the server's snapshot lands, which is
    //     some milliseconds after the provider hands over its (empty) Y.Doc;
    //   * `<Excalidraw>` initialises its OWN empty scene while it mounts, and
    //     the `excalidrawAPI` callback fires in the middle of that — so an
    //     `updateScene` issued on the very first tick can be overwritten by
    //     the initialisation that is still finishing.
    //
    // The single attempt burned its one chance in both directions: an early
    // read returned nothing and set the flag forever, and a read that DID
    // return elements could still be clobbered a frame later. After that only
    // a further remote CHANGE could repair it, and a document whose diagram was
    // already complete never produces one — so it stayed blank through every
    // reload, while the elements sat in the Y.Doc and on the server the whole
    // time.
    //
    // Both halves were then observed, in that order, in a real document:
    //
    //   attempt  api:true shared:5 scene:0   -> applied, scene:5 immediately
    //   attempt  api:true shared:5 scene:0   <- Excalidraw had replaced it
    //   attempt  api:true shared:5 scene:5   -> stuck; done
    //
    // The second line is the whole reason this loop cannot mark itself done
    // when it WRITES. Success is not "we called updateScene", it is "the
    // canvas still holds the scene on the next look" — so `hydratedRef` is set
    // only by the branch that OBSERVES elements already there, never by the
    // branch that puts them there.
    const hydratedRef = useRef(false);
    useEffect(() => {
        if (hydratedRef.current || !apiReady || !ready) return;

        let cancelled = false;
        let timer: ReturnType<typeof setTimeout> | null = null;

        const attempt = (delays: readonly number[]): void => {
            if (cancelled || hydratedRef.current) return;
            const api = apiRef.current;
            const shared = api ? readAll() : [];
            if (api && api.getSceneElementsIncludingDeleted().length > 0) {
                // Elements are on the canvas — either ours from a previous
                // attempt that stuck, or the user's, who started drawing before
                // the snapshot arrived. Either way there is nothing to hydrate
                // and nothing may be overwritten.
                hydratedRef.current = true;
                fitOpening();
                return;
            }
            if (api && shared.length > 0) {
                api.updateScene({
                    elements: shared as unknown as readonly AnyElement[],
                    // Loading the existing scene is not the local user's undo
                    // history — pressing undo must not erase everyone's work.
                    captureUpdate: CaptureUpdateAction.NEVER,
                });
                // Deliberately NOT marked done. The next pass is what decides.
            }
            const [next, ...rest] = delays;
            if (next === undefined) return;
            timer = setTimeout(() => attempt(rest), next);
        };

        // Ends at ~5s. Past that the snapshot is not coming, and the observer
        // is the right path for anything that arrives later.
        attempt([0, 60, 150, 300, 600, 1000, 1500, 1500]);

        return () => {
            cancelled = true;
            if (timer) clearTimeout(timer);
        };
    }, [apiReady, ready, readAll, fitOpening]);

    // ---- Canvas → shared doc ----------------------------------------------
    const handleChange = useCallback(
        (
            elements: readonly AnyElement[],
            appState: {
                selectedElementIds?: Record<string, boolean>;
                scrollX?: number;
                scrollY?: number;
                zoom?: { value: number };
                width?: number;
                height?: number;
                editingTextElement?: unknown;
            },
        ) => {
            const picked = appState.selectedElementIds ?? {};
            hostRef.current?.toggleAttribute(
                'data-part-selected',
                (elements as unknown as EdgeElement[]).some((el) => picked[el.id ?? ''] && !el.isDeleted && isUnseen(el)),
            );
            const renaming = renamingRef.current;
            if (renaming && appState.editingTextElement) renaming.begun = true;
            else if (renaming?.begun) {
                renamingRef.current = null;
                // After Excalidraw's own selection of what was written.
                setTimeout(() => renamed(renaming.editId, renaming.groupId), 50);
            }
            // Published ABOVE the `editable` gate: a viewer's camera is not an
            // edit, and someone walking a read-only board through a review is
            // exactly who others want to follow.
            //
            // Skipped while we are applying someone else's viewport — that
            // write comes back through onChange, and re-publishing it would
            // make two people following each other chase one another around
            // the board forever.
            if (!applyingFollowRef.current) {
                const next: PublishedViewport = {
                    scrollX: appState.scrollX ?? 0,
                    scrollY: appState.scrollY ?? 0,
                    zoom: appState.zoom?.value ?? 1,
                };
                // The canvas size rides with the camera so a follower can
                // fit the whole of this view (`followFit="contain"`).
                if (appState.width && appState.height) {
                    next.width = appState.width;
                    next.height = appState.height;
                }
                const prev = lastViewportRef.current;
                // Sub-pixel scroll deltas arrive on almost every frame of a
                // drag; publishing them all would spend the presence budget on
                // movement nobody can see.
                const cameraMoved =
                    !!prev &&
                    (Math.abs(prev.scrollX - next.scrollX) > 0.5 ||
                        Math.abs(prev.scrollY - next.scrollY) > 0.5 ||
                        prev.zoom !== next.zoom);
                const resized = !!prev && (prev.width !== next.width || prev.height !== next.height);
                if (resized && prev) {
                    resizedFromRef.current ??= prev;
                    clearTimeout(resizedTimerRef.current);
                    resizedTimerRef.current = setTimeout(settleResize, RESIZED_MS);
                }
                if (!prev || cameraMoved || resized) {
                    lastViewportRef.current = next;
                    // The adapter passes the record through whole; its type
                    // names only the camera, and the size is extra.
                    publishPresence({ viewport: next });
                }
                if (cameraMoved) {
                    // A move this canvas did not apply itself: the person's own.
                    fitDoneRef.current = true;
                    onViewportInputRef.current?.();
                }
            }

            if (!editable) return;
            commitLocal(elements as unknown as readonly DiagramElement[]);
            // Selection rides the same presence record as the pointer rather
            // than a channel of its own — it changes on the same gestures, and
            // the awareness budget is shared with the document editor's carets.
            //
            // This is a PATCH: the hook merges it over the last published
            // record, so publishing a selection here no longer erases the
            // pointer that `handlePointerUpdate` published a few milliseconds
            // ago. When both wrote whole records they alternated at pointer
            // rate and each destroyed the other's field.
            publishPresence({ selectedElementIds: appState.selectedElementIds });
            onSceneChangeRef.current?.(elements.length);
        },
        [commitLocal, publishPresence, editable, renamed, settleResize],
    );

    const handlePointerUpdate = useCallback(
        (payload: {
            pointer: { x: number; y: number; tool: 'pointer' | 'laser' };
            button: 'down' | 'up';
        }) => {
            publishPresence({ pointer: payload.pointer, button: payload.button });
        },
        [publishPresence],
    );

    // ---- Peers → Excalidraw's native collaborator cursors ------------------
    // Excalidraw renders remote pointers and name tags itself given this map,
    // so there is no second cursor overlay to build or keep in sync. Note the
    // map goes through `updateScene`, NOT through a prop — `collaborators` is
    // part of SceneData, and passing it as a prop silently does nothing.
    useEffect(() => {
        const api = apiRef.current;
        if (!api) return;
        const collabMap = new Map<string, unknown>();
        for (const c of collaborators) {
            collabMap.set(c.clientId, {
                username: c.displayName,
                pointer: c.pointer,
                button: c.button,
                selectedElementIds: c.selectedElementIds,
                color: { background: c.color, stroke: c.color },
                id: c.userId ?? c.clientId,
            });
        }
        api.updateScene({ collaborators: collabMap });
    }, [collaborators, apiReady]);

    // ---- Follow mode ------------------------------------------------------
    //
    // Matched on `userId` first so following survives the peer reconnecting on
    // a new socket, which mints a new clientId and would otherwise silently
    // drop the follow.
    const followed = useMemo(() => {
        if (!followUserId) return null;
        return (
            participants.find(
                (p) => !p.isSelf && (p.userId === followUserId || p.clientId === followUserId),
            ) ?? null
        );
    }, [followUserId, participants]);

    const followedViewport = followed?.viewport as PublishedViewport | undefined;
    const fx = followedViewport?.scrollX;
    const fy = followedViewport?.scrollY;
    const fz = followedViewport?.zoom;
    const fw = followedViewport?.width;
    const fh = followedViewport?.height;

    const follow = useCallback(() => {
        if (!apiRef.current || fx === undefined || fy === undefined || fz === undefined) return;
        const camera: DiagramCamera = { scrollX: fx, scrollY: fy, zoom: fz };
        const canvas = followFit === 'contain' ? ownCanvas() : null;
        if (canvas && fw && fh) {
            // Centre their whole visible area, zoomed out until it fits here.
            applyCamera(
                cameraToContain(visibleSceneArea(camera, { width: fw, height: fh }), canvas, { zoom: fz, margin: 0 }),
            );
        } else {
            applyCamera(camera);
        }
    }, [fx, fy, fz, fw, fh, followFit, applyCamera, ownCanvas]);
    useEffect(() => {
        followRef.current = follow;
        follow();
    }, [follow, apiReady]);

    // ---- Traffic -----------------------------------------------------------
    const readElements = useCallback(
        // The scene's own array, the same one until the drawing changes.
        () => (apiRef.current?.getSceneElementsIncludingDeleted() ?? NO_ELEMENTS) as readonly EdgeElement[],
        [],
    );

    // Kept as one element so that a prop this canvas handles itself does not
    // render the editor again. `traffic` changes several times a second, and
    // Excalidraw re-renders whole whenever one of its callbacks is a new
    // function or its children are new.
    const editor = useMemo(
        () => (
            <Excalidraw
                theme={theme}
                initialData={startWith}
                viewModeEnabled={!editable}
                isCollaborating
                excalidrawAPI={(api) => {
                    apiRef.current = api as unknown as ExcalidrawAPI;
                    setApiReady(true);
                    onExcalidrawAPIRef.current?.(api);
                }}
                onChange={handleChange as never}
                onPointerUpdate={handlePointerUpdate}
                UIOptions={{ canvasActions: { toggleTheme: false } }}
            >
                {helpButton === 'start' && (
                    <Footer>
                        {/* Excalidraw's own class gives it the island look;
                            data-ui-help keeps it clear of the hiding rule. */}
                        <button
                            type="button"
                            className="help-icon"
                            data-ui-help=""
                            aria-label="Help"
                            title="Help — ?"
                            onClick={() =>
                                apiRef.current?.updateScene({ appState: { openDialog: { name: 'help' } } })
                            }
                        >
                            <span aria-hidden="true" className="text-sm font-semibold">?</span>
                        </button>
                    </Footer>
                )}
            </Excalidraw>
        ),
        [theme, editable, helpButton, startWith, handleChange, handlePointerUpdate],
    );

    return (
        <div
            ref={hostRef}
            data-testid="excalidraw-canvas"
            data-help-button={helpButton}
            className={cn(
                'relative h-full w-full',
                // Excalidraw has no option for its help button; this rule is
                // scoped to this canvas and leaves our own footer button alone.
                helpButton !== 'corner' && '[&_.help-icon:not([data-ui-help])]:hidden!',
                !topRight && '[&_.UserList]:hidden! [&_.default-sidebar-trigger]:hidden!',
                // A part is not drawn from strokes and fills to choose: its colours would go on the shape nobody sees.
                '[&[data-part-selected]_.selected-shape-actions]:hidden!',
                className,
            )}
        >
            {/* Right rail, BELOW Excalidraw's own top island.
                Excalidraw owns the top-left (main menu), the top-centre
                (toolbar) and — when `isCollaborating` — a small avatar row at
                the top-right of that island. Sitting at `top-2` put this strip
                immediately beside that row, so a remote person appeared twice
                in two different colours about fifteen pixels apart. Dropping
                below the island reads as a separate roster, which is what it
                is. `z-[5]` clears the canvas layers without reaching the modal
                stack, and pointer-events-none on the wrapper means the strip
                never eats a drag that starts underneath it. */}
            {topRight && (
                <div className="pointer-events-none absolute right-2 top-20 z-[5] flex justify-end">
                    <DiagramPresenceBar participants={participants} actions={presenceActions} followingUserId={followUserId} />
                </div>
            )}

            {/* Before the editor in the DOM, at the level just above its
                canvases: toolbars, the text box being typed in and dialogs
                stay on top. */}
            {toolbar && (
                <div className="@container pointer-events-none absolute inset-x-0 bottom-0 z-[5]" data-testid="diagram-toolbar">
                    {/* Excalidraw has a bar of its own along the bottom of a canvas narrower than 730 px. */}
                    <div className="flex justify-end ps-4 pe-[var(--diagram-toolbar-end,1rem)] pb-20 @min-[730px]:pb-4">
                        <div className="pointer-events-auto min-w-0 max-w-full rounded-lg bg-surface shadow-[0_0_1px_rgb(0_0_0/0.2),0_0_4px_rgb(0_0_0/0.08),0_6px_14px_rgb(0_0_0/0.06)] dark:ring-1 dark:ring-border-subtle">
                            {toolbar}
                        </div>
                    </div>
                </div>
            )}

            {traffic && <DiagramTrafficLayer traffic={traffic} readCamera={readCamera} readElements={readElements} theme={theme} />}

            {editor}
        </div>
    );
}
