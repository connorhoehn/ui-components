// SplitPane — two regions side by side (or stacked, one over the other) with a divider the person can drag.
//
// Why this exists: "open the document beside the chat" needs a primary pane
// (the conversation) and a secondary one (the page), and a fixed 50/50 is the
// wrong answer for both — a chat wants a column, a document wants width, and
// which matters more changes mid-conversation. The library had layouts for a
// rail (`RailLayout`, `ExplorerLayout`) and for video (`HangoutLayout`) but
// nothing where the person decides the split. So: a divider that drags, and
// that a keyboard can nudge.
//
// ## What it deliberately does not do
//
// It does not persist the size — `onSizeChange` hands the number to the host,
// which knows what key it belongs under (per conversation? per user?). And it
// does not collapse: pass `secondary={null}` and the primary takes the room;
// a collapse affordance is the host's, because the host knows what "close the
// document" means.
//
// ## Accessibility
//
// The divider is `role="separator"` with `aria-orientation="vertical"` and
// `aria-valuenow` as the primary pane's percentage; ArrowLeft/ArrowRight move
// it by 2%, Shift by 10%, Home/End to the limits. Pointer events (not mouse
// events) so a touch or pen drags too.
//
// ## Stacked (2.534.0)
//
// `orientation="vertical"` stacks the primary over the secondary (an editor
// over its output) with the same divider turned on its side: it drags up and
// down, ArrowUp/ArrowDown move it, `minPrimaryPx` / `minSecondaryPx` are
// heights, and the separator says `aria-orientation="horizontal"` (a divider
// lying across the stack). The default, `"horizontal"`, renders exactly what
// it always has.

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface SplitPaneProps {
  primary: ReactNode;
  /** The second pane. `null` renders only the primary, no divider. */
  secondary: ReactNode | null;
  /** Primary pane width as a fraction of the whole, 0–1. Default 0.55. */
  defaultRatio?: number;
  /** Controlled ratio; when given, `onRatioChange` must move it. */
  ratio?: number;
  onRatioChange?: (ratio: number) => void;
  /** Smallest each pane may get, in px. Defaults 280 / 360. */
  minPrimaryPx?: number;
  minSecondaryPx?: number;
  /** Names the divider for assistive tech, e.g. "Resize conversation and document". */
  dividerLabel?: string;
  /** Enter / Space on the focused divider (2.438.1): a host's fold of the secondary pane. */
  onDividerActivate?: () => void;
  /** Keep a controlled split without offering a resize handle (e.g. a folded rail). */
  resizable?: boolean;
  /** Keep the primary mounted but hide it while the secondary owns a narrow viewport. */
  primaryHidden?: boolean;
  /**
   * `'horizontal'` (default): primary left, secondary right. `'vertical'`
   * (2.534.0): primary on top, secondary below, the divider dragged up and
   * down (ArrowUp / ArrowDown), the pixel floors read as heights, and the
   * separator's `aria-orientation` `horizontal`. The ratio is the primary's
   * share of the height.
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Re-clamp the ratio to the pixel floors when the window or the split's own
   * box resizes, reporting it through `onRatioChange` (default true). Pass
   * false when the host clamps the ratio it passes for itself at every width
   * and remembers `onRatioChange` as the reader's choice (SidePaneSplit, since
   * NEXT): a resize is not a choice. Since NEXT the re-clamp also follows the
   * split's box (a ResizeObserver), and reports only a ratio actually outside
   * the floors.
   */
  reclampOnResize?: boolean;
  className?: string;
  'data-testid'?: string;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function SplitPane({
  primary,
  secondary,
  defaultRatio = 0.55,
  ratio: controlled,
  onRatioChange,
  minPrimaryPx = 280,
  minSecondaryPx = 360,
  dividerLabel = 'Resize panes',
  onDividerActivate,
  resizable = true,
  primaryHidden = false,
  orientation = 'horizontal',
  reclampOnResize = true,
  className,
  'data-testid': testId = 'split-pane',
}: SplitPaneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [own, setOwn] = useState(defaultRatio);
  const ratio = controlled ?? own;
  const dragging = useRef(false);
  const vertical = orientation === 'vertical';

  const setRatio = useCallback((next: number) => {
    const root = rootRef.current;
    const rect = root?.getBoundingClientRect();
    const width = (vertical ? rect?.height : rect?.width) ?? 0;
    // Pixel floors win over the fraction: a pane you cannot use is not a pane.
    const lo = width > 0 ? minPrimaryPx / width : 0.15;
    const hi = width > 0 ? 1 - minSecondaryPx / width : 0.85;
    // Six decimals (lib-batch2; three before): a thousandth of a pixel at any
    // width, so the pane lands exactly under the pointer instead of jumping by
    // up to 0.1% (1.4px at 1440), and still no 0.42000000000000004 leaking into
    // a host's persisted value or a test's expectation.
    const clamped = Math.round(clamp(next, Math.min(lo, hi), Math.max(lo, hi)) * 1e6) / 1e6;
    if (controlled === undefined) setOwn(clamped);
    onRatioChange?.(clamped);
  }, [controlled, minPrimaryPx, minSecondaryPx, onRatioChange, vertical]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (vertical) {
      if (rect.height === 0) return;
      setRatio((e.clientY - rect.top) / rect.height);
      return;
    }
    if (rect.width === 0) return;
    setRatio((e.clientX - rect.left) / rect.width);
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* already released */ }
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    const back = vertical ? 'ArrowUp' : 'ArrowLeft';
    const forward = vertical ? 'ArrowDown' : 'ArrowRight';
    if (e.key === back) { e.preventDefault(); setRatio(ratio - step); }
    else if (e.key === forward) { e.preventDefault(); setRatio(ratio + step); }
    else if (e.key === 'Home') { e.preventDefault(); setRatio(0); }
    else if (e.key === 'End') { e.preventDefault(); setRatio(1); }
    else if ((e.key === 'Enter' || e.key === ' ') && onDividerActivate) { e.preventDefault(); onDividerActivate(); }
  };

  // A window (or a container) that shrinks under a fixed ratio can push a pane
  // below its floor; re-clamp on resize so the floors hold. Only a ratio that
  // is actually outside the floors is reported: a resize that leaves it in
  // range must not call `onRatioChange`, or a host that remembers the ratio
  // would record a size the reader never chose (SidePane then stopped
  // honouring its pane's `widthPx`).
  const hasSecondary = secondary !== null && secondary !== undefined;
  useEffect(() => {
    if (!resizable || !hasSecondary || !reclampOnResize) return undefined;
    const reclamp = () => {
      const rect = rootRef.current?.getBoundingClientRect();
      const width = (vertical ? rect?.height : rect?.width) ?? 0;
      if (width <= 0) return;
      const lo = minPrimaryPx / width;
      const hi = 1 - minSecondaryPx / width;
      const eps = 0.002;
      if (ratio < Math.min(lo, hi) - eps || ratio > Math.max(lo, hi) + eps) setRatio(ratio);
    };
    window.addEventListener('resize', reclamp);
    const root = rootRef.current;
    const observer = root && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(reclamp) : null;
    if (root) observer?.observe(root);
    return () => { window.removeEventListener('resize', reclamp); observer?.disconnect(); };
  }, [ratio, setRatio, resizable, hasSecondary, reclampOnResize, minPrimaryPx, minSecondaryPx, vertical]);

  if (secondary === null || secondary === undefined) {
    return (
      <div ref={rootRef} data-testid={testId} data-orientation={vertical ? 'vertical' : undefined} className={cn('flex h-full min-h-0 min-w-0', vertical && 'flex-col', className)}>
        <div data-testid={`${testId}-primary`} className="flex min-h-0 min-w-0 flex-1 flex-col">{primary}</div>
      </div>
    );
  }

  // Full precision (lib-batch2): rounding the share to 0.1% moved the pane off
  // the pointer; 1e-4 % only trims float noise.
  const pct = Math.round(ratio * 1e6) / 1e4;
  return (
    <div ref={rootRef} data-testid={testId} data-orientation={vertical ? 'vertical' : undefined} className={cn('flex h-full min-h-0 min-w-0', vertical && 'flex-col', className)}>
      {/* Widths are the one thing here that has to be computed, so they are the
          one place a style attribute is right: there is no class for 55.0%. */}
      <div data-testid={`${testId}-primary`} hidden={primaryHidden} className={cn('min-h-0 min-w-0 flex-col', primaryHidden ? 'hidden' : 'flex')} style={{ flexBasis: `${pct}%`, flexGrow: 0, flexShrink: 0 }}>
        {primary}
      </div>
      {resizable && <div
        role="separator"
        aria-orientation={vertical ? 'horizontal' : 'vertical'}
        aria-label={dividerLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        tabIndex={0}
        data-testid={`${testId}-divider`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        // An overlay, not a column (2.441.6): the 8px hit area sits centred on
        // the pane boundary and its negative margins give back its width, so
        // the secondary pane begins exactly where the primary ends.
        className={vertical
          ? 'group relative z-10 -my-1 h-2 shrink-0 cursor-row-resize select-none touch-none bg-transparent outline-none focus-visible:bg-primary/20'
          : 'group relative z-10 -mx-1 w-2 shrink-0 cursor-col-resize select-none touch-none bg-transparent outline-none focus-visible:bg-primary/20'}
      >
        <div className={vertical
          ? 'absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary'
          : 'absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary'} />
      </div>}
      <div data-testid={`${testId}-secondary`} className="flex min-h-0 min-w-0 flex-1 flex-col">
        {secondary}
      </div>
    </div>
  );
}

export default SplitPane;
