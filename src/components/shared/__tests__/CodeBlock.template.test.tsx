import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlock } from '../CodeBlock';

const TEMPLATE = 'Hello {{name}},\nyour order {{ order.id }} is <ready>.\nconst x = "not code" {{}} {{a\nb}}';

describe('CodeBlock language="template"', () => {
  it('colours only the {{…}} placeholders with the variable token', () => {
    const { container } = render(<CodeBlock code={TEMPLATE} language="template" />);
    const vars = [...container.querySelectorAll('.tok-variable')].map((el) => el.textContent);
    expect(vars).toEqual(['{{name}}', '{{ order.id }}']);
    // Plain text otherwise: no keyword or string colouring, and markup is escaped.
    expect(container.querySelector('.tok-keyword, .tok-string')).toBeNull();
    expect(container.querySelector('ready')).toBeNull();
    expect(container.querySelector('code')?.textContent).toBe(TEMPLATE);
    expect(container.firstElementChild).toHaveAttribute('data-language', 'template');
  });

  it('keeps line numbers, one per line', () => {
    const { container } = render(<CodeBlock code={TEMPLATE} language="template" showLineNumbers />);
    const gutter = container.querySelector('[aria-hidden="true"]');
    expect([...(gutter?.children ?? [])].map((el) => el.textContent)).toEqual(['1', '2', '3', '4']);
    expect(container.querySelectorAll('.tok-variable')).toHaveLength(2);
  });

  it('wraps long lines with each number beside its line', () => {
    const { container } = render(<CodeBlock code={TEMPLATE} language="template" showLineNumbers wrap />);
    const code = container.querySelector('code[data-wrap="true"]');
    expect(code).not.toBeNull();
    expect(container.querySelector('pre')?.className).toContain('whitespace-pre-wrap');
    expect([...container.querySelectorAll('code [aria-hidden="true"]')].map((el) => el.textContent)).toEqual(['1', '2', '3', '4']);
    expect([...container.querySelectorAll('.tok-variable')].map((el) => el.textContent)).toEqual(['{{name}}', '{{ order.id }}']);
  });
});
