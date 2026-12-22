import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { sheetState, useLocalSheet, type LocalSheetState } from '../__fixtures__/localSheet';
import { longSheet, teamSheet, TEAM_COLUMNS } from '../__fixtures__/teamSheet';
import { EMPTY_SHEET_VIEW } from '../sheetFilters';
import { SheetGrid, type SheetGridProps } from '../SheetGrid';
import type { SheetOp, SheetView } from '../sheetTypes';

const NAME = 0, ROLE = 1, DAYS = 2, RATE = 3, COST = 4, CLEARED = 6, NOTES = 7;

function Local({ sheet, view, seen, ...props }: { sheet: LocalSheetState; view: SheetView; seen: SheetOp[][] } & Partial<SheetGridProps>) {
  const { onOps, ...local } = useLocalSheet(sheet, view);
  return <SheetGrid aria-label="Team tracker" {...local} onOps={(ops) => { seen.push(ops); return onOps(ops); }} {...props} />;
}

function open({ sheet = teamSheet(), view = EMPTY_SHEET_VIEW, ...props }: { sheet?: LocalSheetState; view?: SheetView } & Partial<SheetGridProps> = {}) {
  const user = userEvent.setup();
  const seen: SheetOp[][] = [];
  const utils = render(<Local sheet={sheet} view={view} seen={seen} {...props} />);
  const grid = screen.getByRole('grid', { name: 'Team tracker' });
  const cell = (row: number, col: number) => {
    const found = grid.querySelector<HTMLElement>(`[role="gridcell"][data-row="${row}"][data-col="${col}"]`);
    if (!found) throw new Error(`No cell in the page at ${row}, ${col}`);
    return found;
  };
  return {
    user,
    seen,
    grid,
    cell,
    ...utils,
    header: (col: number) => grid.querySelector<HTMLElement>(`[role="columnheader"][data-col="${col}"][data-sheet-column]`)!,
    active: () => {
      const at = document.getElementById(grid.getAttribute('aria-activedescendant') ?? '');
      return at && [Number(at.dataset.row), Number(at.dataset.col)];
    },
    selected: () => grid.querySelectorAll('[role="gridcell"][aria-selected="true"]').length,
    rowsInPage: () => grid.querySelectorAll('[data-sheet-row]').length,
    names: () => [...grid.querySelectorAll<HTMLElement>(`[role="gridcell"][data-col="${NAME}"]`)].map((found) => found.textContent),
  };
}

const menuOf = (header: HTMLElement) => within(header).getByRole('button', { name: /column menu|options|actions/i });

/** A clipboard event as a browser sends it, with somewhere to put the text. */
const clipboard = (text = '') => {
  const held = new Map([['text/plain', text]]);
  return { setData: (type: string, value: string) => held.set(type, value), getData: (type: string) => held.get(type) ?? '', held };
};

