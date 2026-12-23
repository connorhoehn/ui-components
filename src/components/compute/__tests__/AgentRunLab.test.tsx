import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComputeProvider } from '../context/ComputeContext';
import { ComputerLab, type ComputerLabProps } from '../components/ComputerLab';
import { fixtureRuntimeStatus } from '../fixtures/computeFixture';
import { appendTailFrame } from '../hooks/useComputeTail';
import type { TaskStep } from '../hooks/useComputeTask';
import {
  agentRunEventSource, agentRunFrame, type AgentRunEvent, type AgentRunEventSink, type AgentRunNode,
} from '../lib/agentRun';
import type { ComputeClient } from '../lib/computeClient';
import { agentRunPane, treeForView, type LabView, type LabViewChange } from '../lib/labView';
import { listLeaves } from '../lib/paneTree';
import { LAB_LAYOUT_STORAGE_KEY } from '../lib/storage';
import type { Computer } from '../types';

const BOX: Computer = { id: 'box', label: 'box', sessionId: 's'.repeat(40), createdAt: '2026-01-05T09:00:00Z', status: 'running', spendUsd: 9 };
const client = {
  getStatus: async () => fixtureRuntimeStatus,
  listComputers: async () => [BOX],
  runTask: vi.fn(async () => {}),
  getShellUrl: async () => ({ url: 'wss://example/shell' }),
  tail: () => ({ url: '/tail', withCredentials: false, headers: {} }),
} as unknown as ComputeClient;

const node = (id: string, more: Partial<AgentRunNode> = {}): AgentRunNode => ({
  id, parentId: 'c', kind: 'agent', name: `agent ${id}`, state: 'running', startedAt: '2026-01-05T09:00:00Z', machineId: 'box', model: 'claude-opus-5-6', ...more,
});
const AT = '2026-01-05T09:01:00Z';
const event = (nodeId: string, seq: number, e: Partial<AgentRunEvent>): AgentRunEvent => ({ nodeId, seq, at: AT, kind: 'text', ...e });
const sinks = new Map<string, AgentRunEventSink>();
const started = vi.fn();
const source = (id: string, events: AgentRunEvent[]) => agentRunEventSource(id, (sink) => {
  started(id);
  sinks.set(id, sink);
  sink.connected(true);
  sink.events(events);
  return () => { sinks.delete(id); };
});
const pane = (id: string, kindId = 'agent', more: Partial<AgentRunNode> = {}) => agentRunPane(node(id, more), {
  kindId, events: source(id, [event(id, 1, { text: `words of ${id}` })]),
});

const changes = vi.fn<(view: LabView, change: LabViewChange) => void>();
const notices = vi.fn();
function Lab({ start, ...props }: { start: LabView } & Partial<ComputerLabProps>) {
  const [view, setView] = useState(start);
  return (
    <>
      <button type="button" onClick={() => setView((v) => ({ ...v, focusedPaneId: 'b' }))}>focus b</button>
      <button type="button" onClick={() => setView((v) => ({ ...v, panes: [v.panes[0]!] }))}>only first</button>
      <ComputeProvider client={client} computers={[BOX]} useFixtures={false} canManage pollIntervalMs={0} onNotify={notices}>
        <ComputerLab
          open onClose={() => {}} variant="inline" appearance="workspace" single
          view={view}
          onViewChange={(next, change) => { changes(next, change); setView(next); }}
          {...props}
        />
      </ComputeProvider>
    </>
  );
}
const panes = () => screen.getAllByTestId('lab-pane');
const last = () => changes.mock.lastCall!;

beforeEach(() => { localStorage.clear(); changes.mockClear(); started.mockClear(); sinks.clear(); });

