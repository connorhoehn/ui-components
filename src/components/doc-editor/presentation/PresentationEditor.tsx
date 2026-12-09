// Editing a generated deck.
//
// `PresentationView` (2.342.0) is the reading end of the presentation
// generator. This is the writing end, and it is a real editor rather than a
// JSON box: the thing being edited is a `DeckSpec`, which is the contract the
// server validates and renders to `.pptx`, so every control here writes one
// field of that contract and nothing else.
//
// ## The preview is the generator's, not ours
//
// The centre pane shows the SVG the platform rendered from the same layout
// engine that writes the `.pptx` — `renderSlideSvg(spec, i)` — reached through
// the host's `onRequestPreview`. There is deliberately no second renderer in
// this component. A preview drawn here would be a different picture of the
// same spec, and the whole value of a preview is that it is not.
//
// While a render is in flight the previous slide image stays on screen rather
// than being replaced by a spinner. Typing into a title fires a preview
// request on every keystroke (debounced by the host), and a stage that blanks
// on each one is unusable.
//
// ## Why Save can be off
//
// Every slide cites at least one source. That is the generator's rule, not
// this component's preference — `renderPptx` refuses an uncited slide — so the
// editor shows it where it is broken (the rail row and the slide's own form)
// and disables Save while it holds. The alternative is a Save button that
// posts and comes back 400 with a server message about a slide the person
// cannot see from here.
//
// ## The agent box (`onInstruct`)
//
// With `onInstruct`, the editor is driven by instruction first and by fields
// second. Under the stage sits the chat's own composer, pinned to Agent mode
// (`PresentationAgentComposer`), with a "This slide / Whole deck" scope; the
// host turns the instruction into an edited spec and applies it through the
// ordinary `onChange`, so the preview redraws and Save is still the explicit
// act that writes a revision. The slide's full form folds into a collapsed
// "Edit slide details" disclosure, and the deck's title/subtitle/theme fold
// into one line — nothing on screen is a big form. Citations stay out of the
// fold as a compact chip row, because Save depends on them.
//
// Without `onInstruct` the editor is exactly what it was.
//
// ## Layout (2.363.0)
//
// Toolbar (`SlidesToolbar`) on top; a filmstrip of numbered 16:9 thumbnails
// (`Filmstrip`) on the left; the selected slide on a centred 16:9 frame
// (`SlideStage`); its speaker notes directly under it (`SpeakerNotes`); then
// the agent box, the citation chips and the folded slide form. `renderFrame`
// hands the toolbar, the Save controls, the surface and the footer to a
// frame such as `EditorShell` instead of stacking them here, and `footer`
// replaces the built-in agent box with the host's own composer dock.
//
// ## Reordering
//
// Drag comes from `@dnd-kit`, the library's existing drag-and-drop primitive,
// loaded lazily — see the header of `SortableSlideList` for why that indirection
// is not optional. Each thumbnail's ⋯ menu has Move up / Move down, and
// Alt+↑/↓ on a focused thumbnail moves it: the reorder paths for keyboards and
// for consumers without the optional peer installed.

import { pickRevision, revisionPickerOptions, type OlderRevisions } from '../revisionPicker';
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react';
import { cn } from '../../../lib/cn';
import { Button } from '../../ui/Button';
import { Disclosure } from '../../ui/Disclosure';
import { IconButton } from '../../ui/IconButton';
import { InlineEditableText } from '../../forms/InlineEditableText';
import { Input } from '../../forms/Input';
import { Select } from '../../forms/Select';
import DotMeter from '../../shared/DotMeter';
import EmptyState from '../../shared/EmptyState';
import ErrorState from '../../shared/ErrorState';
import FormField from '../../shared/FormField';
import InlineAlert from '../../shared/InlineAlert';
import LoadingState from '../../shared/LoadingState';
import Tabs from '../../shared/Tabs';
import { Text } from '../../shared/Text';
import { PresentationView, type PresentationRevision } from '../PresentationView';
import { ComposerDockPlacementContext, FloatingComposerDock } from '../FloatingComposerDock';
import { isTextEntryTarget, nextSlideIndex, slideNavigationIntent } from '../../../lib/slideNavigationKey';
import { Filmstrip } from './Filmstrip';
import type { PresenceUser } from '../../shared/PresenceAvatars';
import SlideForm from './SlideForm';
import type { SlideListItem } from './SlideList';
import type { SlideFinding } from './SlideRow';
import SlideSources, { type PresentationSourceOption } from './SlideSources';
import { DecorationField } from './SlideRichForms';
import { SlideStage } from './SlideStage';
import { SlidesToolbar, type SlidesToolbarTheme } from './SlidesToolbar';
import { LayoutGallery } from './LayoutGallery';
import { SlideRegionsOverlay, type SlideRegion, type SlideSize } from './SlideRegionsOverlay';
import type { SlidePictureAreaState, SlidePictureStatus } from './SlidePictureArea';
import { DeckIconPicker, type DeckIconSource } from './IconPicker';
import { GraphicPicker, type DeckGraphicSource } from './GraphicPicker';
import { DeckStylePicker } from './DeckStylePicker';
import { DeckPresentMode, type DeckPresentModeSlide } from './DeckPresentMode';
import { useFocusModeReport } from './useFocusModeReport';
import { Inline } from '../../ui/Stack';
import { SpeakerNotes } from './SpeakerNotes';
import type { PresentationInstructScope } from './PresentationAgentComposer';
import { svgDataUri } from './svgPreview';
import {
  MAX_SLIDES,
  MAX_SUBTITLE_CHARS,
  MAX_TITLE_CHARS,
  addSlide,
  type DeckThemeRef,
  deckForEngine,
  duplicateSlide,
  moveSlide,
  nextRevisionLabel,
  removeSlide,
  replaceSlide,
  uncitedSlideIds,
  withLayoutDefaults,
  type DeckSlide,
  type DeckSpec,
  type SlideLayout,
  plainText,
  setSlidePath,
  addSlideRow,
  removeSlideRow,
  moveSlideRow,
  type DeckStyle,
  type DeckText,
  type DeckDecoration,
} from './deckSpec';
import { DensityProvider } from '../../shared/Density';

/** Rendered when the composer's optional tiptap peers are not installed. */
function AgentComposerUnavailable({ testIdPrefix }: { testIdPrefix: string }) {
  return (
    <InlineAlert tone="warning" data-testid={`${testIdPrefix}-agent-unavailable`}>
      The agent box needs the rich-text composer (the optional @tiptap peers). Edit the slide by hand below.
    </InlineAlert>
  );
}

// Lazy for the same reason as the sortable list: see the header of
// `PresentationAgentComposer`. A failed import degrades to a notice rather
// than taking the editor down.
const PresentationAgentComposer = lazy(() =>
  import('./PresentationAgentComposer').catch(() => ({ default: AgentComposerUnavailable })),
);

export type { PresentationInstructScope } from './PresentationAgentComposer';

/** What the host's agent says it did. */
export interface PresentationInstructResult {
  /** One line, shown under the composer. */
  summary: string;
  /** Slides the edit touched; the rail marks them until the next instruction. */
  changedSlideIds?: string[];
}

export interface PresentationInstructContext {
  /** Present when `scope` is 'slide': the slide on the stage. */
  slideId?: string;
  scope: PresentationInstructScope;
}

/** One rendered slide image, as `POST /api/deck/preview` returns it. */
export interface PresentationPreviewSlide {
  id: string;
  /** SVG source, rendered by the same layout engine that writes the .pptx. */
  svg: string;
  /** The slide's title as the renderer named it. Used for a `generated` slide, which has no spec entry. */
  title?: string;
  /**
   * A slide the renderer APPENDS to the deck — the Sources slide it builds
   * from every citation — rather than one the spec holds. Since 2.384.1 it is
   * a real slide of the deck: it is in the filmstrip (locked, numbered after
   * the deck's own), on the stage, in the pager's count and in Present, and it
   * is what the revision's `slideCount` and the `.pptx` already contained. The
   * editor cannot change it: it changes as the slides' citations do.
   */
  generated?: boolean;
}

/** A `generated` preview slide, resolved: the renderer's title and image, in deck order after the spec's slides. */
export interface PresentationGeneratedSlide {
  id: string;
  title: string;
  svg?: string;
}

/**
 * What the host knows about the preview right now.
 *
 * Three states rather than an optional object: "not rendered yet" and "the
 * render failed" are different things to say, and collapsing them produces a
 * stage that looks the same whether the server is slow or broken.
 */
export type PresentationPreview =
  | { slides: readonly PresentationPreviewSlide[] }
  | 'loading'
  | { error: string };

export interface PresentationEditorRevision {
  id: string;
  /** `v3`, as the generator labelled it. */
  label: string;
  /** Already formatted by the host — this component does no clock maths. */
  createdAt?: string;
}

/** What a `footer` render function is told. */
export interface PresentationFooterContext {
  /** The slide on the stage — one of the spec's. Undefined while a generated slide is on the stage. */
  selectedSlide: DeckSlide | undefined;
  /** The generated slide on the stage (the Sources slide), when that is what is selected. Since 2.384.1. */
  selectedGeneratedSlide?: PresentationGeneratedSlide;
  /** 0-based, over the whole deck: the spec's slides, then the generated ones. */
  selectedIndex: number;
  /** The whole deck — the spec's slides plus the generated ones — the number every other surface shows. */
  slideCount: number;
  selectSlide: (slideId: string) => void;
  /** Marks slides "Edited by agent" in the filmstrip until the next call. */
  markChanged: (slideIds: string[]) => void;
}