describe('SheetGrid keyboard', () => {
  it('moves with the arrows, Home, End and the page keys, and stops at the edges', async () => {
    const { user, cell, active } = open();
    await user.click(cell(0, NAME));
    await user.keyboard('{ArrowDown}{ArrowRight}');
    expect(active()).toEqual([1, ROLE]);
    await user.keyboard('{End}{ArrowRight}');
    expect(active()).toEqual([1, NOTES]);
    await user.keyboard('{Home}{PageDown}');
    expect(active()).toEqual([11, NAME]);
    await user.keyboard('{PageUp}{ArrowUp}');
    // One up from the first row is the header, and there is nothing above that.
    expect(active()).toEqual([-1, NAME]);
    await user.keyboard('{ArrowUp}');
    expect(active()).toEqual([-1, NAME]);
  });

  it('typing replaces the value and Enter goes down; the grid has focus again', async () => {
    const { user, cell, active, grid, seen } = open();
    await user.click(cell(0, DAYS));
    await user.keyboard('4{Enter}');
    expect(cell(0, DAYS)).toHaveTextContent('4');
    expect(seen).toEqual([[{ op: 'set', cells: [{ rowId: 'row-1', colId: 'days', value: 4 }] }]]);
    expect(active()).toEqual([1, DAYS]);
    expect(grid).toHaveFocus();
  });

  it('Enter after a run of Tabs goes back to the column the run began in', async () => {
    const { user, cell, active } = open();
    await user.click(cell(0, DAYS));
    await user.keyboard('4{Tab}900{Enter}');
    expect(cell(0, RATE)).toHaveTextContent('900');
    expect(active()).toEqual([1, DAYS]);
  });

  it('F2 edits what is there and Escape gives it up', async () => {
    const { user, cell, grid, seen } = open();
    await user.click(cell(0, NOTES));
    await user.keyboard('{F2}');
    const field = screen.getByTestId('sheet-cell-editor');
    expect(field).toHaveValue('Runs the Tuesday review');
    expect(field).toHaveFocus();
    await user.keyboard(' and more{Escape}');
    expect(cell(0, NOTES)).toHaveTextContent('Runs the Tuesday review');
    expect(seen).toEqual([]);
    expect(grid).toHaveFocus();
  });

  it('leaves with Escape and then Tab, and otherwise Tab goes cell to cell', async () => {
    const { user, cell, active, grid } = open();
    await user.click(cell(0, NAME));
    await user.keyboard('{Tab}');
    expect(active()).toEqual([0, ROLE]);
    await user.keyboard('{Escape}{Tab}');
    expect(grid).not.toHaveFocus();
  });

  it('undoes and redoes, and Space ticks a check', async () => {
    const { user, cell } = open();
    await user.click(cell(0, CLEARED));
    await user.keyboard(' ');
    expect(cell(0, CLEARED)).toHaveTextContent('No');
    await user.keyboard('{Meta>}z{/Meta}');
    expect(cell(0, CLEARED)).toHaveTextContent('Yes');
    await user.keyboard('{Control>}{Shift>}z{/Shift}{/Control}');
    expect(cell(0, CLEARED)).toHaveTextContent('No');
  });

  it('keeps a value the column cannot read, and says what is wrong with it', async () => {
    const { user, cell } = open();
    await user.click(cell(0, DAYS));
    await user.keyboard('lots{Enter}{ArrowUp}');
    expect(cell(0, DAYS)).toHaveAttribute('aria-invalid', 'true');
    expect(cell(0, DAYS)).toHaveTextContent(/“lots” is not a number/);
    expect(screen.getByTestId('sheet-notice')).toHaveTextContent('“lots” is not a number');
  });
});

describe('SheetGrid selection', () => {
  it('extends with Shift, from the active cell, and shows what the numbers come to', async () => {
    const { user, cell, active, selected } = open();
    await user.click(cell(0, DAYS));
    await user.keyboard('{Shift>}{ArrowDown}{ArrowDown}{ArrowRight}{/Shift}');
    expect(selected()).toBe(6);
    expect(active()).toEqual([0, DAYS]);
    expect(screen.getByTestId('sheet-totals')).toHaveTextContent('Sum 2,394');
  });

  it('extends to a Shift click, takes a row by its number and everything with Cmd A', async () => {
    const { user, cell, selected, grid } = open();
    await user.click(cell(1, NAME));
    await user.keyboard('{Shift>}');
    await user.click(cell(3, ROLE));
    await user.keyboard('{/Shift}');
    expect(selected()).toBe(6);
    await user.click(within(grid).getAllByRole('rowheader')[4]);
    expect(selected()).toBe(TEAM_COLUMNS.length);
    await user.keyboard('{Meta>}a{/Meta}');
    expect(selected()).toBe(TEAM_COLUMNS.length * 12);
  });

  it('clears the filled cells of a range and leaves a read-only column alone', async () => {
    const { user, cell, seen } = open();
    await user.click(cell(0, RATE));
    await user.keyboard('{Shift>}{ArrowRight}{/Shift}{Delete}');
    expect(seen).toEqual([[{ op: 'set', cells: [{ rowId: 'row-1', colId: 'rate', value: null }] }]]);
    expect(cell(0, COST)).toHaveTextContent('#VALUE');
  });

  it('opens the row menu without letting go of the selected rows', async () => {
    const { user, cell, seen } = open();
    await user.click(cell(1, NAME));
    await user.keyboard('{Shift>}{ArrowDown}{/Shift}');
    await user.click(screen.getByRole('button', { name: 'Row 2 actions' }));
    await user.click(screen.getByRole('menuitem', { name: 'Delete 2 rows' }));
    expect(seen.flat()).toEqual([{ op: 'delete-rows', rowIds: ['row-2', 'row-3'] }]);
  });
});

