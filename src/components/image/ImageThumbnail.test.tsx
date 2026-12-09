import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ImageThumbnail } from './ImageThumbnail';

afterEach(cleanup);

describe('ImageThumbnail preview states', () => {
  it('shows the fallback without requesting an empty URL', () => {
    render(<ImageThumbnail src="" alt="Photo" fallback="Preview unavailable" />);
    expect(screen.getByText('Preview unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('loads a replacement source after the previous one failed', () => {
    const { rerender } = render(<ImageThumbnail src="/missing.jpg" alt="Photo" fallback="Preview unavailable" />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('Preview unavailable')).toBeInTheDocument();
    rerender(<ImageThumbnail src="/available.jpg" alt="Photo" fallback="Preview unavailable" />);
    expect(screen.queryByText('Preview unavailable')).toBeNull();
    const img = screen.getByRole('img');
    expect(img).toHaveClass('opacity-0');
    fireEvent.load(img);
    expect(img).toHaveClass('opacity-100');
  });

  // Regression: `rounded` on a video-aspect thumbnail (e.g. a deck slide
  // screenshot) used to draw `rounded-full`, an ellipse on a 16:9 box that
  // clips a wide image into a blob. A circle only reads as a circle on a
  // square box, so `rounded` gets rounded corners instead on any other
  // aspect ratio — never a circle.
  it('never renders rounded-full on a non-square aspect ratio', () => {
    render(<ImageThumbnail src="/deck.svg" alt="Slide" aspectRatio="video" rounded data-testid="video-thumb" />);
    const box = screen.getByTestId('video-thumb');
    expect(box.className).not.toContain('rounded-full');
    expect(box.className).toContain('aspect-video');
    expect(box.className).toContain('rounded-lg');
  });

  it('still renders a circle for a rounded square avatar', () => {
    render(<ImageThumbnail src="/avatar.jpg" alt="Avatar" aspectRatio="square" rounded data-testid="avatar-thumb" />);
    const box = screen.getByTestId('avatar-thumb');
    expect(box.className).toContain('rounded-full');
  });

  it('maxWidth holds the picture to a named width in place of the fixed size', () => {
    render(<ImageThumbnail src="/a.png" alt="A" maxWidth="sm" data-testid="thumb" />);
    const box = screen.getByTestId('thumb');
    expect(box).toHaveAttribute('data-max-width', 'sm');
    expect(box.className).toContain('max-w-sm');
    expect(box.className).toContain('w-full');
    expect(box.className).not.toContain('w-32');
  });

  it('marks a picture that stands for a video with a play mark (2.567.0)', () => {
    const { container, rerender } = render(<ImageThumbnail src="/a.png" alt="Episode 11" playable />);
    expect(container.firstElementChild).toHaveAttribute('data-playable');
    const mark = container.querySelector('[data-thumbnail-play]')!;
    expect(mark).toHaveAttribute('aria-hidden', 'true');
    // With no picture the mark still shows: the video is there even when its still is not.
    rerender(<ImageThumbnail src="" alt="" playable />);
    expect(container.querySelector('[data-thumbnail-play]')).not.toBeNull();
    rerender(<ImageThumbnail src="/a.png" alt="Episode 11" />);
    expect(container.querySelector('[data-thumbnail-play]')).toBeNull();
    expect(container.firstElementChild).not.toHaveAttribute('data-playable');
  });
});
