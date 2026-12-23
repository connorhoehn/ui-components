import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConfirmButton } from '../shared/ConfirmButton';
import { ChatIcon, EditIcon, PersonIcon, TerminalIcon } from '../ui/Icons';
import { ScenarioDesk } from './ScenarioDesk';
import type { TeamQueueHand } from './TeamQueue';

const MIN = 60_000;
const RENATA = { name: 'Renata Costa', role: 'Does the bills' };
const HANDS: TeamQueueHand[] = [
  { id: 'fact:sample', name: 'Marek Dunn', role: 'Wrote the program', words: 'I made the sample by hand, and I picked nice lines.', why: 'Asked: “Is the sample like a real file?”' },
  { id: 'event:spaces', ...RENATA, words: 'Some of my lines look fine to me, they’ve only got two spaces in them. Can’t you let those in?', why: 'Planned for minute 11' },
  { id: 'event:tonight', name: 'Imani Osei', role: 'Runs the night', words: 'It starts at one, so do I put yours in, and what do I check at six?', why: 'Planned for minute 12, waits for you' },
];
const later = () => undefined;

const meta = {
  title: 'Session/ScenarioDesk',
  component: ScenarioDesk,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="mx-auto max-w-[868px] rounded-md border border-border"><Story /></div>],
  args: {
    elapsedMs: 12 * MIN, totalMs: 40 * MIN, onLetIn: later, onNotNow: later, onAnyoneElse: later, onAsked: later, onHoldAll: later, onReleaseAll: later,
    end: <ConfirmButton label="End the scenario" question="End it? The interview goes on." confirmLabel="End it" onConfirm={later} />,
    hands: HANDS,
    ask: { id: 'assumed', text: 'Let’s step out of the exercise. What did you assume, and which of those worries you most?', minute: 30 },
    checks: [
      { id: 'measure', state: 'passed', name: 'Measures before changing anything', value: '3:12' },
      { id: 'expected', state: 'failed', name: 'Compares the output with the old one', value: '9:40' },
      { id: 'tests', state: 'waiting', name: 'The tests pass after the change' },
    ],
    feed: [
      { id: 'q2', atMs: 11.8 * MIN, icon: <ChatIcon />, what: 'Is the sample like a real file?' },
      { id: 'run', atMs: 11 * MIN, icon: <TerminalIcon />, code: true, what: 'cargo build --release', state: 'running' },
      { id: 'edit', atMs: 9 * MIN, icon: <EditIcon />, what: 'Changed src/route.rs', detail: '+12 −3', times: 2 },
      { id: 'test', atMs: 7 * MIN, icon: <TerminalIcon />, code: true, what: 'cargo test', state: 'failed', detail: 'error[E0382]: borrow of moved value: `line`' },
      { id: 'bt', atMs: 6 * MIN, icon: <TerminalIcon />, code: true, what: 'bt 5', mark: 'gdb', state: 'done', detail: '#0 tally::line::split (line=...)' },
      { id: 'q1', atMs: 4 * MIN, icon: <ChatIcon />, what: 'Who pays for a rejected line?', reply: { from: RENATA, text: 'Rejected lines go back to our partners, word for word.' } },
      { id: 'intro', atMs: 2 * MIN, icon: <PersonIcon />, what: 'Marek Dunn: said in the chat', quiet: true },
    ],
  },
} satisfies Meta<typeof ScenarioDesk>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SomebodyWantsToSpeak: Story = {};
export const NobodyWaits: Story = { args: { hands: [], emptyWords: 'Nobody has anything to add', elapsedMs: 31 * MIN } };
export const AskWhy: Story = { args: { hands: [], onNotAsked: later, ask: { id: 'why-this', text: 'What else could you have changed here, and why this?', about: 'Changed src/route.rs, 11:40' } } };
export const Groundwork: Story = {
  args: {
    elapsedMs: 4 * MIN, onBringIn: later,
    groundwork: {
      says: 'Take your time. Read it, run it, and tell me what you see as you go.', until: 10,
      steps: [{ id: 'crash', state: 'passed', name: 'Make it crash' }, { id: 'line', state: 'waiting', name: 'Find the line it stops at' }, { id: 'plan', state: 'waiting', name: 'Say what you think it is, and what you will try first' }],
    },
  },
};
export const Watching: Story = { args: { onLetIn: undefined, onNotNow: undefined, onAnyoneElse: undefined, onAsked: undefined, onHoldAll: undefined, onReleaseAll: undefined, end: undefined } };
