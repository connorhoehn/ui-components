// The workspace lab's chrome — the pieces `ComputerLab appearance="workspace"`
// draws around the same pane tree, keyboard and broadcast the classic lab has.
//
//   LabHeader       the title, "18 computers · 12 agents", the fleet's own
//                   status pills (each one a rail filter), + Computer, Keys.
//   LabPaneToolbar  "3 panes ▾" (jump to one), + (another pane), "1 / 8
//                   shells", arrange-as-list / arrange-as-split, expand, ⋯.
//   WorkspacePane   one pane: a kind menu, the computer and its status badge,
//                   one meta line, expand / ⋯ / ✕, then the kind's body.
//
// Every surface here is on the host's tokens (surface, border, text-*), so the
// lab is light in a light app and dark in a dark one without a forced theme.
// The panes' bodies keep the code family, which the lab's `app` chrome
// already re-points at the host — so a terminal follows the theme too.

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { Button } from '../../ui/Button';
import Chip from '../../shared/Chip';
import { StatusDot } from '../../shared/StatusDot';
import { DropdownMenu, type DropdownMenuSection } from '../../shared/DropdownMenu';
import {
  CloseIcon, ExternalLinkIcon, MaximizeIcon, MinimizeIcon, KeyboardIcon, ListIcon, MoreIcon, PlusIcon, RefreshIcon, SplitViewIcon,
} from '../../ui/Icons';
import { safeHref } from '../../../lib/safeHref';
import { COMPUTE_STATUS, statusOf } from '../lib/status';
import type { FleetSummary } from '../lib/fleetSummary';
import { agentElapsedMs, formatAgentElapsed, formatAgentTime, type AgentOutput, type AgentOutputKind, type AgentPulse, type AgentRunState, type AgentWaiting } from '../lib/agentRun';
import { useNow } from './WorkspacePanes';
import type { PaneKind } from '../lib/paneKinds';
import type { PaneArrangement } from '../lib/paneTree';
import type { Computer, ComputeModel, ComputeStatus } from '../types';
import { AgentNumber, outputIcon, PulseGround, WaitingLine } from './AgentMarks';
import { PaneStatusLine } from './PaneStatusLine';

// ── Header ──────────────────────────────────────────────────────────────────

// Tones follow the rail's dots (`COMPUTE_STATUS`): a pill and the rows it
// filters to must be the same colour or the filter reads as a different set.
type PillStatus = 'waiting' | 'running' | 'provisioning' | 'error';

const PILLS: {
  status: PillStatus;
  word: (n: number) => string;
  tone: 'warning' | 'danger' | 'info';
  hint: string;
  /** Drawn only while the count is above zero — a transient state, not a standing filter. */
  onlyWhenPresent?: boolean;
}[] = [
  { status: 'waiting', word: (n) => (n === 1 ? 'needs you' : 'need you'), tone: 'warning', hint: 'Show only computers waiting on an answer' },
  { status: 'running', word: () => 'running', tone: 'info', hint: 'Show only computers with a run in flight' },
  { status: 'provisioning', word: () => 'provisioning', tone: 'info', hint: 'Show only computers still starting up', onlyWhenPresent: true },
  { status: 'error', word: (n) => (n === 1 ? 'error' : 'errors'), tone: 'danger', hint: 'Show only computers whose last run failed' },
];

const PILL_COUNT: Record<PillStatus, keyof FleetSummary> = {
  waiting: 'needsYou',
  running: 'running',
  provisioning: 'provisioning',
  error: 'error',
};

export interface LabHeaderProps {
  /** Leading title. `null` drops it when the host already titles the page. */
  title: ReactNode | null;
  summary: FleetSummary;
  statusFilter: ComputeStatus | null;
  onStatusFilter: (status: ComputeStatus | null) => void;
  /** Render + Computer — the viewer may provision. */
  canCreate: boolean;
  onCreate: () => void;
  onKeys: () => void;
  keysOpen: boolean;
  keysChord?: string | null;
  /** Host actions after the built-in ones. */
  actions?: ReactNode;
  /** An armed tmux leader, when one is configured. */
  leaderLabel?: string | null;
}

