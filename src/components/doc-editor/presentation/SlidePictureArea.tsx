// SlidePictureArea — a picture area of a slide, edited on the slide (since 2.563.0).
//
// `SlideRegionsOverlay` draws one of these over each `image` region when the
// editor has picture handlers. It is HTML beside the overlay's SVG, placed in
// stage percentages (like the emphasis bar), so its words and buttons stay at
// their real size however small the stage is drawn:
//
// - an empty area shows a quiet "Add picture" button in place: click to choose
//   a file, or drop a file on it;
// - a filled area is a transparent button over the picture (it selects the
//   area, as any region does); selected or focused, it offers Replace and
//   Remove on the picture; dropping a file on it replaces the picture;
// - while the host works it says so ("Uploading… 40%"), and a failure is said
//   on the area, with the add or replace button still there to try again.
//
// Every control is a real button, so Tab reaches them in the overlay's order.

import { useRef, useState, type CSSProperties, type DragEvent } from 'react';
import { cn } from '../../../lib/cn';
import { Button } from '../../ui/Button';
import { Text } from '../../shared/Text';
import type { SlideRegionBox, SlideSize } from './SlideRegionsOverlay';

/** The host's state for one picture area: an upload in flight (with an optional 0–100 progress) or a failure. */
export type SlidePictureStatus =
  | { state: 'uploading'; progress?: number }
  | { state: 'error'; message: string };

/** What the overlay knows about a picture area: whether it holds a picture, and the host's state. */
export interface SlidePictureAreaState {
  filled: boolean;
  status?: SlidePictureStatus;
}

export interface SlidePictureAreaProps {
  path: string;
  label: string;
  box: SlideRegionBox;
  slideSize: SlideSize;
  area: SlidePictureAreaState;
  /** Drawn selected (its picker is open): Replace and Remove show. */
  selected?: boolean;
  /** The area was clicked (a filled area): select it. */
  onSelect?: () => void;
  onFile: (file: File) => void;
  onRemove?: () => void;
  /** Accepted file types for the chooser and for a drop. Default `image/png,image/jpeg`. */
  accept?: string;
  readOnly?: boolean;
  testIdPrefix: string;
}

export const DEFAULT_PICTURE_ACCEPT = 'image/png,image/jpeg';

/** Does the file match an `accept` list (`image/png`, `image/*`, `.jpg`)? */
export function pictureFileAccepted(file: File, accept: string = DEFAULT_PICTURE_ACCEPT): boolean {
  const kinds = accept.split(',').map((kind) => kind.trim().toLowerCase()).filter(Boolean);
  if (!kinds.length) return true;
  const type = (file.type || '').toLowerCase();
  const name = file.name.toLowerCase();
  return kinds.some((kind) => (kind.startsWith('.') ? name.endsWith(kind) : kind.endsWith('/*') ? type.startsWith(kind.slice(0, -1)) : type === kind));
}

const pct = (value: number, of: number) => `${(value / of) * 100}%`;

