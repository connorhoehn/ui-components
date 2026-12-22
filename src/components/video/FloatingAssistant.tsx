// ui-components/src/components/video/FloatingAssistant.tsx
//
// A call's assistant as one round button over the page: its mark, and what may
// be asked of it by hand in a small popover from the button (a few requests,
// and the hold-to-talk control for somebody allowed to take its ear). Asking
// aloud is the ordinary way, so nothing else is drawn. It takes nothing from
// the page's layout, can be dragged or moved with the arrow keys, and stays
// where it was put (`FloatingPanel` bare).
//
// Its state is a ring and no words: `ring-info` while somebody has its ear and
// a green one that spreads while it speaks, the colours `CallFaces` uses. A
// screen reader hears the words (`assistantFloorWords`).
//
//   <FloatingAssistant assistantName="Milo" speaking={speaking} floor={floor} hold={hold}
//     options={[{ id: 'time', label: 'How much time is left?', onSelect: ask }]}
//     within={() => stage.current} persistKey="room.milo" />

import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { FloatingPanel } from '../shared/FloatingPanel';
import { InlinePopover } from '../shared/InlinePopover';
import { T } from '../shared/Text';
import { AssistantMark } from '../social/AssistantMark';
import { assistantFloorWords, type AssistantBarFloor, type AssistantBarHold } from './AssistantBar';
import { HoldToTalkButton } from './HoldToTalkButton';

export interface FloatingAssistantOption {
  id: string;
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  testId?: string;
}

export interface FloatingAssistantProps {
  /** The assistant's name: the button's own, and in every sentence. */
  assistantName: string;
  /** What may be asked of it by hand. Choosing one closes the popover. */
  options: readonly FloatingAssistantOption[];
  /** The assistant is heard now. */
  speaking?: boolean;
  /** Who has its ear now; null or omitted: nobody. */
  floor?: AssistantBarFloor | null;
  /** This viewer's id, so their own floor reads "You are talking to …". */
  selfId?: string | null;
  /** The hold button's handlers, as `AssistantBar` takes them; null or omitted: this viewer may not hold. Space is left to the page. */
  hold?: AssistantBarHold | null;
  /** A refused press, in words (the app clears it). */
  refusal?: string | null;
  /** The part of the page it stays in, at its bottom right corner until it is moved. Default: the window. */
  within?: () => Element | null;
  /** Where its place is kept (localStorage). */
  persistKey?: string;
  /** The popover opened or closed. */
  onOpenChange?: (open: boolean) => void;
  zIndexClassName?: string;
  /** Root test id; parts get `-button`, `-options`, `-hold`, `-floor`. */
  'data-testid'?: string;
}

/** Less room than this over the button, in px, and the popover opens under it. */
const POPOVER_ROOM = 190;

export function FloatingAssistant({
  assistantName, options, speaking = false, floor = null, selfId = null, hold = null, refusal = null, within, persistKey, onOpenChange,
  zIndexClassName = 'z-[9400]', 'data-testid': testId = 'floating-assistant',
}: FloatingAssistantProps) {
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const tell = useRef(onOpenChange);
  tell.current = onOpenChange;
  const told = useRef(false);
  useEffect(() => { if (told.current !== open) { told.current = open; tell.current?.(open); } }, [open]);
  useEffect(() => () => { if (told.current) tell.current?.(false); }, []);

  const holding = !!hold?.holding;
  const words = holding ? `You are talking to ${assistantName}` : assistantFloorWords(assistantName, floor, selfId);
  const othersFloor = !holding && !!floor && floor.userId !== selfId;
  const state = speaking ? 'speaking' : words ? 'listening' : 'idle';
  const under = open && (button.current?.getBoundingClientRect().top ?? POPOVER_ROOM) < POPOVER_ROOM;
  // A talk that is on keeps the popover: its button is what ends it.
  const close = () => { if (!holding) setOpen(false); };
  const closing = useRef(close);
  closing.current = close;
  // A press inside a frame in the page (a notebook) never reaches the page: what the page sees is that the frame has the focus.
  useEffect(() => {
    if (!open) return;
    const onBlur = () => setTimeout(() => { if (document.activeElement?.tagName === 'IFRAME') closing.current(); }, 0);
    window.addEventListener('blur', onBlur);
    return () => window.removeEventListener('blur', onBlur);
  }, [open]);

  return (
    <>
      <FloatingPanel open bare pressable title={assistantName} defaultPosition="bottom-right" widthClassName="w-10" zIndexClassName={zIndexClassName}
        {...(within ? { within } : {})} {...(persistKey ? { persistKey } : {})} onDragStart={close} data-testid={testId}>
        <button
          ref={button}
          data-ui-part=""
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={assistantName}
          aria-description="Drag it, or move it with the arrow keys"
          title={words ?? assistantName}
          onClick={() => { if (open) close(); else setOpen(true); }}
          data-state={state}
          data-testid={`${testId}-button`}
          className={cn(
            'relative block h-10 w-10 cursor-pointer rounded-full border-0 bg-surface p-0 shadow-lg transition-shadow hover:shadow-xl',
            'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
            state === 'listening' && 'ring-2 ring-info ring-offset-2 ring-offset-surface',
            state === 'speaking' && 'ring-2 ring-success ring-offset-2 ring-offset-surface',
          )}
        >
          {speaking && <span aria-hidden="true" className="uic-assistant-wave" />}
          {speaking && <span aria-hidden="true" className="uic-assistant-wave uic-assistant-wave--late" />}
          <AssistantMark size={40} className="relative rounded-full" />
        </button>
        <T className="sr-only" role="status" data-testid={`${testId}-floor`}>{refusal ?? words ?? ''}</T>
      </FloatingPanel>
      {/* Beside the panel, not in it: a press in the popover is no drag of the button. */}
      <InlinePopover trigger={button} open={open} onClose={close} placement={under ? 'bottom-end' : 'top-end'} offset={10} aria-label={assistantName}
        kind="assistant" className="p-1" data-testid={`${testId}-options`}>
        {options.map((o) => (
          <button
            key={o.id}
            data-ui-part=""
            type="button"
            disabled={o.disabled}
            onClick={() => { setOpen(false); o.onSelect(); }}
            data-testid={o.testId ?? `${testId}-${o.id}`}
            className="flex h-9 w-full cursor-pointer items-center rounded-md border-0 bg-transparent px-3 text-left hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            <T size="sm" className="whitespace-nowrap">{o.label}</T>
          </button>
        ))}
        {hold && (
          <div className="mt-1 flex items-center justify-between gap-4 border-t border-border py-1 pl-3 pr-1">
            {/* The button says the same, and the status above a refusal. */}
            <T size="sm" aria-hidden="true" tone={refusal || othersFloor ? 'secondary' : 'primary'}>
              {refusal ?? (othersFloor ? words : holding ? 'Release to send' : 'Hold to talk')}
            </T>
            <HoldToTalkButton
              key={hold.resetKey ?? 'hold'}
              size="sm"
              maxDurationMs={hold.maxDurationMs ?? 30_000}
              label={othersFloor && words ? words : hold.label ?? `Hold to talk to ${assistantName}`}
              talkingLabel={hold.talkingLabel ?? `Talking to ${assistantName}, release to send`}
              disabled={othersFloor}
              onStart={hold.onStart}
              onEnd={(ms) => { setOpen(false); hold.onEnd(ms); }}
              onCancel={hold.onCancel}
              data-testid={`${testId}-hold`}
            />
          </div>
        )}
      </InlinePopover>
    </>
  );
}

export default FloatingAssistant;
