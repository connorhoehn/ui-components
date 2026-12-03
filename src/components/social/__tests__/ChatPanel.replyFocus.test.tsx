import { act, render, screen, fireEvent } from '@testing-library/react';
import { ChatPanel } from '../ChatPanel';
import { openMessageActions } from './chatTestActions';

// U-4, audit CM-30 (2.555.0): Reply left focus on the action bar, so the bar
// stayed open and the next keystrokes went nowhere. Reply now moves focus to
// the composer: the built-in field, or the host's slot composer.
const msg = {
  id: 'm1', clientId: 'c1', userId: 'u-carol', displayName: 'Carol Johnson',
  content: 'can someone check the queue', timestamp: '2026-09-17T09:00:00.000Z',
};
const flush = () => act(async () => { await new Promise((r) => setTimeout(r, 40)); });

describe('ChatPanel — Reply moves focus to the composer', () => {
  it('the built-in composer', async () => {
    const onReply = vi.fn();
    render(<ChatPanel messages={[msg]} onSend={vi.fn()} onReply={onReply} />);
    openMessageActions(screen.getByTestId('chat-message'));
    const reply = screen.getByTestId('message-actions-reply');
    reply.focus();
    fireEvent.click(reply);
    await flush();
    expect(onReply).toHaveBeenCalledTimes(1);
    expect(document.activeElement).not.toBe(reply);
    expect(screen.getByTestId('chat-panel').querySelector('[data-testid="message-actions"]')?.contains(document.activeElement)).toBeFalsy();
    expect(['TEXTAREA', 'INPUT']).toContain(document.activeElement?.tagName);
  });
  it("a host's slot composer", async () => {
    render(<ChatPanel messages={[msg]} onSend={vi.fn()} onReply={vi.fn()} composer={<textarea aria-label="Message" />} />);
    openMessageActions(screen.getByTestId('chat-message'));
    fireEvent.click(screen.getByTestId('message-actions-reply'));
    await flush();
    expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Message' }));
  });
});
