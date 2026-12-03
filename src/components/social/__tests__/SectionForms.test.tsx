// S-7: the Social create/add forms render in the page (variant="section"),
// with no overlay, backdrop or dialog role, and Cancel/Escape close them.
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CreateChannelDialog } from '../CreateChannelDialog';
import { CreateTeamDialog } from '../CreateTeamDialog';
import { AddPeoplePicker } from '../AddPeoplePicker';
import { NewHangoutRoomDialog } from '../../../integrations/realtime-modules/NewHangoutRoomDialog';

afterEach(cleanup);

function expectInPage(container: HTMLElement, name: string) {
  const section = screen.getByRole('region', { name });
  expect(container).toContainElement(section);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(document.querySelector('[data-testid$="-backdrop"]')).toBeNull();
  return section;
}

describe('section forms', () => {
  it('CreateChannelDialog variant="section" creates from the page and closes on Cancel', async () => {
    const onCreate = vi.fn();
    const onClose = vi.fn();
    const { container } = render(
      <CreateChannelDialog variant="section" open teamName="Social" onCreate={onCreate} onClose={onClose} />,
    );
    expectInPage(container, 'Create a channel');
    fireEvent.change(screen.getByTestId('create-channel-dialog-name'), { target: { value: 'design' } });
    fireEvent.click(screen.getByTestId('create-channel-dialog-create'));
    await waitFor(() => expect(onCreate).toHaveBeenCalledWith({ name: 'design', description: undefined, privacy: 'standard' }));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
  });

  it('CreateTeamDialog variant="section" renders in the page; Cancel and Escape close it', () => {
    const onClose = vi.fn();
    const { container } = render(<CreateTeamDialog variant="section" open onCreate={vi.fn()} onClose={onClose} />);
    const section = expectInPage(container, 'Create a team');
    fireEvent.click(screen.getByTestId('create-team-dialog-cancel'));
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(section, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('the popover default is unchanged (still a dialog-like float, not a region)', () => {
    render(<CreateTeamDialog open onCreate={vi.fn()} onClose={vi.fn()} />);
    expect(screen.queryByRole('region', { name: 'Create a team' })).not.toBeInTheDocument();
  });

  it('AddPeoplePicker variant="section" picks and confirms in the page', () => {
    const onAdd = vi.fn();
    const onClose = vi.fn();
    const { container } = render(
      <AddPeoplePicker variant="section" open onClose={onClose} onAdd={onAdd} title="Add people to the team"
        candidates={[{ userId: 'u1', displayName: 'Ada' }, { userId: 'u2', displayName: 'Grace' }]} />,
    );
    expectInPage(container, 'Add people to the team');
    fireEvent.click(screen.getAllByTestId('add-people-person')[1]);
    fireEvent.click(screen.getByTestId('add-people-confirm'));
    expect(onAdd).toHaveBeenCalledWith(['u2']);
    fireEvent.click(screen.getByTestId('add-people-form-cancel'));
    expect(onClose).toHaveBeenCalled();
  });

  it('NewHangoutRoomDialog variant="section" creates a room from the page', async () => {
    const room = { slug: 'standup', name: 'Standup' };
    const onCreate = vi.fn().mockResolvedValue(room);
    const onCreated = vi.fn();
    const onClose = vi.fn();
    const { container } = render(
      <NewHangoutRoomDialog variant="section" open title="New hangout" submitLabel="Create hangout"
        onCreate={onCreate as never} onCreated={onCreated} onClose={onClose} />,
    );
    expectInPage(container, 'New hangout');
    expect(screen.queryByTestId('new-hangout-room-dialog')).not.toBeInTheDocument();
    fireEvent.change(screen.getByTestId('new-hangout-room-name'), { target: { value: 'Standup' } });
    fireEvent.click(screen.getByTestId('new-hangout-room-submit'));
    await waitFor(() => expect(onCreated).toHaveBeenCalledWith(room));
    expect(onCreate.mock.calls[0][0]).toMatchObject({ name: 'Standup', settings: { audioOnly: false, recordingEnabled: false } });
    expect(onClose).toHaveBeenCalled();
  });
});
