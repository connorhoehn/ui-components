import '../../styles.css';

export * from '../ui/Button';
export * from '../ui/Card';
export * from '../ui/Table';
export * from '../ui/PageSection';
export * from '../ui/SectionStack';
export * from '../ui/IconButton';
export * from '../ui/Icons';
export * from '../ui/SystemPartIcon';
export { SYSTEM_PART_STROKES } from '../ui/systemParts';
export type { SystemPart, SystemPartStroke } from '../ui/systemParts';
// The call set's monitor glyph, reachable from /shared for hosts that only import the shared entry.
export { MonitorIcon } from '../video/MediaIcons';
export * from '../ui/Stack';
export * from '../ui/SelectableCard';
// Since 2.390.0: the native <details> collapsible, reachable from /shared too
// (it was root-only). Named, not `export *`, so nothing else in the file leaks.
export { Disclosure } from '../ui/Disclosure';
export type { DisclosureProps } from '../ui/Disclosure';

export { default as Banner } from './Banner';
export * from './Banner';
export * from './Chart';
export { default as Chip } from './Chip';
export * from './Chip';
export * from './DemoDataMark';
export * from './EvidenceLine';
export { default as CodeBlock } from './CodeBlock';
export * from './CodeBlock';
export { default as CodeEditor } from './CodeEditor';
export * from './CodeEditor';
export { default as CommandPalette } from './CommandPalette';
export * from './CommandPalette';
export { default as ConfirmButton } from './ConfirmButton';
export * from './ConfirmButton';
export { default as ConfirmDialog } from './ConfirmDialog';
export * from './ConfirmDialog';
export { default as PickerDialog } from './PickerDialog';
export * from './PickerDialog';
export { default as DataTable } from './DataTable';
export * from './DataTable';
export { default as FilterBand } from './FilterBand';
export * from './FilterBand';
export { default as RowActions } from './RowActions';
export * from './RowActions';
export { default as TitleCard } from './TitleCard';
export * from './TitleCard';
export { default as EmptyState } from './EmptyState';
export * from './EmptyState';
export { NoAccessState, noAccessMessage } from './NoAccessState';
export type { NoAccessStateProps } from './NoAccessState';
export { default as CapabilityDeniedFallback } from './CapabilityDeniedFallback';
export * from './CapabilityDeniedFallback';
export { default as ErrorState } from './ErrorState';
export * from './ErrorState';
export * from './EmbeddedToolFrame';
export { default as TechnicalDetails } from './TechnicalDetails';
export * from './TechnicalDetails';
export { default as LoadingState } from './LoadingState';
export * from './LoadingState';
export { default as FormField } from './FormField';
export * from './FormField';
export * from './eventGlyphs';
export { default as EventRow } from './EventRow';
export * from './EventRow';
export { default as IconPicker } from './IconPicker';
export * from './IconPicker';
export { default as ImageLightbox } from './ImageLightbox';
export * from './ImageLightbox';
export { default as ImageCompare } from './ImageCompare';
export * from './ImageCompare';
export { default as ModelViewer } from './ModelViewer';
export * from './ModelViewer';
export { default as FrameStrip } from './FrameStrip';
export * from './FrameStrip';
export { default as SubjectFrame } from './SubjectFrame';
export * from './SubjectFrame';
export { default as SelectionBar } from './SelectionBar';
export * from './SelectionBar';
export { default as RunProgressPanel } from './RunProgressPanel';
export * from './RunProgressPanel';
export { default as PeopleGrid } from './PeopleGrid';
export * from './PeopleGrid';
export { default as CaptionedAvatar } from './CaptionedAvatar';
export * from './CaptionedAvatar';
export { default as CopyIdButton } from './CopyIdButton';
export * from './CopyIdButton';
export { default as ImageFilmstrip } from './ImageFilmstrip';
export * from './ImageFilmstrip';
export { default as Modal } from './Modal';
export * from './Modal';
export { default as ShortcutsHelp } from './ShortcutsHelp';
export * from './ShortcutsHelp';
export { default as ScoreBarGauge } from './ScoreBarGauge';
export * from './ScoreBarGauge';
export { default as SkeletonCard } from './SkeletonCard';
export * from './SkeletonCard';
export { default as SkipLink } from './SkipLink';
export * from './SkipLink';
export { default as VisuallyHidden } from './VisuallyHidden';
export * from './VisuallyHidden';
export { default as LiveRegion } from './LiveRegion';
export * from './LiveRegion';
export { default as TrendSparkline } from './TrendSparkline';
export * from './TrendSparkline';
export { default as Sparkline } from './Sparkline';
export * from './Sparkline';
export { default as Switch } from './Switch';
export * from './Switch';
export { default as Tabs } from './Tabs';
export * from './Tabs';
export { default as TagEditor } from './TagEditor';
export * from './TagEditor';
// `export *` does not re-export a default, so the Toast component itself was
// unreachable from this barrel — only its types were. Additive fix.
export { default as Toast } from './Toast';
export * from './Toast';
export * from './ToastProvider';
export * from './JobToast';
export { default as UserPicker } from './UserPicker';
export * from './UserPicker';
// Panel docks (e.g. <CallSidePanel>) announce themselves to their body
// through this, so a body can drop its own header and fill the column.
export { DockedPanelProvider, useDockedPanel } from './DockedPanelContext';
export type { DockedPanelContextValue, DockedPanelProviderProps } from './DockedPanelContext';

