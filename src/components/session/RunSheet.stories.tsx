import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CheckpointList } from './CheckpointList';
import { ReleaseControl } from './ReleaseControl';
import { RunSheet, type RunSheetRow, type VisitStatus } from './RunSheet';
import { VisitorCard } from './VisitorCard';

// A simulated round: a first version, a release, and the tester who ran it.

const MIN = 60_000;
const LEAH = { id: 'leah', name: 'Leah Boateng', role: 'Product manager' };
const ARUN = { id: 'arun', name: 'Arun Pillai', role: 'Tester' };
const KATH = { id: 'kath', name: 'Kath Brennan', role: 'Operations' };
const REASON = 'He ran version 1 on this week’s mail';
const POINTS = [{ id: 'numbers', text: 'What it did, in numbers', made: true }, { id: 'lost', text: 'One real email it threw away', made: false }, { id: 'why', text: 'What does the candidate make of it?', made: false }];

const meta: Meta<typeof RunSheet> = { title: 'Session/RunSheet', component: RunSheet };
export default meta;

function Round({ card = false }: { card?: boolean }) {
  const [met, setMet] = useState(false);
  const [arun, setArun] = useState<VisitStatus>('waiting');
  const rows: RunSheetRow[] = [
    { id: 'meet', title: 'Meet the team', atMs: 0, state: met ? 'done' : 'now', people: [LEAH, ARUN, KATH], ...(met ? { word: 'Introduced' } : { action: { label: 'Introduce the team', onPress: () => setMet(true) } }) },
    { id: 'first', title: 'First version', atMs: 3 * MIN, state: 'done' },
    { id: 'release-1', title: 'Release 1', atMs: 12 * MIN, state: 'done', figures: [{ label: 'Caught', value: 142 }, { label: 'Missed', value: 19 }, { label: 'Lost', value: 7, tone: 'danger' }] },
    { id: 'testing', title: 'Testing', atMs: 14 * MIN, state: 'now', visit: { id: 'arun-tried', visitor: ARUN, status: arun, reason: REASON, points: POINTS, required: true } },
    { id: 'live', title: 'Going live', atMs: 38 * MIN, state: 'next', visit: { id: 'kath-deploys', visitor: KATH, status: 'pending', points: [{ id: 'where', text: 'Two ways to run it', made: false }] } },
  ];
  const acts = { onLetIn: () => setArun('in'), onLater: () => setArun('pending'), onThank: () => setArun('left'), onSteer: () => undefined };
  return (
    <>
      <RunSheet rows={rows} elapsedMs={14 * MIN} totalMs={60 * MIN} {...acts} onSkip={() => setArun('skipped')} laterTitle="Asks again in 2 minutes" className="rounded-md border border-border" />
      {card && <VisitorCard visitor={arun === 'waiting' || arun === 'in' ? { ...ARUN, state: arun } : null} reason={REASON} points={POINTS} {...acts} defaultPosition="bottom-right" />}
    </>
  );
}

export const AtTheDoor: StoryObj = { render: () => <Round /> };
export const BesideACall: StoryObj = { render: () => <div className="w-[380px]"><Round /></div> };
export const WithTheCard: StoryObj = { render: () => <Round card /> };
export const Release: StoryObj = {
  render: () => (
    <div className="@container flex flex-col items-end gap-3">
      <ReleaseControl state="none" onRelease={() => undefined} />
      <ReleaseControl state="running" version="version 1" onRelease={() => undefined} />
      <ReleaseControl state="out" version="Version 1, 14:32" onRelease={() => undefined} />
      <ReleaseControl state="refused" version="Version 2" problem="is_spam is not defined" onRelease={() => undefined} />
    </div>
  ),
};
export const Afterwards: StoryObj = {
  render: () => <CheckpointList answeredBy="Sam" checkpoints={[
    { id: 'testing', title: 'Testing', visitor: ARUN, time: '14:02', points: POINTS, answers: [{ id: 'a', time: '14:40', text: 'I would look at what those seven have in common first.', onOpen: () => undefined }] },
    { id: 'live', title: 'Going live', visitor: KATH, missed: 'Skipped', points: [{ id: 'where', text: 'Two ways to run it', made: false }], answers: [] },
  ]} />,
};
