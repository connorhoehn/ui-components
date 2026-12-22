import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AgentRunTree } from '../components/AgentRunTree';
import { ComputerLab, type ComputerLabProps } from '../components/ComputerLab';
import { ComputeProvider } from '../context/ComputeContext';
import { fixtureRuntimeStatus } from '../fixtures/computeFixture';
import { agentRunEventSource, type AgentOutput, type AgentRunEvent, type AgentRunNode } from '../lib/agentRun';
import type { ComputeClient } from '../lib/computeClient';
import { agentOutputPane, agentRunPane, openBeside, treeForView, viewRows, type LabPaneSpec, type LabView } from '../lib/labView';
import { layoutRects } from '../lib/paneTree';
import type { Computer } from '../types';

const BOX: Computer = { id: 'box', label: 'box', sessionId: 's'.repeat(40), createdAt: '2026-01-05T09:00:00Z', status: 'running' };
const client = {
  getStatus: async () => fixtureRuntimeStatus, listComputers: async () => [BOX],
  tail: () => ({ url: '/tail', withCredentials: false, headers: {} }),
} as unknown as ComputeClient;
const PAGE: AgentOutput = { id: 'p1', kind: 'page', title: 'Read latency', url: '/outputs/p1', version: 1 };
const IMAGES: AgentOutput[] = [
  { id: 'i1', kind: 'image', title: 'Before', url: '/outputs/i1', updatedAt: '2026-01-05T09:00:00Z' },
  { id: 'i2', kind: 'image', title: 'After', url: '/outputs/i2', updatedAt: '2026-01-05T09:05:00Z' },
];
const REPORT: AgentOutput = { id: 'r1', kind: 'report', title: 'What changed', version: 1 };
const node = (id: string, more: Partial<AgentRunNode> = {}): AgentRunNode => ({ id, parentId: 'top', kind: 'agent', name: id, state: 'running', machineId: 'box', ...more });
const TOP = node('top', { parentId: null, kind: 'coordinator', name: 'coordinator', number: 0 });
const events = (id: string, more: Partial<AgentRunEvent>[] = []) => agentRunEventSource(id, (sink) => {
  sink.connected(true);
  sink.events(more.map((e, i) => ({ nodeId: id, seq: i, at: '2026-01-05T09:01:00Z', kind: 'text', text: '', ...e })));
  return () => {};
});
const lab = (view: LabView, props: Partial<ComputerLabProps> = {}) => (
  <ComputeProvider client={client} computers={[BOX]} useFixtures={false} canManage pollIntervalMs={0}>
    <ComputerLab open onClose={() => {}} variant="inline" appearance="workspace" single view={view} paneHeader="compact" instructionBar={false} {...props} />
  </ComputeProvider>
);
beforeEach(() => localStorage.clear());

