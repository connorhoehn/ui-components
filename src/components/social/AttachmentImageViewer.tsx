// AttachmentImageViewer — a shared image shown whole, in the conversation's
// own layout (U-4; was portal code, S-3 / CM-23).
//
// Not a modal: it renders where the host mounts it (under the conversation's
// header), the thread stays where it is beneath it, and Close puts the page
// back. Download, Go to the message (when the host can scroll to it) and
// Close sit on the picture's frame. A refusal to open (a file the person may
// not see, a broken link) shows as a dismissible warning in the same place.

import { SubjectHero } from '../shared/SubjectFrame';
import InlineAlert from '../shared/InlineAlert';
import { Inline, Stack } from '../ui/Stack';
import { Button } from '../ui/Button';

export interface AttachmentImageViewerProps {
  /** The image being viewed, or null for none (the viewer renders nothing unless `error`). */
  image: { name: string; messageId?: string | null } | null;
  /** The image's displayable source; null or undefined while it loads ("Loading <name>…"). */
  src?: string | null;
  /** Why the image could not be opened. Shown above the picture, dismissible with `onDismissError`. */
  error?: string | null;
  onDismissError?: () => void;
  onDownload?: () => void;
  /** Wired, "Go to the message" shows when `image.messageId` is set; the viewer closes after it. */
  onGoToMessage?: (messageId: string) => void;
  onClose: () => void;
  className?: string;
  'data-testid'?: string;
}

export function AttachmentImageViewer({
  image,
  src,
  error,
  onDismissError,
  onDownload,
  onGoToMessage,
  onClose,
  className,
  'data-testid': testId = 'attachment-viewer',
}: AttachmentImageViewerProps) {
  if (!image && !error) return null;
  const messageId = image?.messageId ?? null;
  return (
    <Stack gap="sm" className={className ?? 'py-2'} data-testid={testId}>
      {error && (
        <InlineAlert tone="warning" {...(onDismissError ? { onDismiss: onDismissError } : {})} data-testid="attachment-refused">
          {error}
        </InlineAlert>
      )}
      {image && (
        <SubjectHero
          aspect="wide"
          className="w-full max-w-2xl"
          data-testid={`${testId}-image`}
          content={src
            ? { kind: 'image', src, alt: image.name, label: image.name }
            : { kind: 'placeholder', text: `Loading ${image.name}…`, label: image.name }}
          actions={(
            <Inline gap="sm">
              {onDownload && <Button size="sm" variant="secondary" onClick={onDownload} data-testid={`${testId}-download`}>Download</Button>}
              {messageId && onGoToMessage && (
                <Button size="sm" variant="ghost" onClick={() => { onGoToMessage(messageId); onClose(); }} data-testid={`${testId}-goto`}>Go to the message</Button>
              )}
              <Button size="sm" variant="ghost" onClick={onClose} data-testid={`${testId}-close`}>Close</Button>
            </Inline>
          )}
        />
      )}
    </Stack>
  );
}

export default AttachmentImageViewer;
