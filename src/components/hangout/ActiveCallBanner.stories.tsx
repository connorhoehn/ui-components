import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActiveCallBanner } from './ActiveCallBanner';

const meta = {
    title: 'Hangout/ActiveCallBanner',
    component: ActiveCallBanner,
    tags: ['autodocs'],
} satisfies Meta<typeof ActiveCallBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};
const people = [
    { userId: 'u-vera', name: 'Vera Green' },
    { userId: 'u-hank', name: 'Hank Anderson' },
    { userId: 'u-mira', name: 'Mira Patel' },
];

/** A running call: the faces with the names beside them (2.552.0). */
export const NamesBesideFaces: Story = {
    args: { open: true, onJoin: noop, onDismiss: noop, lobbyLabel: 'Auth Migration', elapsedMs: 312_000, participants: people },
};

/** The host's own wording for who is there. */
export const CustomLabel: Story = {
    args: { ...NamesBesideFaces.args, participants: people.slice(0, 2), participantCount: 6, participantsLabel: 'Vera, Hank and 4 more from Platform' },
};

/** Join is off here, and the banner says why (2.552.0). */
export const JoinDisabled: Story = {
    args: { ...NamesBesideFaces.args, joinDisabledReason: 'Calls are off in this environment' },
};
