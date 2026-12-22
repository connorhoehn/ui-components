// Which controls are waiting for the host. Sending a cue twice makes someone
// say their line twice, so a control whose callback returned a promise stays
// disabled until that promise settles, whichever way it settles.

import { useCallback, useEffect, useRef, useState } from 'react';

export function usePendingKeys() {
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set());
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const run = useCallback((key: string, act: () => void | Promise<unknown>) => {
    const result: unknown = act();
    if (!result || typeof (result as Promise<unknown>).then !== 'function') return;
    setPending((keys) => new Set(keys).add(key));
    const settle = () => {
      if (!mounted.current) return;
      setPending((keys) => {
        const rest = new Set(keys);
        rest.delete(key);
        return rest;
      });
    };
    // The host reports its own failures; here a rejection only frees the control.
    void (result as Promise<unknown>).then(settle, settle);
  }, []);

  return { pending, run };
}
