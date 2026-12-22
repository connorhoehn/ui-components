import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AgentRunProgress } from '../components/AgentRunProgress';
import { AgentRunTree } from '../components/AgentRunTree';
import { ComputerLab, type ComputerLabProps } from '../components/ComputerLab';
import { LogText } from '../components/LogText';
import { ComputeProvider } from '../context/ComputeContext';
import { fixtureRuntimeStatus } from '../fixtures/computeFixture';
import { agentRunEventSource, type AgentCriterion, type AgentPulse, type AgentRunNode } from '../lib/agentRun';
import type { ComputeClient } from '../lib/computeClient';
import { agentRunPane, type LabView } from '../lib/labView';
import type { PaneKind, PaneKindContext } from '../lib/paneKinds';
import type { Computer } from '../types';

const BOX: Computer = { id: 'box', label: 'box', sessionId: 's'.repeat(40), createdAt: '2026-01-05T09:00:00Z', status: 'running' };
const client = {
  getStatus: async () => fixtureRuntimeStatus, listComputers: async () => [BOX],
  tail: () => ({ url: '/tail', withCredentials: false, headers: {} }),
} as unknown as ComputeClient;
const node = (id: string, more: Partial<AgentRunNode> = {}): AgentRunNode => ({
  id, parentId: 'top', kind: 'agent', name: id, state: 'running', machineId: 'box', model: 'claude-sonnet-5', ...more,
});
const NODES = [
  node('top', { parentId: null, kind: 'coordinator' }),
  node('pages', { number: 1, criterionId: 'c1' }),
  node('compact', { number: 2, criterionId: 'c2', state: 'waiting', waiting: { kind: 'approval', text: 'node compact.mjs --drop' } }),
  node('helper', { number: 3 }),
];
const CRITERIA: AgentCriterion[] = [
  { id: 'c1', title: 'Pages never repeat', state: 'met', step: 'finish' },
  { id: 'c2', title: 'Compaction keeps items', state: 'working', step: 'test' },
  { id: 'c3', title: 'Backups restore', state: 'open' },
];

