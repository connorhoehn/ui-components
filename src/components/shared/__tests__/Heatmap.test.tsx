import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { Heatmap, heatmapBucket, HEATMAP_BUCKET_CLASSES } from '../Heatmap';

const hours = Array.from({ length: 24 }, (_, h) => String(h));

describe('heatmapBucket', () => {
  it('maps zero to 0 and fifths of max to 1..5', () => {
    expect(heatmapBucket(0, 10)).toBe(0);
    expect(heatmapBucket(5, 0)).toBe(0);
    expect(heatmapBucket(1, 10)).toBe(1);
    expect(heatmapBucket(3, 10)).toBe(2);
    expect(heatmapBucket(5, 10)).toBe(3);
    expect(heatmapBucket(7, 10)).toBe(4);
    expect(heatmapBucket(10, 10)).toBe(5);
    expect(heatmapBucket(50, 10)).toBe(5);
  });
});

describe('Heatmap', () => {
  const rows = [
    { label: 'Mon', values: hours.map((_, h) => h) },
    { label: 'Tue', values: [4] },
  ];

  it('is a table with row and column headers and labelled cells', () => {
    render(<Heatmap rows={rows} columns={hours} caption="Traffic by hour" columnLabelEvery={3} />);
    const table = screen.getByRole('table', { name: 'Traffic by hour' });
    expect(within(table).getAllByRole('rowheader').map((h) => h.textContent)).toEqual(['Mon', 'Tue']);
    expect(within(table).getAllByRole('columnheader')).toHaveLength(24);
    const cell = screen.getByTestId('heatmap-cell-0-23');
    expect(cell).toHaveAttribute('title', 'Mon 23: 23');
    expect(cell).toHaveAttribute('aria-label', 'Mon 23: 23');
    expect(cell).toHaveAttribute('data-bucket', '5');
    expect(cell.firstElementChild).toHaveClass(HEATMAP_BUCKET_CLASSES[5]);
    // A missing value reads as zero.
    expect(screen.getByTestId('heatmap-cell-1-5')).toHaveAttribute('data-bucket', '0');
  });

  it('uses custom labels, max and a legend from 0 to max', () => {
    render(
      <Heatmap rows={rows} columns={hours} max={100}
        formatValue={(v) => `${v} calls`}
        cellLabel={(r, c, v) => `${r} ${c}:00, ${v} invocations`} />,
    );
    expect(screen.getByTestId('heatmap-cell-0-2')).toHaveAttribute('aria-label', 'Mon 2:00, 2 invocations');
    expect(screen.getByTestId('heatmap-cell-0-23')).toHaveAttribute('data-bucket', '2');
    expect(screen.getByTestId('heatmap-legend')).toHaveTextContent('100 calls');
  });

  it('shows the empty state with no rows or all zeros', () => {
    const { rerender } = render(<Heatmap rows={[]} columns={hours} emptyTitle="No traffic yet" />);
    expect(screen.getByTestId('heatmap-empty')).toHaveTextContent('No traffic yet');
    rerender(<Heatmap rows={[{ label: 'Mon', values: [0, 0] }]} columns={hours} />);
    expect(screen.getByTestId('heatmap-empty')).toBeInTheDocument();
    expect(screen.queryByRole('table')).toBeNull();
  });
});
