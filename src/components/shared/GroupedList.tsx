// GroupedList — a flat directory of two-line rows under collapsible group
// headers. The pipelines page ("Documents & presentations · 5", then five
// rows each with a kind mark, a title, a status pill and a description or
// route) is the first consumer; any list that groups by a category rather than
// nesting by containment is the shape this exists for.
//
// ## Not a TreeView
//
// `TreeView` is a one-line, arbitrarily deep, drag-to-reorder tree of things
// that CONTAIN each other. This is exactly two levels — a group and its rows —
// where the group is a label, not a parent, and nothing moves. A row here has
// two lines (title with a pill, then a subline), a hover-revealed action slot
// and a ⋯ menu; a tree row has one line and a caret. Sharing one component
// would have made both worse.
//
// ## Semantics
//
// Each group is a `<section>` labelled by its header `<button aria-expanded>`;
// the rows are a `<ul>` of `<li>`, each with a primary `<button>` that opens
// the row. No `role="listbox"`/`option`: these are not selectable choices in a
// form, they are things a reader opens, so a button per row is the honest
// element and a screen reader reads "button, Document agent edit, Published,
// /doc → Read → Plan". The header button and every visible row button share
// ONE tab stop (roving tabindex); arrows move between them.
//
// ## Keyboard
//
// - ArrowUp / ArrowDown / Home / End — the previous / next / first / last
//   visible header or row.
// - Enter / Space on a row — opens it (`onOpenRow`); on a header — toggles it.
// - ArrowLeft on a row — collapses its group and lands on the header; on an
//   open header — collapses it.
// - ArrowRight on a closed header — opens it; on an open header — steps to
//   its first row.
// - Shift+F10 / ContextMenu on a row — its ⋯ menu (same as a right-click).
//
// ## `hoverSubline`
//
// A row can carry two second lines: the one it wears at rest (`subline`, a
// description) and the one it shows when it has the reader's attention
// (`hoverSubline`, the route through the pipeline). Both are rendered; CSS
// swaps them on hover / focus-within, and the `current` row wears the hover
// one all the time. The at-rest line is what assistive tech reads; the hover
// line is `aria-hidden`, so a row is not read twice.
//
// ## Collapsed state
//
// Uncontrolled by default (`defaultOpen` on each group, else open); pass
// `openGroups` + `onToggleGroup` to control it; pass `storageKey` to remember
// collapses in `localStorage` between visits (a read that throws — private
// window, blocked storage — is treated as "nothing stored").
//
// ## `leading` and `meta` (a work list's checkbox and "5 pts · Layla Hassan")
//
// `leading` sits in the caret column, as a SIBLING before the row's button —
// a checkbox nested in a button is invalid HTML and would open the row on
// every tick. It is its own tab stop (it is a control, not a row), and keys
// pressed in it are its own: the list's arrows ignore it.
//
// `meta` is a second line INSIDE the button, above `subline` when both are
// given. It is therefore non-interactive by contract — avatars, points, a
// chip, a coloured label. Anything a reader clicks goes in `leading`,
// `trailing`, `actions` or `hoverActions`, which are outside the button.
//
// ## `actions` (row controls, since 2.509.0)
//
// A row's own buttons — "Approve", "Request changes" — rendered as a SIBLING
// after the row's button, never inside it, so each is its own tab stop right
// after the row (row, then its controls), a press on one never opens the row,
// and the list's arrow keys leave them alone. On a wide row they sit at the
// row's end before `hoverActions` and `trailing`; when the row itself is
// narrower than 35rem (560px, a container query on the row) they wrap onto a
// line of their own under the title, aligned with it, so the title keeps the
// row's width instead of truncating beside a button group.
//
// ## `trailingLayout="columns"` (shared trailing columns, since 2.513.0)
//
// By default (`inline`) each row lays out its own `actions` and `trailing` at
// its end, so rows with different buttons end at different x — a ragged right
// edge down the list. `columns` makes the whole list ONE grid: every row is a
// subgrid line of `[leading] [main 1fr] [actions] [trailing] [hover · menu ·
// handle]`, so each column is as wide as its widest cell across ALL rows and
// groups. Actions and trailing are right-aligned in their columns (trailing in
// tabular figures), and a row with no actions still leaves the column empty,
// so every edge lines up. Buttons in the actions cell draw at `sm` (a compact
// `DensityProvider`) and every library Button or link there takes the `sm`
// control height. The cells carry `data-ui-part="row-actions"` /
// `"row-trailing"` and the root `data-row-actions-layout`, which the
// `row.actions-aligned` audit rule measures. Below a 35rem LIST (the root is
// the container) the actions wrap under the title as in `inline`. Row
// semantics, hover tint, the current bar and tab order (row, then its
// actions) are unchanged.
//
// ## Reorder (`onReorder`)
//
// With `onReorder`, each row that `canReorder` allows draws a grip handle at
// its end, and the list reports `(rowId, toGroupId, index)` where `index` is
// the row's FINAL position in the target group. The list never reorders
// itself: the host applies the move and passes new rows back.
//
// - Alt+ArrowUp / Alt+ArrowDown on a focused row — one place up / down within
//   its group (nothing at either end).
// - Alt+ArrowLeft / Alt+ArrowRight — to the END of the previous / next group
//   in `groups` order (appending is the one position that always exists; a
//   closed target group is opened so focus can follow).
// - Focus follows the row once the host re-renders it in place, and the move
//   is announced politely ("Moved X to position 2 of 4 in In progress").
// - Pointer drag uses `@dnd-kit`, which is an OPTIONAL peer while this file is
//   in the ROOT entry — so it is reached only through a dynamic
//   `import('./GroupedListSortable')` (a separate chunk; see
//   `SortableSlideList` for the history). Not `React.lazy`: a lazy component
//   whose import fails throws to the nearest error boundary, while this
//   import's failure (peer not installed) just leaves the list keyboard-only
//   with an inert handle. Until the chunk arrives the list renders the same
//   rows and handles, unwrapped. Nothing is translated under the pointer (no
//   inline transforms): the dragged row dims and the drop target shows an
//   insertion edge.

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';
import { DropdownMenu, type DropdownMenuSection } from './DropdownMenu';
import Chip from './Chip';
import { GripIcon } from '../ui/Icons';
import { DensityProvider } from './Density';
import {
  RailCaretIcon,
  RAIL_CURRENT_FILL,
  RAIL_GROUP_COUNT,
  RAIL_GROUP_LABEL,
  RAIL_GROUP_LABEL_INK,
  RAIL_GROUP_PAD_Y,
  RAIL_ITEM_TEXT,
  RAIL_ROW_PAD_Y,
} from './railType';

