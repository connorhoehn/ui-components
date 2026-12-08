import type { KeyBinding, LeaderConfig } from '../lib/keymap';
import type { ChromeTone } from '../lib/chromeTokens';
import { cn } from '../../../lib/cn';
import { ComputerLab, type LabInstruction, type LabInstructionOutcome } from './ComputerLab';

/** How tall `ComputerWorkspace` draws (since NEXT). */
export type ComputerWorkspaceSize = 'sm' | 'md' | 'lg';

// The workspace owns its height, so a host can drop it under a table without
// a sized parent; capped by the viewport so a short window still shows the
// instruction bar.
const HEIGHT: Record<ComputerWorkspaceSize, string> = {
  sm: 'h-[min(24rem,70vh)]',
  md: 'h-[min(34rem,75vh)]',
  lg: 'h-[min(44rem,80vh)]',
};

export interface ComputerWorkspaceProps {
  /** The computer whose panes this shows. Must be in the `ComputeProvider` fleet. */
  computerId: string;
  /** Nudge route, as `ComputerLab onInstruct`; absent, the provider's client runs it. */
  onInstruct?: (instruction: LabInstruction) => Promise<LabInstructionOutcome | void>;
  /** Default `md` (34rem, at most 75vh). */
  size?: ComputerWorkspaceSize;
  keymap?: readonly KeyBinding[];
  leader?: LeaderConfig | null;
  idleWindowMs?: number;
  /** Chrome palette. Default `app`. */
  chrome?: ChromeTone;
  className?: string;
}

/**
 * One computer's workspace (since NEXT): its panes, the pane toolbar and the
 * Nudge bar, with no fleet rail and no lab header, at a height of its own,
 * for a detail section under a computers table. It is `ComputerLab
 * appearance="workspace" variant="inline" single` (same keyboard, pane kinds
 * and saved layout); mount it inside a `ComputeProvider`.
 */
export function ComputerWorkspace({
  computerId, onInstruct, size = 'md', keymap, leader, idleWindowMs, chrome = 'app', className,
}: ComputerWorkspaceProps) {
  return (
    <ComputerLab
      open
      onClose={() => {}}
      variant="inline"
      appearance="workspace"
      single
      title={null}
      chrome={chrome}
      focusComputerId={computerId}
      {...(onInstruct ? { onInstruct } : {})}
      {...(keymap ? { keymap } : {})}
      {...(leader !== undefined ? { leader } : {})}
      {...(idleWindowMs != null ? { idleWindowMs } : {})}
      className={cn(HEIGHT[size], className)}
    />
  );
}

export default ComputerWorkspace;