// ── New primitives (2025-05) ──
export { default as StatCard } from './StatCard';
export { default as FollowBanner, useFollowAutoStop } from './FollowBanner';
export type { FollowBannerProps } from './FollowBanner';
// A heading renamed in place — the text with a pencil; Enter/blur commits, Esc reverts (2.391.0).
export { EditableHeading } from './EditableHeading';
export type { EditableHeadingProps } from './EditableHeading';
// One element full screen and back: an icon button over useFullscreen; hidden where the API is absent (2.500.3).
export { FullscreenToggle } from './FullscreenToggle';
export type { FullscreenToggleProps } from './FullscreenToggle';
export { default as SuggestionCard } from './SuggestionCard';
export { default as TaskComposer } from './TaskComposer';
export type { TaskComposerProps, ComposerSuggestion } from './TaskComposer';
export type { SuggestionCardProps } from './SuggestionCard';
export { default as ExpertCard } from './ExpertCard';
export type { ExpertCardProps, ExpertSkillMatch, ExpertEvidenceItem } from './ExpertCard';
export { default as ConsultCard } from './ConsultCard';
export type { ConsultCardProps } from './ConsultCard';
export { default as DiffViewer, parseUnifiedDiff } from './DiffViewer';
export type { DiffViewerProps, DiffAnnotation, DiffFile, DiffLine } from './DiffViewer';
export * from './StatCard';
export { default as KPIGrid } from './KPIGrid';
export * from './KPIGrid';
export { default as Spinner } from './Spinner';
export * from './Spinner';
export { default as ProgressBar } from './ProgressBar';
export * from './ProgressBar';
export { default as Prose } from './Prose';
export * from './Prose';
export { default as TitledFrame } from './TitledFrame';
export type { TitledFrameProps, TitledFrameTone } from './TitledFrame';
export { default as DotMeter } from './DotMeter';
export type { DotMeterProps, DotMeterTone } from './DotMeter';
// Heatmap (lib-batch3) — bucketed row-by-column grid with a legend.
export { Heatmap, heatmapBucket, HEATMAP_BUCKET_CLASSES } from './Heatmap';
export type { HeatmapProps, HeatmapRow } from './Heatmap';
export { default as StatusDot } from './StatusDot';
export * from './StatusDot';
export { default as PresenceDot } from './PresenceDot';
export * from './PresenceDot';
export { default as UserChip } from './UserChip';
export * from './UserChip';
export { default as FilterChip } from './FilterChip';
export * from './FilterChip';
export { default as SegmentedControl } from './SegmentedControl';
export * from './SegmentedControl';
export { default as PermissionDeniedCard } from './PermissionDeniedCard';
export * from './PermissionDeniedCard';
export { default as Avatar } from './Avatar';
export * from './Avatar';
export { default as EntityCell } from './EntityCell';
export * from './EntityCell';
export { default as Drawer } from './Drawer';
export * from './Drawer';
export { default as CollapsibleSection } from './CollapsibleSection';
export * from './CollapsibleSection';
export { default as SearchInput } from './SearchInput';
export * from './SearchInput';
export { default as RovingToolbar } from './RovingToolbar';
export * from './RovingToolbar';
export { default as InlineAlert } from './InlineAlert';
export * from './InlineAlert';
export { default as CardHeader } from './CardHeader';
export * from './CardHeader';
export { default as PageHeader } from './PageHeader';
export * from './PageHeader';
// Density (2.437.0): the library's one density vocabulary.
export { DensityProvider, useDensity, useDensityForm, useDensitySize, DENSITIES } from './Density';
export type { Density, DensityProviderProps } from './Density';
// ContainerDensity (2.440.0): the one measuring primitive and the one rule from room to density.
export { useContainerDensity, containerDensity, CONTAINER_COMPACT_BELOW } from './ContainerDensity';
export type { ContainerDensityOptions, ContainerDensityState } from './ContainerDensity';
// HoverCard (2.437.0): the non-modal, non-trapping card with the one hover timing.
export { HoverCard, HOVER_CARD_OPEN_MS, HOVER_CARD_CLOSE_MS } from './HoverCard';
export type { HoverCardProps, HoverCardTriggerProps, HoverCardWidth } from './HoverCard';
// Header density (2.437.0): PageHeader/ScopeHeader at each Density, the
// collapsed state, the hook that picks both, and the pieces they draw.
export {
  HeaderCollapseToggle, HeaderTrailFold, HeaderDescriptionInfo, HeaderPeople,
  foldTitleIntoTrail, headerDefaults, isRichHeaderContent, visibleHeaderPeople, headerDensityStorageKey,
  RICH_HEADER_CONTENT, HEADER_DENSITY_STORAGE_PREFIX, HEADER_COMPACT_BELOW_PX, HEADER_COLLAPSE_BELOW_PX,
} from './headerDensity';
export type {
  HeaderContentKind, HeaderCollapseToggleProps, HeaderTrailFoldProps, HeaderDescriptionInfoProps,
  HeaderPerson, HeaderPeopleGroup,
} from './headerDensity';
export { useHeaderDensity, HEADER_SCROLL_COLLAPSE_PX } from './useHeaderDensity';
export type { UseHeaderDensityOptions, HeaderDensityState } from './useHeaderDensity';
export * from './ThinkingDots';
export { default as TypingIndicator } from './TypingIndicator';
export * from './TypingIndicator';
export { default as ConnectionPill } from './ConnectionPill';
export * from './ConnectionPill';
export { default as LogStream, TerminalLog } from './LogStream';
export type { LogStreamProps, LogLine, LogLevel } from './LogStream';
export { default as RisingParticles } from './RisingParticles';
export type { RisingParticlesProps, RisingParticlesIntensity } from './RisingParticles';
// The WebGL backdrops. `ParticlesBackground` degrades to `RisingParticles`
// above when there is no context to be had, so a host adopting it never has to
// wire the fallback itself.
export { default as ParticlesBackground, AGENT_PARTICLE_COLORS, drawnParticles } from './ParticlesBackground';
export { resolveBackdropTone, useResolvedBackdropTone, GRAPHITE_PARTICLE_COLORS, ConsoleSurfaceContext, useEnclosingConsoleSurface } from './backdropTone';
export type { BackdropTone, ResolvedBackdropTone, ConsoleSurfaceState } from './backdropTone';
export type { ParticlesBackgroundProps } from './ParticlesBackground';
export { default as RippleGridBackground, ACTIVITY_RIPPLE_GRID, ACTIVITY_RIPPLE_GRID_DARK } from './RippleGridBackground';
export type { RippleGridBackgroundProps } from './RippleGridBackground';
export { default as ThumbnailCard } from './ThumbnailCard';
export type { ThumbnailCardProps } from './ThumbnailCard';
export { default as CatalogGrid } from './CatalogGrid';
export type { CatalogGridProps, CatalogGridColumns, CatalogGridLaneMinWidth } from './CatalogGrid';
export { default as StackDiagram, LayerStack } from './StackDiagram';
export type {
  StackDiagramProps,
  StackLayerSpec,
  StackDiagramOrientation,
  StackDiagramConnector,
} from './StackDiagram';
export * from './ChatComposer';
export * from './MessageBubble';
export * from './ToolCallStrip';
export * from './ThinkingBlock';
export * from './QuickPromptGrid';
export * from './FollowUpChips';