export function LabHeader({
  title, summary, statusFilter, onStatusFilter, canCreate, onCreate, onKeys, keysOpen, keysChord, actions, leaderLabel,
}: LabHeaderProps) {
  return (
    <div
      data-testid="lab-header"
      className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 shrink-0 border-b border-border bg-surface"
    >
      <div className="flex items-baseline gap-2 min-w-0">
        {title !== null && (
          <span className="text-[14px] font-semibold text-text-primary truncate">{title}</span>
        )}
        <span data-testid="lab-summary" className="text-[12px] text-text-tertiary tabular-nums whitespace-nowrap">
          {title !== null && <span aria-hidden="true">· </span>}
          {summary.computers} {summary.computers === 1 ? 'computer' : 'computers'} · {summary.agents} {summary.agents === 1 ? 'agent' : 'agents'}
        </span>
      </div>
      <span className="flex-1" />
      <div role="group" aria-label="Fleet status" className="flex items-center gap-1.5">
        {PILLS.map(({ status, word, tone, hint, onlyWhenPresent }) => {
          // `?? 0`: a host may hand in a summary computed before `provisioning` existed.
          const count = (summary[PILL_COUNT[status]] as number | undefined) ?? 0;
          const on = statusFilter === status;
          if (onlyWhenPresent && count === 0 && !on) return null;
          return (
            <button
              data-ui-part=""
              key={status}
              type="button"
              aria-pressed={on}
              onClick={() => onStatusFilter(on ? null : status)}
              title={on ? 'Show every computer' : hint}
              data-testid={`lab-pill-${status}`}
              className={cn(
                'rounded-full p-0 bg-transparent border-none cursor-pointer',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                count === 0 && !on && 'opacity-60',
              )}
            >
              {/* md (12px): the pill IS the filter control's label, and a control
                  reads at 12 or 14px — sm's 11px badge type is for passive tags. */}
              <Chip size="md" tone={tone} dot="static" outline={on ? undefined : 'soft'} solid={on} className="px-2 tabular-nums">
                {count} {word(count)}
              </Chip>
            </button>
          );
        })}
      </div>
      {leaderLabel && (
        <span data-testid="leader-armed" className="animate-pulse">
          <Chip size="sm" tone="caution">{leaderLabel} …</Chip>
        </span>
      )}
      {canCreate && (
        <Button size="sm" variant="primary" onClick={onCreate} data-testid="lab-create">
          <PlusIcon size={14} /> Computer
        </Button>
      )}
      <Button
        size="sm"
        variant="secondary"
        onClick={onKeys}
        aria-pressed={keysOpen}
        title={`Keyboard shortcuts${keysChord ? ` · ${keysChord}` : ''}`}
        data-testid="lab-keys"
      >
        <KeyboardIcon size={14} /> Keys
      </Button>
      {actions}
    </div>
  );
}

// ── Pane toolbar ────────────────────────────────────────────────────────────

export interface LabPaneToolbarProps {
  panes: { id: string; label: string; kind: string; active: boolean; number?: number | null }[];
  onFocusPane: (paneId: string) => void;
  onAddPane: () => void;
  canAddPane: boolean;
  shellsOpen: number;
  maxShells: number;
  onArrange: (arrangement: PaneArrangement) => void;
  zoomed: boolean;
  onToggleZoom: () => void;
  /** Window list and the lab's other commands, for the ⋯ menu. */
  moreSections: DropdownMenuSection[];
  /** A one-line field in this row, for a lab without an instruction bar. */
  field?: { open: boolean; onToggle: () => void; content: ReactNode };
  /** A pane has its own prompt: no field, and no count of shells while none is open. */
  quiet?: boolean;
}

