// The sheet the stories and tests open: who is on a delivery team, for how long
// and at what cost, with the mistakes a real one has.

import type { SheetColumn, SheetValue } from '../sheetTypes';
import { sheetState } from './localSheet';

export const TEAM_COLUMNS: SheetColumn[] = [
  { id: 'name', title: 'Name', type: 'text', width: 150 },
  { id: 'role', title: 'Role', type: 'choice', choices: ['Engineer', 'Designer', 'Analyst', 'Lead'], width: 120 },
  { id: 'days', title: 'Days a week', type: 'number', width: 110 },
  { id: 'rate', title: 'Day rate', type: 'number', width: 100 },
  { id: 'cost', title: 'Weekly at five days', type: 'number', width: 150, readOnly: true },
  { id: 'start', title: 'Start', type: 'date', width: 130 },
  { id: 'cleared', title: 'Cleared', type: 'check', width: 90 },
  { id: 'notes', title: 'Notes', type: 'text', width: 260 },
];

const COST = '=[Day rate] * 5';

const TEAM: SheetValue[][] = [
  ['Amara Osei', 'Lead', 5, 940, COST, '2026-01-12', true, 'Runs the Tuesday review'],
  ['Ben Hartley', 'Engineer', 5, 720, COST, '2026-01-12', true, ''],
  ['Chidi Okafor', 'Engineer', 4, 720, COST, '2026-02-02', false, 'Badge is with facilities'],
  ['Dana Whitlock', 'Analyst', 3, 610, COST, '2026-01-19', true, 'Fridays with the finance team'],
  ['Elif Demir', 'Designer', 'three', 680, COST, '2026-02-09', false, 'Days to confirm'],
  ['Farid Rahimi', 'Engineer', 5, 700, COST, '2026-01-26', true, ''],
  ['Grace Lindqvist', 'Tester', 5, 590, COST, '2026-03-02', false, 'Role is not on the rate card'],
  ['Hugo Marchetti', 'Engineer', 2, null, COST, 'next month', false, 'Waiting for a start date'],
  ['Ines Carvalho', 'Analyst', 5, 610, COST, '2026-01-12', true, ''],
  ['Jonas Weber', 'Designer', 4, 680, COST, '2026-02-16', true, 'Shared with the brand team until March'],
  ['Kavya Raman', 'Lead', 5, 960, COST, '2026-01-05', true, ''],
  ['Liam Foster', 'Engineer', 5, 700, COST, '2026-02-23', false, ''],
];

export const teamSheet = () => sheetState(TEAM_COLUMNS, TEAM);

/** The same team over and over, for scrolling: as many rows as a sheet may hold. */
export const longSheet = (rows = 5000) => sheetState(TEAM_COLUMNS, Array.from({ length: rows }, (_, at) => {
  const [name, ...rest] = TEAM[at % TEAM.length];
  return [`${name} ${Math.floor(at / TEAM.length) + 1}`, ...rest];
}));
