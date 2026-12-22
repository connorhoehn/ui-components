import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CallFaces } from '../CallFaces';
import { CallStrip } from '../CallStrip';
import { SpokenLine, SpokenLines, type SpokenLineItem } from '../SpokenLines';

afterEach(cleanup);

const leah: SpokenLineItem = { id: 'e1', name: 'Leah Boateng', portrait: '/leah.jpg', time: '2:05 PM', text: 'It is my inbox, so just ask.' };

describe('CallStrip', () => {
  it('put away it is hidden and everything in it stays mounted', () => {
    const strip = (shown: boolean) => <CallStrip shown={shown} tiles={<video data-testid="tile" />}>said</CallStrip>;
    const { rerender } = render(strip(true));
    const tile = screen.getByTestId('tile');
    expect(screen.getByTestId('call-strip')).toHaveClass('w-44');
    rerender(strip(false));
    expect(screen.getByTestId('call-strip')).toHaveClass('hidden');
    expect(screen.getByTestId('tile')).toBe(tile);
    rerender(<CallStrip shown size="wide" tiles={<video data-testid="tile" />}>said</CallStrip>);
    expect(screen.getByTestId('tile')).toBe(tile);
    expect(screen.getByTestId('call-strip')).toHaveAttribute('data-size', 'wide');
  });
});

describe('CallFaces', () => {
  const people = ['Hugo Marchetti', 'Leah Boateng', 'You'].map((name, i) => ({ id: `p${i}`, name, speaking: i === 1 }));

  it('is one button that names everybody and rings whoever speaks', () => {
    const onOpen = vi.fn();
    render(<CallFaces people={people} onOpen={onOpen} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show the call: Hugo Marchetti, Leah Boateng, You' }));
    expect(onOpen).toHaveBeenCalledOnce();
    const faces = screen.getAllByTestId('call-faces-face');
    expect(faces.map((f) => f.dataset.speaking)).toEqual(['false', 'true', 'false']);
    expect(faces[1]).toHaveClass('ring-success');
  });

  it('folds the rest into +N, and draws nothing for nobody', () => {
    const { rerender } = render(<CallFaces people={people} max={2} />);
    expect(screen.getAllByTestId('call-faces-face')).toHaveLength(1);
    expect(screen.getByTestId('call-faces-more')).toHaveAttribute('title', 'Leah Boateng, You');
    rerender(<CallFaces people={[]} />);
    expect(screen.queryByTestId('call-faces')).toBeNull();
  });
});

describe('SpokenLine and SpokenLines', () => {
  it('the line is a press that opens the list, and a file has its own Open', () => {
    const onOpen = vi.fn();
    const openFile = vi.fn();
    render(<SpokenLine line={{ ...leah, text: undefined, file: { title: 'Team list', onOpen: openFile, isNew: true } }} onOpen={onOpen} />);
    expect(screen.getByTestId('spoken-line-words')).toHaveTextContent('Leah Boatengsent you Team list');
    fireEvent.click(screen.getByRole('button', { name: 'Open Team list' }));
    expect(openFile).toHaveBeenCalledOnce();
    expect(onOpen).not.toHaveBeenCalled();
    fireEvent.click(screen.getByTestId('spoken-line-open'));
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it('the list has every line whole with its time, in the order given', () => {
    const { rerender } = render(<SpokenLines lines={[{ ...leah, id: 'e2', text: 'What should we tell them?', question: true, speaking: true, testId: 'now' }, leah]} />);
    const [first, second] = within(screen.getByRole('list', { name: 'What was said' })).getAllByRole('listitem');
    expect(first).toHaveAttribute('data-testid', 'now');
    expect(first).toHaveAttribute('data-speaking', 'true');
    expect(first).toHaveTextContent('Question');
    expect(second).toHaveTextContent('2:05 PM');
    expect(second).toHaveTextContent('It is my inbox, so just ask.');
    rerender(<SpokenLines lines={[]} emptyText="Nothing yet." />);
    expect(screen.getByText('Nothing yet.')).toBeInTheDocument();
  });
});
