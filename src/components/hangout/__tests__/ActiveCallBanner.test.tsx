import { render, screen, fireEvent } from '@testing-library/react';
import { ActiveCallBanner, activeCallParticipantsLabel } from '../ActiveCallBanner';

describe('ActiveCallBanner', () => {
  const onJoin = vi.fn();
  const onDismiss = vi.fn();

  beforeEach(() => {
    onJoin.mockClear();
    onDismiss.mockClear();
  });

  const baseProps = {
    open: true,
    onJoin,
    onDismiss,
    lobbyLabel: 'global-hangout',
    elapsedMs: 65_000,
    participants: [
      { userId: 'u-alice', name: 'Alice' },
      { userId: 'u-bob', name: 'Bob' },
    ],
  };

  it('renders nothing when closed', () => {
    render(<ActiveCallBanner {...baseProps} open={false} />);
    expect(screen.queryByTestId('active-call-banner')).toBeNull();
  });

  it('shows lobby, count, elapsed, and participant chips', () => {
    render(<ActiveCallBanner {...baseProps} />);
    expect(screen.getByTestId('active-call-banner')).toHaveAttribute(
      'data-lobby-name',
      'global-hangout',
    );
    expect(screen.getByTestId('active-call-count')).toHaveTextContent('2 people in call');
    expect(screen.getByTestId('active-call-elapsed')).toHaveTextContent('01:05');
    expect(screen.getAllByTestId('active-call-participant')).toHaveLength(2);
  });

  it('participantCount overrides participants.length', () => {
    render(<ActiveCallBanner {...baseProps} participantCount={5} />);
    expect(screen.getByTestId('active-call-count')).toHaveTextContent('5 people in call');
  });

  it('hides the elapsed chip when elapsedMs is absent', () => {
    render(<ActiveCallBanner {...baseProps} elapsedMs={0} />);
    expect(screen.queryByTestId('active-call-elapsed')).toBeNull();
  });

  it('wires Join and Not now', () => {
    render(<ActiveCallBanner {...baseProps} />);
    fireEvent.click(screen.getByTestId('active-call-join'));
    expect(onJoin).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByTestId('active-call-dismiss'));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('disables both buttons and swaps the Join label while loading', () => {
    render(<ActiveCallBanner {...baseProps} loading />);
    const join = screen.getByTestId('active-call-join');
    expect(join).toBeDisabled();
    expect(join).toHaveTextContent('Joining…');
    expect(screen.getByTestId('active-call-dismiss')).toBeDisabled();
  });
});

describe('ActiveCallBanner names and a blocked Join (2.552.0)', () => {
  const base = { open: true, onJoin: vi.fn(), onDismiss: vi.fn(), lobbyLabel: 'Auth Migration', participants: [
    { userId: 'u-ana', name: 'Ana Ruiz' }, { userId: 'u-bea', name: 'Bea Long' }, { userId: 'u-cy', name: 'Cy Moss' },
  ] };
  it('shows the names beside the faces, and the lobby label in body text', () => {
    render(<ActiveCallBanner {...base} />);
    expect(screen.getByTestId('active-call-names')).toHaveTextContent('Ana Ruiz, Bea Long and Cy Moss');
    expect(screen.getByTestId('active-call-lobby').className).not.toMatch(/font-mono/);
  });
  it('takes a participantsLabel, or none', () => {
    const { rerender } = render(<ActiveCallBanner {...base} participantsLabel="Ana and two colleagues" />);
    expect(screen.getByTestId('active-call-names')).toHaveTextContent('Ana and two colleagues');
    rerender(<ActiveCallBanner {...base} participantsLabel="" />);
    expect(screen.queryByTestId('active-call-names')).toBeNull();
  });
  it('a disabled Join shows its reason', () => {
    render(<ActiveCallBanner {...base} joinDisabledReason="Calls are off in this environment" />);
    const join = screen.getByTestId('active-call-join');
    expect(join).toBeDisabled();
    const reason = screen.getByTestId('active-call-join-reason');
    expect(reason).toHaveTextContent('Calls are off in this environment');
    expect(join.getAttribute('aria-describedby')).toBe(reason.id);
  });
  it('activeCallParticipantsLabel counts the rest', () => {
    expect(activeCallParticipantsLabel(['Ana'])).toBe('Ana');
    expect(activeCallParticipantsLabel(['Ana', 'Bea'])).toBe('Ana and Bea');
    expect(activeCallParticipantsLabel(['Ana', 'Bea'], 5)).toBe('Ana, Bea and 3 others');
    expect(activeCallParticipantsLabel([])).toBe('');
  });
});

describe('ActiveCallBanner notice', () => {
  const props = {
    open: true, onJoin: vi.fn(), onDismiss: vi.fn(), lobbyLabel: 'Design review',
    participants: [{ userId: 'u-1', name: 'Ana' }],
  };
  it('draws the notice as one quiet line inside the banner', () => {
    render(<ActiveCallBanner {...props} notice="Milo is listening" />);
    const line = screen.getByTestId('active-call-notice');
    expect(line).toHaveTextContent('Milo is listening');
    expect(line.className).toContain('text-xs');
    expect(line.className).toContain('truncate');
    expect(screen.getByTestId('active-call-banner')).toContainElement(line);
  });
  it('draws no line without a notice', () => {
    render(<ActiveCallBanner {...props} />);
    expect(screen.queryByTestId('active-call-notice')).toBeNull();
  });
});
