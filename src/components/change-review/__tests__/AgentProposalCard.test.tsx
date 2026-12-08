import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AgentProposalCard, type AgentProposalOperation } from '../AgentProposalCard';
import * as barrel from '../../../index';

const OPS: AgentProposalOperation[] = [
  { id: 1, label: "Approve Dana's Admin request", detail: 'Access: Admin on Billing' },
  { id: 2, label: "Reject Lee's Viewer request", needsReason: { ask: 'Why is it rejected?' } },
  { id: 3, label: 'Close the initiative', held: 'You are not its owner' },
];

describe('AgentProposalCard', () => {
  it('is exported from the package root', () => {
    expect(barrel.AgentProposalCard).toBe(AgentProposalCard);
  });

  it('lists operations with detail and held reasons, in the layout (no dialog)', () => {
    render(<AgentProposalCard title="Apply these changes?" summary="Two of three can run." operations={OPS} onApply={() => undefined} onDiscard={() => undefined} />);
    expect(screen.queryByRole('dialog')).toBeNull();
    const card = screen.getByRole('group', { name: 'Proposal: Apply these changes?' });
    expect(within(card).getAllByTestId('agent-proposal-op')).toHaveLength(3);
    expect(screen.getByText('Access: Admin on Billing')).toBeInTheDocument();
    expect(screen.getByTestId('agent-proposal-held')).toHaveTextContent('Not possible: You are not its owner');
    expect(screen.getByTestId('agent-proposal-summary')).toHaveTextContent('Two of three can run.');
  });

  it('keeps Apply off until every asked reason is given, then passes trimmed reasons', () => {
    const onApply = vi.fn();
    const onReasonChange = vi.fn();
    render(<AgentProposalCard title="Apply?" operations={OPS} onApply={onApply} onDiscard={() => undefined} onReasonChange={onReasonChange} />);
    const apply = screen.getByTestId('agent-proposal-apply');
    expect(apply).toBeDisabled();
    expect(screen.getByTestId('agent-proposal-hint')).toHaveTextContent('Give the reason above to apply.');
    fireEvent.change(screen.getByLabelText('Why is it rejected?'), { target: { value: '  not needed  ' } });
    expect(onReasonChange).toHaveBeenCalledWith(2, '  not needed  ');
    expect(apply).toBeEnabled();
    fireEvent.click(apply);
    expect(onApply).toHaveBeenCalledWith({ 2: 'not needed' });
  });

  it('works with host-held reasons', () => {
    function Host() {
      const [reasons, setReasons] = useState<Record<string, string>>({});
      return <AgentProposalCard title="Apply?" operations={OPS} reasons={reasons} onReasonChange={(id, r) => setReasons((c) => ({ ...c, [id]: r }))} onApply={() => undefined} onDiscard={() => undefined} />;
    }
    render(<Host />);
    fireEvent.change(screen.getByTestId('agent-proposal-reason'), { target: { value: 'duplicate' } });
    expect(screen.getByTestId('agent-proposal-apply')).toBeEnabled();
  });

  it('honours applyDisabled with its reason and the label overrides', () => {
    const onDiscard = vi.fn();
    render(<AgentProposalCard title="Apply?" operations={[OPS[0]]} applyDisabled applyDisabledReason="Read-only right now." applyLabel="Approve" discardLabel="Keep it" tone="destructive" onApply={() => undefined} onDiscard={onDiscard} />);
    const apply = screen.getByRole('button', { name: 'Approve' });
    expect(apply).toBeDisabled();
    expect(screen.getByTestId('agent-proposal-hint')).toHaveTextContent('Read-only right now.');
    expect(apply.getAttribute('aria-describedby')).toBe(screen.getByTestId('agent-proposal-hint').id);
    fireEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(onDiscard).toHaveBeenCalled();
  });

  it('with nothing applicable shows Dismiss and no Apply', () => {
    render(<AgentProposalCard title="Nothing to apply" operations={[OPS[2]]} onApply={() => undefined} onDiscard={() => undefined} />);
    expect(screen.queryByTestId('agent-proposal-apply')).toBeNull();
    expect(screen.getByTestId('agent-proposal-discard')).toHaveTextContent('Dismiss');
    expect(screen.getByTestId('agent-proposal')).toHaveAttribute('data-nothing-to-apply');
  });

  it('moves through applying, applied and discarded with a result line', () => {
    const { rerender } = render(<AgentProposalCard title="Apply?" operations={OPS} reasons={{ 2: 'dup' }} state="applying" onApply={() => undefined} onDiscard={() => undefined} />);
    expect(screen.getByTestId('agent-proposal-applying')).toHaveTextContent('Applying…');
    expect(screen.queryByTestId('agent-proposal-apply')).toBeNull();
    rerender(<AgentProposalCard title="Apply?" operations={OPS} reasons={{ 2: 'dup' }} state="applied" result="2 changes applied." onApply={() => undefined} onDiscard={() => undefined} />);
    expect(screen.getByTestId('agent-proposal-result')).toHaveTextContent('2 changes applied.');
    expect(screen.getByTestId('agent-proposal-reason-text')).toHaveTextContent('Reason: dup');
    expect(screen.queryByTestId('agent-proposal-reason')).toBeNull();
    rerender(<AgentProposalCard title="Apply?" operations={OPS} state="discarded" onApply={() => undefined} onDiscard={() => undefined} />);
    expect(screen.getByTestId('agent-proposal')).toHaveAttribute('data-state', 'discarded');
    expect(screen.getByTestId('agent-proposal-result')).toHaveTextContent('Discarded; nothing was changed.');
  });
});