export function SlidePictureArea({
  path,
  label,
  box,
  slideSize,
  area,
  selected = false,
  onSelect,
  onFile,
  onRemove,
  accept = DEFAULT_PICTURE_ACCEPT,
  readOnly = false,
  testIdPrefix,
}: SlidePictureAreaProps) {
  const input = useRef<HTMLInputElement | null>(null);
  const [over, setOver] = useState(false);
  const [refused, setRefused] = useState<string | null>(null);
  const busy = area.status?.state === 'uploading';
  const failure = area.status?.state === 'error' ? area.status.message : refused;

  const vars = {
    '--pic-left': pct(box.x, slideSize.width),
    '--pic-top': pct(box.y, slideSize.height),
    '--pic-width': pct(box.w, slideSize.width),
    '--pic-height': pct(box.h, slideSize.height),
  } as CSSProperties;

  const take = (file: File | undefined) => {
    if (!file || readOnly || busy) return;
    if (!pictureFileAccepted(file, accept)) {
      setRefused('That file is not a picture this slide can use.');
      return;
    }
    setRefused(null);
    onFile(file);
  };
  const choose = () => { if (!readOnly && !busy) input.current?.click(); };
  const drop = {
    onDragOver: (event: DragEvent) => {
      if (readOnly || busy || !Array.from(event.dataTransfer.types).includes('Files')) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
      setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      setOver(false);
      take(event.dataTransfer.files[0]);
    },
  };

  const progress = area.status?.state === 'uploading' && typeof area.status.progress === 'number'
    ? ` ${Math.max(0, Math.min(100, Math.round(area.status.progress)))}%`
    : '';

  return (
    <div
      style={vars}
      className={cn(
        'group/picture absolute [left:var(--pic-left)] [top:var(--pic-top)] [width:var(--pic-width)] [height:var(--pic-height)]',
        'flex flex-col items-center justify-center gap-1 overflow-hidden rounded-sm',
        !area.filled && 'border border-dashed border-border-strong bg-surface/70',
        over && 'border-2 border-solid border-primary bg-primary/10',
        selected && area.filled && 'outline outline-2 outline-primary',
      )}
      data-testid={`${testIdPrefix}-picture-${path}`}
      data-picture={area.filled ? 'filled' : 'empty'}
      data-status={area.status?.state ?? (refused ? 'error' : undefined)}
      {...drop}
    >
      <input
        ref={input}
        type="file"
        accept={accept}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => { take(event.target.files?.[0]); event.target.value = ''; }}
        data-testid={`${testIdPrefix}-picture-input-${path}`}
      />
      {area.filled && (
        // The picture itself: selects the area, as any region does.
        <button
          type="button"
          aria-label={label}
          aria-pressed={selected}
          disabled={readOnly}
          onClick={onSelect}
          className="absolute inset-0 cursor-pointer rounded-sm border border-transparent bg-transparent hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none"
          data-testid={`${testIdPrefix}-region-${path}`}
          data-kind="image"
        />
      )}
      {busy ? (
        <Text as="div" size="xs" tone="secondary" className="relative rounded-sm bg-surface/90 px-2 py-0.5" role="status" data-testid={`${testIdPrefix}-picture-busy-${path}`}>
          {`Uploading…${progress}`}
        </Text>
      ) : !area.filled ? (
        <Button
          variant="ghost"
          size="sm"
          disabled={readOnly}
          onClick={choose}
          aria-label={`Add picture: ${label}`}
          data-testid={`${testIdPrefix}-picture-add-${path}`}
        >
          {over ? 'Drop to add' : 'Add picture'}
        </Button>
      ) : !readOnly && (
        <div
          className={cn(
            'relative flex items-center gap-1 rounded-md bg-surface/90 p-0.5 shadow-sm',
            selected || over ? 'opacity-100' : 'opacity-0 group-hover/picture:opacity-100 group-focus-within/picture:opacity-100',
          )}
          data-testid={`${testIdPrefix}-picture-actions-${path}`}
        >
          {over ? (
            <Text as="span" size="xs" className="px-2">Drop to replace</Text>
          ) : (
            <>
              <Button variant="secondary" size="sm" onClick={choose} aria-label={`Replace picture: ${label}`} data-testid={`${testIdPrefix}-picture-replace-${path}`}>Replace</Button>
              {onRemove && (
                <Button variant="ghost" size="sm" onClick={onRemove} aria-label={`Remove picture: ${label}`} data-testid={`${testIdPrefix}-picture-remove-${path}`}>Remove</Button>
              )}
            </>
          )}
        </div>
      )}
      {failure && !busy && (
        <Text as="div" size="xs" tone="danger" role="alert" className="relative max-w-full rounded-sm bg-surface/90 px-2 py-0.5 text-center" data-testid={`${testIdPrefix}-picture-error-${path}`}>
          {failure}
        </Text>
      )}
    </div>
  );
}

export default SlidePictureArea;
