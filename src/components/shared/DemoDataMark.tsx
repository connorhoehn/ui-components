import Chip from './Chip';
import { Tooltip } from './Tooltip';

/** The mark's label (since NEXT). */
export const DEMO_DATA_LABEL = 'Demo data';
/** What the mark means, in words: its tooltip and accessible name (since NEXT). */
export const DEMO_DATA_SENTENCE = 'These figures are sample data written for the demo. They do not change when you use the app.';

export interface DemoDataMarkProps {
  /** Whether to draw the mark. Default `true`; `false` renders nothing, so a host can pass its "is this a fixture?" flag. */
  show?: boolean;
  /** The chip text. Default `Demo data`. */
  label?: string;
  /** The tooltip sentence and the second half of the accessible name. Default `DEMO_DATA_SENTENCE`; `null` for no tooltip. */
  sentence?: string | null;
  size?: 'xs' | 'sm';
  className?: string;
  /** Default `demo-data-mark`. */
  'data-testid'?: string;
}

/**
 * The "Demo data" mark (since NEXT): a small warning chip for a row, section
 * or page whose figures come from a hand-written fixture, with a tooltip
 * that says what that means. One mark everywhere, so a reader learns it once.
 */
export function DemoDataMark({
  show = true,
  label = DEMO_DATA_LABEL,
  sentence = DEMO_DATA_SENTENCE,
  size = 'xs',
  className,
  'data-testid': testId = 'demo-data-mark',
}: DemoDataMarkProps) {
  if (!show) return null;
  const chip = (
    <Chip tone="warning" size={size} className={className} data-testid={testId} aria-label={sentence ? `${label}: ${sentence}` : label}>
      {label}
    </Chip>
  );
  return sentence ? <Tooltip content={sentence}>{chip}</Tooltip> : chip;
}

export default DemoDataMark;
