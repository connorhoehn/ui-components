import { ButtonHTMLAttributes } from 'react';
import { CSSProperties } from 'react';
import { JSX } from 'react';
import { MutableRefObject } from 'react';
import { ReactNode } from 'react';
import { ReactPortal } from 'react';
import { Ref } from 'react';
import { RefObject } from 'react';
import { SVGProps } from 'react';

export declare type AnyCallWidgetMode = CallWidgetMode | LegacyCallWidgetMode;

export declare function AssistantBar({ assistantName, status, statusLabel, floor, selfId, hold, refusal, disabled, leading, children, divided, className, 'data-testid': testId, }: AssistantBarProps): JSX.Element;

export declare interface AssistantBarFloor {
    /** Who has the assistant's ear. */
    userId: string;
    name: string;
}

export declare interface AssistantBarHold {
    onStart: () => void;
    onEnd: (durationMs: number) => void;
    onCancel: () => void;
    /** This viewer is holding (the app's view of the press, e.g. until the server answers). */
    holding?: boolean;
    /** Space holds too, unless typing. Default true. */
    spaceToTalk?: boolean;
    /** The hold's cap. Default 30 000. */
    maxDurationMs?: number;
    /** Change it to draw the button afresh (e.g. after a refused press). */
    resetKey?: string | number;
    /** Default `Hold to talk to <assistantName>`. */
    label?: string;
    /** Default `Talking to <assistantName>, release to send`. */
    talkingLabel?: string;
}

export declare interface AssistantBarProps {
    /** The assistant's name, used in every default sentence. */
    assistantName: string;
    /** The app's status control (e.g. a menu whose trigger says "Milo is listening"); replaces the mark and `statusLabel`. */
    status?: ReactNode;
    /** Without `status`: the assistant's mark and these words. Omitted: no mark, no words. */
    statusLabel?: string | null;
    /** Who has the assistant's ear now; null or omitted: nobody. */
    floor?: AssistantBarFloor | null;
    /** This viewer's id, so their own floor reads "You are talking to …". */
    selfId?: string | null;
    /** The hold button's handlers; null or omitted: no button (this viewer may not hold). */
    hold?: AssistantBarHold | null;
    /** A refused press, in words (the app clears it). */
    refusal?: string | null;
    /** The whole row is waiting on the app (the hold button is disabled). */
    disabled?: boolean;
    /** Items before the status (e.g. an invite button). */
    leading?: ReactNode;
    /** Items after the floor (e.g. a voice chip, a badge). */
    children?: ReactNode;
    /** A rule on the left, for a row that follows other bar items. */
    divided?: boolean;
    className?: string;
    /** Root test id; parts get `-hold`, `-floor`, `-refused`. Default `assistant-bar`. */
    'data-testid'?: string;
}

/** "You are talking to Milo" for the person themself, "Hugo is talking to Milo" for everyone else; null with nobody. */
export declare function assistantFloorWords(assistantName: string, floor: AssistantBarFloor | null | undefined, selfId: string | null | undefined): string | null;

export declare function AudioLevelMeter({ level, segments, label, disabled, className, 'data-testid': testId, }: AudioLevelMeterProps): JSX.Element;

export declare interface AudioLevelMeterProps {
    /** 0..1. Values outside the range are clamped. */
    level: number;
    /** Number of segments. Default 10. */
    segments?: number;
    /** Accessible name. Default `Input level`. */
    label?: string;
    /** Dim every segment (microphone off or blocked). */
    disabled?: boolean;
    className?: string;
    'data-testid'?: string;
}

export declare function AudioPlayer(props: AudioPlayerProps): JSX.Element;

/** The shared player an `AudioPlayer` follows instead of owning an `<audio>`. */
export declare interface AudioPlayerController {
    /** This row's source is the one playing. */
    playing: boolean;
    /** Where the shared player is in this source (0 when it holds another). */
    time: number;
    /** The source's length once known; `durationHint` until then. */
    duration?: number;
    /** Play or pause (a row that is not the current source starts it). */
    onToggle: () => void;
    onSeek: (seconds: number) => void;
}

export declare interface AudioPlayerProps {
    /** The file to play. Not used with `controller`. */
    src?: string;
    /**
     * Follow a shared player instead of owning one (G152-1): no `<audio>` is
     * rendered; play, pause and seek go to `controller`, and the time, length
     * and playing state come from it. `autoPlay` and `onEnded` belong to the
     * shared player then; `onFirstPlay` still fires the first time `playing`
     * turns true. Since 2.520.0.
     */
    controller?: AudioPlayerController;
    autoPlay?: boolean;
    /** Fires once, the first time playback starts — "mark as listened". */
    onFirstPlay?: () => void;
    onEnded?: () => void;
    /** Length to show before metadata arrives, in seconds. */
    durationHint?: number;
    /** `sm` fits a table row. */
    size?: 'sm' | 'md';
    className?: string;
    'data-testid'?: string;
}

export declare interface AudioVideoSettings {
    microphoneId?: string;
    speakerId?: string;
    cameraId?: string;
    noiseSuppression: boolean;
    echoCancellation: boolean;
    autoGainControl: boolean;
    /** 0..1 local playback gain. */
    volume: number;
    mirrorPreview: boolean;
    quality: 'auto' | '720p' | '480p' | '360p';
    frameRate: 'auto' | 30 | 15;
    rememberDevices: boolean;
}

export declare function AudioVideoSettingsForm({ value, onChange, devices, permission, micLevel, previewStream, cameraOn, speakerSelectionSupported, onTestMic, onTestSound, testMicState, selfName, selfAvatarUrl, layout, previewControls, callNoun, className, 'data-testid': testId, }: AudioVideoSettingsFormProps): JSX.Element;

export declare interface AudioVideoSettingsFormProps {
    value: AudioVideoSettings;
    onChange: (next: AudioVideoSettings) => void;
    devices: {
        microphones: DeviceOption[];
        speakers: DeviceOption[];
        cameras: DeviceOption[];
    };
    permission: {
        microphone: MediaPermission;
        camera: MediaPermission;
    };
    /** 0..1 live level of the selected microphone. */
    micLevel: number;
    previewStream: MediaStream | null;
    cameraOn: boolean;
    /** `HTMLMediaElement.setSinkId` exists. False (Safari) hides the Speakers select; the volume row stays. */
    speakerSelectionSupported: boolean;
    onTestMic: () => void | Promise<void>;
    onTestSound: () => void | Promise<void>;
    testMicState?: 'idle' | 'recording' | 'playing';
    /** Who the preview placeholder shows when the camera is off. */
    selfName?: string;
    selfAvatarUrl?: string;
    /** Two-column device setup; the default stack remains the call-settings form. */
    layout?: 'stack' | 'prejoin';
    /** Capture and effects actions under the pre-join preview. */
    previewControls?: ReactNode;
    /**
     * `prejoin` only: the word for the call in the camera line ("…how you'll appear in the huddle.").
     * Default: the nearest `CallNounProvider`'s (a `CallHostProvider callNoun` provides one, since 2.537.0), else "huddle".
     */
    callNoun?: string;
    className?: string;
    'data-testid'?: string;
}

export declare function AuthedAudio({ src, getAuthToken, onFirstPlay, eager, className, 'data-testid': testId }: AuthedAudioProps): JSX.Element;

export declare interface AuthedAudioProps {
    src: string;
    getAuthToken: () => string | null | Promise<string | null>;
    /** Fires once, when playback first starts — "mark as listened". */
    onFirstPlay?: () => void;
    /** Fetch immediately rather than on the Play click. */
    eager?: boolean;
    className?: string;
    'data-testid'?: string;
}

export declare function AutoplayGate({ chipLabel, chipClassName, wrapperClassName, onPlayStateChange, ...streamProps }: AutoplayGateProps): JSX.Element;

export declare interface AutoplayGateProps extends StreamVideoProps {
    /** Chip label. Default: "Tap to unmute". */
    chipLabel?: string;
    /** Override the chip's Tailwind classes. */
    chipClassName?: string;
    /** Wrapper class for the relatively-positioned container. */
    wrapperClassName?: string;
}

export declare type BreakoutPanelMode = 'assigned' | 'self-select';

export declare type BreakoutPanelPhase = 'none' | 'draft' | 'open';

export declare interface BreakoutPerson {
    id: string;
    name: string;
    avatarUrl?: string;
    /** `true` or the 1-based queue position. */
    handRaised?: boolean | number;
}

export declare function BreakoutRoomBanner({ roomName, endsAt, clockOffsetMs, closing, announcement, onDismissAnnouncement, onReturnToMain, className, 'data-testid': testId, }: BreakoutRoomBannerProps): JSX.Element;

export declare interface BreakoutRoomBannerProps {
    roomName: string;
    /** ISO end of the breakout timer, or null for none. */
    endsAt?: string | null;
    /** Server clock minus this device's, ms (`useMeeting().clockOffsetMs`). Default 0. */
    clockOffsetMs?: number;
    /**
     * The organizer closed the rooms and `endsAt` is the end of the closing
     * grace (realtime-modules 0.124 `breakout.closing`). The countdown reads
     * "Room closes in 00:30" and is announced once to screen readers.
     */
    closing?: boolean;
    announcement?: {
        message: string;
        fromDisplayName: string;
    } | null;
    onDismissAnnouncement?: () => void;
    /** Omit when returning is not allowed. */
    onReturnToMain?: () => void;
    className?: string;
    'data-testid'?: string;
}

export declare function BreakoutRoomsPanel(props: BreakoutRoomsPanelProps): JSX.Element;

export declare interface BreakoutRoomsPanelProps {
    rooms: BreakoutRoomView[];
    phase: BreakoutPanelPhase;
    mode: BreakoutPanelMode;
    /** The open room you are in, or null for the main meeting. */
    myRoomId?: string | null;
    isOrganizer?: boolean;
    /** Organizer view: people in the meeting placed in no room. */
    unassigned?: BreakoutPerson[];
    /** ISO end of the timer. */
    endsAt?: string | null;
    /** Server clock minus this device's, ms (`useMeeting().clockOffsetMs`). Default 0. Since 2.469.0. */
    clockOffsetMs?: number;
    /**
     * Rooms are in the closing grace (2.461.0; realtime-modules 0.124
     * `breakout.closing`): `endsAt` is the deadline. Organizers get Close now
     * (`onCloseRooms()` again) and Keep rooms open (`onOpenRooms()`); Join is
     * hidden for everyone.
     */
    closing?: boolean;
    /** Participants may leave a room for the main meeting. Default true. */
    allowReturnToMain?: boolean;
    onJoin?: (roomId: string) => void;
    onReturnToMain?: () => void;
    onCreateRooms?: (count: number, mode: BreakoutPanelMode) => void;
    onAutoAssign?: () => void;
    onAssign?: (userId: string, roomId: string | null) => void;
    onOpenRooms?: (roomIds?: string[]) => void;
    onCloseRooms?: (roomIds?: string[]) => void;
    onSetTimer?: (durationMs: number | null) => void;
    onBroadcast?: (message: string) => void;
    /**
     * Where organizers write announcements (2.466.0). `chat` (default): the
     * meeting chat, through `useMeetingChat`'s "To: All rooms"; the pane only
     * points there. `pane`: the old announcement box in this pane, kept for
     * hosts without a meeting chat. Before 2.466.0 the box always showed when
     * `onBroadcast` was set.
     */
    announceIn?: 'chat' | 'pane';
    onEnd?: () => void;
    /**
     * Discard the drafted rooms so they can be created again (2.458.1). Shown
     * only while rooms are closed; open rooms must be ended first.
     */
    onDeleteRooms?: () => void;
    /**
     * Rename a room (2.459.0). Organizers then click a room's name to edit it
     * in place, in any phase; Enter or blur commits, Escape cancels.
     */
    onRenameRoom?: (roomId: string, name: string) => void;
    /** Add one room (2.459.0), in draft or while rooms are open. It starts closed. */
    onAddRoom?: () => void;
    /** The server's room cap; Add room is disabled at it. Default 50. */
    maxRooms?: number;
    /**
     * Fold the list into one "N rooms closed" line while every room is closed
     * (2.480.0). Default true. Participants start folded; organizers start
     * with the list (closed rooms may be a draft they are planning) and it folds
     * when the rooms are ended while the pane is up (open → draft). Show rooms /
     * Hide rooms toggles it; `false` always lists the rooms.
     */
    collapseClosedRooms?: boolean;
    /** The header ✕. Omitted: no close button. */
    onClose?: () => void;
    title?: string;
    /** Rendered under the header — an error notice, say. */
    notice?: ReactNode;
    /** Minute choices for the timer. Default 5, 10, 15, 30, 60. */
    timerMinutes?: number[];
    className?: string;
    'data-testid'?: string;
}

export declare interface BreakoutRoomView {
    id: string;
    name: string;
    state: 'open' | 'closed';
    members: BreakoutPerson[];
}

/** Card width with the dock closed. */
export declare const CALL_CARD_WIDTH = "w-[380px]";

/**
 * dataTransfer key the widget stamps on a dock drag.
 *
 * A custom type rather than `text/plain` on purpose, in both directions: an
 * ordinary text drop target (a comment box, a rich-text editor) must not
 * mistake a dragged call for pasted text, and a dock slot must be able to
 * accept-or-reject during `dragover` — where the only thing a browser
 * exposes is `dataTransfer.types`, never the payload itself.
 */
export declare const CALL_DOCK_DRAG_TYPE = "application/x-call-dock";

/** The single height both columns take when the dock is open. */
export declare const CALL_DOCK_ROW_HEIGHT = "h-[480px]";

/** Video-column width with the dock open — it GROWS, it is not pinned. */
export declare const CALL_STAGE_DOCKED_WIDTH = "w-[480px]";

/** The Captions tab body: the live-captions switch and the language. */
export declare function CallCaptionsSettings({ enabled, onEnabledChange, language, onLanguageChange, languages, className, }: CallCaptionsSettingsProps): JSX.Element;

export declare interface CallCaptionsSettingsProps {
    enabled: boolean;
    onEnabledChange: (on: boolean) => void;
    language: string;
    onLanguageChange?: (language: string) => void;
    /** Default: English only. */
    languages?: {
        value: string;
        label: string;
    }[];
    className?: string;
}

export declare function CallControls({ mode, density, isMuted, isCameraOn, isScreenSharing, onToggleMute, onToggleCamera, onToggleScreenShare, onUpgradeToVideo, onEndCall, audioDisabled, audioDisabledReason, videoDisabled, videoDisabledReason, screenShareDisabled, screenShareDisabledReason, onAddParticipant, availableParticipants, currentParticipantIds, onOpenAddParticipant, extras, className, }: CallControlsProps): JSX.Element;

/**
 * How much of the control set the surface has room for.
 *
 *   'full'     every wired control sits in the row (default — unchanged).
 *   'compact'  only the controls needed to STAY in the call stay in the
 *              row (mute, camera, end) plus the caller's `extras`; the
 *              rest move into the "More" menu.
 *
 * A 320px widget docked beside a document was rendering the same nine-icon
 * row as a fullscreen stage, which is what made it read as "duplicated and
 * way off". Compact thins the row without REMOVING anything: a control the
 * caller wired but the user cannot reach is a regression, not a
 * simplification, so everything demoted is still one click away.
 */
export declare type CallControlsDensity = 'full' | 'compact';

export declare type CallControlsMode = 'audio' | 'video';

export declare interface CallControlsProps {
    mode: CallControlsMode;
    /** Row density. Defaults to 'full' — see {@link CallControlsDensity}. */
    density?: CallControlsDensity;
    isMuted?: boolean;
    isCameraOn?: boolean;
    isScreenSharing?: boolean;
    onToggleMute?: () => void;
    onToggleCamera?: () => void;
    onToggleScreenShare?: () => void;
    onUpgradeToVideo?: () => void;
    onEndCall?: () => void;
    /** Disables the mute toggle. Same names as MediaControlsBar. */
    audioDisabled?: boolean;
    /**
     * Why the mute toggle is off-limits ("The host made you view-only").
     * Disables it on its own and is its tooltip and accessible description;
     * the button stays focusable (`aria-disabled`) so the reason is reachable.
     */
    audioDisabledReason?: string;
    /** Disables the camera toggle and, in an audio call, "Switch to video". */
    videoDisabled?: boolean;
    /** Same as `audioDisabledReason`, for the camera toggle and "Switch to video". */
    videoDisabledReason?: string;
    /** Disables the screen-share toggle. */
    screenShareDisabled?: boolean;
    /** Same as `audioDisabledReason`, for the screen-share toggle. */
    screenShareDisabledReason?: string;
    /** When provided, shows the "add participant" button + picker popover. */
    onAddParticipant?: (participantId: string) => void;
    /**
     * People who can still be added. Participants already in the call
     * should be filtered out by the caller — or pass `currentParticipantIds`
     * and let CallControls dedupe.
     */
    availableParticipants?: CallStripParticipant[];
    /** Optional explicit set of ids already in the call to dedupe against. */
    currentParticipantIds?: ReadonlyArray<string>;
    /** Consumer-owned "add people" flow. When set, the add-participant
     *  button calls this instead of toggling the built-in inline picker —
     *  for hosts that already have their own invite surface (a modal over
     *  the presence roster, say) and just want the button in the row,
     *  looking like every other control. */
    onOpenAddParticipant?: () => void;
    /** Slot rendered IN the control row, between add-participant and the
     *  End button — camera effects, captions, raise-hand. Same contract
     *  as MediaControlsBar's `extras`: extra controls belong in the row,
     *  not floating in their own strip above it. */
    extras?: ReactNode;
    className?: string;
}

export declare function CallDock({ title, participantCount, elapsedMs, phase, callingTo, documents, participants, localParticipantId, activeSpeakerId, followingUserId, mic, camera, screenShare, onOpenPeople, onOpenDocuments, peopleOpen, documentsOpen, onOpenSettings, extras, onPopOut, onLeave, canEndForEveryone, onEndForEveryone, onTileClick, onTitleClick, onDocumentClick, endedSummary, error, onDismiss, compact, tileSize, layout, metaAside, fit, shownIds, className, 'data-testid': testId, }: CallDockProps): JSX.Element;

/** JSON written under {@link CALL_DOCK_DRAG_TYPE}. */
export declare interface CallDockDragPayload {
    /** The call being moved, when the host stamped `data-call-id` via `dataAttrs`. */
    callId?: string;
    /** Slot the widget is leaving, or null when it was floating free. */
    fromDockId: string | null;
}

/** How `CallDock layout="grid"` sizes its tiles: by width (fluid columns), to fit the block's width and height, or a few of them one under the other on nothing (`column`). */
export declare type CallDockFit = 'width' | 'contain' | 'column';

export declare interface CallDockParticipant extends HangoutLayoutParticipant {
    userId: string;
    cameraOn: boolean;
    audioOn: boolean;
    screenSharing: boolean;
    presenting: boolean;
    /**
     * `ringing` (2.436.0): an invitee whose phone is still ringing — drawn as a
     * placeholder tile (their avatar, "Ringing…", no mic state) until they
     * answer. A ringing participant never counts toward `participantCount`.
     */
    connection: 'connected' | 'reconnecting' | 'ringing';
    /**
     * An audio sink independent of the camera (an `<audio autoPlay>` on the
     * person's stream). Optional: with camera off the dock keeps `videoElement`
     * mounted but invisible anyway, so the audio that rides that stream plays.
     */
    audioElement?: ReactNode;
}

/**
 * `calling` is the caller's side of a ring before anyone answers: the call
 * exists but nobody else is in it, so the meta names who is being called
 * instead of "1 person · 00:33".
 */
export declare type CallDockPhase = 'calling' | 'connecting' | 'active' | 'reconnecting' | 'ended' | 'error';

export declare interface CallDockProps {
    title: string;
    participantCount: number;
    /** Elapsed call time; null before the call has a start time. */
    elapsedMs: number | null;
    phase: CallDockPhase;
    /** `phase: 'calling'`: who is being rung — the meta reads "Calling <name>…" (else "Calling…"). */
    callingTo?: string;
    /** The review documents; omit (or pass []) with no `onOpenDocuments` for a call without documents. */
    documents?: {
        id: string;
        title: string;
        presenting?: boolean;
    }[];
    /** Everyone in the call, the viewer included (matched by `localParticipantId`). */
    participants: CallDockParticipant[];
    localParticipantId: string;
    activeSpeakerId?: string | null;
    /** The person being followed — their tile gets the accent ring. */
    followingUserId?: string | null;
    mic: Omit<DeviceToggleSelectProps, 'kind'>;
    camera: Omit<DeviceToggleSelectProps, 'kind'>;
    screenShare: {
        on: boolean;
        disabledReason?: string;
        onToggle: () => void;
    };
    onOpenPeople: () => void;
    /** Omitted → no Documents button (a conversation call). */
    onOpenDocuments?: () => void;
    peopleOpen?: boolean;
    documentsOpen?: boolean;
    onOpenSettings: () => void;
    /** Host controls rendered in the controls row, before the settings gear. */
    extras?: ReactNode;
    onPopOut: () => void;
    onLeave: () => void;
    /** The host with others present: Leave asks "Leave the call? Others stay on." with End for everyone. */
    canEndForEveryone?: boolean;
    onEndForEveryone?: () => void;
    onTileClick?: (userId: string) => void;
    onTitleClick?: () => void;
    onDocumentClick?: (id: string) => void;
    /** Ended: the line after "Call ended · 12:04 · ". */
    endedSummary?: ReactNode;
    /**
     * The error banner. `title` replaces the default "Lost the call — <message>"
     * (a join that never connected reads "Couldn't join the call — …"), and
     * `retryLabel` replaces "Rejoin" ("Try again" for that same case).
     */
    error?: {
        message: string;
        onRetry: () => void;
        title?: string;
        retryLabel?: string;
    };
    onDismiss?: () => void;
    /** 132 × 74 tiles (a 1280 × 720 window) instead of 176 × 88 (the mockup's 166 × 84 at its 1.054 scale). */
    compact?: boolean;
    /**
     * Shelf tile size (2.432.0): `sm` 132 × 74 (what `compact` picks), `md`
     * 176 × 88 (the default), `lg` 240 × 135 — the tiles above a full-width
     * conversation composer. Wins over `compact` when both are given.
     */
    tileSize?: CallDockTileSize;
    /**
     * `shelf` (default): the header row (title, meta, device controls, Leave)
     * over a row of fixed-size tiles. `grid` (2.423.0): the call's media
     * panel — ONLY the tile stage, as a reflowing grid of fluid 16:9 tiles
     * (`CallTileRow variant="grid"`, the viewer first as "You"). No header,
     * meta or controls render: the host's bar (e.g. `HuddleBar`) owns mic,
     * camera and Leave. Connecting draws the tiles, the viewer first as "You",
     * once the viewer's own participant is in `participants` (one fluid
     * skeleton before that); reconnecting keeps its badge; the ended and error
     * phases render as they do for `shelf`. `fit="contain"` fits the tiles to
     * the block's width and height instead of its width alone.
     * `stack` (2.432.0): the narrow form of `shelf` — the header (title, meta,
     * mic ▾, camera ▾, a "⋯" menu holding Share, People, Documents, settings
     * and pop-out, then Leave) over the reflowing tile grid, at most two tiles
     * to a row. For a conversation composer in a side pane.
     */
    /**
     * `compact`: the call block — a gallery of every person's tile side by
     * side (one fixed size, the viewer first as "You", the speaking ring on
     * whoever speaks; it wraps to a second line rather than hide anyone, and
     * only a seventh person turns the sixth tile's corner into `+N`), with the
     * title, meta line and controls beside it, or under it when the block is
     * narrow (2.529.0; before, one tile with a `+N` badge for everyone else).
     */
    layout?: 'shelf' | 'grid' | 'stack' | 'stage' | 'compact';
    /**
     * Drawn inline at the end of the meta line ("3 people · 00:53 ●"), e.g.
     * `<RecordingConsentNotice placement="indicator">` (2.529.0). Not drawn by
     * `layout="grid"`, which has no meta line.
     */
    metaAside?: ReactNode;
    /**
     * `layout="grid"` only: how the tiles take the block's room. `width`
     * (default): fluid 16:9 tiles as wide as their columns, the markup of
     * every earlier release. `contain`: the tiles fit the block's measured
     * width AND height — the column count that gives the largest 16:9 tile
     * with every tile visible and nothing scrolling (`gridFit`), the grid
     * centred in what is left (`data-fit="contain"`). `column` (since 2.576.0):
     * the tiles of `shownIds` one under the other at the block's width, on no
     * surface, for a group that floats over a page (`FloatingPanel bare`), and a
     * `+N` for the rest: `data-fit="column"`. A `contain` dock grows to
     * fill a flex column (`min-h-0 flex-1`), so give the host a height
     * (`<CallBlock placement="pane" fit="contain" className="h-full min-h-0">`).
     * It re-fits on resize and when someone joins or leaves without remounting
     * a tile; before the first measurement it draws the `width` layout.
     */
    fit?: CallDockFit;
    /** `fit="column"` only: the user ids shown, by place (`seatCall`). Default: the first four who are not the viewer. */
    shownIds?: readonly string[];
    className?: string;
    'data-testid'?: string;
}

