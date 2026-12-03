import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ListRailLayout } from '../ListRailLayout';
import { ExplorerLayout } from '../ExplorerLayout';

afterEach(cleanup);

// S-8 (2.555.0): with `narrow` omitted the frame owns its phone form. Under
// 40rem it shows the list at the full width while the rail has no current
// row, and the record at the full width under a back control once it has one.
describe('ListRailLayout automatic narrow form (2.555.0)', () => {
  const rows = (current?: string) => (
    <ul>
      <li aria-current={current === 'a' ? 'true' : undefined}><a href="#a">Alpha</a></li>
      <li aria-current={current === 'b' ? 'true' : undefined}><a href="#b">Beta</a></li>
    </ul>
  );
  const list = (current?: string) => ({ title: 'Initiatives', label: 'initiatives', body: rows(current) });

  it('nothing current: the frame is a size container showing the list', () => {
    render(<ListRailLayout list={list()} header={<h1>Work</h1>}><p>overview</p></ListRailLayout>);
    expect(screen.getByTestId('explorer-layout-container').className).toContain('@container');
    const frame = screen.getByTestId('explorer-layout');
    expect(frame.getAttribute('data-narrow')).toBe('list');
    expect(frame.getAttribute('data-narrow-auto')).toBe('');
    expect(screen.getByTestId('explorer-layout-rail').className).toContain('@max-[40rem]:w-full');
    expect(screen.getByTestId('explorer-layout-pane').className).toContain('@max-[40rem]:hidden');
    expect(screen.queryByTestId('explorer-layout-narrow-back')).toBeNull();
  });

  it('a current row: the record fills the width under a back control named for the list', () => {
    render(<ListRailLayout list={list('a')} header={<h1>Alpha</h1>}><p>record</p></ListRailLayout>);
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('record');
    expect(screen.getByTestId('explorer-layout-rail').className).toContain('@max-[40rem]:hidden');
    expect(screen.getByRole('button', { name: 'All initiatives' })).toBeTruthy();
  });

  it('back shows the list; choosing a row (or the same row) shows the record again', () => {
    const { rerender } = render(<ListRailLayout list={list('a')}><p>record</p></ListRailLayout>);
    fireEvent.click(screen.getByRole('button', { name: 'All initiatives' }));
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('list');
    fireEvent.click(screen.getByText('Alpha'));
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('record');
    fireEvent.click(screen.getByRole('button', { name: 'All initiatives' }));
    rerender(<ListRailLayout list={list('b')}><p>record</p></ListRailLayout>);
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('record');
  });

  it('a current row that appears after the first render is noticed', async () => {
    const { rerender } = render(<ListRailLayout list={list()}><p>overview</p></ListRailLayout>);
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('list');
    await act(async () => { rerender(<ListRailLayout list={list('b')}><p>record</p></ListRailLayout>); });
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('record');
  });

  it('a tab selected in the pane does not count as a current row', () => {
    render(<ListRailLayout list={list()}><div role="tablist"><button role="tab" aria-selected="true">One</button></div></ListRailLayout>);
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('list');
  });

  it('a folded rail opens at phone width, where the list is the page; it stays folded when wide', () => {
    const width = { value: 390 };
    const rect = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function () { return { ...rect.call(this), width: width.value } as DOMRect; };
    try {
      render(<ListRailLayout list={list()} fold={{ folded: true, onToggle: () => undefined }}><p>overview</p></ListRailLayout>);
      expect(screen.getByTestId('explorer-layout-rail').getAttribute('data-collapsed')).toBe('false');
      expect(screen.getByText('Alpha')).toBeTruthy();
      cleanup();
      width.value = 1280;
      render(<ListRailLayout list={list()} fold={{ folded: true, onToggle: () => undefined }}><p>overview</p></ListRailLayout>);
      expect(screen.getByTestId('explorer-layout-rail').getAttribute('data-collapsed')).toBe('true');
    } finally { HTMLElement.prototype.getBoundingClientRect = rect; }
  });

  it('narrow={false} keeps the rail beside the record at every width', () => {
    render(<ListRailLayout list={list('a')} narrow={false}><p>record</p></ListRailLayout>);
    expect(screen.queryByTestId('explorer-layout-container')).toBeNull();
    expect(screen.getByTestId('explorer-layout').hasAttribute('data-narrow')).toBe(false);
  });

  it('ExplorerLayout gets the same default; a resizable rail does not', () => {
    render(<ExplorerLayout rail={rows('a')} railLabel="runs"><p>record</p></ExplorerLayout>);
    expect(screen.getByTestId('explorer-layout').getAttribute('data-narrow')).toBe('record');
    expect(screen.getByRole('button', { name: 'All runs' })).toBeTruthy();
    cleanup();
    render(<ExplorerLayout rail={rows('a')} railResize={{}}><p>record</p></ExplorerLayout>);
    expect(screen.getByTestId('explorer-layout').hasAttribute('data-narrow')).toBe(false);
  });
});
