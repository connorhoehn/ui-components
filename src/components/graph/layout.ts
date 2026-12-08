// graph/layout.ts — deterministic node placement.
//
// Every layout is a pure function of (nodes, edges, size): no Math.random, no
// timers, no DOM measurement. The same input always produces the same
// positions, so a graph re-rendered from the same data never jumps and tests
// can assert exact coordinates.

import type { GraphEdge, GraphFlowDirection, GraphLayout, GraphNode, GraphPoint } from './types';

export interface GraphLayoutSize {
  width: number;
  height: number;
  /** Space kept clear of the edges so a node's circle and label fit. */
  padding?: number;
}

export type GraphPositions = Map<string, GraphPoint>;

export interface GraphLayoutOptions {
  /** Only read by the `'flow'` layout. Defaults to `'down'`. */
  direction?: GraphFlowDirection;
}

/** Options for the `'flow'` layout's fit to its box (see `planFlow`). */
export interface FlowLayoutOptions {
  /**
   * The drawn width of a node's label (and sublabel, when it shows), in
   * drawing units. Defaults to `estimateGraphLabelWidth` of the label, and of
   * the sublabel for the centre node, which is the one NodeGraph draws it for.
   */
  labelWidth?: (node: GraphNode) => number;
  /** The largest node radius drawn. Default 16. */
  nodeRadius?: number;
}

/** A flow drawing fitted to its box: where nodes go and the box it needs. */
export interface FlowLayoutPlan {
  positions: GraphPositions;
  /** The drawing's width: the given width, or wider only when one label alone is wider than the box. */
  width: number;
  /** The drawing's height: the given height, or taller when ranks wrapped onto further rows. */
  height: number;
  /** Rows of ranks: 1 when every rank fits across the width (always 1 for `'down'`). */
  rows: number;
}

/**
 * A label's drawn width, estimated from its length: 0.6em per character, a
 * little wider than an average sans-serif glyph so the estimate errs on the
 * side of room. Pure, so layouts stay deterministic and testable.
 */
export function estimateGraphLabelWidth(label: string | undefined, fontSize = 11): number {
  return label ? Math.ceil(label.length * fontSize * 0.6) : 0;
}

/**
 * The node the radial layout puts in the middle: the one whose `group` is
 * `'center'`, else the node with the strictly highest weight, else none.
 * "Strictly" matters: a graph with no weights has no centre rather than an
 * arbitrary one.
 */
export function graphCenterNode(nodes: GraphNode[]): GraphNode | null {
  const flagged = nodes.find((n) => n.group === 'center');
  if (flagged) return flagged;
  let best: GraphNode | null = null;
  let tie = false;
  for (const n of nodes) {
    if (typeof n.weight !== 'number') continue;
    if (!best || n.weight > (best.weight as number)) { best = n; tie = false; }
    else if (n.weight === best.weight) tie = true;
  }
  return best && !tie ? best : null;
}

/** Groups in first-appearance order, the centre bucket excluded; undefined groups collapse to ''. */
export function graphGroups(nodes: GraphNode[]): string[] {
  const seen: string[] = [];
  for (const n of nodes) {
    const g = n.group ?? '';
    if (g === 'center') continue;
    if (!seen.includes(g)) seen.push(g);
  }
  return seen;
}

export function layoutGraph(
  nodes: GraphNode[],
  edges: GraphEdge[],
  layout: GraphLayout,
  size: GraphLayoutSize,
  options: GraphLayoutOptions = {},
): GraphPositions {
  if (nodes.length === 0) return new Map();
  switch (layout) {
    case 'grid': return layoutGrid(nodes, size);
    case 'flow': return layoutFlow(nodes, edges, size, options.direction ?? 'down');
    case 'force': return layoutForce(nodes, edges, size);
    case 'radial':
    default: return layoutRadial(nodes, size);
  }
}

// ---------------------------------------------------------------------------

