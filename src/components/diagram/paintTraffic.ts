// ui-components/src/components/diagram/paintTraffic.ts
//
// Draws one frame of the traffic layer on a 2D canvas: the arrows' dots (or,
// with reduced motion, their dashed lines), then each part's state, load bar
// and line of text. Sizes are in CSS pixels, so marks and text keep a readable
// floor however far out the board is zoomed.

import type { DiagramCamera, DiagramCanvasSize } from './camera';
import type { ResolvedTheme } from './useResolvedTheme';
import type { DiagramTrafficFlow, DiagramTrafficNode, DiagramTrafficState } from './types';
import { dotSize, placeAlong, share, sliceLine, toScreen } from './traffic';
import type { MeasuredLine, PartEdge, PartForm, SceneBox, TrafficDot } from './traffic';

/** The colours and font a frame is drawn in, read from the design tokens. */
export interface TrafficPalette {
    kind: Record<DiagramTrafficFlow['kind'], string>;
    failing: string;
    state: Record<DiagramTrafficState, string>;
    ink: Record<DiagramTrafficState, string>;
    surface: string;
    track: string;
    font: string;
}

/**
 * Reads the tokens as `host` sees them, so a themed subtree gets its own. The
 * surface is the board's, not the app's: Excalidraw's white canvas, which its
 * dark theme filters to a near black that no token holds.
 */
export function readPalette(host: Element, theme: ResolvedTheme): TrafficPalette {
    const style = getComputedStyle(host);
    // `currentColor` is a colour a canvas understands: it is the canvas's own.
    const token = (name: string) => style.getPropertyValue(name).trim() || 'currentColor';
    const danger = token('--color-danger');
    const dangerInk = token('--color-danger-fg');
    return {
        kind: { read: token('--color-info'), write: token('--color-accent') },
        failing: danger,
        state: { ok: token('--color-success'), busy: token('--color-warning'), over: danger, down: danger },
        ink: { ok: token('--color-text-primary'), busy: token('--color-warning-fg'), over: dangerInk, down: dangerInk },
        surface: theme === 'dark' ? 'rgb(18 18 18)' : 'white',
        track: token('--color-border-emphasis'),
        font: style.fontFamily || 'sans-serif',
    };
}

