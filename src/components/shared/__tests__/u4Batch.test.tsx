import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { FileUploadDrop } from '../FileUploadDrop';
import { SubNavLayout } from '../SubNavLayout';
import { VoiceConfirmCard } from '../../voice/VoiceTurnStrip';
import { AttachmentImageViewer } from '../../social/AttachmentImageViewer';
import { RatingInput } from '../../forms/RatingInput';

// ui-components 2.559.0 (ledger U-4, S-8).
describe('FileUploadDrop hint and compact', () => {
  it('prints accept and the size limit by default', () => {
    render(<FileUploadDrop accept=".pdf" maxSize={2048} onFiles={vi.fn()} data-testid="drop" />);
    expect(screen.getByTestId('drop-hint')).toHaveTextContent('.pdf · Up to 2.0 KB');
  });
  it('hint replaces the line, false removes it; compact is one row', () => {
    const { rerender } = render(<FileUploadDrop accept=".pdf" hint="PDF, up to 10 MB" onFiles={vi.fn()} data-testid="drop" compact />);
    expect(screen.getByTestId('drop-hint')).toHaveTextContent('PDF, up to 10 MB');
    expect(screen.getByRole('button').hasAttribute('data-compact')).toBe(true);
    expect(screen.getByRole('button').className).toContain('flex-row');
    rerender(<FileUploadDrop accept=".pdf" hint={false} onFiles={vi.fn()} data-testid="drop" />);
    expect(screen.queryByTestId('drop-hint')).toBeNull();
  });
});

describe('SubNavLayout stripActions', () => {
  it('draws the actions at the end of the narrow strip only', () => {
    render(<SubNavLayout title="Ask" narrow items={[{ path: '/a', label: 'A' }]} railHeader={<span>header</span>}
      stripActions={<button type="button">New session</button>}>content</SubNavLayout>);
    const strip = document.querySelector('[data-subnav-strip]')!;
    expect(strip.querySelector('[data-subnav-strip-actions]')).toHaveTextContent('New session');
  });
  it('without narrow there is no strip and no actions', () => {
    render(<SubNavLayout title="Ask" items={[{ path: '/a', label: 'A' }]} stripActions={<button type="button">New</button>}>content</SubNavLayout>);
    expect(document.querySelector('[data-subnav-strip-actions]')).toBeNull();
  });
});

describe('VoiceConfirmCard tone', () => {
  it('destructive draws a danger Confirm and edge', () => {
    const onConfirm = vi.fn();
    render(<VoiceConfirmCard tone="destructive" pending={{ title: 'Revoke the grant', confirmLabel: 'Revoke', onConfirm, onCancel: vi.fn() }} />);
    expect(screen.getByTestId('voice-confirm-card')).toHaveAttribute('data-tone', 'destructive');
    expect(screen.getByTestId('voice-confirm-card').className).toContain('border-danger-border');
    fireEvent.click(screen.getByTestId('voice-confirm-card-confirm'));
    expect(onConfirm).toHaveBeenCalled();
  });
});

describe('AttachmentImageViewer', () => {
  it('renders nothing with no image and no error', () => {
    const { container } = render(<AttachmentImageViewer image={null} onClose={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });
  it('shows the picture with Download, Go to the message and Close', () => {
    const onGoToMessage = vi.fn(); const onClose = vi.fn(); const onDownload = vi.fn();
    render(<AttachmentImageViewer image={{ name: 'plan.png', messageId: 'm1' }} src="blob:x" onDownload={onDownload} onGoToMessage={onGoToMessage} onClose={onClose} />);
    expect(screen.getByAltText('plan.png')).toBeTruthy();
    fireEvent.click(screen.getByTestId('attachment-viewer-download'));
    expect(onDownload).toHaveBeenCalled();
    fireEvent.click(screen.getByTestId('attachment-viewer-goto'));
    expect(onGoToMessage).toHaveBeenCalledWith('m1');
    expect(onClose).toHaveBeenCalled();
  });
  it('a refusal shows alone, dismissible', () => {
    const onDismissError = vi.fn();
    render(<AttachmentImageViewer image={null} error="You may not open this file." onDismissError={onDismissError} onClose={vi.fn()} />);
    expect(screen.getByTestId('attachment-refused')).toHaveTextContent('You may not open this file.');
  });
});

describe('RatingInput alignment', () => {
  it('each choice is a fixed-height inline box on one baseline', () => {
    render(<RatingInput label="Rating" value={null} onChange={vi.fn()} options={[{ value: 1, label: 'Weak' }, { value: 2, label: 'Strong' }]} />);
    const group = screen.getByRole('radiogroup');
    expect(group.className).toContain('items-center');
    for (const radio of screen.getAllByRole('radio')) expect(radio.className).toContain('min-h-8');
  });
});
