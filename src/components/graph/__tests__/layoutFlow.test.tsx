import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { estimateGraphLabelWidth, layoutFlow, layoutGraph, planFlow } from '../layout';
import { NodeGraph } from '../NodeGraph';
import type { GraphEdge, GraphNode } from '../types';

const SIZE = { width: 480, height: 320 };
const node = (id: string): GraphNode => ({ id, label: id.toUpperCase() });

describe('layoutFlow', () => {
  it('puts every edge from a lower layer to a higher one (down)', () => {
    const nodes = ['topic', 'a', 'b', 'c', 'd'].map(node);
    const edges: GraphEdge[] = [
      { from: 'topic', to: 'a' }, { from: 'topic', to: 'b' }, { from: 'a', to: 'c' }, { from: 'b', to: 'c' }, { from: 'c', to: 'd' },
    ];
    const p = layoutFlow(nodes, edges, SIZE, 'down');
    for (const e of edges) expect(p.get(e.from)!.y).toBeLessThan(p.get(e.to)!.y);
    expect(p.get('a')!.y).toBe(p.get('b')!.y);
    expect(p.get('topic')!.y).toBe(40);
    expect(p.get('d')!.y).toBe(280);
  });

  it('uses longest-path layers: a shortcut edge does not pull a node up', () => {
    const nodes = ['a', 'b', 'c'].map(node);
    const edges: GraphEdge[] = [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }, { from: 'a', to: 'c' }];
    const p = layoutFlow(nodes, edges, SIZE, 'down');
    expect(p.get('a')!.y).toBeLessThan(p.get('b')!.y);
    expect(p.get('b')!.y).toBeLessThan(p.get('c')!.y);
  });

  it('runs left to right with direction right', () => {
    const nodes = ['a', 'b', 'c'].map(node);
    const p = layoutFlow(nodes, [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }], SIZE, 'right');
    expect(p.get('a')!.x).toBe(40);
    expect(p.get('c')!.x).toBe(440);
    expect(p.get('a')!.y).toBe(160);
  });

  it('breaks cycles and still places every node', () => {
    const nodes = ['a', 'b', 'c'].map(node);
    const edges: GraphEdge[] = [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }, { from: 'c', to: 'a' }];
    const p = layoutFlow(nodes, edges, SIZE);
    expect(p.size).toBe(3);
    expect(new Set([...p.values()].map((v) => v.y)).size).toBe(3);
  });

  it('orders a layer by barycentre so parallel chains do not cross', () => {
    // Roots in order r1, r2; children listed crossed (c2 before c1).
    const nodes = ['r1', 'r2', 'c2', 'c1'].map(node);
    const edges: GraphEdge[] = [{ from: 'r1', to: 'c1' }, { from: 'r2', to: 'c2' }];
    const p = layoutFlow(nodes, edges, SIZE);
    expect(p.get('r1')!.x < p.get('r2')!.x).toBe(p.get('c1')!.x < p.get('c2')!.x);
  });

  it('is deterministic and ignores unknown ids and self loops', () => {
    const nodes = ['a', 'b', 'c', 'd'].map(node);
    const edges: GraphEdge[] = [{ from: 'a', to: 'b' }, { from: 'a', to: 'a' }, { from: 'x', to: 'c' }, { from: 'a', to: 'd' }];
    const first = layoutGraph(nodes, edges, 'flow', SIZE);
    const second = layoutGraph(nodes.map((n) => ({ ...n })), edges.map((e) => ({ ...e })), 'flow', SIZE);
    expect([...second.entries()]).toEqual([...first.entries()]);
    expect(first.size).toBe(4);
  });

  it('spaces a layer evenly and centres it', () => {
    const nodes = ['r', 'a', 'b'].map(node);
    const p = layoutFlow(nodes, [{ from: 'r', to: 'a' }, { from: 'r', to: 'b' }], SIZE);
    expect(p.get('r')!.x).toBe(240);
    expect(p.get('b')!.x - p.get('a')!.x).toBe(200);
  });
});

