// Shared types for the HangoutLayout family (HangoutLayout, HangoutGrid,
// HangoutSpotlight). Kept in their own file so the sub-pieces don't have
// to import each other through the orchestrator.

import type { ReactNode } from 'react';
import type { ParticipantAccess } from './ParticipantAccessBadge';

/** A tile's ring and its words (`label` is read by screen readers and shown as the tile's tooltip). Since 2.542.0. */
export interface TileHighlight {
  label: string;
}

export interface HangoutLayoutParticipant {
  id: string;
  displayName: string;
  avatarUrl?: string;
  /** A still that fills the tile, edge to edge, while there is no video: a scripted speaker, someone who joined by phone. */
  portraitUrl?: string;
  /** A second line under the name: "Program lead". */
  roleLine?: string;
  /** The voice is made by software: the tile says "Generated voice" where a person has their microphone state. */
  generatedVoice?: boolean;
  /** A simulated person, who comes and goes as the round needs them: marked "Simulated" in place of "Generated voice". Since 2.573.0. */
  simulated?: boolean;
  /**
   * Speaking now, as the host knows it. For a voice the call's own detection
   * cannot hear (a clip the page plays); `activeSpeakerId` still covers
   * everyone with a media track.
   */
  isSpeaking?: boolean;
  isMuted?: boolean;
  isLocal?: boolean;
  /** Raised hand: `true`, or the 1-based queue position. Since 2.458.0. */
  handRaised?: boolean | number;
  /** Less than full access: `view-only` marks the tile (an eye, "View only"). */
  access?: ParticipantAccess;
  /**
   * A ring on the tile and words for it, e.g. `{ label: 'Talking to Milo' }`
   * for the person a call assistant is listening to. Since 2.542.0.
   */
  highlight?: TileHighlight;
  /** Pre-rendered video element — typically `<video ref={…} autoPlay playsInline />`. */
  videoElement?: ReactNode;
  /** Pre-rendered screen-share video element. When ANY participant supplies
   *  this, `<HangoutLayout>` auto-flips to spotlight mode and
   *  `<HangoutSpotlight>` promotes this element into the main slot (the
   *  sharer's camera tile stays visible in the filmstrip). An explicit
   *  `spotlightContent` prop on `<HangoutLayout>` still wins. */
  screenElement?: ReactNode;
}

export type HangoutMode = 'auto' | 'spotlight';
