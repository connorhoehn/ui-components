// 2.557.0 — four gaps the Storymaker Studio's Loops page found with the
// ui-dom-audit (space.S1, type.T8, layout.L2): MarkdownView, MetaLine and
// ConnectionPill internals onto the 4px spacing scale and the label face, and
// the missing Stop / Relaunch glyphs. Each case reads every spacing utility a
// component renders and checks it against the scale (0 4 8 12 16 24 32 40),
// so a new off-scale class anywhere inside fails here, not in a host's audit.
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MarkdownView } from '../MarkdownView';
import { MetaLine } from '../MetaLine';
import { ConnectionPill } from '../ConnectionPill';
import { WrappedConnectionPill } from '../../../integrations/realtime-modules/WrappedConnectionPill';
import * as Icons from '../../ui/Icons';
import * as Shared from '../index';
import * as Root from '../../../index';

const SCALE = new Set([0, 4, 8, 12, 16, 24, 32, 40]);
const SPACING = /^-?(?:p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|space-[xy])-(?:([\d.]+)|\[(\d+(?:\.\d+)?)px\])$/;

/** Every spacing utility under `root` that resolves off the 4px scale. */
function offScale(root: Element): string[] {
  const bad: string[] = [];
  for (const el of [root, ...root.querySelectorAll('*')]) {
    for (const cls of (el.getAttribute('class') ?? '').split(/\s+/)) {
      const util = cls.split(':').pop() ?? '';
      const m = SPACING.exec(util);
      if (!m) continue;
      const px = m[1] !== undefined ? Number(m[1]) * 4 : Number(m[2]);
      if (!SCALE.has(px)) bad.push(`${el.tagName.toLowerCase()}.${cls}`);
    }
  }
  return bad;
}

const classes = (el: Element | null) => (el?.getAttribute('class') ?? '').split(/\s+/);

const REPORT = `# Report

Intro with \`inline code\` and a [link](https://example.com).

## Findings

- one
- two with \`code\`
  - nested

1. first
2. second

> quoted

| Helper | State |
| --- | --- |
| a1 | running |

---

#### Small heading

\`\`\`ts
export const x = 1;
\`\`\`
`;

describe('MarkdownView on the 4px scale (2.557.0)', () => {
  it.each(['sm', 'md', 'lg'] as const)('renders no off-scale spacing at %s', (scale) => {
    render(<MarkdownView markdown={REPORT} scale={scale} />);
    expect(offScale(screen.getByTestId('markdown-view'))).toEqual([]);
  });

  it('pads table cells 8px tall, indents lists 24px, drops inline code block padding', () => {
    const { container } = render(<MarkdownView markdown={REPORT} />);
    for (const cell of container.querySelectorAll('th, td')) {
      expect(classes(cell)).toContain('py-2');
      expect(classes(cell)).not.toContain('py-1.5');
    }
    for (const list of container.querySelectorAll('ul, ol')) {
      expect(classes(list)).toContain('pl-6');
      expect(classes(list)).not.toContain('pl-5');
    }
    for (const code of container.querySelectorAll('[data-ui-inline-code]')) {
      expect(classes(code)).toContain('py-0');
      expect(classes(code)).not.toContain('py-0.5');
    }
  });

  it('draws table headers in the DataTable header face (12px) at sm and md', () => {
    const { container, unmount } = render(<MarkdownView markdown={REPORT} />);
    expect(classes(container.querySelector('th'))).toContain('text-[12px]');
    unmount();
    const lg = render(<MarkdownView markdown={REPORT} scale="lg" />);
    expect(classes(lg.container.querySelector('th'))).toContain('text-sm');
  });

  it('marks every raw element it renders as a library part (data-ui-part)', () => {
    render(<MarkdownView markdown={REPORT} />);
    const root = screen.getByTestId('markdown-view');
    const raw = root.querySelectorAll('p, ul, ol, li, blockquote, hr, table, th, td, a, h1, h2, h4, [data-ui-inline-code]');
    expect(raw.length).toBeGreaterThan(10);
    for (const el of raw) expect(el.hasAttribute('data-ui-part')).toBe(true);
    // The root stays the component's own (test id, scale), not a part.
    expect(root.hasAttribute('data-ui-part')).toBe(false);
  });

  it('keeps GFM task-list classes on list items', () => {
    const { container } = render(<MarkdownView markdown={'- [x] done\n- [ ] open'} />);
    expect(container.querySelectorAll('li.task-list-item')).toHaveLength(2);
  });
});

describe('MetaLine on the 4px scale (2.557.0)', () => {
  it('uses 4px gaps around separators and between wrapped lines', () => {
    render(<MetaLine items={['Loop', '3 helpers', '2 running']} data-testid="meta" />);
    const line = screen.getByTestId('meta');
    expect(offScale(line)).toEqual([]);
    expect(classes(line)).toEqual(expect.arrayContaining(['gap-x-1', 'gap-y-1']));
    expect(classes(line)).not.toContain('gap-x-1.5');
    expect(classes(line)).not.toContain('gap-y-0.5');
    for (const unit of line.children) expect(classes(unit)).toContain('gap-1');
  });
});

describe('ConnectionPill label face (2.557.0)', () => {
  it('draws the label in the body face, 12px medium, with a 4px dot gap', () => {
    render(<ConnectionPill state="connected" />);
    const pill = screen.getByRole('status');
    expect(classes(pill)).not.toContain('font-mono');
    expect(classes(pill)).toEqual(expect.arrayContaining(['gap-1', 'text-[12px]']));
    expect(offScale(pill)).toEqual([]);
    expect(classes(screen.getByText('Connected'))).toContain('font-medium');
  });

  it('keeps the code face only on the terminal tone', () => {
    render(<ConnectionPill state="connected" tone="code" />);
    expect(classes(screen.getByRole('status'))).toContain('font-mono');
  });

  it('WrappedConnectionPill inherits the face without an API change', () => {
    render(<WrappedConnectionPill socket={{ connectionState: 'reconnecting' }} className="ml-2" />);
    const pill = screen.getByRole('status');
    expect(classes(pill)).not.toContain('font-mono');
    expect(classes(pill)).toEqual(expect.arrayContaining(['gap-1', 'ml-2']));
    expect(offScale(pill)).toEqual([]);
  });
});

describe('Stop and Relaunch icons (2.557.0)', () => {
  it.each([
    ['StopCircleIcon', Icons.StopCircleIcon],
    ['RelaunchIcon', Icons.RelaunchIcon],
  ] as const)('%s renders on the 16px glyph grid and is exported', (name, Glyph) => {
    const { container } = render(<Glyph size={20} data-testid="glyph" />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 16 16');
    expect(svg?.getAttribute('width')).toBe('20');
    expect(svg?.getAttribute('stroke')).toBe('currentColor');
    expect(svg?.getAttribute('stroke-width')).toBe('1.5');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.children.length).toBeGreaterThan(1);
    expect((Shared as Record<string, unknown>)[name]).toBe(Glyph);
    expect((Root as Record<string, unknown>)[name]).toBe(Glyph);
  });
});