function ToolbarIconButton({ label, onClick, pressed, disabled, children, testId }: {
  label: string; onClick: () => void; pressed?: boolean; disabled?: boolean; children: ReactNode; testId?: string;
}) {
  return (
    <button
      data-ui-part=""
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      data-testid={testId}
      className={cn(
        'h-6.5 w-6.5 inline-flex items-center justify-center rounded-md border border-border bg-transparent cursor-pointer',
        'text-text-secondary hover:bg-surface-hover hover:text-text-primary disabled:opacity-40 disabled:cursor-not-allowed',
        pressed && 'bg-surface-hover text-text-primary',
      )}
    >
      {children}
    </button>
  );
}

export function LabPaneToolbar({
  panes, onFocusPane, onAddPane, canAddPane, shellsOpen, maxShells, onArrange, zoomed, onToggleZoom, moreSections, field, quiet = false,
}: LabPaneToolbarProps) {
  return (
    <div data-testid="lab-pane-toolbar" className="flex items-center gap-1.5 px-2 py-1.5 shrink-0">
      <DropdownMenu
        trigger={<span className="text-[12px]">{panes.length} {panes.length === 1 ? 'pane' : 'panes'} ▾</span>}
        triggerLabel="Panes"
        triggerTestId="lab-panes-menu"
        sections={[{
          label: 'Panes in this window',
          items: panes.map((p, i) => ({
            label: `${p.number ?? i + 1}. ${p.label}`,
            trailing: p.kind,
            active: p.active,
            onSelect: () => onFocusPane(p.id),
          })),
        }]}
      />
      <ToolbarIconButton label="Add a pane" onClick={onAddPane} disabled={!canAddPane} testId="lab-add-pane">
        <PlusIcon size={14} />
      </ToolbarIconButton>
      {field?.open ? (
        <div
          data-testid="lab-instruction-field"
          className="flex-1 min-w-0 h-6.5 flex items-center gap-1.5 px-2 rounded-md border border-border bg-surface focus-within:border-primary"
        >
          {field.content}
        </div>
      ) : <span className="flex-1" />}
      {field && (
        <ToolbarIconButton label="Type an instruction ( / )" onClick={field.onToggle} pressed={field.open} testId="lab-instruction-toggle">
          <KeyboardIcon size={14} />
        </ToolbarIconButton>
      )}
      {((!field && !quiet) || shellsOpen > 0) && <span
        data-testid="lab-shell-count"
        title="Open terminals hold a real shell against the runtime's limit"
        className={cn('text-[12px] tabular-nums', shellsOpen >= maxShells ? 'text-warning' : 'text-text-tertiary')}
      >
        {shellsOpen} / {maxShells} shells
      </span>}
      <ToolbarIconButton label="Arrange as a list" onClick={() => onArrange('rows')} testId="lab-arrange-rows">
        <ListIcon size={14} />
      </ToolbarIconButton>
      <ToolbarIconButton label="Arrange as a split" onClick={() => onArrange('main')} testId="lab-arrange-main">
        <SplitViewIcon size={14} />
      </ToolbarIconButton>
      <ToolbarIconButton label={zoomed ? 'Restore panes' : 'Expand the focused pane'} onClick={onToggleZoom} pressed={zoomed} testId="lab-zoom">
        <MaximizeIcon size={14} />
      </ToolbarIconButton>
      <DropdownMenu
        trigger={<MoreIcon size={14} />}
        triggerLabel="More lab commands"
        align="end"
        sections={moreSections}
        data-testid="lab-more-menu"
      />
    </div>
  );
}

// ── One pane ────────────────────────────────────────────────────────────────

/** Status badge wording — sentence case for a badge, not the rail's lowercase. */
const BADGE: Record<ComputeStatus, { label: string; tone: 'warning' | 'info' | 'danger' | 'success' | 'neutral' }> = {
  provisioning: { label: 'Provisioning', tone: 'info' },
  waiting: { label: 'Needs you', tone: 'warning' },
  running: { label: 'Running', tone: 'info' },
  error: { label: 'Error', tone: 'danger' },
  idle: { label: 'Idle', tone: 'success' },
  stopped: { label: 'Stopped', tone: 'neutral' },
};

