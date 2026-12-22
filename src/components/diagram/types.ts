// ui-components/src/components/diagram/types.ts
//
// Props shared between the public component and the lazily-loaded canvas.
// Kept in their own module so the barrel can re-export the types without
// pulling `@excalidraw/excalidraw` into the eager graph.

import type { ReactNode } from 'react';
import type * as Y from 'yjs';
import type { AwarenessLike } from '@connorhoehn/realtime-modules/adapters/excalidraw';

export interface DiagramUser {
    /** Stable identity (Cognito sub). Used to label your cursor for peers. */
    userId?: string;
    displayName: string;
    color: string;
}

/** One person on the diagram's presence bar, as handed to an action. */
export interface DiagramPresencePerson {
    userId: string;
    clientId: string;
    displayName: string;
    color: string;
}

/**
 * What a reader can do with a person on the presence bar. Absent, the bar
 * is a roster and nothing more; present, the bar opens a menu of the people
 * on it with these actions per person. Each is optional so a host offers
 * only what it can back — a host with no calling offers no Call.
 */
export interface DiagramPresenceActions {
    onMessage?: (person: DiagramPresencePerson) => void;
    onCall?: (person: DiagramPresencePerson) => void;
    onFollow?: (person: DiagramPresencePerson) => void;
}

export interface SharedDiagramProps {
    /**
     * Which diagram this is within its Y.Doc.
     *
     * Omit for a standalone diagram that owns its whole document. Pass a
     * stable block id (a section id, a macro id) when the diagram is one of
     * several on a page — it namespaces both the Y.Doc root type and the
     * awareness pointers, so two diagrams on one page never bleed into each
     * other.
     */
    blockId?: string;
    user: DiagramUser;
    /** False renders Excalidraw in view mode and stops all local writes. */
    editable?: boolean;
    className?: string;
    /**
     * Where Excalidraw loads its fonts from, e.g. `/excalidraw-assets/`.
     *
     * Unset, Excalidraw falls back to a public CDN. Hosts that want to stay
     * offline-clean copy the font files out of the package and point here.
     */
    assetPath?: string;
    /** Fires with the element count after every local scene change. */
    onSceneChange?: (elementCount: number) => void;
    /**
     * Mirror this participant's camera: their scroll and zoom are applied to
     * this canvas as they move. Matched against `userId` first, then
     * `clientId`, so following survives the peer reconnecting on a new socket.
     *
     * Null (the default) leaves the viewport under local control.
     */
    followUserId?: string | null;
    /**
     * How a follower shows the followed person's view.
     *
     * `'mirror'` (the default) copies their scroll and zoom, so a follower on a
     * smaller canvas sees only the top-left of what they see. `'contain'`
     * centres the followed person's whole visible area and zooms out until it
     * fits this canvas (never zooming in past their zoom). Each canvas
     * publishes its size with its camera for this; a peer on an older version
     * that publishes no size is mirrored.
     */
    followFit?: 'mirror' | 'contain';
    /**
     * Fires when the person moves this canvas's camera themselves (a pan,
     * a zoom), as opposed to a follow or an opening fit this canvas applied.
     * A host pauses following on it without listening to the DOM.
     */
    onViewportInput?: () => void;
    /**
     * Open the board zoomed to its content, once the scene first has
     * elements. `true` fits the whole scene; an object picks a region
     * (`elementIds`, or every id starting with `elementIdPrefix`) and zoom
     * bounds. A region too large for `minZoom` opens on its top-left corner,
     * so the start of a long prompt is readable.
     */
    fitOnOpen?: boolean | DiagramFitOptions;
    /**
     * Fit the view now, on demand (since 2.558.0). Each new `key` frames the
     * targets (every element, or `elementIds` / `elementIdPrefix`) with the
     * same camera maths as `fitOnOpen`, whether or not the person has moved
     * the view: a host's "fit" button, or a refit after the scene or the
     * canvas size changed. Replaces dispatching Excalidraw's Shift+1, whose
     * fit measures its toolbar in window coordinates and squeezes the result
     * on a canvas that sits lower on the page. The same key does nothing
     * again; null or absent never fits. Waits (about two seconds) for the
     * canvas to have a size and the scene to have the targets.
     */
    fit?: DiagramFitRequest | null;
    /**
     * Excalidraw's help "?" button. `'corner'` (the default) leaves it in the
     * bottom-right corner; `'start'` moves it into the footer beside the zoom
     * and undo controls (clear of an overlay in that corner); `'hidden'`
     * removes the button (the "?" key still opens the help dialog).
     */
    helpButton?: 'corner' | 'start' | 'hidden';
    /**
     * What a person's new shapes start with. `'sketch'` (the default) is
     * Excalidraw's own: wobbling lines and a handwritten font. `'clean'` is
     * straight thin lines, rounded corners, a small solid arrowhead and a plain
     * sans font.
     *
     * Only a start: read once, when the canvas mounts. It changes no element
     * already on the board, and the style panel still offers everything, so
     * what a person picks there is what they get from then on.
     */
    drawingStyle?: DiagramDrawingStyle;
    /**
     * The host's own small toolbar, floating in the canvas's bottom-right
     * corner in the look of the editor's own. It stays clear of the zoom
     * buttons and, on a narrow canvas, of the editor's bottom bar. Give the
     * help button another place than that corner (`helpButton`).
     * `--diagram-toolbar-end` is how far it stays from the right edge, for a
     * page with something of its own in that corner; 1rem by default.
     */
    toolbar?: ReactNode;
    /**
     * What sits in the top-right corner: who is on the board, and the button for
     * the editor's shape library. `false` for a page that shows who is there
     * itself and has its own shapes to offer; the canvas has the corner.
     * Default true.
     */
    topRight?: boolean;
    /**
     * Put shapes on the board, as if this person had drawn them: near the middle
     * of what they see, clear of what is there, in the frame that spot is in, selected, and
     * undone like any edit. Each new `key` does it once; the elements keep the
     * ids and the places beside each other they come with. Not on a board that is not `editable`.
     */
    place?: DiagramPlaceRequest | null;
    /**
     * When the canvas gets smaller (a pane opens beside it) and a drawing that
     * was all in view no longer is, bring it back into view, once; when it is
     * large again, the view from before comes back, unless the person has moved
     * it since. Never while they draw, drag or type on it, nor while it follows
     * someone.
     */
    keepInView?: boolean;
    /** Receives Excalidraw's imperative API once the editor has mounted. */
    onExcalidrawAPI?: (api: unknown) => void;
    /** Social actions for the people on the presence bar. See DiagramPresenceActions. */
    presenceActions?: DiagramPresenceActions;
    /**
     * Simulated traffic drawn over the board: dots moving along the arrows, and
     * each part's state, load and one line of text. The caller works out the
     * numbers; this only draws them. The state moves: a part that is well pulses
     * once, when it starts and when it recovers; one near its limit pulses
     * slowly, one past it faster, and one that is down flashes and then stays red.
     *
     * It is a picture over the canvas, never part of the drawing: no element is
     * added, no pointer event is taken, and it follows this canvas's camera on
     * every frame. It is hidden from assistive technology, so say the same
     * thing in words nearby. With `prefers-reduced-motion` the dots are dashed
     * lines instead. May change several times a second: dots already on their
     * way carry on. Null or absent draws nothing and costs nothing.
     */
    traffic?: DiagramTraffic | null;
}

