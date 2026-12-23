# Entry points

What each subpath of the package holds. Every exported component is listed one by
one in [COMPONENT_INDEX.md](COMPONENT_INDEX.md).

Layout components (`AppShell`, `CollapsibleSidebar`, `DocsShell`,
`SettingsLayout`) import from `/shared` since 2.506.0; only `AppLayout` is
root-only. There is no `/layout` subpath.

`@connorhoehn/realtime-modules` is a peer dependency, required only by the
`integrations/*` entry points. Most other peers (Tiptap, Yjs, `@xyflow/react`,
`recharts`, `hls.js`, ...) are optional and only needed for the entry points that
use them. The exceptions are `recharts`,
`@dnd-kit/core` and `@dnd-kit/sortable`: `/shared` imports them, and a Vite build
of an app that uses `/shared` fails without them.
Import the stylesheet once in your app:

```tsx
// Prefer subpaths: a root import pulls every optional peer into your bundle
import {
  Button,
  AppShell,
  ChannelHeader,
  PresenceAvatars,
  PageHeader,
} from '@connorhoehn/ui-components/shared';
import { ChatPanel } from '@connorhoehn/ui-components/social';
import { HangoutLayout, CallWidget } from '@connorhoehn/ui-components/video';

// Sub-paths for in-flux or specialised surfaces
import { TiptapEditor, StandaloneTiptap } from '@connorhoehn/ui-components/doc-editor';
import { PipelineEditorPage } from '@connorhoehn/ui-components/pipelines';
import { StreamingChatPanel, AgentFlowCanvas } from '@connorhoehn/ui-components/agents';
import { DashboardPage } from '@connorhoehn/ui-components/observability';
import { WrappedChatPanel } from '@connorhoehn/ui-components/integrations/realtime-modules';
import '@connorhoehn/ui-components/styles.css';
```

## The subpaths

