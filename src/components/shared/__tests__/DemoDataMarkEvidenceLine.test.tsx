import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DemoDataMark, DEMO_DATA_SENTENCE } from '../DemoDataMark';
import { EvidenceLine, evidenceFigureText, evidenceSentenceText } from '../EvidenceLine';

describe('DemoDataMark', () => {
  it('draws a warning chip reading "Demo data" with the sentence as its name', () => {
    render(<DemoDataMark />);
    const mark = screen.getByTestId('demo-data-mark');
    expect(mark.textContent).toBe('Demo data');
    expect(mark.getAttribute('aria-label')).toBe(`Demo data: ${DEMO_DATA_SENTENCE}`);
  });

  it('renders nothing with show={false}', () => {
    const { container } = render(<DemoDataMark show={false} />);
    expect(container.textContent).toBe('');
  });

  it('takes a label, a sentence and no tooltip', () => {
    render(<DemoDataMark label="Sample" sentence={null} data-testid="m" />);
    expect(screen.getByTestId('m').getAttribute('aria-label')).toBe('Sample');
  });
});

describe('EvidenceLine', () => {
  it('formats a figure with its sample size', () => {
    expect(evidenceFigureText({ count: 4, of: 12, unit: 'run' })).toBe('4 of 12 runs');
    expect(evidenceFigureText({ count: 1, of: 1, unit: 'run' })).toBe('1 of 1 run');
    expect(evidenceFigureText({ of: 3, unit: 'proposal' })).toBe('3 proposals');
    expect(evidenceFigureText({ count: 0, of: 2, unit: 'box', unitPlural: 'boxes' })).toBe('0 of 2 boxes');
  });

  it('joins parts with spaces except before punctuation, with the window first', () => {
    expect(evidenceSentenceText([{ count: 4, of: 12, unit: 'run' }, 'were given a runbook', '.'], 30))
      .toBe('In the last 30 days 4 of 12 runs were given a runbook.');
  });

  it('renders each sentence with marked figures, the window on the first only', () => {
    render(<EvidenceLine windowDays={30} sentences={[
      [{ count: 4, of: 12, unit: 'run' }, 'were given a runbook.'],
      { id: 'b', parts: [{ count: 2, of: 4, unit: 'run' }, 'said they followed one.'] },
    ]} />);
    const lines = screen.getAllByTestId('evidence-sentence');
    expect(lines.map((l) => l.textContent)).toEqual([
      'In the last 30 days 4 of 12 runs were given a runbook.',
      '2 of 4 runs said they followed one.',
    ]);
    const fig = lines[0].querySelector('[data-evidence-figure]')!;
    expect(fig.getAttribute('data-count')).toBe('4');
    expect(fig.getAttribute('data-of')).toBe('12');
  });

  it('wraps in a titled section when given a title, and says so when empty', () => {
    render(<EvidenceLine title="What the runs said" sentences={[]} data-testid="ev" />);
    expect(screen.getByTestId('ev').textContent).toContain('What the runs said');
    expect(screen.getByTestId('evidence-empty').textContent).toBe('Nothing counted yet.');
  });
});