export interface GroupedListGroup {
  id: string;
  title: string;
  /** Shown as a count chip after the title. Omit for no chip. */
  count?: number;
  /** Leading mark after the caret — normally a `FileKindMark kind="folder"`. */
  icon?: ReactNode;
  /** Open on first render. Default `true`. Ignored when `openGroups` is controlled. */
  defaultOpen?: boolean;
  /** What an open group with no rows says. Default "Nothing here". */
  emptyLabel?: string;
  /**
   * No heading row: the rows stand right under the page's own section heading,
   * always open, and `title` names the list for a screen reader. Since 2.573.0.
   */
  hideTitle?: boolean;
}

export interface GroupedListRow {
  id: string;
  groupId: string;
  /** Leading kind mark — normally a `FileKindMark`. */
  icon?: ReactNode;
  title: string;
  /** Beside the title on the first line — normally a `StatusPill`. */
  pill?: ReactNode;
  /** The second line at rest. */
  subline?: ReactNode;
  /** The second line while hovered, focused or `current`. Falls back to `subline`. */
  hoverSubline?: ReactNode;
  /** Trailing content that is always visible — a "View run" link. */
  trailing?: ReactNode;
  /** Trailing content revealed on hover / focus / `current` — an "Open" button. */
  hoverActions?: ReactNode;
  /**
   * The row's own controls — quick-action buttons. Always visible, outside
   * the row's button (tab order: row, then these), at the row's end when it
   * is wide and wrapped under the title below a 35rem row. Since 2.509.0.
   */
  actions?: ReactNode;
  /** The row the reader is "at": last opened, just created. Tinted; wears its hover line. */
  current?: boolean;
  /** Muted and inert; the menu still opens so a reader can see why. */
  disabled?: boolean;
  /** Optional accessible name override — default is the title. */
  ariaLabel?: string;
  /**
   * A control in the caret column — normally a `Checkbox`. Rendered OUTSIDE the
   * row's button, so pressing it never opens the row.
   */
  leading?: ReactNode;
  /** A decorative status mark needs only an 8px column; controls keep their full target. */
  leadingSize?: 'control' | 'indicator' | 'none';
  /**
   * A second line inside the row's button, above `subline` — avatar, points,
   * owner. Non-interactive by contract (it is inside a button).
   */
  meta?: ReactNode;
}

export interface GroupedListProps {
  groups: GroupedListGroup[];
  rows: GroupedListRow[];
  /** A row was activated — click, Enter or Space on its primary button. */
  onOpenRow?: (row: GroupedListRow) => void;
  /**
   * The row's ⋯ menu. Return `null` or an empty array for a row without one.
   * Opens from the ⋯ button, a right-click, or Shift+F10 / the context-menu
   * key on the focused row.
   */
  rowMenu?: (row: GroupedListRow) => DropdownMenuSection[] | null | undefined;
  /** Accessible name of a row's menu button. Default `Actions for <title>`. */
  rowMenuLabel?: (row: GroupedListRow) => string;
  /** Controlled open groups. With this, `defaultOpen` and `storageKey` are ignored. */
  openGroups?: string[];
  /** Fires on every caret click / ArrowLeft / ArrowRight toggle, controlled or not. */
  onToggleGroup?: (groupId: string, open: boolean) => void;
  /** Persist collapsed group ids under this `localStorage` key. */
  storageKey?: string;
  /** Marks a row `current` by id — an alternative to setting it on the row. */
  currentId?: string | null;
  /** Hide a group whose row list is empty instead of showing its empty label. Default `false`. */
  hideEmptyGroups?: boolean;
  /**
   * Turns on reorder: a drag handle per row plus Alt+arrow keys. `index` is the
   * row's final position within `toGroupId`. The host applies the move.
   */
  onReorder?: (rowId: string, toGroupId: string, index: number) => void;
  /** Which rows can move. Default: every row that is not `disabled`. */
  canReorder?: (row: GroupedListRow) => boolean;
  /** Accessible name of a row's drag handle. Default `Reorder <title>`. */
  reorderLabel?: (row: GroupedListRow) => string;
  /**
   * `sm` (default): 14px titles, 12px meta, a tinted current row. `md` — the
   * Work column: 14px group headers (15px before 2.441.4), rail titles, 12px meta (13px before), taller rows, a
   * current row that is a rounded tint with a 3px primary bar on its left
   * edge, and a larger drag handle that is always visible.
   */
  size?: 'sm' | 'md';
  /**
   * How a group header reads. `title` (default): a sentence-case heading
   * (14px at both sizes since 2.441.4) with its count in a 12px neutral chip (10px before). `label`: a section
   * label — 11px uppercase semibold, letter-spaced, secondary ink — with the
   * count as plain muted text after it ("RECENTLY UPDATED 4"), for a list
   * whose groups are time bands rather than named things. Since 2.389.0.
   */
  groupHeading?: 'title' | 'label';
  /**
   * How the current row is marked. `tint` (default): a pale primary fill (at
   * `md`, also the 3px bar). `bar`: the fill plus a 2px inset primary bar on
   * the left edge at `sm` too. Since 2.389.0.
   */
  currentStyle?: 'tint' | 'bar';
  /**
   * How a `title` group header's count reads. `chip` (default): a neutral
   * count chip. `plain`: muted text after the title — "In progress 9". (A
   * `label` heading's count is always plain.) Since 2.390.0.
   */
  groupCountStyle?: 'chip' | 'plain';
  /**
   * Where a group header's count sits. `inline` (default): right after the
   * title. `end`: pushed to the header's right edge — "IN PROGRESS … 9", the
   * Initiatives v2 rail. Applies to every heading and count style. Since
   * 2.392.0.
   */
  groupCountAlign?: 'inline' | 'end';
  /**
   * `ruled` (default): a 1px rule above every row. `plain` (since 2.392.0):
   * no rules — a title-only list whose rows are separated by space alone —
   * the Initiatives v2 rail. Since 2.397.0 a plain row is a RAIL row: it
   * draws the shared rail scale (`railType`: 15px/500 titles on a 40px pitch,
   * the 3px-bar current row) at any `size`, the same scale as SubNavLayout.
   */
  rowStyle?: 'ruled' | 'plain';
  /**
   * Where rows put `actions` and `trailing`. `inline` (default): each row at
   * its own end, as before. `columns`: one grid for the whole list — every
   * row's actions and trailing sit in shared, right-aligned columns
   * (`[leading] [main] [actions] [trailing]`), so their edges line up down the
   * list whatever buttons each row has; action Buttons draw at `sm`. Since
   * 2.513.0.
   */
  trailingLayout?: 'inline' | 'columns';
  /**
   * Scroll the current row (`currentId`, or a row with `current`) into view in
   * the list's scroller when the list mounts and whenever the current row
   * changes (since 2.538.0), with `block: 'nearest'`, so a record opened from a
   * link or a search shows its row in a long rail. Waits for the row to be
   * drawn (rows that load later, a group that opens); the reader's own scroll
   * is left alone until the current row changes again. Never moves focus.
   * Default false.
   */
  scrollCurrentIntoView?: boolean;
  className?: string;
  'data-testid'?: string;
}

