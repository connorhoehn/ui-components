// src/lib/luminance.ts
//
// How light a colour that is data is (a person's colour, a chosen fill), and
// which ink reads on it. Tokens cannot answer that: they flip with the theme
// while the colour stays. Internal helper, not exported from any public barrel.

/**
 * Relative luminance of a CSS colour, 0 (black) to 1 (white), or `null` when
 * the string isn't a form we can read (a `var(--x)`, an `hsl()`, a named
 * colour). Callers treat `null` as "don't guess".
 *
 * Only hex and `rgb()/rgba()` are parsed on purpose: those are the two forms
 * such a colour actually arrives in (a palette constant, or a per-user
 * colour from a presence payload), and a half-hearted colour parser that
 * silently mis-reads the rest is worse than one that admits defeat.
 */
export function luminanceOf(color: string): number | null {
  const value = color.trim();
  let r: number, g: number, b: number;
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(value);
  if (hex) {
    const digits = hex[1];
    const short = digits.length <= 4;
    const part = (i: number) =>
      short
        ? parseInt(digits[i] + digits[i], 16)
        : parseInt(digits.slice(i * 2, i * 2 + 2), 16);
    [r, g, b] = [part(0), part(1), part(2)];
  } else {
    const rgb = /^rgba?\(\s*([0-9.]+)[\s,]+([0-9.]+)[\s,]+([0-9.]+)/i.exec(value);
    if (!rgb) return null;
    [r, g, b] = [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }
  if (![r, g, b].every((n) => Number.isFinite(n))) return null;
  // sRGB relative luminance (WCAG 2.x).
  const channel = (n: number) => {
    const c = n / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Black-on-light or white-on-dark, whichever has the higher contrast. White when the colour cannot be read. */
export function inkOn(background: string): string {
  const luminance = luminanceOf(background);
  // Above this, black's contrast ratio with the colour passes white's.
  return luminance !== null && luminance > 0.179 ? '#0f172a' : '#ffffff';
}
