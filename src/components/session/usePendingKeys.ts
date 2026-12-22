// Which controls are waiting for the host. Sending a cue twice makes someone
// say their line twice, so a control whose callback returned a promise stays
// disabled until that promise settles, whichever way it settles. When it is
// rejected, the reason is kept beside the control until the next try.

import { useCallback, useEffect, useRef, useState } from 'react';

/** The last act that was turned down, and why, in the host's words. */
export interface Refusal { key: string; sentence: string }

export function usePendingKeys() {
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set());
  const [refused, setRefused] = useState<Refusal | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const run = useCallback((key: string, act: () => void | Promise<unknown>) => {
    setRefused(null);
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
    void (result as Promise<unknown>).then(settle, (reason: unknown) => {
      settle();
      const sentence = reason instanceof Error ? reason.message.trim() : '';
      if (mounted.current && sentence) setRefused({ key, sentence });
    });
  }, []);

  return { pending, refused, run };
}
