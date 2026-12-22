// Two people at one sheet: the real model, two documents joined in memory, and
// the real grid on each side.

import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { seedSheet, type SheetApplyResult, type SheetCellRef, type SheetColumn, type SheetError, type SheetOp, type SheetSnapshot, type SheetValue, type SheetView } from '@connorhoehn/realtime-modules/sheet';
import type { SheetPeer, UseSharedSheetReturn } from '@connorhoehn/realtime-modules/sheet/client';
import { expectTypeOf } from 'vitest';
import { Awareness, applyAwarenessUpdate, encodeAwarenessUpdate } from 'y-protocols/awareness';
import * as Y from 'yjs';
import type * as Grid from '../../../components/sheet';
import { SharedSheet } from '../SharedSheet';

const NAME = 0, DAYS = 1, RATE = 2, COST = 3;

/** Two documents and their awareness, each hearing the other's changes at once. */
function twoSeats() {
  const seats = [new Y.Doc(), new Y.Doc()].map((ydoc) => ({ ydoc, awareness: new Awareness(ydoc) }));
  seats.forEach((from, at) => {
    const to = seats[1 - at];
    from.ydoc.on('update', (update: Uint8Array, origin: unknown) => { if (origin !== 'wire') Y.applyUpdate(to.ydoc, update, 'wire'); });
    from.awareness.on('update', ({ added, updated, removed }: Record<'added' | 'updated' | 'removed', number[]>, origin: unknown) => {
      if (origin !== 'wire') applyAwarenessUpdate(to.awareness, encodeAwarenessUpdate(from.awareness, [...added, ...updated, ...removed]), 'wire');
    });
  });
  seedSheet(seats[0].ydoc, {
    columns: [{ title: 'Name', type: 'text' }, { title: 'Days', type: 'number' }, { title: 'Rate', type: 'number' }, { title: 'Cost', type: 'number' }],
    rows: [['Ana', 5, 700, '=[Days] * [Rate]'], ['Ben', 3, 900, '=[Days] * [Rate]'], ['Chidi', 4, 800, '=SUM(Cost)']],
  });
  return seats;
}

function open() {
  const [ana, ben] = twoSeats();
  render(
    <>
      <SharedSheet aria-label="Ana's" {...ana} actor={{ id: 'ana', name: 'Ana Souza', color: '#db2777' }} />
      <SharedSheet aria-label="Ben's" {...ben} actor={{ id: 'ben', name: 'Ben Hartley', color: '#2563eb' }} />
    </>,
  );
  const seat = (label: string) => {
    const grid = screen.getByRole('grid', { name: label });
    return {
      grid,
      sheet: within(grid.parentElement!),
      cell: (row: number, col: number) => grid.querySelector<HTMLElement>(`[role="gridcell"][data-row="${row}"][data-col="${col}"]`)!,
      /** The Name column, without the flags of people standing in it. */
      names: () => [...grid.querySelectorAll<HTMLElement>(`[role="gridcell"][data-col="${NAME}"]`)].map((found) => {
        const copy = found.cloneNode(true) as HTMLElement;
        copy.querySelectorAll('[data-sheet-peer]').forEach((flag) => flag.remove());
        return copy.textContent;
      }),
    };
  };
  return { user: userEvent.setup(), ana: seat("Ana's"), ben: seat("Ben's") };
}

