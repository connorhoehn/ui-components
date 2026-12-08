// TranscriptPanel — speaker-attributed transcript display with optional
// time-aligned highlighting. Pure presentational shell driven by props:
// the parent owns the fetch, the player time, and the loading/error
// state.
//
// Companion to <RecordingPlayer>: pass `currentTimeMs` (from the
// player's `onTimeUpdate` callback, converted to ms) and the active
// segment gets visually highlighted.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import TechnicalDetails from '../shared/TechnicalDetails';
import { onActivationKey } from '../../lib/activationKey';
import { Avatar } from '../shared/Avatar';

export interface TranscriptSegment {
  startMs: number;
  endMs: number;
  /**
   * Diarization id. OPTIONAL, because a transcript produced without
   * diarization has no speakers to identify — and a required-in-the-type,
   * absent-in-the-payload field is how this panel threw
   * `Cannot read properties of undefined (reading 'length')` out of its
   * colour hash and took the whole recordings page down with it.
   */
  speakerId?: string;
  /** Display name for the speaker. Optional for the same reason. */
  speakerLabel?: string;
  /** The speaker's portrait. When ANY segment carries the field (null included), every row shows a small portrait, initials where there is no picture. Since 2.530.0. */
  speakerAvatarUrl?: string | null;
  /** A stable key for the row (a stored line's seq). Lets a host prepend earlier rows without remounting the rest. Since 2.530.0. */
  id?: string;
  text: string;
  avgLogprob?: number;
  noSpeechProb?: number;
}

export type TranscriptStatus =
  | 'idle'         // No transcription opted into for this recording
  | 'pending'      // Queued, worker hasn't started
  | 'processing'   // Worker running (whisper or summary phase)
  | 'ready'        // Done
  | 'failed';

export interface TranscriptPanelProps {
  status: TranscriptStatus;
  segments?: TranscriptSegment[];
  /** Current playback position in milliseconds; used to highlight the
   *  active segment. Pass null/undefined to disable highlighting. */
  currentTimeMs?: number | null;
  /** When provided, clicking a segment seeks the player to that time. */
  onSeek?: (timeMs: number) => void;
  /** Optional title above the panel. Defaults to "Transcript". */
  title?: string;
  /** Surface the failure message when status === 'failed'. Write it for a
   *  person: this panel is on a page end users open, so queue names and
   *  transport-library prefixes belong in `errorDetail`, not here. */
  errorMessage?: string;
  /** The raw internal text behind `errorMessage`, revealed behind a
   *  "Show technical details" disclosure. Omit when there is nothing more
   *  to show than the message itself. */
  errorDetail?: string | null;
  /** When status is processing/pending, surface what phase. */
  pendingMessage?: string;
  /** Render-prop slot for the empty/idle state. */
  idleState?: ReactNode;
  /**
   * Live following (since 2.530.0): the list keeps the newest segment in view while the reader is at the bottom; once they
   * scroll up it stops following and offers one "Jump to latest" control (`data-testid="transcript-jump-latest"`), which
   * scrolls back down and follows again. For a transcript that grows while it is open (live captions).
   */
  follow?: boolean;
  /** The jump control's label. Default "Jump to latest". */
  jumpLabel?: string;
  /** Replaces the header's "N segments" count (a live state, say). Since 2.530.0. */
  headerMeta?: ReactNode;
  /** Drawn at the end of the header row (a way back, say). Since 2.530.0. */
  headerActions?: ReactNode;
  /** Drawn inside the scrolling list, above the first segment ("Load earlier", a note). Since 2.530.0. */
  beforeSegments?: ReactNode;
  /** With `status="ready"` and no segments, replaces "No audible speech was captured in this recording." Since 2.530.0. */
  emptyMessage?: ReactNode;
  /**
   * `fill` (since 2.530.0): no frame of its own and no 60vh cap; the panel fills its parent's height (a flex column) and
   * only the list scrolls. For a panel that is a pane's whole body. Default `card`: today's bordered card.
   */
  frame?: 'card' | 'fill';
  className?: string;
  'data-testid'?: string;
}

/** How close to the bottom (px) still counts as "at the bottom" for `follow`. */
const FOLLOW_SLACK_PX = 24;