// ---------------------------------------------------------------------------
// Reorder helpers
// ---------------------------------------------------------------------------

/** The droppable id of a group header (drop there = end of that group). */
export const GROUPED_LIST_GROUP_DROP_PREFIX = '__grouped-list-group__:';

/**
 * Where a drop of `activeId` onto `overId` lands: `overId` is a row id (take
 * its place in its group) or a group droppable id (the end of that group).
 * `null` when nothing would move. Pure; exported for tests.
 */
export function resolveGroupedListDrop(
  rows: GroupedListRow[],
  activeId: string,
  overId: string,
): { toGroupId: string; index: number } | null {
  const active = rows.find((r) => r.id === activeId);
  if (!active || activeId === overId) return null;
  if (overId.startsWith(GROUPED_LIST_GROUP_DROP_PREFIX)) {
    const toGroupId = overId.slice(GROUPED_LIST_GROUP_DROP_PREFIX.length);
    const inTarget = rows.filter((r) => r.groupId === toGroupId && r.id !== activeId).length;
    const from = rows.filter((r) => r.groupId === toGroupId).findIndex((r) => r.id === activeId);
    if (toGroupId === active.groupId && from === inTarget) return null;
    return { toGroupId, index: inTarget };
  }
  const over = rows.find((r) => r.id === overId);
  if (!over) return null;
  const index = rows.filter((r) => r.groupId === over.groupId).findIndex((r) => r.id === overId);
  return { toGroupId: over.groupId, index };
}

type SortableModule = typeof import('./GroupedListSortable');
let sortableLoad: Promise<SortableModule | null> | null = null;
/** One dynamic import per page; a missing optional peer resolves to `null`. */
function loadSortable(): Promise<SortableModule | null> {
  sortableLoad ??= import('./GroupedListSortable').catch(() => null);
  return sortableLoad;
}

const HANDLE_CLASS = cn(
  'flex h-7 w-5 shrink-0 cursor-grab select-none touch-none items-center justify-center rounded border-0 bg-transparent p-0',
  'text-text-tertiary hover:text-text-secondary',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
);

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------

function readCollapsed(key: string | undefined): Set<string> {
  if (!key || typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []);
  } catch {
    return new Set();
  }
}

function writeCollapsed(key: string | undefined, collapsed: Set<string>) {
  if (!key || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(collapsed)));
  } catch {
    // Storage is a convenience; a page without it still collapses for the session.
  }
}

// ---------------------------------------------------------------------------
// Focus bookkeeping — one tab stop across headers and visible rows
// ---------------------------------------------------------------------------

type FocusKey = `g:${string}` | `r:${string}`;

/** `CSS.escape` where it exists (jsdom has it; older engines do not). */
function cssEscape(value: string): string {
  return typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(value) : value;
}

/** Opens a row's ⋯ menu as if its button were pressed (the menu owns its state). */
function openRowMenu(row: HTMLElement): boolean {
  const trigger = row.querySelector<HTMLButtonElement>('[data-grouped-list-menu] button[aria-haspopup="menu"]');
  if (!trigger) return false;
  if (trigger.getAttribute('aria-expanded') !== 'true') trigger.click();
  return true;
}

