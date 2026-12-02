import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PageHeader } from './PageHeader';
import { Button } from '../ui/Button';

const meta = {
  title: 'Shared/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    title: 'Projects',
  },
};

/** The title edits in place: click it, Enter saves, Escape cancels (since 2.554.0). */
export const EditableTitle: Story = {
  args: { title: 'Billing revamp' },
  render: (args) => {
    const [title, setTitle] = useState(args.title);
    return <PageHeader {...args} title={title} onTitleChange={setTitle} badge={<span className="text-xs text-text-secondary">Active</span>} />;
  },
};

/**
 * A long editable title beside three actions at 1440px and 1280px (since
 * 2.554.1): it lays out exactly like the read-only title above it, in full,
 * with the actions on the same row.
 */
export const EditableTitleWide: Story = {
  args: { title: 'Design System API Reference and Migration Notes' },
  render: (args) => {
    const [title, setTitle] = useState(args.title);
    const actions = (
      <>
        <Button variant="secondary" size="sm">Share</Button>
        <Button variant="secondary" size="sm">Export</Button>
        <Button variant="primary" size="sm">New version</Button>
      </>
    );
    return (
      <div className="flex flex-col gap-8">
        {(['w-[1440px]', 'w-[1280px]'] as const).map((w) => (
          <div key={w} className={`${w} flex flex-col gap-4`}>
            <PageHeader {...args} density="compact" title={title} actions={actions} data-testid={`ro-${w}`} />
            <PageHeader {...args} density="compact" title={title} onTitleChange={setTitle} actions={actions} data-testid={`edit-${w}`} />
          </div>
        ))}
      </div>
    );
  },
};

export const WithDescription: Story = {
  args: {
    title: 'Projects',
    description: 'Manage and monitor all your active projects.',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Projects',
    description: 'Manage and monitor all your active projects.',
    actions: (
      <>
        <Button variant="secondary" size="sm">Import</Button>
        <Button variant="primary" size="sm">New project</Button>
      </>
    ),
  },
};

export const WithBack: Story = {
  args: {
    title: 'Project Details',
    description: 'Apollo — production deployment pipeline',
    back: { label: 'Back to Projects', to: '/projects' },
  },
};

export const WithBadge: Story = {
  args: {
    title: 'Pipeline Runs',
    badge: (
      <span className="rounded-full border border-success-border bg-success-bg px-2 py-0.5 text-[11px] font-semibold text-success-fg">
        LIVE
      </span>
    ),
    actions: <Button variant="ghost" size="sm">Refresh</Button>,
  },
};

/** A header inside an existing record page preserves the application outline. */
export const Embedded: Story = { args: { title: 'Documents & files', as: 'h2', description: 'Documents belonging to this team.' } };
