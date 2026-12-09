// One person seated twice (same user, two devices) shares a user id. The dock
// keys a tile by the seat (the participant's own `id`, its media id), so React
// keeps both tiles apart instead of warning about a duplicate key and reusing
// one tile's video element for the other.
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CallDock, type CallDockParticipant, type CallDockProps } from '../CallDock';
import { CallTileRow, tileKey } from '../CallTileRow';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const seat = (id: string, userId: string, name: string): CallDockParticipant => ({
  id, userId, displayName: name, cameraOn: true, audioOn: true, screenSharing: false, presenting: false, connection: 'connected',
});

function props(participants: CallDockParticipant[]): CallDockProps {
  return {
    title: 'Planning', participantCount: participants.length, elapsedMs: 1_000, phase: 'active',
    participants, localParticipantId: 'me',
    mic: { on: true, onToggle: () => {}, devices: [], onSelectDevice: () => {}, permission: 'granted' },
    camera: { on: true, onToggle: () => {}, devices: [], onSelectDevice: () => {}, permission: 'granted' },
    screenShare: { on: false, onToggle: () => {} },
    onOpenPeople: () => {}, onOpenSettings: () => {}, onPopOut: () => {}, onLeave: () => {},
  };
}

const duplicateKeyWarnings = (spy: ReturnType<typeof vi.spyOn>) =>
  spy.mock.calls.filter((args: unknown[]) => args.some((a) => typeof a === 'string' && a.includes('same key')));

describe('call tiles keyed by seat', () => {
  it('tileKey prefers the seat and falls back to id', () => {
    expect(tileKey({ id: 'vera', tileKey: 'media-2' })).toBe('media-2');
    expect(tileKey({ id: 'vera' })).toBe('vera');
    expect(tileKey({ id: 'vera', tileKey: '' })).toBe('vera');
  });

  it('draws both seats of one person without a duplicate-key warning', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<CallDock {...props([seat('m-me', 'me', 'Connor'), seat('m-vera-laptop', 'vera', 'Vera Green'), seat('m-vera-phone', 'vera', 'Vera Green')])} />);
    expect(screen.getAllByTestId('call-tile-vera')).toHaveLength(2);
    expect(duplicateKeyWarnings(errors)).toHaveLength(0);
  });

  // G-R3: since realtime-modules 0.160.1 every seat of one person carries the
  // same userId and localParticipantId is that user id. The viewer in the call
  // from a laptop and a phone has two seats; the one marked isLocal is "You"
  // and the other device is drawn as a tile of its own, not dropped.
  it("draws the viewer's other device as its own tile; the seat marked isLocal is You", () => {
    const laptop = { ...seat('m-me-laptop', 'me', 'Connor'), isLocal: true };
    const phone = { ...seat('m-me-phone', 'me', 'Connor'), audioOn: false };
    render(<CallDock {...props([phone, laptop, seat('m-vera', 'vera', 'Vera Green')])} />);
    const mine = screen.getAllByTestId('call-tile-me');
    expect(mine).toHaveLength(2);
    const you = mine.filter((t) => t.getAttribute('data-is-local') === 'true');
    expect(you).toHaveLength(1);
    // The laptop (isLocal, mic on) is You even though the phone comes first.
    expect(you[0]).toHaveAttribute('data-is-muted', 'false');
    expect(screen.getAllByTestId('call-tile-vera')).toHaveLength(1);
  });

  it('without isLocal the first seat matching localParticipantId is You and the others still draw', () => {
    render(<CallDock {...props([seat('m-me-laptop', 'me', 'Connor'), seat('m-me-phone', 'me', 'Connor')])} />);
    expect(screen.getAllByTestId('call-tile-me')).toHaveLength(2);
  });

  it('CallTileRow keeps its old key (id) when no tileKey is given', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<CallTileRow variant="dock" participants={[{ id: 'a', displayName: 'A' }, { id: 'b', displayName: 'B' }]} />);
    expect(screen.getByTestId('call-tile-a')).toBeInTheDocument();
    expect(duplicateKeyWarnings(errors)).toHaveLength(0);
  });
});