export function GroupedList({
  groups,
  rows,
  onOpenRow,
  rowMenu,
  rowMenuLabel,
  openGroups,
  onToggleGroup,
  storageKey,
  currentId = null,
  hideEmptyGroups = false,
  onReorder,
  canReorder,
  reorderLabel,
  size = 'sm',
  groupHeading = 'title',
  currentStyle = 'tint',
  groupCountStyle = 'chip',
  groupCountAlign = 'inline',
  rowStyle = 'ruled',
  trailingLayout = 'inline',
  scrollCurrentIntoView = false,
  className,
  'data-testid': testId = 'grouped-list',
}: GroupedListProps) {
  const md = size === 'md';
  const columns = trailingLayout === 'columns';
  const labelHeading = groupHeading === 'label';
  // `end`: the count takes the header's right edge (a little in from it, so
  // it lines up with a row's trailing content rather than the hover fill).
  const countEnd = groupCountAlign === 'end' ? 'ml-auto pr-1' : undefined;
  const isControlled = openGroups !== undefined;

  // Uncontrolled: the set of CLOSED groups (so a group added later defaults open).
  const [collapsed, setCollapsed] = useState<Set<string>>(() => {
    const stored = readCollapsed(storageKey);
    groups.forEach((g) => {
      if (g.defaultOpen === false && !stored.has(g.id)) stored.add(g.id);
    });
    return stored;
  });

  const isOpen = useCallback(
    (groupId: string) => (groups.some((g) => g.id === groupId && g.hideTitle) || (isControlled ? openGroups!.includes(groupId) : !collapsed.has(groupId))),
    [groups, isControlled, openGroups, collapsed],
  );

  const setOpen = useCallback(
    (groupId: string, open: boolean) => {
      if (!isControlled) {
        setCollapsed((prev) => {
          const next = new Set(prev);
          if (open) next.delete(groupId);
          else next.add(groupId);
          writeCollapsed(storageKey, next);
          return next;
        });
      }
      onToggleGroup?.(groupId, open);
    },
    [isControlled, onToggleGroup, storageKey],
  );

  const rowsByGroup = useMemo(() => {
    const map = new Map<string, GroupedListRow[]>();
    groups.forEach((g) => map.set(g.id, []));
    rows.forEach((r) => {
      const list = map.get(r.groupId);
      if (list) list.push(r);
    });
    return map;
  }, [groups, rows]);

  const visibleGroups = useMemo(
    () => (hideEmptyGroups ? groups.filter((g) => (rowsByGroup.get(g.id)?.length ?? 0) > 0) : groups),
    [groups, rowsByGroup, hideEmptyGroups],
  );

  /** Every focusable header/row key, top to bottom, as the arrows walk them. */
  const focusOrder = useMemo<FocusKey[]>(() => {
    const out: FocusKey[] = [];
    visibleGroups.forEach((g) => {
      if (!g.hideTitle) out.push(`g:${g.id}`);
      if (isOpen(g.id)) rowsByGroup.get(g.id)?.forEach((r) => out.push(`r:${r.id}`));
    });
    return out;
  }, [visibleGroups, rowsByGroup, isOpen]);

  const [focused, setFocused] = useState<FocusKey | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  // ---- Reorder -----------------------------------------------------------
  const reorderable = useCallback(
    (row: GroupedListRow) => !!onReorder && (canReorder ? canReorder(row) : !row.disabled),
    [onReorder, canReorder],
  );
  const [announcement, setAnnouncement] = useState('');
  /** A keyboard move waiting for the host to re-render the row in its new place. */
  const pendingFocus = useRef<{ id: string; groupId: string; index: number } | null>(null);
  const [sortable, setSortable] = useState<SortableModule | null>(null);
  const [overGroup, setOverGroup] = useState<string | null>(null);
  const headerRefs = useRef(new Map<string, HTMLElement | null>());
  const wantsDnd = !!onReorder;

  useEffect(() => {
    if (!wantsDnd || sortable) return;
    let live = true;
    void loadSortable().then((mod) => {
      if (live && mod) setSortable(mod);
    });
    return () => {
      live = false;
    };
  }, [wantsDnd, sortable]);

  /** Reports a move, announces it, and asks focus to follow the row. */
  const commitMove = useCallback(
    (row: GroupedListRow, toGroupId: string, index: number) => {
      if (!onReorder) return;
      const target = groups.find((g) => g.id === toGroupId);
      const others = (rowsByGroup.get(toGroupId) ?? []).filter((r) => r.id !== row.id).length;
      onReorder(row.id, toGroupId, index);
      setAnnouncement(`Moved ${row.title} to position ${index + 1} of ${others + 1} in ${target?.title ?? toGroupId}`);
    },
    [onReorder, groups, rowsByGroup],
  );

  const moveByKey = useCallback(
    (row: GroupedListRow, key: string) => {
      const siblings = rowsByGroup.get(row.groupId) ?? [];
      const at = siblings.findIndex((r) => r.id === row.id);
      let move: { toGroupId: string; index: number } | null = null;
      if (key === 'ArrowUp' && at > 0) move = { toGroupId: row.groupId, index: at - 1 };
      else if (key === 'ArrowDown' && at >= 0 && at < siblings.length - 1) move = { toGroupId: row.groupId, index: at + 1 };
      else if (key === 'ArrowLeft' || key === 'ArrowRight') {
        const g = groups.findIndex((gr) => gr.id === row.groupId);
        const target = groups[key === 'ArrowLeft' ? g - 1 : g + 1];
        if (g >= 0 && target) move = { toGroupId: target.id, index: rowsByGroup.get(target.id)?.length ?? 0 };
      }
      if (!move) return;
      commitMove(row, move.toGroupId, move.index);
      pendingFocus.current = { id: row.id, groupId: move.toGroupId, index: move.index };
      if (!isOpen(move.toGroupId)) setOpen(move.toGroupId, true);
    },
    [rowsByGroup, groups, commitMove, isOpen, setOpen],
  );

  const onDrop = useCallback(
    (activeId: string, overId: string) => {
      const row = rows.find((r) => r.id === activeId);
      const drop = row && reorderable(row) ? resolveGroupedListDrop(rows, activeId, overId) : null;
      if (row && drop) commitMove(row, drop.toGroupId, drop.index);
    },
    [rows, reorderable, commitMove],
  );

  // Which element carries tabIndex=0 when nothing has been focused yet: the
  // current row, else the first header.
  const tabTarget = useMemo<FocusKey | null>(() => {
    if (focused && focusOrder.includes(focused)) return focused;
    const current = rows.find((r) => r.current || r.id === currentId);
    const currentKey: FocusKey | null = current ? `r:${current.id}` : null;
    if (currentKey && focusOrder.includes(currentKey)) return currentKey;
    return focusOrder[0] ?? null;
  }, [focused, focusOrder, rows, currentId]);

  // `scrollCurrentIntoView`: once per current row, as soon as it is drawn.
  const currentRowId = rows.find((r) => r.current || r.id === currentId)?.id ?? null;
  const scrolledTo = useRef<string | null>(null);
  useEffect(() => {
    if (!scrollCurrentIntoView || currentRowId == null) {
      scrolledTo.current = null;
      return;
    }
    if (scrolledTo.current === currentRowId) return;
    const el = rootRef.current?.querySelector<HTMLElement>(`[data-focus-key="${cssEscape(`r:${currentRowId}`)}"]`);
    if (!el) return;
    scrolledTo.current = currentRowId;
    if (typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [scrollCurrentIntoView, currentRowId, focusOrder]);

  const focusKey = useCallback((key: FocusKey) => {
    const el = rootRef.current?.querySelector<HTMLElement>(`[data-focus-key="${cssEscape(key)}"]`);
    if (el) {
      setFocused(key);
      el.focus();
    }
  }, []);

  // If the focused element disappears (its group collapsed under it), keep the
  // tab stop on something reachable.
  useEffect(() => {
    if (focused && !focusOrder.includes(focused)) setFocused(null);
  }, [focused, focusOrder]);

  // Focus follows a keyboard-moved row once it sits where it was sent (moving
  // a focused node between lists drops its focus). Checked every render; the
  // next keypress in the list abandons it, so a rejected move never steals focus later.
  useEffect(() => {
    const pending = pendingFocus.current;
    if (!pending) return;
    const inPlace = (rowsByGroup.get(pending.groupId) ?? []).findIndex((r) => r.id === pending.id) === pending.index;
    if (!inPlace || !focusOrder.includes(`r:${pending.id}`)) return;
    pendingFocus.current = null;
    const el = rootRef.current?.querySelector<HTMLElement>(`[data-focus-key="${cssEscape(`r:${pending.id}`)}"]`);
    if (el && el !== document.activeElement) focusKey(`r:${pending.id}`);
  });

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      // Keys inside an open menu belong to the menu.
      if (target.closest('[role="menu"]')) return;
      const key = target.closest<HTMLElement>('[data-focus-key]')?.dataset.focusKey as FocusKey | undefined;
      if (!key) return;
      const index = focusOrder.indexOf(key);
      if (index < 0) return;
      const isGroup = key.startsWith('g:');
      const id = key.slice(2);
      pendingFocus.current = null;

      if (event.altKey && onReorder && event.key.startsWith('Arrow')) {
        if (isGroup) return;
        event.preventDefault();
        const row = rows.find((r) => r.id === id);
        if (row && reorderable(row)) moveByKey(row, event.key);
        return;
      }

      if ((event.key === 'F10' && event.shiftKey) || event.key === 'ContextMenu') {
        if (!isGroup) {
          const li = target.closest<HTMLElement>('[data-row-id]');
          if (li && openRowMenu(li)) event.preventDefault();
        }
        return;
      }

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          if (index < focusOrder.length - 1) focusKey(focusOrder[index + 1]);
          break;
        case 'ArrowUp':
          event.preventDefault();
          if (index > 0) focusKey(focusOrder[index - 1]);
          break;
        case 'Home':
          event.preventDefault();
          if (focusOrder.length) focusKey(focusOrder[0]);
          break;
        case 'End':
          event.preventDefault();
          if (focusOrder.length) focusKey(focusOrder[focusOrder.length - 1]);
          break;
        case 'ArrowLeft': {
          event.preventDefault();
          if (isGroup) {
            if (isOpen(id)) setOpen(id, false);
          } else {
            const row = rows.find((r) => r.id === id);
            if (row) {
              setOpen(row.groupId, false);
              focusKey(`g:${row.groupId}`);
            }
          }
          break;
        }
        case 'ArrowRight': {
          event.preventDefault();
          if (isGroup) {
            if (!isOpen(id)) setOpen(id, true);
            else {
              const first = rowsByGroup.get(id)?.[0];
              if (first) focusKey(`r:${first.id}`);
            }
          }
          break;
        }
        default:
          break;
      }
    },
    [focusOrder, focusKey, isOpen, setOpen, rows, rowsByGroup, onReorder, reorderable, moveByKey],
  );

  const list = (
    <div
      ref={rootRef}
      data-testid={testId}
      data-ui-row-list="grouped"
      data-row-actions-layout={trailingLayout}
      className={cn(columns ? cn('@container grid', COLUMNS_GRID) : 'flex flex-col', className)}
      onKeyDown={onKeyDown}
    >
      {onReorder && (
        <div role="status" aria-live="polite" className="sr-only" data-testid={`${testId}-reorder-status`}>
          {announcement}
        </div>
      )}
      {visibleGroups.map((group) => {
        const open = isOpen(group.id);
        const groupRows = rowsByGroup.get(group.id) ?? [];
        const headerId = `${testId}-group-toggle-${group.id}`;
        const listId = `${testId}-group-rows-${group.id}`;
        const gKey: FocusKey = `g:${group.id}`;
        return (
          <section
            data-ui-part=""
            key={group.id}
            {...(group.hideTitle ? { 'aria-label': group.title } : { 'aria-labelledby': headerId })}
            data-testid={`${testId}-group-${group.id}`}
            data-group-id={group.id}
            data-open={open}
            className={columns ? 'col-span-full grid grid-cols-subgrid' : 'flex flex-col'}
          >
            {!group.hideTitle && <h3
              // The heading wrapper carries its button's step (or the rail label's), so the
              // element itself never measures the document's 16px beside the rail captions.
              className={cn('m-0 rounded-md', columns && 'col-span-full', labelHeading ? RAIL_GROUP_LABEL : 'text-sm font-semibold', overGroup === group.id && 'bg-primary/8')}
              data-drop-over={overGroup === group.id || undefined}
              ref={(el) => {
                headerRefs.current.set(group.id, el);
              }}
            >
              <button
                data-ui-part=""
                type="button"
                id={headerId}
                data-testid={headerId}
                data-focus-key={gKey}
                aria-expanded={open}
                aria-controls={listId}
                tabIndex={tabTarget === gKey ? 0 : -1}
                onFocus={() => setFocused(gKey)}
                onClick={() => setOpen(group.id, !open)}
                data-heading={labelHeading ? 'label' : undefined}
                className={cn(
                  'flex w-full items-center gap-2.5 border-0 bg-transparent px-2 text-left',
                  RAIL_GROUP_PAD_Y,
                  labelHeading
                    ? cn(RAIL_GROUP_LABEL, RAIL_GROUP_LABEL_INK)
                    : 'text-sm font-semibold text-text-primary', // 14/600 at both sizes: a heading button is a control (md was 15px before 2.441.4)
                  'rounded-md hover:bg-surface-hover',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                )}
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center text-text-secondary">
                  <RailCaretIcon open={open} />
                </span>
                {group.icon && (
                  <span className="flex shrink-0 items-center text-text-secondary" data-testid={`${testId}-group-icon-${group.id}`}>
                    {group.icon}
                  </span>
                )}
                <span className="truncate">{group.title}</span>
                {typeof group.count === 'number' && !labelHeading && groupCountStyle === 'plain' && (
                  <span className={cn('shrink-0 text-xs font-medium tabular-nums text-text-secondary', countEnd)} aria-label={`${group.count} items`} data-testid={`${testId}-group-count-${group.id}`} data-count-style="plain" data-count-align={groupCountAlign === 'end' ? 'end' : undefined}>
                    {group.count}
                  </span>
                )}
                {typeof group.count === 'number' && labelHeading && (
                  <span className={cn('shrink-0', RAIL_GROUP_COUNT, countEnd)} aria-label={`${group.count} items`} data-testid={`${testId}-group-count-${group.id}`} data-count-align={groupCountAlign === 'end' ? 'end' : undefined}>
                    {group.count}
                  </span>
                )}
                {typeof group.count === 'number' && !labelHeading && groupCountStyle !== 'plain' && (
                  <Chip size="md" tone="neutral" className={cn('shrink-0', countEnd)} aria-label={`${group.count} items`} data-testid={`${testId}-group-count-${group.id}`} data-count-align={groupCountAlign === 'end' ? 'end' : undefined}>
                    {group.count}
                  </Chip>
                )}
              </button>
            </h3>}
            <ul
              id={listId}
              data-testid={listId}
              hidden={!open}
              className={cn('m-0 list-none p-0', columns ? 'col-span-full grid grid-cols-subgrid' : 'flex flex-col')}
            >
              {open && groupRows.length === 0 && (
                <li className={cn('px-4 py-3 pl-12 text-xs text-text-tertiary', columns && 'col-span-full')} data-testid={`${testId}-group-empty-${group.id}`}>
                  {group.emptyLabel ?? 'Nothing here'}
                </li>
              )}
              {open &&
                groupRows.map((row) => (
                  <Row
                    key={row.id}
                    row={row}
                    current={row.current || row.id === currentId}
                    currentStyle={currentStyle}
                    rowStyle={rowStyle}
                    columns={columns}
                    testId={testId}
                    size={size}
                    tabbable={tabTarget === `r:${row.id}`}
                    onFocusRow={() => setFocused(`r:${row.id}`)}
                    onOpenRow={onOpenRow}
                    menuSections={rowMenu?.(row)}
                    menuLabel={rowMenuLabel?.(row) ?? `Actions for ${row.title}`}
                    reorder={
                      reorderable(row)
                        ? { label: reorderLabel?.(row) ?? `Reorder ${row.title}`, sortable }
                        : undefined
                    }
                  />
                ))}
            </ul>
            {/* After the header, so its ref is attached when this registers it. */}
            {sortable && (
              <sortable.GroupDropTarget
                id={`${GROUPED_LIST_GROUP_DROP_PREFIX}${group.id}`}
                getNode={() => headerRefs.current.get(group.id) ?? null}
                onOverChange={(over) =>
                  setOverGroup((prev) => (over ? group.id : prev === group.id ? null : prev))
                }
              />
            )}
          </section>
        );
      })}
    </div>
  );

  if (!sortable) return list;
  return (
    <sortable.GroupedListDndRoot ids={focusOrder.filter((k) => k.startsWith('r:')).map((k) => k.slice(2))} onDrop={onDrop}>
      {list}
    </sortable.GroupedListDndRoot>
  );
}

