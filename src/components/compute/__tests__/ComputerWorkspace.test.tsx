import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ComputeProvider } from '../context/ComputeContext';
import { ComputerLab } from '../components/ComputerLab';
import { ComputerWorkspace } from '../components/ComputerWorkspace';
import { fixtureComputers, fixtureProjects, fixtureRuntimeStatus } from '../fixtures/computeFixture';
import type { ComputeClient } from '../lib/computeClient';

const client: ComputeClient = {
  getStatus: async () => fixtureRuntimeStatus,
  listComputers: async () => fixtureComputers,
  listProjects: async () => fixtureProjects,
  createComputer: async () => fixtureComputers[0]!,
  adoptComputer: async () => {},
  renameComputer: async () => {},
  removeComputer: async () => {},
  stopSession: async () => {},
  runTask: async () => {},
  runCommand: async () => {},
  getShellUrl: async () => ({ url: 'wss://example/shell' }),
  tail: (id: string) => ({ url: `/api/devbox/boxes/${id}/tail`, withCredentials: true, headers: {} }),
};

const wrap = (node: React.ReactNode) => (
  <ComputeProvider client={client} canManage useFixtures={false} pollIntervalMs={0}>{node}</ComputeProvider>
);

beforeEach(() => { globalThis.localStorage?.clear(); });

describe('ComputerWorkspace', () => {
  it('shows one computer: panes and the Nudge bar, no fleet rail, header or scope menu, at its own height', async () => {
    const target = fixtureComputers[1]!;
    render(wrap(<ComputerWorkspace computerId={target.id} />));
    const root = await screen.findByRole('region', { name: 'Computer Lab' });
    await waitFor(() => expect(root.textContent).toContain(target.label));
    expect(root.hasAttribute('data-single')).toBe(true);
    expect(root.className).toContain('h-[min(34rem,75vh)]');
    expect(root.className).not.toContain('h-full');
    expect(screen.queryByTestId('lab-fleet-rail')).toBeNull();
    expect(screen.queryByTestId('lab-header')).toBeNull();
    expect(screen.getByTestId('lab-instruction-bar')).toBeTruthy();
    expect(screen.getByTestId('lab-instruct-mode')).toBeTruthy();
    expect(screen.queryByTestId('lab-instruct-scope')).toBeNull();
  });

  it('takes a size', async () => {
    render(wrap(<ComputerWorkspace computerId={fixtureComputers[0]!.id} size="sm" />));
    const root = await screen.findByRole('region', { name: 'Computer Lab' });
    expect(root.className).toContain('h-[min(24rem,70vh)]');
  });

  it('leaves ComputerLab unchanged without single', async () => {
    render(wrap(<ComputerLab open variant="inline" appearance="workspace" onClose={() => {}} />));
    await screen.findByTestId('lab-fleet-rail');
    const root = screen.getByRole('region', { name: 'Computer Lab' });
    expect(root.hasAttribute('data-single')).toBe(false);
    expect(root.className).toContain('h-full');
    expect(screen.getByTestId('lab-header')).toBeTruthy();
    expect(screen.getByTestId('lab-instruct-scope')).toBeTruthy();
  });
});