/** The parts `renderFrame` receives. */
export interface PresentationEditorFrame {
  /** `SlidesToolbar` — New slide, Layout, Insert, Theme, Undo/Redo, Present. */
  toolbar: ReactNode;
  /** Revision tabs, Save as vN (gated on citations), Download .pptx. */
  actions: ReactNode;
  /** Deck title line, warnings, filmstrip, 16:9 stage, speaker notes, sources. */
  surface: ReactNode;
  /** The host's `footer`, or the built-in agent box in a dock, or null. */
  footer: ReactNode;
}

/**
 * What a host can ask of the editor through its `ref` (since 2.549.0), the
 * same `ref`-as-prop shape `CommentGhostPopover` uses.
 */
export interface PresentationEditorHandle {
  /**
   * Put `slideId` on the stage, focus its title field and select the title
   * for typing over, scrolling only the form region (never the page) to it.
   * Does nothing for an unknown id, a generated slide or a read-only editor.
   */
  focusSlideTitle: (slideId: string) => void;
}

export interface PresentationEditorProps {
  /** Controlled. The host owns the spec; this component never holds a copy. */
  spec: DeckSpec;
  onChange: (spec: DeckSpec) => void;
  preview: PresentationPreview;
  /** Called whenever the spec changes. DEBOUNCE THIS — it is a render per call. */
  onRequestPreview: (spec: DeckSpec) => void;
  /** Resolves when the revision exists; rejects with the message to show. */
  onSaveRevision: (spec: DeckSpec) => Promise<unknown>;
  revisions: readonly PresentationEditorRevision[];
  activeRevisionId: string;
  onSelectRevision: (revisionId: string) => void;
  /** The host holds a page of a long history: the picker ends with "Older versions (N)…". */
  olderRevisions?: OlderRevisions;
  /** The deck's own inputs, offered in the source picker before anything is typed. */
  sources: readonly PresentationSourceOption[];
  /** The Documents explorer's search, so a citation names a real document. */
  onSearchSources?: (query: string) => PresentationSourceOption[] | Promise<PresentationSourceOption[]>;
  /** The `.pptx`, through the host's authorized route. No handler, no button. */
  onDownload?: () => void;
  /**
   * Opens the same deck in the host's own presentation surface — the
   * toolbar's Present. Called with the slide on the stage so the view can
   * start there. Since 2.548.0 Present works without it: omitted, the editor
   * presents IN PLACE (its regions give way to `DeckPresentMode`, no dialog)
   * and reports it through `onFocusModeChange`. Passed, Present calls it as
   * before and the in-place mode is not used.
   */
  onOpenPresentationView?: (at?: { slideId: string; slideIndex: number }) => void;
  /**
   * Present mode began (`true`) or ended (`false`), since 2.548.0. The host
   * collapses its own navigation in response — both left rails, say, through
   * `useShellFocusMode().request` — so the slide gets the window. The editor
   * never hides anything it does not own and never uses browser fullscreen.
   */
  onFocusModeChange?: (focused: boolean) => void;
  /**
   * Present mode shows each slide's speaker notes beside (or under) it.
   * Default false. Since 2.548.0.
   */
  showNotes?: boolean;
  /**
   * The supplied `preview` was rendered from the current `spec` (since
   * 2.548.0; default true). Present mode waits while it is false, so it never
   * shows images of an older version of the deck.
   */
  previewCurrent?: boolean;
  readOnly?: boolean;
  /**
   * Turns on the agent box under the stage (see the file header). Resolve with
   * the agent's one-line summary once the host has applied the edit through
   * `onChange`; reject with the message to show when it could not.
   */
  onInstruct?: (instruction: string, ctx: PresentationInstructContext) => Promise<PresentationInstructResult | void>;
  /** One-tap instructions shown as chips beside the scope toggle. */
  instructHints?: readonly string[];
  /**
   * Puts an Undo button on the agent's summary line. The host owns the
   * snapshot; pass this only while it holds one.
   */
  onUndoInstruct?: () => void;
  /**
   * Slides the agent is working on right now — `useDeckReviseStatus(documentId)
   * .generatingSlideIds`. Their thumbnails and the stage say `Generating…`; an
   * id not in the deck is a slide being created and shows as a placeholder at
   * the end of the filmstrip.
   */
  generatingSlideIds?: readonly string[];
  /**
   * Slide id → the other people whose selected slide it is (the host's live
   * presence). Shown as small avatars on the filmstrip thumbnails. Since 2.371.0.
   */
  slideViewers?: Readonly<Record<string, readonly PresenceUser[]>>;
  /**
   * Put this slide on the stage — jump to or follow someone. Acted on when
   * `key` changes (so jumping to the same slide twice works); an id not in the
   * deck is ignored. Since 2.371.0.
   */
  selectSlideRequest?: { slideId: string; key: string | number } | null;
  /**
   * The foot of the editor — the host's composer dock, normally a
   * `FloatingComposerDock`. It is pinned as the editor column's last row
   * (normal flow, `ComposerDockPlacementContext` = `pinned`) while only the
   * content above it scrolls. Replaces the built-in
   * agent box (`onInstruct`) when given. A function receives the slide on the
   * stage and a way to mark the slides an edit changed.
   */
  footer?: ReactNode | ((ctx: PresentationFooterContext) => ReactNode);
  /**
   * Hand the editor's parts to a frame — normally `EditorShell` — instead of
   * stacking them: `toolbar` for its toolbar row, `actions` (revisions, Save,
   * Download) for its head, `surface` as its child, `footer` for its floating
   * dock slot. Without `footer`, the built-in agent box arrives in `footer`
   * already wrapped in a `FloatingComposerDock`.
   */
  renderFrame?: (frame: PresentationEditorFrame) => ReactNode;
  /** The slide on the stage changed (selection, delete, an agent edit landing). */
  onSelectedSlideChange?: (slideId: string, index: number) => void;
  /**
   * Host-published themes (since 2.547.0), offered in the toolbar's Theme
   * menu after the built-ins; choosing one writes `theme: { ref: id }`.
   * Omitted, the menu is the three built-ins as before.
   */
  themes?: readonly SlidesToolbarTheme[];
  /**
   * SVG source per layout for the layout gallery (since 2.547.0), rendered by
   * the host's server. Insert → "All layouts…" opens the gallery either way;
   * a layout without a preview shows a schematic.
   */
  layoutPreviews?: Partial<Record<SlideLayout, string>>;
  /**
   * The host's findings per slide id (since 2.549.0) — a preview's overflow,
   * an unfinished slide, an example source. Each listed slide's thumbnail in
   * the filmstrip gets a small dot (warning tone if any finding is a warning)
   * named by the findings, with a tooltip listing them. The list never shifts.
   */
  slideFindings?: Readonly<Record<string, readonly SlideFinding[]>>;
  /**
   * Controls the in-place layout gallery (since 2.549.0) — for a host that
   * opens it itself (a voice "show me example layouts"). Omitted, the editor
   * keeps its own state as before (Insert → All layouts… opens it).
   * Passed, it is the truth: Insert → All layouts…, Back, Escape, choosing a
   * layout and Present only ask, through `onLayoutGalleryOpenChange`. The
   * gallery shows only while editing (not read-only, not presenting).
   */
  layoutGalleryOpen?: boolean;
  /** Every request to open or close the layout gallery, controlled or not. */
  onLayoutGalleryOpenChange?: (open: boolean) => void;
  /**
   * Edit in place (since 2.550.0): the editable elements of each slide, by
   * slide id, as boxes in slide units (`slideSize`), computed by the host from
   * the deck engine's layout. Passed, the stage takes the whole editor area:
   * no form under it; clicking an element edits it on the slide
   * (`SlideRegionsOverlay`), an icon, graphic or chart opens its picker in
   * the side pane, and the side pane holds the slide's graphic, speaker
   * notes, sources and an "Edit as outline" form (collapsed), the accessible
   * fallback. A slide with no entry shows its picture without regions.
   */
  slideRegions?: Readonly<Record<string, readonly SlideRegion[]>>;
  /** The slide's coordinate space for `slideRegions`. Default 960 x 540. */
  slideSize?: SlideSize;
  /** An element was edited in place (after the edit is applied to the spec). */
  onRegionEdit?: (slideId: string, path: string, value: unknown) => void;
  /** A row was added after `afterIndex` on the stage. */
  onRowAdd?: (slideId: string, list: string, afterIndex: number) => void;
  onRowRemove?: (slideId: string, list: string, index: number) => void;
  onRowMove?: (slideId: string, list: string, from: number, to: number) => void;
  /** The icon catalogue and artwork (since 2.550.0) for the icon slots and the side-pane picker. */
  icons?: DeckIconSource;
  /** The graphics catalogue and artwork (since 2.550.0) for slide decorations. */
  graphics?: DeckGraphicSource;
  /**
   * A slide's decoration changed (since 2.551.0), from the side pane's Graphic
   * row or the graphic picker: undefined is the style default, `'none'` none.
   * Fires after the change is applied to the spec (`onChange`), so a host can
   * persist or re-render the decoration without diffing specs.
   */
  onDecorationChange?: (slideId: string, decoration: DeckDecoration | 'none' | undefined) => void;
  /** Layouts to leave out of the gallery and the Layout menu (since 2.550.0), e.g. `IMAGE_LAYOUTS`. */
  hiddenLayouts?: readonly SlideLayout[];
  /** The deck's style (since 2.550.0). With `onDeckStyleChange`, the side pane offers the five styles. */
  deckStyle?: DeckStyle;
  onDeckStyleChange?: (style: DeckStyle) => void;
  /** A preview image per style for the style picker. */
  stylePreviews?: Partial<Record<DeckStyle, string>>;
  /**
   * Pictures on the slide (since 2.563.0). Passed (with `slideRegions`), each
   * `image` region on the stage is a picture area: an empty one shows "Add
   * picture" in place (click to choose a file, or drop one on it); a filled
   * one, selected or focused, offers Replace and Remove on the picture, and
   * takes a dropped file as a replacement. `areaKey` is the region's path
   * (`image`, `people[1]`). Return a promise to have the area say "Uploading…"
   * until it settles; a rejection's message is shown on the area. Resolve
   * with the stored picture's asset id and the editor writes it into the
   * slide (`<areaKey>.assetId`, an unsaved edit through `onChange`); resolve
   * with nothing when the host writes the spec itself.
   */
  onPictureAdd?: (slideId: string, areaKey: string, file: File) => Promise<string | void> | void;
  /**
   * The Remove button on a filled picture area (since 2.563.0). Fires after
   * the editor has cleared the area's `assetId` and `url` from the slide.
   */
  onPictureRemove?: (slideId: string, areaKey: string) => void;
  /**
   * The host's own upload state per slide id, then area key (since 2.563.0):
   * `{ state: 'uploading', progress?: 0–100 }` or `{ state: 'error', message }`.
   * Wins over the state the editor keeps from `onPictureAdd`'s promise.
   */
  pictureStatus?: Readonly<Record<string, Readonly<Record<string, SlidePictureStatus>>>>;
  /** File types a picture area accepts (since 2.563.0). Default `image/png,image/jpeg`. */
  pictureAccept?: string;
  /**
   * Where a picture is edited (since 2.563.0). `stage` (the default when
   * `onPictureAdd` is given): on the slide, as above. `pane`: a picture
   * region opens the side pane's outline form as before 2.563.0, for a host
   * that keeps its own upload row; it is also what happens without
   * `onPictureAdd`.
   */
  pictureEditing?: 'stage' | 'pane';
  /**
   * Offers "Chat & agent" in present mode (since 2.563.0): the host shows
   * the deck's conversation beside the slides (its far-right pane) without
   * leaving present mode.
   */
  onFocusConversation?: () => void;
  /** The editor's imperative handle (`focusSlideTitle`), since 2.549.0. */
  ref?: Ref<PresentationEditorHandle>;
  className?: string;
  'data-testid'?: string;
}

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={cn('h-3.5 w-3.5', back && 'rotate-180')} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Undo/redo over the edits THIS editor made.
 *
 * The spec is controlled, so the history is a stack of specs the editor
 * handed to `onChange`. A spec that arrives from anywhere else — a revision
 * switch, the agent's edit (it has its own Undo), a reload — is not one of
 * ours, and the stack is dropped rather than letting Undo jump back across it.
 * Keystrokes within 800ms fold into one step, so Undo takes back a word, not
 * a letter.
 */
