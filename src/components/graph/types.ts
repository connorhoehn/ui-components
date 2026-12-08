// graph/types.ts — the data a NodeGraph draws.
//
// Deliberately small and library-neutral: a host maps whatever it has (people,
// services, documents) onto nodes with a `group` for colour/legend and an
// optional `weight` for size, plus edges between ids. Nothing here knows about
// the chat side panel; graphPanelRenderer.tsx is the bridge.

export interface GraphNode {
  id: string;
  label: string;
  /** Shown on hover (`<title>`) and, for the centre node, under the label. */
  sublabel?: string;
  /**
   * Colour / legend bucket. `'center'` is special: the radial layout puts that
   * node in the middle and the legend leaves it out.
   */
  group?: string;
  /** Relative importance; scales the node radius and picks the radial centre when no node is `'center'`. */
  weight?: number;
  avatarUrl?: string;
  /** Overrides the group colour with any CSS colour. */
  color?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  label?: string;
  /** Scales the stroke width. */
  weight?: number;
}

/**
 * How a NodeGraph places its nodes. `'flow'` is a layered left-to-right or
 * top-to-bottom drawing for directed graphs such as a conversation diagram;
 * its direction comes from `GraphFlowDirection`.
 */
export type GraphLayout = 'radial' | 'grid' | 'force' | 'flow';

/** Which way a `'flow'` layout's layers run: top to bottom, or left to right. */
export type GraphFlowDirection = 'down' | 'right';

export interface GraphPoint {
  x: number;
  y: number;
}
