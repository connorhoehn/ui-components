import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { cn } from '../../lib/cn';
import { VoiceWave } from './VoiceWave';
import { simulateVoiceLevel, type VoiceLevel, type VoiceWaveState } from './voiceWaveEngine';

export type VoiceHoldSource = 'pointer' | 'keyboard' | 'click';

export interface VoiceHoldEnd {
  /** True for Escape, a lost pointer, a lost focus or a button that went away: do not send. */
  cancelled: boolean;
  /** How long it was held. A host may treat a very short hold as a slip. */
  heldMs: number;
  source: VoiceHoldSource;
}

export type VoiceHoldButtonSize = 'sm' | 'md' | 'lg';

export interface VoiceHoldButtonProps {
  /**
   * What the voice is doing. While the button is held it shows `listening`
   * whatever this says. Default `rest`.
   */
  state?: VoiceWaveState;
  /** Loudness 0 to 1, a value or a function read per frame. See `VoiceWave`. */
  level?: VoiceLevel;
  /** The person began to talk. */
  onHoldStart?: (source: VoiceHoldSource) => void;
  /** The person let go. */
  onHoldEnd?: (end: VoiceHoldEnd) => void;
  /** What the button does, as its name. Default `Hold to talk`. */
  label?: string;
  /** Shows the name of the state beside the wave. Default false: the wave alone. */
  showLabel?: boolean;
  /** `sm` is 26px high, for an instruction line; `md` 32px; `lg` 44px. Default `sm`. */
  size?: VoiceHoldButtonSize;
  /** No microphone: a made-up voice moves the wave, and letting go plays a short think and answer. For stories, demos and pictures. */
  simulate?: boolean;
  disabled?: boolean;
  /** Why it is disabled, as its tooltip. */
  disabledReason?: string;
  className?: string;
  'data-testid'?: string;
}

const STATE_WORD: Record<VoiceWaveState, string> = {
  off: 'Voice off', rest: '', listening: 'Listening', thinking: 'Thinking', speaking: 'Speaking',
};

const SIZE: Record<VoiceHoldButtonSize, { button: string; wave: string; text: string }> = {
  sm: { button: 'h-6.5 px-1', wave: 'w-9 h-6', text: 'text-xs' },
  md: { button: 'h-8 px-2', wave: 'w-11 h-7', text: 'text-xs' },
  lg: { button: 'h-11 px-3', wave: 'w-16 h-10', text: 'text-sm' },
};

const now = (): number => (typeof performance === 'undefined' ? Date.now() : performance.now());
const simulatedLevel = (): number => simulateVoiceLevel(now());

/**
 * Hold to talk, with the living wave in it. Hold it with the pointer, or with
 * Space or Enter while it has the focus; Escape drops what was said. An
 * activation that is neither (a screen reader's "click") starts talking and
 * the next one ends it.
 */
export function VoiceHoldButton({
  state = 'rest', level, onHoldStart, onHoldEnd, label = 'Hold to talk', showLabel = false, size = 'sm',
  simulate = false, disabled = false, disabledReason, className, 'data-testid': testId = 'voice-hold-button',
}: VoiceHoldButtonProps) {
  const [holding, setHolding] = useState(false);
  const [played, setPlayed] = useState<VoiceWaveState | null>(null);
  const hold = useRef<{ source: VoiceHoldSource; at: number } | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const callbacks = useRef({ onHoldStart, onHoldEnd });
  callbacks.current = { onHoldStart, onHoldEnd };

  const clearTimers = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);

  const start = useCallback((source: VoiceHoldSource) => {
    if (hold.current) return;
    hold.current = { source, at: now() };
    clearTimers();
    setPlayed(null);
    setHolding(true);
    callbacks.current.onHoldStart?.(source);
  }, [clearTimers]);

  const end = useCallback((cancelled: boolean) => {
    const held = hold.current;
    if (!held) return;
    hold.current = null;
    setHolding(false);
    callbacks.current.onHoldEnd?.({ cancelled, heldMs: Math.round(now() - held.at), source: held.source });
    if (simulate && !cancelled) {
      setPlayed('thinking');
      timers.current = [
        setTimeout(() => setPlayed('speaking'), 1_400),
        setTimeout(() => setPlayed(null), 4_200),
      ];
    }
  }, [simulate]);

  useEffect(() => { if (disabled) end(true); }, [disabled, end]);
  // A button taken away mid-word must not leave the microphone open.
  const endRef = useRef(end);
  endRef.current = end;
  useEffect(() => () => { endRef.current(true); clearTimers(); }, [clearTimers]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Escape' && hold.current) { event.preventDefault(); event.stopPropagation(); end(true); return; }
    if ((event.key !== ' ' && event.key !== 'Enter') || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault(); // no click, no page scroll
    if (!event.repeat && !disabled) start('keyboard');
  };
  const onKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (hold.current?.source === 'keyboard') end(false);
  };
  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || disabled) return;
    // Sliding off the button while talking is still talking.
    event.currentTarget.setPointerCapture?.(event.pointerId);
    start('pointer');
  };
  const endPointer = (cancelled: boolean) => () => { if (hold.current?.source === 'pointer') end(cancelled); };

  const shown: VoiceWaveState = holding ? 'listening' : played ?? state;
  const word = STATE_WORD[shown];
  const dimensions = SIZE[size];
  const active = shown === 'listening' || shown === 'thinking' || shown === 'speaking';
  const waveLevel = simulate ? simulatedLevel : level;
  return (
    <>
      <button
        data-ui-part=""
        type="button"
        data-testid={testId}
        data-state={shown}
        disabled={disabled}
        aria-label={label}
        aria-pressed={holding}
        title={disabled && disabledReason ? disabledReason : `${label} · hold Space when focused`}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onBlur={() => end(true)}
        onPointerDown={onPointerDown}
        onPointerUp={endPointer(false)}
        onPointerCancel={endPointer(true)}
        onLostPointerCapture={endPointer(true)}
        onContextMenu={(event) => { if (hold.current) event.preventDefault(); }}
        onClick={(event) => {
          // A real press was handled above; only an activation with no press
          // behind it (assistive technology) arrives here with detail 0.
          if (event.detail !== 0) return;
          if (hold.current) end(false); else start('click');
        }}
        className={cn(
          'shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md border cursor-pointer select-none touch-none transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary',
          'disabled:opacity-40 disabled:cursor-not-allowed',
          active ? 'border-primary-border bg-primary-bg text-primary-fg' : 'border-transparent bg-transparent text-text-secondary hover:bg-surface-hover',
          dimensions.button,
          className,
        )}
      >
        <VoiceWave
          state={disabled ? 'off' : shown}
          {...(waveLevel === undefined ? {} : { level: waveLevel })}
          className={cn('shrink-0', dimensions.wave)}
        />
        {showLabel && <span aria-hidden="true" className={cn('font-medium whitespace-nowrap', dimensions.text)}>{word || label}</span>}
      </button>
      <span role="status" className="sr-only">{active ? word : ''}</span>
    </>
  );
}

export default VoiceHoldButton;
