// Dark palette contract — the shipped token CSS must carry a
// [data-theme="dark"] override block so consumers flipping
// `data-theme="dark"` on the document root (or any subtree wrapper) get a
// real dark palette instead of an inert toggle.
//
// Three layers of assertion:
//   1. Source contract: src/styles.css contains the block, after @theme,
//      covering every color token @theme defines (minus the deliberately
//      theme-invariant --color-code-* / --color-video-* families).
//   2. Consistency: the CSS values mirror the darkTheme preset in
//      src/theme/presets.ts (single-source-of-truth direction).
//   3. Behavior: in jsdom, a subtree with data-theme="dark" resolves token
//      custom properties to the dark values while the rest of the document
//      keeps the light ones. (jsdom's getComputedStyle DOES cascade and
//      inherit custom properties from injected stylesheets — verified — so
//      this is a real cascade test, not a raw-text fallback.)
//   4. Built artifact: dist/ui-components.css (the "./styles.css" export)
//      carries the block. dist/ is committed, so a release without a fresh
//      build fails here.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { darkTheme } from '../presets';

const srcCss = readFileSync(resolve(__dirname, '../../styles.css'), 'utf8');

/** Extract the body of the first block opened by `marker` (brace-matched). */
function blockBody(css: string, marker: string): string {
  const start = css.indexOf(marker);
  if (start === -1) throw new Error(`marker not found: ${marker}`);
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  throw new Error(`unbalanced block: ${marker}`);
}

function tokenNames(body: string): Set<string> {
  return new Set([...body.matchAll(/(--color-[a-z0-9-]+)\s*:/g)].map((m) => m[1]!));
}

function tokenValue(body: string, name: string): string | undefined {
  const m = body.match(new RegExp(`${name}\\s*:\\s*([^;]+);`));
  return m?.[1]?.trim();
}

const themeBody = blockBody(srcCss, '@theme');
const darkBody = blockBody(srcCss, '[data-theme="dark"]');

