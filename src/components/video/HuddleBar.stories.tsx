import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../ui/Button';
import { ChatIcon } from '../ui/Icons';
import { Inline } from '../ui/Stack';
import { PresenceDot } from '../shared/PresenceDot';
import { T } from '../shared/Text';
import { HuddleBar } from './HuddleBar';
import { MeetingHandIcon, MeetingReactIcon, MeetingRoomsIcon } from './MeetingIcons';
import { ReactionPicker } from './ReactionOverlay';

const meta = {
  title: 'Video/HuddleBar',
  component: HuddleBar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof HuddleBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A shell footer's left group, so the bar's type can be compared against it. */
function FooterRow({ children }: { children: React.ReactNode }) {
  return (
    <Inline gap="md" align="center" justify="between" wrap={false} className="min-h-11 border-t border-border bg-surface px-4 py-1">
      <Inline gap="sm" align="center" wrap={false}>
        <Button variant="ghost" size="sm"><Inline gap="xs" align="center" wrap={false}><ChatIcon size={16} />Messages</Inline></Button>
        <PresenceDot state="offline" pulse={false} size="sm" />
        <T size="xs" tone="secondary">0 online</T>
      </Inline>
      {children}
    </Inline>
  );
}

/** Idle beside the footer's left group: one row, one size, one weight scale. */
export const IdleInFooter: Story = {
  args: { name: 'No huddle here', phase: 'idle', onStart: () => {}, onToggleChat: () => {}, chatLabel: 'Message', className: 'min-w-0 flex-1 border-l border-border' },
  render: (args) => <FooterRow><HuddleBar {...args} /></FooterRow>,
};

export const LiveInFooter: Story = {
  args: { name: 'Standup huddle', phase: 'live', startedAt: Date.now() - 125000, participantCount: 3, onToggleChat: () => {}, onLeave: () => {}, className: 'min-w-0 flex-1 border-l border-border' },
  render: (args) => <FooterRow><HuddleBar {...args} /></FooterRow>,
};

/**
 * A live huddle that is also a meeting (2.475.0): Raise (pressed, second in
 * line), React (opens the picker) and Rooms (two rooms open) from the same
 * items `meetingToolbarItems` builds for `MeetingToolbar`.
 */
export const LiveWithMeeting: Story = {
  args: {
    name: 'Design review',
    phase: 'live',
    startedAt: Date.now() - 754000,
    participantCount: 9,
    onToggleChat: () => {},
    onLeave: () => {},
    className: 'min-w-0 flex-1 border-l border-border',
    meetingItems: [
      { id: 'raise', label: 'Lower', title: 'Lower your hand (2 in line)', icon: <MeetingHandIcon />, pressed: true, onClick: () => {} },
      { id: 'react', label: 'React', icon: <MeetingReactIcon />, popoverLabel: 'Send a reaction', popover: (close) => <ReactionPicker tone="surface" onReact={() => close()} /> },
      { id: 'rooms', label: 'Rooms', icon: <MeetingRoomsIcon />, badge: 2, onClick: () => {} },
    ],
  },
  render: (args) => <FooterRow><HuddleBar {...args} /></FooterRow>,
};


/**
 * A huddle is live on this page and you are not in it (2.480.0): "Standup
 * huddle live · 4 joined", who is there, and Join in place of Huddle.
 */
export const JoinableInFooter: Story = {
  args: {
    name: 'Standup',
    phase: 'joinable',
    liveParticipants: [
      { id: 'u-1', displayName: 'Mara Ortiz' },
      { id: 'u-2', displayName: 'Theo Park' },
      { id: 'u-3', displayName: 'Ana Lee' },
      { id: 'u-4', displayName: 'Ben Cho' },
    ],
    onJoin: () => {},
    onToggleChat: () => {},
    className: 'min-w-0 flex-1 border-l border-border',
  },
  render: (args) => <FooterRow><HuddleBar {...args} /></FooterRow>,
};

/**
 * One row at any width (2.543.0): drag the frame narrower and the host's
 * `actions` move into the More menu in priority order, then the meeting
 * items, then chat; microphone, camera and Leave stay, and the name is cut
 * to an ellipsis with the whole name as its tooltip.
 */
export const Overflow: Story = {
  args: {
    name: 'System design with Mateo Álvarez',
    startedAt: Date.now() - 45_000,
    participantCount: 2,
    mic: { on: true, onToggle: () => {} },
    camera: { on: true, onToggle: () => {} },
    onToggleChat: () => {},
    chatLabel: 'Message',
    onLeave: () => {},
    actions: [
      { id: 'time', priority: 55, node: <T size="xs" tone="secondary" className="whitespace-nowrap">60 min left</T>, fact: '60 min left' },
      { id: 'intro', priority: 20, node: <Button variant="secondary" size="sm">Introduce Milo</Button>, menu: { label: 'Introduce Milo', onSelect: () => {} } },
      { id: 'end', priority: 80, node: <Button variant="secondary" size="sm">End interview</Button>, menu: { label: 'End interview', onSelect: () => {} } },
    ],
    className: 'min-w-0 flex-1 border-l border-border',
  },
  render: (args) => (
    <Inline gap="none" wrap={false} className="max-w-[640px] resize-x overflow-hidden border border-border">
      <HuddleBar {...args} />
    </Inline>
  ),
};

/** Calls are off here (2.553.0): a notice on the row, Start disabled with it as its reason. A string is the host's own (guest-safe) words. */
export const CallsOff: Story = {
  args: { name: 'Interview', phase: 'idle', onStart: () => {}, startLabel: 'Join the call', callsOff: 'The video call cannot open right now', className: 'min-w-0 flex-1 border-l border-border' },
};
