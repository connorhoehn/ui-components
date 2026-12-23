import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useReducer, useState } from 'react';
import type { AgUiToolCall } from '../../../types/agents';
import { ChecklistSection } from '../../work/ChecklistSection';
import { applyAgUiEvent, EMPTY_AG_UI_CONVERSATION, type AgUiConversation } from '../agUiConversation';
import { describeCodingStep, type CodingAgentStep } from '../codingAgent';
import { codingAgentRecording } from '../fixtures/codingAgentRecording';
import { CodingAgentPanel, type CodingAgentPanelProps } from './CodingAgentPanel';

/** What only the host knows of its own tools: how one says that it made a file, held all of one, or ended badly. */
function describeStep(call: AgUiToolCall): CodingAgentStep | undefined {
  const step = describeCodingStep(call), said = typeof call.result === 'string' ? call.result : undefined;
  if (step?.kind === 'read' && said && !/\(lines \d+ to \d+ of \d+\)$/.test(said)) return { ...step, text: said };
  if (step?.kind === 'write' && said) return { ...step, created: said.startsWith('Made ') };
  const exit = step?.kind === 'run' && /It ended with exit code (\d+)\.$/.exec(said ?? '');
  return exit ? { ...step, kind: 'run', command: (step as { command: string }).command, output: said!.slice(0, exit.index), exitCode: Number(exit[1]) } : step;
}

function Pane({ conversation, ...props }: { conversation: AgUiConversation } & Partial<CodingAgentPanelProps>) {
  const [context, setContext] = useState(['intent.md']);
  return (
    <div className="h-[820px] w-[400px] max-w-full border border-border">
      <CodingAgentPanel messages={conversation.messages} isStreaming={conversation.isStreaming} error={conversation.error} describeStep={describeStep}
        model="Claude Sonnet" context={context} onRemoveContext={(file) => setContext((all) => all.filter((f) => f !== file))} onSend={() => {}} onCancel={() => {}} onClose={() => {}} {...props} />
    </div>
  );
}
const upTo = (n = codingAgentRecording.length) => codingAgentRecording.slice(0, n).reduce(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION);
/** As far as the first command that is running. */
const TESTS_RUNNING = codingAgentRecording.findIndex((e) => e.type === 'TOOL_CALL_START' && e.toolCallName === 'run_command') + 3;

const meta = {
  title: 'Agents/CodingAgentPanel',
  component: CodingAgentPanel,
  tags: ['autodocs'],
  args: { messages: [], isStreaming: false },
} satisfies Meta<typeof CodingAgentPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Before anything was asked. The model control is a menu with the one model in it. */
export const AtRest: Story = { render: () => <Pane conversation={EMPTY_AG_UI_CONVERSATION} tone="dark" /> };
/** In the middle of a turn: the tests are running. */
export const Working: Story = { render: () => <Pane conversation={upTo(TESTS_RUNNING)} tone="dark" /> };
/** Done: three files read, two changed, the tests run twice. Open "2 files changed" for their lines. */
export const Done: Story = { render: () => <Pane conversation={upTo()} tone="dark" /> };
/** The same on the page's own theme. */
export const OnThePage: Story = { render: () => <Pane conversation={upTo()} /> };
/** Files that must be there first are listed over the input. */
export const FilesFirst: Story = {
  render: () => (
    <Pane conversation={EMPTY_AG_UI_CONVERSATION} tone="dark" notice={
      <ChecklistSection first variant="label" title="Write these first" items={['intent.md', 'architecture.md'].map((file, i) => ({ id: file, text: file, done: i === 0 }))} />
    } />
  ),
};

function PlayedBack() {
  const [conversation, apply] = useReducer(applyAgUiEvent, EMPTY_AG_UI_CONVERSATION);
  const [next, setNext] = useState(0);
  useEffect(() => {
    const event = codingAgentRecording[next];
    if (!event) return undefined;
    const wait = (event.timestamp ?? 0) - (codingAgentRecording[next - 1]?.timestamp ?? event.timestamp ?? 0);
    const timer = setTimeout(() => { apply(event); setNext(next + 1); }, wait);
    return () => clearTimeout(timer);
  }, [next]);
  return <Pane conversation={conversation} tone="dark" />;
}
/** At the pace it came. */
export const Live: Story = { render: () => <PlayedBack /> };
