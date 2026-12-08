// 2.553.0 host rules on the composer: file rules applied at pick and at drop,
// mode names of the host's choosing, a status line that wraps, and the host's
// row-end control kept on the idle row.
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { RichChatComposer } from '../RichChatComposer';
import { ContextComposer } from '../ContextComposer';

afterEach(cleanup);

beforeAll(() => {
  const rects = () => ({ length: 0, item: () => null, [Symbol.iterator]: [][Symbol.iterator] }) as unknown as DOMRectList;
  const rect = () => ({ x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, toJSON: () => ({}) }) as DOMRect;
  for (const proto of [Range.prototype, Element.prototype]) {
    if (!proto.getClientRects) Object.assign(proto, { getClientRects: rects });
    if (!proto.getBoundingClientRect) Object.assign(proto, { getBoundingClientRect: rect });
  }
});

const base = { onSend: () => {}, 'data-testid': 'composer', layout: 'wide', allowAttachments: true } as const;
const png = new File([new Uint8Array(10)], 'shot.png', { type: 'image/png' });
const exe = new File([new Uint8Array(10)], 'tool.exe', { type: 'application/octet-stream' });
const big = new File([new Uint8Array(2048)], 'big.png', { type: 'image/png' });

describe('composer file rules', () => {
  it('the picker offers only acceptFiles and refuses a file over maxFileSize, staging the rest', () => {
    const onFileError = vi.fn();
    render(<RichChatComposer {...base} acceptFiles="image/*" maxFileSize={1024} onFileError={onFileError} />);
    const input = screen.getByTestId('composer-file-input') as HTMLInputElement;
    expect(input).toHaveAttribute('accept', 'image/*');
    fireEvent.change(input, { target: { files: [png, big] } });
    expect(onFileError).toHaveBeenCalledWith('Skipped 1 file(s) — unsupported type or too large.');
    expect(screen.getByText('shot.png')).toBeInTheDocument();
    expect(screen.queryByText('big.png')).toBeNull();
  });

  it('a drop applies the same rules', () => {
    const onFileError = vi.fn();
    render(<RichChatComposer {...base} acceptFiles="image/*" onFileError={onFileError} />);
    fireEvent.drop(screen.getByTestId('chat-drop-zone'), { dataTransfer: { files: [exe], types: ['Files'] } });
    expect(onFileError).toHaveBeenCalledWith("Can't attach tool.exe — unsupported type or too large.");
    expect(screen.queryByText('tool.exe')).toBeNull();
  });

  it('without rules every picked file is staged, as before', () => {
    render(<RichChatComposer {...base} />);
    const input = screen.getByTestId('composer-file-input') as HTMLInputElement;
    expect(input).not.toHaveAttribute('accept');
    fireEvent.change(input, { target: { files: [exe] } });
    expect(screen.getByText('tool.exe')).toBeInTheDocument();
  });

  it('ContextComposer (and so ConversationComposer) forwards the rules', () => {
    const onFileError = vi.fn();
    render(<ContextComposer context={{ kind: 'conversation', id: 'dm-hank', title: 'Hank', dm: true }} onSend={vi.fn(() => true)} composerTestId="c"
      acceptFiles=".pdf" maxFileSize={10} onFileError={onFileError} />);
    fireEvent.drop(screen.getByTestId('chat-drop-zone'), { dataTransfer: { files: [png], types: ['Files'] } });
    expect(onFileError).toHaveBeenCalledWith("Can't attach shot.png — unsupported type or too large.");
  });
});

describe('composer modeLabels', () => {
  it('names a mode by the host label in the pill and the unavailable notice', () => {
    render(<RichChatComposer {...base} mode="agent" onModeChange={() => {}} modeControl="compact" collapseWhenIdle modeLabels={{ agent: 'Commands' }} />);
    expect(screen.getByTestId('composer-mode-pill')).toHaveTextContent('Commands');
    expect(screen.getByTestId('composer-mode-pill')).not.toHaveTextContent('Agent');
  });

  it('keeps the default names without it', () => {
    render(<RichChatComposer {...base} mode="agent" onModeChange={() => {}} modeControl="compact" collapseWhenIdle />);
    expect(screen.getByTestId('composer-mode-pill')).toHaveTextContent('Agent');
  });
});

describe('composer status wrap', () => {
  const text = 'That command is not available on this table. Try "filter by owner" or "open the first row".';
  it('wrap: the whole text, wrapping, in the danger colour at text-xs', () => {
    render(<RichChatComposer {...base} presentation="prompt" status={{ text, tone: 'danger', wrap: true }} />);
    const line = screen.getByTestId('composer-status');
    expect(line).toHaveAttribute('data-wrap', 'true');
    expect(line.className).toContain('text-xs');
    expect(line.className).toContain('text-danger-fg');
    const span = screen.getByText(text);
    expect(span.className).toContain('whitespace-normal');
    expect(span.className).not.toContain('truncate');
  });

  it('an info line is one truncated line, as before', () => {
    render(<RichChatComposer {...base} status={{ text, tone: 'info' }} />);
    expect(screen.getByText(text).className).toContain('truncate');
    expect(screen.getByTestId('composer-status')).not.toHaveAttribute('data-wrap');
  });
  it('a danger or warning line wraps by default (CO-9), and wrap: false still cuts it', () => {
    const { rerender } = render(<RichChatComposer {...base} status={{ text, tone: 'danger' }} />);
    expect(screen.getByTestId('composer-status')).toHaveAttribute('data-wrap');
    expect(screen.getByTestId('composer-status').className).toContain('text-danger-fg');
    rerender(<RichChatComposer {...base} status={{ text, tone: 'warning' }} />);
    expect(screen.getByTestId('composer-status').className).toContain('text-warning-fg');
    rerender(<RichChatComposer {...base} status={{ text, tone: 'danger', wrap: false }} />);
    expect(screen.getByText(text).className).toContain('truncate');
  });
});

describe('composer modeRowEndOnIdle', () => {
  const idle = { ...base, mode: 'agent', onModeChange: () => {}, modeControl: 'compact', collapseWhenIdle: true, modeRowEnd: <button type="button">Help</button> } as const;
  it('draws modeRowEnd on the idle row when asked', () => {
    render(<RichChatComposer {...idle} modeRowEndOnIdle />);
    expect(screen.getByTestId('composer')).toHaveAttribute('data-collapsed', 'true');
    expect(screen.getByTestId('composer-idle-row-end')).toHaveTextContent('Help');
  });

  it('leaves it off the idle row by default', () => {
    render(<RichChatComposer {...idle} />);
    expect(screen.queryByTestId('composer-idle-row-end')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Help' })).toBeNull();
  });
});
