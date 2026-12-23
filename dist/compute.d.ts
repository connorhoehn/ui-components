import { Context } from 'react';
import { ForwardRefExoticComponent } from 'react';
import { JSX } from 'react';
import { ReactNode } from 'react';
import { RefAttributes } from 'react';

/**
 * The agent's current run as a checklist — done, in flight, elapsed. Free:
 * it reads the same tail stream.
 */
export declare const AGENT_PANE_KIND: PaneKind;

/** Statuses a person reads as "an agent is in play here". */
export declare const AGENT_STATUSES: readonly ComputeStatus[];

/** One acceptance criterion of the run's work item. */
export declare interface AgentCriterion {
    id: string;
    title: string;
    /** `met` only when its check passed. */
    state: 'open' | 'working' | 'met' | 'failed';
    step?: AgentStepId | null;
    /** What was done in each step; shown while the criterion is open. Default: the four names, from `step`. */
    steps?: readonly AgentCriterionStep[];
}

export declare interface AgentCriterionStep {
    id: string;
    label: string;
    /** What it did or does, in a few words. */
    detail?: string | null;
    state: 'done' | 'current' | 'todo' | 'failed';
    /** ISO timestamp. */
    startedAt?: string | null;
    endedAt?: string | null;
}

/** Milliseconds a node has run by `now`, or null when it never started. */
export declare function agentElapsedMs(node: Pick<AgentRunNode, 'startedAt' | 'endedAt' | 'state'>, now: number): number | null;

/** How much of an agent's log a pane keeps. See `ComputerLabProps.agentLog`. */
export declare type AgentLogDetail = 'steps' | 'results';

/** Something an agent made that a person can look at. */
export declare interface AgentOutput {
    id: string;
    kind: AgentOutputKind;
    title: string;
    /** ISO timestamp. */
    updatedAt?: string | null;
    /** A new one loads it again, without a blank in between. */
    version?: string | number | null;
    /**
     * What a pane shows: a page in a sandboxed frame, an image. Built by the
     * server from the output's id, never from what the agent wrote. A report
     * needs none (see `PanePreview.load`).
     */
    url?: string | null;
    /**
     * Where "Open in a browser tab" goes; without it there is no such button. In
     * a tab of its own nothing here holds the page back any more, so set it only
     * for a route that itself answers with `Content-Security-Policy: sandbox
     * allow-scripts`. That goes for an image too: an SVG can hold a script.
     */
    openUrl?: string | null;
}

export declare type AgentOutputKind = 'page' | 'image' | 'report';

/** A pane for what an agent made, of one kind. One agent and kind is one pane. */
export declare function agentOutputPane(node: AgentRunNode, kind: AgentOutputKind, options?: Pick<PanePreview, 'outputId' | 'onOutputChange' | 'load'>): LabPaneSpec;

export declare function AgentPane({ computer, registerPane, events, log, subject, paneId, colored, bare, reply, prompt, className }: AgentPaneProps): JSX.Element;

export declare interface AgentPaneProps {
    computer: Computer;
    registerPane?: PaneKindContext['registerPane'];
    /** The pane's own events, in place of the computer's `/tail`. */
    events?: PaneEventSource | undefined;
    /**
     * `results`: one line per tool call, whole on a click, with what it printed under it
     * (red when it failed), and the view stays put while someone reads further up.
     * Default `steps`.
     */
    log?: AgentLogDetail | undefined;
    /** The agent of a run this pane is about; its state and times win over the computer's. */
    subject?: PaneSubject | undefined;
    /** Sent with a reply, so a host knows which pane it came from. */
    paneId?: string | undefined;
    /** Paths, results, measures and flags each in their own colour. */
    colored?: boolean | undefined;
    /** Without the bar under the log. */
    bare?: boolean | undefined;
    /** False says what is asked with no field to answer in. Default true. */
    reply?: boolean | undefined;
    /** A prompt after the last line, to type to the agent. Default false. */
    prompt?: boolean | undefined;
    className?: string;
}

/** A nudge for the eye. A new `at` plays it again. */
export declare interface AgentPulse {
    /** A message arrived; something happened after a quiet spell; or it waits for a person, which keeps an amber edge until it is taken away. */
    kind: 'message' | 'activity' | 'stuck';
    /** When it happened, as `Date.now()`. */
    at: number;
}

/** One thing a node did. */
export declare interface AgentRunEvent {
    nodeId: string;
    /** Rising within a node; a repeat is dropped. */
    seq: number;
    /** ISO timestamp. */
    at: string;
    /** `said`: the owner's own words to it. */
    kind: 'tool' | 'result' | 'text' | 'state' | 'said';
    tool?: string;
    /** The tool's input: its argument object, or just the command or path. */
    input?: string | Record<string, unknown>;
    /**
     * Ties a `result` to its `tool` when several calls run at once. Absent, a
     * result closes the oldest open call of the same `tool`.
     */
    callId?: string;
    /** `result`: false when the call failed. */
    ok?: boolean;
    /** `result`: what it printed. `text`: what the agent said. `said`: what it was told. `state`: the new state. */
    text?: string;
}

export declare interface AgentRunEventSink {
    events: (events: readonly AgentRunEvent[]) => void;
    connected: (connected: boolean) => void;
    error: (message: string | null) => void;
}

/**
 * A pane's source over agent-run events. `start` loads and follows a node's
 * events and returns how to stop; events already seen (by `seq`) are dropped,
 * so a reconnect may replay from anywhere.
 */
export declare function agentRunEventSource(id: string, start: (sink: AgentRunEventSink) => () => void): PaneEventSource;

/** One agent-run event as a `/tail` frame. */
export declare function agentRunFrame(event: AgentRunEvent): StreamEvent;

/** One agent of a run. A number nobody knows is null, and is not drawn. */
export declare interface AgentRunNode {
    id: string;
    parentId: string | null;
    kind: AgentRunNodeKind;
    name: string;
    /** What it was sent to do, in a few words. */
    task?: string | null;
    state: AgentRunState;
    /** ISO timestamp. */
    startedAt?: string | null;
    endedAt?: string | null;
    tokens?: number | null;
    toolCalls?: number | null;
    model?: string | null;
    /** The computer it runs on, when the fleet has one for it. */
    machineId?: string | null;
    costUsd?: number | null;
    /** The agent's one number, the same in the tree and on its pane, for people to say. Keep it for the whole run. */
    number?: number | null;
    /** The criterion it works on. */
    criterionId?: string | null;
    step?: AgentStepId | null;
    /** One short thing that is true right now: `17 of 18 passing`. */
    fact?: string | null;
    /** What it waits for while its state is `waiting`. */
    waiting?: AgentWaiting | null;
    /** What it made that can be looked at. */
    outputs?: readonly AgentOutput[] | null;
}

export declare type AgentRunNodeKind = 'coordinator' | 'agent' | 'step';

/** A pane for one node of an agent run. The pane's id is the node's, so opening it twice is one pane. */
export declare function agentRunPane(node: AgentRunNode, options?: {
    events?: PaneEventSource;
    kindId?: string;
    context?: readonly string[];
    prompt?: boolean;
}): LabPaneSpec;

/** How far a run is, in one line: the criteria met, and a thin grey bar. */
export declare function AgentRunProgress({ criteria, className, 'data-testid': testId }: AgentRunProgressProps): JSX.Element;

export declare interface AgentRunProgressProps {
    criteria: readonly AgentCriterion[];
    className?: string;
    'data-testid'?: string;
}

export declare interface AgentRunRow {
    node: AgentRunNode;
    depth: number; /** For each level above, whether its line goes on below this row. */
    lines: boolean[];
    last: boolean;
    hasChildren: boolean;
}

/**
 * A run's nodes in tree order, each parent before its children and siblings as
 * given. A node whose parent is missing stands at the top; a loop is cut.
 */
export declare function agentRunRows(nodes: readonly AgentRunNode[], collapsed?: ReadonlySet<string>): AgentRunRow[];

export declare type AgentRunState = 'queued' | 'running' | 'waiting' | 'done' | 'failed' | 'stopped';

/**
 * The agents of a run as a tree: who sent whom, what state each is in, what it
 * was sent to do, for how long and with how many tokens. One line per agent,
 * no table and no headings; a number nobody knows is left out.
 *
 * Arrow keys walk the rows (Left and Right fold a branch or step between
 * parent and child), Home and End jump, Enter or Space picks, and ⌘ or Ctrl
 * with a pick asks for the row beside what is already open (`toggle`).
 */
export declare function AgentRunTree(props: AgentRunTreeProps): JSX.Element;

export declare interface AgentRunTreeProps {
    /** The run's nodes; `parentId` makes the tree. Siblings keep this order. */
    nodes: readonly AgentRunNode[];
    /** The row whose agent has the focus. */
    selectedId?: string | null;
    /** Nodes with a pane open beside the tree; each row wears a mark. */
    openIds?: readonly string[];
    /** A row picked by click, Enter or Space. */
    onSelect?: (node: AgentRunNode, how: {
        toggle: boolean;
    }) => void;
    /**
     * `narrow` is glyph, name, open mark and elapsed. `auto` (default) is that
     * below 32rem of the tree's own width, and adds the task and the tokens
     * above it.
     */
    density?: 'auto' | 'full' | 'narrow';
    /** Fixes the clock, for a recording or a picture. Default: now, ticking while anything runs. */
    now?: number;
    /** Buttons at a row's end, shown on hover and focus; with `criteria`, always on the selected row. */
    rowActions?: (node: AgentRunNode) => ReactNode;
    /** A click on the mark of what an agent made (`AgentRunNode.outputs`). Without it the marks are only marks. */
    onOpenOutput?: (node: AgentRunNode, kind: AgentOutputKind) => void;
    /**
     * The work item's acceptance criteria. The tree is then two levels: the
     * coordinator, and a row per criterion with the agent on it (`criterionId`)
     * folded in. The selected row is open and shows the criterion's steps.
     */
    criteria?: readonly AgentCriterion[];
    /** With `criteria`: what `rowActions` is to an agent, for a criterion nobody has yet. */
    criterionActions?: (criterion: AgentCriterion) => ReactNode;
    /** By node id: flashes the row once; `stuck` also keeps an amber edge. */
    pulse?: Readonly<Record<string, AgentPulse | undefined>>;
    /** Default `Agents`. */
    label?: string;
    className?: string;
    'data-testid'?: string;
}

/** The four steps of a piece of work, in order. */
export declare type AgentStepId = 'design' | 'develop' | 'test' | 'finish';

/** Something an agent cannot go on without: a command to allow, or a question. */
export declare interface AgentWaiting {
    kind: 'approval' | 'question';
    /** The command, or the question. */
    text: string;
}

/**
 * Add one frame to the steps, keeping tool results: a call carries its whole
 * input, and the result that answers it lands on the call itself. Everything
 * else is `reduceTailFrame`.
 */
export declare function appendTailFrame(steps: readonly TaskStep[], event: StreamEvent, at: number): TaskStep[];

/**
 * Rebuild a tree from its own leaves in a named arrangement.
 *
 * Panes keep their ids, computers and kinds — only the splits are new — so a
 * terminal reattaches to the same PTY and focus stays where it was. Returns
 * the root unchanged for a single pane, which has nothing to arrange.
 */
export declare function arrangePanes(root: PaneNode, arrangement: PaneArrangement, nextSplitId: () => string, 
/** `lead`: panes that share the row of another one, by id. */
beside?: ReadonlyMap<string, string>): PaneNode;

/** Boxes that want attention first, then busy ones, then the rest. */
export declare const ATTENTION_ORDER: Record<ComputeStatus, number>;

/**
 * Build a tree from `find -printf "%y %p"` output.
 *
 * Markers: `d` directory, `f` (and anything else) file, `p` a directory that
 * was pruned. Pruned entries are kept as unexpandable stubs so `node_modules`
 * shows as present-but-not-listed rather than silently vanishing — a missing
 * directory and an unlisted one look identical otherwise.
 */
export declare function buildWorkspaceTree(lines: string[]): WorkspaceNode[];

export declare function byAttention(a: Computer, b: Computer): number;

/**
 * Bytes per second over the trailing window, from the steps' own timestamps.
 *
 * Measured on the text that arrived, not guessed from a frame count: "2.4
 * KB/s" means that much log reached this pane in the last ten seconds, and a
 * stream that has gone quiet reads 0 B/s rather than its lifetime average.
 */
export declare function byteRate(steps: readonly TaskStep[], now: number, windowMs?: number): number;

export declare type ChooserRow = {
    kind: 'pane';
    id: string;
    pane: PaneLeaf;
    computer: Computer;
} | {
    kind: 'computer';
    id: string;
    computer: Computer;
} | {
    kind: 'project';
    id: string;
    project: ProjectRollup;
};

/** Which palette a lab surface paints in. */
declare type ChromeTone = 'code' | 'app';

/** Clear everything this module persists. For a tenant or account switch. */
export declare function clearComputeStorage(): void;

/** `08:08:41` — the log's own clock, local time, seconds resolution. */
export declare function clockTime(at: number): string;

/**
 * What to do about a close code, and what to tell the operator.
 *
 * Two must NOT retry: 1003 means we sent text on a binary-only socket, so
 * reconnecting repeats the mistake; 4000 means another client claimed this
 * shell, and retrying would have two operators fighting over one terminal.
 */
export declare function closeAdvice(code: number): {
    retry: boolean;
    text: string;
};

