import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ActivityIcon, BotIcon, CodeIcon, DocumentIcon, EditIcon, EyeIcon, WarningIcon } from '../ui/Icons';
import { CodeBlock } from '../shared/CodeBlock';
import {
  SessionTimeline,
  type SessionTimelineActor,
  type SessionTimelineEntry,
  type SessionTimelineKind,
  type SessionTimelinePhase,
  type SessionTimelineProps,
} from './SessionTimeline';

// The record of a working session: two people, an agent and the scene's own
// events. The registry of kinds lives here, with the host, as it would in an app.

const KINDS: Record<string, SessionTimelineKind> = {
  edit: { label: 'Edit', plural: 'edits', icon: <EditIcon /> },
  focus: { label: 'Opened', icon: <EyeIcon /> },
  run: { label: 'Run', plural: 'runs', icon: <CodeIcon />, tone: 'success' },
  failure: { label: 'Failed run', icon: <WarningIcon />, tone: 'danger' },
  prompt: { label: 'Prompt', icon: <BotIcon />, tone: 'accent' },
  event: { label: 'Event', icon: <ActivityIcon />, tone: 'info' },
  file: { label: 'File', icon: <DocumentIcon />, tone: 'info' },
};
const ACTORS: SessionTimelineActor[] = [
  { id: 'sam', name: 'Sam Okoro' },
  { id: 'lee', name: 'Lee Marsh' },
  { id: 'agent', name: 'Build agent' },
  { id: 'scene', name: 'Scenario' },
];

const MIN = 60_000;
const START = Date.UTC(2026, 0, 12, 14, 0);
const PHASES: SessionTimelinePhase[] = [
  { id: 'brief', title: 'Reading the brief', startAt: START },
  { id: 'data', title: 'Checking the data', startAt: START + 8 * MIN },
  { id: 'plan', title: 'Building the plan', startAt: START + 22 * MIN },
  { id: 'show', title: 'Presenting', startAt: START + 48 * MIN },
];

/** A made-up but steady session: the same entries every time the story opens. */
function session(size: number): SessionTimelineEntry[] {
  const fixed: Omit<SessionTimelineEntry, 'id'>[] = [
    { at: START, actorId: 'scene', kind: 'event', summary: 'Dana welcomes everyone and asks who is here' },
    { at: START + 1.2 * MIN, actorId: 'sam', kind: 'focus', summary: 'Opened the brief' },
    { at: START + 4 * MIN, actorId: 'scene', kind: 'file', summary: 'The team list arrived, 94 rows' },
    { at: START + 9 * MIN, actorId: 'sam', kind: 'prompt', summary: 'Which teams in the brief are missing from the list?' },
    { at: START + 9.5 * MIN, actorId: 'agent', kind: 'failure', summary: 'Could not read the region column: it holds two spellings of North' },
    { at: START + 24 * MIN, actorId: 'scene', kind: 'event', summary: 'Steering moved to tomorrow at 2 pm' },
    { at: START + 25 * MIN, actorId: 'sam', kind: 'focus', summary: 'Went back to the brief' },
    { at: START + 31 * MIN, actorId: 'lee', kind: 'prompt', summary: 'Draft one page for people who have not seen the program' },
    { at: START + 49 * MIN, actorId: 'sam', kind: 'focus', summary: 'Opened the first page to present it' },
  ];
  const bursts = Math.ceil((size - fixed.length) / 10);
  const filler = Array.from({ length: size - fixed.length }, (_, i) => {
    const burst = Math.floor(i / 10);
    const actorId = (['sam', 'sam', 'lee', 'agent'] as const)[burst % 4]!;
    const at = START + 6 * MIN + ((burst + 0.05 * (i % 10)) / bursts) * 50 * MIN;
    return actorId === 'agent'
      ? { at, actorId, kind: 'run', summary: `Counted the teams by region, pass ${(i % 10) + 1}` }
      : { at, actorId, kind: 'edit', summary: `Changed Headcount in row ${(i * 7) % 94 + 1} to ${20 + ((i * 13) % 60)}` };
  });
  return [...fixed, ...filler].sort((a, b) => a.at - b.at).map((entry, i) => ({ ...entry, id: `e${i}` }));
}

const SHORT = session(180);
const LONG = session(2_000);

function WithRecording(props: Partial<SessionTimelineProps> & { width: string; linkedId?: string }) {
  const { width, linkedId, ...rest } = props;
  const [selectedId, setSelectedId] = useState<string | null>(linkedId ?? null);
  const [at, setAt] = useState(START + 23 * MIN);
  return (
    <div className={`h-[640px] overflow-hidden rounded-lg border border-border ${width}`}>
      <SessionTimeline
        entries={SHORT}
        actors={ACTORS}
        kinds={KINDS}
        phases={PHASES}
        startAt={START}
        endAt={START + 58 * MIN}
        currentAt={at}
        onSeek={setAt}
        selectedId={selectedId}
        onSelect={(entry) => setSelectedId(entry?.id ?? null)}
        renderDetail={(entry) => entry.kind === 'failure' && <CodeBlock language="text" code={"ValueError: region\n  'North' 31 rows\n  'NORTH ' 4 rows"} />}
        {...rest}
      />
    </div>
  );
}

const meta = {
  title: 'Session/SessionTimeline',
  component: SessionTimeline,
  tags: ['autodocs'],
  args: { entries: SHORT, actors: ACTORS, kinds: KINDS, startAt: START },
  render: () => <WithRecording width="w-[820px]" />,
} satisfies Meta<typeof SessionTimeline>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Phases, folded stretches, the band, and a recording that follows a press on any time. */
export const Session: Story = {};
/** An entry chosen by the host (a link to evidence): brought into view, its detail under the list. */
export const LinkedEntry: Story = {
  render: () => <WithRecording width="w-[820px]" linkedId={SHORT.find((entry) => entry.kind === 'failure')!.id} />,
};
/** Two thousand entries: only the lines in view are drawn. */
export const TwoThousandEntries: Story = { render: () => <WithRecording width="w-[820px]" entries={LONG} /> };
/** In a side pane, with no recording: times are plain text. */
export const Narrow: Story = { render: () => <WithRecording width="w-[360px]" onSeek={undefined} currentAt={undefined} /> };
