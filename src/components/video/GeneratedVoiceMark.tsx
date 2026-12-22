// GeneratedVoiceMark — says that a participant's voice is made by software, so
// nobody on the call takes a scripted or synthetic speaker for a person. It
// stands in a tile's name strip where a person has their microphone state (a
// generated voice has no microphone to mute). The words show when the tile is
// wide enough to hold them; the waveform alone keeps them as its accessible
// name and tooltip.

import { cn } from '../../lib/cn';
import { WaveformIcon } from '../ui/Icons';
import { T } from '../shared/Text';

/** The words of the mark, for a tile's accessible name. */
export const GENERATED_VOICE_LABEL = 'Generated voice';
/** The mark of somebody who is played: not only the voice is made by software, there is nobody. */
export const SIMULATED_LABEL = 'Simulated';

export interface GeneratedVoiceMarkProps {
  /**
   * `auto` (default): the words appear when the nearest container (`@container`)
   * is 14rem wide or more. `icon`: the waveform alone.
   */
  words?: 'auto' | 'icon';
  className?: string;
  'data-testid'?: string;
}

export function GeneratedVoiceMark({ words = 'auto', className, 'data-testid': testId = 'generated-voice-mark' }: GeneratedVoiceMarkProps) {
  return (
    <span
      role="img"
      aria-label={GENERATED_VOICE_LABEL}
      title={GENERATED_VOICE_LABEL}
      data-testid={testId}
      className={cn('inline-flex h-4 shrink-0 items-center gap-1 rounded-full bg-white/20 px-1 leading-none text-white', className)}
    >
      <WaveformIcon size={11} />
      {words === 'auto' && (
        <T as="span" size="xs" weight="medium" tone="inherit" className="hidden whitespace-nowrap pr-0.5 leading-none @[14rem]:inline">
          {GENERATED_VOICE_LABEL}
        </T>
      )}
    </span>
  );
}

/** "Simulated", in the corner of a tile: small enough for a tile 144 px wide, and never cut. */
export function SimulatedMark({ className, 'data-testid': testId = 'simulated-mark' }: { className?: string; 'data-testid'?: string }) {
  return (
    <T as="span" size="xs" weight="medium" tone="inherit" className={cn('rounded bg-black/65 px-1.5 leading-[18px] text-white', className)} data-testid={testId}>{SIMULATED_LABEL}</T>
  );
}

export default GeneratedVoiceMark;
