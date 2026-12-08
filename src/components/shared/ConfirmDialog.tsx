import Modal from './Modal';
import { cn } from '../../lib/cn';

export interface ConfirmDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  /**
   * The sentence under the title. A string draws as a paragraph; since NEXT
   * a node (a scope sentence with a link, a list of what will change) draws
   * in a `div` with the same type, `data-confirm-body` on it.
   */
  body?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmDisabled?: boolean;
  /** Visual tone for the confirm button. Defaults to 'info' (primary blue). */
  tone?: 'destructive' | 'caution' | 'info';
  /** Preview slot — extra content rendered between body and footer. */
  children?: React.ReactNode;
}

const CONFIRM_BG: Record<NonNullable<ConfirmDialogProps['tone']>, string> = {
  destructive: 'bg-danger hover:bg-danger',
  caution: 'bg-warning hover:bg-warning',
  info: 'bg-info hover:bg-info',
};

export default function ConfirmDialog({
  open, onConfirm, onCancel, title, body,
  confirmLabel = 'Confirm', cancelLabel = 'Cancel',
  confirmDisabled = false, tone = 'info', children,
}: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      maxWidth={420}
      dialogKind="confirm"
      footer={
        <>
          <button
            data-ui-part=""
            type="button"
            data-testid="confirm-dialog-cancel"
            onClick={onCancel}
            className={cn(
              'px-4 py-[7px] text-sm font-[inherit]',
              'border border-border bg-surface text-text-secondary',
              'rounded-md cursor-pointer hover:bg-surface-panel',
            )}
          >
            {cancelLabel}
          </button>
          <button
            data-ui-part=""
            type="button"
            data-testid="confirm-dialog-confirm"
            onClick={onConfirm}
            disabled={confirmDisabled}
            className={cn(
              'px-4 py-[7px] text-sm font-semibold font-[inherit]',
              'border-none text-white rounded-md transition-colors duration-150',
              CONFIRM_BG[tone],
              confirmDisabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer opacity-100',
            )}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      {body != null && body !== false && body !== '' && (typeof body === 'string' || typeof body === 'number'
        ? <p className="m-0 mb-3 text-[13px] text-text-secondary">{body}</p>
        : <div className="mb-3 text-[13px] text-text-secondary" data-confirm-body="">{body}</div>)}
      {children}
    </Modal>
  );
}
