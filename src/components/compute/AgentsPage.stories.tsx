import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BookOpenIcon } from '../ui/Icons';
import { IconButton } from '../ui/IconButton';
import { SplitPane } from '../layout/SplitPane';
import { VoiceOverlay } from '../voice/VoiceOverlay';
import { simulateVoiceLevel, type VoiceWaveState } from '../voice/voiceWaveEngine';
import { AgentRunProgress } from './components/AgentRunProgress';
import { AgentRunTree } from './components/AgentRunTree';
import { ComputerLab } from './components/ComputerLab';
import { ComputeProvider } from './context/ComputeContext';
import { fixtureRuntimeStatus } from './fixtures/computeFixture';
import { installMockShellSocket, mockShellUrl } from './fixtures/mockShell';
import { agentRunEventSource, type AgentCriterion, type AgentCriterionStep, type AgentPulse, type AgentRunEvent, type AgentRunNode, type AgentStepId } from './lib/agentRun';
import type { ComputeClient } from './lib/computeClient';
import { agentRunPane, type LabView } from './lib/labView';
import type { Computer } from './types';

// An invented run on one work item of one repository, a small item store.
const BOX: Computer = { id: 'box-1', label: 'box-1', sessionId: 'story-session-of-one-computer-000001', createdAt: '2026-01-05T09:00:00Z', status: 'running' };
const START = Date.now();
const at = (secondsAgo: number) => new Date(START - secondsAgo * 1000).toISOString();

const step = (id: AgentStepId, state: AgentCriterionStep['state'], detail?: string, from?: number, to?: number): AgentCriterionStep => ({
  id, label: { design: 'Design', develop: 'Develop', test: 'Test', finish: 'Finish' }[id], state,
  ...(detail ? { detail } : {}), ...(from ? { startedAt: at(from) } : {}), ...(to ? { endedAt: at(to) } : {}),
});
const CRITERIA: AgentCriterion[] = [
  { id: 'c1', title: 'A page never repeats or skips an item', state: 'met', steps: [
    step('design', 'done', 'read the cursor code', 4900, 4360), step('develop', 'done', 'cursor holds the last key', 4360, 1700),
    step('test', 'done', '33 passed', 1700, 760), step('finish', 'done', 'merged', 760, 610)] },
  { id: 'c2', title: 'Compaction keeps every live item', state: 'working', steps: [
    step('design', 'done', 'read the log format', 4339, 3859), step('develop', 'done', 'merge keeps items written meanwhile', 3859, 1399),
    step('test', 'current', '18 passing, the real log is next', 1399), step('finish', 'todo')] },
  { id: 'c3', title: 'Two writers cannot both win a conditional put', state: 'met', step: 'finish' },
  { id: 'c4', title: 'A backup restores into an empty table', state: 'working', steps: [
    step('design', 'done', 'manifest first, then segments', 3562, 2900), step('develop', 'current', 'editing restore.ts', 2900), step('test', 'todo'), step('finish', 'todo')] },
  { id: 'c5', title: 'p99 read stays under 12 ms at 2k requests a second', state: 'failed', steps: [
    step('design', 'done', 'steady load, one table', 1568, 1300), step('develop', 'done', '64 KB blocks', 1300, 500), step('test', 'current', 'p99 18.4 ms', 500), step('finish', 'todo')] },
];
const NODES: AgentRunNode[] = ([
  { id: 'coordinator', parentId: null, kind: 'coordinator', name: 'coordinator', state: 'running', startedAt: at(5160), tokens: 407_200 },
  { id: 'pages', number: 1, criterionId: 'c1', name: 'pagination', state: 'done', startedAt: at(4900), endedAt: at(610), tokens: 356_500 },
  { id: 'compaction', number: 2, criterionId: 'c2', name: 'compaction', state: 'waiting', startedAt: at(4339), tokens: 267_700, waiting: { kind: 'approval', text: 'node scripts/compact.mjs --table orders --drop-segments' } },
  { id: 'writes', number: 3, criterionId: 'c3', name: 'conditional-writes', state: 'done', startedAt: at(4207), endedAt: at(420), tokens: 297_800 },
  { id: 'backup', number: 4, criterionId: 'c4', name: 'backup', state: 'running', startedAt: at(3562), tokens: 147_100 },
  { id: 'bench', number: 5, criterionId: 'c5', name: 'benchmarks', state: 'running', fact: 'p99 at 18.4 ms', startedAt: at(1568), tokens: 251_700 },
] as Partial<AgentRunNode>[]).map((n) => ({ parentId: 'coordinator', kind: 'agent', model: 'claude-sonnet-5', machineId: BOX.id, ...n }) as AgentRunNode);

