import { render, screen, fireEvent } from '@testing-library/react';
import { StreamingChatPanel } from '../StreamingChatPanel';
import type { AgUiMessage } from '../../../../types/agents';

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const BASE_PROPS = {
  messages: [] as AgUiMessage[],
  isStreaming: false,
  error: null,
  onSend: vi.fn(),
};

function makeMsg(overrides: Partial<AgUiMessage> = {}): AgUiMessage {
  return {
    id: 'm1',
    role: 'assistant',
    content: 'Hello',
    isStreaming: false,
    toolCalls: [],
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('StreamingChatPanel', () => {
  beforeEach(() => {
    BASE_PROPS.onSend.mockClear();
  });

  it('renders the "Agent Chat" heading', () => {
    render(<StreamingChatPanel {...BASE_PROPS} />);
    expect(screen.getByText('Agent Chat')).toBeInTheDocument();
  });

  it('shows Streaming badge when isStreaming=true', () => {
    render(<StreamingChatPanel {...BASE_PROPS} isStreaming={true} />);
    expect(screen.getByText('Streaming')).toBeInTheDocument();
  });

  it('hides Streaming badge when isStreaming=false', () => {
    render(<StreamingChatPanel {...BASE_PROPS} isStreaming={false} />);
    expect(screen.queryByText('Streaming')).not.toBeInTheDocument();
  });

  it('renders user and assistant messages', () => {
    const messages: AgUiMessage[] = [
      makeMsg({ id: 'u1', role: 'user', content: 'Hi there' }),
      makeMsg({ id: 'a1', role: 'assistant', content: 'Hey!' }),
    ];
    render(<StreamingChatPanel {...BASE_PROPS} messages={messages} />);
    expect(screen.getByText('Hi there')).toBeInTheDocument();
    expect(screen.getByText('Hey!')).toBeInTheDocument();
  });

  it('draws what the agent says as Markdown, and a prompt as it was typed', () => {
    const said = '**Done.** I changed:\n\n- `clean.py`\n- the chart';
    const { rerender } = render(<StreamingChatPanel {...BASE_PROPS} messages={[makeMsg({ id: 'p', role: 'user', content: 'Fix **all** of it' }), makeMsg({ content: said })]} />);
    expect(screen.getByText('Done.').tagName).toBe('STRONG');
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['clean.py', 'the chart']);
    expect(screen.getByText('Fix **all** of it')).toBeInTheDocument();
    rerender(<StreamingChatPanel {...BASE_PROPS} isStreaming streamingText={'Reading `teams.csv`'} />);
    expect(screen.getByText('teams.csv').tagName).toBe('CODE');
  });

  it('calls onSend with trimmed text when Send is clicked', () => {
    render(<StreamingChatPanel {...BASE_PROPS} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '  hello world  ' } });
    fireEvent.click(screen.getByText('Send'));
    expect(BASE_PROPS.onSend).toHaveBeenCalledWith('hello world');
  });

  it('clears the input after send', () => {
    render(<StreamingChatPanel {...BASE_PROPS} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'hello' } });
    fireEvent.click(screen.getByText('Send'));
    expect(input).toHaveValue('');
  });

  it('fires onSend when Enter is pressed', () => {
    render(<StreamingChatPanel {...BASE_PROPS} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'enter message' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(BASE_PROPS.onSend).toHaveBeenCalledWith('enter message');
  });

  it('does not call onSend when input is empty', () => {
    render(<StreamingChatPanel {...BASE_PROPS} />);
    fireEvent.click(screen.getByText('Send'));
    expect(BASE_PROPS.onSend).not.toHaveBeenCalled();
  });

  it('shows Stop button during streaming and calls onCancel', () => {
    const onCancel = vi.fn();
    render(<StreamingChatPanel {...BASE_PROPS} isStreaming={true} onCancel={onCancel} />);
    const stop = screen.getByText('Stop');
    fireEvent.click(stop);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('hides Send button and shows Stop when streaming', () => {
    render(<StreamingChatPanel {...BASE_PROPS} isStreaming={true} onCancel={vi.fn()} />);
    expect(screen.queryByText('Send')).not.toBeInTheDocument();
    expect(screen.getByText('Stop')).toBeInTheDocument();
  });

  it('displays the error banner when error is set', () => {
    render(<StreamingChatPanel {...BASE_PROPS} error="Something went wrong" />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('hides the error banner when error is null', () => {
    render(<StreamingChatPanel {...BASE_PROPS} error={null} />);
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
  });

  it('renders streamingText when provided and no streaming message', () => {
    render(
      <StreamingChatPanel
        {...BASE_PROPS}
        isStreaming={true}
        streamingText="partial reply..."
      />,
    );
    expect(screen.getByText('partial reply...')).toBeInTheDocument();
  });

  it('renders reasoning block on assistant messages that have reasoning', () => {
    const messages: AgUiMessage[] = [
      makeMsg({ id: 'a1', role: 'assistant', content: 'Answer', reasoning: 'deep thought' }),
    ];
    render(<StreamingChatPanel {...BASE_PROPS} messages={messages} />);
    expect(screen.getByText('Reasoning')).toBeInTheDocument();
  });

  it('uses custom placeholder when not streaming', () => {
    render(<StreamingChatPanel {...BASE_PROPS} placeholder="Ask the agent..." />);
    expect(screen.getByPlaceholderText('Ask the agent...')).toBeInTheDocument();
  });

  it('disables input while streaming', () => {
    render(<StreamingChatPanel {...BASE_PROPS} isStreaming={true} />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('renders tool call name attached to a message', () => {
    const messages: AgUiMessage[] = [
      makeMsg({
        id: 'a1',
        role: 'assistant',
        content: 'Let me search',
        toolCalls: [
          { id: 'tc1', name: 'search_kb', args: '{}', status: 'completed', startedAt: 0 },
        ],
      }),
    ];
    render(<StreamingChatPanel {...BASE_PROPS} messages={messages} />);
    expect(screen.getByText('search_kb')).toBeInTheDocument();
  });

  it('renders a running tool call once, not once per list it appears in', () => {
    // useAgUiStream's TOOL_CALL_START pushes the same call into BOTH
    // `activeToolCalls` and the open message's `toolCalls`, and only removes
    // it from the active list on TOOL_CALL_END. Rendering both lists verbatim
    // drew "search_kb ⏳" twice for one call, for the whole time it ran.
    const running = {
      id: 'tc1', name: 'search_kb', args: '{}', status: 'streaming' as const, startedAt: 0,
    };
    const messages = [
      makeMsg({ id: 'a1', content: 'Let me search', isStreaming: true, toolCalls: [running] }),
    ];

    render(
      <StreamingChatPanel
        {...BASE_PROPS}
        messages={messages}
        isStreaming
        activeToolCalls={[running]}
      />,
    );

    expect(screen.getAllByText('search_kb')).toHaveLength(1);
  });

  it('still renders an active tool call that no message has claimed', () => {
    // A tool call can start before any TEXT_MESSAGE_START, in which case the
    // standalone block is the only thing that shows it.
    const orphan = {
      id: 'tc9', name: 'fetch_docs', args: '', status: 'streaming' as const, startedAt: 0,
    };

    render(
      <StreamingChatPanel {...BASE_PROPS} messages={[]} isStreaming activeToolCalls={[orphan]} />,
    );

    expect(screen.getAllByText('fetch_docs')).toHaveLength(1);
  });

  it('writes a new line on Shift+Enter instead of sending', () => {
    render(<StreamingChatPanel {...BASE_PROPS} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'first line' } });
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: true });
    expect(BASE_PROPS.onSend).not.toHaveBeenCalled();
  });

  it('gives the caret back when the answer is done, unless the person has moved on', () => {
    const { rerender } = render(<><StreamingChatPanel {...BASE_PROPS} /><button>Elsewhere</button></>);
    const ask = () => {
      const input = screen.getByRole('textbox');
      input.focus();
      fireEvent.change(input, { target: { value: 'go' } });
      fireEvent.keyDown(input, { key: 'Enter' });
      rerender(<><StreamingChatPanel {...BASE_PROPS} isStreaming /><button>Elsewhere</button></>);
      input.blur(); // A browser drops focus from a field that becomes disabled; jsdom does not.
    };
    ask();
    rerender(<><StreamingChatPanel {...BASE_PROPS} /><button>Elsewhere</button></>);
    expect(screen.getByRole('textbox')).toHaveFocus();
    ask();
    screen.getByText('Elsewhere').focus();
    rerender(<><StreamingChatPanel {...BASE_PROPS} /><button>Elsewhere</button></>);
    expect(screen.getByText('Elsewhere')).toHaveFocus();
  });

  it('follows the end only while the reader is there', () => {
    const message = (id: string) => ({ id, role: 'assistant' as const, content: id, isStreaming: false, toolCalls: [] });
    const { container, rerender } = render(<StreamingChatPanel {...BASE_PROPS} messages={[message('a')]} />);
    const list = container.querySelector<HTMLElement>('.overflow-y-auto')!;
    Object.defineProperties(list, { scrollHeight: { value: 900 }, clientHeight: { value: 300 } });
    rerender(<StreamingChatPanel {...BASE_PROPS} messages={[message('a'), message('b')]} />);
    expect(list.scrollTop).toBe(900);
    list.scrollTop = 100;
    fireEvent.scroll(list);
    rerender(<StreamingChatPanel {...BASE_PROPS} messages={[message('a'), message('b'), message('c')]} />);
    expect(list.scrollTop).toBe(100);
  });

  it('serves a watcher: the other person by name, and no prompt box', () => {
    render(
      <StreamingChatPanel
        messages={[{ id: 'a', role: 'user', content: 'Hello', isStreaming: false, toolCalls: [] }]}
        isStreaming={false}
        error={null}
        personName="Sam Okoro"
      />,
    );
    expect(screen.getByText('Sam Okoro')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('names each writer when several people share the conversation', () => {
    const prompt = (id: string, name?: string) => ({ id, role: 'user' as const, ...(name ? { name } : {}), content: id, isStreaming: false, toolCalls: [] });
    render(<StreamingChatPanel {...BASE_PROPS} messages={[prompt('a', 'Sam Okoro'), prompt('b', 'Sam Okoro'), prompt('c', 'Nora Chang'), prompt('d')]} />);
    expect(screen.getAllByText('Sam Okoro')).toHaveLength(1);
    expect(screen.getByText('Nora Chang')).toBeInTheDocument();
    expect(screen.getByText('You')).toBeInTheDocument();
  });

  it('draws no empty bubble for a message that only holds calls, and words each call as the host does', () => {
    const call = { id: 't', name: 'read_file', args: '{}', status: 'completed' as const, startedAt: 0 };
    const { container } = render(
      <StreamingChatPanel
        {...BASE_PROPS}
        messages={[{ id: 'a', role: 'assistant', content: '', isStreaming: false, toolCalls: [call] }]}
        describeToolCall={(tc) => (tc.name === 'read_file' ? 'Read the brief' : undefined)}
        aboveComposer={<p>Two files still needed</p>}
      />,
    );
    expect(screen.getByRole('button', { name: /Read the brief/ })).toBeInTheDocument();
    expect(container.querySelector('.whitespace-pre-wrap')).toBeNull();
    expect(screen.getByText('Two files still needed')).toBeInTheDocument();
  });
});