function layoutRadial(nodes: GraphNode[], { width, height, padding = 40 }: GraphLayoutSize): GraphPositions {
  const out: GraphPositions = new Map();
  const cx = width / 2;
  const cy = height / 2;
  const center = graphCenterNode(nodes);
  const rest = nodes.filter((n) => n !== center);
  if (center) out.set(center.id, { x: cx, y: cy });
  if (rest.length === 0) return out;

  const groups = graphGroups(rest);
  const byGroup = new Map<string, GraphNode[]>();
  for (const n of rest) {
    const g = n.group ?? '';
    const list = byGroup.get(g) ?? [];
    list.push(n);
    byGroup.set(g, list);
  }

  const maxR = Math.max(24, Math.min(width, height) / 2 - padding);
  // A lone ring sits at the outer radius; several rings share the span evenly,
  // the innermost kept away from the centre node.
  const minR = groups.length > 1 ? Math.max(24, maxR * 0.45) : maxR;
  groups.forEach((g, ringIndex) => {
    const ring = byGroup.get(g) ?? [];
    const r = groups.length > 1 ? minR + ((maxR - minR) * ringIndex) / (groups.length - 1) : maxR;
    // Offsetting each ring by half a step keeps neighbouring rings' nodes from
    // stacking on the same spoke.
    const step = (2 * Math.PI) / ring.length;
    const start = -Math.PI / 2 + (ringIndex * step) / 2;
    ring.forEach((n, i) => {
      const a = start + i * step;
      out.set(n.id, { x: round(cx + r * Math.cos(a)), y: round(cy + r * Math.sin(a)) });
    });
  });
  return out;
}

function layoutGrid(nodes: GraphNode[], { width, height, padding = 40 }: GraphLayoutSize): GraphPositions {
  const out: GraphPositions = new Map();
  // Rows by group in first-appearance order; the centre bucket gets the first row.
  const rows: string[] = [];
  for (const n of nodes) {
    const g = n.group ?? '';
    if (!rows.includes(g)) rows.push(g);
  }
  rows.sort((a, b) => (a === 'center' ? -1 : b === 'center' ? 1 : 0));
  const usableW = Math.max(1, width - padding * 2);
  const usableH = Math.max(1, height - padding * 2);
  rows.forEach((g, rowIndex) => {
    const row = nodes.filter((n) => (n.group ?? '') === g);
    const y = rows.length === 1 ? height / 2 : padding + (usableH * rowIndex) / (rows.length - 1);
    row.forEach((n, i) => {
      // Cells centred in equal columns so a one-node row sits in the middle.
      const x = padding + (usableW * (i + 0.5)) / row.length;
      out.set(n.id, { x: round(x), y: round(y) });
    });
  });
  return out;
}

/**
 * A small Fruchterman–Reingold relaxation. Seeded from node order (a circle),
 * fixed iteration count, linear cooling — every step is deterministic. Then
 * the result is scaled to fit the box, so the spring constant never has to
 * match the pixel size.
 */
function layoutForce(nodes: GraphNode[], edges: GraphEdge[], { width, height, padding = 40 }: GraphLayoutSize): GraphPositions {
  const n = nodes.length;
  const index = new Map(nodes.map((node, i) => [node.id, i]));
  const px = new Float64Array(n);
  const py = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    px[i] = Math.cos(a) * 100;
    py[i] = Math.sin(a) * 100;
  }
  if (n === 1) return new Map([[nodes[0].id, { x: width / 2, y: height / 2 }]]);

  const links: Array<[number, number, number]> = [];
  for (const e of edges) {
    const a = index.get(e.from);
    const b = index.get(e.to);
    if (a === undefined || b === undefined || a === b) continue;
    links.push([a, b, Math.max(0.25, e.weight ?? 1)]);
  }

  const area = 300 * 300;
  const k = Math.sqrt(area / n);
  const iterations = 120;
  const dx = new Float64Array(n);
  const dy = new Float64Array(n);
  for (let it = 0; it < iterations; it++) {
    const temp = 60 * (1 - it / iterations) + 0.5;
    dx.fill(0);
    dy.fill(0);
    // Repulsion between every pair.
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        let ddx = px[i] - px[j];
        let ddy = py[i] - py[j];
        let d = Math.hypot(ddx, ddy);
        if (d < 0.01) { ddx = 0.01 * (i - j); ddy = 0.01; d = Math.hypot(ddx, ddy); }
        const f = (k * k) / d;
        dx[i] += (ddx / d) * f; dy[i] += (ddy / d) * f;
        dx[j] -= (ddx / d) * f; dy[j] -= (ddy / d) * f;
      }
    }
    // Attraction along edges.
    for (const [a, b, w] of links) {
      const ddx = px[a] - px[b];
      const ddy = py[a] - py[b];
      const d = Math.hypot(ddx, ddy) || 0.01;
      const f = ((d * d) / k) * w;
      dx[a] -= (ddx / d) * f; dy[a] -= (ddy / d) * f;
      dx[b] += (ddx / d) * f; dy[b] += (ddy / d) * f;
    }
    // Gravity, so disconnected pieces do not drift apart forever.
    for (let i = 0; i < n; i++) {
      dx[i] -= px[i] * 0.05;
      dy[i] -= py[i] * 0.05;
      const d = Math.hypot(dx[i], dy[i]) || 1;
      const step = Math.min(d, temp);
      px[i] += (dx[i] / d) * step;
      py[i] += (dy[i] / d) * step;
    }
  }

  // Fit to the box, preserving aspect.
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < n; i++) {
    minX = Math.min(minX, px[i]); maxX = Math.max(maxX, px[i]);
    minY = Math.min(minY, py[i]); maxY = Math.max(maxY, py[i]);
  }
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const scale = Math.min((width - padding * 2) / spanX, (height - padding * 2) / spanY);
  const offX = (width - spanX * scale) / 2;
  const offY = (height - spanY * scale) / 2;
  const out: GraphPositions = new Map();
  nodes.forEach((node, i) => {
    out.set(node.id, { x: round(offX + (px[i] - minX) * scale), y: round(offY + (py[i] - minY) * scale) });
  });
  return out;
}