const RUN_BADGE: Record<AgentRunState, (typeof BADGE)[ComputeStatus]> = {
  queued: { label: 'Queued', tone: 'neutral' },
  running: BADGE.running,
  waiting: BADGE.waiting,
  done: { label: 'Done', tone: 'success' },
  failed: { label: 'Failed', tone: 'danger' },
  stopped: BADGE.stopped,
};

export interface PreviewHeader {
  kind: AgentOutputKind;
  output: AgentOutput | null;
  /** All of this kind, to pick one from; the images have their strip instead. */
  outputs: readonly AgentOutput[];
  onPick: (outputId: string | null) => void;
  onReload: () => void;
}

export interface WorkspacePaneProps {
  computer: Computer;
  kind: PaneKind;
  /** Kinds this computer can switch to, for the kind menu. */
  kinds: readonly PaneKind[];
  onSwitchKind: (kind: PaneKind) => void;
  active: boolean;
  zoomed: boolean;
  broadcasting: boolean;
  models: ComputeModel[];
  onFocus: () => void;
  onClose: () => void;
  onToggleZoom: () => void;
  moreSections: DropdownMenuSection[];
  /** The state of a run's agent, worded as one ("Done", not "Idle"). Default: the computer's status. */
  state?: AgentRunState | undefined;
  /** False leaves out a model or cost nobody reported. Default true. */
  showUnknown?: boolean;
  /** The word for how the pane is attached (`watching`, `PTY`). Default: the kind's. Null leaves it out. */
  mode?: string | null | undefined;
  /** One tight row that carries the number, the state and the name. Default false. */
  compact?: boolean;
  /** Dark grey in both themes. Default: the lab's palette. */
  graphite?: boolean;
  number?: number | null | undefined;
  /** Compact: what the pane belongs to, after the state. */
  context?: readonly string[] | undefined;
  /** Compact: the host's own action, left of the clock. */
  actions?: ReactNode;
  /** Compact: the clock at the right. Without a start there is none. */
  startedAt?: string | null | undefined;
  endedAt?: string | null | undefined;
  /** Compact: what the agent made, left of the host's action. */
  outputs?: ReactNode;
  /** The pane shows something an agent made: its own short header, whatever the others have. */
  preview?: PreviewHeader | undefined;
  /** Says "Stuck" in amber in place of the state. */
  stuck?: boolean;
  /** Compact: over the top right corner of the body. */
  overlay?: ReactNode;
  pulse?: AgentPulse | undefined;
  /** What the agent waits for, as a line under the body. */
  waiting?: AgentWaiting | null | undefined;
  onDecide?: ((decision: 'approve' | 'reject') => void | Promise<void>) | undefined;
  children: ReactNode;
}

const STATE_INK: Record<AgentRunState, string> = {
  queued: 'text-code-comment', running: 'text-code-blue', waiting: 'text-code-peach',
  done: 'text-code-green', failed: 'text-code-red', stopped: 'text-code-comment',
};
const STATUS_STATE: Record<ComputeStatus, AgentRunState> = {
  provisioning: 'queued', running: 'running', waiting: 'waiting', idle: 'done', error: 'failed', stopped: 'stopped',
};
const HEAD_BUTTON = 'h-6 w-6 inline-flex items-center justify-center rounded bg-transparent border-none cursor-pointer text-code-comment hover:text-code-text hover:bg-code-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-code-blue';

/** How long the agent has run: counts while it runs, stands still once it ended. */
function PaneClock({ state, startedAt, endedAt }: { state: AgentRunState; startedAt: string | null; endedAt: string | null }) {
  const now = useNow(!endedAt);
  const ms = agentElapsedMs({ state, startedAt, endedAt }, now);
  return ms == null ? null : <span data-testid="lab-pane-time" className="tabular-nums text-code-subtle">{formatAgentElapsed(ms)}</span>;
}

