import { JSX } from 'react';
import { ReactNode } from 'react';

/**
 * The rows with their strength, `back` rows rolled up from the newest. A card
 * that waits is the last row, so the newest of the others is one step paler.
 */
export declare function dialogueWindow(rows: readonly VoiceDialogueRow[], { back, waiting, visible }?: {
    back?: number;
    waiting?: boolean;
    visible?: number;
}): VoiceDialogueItem[];

/** At rest one line is left: the person's last words and what came of them. */
export declare function lastExchange(rows: readonly VoiceDialogueRow[]): VoiceDialogueRow[];

/** The first sentences of an answer, whole; a text with none that end soon is cut at a word. */
export declare function shortWords(text: string, sentences?: number, most?: number): string;

/**
 * A believable loudness of someone talking at `ms`: syllables inside phrases,
 * with a breath between them. The same time always gives the same level, so a
 * story and a picture can use it in place of a microphone.
 */
export declare function simulateVoiceLevel(ms: number): number;

/** Most candidates a choice card shows. */
export declare const VOICE_CHOICE_MAX = 10;

/** How many rows stand at once; a waiting card takes the room of two. */
export declare const VOICE_DIALOGUE_VISIBLE = 4;

/** Longest note the confirm card passes on. */
export declare const VOICE_NOTE_MAX = 200;

/** Visible label per phase; also the live-region text. */
export declare const VOICE_PHASE_LABEL: Record<VoicePhase, string>;

export declare const VOICE_PHASES: readonly VoicePhase[];

/** The window width under which `cardPresentation="auto"` opens a sheet. */
export declare const VOICE_SHEET_QUERY = "(max-width: 39.99rem)";

export declare const VOICE_WAVE_STATES: readonly VoiceWaveState[];

export declare function VoiceActivityRing({ level, outputLevel, phase, size, label, className, 'data-testid': testId, }: VoiceActivityRingProps): JSX.Element;

export declare interface VoiceActivityRingProps {
    /** Microphone level, 0..1 (clamped). */
    level?: number;
    /** The assistant's audio level, 0..1 (clamped). */
    outputLevel?: number;
    phase: VoicePhase;
    size?: 'sm' | 'md';
    /** Accessible name when the ring is used alone; it stays `aria-hidden` inside the dock. */
    label?: string;
    className?: string;
    'data-testid'?: string;
}

export declare interface VoiceBudget {
    /** Spent so far in this session. */
    usedUsd: number;
    /** The amount held (reserved) for the session; the meter's full scale. */
    holdUsd: number;
}

/** One candidate of an `ambiguous` result. */
export declare interface VoiceChoiceCandidate {
    title: string;
    /** The secondary line: a role, a date, a parent. */
    subtitle?: string;
    /** A small chip: "person", "initiative". */
    kind?: string;
    /** Where choosing it goes; shown as the row's title attribute and `data-href`. The host navigates. */
    href?: string;
}

/** The answer to an `ambiguous` result. Remounts when the request changes (`choice.requestId`, else `choice.title`). */
export declare function VoiceChoiceCard(props: VoiceChoiceCardProps): JSX.Element;

export declare interface VoiceChoiceCardProps {
    choice: VoicePendingChoice;
    /** Handle Escape on the card itself. The dock turns this off: its popover already closes on Escape. Default true. */
    handleEscape?: boolean;
    /** Focus the card when it mounts. Default true. */
    autoFocus?: boolean;
    /** Footer size: tighter padding and xs type. Default false. */
    compact?: boolean;
    /** No frame of its own, for a host that draws one, such as `VoiceDialogue`; Cancel stands on the title's line. Default false. */
    flush?: boolean;
    className?: string;
    'data-testid'?: string;
}

/**
 * The confirmation card: a title, optional detail, a note that can open pre-filled (`noteDefault`), renameable Confirm / Cancel, and an optional muted `hint` line.
 * With `pending.fields` it also shows an approve / reject toggle and a one-line note, and
 * Confirm calls back with `{ decision, note }` (note trimmed, capped at 200 characters).
 * `noteDefault` opens the note pre-filled and editable (the callback gets the edited text), with `noteLabel` and a `noteMaxLength` count;
 * `confirmLabel` / `cancelLabel` rename the buttons (`confirmLabel` may be a function of the toggle's choice, e.g. Approve / Reject), `hideDecisionToggle` drops the toggle, and `clickOnly` hints "Check it, then click <confirmLabel>; say cancel to drop it." and sets `data-click-only`.
 * A long title wraps to two lines, then ends with an ellipsis (its full text is the `title` attribute).
 * Remounts per request (`pending.requestId`, else `title`), so the note and toggle reset.
 */