/**
 * Remove a pane; its sibling takes the split's place.
 *
 * Returns the root unchanged when `paneId` is the only pane — a window with
 * no panes has nothing to render and no way back, so the last one is not
 * closeable. The caller closes the window instead.
 */
export declare function closePane(root: PaneNode, paneId: string): PaneNode;

export declare function closeShell(id: string): void;

export declare function CommandOutputPane({ command, lines, running, exitCode, onOpenShell, id, className, 'data-testid': testId, }: CommandOutputPaneProps): JSX.Element;

export declare interface CommandOutputPaneProps {
    /** The command that produced the output; shown as the title. */
    command: string;
    lines: LogLine[];
    /** True while the command is still running. */
    running?: boolean;
    /** Exit code of a finished run. Non-zero reads as a failure. */
    exitCode?: number;
    /** Renders an "Open shell" action when provided. */
    onOpenShell?: () => void;
    /** Identifies the pane in test ids: `command-output-<id>`. */
    id?: string;
    className?: string;
    'data-testid'?: string;
}

export declare const COMPUTE_STATUS: Record<ComputeStatus, StatusMeta>;

/**
 * All of them. Enumerate this rather than listing keys by hand — a key added
 * in a later version is then cleared without the host changing anything.
 */
export declare const COMPUTE_STORAGE_KEYS: readonly string[];

export declare interface ComputeClient {
    /** Runtime-wide deployment state. */
    getStatus(signal?: AbortSignal): Promise<ComputeRuntimeStatus>;
    /** The whole fleet, server-owned. */
    listComputers(signal?: AbortSignal): Promise<Computer[]>;
    /**
     * Mint a new session (microVM + workspace).
     *
     * Takes an object rather than a bare label because `projectId` is the field
     * that matters: a computer created without one is an anonymous charge
     * against the account, which is exactly what cost-centre tracking exists to
     * avoid.
     */
    createComputer(input?: CreateComputerInput): Promise<Computer>;
    /**
     * Projects a computer can be charged to, with their budgets.
     *
     * Optional: a deployment with no notion of projects simply omits it, and the
     * surface groups by computer as before rather than showing an empty rail.
     */
    listProjects?(signal?: AbortSignal): Promise<ComputeProject[]>;
    /** Re-adopt a session the server has forgotten but the client still knows. */
    adoptComputer(input: {
        sessionId: string;
        label: string;
        createdAt: string;
    }): Promise<void>;
    renameComputer(id: string, label: string): Promise<void>;
    /** Drop the box from the registry. The workspace survives until idle expiry. */
    removeComputer(id: string): Promise<void>;
    /**
     * Stop the session. The workspace persists; the next invoke resumes it.
     *
     * Takes the runtime **session id**, not the registry id. The server rejects
     * anything under 33 characters, and a `Computer.id` passed here (it is the
     * last 8 characters of the session) fails with a 400 that reads like a
     * server bug.
     */
    stopSession(sessionId: string): Promise<void>;
    /** Run an agent task. Resolves when the stream ends. */
    runTask(sessionId: string, body: {
        prompt: string;
        resume: boolean;
        model?: string;
    }, onEvent: (ev: StreamEvent) => void, signal?: AbortSignal): Promise<void>;
    /**
     * Run a shell command and stream its output. Resolves when it exits.
     *
     * `mode` is the server's vocabulary: `safe` runs only the allowlisted
     * commands, `full` runs a real shell. Anything needing a pipe, a quote, a
     * redirect or a subshell — which includes the workspace-listing commands in
     * `workspaceTree.ts` — requires `full`, and a deployment can disable full
     * mode entirely, so handle the 400.
     */
    runCommand(sessionId: string, body: {
        command: string;
        mode?: ExecMode;
        cwd?: string;
    }, onEvent: (ev: StreamEvent) => void, signal?: AbortSignal): Promise<void>;
    /** Presigned WebSocket URL for an interactive PTY. */
    getShellUrl(sessionId: string, shellId?: string): Promise<ShellUrl>;
    /**
     * How to tail a box's run events.
     *
     * Not a bare string, because `EventSource` cannot carry headers: a host
     * authenticating with `headers` would get a 401 here while every other
     * route worked. `withCredentials` is what a cookie-authenticated
     * deployment needs; `headers` is returned so a host using header auth knows
     * it must tail some other way rather than silently failing.
     */
    tail(boxId: string): TailTarget;
}

export declare interface ComputeClientOptions {
    /** Base path of the fleet API. Default `/api/devbox`. */
    baseUrl?: string;
    /** Extra headers on every request — auth, tenant, tracing. */
    headers?: Record<string, string>;
    /**
     * Cookie policy. Default `'include'`, because the reference backend gates
     * every route on a session cookie.
     */
    credentials?: RequestCredentials;
    /** Swappable for tests. Defaults to the global `fetch`. */
    fetchImpl?: typeof fetch;
}

export declare interface ComputeContextValue {
    client: ComputeClient;
    computers: Computer[];
    /** `'fixture'` means the fleet on screen is sample data. Say so in the UI. */
    source: ComputeSource;
    isLoading: boolean;
    error: string | null;
    runtime: ComputeRuntimeStatus | null;
    runtimeError: string | null;
    /** Models offered in the composer, already filtered by the runtime allowlist. */
    models: ComputeModel[];
    /**
     * Projects a computer can be charged to, joined to the live fleet.
     *
     * Empty when the deployment has no notion of projects — surfaces should
     * fall back to grouping by computer rather than rendering an empty rail.
     */
    projects: ProjectRollup[];
    /** True when projects are unavailable here, as opposed to merely none existing. */
    projectsAbsent: boolean;
    /**
     * Whether the operator may mutate anything — provision, stop, remove, run.
     * The reference deployment gates these on a `ManageDevbox` capability;
     * read-only viewers still get the whole surface, minus the buttons.
     */
    canManage: boolean;
    /**
     * Pane kinds available in the multiplexer, in toggle order. The first is
     * what a new pane gets.
     */
    paneKinds: PaneKindRegistry;
    refresh: () => Promise<void>;
    create: (input?: CreateComputerInput) => Promise<Computer>;
    rename: (id: string, label: string) => Promise<void>;
    remove: (id: string) => Promise<void>;
    stop: (sessionId: string) => Promise<void>;
    /** Host-supplied toast sink. Defaults to a no-op. */
    notify: (notice: ComputeNotice) => void;
}

export declare function ComputeDock({ hotkeys, reconcile, className }: ComputeDockProps): JSX.Element | null;

export declare interface ComputeDockProps {
    /**
     * Bindings for the dock's own keys. Defaults on; pass false where the host
     * owns the keyboard, or where the dock is embedded in a surface that already
     * binds these chords.
     */
    hotkeys?: boolean;
    /**
     * Reconcile open tabs against the live fleet. Default true when a
     * ComputeProvider is above; a tab whose computer no longer exists can never
     * connect, and it sits there failing in a way indistinguishable from a
     * service problem.
     */
    reconcile?: boolean;
    className?: string;
}

/** A model the box will accept for an agent task. */
export declare interface ComputeModel {
    /** Sent verbatim to the container — a Bedrock inference-profile id. */
    id: string;
    label: string;
    hint: string;
}

export declare interface ComputeNotice {
    tone: 'success' | 'error' | 'info';
    title: string;
    detail?: string;
}

/**
 * A project a computer can be charged to.
 *
 * Budgets live here rather than on the box because a project outlives any
 * individual computer: boxes are provisioned, reaped on idle and re-created
 * constantly, and a budget that died with the box would be useless. The
 * numbers are all optional because a host may know some and not others —
 * render what you have and say nothing about the rest, rather than showing a
 * confident zero.
 */
export declare interface ComputeProject {
    id: string;
    name: string;
    /** Allocated for the current period. */
    budgetUsd?: number;
    /** Spent against `budgetUsd` so far this period. */
    spentUsd?: number;
    /**
     * Recurring cost of simply keeping this project's automation running — the
     * floor an allocation has to clear before any new work fits inside it. Shown
     * against the budget because "60% spent" means something very different when
     * half of it is a floor nobody chose this month.
     */
    maintenanceUsd?: number;
    /** Tokens consumed this period, and the ceiling if the host enforces one. */
    tokensUsed?: number;
    tokenBudget?: number;
    /** Automations attached to this project. */
    botCount?: number;
    /** ISO date the budget period resets, for the meter's note. */
    periodResetsAt?: string;
}

export declare function ComputeProvider({ children, client: providedClient, clientOptions, computers: providedComputers, useFixtures, pollIntervalMs, canManage, enabled, models: providedModels, projects: providedProjects, paneKinds, onNotify, }: ComputeProviderProps): JSX.Element;

export declare interface ComputeProviderProps {
    children: ReactNode;
    /** Bring your own transport. Overrides `clientOptions`. */
    client?: ComputeClient;
    /** Configure the reference client — base path, headers, credentials. */
    clientOptions?: ComputeClientOptions;
    /** Host-supplied fleet. Wins over the network; useful for stories. */
    computers?: Computer[];
    /** Render sample data when nothing real is available. Default true. */
    useFixtures?: boolean;
    /** Poll interval for the fleet. 0 disables. Default 5s. */
    pollIntervalMs?: number;
    /** Default false is deliberate: never render mutating controls on a guess. */
    canManage?: boolean;
    /**
     * Whether to talk to the backend at all. Default true.
     *
     * Set false for a viewer who cannot reach the API. A deployment is very
     * likely to gate the whole compute router on one capability — the reference
     * one gates every route on `ManageDevbox` — and a provider mounted high in
     * an app shell polls on a timer for *every* user on *every* page. Without
     * this, that is a 403 every few seconds per unauthorized user, plus one
     * status call per mount, and it is invisible in development because the
     * developer is always authorized.
     *
     * Disabled, the provider fetches nothing and reports an empty fleet, so the
     * surface can still mount and render its own empty state.
     */
    enabled?: boolean;
    /** Full model catalogue; intersected with the runtime's allowlist. */
    models?: ComputeModel[];
    /** Host-supplied projects. Wins over the client's `listProjects`. */
    projects?: ComputeProject[];
    /**
     * Replace or extend the pane kinds. Defaults to the built-in agent and
     * terminal panes; pass `[...DEFAULT_PANE_KINDS, myKind]` to add one, or an
     * entirely different list to take over. Order is the toggle order, and the
     * first entry is the default kind for a new pane.
     */
    paneKinds?: PaneKindRegistry;
    onNotify?: (notice: ComputeNotice) => void;
}

export declare interface Computer {
    /** Short registry id — the handle every route and query string uses. */
    id: string;
    /** Operator-facing name, e.g. `computer-1`. */
    label: string;
    /** AgentCore runtimeSessionId. Must be ≥33 chars; this is the real address. */
    sessionId: string;
    /** ISO timestamp. */
    createdAt: string;
    status?: ComputeStatus;
    lastActivityAt?: string;
    /**
     * Milliseconds until the reaper stops this box — the sooner of the two
     * deadlines below.
     *
     * Absent on a box just returned from a create or a rename: the server
     * attaches the countdown only when listing the fleet. Treat "no deadline"
     * as unknown, never as "never expires".
     */
    stopsInMs?: number;
    /** Milliseconds of idleness left before the reaper stops it. */
    idleMsLeft?: number;
    /** Milliseconds until the hard lifetime ceiling, regardless of activity. */
    lifetimeMsLeft?: number;
    /** One-line description of the run in flight, when there is one. */
    currentTask?: string;
    lastResult?: ComputeRunResult;
    /**
     * The project this box is charged to.
     *
     * This is what makes a computer a cost centre rather than an anonymous
     * charge against the account. It is also the single most useful field on a
     * pane you are not looking at: a fleet named `computer-1..6` is unreadable,
     * and the same fleet grouped by what each one is working on is a dashboard.
     */
    projectId?: string;
    /** Display name for `projectId`, denormalised so a row renders without a join. */
    project?: string;
    /** Dollars charged to this box so far, across every run on it. */
    spendUsd?: number;
    /** Tokens consumed by this box so far. Tracked apart from dollars — see `ComputeProject`. */
    tokensUsed?: number;
    /** Absolute path the workspace was cloned into, when the host knows it. */
    workspace?: string;
    /**
     * Fraction (0–1) of the agent's context window in use on this box.
     *
     * Optional because it is only known when the runtime reports it — a box
     * that has never run, or an older image, simply has no number, and the
     * status line omits the field rather than showing a confident zero.
     */
    contextUsed?: number;
    /** Model the last (or current) run resolved to, as reported by the runtime. */
    activeModel?: string;
    /**
     * What sort of computer this is. Absent means `microvm`, the provisioned
     * AgentCore box every field above was written for.
     *
     * `local` is a developer's paired machine riding the same fleet: it can take
     * work and stream a log, but it has no PTY and is never provisioned or
     * stopped from here. Pane kinds read this through `appliesTo` so a laptop is
     * never handed a terminal it cannot back, and the workspace rail draws it
     * with a laptop glyph instead of a status dot.
     */
    kind?: ComputerKind;
}

/** See `Computer.kind`. */
export declare type ComputerKind = 'microvm' | 'local';

export declare function ComputerLab({ open, onClose, focusComputerId, variant, chrome: chromeTone, keymap, leader, idleWindowMs, appearance, title, headerActions, onInstruct, single, view: hostView, onViewChange, emptyPanes, agentLog, showUnknownFacts, showPaneMode, instructionAccessory, instructionText, onInstructionTextChange, instructionTarget, paneHeader, terminalTone, instructionBar, panePulse, onDecide, paneActions, onOpenOutput, className, }: ComputerLabProps): JSX.Element | null;