// ── Shell composites (2026-05) ──
export { ChannelHeader } from './ChannelHeader';
export type { ChannelHeaderProps } from './ChannelHeader';
export { PresenceAvatars } from './PresenceAvatars';
export type {
  PresenceAvatarsProps,
  PresenceMode,
  PresenceUser as PresenceAvatarUser,
} from './PresenceAvatars';
import type { PresenceUser as PresenceAvatarUserAlias } from './PresenceAvatars';
/**
 * @deprecated Renamed to `PresenceAvatarUser` (the barrel-exported name for
 * the `PresenceAvatars` user shape). Import `PresenceAvatarUser` instead;
 * this back-compat alias will be removed in the next major.
 */
export type PresenceUser = PresenceAvatarUserAlias;
export { FileUploadDrop } from './FileUploadDrop';
export type { FileUploadDropProps } from './FileUploadDrop';
export { NotificationCenter } from './NotificationCenter';
export type { NotificationCenterProps, NotificationItem } from './NotificationCenter';
export { NotificationBell } from './NotificationBell';
export type { NotificationBellProps, NotificationBellSize } from './NotificationBell';
export { UserMenu } from './UserMenu';
export type { UserMenuProps, UserMenuUser, UserMenuItem } from './UserMenu';
export { Breadcrumbs } from './Breadcrumbs';
export type { BreadcrumbsProps, BreadcrumbItem, BreadcrumbOverflow, BreadcrumbSize } from './Breadcrumbs';

