import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { applyAgUiEvent, EMPTY_AG_UI_CONVERSATION } from '../../agUiConversation';
import { codingAgentRecording } from '../../fixtures/codingAgentRecording';
import { CodingAgentPanel, type CodingAgentPanelProps } from '../CodingAgentPanel';

const REST: CodingAgentPanelProps = { messages: [], isStreaming: false, onSend: vi.fn(), onCancel: vi.fn(), model: 'Claude Sonnet' };
const upTo = (stop: (e: (typeof codingAgentRecording)[number]) => boolean, more = 0) => {
  const at = codingAgentRecording.findIndex(stop);
  return codingAgentRecording.slice(0, at < 0 ? undefined : at + 1 + more).reduce(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION);
};
const DONE = upTo(() => false);

describe('CodingAgentPanel', () => {
  it('at rest says what the agent does, and has one mode and one model, both checked', () => {
    render(<CodingAgentPanel {...REST} />);
    expect(screen.getByRole('heading', { name: 'Chat' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Model: Claude Sonnet' }));
    expect(screen.getAllByRole('menuitemcheckbox')).toHaveLength(1);
    expect(screen.getByRole('menuitemcheckbox', { name: /Claude Sonnet/ })).toHaveAttribute('aria-checked', 'true');
  });
  it('has no button that does nothing', () => {
    render(<CodingAgentPanel messages={[]} isStreaming={false} onSend={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'New chat' })).toBeNull();
    expect(screen.queryByRole('button', { name: /Close/ })).toBeNull();
    expect(screen.queryByTestId('coding-agent-model')).toBeNull();
  });
  it('sends with Enter, breaks the line with Shift+Enter, and leaves a word that is being composed alone', () => {
    const onSend = vi.fn();
    render(<CodingAgentPanel {...REST} onSend={onSend} />);
    const box = screen.getByRole('textbox', { name: 'Message' });
    fireEvent.change(box, { target: { value: ' Sort the list ' } });
    fireEvent.keyDown(box, { key: 'Enter', shiftKey: true });
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(onSend).toHaveBeenCalledExactlyOnceWith('Sort the list');
    expect(box).toHaveValue('');
  });
  it('while it works: says at what, turns Send into Stop, and keeps what is typed', () => {
    const onSend = vi.fn(), onCancel = vi.fn();
    const { messages, isStreaming } = upTo((e) => e.type === 'TOOL_CALL_START' && e.toolCallName === 'run_command', 2);
    render(<CodingAgentPanel {...REST} messages={messages} isStreaming={isStreaming} onSend={onSend} onCancel={onCancel} />);
    expect(screen.getByRole('status')).toHaveTextContent('Working… Running npm test');
    expect(screen.getByTestId('coding-agent-terminal')).toHaveAttribute('data-state', 'running');
    const box = screen.getByRole('textbox');
    fireEvent.change(box, { target: { value: 'And then' } });
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(onSend).not.toHaveBeenCalled();
    expect(box).toHaveValue('And then');
    fireEvent.click(screen.getByRole('button', { name: 'Stop' }));
    expect(onCancel).toHaveBeenCalledOnce();
  });
  it('folds reads in a row, opens a command to its output and says why something was refused', () => {
    render(<CodingAgentPanel {...REST} messages={DONE.messages} />);
    const reads = screen.getByRole('button', { name: /Read 3 files/ });
    expect(screen.queryByText('src/api.ts')).toBeNull();
    fireEvent.click(reads);
    expect(screen.getByText('src/api.ts')).toBeInTheDocument();
    fireEvent.click(within(screen.getAllByTestId('coding-agent-terminal')[1]!).getByRole('button'));
    expect(screen.getByText(/5 passed/)).toBeInTheDocument();
    expect(screen.getByText('That path is outside the workspace.')).toBeInTheDocument();
  });
  it('lists the changed files, and opens one to its lines', () => {
    render(<CodingAgentPanel {...REST} messages={DONE.messages} />);
    const changes = screen.getByTestId('coding-agent-changes');
    const [bar] = within(changes).getAllByRole('button');
    expect(bar).toHaveTextContent('2 files changed');
    fireEvent.click(bar!);
    fireEvent.click(within(changes).getByRole('button', { name: /App\.tsx/ }));
    expect(within(screen.getByTestId('coding-agent-diff')).getByText(/import \{ dayOf \}/)).toBeInTheDocument();
  });
  it('shows what goes with a request, and lets it be left out', () => {
    const onRemoveContext = vi.fn();
    render(<CodingAgentPanel {...REST} messages={DONE.messages} context={['src/App.tsx']} onRemoveContext={onRemoveContext} />);
    expect(within(screen.getByTestId('coding-agent-request')).getByText('intent.md')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Leave out src/App.tsx' }));
    expect(onRemoveContext).toHaveBeenCalledWith('src/App.tsx');
  });
  it('follows the end when it gets narrower, and stops when the reader scrolls up', () => {
    render(<CodingAgentPanel {...REST} messages={DONE.messages} />);
    const flow = screen.getByRole('region', { name: 'Conversation' });
    const sized = (clientWidth: number, scrollHeight: number) => { for (const [k, v] of Object.entries({ clientWidth, scrollHeight, clientHeight: 500 })) Object.defineProperty(flow, k, { configurable: true, value: v }); };
    sized(400, 1000);
    fireEvent.scroll(flow);
    sized(320, 1400);
    fireEvent.scroll(flow);
    expect(flow.scrollTop).toBe(1400);
    expect(screen.queryByRole('button', { name: 'Go to the latest' })).toBeNull();
    flow.scrollTop = 200;
    fireEvent.scroll(flow);
    expect(flow.scrollTop).toBe(200);
    fireEvent.click(screen.getByRole('button', { name: 'Go to the latest' }));
    expect(flow.scrollTop).toBe(1400);
  });
  it('names who asked only when several people do', () => {
    const { rerender } = render(<CodingAgentPanel {...REST} messages={DONE.messages} />);
    expect(screen.queryByText('Dana')).toBeNull();
    rerender(<CodingAgentPanel {...REST} messages={[...DONE.messages, { id: 'b', role: 'user', name: 'Ola', content: 'Why?', isStreaming: false, toolCalls: [] }]} />);
    expect(screen.getByText('Dana')).toBeInTheDocument();
    expect(screen.getByText('Ola')).toBeInTheDocument();
  });
  it('dark is dark on any page, its menus too', () => {
    render(<CodingAgentPanel {...REST} tone="dark" />);
    expect(screen.getByTestId('coding-agent-panel')).toHaveAttribute('data-editor-tone', 'dark');
    fireEvent.click(screen.getByTestId('coding-agent-model'));
    expect(screen.getByRole('menu').closest('[data-ui-popover]')).toHaveAttribute('data-editor-tone', 'dark');
  });
  it('without onSend it is for somebody who watches', () => {
    render(<CodingAgentPanel messages={DONE.messages} isStreaming={false} error="The agent stopped." />);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByRole('alert')).toHaveTextContent('The agent stopped.');
  });
});
