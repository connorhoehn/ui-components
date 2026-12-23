// src/components/shared/ImageFilmstrip.tsx
//
// One image shown whole and large, with a strip of its sibling views under it
// (Storymaker concepts §4/§5: the approved concept beside "Full · front ·
// side · back · ¾ · +2"). Choosing a thumbnail puts that view in the large
// frame. The large frame is an `ImageCompare` pane (`fit="contain"`, a click
// opens the lightbox), so the picture is never cropped; each thumbnail is a
// small contained frame too.
//
// Not the slide editor's `Filmstrip` (numbered 16:9 slides down a rail) and
// not `FrameStrip` (a scrubbable animation sequence): this is a set of views
// of one subject.
//
// Markers: `data-image-filmstrip`, each thumbnail `data-filmstrip-thumb` with
// `aria-pressed` on the one shown; every frame `data-image-fit="contain"`.
// With `navigation` (2.546.0): `<testid>-nav` holds `-prev`, `-current-label`,
// `-position` and `-next`; with `maxWidth` the root carries `data-max-width`.

import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Stack, Inline } from '../ui/Stack';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { ChevronIcon } from '../ui/Icons';
import { IMAGE_MAX_WIDTH, type ImageMaxWidth } from '../image/imageMaxWidth';
import Chip from './Chip';
import { ImageCompare, type ImageCompareAspect } from './ImageCompare';

export interface ImageFilmstripItem {
  id: string;
  src: string;
  /** "Full", "Front", "Side". The thumbnail's name and the large frame's caption. */
  label: string;
  alt?: string;
  /** A quieter caption line in the large frame ("v2 · approved 9:05"). */
  description?: string;
}

export interface ImageFilmstripProps {
  items: readonly ImageFilmstripItem[];
  /** The view in the large frame (controlled). */
  value?: string;
  /** The first view shown (uncontrolled). Default: the first item. */
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** A chip over the strip naming what this is: "Approved concept · v2". */
  caption?: ReactNode;
  /** The large frame's aspect. Default `landscape`. */
  aspect?: ImageCompareAspect;
  /** Thumbnails shown before "+N more". Default 6. */
  maxThumbs?: number;
  /** "+N more": open the full set (a versions tab, a lightbox). Without it the extra views are not reachable from the strip. */
  onMore?: () => void;
  /** Names the thumbnail group. Default "Views". */
  label?: string;
  /**
   * Hold the whole filmstrip (large frame and strip) to a named maximum
   * width, the same scale as `ImageThumbnail`/`ImageCompare` (`xs` 20rem,
   * `sm` 24rem, `md` 28rem, `lg` 32rem); without it it fills its column.
   * Since 2.546.0.
   */
  maxWidth?: ImageMaxWidth;
  /**
   * Built-in navigation (2.546.0, off by default): previous / next icon
   * buttons under the large frame with the current item's label between
   * them, and Left / Right arrow keys anywhere inside the filmstrip move the
   * current item (through `onValueChange`, or the own state when
   * uncontrolled). It steps through every item, including those past
   * `maxThumbs`, and stops at the ends (the end's button is disabled).
   */
  navigation?: boolean;
  /** With `navigation`: show the position ("2 of 8") after the label. Default true. */
  showPosition?: boolean;
  /**
   * Fill the container's height, for a pane: the picture takes what the strip
   * leaves, with no frame, no caption and no lightbox. `aspect` and `maxWidth`
   * do not apply. Since 2.575.0.
   */
  fill?: boolean;
  className?: string;
  'data-testid'?: string;
}