/**
 * What a pane belongs to, after small dots. Each part stands beside a box that
 * holds all the later ones and drops to an unseen second row when less than
 * 5rem is left for it: so the last part is cut and goes before the one ahead
 * of it is cut at all.
 */
function ContextParts({ parts }: { parts: readonly string[] }) {
  const [first, ...later] = parts;
  if (first === undefined) return null;
  return (
    <span className="grow basis-20 min-w-0 h-7 flex flex-wrap content-start overflow-hidden text-code-comment">
      <span data-testid="lab-pane-context" className="min-w-0 max-w-full truncate"><span aria-hidden="true" className="px-2">·</span>{first}</span>
      <ContextParts parts={later} />
    </span>
  );
}

/** `now`, `4m ago`. */
function UpdatedAgo({ at }: { at: string }) {
  const now = useNow(true, 10_000);
  const from = Date.parse(at);
  if (!Number.isFinite(from)) return null;
  const ms = Math.max(0, now - from);
  return <span data-testid="lab-preview-updated" title="Last changed" className="shrink-0 pl-2 pr-1 tabular-nums text-code-subtle @max-[16rem]:hidden">{ms < 60_000 ? 'now' : `${formatAgentTime(ms)} ago`}</span>;
}

/** The same row for something an agent made: what it is, whose, when it changed, and the ways to look at it. */
function PreviewPaneHeader({ name, number, active, zoomed, context = [], onClose, onToggleZoom, preview }: Pick<WorkspacePaneProps, 'number' | 'active' | 'zoomed' | 'context' | 'onClose' | 'onToggleZoom'> & { name: string; preview: PreviewHeader }) {
  const { output, outputs, onPick, onReload } = preview;
  const Icon = outputIcon(preview.kind);
  const tab = safeHref(output?.openUrl);
  return (
    <header
      data-testid="lab-pane-header" title={[name, ...context].join(' · ')}
      className="relative shrink-0 h-7 flex items-center pl-2 pr-0.5 border-b border-code-border bg-code-panel text-[12px] leading-none whitespace-nowrap"
    >
      {number != null && <AgentNumber value={number} active={active} tone="code" />}
      <Icon size={13} className="shrink-0 ml-2 text-code-subtle" />
      <span className="min-w-0 truncate leading-5 ml-1.5 font-semibold text-code-text">{name}</span>
      <span className="flex-1 min-w-0 h-7 flex flex-wrap content-start overflow-hidden leading-7">
        <span aria-hidden="true" className="w-0 h-7" />
        <ContextParts parts={context} />
      </span>
      {outputs.length > 1 && preview.kind !== 'image' && (
        <DropdownMenu
          trigger={<span className="tabular-nums">{Math.max(0, outputs.findIndex((o) => o.id === output?.id)) + 1} of {outputs.length} ▾</span>}
          triggerLabel={`Pick another ${preview.kind}`}
          triggerVariant="link"
          triggerClassName={cn(HEAD_BUTTON, 'w-auto px-1.5 text-[12px]')}
          align="end"
          sections={[{ items: outputs.map((o, i) => ({ label: o.title, active: o.id === output?.id, onSelect: () => onPick(i === 0 ? null : o.id) })) }]}
        />
      )}
      {output?.updatedAt && <UpdatedAgo at={output.updatedAt} />}
      <button data-ui-part="" type="button" onClick={onToggleZoom} className={cn(HEAD_BUTTON, 'shrink-0')} aria-label={zoomed ? `Restore ${name}` : `Expand ${name}`} title={zoomed ? 'Restore' : 'Expand'}>
        {zoomed ? <MinimizeIcon size={13} /> : <MaximizeIcon size={13} />}
      </button>
      <button data-ui-part="" type="button" onClick={onReload} className={cn(HEAD_BUTTON, 'shrink-0')} aria-label={`Reload ${name}`} title="Reload">
        <RefreshIcon size={13} />
      </button>
      {tab && (
        <a data-ui-part="" href={tab} target="_blank" rel="noopener noreferrer" className={cn(HEAD_BUTTON, 'shrink-0')} aria-label={`Open ${name} in a browser tab`} title="Open in a browser tab">
          <ExternalLinkIcon size={13} />
        </a>
      )}
      <button data-ui-part="" type="button" onClick={onClose} className={cn(HEAD_BUTTON, 'shrink-0')} aria-label={`Close ${name}`} title={`Close ${name}`}>
        <CloseIcon size={13} />
      </button>
    </header>
  );
}