/**
 * A layered drawing in the manner of dagre, without the dependency.
 *
 * 1. Cycles are broken by a depth-first walk in node order: an edge that
 *    points back at a node still on the walk's stack is treated as reversed.
 * 2. Each node's layer is the length of the longest path reaching it, so
 *    every edge points from a lower layer to a higher one.
 * 3. Nodes within a layer start in first-appearance order, then a few
 *    alternating sweeps sort each layer by the mean position of its
 *    neighbours in the layers already placed (the barycentre). The ordering
 *    with the fewest crossings between adjacent layers is kept.
 * 4. Layers are spaced evenly along the flow, and nodes evenly across it,
 *    each layer centred.
 *
 * Every step iterates in node or edge order and sorts stably, so the result
 * is deterministic.
 */
export function layoutFlow(
  nodes: GraphNode[],
  edges: GraphEdge[],
  size: GraphLayoutSize,
  direction: GraphFlowDirection = 'down',
  options: FlowLayoutOptions = {},
): GraphPositions {
  return planFlow(nodes, edges, size, direction, options).positions;
}

/**
 * `layoutFlow` plus the box the drawing needs. With `direction: 'right'`,
 * when the ranks do not fit across the width with their labels clear of
 * each other and of the edges, the ranks wrap onto further rows in a snake
 * (row 1 left to right, row 2 right to left, ...), so consecutive ranks stay
 * side by side and a chain's turn is a short vertical edge. The returned
 * height grows to hold the rows; labels never overlap and no node is placed
 * where its label would cross the left or right edge. When everything fits,
 * the positions are exactly the even spacing described above.
 */