export function ImageFilmstrip({
  items,
  value,
  defaultValue,
  onValueChange,
  caption,
  aspect = 'landscape',
  maxThumbs = 6,
  onMore,
  label = 'Views',
  maxWidth,
  navigation = false,
  showPosition = true,
  fill = false,
  className,
  'data-testid': testId = 'image-filmstrip',
}: ImageFilmstripProps) {
  const [own, setOwn] = useState<string | undefined>(defaultValue);
  if (items.length === 0) return null;
  const currentId = value ?? own ?? items[0].id;
  const current = items.find((i) => i.id === currentId) ?? items[0];
  const thumbs = items.slice(0, Math.max(1, maxThumbs));
  const hidden = items.length - thumbs.length;
  const choose = (id: string) => {
    if (value === undefined) setOwn(id);
    onValueChange?.(id);
  };
  const index = items.indexOf(current);
  const step = (delta: number) => {
    const next = items[index + delta];
    if (next) choose(next.id);
  };
  const onKeyDown = navigation
    ? (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
        else if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
      }
    : undefined;
  return (
    <Stack
      gap="sm"
      data-image-filmstrip=""
      data-testid={testId}
      data-max-width={maxWidth}
      onKeyDown={onKeyDown}
      className={cn('min-w-0', fill && 'h-full min-h-0', !fill && maxWidth && cn('w-full', IMAGE_MAX_WIDTH[maxWidth]), className)}
    >
      {caption != null && <Inline gap="xs" align="center"><Chip size="sm" tone="neutral">{caption}</Chip></Inline>}
      {fill ? (
        <span data-image-fit="contain" data-testid={`${testId}-current`} className="block min-h-0 flex-1">
          <img src={current.src} alt={current.alt ?? current.label} referrerPolicy="no-referrer" draggable={false} className="block h-full w-full object-contain" />
        </span>
      ) : <ImageCompare
        images={[{ src: current.src, alt: current.alt, label: current.label, description: current.description }]}
        aspect={aspect}
        fit="contain"
        data-testid={`${testId}-current`}
      />}
      {navigation && items.length > 1 && (
        <Inline gap="xs" align="center" justify="between" wrap={false} role="group" aria-label={`${label} navigation`} data-testid={`${testId}-nav`}>
          <IconButton size="sm" aria-label="Previous" icon={<ChevronIcon dir="left" />} disabled={index <= 0} onClick={() => step(-1)} data-testid={`${testId}-prev`} />
          <span className="flex min-w-0 items-baseline gap-2 text-sm">
            <span className="truncate font-medium text-text-primary" data-testid={`${testId}-current-label`}>{current.label}</span>
            {showPosition && <span className="shrink-0 text-xs text-text-secondary tabular-nums" aria-live="polite" data-testid={`${testId}-position`}>{index + 1} of {items.length}</span>}
          </span>
          <IconButton size="sm" aria-label="Next" icon={<ChevronIcon dir="right" />} disabled={index >= items.length - 1} onClick={() => step(1)} data-testid={`${testId}-next`} />
        </Inline>
      )}
      {items.length > 1 && (
        <Inline gap="xs" align="center" wrap={!fill} {...(fill ? { className: 'shrink-0 overflow-x-auto p-0.5 -m-0.5' } : {})} role="group" aria-label={label} data-testid={`${testId}-thumbs`}>
          {thumbs.map((item) => {
            const on = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                data-ui-part=""
                data-filmstrip-thumb={item.id}
                aria-pressed={on}
                aria-label={item.label}
                title={item.label}
                onClick={() => choose(item.id)}
                className={cn(
                  'block h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-md border bg-surface-inset p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  on ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-border-emphasis',
                )}
              >
                <span data-ui-part="" data-image-fit="contain" className="block h-full w-full">
                  <img data-ui-part="" src={item.src} {...(fill ? { referrerPolicy: 'no-referrer' as const } : {})} alt="" loading="lazy" draggable={false} className="block h-full w-full object-contain" />
                </span>
              </button>
            );
          })}
          {hidden > 0 && onMore && (
            <Button variant="ghost" size="sm" onClick={onMore} data-testid={`${testId}-more`}>+{hidden} more</Button>
          )}
        </Inline>
      )}
    </Stack>
  );
}

export default ImageFilmstrip;
