import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ListRailLayout } from '../ListRailLayout';

afterEach(cleanup);

const list = { title: 'Teams', label: 'teams', body: <ul><li><a href="/t/1" aria-current="page">Team one</a></li></ul> };

describe('ListRailLayout fill', () => {
  it('by default the pane scrolls the record', () => {
    render(<ListRailLayout list={list}><p>record</p></ListRailLayout>);
    const pane = screen.getByTestId('explorer-layout-pane');
    expect(pane.className).toContain('overflow-y-auto');
    expect(pane.hasAttribute('data-pane-fill')).toBe(false);
  });

  it('fill: the pane clips instead of scrolling and stretches its child to the full height, under the pane header', () => {
    render(
      <ListRailLayout list={list} fill header={<nav aria-label="Trail">crumbs</nav>} footer={<textarea aria-label="Composer" />}>
        <section data-testid="record">record</section>
      </ListRailLayout>,
    );
    const pane = screen.getByTestId('explorer-layout-pane');
    expect(pane.className).not.toContain('overflow-y-auto');
    expect(pane.className).toContain('overflow-hidden');
    expect(pane.className).toContain('*:flex-1');
    expect(pane.className).toContain('*:min-h-0');
    expect(pane.className).toContain('flex-col');
    expect(pane.hasAttribute('data-pane-fill')).toBe(true);
    // The pane header still sits above the record, the footer below.
    const column = screen.getByTestId('explorer-layout-pane-column');
    const parts = Array.from(column.children).map(c => c.getAttribute('data-testid')).filter(id => id !== 'explorer-layout-narrow-back-row');
    expect(parts).toEqual(['explorer-layout-pane-header', 'explorer-layout-pane', 'explorer-layout-pane-footer']);
    expect(screen.getByTestId('record').parentElement).toBe(pane);
  });

  it('keeps the narrow form: a current row shows the record under a back control, which opens the list', () => {
    render(<ListRailLayout list={list} fill><section>record</section></ListRailLayout>);
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('record');
    fireEvent.click(screen.getByTestId('explorer-layout-narrow-back'));
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('list');
    expect(screen.getByTestId('explorer-layout-pane').className).toContain('@max-[40rem]:hidden');
  });
});