// ── Project-management components (2025-05) ──
export { ActivityFeed } from './ActivityFeed';
export type { ActivityFeedItem, ActivityFeedProps, ActivityKind } from './ActivityFeed';
export { ProjectCard } from './ProjectCard';
export type { ProjectCardProps, StatusColors } from './ProjectCard';
export {
  SubNavLayout,
  activeNavItemStyle,
  activeNavItemClassName,
  inactiveNavItemClassName,
} from './SubNavLayout';
export type { SubNavItem, SubNavLayoutProps } from './SubNavLayout';
// The rail model's fold (2.438.0): depth → band, each rail's fold remembered per band.
export {
  railDepth, railBand, railFoldKey, readRailFold, RailBandProvider, useRailBand, useRailFold, useViewportWidth,
  ShellRailFoldProvider, useShellRailFold, ShellFocusModeProvider, useShellFocusMode,
  RAIL_FOLD_PRIMARY_BELOW, RAIL_FOLD_SECTION_BELOW,
} from './railFold';
export type { RailBand, RailDepthSpec, UseRailFoldOptions, RailFold, ShellRailFold, ShellFocusMode } from './railFold';
// The width of an element's own box (H10 of the 2026-10-07 audit): one measuring hook, not one per consumer.
export { useMeasuredWidth } from '../doc-editor/useMeasuredWidth';
export type { MeasuredWidth } from '../doc-editor/useMeasuredWidth';
// A rail's scope list ("All initiatives / My initiatives / Sprints"). 2.392.0.
export { RailNavList } from './RailNavList';
// The one type scale every rail draws from (2.397.0) — SubNavLayout,
// RailNavList, GroupedList rail rows, WorkspaceRail captions, RailSectionHeader.
export {
  railType,
  RailCaretIcon,
  RAIL_ITEM_TEXT,
  RAIL_ROW_PAD_Y,
  RAIL_ROW_PITCH,
  RAIL_ITEM_COUNT,
  RAIL_GROUP_LABEL,
  RAIL_GROUP_LABEL_INK,
  RAIL_GROUP_COUNT,
  RAIL_GROUP_PAD_Y,
  RAIL_CAPTION,
  RAIL_CURRENT_FILL,
} from './railType';
export type { RailNavListProps, RailNavListItem } from './RailNavList';
// The concise stacking left menu with groups, nesting, a ⋯ slot, presence and
// drag pass-through — RailNavList rows on the rail pitch.
export { StackedRail, STACKED_RAIL_ROW_CLASS, STACKED_RAIL_GROUP_ACTIONS_CLASS } from './StackedRail';
export type {
  StackedRailProps,
  StackedRailGroup,
  StackedRailRow,
  StackedRailAction,
  StackedRailDragProps,
  StackedRailDataAttributes,
} from './StackedRail';

// ── Deep application layout (2026-08) ──
// SubNavLayout tops out at two rails; NavRailStack takes an array, so a route
// that gains a nesting level adds an entry instead of a component.
export { NavRail, NavRailStack } from './NavRail';
export type {
  NavRailProps,
  NavRailItem,
  NavRailSpec,
  NavRailStackProps,
  NavRailMatch,
  NavRailTone,
} from './NavRail';
export { Toolbar, ToolbarGroup, ToolbarSeparator, ToolbarLabel } from './Toolbar';
export { SectionLabel } from './SectionLabel';
export type { SectionLabelProps } from './SectionLabel';
export type {
  ToolbarProps,
  ToolbarGroupProps,
  ToolbarSeparatorProps,
  ToolbarLabelProps,
  ToolbarTone,
} from './Toolbar';
export { WorkArea, useInFloatingFooter, WORKAREA_DOCK_HEIGHT_VAR } from './WorkArea';
export type { WorkAreaProps, WorkAreaTone } from './WorkArea';

// ── Sidebar primitives (2026-05) ──
// Re-exported here as well as `src/index.ts` so apps importing from the
// shared subpath can find them in one place.
export { Badge } from './Badge';
export type { BadgeProps, BadgeVariant, BadgeColor } from './Badge';
export { default as InlinePlaceholder } from './InlinePlaceholder';
export type { InlinePlaceholderProps, InlinePlaceholderTone } from './InlinePlaceholder';
export { PopoverForm, PopoverField } from './PopoverForm';
export type { PopoverFormProps, PopoverFormWidth, PopoverFormVariant } from './PopoverForm';
export { InlinePopover, popoverFloor, popoverBounds, POPOVER_KEEPOUT_ATTR, POPOVER_BOUNDARY_ATTR } from './InlinePopover';
export type { InlinePopoverProps, InlinePopoverPlacement } from './InlinePopover';
export { InlineMenu } from './InlineMenu';
export type { InlineMenuProps, InlineMenuPlacement } from './InlineMenu';
export { FloatingPanel, FLOATING_PANEL_ANCHORS, resolveAnchorPosition } from './FloatingPanel';
export type { FloatingPanelProps, FloatingPanelAnchor } from './FloatingPanel';
export { DropdownMenu } from './DropdownMenu';
export type { DropdownMenuProps, DropdownMenuSection, DropdownMenuItem, DropdownMenuConfirm } from './DropdownMenu';

