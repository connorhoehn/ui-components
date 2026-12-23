// Agents domain module — AG-UI streaming, A2A flow, agent management

// Layout & Pages
export { AgentsLayout } from './AgentsLayout';
export { AgentsDashboardPage } from './AgentsDashboardPage';
export { AgentDetailPage } from './AgentDetailPage';
export { AgentFlowPage } from './AgentFlowPage';
export { AgentInvokePage } from './AgentInvokePage';

// Context
export { AgentsProvider, useAgentsContext } from './context/AgentsContext';
// Additive: the provider now honours `baseUrl` and reports where `agents` /
// `metrics` came from. Mirrors AgentRegistrySource / AgentMetricsSource below,
// plus `'provided'` for host-supplied props.
export type { AgentsSource } from './context/AgentsContext';

// Hooks
export { useAgUiStream } from './hooks/useAgUiStream';
// The step behind the hook, for a host with a stream of its own: a second
// person watching a run, or a recording.
export { applyAgUiEvent, EMPTY_AG_UI_CONVERSATION, runningToolCallsOf, streamingTextOf } from './agUiConversation';
export type { AgUiConversation } from './agUiConversation';
export { useAgentRegistry } from './hooks/useAgentRegistry';
export type { AgentRegistrySource } from './hooks/useAgentRegistry';
export { useAgentMetrics } from './hooks/useAgentMetrics';
// Mirrors AgentRegistrySource above. useAgentMetrics gained `source` so a
// consumer can tell fixture numbers from real ones; without the type export
// they can discriminate on it but cannot name it.
export type { AgentMetricsSource } from './hooks/useAgentMetrics';
export { useA2ASession } from './hooks/useA2ASession';

// Components
export { AgentCard } from './components/AgentCard';
export { AgentDirectory } from './components/AgentDirectory';
export type { AgentDirectoryProps } from './components/AgentDirectory';
export { AgentFlowCanvas } from './components/AgentFlowCanvas';
export { ConversationHistory } from './components/ConversationHistory';
export type { ConversationHistoryProps } from './components/ConversationHistory';
export { AgUiReasoningBlock } from './components/AgUiReasoningBlock';
export type { AgUiReasoningBlockProps } from './components/AgUiReasoningBlock';
export { StreamingChatPanel } from './components/StreamingChatPanel';
export type { StreamingChatPanelProps } from './components/StreamingChatPanel';
export { CodingAgentPanel } from './components/CodingAgentPanel';
export type { CodingAgentPanelProps } from './components/CodingAgentPanel';
export { changedFilesOf, describeCodingStep, partialToolArgs } from './codingAgent';
export type { ChangedFile, CodingAgentStep, CodingAgentStepState } from './codingAgent';
export { ToolCallRenderer } from './components/ToolCallRenderer';
export { TraceTimeline } from './components/TraceTimeline';
export type { TraceTimelineProps, TraceScale } from './components/TraceTimeline';
export { GuardrailBadge } from './components/GuardrailBadge';
export { PolicyDecisionLog } from './components/PolicyDecisionLog';
export { MemoryInspector } from './components/MemoryInspector';

// Fixtures
export { fixtureAgents, fixtureMetrics, fixtureTrace } from './fixtures/agentsFixture';

// Re-export types
export type {
  AgentDefinition,
  AgentStatus,
  AgentProtocol,
  AgUiEvent,
  AgUiEventType,
  AgUiToolCall,
  AgUiMessage,
  AgUiSession,
  TraceSpan,
  TraceTimeline as TraceTimelineType,
  SpanKind,
  SpanStatus,
  A2AMessage,
  A2ASession,
  AgentMetrics,
} from '../../types/agents';

export type { PolicyDecision } from './components/PolicyDecisionLog';
export type { MemoryEntry } from './components/MemoryInspector';