describe('dark token block — source contract (src/styles.css)', () => {
  it('defines a [data-theme="dark"] override block after the @theme block', () => {
    expect(srcCss.indexOf('[data-theme="dark"]')).toBeGreaterThan(srcCss.indexOf('@theme'));
  });

  it('overrides key tokens with dark values', () => {
    expect(tokenValue(darkBody, '--color-surface')).toBe('#1e293b');
    expect(tokenValue(darkBody, '--color-surface-panel')).toBe('#0f172a');
    expect(tokenValue(darkBody, '--color-text-primary')).toBe('#f1f5f9');
    expect(tokenValue(darkBody, '--color-border')).toBe('#334155');
    expect(tokenValue(darkBody, '--color-primary')).toBe('#8b91ff');
    // Inverse pair flips in dark mode.
    expect(tokenValue(darkBody, '--color-surface-inverse')).toBe('#f8fafc');
    expect(tokenValue(darkBody, '--color-text-inverse')).toBe('#0f172a');
    // Tone-scale pairs: dark bg tint + light fg.
    expect(tokenValue(darkBody, '--color-success-bg')).toBe('#064e3b');
    expect(tokenValue(darkBody, '--color-success-fg')).toBe('#6ee7b7');
    // Native form controls follow.
    expect(darkBody).toContain('color-scheme: dark');
  });

  it('covers EVERY @theme color token except the theme-invariant families', () => {
    // Three families are theme-invariant ON PURPOSE and must stay out of
    // the dark block: --color-code-* (Catppuccin Mocha), --color-video-*
    // (near-black stage) and --color-call-chrome-* (the call card, which
    // is dark in both themes the way Meet/Zoom/Teams render it). See the
    // comment beside each family in styles.css.
    //
    // --color-paper-* used to be the fourth (white in both themes); since
    // 2.383.0 it flips with the theme and is covered by the paper test below.
    const invariant = (name: string) =>
      name.startsWith('--color-code-') ||
      name.startsWith('--color-video-') ||
      name.startsWith('--color-call-chrome');
    const light = [...tokenNames(themeBody)].filter((n) => !invariant(n));
    const dark = tokenNames(darkBody);
    const missing = light.filter((n) => !dark.has(n));
    expect(missing).toEqual([]);
    // And the dark block introduces no tokens the light theme lacks.
    const lightSet = tokenNames(themeBody);
    const extra = [...dark].filter((n) => !lightSet.has(n));
    expect(extra).toEqual([]);
  });

  it('leaves the call-chrome family OUT of the dark block, on purpose', () => {
    // The regression this guards: call chrome painted with a flipping
    // token (`bg-surface-inverse`) went white in dark mode while its
    // children stayed white — an unusable, fully invisible call widget.
    // If someone "completes" the dark palette by adding these here, the
    // bug comes straight back.
    expect(tokenValue(themeBody, '--color-call-chrome')).toBe('#0f172a');
    expect(tokenValue(themeBody, '--color-call-chrome-border')).toBe('rgba(255, 255, 255, 0.1)');
    for (const name of tokenNames(darkBody)) {
      expect(name.startsWith('--color-call-chrome')).toBe(false);
    }
  });

  it('flips the paper family WITH its ink in the dark block, and prints it white', () => {
    // Up to 2.381.0 paper was white in both themes on the operator's call;
    // the 2026-09-23 page-editor mockups reversed it: dark theme, dark sheet,
    // light ink. The regression this guards is the one this codebase has
    // shipped three times in three permutations: a surface and an ink on
    // DIFFERENT schedules. So the rule is the whole family or none of it —
    // a dark block that re-tones the sheet but forgets an ink leaves
    // slate-on-slate prose, which still "renders" and passes a screenshot
    // probe; and paper is never painted with --color-text-*, which the
    // console skies and the print block re-tone on their own schedules.
    const family = ['--color-paper', '--color-paper-ink', '--color-paper-ink-muted', '--color-paper-ink-subtle', '--color-paper-border', '--color-paper-hover'];
    expect(tokenValue(themeBody, '--color-paper')).toBe('#ffffff');
    expect(tokenValue(themeBody, '--color-paper-ink')).toBe('#0f172a');
    expect(tokenValue(darkBody, '--color-paper')).toBe('#1e293b');
    expect(tokenValue(darkBody, '--color-paper-ink')).toBe('#f1f5f9');
    for (const name of family) {
      expect(tokenValue(themeBody, name), name).toBeTruthy();
      expect(tokenValue(darkBody, name), name).toBeTruthy();
    }
    // Nothing in the family beyond the six: a seventh paper token added to
    // one block and not the other is the drift this test exists to catch.
    for (const body of [themeBody, darkBody]) {
      const paper = [...tokenNames(body)].filter((n) => n.startsWith('--color-paper')).sort();
      expect(paper).toEqual([...family].sort());
    }
    // The dark sheet must stay lighter than the dark desk it floats on, and
    // the sheet's ink must be the LIGHT palette's ink ramp, not a themed one.
    expect(tokenValue(darkBody, '--color-workspace')).toBe('#0a1120');
    expect(tokenValue(darkBody, '--color-paper-ink')).not.toBe(tokenValue(darkBody, '--color-paper'));

    // Print restores the light family under both roots, so a dark-mode
    // "Print to PDF" is still ink on white paper.
    // The LAST `@media print {` — the phrase also appears in comments above it.
    const printBody = blockBody(srcCss.slice(srcCss.lastIndexOf('@media print {')), '@media print {');
    const printRoot = blockBody(printBody, '[data-theme="dark"]');
    for (const name of family) {
      expect(tokenValue(printRoot, name), name).toBe(tokenValue(themeBody, name));
    }
  });

  it('does not touch the light values in @theme', () => {
    expect(tokenValue(themeBody, '--color-surface')).toBe('#ffffff');
    expect(tokenValue(themeBody, '--color-text-primary')).toBe('#0f172a');
    expect(tokenValue(themeBody, '--color-primary')).toBe('#5a61ff');
  });
});

