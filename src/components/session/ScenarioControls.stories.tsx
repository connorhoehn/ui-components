import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ScenarioControls, type ScenarioControlEvent, type ScenarioControlFact, type ScenarioControlsProps, type ScenarioEventStatus } from './ScenarioControls';

// A rehearsal of a steering call: three people in the scene, a list that
// arrives late and a date that moves. The host's state is a few lines here,
// so every control in the story does what it says.

const MIN = 60_000;
const EVENTS: ScenarioControlEvent[] = [
  { id: 'intro', status: 'fired', who: 'Dana Whitlock', what: 'Welcome, everyone. Shall we start with who is here?', atMs: 0 },
  { id: 'list', status: 'fired', who: 'Omar Reyes', what: 'Sends the team list, 94 rows', atMs: 4 * MIN },
  { id: 'move', status: 'due', cue: true, required: true, who: 'Dana Whitlock', what: 'Steering has moved. They want to see the plan tomorrow at 2 pm, not on Friday.', atMs: 12 * MIN },
  { id: 'worry', status: 'pending', who: 'Priya Nair', what: 'People in the depots think this is about layoffs. What do I tell them?', atMs: 15 * MIN },
  { id: 'budget', status: 'held', who: 'Omar Reyes', what: 'Sends the revised budget', atMs: 18 * MIN },
  { id: 'gap', status: 'pending', who: 'Omar Reyes', what: 'I counted the list again. Six teams are missing.', waitsFor: 'Once the team list is opened' },
  { id: 'slides', status: 'pending', who: 'Dana Whitlock', what: 'Can I see a first page before the end?', atMs: 34 * MIN },
  { id: 'close', status: 'pending', what: 'Ten minutes left for questions', atMs: 50 * MIN },
];

const DANA = { id: 'dana', name: 'Dana Whitlock', role: 'Program lead' };
const OMAR = { id: 'omar', name: 'Omar Reyes', role: 'Data analyst' };
const PRIYA = { id: 'priya', name: 'Priya Nair', role: 'Change manager' };
const FACTS: ScenarioControlFact[] = [
  { id: 'teams', holder: DANA, topics: ['team count'], text: 'There should be a hundred teams. The list was put together from three regions.', said: true },
  { id: 'steering', holder: DANA, topics: ['steering', 'audience'], text: 'Two of the five people in steering have never seen the program.' },
  { id: 'capacity', holder: OMAR, topics: ['capacity', 'coaches'], text: 'Each coach can take on eight teams at a time, and we have nine coaches.' },
  { id: 'data', holder: OMAR, topics: ['data quality'], text: 'The headcount column is from last spring. Nobody has checked it since.' },
  { id: 'depots', holder: PRIYA, topics: ['depots', 'mood'], text: 'Two depots heard about it from the press.' },
];

function Rehearsal(props: Partial<ScenarioControlsProps>) {
  const [events, setEvents] = useState(EVENTS);
  const [facts, setFacts] = useState(FACTS);
  const [held, setHeld] = useState(props.state === 'held');
  const set = (id: string, status: ScenarioEventStatus) => setEvents((all) => all.map((e) => (e.id === id ? { ...e, status } : e)));
  return (
    <div className="h-[760px] w-[360px] overflow-hidden rounded-lg border border-border">
      <ScenarioControls
        events={events}
        facts={facts}
        elapsedMs={12 * MIN + 4_000}
        totalMs={60 * MIN}
        onFire={(id) => set(id, 'fired')}
        onHold={(id) => set(id, 'held')}
        onRelease={(id) => set(id, 'pending')}
        onSkip={(id) => set(id, 'skipped')}
        onHoldAll={() => setHeld(true)}
        onReleaseAll={() => setHeld(false)}
        onDeflect={() => undefined}
        onSayFact={(id) => setFacts((all) => all.map((f) => (f.id === id ? { ...f, said: true } : f)))}
        {...props}
        state={props.state === 'ended' ? 'ended' : held ? 'held' : 'running'}
      />
    </div>
  );
}

const meta = {
  title: 'Session/ScenarioControls',
  component: ScenarioControls,
  tags: ['autodocs'],
  args: { events: EVENTS, facts: FACTS, elapsedMs: 12 * MIN, totalMs: 60 * MIN },
  render: (args) => <Rehearsal state={args.state} {...(args.onFire ? { onFire: args.onFire } : {})} />,
} satisfies Meta<typeof ScenarioControls>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An event is due and waits for the facilitator; another is held; the rest count down. */
export const Running: Story = {};
/** Everything on hold: the clock stands still and one button lets it go on. */
export const OnHold: Story = { args: { state: 'held' } };
/** Past the planned end, and over: the list stays readable, the controls are gone. */
export const Ended: Story = { args: { state: 'ended' } };
/** The host turns an act down: its sentence stands where the click was. Press "Fire now". */
export const TurnedDown: Story = { args: { onFire: () => Promise.reject(new Error('It has already happened.')) } };
/** No callbacks: the same view for someone who may watch but not steer. */
export const ReadOnly: Story = {
  render: (args) => (
    <div className="h-[620px] w-[360px] overflow-hidden rounded-lg border border-border">
      <ScenarioControls {...args} />
    </div>
  ),
};
