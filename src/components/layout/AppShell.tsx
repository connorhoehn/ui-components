// AppShell — top-level application shell compositor.
//
// Slots: sidebar?, header, children, rightPane?, toastRegion?, loading?, apiDegraded?
// Composes ToastProvider + optional slots into a structured chrome layout.
// Presentational — all logic lives in the caller's props.

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { ToastProvider } from '../shared/ToastProvider';
import { ShellRailFoldProvider, type ShellRailFold } from '../shared/railFold';
import { cn } from '../../lib/cn';

export interface AppShellProps {
  /** Slot: full-height left sidebar (CollapsibleSidebar etc.) */
  sidebar?: ReactNode;
  /**
   * Slot: the header row's content. The shell draws the row itself — a
   * flex row of `headerHeight`, padded, bordered, sticky — so its height is
   * pinned rather than derived from the tallest control in it. Every offset
   * below (the sidebar's top, the body's minimum height) reads that one
   * number, so a taller control can never move the anchors. Left out or
   * `null` (since 2.576.0): no header row, and the page starts at the
   * window's top (a full-window tool that draws one row of its own).
   */
  header?: ReactNode;
  /**
   * Slot: a second row of chrome under the header — a section band. Sticky
   * with the header, full window width, and the sidebar hangs beneath both.
   * Rendered only when present; its height counts only then.
   */
  subheader?: ReactNode;
  /** Page content */
  children: ReactNode;
  /** Slot: override default ToastProvider region (pass null to suppress) */
  toastRegion?: ReactNode | null;
  /** When truthy, renders a full-screen loading overlay */
  loading?: boolean | ReactNode;
  /** When truthy, renders an API-degraded banner below the header */
  apiDegraded?: ReactNode;
  /**
   * Slot: a global command palette (e.g. `<CommandPalette />`). Rendered
   * once at the shell level so any page can open it via `useCommandPalette`.
   * Wrap the AppShell in `<CommandPaletteProvider>` so the palette and the
   * pages inside share the same registry.
   */
  commandPalette?: ReactNode;
  className?: string;
  /** Width of the sidebar slot in px (default 260) */
  sidebarWidth?: number;
  /** The header row's height in px (default 53). Also published as `--app-shell-header-h`. */
  headerHeight?: number;
  /** The subheader row's height in px (default 36), counted only when `subheader` is present. */
  subheaderHeight?: number;
  /**
   * Left inset of the subheader's content in px, so its tabs can share a
   * left edge with the header's own nav rather than with whatever the
   * sidebar's width happens to be. Default: the header's padding.
   */
  subheaderInset?: number;
  /** Padding around the routed page. `none` for a full-bleed surface. Default `md`. */
  contentPadding?: 'none' | 'md';
  /** Classes for the sidebar column — its padding when open vs folded, say. */
  sidebarClassName?: string;
  /** Accessible name of the sidebar landmark. Default "App sidebar". */
  sidebarLabel?: string;
  sidebarTestId?: string;
  subheaderTestId?: string;
  /**
   * The sidebar runs the full window height and the header row starts beside
   * it (2.386.0) — the collapsed icon strip's layout, where the strip's first
   * button sits in the header row. Default false: the header spans the window
   * and the sidebar hangs below the chrome.
   */
  sidebarFullHeight?: boolean;
  /**
   * How the shell sizes against the window (since 2.504.0).
   *
   * - `document` (default, back-compat): the shell is at least the window's
   *   height and the document scrolls; the chrome is sticky. Stacked pages
   *   scroll like a web page.
   * - `fill` (**recommended for portal apps**): the shell is exactly `100dvh`
   *   and the document never scrolls. The main region is `min-h-0
   *   overflow-hidden`, so a child layout (`ExplorerLayout`, `SplitPane`,
   *   `MasterDetail`, `SubNavLayout`, `WorkArea`) gets a definite height and
   *   overflow lives inside its panes. Give the page's root `flex-1 min-h-0`
   *   (the layouts above already do).
   */
  layout?: 'document' | 'fill';
  /**
   * The primary rail folds (2.515.0). Pass `useRailFold(...)` (or any
   * `{ folded, toggle }`): the sidebar then sits IN FLOW as the body's first
   * column instead of `fixed` — `sidebarWidth` wide when open, a 44px strip
   * when folded — and the main column takes the rest, so the shell measures
   * as two in-flow columns. A `NavRail` in `sidebar` reads the fold from the
   * shell (it draws its icon strip and the fold toggle itself). Omitted: the
   * fixed sidebar, unchanged.
   */
  sidebarFold?: ShellRailFold;
  /**
   * Slot: an app-wide pane on the right of the content, below the chrome — a
   * panel opened from the footer or header (messages, a conversation, a
   * detail) that lives beside the page instead of over it. Pass null or
   * leave it out to collapse it; the content takes the full width again.
   */
  rightPane?: ReactNode;
  /** The pane's width in px. 380 by default. With rightPaneResizable it is the starting width. */
  rightPaneWidth?: number;
  /** Draw a drag handle on the pane's left edge (also ArrowLeft/ArrowRight, Home/End). */
  rightPaneResizable?: boolean;
  /** Clamp for a resizable pane. 280 and 720 by default. */
  rightPaneMinWidth?: number;
  rightPaneMaxWidth?: number;
  /** Fires with the new width after a drag or key step, so a host can remember it. */
  onRightPaneWidthChange?: (width: number) => void;
  /** Accessible name of the pane's landmark. */
  rightPaneLabel?: string;
  rightPaneTestId?: string;
}

