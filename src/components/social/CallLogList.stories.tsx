import type { Meta, StoryObj } from '@storybook/react-vite';
import { CallLogList, type CallLogEntry } from './CallLogList';

const meta = {
    title: 'Social/CallLogList',
    component: CallLogList,
    tags: ['autodocs'],
} satisfies Meta<typeof CallLogList>;

export default meta;
type Story = StoryObj<typeof meta>;

const rows: CallLogEntry[] = [
    { id: 'c-4', who: 'Auth Migration', direction: 'Room', outcome: 'Live now', missed: false, startedAt: '2026-11-30T15:02:00Z', duration: '12m', live: true },
    { id: 'c-3', who: 'Mira Patel', direction: 'Incoming', outcome: 'Missed', missed: true, startedAt: '2026-11-30T11:40:00Z', duration: '0s' },
    { id: 'c-2', who: 'Hank Anderson', direction: 'Outgoing', outcome: 'Answered', missed: false, startedAt: '2026-11-29T16:05:00Z', duration: '4m 12s' },
    { id: 'c-1', who: 'Vera Green', direction: 'Incoming', outcome: 'Declined', missed: false, startedAt: '2026-11-28T09:20:00Z', duration: '0s' },
];

/** A running call's row takes the live tone (2.552.0); every row carries `call-log-row-<id>`. */
export const WithLiveCall: Story = {
    args: { rows, onCallBack: () => {}, callBackLabel: (r) => (r.live ? 'Join' : 'Call back') },
};
