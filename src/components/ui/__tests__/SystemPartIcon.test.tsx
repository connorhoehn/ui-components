import { render } from '@testing-library/react';
import { SystemPartIcon } from '../SystemPartIcon';
import { SYSTEM_PART_STROKES } from '../systemParts';
import type { SystemPart } from '../systemParts';

const parts = Object.keys(SYSTEM_PART_STROKES) as SystemPart[];

describe('SystemPartIcon', () => {
  it('draws every part inside its 24 by 24 grid, with a body to tint', () => {
    for (const part of parts) {
      const strokes = SYSTEM_PART_STROKES[part];
      expect(strokes.some((s) => s.body), part).toBe(true);
      for (const [x, y] of strokes.flatMap((s) => s.points)) {
        expect(Math.min(x, y), part).toBeGreaterThanOrEqual(0);
        expect(Math.max(x, y), part).toBeLessThanOrEqual(24);
      }
      for (const { points, body } of strokes) {
        const last = points[points.length - 1];
        if (body) expect(Math.hypot(points[0][0] - last[0], points[0][1] - last[1]), part).toBeLessThan(0.05);
      }
    }
  });

  it('is a decoration beside the part’s name', () => {
    const { container } = render(<SystemPartIcon part="queue" size={24} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('data-part', 'queue');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '24');
  });
});