export declare interface ComputerLabProps {
    open: boolean;
    onClose: () => void;
    /**
     * Keyboard bindings. Defaults to `DEFAULT_KEYMAP` — plain Mac chords, chosen
     * from the ones a browser actually forwards to the page. Pass your own to
     * rebind; nothing in the component hardcodes a chord.
     */
    keymap?: readonly KeyBinding[];
    /**
     * Optional tmux-style prefix key. Off by default.
     *
     * When set, every binding that carries a `leaderKey` *also* answers to
     * `leader → key`, on top of its direct chord. Both models work at once, so
     * turning this on takes nothing away — pass `TMUX_LEADER` to try it.
     */
    leader?: LeaderConfig | null;
    /** Denominator for the per-pane expiry meters. */
    idleWindowMs?: number;
    /**
     * Open with this computer in focus — a deep link's landing spot.
     *
     * Applied ONCE per distinct value, not held: it places you and then gets out
     * of the way, so moving to another pane afterwards is not undone on the next
     * render. If the computer already has a pane in the active window that pane
     * is focused; otherwise the focused pane is retargeted to it, which keeps a
     * deliberate split from being torn down by a link.
     *
     * An id that is not in the fleet is ignored rather than cleared: it usually
     * means the fleet has not loaded yet, and blanking the pane on the way to
     * finding out is a worse answer than doing nothing.
     */
    focusComputerId?: string | null;
    /**
     * How the lab occupies the page.
     *
     * `overlay` (default) covers the viewport — the lab as a mode you enter,
     * which is right when it is summoned over whatever you were doing.
     *
     * `inline` fills its container instead, so a host that routes to the lab as
     * a *page* keeps its own nav and header around it. The difference is not
     * only cosmetic: an overlay is `role="dialog" aria-modal`, which tells a
     * screen reader the rest of the page is inert. That is a lie when the lab is
     * the page's content and the app's navigation is still right there, so the
     * inline variant drops both.
     */
    variant?: 'overlay' | 'inline';
    /**
     * Which palette the lab's *chrome* uses — top bar, rail, command line.
     *
     * `code` is the terminal family (Catppuccin, permanently dark). Right for an
     * overlay, which is a place you enter and where the whole viewport is the
     * lab.
     *
     * `app` re-points the same tokens at the host's surface/border/text, so the
     * chrome takes the host's theme and flips with it. Without this the lab is a
     * dark slab dropped into a light page — it reads as an embedded widget
     * rather than part of the app, which is exactly the "feels like an iframe"
     * complaint.
     *
     * Panes are NOT affected either way: a terminal is dark, and the remap is
     * applied to the chrome containers rather than the root precisely so it does
     * not inherit into them. Defaults to `app` for an inline lab and `code` for
     * an overlay, which is what each is usually for.
     *
     * @see `../lib/chromeTokens` for the map itself and where it may be applied.
     */
    chrome?: ChromeTone;
    /**
     * `classic` (default) is the tmux-shaped lab: window tabs, a two-list rail,
     * code-family frames and a broadcast prompt. `workspace` is the same
     * multiplexer under host-themed chrome — a header with the fleet's status
     * pills, + Computer and Keys; a tabbed, searchable, numbered rail grouped by
     * project; card panes with a kind menu and a status badge; and an
     * instruction bar that targets the focused pane, a selection, or the whole
     * fleet. Keyboard, layout persistence and pane kinds are shared.
     */
    appearance?: 'classic' | 'workspace';
    /** Workspace header title. `null` drops it when the host titles the page. Default `Computer Lab`. */
    title?: ReactNode | null;
    /** Workspace header: host actions after + Computer and Keys. */
    headerActions?: ReactNode;
    /**
     * Workspace instruction bar, `Nudge` mode: deliver an instruction to the
     * computers in scope through the host's own route (a governed dispatch, a
     * queue). Resolve with how many took it; reject to report a refusal (a 403,
     * a budget brake) and the text is kept for a retry.
     *
     * Absent, the lab runs it as an agent task on each targeted microVM through
     * the provider's client (`runTask`, resume on). Laptops are skipped on that
     * path: they have no runtime session to resume.
     */
    onInstruct?: (instruction: LabInstruction) => Promise<LabInstructionOutcome | void>;
    /**
     * One computer (since NEXT; `workspace` appearance only): no header, no
     * fleet rail and no "Jump to a computer", and the instruction bar sends to
     * the focused pane only (no scope menu). Pair it with `focusComputerId`.
     * `ComputerWorkspace` is this with its own height. Default false.
     */
    single?: boolean;
    /**
     * The layout, held by the host (`workspace` appearance): which panes are
     * open, what each shows, which has the focus, which is expanded, and the
     * arrangement. The lab draws it and reports every change a person makes
     * through `onViewChange`; pass the new view back. Nothing is read from or
     * written to the saved layout, there is one window, panes stay mounted when
     * others open and close, and past two rows the field scrolls. A focus that
     * the host sets moves the border and leaves the keyboard where it is, so a
     * tree beside the lab can be walked with the arrow keys.
     *
     * A pane's identity is its `id`, not its computer: several panes may run on
     * one computer, each with its own `events` and `subject` (see `agentRunPane`).
     */
    view?: LabView;
    onViewChange?: (view: LabView, change: LabViewChange) => void;
    /** With `view`: what to show when no pane is open. */
    emptyPanes?: ReactNode;
    /**
     * `results` keeps what each tool call printed: a failed one in the error
     * colour, a finished one shown finished, each command one line that opens
     * whole on a click. `steps` (default) lists the calls alone.
     */
    agentLog?: AgentLogDetail;
    /** Workspace panes: false leaves out a model or cost nobody reported, in place of `$—`. Default true. */
    showUnknownFacts?: boolean;
    /**
     * Workspace panes: false leaves out the word on how a pane is attached
     * (`watching`, `read-only`). A terminal still says `PTY`, since it holds one
     * of the shells. Default true.
     */
    showPaneMode?: boolean;
    /** Workspace instruction line: a control before Send, such as a `VoiceHoldButton`. */
    instructionAccessory?: ReactNode;
    /** The instruction line's words, held by the host: spoken words appear here as they are heard. Absent, the lab holds them. */
    instructionText?: string;
    onInstructionTextChange?: (text: string) => void;
    /**
     * Point the instruction line at something with no pane. The line names it,
     * `onInstruct` gets it as `target` with no computers, and no pane wears the
     * focus border. Clear it when `onViewChange` reports a `focus`.
     */
    instructionTarget?: LabInstructionTarget | null;
    /**
     * Workspace panes: `compact` is one 28px row with the pane's number, name and
     * state, and its actions on hover, focus and touch. The kind menu moves into
     * the ⋯ menu, the log loses its own bars, and the model is a faint mark over
     * the log's corner (`LabPaneSpec.overlay`). Default `full`.
     */
    paneHeader?: 'full' | 'compact';
    /**
     * Workspace panes: `graphite` is dark grey in the light and the dark theme,
     * with tools, paths, results and measures each in their own colour.
     * Default `theme`: the lab's palette.
     */
    terminalTone?: 'theme' | 'graphite';
    /**
     * Workspace: false leaves out the instruction bar, for a lab that is spoken
     * to. `/`, or a button in the toolbar, opens a one-line field in its place;
     * it sends as the bar does. Default true.
     */
    instructionBar?: boolean;
    /** Workspace, by pane id: flashes the pane's ground once; `stuck` also keeps an amber edge. */
    panePulse?: Readonly<Record<string, AgentPulse | undefined>>;
    /** With `paneHeader="compact"`: the host's own icon button in a pane's header, always there, left of the time. */
    paneActions?: (pane: LabPaneSpec) => ReactNode;
    /** With `paneHeader="compact"`: a click on the mark of what a pane's agent made (`LabPaneSpec.outputs`). `openBeside` with `agentOutputPane` is the usual answer. */
    onOpenOutput?: (pane: LabPaneSpec, kind: AgentOutputKind) => void;
    /** Workspace: puts Approve and Reject beside a command a pane waits with (`PaneSubject.waiting`). */
    onDecide?: (pane: LabPaneSpec, decision: 'approve' | 'reject') => void | Promise<void>;
    className?: string;
}

/** Outcome of the last agent run on a box. */
export declare interface ComputeRunResult {
    subtype: string;
    turns: number;
    durationMs: number;
    costUsd: number;
}

/** Runtime-wide state — one per deployment, not per computer. */
export declare interface ComputeRuntimeStatus {
    deployed: boolean;
    runtimeArn: string | null;
    runtimeName: string;
    /** Commands the restricted (non-full-exec) command API will run. */
    commandAllowlist: string[];
    fullExecEnabled?: boolean;
    /**
     * True only when the DEPLOYED image understands a per-task model. An older
     * image silently ignores the field, so offering the picker anyway would let
     * an operator choose Opus and quietly get the default.
     */
    perTaskModel?: boolean;
    defaultModel?: string | null;
    allowedModels?: string[];
    /** Absolute path of the persistent workspace, e.g. `/mnt/workspace`. */
    workspace?: string;
}

/**
 * One computer's workspace (since NEXT): its panes, the pane toolbar and the
 * Nudge bar, with no fleet rail and no lab header, at a height of its own,
 * for a detail section under a computers table. It is `ComputerLab
 * appearance="workspace" variant="inline" single` (same keyboard, pane kinds
 * and saved layout); mount it inside a `ComputeProvider`.
 */
export declare function ComputerWorkspace({ computerId, onInstruct, size, keymap, leader, idleWindowMs, chrome, className, }: ComputerWorkspaceProps): JSX.Element;

export declare interface ComputerWorkspaceProps {
    /** The computer whose panes this shows. Must be in the `ComputeProvider` fleet. */
    computerId: string;
    /** Nudge route, as `ComputerLab onInstruct`; absent, the provider's client runs it. */
    onInstruct?: (instruction: LabInstruction) => Promise<LabInstructionOutcome | void>;
    /** Default `md` (34rem, at most 75vh). */
    size?: ComputerWorkspaceSize;
    keymap?: readonly KeyBinding[];
    leader?: LeaderConfig | null;
    idleWindowMs?: number;
    /** Chrome palette. Default `app`. */
    chrome?: ChromeTone;
    className?: string;
}

/** How tall `ComputerWorkspace` draws (since NEXT). */
export declare type ComputerWorkspaceSize = 'sm' | 'md' | 'lg';

/**
 * Where the fleet on screen came from.
 *
 * `'fixture'` means synthetic sample data — surface it, never let invented
 * boxes look like a live fleet.
 */
export declare type ComputeSource = 'fixture' | 'remote' | 'provided';

/**
 * What a computer is doing, as the fleet reports it.
 *
 * `waiting` is the one that is not obvious: the last agent run ended by asking
 * the operator a question, so the box is idle but the work is not finished.
 * It reads as a distinct state because the action it wants — reply — is
 * different from the action an `idle` box wants.
 *
 * `provisioning` is a box that has been minted but whose microVM is not up
 * yet: it cannot take a shell or a task, and it is not idle either. It turns
 * `running` on the box's first `task_started`.
 */
export declare type ComputeStatus = 'provisioning' | 'idle' | 'running' | 'waiting' | 'stopped' | 'error';

/** Total descendants, for the collapsed-directory count. */
export declare function countDescendants(node: WorkspaceNode): number;

export declare function countPanes(node: PaneNode): number;

export declare function createComputeClient(options?: ComputeClientOptions): ComputeClient;

export declare interface CreateComputerInput {
    label?: string;
    /** Project to charge this computer to. */
    projectId?: string;
}

/**
 * The current run's steps — everything since the last run boundary.
 *
 * A box that has run five tasks has five runs in its tail; the checklist is
 * about the one in front of you. A boundary is a dispatcher job start or a
 * `task_started` meta step, whichever came last.
 */
export declare function currentRun(steps: readonly TaskStep[]): TaskStep[];

/** Cycle docked → grid → stack → floating, so one key reaches every layout. */
export declare function cycleLayout(): void;

/** Next / previous pane in layout order — the `⌃a o` cycle. */
export declare function cyclePane(root: PaneNode, paneId: string, delta: number): string | null;

/** Cycle tabs, tmux-style. `delta` of 1 is next, -1 is previous. */
export declare function cycleShell(delta: number): void;

/**
 * Denominator for the expiry meter.
 *
 * The reaper's idle window is server policy and is not reported, so the meter
 * needs an assumed full scale. An hour matches the reference deployment; a
 * host running a different policy passes its own rather than watching every
 * box render as permanently nearly-full.
 */
export declare const DEFAULT_IDLE_WINDOW_MS: number;

/**
 * The defaults.
 *
 * ⌘ and ⌃ are accepted interchangeably so the same bindings work on a
 * non-Mac keyboard without a second table.
 */
export declare const DEFAULT_KEYMAP: readonly KeyBinding[];

/**
 * Terminal first (the default for a new pane), then the classic activity tail,
 * then the workspace lab's two readings of the same stream. Appended rather
 * than reordered so a saved layout and the toggle's first step are unchanged.
 */
export declare const DEFAULT_PANE_KINDS: readonly PaneKind[];

/**
 * The kind a new pane on this computer gets: the first registered kind that
 * applies to it, falling back to the first kind outright so a registry whose
 * every kind refuses still renders something rather than a blank frame.
 */
