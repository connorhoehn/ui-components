import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HuddleBar } from '../HuddleBar';

afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('HuddleBar', () => {
  it('can omit idle context without removing named controls', () => {
    render(<HuddleBar name="Huddle actions" phase="idle" showContext={false} onStart={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-status')).toBeNull();
    expect(screen.getByRole('group', { name: 'Huddle actions' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Huddle' })).toBeInTheDocument();
  });

  it('shows status, name, joined and ringing counts apart', () => {
    render(<HuddleBar name="Standup" participantCount={3} ringingCount={1} onLeave={() => {}} />);
    expect(screen.getByTestId('huddle-bar-name')).toHaveTextContent('Standup');
    expect(screen.getByTestId('huddle-bar')).toHaveAttribute('data-phase', 'live');
    expect(screen.getByTestId('huddle-bar-people')).toHaveTextContent('3 joined · 1 ringing');
  });

  it('ticks the timer while live and not otherwise', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-06T10:00:00Z'));
    const startedAt = Date.parse('2026-10-06T09:55:00Z');
    const { rerender } = render(<HuddleBar name="x" startedAt={startedAt} onLeave={() => {}} />);
    expect(screen.getByTestId('huddle-bar-timer')).toHaveTextContent('05:00');
    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.getByTestId('huddle-bar-timer')).toHaveTextContent('05:03');
    rerender(<HuddleBar name="x" phase="ringing" startedAt={startedAt} onLeave={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-timer')).toBeNull();
  });

  it('mic and camera toggles are bare unless a device list is supplied', () => {
    const toggleMic = vi.fn();
    render(
      <HuddleBar
        name="x"
        mic={{ on: true, onToggle: toggleMic }}
        camera={{ on: false, onToggle: () => {}, devices: [{ deviceId: 'c1', label: 'Cam' }], onSelectDevice: () => {} }}
        onLeave={() => {}}
      />,
    );
    expect(screen.queryByTestId('huddle-bar-mic-menu')).toBeNull();
    expect(screen.getByTestId('huddle-bar-camera-menu')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('huddle-bar-mic'));
    expect(toggleMic).toHaveBeenCalledTimes(1);
  });

  it('renders the share slot, chat toggle with unread, and leaves', () => {
    const onChat = vi.fn();
    const onLeave = vi.fn();
    render(
      <HuddleBar
        name="x"
        shareSlot={<button type="button">Share page</button>}
        onToggleChat={onChat}
        chatOpen
        chatUnread={120}
        onLeave={onLeave}
      />,
    );
    expect(screen.getByText('Share page')).toBeInTheDocument();
    expect(screen.getByTestId('huddle-bar-chat')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('huddle-bar-chat-unread')).toHaveTextContent('99+');
    fireEvent.click(screen.getByTestId('huddle-bar-chat'));
    fireEvent.click(screen.getByTestId('huddle-bar-leave'));
    expect(onChat).toHaveBeenCalled();
    expect(onLeave).toHaveBeenCalled();
  });

  it('omits the chat button when there is no handler', () => {
    render(<HuddleBar name="x" onLeave={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-chat')).toBeNull();
  });

  it('words non-live phases and lets the host override the wording', () => {
    const { rerender } = render(<HuddleBar name="Mira" phase="reconnecting" onLeave={() => {}} />);
    expect(screen.getByTestId('huddle-bar-phase')).toHaveTextContent('Reconnecting…');
    rerender(<HuddleBar name="Mira" phase="ringing" statusLabel="Calling Mira…" onLeave={() => {}} />);
    expect(screen.getByTestId('huddle-bar-phase')).toHaveTextContent('Calling Mira…');
    rerender(<HuddleBar name="Mira" phase="connecting" statusLabel={null} onLeave={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-phase')).toBeNull();
    rerender(<HuddleBar name="Mira" onLeave={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-phase')).toBeNull();
  });

  it('draws a media-panel toggle only when asked, with aria-expanded', () => {
    const toggle = vi.fn();
    const { rerender } = render(<HuddleBar name="x" onLeave={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-media')).toBeNull();
    rerender(<HuddleBar name="x" participantCount={3} onToggleMedia={toggle} mediaOpen onLeave={() => {}} />);
    const btn = screen.getByTestId('huddle-bar-media');
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(btn).toHaveAccessibleName('Participants');
    fireEvent.click(btn);
    expect(toggle).toHaveBeenCalledTimes(1);
  });

  it('idle: context name, Huddle start and chat; no timer, counts or Leave', () => {
    const start = vi.fn(); const chat = vi.fn();
    render(<HuddleBar name="Auth Migration" phase="idle" onStart={start} onToggleChat={chat} chatLabel="Message" onLeave={() => {}} />);
    expect(screen.getByTestId('huddle-bar')).toHaveAttribute('data-phase', 'idle');
    expect(screen.queryByTestId('huddle-bar-leave')).toBeNull();
    expect(screen.queryByTestId('huddle-bar-timer')).toBeNull();
    fireEvent.click(screen.getByTestId('huddle-bar-start'));
    fireEvent.click(screen.getByRole('button', { name: 'Message' }));
    expect(start).toHaveBeenCalledTimes(1); expect(chat).toHaveBeenCalledTimes(1);
  });

  it('idle: disabled reasons ride as tooltips and block the click', () => {
    const start = vi.fn();
    render(<HuddleBar name="No huddle here" phase="idle" onStart={start} startDisabledReason="Open a page with a huddle" onToggleChat={() => {}} chatDisabledReason="No huddle to message" />);
    const btn = screen.getByTestId('huddle-bar-start');
    expect(btn).toBeDisabled(); expect(btn).toHaveAttribute('title', 'Open a page with a huddle');
    expect(screen.getByTestId('huddle-bar-chat')).toBeDisabled();
    fireEvent.click(btn); expect(start).not.toHaveBeenCalled();
  });
});

describe('HuddleBar typography', () => {
  const RAW = /\b(text-(xs|sm|base|lg)|font-(medium|semibold|bold))\b/;
  const own = (root: HTMLElement) => [root, ...Array.from(root.querySelectorAll<HTMLElement>('*'))]
    // Button and device toggles own their classes; the bar's own text nodes are what is audited.
    .filter(el => !el.closest('button'));

  it('idle: every text is the Text primitive at the status-bar scale, name not semibold', () => {
    render(<HuddleBar name="No huddle here" phase="idle" onStart={() => {}} onToggleChat={() => {}} />);
    const name = screen.getByTestId('huddle-bar-name');
    expect(name).toHaveClass('text-xs', 'font-normal', 'text-text-secondary');
    expect(name).not.toHaveClass('font-semibold');
    for (const el of own(screen.getByTestId('huddle-bar'))) {
      if (el.tagName === 'SPAN' || el.tagName === 'DIV') expect(el.className).not.toMatch(/\btext-(sm|base|lg)\b/);
    }
  });

  it('live: name, phase, timer and people come from Text; no raw type utility on the bar markup', () => {
    render(<HuddleBar name="Standup" startedAt={Date.now()} participantCount={2} onLeave={() => {}} onToggleChat={() => {}} chatUnread={3} />);
    expect(screen.getByTestId('huddle-bar-name')).toHaveClass('text-xs', 'font-medium');
    expect(screen.getByTestId('huddle-bar-timer')).toHaveClass('text-xs', 'tabular-nums');
    expect(screen.getByTestId('huddle-bar-people')).toHaveClass('text-xs');
    expect(screen.getByTestId('huddle-bar-chat-unread')).toHaveClass('font-semibold');
  });

  it('the source file carries no raw text-size/font-weight class and no bare span', async () => {
    const { readFileSync } = await import('node:fs');
    const src = readFileSync('src/components/video/HuddleBar.tsx', 'utf8')
      .split('\n').filter(l => !l.trim().startsWith('//') && !l.trim().startsWith('*')).join('\n');
    expect(src).not.toMatch(RAW);
    expect(src).not.toMatch(/<span\b/);
  });
});

describe('HuddleBar meetingItems (2.475.0)', () => {
  const items = (onRaise = vi.fn()) => [
    { id: 'raise', label: 'Raise', icon: <span>✋</span>, pressed: true, title: 'Lower your hand (2 in line)', onClick: onRaise },
    { id: 'rooms', label: 'Rooms', icon: <span>▣</span>, active: false, badge: 3, onClick: vi.fn() },
    { id: 'react', label: 'React', icon: <span>☺</span>, popoverLabel: 'Send a reaction', popover: (close: () => void) => <button type="button" onClick={close}>👍</button> },
  ];

  it('draws each item as a named button with its state, badge and panel', () => {
    const onRaise = vi.fn();
    render(<HuddleBar name="Design review" phase="live" meetingItems={items(onRaise)} onLeave={() => {}} />);
    const raise = screen.getByTestId('huddle-bar-meeting-raise');
    expect(raise).toHaveAccessibleName('Raise');
    expect(raise).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(raise);
    expect(onRaise).toHaveBeenCalled();
    expect(screen.getByTestId('huddle-bar-meeting-rooms-badge')).toHaveTextContent('3');
    const react = screen.getByTestId('huddle-bar-meeting-react');
    expect(react).toHaveAttribute('aria-haspopup', 'dialog');
    fireEvent.click(react);
    const panel = screen.getByRole('dialog', { name: 'Send a reaction' });
    fireEvent.click(panel.querySelector('button')!);
    expect(screen.queryByRole('dialog', { name: 'Send a reaction' })).toBeNull();
    // Meeting items sit before Leave.
    const order = [...screen.getByTestId('huddle-bar').querySelectorAll('[data-testid^="huddle-bar-"]')].map((e) => e.getAttribute('data-testid'));
    expect(order.indexOf('huddle-bar-meeting-raise')).toBeLessThan(order.indexOf('huddle-bar-leave'));
  });

  it('draws no meeting items while idle', () => {
    render(<HuddleBar name="Design review" phase="idle" meetingItems={items()} onStart={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-meeting-raise')).toBeNull();
  });

  it('joinable: a live huddle you are not in shows who is there and Join instead of Huddle (2.480.0)', () => {
    const onJoin = vi.fn();
    const onStart = vi.fn();
    render(
      <HuddleBar
        name="Standup"
        phase="joinable"
        onStart={onStart}
        onJoin={onJoin}
        onToggleChat={() => {}}
        onLeave={() => {}}
        mic={{ on: true, onToggle: () => {} }}
        liveParticipants={[
          { id: 'u-1', displayName: 'Mara Ortiz', avatarUrl: 'https://example.test/mara.png' },
          { id: 'u-2', displayName: 'Theo Park' },
          { id: 'u-3', displayName: 'Ana Lee' },
          { id: 'u-4', displayName: 'Ben Cho' },
        ]}
      />,
    );
    const bar = screen.getByTestId('huddle-bar');
    expect(bar).toHaveAttribute('data-phase', 'joinable');
    expect(screen.getByRole('group', { name: 'Standup huddle' })).toBeInTheDocument();
    expect(screen.getByTestId('huddle-bar-name')).toHaveTextContent('Standup');
    // The count falls back to the participant list.
    expect(screen.getByTestId('huddle-bar-live')).toHaveTextContent('huddle live · 4 joined');
    expect(screen.getByTestId('huddle-bar-avatars')).toBeInTheDocument();
    expect(screen.getAllByTestId('presence-avatar')).toHaveLength(3);
    // Join replaces Huddle; nothing of the call itself is drawn.
    expect(screen.queryByTestId('huddle-bar-start')).toBeNull();
    expect(screen.queryByTestId('huddle-bar-leave')).toBeNull();
    expect(screen.queryByTestId('huddle-bar-mic')).toBeNull();
    expect(screen.queryByTestId('huddle-bar-timer')).toBeNull();
    expect(screen.getByTestId('huddle-bar-chat')).toBeInTheDocument();
    const join = screen.getByTestId('huddle-bar-join');
    expect(join).toHaveTextContent('Join');
    expect(join).toHaveAccessibleName('Join Standup huddle');
    fireEvent.click(join);
    expect(onJoin).toHaveBeenCalledTimes(1);
    expect(onStart).not.toHaveBeenCalled();
  });

  it('joinable: participantCount wins over the list length, and Join can carry a disabled reason', () => {
    render(
      <HuddleBar
        name="Design"
        phase="joinable"
        participantCount={12}
        liveParticipants={[{ id: 'u-1', displayName: 'Mara Ortiz' }]}
        onJoin={() => {}}
        joinLabel="Join huddle"
        joinDisabledReason="The huddle is full"
      />,
    );
    expect(screen.getByTestId('huddle-bar-live')).toHaveTextContent('12 joined');
    expect(screen.queryByTestId('huddle-bar-people')).toBeNull();
    const join = screen.getByTestId('huddle-bar-join');
    expect(join).toBeDisabled();
    expect(join).toHaveAttribute('title', 'The huddle is full');
    expect(join).toHaveTextContent('Join huddle');
  });
});

describe('HuddleBar callNoun', () => {
  it('names the call in the bar, the live line, the dot and Join; default "huddle"', () => {
    const live = [{ id: 'a', displayName: 'Ada' }];
    const { rerender } = render(<HuddleBar name="Design review" phase="joinable" onJoin={() => {}} liveParticipants={live} callNoun="call" />);
    expect(screen.getByRole('group', { name: 'Design review call' })).toBeInTheDocument();
    expect(screen.getByTestId('huddle-bar-live')).toHaveTextContent('call live · 1 joined');
    expect(screen.getByLabelText('Call live')).toBeInTheDocument();
    expect(screen.getAllByLabelText('Join Design review call').length).toBeGreaterThan(0);
    rerender(<HuddleBar name="Design review" phase="joinable" onJoin={() => {}} liveParticipants={live} />);
    expect(screen.getByRole('group', { name: 'Design review huddle' })).toBeInTheDocument();
    expect(screen.getByTestId('huddle-bar-live')).toHaveTextContent('huddle live · 1 joined');
    expect(screen.getByLabelText('Huddle live')).toBeInTheDocument();
  });

  it('puts the unread count in the chat toggle name', () => {
    render(<HuddleBar name="Standup" onToggleChat={() => {}} chatLabel="Message" chatUnread={3} onLeave={() => {}} />);
    expect(screen.getByRole('button', { name: 'Message, 3 unread' })).toBeInTheDocument();
  });

  it('callsOff: a notice on the row, and Start and Join disabled with it (2.553.0)', () => {
    const { rerender } = render(<HuddleBar name="Interview" phase="idle" onStart={() => {}} callsOff />);
    expect(screen.getByTestId('huddle-bar-calls-off')).toHaveTextContent('Calls are off here');
    expect(screen.getByTestId('huddle-bar-start')).toBeDisabled();
    expect(screen.getByTestId('huddle-bar-start')).toHaveAttribute('title', 'Calls are off here');
    rerender(<HuddleBar name="Interview" phase="idle" onStart={() => {}} callsOff="The video call cannot open right now" startDisabledReason="Your interviewer starts the call" />);
    expect(screen.getByTestId('huddle-bar-calls-off')).toHaveTextContent('The video call cannot open right now');
    expect(screen.getByTestId('huddle-bar-start')).toHaveAttribute('title', 'Your interviewer starts the call');
    rerender(<HuddleBar name="Interview" phase="joinable" onJoin={() => {}} callsOff />);
    expect(screen.getByTestId('huddle-bar-join')).toBeDisabled();
    rerender(<HuddleBar name="Interview" phase="idle" onStart={() => {}} />);
    expect(screen.queryByTestId('huddle-bar-calls-off')).toBeNull();
    expect(screen.getByTestId('huddle-bar-start')).not.toBeDisabled();
  });

  it('callsOff: the notice is capped and cut to an ellipsis on a narrow row, whole text as its title', () => {
    render(<HuddleBar name="Interview" phase="idle" onStart={() => {}} callsOff />);
    const notice = screen.getByTestId('huddle-bar-calls-off');
    expect(notice).toHaveClass('truncate', 'min-w-0');
    expect(notice).toHaveAttribute('title', 'Calls are off here');
    const slot = notice.closest('[data-bar-item="calls-off"]');
    expect(slot).toHaveClass('min-w-0', 'max-w-[5rem]', '@sm:max-w-[16rem]');
    expect(slot).toHaveAttribute('data-collapsible', 'true');
    expect(notice.className).not.toMatch(/whitespace-nowrap/);
  });
});

describe('HuddleBar context (2.573.0)', () => {
  it('the host\'s words take the place of the name, the counts and the timer while in the call', () => {
    const { rerender } = render(<HuddleBar name="Spam or ham" participantCount={2} startedAt={Date.now()} context={<b>Leah is saying this</b>} />);
    expect(screen.getByText('Leah is saying this')).toBeInTheDocument();
    expect(screen.queryByTestId('huddle-bar-name')).toBeNull();
    expect(screen.queryByTestId('huddle-bar-people')).toBeNull();
    // Nothing to say: the room is kept, and only a call that is not live says its state.
    rerender(<HuddleBar name="Spam or ham" participantCount={2} context={null} />);
    expect(screen.getByTestId('huddle-bar-context')).toBeEmptyDOMElement();
    rerender(<HuddleBar name="Spam or ham" phase="reconnecting" context={null} />);
    expect(screen.getByTestId('huddle-bar-context')).toHaveTextContent('Reconnecting…');
    // Before the call the bar still says what it is a bar of.
    rerender(<HuddleBar name="Spam or ham" phase="idle" onStart={() => {}} context={null} />);
    expect(screen.getByTestId('huddle-bar-name')).toHaveTextContent('Spam or ham');
  });
});
