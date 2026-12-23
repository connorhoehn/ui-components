import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import { POPOVER_KEEPOUT_ATTR } from '../shared/InlinePopover';

/** How often a dock that came, went or grew under the band is looked for. */
const LOOK_MS = 500;
/** A dock higher than this share of the page is not stood on: there would be no page left. */
const MOST = 0.6;

/** True while `on`, and for `ms` after it: for what fades with its last picture in it. */
export function useStay(on: boolean, ms: number): boolean {
  const [stays, setStays] = useState(on);
  useEffect(() => {
    if (on) { setStays(true); return; }
    const timer = setTimeout(() => setStays(false), ms);
    return () => clearTimeout(timer);
  }, [on, ms]);
  return on || stays;
}

/** How far a composer that is docked at the foot of the band's own box reaches up, in px: the band stands on it. */
export function dockedHeight(band: HTMLElement | null): number {
  const page = band?.offsetParent;
  if (!band || !page) return 0;
  const box = page.getBoundingClientRect();
  let top = box.bottom;
  for (const el of page.querySelectorAll<HTMLElement>(`[${POPOVER_KEEPOUT_ATTR}]`)) {
    if (band.contains(el) || el.closest('[inert]')) continue;
    const r = el.getBoundingClientRect();
    // At the foot, and not a panel that hangs in the middle of the page.
    if (r.width > 0 && r.height > 0 && box.bottom - r.bottom < 48) top = Math.min(top, r.top);
  }
  const high = box.bottom - top;
  return high > 0 && high < box.height * MOST ? Math.ceil(high) + 8 : 0;
}

export function useDockedHeight(band: RefObject<HTMLElement | null>, on: boolean): number {
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    if (!on) return;
    const look = () => setHeight(dockedHeight(band.current));
    look();
    const timer = setInterval(look, LOOK_MS);
    return () => clearInterval(timer);
  }, [band, on]);
  return height;
}
