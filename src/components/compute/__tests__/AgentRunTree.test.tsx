import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AgentRunTree } from '../components/AgentRunTree';
import { agentRunRows, formatAgentElapsed, formatAgentTokens, type AgentRunNode } from '../lib/agentRun';

const T0 = Date.parse('2026-01-05T09:00:00Z');
const nodes: AgentRunNode[] = [
  { id: 'c', parentId: null, kind: 'coordinator', name: 'coordinator', task: 'Move the shop', state: 'running', startedAt: '2026-01-05T09:00:00Z', tokens: 407_200 },
  { id: 'a', parentId: 'c', kind: 'agent', name: 'catalog', task: 'Price bands', state: 'running', startedAt: '2026-01-05T09:10:00Z', tokens: null },
  { id: 'a1', parentId: 'a', kind: 'step', name: 'tests', state: 'done', startedAt: '2026-01-05T09:11:00Z', endedAt: '2026-01-05T09:12:05Z' },
  { id: 'b', parentId: 'c', kind: 'agent', name: 'emails', state: 'queued' },
];
const items = () => screen.getAllByRole('treeitem');
const item = (name: RegExp) => screen.getByRole('treeitem', { name });

afterEach(() => { vi.useRealTimers(); });

describe('AgentRunTree', () => {
  it('draws a tree with names, tasks, times and tokens, and no number nobody knows', () => {
    render(<AgentRunTree nodes={nodes} now={T0 + 5_160_000} selectedId="a" openIds={['a']} />);
    expect(items().map((i) => i.getAttribute('aria-level'))).toEqual(['1', '2', '3', '2']);
    expect(items()[0]).toHaveTextContent('1h 26m');
    expect(items()[0]).toHaveTextContent('407.2k');
    expect(item(/catalog/)).toHaveAccessibleName('catalog, running, Price bands, 1h 16m, open beside');
    expect(item(/catalog/)).toHaveAttribute('aria-selected', 'true');
    expect(item(/tests/)).toHaveTextContent('1m 05s');
    expect(item(/emails/)).toHaveAccessibleName('emails, queued');
    expect(document.querySelector('table')).toBeNull();
  });

  it('ticks from startedAt, and stops with the run', () => {
    vi.useFakeTimers({ now: T0 + 600_000 });
    const { rerender } = render(<AgentRunTree nodes={nodes} />);
    expect(items()[0]).toHaveTextContent('10m 00s');
    act(() => { vi.advanceTimersByTime(3_000); });
    expect(items()[0]).toHaveTextContent('10m 03s');
    rerender(<AgentRunTree nodes={nodes.map((n) => ({ ...n, state: 'done' as const, endedAt: n.startedAt ?? null }))} />);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('walks by keyboard with one tab stop, folds, and picks', () => {
    const onSelect = vi.fn();
    render(<AgentRunTree nodes={nodes} selectedId="c" onSelect={onSelect} />);
    const press = (key: string, more = {}) => fireEvent.keyDown(document.activeElement!, { key, ...more });
    act(() => items()[0]!.focus());
    press('ArrowDown');
    expect(item(/catalog/)).toHaveFocus();
    expect(items().filter((i) => i.tabIndex === 0)).toEqual([item(/catalog/)]);
    press('ArrowLeft');
    expect(item(/catalog/)).toHaveAttribute('aria-expanded', 'false');
    expect(items()).toHaveLength(3);
    press('ArrowRight'); press('ArrowRight');
    expect(item(/tests/)).toHaveFocus();
    press('ArrowLeft');
    expect(item(/catalog/)).toHaveFocus();
    press('End');
    expect(item(/emails/)).toHaveFocus();
    press('Enter');
    expect(onSelect).toHaveBeenLastCalledWith(nodes[3], { toggle: false });
    press(' ', { ctrlKey: true });
    expect(onSelect).toHaveBeenLastCalledWith(nodes[3], { toggle: true });
  });

  it('picks by click, with the modifier for beside, but not from a row action', () => {
    const onSelect = vi.fn();
    render(<AgentRunTree nodes={nodes} onSelect={onSelect} rowActions={(n) => <button type="button">Stop {n.name}</button>} />);
    fireEvent.click(item(/emails/), { metaKey: true });
    expect(onSelect).toHaveBeenLastCalledWith(nodes[3], { toggle: true });
    fireEvent.click(screen.getByText('Stop emails'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});

describe('agent run helpers', () => {
  it('shows orphans at the top and cuts loops', () => {
    const odd = [{ ...nodes[1]!, parentId: 'gone' }, { ...nodes[2]!, id: 'x', parentId: 'y' }, { ...nodes[2]!, id: 'y', parentId: 'x' }];
    expect(agentRunRows(odd).map((r) => [r.node.id, r.depth])).toEqual([['a', 0], ['x', 0], ['y', 0]]);
  });
  it('words times and tokens', () => {
    expect([45_000, 1_339_000, 5_160_000].map(formatAgentElapsed)).toEqual(['45s', '22m 19s', '1h 26m']);
    expect([940, 407_200, 999_999, 1_240_000].map(formatAgentTokens)).toEqual(['940', '407.2k', '1.00M', '1.24M']);
  });
});