describe('AgentRunTree with criteria', () => {
  const rows = () => screen.getAllByRole('treeitem');
  it('is two levels: the coordinator, then a row per criterion with its agent folded in', () => {
    render(<AgentRunTree nodes={NODES} criteria={CRITERIA} />);
    expect(rows().map((r) => [r.getAttribute('aria-level'), r.getAttribute('aria-label')?.split(',').slice(0, 3).join()])).toEqual([
      ['1', 'top, running'], ['2', '1, Pages never repeat, done'], ['2', '2, Compaction keeps items, needs you'],
      ['2', 'Backups restore, not started'], ['2', '3, helper, running'],
    ]);
    // Met: the check says it. Waiting: what it waits for. Nobody on it: no number.
    expect(within(rows()[1]!).queryByTestId('agent-row-now')).toBeNull();
    expect(within(rows()[2]!).getByTestId('agent-row-now')).toHaveTextContent('wants to run compact.mjs --drop');
    expect(within(rows()[3]!).queryByTestId('agent-number')).toBeNull();
    expect(screen.queryByText('compact')).toBeNull();
  });

  it('opens the selected row on its steps, one row at a time, by the keyboard too', () => {
    const steps: AgentCriterion['steps'] = [
      { id: 'design', label: 'Design', detail: 'read the log format', state: 'done', startedAt: '2026-01-05T09:00:00Z', endedAt: '2026-01-05T09:08:00Z' },
      { id: 'test', label: 'Test', detail: '17 of 18 passing', state: 'current' }, { id: 'finish', label: 'Finish', detail: 'merge', state: 'todo' },
    ];
    const criteria = CRITERIA.map((c) => (c.id === 'c2' ? { ...c, steps } : c));
    render(<AgentRunTree nodes={NODES} criteria={criteria} selectedId="compact" />);
    const row = rows()[2]!;
    expect(row).toHaveAttribute('aria-expanded', 'true');
    const lines = within(row).getAllByRole('listitem');
    expect(lines.map((l) => l.textContent)).toEqual(['Designread the log format8m', 'Test17 of 18 passing', 'Finish']);
    expect(within(row).getByTestId('agent-row-who')).toHaveTextContent('compact · sonnet-5');
    expect(within(row).queryByTestId('agent-row-now')).toBeNull();
    fireEvent.keyDown(row, { key: 'ArrowUp' });
    fireEvent.keyDown(rows()[1]!, { key: 'ArrowRight' });
    expect(rows().map((r) => r.getAttribute('aria-expanded'))).toEqual([null, 'true', 'false', null, null]);
    fireEvent.keyDown(rows()[1]!, { key: 'ArrowLeft' });
    expect(screen.queryByTestId('agent-row-steps')).toBeNull();
  });

  it('is red only for what has ended failed, and says a live failure as a fact', () => {
    const failed = CRITERIA.map((c) => (c.id === 'c1' ? { ...c, state: 'failed' as const, step: 'test' as const } : c));
    const nodes = (state: AgentRunNode['state']) => NODES.map((n) => (n.id === 'pages' ? { ...n, state, fact: '1 failing' } : n));
    const { rerender } = render(<AgentRunTree nodes={nodes('running')} criteria={failed} />);
    expect(rows()[1]).toHaveAttribute('data-state', 'running');
    expect(within(rows()[1]!).getByTestId('agent-row-now')).toHaveTextContent('Test · 1 failing');
    rerender(<AgentRunTree nodes={nodes('failed')} criteria={failed} />);
    expect(rows()[1]).toHaveAttribute('data-state', 'failed');
  });

  it('lists the agents of a criterion that has several, and picks each', () => {
    const onSelect = vi.fn();
    const nodes = NODES.map((n) => (n.id === 'helper' ? { ...n, criterionId: 'c2' } : n));
    render(<AgentRunTree nodes={nodes} criteria={CRITERIA} selectedId="compact" onSelect={onSelect} />);
    fireEvent.click(within(screen.getByRole('group', { name: 'Agents' })).getByRole('button', { name: /helper/ }));
    expect(onSelect.mock.calls.map(([n]) => n.id)).toEqual(['helper']);
  });

  it('picks the agent on a criterion, and nothing where there is none; actions are there for both', () => {
    const onSelect = vi.fn();
    render(<AgentRunTree nodes={NODES} criteria={CRITERIA} onSelect={onSelect}
      rowActions={(n) => <button type="button">Read {n.name}</button>} criterionActions={(c) => <button type="button">Read {c.id}</button>} />);
    fireEvent.click(screen.getByText('Compaction keeps items'));
    expect(onSelect.mock.lastCall?.[0]).toMatchObject({ id: 'compact' });
    fireEvent.click(screen.getByText('Backups restore'));
    fireEvent.click(screen.getByText('Read top'));
    fireEvent.click(screen.getByText('Read c3'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('flashes a row for fresh news, not for old, and holds a second flash back within a second', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    const at = (t: number, kind: AgentPulse['kind'] = 'message') => <AgentRunTree nodes={NODES} pulse={{ pages: { kind, at: t } }} />;
    const { rerender } = render(at(50_000));
    expect(screen.queryByTestId('agent-pulse')).toBeNull();
    rerender(at(100_000));
    const first = screen.getByTestId('agent-pulse');
    now.mockReturnValue(100_400);
    rerender(at(100_400));
    expect(screen.getByTestId('agent-pulse')).toBe(first);
    now.mockReturnValue(101_500);
    rerender(at(101_500));
    expect(screen.getByTestId('agent-pulse')).not.toBe(first);
    rerender(at(1, 'stuck'));
    expect(screen.getByTestId('agent-pulse')).toHaveAttribute('data-pulse', 'stuck');
    now.mockRestore();
  });

  it('counts the criteria that are met', () => {
    render(<AgentRunProgress criteria={CRITERIA} />);
    expect(screen.getByTestId('agent-run-progress')).toHaveTextContent('1 of 3 criteria met');
  });
});

describe('ComputerLab as a page of agents', () => {
  const events = (id: string) => agentRunEventSource(id, (sink) => {
    sink.connected(true);
    sink.events([{ nodeId: id, seq: 1, at: '2026-01-05T09:01:00Z', kind: 'text', text: `words of ${id}` }]);
    return () => {};
  });
  const VIEW: LabView = { panes: NODES.slice(1, 3).map((n) => agentRunPane(n, { events: events(n.id) })) };
  const lab = (props: Partial<ComputerLabProps> = {}, kinds?: readonly PaneKind[]) => (
    <ComputeProvider client={client} computers={[BOX]} useFixtures={false} canManage pollIntervalMs={0} {...(kinds ? { paneKinds: kinds } : {})}>
      <ComputerLab
        open onClose={() => {}} variant="inline" appearance="workspace" single view={VIEW}
        paneHeader="compact" terminalTone="graphite" instructionBar={false} {...props}
      />
    </ComputeProvider>
  );
  beforeEach(() => localStorage.clear());

  it('gives a pane one row with its number, name and state, and the model as a mark over the log', () => {
    render(lab());
    const pane = screen.getByRole('region', { name: 'Agent · pages' });
    expect(pane).toHaveAttribute('data-terminal-tone', 'graphite');
    expect(within(pane).getByTestId('lab-pane-header')).toHaveTextContent(/^1pagesRunning/);
    expect(within(pane).getByTestId('lab-pane-overlay')).toHaveTextContent('sonnet-5');
    expect(within(pane).queryByTestId('lab-pane-meta')).toBeNull();
    expect(within(pane).queryByTestId('agent-pane-tally')).toBeNull();
    expect(within(pane).getByRole('button', { name: 'Close pages' })).toBeInTheDocument();
  });

  it('says what a pane belongs to, how long it ran, and that it is stuck, on the one row', () => {
    const node = { ...NODES[1]!, startedAt: '2026-01-05T09:00:00Z', endedAt: '2026-01-05T10:03:00Z' };
    const view: LabView = { panes: [agentRunPane(node, { events: events(node.id), context: ['orders-store', 'coordinator'] })] };
    render(lab({ view, panePulse: { [node.id]: { kind: 'stuck', at: 1 } } }));
    const pane = screen.getByRole('region', { name: `Agent · ${node.name} · orders-store · coordinator` });
    const header = within(pane).getByTestId('lab-pane-header');
    expect(within(header).getByTestId('lab-pane-status')).toHaveTextContent('Stuck');
    expect(within(header).getAllByTestId('lab-pane-context').map((e) => e.textContent)).toEqual(['·orders-store', '·coordinator']);
    expect(within(header).getByTestId('lab-pane-time')).toHaveTextContent('1h 03m');
    expect(header).toHaveAttribute('title', `${node.name} · Stuck · orders-store · coordinator`);
  });

  it('keeps today\'s look without the new props', () => {
    render(lab({ paneHeader: 'full', terminalTone: 'theme', instructionBar: true }));
    expect(screen.getByTestId('lab-instruction-bar')).toBeInTheDocument();
    expect(screen.getAllByTestId('lab-pane-meta')).toHaveLength(2);
    expect(screen.queryByTestId('lab-pane-overlay')).toBeNull();
    expect(screen.queryByTestId('lab-instruction-toggle')).toBeNull();
  });

  it('opens a field on "/" only, sends from it, and closes it', async () => {
    const onInstruct = vi.fn(async () => ({ delivered: 1, announced: true }));
    render(lab({ onInstruct }));
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.keyDown(document.body, { key: '/' });
    const field = screen.getByRole('textbox', { name: 'Instruction' });
    expect(field).toHaveFocus();
    fireEvent.change(field, { target: { value: 'run it again' } });
    fireEvent.keyDown(field, { key: 'Enter' });
    await waitFor(() => expect(screen.queryByRole('textbox')).toBeNull());
    expect(onInstruct).toHaveBeenCalledWith(expect.objectContaining({ text: 'run it again', pane: expect.objectContaining({ id: 'pages' }) }));
    fireEvent.click(screen.getByTestId('lab-instruction-toggle'));
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('shows the whole command an agent waits with, and passes the decision on', async () => {
    const onDecide = vi.fn();
    render(lab({ onDecide }));
    expect(screen.getByTestId('lab-pane-waiting')).toHaveTextContent('node compact.mjs --drop');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Approve for compact' })); });
    expect(onDecide).toHaveBeenCalledWith(expect.objectContaining({ id: 'compact', number: 2 }), 'approve');
  });

  it('draws a pane\'s body again for a change in it, not for a pulse', () => {
    const body = vi.fn(({ paneId }: PaneKindContext) => <p>{paneId}</p>);
    const kinds: PaneKind[] = [{ id: 'agent', label: 'agent', render: body }];
    const { rerender } = render(lab({}, kinds));
    const before = body.mock.calls.length;
    rerender(lab({ panePulse: { pages: { kind: 'message', at: Date.now() } }, view: { ...VIEW, panes: VIEW.panes.map((p) => ({ ...p, subject: { ...p.subject! } })) } }, kinds));
    expect(screen.getByTestId('agent-pulse')).toBeInTheDocument();
    expect(body.mock.calls.length).toBe(before);
    rerender(lab({ view: { ...VIEW, panes: [{ ...VIEW.panes[0]!, subject: { ...VIEW.panes[0]!.subject!, state: 'done' } }, VIEW.panes[1]!] } }, kinds));
    const drawn = body.mock.calls.slice(before).map(([context]) => context.paneId);
    expect(new Set(drawn)).toEqual(new Set(['pages']));
  });
});

describe('LogText', () => {
  const kinds = (text: string) => {
    const { container } = render(<LogText text={text} />);
    expect(container.textContent).toBe(text);
    return [...container.querySelectorAll('[data-log-token]')].map((n) => `${n.getAttribute('data-log-token')}:${n.textContent?.trim()}`);
  };
  it('tells paths, results, measures and flags apart, and leaves prose alone', () => {
    expect(kinds('PASS test/scan/pages.test.ts (24 tests) 412ms')).toEqual(['pass:PASS', 'path:test/scan/pages.test.ts', 'unit:412ms']);
    expect(kinds('1 failed | 17 passed')).toEqual(['fail:1 failed', 'pass:17 passed']);
    expect(kinds('npx tsc --noEmit -p tsconfig.json')).toEqual(['flag:--noEmit', 'flag:-p', 'path:tsconfig.json']);
    expect(kinds('This and/or that, with 0 failed.')).toEqual(['pass:0 failed']);
  });
});
