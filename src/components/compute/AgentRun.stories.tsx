import { useEffect, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SplitPane } from '../layout/SplitPane';
import { VoiceHoldButton } from '../voice/VoiceHoldButton';
import { AgentRunTree } from './components/AgentRunTree';
import { ComputerLab, type LabInstructionTarget } from './components/ComputerLab';
import { ComputeProvider } from './context/ComputeContext';
import { fixtureRuntimeStatus } from './fixtures/computeFixture';
import { installMockShellSocket, mockShellUrl } from './fixtures/mockShell';
import { agentRunEventSource, type AgentRunEvent, type AgentRunNode } from './lib/agentRun';
import type { ComputeClient } from './lib/computeClient';
import { agentRunPane, type LabView } from './lib/labView';
import type { Computer } from './types';

// An invented run: four agents on ONE computer, so a pane is an agent, not a box.
const BOX: Computer = { id: 'box-1', label: 'box-1', sessionId: 'story-session-of-one-computer-000001', createdAt: '2026-01-05T09:00:00Z', status: 'running' };
const at = (secondsAgo: number) => new Date(Date.now() - secondsAgo * 1000).toISOString();

const NODES: AgentRunNode[] = [
  { id: 'coordinator', parentId: null, kind: 'coordinator', name: 'coordinator', task: 'Move the shop to the new prices', state: 'running', startedAt: at(5160), tokens: 407_200, toolCalls: 212 },
  { id: 'catalog', parentId: 'coordinator', kind: 'agent', name: 'catalog-service', task: 'Price bands, currency rounding', state: 'running', startedAt: at(1339), tokens: 356_500, toolCalls: 46 },
  { id: 'checkout', parentId: 'coordinator', kind: 'agent', name: 'checkout', task: 'Totals, vouchers, tax lines', state: 'running', startedAt: at(1339), tokens: 267_700, toolCalls: 41 },
  { id: 'storefront', parentId: 'coordinator', kind: 'agent', name: 'storefront', task: 'Show both prices for a week', state: 'waiting', startedAt: at(1207), tokens: 297_800, toolCalls: 33 },
  { id: 'emails', parentId: 'coordinator', kind: 'agent', name: 'order-emails', task: 'Receipts and reminders', state: 'done', startedAt: at(1562), endedAt: at(420), tokens: 147_100, toolCalls: 28 },
  { id: 'reports', parentId: 'coordinator', kind: 'agent', name: 'sales-reports', task: 'Compare old and new prices', state: 'failed', startedAt: at(1568), endedAt: at(610), tokens: 251_700, toolCalls: 31 },
  { id: 'docs', parentId: 'coordinator', kind: 'agent', name: 'help-pages', task: 'Say what changed', state: 'queued' },
].map((n) => ({ model: 'claude-opus-5-6', machineId: BOX.id, ...n }) as AgentRunNode);