/** A place in the page that can hold the call. */
export declare interface CallDockTarget {
    id: string;
    label: string;
}

export declare type CallDockTileSize = 'sm' | 'md' | 'lg';

export declare interface CallFace {
    id: string;
    name: string;
    /** A muted video element of the person's camera; absent while the camera is off. */
    video?: ReactNode;
    /** The picture without a camera. Absent: the initials. */
    pictureUrl?: string;
    speaking?: boolean;
    /** What they are here: in the tooltip, and beside the name while they arrive. Since 2.576.0. */
    role?: string;
    /**
     * They are played, and come and go: a small mark on the picture, "Simulated" in the name, and for a few seconds after one of them comes
     * in their name and role under the picture. Since 2.576.0.
     */
    simulated?: boolean;
    /** A blue ring and what it means ("Talking to Milo"), over the speaking ring. */
    highlight?: {
        label: string;
    };
}

export declare function CallFaces({ people, rest, size, onOpen, openLabel, arrivals, className, 'data-testid': testId, }: CallFacesProps): JSX.Element | null;

export declare interface CallFacesProps {
    /** The people shown, by place. */
    people: readonly CallFace[];
    /** The names of the others in the call: a `+N` after them. */
    rest?: readonly string[];
    /** A picture's diameter in px. Default 28. */
    size?: number;
    /** Brings the call's tiles; the group is one button then. */
    onOpen?: () => void;
    /** The button's name and tooltip. Default "Show the call". */
    openLabel?: string;
    /** False while something else says who has just come in (their first words, in a bubble under the same face). Default true. Since 2.576.0. */
    arrivals?: boolean;
    className?: string;
    'data-testid'?: string;
}

export declare function CallingStatusPill({ show, label }: CallingStatusPillProps): JSX.Element | null;

export declare interface CallingStatusPillProps {
    /** Show/hide gate — the parent decides ringing semantics. */
    show: boolean;
    /** Label for the callee(s). E.g. "Alice", "Alice & Bob", "3 people". */
    label: string;
}

export declare function CallInterruptedNotice({ show, title, description, actions, className, 'data-testid': testId, }: CallInterruptedNoticeProps): JSX.Element | null;

export declare interface CallInterruptedNoticeProps {
    show: boolean;
    /** Names the moment in two or three words, e.g. "Call disconnected". */
    title: ReactNode;
    /** One line: what happened, and what the actions below will do about it. */
    description: ReactNode;
    /** The buttons. Rendered in a centred row under the description. */
    actions?: ReactNode;
    className?: string;
    'data-testid'?: string;
}

export declare type CallMode = 'audio' | 'video';

export declare function CallNoticePill({ show, tone, message, actions, maxLines, className, 'data-testid': testId }: CallNoticePillProps): JSX.Element | null;

export declare interface CallNoticePillProps {
    show: boolean;
    tone?: 'warning' | 'error' | 'info';
    /** The one sentence. */
    message: ReactNode;
    /** Small buttons, rendered inline after the message. */
    actions?: ReactNode;
    /**
     * Lines the message may wrap to before it is cut with an ellipsis (and its
     * full text moves to a tooltip). Default 2. `1` is the single truncating
     * line the pill drew before.
     */
    maxLines?: 1 | 2 | 3;
    className?: string;
    'data-testid'?: string;
}

/** Sets the word for the call for every call component inside it (`HuddleBar`, `AudioVideoSettingsForm`'s pre-join form, `PreJoinDeviceSetup`). */
export declare function CallNounProvider({ noun, children }: CallNounProviderProps): JSX.Element;

export declare interface CallNounProviderProps {
    /** Lower case ("call", "interview"); components capitalise it where it starts a phrase. */
    noun: string;
    children: ReactNode;
}

export declare function CallParticipantStrip({ participants, localFallback, maxVisible, avatarSize, testId, className, style, }: CallParticipantStripProps): JSX.Element;

export declare interface CallParticipantStripProps {
    /** Participants in the call. */
    participants: CallStripParticipant[];
    /**
     * Optional fallback shown when `participants` is empty (e.g. the local
     * user before any remote joins). Rendered as a single Avatar tile.
     */
    localFallback?: CallStripParticipant;
    /** Max avatars to render inline before collapsing into a `+N` indicator. */
    maxVisible?: number;
    /** Avatar diameter in px. Defaults to 36. */
    avatarSize?: number;
    /** Stable data-testid (e2e hook). Defaults to `call-participant-strip`. */
    testId?: string;
    className?: string;
    style?: CSSProperties;
}

export declare function CallPeopleList({ people, count, followingUserId, canModerate, onInvite, onFollow, onMuteForMe, onMute, onRemove, onMakeHost, onRingAgain, onOpenSelfSettings, onLeave, hideHeading, rowMenu, className, 'data-testid': testId, }: CallPeopleListProps): JSX.Element;

export declare interface CallPeopleListProps {
    people: CallPerson[];
    /** The number in the heading badge (people in the call). */
    count: number;
    followingUserId?: string | null;
    /** Host controls: Mute, Remove from call, Make host. */
    canModerate: boolean;
    onInvite: () => void;
    onFollow: (userId: string | null) => void;
    onMuteForMe: (userId: string) => void;
    onMute?: (userId: string) => void;
    onRemove?: (userId: string) => void;
    onMakeHost?: (userId: string) => void;
    onRingAgain?: (userId: string) => void;
    /** Your own row's ⋯ menu (2.391.1, mockup 06): "Call settings". */
    onOpenSelfSettings?: () => void;
    /** Your own row's ⋯ menu: "Leave call". */
    onLeave?: () => void;
    /** Hide the "People N · Invite…" heading (a host that draws its own). */
    hideHeading?: boolean;
    /**
     * More entries for a row's ⋯ menu, as sections drawn after the built-in
     * items ("Make view-only", "Allow publishing"). Return `null` or an empty
     * array for a row with nothing to add. Same contract as RosterPanel's and
     * TreeView's `rowMenu`. A row whose built-in menu is empty gets the ⋯
     * button when this returns items.
     */
    rowMenu?: (person: CallPerson) => DropdownMenuSection[] | null | undefined;
    className?: string;
    'data-testid'?: string;
}

export declare interface CallPerson {
    userId: string;
    name: string;
    avatarUrl?: string;
    color?: string;
    isLocal: boolean;
    isHost: boolean;
    presence?: 'online' | 'away' | 'offline';
    state: 'in-call' | 'ringing' | 'notified' | 'missed' | 'declined' | 'left' | 'reconnecting';
    audioOn: boolean;
    cameraOn: boolean;
    screenSharing: boolean;
    presenting: boolean;
    /**
     * Less than full access: `view-only` (the host stopped this person
     * publishing). While in the call it is the row's sub-status, "View only",
     * ahead of presenting / sharing / camera off. Absent: may publish.
     */
    access?: ParticipantAccess;
}

export declare interface CallPersonStatus {
    label: string;
    tone: 'accent' | 'muted' | 'warning';
    kind: 'view-only' | 'presenting' | 'sharing' | 'camera-off' | 'reconnecting' | 'ringing' | 'notified' | 'missed' | 'declined' | 'left' | 'host' | 'none';
}

/** The one sub-status a row shows. Exported for hosts and tests. */
export declare function callPersonStatus(p: CallPerson): CallPersonStatus;

export declare function CallSettingsDialog({ open, onClose, previewStream, initialTab, devicesContent, effectsContent, peopleContent, chatContent, showPreview, title, className, }: CallSettingsDialogProps): JSX.Element;

export declare interface CallSettingsDialogProps {
    open: boolean;
    /** Backdrop click, Escape and the ✕ button all fire this. */
    onClose: () => void;
    /** Live self-preview stream — rendered muted, mirrored, autoplaying.
     *  Pass null for the "Camera off" empty state. */
    previewStream: MediaStream | null;
    /** Tab shown each time the dialog opens. Ignored (falls back to the
     *  first available tab) when that tab's slot is missing. */
    initialTab?: CallSettingsTab;
    /** "Devices" tab body — e.g. a <DeviceSettingsPanel/> wired to the
     *  consumer's device preferences. Omit to hide the tab. */
    devicesContent?: ReactNode;
    /** "Effects" tab body — e.g. a <MediaEffectsTray/> wired to the
     *  consumer's effects engine. Omit to hide the tab. */
    effectsContent?: ReactNode;
    /** "People" tab body — e.g. an <InviteCandidateList/> wired to the
     *  consumer's roster + invite call. Omit to hide the tab. */
    peopleContent?: ReactNode;
    /** "Chat" tab body — e.g. a chat panel wired to the call's channel.
     *  Omit to hide the tab. */
    chatContent?: ReactNode;
    /**
     * Show the small live self-preview on the left. Default true.
     *
     * Pass false when the tab body brings its own (larger) preview — which
     * is exactly what <MediaEffectsPreviewPanel> does. Two self-views side
     * by side, one live and one draft, is the confusing arrangement the
     * preview-before-publish work exists to remove.
     */
    showPreview?: boolean;
    /** Dialog heading. Defaults to "Call settings". */
    title?: string;
    className?: string;
}

export declare function CallSettingsDrawer({ open, onClose, initialTab, tab: tabProp, onTabChange, docked, audioVideo, effects, captions, effectsFooter, width, className, 'data-testid': testId, }: CallSettingsDrawerProps): JSX.Element;

export declare interface CallSettingsDrawerProps {
    open: boolean;
    onClose: () => void;
    /** The tab shown when the drawer opens. Default `audio-video`. */
    initialTab?: CallSettingsDrawerTab;
    /** Controlled tab (optional). */
    tab?: CallSettingsDrawerTab;
    onTabChange?: (tab: CallSettingsDrawerTab) => void;
    /** Docked in the page column (default) or floating over it (the incoming-call gear). */
    docked?: boolean;
    audioVideo: ReactNode;
    effects: ReactNode;
    captions: ReactNode;
    /** The Effects tab's footer. Without it the Effects tab shows the Done footer. */
    effectsFooter?: CallSettingsEffectsFooter;
    /** Floating width in px. Docked, the drawer fills its column. */
    width?: number;
    className?: string;
    'data-testid'?: string;
}

export declare type CallSettingsDrawerTab = 'audio-video' | 'effects' | 'captions';

export declare interface CallSettingsEffectsFooter {
    /** Settings the open preview changes. 0 disables Apply. */
    changeCount: number;
    onCancel: () => void;
    onApply: () => void;
    applying?: boolean;
}

export declare type CallSettingsTab = 'devices' | 'effects' | 'people' | 'chat';

export declare function CallSidePanel({ tabs, activeTab, onTabChange, mode, open, onClose, title, children, widthClassName, className, 'data-testid': testId, }: CallSidePanelProps): JSX.Element | null;

export declare function callSidePanelBodyTestId(tab: CallSidePanelTab): string;

/** How the dock rendered itself for the host widget's display mode. */
export declare type CallSidePanelPlacement = 'docked' | 'overlay';

/**
 * Which placement the dock takes for a given widget display mode.
 *
 * 'mini' is the only mode that cannot afford a column: at 320px a docked
 * panel would leave the video ~0px wide, so the dock covers the stage
 * instead (Meet/Teams narrow-window behaviour).
 */
export declare function callSidePanelPlacement(mode: CallWidgetMode): CallSidePanelPlacement;

export declare interface CallSidePanelProps {
    /** Destinations available in the dock. Supplying this switches the
     *  component to the tabbed API; `open`/`title`/`children` are ignored. */
    tabs?: CallSidePanelTab[];
    /** The single open destination, or null when the dock is closed. */
    activeTab?: string | null;
    /** Fires with the next id, or null when the dock should close. */
    onTabChange?: (id: string | null) => void;
    /** Host widget's display mode — decides docked vs overlay placement.
     *  Defaults to 'window' (docked). */
    mode?: CallWidgetMode;
    /** @deprecated Use `tabs` + `activeTab`. Kept working as a one-tab dock. */
    open?: boolean;
    /** The header ✕ fires this. The consumer owns the open/closed state.
     *  In the tabbed API this fires alongside `onTabChange(null)`. */
    onClose?: () => void;
    /** @deprecated Use `tabs`. Header text, e.g. "Chat". */
    title?: string;
    /** @deprecated Use `tabs`. Panel body. */
    children?: ReactNode;
    /** Width utility for the docked column. Defaults to `w-80`. Ignored in
     *  'overlay' placement, which is always full-bleed. */
    widthClassName?: string;
    className?: string;
    'data-testid'?: string;
}

export declare interface CallSidePanelTab {
    /** Stable id. 'chat' | 'people' | 'captions' get canonical testids and
     *  default icons; any other id works and falls back to derived ones. */
    id: string;
    /** Header text and toggle-button accessible name, e.g. "Chat". */
    label: string;
    /** Panel body — rendered inside a `min-h-0 flex-1 overflow-y-auto` slot. */
    content: ReactNode;
    /** Toggle-button glyph. Defaults by id for the three well-known tabs. */
    icon?: ReactNode;
    /** Unread/attention count rendered as a badge on the toggle button. */
    badgeCount?: number;
    /** Disable just this destination (e.g. captions still warming up). */
    disabled?: boolean;
    /** Override the derived toggle-button testid. */
    toggleTestId?: string;
    /** Override the derived tab-body testid. */
    panelTestId?: string;
}

/**
 * Icon toggles for the dock's destinations. Rendered automatically by
 * <CallWidget> and <ExpandableCallWidget> into their control rows when
 * `sidePanelTabs` is supplied — a consumer never positions these by hand.
 * Exported for hosts that build their own control bar.
 */
export declare function CallSidePanelToggles({ tabs, activeTab, onTabChange, disabled, tone, className, 'data-testid': testId, }: CallSidePanelTogglesProps): JSX.Element | null;

export declare interface CallSidePanelTogglesProps {
    tabs: CallSidePanelTab[];
    /** Currently open destination, or null/undefined when the dock is closed. */
    activeTab?: string | null;
    /** Fires with the next destination id, or null when the active button
     *  is clicked again (click-to-close, like Meet's chat button). */
    onTabChange?: (id: string | null) => void;
    disabled?: boolean;
    /**
     * `chrome` (default): round translucent-white buttons for the dark call
     * chrome (CallWidget, MediaControlsBar). `surface`: outline buttons that
     * follow the page theme, sized to `CallDock`'s 32px header row — for the
     * in-call shelf, whose header is not call chrome.
     */
    tone?: 'chrome' | 'surface';
    className?: string;
    'data-testid'?: string;
}

export declare function callSidePanelToggleTestId(tab: CallSidePanelTab): string;

/**
 * Slack-Huddles-style "someone started a hangout" banner. Lightweight,
 * inline (not modal), low-friction: click "Join" to enter the call,
 * click dismiss to ignore. No system-level ringing.
 *
 * Pure presentational — the consumer mounts it (typically near the top of
 * the app shell or inside a notifications stack) and wires `onJoin` /
 * `onDismiss` to actual behavior (joining the lobby, declining the invite).
 *
 * Auto-dismisses after `autoExpireSec` seconds (default 30) to avoid
 * stale-banner spam if the call is over by the time the recipient looks.
 */
export declare function CallStartedBanner({ callerName, callerAvatarUrl, context, mode, media, onJoin, onDismiss, autoExpireSec, className, style, }: CallStartedBannerProps): JSX.Element | null;

/** What the caller asked for. Not the same axis as `mode` (who is being
 *  addressed) — this is what answering will actually turn on. */
export declare type CallStartedBannerMedia = 'audio' | 'video';

export declare type CallStartedBannerMode = 'started' | 'calling';

export declare interface CallStartedBannerProps {
    /** Display name of the user who started / is making the call. */
    callerName: string;
    /** Optional avatar URL — falls back to an initial-circle. */
    callerAvatarUrl?: string;
    /** Optional channel / room context shown under the caller name
     * (e.g. "in #general", "in this document"). */
    context?: string;
    /**
     * Copy framing:
     *   - 'started' (default) — "Name started a call". Use for broadcast /
     *     ambient hangouts where multiple people might be invited.
     *   - 'calling'           — "Name is calling you". Use for direct 1:1
     *     calls where the recipient is specifically targeted.
     */
    mode?: CallStartedBannerMode;
    /**
     * What the caller invited you to. Renders as "Audio call" / "Video call"
     * on the banner's second line, so answering is an informed choice rather
     * than a surprise: a person who accepts an audio call should not find
     * their camera live. Omit when the invite carries no media intent — the
     * banner then says nothing about it rather than guessing.
     */
    media?: CallStartedBannerMedia;
    /** Click handler for the "Join" action. */
    onJoin?: () => void;
    /** Click handler for the dismiss / decline action. Banner self-hides
     * via the autoExpireSec timeout if not provided. */
    onDismiss?: () => void;
    /** Auto-expire after this many seconds. Set to 0 to disable. Default 30. */
    autoExpireSec?: number;
    /** Escape hatches. */
    className?: string;
    style?: CSSProperties;
}

export declare function CallStatsOverlay({ stats, position, testId, className, style, }: CallStatsOverlayProps): JSX.Element | null;

export declare type CallStatsOverlayPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export declare interface CallStatsOverlayProps {
    /** When undefined or empty (no fields set), the overlay renders nothing. */
    stats?: CallStatsOverlayStats;
    /** Corner to dock the overlay against its positioned parent. */
    position?: CallStatsOverlayPosition;
    /** Stable data-testid (e2e hook). Defaults to `call-stats-overlay`. */
    testId?: string;
    /**
     * Extra positioning / sizing classes. Prefer this over `style` — it is
     * composed after the `position` classes through `cn()`, so a caller class
     * wins (e.g. `top-8` overriding `top-2`), and inline styles are banned in
     * demos and stories.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
}

export declare interface CallStatsOverlayStats {
    networkQuality?: NetworkQuality;
    bitrateKbps?: number;
    latencyMs?: number;
    packetLossPct?: number;
}

export declare interface CallStripParticipant {
    id: string;
    displayName: string;
    avatarUrl?: string;
    isMuted?: boolean;
    isSpeaking?: boolean;
    /** Less than full access: `view-only` puts an eye on the avatar, named "View only". */
    access?: ParticipantAccess;
}

/** A row participant. The extra flags are read by the `dock` and `grid` variants only. */
export declare interface CallTileParticipant extends HangoutLayoutParticipant {
    /** Draws the screen-share glyph on the tile (the shared stream is the host's `videoElement`). */
    screenSharing?: boolean;
    /** Veils the tile (last frame kept) while this person's connection recovers. */
    reconnecting?: boolean;
    /**
     * Camera off, but keep `videoElement` MOUNTED (invisible) and draw the
     * initials. A remote person's audio rides the same MediaStream as their
     * video, so unmounting the element on camera-off silences them. `dock`/`grid` only.
     */
    cameraOff?: boolean;
    /** An audio sink (e.g. `<audio autoPlay>`), always mounted and never shown. `dock`/`grid` only. */
    audioElement?: ReactNode;
    /**
     * Invited and still ringing (2.436.0): a placeholder tile — the person's
     * avatar, dimmed, with "Ringing…" in place of the mic state — until they
     * answer. `dock`/`grid` only.
     */
    ringing?: boolean;
    /**
     * The tile's React identity when `id` is not unique: one person seated twice
     * (two devices) shares an `id` (their user id) but has two media seats. Set
     * it to the seat's participant / media id. Defaults to `id`. `CallDock`
     * fills it from its participant's own `id`.
     */
    tileKey?: string;
}

export declare function CallTileRow({ participants, localParticipant, activeSpeakerId, tileWidth, controls, title, onParticipantClick, variant, highlightedId, overflow, maxVisible, tileHeight, tileTestIdPrefix, maxColumns, fitBox, wrap, shownIds, className, style, 'data-testid': testId, }: CallTileRowProps): JSX.Element;

export declare interface CallTileRowProps {
    participants: CallTileParticipant[];
    /** The viewer's own tile — drawn last, at the controls' side, where a mirror belongs.
     *  The `dock` variant draws it FIRST, as "You", the way a call dock reads left to right. */
    localParticipant?: CallTileParticipant | null;
    activeSpeakerId?: string | null;
    /** Width of one tile; tiles keep 16:9. Default 144. */
    tileWidth?: number;
    /** The call's controls (mute, camera, leave, pop-out…), rendered at the row's end. */
    controls?: ReactNode;
    /** A short label at the row's start — the room, or who is on the call. */
    title?: ReactNode;
    onParticipantClick?: (id: string) => void;
    /**
     * The person being FOLLOWED: a 2px accent ring, distinct from the green
     * speaking ring (both can show at once — the accent wins the ring, the
     * speaking state keeps its corner dot).
     */
    highlightedId?: string | null;
    /**
     * What happens when there are more people than `maxVisible`:
     * `collapse` (default) ends the row with a `+N` tile; `scroll` keeps every
     * tile and lets the row scroll sideways.
     */
    overflow?: 'scroll' | 'collapse';
    /** Tiles before the `+N` tile under `overflow="collapse"`. Default 6. */
    maxVisible?: number;
    /** Tile height for the `dock` variant (tiles are `tileWidth` × `tileHeight`). Default 84. */
    tileHeight?: number;
    /** Prefix of each tile's test id in the `dock` variant (`<prefix>-<id>`). Default `call-tile`. */
    tileTestIdPrefix?: string;
    /**
     * `floating` (default): the tiles stand on their own over the page —
     * rounded, shadowed, no bar behind them — with the controls centred
     * beneath. A row of people over a diagram should look like people over a
     * diagram, not like a panel someone laid along the bottom edge. `bar`
     * keeps them in one dark strip with the controls at the end, for a dock
     * that is itself a panel.
     *
     * `gallery`: bounded 16:9 participant tiles (maximum 26rem), reflowing with
     * available width. A lone participant stays the same comfortable size.
     *
     * `grid` (2.423.0): the call's media panel — the same dock tiles (camera-off
     * initials with the media kept playing, audio sink, name, mic state,
     * speaking/followed ring, reconnecting veil), fluid 16:9 tiles in a grid
     * that reflows with the head count (`gridCols`: 1 → 1 column, 2–4 → 2,
     * 5–9 → 3, 10+ → 4). The viewer's tile is first, inline, as "You" — never
     * a PiP — and nobody is collapsed into `+N`. `tileWidth`, `tileHeight`,
     * `overflow` and `maxVisible` are ignored.
     *
     * `column` (since 2.576.0): a few tiles one under the other on nothing, to
     * stand over a page (`CallDock fit="column"`): the people of `shownIds` in
     * that order, then a `+N` for the rest. Everybody's media stays mounted and
     * plays, and no tile is moved in the page when the order changes.
     */
    variant?: 'floating' | 'bar' | 'dock' | 'grid' | 'gallery' | 'column';
    /** `column` only: who is shown, by place (`seatCall`). Absent: everybody but the viewer. */
    shownIds?: readonly string[];
    /** `grid` only (2.432.0): never more columns than this — a narrow pane keeps two tiles to a row. */
    maxColumns?: number;
    /**
     * `grid` only: the box the grid must fit, in px (its measured content
     * width and height). Given, the grid picks the column count that makes the
     * largest 16:9 tile with every tile inside the box (`gridFit`), sizes its
     * columns to that tile and centres itself in the box (`data-fit="contain"`);
     * `maxColumns` is then ignored. Absent or zero: the fluid columns above.
     */
    fitBox?: {
        width: number;
        height: number;
    } | null;
    /**
     * `dock` only (2.529.0): a gallery that WRAPS. Every tile is the same
     * `tileWidth` × `tileHeight`, side by side, onto a second line when the
     * row is narrow — nobody is clipped off its edge. Past `maxVisible`
     * people (under `overflow="collapse"`) the last tile shown carries a `+N`
     * badge naming the rest, whose media keeps playing.
     */
    wrap?: boolean;
    className?: string;
    style?: CSSProperties;
    'data-testid'?: string;
}

