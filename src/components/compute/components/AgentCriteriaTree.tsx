import { useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { CheckIcon, ChevronIcon, SplitViewIcon } from '../../ui/Icons';
import {
  agentElapsedMs, criterionSteps, formatAgentTime,
  type AgentCriterion, type AgentCriterionStep, type AgentRunNode,
} from '../lib/agentRun';
import { AgentNumber, OutputMarks, outputWords, PulseGround } from './AgentMarks';
import { useClock, type AgentRunTreeProps } from './AgentRunTree';
import { shortModelName } from './PaneStatusLine';

type Mark = 'done' | 'running' | 'waiting' | 'stuck' | 'failed' | 'stopped' | null;
const MARK_WORD: Record<NonNullable<Mark>, string> = {
  done: 'done', running: 'running', waiting: 'needs you', stuck: 'stuck', failed: 'failed', stopped: 'stopped',
};

/** Grey, but for two things: amber waits for a person, red has ended failed. */
function RowMark({ mark }: { mark: Mark }) {
  if (!mark) return null;
  if (mark === 'done') return <CheckIcon size={14} aria-hidden="true" className="text-text-secondary" />;
  if (mark === 'running') return <span aria-hidden="true" className="uic-agent-breath h-1.5 w-1.5 m-1 rounded-full bg-text-secondary" />;
  const ink = mark === 'waiting' || mark === 'stuck' ? 'text-warning-fg' : mark === 'failed' ? 'text-danger-fg' : 'text-text-secondary';
  return <span className={cn('text-xs font-medium whitespace-nowrap', ink)}>{MARK_WORD[mark]}</span>;
}

/** For hover, the keyboard and touch. */
const ON_HOVER = 'hidden group-hover:inline-flex group-focus-within:inline-flex [@media(hover:none)]:inline-flex';
const TIME = 'w-14 shrink-0 text-right whitespace-nowrap tabular-nums text-text-secondary';

interface Row {
  id: string;
  /** Null for an agent that works on no criterion. */
  criterion: AgentCriterion | null;
  agents: readonly AgentRunNode[];
  steps: readonly AgentCriterionStep[];
}

function rowsOf(nodes: readonly AgentRunNode[], criteria: readonly AgentCriterion[], top: AgentRunNode | undefined): Row[] {
  const known = new Set(criteria.map((c) => c.id));
  return [
    ...criteria.map((c) => ({ id: c.id, criterion: c, agents: nodes.filter((n) => n !== top && n.criterionId === c.id), steps: criterionSteps(c) })),
    ...nodes.filter((n) => n !== top && !(n.criterionId != null && known.has(n.criterionId))).map((n) => ({ id: `agent:${n.id}`, criterion: null, agents: [n], steps: [] })),
  ];
}

const ENDED = new Set<AgentRunNode['state']>(['done', 'failed', 'stopped']);

function markOf(agent: AgentRunNode | undefined, criterion: AgentCriterion | null, stuck: boolean): Mark {
  if (criterion?.state === 'met') return 'done';
  if (agent?.waiting || agent?.state === 'waiting') return 'waiting';
  if (stuck) return 'stuck';
  // A test that fails while the agent still works is a fact, not an outcome.
  if (agent?.state === 'failed' || (criterion?.state === 'failed' && (!agent || ENDED.has(agent.state)))) return 'failed';
  if (agent?.state === 'running') return 'running';
  // The agent has finished, the criterion's check has not passed yet.
  if (agent?.state === 'done') return criterion ? null : 'done';
  return agent?.state === 'stopped' ? 'stopped' : null;
}

/** `node scripts/compact.mjs --drop` as `compact.mjs --drop`: the pane has it whole. */
const shortCommand = (command: string) => command.replace(/^(?:node|npx|bash|sh|python3?)\s+/, '').replace(/^\S*\//, '');

/** What goes on right now, in one line; null when the mark says it all. */
function nowLine(row: Row, agent: AgentRunNode | undefined, mark: Mark): string | null {
  if (mark === 'done') return null;
  if (!agent) return 'not started';
  if (agent.waiting) return agent.waiting.kind === 'approval' ? `wants to run ${shortCommand(agent.waiting.text)}` : agent.waiting.text;
  const step = row.steps.find((s) => s.state === 'current' || s.state === 'failed');
  const line = [step?.label, agent.fact ?? step?.detail].filter(Boolean).join(' · ');
  return line || agent.task || (agent.state === 'queued' ? 'not started' : null);
}

/**
 * A run by its acceptance criteria, in two levels. A row is a criterion with
 * the agent on it folded in; one row at a time is open and shows its steps.
 */
export function AgentCriteriaTree({
  nodes, criteria, pulse, selectedId = null, openIds, onSelect, now: fixedNow, rowActions, criterionActions, onOpenOutput, label = 'Agents',
  className, 'data-testid': testId = 'agent-run-tree',
}: AgentRunTreeProps & { criteria: readonly AgentCriterion[] }) {
  const top = nodes.find((n) => n.kind === 'coordinator');
  const rows = useMemo(() => rowsOf(nodes, criteria, top), [nodes, criteria, top]);
  const rowOf = (id: string | null) => rows.find((r) => r.agents.some((a) => a.id === id))?.id ?? null;
  const beside = useMemo(() => new Set(openIds), [openIds]);
  const now = useClock(fixedNow, nodes.some((n) => agentElapsedMs(n, 0) != null && !n.endedAt));
  const rootRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<string | null>(null);
  const [opened, setOpened] = useState(() => rowOf(selectedId));
  // The selected row opens by itself; what a person then opens or shuts stays.
  const [followed, setFollowed] = useState(selectedId);
  if (followed !== selectedId) { setFollowed(selectedId); setOpened(rowOf(selectedId)); }

  const keys = [...(top ? [top.id] : []), ...rows.map((r) => r.id)];
  const selectedKey = top && selectedId === top.id ? top.id : rowOf(selectedId);
  const stop = cursor != null && keys.includes(cursor) ? cursor : selectedKey ?? keys[0];
  const go = (index: number) => {
    const at = Math.max(0, Math.min(keys.length - 1, index));
    setCursor(keys[at] ?? null);
    rootRef.current?.querySelectorAll<HTMLElement>('[role="treeitem"]')[at]?.focus();
  };
  const canOpen = (row: Row) => row.steps.length > 0 || row.agents.length > 1;
  const pick = (row: Row, toggle: boolean) => {
    const agent = row.agents.find((a) => a.id === selectedId) ?? row.agents[0];
    if (agent) onSelect?.(agent, { toggle });
    if (!toggle && canOpen(row)) setOpened(row.id);
  };
  const onKeyDown = (event: KeyboardEvent, key: string, row: Row | null) => {
    if (event.target !== event.currentTarget) return;
    const index = keys.indexOf(key);
    switch (event.key) {
      case 'ArrowDown': go(index + 1); break;
      case 'ArrowUp': go(index - 1); break;
      case 'Home': go(0); break;
      case 'End': go(keys.length - 1); break;
      case 'ArrowRight': if (row && canOpen(row)) setOpened(row.id); else if (!row) go(index + 1); break;
      case 'ArrowLeft': if (row && opened === row.id) setOpened(null); else if (row) go(0); break;
      case 'Enter':
      case ' ': {
        const toggle = event.metaKey || event.ctrlKey;
        if (row) pick(row, toggle); else if (top) onSelect?.(top, { toggle });
        break;
      }
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
  };
  const item = (key: string, row: Row | null) => ({
    role: 'treeitem', tabIndex: key === stop ? 0 : -1, 'aria-selected': key === selectedKey,
    onFocus: (e: { target: unknown; currentTarget: unknown }) => { if (e.target === e.currentTarget) setCursor(key); },
    onKeyDown: (e: KeyboardEvent) => onKeyDown(e, key, row),
    className: cn(
      'group relative px-2 rounded-md cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-field',
      key === selectedKey ? 'bg-text-primary/5' : 'hover:bg-text-primary/3',
    ),
  });
  const timeOf = (node: AgentRunNode | undefined) => {
    const ms = node ? agentElapsedMs(node, now) : null;
    return ms == null ? null : formatAgentTime(ms);
  };
  const marksOf = (node: AgentRunNode) => <OutputMarks outputs={node.outputs} name={node.name} onOpen={onOpenOutput && ((kind) => onOpenOutput(node, kind))} />;
  const topMark = top ? markOf(top, null, pulse?.[top.id]?.kind === 'stuck') : null;

  return (
    <div ref={rootRef} role="tree" aria-label={label} data-testid={testId} className={cn('flex flex-col w-full min-w-0 text-sm', className)}>
      {top && (
        <div {...item(top.id, null)} aria-level={1} aria-label={[top.name, topMark && MARK_WORD[topMark], outputWords(top.outputs), timeOf(top)].filter(Boolean).join(', ')}
          onClick={(e) => onSelect?.(top, { toggle: e.metaKey || e.ctrlKey })}>
          <PulseGround pulse={pulse?.[top.id]} className="uic-agent-pulse-quiet" />
          <span className="flex items-center h-8">
            <span className="flex-1 min-w-0 truncate text-text-secondary">{top.name}</span>
            <RowActions always={selectedKey === top.id}>{rowActions?.(top)}</RowActions>
            {marksOf(top)}
            {topMark !== 'running' && <RowMark mark={topMark} />}
            <span className={TIME}>{timeOf(top)}</span>
          </span>
        </div>
      )}
      {rows.map((row) => {
        const agent = row.agents.find((a) => a.id === selectedId) ?? row.agents.find((a) => a.waiting) ?? row.agents.find((a) => !ENDED.has(a.state)) ?? row.agents[0];
        const news = row.agents.map((a) => pulse?.[a.id]).find((p) => p?.kind === 'stuck') ?? (agent && pulse?.[agent.id]);
        const mark = markOf(agent, row.criterion, news?.kind === 'stuck');
        const title = row.criterion?.title ?? agent?.name ?? '';
        const open = opened === row.id && canOpen(row);
        const line = nowLine(row, agent, mark);
        const time = timeOf(agent);
        const several = row.agents.length > 1;
        const number = several ? null : agent?.number;
        const isBeside = row.agents.some((a) => beside.has(a.id));
        return (
          <div
            key={row.id} {...item(row.id, row)} aria-level={top ? 2 : 1}
            {...(canOpen(row) ? { 'aria-expanded': open } : {})}
            aria-label={[number != null && String(number), title, mark && MARK_WORD[mark], line, row.criterion && row.agents.map((a) => a.name).join(' and '), outputWords(agent?.outputs), time, isBeside && 'open beside'].filter(Boolean).join(', ')}
            title={[title, ...row.agents.map((a) => a.name)].filter((t, i, all) => all.indexOf(t) === i).join(' · ')}
            data-state={mark ?? 'open'} {...(row.criterion ? { 'data-criterion': row.criterion.id } : {})}
            onClick={(e) => pick(row, e.metaKey || e.ctrlKey)}
          >
            <PulseGround pulse={news} className="uic-agent-pulse-quiet" />
            {/* 32px, or 48 with a second line; the open one has its title whole. */}
            <span className={cn('flex', open ? 'min-h-8 py-1.5 items-start' : line ? 'h-7 items-start pt-1.5' : 'h-8 items-center')}>
              <span className="w-7 shrink-0 h-5 inline-flex items-center">{number != null && <AgentNumber value={number} active={row.id === selectedKey} />}</span>
              <span className="flex-1 min-w-0">
                <span className={cn('leading-5 text-text-primary', open ? 'line-clamp-3' : 'block truncate')}>{title}</span>
              </span>
              {/* They take their room from the title: the mark and the time stay where they are. */}
              <RowActions always={row.id === selectedKey}>{agent ? rowActions?.(agent) : row.criterion && criterionActions?.(row.criterion)}</RowActions>
              <span className={cn('items-center gap-1 h-5 pl-1.5 text-text-secondary', ON_HOVER)}>
                {isBeside && <span aria-hidden="true" title="Open beside"><SplitViewIcon size={13} /></span>}
                {canOpen(row) && (
                  <button
                    data-ui-part="" type="button" tabIndex={-1} aria-label={`${open ? 'Close' : 'Open'} ${title}`}
                    onClick={(e) => { stopHere(e); setOpened(open ? null : row.id); }}
                    className="h-5 w-5 inline-flex items-center justify-center rounded border-none bg-transparent cursor-pointer text-inherit hover:text-text-primary"
                  >
                    <ChevronIcon size={13} dir={open ? 'down' : 'right'} />
                  </button>
                )}
              </span>
              {agent?.outputs?.length ? <span className="h-5 pl-1.5 inline-flex items-center">{marksOf(agent)}</span> : null}
              <span className="h-5 pl-1.5 inline-flex items-center"><RowMark mark={mark} /></span>
              <span className={cn(TIME, 'leading-5')}>{time}</span>
            </span>
            {line && !open && <span data-testid="agent-row-now" className="block truncate h-5 pl-7 pr-1 leading-4 text-xs text-text-secondary">{line}</span>}
            {open && <Opened row={row} now={now} several={several} selectedId={selectedId} onSelect={onSelect} timeOf={timeOf} />}
          </div>
        );
      })}
    </div>
  );
}

function RowActions({ always, children }: { always: boolean; children: ReactNode }) {
  if (children == null || children === false) return null;
  return (
    <span onClick={stopHere} className={cn('items-center h-5 pl-2 text-text-secondary [&_button]:h-6 [&_button]:w-6 [&_button]:min-h-0 [&_svg]:size-3.5', always ? 'inline-flex' : ON_HOVER)}>
      {children}
    </span>
  );
}

const stopHere = (e: MouseEvent) => e.stopPropagation();

const STEP_INK: Record<AgentCriterionStep['state'], string> = {
  done: 'text-text-secondary', current: 'text-text-primary', failed: 'text-text-primary', todo: 'text-text-secondary opacity-85',
};

/** What was done in each step, and at the foot who does it. */
function Opened({ row, now, several, selectedId, onSelect, timeOf }: {
  row: Row; now: number; several: boolean; selectedId: string | null; onSelect: AgentRunTreeProps['onSelect']; timeOf: (node: AgentRunNode) => ReactNode;
}) {
  const agent = row.agents[0];
  return (
    <div data-testid="agent-row-steps" className="pl-7 pb-2 text-xs">
      {row.steps.length > 0 && (
        <ol aria-label="Steps" className="m-0 p-0 list-none">
          {row.steps.map((step) => {
            const ms = step.startedAt ? agentElapsedMs({ state: step.state === 'current' ? 'running' : 'done', startedAt: step.startedAt, endedAt: step.endedAt ?? null }, now) : null;
            return (
              <li key={step.id} data-state={step.state} {...(step.state === 'current' ? { 'aria-current': 'step' } : {})} className={cn('flex items-center h-6', STEP_INK[step.state])}>
                <span className="w-16 shrink-0">{step.label}</span>
                <span title={step.detail ?? undefined} className="flex-1 min-w-0 truncate">{step.state === 'todo' ? null : step.detail}</span>
                <span className="pl-1.5 inline-flex items-center"><RowMark mark={step.state === 'done' ? 'done' : step.state === 'current' ? 'running' : step.state === 'failed' ? 'failed' : null} /></span>
                <span className={TIME}>{ms == null ? null : formatAgentTime(ms)}</span>
              </li>
            );
          })}
        </ol>
      )}
      {several ? (
        <div role="group" aria-label="Agents" className="pt-1">
          {row.agents.map((a) => (
            <button
              key={a.id} data-ui-part="" type="button" aria-pressed={a.id === selectedId}
              onClick={(e) => { stopHere(e); onSelect?.(a, { toggle: e.metaKey || e.ctrlKey }); }}
              className="flex items-center w-full h-6 p-0 border-none bg-transparent cursor-pointer text-left text-xs text-text-secondary hover:text-text-primary"
            >
              {a.number != null && <span className="w-7 shrink-0"><AgentNumber value={a.number} active={a.id === selectedId} /></span>}
              <span className="flex-1 min-w-0 truncate">{[a.name, a.fact].filter(Boolean).join(' · ')}</span>
              <span className="pl-1.5 inline-flex items-center"><RowMark mark={markOf(a, null, false)} /></span>
              <span className={TIME}>{timeOf(a)}</span>
            </button>
          ))}
        </div>
      ) : agent && (
        <p data-testid="agent-row-who" className="m-0 pt-1 truncate leading-5 text-[11px] text-text-secondary">
          {[agent.name, agent.model && shortModelName(agent.model).replace(/^claude-/, '')].filter(Boolean).join(' · ')}
        </p>
      )}
    </div>
  );
}
