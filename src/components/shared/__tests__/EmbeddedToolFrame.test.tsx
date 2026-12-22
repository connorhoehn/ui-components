import { act, fireEvent, render, screen } from '@testing-library/react';
import { EMBEDDED_TOOL_LEAVE, EMBEDDED_TOOL_SANDBOX, EmbeddedToolFrame, type EmbeddedToolFrameProps } from '../EmbeddedToolFrame';

const SRC = 'https://notebook.example.test/lab';
const setup = (props: Partial<EmbeddedToolFrameProps> = {}) => {
  const all: EmbeddedToolFrameProps = { title: 'Notebook', src: SRC, status: 'ready', ...props };
  const view = render(<EmbeddedToolFrame {...all} />);
  return { update: (next: Partial<EmbeddedToolFrameProps>) => view.rerender(<EmbeddedToolFrame {...all} {...next} />) };
};
const frame = () => screen.getByTestId<HTMLIFrameElement>('embedded-tool-frame');

describe('EmbeddedToolFrame', () => {
  it('gives the tool the small default of rights and no referrer', () => {
    setup();
    expect(frame()).toHaveAttribute('sandbox', 'allow-scripts allow-forms allow-same-origin');
    expect(frame()).toHaveAttribute('allow', '');
    expect(frame()).toHaveAttribute('referrerpolicy', 'no-referrer');
    expect(frame()).toHaveAttribute('title', 'Notebook');
  });

  it('takes the host\'s rights, but never its own origin back for a page on ours', () => {
    setup({ src: '/tools/notebook', sandbox: [...EMBEDDED_TOOL_SANDBOX, 'allow-downloads'], allow: ['clipboard-write', 'fullscreen'] });
    expect(frame()).toHaveAttribute('sandbox', 'allow-scripts allow-forms allow-downloads');
    expect(frame()).toHaveAttribute('allow', 'clipboard-write; fullscreen');
  });

  it('leaves the title row out of sight when the page names the tool, and still hands the keyboard back to it', () => {
    setup({ titleRow: false });
    const row = screen.getByTestId('embedded-tool-title-row');
    expect(row).toHaveClass('absolute', 'not-focus-within:sr-only');
    fireEvent.load(frame());
    act(() => { window.dispatchEvent(new MessageEvent('message', { data: { type: EMBEDDED_TOOL_LEAVE }, source: frame().contentWindow })); });
    expect(row).toContainElement(document.activeElement as HTMLElement);
  });

  it('draws no frame and no link for an address that is not a web address', () => {
    setup({ src: 'javascript:alert(1)' });
    expect(screen.queryByTestId('embedded-tool-frame')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('keeps one frame through a parent\'s re-renders, a start and a lost connection', () => {
    const { update } = setup({ status: 'starting' });
    const first = frame();
    expect(screen.getByRole('status')).toHaveTextContent('Starting Notebook');
    update({ status: 'ready', sandbox: [...EMBEDDED_TOOL_SANDBOX], allow: [], actions: <span>New</span> });
    expect(screen.getByRole('status')).toHaveTextContent('Opening Notebook');
    fireEvent.load(first);
    expect(screen.queryByRole('status')).toBeNull();
    expect(first).not.toHaveAttribute('inert');
    update({ status: 'lost', message: 'It will be back.' });
    expect(screen.getByRole('alert')).toHaveTextContent('Lost the connection to NotebookIt will be back.');
    expect(first).toHaveAttribute('inert');
    update({ status: 'ready' });
    expect(frame()).toBe(first);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('retries once while a retry is under way', async () => {
    let settle = () => {};
    const onRetry = vi.fn(() => new Promise<void>((resolve) => { settle = resolve; }));
    setup({ status: 'lost', onRetry });
    const button = screen.getByRole('button', { name: 'Try again' });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();
    await act(async () => settle());
    expect(button).toBeEnabled();
  });

  it('takes the frame away when the tool has stopped and offers to start it again', () => {
    const onStart = vi.fn();
    setup({ status: 'stopped', onStart });
    expect(screen.queryByTestId('embedded-tool-frame')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Start again' }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('opens in its own tab at the address, another address, or not at all', () => {
    const { update } = setup();
    expect(screen.getByRole('link', { name: 'Open in its own tab' })).toHaveAttribute('href', SRC);
    update({ openHref: 'https://gateway.example.test/open' });
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://gateway.example.test/open');
    update({ openHref: false });
    expect(screen.queryByRole('link')).toBeNull();
  });
});

describe('EmbeddedToolFrame keyboard', () => {
  it('moves focus to Try again when the connection drops, and back in when it returns', () => {
    const { update } = setup({ onRetry: () => {} });
    fireEvent.load(frame());
    act(() => frame().focus());
    update({ status: 'lost', onRetry: () => {} });
    expect(screen.getByRole('button', { name: 'Try again' })).toHaveFocus();
    update({ status: 'ready' });
    expect(frame()).toHaveFocus();
  });

  it('leaves focus alone when the person was elsewhere', () => {
    const { update } = setup();
    fireEvent.load(frame());
    const link = screen.getByRole('link');
    act(() => link.focus());
    update({ actions: <span>x</span> });
    update({ status: 'lost', onRetry: () => {} });
    update({ status: 'ready' });
    expect(frame()).not.toHaveFocus();
  });

  it('goes round the frame with the skip button', () => {
    setup();
    fireEvent.load(frame());
    fireEvent.click(screen.getByRole('button', { name: 'Skip past Notebook' }));
    expect(screen.getByTestId('embedded-tool-after')).toHaveFocus();
  });

  it('lets the tool itself hand the keyboard back, and nobody else', () => {
    setup();
    fireEvent.load(frame());
    act(() => frame().focus());
    fireEvent(window, new MessageEvent('message', { data: { type: EMBEDDED_TOOL_LEAVE }, source: window }));
    expect(frame()).toHaveFocus();
    fireEvent(window, new MessageEvent('message', { data: { type: EMBEDDED_TOOL_LEAVE }, source: frame().contentWindow }));
    expect(screen.getByText('Notebook').parentElement).toHaveFocus();
  });
});