describe('SheetGrid copy and paste', () => {
  it('copies a range as tab-separated text, a formula by its result', async () => {
    const { user, cell, grid } = open();
    await user.click(cell(0, RATE));
    await user.keyboard('{Shift>}{ArrowRight}{ArrowDown}{/Shift}');
    const data = clipboard();
    fireEvent.copy(grid, { clipboardData: data });
    expect(data.held.get('text/plain')).toBe('940\t4700\n720\t3600');
  });

  it('pastes a block from another program over a range, each cell read by its column', async () => {
    const { user, cell, grid, seen, selected } = open();
    await user.click(cell(1, DAYS));
    fireEvent.paste(grid, { clipboardData: clipboard('2\t1,150\r\n3\t$900\r\n') });
    expect([cell(1, DAYS), cell(1, RATE), cell(2, DAYS), cell(2, RATE)].map((found) => found.textContent)).toEqual(['2', '1,150', '3', '900']);
    // One op, so that one undo takes the whole paste back.
    expect(seen).toHaveLength(1);
    expect(selected()).toBe(4);
    await user.keyboard('{Meta>}z{/Meta}');
    expect(cell(1, DAYS)).toHaveTextContent('5');
  });

  it('adds the rows a paste runs past the end for', async () => {
    const { user, cell, grid, names } = open();
    await user.click(cell(11, NAME));
    fireEvent.paste(grid, { clipboardData: clipboard('First\nSecond\nThird') });
    expect(names().slice(-3)).toEqual(['First', 'Second', 'Third']);
    expect(screen.getByTestId('sheet-row-count')).toHaveTextContent('14 rows');
  });

  it('brings a formula back as a formula when the copy was made here', async () => {
    const sheet = sheetState(TEAM_COLUMNS.map((column) => ({ ...column, readOnly: false })), [['A', 'Lead', 1, 10, '=[Day rate] * 5'], ['B', 'Lead', 1, 20, null]]);
    const { user, cell, grid } = open({ sheet });
    await user.click(cell(0, COST));
    const data = clipboard();
    fireEvent.copy(grid, { clipboardData: data });
    await user.keyboard('{ArrowDown}');
    fireEvent.paste(grid, { clipboardData: data });
    expect(cell(1, COST)).toHaveTextContent('100');
  });
});

