// src/components/image/ImageThumbnail.tsx
//
// Square / aspect-ratio image preview with skeleton loading state and a
// graceful error fallback. Uses Tailwind utility classes only — no inline style.

import { useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { IMAGE_MAX_WIDTH, type ImageMaxWidth } from './imageMaxWidth';

export type ImageThumbnailSize = 'sm' | 'md' | 'lg';
export type ImageThumbnailAspect = 'square' | 'video' | 'auto';

export interface ImageThumbnailProps {
  src: string;
  alt: string;
  size?: ImageThumbnailSize;
  /**
   * Hold the picture to a named maximum width (`xs` 20rem, `sm` 24rem, `md`
   * 28rem, `lg` 32rem) instead of a fixed `size`: it fills its column up to
   * that width. Wins over `size`. Since 2.545.0.
   */
  maxWidth?: ImageMaxWidth;
  aspectRatio?: ImageThumbnailAspect;
  rounded?: boolean;
  /** Rendered when the image fails to load. Defaults to a broken-image icon. */
  fallback?: ReactNode;
  loading?: 'lazy' | 'eager';
  /**
   * The picture stands for a video that can be watched: a small play mark in
   * its lower left corner (`data-playable` on the frame). The mark is
   * decoration: the control that plays it, and its name, are the caller's
   * (a row's click, a "Watch" action). Since 2.567.0.
   */
  playable?: boolean;
  className?: string;
  'data-testid'?: string;
}

const sizeClasses: Record<ImageThumbnailSize, string> = {
  sm: 'w-16',
  md: 'w-32',
  lg: 'w-48',
};

const aspectClasses: Record<ImageThumbnailAspect, string> = {
  square: 'aspect-square',
  video: 'aspect-video',
  auto: '',
};

// Default broken-image icon — no external dependency.
function BrokenImageIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6 text-text-tertiary"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

export function ImageThumbnail({
  src,
  alt,
  size = 'md',
  maxWidth,
  aspectRatio = 'square',
  rounded = false,
  fallback,
  loading = 'lazy',
  playable = false,
  className,
  'data-testid': testId,
}: ImageThumbnailProps) {
  const [loadState, setLoadState] = useState<{ src: string; status: 'loading' | 'loaded' | 'error' }>({ src, status: 'loading' });
  const status = !src ? 'error' : loadState.src === src ? loadState.status : 'loading';

  // `rounded` means "the circular avatar look" — and a circle only reads as a
  // circle on a square box. Forcing rounded-full onto a video-aspect (or
  // auto-aspect) frame draws a 50%-radius ellipse that clips most of a wide
  // image into a blob, not the rounded RECTANGLE the caller meant. Only a
  // square thumbnail is eligible for the full circle; every other aspect
  // ratio gets rounded corners instead.
  const roundedClass = rounded ? (aspectRatio === 'square' ? 'rounded-full' : 'rounded-lg') : 'rounded-md';

  return (
    <div
      data-testid={testId}
      data-max-width={maxWidth}
      {...(playable ? { 'data-playable': '' } : {})}
      className={cn(
        'relative overflow-hidden bg-surface-hover',
        maxWidth ? cn('w-full', IMAGE_MAX_WIDTH[maxWidth]) : sizeClasses[size],
        aspectRatio !== 'auto' && aspectClasses[aspectRatio],
        roundedClass,
        className,
      )}
    >
      {/* Skeleton shown while loading */}
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-surface-emphasis"
        />
      )}

      {/* Error fallback */}
      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-hover">
          {fallback ?? <BrokenImageIcon />}
        </div>
      )}

      {/* Empty URLs cannot emit a useful load result; show the fallback. */}
      {src && <img
        key={src}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoadState({ src, status: 'loaded' })}
        onError={() => setLoadState({ src, status: 'error' })}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-200',
          status === 'loaded' ? 'opacity-100' : 'opacity-0',
        )}
      />}
      {playable && (
        <span
          aria-hidden="true"
          data-thumbnail-play=""
          className="pointer-events-none absolute bottom-0.5 left-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/65 text-white"
        >
          <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="currentColor">
            <path d="M5.5 3.6v8.8a.5.5 0 0 0 .76.43l7.1-4.4a.5.5 0 0 0 0-.86l-7.1-4.4a.5.5 0 0 0-.76.43Z" />
          </svg>
        </span>
      )}
    </div>
  );
}

export default ImageThumbnail;
