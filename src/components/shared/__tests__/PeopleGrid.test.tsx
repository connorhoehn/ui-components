import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { GroupedList } from '../GroupedList';
import { PeopleGrid } from '../PeopleGrid';
import { RailNavList } from '../RailNavList';
import { AppShell } from '../../layout/AppShell';

afterEach(cleanup);

describe('PeopleGrid', () => {
  it('introduces each person: picture or mark, name, role and one line', () => {
    render(<PeopleGrid aria-label="The people" people={[
      { id: 'leah', name: 'Leah Boateng', role: 'Product manager', line: 'Ask her what the team needs.', src: '/leah.jpg' },
      { id: 'milo', name: 'Milo', role: 'Assistant', mark: <i data-testid="mark" /> },
    ]} />);
    const people = screen.getAllByTestId('people-grid-person');
    expect(screen.getByRole('list', { name: 'The people' })).toBeInTheDocument();
    expect(people[0]).toHaveTextContent('Leah BoatengProduct managerAsk her what the team needs.');
    expect(people[1]).toContainElement(screen.getByTestId('mark'));
  });
});

it('RailNavList draws a badge at the end of an item (2.573.0)', () => {
  render(<RailNavList items={[{ id: 'a', label: 'Team list', badge: <b>New</b>, onSelect: () => {} }]} />);
  expect(screen.getByRole('button', { name: /Team list/ })).toHaveTextContent('New');
});

it('GroupedList under a heading of the page draws no heading of its own (2.573.0)', () => {
  render(<GroupedList groups={[{ id: 'files', title: 'Files', hideTitle: true }]} rows={[{ id: 'a', groupId: 'files', title: 'emails.csv' }]} onOpenRow={() => {}} />);
  expect(screen.getByRole('region', { name: 'Files' })).toBeInTheDocument();
  expect(screen.queryByRole('heading')).toBeNull();
  expect(screen.getByRole('button', { name: /emails\.csv/ })).toBeInTheDocument();
});

it('AppShell without a header has no header row and no chrome height (2.573.0)', () => {
  const { container } = render(<AppShell layout="fill" toastRegion={null}>work</AppShell>);
  expect(screen.queryByTestId('app-shell-header')).toBeNull();
  expect(container.querySelector('[data-chrome-height]')).toHaveAttribute('data-chrome-height', '0');
});
