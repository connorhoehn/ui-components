// The parts of a system drawing (a cache, a queue, a load balancer) as line
// drawings: each a few strokes on one 24 by 24 grid, meant for one stroke
// width, so the set reads as one family wherever it is drawn. `SystemPartIcon`
// draws them as icons; a host that puts parts on a whiteboard builds its shapes
// from the same strokes, so the card on the board is the icon beside it.
//
// Strokes are points, not SVG paths, because a board has only lines.

export type SystemPart =
  | 'web'
  | 'mobile'
  | 'external'
  | 'cdn'
  | 'load-balancer'
  | 'rate-limiter'
  | 'server'
  | 'auth'
  | 'queue'
  | 'worker'
  | 'cache'
  | 'object-storage'
  | 'database'
  | 'replica'
  | 'search';

type Point = readonly [number, number];
/** One line through its points, on the 24 by 24 grid. A closed one ends where it began. */
export interface SystemPartStroke {
  points: readonly Point[];
  /** The part's own body: closed, and drawn with a soft tint inside it where the host tints. */
  body?: boolean;
}

/** Points along an ellipse's edge from one angle to another (degrees, 0 to the right, 90 down). */
const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number): Point[] => {
  const n = Math.max(2, Math.ceil(Math.abs(to - from) / 15));
  return Array.from({ length: n + 1 }, (_, i): Point => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
};
const ring = (cx: number, cy: number, rx: number, ry = rx): Point[] => arc(cx, cy, rx, ry, 0, 360);
const closed = (points: Point[]): Point[] => [...points, points[0]];
const roundBox = (x: number, y: number, w: number, h: number, r: number): Point[] =>
  closed([
    ...arc(x + r, y + r, r, r, 180, 270),
    ...arc(x + w - r, y + r, r, r, 270, 360),
    ...arc(x + w - r, y + h - r, r, r, 0, 90),
    ...arc(x + r, y + h - r, r, r, 90, 180),
  ]);
/** A cog's edge: `teeth` flat teeth between two radii. */
const cog = (teeth: number, inner: number, outer: number): Point[] =>
  closed(
    Array.from({ length: teeth }, (_, i) => i * (360 / teeth)).flatMap((at) =>
      ([[inner, -13], [outer, -8], [outer, 8], [inner, 13]] as const).map(([r, off]) => arc(12, 12, r, r, at + off, at + off)[0]),
    ),
  );

const line = (...points: Point[]): SystemPartStroke => ({ points });
const body = (points: Point[]): SystemPartStroke => ({ points, body: true });
/** A standing cylinder: its outline, then the front of its lid. */
const cylinder = (cx: number, top: number, bottom: number, rx: number, ry: number): SystemPartStroke[] => [
  body(closed([...arc(cx, top, rx, ry, 180, 360), ...arc(cx, bottom, rx, ry, 0, 180)])),
  line(...arc(cx, top, rx, ry, 0, 180)),
];

/** Every part's strokes, drawn in this order. Told apart by outline first: they are read small, and from across a room. */
export const SYSTEM_PART_STROKES: Readonly<Record<SystemPart, readonly SystemPartStroke[]>> = {
  web: [body(roundBox(1.5, 3, 21, 18, 2.5)), line([1.5, 8.25], [22.5, 8.25]), line([4.75, 5.65], [8, 5.65])],
  mobile: [body(roundBox(6, 1.5, 12, 21, 2.75)), line([10.25, 19], [13.75, 19])],
  external: [body(closed([...arc(17.5, 15.25, 4.75, 4.75, 90, -96), ...arc(11, 10.25, 6.5, 6.5, -6, -182), ...arc(6, 15, 5, 5, 254, 90)]))],
  cdn: [body(ring(12, 12, 10.25)), line(...ring(12, 12, 4.5, 10.25)), line([1.75, 12], [22.25, 12])],
  'load-balancer': [
    line([1.5, 12], [16.25, 12]),
    line([16.25, 4.25], ...arc(11, 7, 2.75, 2.75, 270, 180), ...arc(11, 17, 2.75, 2.75, 180, 90), [16.25, 19.75]),
    body(ring(19.25, 4.25, 3)),
    body(ring(19.25, 12, 3)),
    body(ring(19.25, 19.75, 3)),
  ],
  'rate-limiter': [body(closed(arc(12, 15, 10.5, 10.5, 155, 385))), line([12, 15], [16.75, 9]), line(...ring(12, 15, 1.25))],
  server: [
    body(roundBox(2, 1.75, 20, 9.25, 2)),
    body(roundBox(2, 13, 20, 9.25, 2)),
    line([6, 6.4], [6.75, 6.4]),
    line([10.5, 6.4], [17.75, 6.4]),
    line([6, 17.65], [6.75, 17.65]),
    line([10.5, 17.65], [17.75, 17.65]),
  ],
  auth: [
    body(closed([[12, 1.5], [20.75, 4.75], ...arc(9.75, 11.25, 11, 11.5, 0, 78), ...arc(14.25, 11.25, 11, 11.5, 102, 180), [3.25, 4.75]])),
    line([8, 11.75], [11, 14.75], [16, 9]),
  ],
  queue: [
    body(closed([...arc(4.5, 12, 3, 6.5, 90, 270), ...arc(19.5, 12, 3, 6.5, 270, 450)])),
    line(...arc(19.5, 12, 3, 6.5, 90, 270)),
    line([5.75, 9.5], [5.75, 14.5]),
    line([9, 9.5], [9, 14.5]),
    line([12.25, 9.5], [12.25, 14.5]),
  ],
  worker: [body(cog(8, 8, 10.75)), line(...ring(12, 12, 3.5))],
  cache: [
    body(closed([[12, 1.75], [22.5, 7.25], [12, 12.75], [1.5, 7.25]])),
    line([1.5, 12], [12, 17.5], [22.5, 12]),
    line([1.5, 16.75], [12, 22.25], [22.5, 16.75]),
  ],
  'object-storage': [
    body(closed([...arc(12, 5, 10, 3.25, 180, 360), ...arc(12, 19.5, 7.25, 2.75, 0, 180)])),
    line(...arc(12, 5, 10, 3.25, 0, 180)),
  ],
  database: [...cylinder(12, 5, 19, 8.75, 3.25), line(...arc(12, 12, 8.75, 3.25, 0, 180))],
  replica: [
    line(...arc(15.5, 4.25, 6.75, 2.5, 172, 360), [22.25, 14.5], ...arc(15.5, 14.5, 6.75, 2.5, 0, 48)),
    ...cylinder(8.5, 10, 19.75, 6.75, 2.5),
  ],
  search: [line([2, 3.5], [22, 3.5]), line([2, 10.5], [6.5, 10.5]), line([2, 17.5], [7, 17.5]), body(ring(15, 13.25, 5.25)), line([18.75, 17], [22.5, 20.75])],
};