describe('ComputerLab with a host-held view', () => {
  it('shows a pane per agent of one computer, each with its own events, name and numbers', () => {
    render(<Lab start={{ panes: [pane('a'), pane('b', 'agent', { state: 'done' })] }} />);
    const [a, b] = panes();
    expect(a).toHaveTextContent('words of a');
    expect(a).not.toHaveTextContent('words of b');
    expect(b).toHaveTextContent('agent b');
    expect(within(b!).getByTestId('lab-pane-status')).toHaveTextContent('Done');
    // Nine dollars were spent on the box, not by this agent.
    expect(a).not.toHaveTextContent('$9');
  });

  it('neither reads nor writes the saved layout', () => {
    localStorage.setItem(LAB_LAYOUT_STORAGE_KEY, 'kept');
    render(<Lab start={{ panes: [pane('a')] }} />);
    expect(localStorage.getItem(LAB_LAYOUT_STORAGE_KEY)).toBe('kept');
  });

  it('reports a focus, a close, an expand and an arrangement, and follows the host', () => {
    render(<Lab start={{ panes: [pane('a'), pane('b'), pane('c')], focusedPaneId: 'a' }} />);
    fireEvent.mouseDown(panes()[1]!);
    expect(last()[1]).toEqual({ reason: 'focus', paneId: 'b' });
    fireEvent.click(screen.getByRole('button', { name: 'Expand agent c' }));
    expect(last()).toEqual([expect.objectContaining({ expandedPaneId: 'c', focusedPaneId: 'c' }), { reason: 'expand', paneId: 'c' }]);
    fireEvent.click(screen.getByTestId('lab-arrange-rows'));
    expect(last()[0]).toMatchObject({ arrangement: 'rows', expandedPaneId: null });
    fireEvent.click(screen.getByRole('button', { name: 'Close pane agent b' }));
    expect(last()[1]).toEqual({ reason: 'close', paneId: 'b' });
    expect(last()[0].panes.map((p) => p.id)).toEqual(['a', 'c']);
    expect(last()[0].arrangement).toBe('rows');
    fireEvent.click(screen.getByText('only first'));
    expect(panes()).toHaveLength(1);
  });

  it('keeps a pane mounted while others open, close and cover it', () => {
    render(<Lab start={{ panes: [pane('a'), pane('b'), pane('c')] }} />);
    expect(sinks.size).toBe(3);
    started.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Expand agent b' }));
    fireEvent.click(screen.getByTestId('lab-zoom'));
    fireEvent.click(screen.getByRole('button', { name: 'Close pane agent b' }));
    expect(started).not.toHaveBeenCalled();
    expect([...sinks.keys()]).toEqual(['a', 'c']);
  });

  it('adds a pane for the same agent under an id of its own', () => {
    render(<Lab start={{ panes: [pane('a')] }} />);
    fireEvent.click(screen.getByTestId('lab-add-pane'));
    const [view, change] = last();
    expect(change.reason).toBe('add');
    expect(view.panes).toHaveLength(2);
    expect(view.panes[1]).toMatchObject({ computerId: 'box', kindId: 'agent', subject: { name: 'agent a' } });
    expect(view.panes[1]!.id).not.toBe('a');
    expect(view.arrangement ?? 'grid').toBe('grid');
  });

  it('leaves the keyboard where it is when the host moves the focus', async () => {
    render(<Lab start={{ panes: [pane('a'), pane('b')] }} />);
    const outside = screen.getByText('focus b');
    outside.focus();
    fireEvent.click(outside);
    expect(panes()[1]).toHaveAttribute('data-active');
    await act(() => new Promise((r) => { setTimeout(r, 40); }));
    expect(outside).toHaveFocus();
  });

  it('offers no shell to an agent without a computer, and says when nothing is open', () => {
    const { unmount } = render(<Lab start={{ panes: [pane('a', 'shell', { machineId: null })] }} />);
    expect(screen.getByTestId('lab-shell-count')).toHaveTextContent('0 / 8');
    expect(panes()[0]).toHaveTextContent('agent a');
    unmount();
    render(<Lab start={{ panes: [] }} emptyPanes={<p>Pick an agent</p>} />);
    expect(screen.getByText('Pick an agent')).toBeInTheDocument();
  });
});

