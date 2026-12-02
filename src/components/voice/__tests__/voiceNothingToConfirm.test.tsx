import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { VoiceConfirmCard } from '../VoiceTurnStrip';

describe('VoiceConfirmCard with nothing to confirm', () => {
  it('shows the refusals and Dismiss, and no Confirm', () => {
    const onCancel = vi.fn();
    const onConfirm = vi.fn();
    render(<VoiceConfirmCard pending={{ title: 'No changes possible', refusals: ['Close: not the owner', 'Rename: locked'], nothingToConfirm: true, clickOnly: true, noteDefault: 'x', onConfirm, onCancel }} />);
    const card = screen.getByTestId('voice-confirm-card');
    expect(card).toHaveAttribute('data-nothing-to-confirm');
    expect(screen.getByRole('group', { name: 'Nothing to confirm: No changes possible' })).toBe(card);
    expect(screen.queryByTestId('voice-confirm-card-confirm')).toBeNull();
    expect(screen.queryByTestId('voice-confirm-card-note')).toBeNull();
    expect(screen.queryByTestId('voice-confirm-card-hint')).toBeNull();
    expect(screen.getByTestId('voice-confirm-card-refusals')).toHaveTextContent('Not possible');
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Close: not the owner', 'Rename: locked']);
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onCancel).toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('a mixed proposal keeps Confirm and lists its refusals', () => {
    render(<VoiceConfirmCard pending={{ title: 'Apply 1 change', refusals: ['Close: not the owner'], onConfirm: vi.fn(), onCancel: vi.fn() }} />);
    expect(screen.getByTestId('voice-confirm-card-confirm')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    expect(screen.getByTestId('voice-confirm-card-refusals')).toBeInTheDocument();
  });
});
