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
});
