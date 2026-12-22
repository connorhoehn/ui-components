import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../ui/Button';
import toolPage from './__fixtures__/embedded-tool.xhtml?url&no-inline';
import { EmbeddedToolFrame, type EmbeddedToolStatus } from './EmbeddedToolFrame';

const MESSAGES: Record<EmbeddedToolStatus, string | undefined> = {
  starting: 'This takes about 20 seconds the first time.',
  ready: undefined,
  lost: 'What you have open is still here and comes back with the connection.',
  stopped: 'It was idle for an hour. Your files are saved.',
};

function Tool({ initial }: { initial: EmbeddedToolStatus }) {
  const [status, setStatus] = useState(initial);
  return (
    <div className="h-[520px] w-[760px] overflow-hidden rounded-lg border border-border">
      <EmbeddedToolFrame
        title="Notebook"
        src={toolPage}
        status={status}
        message={MESSAGES[status]}
        onRetry={() => setStatus('ready')}
        onStart={() => { setStatus('starting'); setTimeout(() => setStatus('ready'), 1500); }}
        allow={['clipboard-write']}
        actions={status === 'ready' && (
          <>
            <Button size="sm" variant="ghost" onClick={() => setStatus('lost')}>Drop the connection</Button>
            <Button size="sm" variant="ghost" onClick={() => setStatus('stopped')}>Stop</Button>
          </>
        )}
      />
    </div>
  );
}

const meta = {
  title: 'Shared/EmbeddedToolFrame',
  component: EmbeddedToolFrame,
  tags: ['autodocs'],
  args: { title: 'Notebook', src: toolPage, status: 'ready' },
  render: () => <Tool initial="ready" />,
} satisfies Meta<typeof EmbeddedToolFrame>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Edit the cell, drop the connection, try again: the frame was never reloaded. */
export const Ready: Story = {};
export const Starting: Story = { render: () => <Tool initial="starting" /> };
export const LostConnection: Story = { render: () => <Tool initial="lost" /> };
export const Stopped: Story = { render: () => <Tool initial="stopped" /> };
