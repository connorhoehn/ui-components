// MembersPanel — who is in this conversation, and the way to change it.
//
// Sits beside Files / Documents / Pinned. Owners add and remove; anyone may
// take themselves out. An open channel — one that gates nobody — says so and
// offers the first add, which is what turns it members-only.
//
// Remove asks in its own row first (since 2.555.0, ledger U-4): "Remove Carol
// from Platform?" with an optional reason, then Remove or Keep (Escape keeps).
// No dialog. `confirmRemove={false}` removes at once (a host that asks itself).

import Chip from '../shared/Chip';
import { Avatar } from '../shared/Avatar';
import EmptyState from '../shared/EmptyState';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { CloseIcon, PlusIcon } from '../ui/Icons';
import { cn } from '../../lib/cn';
import { DensityProvider } from '../shared/Density';
import { T } from '../shared/Text';
import { Input } from '../forms/Input';
import { useEffect, useRef, useState } from 'react';

export interface ChatMember {
  id: string;
  name: string;
  avatarUrl?: string;
  role: 'owner' | 'member';
  /** ISO. */
  addedAt?: string;
}

export interface MembersPanelProps {
  members: readonly ChatMember[];
  /** True when the channel gates nobody — everyone in the org can read it. */
  open?: boolean;
  /** The viewer may add and remove (an owner). */
  canManage?: boolean;
  currentUserId?: string;
  /**
   * "Add people". Receives the button that was pressed, so the host can open
   * an anchored form beside it rather than a centred modal.
   */
  onAdd?: (trigger?: HTMLElement) => void;
  /**
   * Remove (or, on the viewer's own row, Leave). Called once the row's
   * question is answered (unless `confirmRemove` is false) with the reason
   * given, `''` when none. A returned promise keeps the row's buttons
   * disabled until it settles.
   */
  onRemove?: (userId: string, reason: string) => void | Promise<void>;
  /** Ask in the row before `onRemove` (since 2.555.0). Default true. */
  confirmRemove?: boolean;
  /** The question offers an optional reason field (not on Leave). Since 2.555.0. */
  removeReason?: boolean;
  /** What the person is removed from, for the question: "Remove Carol from Platform?". Since 2.555.0. */
  removeFrom?: string;
  /** A row the host will not let go (the only owner): no Remove on it. Since 2.555.0. */
  canRemove?: (member: ChatMember) => boolean;
  className?: string;
  'data-testid'?: string;
}

function formatAdded(iso: string | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `Added ${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
}

export function MembersPanel({
  members,
  open = false,
  canManage = false,
  currentUserId,
  onAdd,
  onRemove,
  confirmRemove = true,
  removeReason = false,
  removeFrom,
  canRemove,
  className,
  'data-testid': testId = 'members-panel',
}: MembersPanelProps) {
  const [asking, setAsking] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const askRef = useRef<HTMLDivElement>(null);
  // The question takes focus as it opens: the reason field, else Keep.
  useEffect(() => {
    if (!asking) return;
    askRef.current?.querySelector<HTMLElement>('input, [data-members-keep]')?.focus();
  }, [asking]);
  const listRef = useRef<HTMLUListElement>(null);
  // Keep (or Escape) hands focus back to the row's Remove.
  const close = () => {
    const back = asking ? listRef.current?.querySelector<HTMLElement>(`[data-testid="${testId}-remove-${asking}"]`) : null;
    setAsking(null); setReason(''); back?.focus();
  };
  async function remove(userId: string, why: string) {
    setBusy(true);
    try { await onRemove?.(userId, why); } finally { setBusy(false); close(); }
  }
  const sorted = [...members].sort((a, b) => (a.role === b.role ? a.name.localeCompare(b.name) : a.role === 'owner' ? -1 : 1));
  return (
    <div className={cn('flex min-h-0 flex-col', className)} data-testid={testId} data-open={String(open)}>
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-3 py-2">
        <span className="text-xs text-text-tertiary" data-testid={`${testId}-count`}>
          {open ? 'Open channel' : `${members.length} ${members.length === 1 ? 'member' : 'members'}`}
        </span>
        {onAdd && (
          <Button variant="secondary" size="sm" onClick={(e) => onAdd(e.currentTarget)} data-testid={`${testId}-add`}>
            <span className="inline-flex items-center gap-1"><PlusIcon size={12} /> Add people</span>
          </Button>
        )}
      </div>
      {open && members.length === 0 ? (
        <DensityProvider density="compact"><EmptyState
          title="Everyone can read this channel."
          body="Add people to make it members-only."
          // The empty state's action reports no element, so a host that
          // anchors gets undefined here and falls back to its centred form
          // rather than pointing a popover at nothing.
          {...(onAdd ? { actionLabel: 'Add people', onAction: () => onAdd() } : {})}
          testId={`${testId}-empty`}
        /></DensityProvider>
      ) : (
        <ul ref={listRef} className="m-0 min-h-0 flex-1 list-none overflow-y-auto p-0" data-testid={`${testId}-list`}>
          {sorted.map((m) => {
            const isMe = m.id === currentUserId;
            const removable = !!onRemove && (canManage || isMe) && (canRemove ? canRemove(m) : true);
            const question = isMe ? `Leave ${removeFrom ?? 'this conversation'}?` : `Remove ${m.name}${removeFrom ? ` from ${removeFrom}` : ''}?`;
            return (
              <li key={m.id} className="flex flex-col gap-2 px-3 py-2" data-testid={`${testId}-member-${m.id}`}>
              <div className="flex items-center gap-2">
                <Avatar name={m.name} src={m.avatarUrl} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-text-primary">
                    {m.name}{isMe && <span className="text-text-tertiary"> (you)</span>}
                  </span>
                  {m.addedAt && <span className="block truncate text-xs text-text-tertiary">{formatAdded(m.addedAt)}</span>}
                </span>
                {m.role === 'owner' && <Chip tone="neutral" size="xs" data-testid={`${testId}-owner-${m.id}`}>Owner</Chip>}
                {removable && (
                  <IconButton
                    aria-label={isMe ? 'Leave' : `Remove ${m.name}`}
                    title={isMe ? 'Leave' : 'Remove'}
                    variant="ghost"
                    size="sm"
                    aria-expanded={confirmRemove ? asking === m.id : undefined}
                    onClick={() => {
                      if (!confirmRemove) { void remove(m.id, ''); return; }
                      setReason(''); setAsking(asking === m.id ? null : m.id);
                    }}
                    icon={<CloseIcon size={12} />}
                    data-testid={`${testId}-remove-${m.id}`}
                  />
                )}
              </div>
              {asking === m.id && (
                <div ref={askRef} role="group" aria-label={question} data-action-kind="delete"
                  className="flex flex-col gap-2 rounded-md border border-border bg-surface-panel p-2"
                  onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }}
                  data-testid={`${testId}-confirm-${m.id}`}>
                  <T size="sm">{question}</T>
                  {removeReason && !isMe && (
                    <Input size="sm" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason (optional)"
                      maxLength={500} aria-label="Reason (optional)" data-testid={`${testId}-reason-${m.id}`} />
                  )}
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" disabled={busy} onClick={close} data-members-keep=""
                      data-testid={`${testId}-keep-${m.id}`}>{isMe ? 'Stay' : 'Keep'}</Button>
                    <Button variant="danger-solid" size="sm" disabled={busy} onClick={() => void remove(m.id, reason.trim())}
                      data-testid={`${testId}-confirm-remove-${m.id}`}>{isMe ? 'Leave' : 'Remove'}</Button>
                  </div>
                </div>
              )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default MembersPanel;
