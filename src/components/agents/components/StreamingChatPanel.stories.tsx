import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useReducer, useState } from 'react';
import type { AgUiToolCall } from '../../../types/agents';
import { ChecklistSection } from '../../work/ChecklistSection';
import { applyAgUiEvent, EMPTY_AG_UI_CONVERSATION, runningToolCallsOf, streamingTextOf, type AgUiConversation } from '../agUiConversation';
import { agUiRecording } from '../fixtures/agUiRecording';
import { StreamingChatPanel } from './StreamingChatPanel';

// The host's own knowledge: what its tools do in words, and which files the work must end with.
const IN_WORDS: Record<string, (args: Record<string, string>) => string> = {
  read_file: ({ path }) => `Read ${path}`,
  write_file: ({ path }) => `Wrote ${path}`,
  run_code: () => 'Ran a calculation',
  send_message: ({ to }) => `Send a message to ${to}`,
};
const NEEDED = ['schedule.csv', 'risks.md', 'announcement.md'];

function describeToolCall({ name, args }: AgUiToolCall): string | undefined {
  try {
    return IN_WORDS[name]?.(JSON.parse(args) as Record<string, string>);
  } catch {
    return undefined; // Its arguments are still arriving.
  }
}

function Pane({ conversation, onSend }: { conversation: AgUiConversation; onSend?: (text: string) => void }) {
  const files = (conversation.state as { files?: Record<string, boolean> } | undefined)?.files ?? {};
  return (
    <div className="h-[760px] w-[560px] max-w-full">
      <StreamingChatPanel
        fill
        title="Build agent"
        agentName="Build agent"
        messages={conversation.messages}
        streamingText={streamingTextOf(conversation)}
        activeToolCalls={runningToolCallsOf(conversation)}
        isStreaming={conversation.isStreaming}
        error={conversation.error}
        onSend={onSend}
        placeholder="Ask for the next step"
        describeToolCall={describeToolCall}
        aboveComposer={
          <ChecklistSection
            first
            variant="label"
            title="Still needed"
            strikeDone={false}
            items={NEEDED.map((file) => ({ id: file, text: file, done: files[file] === true }))}
          />
        }
      />
    </div>
  );
}

const meta = {
  title: 'Agents/StreamingChatPanel',
  component: StreamingChatPanel,
  tags: ['autodocs'],
  args: { messages: [], isStreaming: false, error: null },
} satisfies Meta<typeof StreamingChatPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A recorded run in a 560 pixel pane: a failed call, a refused one, and the files still needed. No provider, no server. */
export const RecordedRun: Story = {
  render: () => <Pane conversation={agUiRecording.reduce(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION)} onSend={() => {}} />,
};

function PlayedBack() {
  const [conversation, apply] = useReducer(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION);
  const [next, setNext] = useState(0);
  useEffect(() => {
    const event = agUiRecording[next];
    if (!event) return undefined;
    const wait = (event.timestamp ?? 0) - (agUiRecording[next - 1]?.timestamp ?? event.timestamp ?? 0);
    const timer = setTimeout(() => { apply(event); setNext(next + 1); }, wait);
    return () => clearTimeout(timer);
  }, [next]);
  return <Pane conversation={conversation} />;
}

/** The same events at the pace they came, seen by someone who only watches: there is no prompt box. */
export const Watching: Story = { render: () => <PlayedBack /> };
