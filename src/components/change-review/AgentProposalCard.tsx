// src/components/change-review/AgentProposalCard.tsx
//
// An agent's typed proposal, waiting in the page layout (since 2.561.0).
//
// The agent proposes a list of operations ("Approve Dana's Admin request",
// "Close the initiative"); the person applies them or discards them. The card
// sits where the proposal came from, above or beside the input that asked for
// it, and never as a modal or overlay.
//
// Each operation is one line with optional detail. An operation that cannot
// be applied carries `held` (why not): it shows warning-toned and never runs.
// An operation that needs a reason before it can run (a rejection, a close)
// carries `needsReason`: an input for that reason shows under it, and Apply
// stays off until every such reason is filled in. With nothing applicable
// the card has no Apply button and its secondary button reads "Dismiss".
//
// It moves through four states the host sets: `waiting` (the buttons),
// `applying` (the buttons give way to "Applying…"), `applied` and
// `discarded` (a short result line, the reasons shown as text). Purely
// presentational: the host decides what applying means.
//
// For a single yes-or-no confirmation with no per-operation detail,
// `VoiceConfirmCard` is the simpler card; this one shares its frame.

import { useId, useState } from 'react';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Stack, Inline } from '../ui/Stack';
import { Input } from '../forms/Input';
import FormField from '../shared/FormField';
import { T, type TextTone } from '../shared/Text';

/** Where the proposal is in its life. */
export type AgentProposalState = 'waiting' | 'applying' | 'applied' | 'discarded';

/** One operation the agent proposes. */
export interface AgentProposalOperation {
  /** Stable identity: the key for its reason. */
  id: string | number;
  /** The operation in plain words ("Reject Dana's Admin request"). */
  label: string;
  /** A muted line under it (the record it touches, what it will set). */
  detail?: string;
  /** Why it cannot be applied ("You are not the initiative's owner"). It is shown, never run, and never counted. */
  held?: string;
  /**
   * The operation needs a reason before it can run: an input labelled `ask`
   * ("Why is it rejected?") shows under it, and Apply stays off until it
   * holds text. Ignored on a `held` operation.
   */
  needsReason?: { ask: string; placeholder?: string; maxLength?: number };
}

export interface AgentProposalCardProps {
  /** What the proposal is ("Apply these 2 changes?"). */
  title: string;
  /** The agent's reply, one muted line above the operations. */
  summary?: string;
  operations: readonly AgentProposalOperation[];
  /** Default `waiting`. */
  state?: AgentProposalState;
  /** Apply was pressed: called with the trimmed reasons by operation id. */
  onApply: (reasons: Record<string, string>) => void;
  onDiscard: () => void;
  /**
   * Reasons by operation id, for a host that holds them (it then updates them
   * through `onReasonChange`). Without it the card keeps them itself.
   */
  reasons?: Readonly<Record<string, string>>;
  /** A reason was typed: the operation's id and the new text. */
  onReasonChange?: (id: string | number, reason: string) => void;
  /** Default "Apply". */
  applyLabel?: string;
  /** Default "Discard", or "Dismiss" when nothing can be applied. */
  discardLabel?: string;
  /** Turn Apply off for a reason of the host's own (say why in `applyDisabledReason`). */
  applyDisabled?: boolean;
  /** Why Apply is off: shown under the buttons and describing Apply. A missing reason supplies its own line when this is unset. */
  applyDisabledReason?: string;
  /** A muted line under the buttons while Apply can be pressed ("Each change runs as you"). */
  hint?: string;
  /** The result line in `applied` or `discarded`. Defaults: "Applied." and "Discarded; nothing was changed." */
  result?: string;
  /** The result line's tone. Default `success` when applied, `secondary` when discarded. */
  resultTone?: TextTone;
  /** `destructive`: a danger edge and a danger Apply, for acts that cannot be taken back. */
  tone?: 'default' | 'destructive';
  className?: string;
  'data-testid'?: string;
}

const key = (id: string | number) => String(id);

