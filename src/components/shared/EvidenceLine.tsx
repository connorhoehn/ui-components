import { Fragment, type ReactNode } from 'react';
import { DetailSection } from './DetailSection';
import { Stack } from '../ui/Stack';
import { T } from './Text';

/**
 * One figure and the sample it comes from (since NEXT): `{ count: 4, of: 12,
 * unit: 'run' }` reads "4 of 12 runs"; with no `count`, `{ of: 12, unit:
 * 'run' }` reads "12 runs". There is no way to write a figure without its n.
 */
export interface EvidenceFigure {
  count?: number;
  /** The sample size: how many the figure was counted from. */
  of: number;
  /** Singular noun for one of the sample (`run`). */
  unit: string;
  /** Plural noun. Default: `unit` + `s`. */
  unitPlural?: string;
}

/** Text between figures, or a figure. Parts join with a space, except before punctuation. */
export type EvidencePart = string | EvidenceFigure;

export interface EvidenceSentence {
  id?: string;
  parts: EvidencePart[];
}

export interface EvidenceLineProps {
  /** One entry per sentence: the parts, or `{ id, parts }`. */
  sentences: Array<EvidencePart[] | EvidenceSentence>;
  /** The counting window: "In the last N days" opens the first sentence. */
  windowDays?: number;
  /** With a title the line is a `DetailSection` (heading variant); without one, the bare sentences. */
  title?: string;
  /** Default: "Counted with the number each figure comes from." when titled. */
  description?: ReactNode;
  as?: 'h2' | 'h3' | 'h4';
  first?: boolean;
  /** Shown when `sentences` is empty. Default "Nothing counted yet." */
  emptyText?: string;
  className?: string;
  /** Default `evidence-line`; each sentence is `evidence-sentence`. */
  'data-testid'?: string;
}

const plural = (n: number, f: Pick<EvidenceFigure, 'unit' | 'unitPlural'>) => (n === 1 ? f.unit : f.unitPlural ?? `${f.unit}s`);

/** "4 of 12 runs", "12 runs", "1 run" (since NEXT). */
export function evidenceFigureText(f: EvidenceFigure): string {
  return f.count == null ? `${f.of} ${plural(f.of, f)}` : `${f.count} of ${f.of} ${plural(f.of, f)}`;
}

const isFigure = (p: EvidencePart): p is EvidenceFigure => typeof p === 'object' && p != null;
const toSentence = (s: EvidencePart[] | EvidenceSentence): EvidenceSentence => (Array.isArray(s) ? { parts: s } : s);

/** A sentence's plain text (since NEXT), with the window prefix when given. */
export function evidenceSentenceText(parts: EvidencePart[], windowDays?: number): string {
  const words = parts.map((p) => (isFigure(p) ? evidenceFigureText(p) : p));
  if (windowDays != null) words.unshift(`In the last ${windowDays} days`);
  return words.reduce((acc, w) => (!acc ? w : /^[.,;:!?)]/.test(w) ? acc + w : `${acc} ${w}`), '');
}

/**
 * Evidence line (since NEXT): sentences that pair each figure with its sample
 * size ("In the last 30 days 4 of 12 runs were given a runbook."). Figures
 * are `EvidenceFigure`s, so the rule that a figure is never shown without
 * its n lives here; each figure is a tabular-number span with
 * `data-evidence-figure`, `data-count` and `data-of`.
 */
export function EvidenceLine({
  sentences, windowDays, title, description, as = 'h2', first, emptyText = 'Nothing counted yet.', className,
  'data-testid': testId = 'evidence-line',
}: EvidenceLineProps) {
  const list = sentences.map(toSentence);
  const body = (
    <Stack gap="xs" className={title ? undefined : className} data-testid={title ? undefined : testId}>
      {list.length === 0 && <T size="sm" tone="secondary" wrap data-testid="evidence-empty">{emptyText}</T>}
      {list.map((s, i) => {
        const parts: EvidencePart[] = i === 0 && windowDays != null ? [`In the last ${windowDays} days`, ...s.parts] : s.parts;
        let prev = '';
        return (
          <T key={s.id ?? `${i}-${evidenceSentenceText(s.parts)}`} size="sm" tone="secondary" wrap data-testid="evidence-sentence">
            {parts.map((p, j) => {
              const text = isFigure(p) ? evidenceFigureText(p) : p;
              const gap = j > 0 && !/^[.,;:!?)]/.test(text) && prev !== '' ? ' ' : '';
              prev = text;
              return (
                <Fragment key={j}>
                  {gap}
                  {isFigure(p)
                    // A plain inline span, not `T` (a flex row), so the figure stays in the sentence's flow.
                    ? <span className="font-medium tabular-nums text-text-primary" data-evidence-figure="" data-of={p.of} {...(p.count != null ? { 'data-count': p.count } : {})}>{text}</span>
                    : text}
                </Fragment>
              );
            })}
          </T>
        );
      })}
    </Stack>
  );
  if (!title) return body;
  return (
    <DetailSection as={as} variant="heading" first={first} title={title} className={className}
      description={description ?? 'Counted with the number each figure comes from.'} data-testid={testId}>
      {body}
    </DetailSection>
  );
}

export default EvidenceLine;
