import { render, screen, act } from '@testing-library/react';
import { useMemo } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { CommandPalette, CommandPaletteProvider, useCommandPalette, useRegisterCommands, type Command } from '../CommandPalette';

class ResizeObserverMock { observe() {} unobserve() {} disconnect() {} }
if (typeof globalThis.ResizeObserver === 'undefined') {
  (globalThis as unknown as { ResizeObserver: typeof ResizeObserverMock }).ResizeObserver = ResizeObserverMock;
}
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function scrollIntoView() {};
}

let controller: ReturnType<typeof useCommandPalette> | undefined;
function Probe() { controller = useCommandPalette(); return null; }

function Page({ ids }: { ids: string[] }) {
  const commands = useMemo<Command[]>(() => ids.map((id) => ({ id, label: `Do ${id}`, run: vi.fn() })), [ids.join(',')]);
  useRegisterCommands(commands);
  return null;
}

function Host({ ids, show = true }: { ids: string[]; show?: boolean }) {
  return (
    <CommandPaletteProvider>
      <CommandPalette />
      {show && <Page ids={ids} />}
      <Probe />
    </CommandPaletteProvider>
  );
}

describe('useRegisterCommands', () => {
  it('registers every command in the list, drops a removed one, and clears all on unmount', async () => {
    const { rerender } = render(<Host ids={['a', 'b', 'c']} />);
    act(() => controller!.open());
    for (const id of ['a', 'b', 'c']) expect(await screen.findByTestId(`command-palette-item-${id}`)).toBeInTheDocument();
    rerender(<Host ids={['a', 'c']} />);
    expect(screen.queryByTestId('command-palette-item-b')).toBeNull();
    expect(screen.getByTestId('command-palette-item-c')).toBeInTheDocument();
    rerender(<Host ids={['a', 'c']} show={false} />);
    expect(screen.queryByTestId('command-palette-item-a')).toBeNull();
    expect(screen.queryByTestId('command-palette-item-c')).toBeNull();
  });
});