export declare function VoiceConfirmCard(props: VoiceConfirmCardProps): JSX.Element;

/** The card options a host may set on the card itself as well as on `pending`; the card prop wins. */
export declare type VoiceConfirmCardOptions = Pick<VoicePending, 'noteDefault' | 'noteLabel' | 'noteMaxLength' | 'confirmLabel' | 'cancelLabel' | 'hideDecisionToggle' | 'clickOnly' | 'submitOnEnter' | 'confirmDisabled'>;

export declare interface VoiceConfirmCardProps extends VoiceConfirmCardOptions {
    pending: VoicePending;
    /** Handle Escape on the card itself. The dock turns this off: its popover already closes on Escape. Default true. */
    handleEscape?: boolean;
    /** A muted one-line note under Confirm / Cancel; overrides `pending.hint`. Nothing renders without one. */
    hint?: string;
    /**
     * Focus the card container when it mounts. Default true. Even then it never
     * takes focus from an input, textarea or contenteditable the person is in
     * (the live region announces the card instead), and it never focuses
     * Confirm: Enter confirms only while Confirm itself has focus.
     */
    autoFocus?: boolean;
    /**
     * `destructive` (since 2.559.0): the card for an act that cannot be taken
     * back (revoke, delete) drawn in the page's layout instead of a modal
     * `ConfirmDialog`: a danger edge and a danger Confirm. Default `default`.
     */
    tone?: 'default' | 'destructive';
    /**
     * No frame of its own, for a host that draws one, such as `VoiceDialogue`:
     * the buttons stand beside the title and its detail (under them where there
     * is no room), and `hint` under the detail. Default false.
     */
    flush?: boolean;
    className?: string;
    'data-testid'?: string;
}

/** Turns the confirm card into a decision: an approve / reject toggle and a one-line note. */
export declare interface VoiceConfirmFields {
    /** The toggle's starting value. Default `approve`. */
    decision?: VoiceDecision;
    /** Placeholder for the note input. Default "Note (optional)". */
    notePlaceholder?: string;
}

/** What the confirm callback carries when the card shows its note (`fields` or `noteDefault`). */
export declare interface VoiceConfirmResult {
    decision: VoiceDecision;
    /** Trimmed and capped at `noteMaxLength` (default VOICE_NOTE_MAX) characters; may be empty. */
    note: string;
}

export declare type VoiceDecision = 'approve' | 'reject';

/**
 * A voice conversation that floats over the foot of a page, in the fire of
 * `VoiceOverlay`: it climbs the side walls, fades out upward and has no edge. In
 * the middle is what is said, row by row. Speech has a mark, a name and a time;
 * what was done is one line with an icon. The newest stands at the bottom, the
 * earlier ones roll up and grow paler, four at a time; the wheel or the arrow keys
 * over them roll back. While somebody speaks their row grows; a card that waits
 * for the person is the last row, best with `flush`. There is nothing to type in.
 * The rows have a place of a fixed size, so a line more or a card moves nothing
 * around them; a soft shade behind them keeps them readable over any page. When
 * the last words have been read one line is left over an ember, and opens it again.
 *
 * Make it the last child of a `relative` box; one for a whole app is enough, in a
 * box as wide as the screen. It takes no room, lets the pointer through but for its
 * rows, and its words stand over a composer docked at the foot of that box. With
 * reduced motion there is no fire and nothing rolls.
 */
export declare function VoiceDialogue({ state, level, rows: given, card, hint, control, foot, rest, restForMs, label, className, 'data-testid': testId, }: VoiceDialogueProps): JSX.Element | null;

/** Something that was done, or is being done: an icon and one line. */
export declare interface VoiceDialogueActivity extends VoiceDialogueRowBase {
    kind: 'activity';
    status?: 'running' | 'done' | 'failed';
    icon?: ReactNode;
}