/** An arrow ready to draw: its line measured, its side of the arrow settled. */
export interface PaintedFlow {
    flow: DiagramTrafficFlow;
    line: MeasuredLine;
    side: number;
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** Worst last, so its marks and text are the ones on top where parts crowd. */
const SEVERITY: Record<DiagramTrafficState, number> = { ok: 0, busy: 1, over: 2, down: 3 };

/** Reads are round and writes are square, for people who cannot tell the two colours apart. */
export function paintDots(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    palette: TrafficPalette,
    { flow, line, side }: PaintedFlow,
    dots: readonly TrafficDot[],
): void {
    const radius = clamp(4.5 * camera.zoom, 2.75, 7);
    const lane = side * (radius + 1.5);
    const paint = (failing: boolean) => {
        ctx.beginPath();
        for (const dot of dots) {
            if (!!dot.fails !== failing) continue;
            const place = placeAlong(line, dot.at);
            const [sx, sy] = toScreen(camera, place.x, place.y);
            const x = sx + place.nx * lane;
            const y = sy + place.ny * lane;
            const r = radius * dotSize(dot);
            if (flow.kind === 'write') {
                ctx.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
            } else {
                ctx.moveTo(x + r, y);
                ctx.arc(x, y, r, 0, Math.PI * 2);
            }
        }
        // The surface-coloured rim keeps a dot clear of the arrow under it.
        ctx.strokeStyle = palette.surface;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = failing ? palette.failing : palette.kind[flow.kind];
        ctx.fill();
    };
    paint(false);
    paint(true);
}

/** The still version of an arrow's traffic: a dashed line, its failing end in the error colour. */
export function paintStillFlow(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    palette: TrafficPalette,
    { flow, line, side }: PaintedFlow,
): void {
    const rate = share(flow.rate);
    if (rate === 0 || line.length === 0) return;
    const width = 2 + 2 * rate;
    const lane = side * (width / 2 + 1.5);
    const failing = share(flow.failing);
    const turn = failing === 0 ? 1 : 1 - clamp(failing, 0.15, 0.94);
    const stroke = (from: number, to: number, color: string) => {
        ctx.beginPath();
        sliceLine(line, from, to).forEach((point, i, points) => {
            // Each stretch keeps to its own side of the arrow, corners included.
            if (i === 0) return;
            const before = points[i - 1];
            const length = Math.hypot(point[0] - before[0], point[1] - before[1]) || 1;
            const nx = ((point[1] - before[1]) / length) * lane;
            const ny = ((before[0] - point[0]) / length) * lane;
            const [ax, ay] = toScreen(camera, before[0], before[1]);
            const [bx, by] = toScreen(camera, point[0], point[1]);
            if (i === 1) ctx.moveTo(ax + nx, ay + ny);
            else ctx.lineTo(ax + nx, ay + ny);
            ctx.lineTo(bx + nx, by + ny);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
    };
    ctx.setLineDash(flow.kind === 'read' ? [9, 5] : [3, 4]);
    stroke(0, turn, palette.kind[flow.kind]);
    if (turn < 1) stroke(turn, 1, palette.failing);
    ctx.setLineDash([]);
}

/**
 * Leaves out what an arrow's traffic would draw where words are, an arrow's or a
 * part's: until the context is restored, it passes under them.
 */
export function keepOffLabels(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    canvas: DiagramCanvasSize,
    labels: readonly SceneBox[],
): void {
    // One at a time: two that overlap are both left out.
    for (const label of labels) {
        const [x, y] = toScreen(camera, label.x, label.y);
        ctx.beginPath();
        ctx.rect(0, 0, canvas.width, canvas.height);
        ctx.roundRect(x - 3, y - 1, label.width * camera.zoom + 6, label.height * camera.zoom + 2, 4);
        ctx.clip('evenodd');
    }
}

/** A part ready to draw: what its state is drawn on, and how strongly that shows now (0 to 1). */
export interface PaintedNode {
    node: DiagramTrafficNode;
    form: PartForm;
    glow: number;
}

interface NodeFrame extends PaintedNode {
    x: number;
    y: number;
    width: number;
    height: number;
}

/** The marks on each part, then every part's text over all of them. */
export function paintNodes(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    canvas: DiagramCanvasSize,
    palette: TrafficPalette,
    nodes: readonly PaintedNode[],
): void {
    const frames = nodes
        .map(({ node, form, glow }): NodeFrame => {
            const [x, y] = toScreen(camera, node.box.x, node.box.y);
            const gap = form.edge?.gap ? clamp(form.edge.gap * camera.zoom, 3, 9) : 0;
            return {
                node,
                form,
                glow,
                x: x - gap,
                y: y - gap,
                width: node.box.width * camera.zoom + gap * 2,
                height: node.box.height * camera.zoom + gap * 2,
            };
        })
        // The margin is room for the bar and the text, which stick out.
        .filter((f) => f.x + f.width > -80 && f.y + f.height > -60 && f.x < canvas.width + 80 && f.y < canvas.height)
        .sort((a, b) => SEVERITY[a.node.state] - SEVERITY[b.node.state]);
    for (const frame of frames) {
        ctx.save();
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        if (frame.form.edge) paintOnEdge(ctx, camera, palette, frame, frame.form.edge);
        else paintOnForm(ctx, camera, palette, frame);
        ctx.restore();
        paintBar(ctx, camera, palette, frame);
    }
    for (const frame of frames) paintText(ctx, camera, palette, frame);
}

/** How far aside a shape is drawn when only its shadow is wanted, in CSS pixels: out of sight on any canvas. */
const ASIDE = 20_000;

/** The soft light of a line, with nothing of the line itself: `spread` and `blur` in CSS pixels, `trace` its path. */
function light(ctx: CanvasRenderingContext2D, color: string, { spread, blur, alpha }: { spread: number; blur: number; alpha: number }, trace: () => void): void {
    // A shadow's offset and blur are in the canvas's own pixels, whatever its transform.
    const scale = ctx.canvas.width / Math.max(1, ctx.canvas.clientWidth);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = blur * scale;
    ctx.shadowOffsetX = ASIDE * scale;
    ctx.translate(-ASIDE, 0);
    ctx.lineWidth = spread;
    trace();
    ctx.stroke();
    ctx.restore();
}

/** The path of a part's edge. Its corners are the curve Excalidraw rounds a rectangle with, so the two lie on each other. */
function traceEdge(ctx: CanvasRenderingContext2D, edge: PartEdge, { x, y, width, height }: NodeFrame, zoom: number): void {
    ctx.beginPath();
    if (edge.shape === 'ellipse') {
        ctx.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
        return;
    }
    if (edge.shape === 'diamond') {
        ctx.moveTo(x + width / 2, y);
        ctx.lineTo(x + width, y + height / 2);
        ctx.lineTo(x + width / 2, y + height);
        ctx.lineTo(x, y + height / 2);
        ctx.closePath();
        return;
    }
    const r = Math.min(edge.radius * zoom, width / 2, height / 2);
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

const barHeight = (zoom: number) => clamp(6 * zoom, 4, 7);

/** A part that serves nothing: hatched over, light enough that a name inside it can still be read. The path to fill is the caller's. */
function hatch(ctx: CanvasRenderingContext2D, palette: TrafficPalette, color: string, { x, y, width, height }: NodeFrame, dim: number): void {
    ctx.save();
    ctx.clip();
    ctx.globalAlpha = dim;
    ctx.fillStyle = palette.surface;
    ctx.fillRect(x, y, width, height);
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // Hung from the part's own corner, so the hatching moves with it.
    for (let d = 0; d < width + height; d += 7) {
        ctx.moveTo(x + d, y);
        ctx.lineTo(x + d - height, y + height);
    }
    ctx.stroke();
    ctx.restore();
}

/** A shape somebody drew: it keeps its own line, and the state is a light along it. */
function paintOnEdge(ctx: CanvasRenderingContext2D, camera: DiagramCamera, palette: TrafficPalette, frame: NodeFrame, edge: PartEdge): void {
    const { node, glow } = frame;
    const color = palette.state[node.state];
    if (node.state === 'down') {
        traceEdge(ctx, edge, frame, camera.zoom);
        hatch(ctx, palette, color, frame, 0.3);
    }
    if (glow <= 0) return;
    light(ctx, color, { spread: 8 * camera.zoom, blur: 16 * camera.zoom, alpha: glow }, () => traceEdge(ctx, edge, frame, camera.zoom));
    ctx.strokeStyle = color;
    traceEdge(ctx, edge, frame, camera.zoom);
    ctx.globalAlpha = Math.min(1, glow * 1.2);
    ctx.lineWidth = 2;
    ctx.stroke();
}

/** A part that is an icon and a name: the icon's own lines take the state's colour, with a light round them and the words. */
function paintOnForm(ctx: CanvasRenderingContext2D, camera: DiagramCamera, palette: TrafficPalette, frame: NodeFrame): void {
    const { node, form, glow } = frame;
    const { zoom } = camera;
    const color = palette.state[node.state];
    const trace = (points: PartForm['lines'][number]['points']) =>
        points.forEach(([px, py], i) => {
            const [x, y] = toScreen(camera, px, py);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
    const icon = () => {
        ctx.beginPath();
        for (const line of form.lines) {
            trace(line.points);
            if (line.closed) ctx.closePath();
        }
    };
    ctx.strokeStyle = color;
    if (glow > 0) {
        light(ctx, color, { spread: 12 * zoom, blur: 18 * zoom, alpha: glow }, icon);
        for (const words of form.words) {
            const [x, y] = toScreen(camera, words.x, words.y + words.height / 2);
            light(ctx, color, { spread: words.height * 0.7 * zoom, blur: 12 * zoom, alpha: glow * 0.45 }, () => {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + words.width * zoom, y);
            });
        }
    }
    if (node.state === 'down') {
        ctx.beginPath();
        for (const line of form.lines) if (line.closed) trace(line.points);
        hatch(ctx, palette, color, frame, 0.55);
    }
    const inked = node.state === 'down' ? 1 : Math.min(1, glow * 1.3);
    if (inked <= 0) return;
    ctx.globalAlpha = inked;
    for (const line of form.lines) {
        ctx.beginPath();
        trace(line.points);
        if (line.closed) ctx.closePath();
        ctx.lineWidth = line.width * zoom;
        ctx.stroke();
    }
}

/** An icon's bar is about as wide as its number, whatever its name is. */
const FORM_BAR = 88;

function paintBar(ctx: CanvasRenderingContext2D, camera: DiagramCamera, palette: TrafficPalette, { node, form, ...frame }: NodeFrame): void {
    if (node.load === null) return;
    const width = form.edge ? frame.width : Math.min(frame.width, FORM_BAR * camera.zoom);
    const x = frame.x + (frame.width - width) / 2;
    const bar = barHeight(camera.zoom);
    const top = frame.y + frame.height + 5;
    const pill = (left: number, length: number, inset: number, fill: string) => {
        ctx.beginPath();
        ctx.roundRect(left - inset, top - inset, length + inset * 2, bar + inset * 2, bar / 2 + inset);
        ctx.fillStyle = fill;
        ctx.fill();
    };
    pill(x, width, 1.5, palette.surface);
    pill(x, width, 0, palette.track);
    const filled = share(node.load) * width;
    if (filled > 0) pill(x, Math.max(bar, filled), 0, palette.state[node.state]);
}

function paintText(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    palette: TrafficPalette,
    { node, x, y, width, height }: NodeFrame,
): void {
    if (!node.text) return;
    const size = clamp(14 * camera.zoom, 12, 18);
    const urgent = node.state === 'over' || node.state === 'down';
    ctx.font = `${urgent ? 600 : 500} ${size}px ${palette.font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // In steps, so a number that changes several times a second does not make
    // the backing twitch.
    const backing = Math.ceil(ctx.measureText(node.text).width / 8) * 8 + 10;
    const tall = size + 6;
    const middle = x + width / 2;
    const top = y + height + (node.load === null ? 5 : 5 + barHeight(camera.zoom) + 4);
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = palette.surface;
    ctx.beginPath();
    // Up to the bar, so an arrow that leaves from under the part shows in neither.
    const above = node.load === null ? 0 : 4;
    ctx.roundRect(middle - backing / 2, top - above, backing, tall + above, 4);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = palette.ink[node.state];
    ctx.fillText(node.text, middle, top + tall / 2 + 0.5);
}
