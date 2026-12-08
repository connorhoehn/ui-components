// Per-region allowed emphases (since 2.561.0): the toolbar, the in-place
// overlay and DeckTextField offer only the emphases they are given.

import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmphasisToolbar, DeckTextField, offeredEmphases } from '../presentation/DeckTextField';
import { SlideRegionsOverlay, type SlideRegion } from '../presentation/SlideRegionsOverlay';

const ALL = ['Highlight', 'Accent', 'Bold', 'Underline', 'Outline', 'Gradient'];

describe('offeredEmphases', () => {
  it('keeps the library order and defaults to all', () => {
    expect(offeredEmphases()).toHaveLength(6);
    expect(offeredEmphases(['gradient', 'bold'])).toEqual(['bold', 'gradient']);
    expect(offeredEmphases([])).toEqual([]);
  });
});

describe('EmphasisToolbar emphases', () => {
  it.each(['labels', 'icons'] as const)('%s: offers only the listed emphases, plus Plain', (variant) => {
    render(<EmphasisToolbar variant={variant} emphases={['bold', 'accent']} onApply={() => undefined} />);
    const toolbar = screen.getByRole('toolbar', { name: 'Text emphasis' });
    expect(within(toolbar).getAllByRole('button').map((b) => b.getAttribute('data-testid'))).toEqual([
      'emphasis-accent', 'emphasis-bold', 'emphasis-plain',
    ]);
  });

  it('offers all of them by default', () => {
    render(<EmphasisToolbar variant="icons" onApply={() => undefined} />);
    for (const name of [...ALL, 'Plain']) expect(screen.getByRole('button', { name })).toBeInTheDocument();
  });

  it('DeckTextField passes its list to the toolbar', () => {
    render(<DeckTextField value="Plan" onChange={() => undefined} emphases={['bold']} aria-label="Title" />);
    fireEvent.focus(screen.getByTestId('deck-text'));
    expect(screen.getByTestId('deck-text-emphasis-bold')).toBeInTheDocument();
    expect(screen.queryByTestId('deck-text-emphasis-gradient')).toBeNull();
  });
});

describe('SlideRegionsOverlay emphases', () => {
  const box = { x: 60, y: 120, w: 600, h: 60 };
  const open = (regions: SlideRegion[], props: Partial<Parameters<typeof SlideRegionsOverlay>[0]> = {}) => {
    render(<div className="relative"><SlideRegionsOverlay regions={regions} onEdit={() => undefined} {...props} /></div>);
    fireEvent.click(screen.getByRole('button', { name: 'Slide title' }));
    return within(screen.getByRole('toolbar', { name: 'Slide title: emphasis' }));
  };

  it("the region's list wins: a cover title without gradient", () => {
    const bar = open([{ path: 'title', kind: 'runs', box, value: 'Plan', emphases: ['highlight', 'bold', 'underline'] }], { emphases: ['bold'] });
    expect(bar.queryByRole('button', { name: 'Gradient' })).toBeNull();
    expect(bar.getByRole('button', { name: 'Highlight' })).toBeInTheDocument();
    expect(bar.getByRole('button', { name: 'Underline' })).toBeInTheDocument();
  });

  it("falls back to the overlay's list, then to all", () => {
    const bar = open([{ path: 'title', kind: 'runs', box, value: 'Plan' }], { emphases: ['accent'] });
    expect(bar.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual(['Accent', 'Plain']);
  });

  it('offers all by default', () => {
    const bar = open([{ path: 'title', kind: 'runs', box, value: 'Plan' }]);
    for (const name of ALL) expect(bar.getByRole('button', { name })).toBeInTheDocument();
  });
});
