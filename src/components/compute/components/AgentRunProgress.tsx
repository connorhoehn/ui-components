import { cn } from '../../../lib/cn';
import { ProgressBar } from '../../shared/ProgressBar';
import type { AgentCriterion } from '../lib/agentRun';

export interface AgentRunProgressProps {
  criteria: readonly AgentCriterion[];
  className?: string;
  'data-testid'?: string;
}

/** How far a run is, in one line: the criteria met, and a thin grey bar. */
export function AgentRunProgress({ criteria, className, 'data-testid': testId = 'agent-run-progress' }: AgentRunProgressProps) {
  const met = criteria.filter((c) => c.state === 'met').length;
  return (
    <div data-testid={testId} className={cn('flex items-center gap-4 h-7 w-full min-w-0 whitespace-nowrap text-xs', className)}>
      <span className="tabular-nums text-text-secondary">
        <span className="font-medium text-text-primary">{met} of {criteria.length}</span> criteria met
      </span>
      <span aria-hidden="true" className="flex-1 min-w-0"><ProgressBar value={met} max={Math.max(1, criteria.length)} size="sm" color="var(--color-text-tertiary)" className="[&_[role=progressbar]]:h-0.5" /></span>
    </div>
  );
}

export default AgentRunProgress;