export declare function CallWidget({ state, mode, participants, localParticipant, callerName, duration, isMuted, isCameraOn, isScreenSharing, onAnswer, onDecline, onEndCall, onToggleMute, onToggleCamera, onToggleScreenShare, onUpgradeToVideo, audioDisabled, audioDisabledReason, videoDisabled, videoDisabledReason, screenShareDisabled, screenShareDisabledReason, onAddParticipant, availableParticipants, controlsExtras, onOpenAddParticipant, onMinimize, onExpand, layoutComponent, callStats, displayMode, minimized: minimizedProp, sidePanelTabs, activeSidePanelTab, onSidePanelTabChange, sidePanelWidthClassName, dockTargets, activeDockId, onDockTo, onDragStateChange, position, contained, draggable, className, style, dataAttrs, }: CallWidgetProps): JSX.Element | null;

/** Canonical display mode for any call surface. */
export declare type CallWidgetMode = 'mini' | 'window' | 'fullscreen';

export declare interface CallWidgetParticipant extends CallStripParticipant {
    videoStream?: MediaStream | null;
}

export declare interface CallWidgetProps {
    state: CallWidgetState;
    mode: CallMode;
    participants: CallWidgetParticipant[];
    localParticipant?: CallWidgetParticipant;
    callerName?: string;
    duration?: number;
    isMuted?: boolean;
    isCameraOn?: boolean;
    isScreenSharing?: boolean;
    onAnswer?: () => void;
    onDecline?: () => void;
    onEndCall?: () => void;
    onToggleMute?: () => void;
    onToggleCamera?: () => void;
    onToggleScreenShare?: () => void;
    onUpgradeToVideo?: () => void;
    /**
     * Disables the microphone toggle (the control row's and the minimized
     * pill's). Same names as MediaControlsBar; see CallControls.
     */
    audioDisabled?: boolean;
    /**
     * Why the microphone is off-limits ("The host made you view-only").
     * Disables the toggle on its own and is its tooltip and accessible
     * description; the button stays focusable (`aria-disabled`).
     */
    audioDisabledReason?: string;
    /** Disables the camera toggle and, in an audio call, "Switch to video". */
    videoDisabled?: boolean;
    /** Same as `audioDisabledReason`, for the camera toggle and "Switch to video". */
    videoDisabledReason?: string;
    /** Disables the screen-share toggle. */
    screenShareDisabled?: boolean;
    /** Same as `audioDisabledReason`, for the screen-share toggle. */
    screenShareDisabledReason?: string;
    onAddParticipant?: (participantId: string) => void;
    /** Slot rendered IN the control row (between add-participant and End)
     *  — the collapsed-widget counterpart to MediaControlsBar's `extras`.
     *  Lets a consumer add one action (effects, captions, settings)
     *  without forking the chrome, so the docked and expanded widgets can
     *  offer the SAME affordance in the same place. */
    controlsExtras?: ReactNode;
    /** Consumer-owned "add people" flow — see CallControls. Renders the
     *  add-participant button inline with the other controls (which is
     *  where it belongs visually) while the consumer owns the picker. */
    onOpenAddParticipant?: () => void;
    /** List of people available to add to the call */
    availableParticipants?: CallWidgetParticipant[];
    onMinimize?: () => void;
    onExpand?: () => void;
    /**
     * Canonical display mode for the widget chrome.
     *
     *   'mini'        collapsed pill (what `minimized` used to mean)
     *   'window'      the normal 320px widget
     *   'fullscreen'  same chrome as 'window'; <CallWidget> has no
     *                 viewport-filling stage of its own, so this renders
     *                 the full chrome and stamps `data-call-widget-mode`
     *                 for a host that supplies the stage.
     *
     * NOTE the prop is `displayMode`, not `mode`: `mode` on this component
     * has always meant the CALL mode ('audio' | 'video'), an orthogonal
     * axis, and renaming it would be the breaking change this API exists
     * to avoid. <ExpandableCallWidget> — which has no such collision —
     * spells the same vocabulary `defaultMode`/`setMode`.
     *
     * Wins over `minimized` when both are supplied (dev-only warn).
     */
    displayMode?: CallWidgetMode;
    /**
     * @deprecated Use `displayMode`. Maps as
     * `minimized === true → 'mini'`, `minimized === false → 'window'`.
     * Still fully supported; `displayMode` takes precedence if both are set.
     */
    minimized?: boolean;
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
    /** When true, uses absolute positioning within a relative parent instead of fixed to viewport */
    contained?: boolean;
    draggable?: boolean;
    /**
     * Optional render slot that replaces the default video area (local fullscreen
     * + single remote PiP). When provided, the widget renders this node in the
     * video area while preserving its own header, controls, drag/minimize, and
     * call-state machine. Use for multi-person hangout layouts (pair with
     * `HangoutLayout` from the same module).
     *
     * Absent → the widget renders today's single-PiP layout (backwards compatible).
     */
    layoutComponent?: ReactNode;
    /**
     * Optional diagnostics stats. When provided (and at least one field is
     * set), CallWidget renders a `<CallStatsOverlay>` inside the video area.
     */
    callStats?: CallStatsOverlayStats;
    className?: string;
    style?: CSSProperties;
    /**
     * Destinations for the docked side panel (chat / people / captions).
     *
     * Supplying this gives the widget a side-panel REGION that is part of
     * the widget — not a detached floating window. The toggle buttons are
     * rendered automatically into the control row (ahead of
     * `controlsExtras`), and because the panel lives inside the widget's
     * own transformed root it travels with the widget when dragged.
     *
     * Per-mode behaviour:
     *   'window' / 'fullscreen'  the card WIDENS — the stage has no slack to
     *                            give up, so Meet's split becomes a grow
     *                            here: the stage column itself goes to
     *                            `CALL_STAGE_DOCKED_WIDTH` and the dock is
     *                            added beside it. Both columns take one
     *                            height (`CALL_DOCK_ROW_HEIGHT`), the stage
     *                            and the panel body absorbing the slack, so
     *                            the card has no dead bands in it.
     *   'mini'                   the collapsed pill has no video stage to
     *                            dock beside; the dock and its toggles are
     *                            not rendered. Expand to reach chat, which
     *                            is what Meet's PiP and Slack's huddle bar
     *                            both do.
     */
    sidePanelTabs?: CallSidePanelTab[];
    /** The single open destination, or null when the dock is closed. */
    activeSidePanelTab?: string | null;
    /** Fires with the next id, or null when the dock should close. */
    onSidePanelTabChange?: (id: string | null) => void;
    /** Width utility for the docked column. Defaults to `w-80`. */
    sidePanelWidthClassName?: string;
    /**
     * Places in the page the call can be moved INTO (see "Page docking"
     * above). Supplying a non-empty list turns on the dock affordances: a
     * drag grip in the header, and a "Move to…" menu beside the window
     * controls.
     *
     * Absent or empty → the widget is exactly the floating card it has
     * always been. Nothing about the free-drag changes.
     */
    dockTargets?: CallDockTarget[];
    /**
     * The slot currently holding the call, or null while it floats. When
     * set, the widget stops free-dragging: it is part of the page's layout
     * now, and an offset transform would shove it back out of the slot it
     * was just dropped into. Pop out to get the floating card back.
     */
    activeDockId?: string | null;
    /** Fires with the destination slot id, or null to pop back out. */
    onDockTo?: (id: string | null) => void;
    /**
     * Fires when a free-drag of the widget starts and ends. A page uses it to
     * show the places the call could land — a ghost of a dock along its bottom
     * edge — only while the reader is actually moving the call toward one.
     * The drop itself is the pointer-drag hit-test on `data-call-dock-target`;
     * this is only the cue.
     */
    onDragStateChange?: (dragging: boolean) => void;
    /** Arbitrary `data-*` attributes to spread onto the root element.
     *  Lets callers (e.g. HangoutOverlay) attach e2e-friendly testids and
     *  lobby/callId metadata without an extra wrapper div that would
     *  conflict with the widget's own `position: fixed` placement. */
    dataAttrs?: Record<string, string | number | undefined>;
}

export declare type CallWidgetState = 'idle' | 'ringing' | 'connecting' | 'active' | 'ended';

export declare interface CaptionLine {
    id: string;
    speakerId: string;
    speakerName?: string;
    text: string;
    /** ISO timestamp of caption emission. Seeds the linger timer for lines
     *  that never update again. */
    at: string;
    /** True if the caption is still being updated (interim) vs final.
     *  Omitted/false = final: final text always replaces the displayed text;
     *  interim text is subject to the stable-transcription shrink filter. */
    interim?: boolean;
}

/** CC / captions glyph — the live-captions affordance. */
export declare function CaptionsIcon({ size, ...rest }: IconProps): JSX.Element;

/** Chat bubble glyph — the in-call chat affordance. Pair with
 *  CircularIconToggle in a controls `extras` slot to open a chat side
 *  panel (CallSidePanel) or the settings dialog's Chat tab. */
export declare function ChatBubbleIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function CircularIconToggle({ on, iconOn, iconOff, 'aria-label': ariaLabel, offTone, size, disabled, disabledReason, className, title, onClick, 'aria-describedby': describedBy, ...rest }: CircularIconToggleProps): JSX.Element;

export declare interface CircularIconToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Whether the underlying feature (mic / cam / share) is currently on. */
    on: boolean;
    /** Icon rendered when `on === true`. */
    iconOn: ReactNode;
    /** Icon rendered when `on === false`. */
    iconOff: ReactNode;
    /** Required for screen readers — describes the toggle target
     *  ("Microphone", "Camera"). The component derives the on/off state
     *  via aria-pressed. */
    'aria-label': string;
    /** Tone when in the OFF state. Defaults to 'danger' (red soft) to
     *  match the Google Meet convention. */
    offTone?: CircularIconToggleTone;
    size?: CircularIconToggleSize;
    /**
     * Why the control is off-limits ("The host made you view-only"). Disables
     * it and is its tooltip (the library's `Tooltip`, on hover and on keyboard
     * focus) and accessible description. Unlike `disabled` alone, the button
     * stays focusable (`aria-disabled="true"`, clicks do nothing) so a keyboard
     * or screen-reader user can reach it and hear why.
     */
    disabledReason?: string;
}

export declare type CircularIconToggleSize = 'sm' | 'md' | 'lg';

export declare type CircularIconToggleTone = 'neutral' | 'danger';

export declare function CollaboratorCheckList({ title, rows, selected, onToggle, loading, emptyLabel, footnote, className, 'data-testid': testId, rowTestIdPrefix, }: CollaboratorCheckListProps): JSX.Element;

export declare interface CollaboratorCheckListProps {
    /** Section label, e.g. "Document collaborators". Omit for none. */
    title?: string;
    rows: CollaboratorRow[];
    selected: string[];
    onToggle: (userId: string, next: boolean) => void;
    loading?: boolean;
    emptyLabel?: string;
    footnote?: ReactNode;
    className?: string;
    'data-testid'?: string;
    /** Rows are `<rowTestIdPrefix>-<userId>`. Default `start-call-collaborator`. */
    rowTestIdPrefix?: string;
}

export declare interface CollaboratorRow {
    userId: string;
    name: string;
    avatarUrl?: string;
    color?: string;
    presence: 'online' | 'away' | 'offline';
    /** "Online", "Away", "Offline", "In a call"… */
    statusLabel: string;
    /** Disables the checkbox with this as the title (e.g. "You"). */
    disabledReason?: string;
}

export declare interface ConsentDismissal {
    /** True once this key was dismissed (here, or earlier in the remembered scope). */
    dismissed: boolean;
    dismiss(): void;
    /** Forget the dismissal (tests, a "show again" control). */
    reset(): void;
}

/** The default word for the call. */
export declare const DEFAULT_CALL_NOUN = "huddle";

/** Device choices for a Camera/Mic split chevron. */
export declare function deviceMenuSections(heading: string, devices: ReadonlyArray<{
    deviceId: string;
    label: string;
}>, selectedDeviceId: string | undefined, onSelect: (deviceId: string) => void, extra?: DropdownMenuItem[]): DropdownMenuSection[];

export declare interface DeviceOption {
    deviceId: string;
    label: string;
}

export declare interface DevicePreferences {
    microphoneId?: string;
    cameraId?: string;
    speakerId?: string;
}

export declare function DeviceSettingsPanel({ value, onChange, showCamera, children, 'data-testid': testId, }: DeviceSettingsPanelProps): JSX.Element;

export declare interface DeviceSettingsPanelProps {
    value: DevicePreferences;
    onChange: (next: DevicePreferences) => void;
    /** Hide the camera row for an audio-only call. */
    showCamera?: boolean;
    /** Extra rows the host wants under the pickers (a level meter, a note). */
    children?: ReactNode;
    'data-testid'?: string;
}

export declare function DeviceToggleSelect({ kind, on, onToggle, devices, selectedDeviceId, onSelectDevice, permission, level, size, showLabel, extraItems, disabledReason, deviceMenu, className, 'data-testid': testId, }: DeviceToggleSelectProps): JSX.Element;

export declare interface DeviceToggleSelectProps {
    kind: 'microphone' | 'camera';
    on: boolean;
    onToggle: () => void;
    devices: DeviceOption[];
    selectedDeviceId?: string;
    onSelectDevice: (deviceId: string) => void;
    permission: MediaPermission;
    /** 0..1 live input level (microphone only). Above 0.08 draws the speaking ring. */
    level?: number;
    /** `sm` = 32px (the dock), `md` = 40px (the incoming-call popover). Default `sm`. */
    size?: 'sm' | 'md';
    /** Show "Mic on" / "Camera off" beside the icon. Default false (icon only). */
    showLabel?: boolean;
    /** Extra menu rows after the device list, e.g. "Blur background…". */
    extraItems?: DropdownMenuItem[];
    /**
     * Disables the toggle with this reason (e.g. "The host made you view-only").
     * The toggle stays focusable (`aria-disabled="true"`, a press does nothing)
     * and shows the reason in a `Tooltip` on hover and keyboard focus; it is
     * also the toggle's accessible description. A blocked or missing device
     * gets its own reason ("Microphone blocked in the browser") the same way.
     * The ▾ device menu stays usable: picking a device is not publishing.
     */
    disabledReason?: string;
    /**
     * Draw the device caret and its menu. Default true. `false` gives a bare
     * icon toggle (the shell footer), the host picking the device elsewhere.
     */
    deviceMenu?: boolean;
    className?: string;
    /** Test id on the toggle; the chevron gets `<id>-menu`. */
    'data-testid'?: string;
}

export declare function DocumentCallPanel({ title, participantCount, elapsedMs, people, documents, presenting, currentDocumentId, canPresent, presentDisabledReason, onPresent, onCopyLink, onManageAccess, onPopOut, onClose, loading, notice, className, 'data-testid': testId, }: DocumentCallPanelProps): JSX.Element;

export declare interface DocumentCallPanelProps {
    title: string;
    participantCount: number;
    elapsedMs: number | null;
    people: CallPeopleListProps;
    documents: Omit<ReviewDocumentListProps, 'trailing'> & {
        count: number;
        onAdd: () => void;
    };
    /** Who presents which document, or nobody. */
    presenting: {
        documentId: string;
        userId: string;
        name: string;
    } | null;
    /** The document the reader has open — what "Present this document" presents. */
    currentDocumentId: string;
    canPresent: boolean;
    /**
     * Whether the viewer may press Present. True while someone else presents
     * means "take over" (the button stays live, titled "Take over from Alice");
     * false disables it with `presentDisabledReason`.
     */
    /** Title of the disabled Present button, e.g. "Alice is presenting". */
    presentDisabledReason?: string;
    /** A document id to present, or null to stop. */
    onPresent: (documentId: string | null) => void;
    onCopyLink: () => void;
    onManageAccess: () => void;
    onPopOut: () => void;
    onClose: () => void;
    loading?: boolean;
    /** Above everything — e.g. an InlineAlert "Reconnecting to the call…". */
    notice?: ReactNode;
    className?: string;
    'data-testid'?: string;
}

/** An item's in-place question (`DropdownMenuItem.confirm`). */
declare interface DropdownMenuConfirm {
    /** Short, ends with "?": "Delete this take?". Also the group's accessible name. */
    question: string;
    /** The confirming button's label. Default: the item's label. */
    confirmLabel?: string;
    /** `destructive` paints the confirming button `danger-solid`. Default `default` (`primary`). */
    tone?: 'default' | 'destructive';
}

declare interface DropdownMenuItem {
    /** Visible item label. */
    label: string;
    /** Optional leading icon / glyph. */
    icon?: ReactNode;
    /** Highlight this item as the currently-active selection. */
    active?: boolean;
    /** Style this item as destructive. */
    danger?: boolean;
    /** Fires on click / Enter; the menu closes afterwards. Not needed on a row with a `submenu`. */
    onSelect?: () => void;
    /** Right-aligned hint after the label — a shortcut (`⌘P`), a count. */
    trailing?: ReactNode;
    /** A second, quieter line under the label. */
    description?: string;
    /** A setting that is on: a check leads the row (menuitemcheckbox). */
    checked?: boolean;
    /**
     * A flyout of further choices, opened from this row — "Share to ›",
     * "Download as ›". Opens on hover, click or ArrowRight; the row itself
     * runs no `onSelect`.
     */
    submenu?: DropdownMenuSection[];
    /**
     * Shown but not actionable: muted, `aria-disabled="true"` yet still
     * focusable (WAI-ARIA menu practice, so a screen reader can reach it and
     * hear why), and click / Enter / Space never run `onSelect` — the menu
     * stays open. A disabled row with a `submenu` does not open it. Since 2.390.3.
     */
    disabled?: boolean;
    /**
     * Why it is disabled — shown as the row's secondary line (in place of
     * `description`), its hover tooltip, and its `aria-describedby`.
     * Since 2.390.3; the visible line since 2.390.4.
     */
    disabledReason?: string;
    /**
     * Ask in place before running `onSelect`: the row turns into the question
     * with a confirming button and Cancel (`data-confirm-state="asking"`), the
     * menu stays open, and only the confirming button runs `onSelect` and
     * closes the menu. Cancel or Escape puts the row back. `tone: 'destructive'`
     * paints the confirming button `danger-solid`. Since 2.545.0.
     */
    confirm?: DropdownMenuConfirm;
    /** A hook for the spec that addresses this row. Without one the row is reachable by its label. */
    'data-testid'?: string;
}

declare interface DropdownMenuSection {
    /** Optional uppercase section heading. */
    label?: string;
    items: DropdownMenuItem[];
    /**
     * The group scrolls in place (`uic-menu-group-scroll`) so the sections
     * after it stay put. For a generated list — one row per room — that would
     * otherwise push the fixed actions below the fold.
     */
    scroll?: boolean;
    /**
     * A quiet line under the group's rows — what the group does as a whole
     * ("Creates a new document."). Since 2.390.3.
     */
    caption?: string;
    'data-testid'?: string;
}

export declare function EmbeddedCallPanel({ title, subtitle, durationSeconds, live, recording, onPopOut, popOutLabel, children, controls, aside, stage, className, 'data-testid': testId, }: EmbeddedCallPanelProps): JSX.Element;

export declare interface EmbeddedCallPanelProps {
    /** What this call is — a room name, "Alice & Bob", a channel. */
    title: ReactNode;
    /** "3 in call", "Live" — the second thing worth knowing. */
    subtitle?: ReactNode;
    durationSeconds?: number;
    /** Shows the live dot. Default true — an embedded call that is not live is not shown. */
    live?: boolean;
    /**
     * Whether this call records. `armed` = it will (a room with recording on, a
     * DM both people opted into) but nothing is written yet; `active` = writing
     * now. Omitted or neither → no chip, which is the "not recorded" statement.
     */
    recording?: RecordingChipState;
    /** Take the call back out into its floating window. Omitted → no button. */
    onPopOut?: () => void;
    popOutLabel?: string;
    /** The tile area: HangoutLayout / CallParticipantStrip / a stream player. Fills a 16:9 stage. */
    children: ReactNode;
    /** MediaControlsBar or equivalent, rendered under the stage. */
    controls?: ReactNode;
    /**
     * A side panel beside the stage — the call's Chat / People / Devices.
     * Omitted renders nothing (today's output, byte-for-byte). Typically
     * <CallSidePanel> from ./CallSidePanel, fed the same `sidePanelTabs` /
     * `activeSidePanelTab` the floating widget uses, so the docked shape
     * reaches the same destinations instead of forcing a pop-out.
     */
    aside?: ReactNode;
    /** Stage aspect. `video` keeps 16:9; `audio` is a short strip for an audio-only call. */
    stage?: 'video' | 'audio';
    className?: string;
    'data-testid'?: string;
}

export declare function ExpandableCallWidget({ title, subtitle, durationSeconds, children, controls, defaultMode: defaultModeProp, inline, onModeChange, persistKey, apiRef, defaultCorner, expandable, sidePanelTabs, activeSidePanelTab, onSidePanelTabChange, zIndex, className, 'data-testid': rootTestId, }: ExpandableCallWidgetProps): JSX.Element;

export declare interface ExpandableCallWidgetHandle {
    /** Always canonical — 'window', never 'docked'. */
    mode: CallWidgetMode;
    /** Accepts either dialect; normalizes to canonical. */
    setMode: (m: AnyCallWidgetMode) => void;
}

