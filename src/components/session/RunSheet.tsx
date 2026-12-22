// RunSheet — a simulated round as its facilitator runs it: one row a stage, with its minute, its state and who comes in it. A visit's row
// opens to what the visitor has to raise, each with a mark once it was; while they are in, it also has the line to steer them and Thank them
// (`VisitorDesk`). A row can carry figures in place of a person (a release: caught, missed, lost).
//
// Controlled, like `ScenarioControls`: nothing moves until new props say so, a callback that returns a promise holds its control until it
// settles, and one rejected with an Error has its message shown on the row. A callback left out removes its control, so the same sheet is
// what everybody else on the panel reads. For events without stages use `ScenarioControls`.

import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { Avatar } from '../shared/Avatar';
import { CheckMark } from '../shared/CheckMark';
import { T } from '../shared/Text';
import VisuallyHidden from '../shared/VisuallyHidden';
import { Button } from '../ui/Button';
import { ChevronIcon, SkipIcon } from '../ui/Icons';
import { Refused, ScenarioClockBar, SkipReason, useScenarioClock, type Act, type ScenarioClockProps } from './scenarioParts';
import { VisitPoints, VisitorDesk, firstName, type VisitPoint, type Visitor } from './VisitorDesk';
import { usePendingKeys } from './usePendingKeys';

export type RunSheetRowState = 'next' | 'now' | 'done' | 'running' | 'failed' | 'skipped';
export type VisitStatus = 'pending' | 'waiting' | 'in' | 'left' | 'skipped';

export interface RunSheetVisit {
  id: string;
  visitor: Visitor;
  status: VisitStatus;
  /** Why they come, in one line. */
  reason?: string;
  /** What it waits for before it is due: "After a release". */
  waitsFor?: string;
  points: readonly VisitPoint[];
  /** The round counts on it: the reason for a skip says that it stays on the record. */
  required?: boolean;
  /** They were thanked: they say goodbye and go, and there is nothing left to steer. */
  leaving?: boolean;
}

export interface RunSheetRow {
  id: string;
  title: string;
  /** On the round's clock, in milliseconds. */
  atMs?: number;
  state: RunSheetRowState;
  /** Everybody the row is about when it is no visit: the team, on the row that introduces them. */
  people?: readonly Visitor[];
  /** One word or two on how it stands. A visit has its own. */
  word?: string;
  /** Figures in place of a person: "Caught 142". */
  figures?: readonly { label: string; value: string | number; tone?: 'danger' }[];
  /** Why it failed, in one line. */
  problem?: string;
  visit?: RunSheetVisit;
  /** The row's one button. */
  action?: { label: string; onPress: () => Act; disabled?: boolean };
}

export interface RunSheetProps extends ScenarioClockProps {
  rows: readonly RunSheetRow[];
  onLetIn?: (visitId: string) => Act;
  onLater?: (visitId: string) => Act;
  /** What Later does, as its tooltip. */
  laterTitle?: string;
  onSkip?: (visitId: string, reason: string) => Act;
  onSteer?: (visitId: string, words: string) => Act;
  steerMax?: number;
  onThank?: (visitId: string) => Act;
  onHoldAll?: () => Act;
  onReleaseAll?: () => Act;
  /** Accessible name. Default "Run sheet". */
  'aria-label'?: string;
  className?: string;
  'data-testid'?: string;
}

const MINUTE_MS = 60_000;
const STATE_WORD: Record<RunSheetRowState, string> = { next: 'To come', now: 'Now', done: 'Done', running: 'Running', failed: 'Failed', skipped: 'Skipped' };
const VISIT_WORD: Record<VisitStatus, string> = { pending: '', waiting: 'Wants to join', in: 'In the room', left: 'Left', skipped: 'Skipped' };