| Sub-path | What's there | Stability |
|---|---|---|
| `/` (root) | Shared primitives, hooks, contexts, types, layout (also on `/shared` since 2.506.0, except root-only AppLayout; there is no `/layout` subpath), social, video, identity, theme, renderers | **Stable** |
| `/shared` | Core primitives — Button, Card, Modal, Toast, Table, TagEditor, CodeEditor, CodeBlock, EmptyState, PageHeader, ChannelHeader, NotificationCenter, FileUploadDrop, Breadcrumbs, NavRail/NavRailStack, Toolbar, WorkArea, PresenceAvatars, ConnectionPill, LogStream, ThumbnailCard, StackDiagram, StatCard, KPIGrid, DataTable, Tabs, TypingIndicator, ErrorState/LoadingState, etc. | **Stable** |
| `/social` | ChatPanel, ChatRoom, RoomList, PostFeed, ReactionsBar, ReactionPickerPopover, MessageRow, MessageGroup, GroupPanel, PresencePanel, ActivityPanel | **Stable** |
| `/video` | VideoPlayer, VideoGrid, CallWidget, CallControls, CallParticipantStrip, CallStatsOverlay, CallSidePanel, HangoutLayout, HangoutGrid, HangoutSpotlight, RosterPanel, StreamVideo, VideoSurface, VideoOverlayChip, AutoplayGate, RecordingPlayer, RecordingList, RecordingRow, TranscriptOverlay, MediaEffectsTray, MediaEffectsPreviewPanel | **Stable** |
| `/identity` | Auth flows (Login, Logout, MFA, Consent), admin identity panels, `IdentityContext` | **Stable** |
| `/hooks` | `useWebSocket`, `useComments`, `useLikes`, `usePosts`, `useSocialProfile`, etc. | **Stable** |
| `/styles.css` | Tailwind v4 `@theme` tokens + keyframes | **Stable** |
| `/integrations/realtime-modules` | Adapters that wire ui-components composites to `@connorhoehn/realtime-modules` hooks, bound to the library **by that name** (canonical installs) (`SharedSheet`, `WrappedChatPanel`, `WrappedPresencePanel`, `WrappedReactionsOverlay`, `WrappedFileUploadDrop`, `WrappedHangoutLayout`, `WrappedHangoutRoomsList`, `ReconnectingShim`, `NetworkErrorBoundary`) | **Stable** |
| `/integrations/realtime` | The same integrations, **scope-agnostic**: no runtime import of realtime-modules. Pure adapters and props-driven wrappers as-is; hook-bound ones (`HangoutRoomRow`/`HangoutRoomsSection`/`WrappedHangoutRoomsList`, `RealtimeCapabilityProvider`, `conversationFeaturesFor`, `WrappedStreamStage`, `WrappedLVSHangoutLayout`) via `createRealtimeIntegrations(modules)` or `<RealtimeIntegrationsProvider modules>` | **Stable** |
| `/doc-editor` | Tiptap collaborative rich-text editor + self-bootstrapping `StandaloneTiptap`, document modes (Ack/Review/Reader), comments, mentions, video panel | **Stable — API frozen** 2026-06-10 (hub #1066) |
| `/sheet` | `SheetGrid`, a spreadsheet of free cells in typed columns (keyboard, Excel copy and paste, formulas, sort, filter, peers' cursors, 5,000 rows), with its types; controlled, no store and no realtime import | **In-flux** — first release |
| `/pipelines` | Pipeline editor, canvas, runs, approvals, LLM nodes, DLQ | **Stable — API frozen** 2026-06-10 (hub #1062) |
| `/agents` | AG-UI v0.1.x streaming chat, reasoning blocks, A2A flow canvas | **Stable API** (AG-UI v0.1.x types frozen 2026-06-06) |
| `/compute` | Computer Lab — a tmux-style tiling workspace over AgentCore microVM sessions: pane-kind registry, `ShellTerminal` (xterm.js, optional peer dep), fleet/tail/task hooks, `ComputeClient` transport seam, project cost centres; a lab whose panes the host holds (`view`), one per agent, and `AgentRunTree` | **In-flux** — transport seam settled, pane-kind registry open by design |
| `/voice` | The voice assistant's stage and bar, `VoiceWave` (dots along a moving wave that follow a voice) and `VoiceHoldButton` (hold to talk, by pointer or keyboard) | **In-flux** |
| `/observability` | Dashboard, events, metrics, node pages | **In-flux** — graduation-prepped v2.72.0; freezes when a real consumer and the distributed-core `ClusterDashboard` type exist |
| `/ingest` | Data-ingest UI primitives | **In-flux** |

## Realtime integrations under another install scope

`/integrations/realtime-modules` imports `@connorhoehn/realtime-modules/...` by
name, so an app that installed the library under a different scope (e.g.
`@connorhoehn/realtime-modules`) cannot load it. Use
`/integrations/realtime` and hand it the functions from your install:

```ts
import * as client from '@connorhoehn/realtime-modules/client';
import * as video from '@connorhoehn/realtime-modules/client/video';
import * as hangoutRooms from '@connorhoehn/realtime-modules/client/hangout-rooms';
import * as call from '@connorhoehn/realtime-modules/call';
import {
  createRealtimeIntegrations,
  WrappedChatPanel, // pure: props-driven, no injection needed
  adaptPresenceRoster,
} from '@connorhoehn/ui-components/integrations/realtime';

// Once, at module scope — each call mints new component identities.
export const rt = createRealtimeIntegrations({ ...client, ...video, ...hangoutRooms, ...call });
// rt.WrappedStreamStage, rt.WrappedLVSHangoutLayout, rt.WrappedHangoutRoomsList,
// rt.RealtimeCapabilityProvider, rt.conversationFeaturesFor, …
```

Or inject once for a tree with `<RealtimeIntegrationsProvider modules={…}>` and
read the bound set with `useRealtimeIntegrations()`. The bag
(`RealtimeClientModules`) is exactly `useCapabilities`, `useRoomOccupancy`,
`useLVSHangout`, `useLVSSubscriber`, `useLVSLiveHls`, `useLVSViewerCount` and
`lobbyForChannel`; props and test ids match the canonical entry's exports.
