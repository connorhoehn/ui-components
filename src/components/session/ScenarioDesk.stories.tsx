import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConfirmButton } from '../shared/ConfirmButton';
import { ChatIcon, EditIcon, PersonIcon, TerminalIcon } from '../ui/Icons';
import { ScenarioDesk } from './ScenarioDesk';

const MIN = 60_000;
const MAREK = { id: 'marek', name: 'Marek Dunn', role: 'Wrote the program' };
const RENATA = { id: 'renata', name: 'Renata Costa', role: 'Does the bills' };
const later = () => undefined;

const meta = {
  title: 'Session/ScenarioDesk',
  component: ScenarioDesk,
  parameters: { layout: 'centered' },
  decorators: [(Story) => <div className="w-[868px] rounded-md border border-border"><Story /></div>],
  args: {
    elapsedMs: 12 * MIN, totalMs: 40 * MIN, onFire: later, onHold: later, onRelease: later, onSkip: later, onHoldAll: later, onReleaseAll: later, onSayFact: later, onDeflect: later,
    end: <ConfirmButton label="End the scenario" question="End it? The interview goes on." confirmLabel="End it" onConfirm={later} />,
    events: [
      { id: 'ask', status: 'pending', who: 'Marek Dunn', what: '“So where does the work go?”', atMs: 15 * MIN },
      { id: 'bill', status: 'pending', who: 'Renata Costa', what: '“Will my list be the same tomorrow?”', atMs: 21 * MIN },
    ],
    facts: [
      { id: 'sample', holder: MAREK, topics: ['sample'], text: 'I made the sample by hand, and I picked nice lines.' },
      { id: 'paid', holder: RENATA, topics: ['rejected'], text: 'Rejected lines go back to our partners, word for word.' },
    ],
    checks: [
      { id: 'measure', state: 'passed', name: 'Measures before changing anything', value: '3:12' },
      { id: 'expected', state: 'failed', name: 'Compares the output with the old one', value: '9:40' },
      { id: 'tests', state: 'waiting', name: 'The tests pass after the change' },
    ],
    feed: [
      { id: 'q2', atMs: 11.8 * MIN, icon: <ChatIcon />, what: 'Is the sample like a real file?', offer: { from: MAREK, text: 'I made the sample by hand, and I picked nice lines.', onTake: later } },
      { id: 'run', atMs: 11 * MIN, icon: <TerminalIcon />, code: true, what: 'cargo build --release', state: 'running' },
      { id: 'edit', atMs: 9 * MIN, icon: <EditIcon />, what: 'Changed src/route.rs', detail: '+12 −3', times: 2 },
      { id: 'test', atMs: 7 * MIN, icon: <TerminalIcon />, code: true, what: 'cargo test', state: 'failed', detail: 'error[E0382]: borrow of moved value: `line`' },
      { id: 'bt', atMs: 6 * MIN, icon: <TerminalIcon />, code: true, what: 'bt 5', mark: 'gdb', state: 'done', detail: '#0 tally::line::split (line=...)' },
      { id: 'q1', atMs: 4 * MIN, icon: <ChatIcon />, what: 'Who pays for a rejected line?', reply: { from: RENATA, text: 'Rejected lines go back to our partners, word for word.' } },
      { id: 'intro', atMs: 2 * MIN, icon: <PersonIcon />, what: 'Marek Dunn: “Hi, I’m Marek, I wrote it.”', quiet: true },
    ],
  },
} satisfies Meta<typeof ScenarioDesk>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WhileSomebodyWorks: Story = {};
export const Watching: Story = { args: { onFire: undefined, onHold: undefined, onRelease: undefined, onSkip: undefined, onHoldAll: undefined, onReleaseAll: undefined, onSayFact: undefined, onDeflect: undefined, end: undefined } };
