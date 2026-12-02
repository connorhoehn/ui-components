import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { openMessageActions } from '../../../components/social/__tests__/chatTestActions';
import { WrappedChatPanel } from '../WrappedChatPanel';
import { removedByLabel } from '../../../components/social/ChatPanel';
import { moderationFromMetadata } from '../../../components/social/MessageRemoveConfirm';
import type { RMUseChatReturn, RMChatMessage } from '../types';

const msg = (id: string, userId: string, text: string, extra: Partial<RMChatMessage> = {}): RMChatMessage => ({
  id, clientId: 'c-' + id, userId, channel: 'x', message: text, timestamp: '2026-01-01T00:00:00Z', ...extra,
});
const chatOf = (messages: RMChatMessage[]): RMUseChatReturn => ({ messages, sendMessage: vi.fn(), loadHistory: vi.fn() });

describe('ChatPanel moderation (through WrappedChatPanel)', () => {
  it('offers Remove message only where canRemoveMessage says so', () => {
    render(
      <WrappedChatPanel
        chat={chatOf([msg('m1', 'other', 'theirs'), msg('m2', 'me', 'mine')])}
        currentUserId="me"
        canRemoveMessage={(m) => m.userId !== 'me'}
        onRemoveMessage={vi.fn()}
      />,
    );
    openMessageActions(document.querySelector('[data-message-id="m1"]')!);
    expect(screen.getByRole('button', { name: 'Remove message' })).toBeInTheDocument();
  });

  it('shows nothing without onRemoveMessage', () => {
    render(<WrappedChatPanel chat={chatOf([msg('m1', 'other', 'theirs')])} currentUserId="me" canRemoveMessage={() => true} />);
    // Nothing else is offered on this row, so there is no menu at all.
    expect(screen.queryByRole('button', { name: 'Message actions' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Remove message' })).toBeNull();
  });

  it('asks for a reason in the row, then hands message and reason over (no dialog)', async () => {
    const onRemove = vi.fn().mockResolvedValue(undefined);
    render(
      <WrappedChatPanel chat={chatOf([msg('m1', 'other', 'spam here')])} currentUserId="me" canRemoveMessage={() => true} onRemoveMessage={onRemove} />,
    );
    openMessageActions(document.querySelector('[data-message-id="m1"]')!);
    fireEvent.click(screen.getByRole('button', { name: 'Remove message' }));
    expect(screen.queryByRole('dialog', { name: /remove|delete/i })).toBeNull();
    const confirm = screen.getByTestId('message-remove');
    expect(document.querySelector('[data-message-id="m1"]')!.contains(confirm)).toBe(true);
    fireEvent.change(screen.getByTestId('message-remove-reason'), { target: { value: '  Off topic ' } });
    await act(async () => { fireEvent.click(screen.getByTestId('message-remove-confirm')); });
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove.mock.calls[0][0].id).toBe('m1');
    expect(onRemove.mock.calls[0][1]).toBe('Off topic');
    expect(screen.queryByTestId('message-remove')).toBeNull();
  });

  it('Escape cancels; a required reason holds Remove back; a refusal shows', async () => {
    const onRemove = vi.fn().mockRejectedValue(new Error('Not allowed'));
    render(
      <WrappedChatPanel chat={chatOf([msg('m1', 'other', 'x')])} currentUserId="me" canRemoveMessage={() => true} onRemoveMessage={onRemove} removeReasonRequired />,
    );
    const row = document.querySelector<HTMLElement>('[data-message-id="m1"]')!;
    openMessageActions(row);
    fireEvent.click(screen.getByRole('button', { name: 'Remove message' }));
    fireEvent.keyDown(screen.getByTestId('message-remove-reason'), { key: 'Escape' });
    expect(screen.queryByTestId('message-remove')).toBeNull();
    openMessageActions(row);
    fireEvent.click(screen.getByRole('button', { name: 'Remove message' }));
    expect(screen.getByTestId('message-remove-confirm')).toBeDisabled();
    fireEvent.change(screen.getByTestId('message-remove-reason'), { target: { value: 'abuse' } });
    await act(async () => { fireEvent.click(screen.getByTestId('message-remove-confirm')); });
    expect(screen.getByTestId('message-remove-error')).toHaveTextContent('Not allowed');
  });

  it('a removed message says who removed it, with names resolved, a label override and a host-gated reason', () => {
    const removed = msg('m1', 'other', '', {
      deletedAt: '2026-01-01T00:05:00Z',
      metadata: { deleted: true, moderation: { removedBy: 'mod-1', removedAt: '2026-01-01T00:05:00Z' } },
    });
    const { rerender } = render(<WrappedChatPanel chat={chatOf([removed])} currentUserId="me" moderatorNames={{ 'mod-1': 'Ana Ruiz' }} />);
    expect(screen.getByTestId('message-removed-label').textContent).toMatch(/^Removed by Ana Ruiz, /);
    expect(screen.queryByTestId('message-removed-reason')).toBeNull();
    expect(screen.queryByTestId('message-deleted')).toBeNull();
    rerender(
      <WrappedChatPanel
        chat={chatOf([removed])}
        currentUserId="me"
        moderationLabel={() => 'Removed by a channel owner'}
        moderationReason={() => 'Reason: off topic'}
      />,
    );
    expect(screen.getByTestId('message-removed-label')).toHaveTextContent('Removed by a channel owner');
    expect(screen.getByTestId('message-removed-reason')).toHaveTextContent('Reason: off topic');
  });

  it('reads the moderation record and words the default line', () => {
    expect(moderationFromMetadata(undefined)).toBeNull();
    expect(moderationFromMetadata({ moderation: { removedAt: 'x' } })).toBeNull();
    expect(removedByLabel({ removedBy: 'u9', removedAt: '' })).toBe('Removed by a moderator');
  });
});
