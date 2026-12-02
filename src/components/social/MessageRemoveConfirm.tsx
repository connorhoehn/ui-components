// MessageRemoveConfirm — a moderator's "Remove message", asked in the row.
//
// Reason first, then confirm: the question opens under the message it is
// about, never as a modal, so the moderator still sees the words they are
// removing. Escape cancels; Enter in the reason field confirms. A refusal
// from the host shows under the field and the row stays as it was.

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Input } from '../forms/Input';
import { Button } from '../ui/Button';

/** Who removed a message and when, as a chat server stamps it on `metadata.moderation`. */
export interface MessageModeration {
  removedBy: string;
  removedAt: string;
}

/**
 * Reads `metadata.moderation = { removedBy, removedAt }` off a message.
 * Null when the message was not removed by a moderator (an author's own
 * delete carries no moderation record).
 */
export function moderationFromMetadata(metadata: Record<string, unknown> | undefined): MessageModeration | null {
  const raw = metadata?.moderation;
  if (!raw || typeof raw !== 'object') return null;
  const { removedBy, removedAt } = raw as Record<string, unknown>;
  if (typeof removedBy !== 'string' || !removedBy) return null;
  return { removedBy, removedAt: typeof removedAt === 'string' ? removedAt : '' };
}

export interface MessageRemoveConfirmProps {
  /** Resolves once the server has removed it; rejects with a reason to show. */
  onConfirm: (reason: string) => Promise<void> | void;
  onCancel: () => void;
  /** Must a reason be given before Remove is enabled? Default false. */
  requireReason?: boolean;
  'data-testid'?: string;
}

/** The in-row confirmation `ChatPanel` opens for "Remove message". */
export function MessageRemoveConfirm({
  onConfirm,
  onCancel,
  requireReason = false,
  'data-testid': testId = 'message-remove',
}: MessageRemoveConfirmProps) {
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => { ref.current?.focus(); }, []);

  const trimmed = reason.trim();
  const canConfirm = !busy && (!requireReason || trimmed.length > 0);

  const confirm = async () => {
    if (!canConfirm) return;
    setBusy(true);
    setError(null);
    try {
      await onConfirm(trimmed);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setBusy(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') { e.preventDefault(); onCancel(); return; }
    if (e.key === 'Enter') { e.preventDefault(); void confirm(); }
  };

  return (
    <div className="mt-1.5 box-border flex w-full min-w-0 max-w-full flex-col gap-1.5 rounded-md border border-danger-border bg-danger-bg p-2" data-testid={testId}>
      <span className="text-xs font-medium text-text-primary">
        Remove this message for everyone?
      </span>
      <Input
        ref={ref}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={busy}
        placeholder={requireReason ? 'Reason' : 'Reason (optional)'}
        aria-label={requireReason ? 'Reason for removing' : 'Reason for removing (optional)'}
        data-testid={`${testId}-reason`}
      />
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <Button variant="ghost" size="sm" onClick={onCancel} disabled={busy} data-testid={`${testId}-cancel`}>Cancel</Button>
        <Button variant="danger-solid" size="sm" onClick={() => void confirm()} disabled={!canConfirm} data-testid={`${testId}-confirm`}>
          {busy ? 'Removing…' : 'Remove'}
        </Button>
      </div>
      {error && <p className="m-0 text-xs text-danger-fg" role="alert" data-testid={`${testId}-error`}>{error}</p>}
    </div>
  );
}

export default MessageRemoveConfirm;