/** Mark, minute, title, who or figures, state, buttons. Under 42rem the state stands beside the title, and who and the buttons under it. */
const COLUMNS = 'grid grid-cols-[1rem_3rem_minmax(0,1fr)_auto] items-center gap-x-3 @2xl:grid-cols-[1rem_3rem_minmax(0,1fr)_minmax(0,14rem)_7rem_9.5rem]';

export function RunSheet({
  rows, state = 'running', elapsedMs, totalMs, pace = 1, onLetIn, onLater, laterTitle, onSkip, onSteer, steerMax, onThank, onHoldAll, onReleaseAll,
  'aria-label': label = 'Run sheet', className, 'data-testid': testId = 'run-sheet',
}: RunSheetProps) {
  const clock = useScenarioClock(elapsedMs, state === 'running', pace);
  const ended = state === 'ended';
  const { pending, refused, run } = usePendingKeys();
  const refusalOf = (key: string) => (refused?.key === key ? refused.sentence : undefined);
  const toggleAll = state === 'held' ? onReleaseAll : onHoldAll;
  const inside = rows.find((r) => r.visit?.status === 'in')?.visit;
  const act = <A extends unknown[]>(id: string, on: ((id: string, ...rest: A) => Act) | undefined) => (on && !ended ? (...rest: A) => run(id, () => on(id, ...rest)) : undefined);
  return (
    <section aria-label={label} data-testid={testId} data-state={state} className={cn('@container flex min-w-0 flex-col bg-surface text-text-primary', className)}>
      <ScenarioClockBar clock={clock} totalMs={totalMs} state={state} busy={pending.has('all')} refusal={refusalOf('all')} onToggle={toggleAll && (() => run('all', toggleAll))} testId={testId} />
      <ol className="m-0 list-none divide-y divide-border-subtle p-0">
        {rows.map((row) => (
          <Row
            key={row.id}
            row={row}
            busy={pending.has(row.id) || (row.visit ? pending.has(row.visit.id) : false)}
            refusal={refusalOf(row.visit?.id ?? row.id) ?? refusalOf(row.id)}
            occupied={inside && inside.id !== row.visit?.id ? firstName(inside.visitor.name) : null}
            onAction={row.action && !ended ? () => run(row.id, row.action!.onPress) : undefined}
            {...(row.visit ? {
              onLetIn: act(row.visit.id, onLetIn),
              onLater: act(row.visit.id, onLater),
              onSkip: act(row.visit.id, onSkip),
              // The desk holds its own controls while these are on their way.
              onSteer: onSteer && !ended ? (words: string) => onSteer(row.visit!.id, words) : undefined,
              onThank: onThank && !ended ? () => onThank(row.visit!.id) : undefined,
            } : {})}
            laterTitle={laterTitle}
            steerMax={steerMax}
            testId={`${testId}-row-${row.id}`}
          />
        ))}
      </ol>
    </section>
  );
}

interface RowProps {
  row: RunSheetRow;
  busy: boolean;
  refusal?: string;
  /** Who is in the room, when it is somebody else: one at a time. */
  occupied: string | null;
  onAction?: () => void;
  onLetIn?: () => void;
  onLater?: () => void;
  onSkip?: (reason: string) => void;
  onSteer?: (words: string) => Act;
  onThank?: () => Act;
  laterTitle?: string;
  steerMax?: number;
  testId: string;
}