/** Number, name, state, what it belongs to, time and close; the other actions when they are wanted: 28px, never two rows. */
function CompactPaneHeader({
  computer, kind, kinds, onSwitchKind, active, zoomed, onClose, onToggleZoom, moreSections, state, badge, number, context = [], actions, outputs, startedAt, endedAt, stuck = false,
}: Pick<WorkspacePaneProps, 'computer' | 'kind' | 'kinds' | 'onSwitchKind' | 'active' | 'zoomed' | 'onClose' | 'onToggleZoom' | 'moreSections' | 'number' | 'context' | 'actions' | 'outputs' | 'startedAt' | 'endedAt' | 'stuck'> & {
  state: AgentRunState; badge: string;
}) {
  const word = stuck ? 'Stuck' : badge;
  const ink = stuck ? 'text-code-peach' : STATE_INK[state];
  return (
    <header
      data-testid="lab-pane-header" title={[computer.label, word, ...context].join(' · ')}
      className="relative shrink-0 h-7 flex items-center pl-2 pr-0.5 border-b border-code-border bg-code-panel text-[12px] leading-none whitespace-nowrap"
    >
      {number != null && <AgentNumber value={number} active={active} tone="code" />}
      <span className="min-w-0 truncate leading-5 mx-2 font-semibold text-code-text">{computer.label}</span>
      <span aria-hidden="true" className={cn('shrink-0 h-1.5 w-1.5 rounded-full bg-current', ink, state === 'running' && !stuck && 'animate-pulse motion-reduce:animate-none')} />
      {/* One row high and wrapping: what has no room falls to a second row nobody
          sees, the last part first. */}
      <span className="flex-1 min-w-0 h-7 flex flex-wrap content-start overflow-hidden leading-7">
        {/* Holds the first row, so that the state word can fall off it too. */}
        <span aria-hidden="true" className="w-0 h-7" />
        <span data-testid="lab-pane-status" className={cn('shrink-0 pl-1.5', ink)}>{word}</span>
        <ContextParts parts={context} />
      </span>
      <span className="relative shrink-0 inline-flex items-center pl-2">
        <span
          className={cn(
            // Seen on hover, focus and touch; always there for the keyboard and a screen reader.
            // Over the row where there is a pointer, so they move neither the time nor the name.
            'shrink-0 inline-flex items-center rounded bg-code-panel transition-opacity duration-100',
            '[@media(hover:hover)]:absolute [@media(hover:hover)]:right-full [@media(hover:hover)]:-mr-2 [@media(hover:hover)]:px-1 [@media(hover:hover)]:opacity-0',
            '[@media(hover:hover)]:group-hover/pane:opacity-100 [@media(hover:hover)]:focus-within:opacity-100 [@media(hover:hover)]:has-[[aria-expanded=true]]:opacity-100',
          )}
        >
          <button data-ui-part="" type="button" onClick={onToggleZoom} className={HEAD_BUTTON}
            aria-label={zoomed ? `Restore ${computer.label}` : `Expand ${computer.label}`} title={zoomed ? 'Restore' : 'Expand'}>
            {zoomed ? <MinimizeIcon size={13} /> : <MaximizeIcon size={13} />}
          </button>
          <DropdownMenu
            trigger={<MoreIcon size={13} />}
            triggerLabel={`More for ${computer.label}`}
            triggerVariant="link"
            triggerClassName={HEAD_BUTTON}
            align="end"
            sections={[
              {
                label: 'Show as',
                items: kinds.map((k) => ({ label: k.title ?? k.label, icon: k.icon, active: k.id === kind.id, onSelect: () => onSwitchKind(k) })),
              },
              ...moreSections,
            ]}
          />
        </span>
        {outputs}
        {actions != null && actions !== false && <span className="inline-flex items-center pr-1.5 text-code-comment [&_button]:h-6 [&_button]:w-6 [&_button]:min-h-0 [&_svg]:size-3.5">{actions}</span>}
        {/* In a narrow split the marks need the room, and the name comes before the clock. */}
        {startedAt && <span className={cn(outputs != null && '@max-[18rem]:hidden')}><PaneClock state={state} startedAt={startedAt} endedAt={endedAt ?? null} /></span>}
      </span>
      <button data-ui-part="" type="button" onClick={onClose} className={cn(HEAD_BUTTON, 'shrink-0 ml-1')} aria-label={`Close ${computer.label}`} title={`Close ${computer.label}`}>
        <CloseIcon size={13} />
      </button>
    </header>
  );
}

