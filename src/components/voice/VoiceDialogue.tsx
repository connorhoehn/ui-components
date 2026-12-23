import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { cn } from '../../lib/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Button } from '../ui/Button';
import { CheckIcon, WarningIcon } from '../ui/Icons';
import { Inline, Stack } from '../ui/Stack';
import { Link } from '../shared/Link';
import { Spinner } from '../shared/Spinner';
import { T } from '../shared/Text';
import { useDockedHeight, useStay } from './useBandPlace';
import { VoiceField } from './VoiceField';
import { isEditableElement } from './voiceFocus';
import type { VoiceLevel, VoiceWaveState } from './voiceWaveEngine';
import {
  VOICE_DIALOGUE_VISIBLE, dialogueStand, dialogueWindow, inTime, lastExchange, mostBack, readingMs, shortWords,
  type VoiceDialogueActivity, type VoiceDialogueDepth, type VoiceDialogueItem, type VoiceDialogueRow, type VoiceDialogueSpeaker, type VoiceDialogueSpeech, type VoiceDialogueStand,
} from './voiceDialogueModel';

export interface VoiceDialogueProps {
  /** `listening`, `thinking` and `speaking` raise the band. At `rest` and `off` it stays until the last words were read, then it shrinks. */
  state: VoiceWaveState;
  /** Loudness 0 to 1. Pass a function: it is read once per frame and React does nothing. */
  level?: VoiceLevel;
  /** What was said and done, in any order: they are shown by their time, the newest at the bottom. Keep a row's `id` while its words grow. */
  rows: readonly VoiceDialogueRow[];
  /**
   * What waits for the person, as the last row: a `VoiceConfirmCard`, a
   * `VoiceChoiceCard`, or a card of the host's. It raises the band whatever the
   * `state`, and the bubbles rest until it is gone. One at a time.
   */
  card?: ReactNode;
  /** One quiet line at the foot, for what nothing else on the screen says: "Hold Space to talk" at rest. */
  hint?: string;
  /** At the band's right end, in one place whatever it shows: a `VoiceHoldButton` for a finger or a mouse. */
  control?: ReactNode;
  /** Always there, under everything: what a host offers where no voice can start. */
  foot?: ReactNode;
  /** What is left when nothing happens: the last exchange in one `line` (default), or nothing (`away`). */
  rest?: 'line' | 'away';
  /** The line goes too after this long, in ms, for a page whose foot has something of its own. By itself it stays. */
  restForMs?: number;
  /** Names the rows for a screen reader. Default `Voice dialogue`. */
  label?: string;
  className?: string;
  'data-testid'?: string;
}

const FOLD_MS = 320;
/** The fire goes slower than the words. */
const FIRE_MS = 600;
/** Of a wheel, for one row. */
const WHEEL_STEP = 44;
/** A dialogue rolled open by hand closes this long after the pointer left it. */
const LEFT_MS = 1_600;
/** Rows over the window that are still drawn, so that rolling back has something to bring in. */
const OVER = 2;
const MOST_ARRIVING = 200;

const clock = (at: number | string | undefined): string => {
  if (at === undefined || typeof at === 'string') return at ?? '';
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};
/** Of words still arriving the end is what counts. */
const endOf = (text: string): string => (text.length <= MOST_ARRIVING ? text : `… ${text.slice(-MOST_ARRIVING).replace(/^\S*\s/, '')}`);

function Mark({ speaker }: { speaker: VoiceDialogueSpeaker }) {
  return (
    <span aria-hidden="true" data-role={speaker.role} className="uic-voice-dialogue-mark inline-flex shrink-0 items-center justify-center rounded-full">
      <T size="xs" weight="semibold">{speaker.mark ?? speaker.name.slice(0, 1).toUpperCase()}</T>
    </span>
  );
}

function RowEnd({ row }: { row: VoiceDialogueRow }) {
  const { link, action } = row;
  if (!link && !action) return null;
  return (
    <>
      {link ? (
        <>
          {' '}
          <Link
            href={link.href}
            className="pointer-events-auto"
            onClick={link.onOpen ? (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); link.onOpen?.(); } : undefined}
            data-testid="voice-dialogue-link"
          >
            {link.label}
          </Link>
        </>
      ) : null}
      {action ? <>{' '}<Button variant="link" className="pointer-events-auto" onClick={action.onAction} data-testid="voice-dialogue-action">{action.label}</Button></> : null}
    </>
  );
}