describe('ComputerLab pane facts and instruction line', () => {
  it('leaves out the dash for a cost and the word on watching only when asked', () => {
    const { unmount } = render(<Lab start={{ panes: [pane('a')] }} />);
    expect(screen.getByTestId('lab-pane-meta')).toHaveTextContent('$—');
    expect(screen.getByTestId('lab-pane-meta')).toHaveTextContent(/watching/i);
    unmount();
    render(<Lab start={{ panes: [pane('a'), pane('b', 'shell')] }} showUnknownFacts={false} showPaneMode={false} />);
    const [a, b] = screen.getAllByTestId('lab-pane-meta');
    expect(a!.textContent).not.toMatch(/\$|watching/i);
    expect(b).toHaveTextContent(/pty/i);
  });

  it('shows words the host holds and a control beside Send', () => {
    const onText = vi.fn();
    render(<Lab start={{ panes: [pane('a')] }} instructionText="open all" onInstructionTextChange={onText} instructionAccessory={<button type="button">Talk</button>} />);
    const line = screen.getByRole('textbox', { name: 'Instruction' });
    expect(line).toHaveValue('open all');
    fireEvent.change(line, { target: { value: 'open all of them' } });
    expect(onText).toHaveBeenCalledWith('open all of them');
    expect(line).toHaveValue('open all');
    expect(within(screen.getByTestId('lab-instruction-bar')).getByText('Talk')).toBeInTheDocument();
  });

  it('sends to the pane, and to a target that has none', async () => {
    const onInstruct = vi.fn(async () => {});
    const start = { panes: [pane('a'), pane('b')] };
    const { unmount } = render(<Lab start={start} onInstruct={onInstruct} />);
    const say = () => {
      const line = screen.getByRole('textbox', { name: 'Instruction' });
      fireEvent.change(line, { target: { value: 'hurry' } });
      fireEvent.keyDown(line, { key: 'Enter' });
    };
    expect(screen.getByPlaceholderText(/Instruction for agent a/)).toBeInTheDocument();
    say();
    await waitFor(() => expect(onInstruct).toHaveBeenCalledWith({
      text: 'hurry', computers: [BOX], scope: 'focused', pane: expect.objectContaining({ id: 'a' }),
    }));
    unmount();

    render(<Lab start={start} onInstruct={onInstruct} instructionTarget={{ id: 'c', label: 'coordinator' }} />);
    expect(screen.getByPlaceholderText(/Instruction for coordinator/)).toBeInTheDocument();
    expect(panes().some((p) => p.hasAttribute('data-active'))).toBe(false);
    say();
    await waitFor(() => expect(onInstruct).toHaveBeenLastCalledWith({
      text: 'hurry', computers: [], scope: 'focused', target: { id: 'c', label: 'coordinator' },
    }));
    // The pane that already had the focus is still a pick.
    fireEvent.mouseDown(panes()[0]!);
    expect(last()[1]).toEqual({ reason: 'focus', paneId: 'a' });
  });

  it('adds no notice when the host has announced the outcome', async () => {
    const start = { panes: [pane('a')] };
    const say = () => {
      const line = screen.getByRole('textbox', { name: 'Instruction' });
      fireEvent.change(line, { target: { value: 'hurry' } });
      fireEvent.keyDown(line, { key: 'Enter' });
    };
    const { unmount } = render(<Lab start={start} onInstruct={async () => ({ delivered: 0 })} />);
    say();
    await waitFor(() => expect(notices).toHaveBeenCalledWith(expect.objectContaining({ tone: 'error' })));
    unmount();
    notices.mockClear();
    const refused = vi.fn(async () => ({ delivered: 0, announced: true }));
    render(<Lab start={start} onInstruct={refused} />);
    say();
    await waitFor(() => expect(refused).toHaveBeenCalled());
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Instruction' })).toHaveValue('hurry'));
    expect(notices).not.toHaveBeenCalled();
  });

  it("answers an agent's question through the host with its pane", async () => {
    const onInstruct = vi.fn(async () => {});
    render(<Lab start={{ panes: [pane('a', 'agent', { state: 'waiting', machineId: null })] }} onInstruct={onInstruct} />);
    fireEvent.change(screen.getByTestId('agent-pane-reply'), { target: { value: 'the old one' } });
    fireEvent.click(screen.getByTestId('agent-pane-reply-send'));
    await waitFor(() => expect(onInstruct).toHaveBeenCalledWith(expect.objectContaining({
      text: 'the old one', computers: [], pane: expect.objectContaining({ id: 'a' }),
    })));
  });
});