export declare function defaultKindFor(registry: PaneKindRegistry, computer: Computer | null | undefined): PaneKind | null;

/** A `delivery` frame as a step: "Change posted for review · title · abc1234 · PR #12". */
export declare function deliveryStep(event: Record<string, unknown>): Omit<TaskStep, 'at'>;

/** Ctrl-] detaches: drop the socket, leave the shell alive. */
export declare const DETACH_BYTE = 29;

export declare type Direction = 'left' | 'right' | 'up' | 'down';

/** Dock tabs, layout mode and geometry. */
export declare const DOCK_STORAGE_KEY = "ui-components.computeDock.v1";

export declare interface DockGeometry {
    x: number;
    y: number;
    width: number;
    height: number;
    /** Height of the docked panel; kept separate from the floating window's. */
    dockHeight: number;
}

/**
 * Layouts, because "several terminals" means different things:
 *   docked   — one pane pinned to the bottom, tabbed. Working in one shell.
 *   floating — a draggable window parked over the page.
 *   grid     — every shell tiled and visible at once, tmux-style. Watching.
 *   stack    — a narrow column down the right, page still usable beside it.
 */
export declare type DockMode = 'hidden' | 'docked' | 'floating' | 'grid' | 'stack';

/**
 * Captured command output shown in a read-only dock tab (`openOutputTab`).
 * Never persisted: the lines are a snapshot of one run, not a session.
 */
export declare interface DockOutput {
    /** The command that produced the lines; the pane's title. */
    command: string;
    lines: LogLine[];
    running: boolean;
    /** Set once the run has finished. */
    exitCode?: number;
    /** Offered as the pane's "Open shell" action. */
    onOpenShell?: () => void;
}

export declare interface DockShell {
    /** Stable per-tab id; also the AgentCore shellId, so reattach works. */
    id: string;
    /**
     * `'output'` is a read-only tab of captured text (see `output`); it holds
     * no PTY but takes a slot in the same quota. Absent means a live shell.
     */
    kind?: 'shell' | 'output';
    /** Captured output, when `kind` is `'output'`. */
    output?: DockOutput;
    sessionId: string;
    /**
     * Directory to start in.
     *
     * A PTY opens at `/`, which is right for a bare box and wrong when the
     * shell was opened from a specific file or checkout — landing at the
     * filesystem root is a shell you have to orient yourself in before you can
     * use it.
     */
    cwd?: string;
    /** Computer label for the tab. */
    label: string;
    status: ShellStatus;
    /** Output arrived while you were looking at a different tab. */
    unread: boolean;
}

