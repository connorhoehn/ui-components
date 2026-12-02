// src/integrations/realtime-modules/WrappedChatPanel.stories.tsx
//
// Demonstrates WrappedChatPanel wired to mocked useChat() + optional
// usePresence() hook returns from realtime-modules.

import type { Meta, StoryObj } from '@storybook/react-vite';
import { WrappedChatPanel } from './WrappedChatPanel';
import type { RMUseChatReturn, RMUsePresenceReturn } from './types';

const now = new Date().toISOString();
const past = (minAgo: number) =>
  new Date(Date.now() - minAgo * 60_000).toISOString();

const noop = () => {};

const baseChat: RMUseChatReturn = {
  messages: [],
  sendMessage: noop,
  loadHistory: noop,
};

const sampleMessages: RMUseChatReturn['messages'] = [
  {
    id: 'm1',
    clientId: 'client-alice',
    channel: 'general',
    message: 'Hey team, morning standup in 5?',
    metadata: { displayName: 'Alice' },
    timestamp: past(12),
  },
  {
    id: 'm2',
    clientId: 'client-bob',
    channel: 'general',
    message: "Works for me, I'll be there",
    metadata: { displayName: 'Bob' },
    timestamp: past(10),
  },
  {
    id: 'm3',
    clientId: 'client-carol',
    channel: 'general',
    message: 'Can we push it 10 minutes? Still on a call',
    metadata: { displayName: 'Carol' },
    timestamp: past(8),
  },
  {
    id: 'm4',
    clientId: 'client-alice',
    channel: 'general',
    message: 'Sure, 10:10 it is',
    metadata: { displayName: 'Alice' },
    timestamp: past(5),
  },
  {
    id: 'm5',
    clientId: 'client-dave',
    channel: 'general',
    message: 'Sounds good!',
    metadata: { displayName: 'Dave' },
    timestamp: past(1),
  },
];

// Presence roster where Carol is currently typing
const presenceWithTyping: RMUsePresenceReturn = {
  roster: [
    {
      clientId: 'client-carol',
      status: 'online',
      metadata: { displayName: 'Carol', isTyping: true },
      channels: ['general'],
      nodeId: 'node-1',
      timestamp: now,
      lastSeen: now,
      lastHeartbeat: Date.now(),
    },
  ],
  setStatus: noop,
  updateMetadata: noop,
};

const meta = {
  title: 'Integrations/WrappedChatPanel',
  component: WrappedChatPanel,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'ChatPanel pre-wired to a `useChat()` hook return from realtime-modules. ' +
          'Handles the `message`→`content` field rename and optionally derives ' +
          'typing indicators from a `usePresence()` roster.',
      },
    },
  },
} satisfies Meta<typeof WrappedChatPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    chat: baseChat,
  },
};

export const WithMessages: Story = {
  args: {
    chat: { ...baseChat, messages: sampleMessages },
  },
};

/** Edit/delete wired to the hook: own messages only, an edited marker and a deleted placeholder. */
export const EditAndDelete: Story = {
  args: {
    currentUserId: 'me',
    chat: {
      ...baseChat,
      editMessage: noop,
      deleteMessage: noop,
      messages: [
        { id: 'e1', clientId: 'c1', userId: 'me', channel: 'general', message: 'Mine: hover for Edit / Delete', metadata: { displayName: 'You' }, timestamp: past(6) },
        { id: 'e2', clientId: 'c2', userId: 'alice', channel: 'general', message: 'Alice: no controls on someone else\'s message', metadata: { displayName: 'Alice' }, timestamp: past(5) },
        { id: 'e3', clientId: 'c1', userId: 'me', channel: 'general', message: 'Fixed typo', metadata: { displayName: 'You' }, timestamp: past(4), editedAt: past(3) },
        { id: 'e4', clientId: 'c2', userId: 'alice', channel: 'general', message: '', metadata: { displayName: 'Alice', deleted: true }, timestamp: past(2), deletedAt: past(1) },
      ],
    },
  },
};

/**
 * A moderator's view: "Remove message" on other people's messages opens a
 * reason field in the row, and a removed message says who removed it and when.
 */
export const Moderation: Story = {
  args: {
    currentUserId: 'me',
    canRemoveMessage: (m) => m.userId !== 'me',
    onRemoveMessage: noop,
    moderatorNames: { me: 'You' },
    moderationReason: () => 'Reason: off topic',
    chat: {
      ...baseChat,
      messages: [
        { id: 'r1', clientId: 'c2', userId: 'alice', channel: 'general', message: 'Open the menu on this one for Remove message', metadata: { displayName: 'Alice' }, timestamp: past(6) },
        { id: 'r2', clientId: 'c3', userId: 'bea', channel: 'general', message: '', metadata: { displayName: 'Bea', deleted: true, moderation: { removedBy: 'me', removedAt: past(2) } }, timestamp: past(4), deletedAt: past(2) },
      ],
    },
  },
};

/**
 * The panel at its narrow width (320px), since 2.554.1: open the menu on
 * Alice's message and choose Remove message. The toolbar closes and the
 * reason field with Remove and Cancel fits inside the row.
 */
export const ModerationNarrow: Story = {
  ...Moderation,
  decorators: [(Story) => <div className="h-[480px] w-[320px]"><Story /></div>],
};

export const WithTypingFromPresence: Story = {
  name: 'With typing indicator (presence-derived)',
  args: {
    chat: { ...baseChat, messages: sampleMessages },
    presence: presenceWithTyping,
  },
};

export const WithTypingOverride: Story = {
  name: 'With typing indicator (manual override)',
  args: {
    chat: { ...baseChat, messages: sampleMessages },
    typingUsers: ['Alice', 'Bob'],
  },
};

export const Disabled: Story = {
  args: {
    chat: baseChat,
    disabled: true,
  },
};
