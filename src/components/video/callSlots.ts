// ui-components/src/components/video/callSlots.ts
//
// Which few of a call's people are shown when there is room for a few only:
// whoever speaks now, then whoever spoke last, then the rest in the call's
// order. A place is kept: a newcomer who speaks takes the place of whoever has
// been quiet the longest, and nobody else moves, so nobody changes place while
// somebody is talking. Pure.

export interface CallSlots {
  /** The people shown, by place. */
  shown: readonly string[];
  /** Everybody who spoke and is still here, the last first. */
  spoke: readonly string[];
  speaking: readonly string[];
}
export const NO_SLOTS: CallSlots = { shown: [], spoke: [], speaking: [] };
/** How many of them a call shows over a page. */
export const CALL_SLOTS = 4;

const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((id, i) => id === b[i]);

export function seatCall(was: CallSlots, people: readonly string[], speakingNow: readonly string[], max = CALL_SLOTS): CallSlots {
  const here = (id: string) => people.includes(id);
  const speaking = speakingNow.filter(here);
  const spoke = [...speaking, ...was.spoke.filter((id) => here(id) && !speaking.includes(id))];
  const shown = was.shown.filter(here).slice(0, max);
  for (const id of [...spoke, ...people]) if (shown.length < max && !shown.includes(id)) shown.push(id);
  // How long somebody has been quiet: never having spoken is the longest.
  const quiet = (id: string) => (spoke.includes(id) ? spoke.indexOf(id) : Infinity);
  for (const id of speaking) {
    if (shown.includes(id)) continue;
    const free = shown.filter((s) => !speaking.includes(s));
    if (free.length === 0) break;
    const out = free.reduce((a, b) => (quiet(b) >= quiet(a) ? b : a));
    shown[shown.indexOf(out)] = id;
  }
  return same(shown, was.shown) && same(spoke, was.spoke) && same(speaking, was.speaking) ? was : { shown, spoke, speaking };
}
