// ui-components/src/components/diagram/DiagramTrafficLayer.tsx
//
// Traffic drawn over the board: one canvas and one animation frame loop. It is
// mounted only while the host passes `traffic`, so a board without it pays
// nothing.
//
// The loop reads the camera from Excalidraw on every frame instead of hearing
// about it from React, which is what keeps the dots on their arrows during a
// pan, a zoom or a follow. The traffic is read from a ref for the same reason
// from the other side: new numbers must not restart the loop or the dots.

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { DiagramCamera } from './camera';
import type { DiagramTraffic, DiagramTrafficNode } from './types';
import type { ResolvedTheme } from './useResolvedTheme';
import { keepOffLabels, paintDots, paintNodes, paintStillFlow, readPalette } from './paintTraffic';
import type { PaintedFlow, TrafficPalette } from './paintTraffic';
import {
    TRAFFIC_DOT_CAP, advanceDots, arrowLabels, glowOf, laneSides, measureLine, nextPulse, partForm, planDots, pulseMoves, startDots,
} from './traffic';
import type { DotPlan, EdgeElement, FlowDots, PartForm, PartPulse, SceneBox } from './traffic';

/** Longest step the dots take at once, in seconds: a stall is not a leap. */
const LONGEST_STEP = 0.1;

export interface DiagramTrafficLayerProps {
    traffic: DiagramTraffic;
    /** The canvas's camera now; null until Excalidraw has one. */
    readCamera: () => DiagramCamera | null;
    /** The elements on the board now, for the forms the parts' states follow and the words the traffic passes under. */
    readElements: () => readonly EdgeElement[];
    /** The theme in force. A change re-reads the colours. */
    theme: ResolvedTheme;
}

interface PreparedFlow extends PaintedFlow {
    key: string;
    plan: DotPlan;
}

/** The work that is needed once per change of traffic, not once per frame. */
function prepare(traffic: DiagramTraffic): PreparedFlow[] {
    const lines = traffic.flows.map((flow) => measureLine(flow.points));
    const plans = planDots(traffic.flows.map((flow, i) => ({ length: lines[i].length, rate: flow.rate })));
    const sides = laneSides(traffic.flows);
    return traffic.flows.map((flow, i) => ({
        // With its kind, in case a host gives an arrow's reads and writes one id.
        key: `${flow.kind}:${flow.id}`,
        flow,
        line: lines[i],
        plan: plans[i],
        side: sides[i],
    }));
}

export function DiagramTrafficLayer({ traffic, readCamera, readElements, theme }: DiagramTrafficLayerProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const still = usePrefersReducedMotion();
    const trafficRef = useRef(traffic);
    trafficRef.current = traffic;
    const paletteRef = useRef<TrafficPalette | null>(null);

    // Declared before the loop, so the first frame has its colours.
    useEffect(() => {
        const host = canvasRef.current?.parentElement;
        if (host) paletteRef.current = readPalette(host, theme);
    }, [theme]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        const size = { width: canvas.clientWidth, height: canvas.clientHeight };
        const resized = new ResizeObserver(() => {
            size.width = canvas.clientWidth;
            size.height = canvas.clientHeight;
        });
        resized.observe(canvas);

        const dotsByFlow = new Map<string, FlowDots>();
        let prepared: PreparedFlow[] = [];
        let parts: Array<{ node: DiagramTrafficNode; form: PartForm }> = [];
        let labels: SceneBox[] = [];
        /** Each part's state and since when, by its id: what its pulse is worked out from. */
        let pulses = new Map<string, PartPulse>();
        let byId: ReadonlyMap<string, EdgeElement> = new Map();
        const wide = (text: string, fontSize: number) => {
            ctx.font = `${fontSize}px sans-serif`;
            return ctx.measureText(text).width;
        };
        let elementsFrom: readonly EdgeElement[] | null = null;
        let preparedFrom: DiagramTraffic | null = null;
        let frame = 0;
        let last: number | null = null;
        /** What the picture on the canvas was drawn from; a still picture is kept. */
        let drawn: readonly unknown[] = [];

        const tick = (now: number) => {
            frame = requestAnimationFrame(tick);
            const seconds = last === null ? 0 : Math.min(LONGEST_STEP, Math.max(0, now - last) / 1000);
            last = now;

            const current = trafficRef.current;
            const elements = readElements();
            // Also when only the drawing changed: a board that loads after the traffic, a shape given another look.
            if (current !== preparedFrom || elements !== elementsFrom) {
                if (elements !== elementsFrom) {
                    byId = new Map(elements.map((el, i) => [el.id ?? String(i), el]));
                    labels = arrowLabels(byId);
                }
                parts = current.nodes.map((node) => ({ node, form: partForm(byId, node, wide) }));
                pulses = new Map(current.nodes.map((node) => [node.id, nextPulse(pulses.get(node.id), node.state, now)]));
                elementsFrom = elements;
            }
            if (current !== preparedFrom) {
                prepared = prepare(current);
                preparedFrom = current;
                const keys = new Set(prepared.map((flow) => flow.key));
                for (const key of dotsByFlow.keys()) if (!keys.has(key)) dotsByFlow.delete(key);
            }

            let moving = false;
            if (!still) {
                let total = 0;
                for (const flow of dotsByFlow.values()) total += flow.dots.length;
                prepared.forEach(({ key, flow, line, plan }, i) => {
                    let dots = dotsByFlow.get(key);
                    if (!dots) {
                        // Out of step with its neighbours, so arrows do not beat together.
                        dots = startDots((i * 0.618) % 1);
                        dotsByFlow.set(key, dots);
                    }
                    const before = dots.dots.length;
                    advanceDots(
                        dots,
                        plan,
                        { length: line.length, failing: flow.failing },
                        seconds,
                        TRAFFIC_DOT_CAP - total + before,
                    );
                    total += dots.dots.length - before;
                    if (plan.perSecond > 0) moving = true;
                });
                for (const pulse of pulses.values()) if (pulseMoves(pulse, now)) moving = true;
            }

            const camera = readCamera();
            const palette = paletteRef.current;
            if (!camera || !palette || size.width === 0 || size.height === 0) return;
            const ratio = window.devicePixelRatio || 1;
            const from = [current, parts, palette, camera.scrollX, camera.scrollY, camera.zoom, size.width, size.height, ratio];
            if (!moving && from.every((value, i) => value === drawn[i])) return;
            drawn = from;

            const pixelWidth = Math.round(size.width * ratio);
            const pixelHeight = Math.round(size.height * ratio);
            if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
            if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            ctx.clearRect(0, 0, size.width, size.height);
            ctx.save();
            keepOffLabels(ctx, camera, size, [...labels, ...parts.flatMap(({ form }) => form.words)]);
            for (const flow of prepared) {
                if (still) paintStillFlow(ctx, camera, palette, flow);
                else paintDots(ctx, camera, palette, flow, dotsByFlow.get(flow.key)?.dots ?? []);
            }
            ctx.restore();
            paintNodes(ctx, camera, size, palette, parts.map((part) => {
                const pulse = pulses.get(part.node.id);
                return { ...part, glow: pulse ? glowOf(pulse, now, still) : 0 };
            }));
        };

        const run = () => {
            cancelAnimationFrame(frame);
            last = null;
            if (!document.hidden) frame = requestAnimationFrame(tick);
        };
        run();
        document.addEventListener('visibilitychange', run);

        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener('visibilitychange', run);
            resized.disconnect();
        };
    }, [still, readCamera, readElements]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            data-testid="diagram-traffic"
            className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
        />
    );
}