export declare interface ExpandableCallWidgetProps {
    /** Header label (left side of chrome). */
    title?: ReactNode;
    /** Optional status line shown under the title (e.g. "0:36 • 3 in call"). */
    subtitle?: ReactNode;
    /** Elapsed call time in seconds. When set, a monospace timer
     *  (data-testid="call-timer") renders after the subtitle — the same
     *  affordance CallWidget's collapsed chrome exposes, so e2e journeys
     *  can read the duration in either mode. */
    durationSeconds?: number;
    /** Body — typically `<HangoutLayout fillParent participants={…}/>`. */
    children: ReactNode;
    /** Optional controls strip rendered below the body. Stays inside the
     *  widget chrome in mini mode (compact); spans full width in window
     *  and fullscreen modes. */
    controls?: ReactNode;
    /** Initial mode. Persisted modes override this once `persistKey` is
     *  set and storage has a prior value. Default: 'mini'.
     *
     *  The pre-2.106 spelling `'docked'` is accepted and normalized to
     *  `'window'`.
     *  @see CallWidgetMode */
    defaultMode?: PersistedWidgetMode | 'docked';
    /**
     * The widget is living INSIDE a container — a document's gutter, a panel —
     * rather than floating over the page.
     *
     * Every mode below is `position: fixed` with a pixel width, which is right
     * for a window and wrong for a slot: re-parented into a 280px column the
     * widget kept its fixed positioning and its own width, so it floated over
     * the page it was supposedly docked into and was clipped by the column it
     * overflowed. Inline drops the positioning and fills the container, and the
     * host owns the geometry.
     */
    inline?: boolean;
    /** Fires after every settled mode change (programmatic or via UI).
     *  Emits the CANONICAL vocabulary — 'window' where builds before
     *  2.106 emitted 'docked'. */
    onModeChange?: (mode: CallWidgetMode) => void;
    /** localStorage key for `{mode,x,y,width,height}`. Omit to opt out
     *  (state lives only in memory). */
    persistKey?: string;
    /** Imperative handle — `apiRef.current.setMode('fullscreen')`. */
    apiRef?: Ref<ExpandableCallWidgetHandle>;
    /** Initial corner-snap for mini mode (only used if no persisted
     *  position exists). Default 'bottom-right'. */
    defaultCorner?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
    /** Hide the expand affordances (useful for read-only viewers). */
    expandable?: boolean;
    /**
     * Destinations for the docked side panel (chat / people / captions).
     *
     * The panel is part of the widget, not a sibling floating window: it
     * renders inside the same positioned root, so it moves, resizes and
     * closes with the call. Its toggle buttons are appended to the controls
     * strip automatically — the host positions nothing.
     *
     * Per-mode behaviour (see ./CallSidePanel for the full rationale):
     *   'window' / 'fullscreen'  SPLIT — the stage keeps `flex-1` and the
     *                            dock takes a right-edge column (w-80, or
     *                            w-96 in fullscreen). This is the Google
     *                            Meet / Zoom / Teams layout.
     *   'mini'                   OVERLAY — a full-bleed sheet on top of the
     *                            320px stage. Splitting a mini widget would
     *                            leave the video ~0px wide; Meet and Teams
     *                            both switch to a covering sheet at this
     *                            size instead.
     */
    sidePanelTabs?: CallSidePanelTab[];
    /** The single open destination, or null when the dock is closed. */
    activeSidePanelTab?: string | null;
    /** Fires with the next id, or null when the dock should close. */
    onSidePanelTabChange?: (id: string | null) => void;
    /** z-index for the floating modes. Default 9999. */
    zIndex?: number;
    /** Class on the root. */
    className?: string;
    /** Root testid. Defaults to 'expandable-call-widget' so tests (and the
     *  demo harness) can scope to THIS widget — `data-call-widget-mode` is
     *  also stamped by <CallWidget>, so it is not a unique handle. */
    'data-testid'?: string;
}

/** Two arrows pointing out to opposite corners: expand / pop the call out. */
export declare function ExpandIcon({ size, ...rest }: IconProps): JSX.Element;

/**
 * The ids to move off the row so the rest fits in `available` px, lowest
 * priority first (between equals, the one later in the row goes first). The
 * overflow control (`moreWidth`) is counted as soon as one item has gone.
 * Items that may not collapse always stay, so the result can still be wider
 * than `available` when they alone do not fit.
 */
export declare function fitByPriority(items: readonly PriorityFitItem[], available: number, gap: number, moreWidth: number): string[];

export declare function FloatingAssistant({ assistantName, options, speaking, floor, selfId, hold, refusal, within, persistKey, onOpenChange, zIndexClassName, 'data-testid': testId, }: FloatingAssistantProps): JSX.Element;

export declare interface FloatingAssistantOption {
    id: string;
    label: string;
    onSelect: () => void;
    disabled?: boolean;
    testId?: string;
}

export declare interface FloatingAssistantProps {
    /** The assistant's name: the button's own, and in every sentence. */
    assistantName: string;
    /** What may be asked of it by hand. Choosing one closes the popover. */
    options: readonly FloatingAssistantOption[];
    /** The assistant is heard now. */
    speaking?: boolean;
    /** Who has its ear now; null or omitted: nobody. */
    floor?: AssistantBarFloor | null;
    /** This viewer's id, so their own floor reads "You are talking to …". */
    selfId?: string | null;
    /** The hold button's handlers, as `AssistantBar` takes them; null or omitted: this viewer may not hold. Space is left to the page. */
    hold?: AssistantBarHold | null;
    /** A refused press, in words (the app clears it). */
    refusal?: string | null;
    /** The part of the page it stays in, at its bottom right corner until it is moved. Default: the window. */
    within?: () => Element | null;
    /** Where its place is kept (localStorage). */
    persistKey?: string;
    /** The popover opened or closed. */
    onOpenChange?: (open: boolean) => void;
    zIndexClassName?: string;
    /** Root test id; parts get `-button`, `-options`, `-hold`, `-floor`. */
    'data-testid'?: string;
}

export declare function formatAudioTime(seconds: number): string;

/** "09:41", or "1:02:03" past an hour. */
export declare function formatCallElapsed(ms: number): string;

/** "0:06" for 6 seconds; "1:02" past a minute. */
export declare function formatClipTime(seconds: number): string;

export declare function GoLiveButton({ live, starting, onGoLive, onEndBroadcast, viewerCount, streamReady, connection, channelName, error, endHint, label, disabled, className, 'data-testid': testId, }: GoLiveButtonProps): JSX.Element;

export declare interface GoLiveButtonProps {
    /**
     * Actually broadcasting — media flowing, not "a session exists". The
     * control stops being an action and becomes a status: a second "Go live"
     * over a live broadcast is an offer to start something already running.
     *
     * Hosts must NOT pass a merely-open session here. A call that is still
     * negotiating belongs in `starting`, and one that failed belongs in
     * `error` — both used to arrive as `live`, which is how a broadcast that
     * never came up reported itself as on air.
     */
    live?: boolean;
    /** Between the click and the broadcast actually being up. */
    starting?: boolean;
    /**
     * Start the broadcast AND announce it to the channel. See the header — the
     * announcement is the half that makes it a broadcast rather than a call.
     */
    onGoLive?: () => void;
    /**
     * Ends it, when the host has a handler that really does. Omit it and the
     * live state carries `endHint` instead — a label that says where the stop
     * control is beats a button that is wired to nothing.
     */
    onEndBroadcast?: () => void;
    /**
     * Watchers, when known. Same contract as StreamStage: `null`/omitted is
     * "nobody measured", a numeric 0 is a measured empty house. A broadcaster
     * is the one person for whom the honest 0 is worth the discouragement — it
     * is the difference between "nobody came" and "the counter is broken".
     */
    viewerCount?: number | null;
    /**
     * Is anything actually reaching an audience? See the header. `undefined`
     * means nobody checked; `false` is the state where the call is up and the
     * stream is not, which this control must never render as "You are live".
     */
    streamReady?: boolean;
    /**
     * The broadcaster's OWN connection, while live.
     *
     * `streamReady` answers "did this broadcast ever reach anybody" and it
     * latches: hosts derive it from a session record that stops being re-asked
     * once it is true. So it catches a broadcast that never came up and is
     * silent about one that stops halfway — which is the failure the person
     * presenting is least able to notice on their own, because their own
     * preview keeps playing from their own camera.
     *
     * Observed: a broadcaster whose network dropped mid-broadcast was shown
     * "You are live · 1 watching" for the full 30s the drop lasted, while the
     * audience was already being told the stream had stopped responding.
     *
     *   'online'   — nothing is wrong, or nobody is watching the connection.
     *   'unstable' — the transport is retrying. Media may not be going out.
     *   'offline'  — the transport is down. Nothing is going out.
     *
     * Anything but `online` retires the confident pill. The claim "you are
     * live" is a claim about OTHER PEOPLE, and it must not outlive the
     * connection that would carry it to them.
     */
    connection?: 'online' | 'unstable' | 'offline';
    /**
     * Who gets told, named — e.g. `#design`. The social consequence of the
     * press is the half people underestimate, and "the channel" is vaguer than
     * the product can afford to be about a message it is going to post.
     */
    channelName?: string;
    /**
     * Why the last attempt did not work, in words the person can act on. Shown
     * as a live-region alert beside the resting button, because a failure that
     * only reverts the button reads as "the click did nothing".
     */
    error?: string | null;
    /** Where the stop control is, when this component does not own one. */
    endHint?: string;
    /** Replaces the resting wording, e.g. "Broadcast this room". */
    label?: string;
    disabled?: boolean;
    /** On the wrapper — the control now has a hint line under it. */
    className?: string;
    'data-testid'?: string;
}

/** The 16:9 tile's height over its width. */
export declare const GRID_FIT_ASPECT: number;

export declare function gridCols(count: number): number;

export declare interface GridFit {
    /** Columns in the grid (1 when there is nothing to fit). */
    columns: number;
    /** Rows the tiles take: `ceil(count / columns)`. */
    rows: number;
    /** Each tile's width in whole px (0 when the box or the count is empty). */
    tileWidth: number;
    /** Each tile's height in whole px: `tileWidth` at 16:9, rounded down. */
    tileHeight: number;
}

/**
 * The column count that gives the largest 16:9 tile with all `count` tiles
 * visible in `width` × `height` (px, `gap` between cells). Ties go to fewer
 * columns. A box or count of zero gives a zero tile.
 */
export declare function gridFit(count: number, width: number, height: number, gap?: number): GridFit;

/**
 * The safety gate, hoisted out of the component so it can be asserted on
 * directly. Every selection handler in this panel is wrapped in it.
 *
 * Outside a preview session the wrapped callback is a no-op — a click
 * cannot reach the controller, and therefore cannot reach peers. The
 * `disabled` attribute on the chips is the SECOND layer, not this one;
 * disabling is a rendering detail a refactor can drop, whereas this
 * refuses to run.
 */
export declare function guardedSelection<A extends unknown[]>(previewActive: boolean, fn: (...args: A) => void): (...args: A) => void;

export declare function HangoutGrid({ participants, localParticipant, activeSpeakerId, onParticipantClick, fillParent, pipWidth, className, style, }: HangoutGridProps): JSX.Element;

export declare interface HangoutGridProps {
    /** Remote participants. Caller should NOT include the local user here. */
    participants: HangoutLayoutParticipant[];
    /** The local user. Placed in-grid at N≥2, as PiP at N=1, solo at N=0,
     *  or omitted entirely if null/undefined. */
    localParticipant?: HangoutLayoutParticipant | null;
    /** Active speaker id — drives the green-border highlight (no reflow). */
    activeSpeakerId?: string | null;
    /** Click handler per tile (e.g. pin / promote to spotlight). */
    onParticipantClick?: (id: string) => void;
    /** Fill parent dimensions instead of letting tiles drive height via
     *  aspect-video. Used in docked + fullscreen widget modes where the
     *  outer container owns dimensions. */
    fillParent?: boolean;
    /** Local-PiP width (px) — defaults to 96 (small widget). Larger sizes
     *  for docked (128) and fullscreen (192). */
    pipWidth?: number;
    className?: string;
    style?: CSSProperties;
}

export declare function HangoutLayout({ participants, localParticipant, mode, activeSpeakerId, speakerHysteresisMs, spotlightContent, spotlightContentLabel, onParticipantClick, fillParent, pipWidth, filmstripTileWidth, className, style, }: HangoutLayoutProps): JSX.Element;

export declare interface HangoutLayoutParticipant {
    id: string;
    displayName: string;
    avatarUrl?: string;
    /** A still that fills the tile, edge to edge, while there is no video: a scripted speaker, someone who joined by phone. */
    portraitUrl?: string;
    /** A second line under the name: "Program lead". */
    roleLine?: string;
    /** The voice is made by software: the tile says "Generated voice" where a person has their microphone state. */
    generatedVoice?: boolean;
    /** A simulated person, who comes and goes as the round needs them: marked "Simulated" in place of "Generated voice". Since 2.576.0. */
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

export declare interface HangoutLayoutProps {
    /** Remote participants (callers should NOT include the local user here). */
    participants: HangoutLayoutParticipant[];
    /** The local user. Rendered as a tile in the grid at N≥3 (per Meet/Teams
     * convention) or as a small PiP overlay at N≤2. Pass null/undefined to
     * suppress entirely. */
    localParticipant?: HangoutLayoutParticipant | null;
    /** 'auto' = grid view; 'spotlight' = main slot + filmstrip. Spotlight is
     * forced on whenever `spotlightContent` is non-null regardless of mode. */
    mode?: HangoutMode;
    /** Active speaker id — drives the spotlight slot (in spotlight mode) and
     * the green-border highlight (in any mode). Hysteresis is applied
     * internally (default 750ms) so brief speech bursts don't flicker the
     * main slot. */
    activeSpeakerId?: string | null;
    /** Override the hysteresis window (ms) before the spotlight slot swaps.
     * 0 disables hysteresis (immediate swap). Default 750. */
    speakerHysteresisMs?: number;
    /** Content for the spotlight main slot — typically a `<video>` for a
     * shared screen, or a `<ParticipantTile>` clone. When provided, the
     * layout switches to spotlight regardless of `mode`. */
    spotlightContent?: ReactNode;
    /** Attribution label for `spotlightContent` — see HangoutSpotlight. */
    spotlightContentLabel?: string;
    /** Click handler per tile (e.g. pin / promote to spotlight). */
    onParticipantClick?: (id: string) => void;
    /** Fill parent dimensions — propagates down through grid/spotlight/tile
     *  so the layout adapts to docked/fullscreen containers instead of
     *  enforcing aspect-video against an unsized parent. */
    fillParent?: boolean;
    /** Local-PiP width (grid mode) — defaults to 96 for mini, override for
     *  larger widget modes. */
    pipWidth?: number;
    /** Filmstrip tile width (spotlight mode) — defaults to 128 for mini. */
    filmstripTileWidth?: number;
    className?: string;
    style?: CSSProperties;
}

export declare type HangoutMode = 'auto' | 'spotlight';

export declare type HangoutPhase = 'idle' | 'joining' | 'joined' | 'reconnecting' | 'ended' | 'failed';

/** MediaIcons carries no gear, and this shell is the only caller that wants one. */
export declare function HangoutPreJoinShell({ channelName, eyebrow, localIdentity, previewStream, permission, permissionMessage, audioEnabled, videoEnabled, onToggleAudio, onToggleVideo, onRetryPermission, participants, readyState, readyLoading, effectsSlot, devicesSlot, devicesOpen, onToggleDevices, secondaryActions, onJoin, onCancel, joinLabel, joinDisabled, subtitleOverride, className, 'data-testid': testId, }: HangoutPreJoinShellProps): JSX.Element;

export declare interface HangoutPreJoinShellProps {
    /** Channel display name — the title of the one heading block. */
    channelName: string;
    /** Small uppercase line above the title — "Before you go live". */
    eyebrow?: string;
    /** When set, the camera-off preview renders a Meet/Teams-style identity
     *  tile (avatar + display name) instead of the bare "Camera off" text.
     *  Backward-compatible — omitted = legacy text fallback, so existing
     *  consumers that don't pass identity are unaffected. */
    localIdentity?: PreJoinLocalIdentity;
    /** Live MediaStream for the camera preview. Null when not yet acquired
     *  or when permission is anything but 'granted'. */
    previewStream: MediaStream | null;
    permission: PreJoinPermission;
    /** Browser-supplied error message (e.g. "NotAllowedError"). Surfaced
     *  in the permission fallback card when present. */
    permissionMessage?: string | null;
    audioEnabled: boolean;
    videoEnabled: boolean;
    onToggleAudio: () => void;
    onToggleVideo: () => void;
    /** Optional retry hook surfaced on the permission-fallback card. */
    onRetryPermission?: () => void;
    participants?: PreJoinRosterEntry[];
    readyState?: PreJoinReadyState;
    /** When true, render a small spinner above the roster instead of the
     *  participant list — for the "/ready not yet fetched" phase. */
    readyLoading?: boolean;
    /** Rendered under the camera stage, above the Join controls. Intended
     *  for <MediaEffectsTray> so users can pick filters / background / face
     *  FX before joining. Omitted = rendering is unchanged. */
    effectsSlot?: ReactNode;
    /** Contents of the Device settings panel — typically a
     *  <DeviceSettingsPanel>. Given = the stage bar gets a gear. The shell
     *  never enumerates devices itself; it only opens and closes the panel. */
    devicesSlot?: ReactNode;
    /** Controlled device panel. Uncontrolled (own state, closed) when omitted. */
    devicesOpen?: boolean;
    onToggleDevices?: (next: boolean) => void;
    /** A row under the primary button — Teams' "Other join options". */
    secondaryActions?: ReactNode;
    /** Called when the user clicks Join. Carries the pre-flight intent so
     *  the consumer can spawn the publisher in the desired mute state. */
    onJoin: (intent: {
        audio: boolean;
        video: boolean;
    }) => void;
    onCancel: () => void;
    /** Override the Join button label. Default: "Join now" (or "Allow
     *  camera to join" when permission != 'granted'). */
    joinLabel?: string;
    /** Force-disable the Join button even when permission is granted. */
    joinDisabled?: boolean;
    /** Replace the auto-computed "N people are in this call" subtitle. */
    subtitleOverride?: string;
    className?: string;
    'data-testid'?: string;
}

export declare function HangoutRoomHeader({ channelName, subtitle, recording, elapsedLabel, phase, actions, className, 'data-testid': testId, }: HangoutRoomHeaderProps): JSX.Element;

export declare interface HangoutRoomHeaderProps {
    channelName: string;
    subtitle?: ReactNode;
    recording?: HangoutRoomHeaderRecording;
    elapsedLabel?: string;
    phase?: HangoutPhase;
    actions?: ReactNode;
    className?: string;
    'data-testid'?: string;
}

/** Same two states as RecordingChip; kept as a named alias for existing consumers. */
export declare type HangoutRoomHeaderRecording = RecordingChipState;

export declare function HangoutSpotlight({ participants, localParticipant, spotlightContent, spotlightContentLabel, activeSpeakerId, speakerHysteresisMs, onParticipantClick, fillParent, filmstripTileWidth, className, style, }: HangoutSpotlightProps): JSX.Element;

export declare interface HangoutSpotlightProps {
    /** Remote participants. Caller should NOT include the local user here. */
    participants: HangoutLayoutParticipant[];
    /** The local user — always renders in the filmstrip in spotlight mode. */
    localParticipant?: HangoutLayoutParticipant | null;
    /** Content for the main slot — typically a screen-share `<video>`. When
     *  provided, takes priority over the active-speaker tile. */
    spotlightContent?: ReactNode;
    /** Attribution label for `spotlightContent` — WHO is sharing. Without
     *  it the spotlight falls back to the active speaker's name, which is
     *  wrong whenever the person talking isn't the person sharing (F5). */
    spotlightContentLabel?: string;
    /** Active speaker id — drives spotlight slot via stabilized hysteresis. */
    activeSpeakerId?: string | null;
    /**
     * Hysteresis window (ms) before the spotlight slot swaps to a new
     * `activeSpeakerId`. Default 750.
     *
     * In a real call you WANT the delay — it stops the spotlight flickering on
     * coughs, laughs, and one-word interjections.
     *
     * Pass `0` when you need the rendered output to match the props you just
     * handed in, with no timers involved:
     *  - **Tests** — otherwise a change to `activeSpeakerId` needs fake timers
     *    plus an `act()`-wrapped `advanceTimersByTime` before any assertion.
     *  - **Storybook / demos** — changing the `activeSpeakerId` control would
     *    otherwise appear to do nothing for three quarters of a second, and a
     *    visual-regression snapshot could catch either state.
     */
    speakerHysteresisMs?: number;
    /** Click handler per filmstrip tile. */
    onParticipantClick?: (id: string) => void;
    /** Fill parent dimensions instead of letting the spotlight slot drive
     *  height via aspect-video. Used in docked + fullscreen widget modes. */
    fillParent?: boolean;
    /** Filmstrip tile width (px). Default 128 (Tailwind w-32). Larger for
     *  docked/fullscreen so small thumbs don't dominate a wide canvas. */
    filmstripTileWidth?: number;
    className?: string;
    style?: CSSProperties;
}

export declare interface HlsFailure {
    kind: HlsFailureKind;
    /** HTTP status behind it, when there was one. */
    status: number | null;
    /**
     * The developer's account — hls.js's type/details, the missing-peer hint.
     * For a console, a `data-` attribute or a bug report. NEVER for a viewer;
     * that is what `error` is, and the two are deliberately different strings.
     */
    detail: string;
    /**
     * Whether attaching the same URL again could plausibly succeed. False for a
     * browser that cannot play HLS — a "Try again" there is a button that can
     * never work, which is worse than no button.
     */
    retryable: boolean;
}

/**
 * What KIND of thing went wrong, in terms a viewer's sentence can be built
 * from. hls.js's own vocabulary (`networkError`, `manifestLoadError`) is a
 * developer's, and it was reaching the screen: a room whose broadcast was not
 * producing rendered "HLS error: networkError" over the video — jargon, and
 * wrong, because the network was fine and there was simply nothing to play.
 *
 * The distinction that matters is the one the SERVER already makes and the
 * player was throwing away: a 503 saying "no active producers" is not a
 * network failure and not a bug, it is an empty channel.
 */
export declare type HlsFailureKind = 
/** The server answered, and its answer was that nothing is being broadcast. */
'no-broadcast'
/** The playlist could not be fetched at all — DNS, offline, CORS, timeout. */
| 'network'
/** The server answered, and its answer was that IT is broken. */
| 'server'
/** Bytes arrived and could not be decoded. */
| 'media'
/** This browser cannot play the stream at all. Retrying can never help. */
| 'unsupported' | 'other';

/** The viewer's sentence for a failure. Exported so a host can re-word it. */
export declare function hlsFailureText(failure: HlsFailure | null | undefined): string | null;

/**
 * What the player is actually doing. Distinct states because they call for
 * different words on screen and, more importantly, because "buffering",
 * "stalled" and "over" were previously indistinguishable to a viewer — all
 * three were a still frame under a LIVE badge.
 */
export declare type HlsPhase = 
/** No source attached. */
'idle'
/** Source attached, no frame produced yet. */
| 'connecting'
/** Frames are advancing. */
| 'playing'
/** Was playing, briefly out of data. Normal at a live edge. */
| 'buffering'
/** Out of data long enough that something is wrong. */
| 'stalled'
/** Unplayable. `error` carries the wording. */
| 'error';

export declare function HoldToTalkButton({ onStart, onEnd, onCancel, onTone, spaceToTalk, tapThresholdMs, maxDurationMs, busy, disabled, size, label, talkingLabel, className, 'data-testid': testId, }: HoldToTalkButtonProps): JSX.Element;

export declare interface HoldToTalkButtonProps {
    onStart?: () => void;
    /** Talking ended normally (release, second tap, or the max duration). */
    onEnd?: (durationMs: number) => void;
    /** Esc: talking ended and the result should be dropped. */
    onCancel?: () => void;
    /** Hook for a host to play a sound. */
    onTone?: (kind: HoldToTalkTone) => void;
    /** Hold Space (outside text fields) to talk. @default false */
    spaceToTalk?: boolean;
    /** A press shorter than this latches talking on instead of ending on release. @default 250 */
    tapThresholdMs?: number;
    /** Talking ends by itself after this long. @default 30000 */
    maxDurationMs?: number;
    /** Someone else is holding: disabled, the label is shown beside the button. */
    busy?: {
        label: string;
    };
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    /** Accessible name while idle. @default 'Hold to talk' */
    label?: string;
    /** Accessible name while talking. @default 'Talking, release to send' */
    talkingLabel?: string;
    className?: string;
    'data-testid'?: string;
}

export declare type HoldToTalkTone = 'start' | 'end' | 'cancel';

/** The built-in controls' places in the collapse order (higher stays longer). */
export declare const HUDDLE_BAR_PRIORITY: {
    readonly chat: 60;
    readonly share: 50;
    readonly media: 40;
    readonly meeting: 30;
};

export declare function HuddleBar({ name, showContext, selfView, phase, statusLabel, startedAt, participantCount, ringingCount, mic, camera, shareSlot, onToggleChat, chatOpen, chatUnread, onToggleMedia, mediaOpen, mediaToggleLabel, onStart, startLabel, callNoun: callNounProp, startDisabledReason: startDisabledReasonProp, callsOff, liveParticipants, onJoin, joinLabel, joinDisabledReason: joinDisabledReasonProp, chatLabel, chatDisabledReason, onLeave, leaveLabel, meetingItems, shareMenu, sharePriority, actions, moreLabel, extras, compact, className, 'data-testid': testId, }: HuddleBarProps): JSX.Element;

/**
 * One of the host's controls on the bar (since 2.543.0). While there is room
 * it is drawn as `node`; when the row is too narrow it moves into the More
 * menu as `menu` (something to press) or `fact` (words to read, e.g. a
 * chip's). With neither it never leaves the row.
 */
export declare interface HuddleBarAction {
    id: string;
    node: ReactNode;
    /**
     * Higher stays on the row longer. Default 0. The bar's own controls sit at
     * chat 60, share 50, media toggle 40 and meeting items 30 downwards.
     */
    priority?: number;
    menu?: HuddleBarActionMenu;
    fact?: string;
}

/** A collapsed control as a row of the More menu. */
export declare interface HuddleBarActionMenu {
    label: string;
    description?: string;
    icon?: ReactNode;
    onSelect?: () => void;
    disabled?: boolean;
    disabledReason?: string;
    danger?: boolean;
}

/** Someone in a huddle you have not joined (`phase="joinable"`). */
export declare interface HuddleBarLiveParticipant {
    id: string;
    displayName: string;
    avatarUrl?: string;
}

/** One media control: the toggle, and an optional device list behind a caret. */
export declare interface HuddleBarMedia {
    on: boolean;
    onToggle: () => void;
    permission?: MediaPermission;
    /** With a list (and `onSelectDevice`) the toggle gets its device caret; without, it is a bare icon toggle. */
    devices?: DeviceOption[];
    selectedDeviceId?: string;
    onSelectDevice?: (deviceId: string) => void;
    /** 0..1 input level (microphone). */
    level?: number;
    disabledReason?: string;
}

export declare type HuddleBarPhase = 'idle' | 'joinable' | 'live' | 'connecting' | 'ringing' | 'reconnecting' | 'ended';

export declare interface HuddleBarProps {
    /** The call's name: the place or person it is with. */
    name: string;
    /** Hide the visible context/status cluster while keeping the group name accessible. */
    showContext?: boolean;
    /**
     * The viewer's own picture (a muted video), shown over the camera control
     * while it is pointed at or focused, for a page that leaves the viewer out of
     * the call's tiles. Since 2.576.0.
     */
    selfView?: ReactNode;
    /**
     * Default `live`. `idle` is the pre-call bar: `name` is the page's context,
     * the bar draws `onStart` and the chat button (and no timer, counts, media
     * or Leave). Since 2.416.0. `joinable` (2.480.0): a huddle is live on this
     * context and the viewer is not in it — "<name> huddle live · N joined"
     * (`participantCount`, else the length of `liveParticipants`), an avatar
     * stack of `liveParticipants` and a primary Join (`onJoin`) in place of the
     * Huddle start button; no timer, media or Leave.
     */
    phase?: HuddleBarPhase;
    /**
     * Visible wording for the current phase ("Calling Mira…", "Reconnecting…").
     * Default: "Connecting…", "Ringing…", "Reconnecting…" or "Ended" for a phase
     * that is not `live`; nothing while live. Pass `null` to draw none. Since 2.413.0.
     */
    statusLabel?: string | null;
    /** Epoch ms the call went live. Draws a ticking timer while `live`. */
    startedAt?: number | null;
    /** People in the call now. */
    participantCount?: number;
    /** Invitees still ringing, counted apart from `participantCount`. */
    ringingCount?: number;
    mic?: HuddleBarMedia;
    camera?: HuddleBarMedia;
    /**
     * The share-page control (a host's "Share page" button, or a menu). Drawn
     * after the media toggles. Give `shareMenu` too so it can fold into More
     * when the bar is narrow; alone, it never leaves the row.
     */
    shareSlot?: ReactNode;
    /** The chat toggle. Absent: no chat button. */
    onToggleChat?: () => void;
    chatOpen?: boolean;
    /** Unread chat count on the toggle. */
    chatUnread?: number;
    /** Toggles the call's media panel (tiles, roster). Absent: no button. Since 2.413.0. */
    onToggleMedia?: () => void;
    mediaOpen?: boolean;
    /** Accessible name and tooltip of the media toggle. Default "Participants". */
    mediaToggleLabel?: string;
    /** Idle only: the Huddle action that starts the page's call. Absent: no start button. Since 2.416.0. */
    onStart?: () => void;
    /** Idle only: label of the start button. Default "Huddle". */
    startLabel?: string;
    /**
     * The word for the call in the bar's accessible names and the Join
     * tooltip ("Design review huddle", "Join Design review huddle", the status
     * dot's "Huddle live"). Default "huddle"; lower case, the bar capitalises
     * it where it starts a phrase.
     */
    callNoun?: string;
    /** Idle only: disables the start button and is its tooltip. */
    startDisabledReason?: string;
    /**
     * Calls are off here altogether (the host's `CallHostValue.callsOff`): the
     * bar says so in a short notice on its row (`<testId>-calls-off`, folded
     * into More as a fact when the row is full), and Start and Join are
     * disabled with that notice as their reason unless `startDisabledReason` /
     * `joinDisabledReason` say otherwise. `true` says "Calls are off here"; a
     * string is the host's own words (a guest-safe one for a candidate).
     * Default off. Since 2.553.0.
     */
    callsOff?: boolean | string;
    /** Joinable only: who is in the huddle, for the avatar stack. Since 2.480.0. */
    liveParticipants?: HuddleBarLiveParticipant[];
    /** Joinable only: join the running huddle. Absent: no Join button. Since 2.480.0. */
    onJoin?: () => void;
    /** Joinable only: label of the Join button. Default "Join". */
    joinLabel?: string;
    /** Joinable only: disables Join and is its tooltip. */
    joinDisabledReason?: string;
    /** Wording of the chat button (the icon alone below the bar's `@lg` width). Default "Chat". Since 2.416.0. */
    chatLabel?: string;
    /** Disables the chat button and is its tooltip. Since 2.416.0. */
    chatDisabledReason?: string;
    /** Not drawn while `idle`. */
    onLeave?: () => void;
    /** Default "Leave". */
    leaveLabel?: string;
    /**
     * Meeting controls (Raise, React, Rooms…) from `meetingToolbarItems`, the
     * same items `MeetingToolbar` draws, as this bar's compact buttons: icon,
     * the label from `@lg`, pressed and active states, badge, and a popover
     * item's panel (React's picker). Not drawn while idle. Since 2.475.0.
     */
    meetingItems?: MeetingToolbarItem[];
    /**
     * The share control as a More-menu row. With it the share slot may collapse
     * (after the media toggle, before chat); without, it stays on the row. Since 2.543.0.
     */
    shareMenu?: HuddleBarActionMenu;
    /**
     * The share control's place in the collapse order, like an action's
     * `priority` (higher stays on the row longer). Read only with `shareMenu`.
     * Default `HUDDLE_BAR_PRIORITY.share` (50).
     */
    sharePriority?: number;
    /**
     * The host's controls before Leave, each with a place in the collapse order
     * and a More-menu form. Since 2.543.0.
     */
    actions?: HuddleBarAction[];
    /** Label of the overflow menu's trigger. Default "More". Since 2.543.0. */
    moreLabel?: string;
    /** Extra controls before Leave. They never collapse: prefer `actions`. */
    extras?: ReactNode;
    /**
     * Icon-only Start and Join (since 2.519.0), for a phone-width footer: the
     * label moves to the button's accessible name and a tooltip, and the bar's
     * own padding and gaps tighten. `data-compact` on the root.
     */
    compact?: boolean;
    className?: string;
    'data-testid'?: string;
}

export declare interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
    size?: number;
}