/** 0 is the newest shown and whole; each one over it is paler. `gone`: past the window. `ahead`: newer than what was rolled back to. */
export declare type VoiceDialogueDepth = 0 | 1 | 2 | 3 | 'gone' | 'ahead';

export declare interface VoiceDialogueItem {
    row: VoiceDialogueRow;
    depth: VoiceDialogueDepth;
}

export declare interface VoiceDialogueProps {
    /** `listening`, `thinking` and `speaking` raise the band. At `rest` and `off` it stays until the last words were read, then it shrinks. */
    state: VoiceWaveState;
    /** Loudness 0 to 1. Pass a function: it is read once per frame and React does nothing. */
    level?: VoiceLevel;
    /** What was said and done, in any order: they are shown by their time, the newest at the bottom. Keep a row's `id` while its words grow. */
    rows: readonly VoiceDialogueRow[];
    /**
     * What waits for the person, as the last row: a `VoiceConfirmCard`, a
     * `VoiceChoiceCard`, or a card of the host's. It raises the band whatever the
     * `state`, and the bubbles rest until it is gone. One at a time.
     */
    card?: ReactNode;
    /** One quiet line at the foot, for what nothing else on the screen says: "Hold Space to talk" at rest. */
    hint?: string;
    /** At the band's right end, in one place whatever it shows: a `VoiceHoldButton` for a finger or a mouse. */
    control?: ReactNode;
    /** Always there, under everything: what a host offers where no voice can start. */
    foot?: ReactNode;
    /** What is left when nothing happens: the last exchange in one `line` (default), or nothing (`away`). */
    rest?: 'line' | 'away';
    /** The line goes too after this long, in ms, for a page whose foot has something of its own. By itself it stays. */
    restForMs?: number;
    /** Names the rows for a screen reader. Default `Voice dialogue`. */
    label?: string;
    className?: string;
    'data-testid'?: string;
}

export declare type VoiceDialogueRow = VoiceDialogueSpeech | VoiceDialogueActivity;

declare interface VoiceDialogueRowBase {
    id: string;
    /** One or two sentences: a longer text is cut to its first ones (`shortWords`). */
    text: string;
    /** When: epoch ms, which also orders the rows, or a text shown as it is. */
    at?: number | string;
    /** Something to press at the end of the row, such as "Undo" or "Stop". */
    action?: {
        label: string;
        onAction: () => void;
    };
    /** What was made, to go to. */
    link?: {
        label: string;
        href: string;
        onOpen?: () => void;
    };
    /** It did not work: the text says why. */
    bad?: boolean;
}

export declare interface VoiceDialogueSpeaker {
    /** "You", "Coordinator", "compaction", "Milo". */
    name: string;
    /** `person` is whoever holds the key; every other voice is not. */
    role: 'person' | 'coordinator' | 'agent' | 'assistant';
    /** What stands in the round mark: an agent's number. By itself the first letter of the name. */
    mark?: string;
}

/** Somebody's words. `arriving`: they are still coming in. */
export declare interface VoiceDialogueSpeech extends VoiceDialogueRowBase {
    kind: 'speech';
    speaker: VoiceDialogueSpeaker;
    arriving?: boolean;
}

export declare function VoiceDock({ phase, level, outputLevel, elapsedSeconds, budget, pending, pendingChoice, lastLine, onStart, onStop, onMute, muted, unavailableReason, compact, size, startLabel, transcriptOpen, onToggleTranscript, onOpenLog, turns, keepTranscript, onKeepTranscriptChange, pulse, cardPlacement: cardPlacementProp, cardPresentation, density, quiet, stateWord, waveState, className, ref, 'data-testid': testId, }: VoiceDockProps): JSX.Element;

/** Where the dock's cards open against its row. Since 2.517.0. */
export declare type VoiceDockCardPlacement = 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

/** How the dock's cards open. Since 2.518.0. */
export declare type VoiceDockCardPresentation = 'auto' | 'popover' | 'sheet';

/** How much of the dock's row shows. Since 2.519.0. */
export declare type VoiceDockDensity = 'default' | 'compact';

