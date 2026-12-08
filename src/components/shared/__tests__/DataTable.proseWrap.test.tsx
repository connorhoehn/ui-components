import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataTable, type DataTableColumn } from '../DataTable';

interface Row { id: string; name: string; summary: string }
const rows: Row[] = [{ id: 'a', name: 'Ada', summary: 'A long sentence about what this run did and why it stopped where it did.' }];

const cellFor = (container: HTMLElement, key: number) => container.querySelectorAll<HTMLElement>('tbody tr td')[key];

describe('DataTable column wrap="prose"', () => {
  it('wraps the cell in full, capped at the default 28rem', () => {
    const columns: DataTableColumn<Row>[] = [{ key: 'name', header: 'Name' }, { key: 'summary', header: 'Summary', wrap: 'prose' }];
    const { container } = render(<DataTable data={rows} columns={columns} keyField={(r) => r.id} />);
    const td = cellFor(container, 1);
    expect(td.getAttribute('data-wrap')).toBe('prose');
    expect(td.className).toContain('whitespace-normal');
    const text = td.querySelector<HTMLElement>('[data-wrap-text]')!;
    expect(text.textContent).toContain('A long sentence');
    expect(text.className).toContain('max-w-[var(--datatable-prose-max,28rem)]');
    expect(text.getAttribute('style')).toBeNull();
    expect(cellFor(container, 0).hasAttribute('data-wrap')).toBe(false);
  });

  it('takes maxWidth as the cap', () => {
    const columns: DataTableColumn<Row>[] = [{ key: 'summary', header: 'Summary', wrap: 'prose', maxWidth: '20rem' }];
    const { container } = render(<DataTable data={rows} columns={columns} keyField={(r) => r.id} />);
    const text = cellFor(container, 0).querySelector<HTMLElement>('[data-wrap-text]')!;
    expect(text.style.getPropertyValue('--datatable-prose-max')).toBe('20rem');
  });

  it('is ignored under truncate, which keeps its one-line cut', () => {
    const columns: DataTableColumn<Row>[] = [{ key: 'summary', header: 'Summary', wrap: 'prose', truncate: true }];
    const { container } = render(<DataTable data={rows} columns={columns} keyField={(r) => r.id} />);
    const td = cellFor(container, 0);
    expect(td.hasAttribute('data-wrap')).toBe(false);
    expect(td.getAttribute('data-truncate')).toBe('');
  });
});