type Line = [secondsAgo: number, kind: 'tool' | 'result' | 'text' | 'state', tool: string, text: string, ok?: boolean];
const WORK: Record<string, Line[]> = {
  catalog: [
    [620, 'tool', 'Read', 'src/prices/bands.ts'], [619, 'result', 'Read', ''],
    [596, 'tool', 'Edit', 'src/prices/bands.ts'], [595, 'result', 'Edit', ''],
    [540, 'text', '', 'Bands round half up; the old code rounded each line and drifted by a cent on long orders.'],
    [500, 'tool', 'Write', 'test/prices/bands.test.ts'], [499, 'result', 'Write', ''],
    [470, 'tool', 'Bash', 'node node_modules/typescript/bin/tsc --noEmit -p tsconfig.json | head -30'],
    [402, 'result', 'Bash', "src/prices/convert.ts(72,22): error TS2304: Cannot find name 'CurrencyMismatch'.\nsrc/prices/convert.ts(73,92): error TS18046: 'err' is of type 'unknown'.\nExit code 1", false],
    [380, 'tool', 'Edit', 'src/prices/convert.ts'], [379, 'result', 'Edit', ''],
    [360, 'tool', 'Bash', 'node node_modules/vitest/vitest.mjs run --maxWorkers=2 --minWorkers=1 test/prices/bands.test.ts test/prices/convert.test.ts test/prices/rounding.test.ts test/orders/totals.test.ts'],
    [215, 'result', 'Bash', ' ✓ test/prices/bands.test.ts (18 tests) 212ms\n ✓ test/prices/rounding.test.ts (22 tests) 164ms\n × an order in two currencies > keeps each line in its own currency 125ms\n × an order in two currencies > converts the total once 243ms\nTest Files  1 failed | 3 passed (4)\n     Tests  2 failed | 63 passed (65)', false],
    [190, 'tool', 'Grep', 'convertLine\\('], [189, 'result', 'Grep', 'src/orders/totals.ts:41\nsrc/orders/totals.ts:88'],
    [60, 'tool', 'Bash', 'git diff --stat && node node_modules/vitest/vitest.mjs run test/orders/totals.test.ts'],
  ],
  checkout: [
    [500, 'tool', 'Read', 'src/checkout/total.ts'], [499, 'result', 'Read', ''],
    [430, 'tool', 'Edit', 'src/checkout/total.ts'], [428, 'result', 'Edit', ''],
    [300, 'tool', 'Bash', 'npm test -- voucher tax'], [240, 'result', 'Bash', 'Tests: 45 passed, 45 total'],
    [120, 'tool', 'Bash', 'for f in fixtures/orders/*.json; do node scripts/recount.mjs "$f" || echo "$f differs"; done | sort | uniq -c'],
  ],
  storefront: [
    [420, 'tool', 'Edit', 'src/product/PriceTag.tsx'], [419, 'result', 'Edit', ''],
    [180, 'text', '', 'Which price goes first while both are shown, the old one or the new one?'],
  ],
  emails: [
    [900, 'tool', 'Edit', 'templates/receipt.html'], [899, 'result', 'Edit', ''],
    [500, 'tool', 'Bash', 'node scripts/preview.mjs --all'], [430, 'result', 'Bash', '14 templates drawn\n0 differences from the reference\nwrote out/preview.html\nwrote out/index.json\nwrote out/summary.txt'],
    [425, 'text', '', 'All 14 emails read the new price table.'],
  ],
  reports: [
    [700, 'tool', 'Bash', 'python3 compare.py --from 2025-12-01'],
    [612, 'result', 'Bash', 'Traceback (most recent call last):\n  File "compare.py", line 88, in <module>\nMemoryError', false],
  ],
  coordinator: [[90, 'text', '', 'Four agents are working; storefront has a question for you.']],
};

const eventsOf = (id: string): AgentRunEvent[] => (WORK[id] ?? []).map(([ago, kind, tool, text, ok], seq) => ({
  nodeId: id, seq, at: at(ago), kind, ...(tool ? { tool } : {}), ...(kind === 'tool' ? { input: text } : { text }), ...(ok === false ? { ok } : {}),
}));
const EVENTS = Object.fromEntries(NODES.map((n) => [n.id, eventsOf(n.id)]));

/** Where an app would fetch the events and follow them live. */
const sourceOf = (id: string) => agentRunEventSource(id, (sink) => {
  const timer = setTimeout(() => { sink.connected(true); sink.events(EVENTS[id] ?? []); }, 0);
  return () => clearTimeout(timer);
});
const paneOf = (id: string, kindId = 'agent') => agentRunPane(NODES.find((n) => n.id === id)!, { events: sourceOf(id), kindId });

const client: ComputeClient = {
  getStatus: async () => fixtureRuntimeStatus,
  listComputers: async () => [BOX],
  createComputer: async () => BOX,
  adoptComputer: async () => {},
  renameComputer: async () => {},
  removeComputer: async () => {},
  stopSession: async () => {},
  runTask: async () => {},
  runCommand: async () => {},
  getShellUrl: async (sessionId, shellId) => mockShellUrl(sessionId, shellId),
  tail: () => ({ url: 'about:blank', withCredentials: false, headers: {} }),
};

interface RunProps {
  open: string[];
  /** The kind of the first pane. */
  kind?: 'agent' | 'shell' | 'tail' | 'logs';
  /** Start with the coordinator picked, which has no pane. */
  askCoordinator?: boolean;
  voice?: 'rest' | 'listening' | 'thinking' | 'speaking';
  heard?: string;
}