function Speech({ row }: { row: VoiceDialogueSpeech }) {
  const { speaker, arriving = false } = row;
  const whole = row.text.trim();
  const text = arriving ? endOf(whole) : shortWords(whole);
  return (
    <>
      <Mark speaker={speaker} />
      <T size="sm" weight="semibold" tone={speaker.role === 'person' ? 'secondary' : 'primary'} truncate>{speaker.name}</T>
      <T size="base" tone={row.bad ? 'danger' : 'primary'} as="p" wrap title={text === whole ? undefined : whole} data-testid="voice-dialogue-words">
        {arriving ? text.split(/\s+/).filter(Boolean).map((word, i) => (
          // By place and word: a word heard again as another one comes in anew, the rest stand still.
          <span key={`${i}-${word}`} className="uic-voice-overlay-word">{i > 0 ? ' ' : ''}{word}</span>
        )) : text}
        {arriving ? <span aria-hidden="true" className="uic-voice-overlay-caret" /> : null}
        <RowEnd row={row} />
      </T>
    </>
  );
}

function Activity({ row }: { row: VoiceDialogueActivity }) {
  const status = row.bad ? 'failed' : row.status ?? 'done';
  const icon = row.icon ?? (status === 'running' ? <Spinner size="sm" decorative /> : status === 'failed' ? <WarningIcon size={13} /> : <CheckIcon size={13} />);
  return (
    <Inline gap="xs" wrap={false} className="uic-voice-dialogue-did min-w-0" data-status={status}>
      <span aria-hidden="true" className="inline-flex shrink-0 items-center">{icon}</span>
      <T size="sm" tone={status === 'failed' ? 'danger' : 'secondary'} truncate title={row.text} data-testid="voice-dialogue-words">{shortWords(row.text, 1, 160)}<RowEnd row={row} /></T>
    </Inline>
  );
}

function Row({ item: { row, depth }, fresh }: { item: VoiceDialogueItem; fresh: boolean }) {
  const [arrived] = useState(fresh);
  const time = clock(row.at);
  return (
    <div className="uic-voice-dialogue-row" data-depth={depth} data-kind={row.kind === 'speech' && row.speaker.role === 'person' ? 'request' : row.kind} data-new={arrived ? '' : undefined} aria-hidden={depth === 'gone' || depth === 'ahead' ? true : undefined} data-testid="voice-dialogue-row">
      <div className="min-h-0 overflow-hidden">
        <div className="uic-voice-dialogue-cols py-1">
          {row.kind === 'speech' ? <Speech row={row} /> : <Activity row={row} />}
          <T size="xs" tone="tertiary" tabular className="uic-voice-dialogue-time justify-self-end">{time}</T>
        </div>
      </div>
    </div>
  );
}

/** The newest finished words that are not the person's own, for a screen reader: whole, once. */
function told(rows: readonly VoiceDialogueRow[]): string {
  const row = rows.at(-1);
  if (!row || (row.kind === 'speech' && (row.arriving || row.speaker.role === 'person')) || (row.kind === 'activity' && row.status === 'running')) return '';
  return row.kind === 'speech' ? `${row.speaker.name}: ${shortWords(row.text)}` : row.text;
}

/**
 * Rows over one that grew by a line, or over a card that went, glide to their new
 * place. Returns the box that glides; it and what clips it are watched, so that
 * words cut at the top fade out there (`data-cut`).
 */
