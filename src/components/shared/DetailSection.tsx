// DetailSection — a titled block inside a detail surface, separated from what
// precedes it by a hairline.
//
// This exists because the same twenty lines kept being hand-rolled in every
// drawer and thread page: a uppercase tracking-wide caption, an optional hint
// beside it, a gap, then content — each copy drifting a little in size and
// spacing. Consolidating it also fixes the thing those copies all missed,
// which is the boundary itself: without a rule, section two reads as a
// continuation of section one.
//
// The divider is drawn ABOVE the section and suppressed on the first one
// (`first`), so a caller can map over sections without special-casing the
// head of the list or ending up with a stray rule under the header.

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { useDensitySize } from './Density';
import { Divider } from './Divider';
import { SectionLabel } from './SectionLabel';

/** When a `heading` DetailSection shows its `actions` (since 2.538.0). */
export type DetailSectionActionsVisibility = 'hover' | 'always';

export interface DetailSectionProps {
  title: string;
  /** Semantic heading level, independent of visual size. Default h3 preserves nested detail sections; use h2 directly under a page title. */
  as?: 'h2' | 'h3' | 'h4';
  /** Quiet qualifier beside the title — a count, a state, a caveat. */
  hint?: ReactNode;
  /** Right-aligned affordance for this section only. */
  actions?: ReactNode;
  /**
   * `heading` variant (since 2.538.0): `hover` (default) keeps `actions` quiet
   * until the section is hovered or focused; `always` shows them at all times,
   * for a section whose action is the page's primary one. The `label` variant
   * always shows its actions. `data-actions-visibility` on the actions span.
   */
  actionsVisibility?: DetailSectionActionsVisibility;
  /** Suppress the leading rule. Use on the first section of a surface. */
  first?: boolean;
  /**
   * `label` (default): a small uppercase caption under a hairline, for a
   * drawer or side panel. `heading` (since 2.386.15): a 16px sentence-case
   * heading for a document-like body (a work item's Brief); its `actions`
   * stay quiet until the section is hovered or focused (always shown where
   * there is no hover). Since 2.504.0 the `heading` variant draws the same
   * leading hairline as `label` (suppressed by `first`): stacked heading
   * sections with no rule read as one long section.
   */
  variant?: 'label' | 'heading';
  /**
   * `heading` only. `md` (default) is the 16px heading. `lg` (since 2.390.0)
   * is a page's section heading — 19px semibold on a 28px row, sentence case
   * ("What needs attention", "Plan next", "Why this matters"). `sm` (since
   * 2.429.0) is the body step — a 14px semibold heading over a 12px
   * description (`T size="sm"` / `T size="xs"`) — for a section inside a
   * tabbed pane beside `PageSection size="sm"`.
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * `heading` only: one line under the heading, before the content — what
   * the section is for ("Add enough detail for an engineer or agent to know
   * what success looks like."). Since 2.390.0.
   */
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
}

export function DetailSection({
  title, as: Heading = 'h3', hint, actions, actionsVisibility = 'hover', first = false, variant = 'label', size: sizeProp, description, children, className, 'data-testid': testId,
}: DetailSectionProps) {
  const size = useDensitySize<'sm' | 'md' | 'lg'>('DetailSection', sizeProp, { comfortable: 'md', compact: 'sm' });
  if (variant === 'heading') {
    const lg = size === 'lg';
    const sm = size === 'sm';
    const hasDescription = description != null && description !== false;
    return (
      <section data-ui-part="" className={cn('group/section', className)} data-variant="heading" data-size={size} {...(testId ? { 'data-testid': testId } : {})}>
        {!first && <Divider spacing="md" />}
        {/* One line is a 24px row: a hover action may be taller, but its box is
            capped, so it never pushes the body down (the mockup's heading →
            text pitch is 24px). A title that wraps makes the row as tall as it is. */}
        {/* sm / md: 4px under the title row (2px before 2.520.0, G129-1: off the 4px scale). */}
        <div className={cn('flex items-center gap-2', lg ? 'min-h-7' : 'min-h-6', lg ? (hasDescription ? 'mb-0' : 'mb-2') : 'mb-1')} data-detail-section-title-row="">
          <Heading className={cn('m-0 font-semibold text-text-primary', lg ? 'text-[19px] leading-7' : sm ? 'text-sm leading-5' : 'text-base leading-6')}>{title}</Heading>
          {hint != null && <span className={cn('min-w-0 truncate text-text-tertiary', sm ? 'text-xs' : 'text-[13px]')}>{hint}</span>}
          {actions != null && (
            <>
              <span className="flex-1" />
              <span
                className={cn('flex items-center gap-1', lg ? 'max-h-7' : 'max-h-6', actionsVisibility === 'hover' && 'opacity-0 transition-opacity focus-within:opacity-100 group-hover/section:opacity-100 [@media(hover:none)]:opacity-100')}
                data-actions-visibility={actionsVisibility}
              >
                {actions}
              </span>
            </>
          )}
        </div>
        {hasDescription && (
          <p className={cn('m-0 text-text-secondary', lg ? '-mt-1 mb-2 text-[15px] leading-6' : sm ? 'mb-2 text-xs leading-4' : 'mb-2 text-[13px] leading-5')} data-testid={testId ? `${testId}-description` : undefined}>
            {description}
          </p>
        )}
        {children}
      </section>
    );
  }
  return (
    <section data-ui-part="" className={cn(className)} {...(testId ? { 'data-testid': testId } : {})}>
      {!first && <Divider spacing="md" />}
      <div className="mb-2 flex items-baseline gap-2">
        {/* The panel caption is `SectionLabel` (12px bold caps, 0.06em), so a
            record's sections and a settings card's captions are one weight
            (since 2.515.1; was 12px semibold, tracking-wide). */}
        <SectionLabel as={Heading} className="m-0">{title}</SectionLabel>
        {hint != null && <span className="min-w-0 truncate text-xs text-text-tertiary">{hint}</span>}
        {actions != null && (
          <>
            <span className="flex-1" />
            {actions}
          </>
        )}
      </div>
      {children}
    </section>
  );
}

export default DetailSection;
