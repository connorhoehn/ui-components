// VoiceDock — the voice navigator's footer row.
//
// A HuddleBar-shaped row: the activity ring, the phase label (a polite live
// region), the last transcript line truncated, the budget meter (DotMeter,
// full scale = the held amount), the elapsed minutes, mute and hang-up. While
// `pending` is set the confirmation card opens as a popover above the row;
// `pendingChoice` opens the choice card the same way (compact at the footer size).
// `unavailable` shows the reason as the pill's title and disables Start.
//
// Two sizes. `panel` (the default) is the full row: a 36px ring, the phase
// pill, the last line at `sm`, a filled Start square. `footer` sits in an app
// footer beside HuddleBar's idle controls and takes their metrics: an 18px
// ring, the phase and the last line in the footer's label type (`T` xs), and
// Start / End as quiet ghost `Button size="sm"` controls with a 16px icon and
// a label ("Voice" / "End"), the same box as Huddle and Message. Only End
// keeps an accent while live (its icon in the danger ink); no vertical
// padding, so the dock is the control height.
//
// Spec: aws-agentcore docs/voice-navigator-spec.md §5.

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { Inline, Stack } from '../ui/Stack';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import DotMeter from '../shared/DotMeter';
import InlinePopover from '../shared/InlinePopover';
import { StatusPill, type StatusPillTone } from '../shared/StatusPill';
import { T } from '../shared/Text';
import { CaptionsIcon, MicIcon, MicOffIcon, PhoneOffIcon } from '../video/MediaIcons';
import { HistoryIcon, MoreIcon } from '../ui/Icons';
import { DropdownMenu } from '../shared/DropdownMenu';
import { VoiceActivityRing } from './VoiceActivityRing';
import { VoiceWave } from './VoiceWave';
import { voiceWaveState, type VoiceWaveState } from './voiceWaveEngine';
import { VoiceConfirmCard, VoiceTurnStrip } from './VoiceTurnStrip';
import { VoiceChoiceCard } from './VoiceChoiceCard';
import {
  VOICE_PHASE_LABEL,
  clampLevel,
  type VoiceBudget,
  type VoiceLine,
  type VoiceTurn,
  type VoicePending,
  type VoicePendingChoice,
  type VoicePhase,
} from './voiceTypes';