function formatTimestamp(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Deterministic color picker — same speakerId → same hue across renders.
// A hue from the seed, drawn at a fixed OKLCH lightness and mixed half-and-half
// with the theme's primary ink (lib-batch2): every hue then reads >= 4.5:1 —
// at least 7.8:1 on light surfaces, 5:1 on dark ones. The old hsl(h,65%,60%)
// was 2–3:1 on white.
function speakerHue(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 360;
}

/**
 * Colour for one segment's speaker name — the id first (stable across
 * renames), then the label, and `null` when there is no identity at all, which
 * the caller renders with the neutral text token rather than a derived hue.
 *
 * The fallbacks are the fix for a real crash: this read `speakerId.length`
 * unconditionally, a field the type marked required and an un-diarized
 * transcript does not send, and the resulting
 * `Cannot read properties of undefined (reading 'length')` took down the whole
 * recordings page. A neutral colour is also the honest answer when there is no
 * speaker identity — a hue picked from nothing claims a distinction the
 * transcript does not make.
 */
function speakerColor(segment: Pick<TranscriptSegment, 'speakerId' | 'speakerLabel'>): number | null {
  const seed = segment.speakerId || segment.speakerLabel;
  if (!seed) return null;
  return speakerHue(seed);
}

/** The speaker colour; the hue arrives as `--uic-speaker-hue` on the element, mixed half-and-half with the inherited text colour. */
const SPEAKER_INK = 'text-[color-mix(in_oklab,oklch(0.6_0.15_var(--uic-speaker-hue))_50%,currentColor)]';

/** What to call a speaker the payload did not name. */
const UNKNOWN_SPEAKER = 'Speaker';

export function TranscriptPanel({
  status,
  segments,
  currentTimeMs,
  onSeek,
  title = 'Transcript',
  errorMessage,
  errorDetail,
  pendingMessage,
  idleState,
  follow = false,
  jumpLabel = 'Jump to latest',
  headerMeta,
  headerActions,
  beforeSegments,
  emptyMessage,
  frame = 'card',
  className,
  'data-testid': testId,
}: TranscriptPanelProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  // Following: true while the reader is at the bottom. A scroll the panel makes itself lands at the bottom, so it keeps following.
  const following = useRef(true);
  const [detached, setDetached] = useState(false);
  const onScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!follow || !el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= FOLLOW_SLACK_PX;
    following.current = atBottom;
    setDetached(!atBottom);
  }, [follow]);
  const newest = segments?.length ? `${segments.length}:${segments[segments.length - 1]!.id ?? segments[segments.length - 1]!.startMs}` : '';
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!follow || !el || !following.current) return;
    el.scrollTop = el.scrollHeight;
  }, [follow, newest]);
  const jump = () => {
    const el = scrollerRef.current;
    following.current = true; setDetached(false);
    if (el) el.scrollTop = el.scrollHeight;
  };
  const fill = frame === 'fill';
  const frameClass = fill ? 'flex min-h-0 flex-1 flex-col bg-surface' : 'rounded-lg border border-border bg-surface';
  const header = (meta: ReactNode) => (headerActions !== undefined || headerMeta !== undefined || fill)
    ? (
      <header className={cn('flex shrink-0 items-center gap-2 text-sm font-medium text-text-secondary', fill ? 'px-3 py-2 border-b border-border' : 'px-4 py-3 border-b border-border')}>
        <span className="shrink-0">{title}</span>
        <span className="min-w-0 flex-1 truncate text-xs font-normal text-text-tertiary">{headerMeta ?? meta}</span>
        {headerActions}
      </header>
    )
    : null;

  const activeIndex = useMemo(() => {
    if (!segments || currentTimeMs == null) return -1;
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i]!;
      if (currentTimeMs >= s.startMs && currentTimeMs < s.endMs) return i;
    }
    return -1;
  }, [segments, currentTimeMs]);

  useEffect(() => {
    if (activeIndex < 0 || !scrollerRef.current) return;
    const el = scrollerRef.current.querySelector(`[data-seg-index="${activeIndex}"]`) as HTMLElement | null;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeIndex]);

  if (status === 'idle') {
    return (
      <section data-ui-part="" className={cn('rounded-lg border border-border bg-surface p-4', className)}>
        <header className="text-sm font-medium text-text-secondary mb-2">{title}</header>
        <div className="text-sm text-text-tertiary">
          {idleState ?? 'Transcription was not enabled for this recording.'}
        </div>
      </section>
    );
  }

  if (status === 'pending' || status === 'processing') {
    return (
      <section data-ui-part="" className={cn('rounded-lg border border-border bg-surface p-4', className)}>
        <header className="text-sm font-medium text-text-secondary mb-2 flex items-center gap-2">
          <span>{title}</span>
          <span className="inline-block h-2 w-2 rounded-full bg-warning animate-pulse" aria-hidden="true" />
          <span className="text-xs font-normal text-text-tertiary">
            {status === 'pending' ? 'queued' : 'processing'}
          </span>
        </header>
        <div className="text-sm text-text-secondary">
          {pendingMessage ?? (
            status === 'pending'
              ? 'Transcription is queued. This usually starts within a few seconds.'
              : 'Generating transcript and summary. Long recordings may take several minutes.'
          )}
        </div>
      </section>
    );
  }

  if (status === 'failed') {
    return (
      <section data-ui-part="" className={cn('rounded-lg border border-danger-border bg-surface p-4', className)}>
        <header className="text-sm font-medium text-danger mb-2">
          {title} — failed
        </header>
        <div className="text-sm text-text-secondary">
          {errorMessage ?? 'Transcript generation failed. Reach out to support if this persists.'}
        </div>
        <TechnicalDetails text={errorDetail} className="mt-2" />
      </section>
    );
  }

  // status === 'ready'
  if ((!segments || segments.length === 0) && (fill || emptyMessage !== undefined || headerActions !== undefined || beforeSegments !== undefined)) {
    return (
      <section data-ui-part="" data-testid={testId} className={cn(frameClass, className)}>
        {header(null) ?? <header className="text-sm font-medium text-text-secondary px-4 pt-4 mb-2">{title}</header>}
        <div className={cn('min-h-0 overflow-y-auto', fill ? 'flex-1 px-3 py-2 space-y-2' : 'px-4 pb-4 space-y-2')}>
          {beforeSegments}
          <div className="text-sm text-text-tertiary" data-testid={testId ? `${testId}-empty` : undefined}>
            {emptyMessage ?? 'No audible speech was captured in this recording.'}
          </div>
        </div>
      </section>
    );
  }

  if (!segments || segments.length === 0) {
    return (
      <section data-ui-part="" className={cn('rounded-lg border border-border bg-surface p-4', className)}>
        <header className="text-sm font-medium text-text-secondary mb-2">{title}</header>
        <div className="text-sm text-text-tertiary">
          No audible speech was captured in this recording.
        </div>
      </section>
    );
  }

  const portraits = segments.some((seg) => seg.speakerAvatarUrl !== undefined);
  return (
    <section data-ui-part="" data-testid={testId} data-follow={follow ? (detached ? 'detached' : 'following') : undefined}
      className={cn(fill ? frameClass : 'rounded-lg border border-border bg-surface flex flex-col', follow && 'relative', className)}>
      {header(`${segments.length} segments`) ?? (
        <header className="text-sm font-medium text-text-secondary px-4 py-3 border-b border-border">
          {title}
          <span className="ml-2 text-xs font-normal text-text-tertiary">
            {segments.length} segments
          </span>
        </header>
      )}
      <div ref={scrollerRef} onScroll={follow ? onScroll : undefined}
        className={cn('flex-1 overflow-y-auto space-y-2', fill ? 'min-h-0 px-3 py-2' : 'max-h-[60vh] p-4')}>
        {beforeSegments}
        {segments.map((seg, i) => {
          const isActive = i === activeIndex;
          const color = speakerColor(seg);
          const seekable = !!onSeek;
          return (
            <div
              key={seg.id ?? `${seg.startMs}-${seg.speakerId ?? ''}-${i}`}
              data-seg-index={i}
              className={cn(
                'rounded-md px-3 py-2 transition-colors',
                isActive
                  ? 'bg-surface-emphasis ring-1 ring-primary'
                  : 'hover:bg-surface-hover',
                seekable && 'cursor-pointer',
              )}
              onClick={seekable ? () => onSeek!(seg.startMs) : undefined}
              onKeyDown={seekable ? onActivationKey(() => onSeek!(seg.startMs)) : undefined}
              role={seekable ? 'button' : undefined}
              tabIndex={seekable ? 0 : undefined}
              aria-label={seekable ? `Seek to ${formatTimestamp(seg.startMs)} — ${seg.speakerLabel ?? UNKNOWN_SPEAKER}` : undefined}
            >
              <div className={cn('flex gap-2 mb-1', portraits ? 'items-center' : 'items-baseline')}>
                {portraits && <Avatar name={seg.speakerLabel ?? UNKNOWN_SPEAKER} src={seg.speakerAvatarUrl ?? undefined} size={20} showTitle={false} />}
                <span
                  className={cn('text-xs font-semibold', color == null ? 'text-text-secondary' : SPEAKER_INK)}
                  data-speaker-hue={color ?? undefined}
                  {...(color == null ? {} : { style: { '--uic-speaker-hue': String(color) } as CSSProperties })}
                >
                  {seg.speakerLabel ?? UNKNOWN_SPEAKER}
                </span>
                <span className="text-xs font-mono text-text-tertiary">
                  {formatTimestamp(seg.startMs)}
                </span>
              </div>
              <p className="text-sm text-text-primary leading-relaxed">
                {seg.text}
              </p>
            </div>
          );
        })}
      </div>
      {follow && detached && (
        <button type="button" onClick={jump} data-testid="transcript-jump-latest"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-primary shadow-md hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          {jumpLabel}
        </button>
      )}
    </section>
  );
}