function RunBesideLab({ open, kind = 'agent', askCoordinator = false, voice = 'rest', heard = '' }: RunProps) {
  const [uninstall] = useState(() => installMockShellSocket());
  useEffect(() => uninstall, [uninstall]);
  const [view, setView] = useState<LabView>(() => ({
    panes: open.map((id, i) => paneOf(id, i === 0 ? kind : 'agent')), focusedPaneId: open[0] ?? null,
  }));
  const coordinator = NODES[0]!;
  const [target, setTarget] = useState<LabInstructionTarget | null>(askCoordinator ? { id: coordinator.id, label: coordinator.name } : null);
  const [text, setText] = useState(heard);
  const computers = useMemo(() => [BOX], []);
  const several = view.panes.length > 1;

  const pick = (node: AgentRunNode, { toggle }: { toggle: boolean }) => {
    if (node.kind === 'coordinator') { setTarget({ id: node.id, label: node.name }); return; }
    setTarget(null);
    setView((v) => {
      const shown = v.panes.some((p) => p.id === node.id);
      if (shown && !toggle) return { ...v, focusedPaneId: node.id };
      if (shown) return { ...v, panes: v.panes.filter((p) => p.id !== node.id) };
      const pane = paneOf(node.id);
      return { ...v, panes: toggle || v.panes.length > 1 ? [...v.panes, pane] : [pane], focusedPaneId: node.id };
    });
  };

  return (
    <SplitPane
      key={several ? 'several' : 'one'}
      className="h-[calc(100vh-3rem)] bg-surface"
      defaultRatio={several ? 0.3 : 0.56}
      dividerLabel="Resize agents and lab"
      primary={(
        <div className="h-full p-4">
          <AgentRunTree
            nodes={NODES}
            selectedId={target?.id ?? view.focusedPaneId ?? null}
            openIds={several ? view.panes.map((p) => p.id) : []}
            onSelect={pick}
          />
        </div>
      )}
      secondary={(
        <ComputeProvider client={client} computers={computers} useFixtures={false} pollIntervalMs={0} canManage>
          <ComputerLab
            open
            onClose={() => {}}
            variant="inline"
            appearance="workspace"
            single
            title={null}
            view={view}
            onViewChange={(next, change) => { setView(next); if (change.reason === 'focus') setTarget(null); }}
            agentLog="results"
            showUnknownFacts={false}
            showPaneMode={false}
            instructionTarget={target}
            instructionText={text}
            onInstructionTextChange={setText}
            instructionAccessory={(
              <VoiceHoldButton
                simulate
                state={voice}
                onHoldStart={() => setText('open all')}
                onHoldEnd={({ cancelled }) => {
                  setText('');
                  if (!cancelled) setView((v) => ({ ...v, panes: NODES.slice(1).map((n) => paneOf(n.id)) }));
                }}
              />
            )}
            onInstruct={async () => ({ delivered: 1 })}
            className="rounded-none border-0"
          />
        </ComputeProvider>
      )}
    />
  );
}

/**
 * The agents of a run beside the lab: the tree drives which panes are open and
 * which has the focus, and the lab reports what a person does in it. Every
 * pane here runs on the same computer. Hold the wave to "say" *open all*.
 */
const meta = {
  title: 'Compute/AgentRun',
  component: RunBesideLab,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof RunBesideLab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneAgent: Story = { args: { open: ['catalog'] } };
export const FourAgents: Story = { args: { open: ['catalog', 'checkout', 'emails', 'reports'] } };
export const ShellOnOne: Story = { args: { open: ['catalog', 'checkout', 'emails', 'reports'], kind: 'shell' } };
/** More than four: each pane keeps a readable height and the field scrolls. */
export const AllAgents: Story = { args: { open: ['catalog', 'checkout', 'storefront', 'emails', 'reports', 'docs'] } };
export const Activity: Story = { args: { open: ['catalog', 'reports'], kind: 'tail' } };
export const Logs: Story = { args: { open: ['reports'], kind: 'logs' } };
/** The coordinator has no pane: the instruction line is aimed at it, and spoken words appear there as they are heard. */
export const AskingTheCoordinator: Story = {
  args: { open: ['catalog'], askCoordinator: true, voice: 'listening', heard: 'how far are the prices' },
};
export const NothingOpen: Story = { args: { open: [] } };

/** The tree alone, in both widths. */
export const Tree: Story = {
  args: { open: [] },
  render: () => (
    <div className="flex flex-wrap items-start gap-8 p-6 bg-surface">
      <div className="w-[46rem]"><AgentRunTree nodes={NODES} selectedId="catalog" openIds={['catalog', 'emails']} label="Wide" /></div>
      <div className="w-[21rem]"><AgentRunTree nodes={NODES} selectedId="catalog" openIds={['catalog', 'emails']} label="Narrow" /></div>
    </div>
  ),
};
