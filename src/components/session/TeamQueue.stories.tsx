import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { TeamQueue, type TeamQueueHand } from './TeamQueue';

const HANDS: TeamQueueHand[] = [
  { id: 'fact:left-out', name: 'Kian Shah', role: 'Keeps the list', words: 'The other 22 closed last year, so I left them out and never told anybody.', why: 'Asked: “Where are the other 22?”' },
  { id: 'event:gloves', name: 'Joe Park', role: 'Fixes cold rooms', words: 'I’ve got gloves on, so if it’s ten boxes to fill in, I won’t do it. Give me one line and a photo, and I will do that, but not a form with every serial number.', why: 'Planned for minute 15' },
  { id: 'event:signal', name: 'Nadia Ruiz', role: 'Runs the technicians', words: 'There’s no signal in a cold room.', why: 'Planned for minute 21, waits for you' },
  { id: 'fact:school', name: 'Ilse Brandt', words: 'I look after this from Tuesday.', why: 'Has something to add' },
  { id: 'fact:door', name: 'Mel Okafor', words: 'The door does not close.', why: 'Has something to add' },
];

/** Let in and Not now take the hand away, as a host does when it answered. */
function Queue({ hands }: { hands: TeamQueueHand[] }) {
  const [up, setUp] = useState(hands);
  const [empty, setEmpty] = useState<string>();
  const gone = async (id: string) => { await new Promise((done) => setTimeout(done, 300)); setUp((all) => all.filter((h) => h.id !== id)); };
  return <TeamQueue hands={up} {...(empty ? { empty } : {})} onLetIn={gone} onNotNow={gone} onAnyoneElse={() => { if (up.length === 0) setEmpty('Nobody has anything to add'); }} />;
}

const meta = {
  title: 'Session/TeamQueue',
  component: TeamQueue,
  parameters: { layout: 'centered' },
  render: ({ hands }) => <div className="w-70 bg-surface px-3 py-2"><Queue hands={[...hands]} /></div>,
  args: { hands: HANDS },
} satisfies Meta<typeof TeamQueue>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OneAfterTheOther: Story = {};
export const Nobody: Story = { args: { hands: [] } };
export const Refused: Story = { render: ({ hands }) => <div className="w-70 bg-surface px-3 py-2"><TeamQueue hands={hands} onLetIn={() => Promise.reject(new Error('Renata is still speaking.'))} onNotNow={() => undefined} onAnyoneElse={() => Promise.reject(new Error('The round is on hold.'))} /></div> };