const RIGHT_PANE_STEP = 24;

function RightPane({
  children, width, resizable, min, max, onWidthChange, label, testId, fill,
}: {
  children: ReactNode; width: number; resizable: boolean; min: number; max: number;
  onWidthChange?: (w: number) => void; label: string; testId: string; fill: boolean;
}) {
  const clamp = (w: number) => Math.min(max, Math.max(min, Math.round(w)));
  const [current, setCurrent] = useState(() => clamp(width));
  useEffect(() => { setCurrent(clamp(width)); }, [width, min, max]); // eslint-disable-line react-hooks/exhaustive-deps
  const drag = useRef<{ x: number; w: number } | null>(null);
  const commit = (w: number) => { const next = clamp(w); setCurrent(next); onWidthChange?.(next); };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, w: current };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setCurrent(clamp(drag.current.w + (drag.current.x - e.clientX)));
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    onWidthChange?.(current);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); commit(current + RIGHT_PANE_STEP); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); commit(current - RIGHT_PANE_STEP); }
    else if (e.key === 'Home') { e.preventDefault(); commit(min); }
    else if (e.key === 'End') { e.preventDefault(); commit(max); }
  };

  return (
    <aside
      aria-label={label}
      data-testid={testId}
      data-resizable={resizable ? 'true' : 'false'}
      className={cn(
        'relative box-border flex shrink-0 flex-col border-l border-[var(--color-border)] bg-[var(--color-surface)]',
        fill ? 'min-h-0 self-stretch overflow-hidden' : 'sticky top-[var(--app-shell-chrome-h)] h-[calc(100vh-var(--app-shell-chrome-h))] self-start',
      )}
      style={{ width: current, maxWidth: '100vw' }}
    >
      {resizable && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={`Resize ${label.toLowerCase()}`}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          tabIndex={0}
          data-testid={`${testId}-resize`}
          className="absolute inset-y-0 -left-1 z-[2] w-2 cursor-col-resize touch-none outline-none hover:bg-[var(--color-primary)]/20 focus-visible:bg-[var(--color-primary)]/30"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
        />
      )}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</div>
    </aside>
  );
}

/** The folded primary rail's width: the 44px strip every folding rail draws. */
export const APP_SHELL_FOLDED_RAIL_WIDTH = 44;

function LoadingOverlay({ children }: { children?: ReactNode }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9000] flex items-center justify-center bg-[var(--color-surface)] bg-opacity-80"
    >
      {children ?? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)] animate-spin" />
          <span className="text-sm text-[var(--color-text-secondary)]">Loading…</span>
        </div>
      )}
    </div>
  );
}

/**
 * AppShell wraps its children in a ToastProvider by default.
 * Pass `toastRegion={null}` to opt out (e.g. parent already has one).
 */