export declare interface DockState {
    mode: DockMode;
    shells: DockShell[];
    activeId: string | null;
    geometry: DockGeometry;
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

/** `4:12`, `1:02:09` — elapsed time as a run clock reads it. */
export declare function elapsed(ms: number): string;

/** The split whose child contains `paneId` along `axis` — the one a resize moves. */
export declare function enclosingSplit(root: PaneNode, paneId: string, axis: SplitDirection): {
    splitId: string;
    onA: boolean;
} | null;

/** Prefix a payload with its channel byte. */
export declare function encodeFrame(channel: number, payload?: Uint8Array): Uint8Array<ArrayBuffer>;

export declare function encodeResize(cols: number, rows: number): Uint8Array<ArrayBuffer>;

/** Server-side execution mode. Mirrors the middleware's own union. */
declare type ExecMode = 'safe' | 'full';

/**
 * A spent 1006 is almost always the shell quota.
 *
 * A runtime already holding ten shells rejects the WebSocket upgrade, and a
 * failed upgrade reaches the browser as 1006 — indistinguishable from a
 * dropped network. Retrying can never clear a quota, so once the attempts are
 * spent, say what it probably is.
 */
export declare function exhaustedAdvice(code: number, retries: number): string | null;

/** Pull the exit code out of a status frame, or null when it carries none. */
export declare function exitCodeOf(frame: ShellStatusFrame): number | null;

/**
 * How close a box is to being reaped, as a 0–1 fraction, plus whether that is
 * worth drawing attention to.
 *
 * `stopsInMs` alone is a number with no scale — "stops in 4m" means nothing
 * without knowing whether the window was five minutes or an hour. The meter
 * needs a denominator, so callers pass the policy window they know about.
 */
export declare function expiryPressure(stopsInMs: number, windowMs: number): {
    fraction: number;
    urgent: boolean;
};

export declare function findLeaf(node: PaneNode, paneId: string): PaneLeaf | null;

export declare const fixtureComputers: Computer[];

/**
 * Sample machines for MachinePresenceMenu. Deliberately uneven, like the
 * projects above: one healthy machine mixing local and platform models, and
 * one stale workstation whose sidecar is queuing offline — the two states the
 * menu exists to distinguish.
 */
export declare const fixtureMachines: MachineNode[];

/**
 * Models the reference container accepts.
 *
 * These are Bedrock inference-profile ids, not first-party model names: the
 * box runs the agent with `CLAUDE_CODE_USE_BEDROCK=1`, so `--model` goes
 * straight to Bedrock. The ids must match the runtime's allowlist exactly —
 * anything off it falls back to the default *silently*, so a mismatch is
 * invisible: you pick the expensive model and quietly get the cheap one.
 */
export declare const fixtureModels: ComputeModel[];

export declare const fixtureRuntimeStatus: ComputeRuntimeStatus;

export declare const fixtureWorkspace: WorkspaceSnapshot;

/** Mirror of the server-owned fleet, for first paint and re-adoption. */
export declare const FLEET_STORAGE_KEY = "ui-components.computeFleet.v1";

export declare interface FleetSummary {
    computers: number;
    agents: number;
    needsYou: number;
    running: number;
    error: number;
    /** Boxes minted whose microVM is not up yet. Not counted as agents: nothing is running. */
    provisioning: number;
}

export declare function focusShell(id: string): void;

/** `45s`, `22m 19s`, `1h 26m`. */
export declare function formatAgentElapsed(ms: number): string;

/** `940`, `407.2k`, `1.24M`. */
export declare function formatAgentTokens(tokens: number): string;

export declare function formatRate(bytesPerSecond: number): string;

/** `84.2k`, `1.3M` — a token count is scale, not an exact figure. */
export declare function formatTokens(tokens: number): string;

/** One scripted frame. `afterMs` is relative to the previous frame. */
declare interface Frame {
    afterMs: number;
    data: Record<string, unknown>;
}

/**
 * Subsequence match, the thing every fuzzy finder actually does.
 *
 * `dba` matches `demo-bravo`. Returns a score where lower is better, so a
 * prefix match beats a match scattered across the whole string — otherwise
 * `demo-alpha` and `demo-bravo` are equally good answers to `da` and the
 * order is whatever the array happened to be in.
 */
export declare function fuzzyScore(text: string, query: string): number | null;

/** A dispatch held at a budget gate — the 409 body of a governed dispatch. */
export declare interface GateRefusal {
    /** `run-budget` / `allocation` / `envelope`, or whatever gate the host names. */
    gate: string;
    /** The flag that would clear it, e.g. `confirmOverEnvelope`. */
    confirmFlag?: string;
    error: string;
    workItemId?: string;
    workItemTitle?: string;
}

/** A `gate_refused` frame as a step: "Held at the envelope gate — … · needs confirmOverEnvelope". */
export declare function gateStep(event: Record<string, unknown>): Omit<TaskStep, 'at'>;

export declare function getDock(): DockState;

/** Bindings grouped for the help sheet, in the order groups are declared. */
export declare function groupBindings(keymap: readonly KeyBinding[]): Array<{
    group: KeyBinding['group'];
    bindings: KeyBinding[];
}>;

/**
 * "6 computers · $0.46 / $95 · 5 bots" — every clause only when known. A
 * project with no allocation shows its spend alone, and a bucket with no bots
 * says nothing about bots rather than "0 bots".
 */
export declare function groupQuickLine(project: Pick<ProjectRollup, 'budgetUsd' | 'spentUsd' | 'liveSpendUsd' | 'botCount'>, count: number): string;

/**
 * Is there an agent in play on this computer?
 *
 * A run in flight, a question pending, or a failure to read. Deliberately not
 * "has a `currentTask`": an idle box keeps the line of its last task, and a
 * paired laptop uses the field for its worker state ("Waiting for work"), so
 * counting it made every computer an agent and the count said nothing. With
 * this rule the Agents count is exactly needs-you + running + error — the
 * three pills beside it.
 */
export declare function hasAgent(computer: Computer): boolean;

export declare const HEARTBEAT_MS = 30000;

/**
 * Route `mock-shell:` URLs to the simulator and leave every other URL alone.
 *
 * Returns the uninstall. Call it on unmount: a demo that swaps the global
 * WebSocket and never puts it back breaks every other live surface on the
 * page, which is a far worse bug than a dead terminal.
 */
export declare function installMockShellSocket(options?: MockShellOptions): () => void;

/**
 * Route `mock-tail:` URLs to the simulator and leave every other URL alone.
 *
 * Returns the uninstall, refcounted so nested consumers do not fight. Call it
 * on unmount: a story that swaps the global EventSource and never puts it back
 * breaks every other live surface on the page, which is a worse bug than an
 * empty pane.
 */
export declare function installMockTailSource(options?: MockTailOptions): () => void;

/** Does this keystroke arm the leader? */
export declare function isLeaderKey(leader: LeaderConfig | null | undefined, event: KeyboardEvent): boolean;

/** A paired laptop rather than a provisioned microVM. */
export declare function isLocalComputer(computer: Computer): boolean;

export declare interface KeyBinding {
    command: LabCommand;
    /** `KeyboardEvent.key`, compared case-insensitively. */
    key: string;
    meta?: boolean;
    shift?: boolean;
    alt?: boolean;
    ctrl?: boolean;
    /** How the chord is written in the UI. */
    label: string;
    /** One line for the help sheet. */
    description: string;
    /** Grouping in the help sheet. */
    group: 'panes' | 'navigate' | 'lab';
    /**
     * When a leader is configured, this command also answers to
     * `leader → leaderKey`. Ignored entirely when there is no leader, so a
     * binding can carry it unconditionally.
     */
    leaderKey?: string;
}

/** Kinds that can render this computer, in registration order. */
export declare function kindsFor(registry: PaneKindRegistry, computer: Computer | null | undefined): PaneKind[];

/** Lab windows and their pane trees. */
export declare const LAB_LAYOUT_STORAGE_KEY = "ui-components.computerLab.v1";

/** `lead` has the first pane large and the others beside it. `custom` is the person's own splits; the others are laid out from the list of panes. */
export declare type LabArrangement = PaneArrangement | 'custom';

export declare function LabChooser({ open, onClose, computers, panes, onJumpToPane, onRetarget, onOpenInSplit, projects, onSelectProject, chrome: chromeTone, }: LabChooserProps): JSX.Element | null;

export declare interface LabChooserProps {
    open: boolean;
    onClose: () => void;
    computers: Computer[];
    panes: PaneLeaf[];
    /** Jump focus to a pane already on screen. */
    onJumpToPane: (paneId: string) => void;
    /** Bind the focused pane to this computer — the cheap "look at that" move. */
    onRetarget: (computer: Computer) => void;
    /** Open in a new split — the "watch both" move. Bound to ⇧⏎. */
    onOpenInSplit: (computer: Computer) => void;
    /**
     * Projects, so the chooser answers "take me to that project's computers"
     * and not only "take me to that box". Omit where there are none.
     */
    projects?: readonly ProjectRollup[];
    /** Focus a project's first computer, or offer to make one if it has none. */
    onSelectProject?: (project: ProjectRollup) => void;
    /**
     * Which palette the chooser card paints in. `code` (default) keeps the
     * terminal family; `app` re-points it at the host's tokens, the way the
     * lab's own chrome does — see `../lib/chromeTokens`.
     *
     * The scrim is NOT affected either way. It covers the panes as well as the
     * chrome, and a light film over a terminal dims nothing.
     */
    chrome?: ChromeTone;
}

export declare type LabCommand = 'focus-left' | 'focus-right' | 'focus-up' | 'focus-down' | 'split-right' | 'split-down' | 'close-pane' | 'zoom-pane' | 'next-kind' | 'jump' | 'toggle-broadcast' | 'focus-composer' | 'focus-rail' | 'leave-pane' | 'help' | 'exit';

/** Look up a chord's display label, for a button's tooltip. */
export declare function labelFor(keymap: readonly KeyBinding[], command: LabCommand): string | null;

export declare function LabFleetRail({ computers, activeComputerId, openComputerIds, selectedIds, onSelect, onOpenInPane, statusFilter, onStatusFilterChange, tab: controlledTab, onTabChange, onCreate, className, }: LabFleetRailProps): JSX.Element;

export declare interface LabFleetRailProps {
    computers: Computer[];
    /** Computer bound to the focused pane. */
    activeComputerId: string | null;
    /** Computers on screen in some pane. */
    openComputerIds: readonly string[];
    /** Computers picked as instruction targets (⌘/Ctrl-click a row). */
    selectedIds?: ReadonlySet<string>;
    /** Plain click retargets the focused pane; `toggle` is a ⌘/Ctrl-click. */
    onSelect: (computer: Computer, options: {
        toggle: boolean;
    }) => void;
    /** Open in a new pane (the row's detail action, middle-click, ⌘⏎). */
    onOpenInPane?: (computer: Computer) => void;
    /** Show only computers in this status — the top bar's pills set it. */
    statusFilter?: ComputeStatus | null;
    onStatusFilterChange?: (status: ComputeStatus | null) => void;
    tab?: LabFleetTab;
    onTabChange?: (tab: LabFleetTab) => void;
    /** Start a computer. Offered in the empty-fleet state when present. */
    onCreate?: () => void;
    className?: string;
}

export declare type LabFleetTab = 'computers' | 'agents';

export declare function LabHeader({ title, summary, statusFilter, onStatusFilter, canCreate, onCreate, onKeys, keysOpen, keysChord, actions, leaderLabel, }: LabHeaderProps): JSX.Element;

export declare interface LabHeaderProps {
    /** Leading title. `null` drops it when the host already titles the page. */
    title: ReactNode | null;
    summary: FleetSummary;
    statusFilter: ComputeStatus | null;
    onStatusFilter: (status: ComputeStatus | null) => void;
    /** Render + Computer — the viewer may provision. */
    canCreate: boolean;
    onCreate: () => void;
    onKeys: () => void;
    keysOpen: boolean;
    keysChord?: string | null;
    /** Host actions after the built-in ones. */
    actions?: ReactNode;
    /** An armed tmux leader, when one is configured. */
    leaderLabel?: string | null;
}

export declare const LabInstructContext: Context<LabInstructRoute | null>;

/** What the workspace lab's instruction bar hands the host. */
export declare interface LabInstruction {
    text: string;
    /** The computers in scope, laptops included — the host decides what reaches them. */
    computers: Computer[];
    scope: LabInstructionScope;
    /** The focused pane, when the host holds the layout (`view`): who the words are for where several agents share a computer. */
    pane?: LabPaneSpec;
    /** Set when the instruction line points at something with no pane (`instructionTarget`). */
    target?: LabInstructionTarget;
}

/** The host's answer: how many computers took the instruction, and why the rest did not. */
export declare interface LabInstructionOutcome {
    delivered: number;
    /** One line on the ones that did not — "2 refused · 1 laptop skipped". */
    detail?: string;
    /** The host has said on its page what came of it: the lab adds no notice of its own. */
    announced?: boolean;
}

/** Which computers an instruction reaches. */
export declare type LabInstructionScope = 'focused' | 'selected' | 'all';

/** Something an instruction can be for that has no pane: a run's coordinator. */
export declare interface LabInstructionTarget {
    id: string;
    /** Reads after "Instruction for". */
    label: string;
}

/** Deliver one instruction to these computers. Rejects on a refusal the caller should report. */
export declare type LabInstructRoute = (text: string, computers: readonly Computer[], 
/** The pane it was written in, for a host whose panes are not one per computer. */
paneId?: string) => Promise<LabInstructionOutcome | void>;

/** The layout held by a host: `ComputerLab`'s `view` and `onViewChange`. */
export declare interface LabLayoutControl {
    view: LabView;
    onViewChange?: ((view: LabView, change: LabViewChange) => void) | undefined;
}

/** One open pane. */
export declare interface LabPaneSpec {
    /** The pane's identity, and its shell's: keep it stable and a terminal reattaches. */
    id: string;
    /** The computer it runs on. Several panes may name the same one; null when there is none, which leaves out the shell. */
    computerId?: string | null;
    /** A registered pane kind. Default: the first one that applies. */
    kindId?: string;
    /** Default: the computer. */
    subject?: PaneSubject;
    /** The pane's own events. Default: the computer's `/tail`. */
    events?: PaneEventSource;
    /** Drawn first in a compact header, for people to say: "approve on 2". Keep it while panes come and go. */
    number?: number | null;
    /**
     * What the pane belongs to, widest first: `['orders-store', 'coordinator']`.
     * A compact header has it after the state, on the same row; where there is no
     * room the last one goes first.
     */
    context?: readonly string[];
    /**
     * With `paneHeader="compact"`: a small faint mark over the pane's top right
     * corner. It takes no room and is hidden while the newest line is under it.
     * Default: the subject's model, but none on a pane with a `prompt`. Null leaves it out.
     */
    overlay?: ReactNode;
    /**
     * A prompt at the end of the agent's log, as in a shell: Enter hands the line
     * to the lab's `onInstruct` with this pane. For the one agent a person
     * drives; the others are watched. Agent panes only.
     */
    prompt?: boolean;
    /** Marks in a compact header: a globe, a picture, a document. */
    outputs?: readonly AgentOutput[];
    /** The id of the pane it belongs next to. */
    beside?: string;
    /** Shows what an agent made in place of a pane kind. See `agentOutputPane`. */
    preview?: PanePreview;
}

export declare function LabPaneToolbar({ panes, onFocusPane, onAddPane, canAddPane, shellsOpen, maxShells, onArrange, zoomed, onToggleZoom, moreSections, field, quiet, }: LabPaneToolbarProps): JSX.Element;

export declare interface LabPaneToolbarProps {
    panes: {
        id: string;
        label: string;
        kind: string;
        active: boolean;
        number?: number | null;
    }[];
    onFocusPane: (paneId: string) => void;
    onAddPane: () => void;
    canAddPane: boolean;
    shellsOpen: number;
    maxShells: number;
    onArrange: (arrangement: PaneArrangement) => void;
    zoomed: boolean;
    onToggleZoom: () => void;
    /** Window list and the lab's other commands, for the ⋯ menu. */
    moreSections: DropdownMenuSection[];
    /** A one-line field in this row, for a lab without an instruction bar. */
    field?: {
        open: boolean;
        onToggle: () => void;
        content: ReactNode;
    };
    /** A pane has its own prompt: no field, and no count of shells while none is open. */
    quiet?: boolean;
}

export declare function LabRail({ computers, activeComputerId, openComputerIds, onSelect, onOpenInPane, onWatch, onCreate, onOpenMenu, showAllActivity, onToggleShowAll, canManage, models, className, }: LabRailProps): JSX.Element;

export declare interface LabRailProps {
    computers: Computer[];
    /** Computer bound to the focused pane. */
    activeComputerId: string | null;
    /** Computers currently on screen in some pane — marked as mounted. */
    openComputerIds: readonly string[];
    onSelect: (computer: Computer) => void;
    /** Open this computer in a new pane rather than retargeting the current one. */
    onOpenInPane?: (computer: Computer) => void;
    /**
     * Watch this computer read-only — offered on the activity rows only.
     *
     * Selecting an activity row retargets a pane the way selecting a computer
     * does, which lands you in a shell. That is the wrong verb for this list:
     * the boxes here are ones something ELSE is driving (a cron bot, the job
     * dispatcher, another operator), and the question is what it is doing, not
     * what you want to type at it. Watching costs no shell slot, so you can
     * keep several open.
     */
    onWatch?: (computer: Computer) => void;
    onCreate?: () => void;
    onOpenMenu?: () => void;
    /** Show every box in the activity list, not just the active ones. */
    showAllActivity: boolean;
    onToggleShowAll: () => void;
    canManage?: boolean;
    models?: ComputeModel[];
    className?: string;
}

/** The lab as a host controls it. */
export declare interface LabView {
    panes: readonly LabPaneSpec[];
    /** Default: the first pane. */
    focusedPaneId?: string | null;
    /** The one pane drawn over the whole field. */
    expandedPaneId?: string | null;
    /** Default `grid`: two across. */
    arrangement?: LabArrangement;
}

export declare interface LabViewChange {
    reason: 'focus' | 'close' | 'add' | 'kind' | 'computer' | 'arrange' | 'expand';
    /** The pane it happened to: the closed one, the new one, the one focused. */
    paneId: string | null;
}

export declare interface LabWindow {
    id: string;
    /** Display name. Defaults to the window's index. */
    name?: string;
    root: PaneNode;
}

/**
 * The run's plan: the latest `TodoWrite` in these steps. A later one
 * replaces an earlier one outright — the agent rewrites the whole list each
 * time, so merging would resurrect items it dropped.
 */
export declare function latestPlan(steps: readonly TaskStep[]): PlanItem[] | null;

/** Flatten the tree into leaf rectangles in unit space. */
export declare function layoutRects(node: PaneNode, frame?: {
    x: number;
    y: number;
    width: number;
    height: number;
}): PaneRect[];

/**
 * An optional prefix key. Off by default.
 *
 * `⌃B` is tmux's own, and for tmux's reason: `⌃A` is readline's
 * beginning-of-line, and taking it from every shell in the lab to save one
 * keystroke is a bad trade.
 */
export declare interface LeaderConfig {
    key: string;
    ctrl?: boolean;
    meta?: boolean;
    alt?: boolean;
    /** How the prefix is written in the UI, e.g. `⌃B`. */
    label: string;
    /** Milliseconds an armed leader waits before giving up. Default 3000. */
    timeoutMs?: number;
}

export declare function listLeaves(node: PaneNode): PaneLeaf[];

declare type LogLevel = 'debug' | 'info' | 'warn' | 'error';

declare interface LogLine {
    id: string;
    /** Pre-formatted timestamp string (e.g. "10:48:21.024"). Optional. */
    timestamp?: string;
    /** Severity. Drives glyph + color. */
    level?: LogLevel;
    /** Optional source/component prefix (e.g. "auth-svc", "pipeline-7"). */
    source?: string;
    /** The log message body. */
    message: ReactNode;
}

/**
 * The box's output as timestamped log lines — follow or pause, filter by
 * source, search, live byte rate. Free: it reads the same tail stream.
 */
export declare const LOGS_PANE_KIND: PaneKind;

export declare function LogsPane({ computer, registerPane, events, log, className }: LogsPaneProps): JSX.Element;

export declare interface LogsPaneProps {
    computer: Computer;
    registerPane?: PaneKindContext['registerPane'];
    /** The pane's own events, in place of the computer's `/tail`. */
    events?: PaneEventSource | undefined;
    /** `results` keeps what each tool call printed and whether it failed. Default `steps`. */
    log?: AgentLogDetail | undefined;
    className?: string;
}

/** How the machine's local memory sidecar stands against the shared mesh. */
export declare type MachineMemoryMode = 'synced' | 'pending' | 'offline' | 'disabled';

export declare interface MachineMemoryState {
    mode: MachineMemoryMode;
    /** Records queued locally, awaiting upload (the sidecar's outbox depth). */
    pendingOps?: number;
    /** How stale the machine's read replica is, in seconds. */
    pullCursorAgeS?: number;
    /** Context packs the sidecar has imported, e.g. `capability-registry`. */
    importedPacks?: string[];
}

/** A paired machine and its live sessions. */
export declare interface MachineNode {
    id: string;
    label: string;
    status: MachinePresenceStatus;
    /** `darwin/arm64` — shown as a caption, never parsed. */
    platform?: string;
    sessions: MachineSession[];
}

export declare function MachinePresenceMenu({ nodes, models, onOpenLab, onManage, className, 'data-testid': testId, }: MachinePresenceMenuProps): JSX.Element | null;

export declare interface MachinePresenceMenuProps {
    /** The user's paired machines with their live sessions. Empty → renders null. */
    nodes: MachineNode[];
    /** Known platform models, so Bedrock ids shorten the way the lab shortens them. */
    models?: ComputeModel[];
    /** Wire to deep-link into the Computer Lab. Omitted → no lab affordance. */
    onOpenLab?: () => void;
    /** Wire to the machines settings surface (pairing, revoke). */
    onManage?: () => void;
    className?: string;
    'data-testid'?: string;
}

/** Derived server-side from heartbeat age — never claimed by the machine. */
export declare type MachinePresenceStatus = 'connected' | 'stale' | 'offline';

/** One live agent session on a machine. */
export declare interface MachineSession {
    id: string;
    /** Which harness: `claude-code`, `cursor`, ... Informational. */
    harness?: string;
    projectId?: string;
    /** Denormalised for display — a bare `p-realtime` means nothing to a reader. */
    projectName?: string;
    repo?: string;
    branch?: string;
    /** Checkout path on the machine — tooltip detail, owner-visible data. */
    worktree?: string;
    /** One distilled line of what the session is doing — never raw prompt text. */
    intent?: string;
    /** `bedrock`, `ollama`, `vllm`, `lmstudio`, ... The vendor axis `Computer`
     *  never needed, because a microVM's provider is always the platform's. */
    modelProvider?: string;
    model?: string;
    /** Fraction (0–1) of the model's context window in use. */
    contextUsed?: number;
    memory?: MachineMemoryState;
    startedAt?: number;
}

export declare function makeLeaf(id: string, computerId: string, kindId: string): PaneLeaf;

/**
 * Which command a keystroke means, or null.
 *
 * Modifiers are matched exactly. Without that, `⌘⇧←` and `⌘←` both match a
 * binding that only checks for the meta key, and the unshifted chord — which
 * the browser uses for history navigation — silently moves pane focus.
 */
export declare function matchBinding(keymap: readonly KeyBinding[], event: KeyboardEvent): LabCommand | null;

/**
 * Does a computer match a free-text query?
 *
 * Matches the fields a person would type: the box's name, what it is charged
 * to, and what it is doing. Case-insensitive, every word must match somewhere
 * — "auth tests" finds the auth box running tests, not every box that says
 * either word.
 */
export declare function matchesQuery(computer: Computer, query: string): boolean;

/**
 * Which command follows an armed leader, or null.
 *
 * Modifier-free by design: after the prefix, a bare letter is the command, so
 * `⌃B |` and `⌃B ⇧\` both reach split-right without a second modifier table.
 */
export declare function matchLeaderBinding(keymap: readonly KeyBinding[], event: KeyboardEvent): LabCommand | null;

/** Frames above this are rejected by the service with close code 1009. */
export declare const MAX_FRAME_BYTES = 65536;

export declare const MAX_RATIO = 0.9;

/** Bounded, because a quota rejection never clears by retrying. */
export declare const MAX_RETRIES = 5;

/** AgentCore allows 10 concurrent shells per runtime; stop short of the wall. */
export declare const MAX_SHELLS = 8;

/**
 * One line for the session's memory-sync state. Exported for tests and for
 * hosts that render the same state elsewhere (a settings page, a lab pane).
 *
 *   synced   → "● synced"
 *   pending  → "◐ 14 pending"      (the sidecar's outbox is draining)
 *   offline  → "○ offline — queuing" (writes queue locally; nothing is lost)
 *   disabled → "— sync off"
 */
export declare function memorySummary(memory: MachineMemoryState | undefined): string;

/** Panes below this get unreadable; splitting further is refused. */
export declare const MIN_RATIO = 0.1;

/** URLs with this scheme are simulated; everything else is dialled for real. */
export declare const MOCK_SHELL_SCHEME = "mock-shell:";

export declare const MOCK_TAIL_DEMO_SCRIPTS: MockTailScript[];

/** URLs beginning with this are answered by the simulator. */
export declare const MOCK_TAIL_SCHEME = "mock-tail:";

export declare const MOCK_TAIL_SCRIPTS: MockTailScript[];

/** The first line a fresh simulated shell prints (since NEXT). */
export declare interface MockShellBanner {
    /** Green lead. Default `Simulated computer shell`. */
    title?: string;
    /** Dim text after it. Default `no computer attached`. */
    detail?: string;
}

export declare interface MockShellOptions {
    /** URL prefix routed to the simulator. Default `mock-shell:`. */
    scheme?: string;
    /**
     * The banner a fresh shell prints (since NEXT; before, it read "AgentCore
     * devbox · simulated shell"). The latest install that passes one wins;
     * the default returns when the last install is released.
     */
    banner?: MockShellBanner;
}

/**
 * Build the value a mock `getShellUrl` should resolve to.
 *
 * The shell id rides in the query because `ShellTerminal` puts it nowhere
 * else: it hands the id to the client and then opens whatever URL comes back,
 * so this is the only channel through which the simulator can learn which
 * shell it is meant to be.
 */
export declare function mockShellUrl(sessionId: string, shellId?: string): {
    url: string;
    shellId: string;
};

export declare interface MockTailOptions {
    /** URL prefix routed to the simulator. Default `mock-tail:`. */
    scheme?: string;
}

/**
 * A run with a shape worth watching: it starts, thinks, uses tools, and lands
 * somewhere — including one that ends by asking a question, because `waiting`
 * is a real status the rail sorts to the top and it needs to be reachable.
 */
export declare interface MockTailScript {
    id: string;
    label: string;
    frames: Frame[];
}

/** The URL a mock client should hand back from `tail(boxId)`. */
export declare function mockTailUrl(boxId: string, scriptId?: string): string;

/**
 * The pane in a given direction, tmux's `select-pane -L/-R/-U/-D`.
 *
 * Candidates are panes that actually lie that way *and* overlap on the other
 * axis — without the overlap test, pressing "right" from a tall left-hand
 * pane could land in a pane sitting well above or below it, which feels like
 * the focus teleported. Among the survivors, the nearest edge wins.
 */
export declare function neighborPane(root: PaneNode, paneId: string, direction: Direction): string | null;

/** The next kind in registration order — what the toggle key cycles through. */
export declare function nextKind(registry: PaneKindRegistry, id: string, computer?: Computer | null): PaneKind | null;

/** The view with this pane right after the one it belongs beside, and in focus. One already open is only focused. */
export declare function openBeside(view: LabView, pane: LabPaneSpec): LabView;

/**
 * Open a read-only tab of captured command output, or update and focus the one
 * already open under the same `id`.
 *
 * It counts against the same quota as shells (`MAX_SHELLS`): a tab is a tab to
 * the person looking at the strip, and one cap is easier to explain than two.
 * Re-running the same command with the same `id` replaces the lines in place
 * rather than stacking a second tab.
 *
 * Output tabs own their id space: the tab's id is `output:<id>` (OUTPUT_TAB_PREFIX,
 * not doubled if already present), so it can never equal a shell id. Use the id
 * in the returned outcome for `focusShell` / `closeShell`. Since 2.510.5.
 */
export declare function openOutputTab(input: {
    id: string;
    label: string;
    command: string;
    lines: LogLine[];
    running?: boolean;
    exitCode?: number;
    onOpenShell?: () => void;
}): OpenShellOutcome;

/**
 * Open a shell for a computer, or focus the one already open for it.
 *
 * Reusing the existing tab rather than stacking duplicates matters: each tab
 * is a real PTY against a quota of ten, and two tabs on one shellId would
 * fight — the second connection kicks the first with close code 4000.
 */
export declare function openShell(box: {
    id: string;
    label: string;
    sessionId: string;
    cwd?: string;
}): OpenShellOutcome;

export declare type OpenShellOutcome = {
    ok: true;
    id: string;
} | {
    ok: false;
    reason: 'at-capacity';
};

/**
 * Ways to re-flow a window's panes in one move.
 *
 * `rows` stacks them (a list you read top to bottom), `columns` puts them side
 * by side, and `main` gives the first pane the left half and stacks the rest
 * on the right — the editor-and-two-watchers shape a multiplexer settles into
 * most often, and the one the workspace lab's split toggle means. `grid` is
 * two across, as many rows as it takes, an odd last one full width.
 */
export declare type PaneArrangement = 'rows' | 'columns' | 'main' | 'grid' | 'lead';

/** Where a pane sends what it hears from its source. */
export declare interface PaneEventSink {
    /** The connection is up, or lost. */
    connected: (connected: boolean) => void;
    /** Frames in the vocabulary of a computer's `/tail`, oldest first. */
    frames: (frames: readonly StreamEvent[]) => void;
    /** One line in place of the empty pane: why there is nothing to show. */
    error?: (message: string | null) => void;
}

/**
 * A pane's own events, in place of its computer's `/tail`. `subscribe` replays
 * what already happened, then stays live until the returned function is called.
 * A pane subscribes again only when `id` changes, so the object may be rebuilt
 * on every render.
 */
export declare interface PaneEventSource {
    id: string;
    subscribe: (sink: PaneEventSink) => () => void;
}

/**
 * What a pane exposes back to the lab.
 *
 * One extensible object rather than a second `registerFocus` channel: pane
 * kinds will need more of these over time (refit, clear, scroll-to-end), and
 * a new parallel registration per capability does not scale. Every field is
 * optional — a read-only pane has no `send`, and a pane with nothing focusable
 * has no `focus`.
 */
export declare interface PaneHandle {
    /**
     * Deliver text as if the operator had typed it. Used by broadcast.
     *
     * Returns false when the pane cannot currently accept input — a terminal
     * whose socket is not open, an agent already running. The caller counts
     * refusals so "sent to 3 of 5 panes" is true rather than hopeful.
     */
    send?: PaneInput;
    /**
     * Put the keyboard in this pane.
     *
     * Without this, moving pane focus repaints the border and leaves the cursor
     * where it was, so every keyboard move had to be finished with a mouse
     * click — which defeats the point of moving by keyboard at all.
     */
    focus?: () => void;
    /** Put the keyboard at the pane's prompt. Only a pane with one has this. */
    prompt?: () => void;
}

/**
 * A pane's input sink, published by the kind so broadcast can reach it.
 *
 * Returns false when the pane cannot currently accept input — a terminal
 * whose socket is not open, an agent already running. The caller counts
 * refusals so "sent to 3 of 5 panes" is a true statement rather than a hope.
 */
export declare type PaneInput = (text: string) => boolean;

export declare interface PaneKind {
    /** Stable id. Persisted in the saved layout, so do not rename casually. */
    id: string;
    /** Short label for the pane's toggle and the cycle order. */
    label: string;
    /** Tooltip on the toggle — say what switching to this kind gets you. */
    description?: string;
    quota?: PaneQuota;
    /**
     * Appended to broadcast input before it is delivered.
     *
     * A PTY needs the newline or the text sits at the prompt un-submitted,
     * which looks exactly like nothing happened. An agent prompt must not have
     * one. This is the whole difference, and it belongs with the kind.
     */
    inputSuffix?: string;
    /** Right-hand text in the pane's status line, e.g. `pty` or `resume on`. */
    statusMode?: string;
    /**
     * Glyph for the kind, shown before its label in the workspace pane header
     * and its kind menu. Optional — a kind without one is named by label alone.
     */
    icon?: ReactNode;
    /**
     * Header label in the workspace lab, when it should read differently from
     * the short `label` the classic frame and the cycle order use — `Bot logs`
     * rather than `logs`. Defaults to `label`.
     */
    title?: string;
    /**
     * Whether this kind can render this computer at all.
     *
     * Absent means "any computer". A terminal answers false for a paired laptop
     * (no PTY), so a new pane on a laptop lands on the first kind that does
     * apply, the kind menu leaves the terminal out, and retargeting a terminal
     * pane at a laptop switches it rather than painting `error · Forbidden`.
     */
    appliesTo?: (computer: Computer) => boolean;
    render: (context: PaneKindContext) => ReactNode;
}

export declare interface PaneKindContext {
    computer: Computer;
    /** Stable pane id. Doubles as the shell id, so a reload reattaches. */
    paneId: string;
    active: boolean;
    /**
     * Publish (or withdraw, with null) this pane's handle. Call it in an effect
     * and withdraw on cleanup, or the lab keeps a handle to a pane that has
     * been unmounted or changed kind — and a stale one delivers a prompt to a
     * terminal.
     */
    registerPane: (handle: PaneHandle | null) => void;
    /** Tell the surface something finished, so the fleet can be re-read. */
    onSettled: () => void;
    /** The pane's own events, to read in place of the computer's `/tail`. */
    events?: PaneEventSource | undefined;
    /** Who the pane is about, when that is not simply its computer. */
    subject?: PaneSubject | undefined;
    /** Default `steps`. */
    log?: AgentLogDetail | undefined;
    /** Paths, results, measures and flags each in their own colour. */
    colored?: boolean | undefined;
    /** The lab says a pane's state and numbers elsewhere: leave out the kind's own bars. */
    bare?: boolean | undefined;
    /** False where answers are not typed into the pane. Default true. */
    reply?: boolean | undefined;
    /** End the agent's log with a prompt (`LabPaneSpec.prompt`). Default false. */
    prompt?: boolean | undefined;
}

export declare type PaneKindRegistry = readonly PaneKind[];

export declare interface PaneLeaf {
    kind: 'leaf';
    id: string;
    /** The computer this pane is bound to. */
    computerId: string;
    /**
     * Which registered pane kind renders this pane.
     *
     * A string, not a union: kinds come from a registry the host controls (see
     * `paneKinds.ts`), so the set is open. It is persisted in the saved layout,
     * and `resolveKind` handles an id the current registry no longer knows.
     */
    kindId: string;
}

export declare type PaneNode = PaneLeaf | PaneSplit;

/** What a preview pane shows: an agent's outputs of one kind. */
export declare interface PanePreview {
    kind: AgentOutputKind;
    outputs: readonly AgentOutput[];
    /** The one shown, held by the host; null is the newest. Leave out and the pane holds it, starting with the newest. */
    outputId?: string | null;
    /** A person picked another one; null when that is the newest, which is then followed. */
    onOutputChange?: (outputId: string | null) => void;
    /** A report's text, as Markdown. Called again for a new `version`. */
    load?: (output: AgentOutput, signal: AbortSignal) => Promise<string>;
}

/**
 * Scarce resources a pane kind can consume.
 *
 * Only shells are scarce today: a runtime allows ten concurrent PTYs, and a
 * window of terminal panes can spend the whole quota just to watch. Declaring
 * it here is what lets the multiplexer meter and refuse generically, instead
 * of `if (view === 'shell')` in three places.
 */
export declare type PaneQuota = 'shell';

export declare interface PaneRect {
    id: string;
    /** All in 0–1 of the window, so the caller picks the pixel units. */
    x: number;
    y: number;
    width: number;
    height: number;
}

export declare interface PaneSplit {
    kind: 'split';
    id: string;
    /** `row` puts children side by side; `column` stacks them. */
    direction: SplitDirection;
    /** Fraction of the axis taken by `a`. Clamped to [0.1, 0.9]. */
    ratio: number;
    a: PaneNode;
    b: PaneNode;
}

export declare function PaneStatusLine({ computer, modelId, models, idleWindowMs, broadcasting, mode, variant, showUnknown, extra, className, 'data-testid': testId, }: PaneStatusLineProps): JSX.Element;

export declare interface PaneStatusLineProps {
    computer: Computer;
    /** Model this pane is set to run with, if the runtime honours per-task models. */
    modelId?: string | null;
    models?: ComputeModel[];
    /** Denominator for the expiry meter. */
    idleWindowMs?: number;
    /** True when this pane is one of the broadcast targets. */
    broadcasting?: boolean;
    /** Right-hand mode text, e.g. `resume on`. */
    mode?: string;
    /**
     * `full` (default) is the three-row status bar under a classic pane.
     * `meta` is one quiet line of the same facts — model · ctx · cost ·
     * auto-stop · mode — for the workspace lab's pane header, which carries the
     * status as a badge of its own and has no room for a meter.
     */
    variant?: 'full' | 'meta';
    /** `meta`: false leaves out a model or cost nobody reported, in place of a dash. Default true. */
    showUnknown?: boolean;
    /** Extra trailing fields for `meta` — an agent pane's elapsed time, say. */
    extra?: ReactNode;
    className?: string;
    'data-testid'?: string;
}

/** Who a pane is about, when that is not simply its computer. */
export declare interface PaneSubject {
    /** The name in the pane's header. */
    name: string;
    state?: AgentRunState;
    /** Drawn as a line over the agent's log. Leave out where the page already says it. */
    task?: string | null;
    model?: string | null;
    costUsd?: number | null;
    startedAt?: string | null;
    endedAt?: string | null;
    /** The run's tool calls so far; the pane itself keeps only the latest. */
    toolCalls?: number | null;
    /** What it waits for; an approval gets buttons when the lab has `onDecide`. */
    waiting?: AgentWaiting | null;
}

export declare function PaneTreeView({ node, activePaneId, zoomedPaneId, renderLeaf, onRatioChange, gutter, className, }: PaneTreeViewProps): JSX.Element;

export declare interface PaneTreeViewProps {
    node: PaneNode;
    activePaneId: string | null;
    /**
     * When set, only this pane renders — tmux's `resize-pane -Z`. The rest of
     * the tree stays mounted-in-state but unrendered, so unzooming restores the
     * exact layout rather than rebuilding a guess at it.
     */
    zoomedPaneId?: string | null;
    renderLeaf: (leaf: PaneLeaf) => ReactNode;
    onRatioChange: (splitId: string, ratio: number) => void;
    /**
     * Space between panes. `tight` (default) is the classic multiplexer's 4px
     * rule; `roomy` is 8px, for panes that are cards with their own borders.
     */
    gutter?: 'tight' | 'roomy';
    className?: string;
}

/**
 * Read a `TodoWrite` input as a plan. Items that are not plan-shaped are
 * dropped rather than guessed at; an unknown status reads as pending.
 */
export declare function parsePlan(input: Record<string, unknown>): PlanItem[] | null;

/**
 * What the agent last said — the question a `waiting` box is waiting on.
 *
 * The fleet marks a box `waiting` when its run's last words end with `?`;
 * those words are the last assistant text, or the `result` frame's own
 * summary when the run closed on it. Null when the run said nothing.
 */
export declare function pendingQuestion(steps: readonly TaskStep[]): string | null;

/** One item of an agent's plan — the `TodoWrite` tool's own input shape. */
export declare interface PlanItem {
    content: string;
    /** Present-tense wording for the item in flight ("Running the tests"). */
    activeForm?: string;
    status: 'pending' | 'in_progress' | 'completed';
}

/** The kind of every pane with a `preview`. The lab draws its body itself, so it is not in a registry or a kind menu. */
export declare const PREVIEW_PANE_KIND: PaneKind;

declare interface PreviewHeader {
    kind: AgentOutputKind;
    output: AgentOutput | null;
    /** All of this kind, to pick one from; the images have their strip instead. */
    outputs: readonly AgentOutput[];
    onPick: (outputId: string | null) => void;
    onReload: () => void;
}

/** A project with the live fleet folded in. */
export declare interface ProjectRollup extends ComputeProject {
    computers: Computer[];
    /** Boxes currently doing something — running, or waiting on an answer. */
    activeCount: number;
    /**
     * Milliseconds until the first of this project's boxes is reaped, or null
     * when none of them report a deadline. The roll-up matters because "two
     * computers, both gone within the hour" is a thing you want to see without
     * opening either one.
     */
    soonestExpiryMs: number | null;
    /** Dollars charged to this project's live boxes, where the host reports it. */
    liveSpendUsd: number;
    /** Tokens consumed by this project's live boxes. */
    liveTokens: number;
}

export declare function ProjectSummary({ project, showMeter, className, 'data-testid': testId, }: ProjectSummaryProps): JSX.Element;

export declare interface ProjectSummaryProps {
    project: ProjectRollup;
    /** Render the budget meter. Off in tight spaces like a rail row. */
    showMeter?: boolean;
    className?: string;
    'data-testid'?: string;
}

/** `ollama · qwen2.5-coder:14b` / `bedrock · nova-pro`. Bedrock ids go
 *  through the same shortener the pane status line uses. */
export declare function providerSummary(session: MachineSession, models?: ComputeModel[]): string;

/** How many panes in a window consume a given quota. */
export declare function quotaUsage(registry: PaneKindRegistry, paneKindIds: readonly string[], quota: PaneQuota): number;

export declare function ratioOf(root: PaneNode, splitId: string): number | null;

/**
 * Drop restored tabs whose computer no longer exists.
 *
 * The store cannot check this itself — it deliberately knows nothing about
 * the fleet — so the provider calls this once the real list arrives. A
 * restored tab pointing at a deleted session can never connect: it sits there
 * failing, indistinguishable from a service problem.
 */
export declare function reconcileDock(liveSessionIds: readonly string[]): void;

/**
 * Reduce one raw frame to zero or more renderable steps.
 *
 * Shared vocabulary with `useComputeTask` — the tail sees everything the task
 * stream does, plus `task_started`, `job_started` and `job_finished`, which
 * only ever appear here (a run driven from this browser doesn't need a
 * dispatcher to announce its own start or end to itself).
 */
export declare function reduceTailFrame(event: StreamEvent): {
    steps: Omit<TaskStep, 'at'>[];
    result?: ComputeRunResult;
    running?: boolean;
    error?: string;
};

/**
 * Report what a shell is doing.
 *
 * `sawOutput` is true when the call was triggered by bytes arriving, which is
 * what marks an unattended tab unread — so a grid or a stack shows which pane
 * moved while your attention was elsewhere.
 */
export declare function reportShellStatus(id: string, status: ShellStatus, sawOutput?: boolean): void;

/** Look up a kind, falling back to the first registered one. */
export declare function resolveKind(registry: PaneKindRegistry, id: string): PaneKind | null;

/**
 * Join projects to the fleet.
 *
 * Separate from the hook so a surface that already has both can roll them up
 * without another subscription, and so the join is testable on plain data.
 */
export declare function rollUpProjects(projects: readonly ComputeProject[], computers: readonly Computer[]): ProjectRollup[];

/** A run's change, captured and posted for review. */
export declare interface RunDelivery {
    title: string;
    workItemId?: string;
    branch?: string;
    commitSha?: string;
    prUrl?: string;
    prNumber?: number;
    captureId?: string;
}

/**
 * The default Nudge route: a resumed agent task on each targeted microVM.
 *
 * A task stream lasts as long as the run, so this does not wait for it to
 * finish — only long enough to hear an immediate refusal (a 403, a missing
 * session). A run still going after that counts as delivered. Laptops are
 * skipped: they have no runtime session to resume.
 */
export declare function runInstructionAsTasks(client: ComputeClient, text: string, targetComputers: readonly Computer[], graceMs?: number): Promise<LabInstructionOutcome>;

export declare function selectShellByIndex(index: number): void;

/** Show/hide without discarding the shells — the sockets stay attached. */
export declare function setDockVisible(visible: boolean): void;

export declare function setGeometry(patch: Partial<DockGeometry>): void;

export declare function setMode(mode: DockMode): void;

export declare function setRatio(root: PaneNode, splitId: string, ratio: number): PaneNode;

/** Server→client: 1, 2, 3. Client→server: 0, 4, 5. Either direction: 0xff. */
export declare const SHELL_CHANNEL: {
    readonly STDIN: 0;
    readonly STDOUT: 1;
    readonly STDERR: 2;
    readonly STATUS: 3;
    readonly RESIZE: 4;
    readonly HEARTBEAT: 5;
    readonly CLOSE: 255;
};

/**
 * A real terminal. Costs one of the runtime's ten shell slots, which is why
 * the lab meters them and refuses the ninth.
 */
export declare const SHELL_PANE_KIND: PaneKind;

export declare const SHELL_STATUS: Record<ShellStatus, StatusMeta>;

/** What a shell is doing, as far as the client can tell from frame traffic. */
export declare type ShellStatus = 'connecting' | 'ready' | 'busy' | 'detached' | 'error';

/** Shape of a `STATUS` frame, as far as we read it. */
export declare interface ShellStatusFrame {
    metadata?: {
        shellId?: string;
        reconnected?: boolean;
        bytesDropped?: number;
    };
    details?: {
        causes?: Array<{
            reason?: string;
            message?: string;
        }>;
    };
}

export declare const ShellTerminal: ForwardRefExoticComponent<ShellTerminalProps & RefAttributes<ShellTerminalHandle>>;

export declare interface ShellTerminalHandle {
    /** Type into the PTY as if the operator had. Used by broadcast input. */
    send: (text: string) => boolean;
    /** Drop the socket, leave the shell running server-side. */
    detach: () => void;
    /** Kill the PTY. Permanent — it cannot be reattached after this. */
    kill: () => void;
    focus: () => void;
    /** Re-fit to the container. Call after a resize the component cannot see. */
    refit: () => void;
    connect: () => void;
}

export declare interface ShellTerminalProps {
    sessionId: string;
    /** Stable id so a reload reattaches to the same PTY. */
    shellId?: string;
    label?: string;
    /** Directory to land in once the PTY is live. */
    cwd?: string;
    onExit?: (code: number | null) => void;
    /** Fixed height in px. Ignored when `fillHeight`. */
    height?: number;
    /** Draw the built-in header. Off when the container labels the pane itself. */
    chrome?: boolean;
    /** Fill the parent rather than using a fixed height. */
    fillHeight?: boolean;
    /**
     * Where to connect, asked anew for every connection. With it the terminal needs no `ComputeProvider`: any host whose socket speaks the
     * shell protocol will do (`lib/shellProtocol.ts`), and `sessionId` is only this terminal's name.
     */
    getUrl?: () => Promise<{
        url: string;
        shellId?: string;
    }>;
    /** Size of the type in px. 12 fits a grid of shells; a shell that is the page wants 14 or more. */
    fontSize?: number;
    /** Connect on mount rather than waiting for a click. */
    autoConnect?: boolean;
    /** `sawOutput` is true when bytes arriving triggered the call. */
    onStatus?: (status: ShellStatus, sawOutput?: boolean) => void;
    /**
     * Background for this terminal, overriding `--color-terminal-bg`.
     *
     * Any CSS colour. Set it for the one pane that should look different; to
     * restyle every terminal in an app, re-point the token instead.
     */
    background?: string;
    className?: string;
}

declare interface ShellUrl {
    url: string;
    shellId?: string;
    /**
     * Seconds the presigned URL stays valid (the server clamps to 30–900).
     * A connection must be opened inside this window; it does not bound the
     * life of the shell once attached.
     */
    expiresIn?: number;
    /**
     * Largest frame the service will accept. Authoritative — prefer it over the
     * client-side constant, which is only a fallback for a server that omits it.
     */
    maxFrameBytes?: number;
}

/** `us.anthropic.claude-sonnet-5` is not a name anyone wants in a status line. */
export declare function shortModelName(id: string | null | undefined, models?: ComputeModel[]): string;

/** True when every shell is visible at once and tabs are not the navigation. */
export declare function showsAllPanes(mode: DockMode): boolean;

export declare type SplitDirection = 'row' | 'column';

/** Replace one leaf with a split holding it and a new sibling. */
export declare function splitPane(root: PaneNode, paneId: string, direction: SplitDirection, newPane: PaneLeaf, splitId: string): PaneNode;

export declare interface StatusMeta {
    /** Short word for chips and dots. */
    label: string;
    /**
     * Design-system tone, for any primitive that takes one.
     *
     * Carried here so the status → colour decision is made once. It was
     * previously re-derived as a four-way ternary in the rail, the pane status
     * line and the chooser, which is three places to forget to update.
     */
    tone: Tone;
    /** A sentence an operator can act on — tooltips and empty states. */
    help: string;
    /** CSS colour for `StatusDot`, taken from the theme's tokens. */
    color: string;
    /** Animate the dot. Reserved for states that are genuinely in motion. */
    pulse: boolean;
}

/** Normalise a possibly-absent status. The server omits it for a fresh box. */
export declare function statusOf(computer: {
    status?: ComputeStatus;
} | null | undefined): ComputeStatus;

/** Severity of a step, read the way a log reader expects it. */
export declare function stepLevel(step: TaskStep): LogLevel;

/** What emitted a step — the source column and the filter's vocabulary. */
export declare function stepSource(step: TaskStep): string;

/** A decoded SSE frame. Frames that are not JSON are dropped, not thrown. */
export declare type StreamEvent = Record<string, unknown>;

export declare function subscribeDock(listener: () => void): () => void;

export declare function summarizeFleet(computers: readonly Computer[]): FleetSummary;

/**
 * One-line summary of a tool call.
 *
 * Tool inputs are unbounded — a `Write` carries an entire file — so a raw
 * dump of the arguments makes the stream unreadable exactly when it is
 * moving fastest. The interesting field is almost always the target.
 */
export declare function summarizeTool(name: string, input: Record<string, unknown>): string;

/**
 * Read-only stream of whatever is running on the box. Free — it is an SSE
 * tail — so a window full of these costs nothing and watches everything.
 */
export declare const TAIL_PANE_KIND: PaneKind;

export declare function TailPane({ computer, registerPane, events, log, colored, bare, className }: TailPaneProps): JSX.Element;

export declare interface TailPaneProps {
    computer: Computer;
    /** Publish a handle so the lab can put the keyboard here. */
    registerPane?: PaneKindContext['registerPane'];
    /** The pane's own events, in place of the computer's `/tail`. */
    events?: PaneEventSource | undefined;
    /** `results` keeps what each tool call printed and whether it failed. Default `steps`. */
    log?: AgentLogDetail | undefined;
    /** Paths, results, measures and flags each in their own colour. */
    colored?: boolean | undefined;
    /** Without the bar that says whether it is tailing. */
    bare?: boolean | undefined;
    className?: string;
}

declare interface TailTarget {
    url: string;
    /** Pass to `new EventSource(url, { withCredentials })`. */
    withCredentials: boolean;
    /** Headers the client was configured with; `EventSource` cannot send them. */
    headers: Record<string, string>;
}

export declare interface TaskStep {
    kind: TaskStepKind;
    text: string;
    /** Tool name, for `kind: 'tool'`. */
    tool?: string;
    /** `job` only: the dispatcher's job kind (e.g. `devbox:task`) — the banner's subtitle. */
    jobKind?: string;
    /** `job_end` only: whether the job closed clean. Drives the closing tone. */
    jobOk?: boolean;
    /** `result` only: the structured tally, so the view renders cost chips instead of re-parsing `text`. */
    result?: ComputeRunResult;
    /** `result` only: the run's final words (the frame's `result` string), when it carried any. */
    summary?: string;
    /** `tool` only, for a `TodoWrite` call: the plan it wrote. The latest one is the run's plan. */
    plan?: PlanItem[];
    /** `gate` only. */
    gate?: GateRefusal;
    /** `delivery` only. */
    delivery?: RunDelivery;
    /** `tool` only, where results are kept: the call's id, when the stream gave one. */
    callId?: string;
    /** `tool` only, where results are kept: the whole command, `text` being its short form. */
    full?: string;
    /** `text` only, in a flat listing: this is what a call printed, and whether it failed. */
    output?: 'ok' | 'failed';
    /** `tool` only, where results are kept: how the call ended. Absent while it runs. */
    outcome?: ToolOutcome;
    at: number;
}

export declare type TaskStepKind = 'text' | 'tool' | 'result' | 'error' | 'meta' | 'job' | 'job_end' | 'gate' | 'delivery' | 'said';

/** tmux's prefix, for a host that wants to switch leader mode on. */
export declare const TMUX_LEADER: LeaderConfig;

export declare function toggleFloating(): void;

declare type Tone = (typeof TONES)[number];

declare const TONES: readonly ["neutral", "success", "warning", "danger", "info", "caution", "accent"];

/** How a tool call ended. */
export declare interface ToolOutcome {
    ok: boolean;
    /** What it printed. */
    text: string;
    at: number;
}

/**
 * One `tool_use` block as a step. A `TodoWrite` carries its plan; its line
 * says how far along the plan is, which is what a log reader wants from it.
 */
export declare function toolStep(name: string, input: Record<string, unknown>): Omit<TaskStep, 'at'>;

/** Boxes with no project are still real; they get a bucket rather than vanishing. */
export declare const UNASSIGNED_PROJECT_ID = "__unassigned__";

export declare function updateLeaf(root: PaneNode, paneId: string, patch: Partial<Omit<PaneLeaf, 'kind' | 'id'>>): PaneNode;

export declare function useCompute(): ComputeContextValue;

export declare function useComputeFleet({ client, pollIntervalMs, computers: provided, fixtures, enabled, readopt, }: UseComputeFleetOptions): UseComputeFleetResult;

export declare interface UseComputeFleetOptions {
    client: ComputeClient;
    /** Poll interval for status dots. 0 disables polling. Default 5s. */
    pollIntervalMs?: number;
    /** Host-supplied fleet. Wins over both the mirror and the server. */
    computers?: Computer[];
    /** Sample data when there is no client-visible fleet at all. */
    fixtures?: Computer[];
    /** Talk to the backend at all. False reports an empty fleet and fetches nothing. */
    enabled?: boolean;
    /**
     * Re-POST mirrored boxes when the server reports an empty fleet.
     *
     * On by default, and only ever fires on an *empty* server response, so it
     * cannot resurrect a box someone deliberately removed.
     */
    readopt?: boolean;
}

export declare interface UseComputeFleetResult {
    computers: Computer[];
    source: ComputeSource;
    /** True while the first load is in flight — not while polling. */
    isLoading: boolean;
    error: string | null;
    refresh: () => Promise<void>;
    create: (input?: CreateComputerInput) => Promise<Computer>;
    rename: (id: string, label: string) => Promise<void>;
    remove: (id: string) => Promise<void>;
    stop: (sessionId: string) => Promise<void>;
}

/** Non-throwing variant, for components that are optional inside the surface. */
export declare function useComputeOptional(): ComputeContextValue | null;

export declare function useComputeProjects({ client, projects: provided, pollIntervalMs, enabled, }: UseComputeProjectsOptions): UseComputeProjectsResult;

export declare interface UseComputeProjectsOptions {
    client: ComputeClient;
    /** Host-supplied projects. Wins over the client. */
    projects?: ComputeProject[];
    /** Budgets move slowly; polling them at fleet cadence is waste. Default 60s. */
    pollIntervalMs?: number;
    enabled?: boolean;
}

export declare interface UseComputeProjectsResult {
    projects: ComputeProject[];
    /** Projects joined to the fleet, plus a synthetic bucket for unassigned boxes. */
    rollups: ProjectRollup[];
    /** True when the deployment has no projects at all — group by computer instead. */
    absent: boolean;
    isLoading: boolean;
    error: string | null;
    refresh: () => Promise<void>;
}

export declare function useComputeTail({ client, boxId, maxSteps, enabled, source, results, }: UseComputeTailOptions): UseComputeTailResult;

export declare interface UseComputeTailOptions {
    client: ComputeClient;
    /** Registry id of the box to tail. Null closes any open stream. */
    boxId: string | null;
    /** Retained steps. Older ones drop — this is a live view, not a log store. */
    maxSteps?: number;
    enabled?: boolean;
    /** Read these events in place of the box's `/tail`. Followed anew when its `id` changes. */
    source?: PaneEventSource | null | undefined;
    /** Keep what each tool call printed and whether it failed, on the call's own step (`outcome`). Default false. */
    results?: boolean;
}

export declare interface UseComputeTailResult {
    steps: TaskStep[];
    /** True once the stream is open. */
    connected: boolean;
    /** A run is in flight on the box, as far as the stream has said. */
    running: boolean;
    result: ComputeRunResult | null;
    error: string | null;
}

export declare function useComputeTask({ client, maxSteps, onEvent, }: UseComputeTaskOptions): UseComputeTaskResult;

export declare interface UseComputeTaskOptions {
    client: ComputeClient;
    /** Cap on retained steps. Older ones are dropped — this is a live view. */
    maxSteps?: number;
    /** Raw frames, for hosts that render their own timeline. */
    onEvent?: (event: StreamEvent) => void;
}

export declare interface UseComputeTaskResult {
    steps: TaskStep[];
    isRunning: boolean;
    /** Tool calls made so far in the run in flight. */
    toolCount: number;
    result: ComputeRunResult | null;
    error: string | null;
    run: (sessionId: string, input: {
        prompt: string;
        resume: boolean;
        model?: string;
    }) => Promise<void>;
    cancel: () => void;
    clear: () => void;
    push: (step: Omit<TaskStep, 'at'>) => void;
}

/** The enclosing lab's instruction route, or null outside a lab. */
export declare function useLabInstruct(): LabInstructRoute | null;

export declare function useLabLayout(control?: LabLayoutControl): UseLabLayoutResult;

export declare interface UseLabLayoutResult {
    windows: LabWindow[];
    activeWindow: LabWindow | null;
    activePaneId: string | null;
    zoomedPaneId: string | null;
    /** Panes in the active window, in layout order. */
    panes: ReturnType<typeof listLeaves>;
    /** Every computer bound to a pane in the active window. */
    openComputerIds: string[];
    /** Every one of these also reaches the host when it holds the layout, as `onViewChange`. */
    focusPane: (paneId: string) => void;
    split: (direction: SplitDirection, computerId: string, kindId: string) => void;
    closeActivePane: () => void;
    setPaneComputer: (paneId: string, computerId: string) => void;
    setPaneKind: (paneId: string, kindId: string) => void;
    resize: (splitId: string, ratio: number) => void;
    move: (direction: Direction) => void;
    cycle: (delta: number) => void;
    toggleZoom: () => void;
    /** Re-flow the active window's panes — see `arrangePanes`. Drops zoom. */
    arrange: (arrangement: PaneArrangement) => void;
    newWindow: (computerId: string, kindId: string) => void;
    closeWindow: (windowId: string) => void;
    selectWindow: (windowId: string) => void;
    stepWindow: (delta: number) => void;
    /** Seed the first window when the lab opens with nothing in it. */
    ensureSeeded: (computerId: string | null, kindId: string) => void;
    /** Drop panes bound to computers that no longer exist. */
    reconcile: (liveComputerIds: readonly string[]) => void;
}

/** Convenience: the rollup for one project id. */
export declare function useProjectRollups(projects: readonly ComputeProject[], computers: readonly Computer[]): ProjectRollup[];

/**
 * Flatten to the rows currently visible, so the tree can be a single
 * roving-tabindex list.
 *
 * A nested set of focusable elements is the reason tree widgets are usually
 * unreachable by keyboard: every row becomes its own tab stop. One flat,
 * ordered array of visible rows makes arrow-key navigation a matter of
 * index arithmetic.
 */
export declare function visibleRows(nodes: WorkspaceNode[], expanded: ReadonlySet<string>, depth?: number): Array<{
    node: WorkspaceNode;
    depth: number;
}>;

/** The cap in `WORKSPACE_FIND_COMMAND`; a full page means the listing was cut. */
export declare const WORKSPACE_ENTRY_CAP = 400;

/**
 * Depth-3 listing, noise directories pruned but still announced.
 *
 * **Requires `mode: 'full'`.** It uses a pipe, quotes, a subshell and a
 * redirect, every one of which the server's safe mode rejects — and `find` is
 * not on the safe allowlist either way. A deployment can also disable full
 * mode outright, so handle the 400 rather than assuming this always runs.
 */
export declare const WORKSPACE_FIND_COMMAND: string;

/** Recent history plus short status. Also requires `mode: 'full'` (`;`, `|`). */
export declare const WORKSPACE_GIT_COMMAND = "git log --oneline -3 2>/dev/null; git status --short 2>/dev/null | head -5";

/** One node of the workspace tree. */
export declare interface WorkspaceNode {
    name: string;
    path: string;
    kind: 'dir' | 'file';
    /** Directory deliberately not descended into (`.git`, `node_modules`, …). */
    pruned?: boolean;
    children: WorkspaceNode[];
}

export declare function WorkspacePane({ computer, kind, kinds, onSwitchKind, active, zoomed, broadcasting, models, onFocus, onClose, onToggleZoom, moreSections, state, showUnknown, mode, compact, graphite, number, context, actions, outputs, preview, startedAt, endedAt, stuck, overlay, pulse, waiting, onDecide, children, }: WorkspacePaneProps): JSX.Element;

export declare interface WorkspacePaneProps {
    computer: Computer;
    kind: PaneKind;
    /** Kinds this computer can switch to, for the kind menu. */
    kinds: readonly PaneKind[];
    onSwitchKind: (kind: PaneKind) => void;
    active: boolean;
    zoomed: boolean;
    broadcasting: boolean;
    models: ComputeModel[];
    onFocus: () => void;
    onClose: () => void;
    onToggleZoom: () => void;
    moreSections: DropdownMenuSection[];
    /** The state of a run's agent, worded as one ("Done", not "Idle"). Default: the computer's status. */
    state?: AgentRunState | undefined;
    /** False leaves out a model or cost nobody reported. Default true. */
    showUnknown?: boolean;
    /** The word for how the pane is attached (`watching`, `PTY`). Default: the kind's. Null leaves it out. */
    mode?: string | null | undefined;
    /** One tight row that carries the number, the state and the name. Default false. */
    compact?: boolean;
    /** Dark grey in both themes. Default: the lab's palette. */
    graphite?: boolean;
    number?: number | null | undefined;
    /** Compact: what the pane belongs to, after the state. */
    context?: readonly string[] | undefined;
    /** Compact: the host's own action, left of the clock. */
    actions?: ReactNode;
    /** Compact: the clock at the right. Without a start there is none. */
    startedAt?: string | null | undefined;
    endedAt?: string | null | undefined;
    /** Compact: what the agent made, left of the host's action. */
    outputs?: ReactNode;
    /** The pane shows something an agent made: its own short header, whatever the others have. */
    preview?: PreviewHeader | undefined;
    /** Says "Stuck" in amber in place of the state. */
    stuck?: boolean;
    /** Compact: over the top right corner of the body. */
    overlay?: ReactNode;
    pulse?: AgentPulse | undefined;
    /** What the agent waits for, as a line under the body. */
    waiting?: AgentWaiting | null | undefined;
    onDecide?: ((decision: 'approve' | 'reject') => void | Promise<void>) | undefined;
    children: ReactNode;
}

export declare interface WorkspaceSnapshot {
    tree: WorkspaceNode[];
    /** Git one-liners: recent log plus short status. Empty when not a repo. */
    git: string[];
    /** The listing hit its cap, so the tree is not the whole workspace. */
    truncated: boolean;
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