describe('SheetGrid view', () => {
  it('filters from the column menu by the column’s type, as a chip that takes it off again', async () => {
    const { user, header, names } = open();
    await user.click(menuOf(header(DAYS)));
    await user.click(screen.getByRole('menuitem', { name: 'Filter' }));
    const form = await screen.findByRole('dialog', { name: 'Filter Days a week' });
    await user.type(within(form).getByRole('textbox', { name: 'Value' }), '4{Enter}');
    expect(names()).not.toContain('Chidi Okafor');
    expect(screen.getByTestId('sheet-row-count')).toHaveTextContent(/^\d+ of 12 rows$/);
    // Hiding rows is this person's own business; only an order can be given to everyone.
    expect(screen.queryByTestId('sheet-apply')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Remove: Days a week is more than 4' }));
    expect(names()).toHaveLength(12);
  });

  it('sorts for this person only, says so on the header, and offers the order to everyone', async () => {
    const { user, header, names, seen } = open();
    expect(screen.queryByTestId('sheet-apply')).toBeNull();
    await user.click(menuOf(header(RATE)));
    await user.click(screen.getByRole('menuitem', { name: 'Sort largest first' }));
    expect(header(RATE)).toHaveAttribute('aria-sort', 'descending');
    expect(names()[0]).toBe('Kavya Raman');
    expect(seen).toEqual([]);
    expect(screen.getByTestId('sheet-apply')).toBeInTheDocument();
  });

  it('says when nothing matches and shows all rows again', async () => {
    const { user, names } = open({ view: { ...EMPTY_SHEET_VIEW, query: 'nobody at all' } });
    expect(screen.getByText('No rows match')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show all rows' }));
    expect(names()).toHaveLength(12);
  });

  it('keeps the selection on its cells when a filter moves them', async () => {
    const { user, cell, active, grid } = open();
    await user.click(cell(3, NAME));
    await user.type(screen.getByTestId('sheet-find'), 'dana');
    expect(active()).toEqual([0, NAME]);
    expect(grid.querySelector('[aria-selected="true"]')).toHaveTextContent('Dana Whitlock');
  });
});

describe('SheetGrid rows and columns', () => {
  it('renames a column in place and shows and edits a formula on the line', async () => {
    const { user, cell, header, seen } = open();
    await user.click(cell(0, NOTES));
    await user.keyboard('{Control>}{Home}{/Control}{End}{ArrowUp}{F2}');
    await user.clear(await screen.findByTestId('sheet-column-title'));
    await user.keyboard('Remarks{Enter}');
    expect(header(NOTES)).toHaveTextContent('Remarks');
    expect(seen.flat()).toEqual([{ op: 'update-column', colId: 'notes', patch: { title: 'Remarks' } }]);

    await user.click(cell(0, COST));
    expect(screen.getByTestId('sheet-line')).toHaveValue('=[Day rate] * 5');
    expect(screen.getByTestId('sheet-line')).toHaveAttribute('readonly');
    await user.click(cell(0, DAYS));
    await user.click(screen.getByTestId('sheet-line'));
    await user.clear(screen.getByTestId('sheet-line'));
    await user.keyboard('2{Enter}');
    expect(cell(0, DAYS)).toHaveTextContent('2');
  });

  it('selects an added row and names an added column', async () => {
    const { user, active, header } = open();
    await user.click(screen.getByRole('button', { name: 'Add row' }));
    expect(active()?.[0]).toBe(12);
    await user.click(screen.getByRole('button', { name: 'Add column' }));
    await user.clear(await screen.findByTestId('sheet-column-title'));
    await user.keyboard('Budget{Enter}');
    expect(header(TEAM_COLUMNS.length)).toHaveTextContent('Budget');
  });

  it('sets a column’s width from the keyboard', async () => {
    const { user, cell, grid } = open();
    const before = grid.style.getPropertyValue('--sheet-columns');
    await user.click(cell(0, DAYS));
    await user.keyboard('{Alt>}{ArrowRight}{/Alt}');
    expect(before).toContain('110px');
    expect(grid.style.getPropertyValue('--sheet-columns')).toContain('126px');
  });
});

describe('SheetGrid with other people', () => {
  it('shows their cell with their name, tells them of this one, and marks what they changed', async () => {
    const onActiveCellChange = vi.fn();
    const { user, cell } = open({
      peers: [{ id: 'ben', name: 'Ben Hartley', color: '#2563eb', rowId: 'row-2', colId: 'days', editing: true }],
      changedCells: [{ rowId: 'row-3', colId: 'notes' }],
      onActiveCellChange,
    });
    expect(cell(1, DAYS)).toHaveTextContent('Ben Hartley');
    expect(cell(2, NOTES).querySelector('[data-sheet-changed]')).not.toBeNull();
    await user.click(cell(4, RATE));
    expect(onActiveCellChange).toHaveBeenLastCalledWith({ rowId: 'row-5', colId: 'rate', editing: false });
    await user.keyboard('{Enter}');
    expect(onActiveCellChange).toHaveBeenLastCalledWith({ rowId: 'row-5', colId: 'rate', editing: true });
  });
});

describe('SheetGrid read only', () => {
  it('can be read, copied, sorted and found in, and not changed', async () => {
    const { user, cell, grid, seen, header } = open({ readOnly: true });
    expect(grid).toHaveAttribute('aria-readonly', 'true');
    await user.click(cell(0, DAYS));
    await user.keyboard('9{Enter}{Delete}');
    fireEvent.paste(grid, { clipboardData: clipboard('9') });
    fireEvent.cut(grid, { clipboardData: clipboard() });
    await user.dblClick(cell(0, DAYS));
    expect(seen).toEqual([]);
    expect(screen.queryByTestId('sheet-cell-editor')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Add row' })).toBeNull();
    await user.click(menuOf(header(DAYS)));
    expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Sort smallest first', 'Sort largest first', 'Filter']);
  });
});

describe('SheetGrid with 5,000 rows', () => {
  it('puts only the rows in sight in the page and counts the rest for a screen reader', () => {
    const { grid, rowsInPage, cell } = open({ sheet: longSheet() });
    expect(grid).toHaveAttribute('aria-rowcount', '5001');
    expect(grid).toHaveAttribute('aria-colcount', String(TEAM_COLUMNS.length + 1));
    expect(rowsInPage()).toBeLessThan(45);
    grid.scrollTop = 32 * 2500;
    fireEvent.scroll(grid);
    expect(cell(2505, NAME)).toBeInTheDocument();
    expect(grid.querySelector('[data-row="5"][data-col="0"][role="gridcell"]')).toBeNull();
    expect(rowsInPage()).toBeLessThan(45);
  });

  it('keeps the active cell in the page wherever the rest is scrolled', async () => {
    const { user, grid, cell, active } = open({ sheet: longSheet() });
    await user.click(cell(3, ROLE));
    grid.scrollTop = 32 * 4000;
    fireEvent.scroll(grid);
    expect(active()).toEqual([3, ROLE]);
    await user.keyboard('{Control>}{End}{/Control}');
    expect(active()).toEqual([4999, NOTES]);
    expect(grid.scrollTop).toBeGreaterThan(32 * 4900);
  });
});