export function planFlow(
  nodes: GraphNode[],
  edges: GraphEdge[],
  { width, height, padding = 40 }: GraphLayoutSize,
  direction: GraphFlowDirection = 'down',
  options: FlowLayoutOptions = {},
): FlowLayoutPlan {
  const n = nodes.length;
  if (n === 0) return { positions: new Map(), width, height, rows: 1 };
  const index = new Map(nodes.map((node, i) => [node.id, i]));
  const out = new Map<number, Set<number>>();
  const pairs: Array<[number, number]> = [];
  for (const e of edges) {
    const a = index.get(e.from);
    const b = index.get(e.to);
    if (a === undefined || b === undefined || a === b) continue;
    const set = out.get(a) ?? new Set<number>();
    if (set.has(b)) continue;
    set.add(b);
    out.set(a, set);
    pairs.push([a, b]);
  }

  // 1. Back edges from an iterative DFS (no recursion limit on long chains).
  const state = new Uint8Array(n); // 0 unvisited, 1 on stack, 2 done
  const back = new Set<string>();
  for (let root = 0; root < n; root++) {
    if (state[root]) continue;
    const stack: Array<[number, number[]]> = [[root, [...(out.get(root) ?? [])]]];
    state[root] = 1;
    while (stack.length) {
      const top = stack[stack.length - 1];
      const next = top[1].shift();
      if (next === undefined) { state[top[0]] = 2; stack.pop(); continue; }
      if (state[next] === 1) back.add(`${top[0]}>${next}`);
      else if (state[next] === 0) { state[next] = 1; stack.push([next, [...(out.get(next) ?? [])]]); }
    }
  }
  const dag: Array<[number, number]> = [];
  const seen = new Set<string>();
  for (const [a, b] of pairs) {
    const [u, v] = back.has(`${a}>${b}`) ? [b, a] : [a, b];
    const key = `${u}>${v}`;
    if (seen.has(key)) continue;
    seen.add(key);
    dag.push([u, v]);
  }

  // 2. Longest-path layers via Kahn's order.
  const succ: number[][] = Array.from({ length: n }, () => []);
  const pred: number[][] = Array.from({ length: n }, () => []);
  const indeg = new Array<number>(n).fill(0);
  for (const [u, v] of dag) { succ[u].push(v); pred[v].push(u); indeg[v]++; }
  const layer = new Array<number>(n).fill(0);
  const queue: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) queue.push(i);
  for (let q = 0; q < queue.length; q++) {
    const u = queue[q];
    for (const v of succ[u]) {
      layer[v] = Math.max(layer[v], layer[u] + 1);
      if (--indeg[v] === 0) queue.push(v);
    }
  }
  const layerCount = Math.max(...layer) + 1;
  let layers: number[][] = Array.from({ length: layerCount }, () => []);
  for (let i = 0; i < n; i++) layers[layer[i]].push(i);

  // 3. Barycentre sweeps, keeping the best ordering seen.
  const pos = new Float64Array(n);
  const place = (ls: number[][]) => ls.forEach((l) => l.forEach((v, i) => { pos[v] = (i + 0.5) / l.length; }));
  const crossings = (ls: number[][]) => {
    place(ls);
    let total = 0;
    for (let a = 0; a < dag.length; a++) {
      for (let b = a + 1; b < dag.length; b++) {
        const [u1, v1] = dag[a];
        const [u2, v2] = dag[b];
        if (layer[u1] !== layer[u2] || layer[v1] !== layer[v2]) continue;
        if ((pos[u1] - pos[u2]) * (pos[v1] - pos[v2]) < 0) total++;
      }
    }
    return total;
  };
  let best = layers.map((l) => [...l]);
  let bestCrossings = crossings(best);
  for (let sweep = 0; sweep < 8 && bestCrossings > 0; sweep++) {
    const downward = sweep % 2 === 0;
    const order = downward ? [...layers.keys()].slice(1) : [...layers.keys()].reverse().slice(1);
    for (const li of order) {
      place(layers);
      const keyed = layers[li].map((v, i) => {
        const near = downward ? pred[v] : succ[v];
        const bary = near.length ? near.reduce((sum, w) => sum + pos[w], 0) / near.length : pos[v];
        return { v, bary, i };
      });
      keyed.sort((p, q) => p.bary - q.bary || p.i - q.i);
      layers[li] = keyed.map((k) => k.v);
    }
    const c = crossings(layers);
    if (c < bestCrossings) { bestCrossings = c; best = layers.map((l) => [...l]); }
  }
  layers = best;

  // 4a. Ranks that do not fit across a 'right' drawing wrap onto rows.
  if (direction === 'right') {
    const wrapped = wrapRanks(nodes, layers, { width, height, padding }, options);
    if (wrapped) return wrapped;
  }

  // 4. Even spacing: layers along the flow, nodes across it.
  const along = direction === 'right' ? width : height;
  const across = direction === 'right' ? height : width;
  const usableAlong = Math.max(1, along - padding * 2);
  const usableAcross = Math.max(1, across - padding * 2);
  const widest = Math.max(...layers.map((l) => l.length));
  const gap = usableAcross / widest;
  const result: GraphPositions = new Map();
  layers.forEach((l, li) => {
    const a = layerCount === 1 ? along / 2 : padding + (usableAlong * li) / (layerCount - 1);
    const start = across / 2 - (gap * l.length) / 2;
    l.forEach((v, i) => {
      const c = start + gap * (i + 0.5);
      result.set(nodes[v].id, direction === 'right' ? { x: round(a), y: round(c) } : { x: round(c), y: round(a) });
    });
  });
  return { positions: result, width, height, rows: 1 };
}

