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
  /**
   * The question, the button and its busy word (since 2.559.0), so the same
   * in-row step asks an author's own "Delete" (no modal): `question`
   * "Delete this message for everyone?", `confirmLabel` "Delete",
   * `busyLabel` "Deleting…". Defaults are the moderator's Remove.
   */
  question?: string;
  confirmLabel?: string;
  busyLabel?: string;
  /** Ask for a reason (default true). An author deleting their own words gives none. */
  reason?: boolean;
  'data-testid'?: string;
}

/** The in-row confirmation `ChatPanel` opens for "Remove message" and the author's "Delete message". */
export function MessageRemoveConfirm({
  onConfirm,
  onCancel,
  requireReason = false,
  question = 'Remove this message for everyone?',
  confirmLabel = 'Remove',
  busyLabel = 'Removing…',
  reason: askReason = true,
  'data-testid': testId = 'message-remove',
}: MessageRemoveConfirmProps) {
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  // The reason field when there is one, else Cancel: Enter never deletes by accident.
  useEffect(() => { (ref.current ?? cancelRef.current)?.focus(); }, []);

  const trimmed = askReason ? reason.trim() : '';
  const canConfirm = !busy && (!askReason || !requireReason || trimmed.length > 0);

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
    // As wide as a message row reads (28rem at most), not the whole message
    // column: a short line of question and two buttons, beside the avatar.
    <div
      className="mt-1.5 box-border flex w-full min-w-0 max-w-md flex-col gap-1.5 rounded-md border border-danger-border bg-danger-bg p-2"
      data-testid={testId}
      onKeyDown={(e) => { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); onCancel(); } }}
    >
      <span className="text-xs font-medium text-text-primary">
        {question}
      </span>
      {askReason && <Input
        ref={ref}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={busy}
        placeholder={requireReason ? 'Reason' : 'Reason (optional)'}
        aria-label={requireReason ? 'Reason for removing' : 'Reason for removing (optional)'}
        data-testid={`${testId}-reason`}
      />}
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <Button ref={cancelRef} variant="ghost" size="sm" onClick={onCancel} disabled={busy} data-testid={`${testId}-cancel`}>Cancel</Button>
        <Button variant="danger-solid" size="sm" onClick={() => void confirm()} disabled={!canConfirm} data-testid={`${testId}-confirm`}>
          {busy ? busyLabel : confirmLabel}
        </Button>
      </div>
      {error && <p className="m-0 text-xs text-danger-fg" role="alert" data-testid={`${testId}-error`}>{error}</p>}
    </div>
  );
}

export default MessageRemoveConfirm;