function Row({ row, busy, refusal, occupied, onAction, onLetIn, onLater, onSkip, onSteer, onThank, laterTitle, steerMax, testId }: RowProps) {
  const { visit } = row;
  const status = visit?.status;
  const live = status === 'waiting' || status === 'in';
  // Open while somebody is at the door or in, folded again when they have gone, unless the reader chose otherwise since.
  const [open, setOpen] = useState(live);
  const was = useRef(live);
  useEffect(() => { if (was.current !== live) { was.current = live; setOpen(live); } }, [live]);
  const bodyId = useId();
  const name = visit ? firstName(visit.visitor.name) : '';
  const word = visit?.status === 'in' && visit.leaving ? 'Leaving' : visit ? VISIT_WORD[visit.status] || visit.waitsFor || (row.state === 'now' ? STATE_WORD.now : '') : row.word ?? (row.state === 'now' ? STATE_WORD.now : '');
  const title = <T as="span" size="sm" weight={row.state === 'now' || live ? 'semibold' : 'medium'} tone={row.state === 'skipped' ? 'tertiary' : 'primary'} truncate>{row.title}</T>;
  // A row with nobody and nothing beside its title: the title has their place too.
  const alone = !visit && !row.people?.length && !row.figures?.length;
  const full = occupied ? `${occupied} is still in the room` : undefined;
  return (
    <li data-testid={testId} data-state={row.state} data-visit={status} className={cn('px-3 py-2', status === 'waiting' && 'bg-primary/5')}>
      <div className={COLUMNS}>
        <RowMark state={row.state} />
        <T size="xs" tone="secondary" tabular className="justify-end whitespace-nowrap">{row.atMs === undefined ? '' : `${Math.floor(row.atMs / MINUTE_MS)} min`}</T>
        <div className={cn('flex h-7 min-w-0 items-center', alone && '@2xl:col-span-2')}>
          {visit
            ? (
              <button
                data-ui-part=""
                type="button"
                aria-expanded={open}
                aria-controls={bodyId}
                onClick={() => setOpen((o) => !o)}
                className="flex min-w-0 max-w-full cursor-pointer items-center gap-1.5 rounded border-0 bg-transparent p-0 text-left text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                data-testid={`${testId}-toggle`}
              >
                {title}
                <ChevronIcon size={12} dir="right" className={cn('shrink-0 text-text-tertiary transition-transform duration-150', open && 'rotate-90')} />
              </button>
            )
            : title}
        </div>
        {!alone && <Who row={row} />}
        {!row.figures?.length && <T size="xs" weight={live ? 'medium' : 'normal'} tone={status === 'in' ? 'success' : live ? 'inherit' : 'secondary'} className={cn('whitespace-nowrap empty:hidden @max-2xl:order-1 @2xl:empty:block', status === 'waiting' && 'text-primary')} data-testid={`${testId}-word`}>{word}</T>}
        <div className="flex items-center gap-1.5 empty:hidden @max-2xl:order-3 @max-2xl:col-span-2 @max-2xl:col-start-3 @max-2xl:pt-1.5 @2xl:justify-end @2xl:empty:flex">
          {row.action && onAction && <Button variant="primary" size="sm" disabled={busy || row.action.disabled} onClick={() => onAction()} data-testid={`${testId}-action`}>{row.action.label}</Button>}
          {status === 'waiting' && onLater && <Button variant="ghost" size="sm" disabled={busy} title={laterTitle} aria-label={`Later, ${name}`} onClick={() => onLater()} data-testid={`${testId}-later`}>Later</Button>}
          {status === 'waiting' && onLetIn && <Button variant="primary" size="sm" disabled={busy || occupied !== null} title={full} aria-label={`Let in ${name}`} onClick={() => onLetIn()} data-testid={`${testId}-let-in`}>Let in</Button>}
        </div>
      </div>
      {(refusal || row.problem) && <div className="pl-[5.5rem]">
        {row.problem && <T as="p" size="xs" tone="danger" truncate title={row.problem} data-testid={`${testId}-problem`}>{row.problem}</T>}
        <Refused sentence={refusal} />
      </div>}
      {visit && open && (
        <div id={bodyId} className="flex max-w-xl flex-col gap-2.5 pb-2 pl-[5.5rem] pt-1" data-testid={`${testId}-body`}>
          {visit.reason && (status === 'pending' || status === 'waiting') && <T as="p" size="sm" tone="secondary" clamp={2} title={visit.reason}>{visit.reason}</T>}
          {status === 'in'
            ? <VisitorDesk visitor={visit.visitor} points={visit.points} {...(visit.leaving ? {} : { onSteer, onThank })} steerMax={steerMax} data-testid={`${testId}-desk`} />
            : <VisitPoints points={visit.points} label={`What ${name} has to raise`} data-testid={`${testId}-points`} />}
          {(status === 'pending' || status === 'waiting') && (onSkip || onLetIn) && (
            <Ahead what={visit.visitor.name} required={visit.required ?? false} busy={busy} full={full} onLetIn={status === 'pending' ? onLetIn : undefined} onSkip={onSkip} testId={testId} />
          )}
        </div>
      )}
    </li>
  );
}

