// src/components/sheet/useSheetViewport.ts
//
// Which rows to draw. Only the rows in sight and a few beyond each edge are in
// the page; the rest is empty height, so 5,000 rows cost what forty do. State
// changes only when that window moves by a row, not on every scroll event.

import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { clamp } from './sheetRange';
import type { SheetScroll } from './sheetGeometry';

const OVERSCAN = 8;

// Until the scroller has been measured (the first render, and a DOM without
// layout) the grid draws a screenful as if it were this tall.
const UNMEASURED_HEIGHT = 640;

export interface SheetViewport {
  /** The scroller's size; 0 by 0 before it has been measured. */
  size: { width: number; height: number };
  /** The rows to draw: `first` up to, not including, `end`. */
  first: number;
  end: number;
  /** How many rows the scroller's height holds, its header row included. */
  shownRows: number;
  /** Where the scroller is now, read from the page. */
  readScroll(): SheetScroll;
  scrollTo(position: { top: number; left: number }): void;
  onScroll(): void;
}

export function useSheetViewport(scroller: RefObject<HTMLElement | null>, rowCount: number, rowHeight: number): SheetViewport {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [topRow, setTopRow] = useState(0);
  const heightOf = useRef(rowHeight);
  heightOf.current = rowHeight;

  const readScroll = useCallback((): SheetScroll => {
    const el = scroller.current;
    return {
      top: el?.scrollTop ?? 0,
      left: el?.scrollLeft ?? 0,
      width: el?.clientWidth ?? 0,
      height: el?.clientHeight || UNMEASURED_HEIGHT,
    };
  }, [scroller]);

  const onScroll = useCallback(() => {
    setTopRow(Math.floor(readScroll().top / heightOf.current));
  }, [readScroll]);

  const scrollTo = useCallback((position: { top: number; left: number }) => {
    const el = scroller.current;
    if (!el) return;
    if (el.scrollTop !== position.top) el.scrollTop = position.top;
    if (el.scrollLeft !== position.left) el.scrollLeft = position.left;
    // The scroll event comes a frame later; the rows it needs are drawn now.
    onScroll();
  }, [scroller, onScroll]);

  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => {
      setSize((was) => (was.width === el.clientWidth && was.height === el.clientHeight
        ? was
        : { width: el.clientWidth, height: el.clientHeight }));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [scroller]);

  const shownRows = Math.ceil((size.height || UNMEASURED_HEIGHT) / rowHeight);
  // A filter can leave the scroll position past the last row.
  const top = clamp(topRow, 0, Math.max(0, rowCount - shownRows));
  return {
    size,
    first: Math.max(0, top - OVERSCAN),
    end: Math.min(rowCount, top + shownRows + OVERSCAN),
    shownRows,
    readScroll,
    scrollTo,
    onScroll,
  };
}
