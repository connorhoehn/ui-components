// 2.554.0 — a host's own noun for a kind, and "1 event at", not "1 events at".
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WorkNode } from '../WorkNode';
import { WorkKindLegend } from '../WorkKindLegend';
import { WorkTimeWindow } from '../WorkTimeWindow';
import { WorkKindLabelsContext } from '../workKinds';
import type { WorkActivityPresentation, WorkGraphNodeData } from '../types';

afterEach(cleanup);

const project: WorkGraphNodeData = {
  id: 'p1', kind: 'project', title: 'Vendor review', status: 'running', disclosure: 'summary',
  updatedAt: '2026-09-19T15:00:00.000Z', capabilities: [],
} as WorkGraphNodeData;

describe('work graph kind labels', () => {
  it('a card names its kind with the host noun inside WorkGraph kindLabels', () => {
    render(<WorkKindLabelsContext.Provider value={{ project: 'Assessment' }}><WorkNode node={project} /></WorkKindLabelsContext.Provider>);
    expect(screen.getByRole('group', { name: 'Assessment: Vendor review' })).toBeInTheDocument();
  });
  it('without an override the card keeps "Project"', () => {
    render(<WorkNode node={project} />);
    expect(screen.getByRole('group', { name: 'Project: Vendor review' })).toBeInTheDocument();
  });
  it('the legend takes kindLabels directly', () => {
    render(<WorkKindLegend nodes={[{ kind: 'project' }]} edges={[]} kindLabels={{ project: 'Assessment' }} />);
    expect(screen.getByLabelText('1 Assessment')).toBeInTheDocument();
  });
});

describe('timeline event count', () => {
  const start = Date.parse('2026-09-20T12:00:00Z');
  const end = start + 105 * 60_000;
  it('says "1 event at" and "3 events at"', () => {
    const activity = {
      efforts: [], mode: 'split', window: { start, end, following: true }, bounds: { start, end }, now: end, temporalMode: 'recent',
      view: { focusedEffortId: null, expandedSourceEfforts: [], canvasInitialized: true },
      onWindowChange: vi.fn(), onViewChange: vi.fn(),
      events: [{ at: start + 10 * 60_000, count: 1 }, { at: start + 50 * 60_000, count: 3 }],
    } as unknown as WorkActivityPresentation;
    render(<WorkTimeWindow activity={activity} />);
    expect(screen.getByLabelText(/^1 event at /)).toBeInTheDocument();
    expect(screen.getByLabelText(/^3 events at /)).toBeInTheDocument();
  });
});