// ── Status primitives (Phase 5) ──
// ChangeDiff imports `cn` and nothing else, but was reachable only from the
// root barrel — which statically needs seven @tiptap packages. Third instance
// of that defect after NodeCard (2.239.0) and Slider (2.241.0); its sibling
// DiffViewer was already exported here, which is what made the asymmetry
// visible.
export { ChangeDiff } from '../change-review/ChangeDiff';
export type { ChangeDiffProps, ChangeDiffPair } from '../change-review/ChangeDiff';

export { Link } from './Link';
export type { LinkProps } from './Link';

export { StatusPill } from './StatusPill';
export type { StatusPillProps, StatusPillState, StatusPillSize, StatusPillVariant, StatusPillTone } from './StatusPill';

// NodeCard sits beside StatusPill because it is built out of it — the file is
// `pipelines/nodes/NodeCard.tsx` for historical reasons, but it imports only
// react, `cn`, `Card` and `StatusPill`, and nothing about it is specific to a
// pipeline.
//
// Until now it was reachable ONLY from the root barrel, and the root barrel
// statically needs seven @tiptap packages (see the `index` entry in
// `src/__tests__/packaging.test.ts`, and the note there about `./renderers`).
// So a consumer that wanted a graph node — the aws-agentcore portal's canary
// experiment nodes, seven of them, all hand-rolled out of raw divs — had to
// choose between installing a rich-text editor it never renders and not using
// the component. It chose the latter, which is how the gap ends up filed in
// that repo's ui-components-queue.md rather than fixed here.
//
// Exported from `/shared` rather than `/pipelines`: `/pipelines` is frozen
// public API (v2.33.0) and carries @xyflow/react + react-router as static
// peers, none of which a presentational card should cost. It adds no peer to
// `/shared` — StatusPill is already here and Card imports nothing.
export { NodeCard } from '../pipelines/nodes/NodeCard';
export type { NodeCardProps } from '../pipelines/nodes/NodeCard';

// Semantic tone scale — the library-wide branding surface. Components resolve
// tinted colours through these; consumers rebrand by overriding the matching
// CSS variables (--color-{tone}, -bg, -fg, -border).
export {
  TONES,
  TONE_SOFT,
  TONE_SOLID,
  TONE_SOLID_BG,
  TONE_BORDER,
  TONE_TEXT,
  TONE_BG,
  toneKey,
  toneVar,
  CODE_TONE_SOFT,
  CODE_TONE_SOLID,
  CODE_TONE_SOLID_BG,
  CODE_TONE_TEXT,
} from './tones';
export type { Tone, ToneOrAlias, SurfaceTone } from './tones';

// ── Metadata line + board lane (2026-09) ──
export { MetaLine } from './MetaLine';
export type { MetaLineProps, MetaLineSize, MetaLineTone } from './MetaLine';
export { BoardColumn } from './BoardColumn';
export type { BoardColumnProps } from './BoardColumn';
export { FormRow } from './FormRow';
export type { FormRowProps } from './FormRow';
export { DetailHeader } from './DetailHeader';
export type { DetailHeaderProps } from './DetailHeader';

// ── Form primitives, reachable from the `/shared` subpath ──
//
// These have existed in `components/forms` for a long time but were exported
// ONLY from the root entry. Every app page in the aws-agentcore portal imports
// from `@connorhoehn/ui-components/shared` (140 import sites vs 0 on the
// root), so from those pages the library appeared to have no text input, no
// select and no checkbox — and each page hand-rolled a `const inputStyle:
// CSSProperties` instead. The controls were never missing; the door was.
//
// Re-exported, not moved: the root entry keeps its explicit exports, which
// take precedence over this star re-export, so nothing existing changes.
export { Input } from '../forms/Input';
export type { InputProps, InputSize, InputType } from '../forms/Input';
export { Select } from '../forms/Select';
export type { SelectProps, SelectSize, SelectOption, SelectOptionGroup } from '../forms/Select';
export { Textarea } from '../forms/Textarea';
export type { TextareaProps } from '../forms/Textarea';
export { NumberInput } from '../forms/NumberInput';
export type { NumberInputProps } from '../forms/NumberInput';
// Slider sits with its siblings above. Input, Select, Textarea and NumberInput
// all reach consumers through this barrel; Slider was reachable ONLY from the
// root, which statically needs seven @tiptap packages — so a consumer wanting a
// range control had to install a rich-text editor. It imports react and `cn`
// and nothing else, exactly like the rest of this group.
export { Slider } from '../forms/Slider';
export type { SliderProps } from '../forms/Slider';
export { Checkbox } from '../forms/Checkbox';
export type { CheckboxProps } from '../forms/Checkbox';
export { RadioGroup } from '../forms/RadioGroup';
export type { RadioGroupProps, RadioOption } from '../forms/RadioGroup';

