import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FloatingAssistant } from '../FloatingAssistant';

const option = (onSelect = vi.fn()) => ({ id: 'time', label: 'How much time is left?', onSelect });
const button = () => screen.getByRole('button', { name: 'Milo' });
const panel = () => screen.getByTestId('floating-assistant').style;
const hold = (over = {}) => ({ onStart: vi.fn(), onEnd: vi.fn(), onCancel: vi.fn(), ...over });

describe('FloatingAssistant (2.576.0)', () => {
  beforeEach(() => window.localStorage.clear());

  it('is one button until it is pressed, then the options, and choosing one closes them', () => {
    const o = option();
    const onOpenChange = vi.fn();
    render(<FloatingAssistant assistantName="Milo" options={[o]} onOpenChange={onOpenChange} />);
    expect(screen.queryByText(o.label)).toBeNull();
    fireEvent.click(button());
    expect(button()).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('button', { name: o.label }));
    expect(o.onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(o.label)).toBeNull();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('Escape, a press elsewhere and a second press close it', () => {
    render(<FloatingAssistant assistantName="Milo" options={[option()]} />);
    for (const shut of [() => fireEvent.keyDown(window, { key: 'Escape' }), () => fireEvent.mouseDown(document.body), () => fireEvent.click(button())]) {
      fireEvent.click(button());
      expect(screen.getByRole('dialog', { name: 'Milo' })).toBeInTheDocument();
      shut();
      expect(screen.queryByRole('dialog')).toBeNull();
    }
  });

  it('a drag moves it and opens nothing; a press that stays put is a press; the place is kept', () => {
    // jsdom measures 0x0 in a 1024x768 window: the bottom right corner is 1008, 752.
    const { unmount } = render(<FloatingAssistant assistantName="Milo" options={[option()]} persistKey="room.milo" />);
    expect(panel().left).toBe('1008px');
    fireEvent.pointerDown(button(), { clientX: 1000, clientY: 700, pointerType: 'mouse', button: 0 });
    fireEvent.pointerMove(document, { clientX: 900, clientY: 600 });
    fireEvent.pointerUp(document);
    fireEvent.click(button(), { detail: 1 });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect([panel().left, panel().top]).toEqual(['908px', '652px']);
    fireEvent.pointerDown(button(), { clientX: 910, clientY: 660, pointerType: 'mouse', button: 0 });
    fireEvent.pointerMove(document, { clientX: 912, clientY: 661 });
    fireEvent.pointerUp(document);
    fireEvent.click(button(), { detail: 1 });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(panel().left).toBe('908px');
    unmount();
    render(<FloatingAssistant assistantName="Milo" options={[option()]} persistKey="room.milo" />);
    expect(panel().left).toBe('908px');
    fireEvent.keyDown(button(), { key: 'ArrowLeft' });
    expect(panel().left).toBe('896px');
  });

  it('stays in the part of the page it is given', () => {
    const area = document.createElement('div');
    area.getBoundingClientRect = () => ({ left: 100, top: 44, right: 700, bottom: 500, width: 600, height: 456, x: 100, y: 44, toJSON: () => ({}) });
    render(<FloatingAssistant assistantName="Milo" options={[option()]} within={() => area} />);
    expect([panel().left, panel().top]).toEqual(['684px', '484px']);
    fireEvent.pointerDown(button(), { clientX: 684, clientY: 484, pointerType: 'mouse', button: 0 });
    fireEvent.pointerMove(document, { clientX: 1000, clientY: 0 });
    fireEvent.pointerUp(document);
    expect([panel().left, panel().top]).toEqual(['684px', '60px']);
  });

  it('shows its state without words, and says it to a screen reader', () => {
    const { rerender } = render(<FloatingAssistant assistantName="Milo" options={[]} />);
    expect(button()).toHaveAttribute('data-state', 'idle');
    rerender(<FloatingAssistant assistantName="Milo" options={[]} floor={{ userId: 'u-1', name: 'Hugo' }} selfId="u-2" />);
    expect(button()).toHaveAttribute('data-state', 'listening');
    expect(screen.getByRole('status')).toHaveTextContent('Hugo is talking to Milo');
    rerender(<FloatingAssistant assistantName="Milo" options={[]} speaking />);
    expect(button()).toHaveAttribute('data-state', 'speaking');
  });

  it('has the hold control only for who may hold; a talk keeps it open, its end closes it', () => {
    const props = { assistantName: 'Milo', options: [option()] };
    const { rerender } = render(<FloatingAssistant {...props} />);
    fireEvent.click(button());
    expect(screen.queryByTestId('floating-assistant-hold')).toBeNull();
    const h = hold({ holding: true });
    rerender(<FloatingAssistant {...props} hold={h} />);
    fireEvent.keyDown(screen.getByTestId('floating-assistant-hold'), { key: 'Enter' });
    expect(h.onStart).toHaveBeenCalledTimes(1);
    fireEvent.mouseDown(document.body);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(screen.getByTestId('floating-assistant-hold'), { key: 'Enter' });
    expect(h.onEnd).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('closes on a press inside a frame in the page, and stays when only the window loses the focus', async () => {
    const frame = document.body.appendChild(document.createElement('iframe'));
    render(<FloatingAssistant assistantName="Milo" options={[option()]} />);
    fireEvent.click(button());
    fireEvent.blur(window);
    await new Promise((r) => setTimeout(r, 5));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    frame.focus();
    fireEvent.blur(window);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    frame.remove();
  });

  it('the hold control waits while somebody else has the ear', () => {
    render(<FloatingAssistant assistantName="Milo" options={[]} floor={{ userId: 'u-1', name: 'Hugo' }} selfId="u-2" hold={hold()} />);
    fireEvent.click(button());
    expect(screen.getByRole('button', { name: 'Hugo is talking to Milo' })).toBeDisabled();
  });
});
