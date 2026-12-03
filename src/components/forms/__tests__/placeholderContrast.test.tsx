import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Input } from '../Input';
import Textarea from '../Textarea';

// U-4 (2.555.0): a placeholder measured 4.2:1 on a panel surface. Fields use
// their own token, dark enough for 4.5:1 on every light surface.
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe('field placeholder contrast (2.555.0)', () => {
  it('Input and Textarea draw placeholders in text-placeholder', () => {
    render(<><Input aria-label="a" placeholder="Reason" /><Textarea aria-label="b" placeholder="Notes" /></>);
    expect(screen.getByLabelText('a').className).toContain('placeholder:text-text-placeholder');
    expect(screen.getByLabelText('b').className).toContain('placeholder:text-text-placeholder');
  });
  it('the light token clears 4.5:1 on the page, panel and sunken surfaces', () => {
    const css = readFileSync(resolve(__dirname, '../../../styles.css'), 'utf8');
    const token = css.match(/--color-text-placeholder:\s*(#[0-9a-f]{6})/i)![1];
    for (const surface of ['#ffffff', '#f8fafc', '#f1f5f9', '#e2e8f0']) expect(ratio(token, surface)).toBeGreaterThanOrEqual(4.5);
  });
});
