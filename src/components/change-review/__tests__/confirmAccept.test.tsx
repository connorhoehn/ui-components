import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ChangeReviewCard from '../ChangeReviewCard';

function card(props: Partial<React.ComponentProps<typeof ChangeReviewCard>> = {}) {
  return render(
    <ChangeReviewCard category="Runbook" author={{ name: 'Dana Whitfield' }} pairs={[{ before: 'a', after: 'b' }]} {...props} />,
  );
}

describe('ChangeReviewCard confirmAccept', () => {
  it('Accept reveals the body in the card; confirm calls onAccept and closes the step', async () => {
    const onAccept = vi.fn(() => ({ ok: true as const }));
    const onOpenChange = vi.fn();
    card({ onAccept, acceptLabel: 'Accept…', confirmAccept: { body: <span>Given to every run in Payments.</span>, confirmLabel: 'Accept proposal', onOpenChange } });
    const accept = screen.getByTestId('change-review-card-accept');
    expect(accept.textContent).toBe('Accept…');
    expect(screen.queryByTestId('change-review-card-confirm')).toBeNull();
    fireEvent.click(accept);
    expect(onAccept).not.toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId('change-review-card-confirm').textContent).toContain('Given to every run in Payments.');
    expect(accept).toBeDisabled();
    fireEvent.click(screen.getByTestId('change-review-card-accept-confirm'));
    await waitFor(() => expect(onAccept).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.queryByTestId('change-review-card-confirm')).toBeNull());
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('canConfirm={false} keeps the confirm button off; Cancel closes without accepting', () => {
    const onAccept = vi.fn(() => ({ ok: true as const }));
    card({ onAccept, confirmAccept: { body: 'Tick each script.', canConfirm: false } });
    fireEvent.click(screen.getByTestId('change-review-card-accept'));
    expect(screen.getByTestId('change-review-card-accept-confirm')).toBeDisabled();
    fireEvent.click(screen.getByTestId('change-review-card-accept-cancel'));
    expect(screen.queryByTestId('change-review-card-confirm')).toBeNull();
    expect(onAccept).not.toHaveBeenCalled();
  });

  it('a refused apply keeps the step open with the outcome', async () => {
    card({ onAccept: () => ({ ok: false, message: 'Refused: stale' }), confirmAccept: { body: 'Scope.' } });
    fireEvent.click(screen.getByTestId('change-review-card-accept'));
    fireEvent.click(screen.getByTestId('change-review-card-accept-confirm'));
    await screen.findByText(/Refused: stale/);
    expect(screen.getByTestId('change-review-card-confirm')).toBeTruthy();
  });

  it('without confirmAccept, Accept still applies at once with the default label', async () => {
    const onAccept = vi.fn(() => ({ ok: true as const }));
    card({ onAccept });
    const accept = screen.getByTestId('change-review-card-accept');
    expect(accept.textContent).toBe('Apply change');
    fireEvent.click(accept);
    await waitFor(() => expect(onAccept).toHaveBeenCalledTimes(1));
  });
});
