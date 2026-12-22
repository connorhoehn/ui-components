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
import type { MeasuredLine, PartEdge, TrafficDot } from './traffic';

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

/** A part ready to draw, with the edge its outline follows. */
export interface PaintedNode {
    node: DiagramTrafficNode;
    edge: PartEdge;
}

interface NodeFrame extends PaintedNode {
    x: number;
    y: number;
    width: number;
    height: number;
}

/** The marks round each part, then every part's text over all of them. */
export function paintNodes(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    canvas: DiagramCanvasSize,
    palette: TrafficPalette,
    nodes: readonly PaintedNode[],
): void {
    const frames = nodes
        .map(({ node, edge }): NodeFrame => {
            const [x, y] = toScreen(camera, node.box.x, node.box.y);
            const gap = edge.gap === 0 ? 0 : clamp(edge.gap * camera.zoom, 3, 9);
            return {
                node,
                edge,
                x: x - gap,
                y: y - gap,
                width: node.box.width * camera.zoom + gap * 2,
                height: node.box.height * camera.zoom + gap * 2,
            };
        })
        // The margin is room for the bar and the text, which stick out.
        .filter((f) => f.x + f.width > -80 && f.y + f.height > -60 && f.x < canvas.width + 80 && f.y < canvas.height)
        .sort((a, b) => SEVERITY[a.node.state] - SEVERITY[b.node.state]);
    for (const frame of frames) paintMarks(ctx, camera, palette, frame);
    for (const frame of frames) paintText(ctx, camera, palette, frame);
}

/** How strongly each state is outlined: `ok` is a thin line that still covers the part's own edge. */
const OUTLINE: Record<DiagramTrafficState, { width: number; alpha: number; glow: number }> = {
    ok: { width: 1.5, alpha: 1, glow: 0.12 },
    busy: { width: 2, alpha: 1, glow: 0.22 },
    over: { width: 2.5, alpha: 1, glow: 0.28 },
    down: { width: 2.5, alpha: 1, glow: 0.28 },
};

/** The path of a part's edge. Its corners are the curve Excalidraw rounds a rectangle with, so the two lie on each other. */
function traceEdge(ctx: CanvasRenderingContext2D, { edge, x, y, width, height }: NodeFrame, zoom: number): void {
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

function paintMarks(
    ctx: CanvasRenderingContext2D,
    camera: DiagramCamera,
    palette: TrafficPalette,
    frame: NodeFrame,
): void {
    const { node, x, y, width, height } = frame;
    const color = palette.state[node.state];

    if (node.state === 'down') {
        ctx.save();
        traceEdge(ctx, frame, camera.zoom);
        ctx.clip();
        // Light enough that a name inside the part can still be read.
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = palette.surface;
        ctx.fillRect(x, y, width, height);
        ctx.globalAlpha = 0.22;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        // Hung from the part's own corner, so the hatching moves with it.
        for (let d = 0; d < width + height; d += 9) {
            ctx.moveTo(x + d, y);
            ctx.lineTo(x + d - height, y + height);
        }
        ctx.stroke();
        ctx.restore();
    }

    const outline = OUTLINE[node.state];
    ctx.strokeStyle = color;
    traceEdge(ctx, frame, camera.zoom);
    ctx.globalAlpha = outline.glow;
    ctx.lineWidth = outline.width + 6;
    ctx.stroke();
    ctx.globalAlpha = outline.alpha;
    ctx.lineWidth = outline.width;
    ctx.stroke();
    ctx.globalAlpha = 1;

    if (node.load === null) return;
    const bar = barHeight(camera.zoom);
    const top = y + height + 5;
    const pill = (left: number, length: number, inset: number, fill: string) => {
        ctx.beginPath();
        ctx.roundRect(left - inset, top - inset, length + inset * 2, bar + inset * 2, bar / 2 + inset);
        ctx.fillStyle = fill;
        ctx.fill();
    };
    pill(x, width, 1.5, palette.surface);
    pill(x, width, 0, palette.track);
    const filled = share(node.load) * width;
    if (filled > 0) pill(x, Math.max(bar, filled), 0, color);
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
    ctx.roundRect(middle - backing / 2, top, backing, tall, 4);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = palette.ink[node.state];
    ctx.fillText(node.text, middle, top + tall / 2 + 0.5);
}
