// 2.554.1: three defects the first host use of 2.554.0 turned up in a browser.
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { openMessageActions } from '../../../components/social/__tests__/chatTestActions';
import { WrappedChatPanel } from '../WrappedChatPanel';
import { removedByLabel } from '../../../components/social/ChatPanel';
import type { RMUseChatReturn, RMChatMessage } from '../types';

const msg = (id: string, userId: string, text: string, extra: Partial<RMChatMessage> = {}): RMChatMessage => ({
  id, clientId: 'c-' + id, userId, channel: 'x', message: text, timestamp: '2026-01-01T00:00:00Z', ...extra,
});
const chatOf = (messages: RMChatMessage[]): RMUseChatReturn => ({ messages, sendMessage: vi.fn(), loadHistory: vi.fn() });

describe('ChatPanel remove: the row while the reason is asked', () => {
  it('closes the action toolbar for that row and keeps the confirmation inside the row', () => {
    render(<WrappedChatPanel chat={chatOf([msg('m1', 'other', 'theirs')])} currentUserId="me" canRemoveMessage={() => true} onRemoveMessage={vi.fn()} />);
    const row = document.querySelector<HTMLElement>('[data-message-id="m1"]')!;
    openMessageActions(row);
    fireEvent.click(screen.getByRole('button', { name: 'Remove message' }));
    expect(within(row).queryByRole('button', { name: 'Message actions' })).toBeNull();
    expect(screen.queryByRole('dialog', { name: 'Message actions' })).toBeNull();
    const confirm = screen.getByTestId('message-remove');
    // Row-sized since 2.559.0 (U-4): the full width up to 28rem, never past the row.
    for (const cls of ['w-full', 'min-w-0', 'max-w-md']) expect(confirm.className.split(/\s+/)).toContain(cls);
    expect(screen.getByTestId('message-remove-confirm').parentElement!.className.split(/\s+/)).toContain('flex-wrap');
    // Cancel brings the toolbar back.
    fireEvent.click(screen.getByTestId('message-remove-cancel'));
    expect(within(row).getByRole('button', { name: 'Message actions' })).toBeInTheDocument();
  });
});

describe('ChatPanel remove: nothing of a removed message stays in the DOM', () => {
  const SECRET = 'the launch codes are 1234';
  it.each([
    ['removed by a moderator', { deletedAt: '2026-01-01T00:05:00Z', metadata: { deleted: true, moderation: { removedBy: 'mod-1', removedAt: '2026-01-01T00:05:00Z' } } }],
    ['deleted by its author', { deletedAt: '2026-01-01T00:05:00Z' }],
  ] as const)('%s: the announcer drops its text and says a message was removed', (_case, removal) => {
    const first = msg('m0', 'other', 'hello');
    const { rerender } = render(<WrappedChatPanel chat={chatOf([first])} currentUserId="me" />);
    rerender(<WrappedChatPanel chat={chatOf([first, msg('m1', 'other', SECRET)])} currentUserId="me" />);
    const announcer = screen.getByTestId('chat-panel-announcer');
    expect(announcer.textContent).toContain(SECRET);
    // The host may keep the words on the removed record; the panel must not show them anywhere.
    rerender(<WrappedChatPanel chat={chatOf([first, msg('m1', 'other', SECRET, removal as Partial<RMChatMessage>)])} currentUserId="me" />);
    expect(announcer.textContent).not.toContain(SECRET);
    expect(announcer.textContent).toMatch(/A message was removed/);
    expect(document.body.innerHTML).not.toContain(SECRET);
  });

  it('an announcement of a different message is left alone', () => {
    const first = msg('m0', 'other', 'hello');
    const { rerender } = render(<WrappedChatPanel chat={chatOf([first])} currentUserId="me" />);
    rerender(<WrappedChatPanel chat={chatOf([first, msg('m1', 'other', 'still here')])} currentUserId="me" />);
    rerender(<WrappedChatPanel chat={chatOf([{ ...first, deletedAt: '2026-01-01T00:05:00Z' }, msg('m1', 'other', 'still here')])} currentUserId="me" />);
    expect(screen.getByTestId('chat-panel-announcer').textContent).toContain('still here');
  });
});

describe('removedByLabel date format', () => {
  it('short by default, the long weekday form on request', () => {
    const m = { removedBy: 'mod-1', removedAt: '2026-12-02T14:20:00' };
    const short = removedByLabel(m, { 'mod-1': 'Mira Okafor' });
    expect(short).toMatch(/^Removed by Mira Okafor, /);
    expect(short).not.toMatch(/Wednesday|2026/);
    expect(short).toMatch(/Dec/);
    expect(removedByLabel(m, { 'mod-1': 'Mira Okafor' }, { when: 'long' })).toMatch(/Wednesday/);
  });
});
