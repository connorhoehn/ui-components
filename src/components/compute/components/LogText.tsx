import { Fragment, memo, type ReactNode } from 'react';

const EXT = '(?:tsx?|jsx?|mjs|cjs|json|mdx?|py|go|rs|sql|css|html|ya?ml|toml|sh|txt|log|snap)';
// Order matters: a path may hold a word or a number the later ones look for.
const TOKENS = new RegExp([
  `(?<path>(?:[\\w@.*-]*/)*[\\w@.*-]+\\.${EXT}\\b(?::\\d+(?::\\d+)?)?|(?:\\.{0,2}/)?(?:[\\w@.-]+/){2,}[\\w@.*-]*|(?:\\./|\\.\\./)[\\w@.*/-]+|\\b(?:src|test|tests|lib|docs|scripts)/[\\w@.*/-]*)`,
  '(?<fail>\\bFAIL(?:ED)?\\b|[×✗]|\\b[1-9]\\d* (?:failed|failing|failures?|errors?)\\b|\\bfail [1-9]\\d*|\\b(?:[A-Z]\\w*)?Error\\b|\\bExit code [1-9]\\d*)',
  '(?<pass>\\bPASS(?:ED)?\\b|✓|\\b\\d+ (?:passed|passing)\\b|\\bpass [1-9]\\d*|\\b0 (?:failed|failures|errors)\\b)',
  '(?<unit>\\b\\d[\\d.,]*(?:ms|s|m|%|k|x| ?[KMG]B)(?![\\w]))',
  '(?<flag>(?:^|\\s)--?[a-zA-Z][\\w-]*)',
].join('|'), 'g');

const COLOR: Record<string, string> = {
  path: 'text-code-blue', fail: 'text-code-red', pass: 'text-code-green', unit: 'text-code-yellow', flag: 'text-code-peach',
};

/** A log line with its paths, results, measures and flags each in their own colour. */
export const LogText = memo(function LogText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let from = 0;
  for (const match of text.matchAll(TOKENS)) {
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)?.[0];
    if (!kind || !match[0]) continue;
    if (match.index > from) parts.push(<Fragment key={from}>{text.slice(from, match.index)}</Fragment>);
    parts.push(<span key={`${match.index}t`} data-log-token={kind} className={COLOR[kind]}>{match[0]}</span>);
    from = match.index + match[0].length;
  }
  if (from === 0) return <>{text}</>;
  return <>{parts}{text.slice(from)}</>;
});
