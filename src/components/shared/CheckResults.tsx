// CheckResults — how a set of checks stands, read the way a test runner's
// report is: a line that counts them, a thin bar in the same proportions, then
// one line for each check with its mark, its name and what was measured.
//
// The rows keep the order they are given in: a list whose rows change places
// while it is being read is not read. A check that has not been measured has a
// row from the start, so nothing jumps when it is.

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { CheckMark, type CheckState } from './CheckMark';
import VisuallyHidden from './VisuallyHidden';

export type { CheckState };

export interface CheckResult {
  id: string;
  state: CheckState;
  /** Short enough for one line: "Peak traffic, 3,200/s". */
  name: ReactNode;
  /** What was measured, at the end of the line: "3,200 / 1,000". */
  value?: ReactNode;
  /** A small mark after the name, such as a lock with its tooltip. */
  mark?: ReactNode;
  /** Why, in a few words, on a line of its own. Seldom: the value says most of it. */
  note?: ReactNode;
}

export interface CheckResultsProps {
  checks: readonly CheckResult[];
  /** What the checks are of, for a screen reader: "The evening peak". */
  label: string;
  /** Said in place of the counts once every check has passed: "All passed in 1 min 12 s". */
  allPassed?: ReactNode;
  /** The words for things that are not run but seen or done, all four together: `CHECKS_SEEN` is "done", "missed" and "still open". */
  words?: CheckWords;
  /** A long name takes a second line. Default false: it is cut, and every row has one height. */
  wrap?: boolean;
  className?: string;
  'data-testid'?: string;
}

/** The counted words of the summary line, and `none` while nothing has been settled. */
export interface CheckWords { passed: string; failed: string; waiting: string; none: string }
const CHECKS_RUN: CheckWords = { passed: 'passed', failed: 'failed', waiting: 'not run', none: 'Not run yet' };
/** For what a person does or does not do, which nobody runs. */
export const CHECKS_SEEN: CheckWords = { passed: 'done', failed: 'missed', waiting: 'still open', none: 'None yet' };

const sentence = (word: string): string => word[0]!.toUpperCase() + word.slice(1);
const saidOf = (state: CheckState, words: CheckWords): string => (state === 'running' ? 'Running' : state === 'waiting' && words === CHECKS_RUN ? words.none : sentence(words[state]));
const BAR: Record<CheckState, string> = { failed: 'bg-danger', passed: 'bg-success', running: 'bg-border-emphasis', waiting: 'bg-border-emphasis' };
/** The bar's: a piece for each check, the failed ones first. */
const ORDER: readonly CheckState[] = ['failed', 'passed', 'running', 'waiting'];

/** "2 failed, 3 passed, 1 not run": the worst first, and nothing said of what there is none of. */
function counted(checks: readonly CheckResult[], words: CheckWords): Array<{ text: string; ink: string }> {
  const of = (...states: CheckState[]) => checks.filter((c) => states.includes(c.state)).length;
  const [failed, passed, rest] = [of('failed'), of('passed'), of('running', 'waiting')];
  if (failed + passed === 0) return [{ text: of('running') > 0 ? 'Running' : words.none, ink: 'text-text-secondary' }];
  return [
    ...(failed ? [{ text: `${failed} ${words.failed}`, ink: 'text-danger-fg' }] : []),
    ...(passed ? [{ text: `${passed} ${words.passed}`, ink: 'text-text-primary' }] : []),
    ...(rest ? [{ text: `${rest} ${words.waiting}`, ink: 'text-text-secondary font-normal' }] : []),
  ];
}

export function CheckResults({ checks, label, allPassed, words = CHECKS_RUN, wrap = false, className, 'data-testid': testId = 'check-results' }: CheckResultsProps) {
  const done = checks.length > 0 && checks.every((c) => c.state === 'passed');
  return (
    <div className={cn('flex flex-col gap-2', className)} data-testid={testId} data-passed={done || undefined}>
      <p className="m-0 text-sm font-semibold tabular-nums" data-testid={`${testId}-summary`}>
        {done && allPassed ? <span className="text-success-fg">{allPassed}</span> : counted(checks, words).map(({ text, ink }, i) => (
          <span key={text} className={ink}>{i > 0 && <span className="font-normal text-text-secondary">, </span>}{text}</span>
        ))}
      </p>
      <div className="flex h-1 gap-0.5 overflow-hidden rounded-full" aria-hidden>
        {ORDER.flatMap((state) => checks.filter((c) => c.state === state)).map(({ id, state }) => (
          <span key={id} className={cn('h-full flex-1', BAR[state])} />
        ))}
      </div>
      <ul aria-label={label} className="m-0 flex list-none flex-col p-0 text-sm">
        {checks.map(({ id, state, name, value, mark, note }) => (
          <li key={id} className="flex flex-col py-1.5" data-testid={`${testId}-check`} data-check={id} data-state={state}>
            <span className={cn('flex gap-2', wrap ? 'items-start' : 'items-center')}>
              <CheckMark state={state} {...(wrap ? { className: 'mt-0.5' } : {})} />
              <VisuallyHidden>{saidOf(state, words)}:</VisuallyHidden>
              <span className={cn('min-w-0', wrap ? 'break-words' : 'truncate', state === 'waiting' || state === 'running' ? 'text-text-secondary' : 'text-text-primary')} title={!wrap && typeof name === 'string' ? name : undefined}>{name}</span>
              {mark && <span className="flex shrink-0 text-text-tertiary">{mark}</span>}
              {value !== undefined && (
                <span className={cn('ml-auto shrink-0 whitespace-nowrap pl-3 text-right tabular-nums', state === 'failed' ? 'font-semibold text-danger-fg' : 'text-text-secondary')} data-testid={`${testId}-value`}>{value}</span>
              )}
            </span>
            {note && <span className="pl-6 text-xs text-text-secondary">{note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