// ---------------------------------------------------------------------------
// Row
// ---------------------------------------------------------------------------

/**
 * Where a wrapped `actions` line starts so it lines up with the title: past
 * the caret column (20px + the button's 10px gap), or past `leading` and the
 * row's gap. A row `icon` has no fixed width, so its line starts under the icon.
 */
function actionsIndent(row: GroupedListRow, md: boolean, hasLeading: boolean): string {
  if (hasLeading) {
    if (row.leadingSize === 'indicator') return '@max-[35rem]:pl-4';
    return md ? '@max-[35rem]:pl-9' : '@max-[35rem]:pl-8';
  }
  if (row.leadingSize === 'none') return '';
  return '@max-[35rem]:pl-[30px]';
}

/**
 * `trailingLayout="columns"`: the list's tracks, shared by every row (each a
 * subgrid line). Leading control, the row's main button, its actions, its
 * trailing, then the hover actions / ⋯ menu / reorder handle. Gaps are padding
 * on the cells, so an empty column costs no gap.
 */
const COLUMNS_GRID = 'grid-cols-[auto_minmax(0,1fr)_max-content_max-content_auto]';

/**
 * In columns mode, every library Button (or link) in the actions cell takes
 * the `sm` control height, so a link-styled "Open run" and a boxed "Cancel"
 * are one height.
 */