// ── Review threads + context rail + compact stats (2026-09) ──
//
// The design-review (ADR) experience: a threaded agent/human discussion with
// inline HITL answers and artifacts, the sign-off panel that ratifies it, the
// split layout that gives it a context rail, and the compact stat strip.
export { ReviewThread, ArtifactTile, REVIEW_KIND_LABELS, REVIEW_KIND_TONES } from './ReviewThread';
export type { ReviewThreadProps, ReviewPostData, ReviewAuthorKind } from './ReviewThread';
export { RailLayout, RailSection } from './RailLayout';
export type { RailLayoutProps, RailSectionProps } from './RailLayout';
export { SignoffPanel } from './SignoffPanel';
export type { SignoffPanelProps, SignoffEntry } from './SignoffPanel';
export { StatStrip } from './StatStrip';
export type { StatStripProps, StatStripItem, StatStripConnector, StatStripStatus } from './StatStrip';
export { KeyValue } from './KeyValue';
export type { KeyValueProps, KeyValueItem, KeyValueLayout } from './KeyValue';

// ── Content segmentation (2026-09) ──
//
// Long detail surfaces had no horizontal rule at all — only the vertical
// ToolbarSeparator — so sections ran together and every drawer hand-rolled its
// own titled-block markup.
export { Divider } from './Divider';
export type { DividerProps, DividerSpacing } from './Divider';
export { DetailSection } from './DetailSection';
export type { DetailSectionProps, DetailSectionActionsVisibility } from './DetailSection';

// PersonHoverCard — the Outlook/Teams people card. Hover (or focus) a name to
// get who they are and what you can do about it.
export { PersonHoverCard } from './PersonHoverCard';
export type { PersonHoverCardProps, PersonCardData } from './PersonHoverCard';

// ── Master-detail, tree, workflow + wizard shells, markdown, tooltip (2026-09) ──
export { MasterDetail } from './MasterDetail';
export type { MasterDetailProps } from './MasterDetail';
export { TreeView } from './TreeView';
export type { TreeViewProps, TreeNode, TreeDropPosition, TreeViewSize } from './TreeView';
// Documents workspace foundation (2.362.0): the file-kind glyph and the agent
// task strip that sits above a floating composer.
export { FileKindMark, FILE_KIND_LABELS } from './FileKindMark';
export type { FileKindMarkProps, FileKind, FileKindMarkSize, FileKindMarkVariant } from './FileKindMark';
// Pipelines directory foundation (2.380.0): a two-level grouped directory of
// two-line rows, and the toolbar's one-button filter panel.
export { GroupedList } from './GroupedList';
export type { GroupedListProps, GroupedListGroup, GroupedListRow } from './GroupedList';
export { FilterPopover } from './FilterPopover';
export type { FilterPopoverProps } from './FilterPopover';
export { TaskStrip, AGENT_TASK_STATUS_LABELS, AGENT_TASK_STATUS_DOT, taskPercent } from './TaskStrip';
export type { TaskStripProps, AgentTaskStatus } from './TaskStrip';
export { WorkflowStepper } from './WorkflowStepper';
export type { WorkflowStepperProps, WorkflowStep, WorkflowStepperCurrentTone } from './WorkflowStepper';
// DecisionPath (2.482.0): the one-line path a multi-stage answer walks inside
// a response box ("Choose → Draft request → Confirm → Done"), ticks for done.
export { DecisionPath } from './DecisionPath';
export type { DecisionPathProps, DecisionPathState } from './DecisionPath';
export { Wizard } from './Wizard';
export type { WizardProps, WizardStep } from './Wizard';
// FormWizard (2.445.0): the one multi-field form frame — single page or stepped,
// a sticky summary beside it, one actions bar.
export { FormWizard } from './FormWizard';
export type { FormWizardProps, FormWizardSection, FormWizardMode } from './FormWizard';
export { MarkdownView } from './MarkdownView';
export type { MarkdownViewProps, MarkdownViewScale } from './MarkdownView';
export * from './CheckResults';
export { Tooltip, isTextCut } from './Tooltip';
export type { TooltipProps, TooltipPlacement } from './Tooltip';
// The shell's brand mark + workspace switcher (2.441.0).
export { TenantSwitcher } from './TenantSwitcher';
export type { TenantSwitcherProps, TenantSwitcherDestination } from './TenantSwitcher';
export { ChoiceList, ChoiceRow, ChoiceOption } from './ChoiceList';
export type { ChoiceListProps, ChoiceRowProps, ChoiceOptionProps } from './ChoiceList';
export { Text, T } from './Text';
export type { TextProps } from './Text';

