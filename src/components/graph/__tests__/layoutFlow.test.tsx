import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { layoutFlow, layoutGraph } from '../layout';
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