describe('NodeGraph layout="flow"', () => {
  it('draws a conversation diagram as layers, defaulting to radial otherwise', () => {
    const nodes: GraphNode[] = [{ id: 'topic', label: 'Topic', group: 'center' }, node('a'), node('b')];
    const edges: GraphEdge[] = [{ from: 'topic', to: 'a' }, { from: 'a', to: 'b' }];
    render(<NodeGraph nodes={nodes} edges={edges} layout="flow" direction="right" data-testid="g" />);
    const x = (id: string) => Number(screen.getByTestId(`g-node-${id}`).getAttribute('transform')!.match(/translate\(([\d.]+)/)![1]);
    expect(x('topic')).toBeLessThan(x('a'));
    expect(x('a')).toBeLessThan(x('b'));
  });
});

describe('flow in a narrow card (lib-batch4)', () => {
  // The portal's chat card: eight steps, the topic first, drawn right at ~480px.
  const labels = ['Auth migration', 'Inventory clients', 'Rotate signing key', 'Ship SAML shim', 'Dual-issue tokens', 'Migrate sessions', 'Cut over login', 'Retire old IdP'];
  const nodes: GraphNode[] = labels.map((label, i) => ({
    id: `n${i}`, label, ...(i === 0 ? { group: 'center', sublabel: 'Auth migration plan' } : {}),
  }));
  const edges: GraphEdge[] = labels.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const R = 22; // the centre's radius, the largest NodeGraph draws
  const labelBox = (id: string, p: { x: number; y: number }) => {
    const n = nodes.find((m) => m.id === id)!;
    const w = Math.max(estimateGraphLabelWidth(n.label, 11), n.sublabel ? estimateGraphLabelWidth(n.sublabel, 10) : 0);
    return { left: p.x - w / 2, right: p.x + w / 2, top: p.y - R, bottom: p.y + R + (n.sublabel ? 28 : 16) };
  };
  const overlaps = (a: ReturnType<typeof labelBox>, b: ReturnType<typeof labelBox>) =>
    a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

  const assertClear = (positions: Map<string, { x: number; y: number }>, width: number) => {
    const boxes = [...positions.entries()].map(([id, p]) => ({ id, box: labelBox(id, p), p }));
    for (const { p, box } of boxes) {
      expect(p.x - R).toBeGreaterThanOrEqual(0);
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
    }
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        expect(overlaps(boxes[i].box, boxes[j].box), `${boxes[i].id} vs ${boxes[j].id}`).toBe(false);
      }
    }
  };

  it('planFlow wraps the ranks into a snake: no node crosses x<0, no two labels overlap', () => {
    const plan = planFlow(nodes, edges, { width: 480, height: 240 }, 'right', {
      nodeRadius: R,
      labelWidth: (n) => Math.max(estimateGraphLabelWidth(n.label, 11), n.sublabel ? estimateGraphLabelWidth(n.sublabel, 10) : 0),
    });
    expect(plan.width).toBe(480);
    expect(plan.rows).toBeGreaterThan(1);
    expect(plan.height).toBeGreaterThan(240);
    expect(plan.positions.size).toBe(8);
    assertClear(plan.positions, plan.width);
    // Snake: the second row runs right to left, so consecutive ranks stay neighbours.
    const row2 = [...plan.positions.values()].filter((p) => p.y > plan.positions.get('n0')!.y);
    expect(row2.length).toBeGreaterThan(0);
    // Every node inside the drawing's height.
    for (const p of plan.positions.values()) expect(p.y + R + 28).toBeLessThanOrEqual(plan.height);
  });

  it('NodeGraph at 480px draws the same eight nodes clear of each other and grows the svg', () => {
    render(<NodeGraph nodes={nodes} edges={edges} layout="flow" direction="right" height={240} data-testid="g" />);
    const svg = screen.getByTestId('g-svg');
    const [, , vw, vh] = svg.getAttribute('viewBox')!.split(' ').map(Number);
    expect(vw).toBe(480);
    expect(vh).toBeGreaterThan(240);
    expect(Number(svg.getAttribute('height'))).toBe(vh);
    const positions = new Map(nodes.map((n) => {
      const m = screen.getByTestId(`g-node-${n.id}`).getAttribute('transform')!.match(/translate\(([\d.]+) ([\d.]+)\)/)!;
      return [n.id, { x: Number(m[1]), y: Number(m[2]) }] as const;
    }));
    assertClear(positions, vw);
  });

  it('keeps the plain even spacing when everything fits', () => {
    const short = ['a', 'b', 'c'].map(node);
    const plan = planFlow(short, [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }], SIZE, 'right');
    expect(plan.rows).toBe(1);
    expect(plan.height).toBe(320);
    expect(plan.positions.get('a')).toEqual({ x: 40, y: 160 });
  });
});