// All documents page (realtime-examples documents-detail lane L2) — 2.389.6.
export { DocumentResultList, documentAgeLabel } from './DocumentResultList';
export type { DocumentResultListProps, DocumentResultItem } from './DocumentResultList';
export { AttachToggle } from './AttachToggle';
export type { AttachToggleProps } from './AttachToggle';
export { FilePickerButton } from './FilePickerButton';
export type { FilePickerButtonProps } from './FilePickerButton';
// List-row controls (2.400.0): a combobox option row and a label-plus-meter row.
export { SuggestionRow } from './SuggestionRow';
export type { SuggestionRowProps } from './SuggestionRow';
export { MeterRow } from './MeterRow';
export type { MeterRowProps } from './MeterRow';
export { TakeRow } from './TakeRow';
export type { TakeRowProps } from './TakeRow';

// Search workspace — matched-term marking for result rows. Since 2.400.0.
export { Highlight, highlightSegments } from './Highlight';
export type { HighlightProps } from './Highlight';

// Combobox, Histogram and data-colour accents (parity-b): a searchable select,
// a bare bucket histogram and runtime-colour accents without inline styles.
export { Combobox } from './Combobox';
export type { ComboboxProps, ComboboxOption, SingleComboboxProps, MultiComboboxProps } from './Combobox';
// PersonPicker (2.452.0): choose one known person (a beneficiary, a delegate) — avatar, name, tag, detail.
export { PersonPicker } from './PersonPicker';
export type { PersonPickerProps, PersonPickerPerson } from './PersonPicker';
export { Histogram } from './Histogram';
export type { HistogramProps } from './Histogram';
export { AccentStripe, dataAccentProps, DATA_ACCENT_SLOTS } from './dataAccent';
export type { AccentStripeProps, DataAccent, DataAccentSlot } from './dataAccent';

export { ActivityTicker } from './ActivityTicker';
export type { ActivityTickerProps, ActivityTickerItem, ActivityTickerPreferences } from './ActivityTicker';

export * from './CollectionToolbar';
export * from './CollectionPage';
// Page templates: one per page shape, each `h-full min-h-0` with one scrolling
// region and `data-page-template="<name>"`. CollectionPage (above) is the list one.
export { PageFrame } from './PageFrame';
export type { PageFrameProps, PageFrameColumn, PageFrameColumnWidth } from './PageFrame';
export { MasterDetailPage } from './MasterDetailPage';
export type { MasterDetailPageProps } from './MasterDetailPage';
export { DetailPage } from './DetailPage';
export type { DetailPageProps, DetailPageTab } from './DetailPage';
export { DashboardPage } from './DashboardPage';
export type { DashboardPageProps, DashboardPanel, DashboardColumns } from './DashboardPage';
export { SettingsPage } from './SettingsPage';
export type { SettingsPageProps } from './SettingsPage';
export { SectionLayout } from './SectionLayout';
export type { SectionLayoutProps, SectionLayoutHeader, SectionLayoutFold } from './SectionLayout';
export type { PageGutter, PageTemplateHeaderProps, PageTemplateTrailProps } from './pageTemplate';
// Page specs (since 2.507.0): a page as data, rendered through the templates above.
export * from './page-spec';
export * from './ActivityResumeChip';
export * from './ComposerSurface';
export * from './AmbientSurface';
export { AssetGallery } from './AssetGallery';
export type { AssetGalleryProps, GalleryAsset, GalleryAssetStatus } from './AssetGallery';

export { MediaCollectionCard } from './MediaCollectionCard';
export type { MediaCollectionCardProps, MediaCollectionPreview } from './MediaCollectionCard';

// App chrome on the /shared subpath (since 2.504.1), so a consumer importing
// only from subpaths never pulls the root barrel (which reaches every peer;
// see docs/bundle-side-effects.md for why `sideEffects` stays undeclared).
export { AppShell, APP_SHELL_FOLDED_RAIL_WIDTH } from '../layout/AppShell';
export type { AppShellProps } from '../layout/AppShell';
export { ThemeProvider, useThemeContext, useTheme } from '../../theme';
export type { ThemeTokens, ThemeProviderProps, ToneOverride } from '../../theme';