export interface VoiceDockProps {
  phase: VoicePhase;
  /** Microphone level, 0..1. */
  level: number;
  /** The assistant's audio level, 0..1. */
  outputLevel: number;
  elapsedSeconds?: number;
  budget?: VoiceBudget | null;
  /**
   * The action awaiting confirmation. The popover opens whenever this is set,
   * whatever `phase` is (the host's controller moves the phase to `confirming`,
   * but the card does not depend on it). If `pendingChoice` is also set, the
   * choice shows first and this opens once it clears.
   */
  pending?: VoicePending | null;
  /** An `ambiguous` result: the choice card opens as a popover above the row, whatever `phase` is. Takes precedence over `pending`. */
  pendingChoice?: VoicePendingChoice | null;
  lastLine?: VoiceLine | null;
  onStart?: () => void;
  onStop?: () => void;
  onMute?: () => void;
  muted?: boolean;
  /** Shown as the pill's title when `phase` is `unavailable`. */
  unavailableReason?: string;
  /** Drops the transcript line and the budget meter. */
  compact?: boolean;
  /**
   * `panel` (default): the full row, as on a reference sheet or a panel.
   * `footer`: matched to an app footer's quiet controls (HuddleBar's Huddle /
   * Message): `sm` ring, `T` xs labels, ghost icon+label Start / End, no
   * vertical padding. Since 2.510.1.
   */
  size?: VoiceDockSize;
  /** The Start control's label in the `footer` size. Default `'Voice'`. */
  startLabel?: string;
  /**
   * The CC control's state. When true the dock renders its `VoiceTurnStrip`
   * inline in a row above its own row (never a popover or dialog), at the strip's
   * `footer` scale in the `footer` size. Since 2.510.6.
   */
  transcriptOpen?: boolean;
  /** Renders the CC control, a quiet toggle (`aria-pressed` = `transcriptOpen`). */
  onToggleTranscript?: () => void;
  /** Renders a quiet "history" control at the same scale (the host opens its log view). */
  onOpenLog?: () => void;
  /** The turns the inline strip shows. */
  turns?: VoiceTurn[];
  /** The strip's "Keep transcripts on this device" switch (see `VoiceTurnStrip`). */
  keepTranscript?: boolean;
  onKeepTranscriptChange?: (on: boolean) => void;
  /**
   * One 600 ms motion-safe pulse on the start / stop control each time this
   * flips to true (e.g. when a card opens). The phase live region already
   * announces; this is the visual cue. Since 2.510.6.
   */
  pulse?: boolean;
  /**
   * Where the confirmation and choice cards open against the dock's row
   * (since 2.517.0). Default: `top-start` at the `footer` size (above the
   * footer, from the dock's left edge), `bottom-start` at `panel` (below the
   * row, flipping up when there is no room). `top-end` lines the card's right
   * edge up with the row's. Either way the card is at most 28rem wide and
   * keeps clear of the page's keep-out surfaces (`[data-uic-keepout]`, which
   * the pinned composer dock and the question panel above it carry): it
   * moves beside or above the panel it answers instead of covering it.
   */
  cardPlacement?: VoiceDockCardPlacement;
  /**
   * How the confirmation and choice cards open (narrow batch, 2.518.0).
   * `auto` (default): a bottom sheet while the window is under 40rem wide
   * (a phone), else the popover `cardPlacement` describes. `sheet`: always a
   * bottom sheet — the window's width less an 8px gutter, its bottom edge just
   * above the dock's footer (the nearest `<footer>` or `[data-uic-footer]`
   * ancestor, else the dock's row), at most 45% of the viewport high and
   * scrolling inside; the page above stays readable and scrollable, and a
   * press on it does not cancel the card (Cancel and Escape do). `popover`:
   * never a sheet.
   */
  cardPresentation?: VoiceDockCardPresentation;
  /**
   * `default` (unchanged) or `compact` (since 2.519.0), for a phone-width
   * footer: while no session runs the phase text is visually hidden (it stays
   * the status live region) and the idle ring is dropped; the captions toggle
   * and the history control always move into one "More voice controls"
   * overflow menu. A live session and an open card still show their phase
   * text. `data-density` on the root.
   */
  density?: VoiceDockDensity;
  /**
   * For a host that shows the words and the cards elsewhere, in a
   * `VoiceDialogue`: the row holds a small wave that moves with the state, one
   * word for it, the clock and End; before a session, only Start. No transcript,
   * no last line, no budget, no mute, no captions or history, whatever else is
   * passed; `pending` and `pendingChoice` still open their cards. With `density`
   * `compact` the word is only read out. Since 2.580.0.
   */
  quiet?: boolean;
  /** With `quiet`: another word for the state than the phase's own, such as "Ready" while the microphone waits for a key. */
  stateWord?: string;
  /** With `quiet`: what the wave does, where the phase does not say it. By itself it follows the phase. */
  waveState?: VoiceWaveState;
  className?: string;
  /** The dock's root element. */
  ref?: React.Ref<HTMLDivElement>;
  'data-testid'?: string;
}

export type VoiceDockSize = 'footer' | 'panel';

/** How much of the dock's row shows. Since 2.519.0. */
export type VoiceDockDensity = 'default' | 'compact';

/** Where the dock's cards open against its row. Since 2.517.0. */
export type VoiceDockCardPlacement = 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

/** How the dock's cards open. Since 2.518.0. */
export type VoiceDockCardPresentation = 'auto' | 'popover' | 'sheet';

/** The window width under which `cardPresentation="auto"` opens a sheet. */
export const VOICE_SHEET_QUERY = '(max-width: 39.99rem)';

