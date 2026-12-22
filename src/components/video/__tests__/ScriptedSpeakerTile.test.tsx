// A speaker who is not a person on a camera: a portrait that fills the tile, a
// role line, the generated-voice mark in place of a microphone, and a speaking
// state the host sets because no media track carries the voice.
import { render, screen, within } from '@testing-library/react';
import { CallTileRow } from '../CallTileRow';
import { HangoutGrid } from '../HangoutGrid';
import { HangoutSpotlight } from '../HangoutSpotlight';
import type { HangoutLayoutParticipant } from '../HangoutLayoutTypes';

const dana: HangoutLayoutParticipant = {
  id: 'dana', displayName: 'Dana Whitlock', roleLine: 'Program lead', portraitUrl: '/dana.jpg', generatedVoice: true, isSpeaking: true,
};
const sam: HangoutLayoutParticipant = { id: 'sam', displayName: 'Sam Okoro' };
const tileOf = (id: string) => document.querySelector<HTMLElement>(`[data-peer-id="${id}"]`)!;

describe('a scripted speaker in the call tiles', () => {
  it('fills the grid tile with the portrait and names the role and the voice', () => {
    render(<CallTileRow variant="grid" participants={[dana, sam]} />);
    const tile = tileOf('dana');
    expect(tile).toHaveAttribute('data-track-kind', 'portrait');
    expect(tile.querySelector('img')).toHaveAttribute('src', '/dana.jpg');
    expect(tile).toHaveAccessibleName('Dana Whitlock, Program lead, generated voice');
    expect(within(tile).getByTestId('call-tile-dana-generated-voice')).toHaveAccessibleName('Generated voice');
    expect(tile).toHaveAttribute('data-speaking', 'true');
  });

  it('says "Simulated" in the corner of somebody who is played, in place of the voice', () => {
    render(<CallTileRow variant="grid" participants={[{ ...dana, simulated: true }]} />);
    const tile = tileOf('dana');
    expect(tile).toHaveAccessibleName('Dana Whitlock, Program lead, simulated');
    expect(within(tile).getByTestId('call-tile-dana-simulated')).toHaveTextContent('Simulated');
    expect(within(tile).queryByTestId('call-tile-dana-generated-voice')).toBeNull();
  });

  it('leaves a person without these fields as they were', () => {
    render(<CallTileRow variant="grid" participants={[sam]} />);
    const tile = tileOf('sam');
    expect(tile).toHaveAttribute('data-track-kind', 'avatar');
    expect(tile).not.toHaveAttribute('data-generated-voice');
    expect(tile).toHaveAttribute('data-speaking', 'false');
  });

  it('marks the host-set speaker beside the detected one', () => {
    render(<CallTileRow variant="grid" participants={[dana, sam, { id: 'lee', displayName: 'Lee' }]} activeSpeakerId="sam" />);
    expect(['dana', 'sam', 'lee'].map((id) => tileOf(id).dataset.speaking)).toEqual(['true', 'true', 'false']);
  });

  it('shows a tile, not a bubble, in the floating row when there is a portrait', () => {
    render(<CallTileRow variant="floating" participants={[dana, sam]} />);
    expect(screen.getAllByTestId('remote-tile')).toHaveLength(1);
    expect(screen.getAllByTestId('remote-bubble')).toHaveLength(1);
  });

  it('carries every field through the hangout grid, the spotlight and its filmstrip', () => {
    const { unmount } = render(<HangoutGrid participants={[dana, sam]} />);
    const inGrid = within(tileOf('dana'));
    expect(inGrid.getByTestId('tile-role')).toHaveTextContent('Program lead');
    expect(inGrid.getByTestId('tile-generated-voice')).toBeInTheDocument();
    unmount();

    render(<HangoutSpotlight participants={[dana, { ...dana, id: 'omar', displayName: 'Omar Reyes', isSpeaking: false }]} activeSpeakerId="dana" speakerHysteresisMs={0} />);
    expect(screen.getAllByTestId('tile-role')).toHaveLength(2);
    expect(screen.getAllByTestId('tile-generated-voice')).toHaveLength(2);
  });
});