describe('agentLog="results"', () => {
  const long = `node run.mjs ${'--flag '.repeat(40)}end`;
  const work: AgentRunEvent[] = [
    event('a', 1, { kind: 'tool', tool: 'Bash', input: long }),
    event('a', 2, { kind: 'result', tool: 'Bash', ok: false, text: 'one\ntwo\nthree\nfour\nfive\nExit code 1' }),
    event('a', 3, { kind: 'tool', tool: 'Read', input: { file_path: 'a.ts' }, callId: 'r1' }),
    event('a', 4, { kind: 'tool', tool: 'Read', input: { file_path: 'b.ts' }, callId: 'r2' }),
    event('a', 5, { kind: 'result', callId: 'r2', text: 'b' }),
  ];
  const start = { panes: [agentRunPane(node('a'), { events: source('a', work) })] };
  const calls = () => [...document.querySelectorAll('[data-call-state]')].map((el) => el.getAttribute('data-call-state'));

  it('keeps output, marks each call by its own result, and opens a command whole', () => {
    render(<Lab start={start} agentLog="results" />);
    expect(calls()).toEqual(['failed', 'running', 'done']);
    expect(screen.getByTestId('agent-pane-tally')).toHaveTextContent('2 done · 1 running');
    const output = screen.getAllByTestId('agent-log-output')[0]!;
    expect(output).toHaveAttribute('data-ok', 'false');
    expect(output).toHaveTextContent('… 2 more lines');
    expect(output).toHaveTextContent('Exit code 1');
    expect(output).not.toHaveTextContent('two');
    const row = screen.getByRole('button', { name: /failed:\s*Bash/ });
    fireEvent.click(row);
    expect(row).toHaveAttribute('aria-expanded', 'true');
    expect(row).toHaveTextContent('--flag end');
    expect(screen.getAllByTestId('agent-log-output')[0]).toHaveTextContent('two');
  });

  it('takes later events live and drops repeats', () => {
    render(<Lab start={start} agentLog="results" />);
    act(() => sinks.get('a')!.events([...work, event('a', 6, { kind: 'result', callId: 'r1', text: '' })]));
    expect(calls()).toEqual(['failed', 'done', 'done']);
  });

  it('is off by default: calls alone, as before', () => {
    render(<Lab start={start} />);
    expect(calls()).toEqual([]);
    expect(screen.queryByTestId('agent-log-output')).toBeNull();
  });

  it('pairs a result without an id with the oldest open call of its tool', () => {
    const steps = work.slice(0, 2).reduce<TaskStep[]>((list, e) => appendTailFrame(list, agentRunFrame(e), 1), []);
    expect(steps).toHaveLength(1);
    expect(steps[0]).toMatchObject({ full: long.trim(), outcome: { ok: false } });
  });
});

describe('treeForView', () => {
  const view = (ids: string[], more: Partial<LabView> = {}): LabView => ({ panes: ids.map((id) => ({ id })), ...more });
  it('puts panes two across, an odd last one alone', () => {
    expect(treeForView(view(['a', 'b', 'c']), null)).toMatchObject({
      direction: 'column', a: { direction: 'row', a: { id: 'a' }, b: { id: 'b' } }, b: { id: 'c' },
    });
    expect(treeForView(view([]), null)).toBeNull();
  });
  it("keeps a person's own splits and fits panes in and out of them", () => {
    const root = treeForView(view(['a', 'b'], { arrangement: 'columns' }), null)!;
    const next = treeForView(view(['a', 'd'], { arrangement: 'custom' }), { root, arrangement: 'custom' })!;
    expect(listLeaves(next).map((l) => l.id)).toEqual(['a', 'd']);
  });
});
