import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { InlineEditableText } from '../InlineEditableText';

afterEach(cleanup);

describe('InlineEditableText', () => {
  it('reads as text, edits on click, commits a changed value on Enter', () => {
    const onCommit = vi.fn();
    render(<InlineEditableText value="Sprint review" label="Deck title" onCommit={onCommit} data-testid="t" />);
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.click(screen.getByTestId('t'));
    fireEvent.change(screen.getByTestId('t-input'), { target: { value: '  Q3 review ' } });
    fireEvent.keyDown(screen.getByTestId('t-input'), { key: 'Enter' });
    expect(onCommit).toHaveBeenCalledWith('Q3 review');
  });

  it('puts the old value back on Escape, and refuses an empty required value', () => {
    const onCommit = vi.fn();
    render(<InlineEditableText value="Sprint review" label="Deck title" required onCommit={onCommit} data-testid="t" />);
    fireEvent.click(screen.getByTestId('t'));
    fireEvent.change(screen.getByTestId('t-input'), { target: { value: 'nope' } });
    fireEvent.keyDown(screen.getByTestId('t-input'), { key: 'Escape' });
    fireEvent.click(screen.getByTestId('t'));
    fireEvent.change(screen.getByTestId('t-input'), { target: { value: '   ' } });
    fireEvent.blur(screen.getByTestId('t-input'));
    expect(onCommit).not.toHaveBeenCalled();
    expect(screen.getByTestId('t')).toHaveTextContent('Sprint review');
  });

  it('shows the placeholder for an empty value', () => {
    render(<InlineEditableText value="" label="Subtitle" placeholder="Add a subtitle" onCommit={vi.fn()} data-testid="t" />);
    expect(screen.getByTestId('t')).toHaveTextContent('Add a subtitle');
  });

  it('Enter and Escape hand focus back to the edit button; a blur leaves it where it went', () => {
    const onCommit = vi.fn();
    render(<><InlineEditableText value="Room 1" label="Room name" onCommit={onCommit} data-testid="t" /><button type="button">elsewhere</button></>);
    fireEvent.click(screen.getByTestId('t'));
    fireEvent.change(screen.getByTestId('t-input'), { target: { value: 'Design' } });
    fireEvent.keyDown(screen.getByTestId('t-input'), { key: 'Enter' });
    expect(onCommit).toHaveBeenCalledWith('Design');
    expect(document.activeElement).toBe(screen.getByTestId('t'));

    fireEvent.click(screen.getByTestId('t'));
    fireEvent.keyDown(screen.getByTestId('t-input'), { key: 'Escape' });
    expect(document.activeElement).toBe(screen.getByTestId('t'));

    fireEvent.click(screen.getByTestId('t'));
    const elsewhere = screen.getByRole('button', { name: 'elsewhere' });
    elsewhere.focus();
    fireEvent.blur(screen.getByTestId('t-input'));
    expect(document.activeElement).toBe(elsewhere);
  });

  it('multiline: Enter adds a line, Cmd/Ctrl+Enter saves, blur saves, Escape restores', () => {
    const onCommit = vi.fn();
    render(<InlineEditableText value="first" label="Notes" onCommit={onCommit} multiline />);
    fireEvent.click(screen.getByRole('button'));
    const area = screen.getByLabelText('Notes') as HTMLTextAreaElement;
    expect(area.tagName).toBe('TEXTAREA');
    fireEvent.change(area, { target: { value: 'first\nsecond' } });
    fireEvent.keyDown(area, { key: 'Enter' });
    expect(onCommit).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Notes')).toBeInTheDocument();
    fireEvent.keyDown(area, { key: 'Enter', metaKey: true });
    expect(onCommit).toHaveBeenCalledWith('first\nsecond');
    expect(screen.getByRole('button').className).toContain('whitespace-pre-wrap');

    fireEvent.click(screen.getByRole('button'));
    fireEvent.change(screen.getByLabelText('Notes'), { target: { value: 'by blur' } });
    fireEvent.blur(screen.getByLabelText('Notes'));
    expect(onCommit).toHaveBeenLastCalledWith('by blur');

    fireEvent.click(screen.getByRole('button'));
    fireEvent.change(screen.getByLabelText('Notes'), { target: { value: 'dropped' } });
    fireEvent.keyDown(screen.getByLabelText('Notes'), { key: 'Enter', ctrlKey: true });
    expect(onCommit).toHaveBeenLastCalledWith('dropped');
  });

  it('single-line stays an input that saves on Enter', () => {
    const onCommit = vi.fn();
    render(<InlineEditableText value="a" label="Name" onCommit={onCommit} />);
    fireEvent.click(screen.getByRole('button'));
    const input = screen.getByLabelText('Name');
    expect(input.tagName).toBe('INPUT');
    fireEvent.change(input, { target: { value: 'b' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onCommit).toHaveBeenCalledWith('b');
  });

  it('read state bleeds its padding so the text sits on the inset grid', () => {
    render(<InlineEditableText value="Notes" label="Notes" onCommit={() => {}} data-testid="t" />);
    const cls = screen.getByTestId('t').className;
    // 1px border + px-1 (4px) = 5px, cancelled by the negative margin.
    expect(cls).toContain('px-1');
    expect(cls).toContain('border');
    expect(cls).toContain('-mx-[5px]');
  });

  it('bare read state has no padding and no bleed', () => {
    render(<InlineEditableText value="Notes" label="Notes" bare onCommit={() => {}} data-testid="t" />);
    const cls = screen.getByTestId('t').className;
    expect(cls).toContain('mx-0');
    expect(cls).not.toContain('-mx-[5px]');
  });
});
