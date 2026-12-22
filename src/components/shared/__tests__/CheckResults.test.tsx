import { render, screen } from '@testing-library/react';
import { CheckResults } from '../CheckResults';
import type { CheckResult } from '../CheckResults';

const checks: CheckResult[] = [
  { id: 'usual', state: 'passed', name: 'Usual traffic, 500/s', value: '0% failing' },
  { id: 'peak', state: 'failed', name: 'Peak traffic, 3,200/s', value: '100% failing' },
  { id: 'hold', state: 'waiting', name: 'Holds for 10 s', value: '0 / 10 s' },
];

describe('CheckResults', () => {
  it('counts the worst first and keeps the rows in the order they come in', () => {
    render(<CheckResults checks={checks} label="The evening peak" />);
    expect(screen.getByTestId('check-results-summary')).toHaveTextContent('1 failed, 1 passed, 1 not run');
    expect(screen.getAllByTestId('check-results-check').map((row) => row.dataset.check)).toEqual(['usual', 'peak', 'hold']);
    expect(screen.getByRole('list', { name: 'The evening peak' })).toBeInTheDocument();
  });

  it('says each row’s state in words, for whoever cannot see the mark', () => {
    render(<CheckResults checks={checks} label="The evening peak" />);
    expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual([
      'Passed:Usual traffic, 500/s0% failing', 'Failed:Peak traffic, 3,200/s100% failing', 'Not run yet:Holds for 10 s0 / 10 s',
    ]);
  });

  it('says only that nothing has run until something has', () => {
    render(<CheckResults checks={checks.map((c) => ({ ...c, state: 'waiting' }))} label="The evening peak" />);
    expect(screen.getByTestId('check-results-summary')).toHaveTextContent(/^Not run yet$/);
  });

  it('says the host’s own words once all have passed', () => {
    render(<CheckResults checks={checks.map((c) => ({ ...c, state: 'passed' }))} label="The evening peak" allPassed="All passed in 1 min 12 s" />);
    expect(screen.getByTestId('check-results-summary')).toHaveTextContent('All passed in 1 min 12 s');
    expect(screen.getByTestId('check-results')).toHaveAttribute('data-passed', 'true');
  });
});
