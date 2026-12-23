// `@connorhoehn/ui-components/voice` — the voice navigator's primitives
// (spec: aws-agentcore docs/voice-navigator-spec.md §5).
export { VoiceDock, VOICE_SHEET_QUERY } from './VoiceDock';
export type { VoiceDockProps, VoiceDockSize, VoiceDockDensity, VoiceDockCardPlacement, VoiceDockCardPresentation } from './VoiceDock';
export { VoiceActivityRing } from './VoiceActivityRing';
export type { VoiceActivityRingProps } from './VoiceActivityRing';
export { VoiceWave } from './VoiceWave';
export type { VoiceWaveProps } from './VoiceWave';
export { VoiceOverlay } from './VoiceOverlay';
export type { VoiceOverlayProps } from './VoiceOverlay';
export { VoiceHoldButton } from './VoiceHoldButton';
export type { VoiceHoldButtonProps, VoiceHoldButtonSize, VoiceHoldEnd, VoiceHoldSource } from './VoiceHoldButton';
export { VOICE_WAVE_STATES, simulateVoiceLevel, voiceWaveState } from './voiceWaveEngine';
export type { VoiceLevel, VoiceWaveState } from './voiceWaveEngine';
export { VoiceTurnStrip, VoiceConfirmCard } from './VoiceTurnStrip';
export type { VoiceTurnStripProps, VoiceTurnStripSize, VoiceConfirmCardProps, VoiceConfirmCardOptions } from './VoiceTurnStrip';
export { VoiceChoiceCard } from './VoiceChoiceCard';
export type { VoiceChoiceCardProps } from './VoiceChoiceCard';
export { VOICE_PHASES, VOICE_PHASE_LABEL, VOICE_NOTE_MAX, VOICE_CHOICE_MAX } from './voiceTypes';
export type {
  VoicePhase, VoicePending, VoicePendingChoice, VoiceChoiceCandidate, VoiceConfirmFields, VoiceConfirmResult, VoiceDecision, VoiceLine, VoiceBudget, VoiceToolCall, VoiceToolStatus, VoiceTurn,
} from './voiceTypes';