function useGlide(newest: string | undefined, card: RefObject<HTMLElement | null>, still: boolean, shown: boolean) {
  const rows = useRef<HTMLDivElement>(null);
  const was = useRef({ newest, line: 0, card: 0 });
  useLayoutEffect(() => {
    const line = rows.current?.querySelector<HTMLElement>(':scope > :last-child .uic-voice-dialogue-cols')?.offsetHeight ?? 0;
    const now = { newest, line, card: card.current?.offsetHeight ?? 0 };
    const by = (was.current.newest === newest && was.current.line ? line - was.current.line : 0) - (now.card ? 0 : was.current.card);
    was.current = now;
    if (by !== 0 && !still) rows.current?.animate?.([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.22, 0.8, 0.3, 1)' });
  });
  useEffect(() => {
    const el = rows.current;
    const place = el?.parentElement;
    if (!el || !place || typeof ResizeObserver === 'undefined') return;
    const sizes = new ResizeObserver(() => { place.toggleAttribute('data-cut', el.offsetHeight > place.clientHeight + 1); });
    sizes.observe(el);
    sizes.observe(place);
    return () => sizes.disconnect();
  }, [shown]);
  return rows;
}

/** Whether the last words are still being read: from the moment nobody speaks any more, for as long as they take. */
function useReading(rows: readonly VoiceDialogueRow[], busy: boolean): boolean {
  const last = rows.at(-1);
  const key = last ? `${last.id} ${last.text}` : '';
  const [reading, setReading] = useState(false);
  /** Another conversation was opened: all that stands of it is to be read, not its last words. */
  const [whole, setWhole] = useState('');
  const before = useRef({ key, busy, id: last?.id });
  const now = useRef(rows);
  now.current = rows;
  useEffect(() => {
    const was = before.current;
    before.current = { key, busy, id: last?.id };
    const all = now.current;
    setWhole(!busy && was.id !== undefined && was.id !== last?.id && !all.some((r) => r.id === was.id) ? all.slice(-VOICE_DIALOGUE_VISIBLE).map((r) => shortWords(r.text)).join(' ') : '');
    if (busy) { setReading(true); return; }
    // What was there when the page opened is not news.
    if (was.key === key && !was.busy) return;
    if (!key) { setReading(false); return; }
    setReading(true);
  }, [key, busy]);
  useEffect(() => {
    if (!reading || busy) return;
    const timer = setTimeout(() => setReading(false), readingMs(whole || shortWords(key)));
    return () => clearTimeout(timer);
  }, [reading, busy, key, whole]);
  return reading;
}

/**
 * A voice conversation that floats over the foot of a page, in the fire of
 * `VoiceOverlay`: it climbs the side walls, fades out upward and has no edge. In
 * the middle is what is said, row by row. Speech has a mark, a name and a time;
 * what was done is one line with an icon. The newest stands at the bottom, the
 * earlier ones roll up and grow paler, four at a time; the wheel or the arrow keys
 * over them roll back. While somebody speaks their row grows; a card that waits
 * for the person is the last row, best with `flush`. There is nothing to type in.
 * The rows have a place of a fixed size, so a line more or a card moves nothing
 * around them; a soft shade behind them keeps them readable over any page. When
 * the last words have been read one line is left over an ember, and opens it again.
 *
 * Make it the last child of a `relative` box; one for a whole app is enough, in a
 * box as wide as the screen. It takes no room, lets the pointer through but for its
 * rows, and its words stand over a composer docked at the foot of that box. With
 * reduced motion there is no fire and nothing rolls.
 */
export function VoiceDialogue({
  state, level, rows: given, card = null, hint, control, foot, rest = 'line', restForMs, label = 'Voice dialogue', className, 'data-testid': testId = 'voice-dialogue',
}: VoiceDialogueProps) {
  const reduced = usePrefersReducedMotion();
  const rows = useMemo(() => inTime(given), [given]);
  const waiting = card != null && card !== false;
  const busy = state === 'listening' || state === 'thinking' || state === 'speaking' || rows.at(-1)?.kind === 'activity' && (rows.at(-1) as VoiceDialogueActivity).status === 'running';
  const reading = useReading(rows, busy || waiting);
  const [opened, setOpened] = useState(false);
  const [back, setBack] = useState(0);
  const [over, setOver] = useState(false);
  const [spent, setSpent] = useState(false);
  const stand: VoiceDialogueStand = dialogueStand({ busy, waiting, reading, opened, hasRows: rows.length > 0, hint: !!hint || !!control, rest: spent ? 'away' : rest });
  const open = stand === 'open';

  // Something new is always seen: whoever had rolled back is brought to it.
  const newest = rows.at(-1)?.id;
  useEffect(() => { setBack(0); }, [newest, busy, waiting]);
  useEffect(() => { if (busy || waiting) setOpened(false); }, [busy, waiting]);
  useEffect(() => {
    if (!opened || over) return;
    const timer = setTimeout(() => { setOpened(false); setBack(0); }, LEFT_MS);
    return () => clearTimeout(timer);
  }, [opened, over]);
  useEffect(() => {
    if (open) { setSpent(false); return; }
    if (restForMs === undefined || over) return;
    const timer = setTimeout(() => setSpent(true), restForMs);
    return () => clearTimeout(timer);
  }, [open, restForMs, over]);

  // It fades with its last rows in it.
  const shows = useStay(open, FOLD_MS);
  const there = stand !== 'away' || !!foot;
  const mounted = useStay(there, FIRE_MS);

  const most = mostBack(rows.length, waiting);
  const roll = useCallback((by: number) => {
    setOpened((was) => was || !open);
    setBack((was) => Math.min(most, Math.max(0, was + by)));
  }, [most, open]);
  const rolls = most > 0;

  // The wheel, by hand: React listens to it passively, and the page under the band must not move with it.
  const box = useRef<HTMLDivElement>(null);
  const wheel = useRef(0);
  useEffect(() => {
    const el = box.current;
    if (!el || !rolls) return;
    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest('[data-voice-dialogue-card]')) return;
      e.preventDefault();
      wheel.current += e.deltaY;
      const steps = Math.trunc(wheel.current / WHEEL_STEP);
      if (steps) { wheel.current -= steps * WHEEL_STEP; roll(-steps); }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [rolls, roll, stand]);
  // The arrow keys, while the pointer is over it: it holds no focus of its own to lose.
  useEffect(() => {
    if (!over || !rolls) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isEditableElement(document.activeElement)) return;
      if (document.activeElement?.closest('[data-voice-dialogue-card]')) return;
      e.preventDefault();
      e.stopPropagation();
      roll(e.key === 'ArrowUp' ? 1 : -1);
    };
    globalThis.addEventListener('keydown', onKey, true);
    return () => globalThis.removeEventListener('keydown', onKey, true);
  }, [over, rolls, roll]);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && opened) { e.stopPropagation(); setOpened(false); setBack(0); }
    else if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && rolls && !over) { e.preventDefault(); roll(e.key === 'ArrowUp' ? 1 : -1); }
  };

  // A row nobody has seen rolls in; those that were there when the band came up stand.
  const seen = useRef<Set<string> | null>(null);
  seen.current ??= new Set(rows.map((r) => r.id));
  const known = seen.current;
  useEffect(() => { if (shows) for (const r of rows) known.add(r.id); });

  const items = dialogueWindow(rows, { back, waiting });
  const from = Math.max(0, items.findIndex((i) => i.depth !== 'gone') - OVER);
  const exchange = open ? [] : lastExchange(rows);
  const section = useRef<HTMLDivElement>(null);
  const docked = useDockedHeight(section, mounted);
  const asks = useRef<HTMLDivElement>(null);
  const glides = useGlide(newest, asks, reduced, shows);
  // At rest an ember is left, but not over a composer, which is to be read then.
  const burns = !reduced && (open || (stand === 'rest' && docked === 0));
  const fire = useStay(burns, FIRE_MS) && !reduced;
  if (!mounted) return null;

  return (
    <div
      ref={section}
      data-testid={testId}
      data-stand={stand}
      {...(waiting ? { 'data-asks': '', 'data-takes-escape': '' } : {})}
      className={cn('uic-voice-dialogue pointer-events-none absolute inset-0 z-20 overflow-hidden', !there && 'uic-voice-dialogue-out', className)}
    >
      {fire && (
        // The same box as `VoiceOverlay`: one fire, whichever of the two raises it.
        <div data-testid={`${testId}-band`} data-state={open ? state : burns ? 'ember' : 'leaving'} className={cn('uic-voice-overlay absolute inset-x-0 bottom-0 h-[min(34%,26rem)] overflow-hidden', !burns && 'uic-voice-overlay-out')}>
          <VoiceField state={state} level={level} still={false} resting={waiting} ember={!open} />
        </div>
      )}
      <div
        ref={box}
        style={docked ? { bottom: docked } : undefined}
        onPointerEnter={() => setOver(true)}
        onPointerLeave={() => setOver(false)}
        onKeyDown={onKeyDown}
        className="uic-voice-dialogue-place absolute inset-x-0 bottom-0 mx-auto w-full max-w-[56rem] px-4"
        data-testid={`${testId}-place`}
      >
        <div className="uic-voice-dialogue-space flex flex-col justify-end">
          {shows && (
            <div className={cn('uic-voice-dialogue-stack relative flex min-h-0 flex-col', !open && 'uic-voice-dialogue-leaves')}>
              {(items.length > 0 || waiting) && <div aria-hidden="true" className="uic-voice-dialogue-shade" />}
              <div role="log" aria-label={label} aria-live="off" tabIndex={rolls ? 0 : undefined} data-rolled={back > 0 ? '' : undefined} className="uic-voice-dialogue-rows relative flex min-h-0 flex-col justify-end overflow-hidden outline-none" data-testid={`${testId}-rows`}>
                <div ref={glides} className="flex flex-none flex-col">
                  {items.slice(from).map((item) => <Row key={item.row.id} item={item} fresh={!known.has(item.row.id)} />)}
                </div>
              </div>
              {waiting && (
                <div data-voice-dialogue-card="" className="uic-voice-dialogue-ask pointer-events-auto relative" data-testid={`${testId}-card`}>
                  <div className="min-h-0 overflow-hidden">
                    <div ref={asks} className="uic-voice-dialogue-cols pb-1 pt-2">
                      <div className="uic-voice-dialogue-card col-start-3 col-end-5 min-w-0 overflow-y-auto">{card}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        {/* Its height is kept whatever stands in it, so that nothing over it moves. */}
        <div className="relative flex h-10 items-center gap-3">
          <div className="min-w-0 flex-1">
            {open && (hint || back > 0) && (
              <div className="uic-voice-dialogue-cols items-center">
                <T size="xs" tone="tertiary" truncate className="col-start-3" data-testid={`${testId}-hint`}>{back > 0 ? 'Earlier. Roll down for the newest' : hint}</T>
              </div>
            )}
            {!open && (exchange.length > 0 || hint || control) && (stand === 'rest' || !there) && (
              <Inline gap="md" justify={exchange.length > 0 ? 'between' : 'center'} wrap={false} className="uic-voice-dialogue-line relative min-w-0" data-testid={`${testId}-line`}>
                <div aria-hidden="true" className="uic-voice-dialogue-shade" />
                {exchange.length > 0 && (
                  <button type="button" aria-label="Show the dialogue" onClick={() => { setOpened(true); setOver(true); }} className="pointer-events-auto relative flex min-w-0 cursor-pointer items-center gap-4 border-0 bg-transparent p-0">
                    {exchange.map((r, i) => (
                      <Inline key={r.id} gap="sm" wrap={false} className={i === 0 && exchange.length > 1 ? 'max-w-1/2 shrink-0' : 'min-w-0'}>
                        {r.kind === 'speech' ? <Mark speaker={r.speaker} /> : <span aria-hidden="true" className="inline-flex shrink-0 text-text-tertiary"><CheckIcon size={13} /></span>}
                        <T size="sm" tone="secondary" truncate>{shortWords(r.text, 1, 90)}</T>
                      </Inline>
                    ))}
                  </button>
                )}
                {hint ? <T size="xs" tone="tertiary" className="relative shrink-0">{hint}</T> : null}
              </Inline>
            )}
          </div>
          {control && there ? <span className="pointer-events-auto relative inline-flex shrink-0 items-center" data-testid={`${testId}-control`}>{control}</span> : null}
        </div>
        {foot ? <Stack gap="none" className="pointer-events-auto relative pb-3 pt-1" data-testid={`${testId}-foot`}>{foot}</Stack> : null}
      </div>
      <T className="sr-only" role="status">{open ? told(rows) : ''}</T>
    </div>
  );
}

export type { VoiceDialogueActivity, VoiceDialogueDepth, VoiceDialogueRow, VoiceDialogueSpeaker, VoiceDialogueSpeech };
export default VoiceDialogue;
