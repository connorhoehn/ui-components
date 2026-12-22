// Draws only the rows in view. Every row's height is known before it is drawn,
// so the rows' places are sums and nothing is measured but the scroller itself:
// a log of 2,000 entries costs the same few dozen elements as a log of 40.

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';

/** Rows drawn beyond each edge, so a flick or an arrow key lands on a row that is already there. */
const OVERSCAN = 10;
/** Used where there is no layout to measure (a server render, a test DOM). */
const UNMEASURED_HEIGHT = 480;

/** Index of the row that covers `y`, given each row's top. */
function rowAt(tops: readonly number[], y: number): number {
  let lo = 0;
  let hi = tops.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (tops[mid]! <= y) lo = mid; else hi = mid - 1;
  }
  return lo;
}

export function useRowWindow(heights: readonly number[]) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ top: 0, height: UNMEASURED_HEIGHT });

  const { tops, total } = useMemo(() => {
    let sum = 0;
    const starts = heights.map((height) => { const top = sum; sum += height; return top; });
    return { tops: starts, total: sum };
  }, [heights]);

  const read = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const next = { top: scroller.scrollTop, height: scroller.clientHeight || UNMEASURED_HEIGHT };
    setView((now) => (now.top === next.top && now.height === next.height ? now : next));
  }, []);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;
    read();
    const observer = new ResizeObserver(read);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [read]);

  /** `nearest` moves only as far as it must; `start` puts the row at the top. */
  const scrollToRow = useCallback((index: number, to: 'nearest' | 'start' = 'nearest') => {
    const scroller = scrollerRef.current;
    const top = tops[index];
    if (!scroller || top === undefined) return;
    const height = scroller.clientHeight || UNMEASURED_HEIGHT;
    const bottom = top + heights[index]!;
    if (to === 'start' || top < scroller.scrollTop) scroller.scrollTop = top;
    else if (bottom > scroller.scrollTop + height) scroller.scrollTop = bottom - height;
    read();
  }, [heights, read, tops]);

  const first = Math.max(0, rowAt(tops, view.top) - OVERSCAN);
  const last = Math.min(heights.length - 1, rowAt(tops, view.top + view.height) + OVERSCAN);
  return { scrollerRef, onScroll: read, tops, total, first, last, scrollToRow };
}