/** An agent's proposal in the layout: its operations (held ones and asked-for reasons included), Apply and Discard, then the result. */
export function AgentProposalCard({
  title,
  summary,
  operations,
  state = 'waiting',
  onApply,
  onDiscard,
  reasons: reasonsProp,
  onReasonChange,
  applyLabel = 'Apply',
  discardLabel,
  applyDisabled = false,
  applyDisabledReason,
  hint,
  result,
  resultTone,
  tone = 'default',
  className,
  'data-testid': testId = 'agent-proposal',
}: AgentProposalCardProps) {
  const [ownReasons, setOwnReasons] = useState<Record<string, string>>({});
  const reasons = reasonsProp ?? ownReasons;
  const setReason = (id: string | number, value: string) => {
    if (reasonsProp === undefined) setOwnReasons((current) => ({ ...current, [key(id)]: value }));
    onReasonChange?.(id, value);
  };

  const applicable = operations.filter((op) => !op.held);
  const nothingToApply = applicable.length === 0;
  const missing = applicable.filter((op) => op.needsReason && !(reasons[key(op.id)] ?? '').trim());
  const off = applyDisabled || missing.length > 0;
  const offReason = applyDisabledReason ?? (missing.length > 0 ? (missing.length === 1 ? 'Give the reason above to apply.' : 'Give every reason above to apply.') : undefined);
  const waiting = state === 'waiting';
  const note = waiting ? (nothingToApply ? undefined : off ? offReason : hint) : undefined;
  const resultLine = state === 'applied' ? (result ?? 'Applied.') : state === 'discarded' ? (result ?? 'Discarded; nothing was changed.') : undefined;
  const noteId = useId();

  const apply = () => {
    if (off || !waiting) return;
    const out: Record<string, string> = {};
    for (const op of applicable) {
      const text = (reasons[key(op.id)] ?? '').trim();
      if (text) out[key(op.id)] = text;
    }
    onApply(out);
  };

  return (
    <Stack
      gap="sm"
      role="group"
      aria-label={`Proposal: ${title}`}
      aria-busy={state === 'applying' || undefined}
      data-testid={testId}
      data-state={state}
      data-tone={tone}
      data-nothing-to-apply={nothingToApply ? '' : undefined}
      className={cn('rounded-md border border-solid bg-surface p-3', tone === 'destructive' ? 'border-danger-border' : 'border-warning/40', className)}
    >
      <T size="sm" weight="semibold" tone="primary" as="p" clamp={2} data-testid={`${testId}-title`}>{title}</T>
      {summary ? <T size="xs" tone="secondary" as="p" wrap data-testid={`${testId}-summary`}>{summary}</T> : null}
      <Stack as="ul" gap="sm" className="m-0 list-none p-0" data-testid={`${testId}-operations`}>
        {operations.map((op) => {
          const asked = !op.held && op.needsReason;
          const reason = reasons[key(op.id)] ?? '';
          return (
            <Stack as="li" key={key(op.id)} gap="xs" data-testid={`${testId}-op`} data-held={op.held ? '' : undefined}>
              <T size="sm" tone={op.held ? 'tertiary' : 'primary'} wrap className={op.held ? 'line-through' : undefined}>{op.label}</T>
              {op.detail ? <T size="xs" tone="secondary" wrap>{op.detail}</T> : null}
              {op.held ? <T size="xs" tone="warning" wrap data-testid={`${testId}-held`}>{`Not possible: ${op.held}`}</T> : null}
              {asked && waiting ? (
                <FormField label={asked.ask}>
                  {({ id, ...wiring }) => (
                    <Input
                      id={id}
                      {...wiring}
                      size="sm"
                      value={reason}
                      maxLength={asked.maxLength ?? 500}
                      placeholder={asked.placeholder}
                      onChange={(event) => setReason(op.id, event.target.value)}
                      data-testid={`${testId}-reason`}
                    />
                  )}
                </FormField>
              ) : null}
              {asked && !waiting && reason.trim() ? <T size="xs" tone="secondary" wrap data-testid={`${testId}-reason-text`}>{`Reason: ${reason.trim()}`}</T> : null}
            </Stack>
          );
        })}
      </Stack>
      {waiting ? (
        <Inline gap="sm" justify="end">
          <Button variant="secondary" size="sm" onClick={onDiscard} data-testid={`${testId}-discard`}>{discardLabel ?? (nothingToApply ? 'Dismiss' : 'Discard')}</Button>
          {nothingToApply ? null : (
            <Button
              variant={tone === 'destructive' ? 'danger-solid' : 'primary'}
              size="sm"
              onClick={apply}
              disabled={off}
              aria-describedby={note ? noteId : undefined}
              data-testid={`${testId}-apply`}
            >
              {applyLabel}
            </Button>
          )}
        </Inline>
      ) : null}
      {note ? <T size="xs" tone="secondary" as="p" id={noteId} wrap data-testid={`${testId}-hint`}>{note}</T> : null}
      {state === 'applying' ? <T size="sm" tone="secondary" as="p" role="status" data-testid={`${testId}-applying`}>Applying…</T> : null}
      {resultLine ? (
        <T size="sm" tone={resultTone ?? (state === 'applied' ? 'success' : 'secondary')} as="p" role="status" wrap data-testid={`${testId}-result`}>{resultLine}</T>
      ) : null}
    </Stack>
  );
}

export default AgentProposalCard;
