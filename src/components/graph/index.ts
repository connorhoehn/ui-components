// Graph — a dependency-free SVG node graph, the people composite over it, and
// the ready-made chat side-panel body for kind `graph`.
export { NodeGraph, graphGroupPalette, NODE_GRAPH_VIEW_WIDTH } from './NodeGraph';
export type { NodeGraphProps } from './NodeGraph';
export { PeopleGraph, peopleToGraph, matchingTag, PEOPLE_GRAPH_QUERY_NODE_ID } from './PeopleGraph';
export type { PeopleGraphProps, GraphPerson } from './PeopleGraph';
export { createGraphPanelRenderer, GraphPanelBody, isPeopleGraphData } from './graphPanelRenderer';
export type {
  CreateGraphPanelRendererOptions,
  GraphPanelData,
  GraphPanelNodesData,
  GraphPanelPeopleData,
} from './graphPanelRenderer';
export { layoutGraph, graphCenterNode, graphGroups } from './layout';
export type { GraphLayoutSize, GraphPositions } from './layout';
export type { GraphNode, GraphEdge, GraphLayout, GraphPoint } from './types';
// Layered flow layout for NodeGraph (lib-batch3).
export { layoutFlow } from './layout';
export type { GraphLayoutOptions } from './layout';
// The flow layout's fit to a narrow box: ranks wrap into a snake (lib-batch4).
export { planFlow, estimateGraphLabelWidth } from './layout';
export type { FlowLayoutOptions, FlowLayoutPlan } from './layout';
export type { GraphFlowDirection } from './types';
// Typed-node canvas (2.388.0) — an xyflow canvas of host-drawn typed nodes
// (lineage, tier flow) with its list equivalent, and the standalone zoom cluster.
export { TypedNodeCanvas, layoutTypedNodes, rankTypedNodes } from './TypedNodeCanvas';
export type { TypedNodeCanvasProps, TypedCanvasNode, TypedCanvasEdge, TypedCanvasEdgeMarker } from './TypedNodeCanvas';
export { CanvasZoomControls } from './CanvasZoomControls';
export type { CanvasZoomControlsProps } from './CanvasZoomControls';
export * from './work';
// Typed record graph (2.400.0) — a search result set as avatar nodes and
// labelled relationships on xyflow, with its pure force/radial/hierarchy layout.
export { RecordGraph } from './RecordGraph';
export type { RecordGraphProps, RecordGraphHandle } from './RecordGraph';
export {
  filterRecordGraph, layoutRecordGraph, recordGraphKey,
  RECORD_GRAPH_NODE_WIDTH, RECORD_GRAPH_NODE_HEIGHT, RECORD_GRAPH_TYPES,
  // 2.403.2 — count/canvas-scaled forces and the readable fit floor.
  recordForceParams, recordGraphFitKeys, RECORD_GRAPH_MIN_FIT_ZOOM, RECORD_GRAPH_MAX_FIT_ZOOM,
} from './recordGraphLayout';
export type {
  RecordGraphRecord, RecordGraphEdge, RecordGraphType, RecordGraphLayout,
  RecordGraphLayoutOptions, RecordForceParams,
  // 2.403.4 — the fit's viewport (the helper itself stays module-local until the next export snapshot).
  RecordGraphViewport, RecordGraphViewportOptions,
} from './recordGraphLayout';
// Org graph (2.400.0), ported from the aws-agentcore portal. Its `GraphPerson`
// is re-exported as `OrgGraphPerson`: the explicit `GraphPerson` above
// (PeopleGraph's) shadows the star export, by design.
export * from './org';
export type { GraphPerson as OrgGraphPerson } from './org';

// The record graph as a collapsible card (root since 2.405.2; /graph since 2.506.0).
export { RecordGraphCard, recordGraphSummary } from '../search/RecordGraphCard';
export type { RecordGraphCardProps } from '../search/RecordGraphCard';
