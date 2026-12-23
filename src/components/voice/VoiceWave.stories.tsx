import type { Meta, StoryObj } from '@storybook/react-vite';
import { VoiceWave } from './VoiceWave';
import { VoiceHoldButton } from './VoiceHoldButton';
import { VOICE_WAVE_STATES, simulateVoiceLevel } from './voiceWaveEngine';

const speech = () => simulateVoiceLevel(performance.now());

const meta = {
  title: 'Voice/VoiceWave',
  component: VoiceWave,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof VoiceWave>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every state from a button's glyph to a 200px strip, with a made-up voice. */
export const StatesAndSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 text-xs text-text-secondary">
      {VOICE_WAVE_STATES.map((state) => (
        <div key={state} className="flex items-center gap-6">
          <span className="w-16">{state}</span>
          <VoiceWave state={state} level={speech} width={20} height={20} />
          <VoiceWave state={state} level={speech} width={36} height={24} />
          <VoiceWave state={state} level={speech} width={160} height={48} />
          <VoiceWave state={state} level={speech} width={520} height={120} />
        </div>
      ))}
    </div>
  ),
};

/** The same states at 200px, the size of a voice surface. */
export const Strip: Story = {
  render: () => <VoiceWave state="listening" level={speech} width="100%" height={200} />,
};

/** Hold it: with the pointer, or with Space when it has the focus. `simulate` stands in for a microphone. */
export const HoldButton: Story = {
  render: () => (
    <div className="flex flex-col gap-5">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <VoiceHoldButton simulate size={size} />
          {VOICE_WAVE_STATES.map((state) => <VoiceHoldButton key={state} simulate size={size} state={state} showLabel label={state === 'rest' ? 'Hold to talk' : state} />)}
          <VoiceHoldButton size={size} disabled disabledReason="No microphone" />
        </div>
      ))}
    </div>
  ),
};