const COLUMN_ACTION_CONTROLS =
  '[&_:is(a,button)[data-variant]]:inline-flex [&_:is(a,button)[data-variant]]:items-center [&_:is(a,button)[data-variant]]:h-[var(--ui-control-sm,1.75rem)]';

/** `actionsIndent` for the columns layout, where the wrapped cell spans the row from its first track. */
function columnActionsIndent(row: GroupedListRow, md: boolean, hasLeading: boolean): string {
  return actionsIndent(row, md, hasLeading) || '@max-[35rem]:pl-0';
}

interface RowProps {
  row: GroupedListRow;
  current: boolean;
  currentStyle: 'tint' | 'bar';
  rowStyle: 'ruled' | 'plain';
  /** `trailingLayout="columns"`: this row is a subgrid line of the list's tracks. */
  columns: boolean;
  testId: string;
  size: 'sm' | 'md';
  tabbable: boolean;
  onFocusRow: () => void;
  onOpenRow?: (row: GroupedListRow) => void;
  menuSections: DropdownMenuSection[] | null | undefined;
  menuLabel: string;
  /** Present when this row can move: the handle's name, and dnd once loaded. */
  reorder?: { label: string; sortable: SortableModule | null };
}

function Row({ row, current, currentStyle, rowStyle, columns, testId, size, tabbable, onFocusRow, onOpenRow, menuSections, menuLabel, reorder }: RowProps) {
  const hasMenu = !!menuSections && menuSections.some((s) => s.items.length > 0);
  const hasHoverLine = row.hoverSubline !== undefined && row.hoverSubline !== null;
  const hasMeta = row.meta !== undefined && row.meta !== null;
  const hasLeading = row.leading !== undefined && row.leading !== null;
  const hasActions = row.actions !== undefined && row.actions !== null && row.actions !== false;
  const rKey: FocusKey = `r:${row.id}`;
  const md = size === 'md';
  // A plain row is a rail row: it draws the shared rail scale (railType.tsx)
  // whatever `size` says, so a rail can't drift from the shell rail beside it.
  const railRow = md || rowStyle === 'plain';
  const [drag, setDrag] = useState({ dragging: false, over: false });
  const onDragState = useCallback((next: { dragging: boolean; over: boolean }) => {
    setDrag((prev) => (prev.dragging === next.dragging && prev.over === next.over ? prev : next));
  }, []);

  const handleProps = {
    'aria-label': reorder?.label,
    title: 'Drag to reorder, or Alt+arrow keys on the row',
    'data-testid': `${testId}-row-handle-${row.id}`,
    className: cn(HANDLE_CLASS, md && 'h-8 w-6 text-text-secondary'),
  };
  const grip = <GripIcon size={md ? 20 : 14} />;

  const hoverCell = row.hoverActions ? (
    <span
      data-testid={`${testId}-row-actions-${row.id}`}
      className={cn(
        'flex shrink-0 items-center gap-1.5 transition-opacity duration-100',
        current
          ? 'opacity-100'
          : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100',
      )}
    >
      {row.hoverActions}
    </span>
  ) : null;
  const trailingCell = (
    <span
      data-ui-part="row-trailing"
      className={cn(
        'flex shrink-0 items-center text-xs',
        columns ? 'gap-2' : 'gap-1.5',
        columns && 'col-start-4 justify-end justify-self-end pl-3 text-right tabular-nums',
      )}
      data-testid={`${testId}-row-trailing-${row.id}`}
    >
      {row.trailing}
    </span>
  );
  const menuCell = hasMenu ? (
    <span
      data-grouped-list-menu
      data-testid={`${testId}-row-menu-${row.id}`}
      className="flex shrink-0 items-center"
      onContextMenu={(event) => event.stopPropagation()}
    >
      <DropdownMenu
        trigger={<span aria-hidden="true" className="text-base leading-none">⋯</span>}
        triggerLabel={menuLabel}
        triggerTabIndex={-1}
        triggerTestId={`${testId}-row-menu-trigger-${row.id}`}
        align="end"
        sections={menuSections!}
        triggerClassName="h-7 w-7 border-transparent px-0 py-0 text-text-secondary hover:border-border"
      />
    </span>
  ) : null;
  const handle = reorder ? (
    reorder.sortable ? (
      <reorder.sortable.SortableHandle id={row.id} onStateChange={onDragState} {...handleProps}>
        {grip}
      </reorder.sortable.SortableHandle>
    ) : (
      <button data-ui-part="" type="button" tabIndex={-1} {...handleProps}>
        {grip}
      </button>
    )
  ) : null;

  return (
    <li
      data-dragging={drag.dragging || undefined}
      data-drop-over={(drag.over && !drag.dragging) || undefined}
      data-testid={`${testId}-row-${row.id}`}
      data-row-id={row.id}
      data-current={current || undefined}
      aria-current={current ? 'true' : undefined}
      onFocus={onFocusRow}
      {...(hasMenu
        ? {
            onContextMenu: (event: MouseEvent<HTMLLIElement>) => {
              // A right-click opens the same menu as the ⋯, not the browser's.
              if ((event.target as HTMLElement).closest('[data-grouped-list-menu]')) return;
              event.preventDefault();
              openRowMenu(event.currentTarget);
            },
          }
        : {})}
      className={cn(
        columns ? 'group relative col-span-full grid grid-cols-subgrid items-center gap-y-1 px-2' : 'group relative flex items-center px-2',
        !columns && (row.leadingSize === 'indicator' ? 'gap-2' : 'gap-3'),
        // A row with controls is its own container: below 35rem they wrap
        // under the title (see `actions`).
        // (In columns mode the list root is that container.)
        !columns && hasActions && '@container flex-wrap gap-y-1',
        rowStyle === 'plain' ? 'border-t-0' : 'border-t border-border',
        // plain rows are the rail form: the shared rail pitch at any size.
        rowStyle === 'plain' ? RAIL_ROW_PAD_Y : md ? 'py-[7px]' : 'py-2.5',
        'transition-colors duration-100',
        current ? cn(RAIL_CURRENT_FILL, 'hover:bg-primary/12') : 'hover:bg-surface-hover',
        // md (and every plain rail row): the current row is a rounded tint
        // with a 3px bar on its left edge; the rows either side keep their
        // rules, this one drops its own.
        railRow && current && 'rounded-r-md border-transparent shadow-[inset_3px_0_0_0_var(--color-primary)]',
        // bar (2.389.0): the same edge bar at sm, 2px.
        !railRow && current && currentStyle === 'bar' && 'shadow-[inset_2px_0_0_0_var(--color-primary)]',
        row.disabled && 'opacity-60',
        drag.dragging && 'opacity-50',
        drag.over && !drag.dragging && 'shadow-[inset_0_2px_0_0_var(--color-primary)]',
      )}
    >
      {hasLeading && (
        <span className={cn('flex shrink-0 items-center justify-center', row.leadingSize === 'indicator' ? 'w-2' : md ? 'w-6' : 'w-5', columns && cn('col-start-1 box-content', row.leadingSize === 'indicator' ? 'pr-2' : 'pr-3'))} data-ui-rail-leading={row.leadingSize} data-testid={`${testId}-row-leading-${row.id}`}>
          {row.leading}
        </span>
      )}
      <button
        data-ui-part=""
        type="button"
        data-testid={`${testId}-row-open-${row.id}`}
        data-ui-row-main=""
        data-focus-key={rKey}
        aria-label={row.ariaLabel}
        aria-disabled={row.disabled || undefined}
        tabIndex={tabbable ? 0 : -1}
        disabled={row.disabled}
        onClick={() => {
          if (!row.disabled) onOpenRow?.(row);
        }}
        className={cn(
          'flex min-w-0 flex-1 items-center rounded-md border-0 bg-transparent p-0 text-left',
          columns && (hasLeading ? 'col-start-2' : 'col-start-1 col-span-2'),
          !hasLeading && row.leadingSize !== 'none' ? 'gap-2.5' : 'gap-3',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
          row.disabled ? 'cursor-default' : 'cursor-pointer',
        )}
      >
        {/* Caret column of the header, kept so a row's mark lines up under the folder mark. */}
        {!hasLeading && row.leadingSize !== 'none' && <span className="w-5 shrink-0" aria-hidden="true" />}
        {row.icon && (
          <span className="flex shrink-0 items-center" data-testid={`${testId}-row-icon-${row.id}`}>
            {row.icon}
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex min-w-0 items-center gap-2.5">
            <span data-ui-text={railRow ? 'rail-item' : undefined} className={cn('truncate text-text-primary', railRow ? RAIL_ITEM_TEXT : 'text-[14px] font-medium leading-5')} title={row.title}>
              {row.title}
            </span>
            {/* The pill keeps its own width up to 60% of the row, past that its label ellipsizes (2.531.0): a
                sentence-long state label squeezed the title to nothing, and a short one ("Ready") stays whole. */}
            {row.pill && <span className="flex max-w-[60%] shrink-0 items-center [&>*]:min-w-0" data-ui-row-pill="">{row.pill}</span>}
          </span>
          {hasMeta && (
            <span
              data-testid={`${testId}-row-meta-${row.id}`}
              className={cn('flex min-w-0 items-center gap-1.5 truncate text-text-secondary', md ? 'text-xs leading-5' : 'text-[12px] leading-4')}
            >
              {row.meta}
            </span>
          )}
          {(row.subline !== undefined || hasHoverLine) && (
            <span className="min-w-0 text-[12px] leading-4 text-text-secondary">
              {row.subline !== undefined && (
                <span
                  data-testid={`${testId}-row-subline-${row.id}`}
                  className={cn(
                    'block truncate',
                    hasHoverLine && (current ? 'hidden' : 'group-hover:hidden group-focus-within:hidden'),
                  )}
                >
                  {row.subline}
                </span>
              )}
              {hasHoverLine && (
                <span
                  aria-hidden={row.subline !== undefined ? true : undefined}
                  data-testid={`${testId}-row-hover-subline-${row.id}`}
                  className={cn(
                    'truncate',
                    current || row.subline === undefined ? 'block' : 'hidden group-hover:block group-focus-within:block',
                  )}
                >
                  {row.hoverSubline}
                </span>
              )}
            </span>
          )}
        </span>
      </button>
      {hasActions && (
        <span
          data-grouped-list-row-actions=""
          data-ui-part="row-actions"
          data-testid={`${testId}-row-controls-${row.id}`}
          className={cn(
            'flex shrink-0 items-center',
            columns
              ? cn(
                  // Scale values only (gap 8, inset 12): the space.S1 audit scale.
                  'col-start-3 justify-self-end gap-2 pl-3',
                  COLUMN_ACTION_CONTROLS,
                  '@max-[35rem]:col-span-full @max-[35rem]:row-start-2 @max-[35rem]:flex-wrap @max-[35rem]:justify-self-start',
                  columnActionsIndent(row, md, hasLeading),
                )
              : cn('gap-1.5 @max-[35rem]:order-last @max-[35rem]:basis-full @max-[35rem]:flex-wrap', actionsIndent(row, md, hasLeading)),
          )}
        >
          {columns ? <DensityProvider density="compact">{row.actions}</DensityProvider> : row.actions}
        </span>
      )}
      {columns ? (
        <>
          {row.trailing && trailingCell}
          {(hoverCell || menuCell || handle) && (
            <span data-ui-part="row-end" className="col-start-5 flex items-center gap-2 justify-self-end pl-2">
              {hoverCell}
              {menuCell}
              {handle}
            </span>
          )}
        </>
      ) : (
        <>
          {hoverCell}
          {row.trailing && trailingCell}
          {menuCell}
          {handle}
        </>
      )}
    </li>
  );
}

export default GroupedList;
