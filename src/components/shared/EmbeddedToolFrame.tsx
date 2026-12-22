// EmbeddedToolFrame — another application inside a pane: a notebook server, an
// editor, a dashboard, served from its own host name through a gateway the
// host trusts to decide who gets in. It draws the title row (the host's
// actions, "Open in its own tab"), says where the tool is in its life
// (starting, ready, connection lost, stopped), and keeps the frame alive.
//
// THE FRAME IS NOT REMOUNTED. A reload throws away what the person has open,
// so one <iframe> stays in one place from the first `src` until the tool is
// stopped: every message is drawn over it, not instead of it, and a re-render
// with new arrays or handlers changes no attribute. Only a different `src`
// navigates it. (Moving the component itself in the tree still remounts it;
// a host that hides the pane should hide it with CSS.)
//
// WHAT THE TOOL MAY DO is the host's choice, from a small default: scripts, forms
// and its own origin's cookies and storage. Never downloads, pop-ups, dialogs,
// clipboard or camera unless the host adds them. `allow-same-origin` is only safe
// for a page on ANOTHER origin (with scripts, a page on ours could take its own
// sandbox off), so it is left out whenever `src` is on the page's own origin. The
// page's address is never sent as a referrer: it may hold an invitation token.
//
// KEYBOARD. Tab goes in like any other stop, and a "Skip past" button before
// the frame goes round it. Keys pressed inside another origin never reach this
// page, so a tool that keeps Tab for itself (an editor, a terminal) can hand
// focus back by posting `{ type: EMBEDDED_TOOL_LEAVE }` to its parent; focus
// then lands on the title row. When the connection drops while the person is
// inside, focus moves to "Try again", and back into the tool once it is ready.

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { safeHref } from '../../lib/safeHref';
import { Button } from '../ui/Button';
import { ExternalLinkIcon } from '../ui/Icons';
import { Link } from './Link';
import { Spinner } from './Spinner';
import { T } from './Text';

export type EmbeddedToolStatus = 'starting' | 'ready' | 'lost' | 'stopped';

/** What a tool may do unless the host says otherwise; spread it to add to it. */
export const EMBEDDED_TOOL_SANDBOX = ['allow-scripts', 'allow-forms', 'allow-same-origin'] as const;
/** The `type` of the message an embedded page posts to its parent to give the keyboard back. */
export const EMBEDDED_TOOL_LEAVE = 'embedded-tool:leave';

export interface EmbeddedToolFrameProps {
  /** The tool's name: the title, and what the frame is called to a screen reader. */
  title: string;
  /** Its address, on its own host name. Leave out while there is none yet. */
  src?: string;
  status: EmbeddedToolStatus;
  /** A sentence under the status: what is happening, or what the person can do. */
  message?: ReactNode;
  /** "Try again" when the connection is lost. A returned promise keeps the button busy. */
  onRetry?: () => void | Promise<unknown>;
  /** "Start again" when the tool has stopped. A returned promise keeps the button busy. */
  onStart?: () => void | Promise<unknown>;
  /** The host's controls, in the title row. */
  actions?: ReactNode;
  /** Where "Open in its own tab" goes. Default: `src`. `false` leaves the link out. */
  openHref?: string | false;
  /**
   * `false` where the page already names the tool (a tab, a header) and the tool needs the height. The row is then
   * out of sight and takes no room; it shows itself over the tool while the keyboard is on it (EMBEDDED_TOOL_LEAVE).
   */
  titleRow?: boolean;
  /** Sandbox tokens. Default `EMBEDDED_TOOL_SANDBOX`. */
  sandbox?: readonly string[];
  /** Browser features the tool may use: `['clipboard-write', 'fullscreen']`. Default none. */
  allow?: readonly string[];
  className?: string;
  'data-testid'?: string;
}

const originOf = (href: string): string | null => {
  try {
    return new URL(href, window.location.href).origin;
  } catch {
    return null;
  }
};

