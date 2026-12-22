import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { StatusDot } from '../../shared/StatusDot';
import { CheckIcon, CloseIcon, SplitViewIcon } from '../../ui/Icons';
import {
  agentElapsedMs, agentRunRows, formatAgentElapsed, formatAgentTokens, type AgentCriterion, type AgentOutputKind, type AgentPulse, type AgentRunNode, type AgentRunState,
} from '../lib/agentRun';
import { AgentCriteriaTree } from './AgentCriteriaTree';
import { AgentNumber, OutputMarks, outputWords, PulseGround } from './AgentMarks';

export interface AgentRunTreeProps {
  /** The run's nodes; `parentId` makes the tree. Siblings keep this order. */
  nodes: readonly AgentRunNode[];
  /** The row whose agent has the focus. */
  selectedId?: string | null;
  /** Nodes with a pane open beside the tree; each row wears a mark. */
  openIds?: readonly string[];
  /** A row picked by click, Enter or Space. */
  onSelect?: (node: AgentRunNode, how: { toggle: boolean }) => void;
  /**
   * `narrow` is glyph, name, open mark and elapsed. `auto` (default) is that
   * below 32rem of the tree's own width, and adds the task and the tokens
   * above it.
   */
  density?: 'auto' | 'full' | 'narrow';
  /** Fixes the clock, for a recording or a picture. Default: now, ticking while anything runs. */
  now?: number;
  /** Buttons at a row's end, shown on hover and focus; with `criteria`, always on the selected row. */
  rowActions?: (node: AgentRunNode) => ReactNode;
  /** A click on the mark of what an agent made (`AgentRunNode.outputs`). Without it the marks are only marks. */
  onOpenOutput?: (node: AgentRunNode, kind: AgentOutputKind) => void;
  /**
   * The work item's acceptance criteria. The tree is then two levels: the
   * coordinator, and a row per criterion with the agent on it (`criterionId`)
   * folded in. The selected row is open and shows the criterion's steps.
   */
  criteria?: readonly AgentCriterion[];
  /** With `criteria`: what `rowActions` is to an agent, for a criterion nobody has yet. */
  criterionActions?: (criterion: AgentCriterion) => ReactNode;
  /** By node id: flashes the row once; `stuck` also keeps an amber edge. */
  pulse?: Readonly<Record<string, AgentPulse | undefined>>;
  /** Default `Agents`. */
  label?: string;
  className?: string;
  'data-testid'?: string;
}

const STATE_WORD: Record<AgentRunState, string> = {
  queued: 'queued', running: 'running', waiting: 'needs you', done: 'done', failed: 'failed', stopped: 'stopped',
};

function StateGlyph({ state }: { state: AgentRunState }) {
  const mark: Record<AgentRunState, ReactNode> = {
    running: <StatusDot size="md" pulse color="var(--color-primary)" />,
    waiting: <StatusDot size="md" color="var(--color-warning)" />,
    queued: <span className="h-2 w-2 rounded-full border border-text-tertiary" />,
    stopped: <span className="h-2 w-2 rounded-[1px] bg-text-tertiary" />,
    done: <CheckIcon size={14} />,
    failed: <CloseIcon size={14} />,
  };
  return (
    <span
      aria-hidden="true"
      title={STATE_WORD[state]}
      className={cn('w-4 shrink-0 inline-flex items-center justify-center', state === 'done' && 'text-success', state === 'failed' && 'text-danger')}
    >
      {mark[state]}
    </span>
  );
}

/** Now, once a second while an agent runs. */
export function useClock(fixed: number | undefined, ticking: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (fixed !== undefined || !ticking) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(timer);
  }, [fixed, ticking]);
  return fixed ?? now;
}

/**
 * The agents of a run as a tree: who sent whom, what state each is in, what it
 * was sent to do, for how long and with how many tokens. One line per agent,
 * no table and no headings; a number nobody knows is left out.
 *
 * Arrow keys walk the rows (Left and Right fold a branch or step between
 * parent and child), Home and End jump, Enter or Space picks, and ⌘ or Ctrl
 * with a pick asks for the row beside what is already open (`toggle`).
 */
export function AgentRunTree(props: AgentRunTreeProps) {
  return props.criteria?.length ? <AgentCriteriaTree {...props} criteria={props.criteria} /> : <PlainTree {...props} />;
}

