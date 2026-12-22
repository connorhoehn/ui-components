// One mapping from a layout's participant to a ParticipantTile's props, so a
// field added to the participant reaches the grid, the spotlight, the
// filmstrip and the call row at once instead of being forgotten in one.

import type { HangoutLayoutParticipant } from './HangoutLayoutTypes';
import type { ParticipantTileProps } from './ParticipantTile';

/** Speaking by the call's own detection, or because the host says so (a voice with no media track). */
export function isParticipantSpeaking(p: Pick<HangoutLayoutParticipant, 'id' | 'isSpeaking'>, activeSpeakerId?: string | null): boolean {
  return p.isSpeaking === true || (activeSpeakerId != null && p.id === activeSpeakerId);
}

export function participantTileProps(p: HangoutLayoutParticipant, activeSpeakerId?: string | null) {
  return {
    id: p.id,
    displayName: p.displayName,
    avatarUrl: p.avatarUrl,
    portraitUrl: p.portraitUrl,
    roleLine: p.roleLine,
    generatedVoice: p.generatedVoice,
    simulated: p.simulated,
    isSpeaking: isParticipantSpeaking(p, activeSpeakerId),
    isMuted: p.isMuted,
    handRaised: p.handRaised,
    highlight: p.highlight,
    access: p.access,
    isLocal: p.isLocal,
    videoElement: p.videoElement,
  } satisfies ParticipantTileProps;
}