/** Space kept between two neighbouring labels. */
const LABEL_GUTTER = 12;
/** Space between two rows of wrapped ranks. */
const ROW_GAP = 8;

/**
 * The snake wrap for a `'right'` flow, or null when the even spacing already
 * fits (so the plain layout stands, coordinates unchanged).
 */
function wrapRanks(
  nodes: GraphNode[],
  layers: number[][],
  { width, height, padding }: { width: number; height: number; padding: number },
  { labelWidth, nodeRadius = 16 }: FlowLayoutOptions,
): FlowLayoutPlan | null {
  const measure = labelWidth ?? defaultLabelWidth;
  const r = nodeRadius;
  // A rank is as wide as its widest label, and never narrower than a node.
  const rankW = layers.map((l) => Math.max(2 * r, ...l.map((v) => measure(nodes[v]))));
  const pairNeed = (i: number) => (rankW[i] + rankW[i + 1]) / 2 + LABEL_GUTTER;
  const count = layers.length;
  // One node's cell across the flow: the circle, its label line, the centre's sublabel line.
  const cellAcross = 2 * r + 32;
  const widest = Math.max(...layers.map((l) => l.length));
  const usableAcross = Math.max(1, height - padding * 2);
  // The plain layout fits when neighbours clear each other, the end labels
  // clear the box, and every layer's cells fit across the height.
  const step = count > 1 ? (width - padding * 2) / (count - 1) : Infinity;
  let fits = rankW[0] / 2 <= padding && rankW[count - 1] / 2 <= padding && usableAcross / widest >= cellAcross;
  if (count === 1) fits = rankW[0] / 2 <= width / 2 && usableAcross / widest >= cellAcross;
  for (let i = 0; fits && i < count - 1; i++) if (step < pairNeed(i)) fits = false;
  if (fits) return null;

  // Ranks per row: as many as fit at the largest neighbour distance.
  const need = count > 1 ? Math.max(...rankW.slice(0, -1).map((_, i) => pairNeed(i))) : 0;
  const widestRank = Math.max(...rankW);
  const viewWidth = Math.max(width, Math.ceil(widestRank + 8));
  const margin = Math.max(Math.min(padding, viewWidth / 2), widestRank / 2 + 4);
  const avail = Math.max(0, viewWidth - margin * 2);
  const perRow = need > 0 ? Math.max(1, Math.min(count, Math.floor(avail / need) + 1)) : 1;
  const rowStep = perRow > 1 ? avail / (perRow - 1) : 0;
  const rowCount = Math.ceil(count / perRow);

  const rowHeights: number[] = [];
  for (let row = 0; row < rowCount; row++) {
    const inRow = layers.slice(row * perRow, (row + 1) * perRow);
    rowHeights.push(Math.max(...inRow.map((l) => l.length)) * cellAcross);
  }
  const drawn = rowHeights.reduce((a, b) => a + b, 0) + ROW_GAP * (rowCount - 1);
  const viewHeight = Math.max(height, Math.ceil(drawn + padding * 2));
  let top = (viewHeight - drawn) / 2;

  const positions: GraphPositions = new Map();
  for (let row = 0; row < rowCount; row++) {
    const forward = row % 2 === 0;
    for (let j = 0; j < perRow; j++) {
      const li = row * perRow + j;
      if (li >= count) break;
      const slot = forward ? j : perRow - 1 - j;
      const x = perRow > 1 ? margin + rowStep * slot : viewWidth / 2;
      const l = layers[li];
      const start = top + (rowHeights[row] - cellAcross * l.length) / 2;
      // The circle sits in the upper part of its cell, its label below it.
      l.forEach((v, i) => positions.set(nodes[v].id, { x: round(x), y: round(start + cellAcross * i + r + 4) }));
    }
    top += rowHeights[row] + ROW_GAP;
  }
  return { positions, width: viewWidth, height: viewHeight, rows: rowCount };
}

function defaultLabelWidth(node: GraphNode): number {
  const label = estimateGraphLabelWidth(node.label, 11);
  return node.group === 'center' && node.sublabel ? Math.max(label, estimateGraphLabelWidth(node.sublabel, 10)) : label;
}

/** Two decimals: stable to compare, invisible on screen. */
function round(v: number): number {
  return Math.round(v * 100) / 100;
}
