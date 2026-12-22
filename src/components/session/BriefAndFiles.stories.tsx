// A brief to read and a list of files that grows while people work. There is no
// component for this: MarkdownView reads, GroupedList lists, FileKindMark says
// what each file is, a StatusDot marks one that has not been opened, and a
// LiveRegion says that one arrived. This story is the recipe.

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { FileKindMark, type FileKind } from '../shared/FileKindMark';
import { GroupedList } from '../shared/GroupedList';
import LiveRegion from '../shared/LiveRegion';
import { MarkdownView } from '../shared/MarkdownView';
import { StatusDot } from '../shared/StatusDot';

interface WorkingFile {
  id: string;
  title: string;
  kind: FileKind;
  /** Where it came from; a file that was there from the start has no sender. */
  from?: string;
  markdown: string;
}

const START: WorkingFile[] = [
  {
    id: 'brief',
    title: 'Brief',
    kind: 'page',
    markdown: `# Depot move

Ninety-two teams move to the new scheduling system by the end of March. You have the team list and two people who know how the last move went.

## By the end of the hour

1. A schedule that keeps every depot staffed.
2. The three risks you would raise first.
3. One paragraph for the people who have to move.

## What we know

- North and West share a loading bay, so they cannot move in the same week.
- The night crew has asked twice for a date and has not had one.
- Training takes half a day per team.
`,
  },
  { id: 'teams', title: 'teams.csv', kind: 'sheet', markdown: '| Team | Region | Headcount |\n| --- | --- | --- |\n| Depot North 1 | North | 14 |\n| Depot North 2 | NORTH | 9 |\n| Depot West 1 | West | 22 |' },
];
const LATER: WorkingFile[] = [
  { id: 'mail', title: 'Night crew message.md', kind: 'page', from: 'Dana Ruiz', markdown: 'Three of us leave at six. If training is in the afternoon we lose the day after as well. Can it be a morning?' },
  { id: 'load', title: 'Loading bay use.ipynb', kind: 'notebook', from: 'Dana Ruiz', markdown: 'The bay is full from **7 to 9** and half empty after noon.' },
];

function BriefAndFiles({ arrived }: { arrived: number }) {
  const [here, setHere] = useState(arrived);
  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set(START.map((file) => file.id)));
  const [currentId, setCurrentId] = useState('brief');
  useEffect(() => {
    if (here >= LATER.length) return undefined;
    const timer = setTimeout(() => setHere(here + 1), 4000);
    return () => clearTimeout(timer);
  }, [here]);

  const files = [...START, ...LATER.slice(0, here)];
  const current = files.find((file) => file.id === currentId) ?? START[0]!;
  const newest = LATER[here - 1];
  const open = (id: string) => {
    setCurrentId(id);
    setOpened((ids) => new Set(ids).add(id));
  };

  return (
    <div className="flex h-[560px] w-[860px] overflow-hidden rounded-lg border border-border bg-surface">
      <article aria-label={current.title} className="min-w-0 flex-1 overflow-y-auto px-6 py-5">
        <MarkdownView markdown={current.markdown} headingOffset={1} />
      </article>
      <div className="w-72 shrink-0 overflow-y-auto border-l border-border p-3">
        <GroupedList
          size="sm"
          rowStyle="plain"
          groupHeading="label"
          hideEmptyGroups
          currentId={currentId}
          groups={[{ id: 'start', title: 'To start with' }, { id: 'later', title: 'Arrived since' }]}
          rows={files.map((file) => {
            const isNew = !opened.has(file.id);
            return {
              id: file.id,
              groupId: file.from ? 'later' : 'start',
              title: file.title,
              ariaLabel: isNew ? `${file.title}, new` : undefined,
              icon: <FileKindMark kind={file.kind} />,
              subline: file.from && `From ${file.from}`,
              trailing: isNew && <StatusDot color="var(--color-primary)" title="New" />,
            };
          })}
          onOpenRow={(row) => open(row.id)}
        />
      </div>
      <LiveRegion message={newest ? `${newest.title} arrived from ${newest.from}` : ''} />
    </div>
  );
}

const meta = {
  title: 'Session/Brief and files',
  component: GroupedList,
  tags: ['autodocs'],
  args: { groups: [], rows: [] },
} satisfies Meta<typeof GroupedList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Two files arrive while you read. Opening one clears its mark. */
export const FilesArrive: Story = { render: () => <BriefAndFiles arrived={0} /> };
/** Both here, neither opened. */
export const TwoNew: Story = { render: () => <BriefAndFiles arrived={2} /> };