export declare function IncomingCallPopover({ open, anchorRef, compact, caller, title, documents, onOpenDocument, participants, participantCount, mic, camera, onOpenSettings, busy, onJoin, onSwitch, onDecline, onDismiss, ringing, initialFocus, className, 'data-testid': testId, }: IncomingCallPopoverProps): JSX.Element;

export declare interface IncomingCallPopoverProps {
    open: boolean;
    anchorRef: RefObject<HTMLElement | null>;
    compact?: boolean;
    caller: {
        name: string;
        avatarUrl?: string;
        color?: string;
    };
    title: string;
    documents: {
        id: string;
        title: string;
    }[];
    /** Opens a document without answering. */
    onOpenDocument: (id: string) => void;
    participants: {
        id: string;
        name: string;
        avatarUrl?: string;
    }[];
    participantCount: number;
    mic: Omit<DeviceToggleSelectProps, 'kind'>;
    camera: Omit<DeviceToggleSelectProps, 'kind'>;
    onOpenSettings: () => void;
    /** Already in a call: the primary action reads "Switch". */
    busy?: boolean;
    onJoin: () => void;
    onSwitch?: () => void;
    /** Not now, the ×, and an outside click. */
    onDecline: () => void;
    /** Close without answering (the invite keeps ringing elsewhere until it expires). */
    onDismiss: () => void;
    /**
     * Where focus lands when the popover opens. `join` (default, 2.395.0):
     * the primary "Join call" (or "Switch"), so Enter answers and the × carries
     * no focus ring (mockups 05/05b). `close`: the ×, the first control.
     */
    initialFocus?: 'join' | 'close';
    /** Pulse the phone while ringing. Default true. */
    ringing?: boolean;
    className?: string;
    'data-testid'?: string;
}

declare type InlinePopoverPlacement = 'bottom-start' | 'bottom-end' | 'right' | 'top-start' | 'top-end' | 'sheet';

/**
 * `null`/`undefined` mean nobody measured; a numeric 0 means somebody did and
 * the answer was nobody. Negative is nonsense from a broken source, and is
 * treated as unmeasured rather than shown.
 */
export declare function isKnownViewerCount(count: number | null | undefined): count is number;

/**
 * @deprecated Pre-2.106 spelling. 'docked' is now 'window'; everything
 * that accepts a mode still takes this union, but emits {@link CallWidgetMode}.
 */
export declare type LegacyCallWidgetMode = 'mini' | 'docked' | 'fullscreen';

export declare function MediaControlsBar({ audioOn, videoOn, screenSharing, onToggleAudio, onToggleVideo, onToggleScreenShare, onLeave, audioDisabled, videoDisabled, screenShareDisabled, audioDisabledReason, videoDisabledReason, screenShareDisabledReason, extras, leaveLabel, size, className, 'data-testid': testId, }: MediaControlsBarProps): JSX.Element;

export declare interface MediaControlsBarProps {
    audioOn: boolean;
    videoOn: boolean;
    screenSharing?: boolean;
    onToggleAudio: () => void;
    onToggleVideo: () => void;
    /** When omitted, the screen-share toggle is not rendered. */
    onToggleScreenShare?: () => void;
    /** Required — leaves the call. Per the locked contract, leave lives here. */
    onLeave: () => void;
    audioDisabled?: boolean;
    videoDisabled?: boolean;
    screenShareDisabled?: boolean;
    /**
     * Why the microphone toggle is off-limits ("The host made you view-only").
     * Disables it on its own (no need to also pass `audioDisabled`) and is its
     * tooltip and accessible description; the button stays focusable with
     * `aria-disabled` so the reason can be reached. See CircularIconToggle.
     */
    audioDisabledReason?: string;
    /** Same as `audioDisabledReason`, for the camera toggle. */
    videoDisabledReason?: string;
    /** Same as `audioDisabledReason`, for the screen-share toggle. */
    screenShareDisabledReason?: string;
    /** Slot rendered between the screen-share toggle and the Leave button.
     *  Use for raise-hand, captions, chat-open, settings, etc. */
    extras?: ReactNode;
    /** Override the Leave button's accessible label. Default: "Leave call". */
    leaveLabel?: string;
    /** Size of each control. Defaults to 'md'. */
    size?: CircularIconToggleSize;
    className?: string;
    'data-testid'?: string;
}

export declare interface MediaEffectsBackgroundOption {
    id: string;
    label: string;
    /** Thumbnail + replacement image URL, rendered as the chip's preview. */
    url: string;
}

export declare interface MediaEffectsFilterOption {
    id: string;
    label: string;
    /**
     * The CSS filter the effect applies (RM presets carry it as `cssFilter`).
     * The grid layout paints each filter thumbnail with it.
     */
    cssFilter?: string;
    /** Glyph for a face-effect button in the grid layout. */
    icon?: ReactNode;
}

export declare function MediaEffectsPreviewPanel({ previewActive, previewStream, isDirty, onApply, onCancel, filters, activeFilterId, onSelectFilter, backgrounds, backgroundMode, activeBackgroundUrl, onSelectBackground, faceSprites, activeFaceSpriteId, onSelectFaceSprite, disabled, title, applyLabel, variant, showFooter, hint, thumbnailSrc, onSelectCustomBackground, backgroundsUnsupported, className, 'data-testid': testId, }: MediaEffectsPreviewPanelProps): JSX.Element;

export declare interface MediaEffectsPreviewPanelProps extends Pick<MediaEffectsTrayProps, 'filters' | 'activeFilterId' | 'onSelectFilter' | 'backgrounds' | 'backgroundMode' | 'activeBackgroundUrl' | 'onSelectBackground' | 'faceSprites' | 'activeFaceSpriteId' | 'onSelectFaceSprite'> {
    /**
     * True while a preview session is open — i.e. the controller has a
     * non-null `draft` and its setters write that draft instead of the
     * live pipeline. When false the panel renders read-only and NO
     * selection callback fires, so nothing can reach peers.
     */
    previewActive: boolean;
    /**
     * The draft self-view (built from the controller's `previewTrack`).
     * Never published. Pass null for the camera-off / warming-up state.
     */
    previewStream: MediaStream | null;
    /** Draft differs from live. Gates Apply. */
    isDirty: boolean;
    /** Commit the draft — the only thing that changes what peers see. */
    onApply: () => void;
    /** Discard the draft and dismiss. Live stays untouched. */
    onCancel: () => void;
    /** Extra dimming on top of `previewActive`, e.g. while the engine warms. */
    disabled?: boolean;
    /** Panel heading. Defaults to "Video effects" (Teams' wording). */
    title?: string;
    /** Label for the commit button. Defaults to "Apply". */
    applyLabel?: string;
    /**
     * `chrome` (default): the dark call-chrome panel with its private-preview
     * notice and pinned Apply/Cancel footer. `surface`: the call-settings
     * Effects tab — page-themed, a "Preview · Only you" chip on the preview, a
     * one-line hint, and the tray in its grid layout. Pair `surface` with
     * `showFooter={false}` when the host (CallSettingsDrawer) owns the footer.
     */
    variant?: 'chrome' | 'surface';
    /** Render the Apply/Cancel footer. Default true. */
    showFooter?: boolean;
    /** Surface: the line under the preview. Default "Changes appear in the call after Apply." */
    hint?: ReactNode;
    /** Surface: grid thumbnails fall back to this still when there is no preview stream. */
    thumbnailSrc?: string;
    /** Surface: "+ Custom" background tile. See MediaEffectsTray. */
    onSelectCustomBackground?: (file: File) => void;
    /** Surface: the background section says it cannot run here. */
    backgroundsUnsupported?: boolean;
    className?: string;
    'data-testid'?: string;
}

export declare function MediaEffectsTray({ filters, activeFilterId, onSelectFilter, backgrounds, backgroundMode, activeBackgroundUrl, onSelectBackground, faceSprites, activeFaceSpriteId, onSelectFaceSprite, disabled, compact, layout, columns, thumbnailStream, thumbnailSrc, filterLimit, onSelectCustomBackground, backgroundsUnsupported, className, 'data-testid': testId, }: MediaEffectsTrayProps): JSX.Element;

export declare interface MediaEffectsTrayProps {
    filters: MediaEffectsFilterOption[];
    /** 'none' = no filter active. */
    activeFilterId: string;
    onSelectFilter: (id: string) => void;
    backgrounds: MediaEffectsBackgroundOption[];
    backgroundMode: 'none' | 'blur' | 'image';
    /** Only meaningful when backgroundMode === 'image'. */
    activeBackgroundUrl: string | null;
    /** ('none', null) | ('blur', null) | ('image', url) */
    onSelectBackground: (mode: 'none' | 'blur' | 'image', url: string | null) => void;
    faceSprites: MediaEffectsFilterOption[];
    /** null = no sprite active. */
    activeFaceSpriteId: string | null;
    onSelectFaceSprite: (id: string | null) => void;
    /** Dims every chip and blocks clicks — e.g. while the engine loads. */
    disabled?: boolean;
    /** Compact = tighter paddings for popover placement. */
    compact?: boolean;
    /**
     * `strip` (default): pill chips on the dark call chrome, for a popover or
     * the pre-join room. `grid`: the call-settings Effects tab — thumbnail
     * tiles in `columns` columns under "Filter · Reset", "Background" and "Face
     * effects" headings, painted in the page theme (light or dark).
     */
    layout?: 'strip' | 'grid';
    /** Grid columns. Default 3. */
    columns?: number;
    /** Grid: a live frame for the thumbnails (the preview stream), filtered per tile. */
    thumbnailStream?: MediaStream | null;
    /** Grid: a still frame for the thumbnails when there is no stream. */
    thumbnailSrc?: string;
    /** Grid: filter tiles before "More..." folds the rest. Default 5. */
    filterLimit?: number;
    /** Grid: when set, a dashed "+ Custom" tile opens a file picker (images ≤ 5 MB). */
    onSelectCustomBackground?: (file: File) => void;
    /** Grid: background replacement cannot run here (no WebGL / segmenter failed). */
    backgroundsUnsupported?: boolean;
    className?: string;
    'data-testid'?: string;
}

/** Browser media permission for one kind of device. */
export declare type MediaPermission = 'prompt' | 'granted' | 'denied' | 'unavailable';

/** One media sink under the scrolling shell, never a fixed overlay.
 * Source keys discard the old decoder and its events before starting another.
 * Uses the same Stack/Inline footer composition as the huddle shell, with the
 * shared button, icon, form and typography primitives throughout. */
export declare function MediaPlaybackDock({ source, autoPlay, onClose, onPrevious, onNext, status, emptyLabel, onStateChange, controlRef, className, 'data-testid': testId, }: MediaPlaybackDockProps): JSX.Element;

export declare interface MediaPlaybackDockProps {
    source?: PlaybackSource | null;
    /** Enable only after the user explicitly chooses Play. */
    autoPlay?: boolean;
    onClose?: () => void;
    onPrevious?: () => void;
    onNext?: () => void;
    /** Connection/freshness context. Kept separate from playback announcements. */
    status?: ReactNode;
    emptyLabel?: string;
    /**
     * The playback as it changes: which source, playing or not, where and how
     * long (G152-1). With `controlRef`, what lets other views follow and drive
     * the one player; `useMediaPlayback` wires both. Since 2.520.0.
     */
    onStateChange?: (state: MediaPlaybackState) => void;
    /** Filled with play, pause, toggle and seek for the current source. Since 2.520.0. */
    controlRef?: RefObject<MediaPlaybackHandle | null>;
    className?: string;
    'data-testid'?: string;
}

/** The dock's transport, for other views to drive it (`controlRef`). */
export declare interface MediaPlaybackHandle {
    play(): void;
    pause(): void;
    toggle(): void;
    seek(seconds: number): void;
}

/** What the dock is doing, reported through `onStateChange`. */
export declare interface MediaPlaybackState {
    /** The current source's id, or null with nothing loaded. */
    sourceId: string | null;
    playing: boolean;
    /** Seconds into the current source. */
    time: number;
    /** The current source's length in seconds, 0 until known. */
    duration: number;
}

export declare function MediaPrecheckRow({ micOn, cameraOn, showCamera, permission, onToggleMic, onToggleCamera, onOpenSettings, testIdPrefix, settingsTestId, className, }: MediaPrecheckRowProps): JSX.Element;

export declare interface MediaPrecheckRowProps {
    micOn: boolean;
    cameraOn: boolean;
    /** Hide the camera toggle (an audio-only call). Default true. */
    showCamera?: boolean;
    /** One permission for both, or one per kind. */
    permission: MediaPermission | {
        microphone: MediaPermission;
        camera: MediaPermission;
    };
    onToggleMic: () => void;
    onToggleCamera: () => void;
    onOpenSettings: () => void;
    /** Prefix for the test ids: `<prefix>-mic`, `<prefix>-camera`, `<prefix>-settings`. Default `start-call-precheck`. */
    testIdPrefix?: string;
    /** Test id of the Settings link. Default `start-call-settings`. */
    settingsTestId?: string;
    className?: string;
}

/** The labelled (`labels="visible"`) button: 56px, label under the icon. */
export declare const MEETING_TOOLBAR_BUTTON = "relative inline-flex flex-col items-center justify-center rounded-md text-text-secondary transition-colors duration-100 hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent h-14 min-w-14 gap-0.5 px-2";

/** A plus in a square: Apps. */
export declare function MeetingAppsIcon({ size, ...rest }: IconProps): JSX.Element;

/** An open raised hand. */
export declare function MeetingHandIcon({ size, ...rest }: IconProps): JSX.Element;

/** A ruled page: meeting notes. */
export declare function MeetingNotesIcon({ size, ...rest }: IconProps): JSX.Element;

/** A smiling face: the React button. */
export declare function MeetingReactIcon({ size, ...rest }: IconProps): JSX.Element;

/** A ring around a dot: recording is on (the consent card). */
export declare function MeetingRecordingIcon({ size, ...rest }: IconProps): JSX.Element;

/** A room inside a room: breakout rooms. */
export declare function MeetingRoomsIcon({ size, ...rest }: IconProps): JSX.Element;

/** An arrow leaving a tray: Share (screen / content). */
export declare function MeetingShareIcon({ size, ...rest }: IconProps): JSX.Element;

/** A shield: meeting options / lobby settings. */
export declare function MeetingShieldIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function MeetingStatusCluster({ title, recording, startedAt, elapsedMs, onOpenOptions, optionsLabel, className, 'data-testid': testId, }: MeetingStatusClusterProps): JSX.Element;

export declare interface MeetingStatusClusterProps {
    /** Meeting title, when the bar carries it (the reference puts it in the window title). */
    title?: ReactNode;
    recording?: RecordingChipState;
    /** Epoch ms or ISO; the cluster ticks once a second. */
    startedAt?: number | string | null;
    /** Controlled elapsed time; wins over `startedAt`. */
    elapsedMs?: number | null;
    /** Shows the shield button (meeting options / lobby). */
    onOpenOptions?: () => void;
    optionsLabel?: string;
    className?: string;
    'data-testid'?: string;
}

export declare function MeetingToolbar({ start, items, media, moreSections, onLeave, leaveLabel, leaveMenu, compactBelow, compact, phoneBelow, phone: forcedPhone, labels, className, 'data-testid': testId, }: MeetingToolbarProps): JSX.Element;

export declare interface MeetingToolbarItem {
    /** Stable id; the button's testid is `meeting-toolbar-<id>`. */
    id: string;
    /** The accessible name and the hover tooltip (text under the icon with `labels="visible"`). */
    label: string;
    icon: ReactNode;
    onClick?: () => void;
    /** The pane this button opens is open (underlined, `aria-expanded`). */
    active?: boolean;
    /** A toggle that is on (hand raised): filled, `aria-pressed`. */
    pressed?: boolean;
    /** A number on the icon — the People count, your place in the hand queue. An inline badge by default; plain text with `labels="visible"`. */
    count?: number;
    /** An unread/attention badge on the icon — new chat messages. */
    badge?: number;
    disabled?: boolean;
    /** Why it is disabled; becomes the tooltip. */
    disabledReason?: string;
    /** `off` (camera/mic off) dims nothing but marks state for tests; `danger` reds the button. */
    tone?: 'default' | 'off' | 'danger';
    /** A split chevron with this menu (Camera ▾ devices). */
    menu?: DropdownMenuSection[];
    /** Accessible name of the chevron. Default `"<label> options"`. */
    menuLabel?: string;
    /** `secondary` folds into More when the bar is compact. Default `primary`. */
    priority?: 'primary' | 'secondary';
    /** Tooltip; defaults to the label. */
    title?: string;
    /**
     * An anchored panel this button opens, e.g. the reaction picker:
     * `popover: (close) => <ReactionPicker onReact={(e) => { send(e); close(); }} />`.
     * The button toggles it (`aria-haspopup="dialog"`, `aria-expanded`) and
     * `onClick` is not called. Since 2.463.0.
     */
    popover?: (close: () => void) => ReactNode;
    /** Accessible name of the panel. Default the label. */
    popoverLabel?: string;
    /** Default `bottom-start`; `bottom-end` for a button near the bar's right edge. */
    popoverPlacement?: InlinePopoverPlacement;
}

