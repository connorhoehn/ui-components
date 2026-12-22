import { useCallback, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../shared/Text';
import { applyOps, evaluatorOf, rowsOf, sheetState, snapshotOf, useEvery, useLocalSheet } from './__fixtures__/localSheet';
import { longSheet, teamSheet, TEAM_COLUMNS } from './__fixtures__/teamSheet';
import { EMPTY_SHEET_VIEW } from './sheetFilters';
import { SheetGrid, type SheetGridProps } from './SheetGrid';
import type { SheetCellRef, SheetOp, SheetPeer, SheetView } from './sheetTypes';

const meta = {
  title: 'Sheet/SheetGrid',
  component: SheetGrid,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SheetGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One person at one sheet kept in memory. The story's own args win. */
function LocalSheet({ sheet, view = EMPTY_SHEET_VIEW, className, ...props }: { sheet: ReturnType<typeof teamSheet>; view?: SheetView; className?: string } & Partial<SheetGridProps>) {
  const local = useLocalSheet(sheet, view);
  return (
    <div className={className ?? 'h-[32rem]'}>
      <SheetGrid aria-label="Team tracker" {...local} {...props} />
    </div>
  );
}

const story = (render: () => React.ReactNode): Story => ({ args: {} as SheetGridProps, render });

/** Type, paste from Excel, sort, filter, fill down: everything works here. */
export const TeamTracker = story(() => <LocalSheet sheet={teamSheet()} />);

const PEERS: SheetPeer[] = [
  { id: 'ben', name: 'Ben Hartley', color: '#2563eb', rowId: 'row-3', colId: 'days' },
  { id: 'kavya', name: 'Kavya Raman', color: '#fbbf24', rowId: 'row-6', colId: 'notes', editing: true },
];

/** Other people's cursors, a read-only column, and four values that do not belong in their columns. */
export const CellStates = story(() => <LocalSheet sheet={teamSheet()} peers={PEERS} />);

function ChangedNow() {
  const [changedCells, setChangedCells] = useState<SheetCellRef[]>([]);
  useEvery(2500, useCallback((count) => setChangedCells([
    { rowId: `row-${(count % 8) + 1}`, colId: 'days' },
    { rowId: `row-${(count % 8) + 1}`, colId: 'notes' },
  ]), []));
  return <LocalSheet sheet={teamSheet()} changedCells={changedCells} />;
}

/** A cell someone else just changed is marked, and the mark fades. */
export const ChangedJustNow = story(() => <ChangedNow />);

/** The view as chips, each removable, and the order offered to everyone. */
export const SortedAndFiltered = story(() => (
  <LocalSheet
    sheet={teamSheet()}
    view={{ sort: [{ colId: 'rate', dir: 'desc' }], filters: [{ colId: 'role', op: 'one-of', value: ['Engineer', 'Lead'] }, { colId: 'days', op: 'gt', value: 3 }], query: '' }}
  />
));

export const FindTintsMatches = story(() => <LocalSheet sheet={teamSheet()} view={{ ...EMPTY_SHEET_VIEW, query: 'engineer' }} />);

/** Sorting, filtering and finding stay; nothing can be changed. */
export const ReadOnly = story(() => <LocalSheet sheet={teamSheet()} readOnly />);

export const NoRows = story(() => <LocalSheet sheet={sheetState(TEAM_COLUMNS, [])} />);

export const NothingMatches = story(() => <LocalSheet sheet={teamSheet()} view={{ ...EMPTY_SHEET_VIEW, filters: [{ colId: 'days', op: 'gt', value: 7 }] }} />);

/** As many rows as a sheet may hold; only the ones in sight are in the page. */
export const FiveThousandRows = story(() => <LocalSheet sheet={longSheet()} />);

/** A phone's width: the first column stays, the rest scrolls under it. */
export const NarrowWidth = story(() => <LocalSheet sheet={teamSheet()} peers={PEERS} className="h-[36rem] w-[342px]" />);

// ---------------------------------------------------------------------------
// Two people
// ---------------------------------------------------------------------------

const ANA: SheetPeer = { id: 'ana', name: 'Ana Souza', color: '#db2777' };
const BEN: SheetPeer = { id: 'ben', name: 'Ben Hartley', color: '#2563eb' };
const CHIDI: SheetPeer = { id: 'chidi', name: 'Chidi Okafor', color: '#0d9488' };

/** What the third, simulated colleague does, over and over. */
const CHIDI_DOES: { at: SheetCellRef; ops?: SheetOp[] }[] = [
  { at: { rowId: 'row-3', colId: 'days' } },
  { at: { rowId: 'row-3', colId: 'days' }, ops: [{ op: 'set', cells: [{ rowId: 'row-3', colId: 'days', value: 5 }] }] },
  { at: { rowId: 'row-5', colId: 'days' } },
  { at: { rowId: 'row-5', colId: 'days' }, ops: [{ op: 'set', cells: [{ rowId: 'row-5', colId: 'days', value: 3 }] }] },
  { at: { rowId: 'row-8', colId: 'notes' } },
  { at: { rowId: 'row-3', colId: 'days' }, ops: [{ op: 'set', cells: [{ rowId: 'row-3', colId: 'days', value: 4 }] }] },
];

function TwoPeopleDemo() {
  const [state, setState] = useState(teamSheet);
  const [places, setPlaces] = useState<Record<string, Partial<SheetPeer>>>({});
  const [views, setViews] = useState<Record<string, SheetView>>({ ana: EMPTY_SHEET_VIEW, ben: EMPTY_SHEET_VIEW });
  const [changes, setChanges] = useState<Record<string, SheetCellRef[]>>({});
  const snapshot = useMemo(() => snapshotOf(state), [state]);
  const evaluate = useMemo(() => evaluatorOf(snapshot), [snapshot]);

  /** One person's change reaches everyone; the others see it marked. */
  const change = useCallback((by: string, ops: SheetOp[]) => {
    const next = applyOps(state, ops);
    setState(next.state);
    setChanges((was) => ({ ...was, ...Object.fromEntries(['ana', 'ben'].filter((id) => id !== by).map((id) => [id, next.changed])) }));
    return next.result;
  }, [state]);

  useEvery(1800, useCallback((count) => {
    const { at, ops } = CHIDI_DOES[count % CHIDI_DOES.length];
    setPlaces((was) => ({ ...was, chidi: { ...at, editing: ops !== undefined } }));
    if (ops) change('chidi', ops);
  }, [change]));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {[ANA, BEN].map((person) => (
        <section key={person.id} aria-label={`${person.name}'s screen`} className="flex flex-col gap-1.5">
          <T size="sm" weight="semibold" tone="primary">{person.name}&apos;s screen</T>
          <div className="h-[28rem]">
            <SheetGrid
              aria-label={`Team tracker, as ${person.name}`}
              snapshot={snapshot}
              rowIds={rowsOf(snapshot, evaluate, views[person.id])}
              evaluate={evaluate}
              view={views[person.id]}
              onViewChange={(view) => setViews((was) => ({ ...was, [person.id]: view }))}
              onOps={(ops) => change(person.id, ops)}
              onApplyForEveryone={() => change(person.id, [{ op: 'apply-order', rowIds: rowsOf(snapshot, evaluate, views[person.id]) }])}
              peers={[ANA, BEN, CHIDI].filter((other) => other.id !== person.id).map((other) => ({ ...other, ...places[other.id] }))}
              onActiveCellChange={(cell) => setPlaces((was) => ({ ...was, [person.id]: cell ?? {} }))}
              changedCells={changes[person.id]}
            />
          </div>
        </section>
      ))}
    </div>
  );
}

/** Two screens on one sheet. Sort one and the other keeps its order; a third, simulated colleague edits both. */
export const TwoPeople = story(() => <TwoPeopleDemo />);