/**
 * A mark over the body's corner that never hides news: gone while the newest
 * line of the log runs under it, which happens while a log is still short.
 */
function CornerMark({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const mark = ref.current;
    const body = mark?.parentElement;
    if (!mark || !body || typeof MutationObserver === 'undefined') return;
    let frame = 0;
    const look = () => {
      frame = 0;
      const last = body.querySelector('ol, [role="log"]')?.lastElementChild;
      let under = false;
      if (last) {
        const corner = mark.getBoundingClientRect();
        if (last.getBoundingClientRect().top < corner.bottom) {
          const text = document.createRange();
          text.selectNodeContents(last);
          under = [...text.getClientRects()].some((r) => r.top < corner.bottom && r.bottom > corner.top && r.right > corner.left);
        }
      }
      mark.toggleAttribute('data-under-text', under);
    };
    const soon = () => { frame ||= requestAnimationFrame(look); };
    const lines = new MutationObserver(soon);
    lines.observe(body, { childList: true, subtree: true });
    body.addEventListener('scroll', soon, true);
    const size = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(soon);
    size?.observe(body);
    soon();
    return () => { lines.disconnect(); size?.disconnect(); body.removeEventListener('scroll', soon, true); cancelAnimationFrame(frame); };
  }, []);
  return (
    <span
      ref={ref}
      data-testid="lab-pane-overlay"
      className="absolute top-1 right-3 z-1 pointer-events-none rounded px-1.5 leading-4.5 text-[11px] font-mono text-code-comment bg-code-bg/85 @max-[24rem]:hidden transition-opacity duration-150 data-under-text:opacity-0"
    >
      {children}
    </span>
  );
}