describe('a coordinator with a prompt', () => {
  const VIEW: LabView = {
    panes: [
      agentRunPane(TOP, { events: events('top', [{ kind: 'said', text: 'start two' }, { text: '2 is started.' }]), prompt: true }),
      agentRunPane(node('two', { number: 2 }), { events: events('two') }),
    ],
  };
  const prompt = () => screen.getByRole('textbox', { name: 'Prompt for coordinator' });

  it('has the one prompt, shows the owner\'s line, and sends a line with its pane', async () => {
    const onInstruct = vi.fn(async () => ({ delivered: 1 }));
    render(lab(VIEW, { onInstruct }));
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
    expect(screen.queryByTestId('lab-instruction-toggle')).toBeNull();
    expect(screen.getByText('start two').closest('li')).toHaveAttribute('data-step-kind', 'said');
    fireEvent.keyDown(document.body, { key: '/' });
    expect(prompt()).toHaveFocus();
    fireEvent.change(prompt(), { target: { value: ' ask two how far it is ' } });
    fireEvent.keyDown(prompt(), { key: 'Enter' });
    await waitFor(() => expect(prompt()).toHaveValue(''));
    expect(onInstruct).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ text: 'ask two how far it is', pane: expect.objectContaining({ id: 'top' }) }));
    fireEvent.keyDown(prompt(), { key: 'ArrowUp' });
    expect(prompt()).toHaveValue('ask two how far it is');
    fireEvent.keyDown(prompt(), { key: 'ArrowDown' });
    expect(prompt()).toHaveValue('');
  });

  it('keeps what was not taken and says why, once by a refusal and once by a failure', async () => {
    const onInstruct = vi.fn<NonNullable<ComputerLabProps['onInstruct']>>().mockResolvedValueOnce({ delivered: 0, detail: 'The run has ended.' }).mockRejectedValueOnce(new Error('No permission.'));
    render(lab(VIEW, { onInstruct }));
    fireEvent.change(prompt(), { target: { value: 'go on' } });
    fireEvent.keyDown(prompt(), { key: 'Enter' });
    expect(await screen.findByRole('alert')).toHaveTextContent('The run has ended.');
    fireEvent.keyDown(prompt(), { key: 'Enter' });
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('No permission.'));
    expect(prompt()).toHaveValue('go on');
  });

  it('lets go of the keyboard on Escape without leaving the lab', () => {
    const onClose = vi.fn();
    render(lab(VIEW, { onClose }));
    act(() => prompt().focus());
    fireEvent.keyDown(prompt(), { key: 'Escape' });
    expect(prompt()).not.toHaveFocus();
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('the lead arrangement', () => {
  const pane = (id: string, more: Partial<LabPaneSpec> = {}): LabPaneSpec => ({ id, computerId: 'box', ...more });
  const rects = (view: LabView) => Object.fromEntries(layoutRects(treeForView(view, null)!).map((r) => [r.id, r]));

  it('has the first pane large, and a preview in its agent\'s row, twice as high', () => {
    const view: LabView = { arrangement: 'lead', panes: [pane('top'), pane('a'), pane('b'), pane('b:page', { beside: 'b' }), pane('c')] };
    const at = rects(view);
    expect(at['top']).toMatchObject({ x: 0, y: 0, height: 1 });
    expect(at['top']!.width).toBeGreaterThan(0.4);
    expect(at['b:page']!.y).toBeCloseTo(at['b']!.y);
    expect(at['b:page']!.x).toBeGreaterThan(at['b']!.x);
    expect(at['b']!.height).toBeCloseTo(at['a']!.height * 2);
    expect(viewRows('lead', 5, view)).toBe(4);
  });

  it('stands more than four agents two to a row', () => {
    const view: LabView = { arrangement: 'lead', panes: ['top', 'a', 'b', 'c', 'd', 'e'].map((id) => pane(id)) };
    expect(rects(view)['b']!.y).toBeCloseTo(rects(view)['a']!.y);
    expect(viewRows('lead', 6, view)).toBe(3);
  });
});

describe('what an agent made', () => {
  const MAKER = node('two', { number: 2, outputs: [PAGE, ...IMAGES, REPORT] });
  const open = (kind: AgentOutput['kind'], options = {}, maker = MAKER): LabView => openBeside({ panes: [agentRunPane(maker, { events: events('two') })] }, agentOutputPane(maker, kind, options));

  it('is a mark on the row and on the pane, with a count, and none where there is nothing', () => {
    const onOpenOutput = vi.fn();
    const onSelect = vi.fn();
    render(<AgentRunTree nodes={[TOP, MAKER, node('three', { outputs: [] })]} onOpenOutput={onOpenOutput} onSelect={onSelect} />);
    expect(screen.getAllByTestId('agent-outputs')).toHaveLength(1);
    expect(screen.getByRole('treeitem', { name: /1 page, 2 images, 1 report/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Show 2 images of two' }));
    expect(onOpenOutput).toHaveBeenCalledExactlyOnceWith(MAKER, 'image');
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('pulses for a new one only, not for what was there or for a new version', () => {
    const tree = (outputs: AgentOutput[]) => <AgentRunTree nodes={[node('two', { outputs })]} onOpenOutput={() => {}} />;
    const { rerender, container } = render(tree([PAGE]));
    rerender(tree([{ ...PAGE, version: 2 }]));
    expect(container.querySelector('[data-new]')).toBeNull();
    const button = screen.getByRole('button', { name: 'Show the page of two' });
    rerender(tree([PAGE, { ...PAGE, id: 'p2' }]));
    expect(container.querySelectorAll('[data-new]')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Show 2 pages of two' })).toBe(button);
  });

  it('opens right after its agent, in focus, and only once', () => {
    const view: LabView = { panes: [agentRunPane(MAKER), agentRunPane(node('three'))] };
    const once = openBeside(view, agentOutputPane(MAKER, 'page'));
    expect(once.panes.map((p) => p.id)).toEqual(['two', 'two:page', 'three']);
    expect(once.focusedPaneId).toBe('two:page');
    expect(openBeside(once, agentOutputPane(MAKER, 'page')).panes).toHaveLength(3);
  });

  it('shows a page in a frame that can only run scripts, and swaps it when the next one has loaded', () => {
    const { rerender } = render(lab(open('page')));
    const frames = () => screen.getAllByTestId('preview-page');
    const [first] = frames();
    expect(first).toHaveAttribute('sandbox', 'allow-scripts');
    expect(first).toHaveAttribute('referrerpolicy', 'no-referrer');
    fireEvent.load(first!);
    rerender(lab(open('page', {}, { ...MAKER, outputs: [{ ...PAGE, version: 2 }] })));
    expect(frames()).toHaveLength(2);
    expect(frames()[0]).toBe(first);
    fireEvent.load(frames()[1]!);
    expect(frames()).toHaveLength(1);
    expect(frames()[0]).not.toBe(first);
    fireEvent.click(screen.getByRole('button', { name: 'Reload Read latency' }));
    expect(frames()).toHaveLength(2);
  });

  it('never frames a script address, and offers a tab only where the host gave one', () => {
    const { rerender } = render(lab(open('page', {}, { ...MAKER, outputs: [{ ...PAGE, url: 'javascript:alert(1)', openUrl: 'javascript:alert(1)' }] })));
    expect(screen.queryByTestId('preview-page')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    rerender(lab(open('page')));
    expect(screen.queryByRole('link')).toBeNull();
    rerender(lab(open('page', {}, { ...MAKER, outputs: [{ ...PAGE, openUrl: '/outputs/p1/tab' }] })));
    const link = screen.getByRole('link', { name: 'Open Read latency in a browser tab' });
    expect(link).toHaveAttribute('href', '/outputs/p1/tab');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows the newest image with the earlier ones as a strip, and is named after the one shown', () => {
    const onOutputChange = vi.fn();
    render(lab(open('image', { onOutputChange })));
    const pane = screen.getByRole('region', { name: /^Preview · After/ });
    expect(within(pane).getByRole('img')).toHaveAttribute('src', '/outputs/i2');
    fireEvent.click(within(pane).getByRole('button', { name: /^Before/ }));
    expect(within(pane).getByRole('img')).toHaveAttribute('src', '/outputs/i1');
    expect(onOutputChange).toHaveBeenLastCalledWith('i1');
    fireEvent.click(within(pane).getByRole('button', { name: /^After/ }));
    expect(onOutputChange).toHaveBeenLastCalledWith(null);
  });

  it('renders a report as a document, with no HTML of its own and no image fetched', async () => {
    const load = vi.fn(async () => '# Kept\n\n<b id="raw">raw</b> ![chart](https://example.com/x.png)');
    const { rerender, container } = render(lab(open('report', { load })));
    expect(await screen.findByRole('heading', { name: 'Kept' })).toBeInTheDocument();
    expect(container.querySelector('#raw, img')).toBeNull();
    // (StrictMode mounts twice.)
    const before = load.mock.calls.length;
    // The same version again is not read again.
    rerender(lab(open('report', { load: () => load() })));
    expect(load).toHaveBeenCalledTimes(before);
    load.mockRejectedValueOnce(new Error('gone'));
    rerender(lab(open('report', { load }, { ...MAKER, outputs: [{ ...REPORT, version: 2 }] })));
    expect(await screen.findByRole('alert')).toHaveTextContent('The newer version did not load.');
    expect(screen.getByRole('heading', { name: 'Kept' })).toBeInTheDocument();
  });

  it('takes no shell', () => {
    const view = open('page');
    render(lab({ ...view, panes: view.panes.map((p) => ({ ...p, prompt: p.id === 'two' })) }));
    expect(screen.queryByTestId('lab-shell-count')).toBeNull();
  });
});