type Line = [kind: 'tool' | 'result' | 'text', tool: string, text: string, ok?: boolean];
const WORK: Record<string, Line[]> = {
  pages: [
    ['tool', 'Read', 'src/store/scan/cursor.ts'], ['result', 'Read', ''],
    ['text', '', 'The cursor holds an offset. A delete behind it moves every later item up one, so a page skips.'],
    ['tool', 'Edit', 'src/store/scan/cursor.ts'], ['result', 'Edit', ''],
    ['tool', 'Bash', 'npx vitest run test/scan --maxWorkers=2'],
    ['result', 'Bash', 'PASS test/scan/pages.test.ts (24 tests) 412ms\nPASS test/scan/deletes.test.ts (9 tests) 188ms\n33 passed, 0 failed'],
    ['text', '', 'The cursor now holds the last key. The check passed.'],
  ],
  compaction: [
    ['tool', 'Grep', 'liveKeys src/store/log'], ['result', 'Grep', 'src/store/log/compact.ts:41\nsrc/store/log/compact.ts:88'],
    ['tool', 'Edit', 'src/store/log/compact.ts'], ['result', 'Edit', ''],
    ['tool', 'Bash', 'npx vitest run test/durability/compaction.test.ts'],
    ['result', 'Bash', 'FAIL test/durability/compaction.test.ts\n× keeps an item written during the merge 96ms\n1 failed | 17 passed (18)', false],
    ['tool', 'Edit', 'src/store/log/merge.ts'], ['result', 'Edit', ''],
    ['tool', 'Bash', 'npx vitest run test/durability/compaction.test.ts'],
    ['result', 'Bash', 'PASS test/durability/compaction.test.ts (18 tests) 1.2s\n18 passed'],
    ['text', '', 'Next is the real log: the old segments go once the merge is whole.'],
  ],
  writes: [
    ['tool', 'Read', 'src/store/put/condition.ts'], ['result', 'Read', ''],
    ['tool', 'Edit', 'src/store/put/condition.ts'], ['result', 'Edit', ''],
    ['tool', 'Bash', 'node test/race.mjs --writers 64'],
    ['result', 'Bash', '64 writers, 1 winner, 63 refused\nPASS test/race.mjs 2.8s'],
    ['text', '', 'One winner in 500 rounds.'],
  ],
  backup: [
    ['tool', 'Read', 'src/backup/stream.ts'], ['result', 'Read', ''],
    ['text', '', 'A restore reads the manifest first, then each segment in order.'],
    ['tool', 'Write', 'src/backup/restore.ts'], ['result', 'Write', ''],
    ['tool', 'Bash', 'npx tsc --noEmit -p tsconfig.json'],
    ['result', 'Bash', "src/backup/restore.ts:72:22 Error TS2304: Cannot find name 'Manifest'.\nExit code 2", false],
    ['tool', 'Edit', 'src/backup/restore.ts'], ['result', 'Edit', ''],
  ],
  bench: [
    ['tool', 'Bash', 'node bench/read.mjs --rate 2000 --for 60s'],
    ['result', 'Bash', 'p50 3.1ms  p95 9.8ms  p99 18.4ms\nFAIL p99 over 12ms', false],
    ['text', '', 'The slow reads all miss the block cache. Trying 64 KB blocks.'],
    ['tool', 'Edit', 'src/store/read/blockCache.ts'], ['result', 'Edit', ''],
    ['tool', 'Bash', 'node bench/read.mjs --rate 2000 --for 60s'],
  ],
};
/** What an agent does while the story runs, over and over. */
const MORE: Line[] = [
  ['tool', 'Read', 'src/store/read/index.ts'], ['result', 'Read', ''],
  ['tool', 'Bash', 'npx vitest run test/read --maxWorkers=2'], ['result', 'Bash', 'PASS test/read/cache.test.ts (12 tests) 230ms\n12 passed'],
  ['text', '', 'The cache holds. On to the next block size.'],
];