export declare interface VoiceDockProps {
    phase: VoicePhase;
    /** Microphone level, 0..1. */
    level: number;
    /** The assistant's audio level, 0..1. */
    outputLevel: number;
    elapsedSeconds?: number;
    budget?: VoiceBudget | null;
    /**
     * The action awaiting confirmation. The popover opens whenever this is set,
     * whatever `phase` is (the host's controller moves the phase to `confirming`,
     * but the card does not depend on it). If `pendingChoice` is also set, the
     * choice shows first and this opens once it clears.
     */
    pending?: VoicePending | null;
    /** An `ambiguous` result: the choice card opens as a popover above the row, whatever `phase` is. Takes precedence over `pending`. */
    pendingChoice?: VoicePendingChoice | null;
    lastLine?: VoiceLine | null;
    onStart?: () => void;
    onStop?: () => void;
    onMute?: () => void;
    muted?: boolean;
    /** Shown as the pill's title when `phase` is `unavailable`. */
    unavailableReason?: string;
    /** Drops the transcript line and the budget meter. */
    compact?: boolean;
    /**
     * `panel` (default): the full row, as on a reference sheet or a panel.
     * `footer`: matched to an app footer's quiet controls (HuddleBar's Huddle /
     * Message): `sm` ring, `T` xs labels, ghost icon+label Start / End, no
     * vertical padding. Since 2.510.1.
     */
    size?: VoiceDockSize;
    /** The Start control's label in the `footer` size. Default `'Voice'`. */
    startLabel?: string;
    /**
     * The CC control's state. When true the dock renders its `VoiceTurnStrip`
     * inline in a row above its own row (never a popover or dialog), at the strip's
     * `footer` scale in the `footer` size. Since 2.510.6.
     */
    transcriptOpen?: boolean;
    /** Renders the CC control, a quiet toggle (`aria-pressed` = `transcriptOpen`). */
    onToggleTranscript?: () => void;
    /** Renders a quiet "history" control at the same scale (the host opens its log view). */
    onOpenLog?: () => void;
    /** The turns the inline strip shows. */
    turns?: VoiceTurn[];
    /** The strip's "Keep transcripts on this device" switch (see `VoiceTurnStrip`). */
    keepTranscript?: boolean;
    onKeepTranscriptChange?: (on: boolean) => void;
    /**
     * One 600 ms motion-safe pulse on the start / stop control each time this
     * flips to true (e.g. when a card opens). The phase live region already
     * announces; this is the visual cue. Since 2.510.6.
     */
    pulse?: boolean;
    /**
     * Where the confirmation and choice cards open against the dock's row
     * (since 2.517.0). Default: `top-start` at the `footer` size (above the
     * footer, from the dock's left edge), `bottom-start` at `panel` (below the
     * row, flipping up when there is no room). `top-end` lines the card's right
     * edge up with the row's. Either way the card is at most 28rem wide and
     * keeps clear of the page's keep-out surfaces (`[data-uic-keepout]`, which
     * the pinned composer dock and the question panel above it carry): it
     * moves beside or above the panel it answers instead of covering it.
     */
    cardPlacement?: VoiceDockCardPlacement;
    /**
     * How the confirmation and choice cards open (narrow batch, 2.518.0).
     * `auto` (default): a bottom sheet while the window is under 40rem wide
     * (a phone), else the popover `cardPlacement` describes. `sheet`: always a
     * bottom sheet — the window's width less an 8px gutter, its bottom edge just
     * above the dock's footer (the nearest `<footer>` or `[data-uic-footer]`
     * ancestor, else the dock's row), at most 45% of the viewport high and
     * scrolling inside; the page above stays readable and scrollable, and a
     * press on it does not cancel the card (Cancel and Escape do). `popover`:
     * never a sheet.
     */
    cardPresentation?: VoiceDockCardPresentation;
    /**
     * `default` (unchanged) or `compact` (since 2.519.0), for a phone-width
     * footer: while no session runs the phase text is visually hidden (it stays
     * the status live region) and the idle ring is dropped; the captions toggle
     * and the history control always move into one "More voice controls"
     * overflow menu. A live session and an open card still show their phase
     * text. `data-density` on the root.
     */
    density?: VoiceDockDensity;
    /**
     * For a host that shows the words and the cards elsewhere, in a
     * `VoiceDialogue`: the row holds a small wave that moves with the state, one
     * word for it, the clock and End; before a session, only Start. No transcript,
     * no last line, no budget, no mute, no captions or history, whatever else is
     * passed; `pending` and `pendingChoice` still open their cards. With `density`
     * `compact` the word is only read out. Since 2.580.0.
     */
    quiet?: boolean;
    /** With `quiet`: another word for the state than the phase's own, such as "Ready" while the microphone waits for a key. */
    stateWord?: string;
    /** With `quiet`: what the wave does, where the phase does not say it. By itself it follows the phase. */
    waveState?: VoiceWaveState;
    className?: string;
    /** The dock's root element. */
    ref?: React.Ref<HTMLDivElement>;
    'data-testid'?: string;
}