export declare interface MeetingToolbarProps {
    /** The status cluster: recording, elapsed time, meeting options. */
    start?: ReactNode;
    /** The meeting buttons, left to right. */
    items: MeetingToolbarItem[];
    /** Camera, Mic, Share — set apart by a divider. */
    media?: MeetingToolbarItem[];
    /** Extra More-menu sections (Settings, Record, Captions…). More appears when this or folded items exist. */
    moreSections?: DropdownMenuSection[];
    /**
     * Leave the call. Omit it when the bar sits above a call dock that already
     * has Leave (one Leave per screen): no Leave button, no divider before it,
     * and `leaveMenu` is ignored. Optional since 2.478.0.
     */
    onLeave?: () => void;
    /** Default "Leave". */
    leaveLabel?: string;
    /** A split chevron on Leave — e.g. "End meeting for everyone". */
    leaveMenu?: DropdownMenuSection[];
    /** Width (px) below which secondary items fold into More. Default 960. */
    compactBelow?: number;
    /** Force compact (tests, a known-narrow host); otherwise measured. */
    compact?: boolean;
    /** Width (px) below which the phone layout applies (phones and tablets in portrait). Default 820. Since 2.472.0. */
    phoneBelow?: number;
    /** Force the phone layout (tests, a known phone host); otherwise measured. */
    phone?: boolean;
    /**
     * `tooltip` (default since 2.480.0): small icon-only buttons, the label shown
     * as a tooltip on hover or focus and kept as the accessible name. `visible`:
     * the earlier 56px buttons with the label under the icon.
     */
    labels?: 'tooltip' | 'visible';
    className?: string;
    'data-testid'?: string;
}

/** A four-pane grid: the View (layout) button. */
export declare function MeetingViewIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function MicIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function MicOffIcon({ size, ...rest }: IconProps): JSX.Element;

/**
 * Map the legacy `minimized` boolean onto the canonical vocabulary.
 *
 *   minimized === true   → 'mini'
 *   minimized === false  → 'window'
 *
 * There is no legacy boolean for 'fullscreen' — <CallWidget> never had
 * one, which is exactly why the new prop exists.
 */
export declare function modeFromMinimized(minimized: boolean): CallWidgetMode;

/** A monitor: "present this document" / someone is presenting. */
export declare function MonitorIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function MoreHorizontalIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function MuteWhileTalkingToast({ show, label, }: MuteWhileTalkingToastProps): JSX.Element | null;

export declare interface MuteWhileTalkingToastProps {
    show: boolean;
    /** Optional label override. */
    label?: string;
}

export declare type NetworkQuality = 'good' | 'medium' | 'poor' | 'dead';

export declare function NetworkQualityBadge({ quality, label, className, style }: NetworkQualityBadgeProps): JSX.Element;

