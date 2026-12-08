import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CatalogGrid, fluidLaneMinWidth } from '../CatalogGrid';

describe('CatalogGrid', () => {
  it('renders children inside a single-column-first grid', () => {
    render(
      <CatalogGrid>
        <div>tile</div>
      </CatalogGrid>,
    );
    const grid = screen.getByTestId('catalog-grid');
    expect(grid).toHaveTextContent('tile');
    expect(grid.className).toContain('grid-cols-1');
  });

  it('maps the columns prop onto breakpoint classes and data attribute', () => {
    render(<CatalogGrid columns={4}>x</CatalogGrid>);
    const grid = screen.getByTestId('catalog-grid');
    expect(grid.dataset.columns).toBe('4');
    expect(grid.className).toContain('lg:grid-cols-4');
  });

  it('dense tightens the gap', () => {
    const { rerender } = render(<CatalogGrid>x</CatalogGrid>);
    expect(screen.getByTestId('catalog-grid').className).toContain('gap-4');
    expect(screen.getByTestId('catalog-grid').className).not.toContain('gap-5');
    rerender(<CatalogGrid dense>x</CatalogGrid>);
    expect(screen.getByTestId('catalog-grid').className).toContain('gap-3');
  });

  it('lanes: one row of fixed columns that never wraps, marked as a board', () => {
    render(<CatalogGrid columns={4} variant="lanes">x</CatalogGrid>);
    const grid = screen.getByTestId('catalog-grid');
    expect(grid).toHaveAttribute('data-ui-board');
    expect(grid.className).toContain('grid-cols-[repeat(4,minmax(12rem,1fr))]');
    expect(grid.className).toContain('overflow-x-auto');
    expect(grid.className).not.toContain('grid-cols-1');
  });

  it('lanes: five 12rem lanes and four gaps fit the ~1100px column a 1440 window leaves beside a rail', () => {
    render(<CatalogGrid columns={5} variant="lanes">x</CatalogGrid>);
    const grid = screen.getByTestId('catalog-grid');
    expect(grid.className).toContain('grid-cols-[repeat(5,minmax(12rem,1fr))]');
    expect(grid).toHaveAttribute('data-lane-min-width', '12rem');
    expect(5 * 12 * 16 + 4 * 16).toBeLessThanOrEqual(1100);
  });

  it('lanes: laneMinWidth picks another minimum', () => {
    render(<CatalogGrid columns={3} variant="lanes" laneMinWidth="13rem">x</CatalogGrid>);
    expect(screen.getByTestId('catalog-grid').className).toContain('grid-cols-[repeat(3,minmax(13rem,1fr))]');
  });

  it('lanes: any CSS length goes through the --catalog-lane-min variable', () => {
    render(<CatalogGrid columns={5} variant="lanes" laneMinWidth="180px" style={{ maxHeight: 10 }}>x</CatalogGrid>);
    const grid = screen.getByTestId('catalog-grid');
    expect(grid.className).toContain('grid-cols-[repeat(5,minmax(var(--catalog-lane-min),1fr))]');
    expect(grid.style.getPropertyValue('--catalog-lane-min')).toBe('180px');
    expect(grid.style.maxHeight).toBe('10px');
    expect(grid).toHaveAttribute('data-lane-min-width', '180px');
  });

  it('lanes: fluid shares the row equally above the floor and scrolls below it', () => {
    render(<CatalogGrid columns={5} dense variant="lanes" laneMinWidth="fluid">x</CatalogGrid>);
    const grid = screen.getByTestId('catalog-grid');
    expect(grid.className).toContain('grid-cols-[repeat(5,minmax(var(--catalog-lane-min),1fr))]');
    expect(grid.className).toContain('overflow-x-auto');
    expect(grid.style.getPropertyValue('--catalog-lane-min')).toBe('max(9rem, calc((100% - 4 * 0.75rem) / 5))');
    expect(grid).toHaveAttribute('data-lane-min-width', 'fluid');
    // The floor: five 9rem lanes and four dense gaps need 768px, well under
    // the content column a 1440 window leaves beside the left rails.
    expect(5 * 9 * 16 + 4 * 12).toBeLessThanOrEqual(800);
  });

  it('lanes: laneFluidFloor moves the floor; presets ignore it', () => {
    expect(fluidLaneMinWidth(4, false, '8rem')).toBe('max(8rem, calc((100% - 3 * 1rem) / 4))');
    expect(fluidLaneMinWidth(1, false)).toBe('max(9rem, 100%)');
    render(<CatalogGrid columns={4} variant="lanes" laneFluidFloor="8rem">x</CatalogGrid>);
    const grid = screen.getByTestId('catalog-grid');
    expect(grid.className).toContain('grid-cols-[repeat(4,minmax(12rem,1fr))]');
    expect(grid.style.getPropertyValue('--catalog-lane-min')).toBe('');
  });

  it('tiles (the default) carry no board marker', () => {
    render(<CatalogGrid>x</CatalogGrid>);
    expect(screen.getByTestId('catalog-grid')).not.toHaveAttribute('data-ui-board');
  });
});