/** The look a person's new shapes start with. See `drawingStyle`. */
export type DiagramDrawingStyle = 'sketch' | 'clean';

/** How a part is coping: within its limit, near it, past it, or not serving. */
export type DiagramTrafficState = 'ok' | 'busy' | 'over' | 'down';

/** One part of the drawing under load. */
export interface DiagramTrafficNode {
    id: string;
    /** The part's box in scene units, its label included. */
    box: { x: number; y: number; width: number; height: number };
    /**
     * Demand over limit: 0.4 is 40 percent, 3.1 is over three times the limit.
     * Null for a part with no limit (a client), which gets no load bar.
     */
    load: number | null;
    state: DiagramTrafficState;
    /** One short line drawn under the part: "3,100 of 1,000/s". */
    text: string;
    /**
     * The elements the part is drawn with. Given, the state of a part that is
     * an icon with a name (lines and text, and no shape with a line anyone
     * sees) is shown on the icon's own lines; otherwise on the part's edge.
     */
    elementIds?: readonly string[];
}

/** The traffic of one kind along one arrow. */
export interface DiagramTrafficFlow {
    id: string;
    /** The arrow's line in scene units, from its start to its end. Two points or more. */
    points: ReadonlyArray<readonly [number, number]>;
    kind: 'read' | 'write';
    /** 0 to 1: how busy this line is beside the busiest one. 0 draws nothing. */
    rate: number;
    /** 0 to 1: the share of this traffic that fails at the far end. */
    failing: number;
}