describe('dark token block — mirrors the darkTheme preset', () => {
  it('agrees with src/theme/presets.ts on the shared tokens', () => {
    expect(tokenValue(darkBody, '--color-primary')).toBe(darkTheme.primary);
    expect(tokenValue(darkBody, '--color-text-primary')).toBe(darkTheme.textPrimary);
    expect(tokenValue(darkBody, '--color-text-secondary')).toBe(darkTheme.textSecondary);
    expect(tokenValue(darkBody, '--color-surface')).toBe(darkTheme.surface);
    expect(tokenValue(darkBody, '--color-surface-panel')).toBe(darkTheme.background);
    expect(tokenValue(darkBody, '--color-border')).toBe(darkTheme.border);
    expect(tokenValue(darkBody, '--color-danger')).toBe(darkTheme.danger);
    expect(tokenValue(darkBody, '--color-success')).toBe(darkTheme.success);
    expect(tokenValue(darkBody, '--color-warning')).toBe(darkTheme.warning);
    expect(tokenValue(darkBody, '--color-info')).toBe(darkTheme.info);
    expect(tokenValue(darkBody, '--color-danger-bg')).toBe(darkTheme.dangerLight);
    expect(tokenValue(darkBody, '--color-success-bg')).toBe(darkTheme.successLight);
    expect(tokenValue(darkBody, '--color-warning-bg')).toBe(darkTheme.warningLight);
    expect(tokenValue(darkBody, '--color-info-bg')).toBe(darkTheme.infoLight);
  });
});

describe('dark token block — jsdom cascade (subtree scoping)', () => {
  it('a data-theme="dark" subtree resolves dark values; the rest stays light', () => {
    // Inject a light :root baseline (stand-in for the @theme output, which
    // jsdom cannot parse) plus the REAL dark block from styles.css.
    const style = document.createElement('style');
    style.textContent = `
      :root { --color-surface: #ffffff; --color-text-primary: #0f172a; }
      ${`[data-theme="dark"] {${darkBody}}`}
    `;
    document.head.appendChild(style);

    const light = document.createElement('div');
    const dark = document.createElement('div');
    dark.setAttribute('data-theme', 'dark');
    const darkChild = document.createElement('span');
    dark.appendChild(darkChild);
    document.body.append(light, dark);

    try {
      expect(getComputedStyle(light).getPropertyValue('--color-surface').trim()).toBe('#ffffff');
      // The wrapper itself flips…
      expect(getComputedStyle(dark).getPropertyValue('--color-surface').trim()).toBe('#1e293b');
      // …and custom properties inherit, so descendants follow.
      expect(getComputedStyle(darkChild).getPropertyValue('--color-surface').trim()).toBe('#1e293b');
      expect(getComputedStyle(darkChild).getPropertyValue('--color-text-primary').trim()).toBe('#f1f5f9');
    } finally {
      style.remove();
      light.remove();
      dark.remove();
    }
  });
});

describe('dark token block — built artifact (dist/ui-components.css)', () => {
  // dist/ is committed; the "./styles.css" export resolves to this file, so
  // this is what consumers actually load. A release that edits src/styles.css
  // without `npm run build` fails here.
  const distCss = readFileSync(resolve(__dirname, '../../../dist/ui-components.css'), 'utf8');

  it('ships the [data-theme="dark"] block with the dark values', () => {
    // Lightning CSS drops the attribute quotes when minifying.
    // The whole selector: the editor's tone has a dark block of its own, [data-theme=dark][data-editor-tone=dark].
    const marker = distCss.includes('[data-theme=dark]{') ? '[data-theme=dark]{' : '[data-theme="dark"] {';
    expect(distCss).toContain(marker);
    const distDark = blockBody(distCss, marker);
    expect(tokenValue(distDark, '--color-surface')).toBe('#1e293b');
    expect(tokenValue(distDark, '--color-text-primary')).toBe('#f1f5f9');
    expect(tokenValue(distDark, '--color-primary')).toBe('#8b91ff');
  });
});
