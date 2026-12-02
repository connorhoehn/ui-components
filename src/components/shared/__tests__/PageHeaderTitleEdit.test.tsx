import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { PageHeader } from '../PageHeader';
import { PageFrame } from '../PageFrame';
import { MasterDetailPage } from '../MasterDetailPage';
import { DetailPage } from '../DetailPage';

function editTo(button: HTMLElement, value: string, key: 'Enter' | 'Escape') {
  fireEvent.click(button);
  const input = screen.getByRole('textbox', { name: 'Title' });
  fireEvent.change(input, { target: { value } });
  fireEvent.keyDown(input, { key });
}

describe('editable page-header title', () => {
  it('PageHeader: click the title, Enter saves the trimmed title', () => {
    const onTitleChange = vi.fn();
    render(<PageHeader title="Billing revamp" onTitleChange={onTitleChange} />);
    const heading = screen.getByRole('heading', { level: 1 });
    const button = screen.getByTestId('page-header-title-edit');
    expect(heading.contains(button)).toBe(true);
    editTo(button, '  Billing overhaul ', 'Enter');
    expect(onTitleChange).toHaveBeenCalledWith('Billing overhaul');
  });

  it('PageHeader: Escape cancels, an empty title is refused, titleEditable=false is plain text', () => {
    const onTitleChange = vi.fn();
    const { rerender } = render(<PageHeader title="Billing revamp" onTitleChange={onTitleChange} />);
    editTo(screen.getByTestId('page-header-title-edit'), 'Other', 'Escape');
    editTo(screen.getByTestId('page-header-title-edit'), '   ', 'Enter');
    expect(onTitleChange).not.toHaveBeenCalled();
    rerender(<PageHeader title="Billing revamp" onTitleChange={onTitleChange} titleEditable={false} />);
    expect(screen.queryByTestId('page-header-title-edit')).toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Billing revamp' })).toBeInTheDocument();
  });

  it('PageHeader comfortable density edits too', () => {
    const onTitleChange = vi.fn();
    render(<PageHeader title="Roadmap" density="comfortable" onTitleChange={onTitleChange} />);
    editTo(screen.getByTestId('page-header-title-edit'), 'Roadmap 2027', 'Enter');
    expect(onTitleChange).toHaveBeenCalledWith('Roadmap 2027');
  });

  it('templates pass it through: PageFrame, MasterDetailPage, DetailPage', () => {
    const a = vi.fn();
    const { unmount } = render(<PageFrame title="A" onTitleChange={a}>body</PageFrame>);
    editTo(screen.getByTestId('page-header-title-edit'), 'A2', 'Enter');
    expect(a).toHaveBeenCalledWith('A2');
    unmount();
    const b = vi.fn();
    const r2 = render(<MasterDetailPage title="B" onTitleChange={b} list={{ label: 'items', title: 'Items', body: <ul /> }}><p>record</p></MasterDetailPage>);
    editTo(screen.getByTestId('page-header-title-edit'), 'B2', 'Enter');
    expect(b).toHaveBeenCalledWith('B2');
    r2.unmount();
    const c = vi.fn();
    render(<DetailPage title="C" onTitleChange={c}>body</DetailPage>);
    editTo(screen.getByTestId('detail-page-title-edit'), 'C2', 'Enter');
    expect(c).toHaveBeenCalledWith('C2');
  });

  // 2.554.1: the editable title measured 8px wider than the heading let it be
  // (its own padding and border, pulled back by -mx-1 but capped at
  // max-w-full), so it always showed an ellipsis and its taller box pushed the
  // actions down. Bare, it lays out exactly like the read-only text.
  it.each(['compact', 'comfortable'] as const)('%s: the editable title adds no padding, border or margin to the heading, editing too', (density) => {
    render(<PageHeader title="Design System API Reference and Migration Notes" density={density} onTitleChange={() => {}} actions={<button type="button">Share</button>} />);
    const button = screen.getByTestId('page-header-title-edit');
    expect(button).toHaveAttribute('data-bare');
    for (const cls of ['p-0', 'border-0', 'max-w-full']) expect(button.className.split(/\s+/)).toContain(cls);
    // It truncates where the read-only title truncates (the compact row) and
    // wraps where that one wraps (the comfortable row).
    expect(button.className.split(/\s+/)).toContain(density === 'compact' ? 'truncate' : 'whitespace-normal');
    for (const cls of ['px-1', 'py-0.5', 'border', '-mx-1']) expect(button.className.split(/\s+/)).not.toContain(cls);
    fireEvent.click(button);
    const input = screen.getByRole('textbox', { name: 'Title' });
    const inputClasses = input.className.split(/\s+/);
    for (const cls of ['p-0', 'border-0', 'h-auto', 'max-w-full', '[field-sizing:content]']) expect(inputClasses).toContain(cls);
    for (const cls of ['px-2', 'border', '-mx-1', 'h-7']) expect(inputClasses).not.toContain(cls);
  });

  it('DetailPage: the editable title is bare too', () => {
    render(<DetailPage title="C" onTitleChange={() => {}}>body</DetailPage>);
    expect(screen.getByTestId('detail-page-title-edit')).toHaveAttribute('data-bare');
  });
});
