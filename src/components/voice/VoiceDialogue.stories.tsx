import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { VoiceDialogue } from './VoiceDialogue';
import { VoiceConfirmCard } from './VoiceTurnStrip';
import { VoiceHoldButton } from './VoiceHoldButton';
import { simulateVoiceLevel, type VoiceWaveState } from './voiceWaveEngine';
import type { VoiceDialogueRow, VoiceDialogueSpeaker } from './voiceDialogueModel';

const YOU: VoiceDialogueSpeaker = { name: 'You', role: 'person' };
const COORDINATOR: VoiceDialogueSpeaker = { name: 'Coordinator', role: 'coordinator' };
const at = (minute: number) => new Date(2026, 11, 23, 14, minute).getTime();
const said = (id: string, speaker: VoiceDialogueSpeaker, text: string, minute: number): VoiceDialogueRow => ({ id, kind: 'speech', speaker, text, at: at(minute) });

const ROWS: VoiceDialogueRow[] = [
  said('1', YOU, 'Put somebody on the migration.', 2),
  { id: '2', kind: 'activity', text: 'Started agent 2 on the migration', at: at(2) },
  said('3', COORDINATOR, 'Agent 2 has it. It reads the old schema first.', 2),
  said('4', YOU, 'Tell everybody to run their tests again before they commit.', 4),
  { id: '5', kind: 'activity', text: 'Sent to the coordinator', at: at(4) },
  said('6', { name: 'migration', role: 'agent', mark: '2' }, 'The old table has two date columns. I keep the one in UTC.', 5),
];
const speech = () => simulateVoiceLevel(performance.now());

const meta = {
  title: 'Voice/VoiceDialogue',
  component: VoiceDialogue,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { state: 'rest', rows: ROWS, level: speech, hint: 'Hold Space to talk' },
  render: (args) => (
    <div className="relative h-screen bg-surface">
      <VoiceDialogue {...args} />
    </div>
  ),
} satisfies Meta<typeof VoiceDialogue>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The person's row grows while the key is held. */
export const Listening: Story = {
  args: { state: 'listening', hint: 'Listening', rows: [...ROWS, { id: '7', kind: 'speech', speaker: YOU, text: 'And what is left of the', at: at(6), arriving: true }] },
};

export const Answering: Story = { args: { state: 'speaking', hint: 'Answering' } };

/** The card is the last row; what led to it stands over it. */
export const Asks: Story = {
  args: {
    hint: 'Waiting for your answer',
    card: <VoiceConfirmCard autoFocus={false} pending={{ title: 'Let 2 run this?', command: 'npm run migrate -- --drop-old', confirmLabel: 'Run it', hint: 'Say "yes" or "no", or click.', onConfirm: () => {}, onCancel: () => {} }} />,
  },
};

/** One line is left. It opens with a click or the wheel. */
export const AtRest: Story = { args: { control: <VoiceHoldButton simulate /> } };

const LINES: Array<[VoiceDialogueSpeaker, string]> = [
  [YOU, 'How far is two?'], [COORDINATOR, 'Two has written the new table and runs the tests now.'],
  [YOU, 'And three?'], [COORDINATOR, 'Three waits for the table. It starts when two is done.'],
];
function Talking() {
  const [rows, setRows] = useState<VoiceDialogueRow[]>([]);
  const [state, setState] = useState<VoiceWaveState>('rest');
  const turn = useRef(0);
  useEffect(() => {
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    const next = () => {
      const [speaker, text] = LINES[turn.current % LINES.length]!;
      const id = `t${turn.current++}`;
      const words = text.split(' ');
      setState(speaker === YOU ? 'listening' : 'speaking');
      words.forEach((_, i) => timers.push(setTimeout(() => setRows((was) => [
        ...was.filter((r) => r.id !== id).slice(-20),
        { id, kind: 'speech', speaker, text: words.slice(0, i + 1).join(' '), at: Date.now(), arriving: i < words.length - 1 },
      ]), i * 240)));
      timers.push(setTimeout(() => setState('thinking'), words.length * 240));
      timers.push(setTimeout(next, words.length * 240 + 1200));
    };
    next();
    return () => timers.forEach(clearTimeout);
  }, []);
  return <VoiceDialogue state={state} level={speech} rows={rows} />;
}
/** Rows come, roll and grow pale. */
export const Rolling: Story = { render: () => <div className="relative h-screen bg-surface"><Talking /></div> };