export declare type VoiceDockSize = 'footer' | 'panel';

/**
 * Hold to talk, with the living wave in it. Hold it with the pointer, or with
 * Space or Enter while it has the focus; Escape drops what was said. An
 * activation that is neither (a screen reader's "click") starts talking and
 * the next one ends it.
 */
export declare function VoiceHoldButton({ state, level, onHoldStart, onHoldEnd, label, showLabel, size, simulate, disabled, disabledReason, className, 'data-testid': testId, }: VoiceHoldButtonProps): JSX.Element;

export declare interface VoiceHoldButtonProps {
    /**
     * What the voice is doing. While the button is held it shows `listening`
     * whatever this says. Default `rest`.
     */
    state?: VoiceWaveState;
    /** Loudness 0 to 1, a value or a function read per frame. See `VoiceWave`. */
    level?: VoiceLevel;
    /** The person began to talk. */
    onHoldStart?: (source: VoiceHoldSource) => void;
    /** The person let go. */
    onHoldEnd?: (end: VoiceHoldEnd) => void;
    /** What the button does, as its name. Default `Hold to talk`. */
    label?: string;
    /** Shows the name of the state beside the wave. Default false: the wave alone. */
    showLabel?: boolean;
    /** `sm` is 26px high, for an instruction line; `md` 32px; `lg` 44px. Default `sm`. */
    size?: VoiceHoldButtonSize;
    /** No microphone: a made-up voice moves the wave, and letting go plays a short think and answer. For stories, demos and pictures. */
    simulate?: boolean;
    disabled?: boolean;
    /** Why it is disabled, as its tooltip. */
    disabledReason?: string;
    className?: string;
    'data-testid'?: string;
}

export declare type VoiceHoldButtonSize = 'sm' | 'md' | 'lg';

export declare interface VoiceHoldEnd {
    /** True for Escape, a lost pointer, a lost focus or a button that went away: do not send. */
    cancelled: boolean;
    /** How long it was held. A host may treat a very short hold as a slip. */
    heldMs: number;
    source: VoiceHoldSource;
}

export declare type VoiceHoldSource = 'pointer' | 'keyboard' | 'click';

/** A loudness, or a function read once per frame, so a meter need not re-render React. */
export declare type VoiceLevel = number | (() => number);

export declare interface VoiceLine {
    role: 'you' | 'assistant';
    text: string;
}

/**
 * A voice over the page: a scrim in the page's own ground colour rises from the
 * foot of its container, low in the middle and higher at the side walls, with
 * soft grey bubbles going slowly up through it and the words in the middle as a
 * line of a shell. A voice makes it swell; while it thinks a slow light goes
 * left to right; the answer takes the words' place; then all of it fades. It
 * takes no room, and no pointer but for a `card` that asks something.
 *
 * Make it the last child of a `relative` box. Its motion is one canvas of its
 * own that exists only while the band shows, so nothing under it is drawn
 * again. With reduced motion it is a still picture.
 */
export declare function VoiceOverlay({ state, level, words, answer, card, height, className, 'data-testid': testId, }: VoiceOverlayProps): JSX.Element | null;

export declare interface VoiceOverlayProps {
    /** `listening`, `thinking` and `speaking` show the band; `rest` and `off` let it fade, with the text it last held. */
    state: VoiceWaveState;
    /** Loudness 0 to 1. Pass a function: it is read once per frame and React does nothing. */
    level?: VoiceLevel;
    /** What was heard so far. */
    words?: string;
    /** The short reply. It takes the place of the words. */
    answer?: string | null;
    /**
     * Something only a person can answer: a `VoiceConfirmCard` or a
     * `VoiceChoiceCard`. It stands where the words were, whatever the `state`,
     * and takes the pointer and the keyboard; the words or the answer are one
     * line over it, and the bubbles rest until it is gone. One at a time.
     */
    card?: ReactNode;
    /** The most the band may climb at the side walls, in CSS px. By itself a third of the container, up to 26rem. */
    height?: number;
    className?: string;
    'data-testid'?: string;
}