function useSpecHistory(spec: DeckSpec, onChange: (spec: DeckSpec) => void) {
  const [history, setHistory] = useState<{ past: DeckSpec[]; future: DeckSpec[] }>({ past: [], future: [] });
  const expected = useRef<DeckSpec | null>(null);
  const lastEditAt = useRef(0);

  useEffect(() => {
    if (expected.current === spec) {
      expected.current = null;
      return;
    }
    expected.current = null;
    setHistory((current) => (current.past.length || current.future.length ? { past: [], future: [] } : current));
  }, [spec]);

  const edit = useCallback(
    (next: DeckSpec) => {
      if (next === spec) return;
      const now = Date.now();
      const fold = now - lastEditAt.current < 800;
      lastEditAt.current = now;
      setHistory((current) => ({
        past: fold && current.past.length ? current.past : [...current.past.slice(-49), spec],
        future: [],
      }));
      expected.current = next;
      onChange(next);
    },
    [spec, onChange],
  );

  const undo = useCallback(() => {
    const previous = history.past[history.past.length - 1];
    if (!previous) return;
    setHistory({ past: history.past.slice(0, -1), future: [spec, ...history.future] });
    lastEditAt.current = 0;
    expected.current = previous;
    onChange(previous);
  }, [history, spec, onChange]);

  const redo = useCallback(() => {
    const next = history.future[0];
    if (!next) return;
    setHistory({ past: [...history.past, spec], future: history.future.slice(1) });
    lastEditAt.current = 0;
    expected.current = next;
    onChange(next);
  }, [history, spec, onChange]);

  return { edit, undo, redo, canUndo: history.past.length > 0, canRedo: history.future.length > 0 };
}

/**
 * Editing a generated deck: filmstrip, 16:9 stage, slide form and notes, with
 * the layout gallery and Present shown in place of the stage (no modals since
 * 2.548.0; `onFocusModeChange` asks the host's shell for the whole window).
 * Since 2.549.0 the stage stays pinned while only the form below it scrolls,
 * an inserted slide opens with its title selected, and a host can pass
 * per-slide findings, open the gallery (`layoutGalleryOpen`) and call
 * `focusSlideTitle` on the `ref`.
 */