export function EmbeddedToolFrame({
  title,
  src,
  status,
  message,
  onRetry,
  onStart,
  actions,
  openHref,
  titleRow = true,
  sandbox = EMBEDDED_TOOL_SANDBOX,
  allow = [],
  className,
  'data-testid': testId = 'embedded-tool',
}: EmbeddedToolFrameProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLSpanElement>(null);
  const recover = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const address = status === 'stopped' ? null : safeHref(src);
  const origin = address ? originOf(address) : null;
  const ownOrigin = origin !== null && origin === window.location.origin;
  const tokens = sandbox.filter((token) => !(ownOrigin && token === 'allow-same-origin')).join(' ');
  // Ready but still loading looks the same to the person as starting.
  const usable = status === 'ready' && address !== null && loaded === address;
  const own = openHref === false ? undefined : openHref ?? address ?? undefined;

  // Follow the person: out of the frame when it can no longer be used, and
  // back into it if they were waiting on its message when it recovered.
  const wasInside = useRef(false);
  useLayoutEffect(() => {
    if (!usable) {
      if (document.activeElement !== frame.current || !frame.current) return;
      wasInside.current = true;
      (recover.current ?? titleRef.current)?.focus();
    } else if (wasInside.current) {
      wasInside.current = false;
      const at = document.activeElement;
      if (!at || at === document.body || at === recover.current || at === titleRef.current) frame.current?.focus();
    }
  }, [usable, status]);

  useEffect(() => {
    if (origin === null) return undefined;
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || !frame.current) return;
      if ((event.data as { type?: unknown } | null)?.type === EMBEDDED_TOOL_LEAVE) titleRef.current?.focus();
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [origin]);

  const act = (handler: () => void | Promise<unknown>) => {
    const result: unknown = handler();
    if (!result || typeof (result as Promise<unknown>).then !== 'function') return;
    setBusy(true);
    const settle = () => setBusy(false);
    void (result as Promise<unknown>).then(settle, settle);
  };

  const heading = { starting: `Starting ${title}`, ready: `Opening ${title}`, lost: `Lost the connection to ${title}`, stopped: `${title} has stopped` }[status];
  const waiting = status === 'starting' || status === 'ready';
  const recovery = status === 'lost' && onRetry ? { label: 'Try again', run: onRetry } : status === 'stopped' && onStart ? { label: 'Start again', run: onStart } : null;

  return (
    <section
      aria-label={title}
      data-testid={testId}
      data-status={status}
      className={cn('relative flex h-full min-h-0 min-w-0 flex-col bg-surface text-text-primary', className)}
    >
      <div
        className={cn('flex h-10 shrink-0 items-center gap-2 border-b border-border px-3',
          !titleRow && 'absolute inset-x-0 top-0 z-10 bg-surface not-focus-within:sr-only')}
        data-testid={`${testId}-title-row`}
      >
        <div ref={titleRef} tabIndex={-1} className="min-w-0 flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-primary">
          <T size="sm" weight="semibold" truncate>{title}</T>
        </div>
        {actions}
        {own && status === 'ready' && (
          <Link href={own} external className="inline-flex shrink-0 items-center gap-1 text-xs" data-testid={`${testId}-open`}>
            Open in its own tab
            <ExternalLinkIcon size={12} />
          </Link>
        )}
      </div>

      <div className="relative min-h-0 flex-1">
        {usable && (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => after.current?.focus()}
            className="sr-only bg-surface focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:px-2.5 focus:py-1.5"
            data-testid={`${testId}-skip`}
          >
            {`Skip past ${title}`}
          </Button>
        )}
        {address && (
          <iframe
            ref={frame}
            title={title}
            src={safeHref(address) ?? undefined}
            sandbox={tokens}
            allow={allow.join('; ')}
            referrerPolicy="no-referrer"
            inert={!usable}
            onLoad={() => setLoaded(address)}
            className="block h-full w-full border-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            data-testid={`${testId}-frame`}
          />
        )}
        {/* While the connection is down the work shows through behind the message: it is still there. */}
        {!usable && (
          <div
            role={status === 'lost' ? 'alert' : 'status'}
            className={cn('absolute inset-0 grid place-items-center p-4', status === 'lost' ? 'bg-surface/70' : 'bg-surface')}
            data-testid={`${testId}-message`}
          >
            <div className={cn('flex flex-col items-center gap-3 p-5 text-center', status === 'lost' && 'rounded-lg border border-border bg-surface shadow-md')}>
              {waiting && <Spinner size="md" decorative />}
              <T as="p" size="sm" weight="semibold" wrap>{heading}</T>
              {message != null && <T as="div" size="sm" tone="secondary" wrap className="max-w-[40ch]">{message}</T>}
              {recovery && (
                <Button ref={recover} size="sm" variant="primary" disabled={busy} aria-busy={busy || undefined} onClick={() => act(recovery.run)} data-testid={`${testId}-recover`}>
                  {recovery.label}
                </Button>
              )}
            </div>
          </div>
        )}
        <span ref={after} tabIndex={-1} className="sr-only" data-testid={`${testId}-after`}>{`End of ${title}`}</span>
      </div>
    </section>
  );
}

export default EmbeddedToolFrame;
