// The slim band over a SessionTimeline: the whole session from left to right,
// a bar for each slice of it as tall as what happened there, coloured by kind,
// with a line where a phase begins and one at the recording's position. A
// press goes to that moment. It is a picture of the list below it, which does
// everything the band does by keyboard, so it is one image to a screen reader.

import { useMemo, type PointerEvent } from 'react';
import { cn } from '../../lib/cn';
import { toneVar } from '../shared/tones';
import { overviewBars, type SessionTimelineEntry, type SessionTimelineKind, type SessionTimelinePhase } from './sessionTimelineModel';

const BINS = 160;
const HEIGHT = 28;

export interface SessionOverviewBandProps {
  entries: readonly SessionTimelineEntry[];
  phases: readonly SessionTimelinePhase[];
  kinds: Readonly<Record<string, SessionTimelineKind>>;
  startAt: number;
  endAt: number;
  currentAt?: number;
  label: string;
  onPick: (at: number) => void;
  'data-testid'?: string;
}

export function SessionOverviewBand({ entries, phases, kinds, startAt, endAt, currentAt, label, onPick, 'data-testid': testId }: SessionOverviewBandProps) {
  const span = Math.max(1, endAt - startAt);
  const bars = useMemo(() => overviewBars(entries, kinds, startAt, endAt, BINS), [entries, kinds, startAt, endAt]);
  const x = (at: number) => Math.min(BINS, Math.max(0, ((at - startAt) / span) * BINS));
  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    if (box.width <= 0) return;
    onPick(startAt + Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * span);
  };

  return (
    <div role="img" aria-label={label} onPointerDown={pick} data-testid={testId} className={cn('relative h-7 w-full cursor-pointer overflow-hidden rounded bg-surface-inset')}>
      <svg className="block h-full w-full" viewBox={`0 0 ${BINS} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
        {phases.map((phase) => phase.startAt > startAt && (
          <line key={phase.id} x1={x(phase.startAt)} x2={x(phase.startAt)} y1={0} y2={HEIGHT} stroke="var(--color-border-emphasis)" vectorEffect="non-scaling-stroke" />
        ))}
        {bars.map(({ bin, parts }) => {
          let y = HEIGHT;
          return parts.map(({ tone, height }) => {
            const tall = height * (HEIGHT - 4);
            y -= tall;
            return <rect key={`${bin}-${tone}`} x={bin + 0.15} width={0.7} y={y} height={tall} fill={toneVar(tone)} />;
          });
        })}
        {currentAt !== undefined && (
          <line x1={x(currentAt)} x2={x(currentAt)} y1={0} y2={HEIGHT} stroke="var(--color-primary)" strokeWidth={2} vectorEffect="non-scaling-stroke" data-testid={testId && `${testId}-position`} />
        )}
      </svg>
    </div>
  );
}