const event = (nodeId: string, seq: number, when: string, [kind, tool, text, ok]: Line): AgentRunEvent => ({
  nodeId, seq, at: when, kind, ...(tool ? { tool } : {}), ...(kind === 'tool' ? { input: text } : { text }), ...(ok === false ? { ok } : {}),
});
const sourceOf = (id: string, everyMs: number) => agentRunEventSource(id, (sink) => {
  const work = WORK[id] ?? [];
  let seq = work.length;
  const first = setTimeout(() => { sink.connected(true); sink.events(work.map((l, i) => event(id, i, at((work.length - i) * 9), l))); }, 0);
  const more = everyMs ? setInterval(() => { sink.events([event(id, seq, new Date().toISOString(), MORE[(seq - work.length) % MORE.length]!)]); seq += 1; }, everyMs) : undefined;
  return () => { clearTimeout(first); clearInterval(more); };
});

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
const COMPUTERS = [BOX];
/** What every pane of this run belongs to. */
const CONTEXT = ['managed-nosql-store', 'coordinator'];
const brief = (node: AgentRunNode) => (
  <IconButton size="sm" aria-label={`Open the criterion of ${node.name}`} title="Criterion"><BookOpenIcon size={14} /></IconButton>
);

interface PageProps {
  open: string[];
  /** Milliseconds between two events of each agent. 0 holds still. */
  everyMs?: number;
  stuck?: string[];
  /** One flash of every kind, over and over. */
  news?: boolean;
  voice?: VoiceWaveState;
  words?: string;
  answer?: string;
  /** A fixed loudness, for a picture. Default: a made-up voice. */
  level?: number;
  /** The first pane is a terminal. */
  shell?: boolean;
}

/** Tree and lab. Apart from the overlay, so a voice draws nothing here again. */
const Run = memo(function Run({ open, everyMs = 0, stuck, news, shell }: Pick<PageProps, 'open' | 'everyMs' | 'stuck' | 'news' | 'shell'>) {
  const [uninstall] = useState(() => installMockShellSocket());
  useEffect(() => uninstall, [uninstall]);
  const [nodes, setNodes] = useState(NODES);
  const paneOf = useCallback((node: AgentRunNode, kindId = 'agent') => agentRunPane(node, { events: sourceOf(node.id, node.state === 'running' ? everyMs : 0), kindId, context: CONTEXT }), [everyMs]);
  const [held, setHeld] = useState<LabView>(() => ({
    panes: open.map((id, i) => paneOf(NODES.find((n) => n.id === id)!, shell && i === 0 ? 'shell' : 'agent')), focusedPaneId: open[1] ?? open[0] ?? null,
  }));
  // The panes keep their kinds and places; what they say of an agent comes from the run.
  const wide = useWide();
  const view = useMemo(() => ({ ...held, arrangement: wide ? held.arrangement ?? 'grid' : 'rows' as const, panes: held.panes.map((p) => paneOf(nodes.find((n) => n.id === p.id)!, p.kindId)) }), [held, nodes, paneOf, wide]);
  const [flash, setFlash] = useState<Record<string, AgentPulse>>({});
  useEffect(() => {
    if (!news) return;
    let n = 0;
    const timer = setInterval(() => { n += 1; setFlash({ backup: { kind: n % 6 === 1 ? 'message' : 'activity', at: Date.now() }, ...(n % 2 ? { bench: { kind: 'activity', at: Date.now() } } : {}) }); }, 1500);
    return () => clearInterval(timer);
  }, [news]);
  const pulse = useMemo(() => {
    const waiting = nodes.filter((n) => n.waiting && stuck?.includes(n.id)).map((n) => [n.id, { kind: 'stuck', at: START }] as const);
    return { ...flash, ...Object.fromEntries(waiting) } as Record<string, AgentPulse>;
  }, [nodes, stuck, flash]);
  const tree = (
    <div className="h-full overflow-y-auto p-4 max-md:h-auto">
      <AgentRunProgress criteria={CRITERIA} className="px-2 pb-1" />
      <AgentRunTree
        nodes={nodes} criteria={CRITERIA} rowActions={brief} pulse={pulse} selectedId={view.focusedPaneId ?? null} openIds={view.panes.map((p) => p.id)}
        onSelect={(node, { toggle }) => {
          if (node.kind === 'coordinator') return;
          setHeld((v) => {
            const shown = v.panes.some((p) => p.id === node.id);
            if (shown && toggle) return { ...v, panes: v.panes.filter((p) => p.id !== node.id) };
            return { ...v, panes: shown ? v.panes : [...v.panes, paneOf(node)], focusedPaneId: node.id };
          });
        }}
      />
    </div>
  );
  const lab = (
    <ComputeProvider client={client} computers={COMPUTERS} useFixtures={false} pollIntervalMs={0} canManage>
      <ComputerLab
        open onClose={() => {}} variant="inline" appearance="workspace" single title={null}
        view={view} onViewChange={setHeld} agentLog="results"
        paneHeader="compact" terminalTone="graphite" instructionBar={false} panePulse={pulse}
        onInstruct={async () => ({ delivered: 1 })}
        paneActions={(pane) => { const node = nodes.find((n) => n.id === pane.id); return node && brief(node); }}
        onDecide={(pane) => setNodes((all) => all.map((n) => (n.id === pane.id ? { ...n, state: 'running', waiting: null } : n)))}
        className="rounded-none border-0"
      />
    </ComputeProvider>
  );
  return wide
    ? <SplitPane className="h-full" defaultRatio={0.31} dividerLabel="Resize agents and lab" primary={tree} secondary={lab} />
    : <div className="h-full flex flex-col"><div className="shrink-0 max-h-1/2 overflow-y-auto border-b border-border">{tree}</div><div className="flex-1 min-h-0">{lab}</div></div>;
});