export function WorkspacePane({
  computer, kind, kinds, onSwitchKind, active, zoomed, broadcasting, models,
  onFocus, onClose, onToggleZoom, moreSections, state, showUnknown = true, mode,
  compact = false, graphite = false, number, context, actions, outputs, preview, startedAt, endedAt, stuck, overlay, pulse, waiting, onDecide, children,
}: WorkspacePaneProps) {
  const status = statusOf(computer);
  const meta = COMPUTE_STATUS[status];
  const badge = state ? RUN_BADGE[state] : BADGE[status];
  return (
    <section
      data-ui-part=""
      aria-label={[kind.title ?? kind.label, computer.label, ...(compact ? context ?? [] : [])].join(' · ')}
      data-testid="lab-pane"
      data-active={active || undefined}
      {...(graphite ? { 'data-terminal-tone': 'graphite' } : {})}
      onMouseDown={onFocus}
      onFocusCapture={onFocus}
      className={cn(
        // A container, so the header sheds its quieter parts in a narrow
        // split instead of pushing close off the edge.
        '@container flex flex-col flex-1 min-w-0 min-h-0 h-full rounded-lg border overflow-hidden bg-surface',
        active ? 'border-primary' : 'border-border',
        (compact || preview || pulse) && 'group/pane relative',
        (compact || graphite) && 'bg-code-bg',
      )}
    >
      {preview ? (
        <PreviewPaneHeader {...{ number, active, zoomed, context, onClose, onToggleZoom, preview }} name={computer.label} />
      ) : compact ? (
        <CompactPaneHeader
          {...{ computer, kind, kinds, onSwitchKind, active, zoomed, onClose, onToggleZoom, moreSections, number, context, actions, outputs, startedAt, endedAt, stuck }}
          state={state ?? STATUS_STATE[status]} badge={badge.label}
        />
      ) : <header className="shrink-0 flex flex-col gap-0.5 px-2.5 py-1.5 border-b border-border">
        <div className="flex items-center gap-1.5 min-w-0">
          <DropdownMenu
            trigger={(
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-text-primary whitespace-nowrap">
                {kind.icon}
                <span className="hidden @[18rem]:inline">{kind.title ?? kind.label}</span> ▾
              </span>
            )}
            triggerLabel="Pane kind"
            triggerVariant="link"
            triggerTestId="lab-pane-kind"
            sections={[{
              label: 'Show this computer as',
              items: kinds.map((k) => ({
                label: k.title ?? k.label,
                icon: k.icon,
                description: k.description,
                active: k.id === kind.id,
                onSelect: () => onSwitchKind(k),
              })),
            }]}
          />
          <span aria-hidden="true" className="text-xs text-text-tertiary">·</span>
          <StatusDot size="xs" color={state === 'queued' ? 'var(--color-text-tertiary)' : meta.color} pulse={state !== 'queued' && meta.pulse} aria-label={state ? badge.label : meta.label} />
          <span className="min-w-[3rem] text-[12px] font-mono text-text-primary truncate" title={computer.project ?? computer.label}>
            {computer.label}
          </span>
          <span className="hidden @[20rem]:inline-flex shrink-0" data-testid="lab-pane-status">
            <Chip size="xs" tone={badge.tone} outline="soft">
              {badge.label}
            </Chip>
          </span>
          {zoomed && <span className="text-[11px] text-text-tertiary">expanded</span>}
          <span className="flex-1" />
          <button
            data-ui-part=""
            type="button"
            onClick={onToggleZoom}
            aria-label={zoomed ? `Restore ${computer.label}` : `Expand ${computer.label}`}
            title={zoomed ? 'Restore' : 'Expand'}
            className="hidden @[16rem]:inline-flex p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-text-primary hover:bg-surface-hover"
          >
            <MaximizeIcon size={13} />
          </button>
          <DropdownMenu
            trigger={<MoreIcon size={13} />}
            triggerLabel={`More for ${computer.label}`}
            triggerVariant="link"
            align="end"
            sections={moreSections}
          />
          <button
            data-ui-part=""
            type="button"
            onClick={onClose}
            aria-label={`Close pane ${computer.label}`}
            title="Close pane"
            className="p-1 rounded bg-transparent border-none cursor-pointer text-text-tertiary hover:text-danger hover:bg-surface-hover"
          >
            <CloseIcon size={13} />
          </button>
        </div>
        <PaneStatusLine
          variant="meta"
          computer={computer}
          models={models}
          broadcasting={broadcasting}
          showUnknown={showUnknown}
          mode={mode === null ? '' : mode ?? kind.statusMode ?? kind.label}
          data-testid="lab-pane-meta"
        />
      </header>}
      <div className={cn('flex-1 min-h-0 flex flex-col', compact && 'relative')}>
        {children}
        {compact && overlay != null && overlay !== false && <CornerMark>{overlay}</CornerMark>}
      </div>
      {waiting && <WaitingLine waiting={waiting} name={computer.label} onDecide={onDecide} />}
      <PulseGround pulse={pulse} />
    </section>
  );
}
