import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CatalogGrid } from '../CatalogGrid';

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

  it('tiles (the default) carry no board marker', () => {
    render(<CatalogGrid>x</CatalogGrid>);
    expect(screen.getByTestId('catalog-grid')).not.toHaveAttribute('data-ui-board');
  });
});
