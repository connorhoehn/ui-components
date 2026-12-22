// src/lib/useMediaQuery.ts
//
// Whether a CSS media query holds, kept current. False where the page cannot
// ask (a server render, a DOM without `matchMedia`). Internal helper, not
// exported from any public barrel. A component that depends on its own width
// uses a container query or its measured size, not this.

import { useEffect, useState } from 'react';

const mediaFor = (query: string) => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query) : null);

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => mediaFor(query)?.matches ?? false);
  useEffect(() => {
    const media = mediaFor(query);
    if (!media) return;
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}