export function PresentationEditor({
  spec,
  onChange,
  preview,
  onRequestPreview,
  onSaveRevision,
  revisions,
  activeRevisionId,
  onSelectRevision,
  olderRevisions,
  sources,
  onSearchSources,
  onDownload,
  onOpenPresentationView,
  onFocusModeChange,
  showNotes = false,
  previewCurrent = true,
  readOnly = false,
  onInstruct,
  instructHints,
  onUndoInstruct,
  generatingSlideIds,
  slideViewers,
  selectSlideRequest,
  footer,
  renderFrame,
  onSelectedSlideChange,
  themes,
  layoutPreviews,
  layoutGalleryOpen: layoutGalleryOpenProp,
  onLayoutGalleryOpenChange,
  slideFindings,
  slideRegions,
  slideSize,
  onRegionEdit,
  onRowAdd,
  onRowRemove,
  onRowMove,
  icons,
  graphics,
  onDecorationChange,
  hiddenLayouts,
  deckStyle,
  onDeckStyleChange,
  stylePreviews,
  onPictureAdd,
  onPictureRemove,
  pictureStatus,
  pictureAccept,
  pictureEditing,
  onFocusConversation,
  ref,
  className,
  'data-testid': testId = 'presentation-editor',
}: PresentationEditorProps) {
  // "All layouts…" swaps the stage column for the gallery, in place (2.548.0).
  // Uncontrolled by default; a host that passes `layoutGalleryOpen` owns it
  // (2.549.0) and hears every open and close through onLayoutGalleryOpenChange.
  const [ownGalleryOpen, setOwnGalleryOpen] = useState(false);
  const galleryControlled = layoutGalleryOpenProp !== undefined;
  const layoutGalleryOpen = galleryControlled ? layoutGalleryOpenProp : ownGalleryOpen;
  const galleryChange = useRef(onLayoutGalleryOpenChange);
  galleryChange.current = onLayoutGalleryOpenChange;
  const setLayoutGalleryOpen = useCallback((open: boolean) => {
    if (open === layoutGalleryOpen) return;
    if (!galleryControlled) setOwnGalleryOpen(open);
    galleryChange.current?.(open);
  }, [layoutGalleryOpen, galleryControlled]);
  const galleryOpener = useRef<HTMLElement | null>(null);
  // The slide form's own scroller (the stage stays pinned above it).
  const formRegion = useRef<HTMLDivElement | null>(null);
  // A slide whose title field should take focus once its form is drawn: set
  // when the editor inserts a slide (New slide, the gallery, Duplicate) and by
  // the handle's focusSlideTitle. `n` makes asking twice for one slide count.
  const [titleFocus, setTitleFocus] = useState<{ id: string; n: number } | null>(null);
  // Edit in place (2.550.0): regions on the stage, pickers in the side pane.
  const inPlace = !!slideRegions;
  const [regionEditPath, setRegionEditPath] = useState<string | null>(null);
  const [picked, setPicked] = useState<{ slideId: string; region: SlideRegion } | null>(null);
  // Pictures on the slide (2.563.0): the state of each `onPictureAdd` promise, by `slideId\u0000areaKey`.
  const [pictureJobs, setPictureJobs] = useState<Readonly<Record<string, SlidePictureStatus>>>({});
  const picturesOnStage = !!onPictureAdd && (pictureEditing ?? 'stage') === 'stage';
  const askTitleFocus = useCallback((id: string) => {
    setTitleFocus((previous) => ({ id, n: (previous?.n ?? 0) + 1 }));
  }, []);
  // Present, in place: the editor's regions give way to DeckPresentMode.
  const [presenting, setPresenting] = useState(false);
  useFocusModeReport(presenting, onFocusModeChange);
  const [selectedId, setSelectedId] = useState<string>(() => spec.slides[0]?.id ?? '');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const agentMode = !!onInstruct;
  const [scope, setScope] = useState<PresentationInstructScope>('slide');
  const [instructing, setInstructing] = useState(false);
  const [agentSummary, setAgentSummary] = useState<string | null>(null);
  const [agentError, setAgentError] = useState<string | null>(null);
  const [changedIds, setChangedIds] = useState<ReadonlySet<string>>(() => new Set());
  const { edit, undo, redo, canUndo, canRedo } = useSpecHistory(spec, onChange);
  // The latest spec and edit, for a picture upload that settles later (2.563.0).
  const specRef = useRef(spec);
  specRef.current = spec;
  const editRef = useRef(edit);
  editRef.current = edit;

  // The last slide images that actually arrived. Held so a re-render in flight
  // does not blank the stage on every keystroke — see the file header.
  const [lastSlides, setLastSlides] = useState<readonly PresentationPreviewSlide[]>([]);
  useEffect(() => {
    if (typeof preview === 'object' && 'slides' in preview) setLastSlides(preview.slides);
  }, [preview]);

  // Ref rather than a dependency: the host commonly passes a fresh closure on
  // every render, and depending on it would fire a preview request per render
  // instead of per spec change.
  const requestPreview = useRef(onRequestPreview);
  requestPreview.current = onRequestPreview;
  const slides = spec.slides;
  const uncited = useMemo(() => new Set(uncitedSlideIds(spec)), [spec]);
  // Only a deck the server will accept is sent for a render. `/api/deck/preview`
  // validates the whole spec and rejects it outright while any slide cites
  // nothing — so asking anyway only produced a "could not be rendered" error
  // for a deck that was never broken, just unfinished (a blank deck starts
  // that way). The stage says what to do instead; see `stage` below.
  const renderable = uncited.size === 0;
  useEffect(() => {
    if (renderable) requestPreview.current(spec);
  }, [spec, renderable]);

  const previewSlides = typeof preview === 'object' && 'slides' in preview ? preview.slides : lastSlides;
  const previewById = useMemo(
    () => new Map(previewSlides.map((slide) => [slide.id, slide.svg])),
    [previewSlides],
  );
  // The slides the renderer appended (the Sources slide): real slides of the
  // deck, after the spec's own, that the editor shows and counts but cannot
  // change. Only what the host MARKED as generated — a stale render of a
  // deleted slide is not one, and never becomes a locked thumb.
  const generatedSlides = useMemo<PresentationGeneratedSlide[]>(() => {
    const own = new Set(slides.map((slide) => slide.id));
    return previewSlides
      .filter((slide) => slide.generated && !own.has(slide.id))
      .map((slide, index) => ({ id: slide.id, title: slide.title || `Generated slide ${index + 1}`, svg: slide.svg }));
  }, [previewSlides, slides]);
  const totalSlides = slides.length + generatedSlides.length;

  // A deep link, a delete, or a spec swapped underneath can all name a slide
  // that is not here. Falling back to the first beats rendering nothing.
  const ownIndex = slides.findIndex((slide) => slide.id === selectedId);
  const generatedIndex = ownIndex === -1 ? generatedSlides.findIndex((slide) => slide.id === selectedId) : -1;
  const selectedIndex = ownIndex !== -1 ? ownIndex : generatedIndex !== -1 ? slides.length + generatedIndex : 0;
  const selected = ownIndex !== -1 || generatedIndex === -1 ? slides[selectedIndex] : undefined;
  const selectedGenerated = generatedIndex !== -1 ? generatedSlides[generatedIndex] : undefined;
  const currentId = selected?.id ?? selectedGenerated?.id;
  const currentTitle = selected ? plainText(selected.title) || 'Untitled slide' : selectedGenerated?.title;
  /** Every slide's id in deck order — what ←/→, the pager and Present step through. */
  const orderedIds = useMemo(
    () => [...slides.map((slide) => slide.id), ...generatedSlides.map((slide) => slide.id)],
    [slides, generatedSlides],
  );
  // Where an inserted slide goes: after the selected one, or after the last of
  // the deck's own when a generated slide is on the stage (nothing goes after those).
  const insertAfter = Math.min(selectedIndex, slides.length - 1);

  const selectedChanged = useRef(onSelectedSlideChange);
  selectedChanged.current = onSelectedSlideChange;
  useEffect(() => {
    if (currentId) selectedChanged.current?.(currentId, selectedIndex);
  }, [currentId, selectedIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  // What the agent is rewriting: the host's live ids (`useDeckReviseStatus`)
  // plus the slide the built-in agent box is working on right now.
  const generating = useMemo(() => {
    const ids = new Set(generatingSlideIds ?? []);
    if (instructing && scope === 'slide' && selected) ids.add(selected.id);
    return [...ids];
  }, [generatingSlideIds, instructing, scope, selected]);
  const selectedGenerating = !!selected && generating.includes(selected.id);

  const items: SlideListItem[] = slides.map((slide) => ({
    slide,
    thumbnailSvg: previewById.get(slide.id),
    uncited: uncited.has(slide.id),
    changed: changedIds.has(slide.id),
    ...(slideFindings?.[slide.id]?.length ? { findings: slideFindings[slide.id] } : {}),
  }));

  const select = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  // The host asks for a slide (jump / follow): honoured once per `key`.
  const requestKey = selectSlideRequest?.key;
  const requestSlideId = selectSlideRequest?.slideId;
  useEffect(() => {
    if (requestSlideId && spec.slides.some((slide) => slide.id === requestSlideId)) setSelectedId(requestSlideId);
  }, [requestKey, requestSlideId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleMove = useCallback(
    (from: number, to: number) => {
      edit(moveSlide(spec, from, to));
    },
    [edit, spec],
  );

  const handleAdd = useCallback(
    (layout?: SlideLayout): boolean => {
      const next = addSlide(spec, insertAfter, layout);
      if (next === spec) return false;
      edit(next);
      const added = next.slides[insertAfter + 1]!.id;
      setSelectedId(added);
      askTitleFocus(added);
      return true;
    },
    [edit, spec, insertAfter, askTitleFocus],
  );

  const handleDuplicate = useCallback(
    (id: string) => {
      const next = duplicateSlide(spec, id);
      if (next === spec) return;
      const index = next.slides.findIndex((slide) => slide.id === id);
      edit(next);
      const copy = next.slides[index + 1]!.id;
      setSelectedId(copy);
      askTitleFocus(copy);
    },
    [edit, spec, askTitleFocus],
  );

  const handleDelete = useCallback(
    (id: string) => {
      const index = spec.slides.findIndex((slide) => slide.id === id);
      const next = removeSlide(spec, id);
      if (next === spec) return;
      edit(next);
      // Land on the slide that took its place, or the new last one.
      setSelectedId(next.slides[Math.min(index, next.slides.length - 1)]!.id);
    },
    [edit, spec],
  );

  const editSlide = useCallback((slide: DeckSlide) => edit(replaceSlide(spec, slide)), [edit, spec]);

  // Focus and select the title of the slide asked for, once its form is on
  // screen. Only the form region scrolls to it (`preventScroll` keeps the page
  // and the editor's frame where they are).
  const selectedSlideId = selected?.id;
  useEffect(() => {
    if (!titleFocus || readOnly) return;
    // Another slide was put on the stage since: the request lapses.
    if (selectedSlideId !== titleFocus.id) { setTitleFocus(null); return; }
    if (inPlace) {
      // Edit in place: the new slide's title region opens its editor.
      if (layoutGalleryOpen) return;
      setTitleFocus(null);
      setRegionEditPath('title');
      return;
    }
    const region = formRegion.current;
    const field = region?.querySelector<HTMLInputElement>('input[data-slide-title]');
    // Not drawn yet (a host still holds the layout gallery open): wait for it.
    if (!region || !field) return;
    setTitleFocus(null);
    field.focus({ preventScroll: true });
    field.select();
    const box = region.getBoundingClientRect();
    const at = field.getBoundingClientRect();
    if (at.top < box.top || at.bottom > box.bottom) region.scrollTop += at.top - box.top - 8;
  }, [titleFocus, selectedSlideId, readOnly, layoutGalleryOpen, inPlace]);

  useImperativeHandle(ref, () => ({
    focusSlideTitle: (slideId: string) => {
      if (readOnly || !spec.slides.some((slide) => slide.id === slideId)) return;
      setSelectedId(slideId);
      askTitleFocus(slideId);
    },
  }), [readOnly, spec, askTitleFocus]);

  const instruct = useCallback(
    async (instruction: string): Promise<boolean> => {
      if (!onInstruct || instructing) return false;
      const slideId = selected?.id;
      setInstructing(true);
      setAgentError(null);
      try {
        const result = await onInstruct(
          instruction,
          scope === 'slide' && slideId ? { slideId, scope } : { scope: 'deck' },
        );
        const changed = result?.changedSlideIds ?? [];
        setChangedIds(new Set(changed));
        setAgentSummary(result?.summary?.trim() || 'Done.');
        // A deck-wide edit lands the stage on what it changed, unless the
        // slide already there is one of them.
        if (scope === 'deck' && changed.length && (!slideId || !changed.includes(slideId))) {
          setSelectedId(changed[0]!);
        }
        return true;
      } catch (error: unknown) {
        setAgentError(error instanceof Error ? error.message : 'The agent could not make that change.');
        return false;
      } finally {
        setInstructing(false);
      }
    },
    [onInstruct, instructing, scope, selected?.id],
  );

  const undoInstruct = useCallback(() => {
    onUndoInstruct?.();
    setAgentSummary(null);
    setChangedIds(new Set());
  }, [onUndoInstruct]);

  const blockingCount = uncited.size;
  const canSave = !readOnly && slides.length > 0 && blockingCount === 0 && !saving;

  const save = useCallback(() => {
    if (!canSave) return;
    setSaving(true);
    setSaveError(null);
    // What a layout no longer reads is kept while editing (switching back
    // restores it) but never saved: the engine refuses a payload on a layout
    // that does not own it. A deck with nothing stale goes as the same object.
    void Promise.resolve(onSaveRevision(deckForEngine(spec)))
      .catch((error: unknown) => {
        setSaveError(error instanceof Error ? error.message : 'The revision could not be saved.');
      })
      .finally(() => setSaving(false));
  }, [canSave, onSaveRevision, spec]);

  // ⌘S / Ctrl+S, ⌘Z / ⇧⌘Z and ←/→. Bound to the window rather than to a
  // wrapper's onKeyDown: the person's focus is normally inside a text field
  // deep in the form, and a save shortcut that only works when the shell has
  // focus is a shortcut nobody's fingers ever find. Undo is the exception — in
  // a text field ⌘Z belongs to the field.
  const step = useCallback(
    (delta: number) => {
      const next = orderedIds[selectedIndex + delta];
      if (next) setSelectedId(next);
    },
    [orderedIds, selectedIndex],
  );

  useEffect(() => {
    // Presenting, the keys belong to DeckPresentMode (it has focus).
    if (readOnly || presenting) return undefined;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey;
      if (mod && event.key.toLowerCase() === 's') {
        event.preventDefault();
        save();
        return;
      }
      // The layout gallery is up: no slide is on the stage to step or undo.
      if (layoutGalleryOpen) return;
      if (mod && event.key.toLowerCase() === 'z' && !isTextEntryTarget(event.target)) {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
        return;
      }
      // Same intent vocabulary as the reading surface (`PresentationView`),
      // through the same helper, so ←/→/Home/End mean one thing in this
      // component whichever end of it you are on.
      const intent = slideNavigationIntent(event);
      if (!intent) return;
      event.preventDefault();
      const target = nextSlideIndex(intent, selectedIndex + 1, totalSlides);
      if (target !== selectedIndex + 1) step(target - (selectedIndex + 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readOnly, presenting, layoutGalleryOpen, save, undo, redo, step, selectedIndex, totalSlides]);

  // Gallery and present mode hand focus back to the control that opened them.
  const returnFocusTo = useRef<(() => HTMLElement | null) | null>(null);
  const surfaceUp = layoutGalleryOpen || presenting;
  useEffect(() => {
    if (surfaceUp || !returnFocusTo.current) return;
    const target = returnFocusTo.current();
    returnFocusTo.current = null;
    target?.focus();
  }, [surfaceUp]);
  const byTestId = (id: string) => () =>
    (typeof document === 'undefined' ? null : document.querySelector<HTMLElement>(`[data-testid="${id}"]`));

  const openLayoutGallery = useCallback(() => {
    // Called from a menu row, while its menu is still open: the opener is the
    // menu's trigger (Insert, or the toolbar's overflow), not the row.
    const trigger = typeof document === 'undefined' ? null
      : document.querySelector<HTMLElement>('[aria-haspopup="menu"][aria-expanded="true"]');
    galleryOpener.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setLayoutGalleryOpen(true);
  }, [setLayoutGalleryOpen]);
  const closeLayoutGallery = useCallback(() => {
    const opener = galleryOpener.current;
    const fallback = byTestId(`${testId}-toolbar-insert`);
    returnFocusTo.current = () => (opener?.isConnected ? opener : fallback());
    setLayoutGalleryOpen(false);
  }, [testId, setLayoutGalleryOpen]); // eslint-disable-line react-hooks/exhaustive-deps
  const galleryBack = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (layoutGalleryOpen) galleryBack.current?.focus();
  }, [layoutGalleryOpen]);
  const exitPresent = useCallback(() => {
    returnFocusTo.current = byTestId(`${testId}-toolbar-present`);
    setPresenting(false);
  }, [testId]); // eslint-disable-line react-hooks/exhaustive-deps

  // -------------------------------------------------------------------------
  // Read-only: the reading surface, not a greyed-out form
  // -------------------------------------------------------------------------

  if (readOnly) {
    const viewRevisions: PresentationRevision[] = (
      revisions.length > 0 ? revisions : [{ id: activeRevisionId, label: 'v1' }]
    ).map((revision) => ({
      id: revision.id,
      label: revision.label,
      ...(revision.createdAt ? { createdAt: revision.createdAt } : {}),
      // Only the active revision's spec is in hand. An older one renders its
      // empty state rather than this one's slides under another version's
      // label, which would be a lie the reader cannot detect.
      slides:
        revision.id === activeRevisionId
          ? [
              ...slides.map((slide, index) => {
                const uri = svgDataUri(previewById.get(slide.id));
                return {
                  id: slide.id,
                  index: index + 1,
                  title: plainText(slide.title) || 'Untitled slide',
                  ...(uri ? { preview: <img src={uri} alt={plainText(slide.title) || `Slide ${index + 1}`} /> } : {}),
                };
              }),
              // The generated slides read the same as they present: after the
              // deck's own, numbered on.
              ...generatedSlides.map((slide, index) => {
                const uri = svgDataUri(slide.svg);
                return {
                  id: slide.id,
                  index: slides.length + index + 1,
                  title: slide.title,
                  ...(uri ? { preview: <img src={uri} alt={slide.title} /> } : {}),
                };
              }),
            ]
          : [],
    }));

    return (
      <PresentationView
        title={spec.title}
        revisions={viewRevisions}
        revisionId={activeRevisionId}
        onRevisionChange={onSelectRevision}
        slideIndex={selectedIndex + 1}
        onSlideChange={(index) => {
          const id = orderedIds[index - 1];
          if (id) setSelectedId(id);
        }}
        {...(onDownload ? { onDownload } : {})}
        className={className}
        data-testid={`${testId}-readonly`}
      />
    );
  }

  // -------------------------------------------------------------------------
  // Editing
  // -------------------------------------------------------------------------

  const stageContent = (() => {
    // A generated slide has exactly one picture — the renderer's — and no form
    // behind it; the stage shows that or says it is not drawn yet.
    if (selectedGenerated) {
      const uri = svgDataUri(selectedGenerated.svg);
      if (!uri) {
        return (
          <Text className="text-[13px] text-text-tertiary" data-testid={`${testId}-no-preview`}>
            This slide has not been rendered yet.
          </Text>
        );
      }
      return (
        <img
          src={uri}
          alt={selectedGenerated.title}
          className="h-full w-full object-contain"
          data-testid={`${testId}-stage-image`}
        />
      );
    }
    // Checked before any preview state: while a slide cites nothing the host
    // was not asked for a render (see `renderable`), so a loading or error
    // state here would be about an older spec, not this one.
    if (selected && uncited.has(selected.id)) {
      return (
        <DensityProvider density="compact"><EmptyState
          title="Add a source to preview this slide"
          description="A slide renders once it cites the document or transcript it draws from. Pick one under Sources used."
          testId={`${testId}-preview-needs-source`}
        /></DensityProvider>
      );
    }
    const uriForSelected = selected ? svgDataUri(previewById.get(selected.id)) : undefined;
    if (!renderable && !uriForSelected) {
      return (
        <DensityProvider density="compact"><EmptyState
          title="The preview waits for every slide's source"
          description="The deck renders as a whole, so it draws once each slide cites what it draws from."
          testId={`${testId}-preview-needs-source`}
        /></DensityProvider>
      );
    }
    if (preview === 'loading' && previewById.size === 0) {
      return <LoadingState label="Rendering the deck…" testId={`${testId}-preview-loading`} />;
    }
    if (renderable && typeof preview === 'object' && 'error' in preview) {
      return (
        <ErrorState
          title="This deck could not be rendered"
          description={preview.error}
          actionLabel="Try again"
          onAction={() => onRequestPreview(spec)}
          testId={`${testId}-preview-error`}
        />
      );
    }
    const uri = uriForSelected;
    if (!uri) {
      return (
        <Text className="text-[13px] text-text-tertiary" data-testid={`${testId}-no-preview`}>
          This slide has not been rendered yet.
        </Text>
      );
    }
    return (
      <img
        src={uri}
        alt={plainText(selected!.title) || `Slide ${selectedIndex + 1}`}
        className="h-full w-full object-contain"
        data-testid={`${testId}-stage-image`}
      />
    );
  })();

  const revisionItems = revisions.map((revision) => ({ id: revision.id, label: revision.label }));

  const REVISION_TABS_MAX = 5;
  const revisionControls = (
    <div className="flex flex-wrap items-center gap-2" data-testid={`${testId}-revision-controls`}>
      {revisionItems.length > REVISION_TABS_MAX || (olderRevisions?.count ?? 0) > 0 ? (
        // Past a handful, one segmented tab per revision is a row of v1…v15
        // that crowds the title into a column; a picker holds any number, and
        // ends with the next older page when the host holds only one.
        <Select
          size="sm"
          aria-label="Revision"
          value={activeRevisionId}
          onChange={(event) => pickRevision(event.target.value, onSelectRevision, olderRevisions)}
          options={revisionPickerOptions(revisionItems, olderRevisions)}
          className="w-auto"
          data-testid={`${testId}-revision-select`}
        />
      ) : revisionItems.length > 0 && (
        <Tabs
          items={revisionItems}
          value={activeRevisionId}
          onValueChange={onSelectRevision}
          variant="segmented"
          size="sm"
          aria-label="Revision"
          idPrefix={`${testId}-revisions`}
        />
      )}
      <Button
        variant="primary"
        size="sm"
        disabled={!canSave}
        onClick={save}
        data-testid={`${testId}-save`}
      >
        {saving ? 'Saving…' : `Save as ${nextRevisionLabel(revisions)}`}
      </Button>
      {onDownload && (
        <Button variant="secondary" size="sm" onClick={onDownload} data-testid={`${testId}-download`}>
          Download .pptx
        </Button>
      )}
    </div>
  );

  // Framed (inside EditorShell) the fields are inline too: labelled boxes cost
  // the stage a row it needs at 720 px tall.
  const deckFields = agentMode || renderFrame ? (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
      <InlineEditableText
        value={spec.title}
        required
        label="Deck title"
        maxLength={MAX_TITLE_CHARS}
        onCommit={(title) => edit({ ...spec, title })}
        data-testid={`${testId}-deck-title`}
      />
      <InlineEditableText
        value={spec.subtitle ?? ''}
        label="Subtitle"
        placeholder="Add a subtitle"
        tone="muted"
        maxLength={MAX_SUBTITLE_CHARS}
        onCommit={(subtitle) => edit({ ...spec, subtitle: subtitle || undefined })}
        data-testid={`${testId}-deck-subtitle`}
      />
    </div>
  ) : (
    <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
      <FormField label="Deck title" required>
        {(wiring) => (
          <Input
            {...wiring}
            value={spec.title}
            maxLength={MAX_TITLE_CHARS}
            onChange={(event) => edit({ ...spec, title: event.target.value })}
            data-testid={`${testId}-deck-title`}
          />
        )}
      </FormField>
      <FormField label="Subtitle">
        {(wiring) => (
          <Input
            {...wiring}
            value={spec.subtitle ?? ''}
            maxLength={MAX_SUBTITLE_CHARS}
            onChange={(event) => edit({ ...spec, subtitle: event.target.value || undefined })}
            data-testid={`${testId}-deck-subtitle`}
          />
        )}
      </FormField>
    </div>
  );

  // The host's own view when it passes one (as before 2.548.0); otherwise
  // Present is in place.
  const openView = onOpenPresentationView
    ? () => onOpenPresentationView(currentId ? { slideId: currentId, slideIndex: selectedIndex + 1 } : undefined)
    : () => {
        setLayoutGalleryOpen(false);
        setPresenting(true);
      };

  const toolbar = (
    <>
    <SlidesToolbar
      slide={selected}
      hiddenLayouts={hiddenLayouts}
      theme={spec.theme ?? 'product'}
      {...(themes?.length ? { themes, onThemeRefChange: (theme: DeckThemeRef) => edit({ ...spec, theme }) } : {})}
      onBrowseLayouts={openLayoutGallery}
      onAddSlide={handleAdd}
      canAddSlide={slides.length < MAX_SLIDES}
      onLayoutChange={(layout) => {
        if (selected) edit(replaceSlide(spec, withLayoutDefaults(selected, layout)));
      }}
      onThemeChange={(theme) => edit({ ...spec, theme })}
      onChartKindChange={(kind) => {
        if (selected?.chart) edit(replaceSlide(spec, { ...selected, chart: { ...selected.chart, kind } }));
      }}
      onUndo={undo}
      onRedo={redo}
      canUndo={canUndo}
      canRedo={canRedo}
      onPresent={openView}
      testIdPrefix={`${testId}-toolbar`}
    />
    </>
  );

  // Insert → All layouts…: every layout with its preview, IN PLACE of the
  // stage column (2.548.0; it was a Modal). The filmstrip stays; Back or
  // Escape returns to the slide, and choosing a layout adds a slide of it
  // after the current one, like Insert's own rows, and returns.
  const layoutPanel = (
    <section
      aria-label="Choose a layout"
      className="flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:overflow-y-auto"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        closeLayoutGallery();
      }}
      data-testid={`${testId}-layout-panel`}
    >
      <Inline gap="sm" align="center" className="shrink-0" data-testid={`${testId}-layout-panel-header`}>
        <Button
          ref={galleryBack}
          variant="ghost"
          size="sm"
          onClick={closeLayoutGallery}
          aria-label={currentTitle ? `Back to slide ${selectedIndex + 1}: ${currentTitle}` : 'Back to the deck'}
          data-testid={`${testId}-layout-back`}
        >
          <Chevron back />
          Back
        </Button>
        <Text as="div" size="base" weight="semibold">Choose a layout</Text>
      </Inline>
      <LayoutGallery
        previews={layoutPreviews}
        hiddenLayouts={hiddenLayouts}
        onSelect={(layout) => {
          closeLayoutGallery();
          // The new slide's title takes focus instead of the gallery's opener.
          if (handleAdd(layout)) returnFocusTo.current = null;
        }}
        testIdPrefix={`${testId}-layout-gallery`}
      />
    </section>
  );

  const alerts = (
    <>
      {blockingCount > 0 && (
        <InlineAlert tone="warning" data-testid={`${testId}-uncited-warning`}>
          {blockingCount === 1
            ? '1 slide cites no source. Every slide names at least one — Save is off until it does.'
            : `${blockingCount} slides cite no source. Every slide names at least one — Save is off until they do.`}
        </InlineAlert>
      )}

      {saveError && (
        <InlineAlert tone="error" onDismiss={() => setSaveError(null)} data-testid={`${testId}-save-error`}>
          {saveError}
        </InlineAlert>
      )}
    </>
  );

  // The agent's answer. Wraps rather than truncating: a summary can carry the
  // server's warnings after it ("…; the new line restates one already on the
  // slide"), and those are exactly the words a one-line ellipsis cut off.
  const agentResult = agentMode && (
    <>
      {agentError && (
        <InlineAlert tone="error" onDismiss={() => setAgentError(null)} data-testid={`${testId}-agent-error`}>
          {agentError}
        </InlineAlert>
      )}

      {agentSummary && !agentError && (
        <div className="flex min-w-0 flex-wrap items-start gap-2" role="status" data-testid={`${testId}-agent-summary`}>
          <Text as="span" className="min-w-0 flex-1 whitespace-normal break-words text-[12px] text-success-fg">
            {`✓ ${agentSummary}`}
          </Text>
          {changedIds.size > 0 && (
            <Text as="span" className="text-[11px] text-text-tertiary">
              {changedIds.size === 1 ? '1 slide marked in the filmstrip' : `${changedIds.size} slides marked in the filmstrip`}
            </Text>
          )}
          {onUndoInstruct && (
            <Button variant="ghost" size="sm" onClick={undoInstruct} data-testid={`${testId}-agent-undo`}>
              Undo
            </Button>
          )}
        </div>
      )}
    </>
  );

  const agentComposer = agentMode && selected && (
    <Suspense
      fallback={
        <Text className="text-[12px] text-text-tertiary" data-testid={`${testId}-agent-loading`}>
          Loading the agent…
        </Text>
      }
    >
      <PresentationAgentComposer
        scope={scope}
        onScopeChange={setScope}
        slideLabel={`slide ${selectedIndex + 1}`}
        busy={instructing}
        onSubmit={instruct}
        {...(instructHints?.length ? { suggestions: instructHints } : {})}
        testIdPrefix={testId}
      />
    </Suspense>
  );

  const footerContext: PresentationFooterContext = {
    selectedSlide: selected,
    ...(selectedGenerated ? { selectedGeneratedSlide: selectedGenerated } : {}),
    selectedIndex,
    slideCount: totalSlides,
    selectSlide: select,
    markChanged: (ids) => setChangedIds(new Set(ids)),
  };
  const customFooter = typeof footer === 'function' ? footer(footerContext) : footer;
  const hasCustomFooter = customFooter != null && customFooter !== false;

  // What is pinned at the foot of the editing column. A host footer replaces
  // the built-in agent box; without one, the agent box (when `onInstruct` is
  // set), docked. Either way it is the column's last row in normal flow (the
  // frame's footer slot, or this editor's own root, both with the dock's
  // `pinned` placement): only the content above it scrolls.
  const footerContent: ReactNode = hasCustomFooter
    ? customFooter
    : agentComposer
      ? (
          <FloatingComposerDock
            maxWidth="4xl"
            label="Deck agent"
            // One opaque card: the agent's answer, the scope and chips, the
            // input. Nothing from the page shows through or sits on top of it.
            composer={(
              <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface p-2" data-testid={`${testId}-dock-card`}>
                {agentResult}
                {agentComposer}
              </div>
            )}
            data-testid={`${testId}-dock`}
          />
        )
      : null;

  const slideExtras = selected && (
    <>
      {agentMode ? (
        <>
          <SlideSources
            compact
            sources={selected.sources}
            onChange={(next) => editSlide({ ...selected, sources: next })}
            options={sources}
            onSearchSources={onSearchSources}
            testIdPrefix={`${testId}-slide`}
          />

          <Disclosure
            summary="Edit slide details"
            density="compact"
            data-testid={`${testId}-details`}
          >
            <SlideForm
              slide={selected}
              onChange={editSlide}
              sources={sources}
              onSearchSources={onSearchSources}
              showSources={false}
              showNotes={false}
              testIdPrefix={`${testId}-slide`}
            />
          </Disclosure>
        </>
      ) : (
        <SlideForm
          slide={selected}
          onChange={editSlide}
          sources={sources}
          onSearchSources={onSearchSources}
          showNotes={false}
          testIdPrefix={`${testId}-slide`}
        />
      )}
    </>
  );

  // Previous / position / next. Framed (inside EditorShell), it rides the deck
  // line so the stage gets that row's height; unframed, it sits under the stage.
  const slideNav = (
    <div className={cn('flex items-center justify-center gap-2', renderFrame && 'ml-auto shrink-0')} data-testid={`${testId}-slide-nav`}>
      <IconButton
        aria-label="Previous slide"
        variant="ghost"
        size="sm"
        icon={<Chevron back />}
        disabled={selectedIndex <= 0}
        onClick={() => step(-1)}
        data-testid={`${testId}-previous`}
      />
      <Text className="text-[13px] text-text-secondary" data-testid={`${testId}-position`}>
        {`Slide ${totalSlides === 0 ? 0 : selectedIndex + 1} of ${totalSlides}`}
      </Text>
      <IconButton
        aria-label="Next slide"
        variant="ghost"
        size="sm"
        icon={<Chevron />}
        disabled={selectedIndex >= totalSlides - 1}
        onClick={() => step(1)}
        data-testid={`${testId}-next`}
      />
      <DotMeter
        value={slides.length / MAX_SLIDES}
        segments={10}
        showPercent={false}
        tone="surface"
        note={`${slides.length} / ${MAX_SLIDES}`}
        className="ml-2"
        data-testid={`${testId}-slide-meter`}
      />
    </div>
  );

  // ---------------------------------------------------------------------------
  // Edit in place (2.550.0): the stage fills the column, regions over it, and
  // the side pane holds pickers and the slide-level choices.
  // ---------------------------------------------------------------------------

  const applyInPlace = (next: DeckSlide) => { if (selected && next !== selected) editSlide(next); };
  const changeDecoration = (decoration: DeckDecoration | 'none' | undefined) => {
    if (!selected) return;
    const next = { ...selected };
    if (decoration === undefined) delete next.decoration;
    else next.decoration = decoration;
    applyInPlace(next);
    onDecorationChange?.(selected.id, decoration);
  };
  const regionEdit = (path: string, value: unknown) => {
    if (!selected) return;
    if (path.startsWith('deck.')) {
      // A field of the deck drawn on a slide (the title slide's subtitle).
      const field = path.slice(5);
      if (field === 'title' || field === 'subtitle') {
        const text = typeof value === 'string' ? value : plainText(value as DeckText);
        const next = { ...spec };
        if (field === 'subtitle' && !text) delete next.subtitle;
        else next[field] = text;
        edit(next);
      }
      onRegionEdit?.(selected.id, path, value);
      return;
    }
    applyInPlace(setSlidePath(selected, path, value));
    onRegionEdit?.(selected.id, path, value);
  };
  // Pictures on the slide (2.563.0).
  const pathValue = (slide: DeckSlide, path: string): unknown => {
    let at: unknown = slide;
    for (const key of path.replace(/\[(\d+)\]/g, '.$1').split('.')) at = at && typeof at === 'object' ? (at as Record<string, unknown>)[key] : undefined;
    return at;
  };
  // The field that names the area's picture: `<path>.assetId`, or the path itself when it already is one.
  const pictureField = (path: string) => (/(^|\.)(assetId)$/.test(path) ? path : `${path}.assetId`);
  const pictureFilled = (slide: DeckSlide, path: string): boolean => {
    const value = pathValue(slide, path);
    if (typeof value === 'string') return value.length > 0;
    if (!value || typeof value !== 'object') return false;
    const picture = value as { assetId?: unknown; url?: unknown };
    return !!picture.assetId || !!picture.url;
  };
  const pictureAreas: Record<string, SlidePictureAreaState> | undefined = picturesOnStage && selected && slideRegions?.[selected.id]
    ? Object.fromEntries(slideRegions![selected.id]!.filter((region) => region.kind === 'image').map((region) => {
        const status = pictureStatus?.[selected.id]?.[region.path] ?? pictureJobs[`${selected.id}\u0000${region.path}`];
        return [region.path, { filled: pictureFilled(selected, region.path), ...(status ? { status } : {}) }];
      }))
    : undefined;
  const addPicture = (path: string, file: File) => {
    if (!selected || !onPictureAdd) return;
    const slideId = selected.id;
    const key = `${slideId}\u0000${path}`;
    const settle = (status?: SlidePictureStatus) => setPictureJobs((current) => {
      const next = { ...current };
      if (status) next[key] = status;
      else delete next[key];
      return next;
    });
    let out: Promise<string | void> | void;
    try {
      out = onPictureAdd(slideId, path, file);
    } catch (cause) {
      settle({ state: 'error', message: cause instanceof Error && cause.message ? cause.message : 'The picture could not be added.' });
      return;
    }
    if (!out || typeof (out as Promise<unknown>).then !== 'function') { settle(); return; }
    settle({ state: 'uploading' });
    (out as Promise<string | void>).then(
      (assetId) => {
        settle();
        if (typeof assetId === 'string' && assetId) {
          const slide = specRef.current.slides.find((s) => s.id === slideId);
          if (slide) {
            const next = setSlidePath(slide, pictureField(path), assetId);
            if (next !== slide) editRef.current(replaceSlide(specRef.current, next));
          }
        }
      },
      (cause: unknown) => settle({ state: 'error', message: cause instanceof Error && cause.message ? cause.message : 'The picture could not be added.' }),
    );
  };
  const removePicture = (path: string) => {
    if (!selected) return;
    let next = setSlidePath(selected, pictureField(path), undefined);
    if (!/(^|\.)assetId$/.test(path)) next = setSlidePath(next, `${path}.url`, undefined);
    applyInPlace(next);
    setPictureJobs((current) => {
      const key = `${selected.id}\u0000${path}`;
      if (!(key in current)) return current;
      const copy = { ...current };
      delete copy[key];
      return copy;
    });
    onPictureRemove?.(selected.id, path);
  };

  const pickedRegion = picked && selected && picked.slideId === selected.id ? picked.region : null;
  const pickedValue = (() => {
    if (!pickedRegion || !selected) return undefined;
    let at: unknown = selected;
    for (const key of pickedRegion.path.replace(/\[(\d+)\]/g, '.$1').split('.')) at = at && typeof at === 'object' ? (at as Record<string, unknown>)[key] : undefined;
    return at;
  })();
  const regionsHere = selected ? slideRegions?.[selected.id] : undefined;

  const pickerPane = pickedRegion && selected && (
    <section aria-label="Selected element" className="flex flex-col gap-2 rounded-md border border-border bg-surface p-2" data-testid={`${testId}-pick-pane`}>
      <Inline gap="sm" align="center" className="justify-between">
        <Text as="div" size="sm" weight="semibold">{pickedRegion.label ?? (pickedRegion.kind === 'icon' ? 'Icon' : pickedRegion.kind === 'graphic' ? 'Slide graphic' : pickedRegion.kind === 'chart' ? 'Chart' : 'Element')}</Text>
        <Button variant="ghost" size="sm" onClick={() => setPicked(null)} data-testid={`${testId}-pick-close`}>Done</Button>
      </Inline>
      {pickedRegion.kind === 'icon' && icons && (
        <DeckIconPicker
          items={icons.items}
          icons={icons.icons}
          renderIcon={icons.renderIcon}
          value={typeof pickedValue === 'string' ? pickedValue : undefined}
          onSelect={(name) => regionEdit(pickedRegion.path, name ?? '')}
          testIdPrefix={`${testId}-icon-picker`}
        />
      )}
      {pickedRegion.kind === 'graphic' && graphics && (
        <GraphicPicker
          items={graphics.items}
          renderGraphic={graphics.renderGraphic}
          graphicSvg={graphics.graphicSvg}
          value={selected.decoration}
          onChange={(decoration) => {
            changeDecoration(decoration);
            onRegionEdit?.(selected.id, 'decoration', decoration);
          }}
          testIdPrefix={`${testId}-graphic-picker`}
        />
      )}
      {pickedRegion.kind === 'chart' && (
        <>
          <Text size="xs" tone="secondary">The chart is drawn from the slide's sources. Change what it cites here, or edit its numbers in the outline.</Text>
          <SlideSources
            compact
            sources={selected.sources}
            onChange={(next) => editSlide({ ...selected, sources: next })}
            options={sources}
            onSearchSources={onSearchSources}
            testIdPrefix={`${testId}-chart`}
          />
        </>
      )}
      {(pickedRegion.kind === 'image' || pickedRegion.kind === 'figure') && (
        <SlideForm slide={selected} onChange={editSlide} sources={sources} showSources={false} showNotes={false} icons={icons} testIdPrefix={`${testId}-pick-form`} />
      )}
    </section>
  );

  const sidePane = selected && (
    <aside aria-label="Slide settings" className="flex min-w-0 flex-col gap-3 md:min-h-0 md:w-80 md:shrink-0 md:overflow-y-auto" data-testid={`${testId}-side-pane`}>
      {pickerPane}
      {graphics && (
        <DecorationField
          value={selected.decoration}
          graphics={graphics}
          onChange={changeDecoration}
          readOnly={readOnly}
          testIdPrefix={`${testId}-decoration`}
        />
      )}
      <SlideSources
        compact
        sources={selected.sources}
        onChange={(next) => editSlide({ ...selected, sources: next })}
        options={sources}
        onSearchSources={onSearchSources}
        readOnly={readOnly}
        testIdPrefix={`${testId}-slide`}
      />
      {onDeckStyleChange && (
        <Disclosure summary="Deck style" density="compact" data-testid={`${testId}-style`}>
          <DeckStylePicker value={deckStyle} onChange={onDeckStyleChange} previews={stylePreviews} testIdPrefix={`${testId}-style-picker`} />
        </Disclosure>
      )}
      <Disclosure summary="Speaker notes" density="compact" data-testid={`${testId}-notes-strip`}>
        <SpeakerNotes value={selected.notes} onChange={(notes) => editSlide({ ...selected, notes })} data-testid={`${testId}-slide-notes`} />
      </Disclosure>
      <Disclosure summary="Edit as outline" density="compact" data-testid={`${testId}-outline`}>
        <div ref={formRegion}>
          <SlideForm
            slide={selected}
            onChange={editSlide}
            sources={sources}
            onSearchSources={onSearchSources}
            readOnly={readOnly}
            showSources={false}
            showNotes={false}
            icons={icons}
            testIdPrefix={`${testId}-slide`}
          />
        </div>
      </Disclosure>
    </aside>
  );

  const inPlaceMain = (
    <div className="flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:flex-row" data-testid={`${testId}-main`}>
      <div className="flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:[container-type:size]" data-testid={`${testId}-stage-region`}>
        <div className="mx-auto w-full md:max-w-[calc(100cqh*16/9)]" data-testid={`${testId}-stage-frame`}>
          <SlideStage
            generating={selectedGenerating}
            label={currentTitle ? `Slide ${selectedIndex + 1} of ${totalSlides}: ${currentTitle}` : 'No slide'}
            maxWidth="5xl"
            data-testid={`${testId}-stage`}
          >
            {stageContent}
            {selected && regionsHere && !selectedGenerating && (
              <SlideRegionsOverlay
                key={selected.id}
                regions={regionsHere}
                slideSize={slideSize}
                layout={selected.layout}
                readOnly={readOnly}
                onEdit={regionEdit}
                onPick={(region) => setPicked({ slideId: selected.id, region })}
                pickedPath={pickedRegion?.path ?? null}
                onRowAdd={(list, after) => { applyInPlace(addSlideRow(selected, list, after)); onRowAdd?.(selected.id, list, after); }}
                onRowRemove={(list, index) => { applyInPlace(removeSlideRow(selected, list, index)); onRowRemove?.(selected.id, list, index); }}
                onRowMove={(list, from, to) => { applyInPlace(moveSlideRow(selected, list, from, to)); onRowMove?.(selected.id, list, from, to); }}
                editPath={regionEditPath}
                onEditPathChange={setRegionEditPath}
                {...(picturesOnStage ? {
                  onPictureFile: addPicture,
                  onPictureRemove: removePicture,
                  ...(pictureAreas ? { pictureAreas } : {}),
                  ...(pictureAccept ? { pictureAccept } : {}),
                } : {})}
                testIdPrefix={`${testId}-regions`}
              />
            )}
          </SlideStage>
        </div>
        {!renderFrame && slideNav}
        {selectedGenerated && (
          <Text size="xs" tone="tertiary" data-testid={`${testId}-generated-note`}>
            {`${selectedGenerated.title} is built from the slides' citations and changes as they do. It has no fields of its own to edit.`}
          </Text>
        )}
      </div>
      {sidePane}
    </div>
  );

  const body = (
    <div className="flex min-h-0 flex-1 flex-col gap-4 md:flex-row" data-testid={`${testId}-body`}>
      <Filmstrip
        items={items}
        selectedId={selected?.id ?? ''}
        onSelect={select}
        onMove={handleMove}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
        onAdd={() => handleAdd()}
        canAdd={slides.length < MAX_SLIDES}
        generatingSlideIds={generating}
        generatedItems={generatedSlides.map((slide) => ({ id: slide.id, title: slide.title, ...(slide.svg ? { thumbnailSvg: slide.svg } : {}) }))}
        {...(slideViewers ? { slideViewers } : {})}
        className="md:min-h-0 md:w-44 md:shrink-0 md:overflow-y-auto"
        testIdPrefix={`${testId}-slide`}
      />

      {layoutGalleryOpen ? layoutPanel : inPlace ? inPlaceMain : (
      /* From md up the column is a size container that does NOT scroll
          (2.549.0). It is two regions: the stage, pinned at the top, and the
          form below it, which is the only thing that scrolls — so typing in
          the form never carries the slide being edited out of view. It was
          one scroller with the stage sized to its full height, and a browser
          walk measured 36% of the stage left in view after typing.

          The stage's height is a share of the column: at most 55% of it, and
          never so tall that the form has less than 12rem (about three fields);
          the slide keeps 16:9, so the height is set through the width. The
          floor (14rem wide, about 8rem tall) keeps the slide readable; only at
          a very short window, past that floor, does the form get less.
          Below md nothing changes: the page scrolls the whole column. */
      <div className="flex min-w-0 flex-1 flex-col gap-3 md:min-h-0 md:overflow-hidden md:[container-type:size]" data-testid={`${testId}-main`}>
        <div className="flex shrink-0 flex-col gap-3" data-testid={`${testId}-stage-region`}>
        <div className="mx-auto w-full md:max-w-[calc(max(14rem,min(55cqh,100cqh_-_12rem))*16/9)]" data-testid={`${testId}-stage-frame`}>
        <SlideStage
          generating={selectedGenerating}
          label={currentTitle ? `Slide ${selectedIndex + 1} of ${totalSlides}: ${currentTitle}` : 'No slide'}
          data-testid={`${testId}-stage`}
        >
          {stageContent}
        </SlideStage>
        </div>

        {!renderFrame && slideNav}
        </div>

        <div
          ref={formRegion}
          className="flex min-w-0 flex-col gap-3 md:min-h-0 md:flex-1 md:overflow-y-auto"
          data-testid={`${testId}-form-region`}
        >
        {selectedGenerated && (
          <Text className="mx-auto w-full max-w-4xl text-[12px] text-text-tertiary" data-testid={`${testId}-generated-note`}>
            {`${selectedGenerated.title} is built from the slides' citations and changes as they do. It has no fields of its own to edit.`}
          </Text>
        )}

        {selected && (
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
            <SpeakerNotes
              value={selected.notes}
              onChange={(notes) => editSlide({ ...selected, notes })}
              data-testid={`${testId}-slide-notes`}
            />
            {slideExtras}
          </div>
        )}
        </div>
      </div>
      )}
    </div>
  );

  // Present, in place: one slide large in the editor's own box. It waits for
  // a render of THIS spec (never shows an older version's images), starts at
  // the slide on the stage, steps the editor's own selection (so exiting
  // leaves the stage on the slide that was showing), and touches nothing
  // else: unsaved edits stay exactly as they were.
  const presentError = !renderable
    ? 'Add a source to each slide before presenting.'
    : typeof preview === 'object' && 'error' in preview ? preview.error : undefined;
  const presentLoading = !presentError && (!previewCurrent || preview === 'loading');
  const presentSlides: DeckPresentModeSlide[] = [
    ...slides.map((slide, index) => ({
      id: slide.id,
      title: plainText(slide.title) || `Slide ${index + 1}`,
      ...(previewById.get(slide.id) ? { svg: previewById.get(slide.id)! } : {}),
      ...(slide.notes ? { notes: slide.notes } : {}),
    })),
    ...generatedSlides.map((slide) => ({ id: slide.id, title: slide.title, generated: true, ...(slide.svg ? { svg: slide.svg } : {}) })),
  ];
  const presentView = (
    <DeckPresentMode
      title={spec.title}
      slides={presentSlides}
      slideIndex={selectedIndex}
      onSlideChange={(index) => {
        const id = orderedIds[index];
        if (id) setSelectedId(id);
      }}
      onExit={exitPresent}
      loading={presentLoading}
      {...(presentError ? { error: presentError } : {})}
      {...(renderable && presentError ? { onRetry: () => onRequestPreview(spec) } : {})}
      showNotes={showNotes}
      {...(onFocusConversation ? { onFocusConversation } : {})}
      testId={`${testId}-present`}
    />
  );

  const editorKeyGuard = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    // The shortcuts are on the window (see above). This handler only stops a
    // form Enter from submitting an ancestor <form> the host may have wrapped
    // the editor in.
    if (event.key === 'Enter' && (event.target as HTMLElement).tagName === 'INPUT') {
      event.preventDefault();
    }
  };

  if (presenting) {
    const presentSurface = (
      <div className={cn('flex h-full min-h-0 flex-col', className)} data-testid={testId} data-presenting="">
        {presentView}
      </div>
    );
    return renderFrame
      ? <>{renderFrame({ toolbar: null, actions: null, surface: presentSurface, footer: null })}</>
      : presentSurface;
  }

  if (renderFrame) {
    const surface = (
      <div
        // `md:h-full`: the surface is exactly the scroller's height, so the
        // body below the deck line has a definite height to fit the stage to.
        // The min-height is the point past which the scroller scrolls instead.
        className={cn('flex min-h-0 flex-col gap-1.5 px-4 pb-2 pt-1.5 md:h-full md:min-h-[14rem]', className)}
        data-testid={testId}
        onKeyDown={editorKeyGuard}
      >
        <div className="flex shrink-0 flex-wrap items-center gap-2" data-testid={`${testId}-deck-line`}>
          {deckFields}
          {slideNav}
        </div>
        {alerts}
        {body}
      </div>
    );
    return <>{renderFrame({ toolbar, actions: revisionControls, surface, footer: footerContent })}</>;
  }

  // Unframed: the editor is its own frame. Deck line and toolbar stay at the
  // top, the footer is pinned at the bottom, and only what is between them
  // scrolls — so the composer is always on screen, whatever the deck's length.
  return (
    <div
      className={cn('relative flex h-full min-h-0 flex-col', className)}
      data-testid={testId}
      onKeyDown={editorKeyGuard}
    >
      <div className="flex shrink-0 flex-col gap-3 px-4 pt-4">
        <div
          className={cn('flex flex-wrap justify-between gap-2', agentMode ? 'items-center' : 'items-end')}
          {...(agentMode ? { 'data-testid': `${testId}-deck-line` } : {})}
        >
          {deckFields}
          {revisionControls}
        </div>
        <div className="rounded-lg border border-border bg-surface px-2 py-1.5">{toolbar}</div>
      </div>

      <div
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pt-3 pb-4"
        data-testid={`${testId}-scroller`}
      >
        {alerts}
        {body}
      </div>

      {/* The footer is this column's last row, in normal flow — the same
          placement EditorShell gives it — so nothing scrolls under or over it. */}
      <div className="flex max-h-[max(var(--dock-max-height,50%),var(--dock-floor,0px))] min-h-0 shrink-0 flex-col" data-testid={`${testId}-dock-row`}>
        <ComposerDockPlacementContext.Provider value="pinned">{footerContent}</ComposerDockPlacementContext.Provider>
      </div>
    </div>
  );
}

export default PresentationEditor;