describe('SharedSheet', () => {
  it('shows one person’s edit to the other, with its formulas worked out again and the cell marked', async () => {
    const { user, ana, ben } = open();
    expect(ben.cell(0, COST)).toHaveTextContent('3,500');
    await user.click(ana.cell(0, DAYS));
    await user.keyboard('2{Enter}');
    expect(ben.cell(0, DAYS)).toHaveTextContent('2');
    expect(ben.cell(0, COST)).toHaveTextContent('1,400');
    expect(ben.cell(0, DAYS).querySelector('[data-sheet-changed]')).not.toBeNull();
    expect(ana.cell(0, DAYS).querySelector('[data-sheet-changed]')).toBeNull();
  });

  it('shows where the other person is', async () => {
    const { user, ana, ben } = open();
    await user.click(ana.cell(1, RATE));
    // Presence is sent at most a few times a second.
    await waitFor(() => expect(ben.cell(1, RATE)).toHaveTextContent('Ana Souza'));
    expect(ana.cell(1, RATE)).not.toHaveTextContent('Ana Souza');
  });

  it('undoes a person’s own change and leaves the other’s', async () => {
    const { user, ana, ben } = open();
    await user.click(ana.cell(0, DAYS));
    await user.keyboard('2{Enter}');
    await user.click(ben.cell(1, DAYS));
    await user.keyboard('1{Enter}');
    await user.click(ana.cell(0, DAYS));
    await user.keyboard('{Meta>}z{/Meta}');
    expect(ben.cell(0, DAYS)).toHaveTextContent('5');
    expect(ben.cell(1, DAYS)).toHaveTextContent('1');
  });

  it('sorts for one person, until they apply the order for everyone', async () => {
    const { user, ana, ben } = open();
    await user.click(ana.sheet.getByRole('button', { name: 'Rate column menu' }));
    await user.click(screen.getByRole('menuitem', { name: 'Sort largest first' }));
    expect(ana.names()).toEqual(['Ben', 'Chidi', 'Ana']);
    expect(ben.names()).toEqual(['Ana', 'Ben', 'Chidi']);
    await user.click(ana.sheet.getByTestId('sheet-apply'));
    expect(ben.names()).toEqual(['Ben', 'Chidi', 'Ana']);
    expect(ana.sheet.queryByTestId('sheet-apply')).toBeNull();
  });

  it('pastes past the last row in one step', async () => {
    const { user, ana, ben } = open();
    await user.click(ana.cell(2, NAME));
    await act(async () => { fireEvent.paste(ana.grid, { clipboardData: { getData: () => 'Dana\t1\t100\nElif\t2\t200' } }); });
    expect(ben.names()).toEqual(['Ana', 'Ben', 'Dana', 'Elif']);
    expect(ben.cell(3, RATE)).toHaveTextContent('200');
  });
});

it('tells its host where this person is, and the others still see it', async () => {
  const [ana, ben] = twoSeats();
  const onActiveCellChange = vi.fn();
  render(
    <>
      <SharedSheet aria-label="Ana's" {...ana} actor={{ id: 'ana', name: 'Ana Souza', color: '#db2777' }} onActiveCellChange={onActiveCellChange} />
      <SharedSheet aria-label="Ben's" {...ben} actor={{ id: 'ben', name: 'Ben Hartley', color: '#2563eb' }} />
    </>,
  );
  const cell = (label: string) => screen.getByRole('grid', { name: label }).querySelector<HTMLElement>(`[role="gridcell"][data-row="1"][data-col="${DAYS}"]`)!;
  await userEvent.setup().click(cell("Ana's"));
  expect(onActiveCellChange).toHaveBeenLastCalledWith({ rowId: expect.any(String), colId: expect.any(String), editing: false });
  await waitFor(() => expect(cell("Ben's")).toHaveTextContent('Ana Souza'));
});

it('the grid’s types are the model’s types', () => {
  expectTypeOf<Grid.SheetColumn>().toEqualTypeOf<SheetColumn>();
  expectTypeOf<Grid.SheetValue>().toEqualTypeOf<SheetValue>();
  expectTypeOf<Grid.SheetError>().toEqualTypeOf<SheetError>();
  expectTypeOf<Grid.SheetSnapshot>().toEqualTypeOf<SheetSnapshot>();
  expectTypeOf<Grid.SheetView>().toEqualTypeOf<SheetView>();
  expectTypeOf<Grid.SheetCellRef>().toEqualTypeOf<SheetCellRef>();
  expectTypeOf<Grid.SheetOp>().toEqualTypeOf<SheetOp>();
  expectTypeOf<Grid.SheetApplyResult>().toEqualTypeOf<SheetApplyResult>();
  expectTypeOf<Grid.SheetPeer>().toEqualTypeOf<SheetPeer>();
  expectTypeOf<UseSharedSheetReturn['apply']>().toMatchTypeOf<Grid.SheetGridProps['onOps']>();
});
