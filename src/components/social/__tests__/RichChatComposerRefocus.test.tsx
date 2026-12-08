import { createRef } from 'react';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { RichChatComposer, type RichChatComposerHandle } from '../RichChatComposer';

// The editor is not editable while a send is pending, so the browser drops
// focus to <body>. Once the send settles the composer puts the caret back
// itself (refocusAfterSend, default on), unless something else took focus.

afterEach(cleanup);

function deferred() {
  let resolve!: () => void;
  const promise = new Promise<void>((yes) => { resolve = yes; });
  return { promise, resolve };
}

async function mount(props: { refocusAfterSend?: boolean } = {}) {
  const ref = createRef<RichChatComposerHandle>();
  const pending = deferred();
  render(<RichChatComposer ref={ref} onSend={() => pending.promise} data-testid="composer" {...props} />);
  await waitFor(() => expect(ref.current?.editor).toBeTruthy());
  act(() => { ref.current!.editor!.commands.insertContent('Next line'); });
  return { ref, pending, input: () => screen.getByTestId('composer-input') };
}

function loseFocus() {
  (document.activeElement as HTMLElement | null)?.blur?.();
  expect(document.activeElement === document.body || !document.activeElement).toBe(true);
}

describe('RichChatComposer refocus after send', () => {
  it('returns focus to the editor once an async send settles and focus was lost', async () => {
    const { pending, input } = await mount();
    act(() => { screen.getByRole('button', { name: 'Send' }).click(); });
    loseFocus();
    await act(async () => { pending.resolve(); await pending.promise; });
    await waitFor(() => expect(input().contains(document.activeElement)).toBe(true));
  });

  it('leaves focus alone when something else on the page took it', async () => {
    const other = document.createElement('button');
    document.body.appendChild(other);
    const { pending, input } = await mount();
    act(() => { screen.getByRole('button', { name: 'Send' }).click(); });
    other.focus();
    await act(async () => { pending.resolve(); await pending.promise; });
    expect(document.activeElement).toBe(other);
    expect(input().contains(document.activeElement)).toBe(false);
    other.remove();
  });

  it('does nothing with refocusAfterSend={false}', async () => {
    const { pending, input } = await mount({ refocusAfterSend: false });
    act(() => { screen.getByRole('button', { name: 'Send' }).click(); });
    loseFocus();
    await act(async () => { pending.resolve(); await pending.promise; });
    expect(input().contains(document.activeElement)).toBe(false);
  });
});