function useWide(): boolean {
  const [wide, setWide] = useState(() => globalThis.innerWidth >= 768);
  useEffect(() => {
    const read = () => setWide(globalThis.innerWidth >= 768);
    globalThis.addEventListener('resize', read);
    return () => globalThis.removeEventListener('resize', read);
  }, []);
  return wide;
}

const SAID = 'approve on two and open a shell on four';

function AgentsPage({ voice = 'rest', words = '', answer, level: fixed, ...run }: PageProps) {
  // Hold Space to try it: the words come one by one, then the answer.
  const [live, setLive] = useState<{ state: VoiceWaveState; words: string; answer?: string } | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const later = (ms: number, next: () => void) => { timers.current.push(setTimeout(next, ms)); };
    const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
    const spoken = SAID.split(' ');
    let heard = '';
    const down = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || (e.target instanceof Element && e.target.closest('input, textarea, button, .xterm'))) return;
      e.preventDefault();
      if (e.repeat) return;
      clear();
      heard = '';
      setLive({ state: 'listening', words: '' });
      spoken.forEach((word, i) => later(350 + i * 260, () => { heard = `${heard} ${word}`; setLive({ state: 'listening', words: heard }); }));
    };
    const up = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || !timers.current.length) return;
      clear();
      const words = heard;
      setLive({ state: 'thinking', words });
      later(1600, () => setLive({ state: 'speaking', words, answer: '2 approved. Shell open on 4.' }));
      later(4000, () => setLive({ state: 'rest', words: '' }));
    };
    globalThis.addEventListener('keydown', down);
    globalThis.addEventListener('keyup', up);
    return () => { clear(); globalThis.removeEventListener('keydown', down); globalThis.removeEventListener('keyup', up); };
  }, []);
  const level = useCallback(() => fixed ?? simulateVoiceLevel(performance.now()), [fixed]);
  const now = live ?? { state: voice, words, answer };
  return (
    <div className="relative h-screen bg-surface">
      <Run {...run} />
      <VoiceOverlay state={now.state} level={level} words={now.words} answer={now.answer ?? null} />
    </div>
  );
}

/**
 * The page of a run, whole: progress, the acceptance criteria with the agent
 * on each, and the lab in graphite with the same numbers. Hold Space to speak.
 */
const meta = {
  title: 'Compute/AgentsPage',
  component: AgentsPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AgentsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const ALL = ['pages', 'compaction', 'writes', 'backup', 'bench'];
export const Quiet: Story = { args: { open: ALL } };
/** Listening, and nobody speaks yet. */
export const Silence: Story = { args: { open: ALL, voice: 'listening', level: 0 } };
export const Speaking: Story = { args: { open: ALL, stuck: ['compaction'], voice: 'listening', level: 0.7, words: SAID } };
export const Answered: Story = { args: { open: ALL, stuck: ['compaction'], voice: 'speaking', words: 'approve on two', answer: '2 approved. Shell open on 4.' } };
export const Thinking: Story = { args: { open: ALL, voice: 'thinking', words: 'how far is the backup' } };
export const TwoPanes: Story = { args: { open: ['compaction', 'bench'] } };
export const WithShell: Story = { args: { open: ['backup', 'compaction'], shell: true } };
/** Every agent at work, a flash for each piece of news, and a voice over it: for the frame time. */
export const Busy: Story = { args: { open: ALL, everyMs: 300, news: true, stuck: ['compaction'], voice: 'listening', words: 'go to tab one' } };
/** The same without the voice: hold Space. */
export const BusyRest: Story = { args: { open: ALL, everyMs: 700, news: true, stuck: ['compaction'] } };
