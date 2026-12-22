import { act, render, screen } from '@testing-library/react';
import { CallFaces, type CallFace } from '../CallFaces';
import { CallTileRow } from '../CallTileRow';

const lead: CallFace = { id: 'lead', name: 'Dana Whitlock' };
const arun: CallFace = { id: 'voice:arun', name: 'Arun Pillai', role: 'Tester', simulated: true };
const kath: CallFace = { id: 'voice:kath', name: 'Kath Brennan', role: 'Operations', simulated: true };

describe('CallFaces', () => {
  it('says who is simulated, in the name and the tooltip', () => {
    render(<CallFaces people={[lead, arun]} onOpen={() => undefined} />);
    expect(screen.getByRole('button', { name: 'Show the call: Dana Whitlock, Arun Pillai (simulated)' })).toBeInTheDocument();
    expect(screen.getByTitle('Arun Pillai, Tester · Simulated')).toBeInTheDocument();
    expect(screen.getAllByTestId('call-faces-simulated')).toHaveLength(1);
  });

  it('shows the name and role of somebody who comes in, for a few seconds', () => {
    vi.useFakeTimers();
    const { rerender } = render(<CallFaces people={[lead]} />);
    expect(screen.queryByTestId('call-faces-arrival')).toBeNull();
    rerender(<CallFaces people={[lead, arun]} />);
    expect(screen.getByTestId('call-faces-arrival')).toHaveTextContent('Arun PillaiTester · Simulated');
    act(() => { vi.advanceTimersByTime(5_000); });
    expect(screen.queryByTestId('call-faces-arrival')).toBeNull();
    vi.useRealTimers();
  });

  it('leaves it to whatever else says who came in', () => {
    const { rerender } = render(<CallFaces people={[lead]} arrivals={false} />);
    rerender(<CallFaces people={[lead, arun]} arrivals={false} />);
    expect(screen.queryByTestId('call-faces-arrival')).toBeNull();
  });

  it('does so for nobody when several come in at once, or for those already there', () => {
    const { rerender } = render(<CallFaces people={[lead, arun]} />);
    expect(screen.queryByTestId('call-faces-arrival')).toBeNull();
    rerender(<CallFaces people={[lead]} />);
    rerender(<CallFaces people={[lead, arun, kath]} />);
    expect(screen.queryByTestId('call-faces-arrival')).toBeNull();
  });
});