export declare interface NetworkQualityBadgeProps {
    quality: NetworkQuality;
    /**
     * The visible word in place of the default grade ("Good", "Fair", "Poor",
     * "No Connection"); e.g. "No data" when `dead` means no media is flowing
     * rather than no connection.
     */
    label?: string;
    /**
     * Positioning / spacing classes from the caller. Prefer this over `style`:
     * the badge is normally docked into a corner of the video stage, and with
     * no className seam callers had to reach for an inline style (banned in
     * demos and stories). Composed through `cn()`, so a caller class wins.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
}

/** Raised hands first in queue order; a stable sort, so ties keep the caller's order. */
export declare function orderRosterByHands(participants: readonly RosterParticipant[]): RosterParticipant[];

export declare interface Participant {
    id: string;
    displayName: string;
    avatarUrl?: string;
    isSpeaking?: boolean;
    isMuted?: boolean;
    isLocal?: boolean;
    /** Less than full access: `view-only` marks the tile (see ParticipantTile). */
    access?: ParticipantAccess;
    videoElement?: ReactNode;
}

/** A participant's standing when it is less than full access. Absent: may publish. */
export declare type ParticipantAccess = 'view-only';

export declare function ParticipantAccessBadge({ access, tone, size, iconOnly, label: labelOverride, className, 'data-testid': testId, }: ParticipantAccessBadgeProps): JSX.Element | null;

export declare interface ParticipantAccessBadgeProps {
    /** The standing to show. Absent / null renders nothing. */
    access: ParticipantAccess | null | undefined;
    /** `chip` (default): for light surfaces. `overlay`: on a video tile or dark call chrome. */
    tone?: 'chip' | 'overlay';
    size?: 'sm' | 'md';
    /**
     * Draw the eye alone (a tile's name strip, an avatar corner): the label is
     * then its accessible name and tooltip. Default false: eye and label.
     */
    iconOnly?: boolean;
    /** Replaces the visible label (e.g. a translation). The description stays the tooltip. */
    label?: string;
    className?: string;
    'data-testid'?: string;
}

export declare interface ParticipantAccessInfo {
    /** Short visible label: "View only". */
    label: string;
    /** One sentence for a tooltip or screen reader: what the standing means. */
    description: string;
}

/** The label and description for a standing, or null for full access. */
export declare function participantAccessInfo(access: ParticipantAccess | null | undefined): ParticipantAccessInfo | null;

/**
 * Single-participant tile used in `VideoGrid` and `HangoutLayout`. Pure
 * presentational — no media wiring, no signaling — caller owns the `<video>`
 * element via `videoElement` and the speaking/mute booleans.
 *
 * The speaking border is intentionally just a border (no reflow): per industry
 * convention (Meet/Teams/Zoom), reflowing tiles on speaker change is jarring;
 * a green border is the agreed-on cue.
 */
export declare function ParticipantTile({ id, displayName, avatarUrl, portraitUrl, roleLine, generatedVoice, simulated, isSpeaking, isMuted, handRaised, highlight, access, isLocal, isSpotlight, videoElement, onClick, fillParent, className, style, }: ParticipantTileProps): JSX.Element;

export declare interface ParticipantTileProps {
    /** Unique identifier for keying / pin actions. */
    id: string;
    /** Name shown in the bottom badge. */
    displayName: string;
    /** Optional avatar URL — used as fallback when no videoElement is provided. */
    avatarUrl?: string;
    /** A still that fills the tile, edge to edge, while there is no `videoElement`. Wins over `avatarUrl`. */
    portraitUrl?: string;
    /** A second line under the name: "Program lead". */
    roleLine?: string;
    /** The voice is made by software: a "Generated voice" mark in the name badge. */
    generatedVoice?: boolean;
    /** A simulated person: "Simulated" in the tile's corner, in place of the voice's mark. Since 2.576.0. */
    simulated?: boolean;
    /** Whether to render with a speaking-indicator green border + corner dot. */
    isSpeaking?: boolean;
    /** Whether to overlay a muted-mic glyph in the badge. */
    isMuted?: boolean;
    /** Raised hand: `true`, or the 1-based queue position (shown as "✋ 2" in the name chip). Since 2.458.0. */
    handRaised?: boolean | number;
    /** A ring on the tile (blue, over the speaking border) and its words, e.g. "Talking to Milo". Since 2.542.0. */
    highlight?: TileHighlight;
    /**
     * Less than full access: `view-only` draws an eye in the name chip, named
     * "View only" for screen readers, and stamps `data-access`. Absent: nothing.
     */
    access?: ParticipantAccess;
    /** Whether this tile represents the local user — replaces the displayName label with "You". */
    isLocal?: boolean;
    /** When true, applies the "main / spotlight" emphasis style (larger border, taller aspect). */
    isSpotlight?: boolean;
    /** A pre-rendered media element (a `<video>` typically) — the consumer manages srcObject. */
    videoElement?: ReactNode;
    /** Click handler — used by HangoutLayout for pin / spotlight selection. */
    onClick?: () => void;
    /** When true, the tile fills its parent (`w-full h-full`) instead of
     *  enforcing its own `aspect-video`. Used by ExpandableCallWidget's
     *  docked + fullscreen modes where the parent owns dimensions. */
    fillParent?: boolean;
    /** Escape hatches. */
    className?: string;
    style?: CSSProperties;
}

/**
 * useActiveSpeaker — detects the loudest currently-speaking participant
 * via Web Audio API analysis of each MediaStream.
 *
 * Wave 7 refactor: previously created one `AudioContext` per
 * participant, which (a) Chrome warns about past 6 contexts and (b)
 * hits a hard browser limit around 25. Now uses a SINGLE shared
 * AudioContext + per-participant `MediaStreamAudioSourceNode →
 * AnalyserNode`. Drops N contexts → 1 with no semantic change.
 *
 * Hold (2.407.7): with several people talking at once the loudest voice
 * changes on nearly every poll, so the speaking ring used to jump every
 * 200 ms. The active speaker now changes only when a DIFFERENT participant
 * has been the loudest on every poll for at least `holdMs` (default 600)
 * and, on each of those polls, louder than the current speaker by more than
 * `marginDb` (default 3). Silence is held the same way: the ring clears once
 * nobody has been above `threshold` for `holdMs`. The first speaker after
 * silence takes the ring at once. `holdMs: 0` is the old behaviour — the
 * loudest voice on every poll.
 */
declare interface ParticipantWithStreams {
    participantId: string;
    streams: MediaStream[];
}

export declare function PauseIcon({ size, ...rest }: IconProps): JSX.Element;

/**
 * Modes that survive a reload. Canonical vocabulary ('window', not the
 * pre-2.106 'docked') — see ./callWidgetMode. The value written to
 * localStorage keeps the LEGACY spelling so a rollback to an older build
 * still reads back the window state it wrote; the translation happens at
 * the storage boundary only.
 */
export declare type PersistedWidgetMode = 'mini' | 'window';

export declare interface PersistedWidgetState {
    mode: PersistedWidgetMode;
    x: number;
    y: number;
    width: number;
    height: number;
}

/** A phone handset: a call, ringing or in progress. */
export declare function PhoneCallIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function PhoneOffIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function PiPButton({ getVideoElement, className, title, }: PiPButtonProps): JSX.Element;

export declare interface PiPButtonProps {
    /** Callback to obtain the `<video>` element to enter PiP with. */
    getVideoElement: () => HTMLVideoElement | null;
    className?: string;
    title?: string;
}

export declare function PlaybackReactionsLayer({ reactions, currentTimeMs, className, }: PlaybackReactionsLayerProps): JSX.Element;

export declare interface PlaybackReactionsLayerProps {
    reactions: TimedReaction[];
    /** Current playhead position in ms (player timeupdate). */
    currentTimeMs: number;
    className?: string;
}

export declare interface PlaybackSource {
    /** Stable identity, including a revision when the bytes change. */
    id: string;
    src: string;
    kind: 'audio' | 'video';
    title: string;
    subtitle?: string;
}

export declare type PlayerPhase = 'idle' | 'connecting' | 'buffering' | 'playing' | 'error';

export declare function PlayIcon({ size, ...rest }: IconProps): JSX.Element;

/** Arrow leaving a box: "take this out of here" (pop out of a dock). */
export declare function PopOutIcon({ size, ...rest }: IconProps): JSX.Element;

declare interface PreJoinLocalIdentity {
    /** Display name shown on the avatar tile when the camera is off. */
    displayName: string;
    /** Optional avatar image URL. Falls back to initials if absent. */
    avatarSrc?: string;
}

export declare type PreJoinPermission = 'pending' | 'granted' | 'denied' | 'blocked' | 'no-device' | 'unavailable';

export declare type PreJoinReadyState = 'empty' | 'pending' | 'ready';

export declare interface PreJoinRosterEntry {
    participantId: string;
    /** True when this participant's transport is DTLS-connected and they're
     *  consumable. False = they're publishing but still mid-handshake. */
    ready: boolean;
    /** Optional display name override. Falls back to participantId.slice(0, 8). */
    displayName?: string;
    /** Optional kinds list (e.g. ['audio', 'video']). Currently informational. */
    kinds?: string[];
}

export declare interface PriorityFitItem {
    id: string;
    /** Measured width in px; 0 means the item draws nothing and takes no part. */
    width: number;
    /** Higher stays on the row longer. */
    priority: number;
    /** False: never leaves the row. */
    collapsible: boolean;
}

export declare function RaisedHandBadge({ raised, tone, size, className, 'data-testid': testId }: RaisedHandBadgeProps): JSX.Element | null;

export declare interface RaisedHandBadgeProps {
    /** `true`, or the 1-based queue position. Falsy renders nothing. */
    raised: boolean | number | null | undefined;
    /** `chip` (default): warning pill for light surfaces. `overlay`: for a dark video tile. */
    tone?: 'chip' | 'overlay';
    size?: 'sm' | 'md';
    className?: string;
    'data-testid'?: string;
}

export declare function raisedHandLabel(raised: boolean | number | null | undefined): string | null;

export declare interface Reaction {
    id: string;
    emoji: string;
    userId?: string;
    displayName?: string;
}

/** Testid-safe name for a reaction emoji: 'heart', 'thumbs-up', … for the
 *  default set, hyphen-joined hex codepoints for anything else. Exported so
 *  consumers can build `reaction-option-${reactionEmojiName(e)}` selectors. */
export declare function reactionEmojiName(emoji: string): string;

export declare function ReactionOverlay({ reactions, className, style }: ReactionOverlayProps): JSX.Element;

export declare interface ReactionOverlayProps {
    reactions: Reaction[];
    /**
     * Positioning / sizing classes from the caller. Prefer this over `style`:
     * the overlay is `absolute inset-0` by default, and callers wanting to
     * scope it to a sub-region had no seam but an inline style (banned in
     * demos and stories). Composed through `cn()`, so a caller class wins.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
}

export declare function ReactionPicker({ onReact, emojis, className, style, tone }: ReactionPickerProps): JSX.Element;

/**
 * Icon trigger + popover pairing of ReactionPicker, sized to sit in a call
 * control row next to CallControls' 36px round buttons.
 *
 * The popover is positioned `absolute` against the wrapper — NEVER
 * `position: fixed` — because CallWidget applies a CSS transform to its
 * root, which makes transformed ancestors the containing block for fixed
 * children. Absolute-in-relative keeps the popover anchored to the button
 * in both the docked and expanded layouts.
 */
export declare function ReactionPickerButton({ onReact, emojis, closeOnReact, align, disabled, tone, className, }: ReactionPickerButtonProps): JSX.Element;

export declare interface ReactionPickerButtonProps {
    onReact: (emoji: string) => void;
    emojis?: string[];
    /** Close the popover after an emoji is picked. Default true. */
    closeOnReact?: boolean;
    /** Horizontal anchoring of the popover relative to the trigger. Default
     *  'center'. Use 'right' when the button sits near the widget's right
     *  edge (docked CallWidget) so the row doesn't overflow the clip rect. */
    align?: 'center' | 'left' | 'right';
    /** Dims the trigger and blocks opening — e.g. while the send path
     *  is unavailable. */
    disabled?: boolean;
    /**
     * `chrome` (default): the round translucent trigger of the dark call
     * control row. `surface`: an outline button that follows the page theme,
     * 32px like `CallDock`'s header controls — for the in-call shelf.
     */
    tone?: 'chrome' | 'surface';
    className?: string;
}

export declare interface ReactionPickerProps {
    onReact: (emoji: string) => void;
    emojis?: string[];
    /**
     * Positioning / spacing classes from the caller. Prefer this over `style`:
     * the picker is usually floated over a call stage, which previously
     * required an inline style (banned in demos and stories). Composed
     * through `cn()`, so a caller class wins.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
    /**
     * `chrome` (default): its own dark pill, for a call stage. `surface`: no
     * background of its own and theme-following hovers, for a light panel that
     * already frames it (the meeting toolbar's React popover). Since 2.465.0.
     */
    tone?: 'chrome' | 'surface';
}

export declare function ReconnectingBanner({ show, label }: ReconnectingBannerProps): JSX.Element | null;

export declare interface ReconnectingBannerProps {
    show: boolean;
    /** Optional label override. Default: "Reconnecting…". */
    label?: string;
}

export declare const RECORDING_CHIP_TITLES: {
    readonly active: "Recording — saved to /recordings when the call ends";
    readonly armed: "Recording armed — will start once the call is under way";
};

export declare const RECORDING_CONSENT_TITLES: Record<RecordingConsentKind, string>;

export declare function RecordingChip({ armed, active, titles, className, 'data-testid': testId, }: RecordingChipProps): JSX.Element | null;

export declare interface RecordingChipProps extends RecordingChipState {
    /** Overrides the default hover copy for each state. */
    titles?: Partial<Record<'armed' | 'active', string>>;
    className?: string;
    'data-testid'?: string;
}

export declare interface RecordingChipState {
    /** Recording is on for this call — it will record, or is recording. */
    armed: boolean;
    /** Bytes are being written right now. Implies armed. */
    active: boolean;
}

export declare type RecordingConsentKind = 'recording' | 'transcription' | 'both';

export declare function RecordingConsentNotice({ open, kind, startedBy, privacyHref, privacyLabel, onDismiss, title: titleOverride, description, acknowledgeLabel, onAcknowledge, secondaryLabel, onSecondary, placement, className, 'data-testid': testId, }: RecordingConsentNoticeProps): JSX.Element | null;

export declare interface RecordingConsentNoticeProps {
    open: boolean;
    kind: RecordingConsentKind;
    /** Who started it. Omitted: the sentence says "Started." without a name. */
    startedBy?: string;
    privacyHref?: string;
    privacyLabel?: string;
    /** Called by the close mark. Optional for `placement="indicator"`, which has none. */
    onDismiss?: () => void;
    /** Replaces the fixed heading ("Recording", "Transcription"...). */
    title?: string;
    /** Replaces the fixed sentence ("Started by X. By attending ..."). */
    description?: ReactNode;
    /** A primary action beside the sentence; shown when `onAcknowledge` is given. */
    acknowledgeLabel?: string;
    onAcknowledge?: () => void;
    /** A second, quieter action; shown when `onSecondary` and a label are given. */
    secondaryLabel?: string;
    onSecondary?: () => void;
    /**
     * `overlay` (default) floats over the stage; `inline` sits in the flow;
     * `line` is one compact text line (a red dot, "Recording · by attending you
     * agree to be included", the dismiss inline) that truncates rather than
     * wraps, for a call's stage header row (2.480.2).
     *
     * `indicator` (2.529.0) takes no line of its own: a small red recording dot
     * for a call's meta line ("3 people · 00:53 ●"), focusable, whose tooltip
     * and accessible name carry the whole sentence ("Recording. By attending
     * you agree to be included."). It announces that sentence once, politely,
     * when it first shows. It has no close mark and no actions — it is the
     * recording's state, shown while the recording lasts — so `onDismiss`,
     * `onAcknowledge`, `onSecondary` and `privacyHref` are not drawn.
     */
    placement?: 'overlay' | 'inline' | 'line' | 'indicator';
    className?: string;
    'data-testid'?: string;
}

export declare type RecordingExpiryChoice = '30d' | '90d' | '365d' | 'never' | 'custom';

export declare function RecordingExpiryDialog({ open, expiresAt, onSave, onClose, title, 'data-testid': testId, }: RecordingExpiryDialogProps): JSX.Element;

export declare interface RecordingExpiryDialogProps {
    open: boolean;
    /** ISO, or null when the recording does not expire. */
    expiresAt: string | null | undefined;
    /** Resolves when the server has the new value; rejects with a reason to show. */
    onSave: (expiresAt: string | null) => Promise<void> | void;
    onClose: () => void;
    title?: string;
    'data-testid'?: string;
}

export declare function RecordingList({ recordings, selectedId, onSelect, loading, emptyState, renderActions, className, }: RecordingListProps): JSX.Element;

export declare interface RecordingListItem {
    id: string;
    startIso: string;
    endIso: string;
    durationSec: number;
    participantCount?: number;
    thumbnailUrl?: string;
    /** Optional human label — e.g. "Hank & Alice" or "Global hangout". */
    label?: string;
    /** Defaults to 'ready'. Forwarded to RecordingRow. */
    status?: RecordingStatus;
}

export declare interface RecordingListProps {
    recordings: RecordingListItem[];
    selectedId?: string;
    onSelect: (id: string) => void;
    loading?: boolean;
    emptyState?: ReactNode;
    /** Render a per-row actions slot (e.g. download/share buttons). */
    renderActions?: (item: RecordingListItem) => ReactNode;
    className?: string;
}

export declare function RecordingPlayer({ playlistUrl, poster, autoPlay, muted, onLoadedMetadata, onTimeUpdate, onError, hideDownload, className, startAt, ref, }: RecordingPlayerProps): JSX.Element;

/**
 * Imperative control of a `RecordingPlayer`, through `ref` (2.534.0): for a
 * page that ties something else to the recording's clock (a code playback, a
 * transcript, a list of markers) and moves the recording from it.
 */
export declare interface RecordingPlayerHandle {
    /**
     * Move to `seconds`, clamped to 0 and the duration. Works the same for HLS
     * and progressive sources. Called before the metadata has loaded, the time
     * is remembered and applied when it loads (and wins over `startAt`).
     */
    seek(seconds: number): void;
    play(): void;
    pause(): void;
    /** Where playback is, in seconds; before the metadata loads, a remembered seek (or 0). */
    readonly currentTime: number;
}

export declare interface RecordingPlayerProps {
    playlistUrl: string | null;
    /**
     * Start at this many seconds (2.534.0), applied once when the metadata of
     * each source has loaded, clamped to the duration. A later `seek` moves on
     * from it as usual.
     */
    startAt?: number;
    /** Imperative `seek` / `play` / `pause` / `currentTime` (2.534.0). */
    ref?: Ref<RecordingPlayerHandle>;
    poster?: string;
    autoPlay?: boolean;
    muted?: boolean;
    onLoadedMetadata?: (durationSec: number) => void;
    onTimeUpdate?: (currentTime: number, duration: number) => void;
    onError?: (err: Error) => void;
    /** Hide the download button (private channels). Default false. */
    hideDownload?: boolean;
    className?: string;
}

export declare function RecordingRow({ id, startIso, durationSec, participantCount, thumbnailUrl, label, status, selected, onClick, actions, className, }: RecordingRowProps): JSX.Element;

export declare interface RecordingRowProps {
    id: string;
    startIso: string;
    endIso?: string;
    durationSec: number;
    participantCount?: number;
    thumbnailUrl?: string;
    /** Optional human label — e.g. "Hank & Alice" or "Global hangout". */
    label?: string;
    /** Defaults to 'ready'. 'processing' shows a spinner badge; 'failed' shows an error badge. */
    status?: RecordingStatus;
    selected?: boolean;
    onClick?: (id: string) => void;
    /** Slot rendered in the row footer (e.g. a download or share button). */
    actions?: ReactNode;
    className?: string;
}

export declare type RecordingStatus = 'ready' | 'processing' | 'failed';

export declare function RemoteTileSlot({ stream, displayName, cameraOn, avatarSize, }: RemoteTileSlotProps): JSX.Element;

export declare interface RemoteTileSlotProps {
    stream: MediaStream | undefined;
    displayName: string;
    /** Camera enabled by sender. False → show avatar even if a stream exists. */
    cameraOn: boolean;
    /** Avatar size when fallback renders. Default 96. */
    avatarSize?: number;
}

/** What a choice means as an instant: end of that day in local time. */
export declare function resolveExpiryChoice(choice: RecordingExpiryChoice, customDate: string, now?: number): string | null | undefined;

export declare interface ReviewDocumentItem {
    id: string;
    title: string;
    subline?: ReactNode;
    /** Accent sublines ("Presenting · Alice") vs tertiary ("Up next"). Default: accent when `selected`. */
    sublineTone?: 'accent' | 'muted';
    selected?: boolean;
    /** Default true. The document a call starts from is not removable. */
    removable?: boolean;
    icon?: ReactNode;
}

export declare function ReviewDocumentList({ items, trailing, onRemove, onOpen, onSelect, onReorder, emptyLabel, className, 'data-testid': testId, rowTestIdPrefix, }: ReviewDocumentListProps): JSX.Element;

export declare interface ReviewDocumentListProps {
    items: ReviewDocumentItem[];
    trailing: 'remove' | 'open';
    onRemove?: (id: string) => void;
    onOpen?: (id: string) => void;
    onSelect?: (id: string) => void;
    /** Drag-reorder: the id moved and its new index. */
    onReorder?: (id: string, index: number) => void;
    emptyLabel?: string;
    className?: string;
    /** Test id of the list; rows are `<rowTestIdPrefix>-<id>`. */
    'data-testid'?: string;
    /** Default `call-document` (so rows read `call-document-<id>`). */
    rowTestIdPrefix?: string;
}

/**
 * An entry in the roster that is NOT a media participant: an assistant, a
 * recorder, a bot. Drawn after the people with a square (not round) mark so
 * it never reads as a person, never as a video tile, and never counted unless
 * `countExtraEntries` is set (2.526.0).
 */
export declare interface RosterExtraEntry {
    id: string;
    name: string;
    /** Small kind label beside the name, e.g. "Assistant". */
    label?: string;
    /** Status text under the name, e.g. "listening". */
    status?: string;
    /** The mark. Default: the bot glyph. */
    icon?: ReactNode;
}

export declare function RosterPanel({ participants, activeSpeakerId, onParticipantClick, count, title, footer, tone, raisedHandsFirst, onLowerHand, onLowerAllHands, rowMenu, rowMenuLabel, accessBadge, extraEntries, countExtraEntries, className, }: RosterPanelProps): JSX.Element;

export declare interface RosterPanelProps {
    participants: RosterParticipant[];
    activeSpeakerId?: string | null;
    /** Click handler per row — e.g. promote to spotlight. */
    onParticipantClick?: (id: string) => void;
    /** Total-participants count shown in header. Defaults to participants.length. */
    count?: number;
    /** Optional header — e.g. "In this call". Default "Participants". */
    title?: string;
    /** Optional footer — e.g. an "+ Add" button. */
    footer?: ReactNode;
    /** 'dark' renders on black call chrome (the shipped token palette is
     *  light-only, so the default is a white slab inside the dark call
     *  widget — 2026-08-25 audit P0-3). */
    tone?: 'light' | 'dark';
    /**
     * Put raised hands at the top in queue order (numbered positions first,
     * then unnumbered hands), everyone else after in the given order. Default
     * false: the list keeps the caller's order.
     */
    raisedHandsFirst?: boolean;
    /** Organizer: lower one person's hand. Shown as Lower on rows with a hand up. */
    onLowerHand?: (id: string) => void;
    /** Organizer: lower every hand. Shown in the header while any hand is up. */
    onLowerAllHands?: () => void;
    /**
     * The row's ⋯ menu — "Make view-only", "Remove from call". Return `null` or
     * an empty array for a row that has none; with no `rowMenu` no row has a
     * menu button. Same contract as TreeView's and PipelinesListView's `rowMenu`.
     */
    rowMenu?: (participant: RosterParticipant) => DropdownMenuSection[] | null | undefined;
    /** Accessible name of each row's menu button. Default `Actions for <displayName>`. */
    rowMenuLabel?: (participant: RosterParticipant) => string;
    /**
     * How a row draws its access chip. `auto` (default): the eye and "View
     * only", collapsing to the eye alone whenever the label would cut the
     * person's name (measured per row, so a narrow panel or a long name both
     * fold it). `label`: always the eye and the label. `icon`: always the eye
     * alone. The collapsed eye keeps "View only" as its accessible name.
     */
    accessBadge?: 'auto' | 'label' | 'icon';
    /** Non-media entries listed after the people (an assistant, a recorder). */
    extraEntries?: RosterExtraEntry[];
    /** Add `extraEntries.length` to the header count when `count` is not given. Default false. */
    countExtraEntries?: boolean;
    className?: string;
}

export declare interface RosterParticipant {
    id: string;
    displayName: string;
    avatarUrl?: string;
    isMuted?: boolean;
    isLocal?: boolean;
    isScreenSharing?: boolean;
    /** `true`, or the 1-based queue position (shown beside the hand since 2.458.0). */
    handRaised?: boolean | number;
    /** Less than full access, shown as a chip in the row: `view-only` (may not publish). Absent: no chip. */
    access?: ParticipantAccess;
}

export declare function ScreenShareIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function ScreenShareOffIcon({ size, ...rest }: IconProps): JSX.Element;

/** A cog: "device settings" — which microphone, speaker and camera this call uses. */
export declare function SettingsGearIcon({ size, ...rest }: IconProps): JSX.Element;

/** Sparkles / magic-wand glyph — the media-effects affordance. Pair with
 *  CircularIconToggle in MediaControlsBar's `extras` slot to open a
 *  MediaEffectsTray. */
export declare function SparklesIcon({ size, ...rest }: IconProps): JSX.Element;

/** A speaker with sound waves: output volume / "Test sound". */
export declare function SpeakerIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function SpeechBubble({ name, role, text, file, anchor, side, whole, onOpen, openLabel, onClose, onHold, className, 'data-testid': testId }: SpeechBubbleProps): ReactPortal;

export declare interface SpeechBubbleProps {
    /** Who says it. */
    name: string;
    /** What they are, after the name: "Tester". Since 2.576.0. */
    role?: string;
    /** The words. */
    text: string;
    /** Something they sent with it. */
    file?: {
        title: string;
        onOpen: () => void;
        testId?: string;
    };
    /**
     * The picture it belongs to, asked for again as the page moves (a dragged
     * group, a resize). Null: the bubble stands in the page's top right corner.
     */
    anchor: () => Element | null;
    /** `below` (default) the picture, `above` it (below where there is no room), or `beside` it, on the side with the room. */
    side?: 'below' | 'above' | 'beside';
    /** Every word, on as many lines as it takes: for a question somebody has to answer. Default: four lines. */
    whole?: boolean;
    /** A press on the words: the whole conversation. */
    onOpen?: () => void;
    openLabel?: string;
    onClose: () => void;
    /** The pointer came onto the bubble, or left it. */
    onHold?: (held: boolean) => void;
    className?: string;
    'data-testid'?: string;
}

/**
 * RM sprite labels carry their emoji ("🕶️ Sunglasses"). Split it off so the
 * grid shows the glyph in the tile and the words underneath, as the mockup
 * does. A label without a leading emoji keeps its whole text.
 */
export declare function splitEffectLabel(label: string): {
    glyph: string | null;
    text: string;
};

export declare function SpokenCaption({ speaker, mark, kind, speaking, text, holdMs, onExpire, className, 'data-testid': testId, }: SpokenCaptionProps): JSX.Element;

export declare interface SpokenCaptionProps {
    speaker: string;
    /** An `AssistantMark` or avatar shown beside the name. */
    mark?: ReactNode;
    /** `question` is tinted and carries a "Question" chip. @default 'said' */
    kind?: 'question' | 'said';
    /** Shows a "Speaking" chip while the line is still being spoken. */
    speaking?: boolean;
    text: string;
    /** Milliseconds after the last text change before `onExpire` fires. */
    holdMs?: number;
    onExpire?: () => void;
    className?: string;
    'data-testid'?: string;
}

/**
 * Whether the LIVE badge may be lit.
 *
 * The badge is the caller's claim ANDed with what the player managed to do —
 * on the HLS path a caller typically knows only that it composed a playlist
 * URL, which is string concatenation, not a broadcast. `buffering` counts: a
 * momentary rebuffer at the live edge is still live. `stalled` does NOT: a
 * frame that has not moved in eight seconds is a picture of the past, and
 * calling it live is the most confident lie this component can tell.
 *
 * `idle` counts because the caller's claim is all anyone has yet and nothing
 * contradicts it; once the grace period turns that into `not-started`, the
 * badge goes out.
 */
export declare function stagePhaseIsLive(phase: StreamStagePhase): boolean;

/**
 * Whether the stage is showing a picture the viewer can trust as CURRENT.
 * Everything else — connecting, buffering, stalled, error, empty — wants some
 * words over it rather than a bare frame.
 */
export declare function stagePhaseIsShowingLiveMedia(phase: StreamStagePhase): boolean;

export declare function StartCallDrawer({ open, onClose, title, onTitleChange, media, onMediaChange, documents, onManageAccess, people, message, onMessageChange, messageMaxLength, ring, onRingChange, precheck, selectedCount, onCopyLink, onStart, starting, startDisabledReason, error, width, docked, className, 'data-testid': testId, }: StartCallDrawerProps): JSX.Element;

export declare interface StartCallDrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    onTitleChange: (t: string) => void;
    media: 'video' | 'audio';
    onMediaChange: (m: 'video' | 'audio') => void;
    documents: Omit<ReviewDocumentListProps, 'trailing'> & {
        onAdd: () => void;
    };
    onManageAccess: () => void;
    people: StartCallPeople;
    message: string;
    onMessageChange: (m: string) => void;
    /** Max message length. Default 280. */
    messageMaxLength?: number;
    ring: boolean;
    onRingChange: (r: boolean) => void;
    /** `showCamera` is derived from `media` unless given. */
    precheck: Omit<MediaPrecheckRowProps, 'showCamera'> & {
        showCamera?: boolean;
    };
    selectedCount: number;
    onCopyLink: () => void;
    onStart: () => void;
    starting?: boolean;
    /** Disables Start call with this as the button's title. */
    startDisabledReason?: string;
    error?: {
        message: string;
        onRetry: () => void;
    };
    /** Floating width in px. Docked (default), the drawer fills its column. */
    width?: number;
    docked?: boolean;
    className?: string;
    'data-testid'?: string;
}

export declare interface StartCallPeople {
    /** The search box. Typing filters `collaborators.rows` (the host's job). */
    query: string;
    onQueryChange: (q: string) => void;
    placeholder?: string;
    /** One chip per selected person, in selection order. */
    chips: {
        userId: string;
        name: string;
    }[];
    onRemoveChip: (userId: string) => void;
    collaborators: CollaboratorCheckListProps;
}

export declare function StatsCard({ metrics, className, style }: StatsCardProps): JSX.Element;

export declare interface StatsCardProps {
    metrics: StreamMetrics | null;
    /**
     * Sizing / positioning classes from the caller. Prefer this over `style`:
     * the card has no intrinsic width, so every consumer was wrapping it in a
     * `<div>` purely to size it — inline styles are banned in demos and
     * stories. Applied to BOTH the empty and populated states, and composed
     * through `cn()` so a caller class wins.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
}

export declare function StatusStrip({ phase, bitrateBps, viewerCount, duration, className, style }: StatusStripProps): JSX.Element;

export declare interface StatusStripProps {
    phase: PlayerPhase | 'live' | 'reconnecting';
    bitrateBps?: number;
    viewerCount?: number;
    duration?: number;
    /**
     * Sizing / positioning classes from the caller. Prefer this over `style`:
     * overlaying the strip on a player or widening it previously needed a
     * wrapper `<div>`, because inline styles are banned in demos and stories.
     * Composed through `cn()`, so a caller class wins.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
}

export declare function StreamAudioOnly({ name, avatarUrl, level, active, muted, hint, className, 'data-testid': testId, }: StreamAudioOnlyProps): JSX.Element;

export declare interface StreamAudioOnlyProps {
    /** Who is talking. Renders an avatar and a name when known. */
    name?: string;
    /** Profile image for the speaker; falls back to initials. */
    avatarUrl?: string;
    /**
     * Measured loudness, 0..1, or null when it cannot be measured. Null is not
     * silence — see the file header.
     */
    level?: number | null;
    /** Whether audio is actually reaching the viewer (playing AND not muted). */
    active?: boolean;
    /** Muted gets its own wording: the fix is one click away and worth naming. */
    muted?: boolean;
    /** Replaces the default explanation line. */
    hint?: string;
    className?: string;
    'data-testid'?: string;
}

export declare interface StreamChatMessage {
    id: string;
    /** Who sent it. */
    displayName: string;
    /** The message body. */
    content: string;
    /** ISO timestamp, rendered as HH:MM. */
    timestamp?: string;
}

export declare function StreamChatTicker({ messages, visibleCount, rotateMs, window: windowSize, className, 'data-testid': testId, }: StreamChatTickerProps): JSX.Element | null;

export declare interface StreamChatTickerProps {
    messages: readonly StreamChatMessage[];
    /** How many messages are on screen at once. */
    visibleCount?: number;
    /** Rotation interval in ms. 0 disables rotation and pins the newest. */
    rotateMs?: number;
    /**
     * How many recent messages the ticker may cycle through.
     *
     * Without a cap, a long call's history keeps growing and the rotation takes
     * minutes to come back around to anything current — a "live" ticker showing
     * a message from twenty minutes ago is worse than showing none.
     */
    window?: number;
    className?: string;
    'data-testid'?: string;
}

/**
 * Companion utility: returns true when the stream has at least one
 * paintable video track (live + enabled + not muted). Pair with
 * useTrackStateBump in the same component so the boolean re-derives on
 * every track transition.
 */
export declare function streamHasUsableVideo(stream: MediaStream | undefined | null): boolean;

/**
 * A stream with audio and no usable picture.
 *
 * NOT the same as a stream with nothing in it: a MediaStream with no tracks at
 * all is a failure, and putting a friendly "Audio only" card over it would be
 * the same category of lie as the black rectangle it replaced. Exported
 * because a host that already knows its publisher's shape can pass `audioOnly`
 * directly instead of re-deriving this.
 */
export declare function streamIsAudioOnly(stream: MediaStream | null | undefined): boolean;

export declare interface StreamMetrics {
    bitrateBps: number;
    fps: number;
    resolution: {
        width: number;
        height: number;
    };
    packetsLost: number;
    jitter?: number;
}

export declare function StreamStage({ stream, playlistUrl, onPlaybackError, onRetry, title, viewerCount, live, audioOnly: audioOnlyProp, speakerName, speakerAvatarUrl, notStartedLabel, endedLabel, stallAfterMs, chatMessages, chatVisibleCount, chatRotateMs, muted: mutedInitial, allowFullscreen, showLatency, controls, placeholder, className, 'data-testid': testId, }: StreamStageProps): JSX.Element;

export declare type StreamStagePhase = 
/** No source yet, still inside the grace period. A normal pre-broadcast state. */
'idle'
/** No source, and long enough that promising one would be a lie. */
| 'not-started'
/** Had a source; it went away. The opposite message from `not-started`. */
| 'ended'
/** Source attached, no frame yet. */
| 'connecting'
/** Frames advancing. */
| 'playing'
/** Briefly out of data. Still live. */
| 'buffering'
/** Out of data long enough that the picture is a lie about the present. */
| 'stalled'
/** Unplayable. */
| 'error';

export declare function streamStagePhase({ hasStream, hasPlaylist, hadSource, graceExpired, streamHasTracks, hls, }: StreamStagePhaseInput): StreamStagePhase;

export declare interface StreamStagePhaseInput {
    hasStream: boolean;
    /**
     * Whether that MediaStream actually carries anything. `null` means the
     * caller could not tell (a stand-in object, a stream without `getTracks`).
     *
     * WHEP hands over a stream BEFORE its tracks arrive — `addtrack` fires
     * later — so an empty one is a subscription still being set up, or one that
     * never will be. Either way it is not a picture, and calling it `playing`
     * puts a LIVE badge over a black rectangle: the realtime spelling of the
     * same lie the HLS path had.
     */
    streamHasTracks?: boolean | null;
    hasPlaylist: boolean;
    /** Whether this mount has EVER held a source. Distinguishes ended from not-started. */
    hadSource: boolean;
    /** Whether the stage has waited longer than it is willing to promise. */
    graceExpired: boolean;
    /**
     * What the HLS player reports. `phase` is preferred; `error`/`loading` are
     * the fallback so a caller (or a test double) that only has the old two-flag
     * shape still resolves to the same answer.
     */
    hls?: {
        phase?: HlsPhase;
        error?: string | null;
        loading?: boolean;
    };
}

export declare interface StreamStageProps {
    /**
     * The live stream, realtime transport. Null renders the placeholder — a
     * stage with no stream is the normal state before a broadcast starts, not
     * an error.
     */
    stream?: MediaStream | null;
    /**
     * The live stream, near-realtime transport: an HLS playlist URL, typically
     * from `useLVSLiveHls`. Used when `stream` is absent.
     */
    playlistUrl?: string | null;
    /** Surfaced when HLS cannot play — an unsupported browser, a dead playlist. */
    onPlaybackError?: (err: Error) => void;
    /**
     * Called by the "Try again" control, in addition to the stage's own retry.
     * Use it when recovery needs something the stage cannot do — re-issuing a
     * signed playlist URL, re-subscribing over WHEP.
     *
     * It is also the ONLY thing that can offer a way back from `ended`: there is
     * no playlist left to re-attach there, so the stage's own retry could not
     * succeed and no button is drawn without this.
     */
    onRetry?: () => void;
    /** Replaces the default wording once a stream has failed to start. */
    notStartedLabel?: string;
    /**
     * Shown when a stream that WAS playing goes away — the broadcaster hung up.
     *
     * A distinct state from "not started". Both render an empty stage, but the
     * placeholder tells the audience to keep waiting, which is the wrong thing
     * to say about something that is over.
     */
    endedLabel?: ReactNode;
    /** How long to wait before saying so. Default 10s. */
    stallAfterMs?: number;
    /** Name of the stream or call, shown top-left. */
    title?: string;
    /**
     * Watchers, when the number is KNOWN. Pass `null` (or omit) when it is not.
     *
     * `null`/omitted and `0` are DIFFERENT claims and this component keeps them
     * apart: null renders no badge at all ("nobody has told us"), and a numeric
     * 0 renders "0 watching" ("somebody counted, and the answer was nobody").
     *
     * They were collapsed once — 0 was suppressed as if it were unknown — and
     * that is the wrong way round for this codebase specifically. Viewer count
     * here was STRUCTURALLY zero for a long time (the tracker had no callers at
     * all, so every channel reported an empty house), and a visible "0 watching"
     * is the only thing that distinguishes a working counter from a missing
     * one. Suppressing the zero hides exactly the failure worth catching.
     *
     * So a caller must never turn "not told" into 0 to satisfy the type. Omit
     * the prop instead — see WrappedStreamStage, which spreads it conditionally.
     */
    viewerCount?: number | null;
    /**
     * The caller's claim that this should be live. It is ANDed with what the
     * player actually managed to do, so on the HLS path a claim alone will not
     * light the badge — a composed playlist URL is not a broadcast.
     */
    live?: boolean;
    /**
     * Force the audio-only presentation on or off. Omitted, the stage works it
     * out: no usable video track on the realtime path, `videoWidth === 0` on
     * the HLS path.
     */
    audioOnly?: boolean;
    /** Who is broadcasting. Gives an audio-only stream a face and a name. */
    speakerName?: string;
    speakerAvatarUrl?: string;
    /**
     * Chat to rotate over the video. Empty or omitted renders no ticker at all,
     * so a silent stream is not carrying an empty chat frame.
     */
    chatMessages?: readonly StreamChatMessage[];
    /** Forwarded to the ticker. */
    chatVisibleCount?: number;
    chatRotateMs?: number;
    /**
     * Whether the stream starts muted. Default true, and effectively mandatory:
     * browsers refuse to autoplay audible media, so an unmuted stage would not
     * start at all. The viewer can unmute from the stage itself.
     */
    muted?: boolean;
    /** Offer a fullscreen control. Default true; hidden where the API is absent. */
    allowFullscreen?: boolean;
    /**
     * Show how far behind the live edge HLS playback is. Default true. HLS runs
     * seconds behind by construction, and a viewer who does not know that reads
     * the delay as a frozen stream.
     */
    showLatency?: boolean;
    /** Controls rendered bottom-right, e.g. leave / mute / fullscreen. */
    controls?: ReactNode;
    /** Shown centred when there is no stream. */
    placeholder?: ReactNode;
    className?: string;
    'data-testid'?: string;
}

export declare function StreamVideo({ stream, muted, videoRef, className, onPlayStateChange, }: StreamVideoProps): JSX.Element;

export declare type StreamVideoPlayState = 'playing' | 'paused-by-autoplay' | 'ended';

export declare interface StreamVideoProps {
    stream: MediaStream;
    muted?: boolean;
    /** Optional external ref. Lets callers reach the underlying <video>
     *  for OS-level Picture-in-Picture. */
    videoRef?: MutableRefObject<HTMLVideoElement | null>;
    /** Tailwind class overrides. Defaults to `h-full w-full object-cover`. */
    className?: string;
    /** Notifies on playback state transitions. Fires `paused-by-autoplay`
     *  when the browser rejects autoplay with `NotAllowedError`. */
    onPlayStateChange?: (state: StreamVideoPlayState) => void;
}

export declare function SummaryPanel({ status, markdown, renderMarkdown, title, errorMessage, errorDetail, pendingMessage, idleState, className, }: SummaryPanelProps): JSX.Element;

export declare interface SummaryPanelProps {
    status: TranscriptStatus;
    /** The raw markdown returned by GET /api/recordings/:id/summary. */
    markdown?: string | null;
    /** Caller-provided renderer. If omitted, the markdown is rendered as
     *  a <pre>-wrapped code block — readable but not pretty. */
    renderMarkdown?: (md: string) => ReactNode;
    /** Optional title above the panel. Defaults to "Summary". */
    title?: string;
    /** Written for a person — see TranscriptPanel.errorMessage. */
    errorMessage?: string;
    /** The raw internal text behind it, shown behind a disclosure. */
    errorDetail?: string | null;
    pendingMessage?: string;
    idleState?: ReactNode;
    className?: string;
}

/** A tile's ring and its words (`label` is read by screen readers and shown as the tile's tooltip). Since 2.542.0. */
export declare interface TileHighlight {
    label: string;
}

export declare interface TimedReaction {
    id: string;
    emoji: string;
    /** Milliseconds from the start of the recording. */
    offsetMs: number;
    displayName?: string;
}

/** Normalize either dialect to the canonical vocabulary. */
export declare function toCanonicalMode(mode: AnyCallWidgetMode): CallWidgetMode;

/** Canonical → the pre-2.106 spelling, for back-compat surfaces. */
export declare function toLegacyMode(mode: CallWidgetMode): LegacyCallWidgetMode;

export declare function TranscriptOverlay({ lines, maxLines, fadeAfterMs, now: nowProp, className, }: TranscriptOverlayProps): JSX.Element | null;

export declare interface TranscriptOverlayProps {
    lines: CaptionLine[];
    /** How many recent lines to show simultaneously. Default 4. */
    maxLines?: number;
    /**
     * Fade window ms: opacity ramps from 1 toward the 0.35 floor over this
     * span of no-update time. Default = REMOVE_AFTER_MS (3000), so a quiet
     * line fades all the way out and is then removed.
     */
    fadeAfterMs?: number;
    /**
     * "Now" in ms since epoch, used as the reference point for each line's
     * since-last-update opacity. Defaults to `Date.now()` — exposed for
     * deterministic tests and stories. When provided, the internal live-fade
     * interval is disabled, so the render is a pure function of props (plus
     * the per-line displayed-text memory).
     *
     * Without it, any fixture built from fixed ISO timestamps is arbitrarily
     * old by the time it renders, so every line has aged past the 3s linger
     * window and nothing renders at all. Pass the same epoch the fixture
     * timestamps were written against and the ramp is reproducible.
     */
    now?: number;
    className?: string;
}

export declare function TranscriptPanel({ status, segments, currentTimeMs, onSeek, title, errorMessage, errorDetail, pendingMessage, idleState, follow, jumpLabel, headerMeta, headerActions, beforeSegments, emptyMessage, frame, className, 'data-testid': testId, }: TranscriptPanelProps): JSX.Element;

export declare interface TranscriptPanelProps {
    status: TranscriptStatus;
    segments?: TranscriptSegment[];
    /** Current playback position in milliseconds; used to highlight the
     *  active segment. Pass null/undefined to disable highlighting. */
    currentTimeMs?: number | null;
    /** When provided, clicking a segment seeks the player to that time. */
    onSeek?: (timeMs: number) => void;
    /** Optional title above the panel. Defaults to "Transcript". */
    title?: string;
    /** Surface the failure message when status === 'failed'. Write it for a
     *  person: this panel is on a page end users open, so queue names and
     *  transport-library prefixes belong in `errorDetail`, not here. */
    errorMessage?: string;
    /** The raw internal text behind `errorMessage`, revealed behind a
     *  "Show technical details" disclosure. Omit when there is nothing more
     *  to show than the message itself. */
    errorDetail?: string | null;
    /** When status is processing/pending, surface what phase. */
    pendingMessage?: string;
    /** Render-prop slot for the empty/idle state. */
    idleState?: ReactNode;
    /**
     * Live following (since 2.530.0): the list keeps the newest segment in view while the reader is at the bottom; once they
     * scroll up it stops following and offers one "Jump to latest" control (`data-testid="transcript-jump-latest"`), which
     * scrolls back down and follows again. For a transcript that grows while it is open (live captions).
     */
    follow?: boolean;
    /** The jump control's label. Default "Jump to latest". */
    jumpLabel?: string;
    /** Replaces the header's "N segments" count (a live state, say). Since 2.530.0. */
    headerMeta?: ReactNode;
    /** Drawn at the end of the header row (a way back, say). Since 2.530.0. */
    headerActions?: ReactNode;
    /** Drawn inside the scrolling list, above the first segment ("Load earlier", a note). Since 2.530.0. */
    beforeSegments?: ReactNode;
    /** With `status="ready"` and no segments, replaces "No audible speech was captured in this recording." Since 2.530.0. */
    emptyMessage?: ReactNode;
    /**
     * `fill` (since 2.530.0): no frame of its own and no 60vh cap; the panel fills its parent's height (a flex column) and
     * only the list scrolls. For a panel that is a pane's whole body. Default `card`: today's bordered card.
     */
    frame?: 'card' | 'fill';
    className?: string;
    'data-testid'?: string;
}

export declare interface TranscriptSegment {
    startMs: number;
    endMs: number;
    /**
     * Diarization id. OPTIONAL, because a transcript produced without
     * diarization has no speakers to identify — and a required-in-the-type,
     * absent-in-the-payload field is how this panel threw
     * `Cannot read properties of undefined (reading 'length')` out of its
     * colour hash and took the whole recordings page down with it.
     */
    speakerId?: string;
    /** Display name for the speaker. Optional for the same reason. */
    speakerLabel?: string;
    /** The speaker's portrait. When ANY segment carries the field (null included), every row shows a small portrait, initials where there is no picture. Since 2.530.0. */
    speakerAvatarUrl?: string | null;
    /** A stable key for the row (a stored line's seq). Lets a host prepend earlier rows without remounting the rest. Since 2.530.0. */
    id?: string;
    text: string;
    avgLogprob?: number;
    noSpeechProb?: number;
}

export declare type TranscriptStatus = 'idle' | 'pending' | 'processing' | 'ready' | 'failed';

export declare function useActiveSpeaker({ participants, threshold, smoothingTimeConstant, pollIntervalMs, holdMs, marginDb, }: UseActiveSpeakerOptions): {
    activeSpeakerId: string | null;
};

declare interface UseActiveSpeakerOptions {
    participants: ParticipantWithStreams[];
    threshold?: number;
    smoothingTimeConstant?: number;
    pollIntervalMs?: number;
    /**
     * How long (ms) a different participant must stay the loudest before the
     * ring moves to them — and how long silence must last before it clears.
     * Default 600. `0` switches on every poll (the pre-2.407.7 behaviour).
     */
    holdMs?: number;
    /**
     * How much louder (dB) than the current speaker a challenger must be, on
     * every poll of the hold, to count. Default 3. Ignored when `holdMs` is 0.
     */
    marginDb?: number;
}

export declare function useAudioLevel(stream: MediaStream | null | undefined): number | null;

/** The word for the call: `override` when given, else the nearest `CallNounProvider`'s, else "huddle". */
export declare function useCallNoun(override?: string): string;

export declare function useCallWidgetPersistence({ persistKey, defaults, debounceMs, }: UseCallWidgetPersistenceOptions): {
    state: PersistedWidgetState;
    setState: (next: Partial<PersistedWidgetState>) => void;
};

export declare interface UseCallWidgetPersistenceOptions {
    /** localStorage key. When undefined, the hook is a no-op (state lives
     *  only in memory) — useful for tests and for ephemeral consumers. */
    persistKey: string | undefined;
    /** Defaults written if no key exists yet (or storage is empty). */
    defaults: PersistedWidgetState;
    /** Debounce window for writes. Default 200ms. */
    debounceMs?: number;
}

/**
 * Remember that someone dismissed `RecordingConsentNotice` for one recording.
 * Key it by meeting AND recording session (`${meetingId}:${recordingId}`), so
 * a recording that stops and starts again asks again. A null key is never
 * dismissed. Storage failures (private mode, blocked site data) fall back to
 * memory for the life of the page.
 *
 *   const consent = useConsentDismissal(recording ? `${meetingId}:${recording.id}` : null);
 *   <RecordingConsentNotice open={!!recording && !consent.dismissed} onDismiss={consent.dismiss} … />
 */
export declare function useConsentDismissal(key: string | null, opts?: UseConsentDismissalOptions): ConsentDismissal;

export declare interface UseConsentDismissalOptions {
    /**
     * `session` (default): remembered for this tab, so a reload or a hop
     * between pages of the same meeting does not show the card again, and a
     * new tab does. `local`: remembered on this device.
     */
    storage?: 'session' | 'local';
}

/**
 * Milliseconds until `endsAt`, ticking each second. `clockOffsetMs` is the
 * server clock minus this device's (realtime-modules 0.129 `useMeeting`):
 * deadlines are server time, so a device whose clock is off counts from the
 * corrected now (2.469.0).
 */
export declare function useCountdown(endsAt: string | null | undefined, clockOffsetMs?: number): number | null;

export declare function useHlsSource(videoRef: RefObject<HTMLVideoElement | null>, playlistUrl: string | null | undefined, opts?: UseHlsSourceOptions): UseHlsSourceState;

export declare interface UseHlsSourceOptions {
    /**
     * Tune for a live edge rather than a recording.
     *
     * A live viewer wants to be near the broadcast, and a large back buffer on a
     * stream someone leaves open for an hour is memory spent on video nobody
     * will scrub back to. VOD wants the opposite — keep what was downloaded so
     * seeking backwards is instant.
     */
    live?: boolean;
    /**
     * How long playback may fail to advance before it is called STALLED rather
     * than buffering. Short enough that a viewer is not lied to for long, long
     * enough that an ordinary rebuffer at the live edge is not an alarm.
     */
    stalledAfterMs?: number;
    onError?: (err: Error) => void;
}

export declare interface UseHlsSourceState {
    /**
     * What to SHOW a viewer when playback failed, or null. Plain language, no
     * hls.js vocabulary, no status codes — see `failure.detail` for those.
     */
    error: string | null;
    /** The same failure, classified, for logging and for deciding on a retry. */
    failure: HlsFailure | null;
    /** True between attach and first data. Equivalent to `phase === 'connecting'`. */
    loading: boolean;
    /** The whole truth; prefer this over the two booleans above. */
    phase: HlsPhase;
    /**
     * Whether the media has audio but no picture. `null` until the element has
     * metadata — "not known yet" is not "there is video", and rendering an
     * audio-only card over a video stream is its own lie.
     */
    audioOnly: boolean | null;
    /**
     * Seconds behind the live edge, or null when it cannot be measured. HLS runs
     * seconds behind by construction; a viewer who is not told that concludes
     * the stream is frozen.
     */
    latencySec: number | null;
    /** Seek to the live edge. No-op when there is no source. */
    seekToLive: () => void;
    /** Tear the source down and attach it again from scratch. */
    retry: () => void;
}

/**
 * One playback for a page (G152-1): the `MediaPlaybackDock` owns the only
 * media element, and every row's `AudioPlayer` follows it through
 * `controllerFor(source)`. A row's Play loads its source into the dock and
 * plays it; a row's scrubber seeks the dock (loading that source first when
 * another is current). Spread `dockProps` on the dock. Since 2.520.0.
 */
export declare function useMediaPlayback(initial?: PlaybackSource | null): {
    source: PlaybackSource | null;
    state: MediaPlaybackState;
    play: (next: PlaybackSource) => void;
    load: (next: PlaybackSource) => void;
    close: () => void;
    controllerFor: (row: PlaybackSource) => AudioPlayerController;
    controlRef: RefObject<MediaPlaybackHandle | null>;
    dockProps: {
        source: PlaybackSource | null;
        autoPlay: boolean;
        onStateChange: (next: MediaPlaybackState) => void;
        controlRef: RefObject<MediaPlaybackHandle | null>;
        onClose: () => void;
    };
};

export declare function useMuteWhileTalking({ localStream, isMuted, threshold, triggerMs, cooldownMs, }: UseMuteWhileTalkingOptions): boolean;

declare interface UseMuteWhileTalkingOptions {
    localStream: MediaStream | null;
    isMuted: boolean;
    /** dB threshold for "talking". Default -45 — well above ambient. */
    threshold?: number;
    /** Sustained talking duration (ms) before the toast fires. Default 1500. */
    triggerMs?: number;
    /** Cool-down between toast fires (ms). Default 6000. */
    cooldownMs?: number;
}

/** Add-a-person. Lives here rather than inside CallControls' private
 *  icon map so the docked and expanded call chromes can both render the
 *  same "add people" affordance. */
export declare function UserPlusIcon({ size, ...rest }: IconProps): JSX.Element;

/** Roster glyph (two people, no "+") — the People destination in the
 *  call side-panel dock. Distinct from UserPlusIcon, which means "invite
 *  someone new" rather than "show who is here". */
export declare function UsersIcon({ size, ...rest }: IconProps): JSX.Element;

/**
 * Debounce activeSpeakerId so the spotlight slot only swaps after the new
 * speaker has been talking for at least `hysteresisMs`. Without this,
 * every cough, laugh, or short interjection causes flicker.
 *
 * `hysteresisMs <= 0` bypasses the timer entirely and commits the new id on
 * the next effect flush — the escape hatch tests and stories use so the
 * rendered output tracks the props synchronously.
 */
export declare function useStableActiveSpeaker(activeSpeakerId: string | null | undefined, hysteresisMs: number): string | null;

export declare function useTrackStateBump(stream: MediaStream | undefined | null, participantLabel: string): number;

/** A named span of the clip, from `start` (seconds) to the next chapter's start. */
export declare interface VideoChapter {
    start: number;
    title: string;
    id?: string;
}

/**
 * Static N-way grid: 1 / 2×2 / 3×3 / 4×4 column count based on participant
 * count. Tiles do NOT reflow on speaker change — speaking is indicated via
 * border highlight on the tile only (see ParticipantTile). For an
 * active-speaker-aware spotlight layout, use `HangoutLayout` instead.
 */
export declare function VideoGrid({ participants, className, style }: VideoGridProps): JSX.Element;

export declare interface VideoGridProps {
    participants: Participant[];
    /**
     * Sizing / spacing classes from the caller. Prefer this over `style`:
     * callers only ever needed `style` to constrain the grid's width, which
     * forced a wrapper `<div>` on every consumer (inline styles are banned in
     * demos and stories). Composed through `cn()`, so a caller class wins.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
}

export declare function VideoIcon({ size, ...rest }: IconProps): JSX.Element;

/** A point on the clip worth a look (a review finding, a note), at `at` seconds. */
export declare interface VideoMarker {
    at: number;
    label: string;
    tone?: 'info' | 'warning' | 'danger';
    id?: string;
}

export declare function VideoOffIcon({ size, ...rest }: IconProps): JSX.Element;

export declare function VideoOverlayChip({ children, tone, mono, details, expanded: expandedProp, defaultExpanded, onExpandedChange, live, title, className, 'data-testid': testId, }: VideoOverlayChipProps): JSX.Element;

export declare interface VideoOverlayChipProps {
    children: ReactNode;
    /** Default `neutral`: white text on a dark scrim. Other tones fill with the tone. */
    tone?: VideoOverlayChipTone;
    /** Monospace, tabular figures: for numbers that change in place. */
    mono?: boolean;
    /** Extra lines revealed by pressing the chip. Makes the chip a button. */
    details?: ReactNode;
    /** Controlled disclosure state (with `details`). */
    expanded?: boolean;
    /** Uncontrolled initial disclosure state (with `details`). Default false. */
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    /** Polite live region: assistive tech announces changes. Default false. */
    live?: boolean;
    title?: string;
    className?: string;
    'data-testid'?: string;
}

export declare type VideoOverlayChipTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

/**
 * A file or live-stream player with a phase overlay; with `chapters` and `markers` it lists a cut's shots and marked moments under the clip and seeks to them.
 */
export declare function VideoPlayer({ src, stream, autoPlay, muted, loop, controls, poster, phase: controlledPhase, className, style, onPhaseChange, onTimeUpdate, chapters, markers, seekTo, onChapterChange, }: VideoPlayerProps): JSX.Element;

export declare function VideoPlayerModal({ onClose, sources, title, subtitle, autoPlay, muted, hideDownload, header, footer, className, }: VideoPlayerModalProps): JSX.Element;

export declare interface VideoPlayerModalProps {
    /** Required — backdrop click + Escape both fire this. */
    onClose: () => void;
    /** One or more media URLs. The first plays first; multiple ⇒ segment switcher. */
    sources: VideoPlayerSource[];
    /** Optional small title shown in the modal header (e.g. channel name). */
    title?: string;
    /** Optional subtitle shown under the title (e.g. start time + duration). */
    subtitle?: string;
    /** Auto-play the first source on mount. Default true. */
    autoPlay?: boolean;
    /** Start muted (useful when autoPlay is on — many browsers require it). Default false. */
    muted?: boolean;
    /** Hide the per-source Download link in the footer. Default false. */
    hideDownload?: boolean;
    /** Render extra content in the header (right side, before the close button). */
    header?: ReactNode;
    /** Render extra content in the footer (right side). */
    footer?: ReactNode;
    className?: string;
}

export declare interface VideoPlayerProps {
    src?: string;
    /**
     * MediaStream source for WebRTC playback (WHEP, RTCPeerConnection.ontrack,
     * getUserMedia, etc.). When set, attached to the underlying <video>'s
     * `srcObject`. Takes precedence over `src` if both are supplied. Pass
     * `null` to clear.
     */
    stream?: MediaStream | null;
    autoPlay?: boolean;
    muted?: boolean;
    loop?: boolean;
    controls?: boolean;
    poster?: string;
    phase?: PlayerPhase;
    className?: string;
    style?: CSSProperties;
    onPhaseChange?: (phase: PlayerPhase) => void;
    onTimeUpdate?: (currentTime: number, duration: number) => void;
    /**
     * Chapters drawn under the clip as a list a viewer can jump through (since
     * 2.520.0). The playing chapter is marked `aria-current`. File sources only.
     */
    chapters?: VideoChapter[];
    /** Points on the clip (review findings) drawn as ticks on a track and as jump buttons (since 2.520.0). */
    markers?: VideoMarker[];
    /**
     * Seek to this many seconds. Change `nonce` to seek to the same time again.
     * The player seeks once metadata is in. Since 2.520.0.
     */
    seekTo?: {
        seconds: number;
        nonce?: number;
    } | null;
    /** The chapter that started playing (after a seek or as the clip plays). Since 2.520.0. */
    onChapterChange?: (chapter: VideoChapter, index: number) => void;
}

export declare interface VideoPlayerSource {
    /** Direct media URL (mp4 / webm / etc) served with Range support. */
    url: string;
    /** Optional human label for the segment switcher (e.g. "Segment 1"). */
    label?: string;
    /** Optional size in bytes — shown next to the label when present. */
    sizeBytes?: number;
}

export declare function VideoSurface({ videoRef, stream, muted, autoPlay, playsInline, controls, poster, fit, mirrored, aspect, state, placeholder, loadingLabel, error, topLeft, topRight, bottomLeft, bottomRight, center, label, onPlayStateChange, className, 'data-testid': testId, }: VideoSurfaceProps): JSX.Element;

/**
 * `video` 16:9, `square` 1:1, `portrait` 9:16, `fill` takes the parent's box
 * (the parent sets the height).
 */
export declare type VideoSurfaceAspect = 'video' | 'square' | 'portrait' | 'fill';

export declare type VideoSurfaceFit = 'cover' | 'contain';

export declare interface VideoSurfaceProps {
    /**
     * Receives the <video> element. Object refs and callback refs both work;
     * the element is the same one for the life of the surface.
     */
    videoRef?: Ref<HTMLVideoElement>;
    /**
     * A MediaStream for the surface to bind to `srcObject`. Omit it when a hook
     * drives the element through `videoRef`: the surface then never touches
     * `srcObject` or `src`. `null` clears a stream the surface bound earlier.
     */
    stream?: MediaStream | null;
    /** Default false. A local camera preview should pass true (no echo). */
    muted?: boolean;
    /** Default true. */
    autoPlay?: boolean;
    /** Default true, so iOS plays inline rather than going full screen. */
    playsInline?: boolean;
    /** Native playback controls. Default false. */
    controls?: boolean;
    poster?: string;
    /** How the picture fills the frame. Default `contain` (letterboxed). */
    fit?: VideoSurfaceFit;
    /** Flip the picture horizontally (a selfie preview). Overlays are not flipped. */
    mirrored?: boolean;
    /** Frame shape. Default `video` (16:9). */
    aspect?: VideoSurfaceAspect;
    /** Default `ready`. */
    state?: VideoSurfaceState;
    /** Shown in the `empty` state. Default "No video". */
    placeholder?: ReactNode;
    /** Shown under the spinner in the `loading` state. Default "Loading…". */
    loadingLabel?: ReactNode;
    /** Shown in the `error` state. Default "Video unavailable". */
    error?: ReactNode;
    topLeft?: ReactNode;
    topRight?: ReactNode;
    bottomLeft?: ReactNode;
    bottomRight?: ReactNode;
    center?: ReactNode;
    /** Accessible name for the <video> element, e.g. "Camera preview". */
    label?: string;
    /** Playback state of a bound `stream` (not called without one). */
    onPlayStateChange?: (state: StreamVideoPlayState) => void;
    /** Classes on the frame: width, max height, rounding, border. */
    className?: string;
    'data-testid'?: string;
}

export declare type VideoSurfaceState = 'ready' | 'loading' | 'empty' | 'error';

export declare function ViewerCount({ count, className, style, 'data-testid': testId, }: ViewerCountProps): JSX.Element | null;

export declare interface ViewerCountProps {
    /**
     * Watchers, when the number is KNOWN. Pass `null` (or omit) when it is not —
     * the badge then renders nothing rather than claiming an audience of zero.
     */
    count?: number | null;
    /**
     * Positioning / spacing classes from the caller. Prefer this over `style`:
     * callers overlaying the badge on a player had no className seam, so they
     * were forced into an inline style.
     */
    className?: string;
    /** @deprecated Use `className`. Kept so existing callers keep compiling. */
    style?: CSSProperties;
    'data-testid'?: string;
}

export declare function VoicemailRecorder({ open, onClose, recipientName, getStream, onSend, maxSeconds, 'data-testid': testId }: VoicemailRecorderProps): JSX.Element;

export declare interface VoicemailRecorderProps {
    open: boolean;
    onClose: () => void;
    /** Who the message is for — the title. */
    recipientName: string;
    /** Microphone access, with whatever device preference the host applies. */
    getStream: () => Promise<MediaStream>;
    /** Deliver the message. Reject to keep the dialog open with the error shown. */
    onSend: (blob: Blob, durationMs: number, mimeType: string) => Promise<void>;
    maxSeconds?: number;
    'data-testid'?: string;
}

export declare function VolumeSlider({ value, onChange, onTest, testLabel, testing, muted, disabled, className, 'data-testid': testId, testButtonTestId, }: VolumeSliderProps): JSX.Element;

export declare interface VolumeSliderProps {
    /** 0..1. */
    value: number;
    onChange: (value: number) => void;
    /** When set, a "Test sound" button follows the slider. */
    onTest?: () => void;
    /** Label of the test button. Default `Test sound`. */
    testLabel?: string;
    /** Disables the test button (a test is already playing). */
    testing?: boolean;
    muted?: boolean;
    disabled?: boolean;
    className?: string;
    'data-testid'?: string;
    /** Test id of the test button. Default `settings-test-sound`. */
    testButtonTestId?: string;
}

export { }


declare global {
    interface Window {
        /** Dev-only imperative canvas bridge — see `DevEditorBridge` above. */
        __pipelineEditor?: unknown;
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        actionItemsMacro: {
            /** Inserts an action-items block at the selection. */
            insertActionItems: (texts?: readonly string[]) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        attachmentMacro: {
            /** Inserts a file card at the selection. Requires `name` and `url`. */
            insertAttachment: (draft: AttachmentDraft) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        canvasLineSpacing: {
            /**
             * Space the paragraphs in the selection.
             *
             * `'1'` UNSETS rather than storing `1`, so a paragraph returned to single
             * spacing carries no inline style at all and follows the paper — the same
             * rule the font picker's "Default" and the alignment's unset follow, and
             * the reason an untouched document stays untouched.
             */
            setLineSpacing: (spacing: LineSpacing) => ReturnType;
            /** Return the paragraphs in the selection to the paper's own leading. */
            unsetLineSpacing: () => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        canvasListStyle: {
            /**
             * Make the caret's block a list of the style's kind (if it is not one
             * already) and set its marker.
             */
            setListStyle: (style: ListStyle) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        decisionMacro: {
            /** Inserts a decision record at the selection. */
            insertDecision: (draft: DecisionDraft) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        diagramMacro: {
            /**
             * Inserts a diagram block at the selection, minting an id unless one
             * is supplied.
             */
            insertDiagram: (id?: string) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        fieldMacro: {
            /** Inserts a typed field at the selection. */
            insertField: (draft: FieldDraft) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        hitlMacro: {
            /** Inserts an agent -> human callout at the selection. */
            insertHitl: (draft: HitlDraft) => ReturnType;
            /**
             * Records an answer that was given SOMEWHERE ELSE — the mirror row,
             * answered from an inbox by somebody who never opened this page.
             *
             * The same one-range edit answering in the page makes, addressed by
             * the callout's `id` instead of by a node view. Returns false when
             * no callout carries that id, when the body is not one
             * `answerHitlEdit` will write to, and — deliberately — when the
             * body ALREADY carries an answer: see `HITL_CONVERGENCE`.
             */
            answerHitl: (params: {
                id: string;
                answer: string;
                answeredBy?: string;
                answeredAt?: string;
            }) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        linksMacro: {
            /** Inserts a links block at the selection. */
            insertLinks: (rows?: readonly {
                label?: string;
                url?: string;
            }[]) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        suggestChanges: {
            /** Turn suggestion mode on or off. */
            setSuggestionMode: (enabled: boolean) => ReturnType;
            /** Flip suggestion mode. */
            toggleSuggestionMode: () => ReturnType;
            /** Accept one suggestion: keep its insertions, remove its deletions. */
            acceptSuggestion: (id: SuggestionIdentity) => ReturnType;
            /** Reject one suggestion: drop its insertions, restore its deletions. */
            rejectSuggestion: (id: SuggestionIdentity) => ReturnType;
            /** Accept every suggestion in the document. */
            acceptAllSuggestions: () => ReturnType;
            /** Reject every suggestion in the document. */
            rejectAllSuggestions: () => ReturnType;
            /** Move the selection onto a suggestion. */
            selectSuggestion: (id: SuggestionIdentity) => ReturnType;
        };
    }
}