/** For a visit that has not been: bring them in before their time, or leave it out, with the reason. */
function Ahead({ what, required, busy, full, onLetIn, onSkip, testId }: { what: string; required: boolean; busy: boolean; full?: string; onLetIn?: () => void; onSkip?: (reason: string) => void; testId: string }) {
  const [asking, setAsking] = useState(false);
  const skipRef = useRef<HTMLButtonElement>(null);
  const back = useRef(false);
  useEffect(() => {
    if (asking || !back.current) return;
    back.current = false;
    skipRef.current?.focus();
  }, [asking]);
  if (asking && onSkip) return <SkipReason what={what} required={required} onSkip={(reason) => { setAsking(false); onSkip(reason); }} onCancel={() => { back.current = true; setAsking(false); }} testId={testId} />;
  return (
    <div className="flex items-center gap-1.5">
      {onLetIn && <Button variant="secondary" size="sm" disabled={busy || full !== undefined} title={full} aria-label={`Let in now: ${firstName(what)}`} onClick={() => onLetIn()} data-testid={`${testId}-let-in-now`}>Let in now</Button>}
      {onSkip && <Button ref={skipRef} variant={onLetIn ? 'ghost' : 'secondary'} size="sm" disabled={busy} aria-label={`Skip ${firstName(what)}`} onClick={() => setAsking(true)} data-testid={`${testId}-skip`}>Skip</Button>}
    </div>
  );
}

function RowMark({ state }: { state: RunSheetRowState }) {
  return (
    <span className="grid h-7 place-items-center">
      <VisuallyHidden>{`${STATE_WORD[state]}:`}</VisuallyHidden>
      {state === 'now' ? <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-primary" />
        : state === 'skipped' ? <SkipIcon size={14} className="text-text-tertiary" />
        : <CheckMark state={state === 'done' ? 'passed' : state === 'next' ? 'waiting' : state} {...(state === 'done' ? { className: 'text-text-tertiary' } : {})} />}
    </span>
  );
}

/** The visitor's face and name, everybody's faces, or the figures. */
function Who({ row }: { row: RunSheetRow }) {
  const cell = 'flex min-w-0 items-center gap-2 @max-2xl:order-2 @max-2xl:col-span-2 @max-2xl:col-start-3';
  if (row.figures?.length) {
    return (
      <div className={cn(cell, 'gap-4 whitespace-nowrap @2xl:col-span-2')} data-testid="run-sheet-figures">
        {row.figures.map((f) => (
          <span key={f.label} className="flex items-baseline gap-1.5">
            <T size="xs" tone="secondary">{f.label}</T>
            <T size="sm" weight="semibold" tabular tone={f.tone ?? 'primary'}>{f.value}</T>
          </span>
        ))}
      </div>
    );
  }
  const people = row.visit ? [row.visit.visitor] : row.people ?? [];
  const [only] = people;
  const faces = people.map((p) => <Avatar key={p.id} name={p.name} {...(p.pictureUrl ? { src: p.pictureUrl } : {})} size={24} />);
  return (
    <div className={cn(cell, row.visit?.status === 'skipped' && 'opacity-60')}>
      {faces}
      {people.length === 1 && <T size="sm" truncate title={only!.role ? `${only!.name}, ${only!.role}` : only!.name}>
        {only!.name}
        {only!.role && <span className="text-text-tertiary">{`, ${only!.role}`}</span>}
      </T>}
    </div>
  );
}

export default RunSheet;