export declare interface VoicePending {
    title: string;
    /**
     * Identity of this request. The card remounts when it changes, so the next
     * confirmation starts with a clean note and its own decision. Default: `title`;
     * set it when two consecutive requests can share a title.
     */
    requestId?: string | number;
    /** One line of text, or a list of lines (an estimate, the fields a create will set). */
    detail?: string | string[];
    /** The exact command that will run, whole, in the code face under the detail. Since 2.575.0. */
    command?: string;
    /** A muted one-line note under Confirm / Cancel ("Say yes to confirm"). */
    hint?: string;
    /** With `fields` set, an approve / reject toggle and a note input show. */
    fields?: VoiceConfirmFields;
    /**
     * The note field's starting text, editable. Setting it shows the note field even
     * without `fields`; Confirm then calls back with `{ decision, note }` carrying the
     * edited text. A new `requestId` resets the note to the new value. Since 2.516.0.
     */
    noteDefault?: string;
    /** A visible label above the note field ("Your answer"). Without one the field is labelled "Note" for assistive tech only. Since 2.516.0. */
    noteLabel?: string;
    /** The note's maximum length, shown as a visible "12/500" count. Default VOICE_NOTE_MAX, with no count. Since 2.516.0. */
    noteMaxLength?: number;
    /**
     * The primary button's text. Default "Confirm". Since 2.516.0. Since 2.517.0 it may be
     * a function of the approve / reject toggle's choice (`(d) => d === 'approve' ? 'Approve' : 'Reject'`),
     * called again whenever the choice changes.
     */
    confirmLabel?: string | ((decision: VoiceDecision) => string);
    /** The secondary button's text. Default "Cancel". Since 2.516.0. */
    cancelLabel?: string;
    /** Hides the approve / reject toggle; the decision stays `fields.decision` (default `approve`). Since 2.516.0. */
    hideDecisionToggle?: boolean;
    /**
     * The action is confirmed by a click only (the voice never confirms it). The card
     * shows "Check it, then click <confirmLabel>; say cancel to drop it." as its hint unless one is given, and
     * carries `data-click-only` for hosts. Since 2.516.0.
     */
    clickOnly?: boolean;
    /**
     * Enter in the note field confirms. Default false: Enter there does
     * nothing, and only a focused Confirm button confirms. Since 2.519.0.
     */
    submitOnEnter?: boolean;
    /**
     * Operations that will not run, one line each ("Cannot close the
     * initiative: you are not its owner"). Shown under the detail as a
     * warning-toned list headed "Not possible" (`<testId>-refusals`), in any
     * state. Since 2.554.0.
     */
    refusals?: string[];
    /**
     * Nothing in the proposal can run (every operation was refused): the card
     * shows the title, detail and refusals with no Confirm button, no note and
     * no toggle; the secondary button reads "Dismiss" unless `cancelLabel`
     * says otherwise and calls `onCancel`. Carries `data-nothing-to-confirm`.
     * Since 2.554.0.
     */
    nothingToConfirm?: boolean;
    /**
     * Confirm shows but cannot be pressed yet (a reason still to give): the
     * button is disabled, described by the hint, and the card carries
     * `data-confirm-disabled`. Say what is missing in `hint`. Since 2.555.0.
     */
    confirmDisabled?: boolean;
    /** Called with `{ decision, note }` when the note field shows (`fields` or `noteDefault` set), and with no argument otherwise. */
    onConfirm: (result?: VoiceConfirmResult) => void;
    onCancel: () => void;
}

