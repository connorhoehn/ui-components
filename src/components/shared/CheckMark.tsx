// The mark in front of a line that is done, failed, running or still to come: `CheckResults`, a run sheet's rows and points.

import { cn } from '../../lib/cn';

export type CheckState = 'passed' | 'failed' | 'running' | 'waiting';

const INK: Record<CheckState, string> = { passed: 'text-success', failed: 'text-danger', running: 'text-text-tertiary', waiting: 'text-text-tertiary' };

export function CheckMark({ state, className }: { state: CheckState; className?: string }) {
  return (
    <svg
      width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden
      className={cn('shrink-0', INK[state], state === 'running' && 'animate-spin motion-reduce:animate-none', className)}
    >
      {state === 'passed' && <path d="M3.5 8.5l3 3 6-7" />}
      {state === 'failed' && <path d="M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5" />}
      {state === 'waiting' && <circle cx="8" cy="8" r="4.25" strokeWidth={1.5} />}
      {state === 'running' && <path d="M8 3a5 5 0 1 1-5 5" strokeWidth={1.5} />}
    </svg>
  );
}
