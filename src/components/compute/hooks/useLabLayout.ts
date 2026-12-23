// Windows and panes for the lab multiplexer, persisted across reloads.
//
// The shape is tmux's: a session holds numbered *windows*, each window holds
// a tree of *panes*. Keeping windows rather than one flat pane set is what
// lets you park a four-pane investigation on window 2 and go do something
// else on window 1 without tearing it down.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  closePane,
  countPanes,
  cyclePane,
  findLeaf,
  listLeaves,
  makeLeaf,
  neighborPane,
  setRatio,
  arrangePanes,
  splitPane,
  updateLeaf,
  type Direction,
  type PaneArrangement,
  type PaneNode,
  type SplitDirection,
} from '../lib/paneTree';
import { LAB_LAYOUT_STORAGE_KEY } from '../lib/storage';
import {
  treeForView, type HeldTree, type LabArrangement, type LabPaneSpec, type LabView, type LabViewChange,
} from '../lib/labView';

export interface LabWindow {
  id: string;
  /** Display name. Defaults to the window's index. */
  name?: string;
  root: PaneNode;
}

interface LabLayout {
  windows: LabWindow[];
  activeWindowId: string | null;
  activePaneId: string | null;
  zoomedPaneId: string | null;
}

/** Counter-based ids: `Date.now()` collides when two panes open in one tick. */
let sequence = 0;
const nextId = (prefix: string) => `${prefix}-${(sequence += 1).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

function load(): LabLayout {
  const empty: LabLayout = { windows: [], activeWindowId: null, activePaneId: null, zoomedPaneId: null };
  try {
    const raw = globalThis.localStorage?.getItem(LAB_LAYOUT_STORAGE_KEY);
    if (!raw) return empty;
    const saved = JSON.parse(raw) as LabLayout;
    if (!Array.isArray(saved.windows)) return empty;
    return { ...empty, ...saved, zoomedPaneId: null };
  } catch {
    return empty;
  }
}

export interface UseLabLayoutResult {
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

/** The layout held by a host: `ComputerLab`'s `view` and `onViewChange`. */
export interface LabLayoutControl {
  view: LabView;
  onViewChange?: ((view: LabView, change: LabViewChange) => void) | undefined;
}

type Update = (fn: (prev: LabLayout) => LabLayout, change: LabViewChange['reason'] | 'resize' | 'ignore', arrangement?: LabArrangement) => void;

function layoutForView(view: LabView, held: HeldTree | null): LabLayout {
  const root = treeForView(view, held);
  if (!root) return { windows: [], activeWindowId: null, activePaneId: null, zoomedPaneId: null };
  const ids = listLeaves(root).map((l) => l.id);
  const among = (id: string | null | undefined) => (id != null && ids.includes(id) ? id : null);
  return {
    windows: [{ id: 'view', root }],
    activeWindowId: 'view',
    activePaneId: among(view.focusedPaneId) ?? view.panes[0]?.id ?? null,
    zoomedPaneId: among(view.expandedPaneId),
  };
}

/** The view that `next` stands for, given the one it came from. */
function viewOf(next: LabLayout, prev: LabLayout, view: LabView, arrangement: LabArrangement): LabView {
  const before = new Map(view.panes.map((p) => [p.id, p]));
  const source = view.panes.find((p) => p.id === prev.activePaneId);
  const leaves = next.windows.flatMap((w) => listLeaves(w.root));
  const specOf = (leaf: (typeof leaves)[number]): LabPaneSpec => {
    const known = before.get(leaf.id);
    const from = known ?? source;
    if (known && (known.computerId ?? '') === leaf.computerId && (known.kindId ?? '') === leaf.kindId) return known;
    // Another computer is another subject; a split of the same one is the same.
    if (from && (from.computerId ?? '') === leaf.computerId) return { ...from, id: leaf.id, kindId: leaf.kindId };
    return { id: leaf.id, computerId: leaf.computerId, kindId: leaf.kindId };
  };
  // The host's order where it still applies, so an arrangement stays put.
  const order = new Map(view.panes.map((p, i) => [p.id, i]));
  const panes = leaves.map(specOf);
  if (arrangement !== 'custom') panes.sort((a, b) => (order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity) || 0);
  return { ...view, panes, focusedPaneId: next.activePaneId, expandedPaneId: next.zoomedPaneId, arrangement };
}

export function useLabLayout(control?: LabLayoutControl): UseLabLayoutResult {
  const [stored, setStored] = useState<LabLayout>(load);
  const [held, setHeld] = useState<HeldTree | null>(null);
  const view = control?.view;
  const layout = useMemo(() => (view ? layoutForView(view, held) : stored), [view, held, stored]);

  // Two changes in one event (focus, then close) must see each other, so a
  // controlled update reads and writes here; a render puts back what the host
  // decided.
  const live = useRef({ layout, view, onViewChange: control?.onViewChange });
  live.current = { layout, view, onViewChange: control?.onViewChange };

  const setLayout = useCallback<Update>((fn, reason, arrangement) => {
    const now = live.current;
    if (!now.view) { setStored(fn); return; }
    if (reason === 'ignore') return;
    const prev = now.layout;
    const next = fn(prev);
    const was = now.view.arrangement ?? 'grid';
    const shape = arrangement ?? was;
    const root = next.windows[0]?.root;
    if (reason === 'resize') {
      if (root) { live.current = { ...now, layout: next }; setHeld({ root, arrangement: was }); }
      return;
    }
    if (next === prev) return;
    // `lead` is laid out from the panes themselves: which belongs beside which is not in the tree.
    if (reason === 'arrange' && shape === 'lead') setHeld(null);
    else if (root && (shape === 'custom' || reason === 'arrange')) setHeld({ root, arrangement: shape });
    const nextView = viewOf(next, prev, now.view, shape);
    live.current = { ...now, layout: next, view: nextView };
    const gone = now.view.panes.find((p) => !nextView.panes.some((q) => q.id === p.id));
    now.onViewChange?.(nextView, { reason, paneId: reason === 'close' ? gone?.id ?? null : next.activePaneId });
  }, []);

  useEffect(() => {
    if (view) return;
    try {
      globalThis.localStorage?.setItem(LAB_LAYOUT_STORAGE_KEY, JSON.stringify(layout));
    } catch {
      /* private mode or quota — the layout still works, it just forgets */
    }
  }, [layout, view]);

  const activeWindow = useMemo(
    () => layout.windows.find((w) => w.id === layout.activeWindowId) ?? layout.windows[0] ?? null,
    [layout.windows, layout.activeWindowId],
  );

  const panes = useMemo(() => (activeWindow ? listLeaves(activeWindow.root) : []), [activeWindow]);
  const openComputerIds = useMemo(() => [...new Set(panes.map((p) => p.computerId))], [panes]);

  /** Rewrite the active window's tree. Every pane mutation goes through here. */
  const mapActive = useCallback(
    (
      fn: (root: PaneNode) => PaneNode,
      reason: Parameters<Update>[1],
      after?: (root: PaneNode) => Partial<LabLayout>,
      arrangement?: LabArrangement,
    ) => {
      setLayout((prev) => {
        const target = prev.windows.find((w) => w.id === prev.activeWindowId) ?? prev.windows[0];
        if (!target) return prev;
        const root = fn(target.root);
        return {
          ...prev,
          windows: prev.windows.map((w) => (w.id === target.id ? { ...w, root } : w)),
          ...(after?.(root) ?? {}),
        };
      }, reason, arrangement);
    },
    [setLayout],
  );

  const focusPane = useCallback((paneId: string) => {
    // Said even of the pane that has the focus: a host whose instruction line
    // points elsewhere needs to hear that a pane was picked.
    setLayout((prev) => ({ ...prev, activePaneId: paneId }), 'focus');
  }, [setLayout]);

  const split = useCallback(
    (direction: SplitDirection, computerId: string, kindId: string) => {
      const leaf = makeLeaf(nextId('pane'), computerId, kindId);
      mapActive(
        (root) => {
          const target = layout.activePaneId && findLeaf(root, layout.activePaneId)
            ? layout.activePaneId
            : listLeaves(root)[0]?.id;
          if (!target) return root;
          return splitPane(root, target, direction, leaf, nextId('split'));
        },
        'add',
        // Focus follows the new pane — you split in order to use the thing you
        // just made, and zoom is dropped because a zoomed split is invisible.
        () => ({ activePaneId: leaf.id, zoomedPaneId: null }),
        'custom',
      );
    },
    [mapActive, layout.activePaneId],
  );

  const closeActivePane = useCallback(() => {
    setLayout((prev) => {
      const target = prev.windows.find((w) => w.id === prev.activeWindowId) ?? prev.windows[0];
      if (!target || !prev.activePaneId) return prev;

      // Closing the last pane closes the window: a window with no panes has
      // nothing to draw and no way back into it.
      if (countPanes(target.root) <= 1) {
        const windows = prev.windows.filter((w) => w.id !== target.id);
        const next = windows[0] ?? null;
        return {
          windows,
          activeWindowId: next?.id ?? null,
          activePaneId: next ? (listLeaves(next.root)[0]?.id ?? null) : null,
          zoomedPaneId: null,
        };
      }

      const root = closePane(target.root, prev.activePaneId);
      const remaining = listLeaves(root);
      return {
        ...prev,
        windows: prev.windows.map((w) => (w.id === target.id ? { ...w, root } : w)),
        activePaneId: remaining[remaining.length - 1]?.id ?? null,
        zoomedPaneId: null,
      };
    }, 'close');
  }, [setLayout]);

  const setPaneComputer = useCallback(
    (paneId: string, computerId: string) => mapActive((root) => updateLeaf(root, paneId, { computerId }), 'computer'),
    [mapActive],
  );

  const setPaneKind = useCallback(
    (paneId: string, kindId: string) => mapActive((root) => updateLeaf(root, paneId, { kindId }), 'kind'),
    [mapActive],
  );

  const resize = useCallback(
    (splitId: string, ratio: number) => mapActive((root) => setRatio(root, splitId, ratio), 'resize'),
    [mapActive],
  );

  const move = useCallback(
    (direction: Direction) => {
      setLayout((prev) => {
        const target = prev.windows.find((w) => w.id === prev.activeWindowId) ?? prev.windows[0];
        if (!target || !prev.activePaneId) return prev;
        const next = neighborPane(target.root, prev.activePaneId, direction);
        // Moving while zoomed unzooms: the pane you asked for is not on
        // screen, and silently doing nothing reads as a dead key.
        return next ? { ...prev, activePaneId: next, zoomedPaneId: null } : prev;
      }, 'focus');
    },
    [setLayout],
  );

  const cycle = useCallback((delta: number) => {
    setLayout((prev) => {
      const target = prev.windows.find((w) => w.id === prev.activeWindowId) ?? prev.windows[0];
      if (!target || !prev.activePaneId) return prev;
      const next = cyclePane(target.root, prev.activePaneId, delta);
      return next ? { ...prev, activePaneId: next, zoomedPaneId: null } : prev;
    }, 'focus');
  }, [setLayout]);

  const toggleZoom = useCallback(() => {
    setLayout((prev) => ({
      ...prev,
      zoomedPaneId: prev.zoomedPaneId ? null : prev.activePaneId,
    }), 'expand');
  }, [setLayout]);

  const arrange = useCallback(
    (arrangement: PaneArrangement) => mapActive(
      (root) => arrangePanes(root, arrangement, () => nextId('split')),
      'arrange',
      () => ({ zoomedPaneId: null }),
      arrangement,
    ),
    [mapActive],
  );

  const newWindow = useCallback((computerId: string, kindId: string) => {
    const leaf = makeLeaf(nextId('pane'), computerId, kindId);
    const window: LabWindow = { id: nextId('win'), root: leaf };
    setLayout((prev) => ({
      windows: [...prev.windows, window],
      activeWindowId: window.id,
      activePaneId: leaf.id,
      zoomedPaneId: null,
    }), 'add');
  }, [setLayout]);

  const closeWindow = useCallback((windowId: string) => {
    setLayout((prev) => {
      const windows = prev.windows.filter((w) => w.id !== windowId);
      if (prev.activeWindowId !== windowId) return { ...prev, windows };
      const next = windows[0] ?? null;
      return {
        windows,
        activeWindowId: next?.id ?? null,
        activePaneId: next ? (listLeaves(next.root)[0]?.id ?? null) : null,
        zoomedPaneId: null,
      };
    }, 'ignore');
  }, [setLayout]);

  const selectWindow = useCallback((windowId: string) => {
    setLayout((prev) => {
      const target = prev.windows.find((w) => w.id === windowId);
      if (!target) return prev;
      return {
        ...prev,
        activeWindowId: windowId,
        activePaneId: listLeaves(target.root)[0]?.id ?? null,
        zoomedPaneId: null,
      };
    }, 'ignore');
  }, [setLayout]);

  const stepWindow = useCallback((delta: number) => {
    setLayout((prev) => {
      if (prev.windows.length < 2) return prev;
      const index = prev.windows.findIndex((w) => w.id === prev.activeWindowId);
      const next = prev.windows[(index + delta + prev.windows.length) % prev.windows.length];
      if (!next) return prev;
      return {
        ...prev,
        activeWindowId: next.id,
        activePaneId: listLeaves(next.root)[0]?.id ?? null,
        zoomedPaneId: null,
      };
    }, 'ignore');
  }, [setLayout]);

  const ensureSeeded = useCallback((computerId: string | null, kindId: string) => {
    if (!computerId) return;
    setLayout((prev) => {
      if (prev.windows.length > 0) {
        // Windows exist but nothing is focused — happens after a reload.
        if (prev.activePaneId) return prev;
        const target = prev.windows.find((w) => w.id === prev.activeWindowId) ?? prev.windows[0];
        if (!target) return prev;
        return { ...prev, activeWindowId: target.id, activePaneId: listLeaves(target.root)[0]?.id ?? null };
      }
      const leaf = makeLeaf(nextId('pane'), computerId, kindId);
      const window: LabWindow = { id: nextId('win'), root: leaf };
      return { windows: [window], activeWindowId: window.id, activePaneId: leaf.id, zoomedPaneId: null };
    }, 'ignore');
  }, [setLayout]);

  const reconcile = useCallback((liveComputerIds: readonly string[]) => {
    const live = new Set(liveComputerIds);
    setLayout((prev) => {
      let changed = false;
      const windows: LabWindow[] = [];
      for (const window of prev.windows) {
        let root: PaneNode = window.root;
        for (const leaf of listLeaves(window.root)) {
          if (live.has(leaf.computerId)) continue;
          changed = true;
          // A pane bound to a deleted box can never render anything. Dropping
          // it is less confusing than leaving a permanently-broken frame.
          root = countPanes(root) <= 1 ? root : closePane(root, leaf.id);
        }
        if (countPanes(root) === 1 && !live.has(listLeaves(root)[0]!.computerId)) {
          changed = true;
          continue;
        }
        windows.push(root === window.root ? window : { ...window, root });
      }
      if (!changed) return prev;
      const stillActive = windows.find((w) => w.id === prev.activeWindowId) ?? windows[0] ?? null;
      const panesLeft = stillActive ? listLeaves(stillActive.root) : [];
      return {
        windows,
        activeWindowId: stillActive?.id ?? null,
        activePaneId: panesLeft.some((p) => p.id === prev.activePaneId)
          ? prev.activePaneId
          : (panesLeft[0]?.id ?? null),
        zoomedPaneId: null,
      };
    }, 'ignore');
  }, [setLayout]);

  return {
    windows: layout.windows,
    activeWindow,
    activePaneId: layout.activePaneId,
    zoomedPaneId: layout.zoomedPaneId,
    panes,
    openComputerIds,
    focusPane,
    split,
    closeActivePane,
    setPaneComputer,
    setPaneKind,
    resize,
    move,
    cycle,
    toggleZoom,
    arrange,
    newWindow,
    closeWindow,
    selectWindow,
    stepWindow,
    ensureSeeded,
    reconcile,
  };
}