/** The `ambiguous` payload as the dock shows it: up to ten candidates the user answers by voice or click. */
export declare interface VoicePendingChoice {
    /** The question: "Which Alpha?" */
    title: string;
    /** At most VOICE_CHOICE_MAX rows are shown. */
    candidates: VoiceChoiceCandidate[];
    /**
     * Identity of this request. The card remounts when it changes, so a second
     * request never inherits the previous one's active row or "already chose"
     * state. Default: `title`; set it when two consecutive requests can share a title.
     */
    requestId?: string | number;
    /**
     * 1-based. The host sets it when the voice says "the second one"; the card then
     * chooses that row. `onChoose` fires once per ordinal value: to re-issue the same
     * ordinal for the same request, set it back to `undefined` first. A new
     * `requestId` (or title) starts over.
     */
    ordinal?: number;
    /** Zero-based index into `candidates`. */
    onChoose: (index: number) => void;
    onCancel: () => void;
}

export declare type VoicePhase = 'off' | 'connecting' | 'listening' | 'thinking' | 'executing' | 'speaking' | 'confirming' | 'ended' | 'unavailable';

export declare interface VoiceToolCall {
    name: string;
    status: VoiceToolStatus;
    summary: string;
}

export declare type VoiceToolStatus = 'running' | 'done' | 'refused' | 'failed';

export declare interface VoiceTurn {
    id: string;
    role: 'you' | 'assistant';
    text: string;
    /** Epoch milliseconds, or a ready-made label. */
    at: number | string;
    toolCalls?: VoiceToolCall[];
}

export declare function VoiceTurnStrip({ turns, maxVisible, onClear, pending, pendingChoice, size, keepTranscript, onKeepTranscriptChange, onOpenLog, className, 'data-testid': testId, }: VoiceTurnStripProps): JSX.Element;

export declare interface VoiceTurnStripProps {
    turns: VoiceTurn[];
    /** Show only the last N turns. Default 4. */
    maxVisible?: number;
    onClear?: () => void;
    /** The action awaiting confirmation; renders the confirmation card under the turns. */
    pending?: VoicePending | null;
    /** An `ambiguous` result awaiting an answer; renders the choice card under the turns. */
    pendingChoice?: VoicePendingChoice | null;
    /**
     * `panel` (default): two-line turns at `sm`. `footer`: one 28px row per turn
     * at `T` xs, all turns kept, the list showing three rows and scrolling the rest.
     * Since 2.510.6.
     */
    size?: VoiceTurnStripSize;
    /** The "Keep transcripts on this device" switch's state. The switch renders when `onKeepTranscriptChange` is set. */
    keepTranscript?: boolean;
    onKeepTranscriptChange?: (on: boolean) => void;
    /** Renders a quiet "History" control (the host opens its log view). */
    onOpenLog?: () => void;
    className?: string;
    'data-testid'?: string;
}

export declare type VoiceTurnStripSize = 'footer' | 'panel';

/**
 * The living mark of a voice: soft dots along a moving wave that fades out
 * along its length. It drifts at rest, follows the sound level while listening
 * and speaking, and sends a bright knot to and fro while thinking. From a 20px
 * glyph in a button to a 200px strip.
 *
 * All waves share one frame loop; one that is off screen, in a hidden tab or
 * `off` takes no part in it. Under `prefers-reduced-motion` each state is one
 * still picture.
 */
export declare function VoiceWave({ state, level, width, height, tone, label, className, 'data-testid': testId, }: VoiceWaveProps): JSX.Element;

export declare interface VoiceWaveProps {
    /** Default `rest`, a quiet drift. */
    state?: VoiceWaveState;
    /**
     * Loudness 0 to 1, followed while `listening` and `speaking`. A function is
     * read once per frame, so a microphone meter need not re-render React.
     */
    level?: VoiceLevel;
    /** Size in CSS px (a number) or any CSS length. Absent, the wave fills its parent. */
    width?: number | string;
    height?: number | string;
    /**
     * `theme` (default) draws in the host's primary and info colours; `current`
     * in the text colour around it, for a wave on a filled button.
     */
    tone?: 'theme' | 'current';
    /** Names the wave for a screen reader. Absent, it is decoration and hidden from one. */
    label?: string;
    className?: string;
    'data-testid'?: string;
}

/** What the wave says: at rest, hearing you, working, talking, or switched off. */
export declare type VoiceWaveState = 'off' | 'rest' | 'listening' | 'thinking' | 'speaking';

/** The wave for a voice session's phase. */
export declare function voiceWaveState(phase: VoicePhase): VoiceWaveState;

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
