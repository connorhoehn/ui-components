// ui-components/src/components/video/SpeechBubble.tsx
//
// What somebody is saying now, in a small bubble over the page beside their
// picture (a `CallFaces` face, a call tile): the name, then the words on up to
// four lines, and Open when they sent a file. It is an overlay, so it takes
// nothing from the page's layout, and only the bubble itself catches a click;
// it never takes focus. The host says when it goes: `onHold` tells it that the
// pointer is on the bubble. One at a time: draw the newest.
//
// It is not a live region. Say each line once from a `LiveRegion` that stays
// mounted. `SpokenCaption` is a card of its own under a stage.

import { createPortal } from 'react-dom';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { CloseIcon } from '../ui/Icons';
import { Button } from '../ui/Button';
import { T } from '../shared/Text';

export interface SpeechBubbleProps {
  /** Who says it. */
  name: string;
  /** What they are, after the name: "Tester". Since 2.576.0. */
  role?: string;
  /** The words. */
  text: string;
  /** Something they sent with it. */
  file?: { title: string; onOpen: () => void; testId?: string };
  /**
   * The picture it belongs to, asked for again as the page moves (a dragged
   * group, a resize). Null: the bubble stands in the page's top right corner.
   */
  anchor: () => Element | null;
  /** `below` (default) the picture, `above` it (below where there is no room), or `beside` it, on the side with the room. */
  side?: 'below' | 'above' | 'beside';
  /** Every word, on as many lines as it takes: for a question somebody has to answer. Default: four lines. */
  whole?: boolean;
  /** A press on the words: the whole conversation. */
  onOpen?: () => void;
  openLabel?: string;
  onClose: () => void;
  /** The pointer came onto the bubble, or left it. */
  onHold?: (held: boolean) => void;
  className?: string;
  'data-testid'?: string;
}

const WIDTH = 320;
const GAP = 10;
const EDGE = 16;
const TIP = 12;
const between = (n: number, low: number, high: number) => Math.min(Math.max(n, low), Math.max(low, high));

interface Place { left: number; top: number; tip: { left?: number; top?: number; right?: number; bottom?: number } | null }

/** Where the bubble stands, from the picture's box, the bubble's height and the window. Exported for its test. */
export function speechBubblePlace(at: { left: number; top: number; right: number; bottom: number } | null, side: 'below' | 'above' | 'beside', height: number, view: { width: number; height: number }, width = WIDTH): Place {
  if (!at) return { left: view.width - width - EDGE, top: EDGE, tip: null };
  if (side === 'beside') {
    const left = at.left - GAP - width >= EDGE;
    const top = between(at.top, EDGE, view.height - height - EDGE);
    const tipTop = between((at.top + at.bottom) / 2 - top - TIP / 2, TIP, height - 2 * TIP);
    return { left: left ? at.left - GAP - width : between(at.right + GAP, EDGE, view.width - width - EDGE), top, tip: left ? { right: -TIP / 2, top: tipTop } : { left: -TIP / 2, top: tipTop } };
  }
  const middle = (at.left + at.right) / 2;
  // Over a button in a corner of something, its edge in line with the button's: the words stay over what the button stands on.
  const wanted = side === 'above' ? (middle > view.width / 2 ? at.right - width : at.left) : middle - width / 2;
  const left = between(wanted, EDGE, view.width - width - EDGE);
  const tip = { left: between(middle - left - TIP / 2, TIP, width - 2 * TIP) };
  const over = at.top - GAP - height;
  if (side === 'above' && over >= EDGE) return { left, top: over, tip: { ...tip, bottom: -TIP / 2 } };
  return { left, top: at.bottom + GAP, tip: { ...tip, top: -TIP / 2 } };
}

export function SpeechBubble({ name, role, text, file, anchor, side = 'below', whole = false, onOpen, openLabel = 'Open the chat', onClose, onHold, className, 'data-testid': testId = 'speech-bubble' }: SpeechBubbleProps) {
  const root = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const find = useRef(anchor);
  find.current = anchor;
  useLayoutEffect(() => {
    const put = () => {
      const next = speechBubblePlace(find.current()?.getBoundingClientRect() ?? null, side, root.current?.offsetHeight ?? 0, { width: window.innerWidth, height: window.innerHeight }, Math.min(WIDTH, window.innerWidth - 2 * EDGE));
      setPlace((was) => (JSON.stringify(was) === JSON.stringify(next) ? was : next));
    };
    put();
    // The picture moves with its group or the row; a look at its box per frame follows it for the seconds a bubble is up.
    let frame = requestAnimationFrame(function follow() { put(); frame = requestAnimationFrame(follow); });
    return () => cancelAnimationFrame(frame);
  }, [side]);
  // Gone while pointed at: the host must not go on holding the next one.
  const hold = useRef(onHold);
  hold.current = onHold;
  useEffect(() => () => hold.current?.(false), []);

  const words = (
    <>
      <T as="p" size="sm" weight="semibold" truncate>{name}{role && <span className="font-normal text-text-secondary">{`, ${role}`}</span>}</T>
      <T as="p" size="sm" className={whole ? undefined : 'line-clamp-4'} data-testid={`${testId}-words`}>{text}</T>
    </>
  );
  return createPortal(
    <div
      ref={root}
      className={cn('fixed z-[10010] w-80 max-w-[calc(100vw-1.5rem)] rounded-xl border border-border bg-surface shadow-lg', !place && 'invisible', className)}
      // Measured from the picture, so a style and not a class.
      style={place ? { left: place.left, top: place.top } : undefined}
      onPointerEnter={() => onHold?.(true)}
      onPointerLeave={() => onHold?.(false)}
      data-testid={testId}
      data-side={side}
    >
      {place?.tip && <span aria-hidden="true" className={cn('absolute h-3 w-3 rotate-45 border-border bg-surface', side === 'beside' ? (place.tip.right !== undefined ? 'border-r border-t' : 'border-b border-l') : place.tip.bottom !== undefined ? 'border-b border-r' : 'border-l border-t')} style={place.tip} />}
      <div className="relative flex items-start gap-1 py-2.5 pl-3.5 pr-1.5">
        {onOpen
          ? <button data-ui-part="" type="button" onClick={onOpen} title={openLabel} className="min-w-0 flex-1 cursor-pointer rounded border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" data-testid={`${testId}-open`}>{words}</button>
          : <div className="min-w-0 flex-1">{words}</div>}
        <button data-ui-part="" type="button" onClick={onClose} aria-label="Close" className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded border-0 bg-transparent text-text-tertiary hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-primary" data-testid={`${testId}-close`}>
          <CloseIcon size={12} />
        </button>
      </div>
      {file && <div className="relative px-3.5 pb-3"><Button variant="secondary" size="sm" onClick={file.onOpen} aria-label={`Open ${file.title}`} data-testid={file.testId ?? `${testId}-file`}>Open</Button></div>}
    </div>,
    document.body,
  );
}

export default SpeechBubble;