export function AppShell({
  sidebar,
  header,
  subheader,
  children,
  toastRegion,
  loading,
  apiDegraded,
  commandPalette,
  className,
  sidebarWidth = 260,
  headerHeight: headerRowHeight = 53,
  subheaderHeight = 36,
  subheaderInset,
  contentPadding = 'md',
  sidebarClassName,
  sidebarLabel = 'App sidebar',
  sidebarTestId = 'app-sidebar',
  subheaderTestId = 'app-subheader',
  sidebarFullHeight = false,
  layout = 'document',
  sidebarFold,
  rightPane,
  rightPaneWidth = 380,
  rightPaneResizable = false,
  rightPaneMinWidth = 280,
  rightPaneMaxWidth = 720,
  onRightPaneWidthChange,
  rightPaneLabel = 'Side panel',
  rightPaneTestId = 'app-shell-right-pane',
}: AppShellProps) {
  const fill = layout === 'fill';
  const hasRightPane = rightPane != null && rightPane !== false;
  // In flow when the rail folds: the sidebar is the body row's first column.
  const inFlow = !!sidebar && !!sidebarFold;
  const folded = inFlow && sidebarFold!.folded;
  // The one derivation. The sidebar's top and the body's minimum height both
  // read `--app-shell-chrome-h`; nothing below hard-codes a pixel of chrome.
  // No header content: no header row, and the page starts at the window's top.
  const hasHeader = header != null && header !== false;
  const headerHeight = hasHeader ? headerRowHeight : 0;
  const chromeHeight = headerHeight + (subheader ? subheaderHeight : 0);
  const vars = {
    '--app-shell-header-h': `${headerHeight}px`,
    '--app-shell-chrome-h': `${chromeHeight}px`,
  } as CSSProperties;
  const inner = (
    <div
      className={cn('relative font-sans', fill ? 'flex h-dvh flex-col overflow-hidden' : 'min-h-screen', 'bg-[var(--color-surface-panel)] text-[var(--color-text-primary)]', className)}
      style={vars}
      data-chrome-height={chromeHeight}
      data-layout={layout}
    >
      {/* Chrome — sticky, full-width: the header row, the section band, the
          degraded banner. One block, so the two nav rows read as one piece of
          chrome sitting on the page. */}
      <div className={cn('sticky top-0 z-50', fill && 'shrink-0')} {...(sidebar && sidebarFullHeight && !inFlow ? { style: { marginLeft: sidebarWidth }, 'data-beside-sidebar': 'true' } : {})}>
        {hasHeader && <div
          className="flex items-center gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6"
          style={{ height: headerHeight }}
          data-testid="app-shell-header"
        >
          {header}
        </div>}
        {subheader && (
          <div
            className="border-b border-[var(--color-border)] bg-[var(--color-surface)]"
            // Border included in the height: the tabs' own indicator overlaps
            // this rule, so the row is exactly `subheaderHeight` and not one
            // more — measured, a 1px seam between band and sidebar otherwise.
            style={{ height: subheaderHeight, paddingLeft: subheaderInset, paddingRight: '1.5rem', boxSizing: 'border-box' }}
            data-testid={subheaderTestId}
          >
            {subheader}
          </div>
        )}
        {apiDegraded && (
          <div className="border-b border-[var(--color-border)]">
            {apiDegraded}
          </div>
        )}
      </div>

      {/* Body */}
      {/* Fill: the body takes the rest of the 100dvh column and never grows
          past it; document: at least the window below the chrome. */}
      <div className={cn('flex', fill ? 'min-h-0 flex-1 overflow-hidden' : 'min-h-[calc(100vh-var(--app-shell-chrome-h))]')} data-testid="app-shell-body">
        {inFlow && (
          // In flow (sidebarFold): a column of the body row, sticky under the
          // chrome in document layout, the full body height in fill layout.
          // Width is the one dynamic value (the host's sidebarWidth); the
          // folded strip is the fixed 44px class.
          <nav
            role="navigation"
            aria-label={sidebarLabel}
            data-testid={sidebarTestId}
            data-rail-folded={folded ? 'true' : 'false'}
            data-sidebar-flow="in-flow"
            className={cn(
              'box-border flex shrink-0 flex-col overflow-y-auto overflow-x-hidden border-r border-[var(--color-border)] bg-[var(--color-surface)] transition-[width] duration-200',
              fill ? 'min-h-0 self-stretch' : 'sticky top-[var(--app-shell-chrome-h)] h-[calc(100vh-var(--app-shell-chrome-h))] self-start',
              folded && 'w-11 min-w-11',
              sidebarClassName,
            )}
            style={folded ? undefined : { width: sidebarWidth }}
          >
            {sidebar}
          </nav>
        )}
        {sidebar && !inFlow && (
          <nav
            role="navigation"
            aria-label={sidebarLabel}
            data-testid={sidebarTestId}
            className={cn(
              'fixed left-0 bottom-0 box-border flex shrink-0 flex-col overflow-y-auto overflow-x-hidden border-r border-[var(--color-border)] bg-[var(--color-surface)] transition-[width,padding] duration-200',
              // Full height, it sits beside the chrome rather than under it,
              // so it rises above the sticky header's z-50.
              sidebarFullHeight ? 'z-[51]' : 'z-40',
              sidebarClassName,
            )}
            style={{ width: sidebarWidth, top: sidebarFullHeight ? 0 : 'var(--app-shell-chrome-h)' }}
            data-full-height={sidebarFullHeight ? 'true' : undefined}
          >
            {sidebar}
          </nav>
        )}

        {/* Main content — offset by sidebar when present. `min-w-0`: main is a
            flex item of the body row, and without it its automatic minimum
            width is its content's min-content — a truncated line, a toolbar
            that measures its own room, a composer row — so one long nowrap
            line made the whole page wider than the window (1587px at 1280 on
            the Documents list). The page is the window's width; what does
            not fit wraps, folds or scrolls inside its own pane. */}
        <main
          className={cn('relative z-[1] flex min-h-0 min-w-0 flex-1 flex-col bg-[var(--color-surface-panel)]', fill && 'overflow-hidden')}
          style={sidebar && !inFlow ? (hasRightPane ? { marginLeft: sidebarWidth } : { marginLeft: sidebarWidth, width: `calc(100% - ${sidebarWidth}px)` }) : undefined}
        >
          <div
            // The gutter reads `--ui-page-gutter`, the same token WorkArea,
            // SubNavLayout and ExplorerLayout use, so one host override moves
            // every page edge together.
            className={cn(
              'flex min-h-0 flex-1 flex-col',
              fill && 'overflow-hidden',
              contentPadding === 'md' ? 'gap-4 px-[var(--ui-page-gutter,1.5rem)] pb-[var(--ui-page-gutter,1.5rem)] pt-4' : 'gap-0 p-0',
            )}
            data-testid="app-shell-content"
            data-padding={contentPadding}
          >
            {children}
          </div>
        </main>
        {hasRightPane && (
          <RightPane
            width={rightPaneWidth}
            resizable={rightPaneResizable}
            min={rightPaneMinWidth}
            max={rightPaneMaxWidth}
            onWidthChange={onRightPaneWidthChange}
            label={rightPaneLabel}
            testId={rightPaneTestId}
            fill={fill}
          >
            {rightPane}
          </RightPane>
        )}
      </div>

      {/* Loading overlay */}
      {loading && (
        <LoadingOverlay>
          {typeof loading !== 'boolean' ? loading : undefined}
        </LoadingOverlay>
      )}

      {/* Command palette — mounts at the shell root so pages can open it
          from anywhere via useCommandPalette() / Cmd+K. */}
      {commandPalette}
    </div>
  );

  const shell = inFlow ? <ShellRailFoldProvider fold={sidebarFold!}>{inner}</ShellRailFoldProvider> : inner;
  // toastRegion === null → caller manages toasts
  if (toastRegion === null) return shell;
  // toastRegion provided → render it alongside the shell (caller supplies <ToastProvider>)
  if (toastRegion !== undefined) {
    return (
      <>
        {shell}
        {toastRegion}
      </>
    );
  }
  // default → wrap in ToastProvider
  return <ToastProvider>{shell}</ToastProvider>;
}

export default AppShell;