/** What `traffic` on the canvas draws. */
export interface DiagramTraffic {
    nodes: readonly DiagramTrafficNode[];
    flows: readonly DiagramTrafficFlow[];
}

/** Options for `fitOnOpen`. */
export interface DiagramFitOptions {
    /** Fit these elements only. */
    elementIds?: readonly string[];
    /** Fit every element whose id starts with this. */
    elementIdPrefix?: string;
    /** Never zoom out past this (a readable floor). Default 0.1. */
    minZoom?: number;
    /** Never zoom in past this. Default 1. */
    maxZoom?: number;
    /** Share of the canvas kept clear on each side. Default 0.05. */
    margin?: number;
}

/** An on-demand fit: `fit` on the canvas. A new `key` fits again. */
export interface DiagramFitRequest extends DiagramFitOptions {
    key: string | number;
}

/** Shapes to put on the board: `place` on the canvas. A new `key` places again. */
export interface DiagramPlaceRequest {
    key: string | number;
    /** Excalidraw elements, whole, in scene units. Together they are placed as one. */
    elements: ReadonlyArray<Readonly<Record<string, unknown>>>;
    /** Room to leave round them, in scene units. Default 24. */
    clear?: number;
}

/** Props of the lazily-loaded canvas — always fully resolved by this point. */
export interface ExcalidrawCanvasProps extends SharedDiagramProps {
    ydoc: Y.Doc | null;
    awareness?: AwarenessLike | null;
}

/**
 * Hosted mode — the caller already has a Y.Doc.
 *
 * This is the mode a page/canvas host uses: the PAGE owns one Y.Doc and one
 * WebSocket, and each diagram block is a namespaced subtree of it.
 */
export interface CollaborativeExcalidrawHostedProps extends SharedDiagramProps {
    ydoc: Y.Doc;
    /**
     * Awareness from the same provider that owns `ydoc`. Pass
     * `provider.awareness`. Omit only if you genuinely want no live pointers.
     */
    awareness?: AwarenessLike | null;
    gatewayUrl?: undefined;
    diagramId?: undefined;
    authToken?: undefined;
}

/**
 * Bootstrap mode — the component owns the whole collaboration stack.
 *
 * Point it at a gateway and a diagram id and it builds the WebSocket, the
 * Y.Doc and the provider itself. Callers never construct a provider stack by
 * hand; that complexity is this library's job to absorb.
 */
export interface CollaborativeExcalidrawBootstrapProps extends SharedDiagramProps {
    /** Gateway WebSocket URL, e.g. `wss://gateway.example.com/ws`. */
    gatewayUrl: string;
    /**
     * Diagram id. Subscribes to `doc:${diagramId}`.
     *
     * The gateway caps channel names at 50 characters and allows only
     * `[a-zA-Z0-9_:-]`, so the id must be <= 46 chars with no dots or slashes.
     * A raw UUID fits.
     */
    diagramId: string;
    /** Bearer-style token forwarded as Sec-WebSocket-Protocol. May be ''. */
    authToken: string;
    /**
     * Wait for the server's first snapshot before mounting the canvas.
     *
     * Unlike the text editor, a cold open here is not corrupting — a CRDT
     * merges early strokes with the server state rather than fighting it. So
     * this defaults to false, and is offered for hosts that would simply
     * rather show a spinner than a scene that fills in.
     */
    requireSync?: boolean;
    /** Shown while the Y.Doc is still being built. */
    loadingSlot?: React.ReactNode;
    ydoc?: undefined;
    awareness?: undefined;
}

export type CollaborativeExcalidrawProps =
    | CollaborativeExcalidrawHostedProps
    | CollaborativeExcalidrawBootstrapProps;