// Root-only components on /shared (since 2.506.0): with no subpath, one such import
// kept the whole root barrel (every optional peer) in a consumer's entry chunk.
// AppLayout stays root-only: it wires the pipelines providers.
export { CollapsibleSidebar } from '../layout/CollapsibleSidebar';
export { default as CollapsedIconStrip } from '../layout/CollapsedIconStrip';
export type { CollapsedIconStripProps, CollapsedIconStripSection } from '../layout/CollapsedIconStrip';
export { ConnectionStatus } from '../layout/ConnectionStatus';
export { ApiDegradedBanner } from '../layout/ApiDegradedBanner';
export { TopNav, NavTabs } from '../layout/TopNav';
export type { TopNavProps, TopNavItem, NavTabsProps, NavTabsVariant } from '../layout/TopNav';
export { SettingsLayout } from '../layout/SettingsLayout';
export type { SettingsLayoutProps, SettingsSection } from '../layout/SettingsLayout';
export { DocsShell } from '../layout/DocsShell';
export type { DocsShellProps } from '../layout/DocsShell';
export { DocsSidebar } from '../layout/DocsSidebar';
export type {
  DocsSidebarProps,
  DocsSidebarSection,
  DocsSidebarGroup,
  DocsSidebarItem,
} from '../layout/DocsSidebar';
export { DocsTopNav } from '../layout/DocsTopNav';
export type { DocsTopNavProps } from '../layout/DocsTopNav';
export { ViewportFillRegion, fillHeight } from '../layout/ViewportFillRegion';
export type { ViewportFillRegionProps } from '../layout/ViewportFillRegion';
export { ExplorerLayout } from '../layout/ExplorerLayout';
export type { ExplorerLayoutProps, ExplorerNarrow } from '../layout/ExplorerLayout';
export { SplitPane } from '../layout/SplitPane';
export type { SplitPaneProps } from '../layout/SplitPane';
export {
  SidePane, SidePaneProvider, SidePaneSplit, PaneHeader, useSidePane, useSidePaneHost,
  SIDE_PANE_BOUNDS, readSidePaneOpen, readSidePaneRatio, sidePaneFits, boundedSidePaneRatio, floorSidePaneRatio,
} from '../layout/SidePane';
export type {
  SidePaneProps, SidePaneProviderProps, SidePaneSplitProps, SidePaneRegistration, SidePaneHostState, SidePaneBounds, PaneHeaderProps,
} from '../layout/SidePane';
export { usePaneState, readPaneState, writePaneState, visiblePaneTabs, parsePaneRecord, paneRecordKey } from '../layout/paneState';
export type { PaneTabSpec, PaneRecord, PaneState, PaneUrlOptions, UsePaneStateOptions, PaneStateControl } from '../layout/paneState';
export { ListRailLayout } from '../layout/ListRailLayout';
export type { ListRail, ListRailLayoutProps } from '../layout/ListRailLayout';
export { CanvasPaneLayout, canvasPaneGeometry, CANVAS_PANE_RAIL_PX } from '../layout/CanvasPaneLayout';
export { useCanvasPaneInset, CanvasPaneInsetContext } from '../layout/canvasPaneInset';
export type { CanvasPaneInset } from '../layout/canvasPaneInset';
export type { CanvasPaneLayoutProps, CanvasPaneGeometry, CanvasPaneGeometryOptions, CanvasPanePlacement } from '../layout/CanvasPaneLayout';
export { ContextColumn, CONTEXT_COLUMN_INSET_VAR } from '../layout/ContextColumn';
export type { ContextColumnProps, ContextColumnPanel, ContextColumnEntry, ContextColumnState } from '../layout/ContextColumn';
export { DockedAside, FloatingCard, PinnedSlot } from '../layout/DockedAside';
export type { DockedAsideProps, FloatingCardProps, PinnedSlotProps } from '../layout/DockedAside';
export { Workbench } from '../layout/Workbench';
export type { WorkbenchProps, WorkbenchTab } from '../layout/Workbench';
export { AgentTaskCard } from '../layout/AgentTaskCard';
export type { AgentTaskCardProps } from '../layout/AgentTaskCard';
export { MoreContextDisclosure } from '../layout/MoreContextDisclosure';
export type { MoreContextDisclosureProps, MoreContextItem } from '../layout/MoreContextDisclosure';
export { WorkspaceRail } from '../layout/WorkspaceRail';
export type { WorkspaceRailProps, WorkspaceRailBack } from '../layout/WorkspaceRail';
export { DockedColumn, ColumnDock, useInDockedColumn } from '../layout/DockedColumn';
export type { DockedColumnProps, ColumnDockProps } from '../layout/DockedColumn';
export * from '../work';
export * from '../sidebar';
export * from '../hangout';
export * from '../inbox';
export * from '../change-review';
export * from '../session';
// The search workspace pieces stay root-only for now: the bundler merges their
// record marks into the graph chunk, which would add @xyflow/react and d3-force
// to /shared's static peers. RecordGraphCard is on /graph.
export * from '../image';
export * from '../misc';
// App header chrome (2.515.0, UX audit L3): the brand and the colour-mode switch.
export { default as AppBrand } from './AppBrand';
export * from './AppBrand';
export { default as ThemeModeToggle } from './ThemeModeToggle';
export * from './ThemeModeToggle';
