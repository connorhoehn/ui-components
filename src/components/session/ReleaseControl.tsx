// ReleaseControl — send out a version of what is being worked on, on one line of a toolbar: the button, and beside it how the last one
// stands. "Version 1, 14:32" once it is out; while the server checks it the button is busy; and when it did not start, why, on the same
// line. Nothing here changes the toolbar's height, and a reason that is too long is cut with its whole text as the tooltip.

import { cn } from '../../lib/cn';
import { CheckMark } from '../shared/CheckMark';
import LiveRegion from '../shared/LiveRegion';
import { T } from '../shared/Text';
import { Button } from '../ui/Button';
import { UploadIcon } from '../ui/Icons';

export interface ReleaseControlProps {
  /** `none`: nothing is out yet. `running`: a version is being checked. `out`: the last one runs. `refused`: it did not start. */
  state: 'none' | 'running' | 'out' | 'refused';
  /** The last version, in a few words: "Version 1, 14:32". */
  version?: string;
  /** Why it did not start, in one line. */
  problem?: string;
  onRelease: () => void;
  /** Default "Release". */
  label?: string;
  /** What is being checked: said while it runs. Default "Checking". */
  runningLabel?: string;
  /** Why it cannot be pressed now, as its tooltip. */
  disabledReason?: string;
  className?: string;
  'data-testid'?: string;
}

export function ReleaseControl({ state, version, problem, onRelease, label = 'Release', runningLabel = 'Checking', disabledReason, className, 'data-testid': testId = 'release-control' }: ReleaseControlProps) {
  const running = state === 'running';
  const refused = state === 'refused' && problem;
  const said = running ? `${runningLabel}${version ? ` ${version}` : ''}` : refused ? `It did not start: ${problem}` : state === 'out' && version ? `${version} is out` : '';
  return (
    <span className={cn('inline-flex min-w-0 shrink-0 items-center gap-2', className)} data-testid={testId} data-state={state}>
      {refused
        ? <T size="xs" tone="danger" truncate title={problem} className="max-w-64" data-testid={`${testId}-problem`}>{problem}</T>
        : version && !running && <T size="xs" tone="secondary" tabular className="hidden whitespace-nowrap @4xl:inline" data-testid={`${testId}-version`}>{version}</T>}
      <Button variant="primary" size="sm" disabled={running || disabledReason !== undefined} title={disabledReason ?? (version && !running ? `Last: ${version}` : undefined)} aria-busy={running || undefined}
        icon={running ? <CheckMark state="running" className="text-current" /> : <UploadIcon size={14} />} onClick={onRelease} data-testid={`${testId}-button`}>
        {running ? runningLabel : label}
      </Button>
      <LiveRegion politeness="polite" message={said} />
    </span>
  );
}

export default ReleaseControl;