function useMatchMedia(query: string, enabled: boolean): boolean {
  const read = () => enabled && typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(read);
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof window.matchMedia !== 'function') { setMatches(false); return undefined; }
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, [query, enabled]);
  return matches;
}

// The cards' width: enough for a title on two lines and the note field, never
// the whole footer's width, and never wider than the window.
const CARD_WIDTH = 'w-md max-w-[calc(100vw-1rem)]';
// The sheet spans the window (left and right are set by the popover).
const SHEET_CLASS = 'w-auto p-2 shadow-xl';

const TONE: Record<VoicePhase, StatusPillTone> = {
  off: 'neutral',
  connecting: 'pending',
  listening: 'success',
  thinking: 'info',
  executing: 'info',
  speaking: 'success',
  confirming: 'warning',
  ended: 'neutral',
  unavailable: 'neutral',
};

function formatElapsed(total: number): string {
  const s = Math.max(0, Math.floor(total));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

const PULSE_MS = 600;

const usd = (n: number) => `$${n.toFixed(2)}`;

export function VoiceDock({
  phase,
  level,
  outputLevel,
  elapsedSeconds,
  budget = null,
  pending = null,
  pendingChoice = null,
  lastLine = null,
  onStart,
  onStop,
  onMute,
  muted = false,
  unavailableReason,
  compact = false,
  size = 'panel',
  startLabel = 'Voice',
  transcriptOpen = false,
  onToggleTranscript,
  onOpenLog,
  turns = [],
  keepTranscript,
  onKeepTranscriptChange,
  pulse = false,
  cardPlacement: cardPlacementProp,
  cardPresentation = 'auto',
  density = 'default',
  quiet = false,
  stateWord,
  waveState,
  className,
  ref,
  'data-testid': testId = 'voice-dock',
}: VoiceDockProps) {
  const [pulsing, setPulsing] = useState(false);
  useEffect(() => {
    if (!pulse) return undefined;
    setPulsing(true);
    const t = setTimeout(() => setPulsing(false), PULSE_MS);
    return () => clearTimeout(t);
  }, [pulse]);
  const pulseClass = pulsing ? 'motion-safe:animate-[pulse_600ms_ease-out_1]' : undefined;
  const rowRef = useRef<HTMLDivElement>(null);
  // The popover measures its anchor in a layout effect that runs before this
  // row's ref attaches, so it opens only after the first commit.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Stable, so React does not detach and re-attach it (which would leave the
  // popover's anchor null at the moment it measures).
  const setRefs = useCallback((el: HTMLDivElement | null) => {
    if (typeof ref === 'function') ref(el);
    else if (ref) (ref as { current: HTMLDivElement | null }).current = el;
  }, [ref]);
  const live = phase !== 'off' && phase !== 'ended' && phase !== 'unavailable';
  // Phase-independent: a card opens whenever its request is set. With both set,
  // the choice shows first and the confirmation after it.
  const showChoice = mounted && Boolean(pendingChoice);
  const showCard = mounted && Boolean(pending) && !pendingChoice;
  const pillTitle = phase === 'unavailable' ? unavailableReason : undefined;
  const label = quiet ? stateWord ?? (phase === 'confirming' ? 'Waiting' : VOICE_PHASE_LABEL[phase]) : VOICE_PHASE_LABEL[phase];
  const footer = size === 'footer';
  const dense = density === 'compact';
  // Compact: the phase text shows only while something is happening.
  const quietIdle = (dense || quiet) && !live && !pending && !pendingChoice;
  const narrowWindow = useMatchMedia(VOICE_SHEET_QUERY, cardPresentation === 'auto');
  const sheet = cardPresentation === 'sheet' || (cardPresentation === 'auto' && narrowWindow);
  const cardPlacement = sheet ? 'sheet' : cardPlacementProp ?? (footer ? 'top-start' : 'bottom-start');
  // The sheet sits on the footer the dock lives in, not on the dock's own row
  // (a phone footer wraps to several rows; the card must clear all of them).
  const anchorRef = useRef<HTMLElement | null>(null);
  anchorRef.current = sheet
    ? rowRef.current?.closest<HTMLElement>('footer, [data-uic-footer]') ?? rowRef.current
    : rowRef.current;

  return (
    <Stack
      ref={setRefs}
      gap="none"
      className={cn('min-w-0', className)}
      data-testid={testId}
      data-phase={phase}
      data-size={size}
      data-density={density}
      data-voice-dock=""
      data-quiet={quiet ? '' : undefined}
    >
      {transcriptOpen && !quiet ? (
        <div
          className={cn('min-w-0 border-0 border-b border-solid border-border', footer ? 'px-1 py-1' : 'px-2 py-1')}
          data-testid={`${testId}-transcript`}
        >
          <VoiceTurnStrip
            turns={turns}
            size={footer ? 'footer' : 'panel'}
            keepTranscript={keepTranscript}
            onKeepTranscriptChange={onKeepTranscriptChange}
            onOpenLog={onOpenLog}
            data-testid={`${testId}-strip`}
          />
        </div>
      ) : null}
    <Inline
      ref={rowRef}
      wrap={false}
      gap="sm"
      className={cn('min-w-0', footer ? 'px-1' : 'px-2 py-1')}
      data-testid={`${testId}-row`}
    >
      {quietIdle ? null : quiet ? (
        <VoiceWave state={waveState ?? voiceWaveState(phase)} level={phase === 'speaking' ? outputLevel : level} width={30} height={18} className="shrink-0" data-testid={`${testId}-wave`} />
      ) : (
        <VoiceActivityRing
          level={level}
          outputLevel={outputLevel}
          phase={phase}
          size={compact || footer ? 'sm' : 'md'}
          data-testid={`${testId}-ring`}
        />
      )}
      <T
        title={pillTitle}
        role="status"
        aria-live="polite"
        className={quietIdle || (quiet && dense) ? 'sr-only' : undefined}
        data-testid={`${testId}-phase`}
      >
        {footer
          ? <T size="xs" tone="secondary" className="whitespace-nowrap">{label}</T>
          : <StatusPill size="sm" tone={TONE[phase]} label={label} />}
      </T>
      {quiet ? null : !compact && lastLine ? (
        <T
          size={footer ? 'xs' : 'sm'}
          tone={lastLine.role === 'you' ? 'secondary' : 'primary'}
          className="min-w-0 flex-1 truncate"
          title={lastLine.text}
          data-testid={`${testId}-last-line`}
          data-role={lastLine.role}
        >
          {lastLine.text}
        </T>
      ) : (
        <T className="min-w-0 flex-1" aria-hidden="true">{''}</T>
      )}
      {!compact && !quiet && budget && live ? (
        <DotMeter
          value={budget.holdUsd > 0 ? budget.usedUsd / budget.holdUsd : 0}
          segments={5}
          showPercent={false}
          note={`${usd(budget.usedUsd)} of ${usd(budget.holdUsd)}`}
          tone="surface"
          data-testid={`${testId}-budget`}
        />
      ) : null}
      {live && elapsedSeconds !== undefined ? (
        <T size="xs" tone="tertiary" tabular data-testid={`${testId}-elapsed`}>{formatElapsed(elapsedSeconds)}</T>
      ) : null}
      {live && onMute && !quiet ? (
        <IconButton
          aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
          aria-pressed={muted}
          size="sm"
          variant="ghost"
          icon={muted ? <MicOffIcon size={16} /> : <MicIcon size={16} />}
          onClick={onMute}
          data-testid={`${testId}-mute`}
        />
      ) : null}
      {dense && !quiet && (onToggleTranscript || onOpenLog) ? (
        <DropdownMenu
          trigger={<MoreIcon size={16} />}
          triggerLabel="More voice controls"
          triggerTitle="More voice controls"
          triggerVariant="link"
          triggerTestId={`${testId}-overflow`}
          align="end"
          data-testid={`${testId}-overflow-menu`}
          sections={[{
            items: [
              ...(onToggleTranscript ? [{
                label: transcriptOpen ? 'Hide transcript' : 'Show transcript',
                icon: <CaptionsIcon size={16} />,
                checked: transcriptOpen,
                onSelect: onToggleTranscript,
                'data-testid': `${testId}-cc`,
              }] : []),
              ...(onOpenLog ? [{
                label: 'Open voice history',
                icon: <HistoryIcon size={16} />,
                onSelect: onOpenLog,
                'data-testid': `${testId}-history`,
              }] : []),
            ],
          }]}
        />
      ) : null}
      {!dense && !quiet && onToggleTranscript ? (
        <IconButton
          aria-label={transcriptOpen ? 'Hide transcript' : 'Show transcript'}
          aria-pressed={transcriptOpen}
          size="sm"
          variant="ghost"
          icon={<CaptionsIcon size={16} />}
          onClick={onToggleTranscript}
          data-testid={`${testId}-cc`}
        />
      ) : null}
      {!dense && !quiet && onOpenLog ? (
        <IconButton
          aria-label="Open voice history"
          size="sm"
          variant="ghost"
          icon={<HistoryIcon size={16} />}
          onClick={onOpenLog}
          data-testid={`${testId}-history`}
        />
      ) : null}
      {footer ? (
        live ? (
          <Button
            variant="ghost"
            size="sm"
            aria-label="End voice session"
            className={cn('gap-1.5', pulseClass)}
            data-pulse={pulsing ? '' : undefined}
            onClick={onStop}
            data-testid={`${testId}-stop`}
          >
            <PhoneOffIcon size={16} className="text-danger" />
            End
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            aria-label="Start voice session"
            className={cn('gap-1.5', pulseClass)}
            data-pulse={pulsing ? '' : undefined}
            disabled={phase === 'unavailable' || !onStart}
            title={pillTitle}
            onClick={onStart}
            data-testid={`${testId}-start`}
          >
            <MicIcon size={16} />
            {startLabel}
          </Button>
        )
      ) : live ? (
        <IconButton
          aria-label="End voice session"
          size="sm"
          variant="danger"
          className={pulseClass}
          data-pulse={pulsing ? '' : undefined}
          icon={<PhoneOffIcon size={16} />}
          onClick={onStop}
          data-testid={`${testId}-stop`}
        />
      ) : (
        <IconButton
          aria-label="Start voice session"
          size="sm"
          variant="primary"
          className={pulseClass}
          data-pulse={pulsing ? '' : undefined}
          icon={<MicIcon size={16} />}
          disabled={phase === 'unavailable' || !onStart}
          title={pillTitle}
          onClick={onStart}
          data-testid={`${testId}-start`}
        />
      )}
      {pending ? (
        <InlinePopover
          trigger={anchorRef}
          open={showCard}
          onClose={pending.onCancel}
          placement={cardPlacement}
          avoidKeepouts={!sheet}
          className={sheet ? SHEET_CLASS : CARD_WIDTH}
          aria-label={`Confirm: ${pending.title}`}
          kind="voice-confirm"
          focusOnOpen="none"
          escapeScope="inside"
          trapFocus={false}
          data-testid={`${testId}-pending`}
        >
          <VoiceConfirmCard pending={pending} handleEscape={false} />
        </InlinePopover>
      ) : null}
      {pendingChoice ? (
        <InlinePopover
          trigger={anchorRef}
          open={showChoice}
          onClose={pendingChoice.onCancel}
          placement={cardPlacement}
          avoidKeepouts={!sheet}
          className={sheet ? SHEET_CLASS : CARD_WIDTH}
          aria-label={`Choose: ${pendingChoice.title}`}
          kind="voice-choice"
          focusOnOpen="none"
          escapeScope="inside"
          trapFocus={false}
          data-testid={`${testId}-pending-choice`}
        >
          <VoiceChoiceCard choice={pendingChoice} handleEscape={false} compact={footer} />
        </InlinePopover>
      ) : null}
    </Inline>
    </Stack>
  );
}

export default VoiceDock;