function PlainTree({
  nodes, pulse, selectedId = null, openIds, onSelect, density = 'auto', now: fixedNow, rowActions, onOpenOutput, label = 'Agents',
  className, 'data-testid': testId = 'agent-run-tree',
}: AgentRunTreeProps) {
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
  const [cursor, setCursor] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const rows = useMemo(() => agentRunRows(nodes, collapsed), [nodes, collapsed]);
  const open = useMemo(() => new Set(openIds), [openIds]);
  const now = useClock(fixedNow, nodes.some((n) => agentElapsedMs(n, 0) != null && !n.endedAt));
  const has = (id: string | null) => id != null && rows.some((r) => r.node.id === id);
  // One tab stop: where the arrows left off, else the selected row, else the first.
  const stop = has(cursor) ? cursor : has(selectedId) ? selectedId : rows[0]?.node.id ?? null;

  const go = (index: number) => {
    const row = rows[Math.max(0, Math.min(rows.length - 1, index))];
    if (!row) return;
    setCursor(row.node.id);
    rootRef.current?.querySelectorAll<HTMLElement>('[role="treeitem"]')[rows.indexOf(row)]?.focus();
  };
  const fold = (id: string, shut: boolean) => setCollapsed((prev) => {
    const next = new Set(prev);
    if (shut) next.add(id); else next.delete(id);
    return next;
  });

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    // A button inside the row keeps its own keys.
    if (event.target !== event.currentTarget) return;
    const row = rows[index]!;
    const shut = collapsed.has(row.node.id);
    switch (event.key) {
      case 'ArrowDown': go(index + 1); break;
      case 'ArrowUp': go(index - 1); break;
      case 'Home': go(0); break;
      case 'End': go(rows.length - 1); break;
      case 'ArrowRight':
        if (row.hasChildren && shut) fold(row.node.id, false);
        else if (row.hasChildren) go(index + 1);
        break;
      case 'ArrowLeft':
        if (row.hasChildren && !shut) fold(row.node.id, true);
        else { const parent = rows.findIndex((r) => r.node.id === row.node.parentId); if (parent >= 0) go(parent); }
        break;
      case 'Enter':
      case ' ':
        onSelect?.(row.node, { toggle: event.metaKey || event.ctrlKey });
        break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
  };

  // Shown per row by the tree's own width, so dragging a divider narrows it.
  const wide = density === 'full' ? 'flex' : density === 'narrow' ? 'hidden' : 'hidden @[32rem]:flex';
  const nameWidth = density === 'narrow' ? 'flex-1' : density === 'full' ? 'w-44' : 'flex-1 @[32rem]:flex-none @[32rem]:w-44';

  return (
    <div ref={rootRef} role="tree" aria-label={label} data-testid={testId} className={cn('@container flex flex-col w-full min-w-0 text-sm', className)}>
      {rows.map((row, index) => {
        const { node, depth } = row;
        const selected = node.id === selectedId;
        const elapsed = agentElapsedMs(node, now);
        const time = elapsed == null ? null : formatAgentElapsed(elapsed);
        const tokens = node.tokens == null ? null : formatAgentTokens(node.tokens);
        const isOpen = open.has(node.id);
        return (
          <div
            key={node.id}
            role="treeitem"
            aria-level={depth + 1}
            aria-selected={selected}
            {...(row.hasChildren ? { 'aria-expanded': !collapsed.has(node.id) } : {})}
            aria-label={[node.number != null && String(node.number), node.name, !node.waiting && pulse?.[node.id]?.kind === 'stuck' ? 'stuck' : STATE_WORD[node.state], node.waiting?.text, node.task, outputWords(node.outputs), time, tokens && `${tokens} tokens`, isOpen && 'open beside'].filter(Boolean).join(', ')}
            data-state={node.state}
            data-open={isOpen || undefined}
            tabIndex={node.id === stop ? 0 : -1}
            onFocus={(e) => { if (e.target === e.currentTarget) setCursor(node.id); }}
            onClick={(e) => onSelect?.(node, { toggle: e.metaKey || e.ctrlKey })}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              'group relative flex items-center h-9 px-2 rounded-md cursor-pointer select-none outline-none',
              'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary',
              selected ? 'bg-primary-bg' : 'hover:bg-surface-hover',
            )}
          >
            <PulseGround pulse={pulse?.[node.id]} />
            {row.lines.map((goesOn, i) => (
              <span key={i} aria-hidden="true" className="w-6 h-full shrink-0 pl-2"><span className={cn('block h-full', goesOn && 'border-l border-border-field')} /></span>
            ))}
            {depth > 0 && (
              <span aria-hidden="true" className="w-6 h-full shrink-0 pl-2 flex flex-col">
                <span className="h-1/2 border-l border-b border-border-field" />
                <span className={cn('h-1/2', !row.last && 'border-l border-border-field')} />
              </span>
            )}
            <StateGlyph state={node.state} />
            {node.number != null && <span className="pl-1.5 inline-flex"><AgentNumber value={node.number} active={selected} /></span>}
            <span
              title={node.name}
              className={cn('pl-2 min-w-0 shrink truncate font-medium text-text-primary', nameWidth, depth === 0 && density !== 'narrow' && (density === 'full' ? 'w-50' : '@[32rem]:w-50'))}
            >
              {node.name}
              {collapsed.has(node.id) && <span className="text-text-tertiary"> +{countBelow(nodes, node.id)}</span>}
            </span>
            <span className={cn('flex-1 min-w-0 pl-2', wide)}>
              <span title={node.task ?? undefined} className="truncate text-text-secondary">{node.task}</span>
            </span>
            {rowActions && (
              <span
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 hidden group-hover:inline-flex group-focus-within:inline-flex items-center gap-1 pl-2"
              >
                {rowActions(node)}
              </span>
            )}
            {node.outputs?.length ? <span className="shrink-0 pl-2 inline-flex"><OutputMarks outputs={node.outputs} name={node.name} onOpen={onOpenOutput && ((kind) => onOpenOutput(node, kind))} /></span> : null}
            {(node.waiting || pulse?.[node.id]?.kind === 'stuck') && (
              <span className="shrink-0 pl-2 text-xs font-medium text-warning-fg">{node.waiting ? 'needs you' : 'stuck'}</span>
            )}
            {isOpen && (
              <span aria-hidden="true" title="Open beside" className={cn('shrink-0 pl-2 inline-flex', selected ? 'text-text-primary' : 'text-text-tertiary')}>
                <SplitViewIcon size={14} />
              </span>
            )}
            <span className="w-18 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary">{time}</span>
            <span className={cn('w-18 shrink-0 justify-end whitespace-nowrap tabular-nums text-text-secondary', wide)}>{tokens}</span>
          </div>
        );
      })}
    </div>
  );
}

function countBelow(nodes: readonly AgentRunNode[], id: string): number {
  return agentRunRows(nodes).reduce((state, { node, depth }) => {
    if (node.id === id) return { ...state, at: depth };
    if (state.at != null && !state.over) return depth > state.at ? { ...state, count: state.count + 1 } : { ...state, over: true };
    return state;
  }, { at: null as number | null, over: false, count: 0 }).count;
}

export default AgentRunTree;
