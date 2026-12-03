import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { VoiceConfirmCard } from '../VoiceTurnStrip';

// U-4 (2.555.0): a host that needs something first (a reason) disables
// Confirm instead of hiding it, and says why in the hint.
describe('VoiceConfirmCard confirmDisabled', () => {
  it('draws Confirm disabled, described by the hint, and never calls onConfirm', () => {
    const onConfirm = vi.fn();
    render(<VoiceConfirmCard pending={{ title: 'Close this initiative', confirmLabel: 'Apply', confirmDisabled: true, clickOnly: true, onConfirm, onCancel: vi.fn() }}
      hint="Apply turns on once every reason below is filled in." />);
    const apply = screen.getByTestId('voice-confirm-card-confirm');
    expect(apply).toBeDisabled();
    expect(apply).toHaveTextContent('Apply');
    expect(screen.getByTestId('voice-confirm-card')).toHaveAttribute('data-confirm-disabled');
    const hintId = apply.getAttribute('aria-describedby')!;
    expect(document.getElementById(hintId)).toHaveTextContent('Apply turns on once every reason below is filled in.');
    fireEvent.click(apply);
    expect(onConfirm).not.toHaveBeenCalled();
  });
  it('a card option wins over pending, and it re-enables', () => {
    const onConfirm = vi.fn();
    const { rerender } = render(<VoiceConfirmCard pending={{ title: 'Apply 1 change', onConfirm, onCancel: vi.fn() }} confirmDisabled />);
    expect(screen.getByTestId('voice-confirm-card-confirm')).toBeDisabled();
    rerender(<VoiceConfirmCard pending={{ title: 'Apply 1 change', onConfirm, onCancel: vi.fn() }} confirmDisabled={false} />);
    fireEvent.click(screen.getByTestId('voice-confirm-card-confirm'));
    expect(onConfirm).toHaveBeenCalled();
  });
});
