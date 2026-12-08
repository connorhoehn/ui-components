import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Button } from '../Button';

afterEach(cleanup);

const Glyph = () => <svg data-testid="glyph" />;

describe('Button icon and labelHiddenBelow', () => {
  it('draws a leading icon before the label, decorative', () => {
    render(<Button icon={<Glyph />}>Social</Button>);
    const button = screen.getByRole('button', { name: 'Social' });
    expect(button.firstElementChild).toBe(screen.getByTestId('button-icon'));
    expect(screen.getByTestId('button-icon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByTestId('button-label')).toBeNull();
  });

  it('hides the label below the breakpoint as screen-reader text, keeping the name', () => {
    render(<Button icon={<Glyph />} labelHiddenBelow="sm">Social</Button>);
    expect(screen.getByRole('button', { name: 'Social' })).toBeTruthy();
    expect(screen.getByTestId('button-label').className).toBe('max-sm:sr-only');
  });

  it.each([['md', 'max-md:sr-only'], ['lg', 'max-lg:sr-only']] as const)('labelHiddenBelow="%s" uses %s', (bp, cls) => {
    render(<Button icon={<Glyph />} labelHiddenBelow={bp}>Open</Button>);
    expect(screen.getByTestId('button-label').className).toBe(cls);
  });

  it('without an icon the label always shows', () => {
    render(<Button labelHiddenBelow="sm">Social</Button>);
    expect(screen.queryByTestId('button-label')).toBeNull();
    expect(screen.getByRole('button', { name: 'Social' }).textContent).toBe('Social');
  });

  it('without the new props renders children as before', () => {
    render(<Button>Plain</Button>);
    expect(screen.getByRole('button').innerHTML).toBe('Plain');
  });
});
