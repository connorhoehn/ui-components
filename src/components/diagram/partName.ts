// ui-components/src/components/diagram/partName.ts
//
// Which text names the part under a double click. A part is a group: a shape,
// an icon drawn from lines, a name. Excalidraw's own double click first steps
// into the group, and the next one lands on whatever is on top there, so it
// writes a second text over the icon. Here the whole part stands for its name.

/** The fields of an element on the board that this file reads. */
export interface NamedElement {
    id: string;
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    isDeleted?: boolean;
    groupIds?: readonly string[];
    containerId?: string | null;
}

export interface PartName {
    /** What Excalidraw edits: the shape its name is bound to, or a name that stands free in the group. */
    editId: string;
    /** The part, with whatever it is grouped into: what is selected again once the name is written. */
    groupId: string;
}

const SHAPES: ReadonlySet<string> = new Set(['rectangle', 'ellipse', 'diamond']);

/**
 * The name of the part at (x, y), or null when Excalidraw's own double click is
 * the right one: on nothing, on a shape by itself, on an arrow's label or a note
 * lying over the part, on a group with no shape or with more than one name.
 */
export function partNameAt(elements: readonly NamedElement[], x: number, y: number): PartName | null {
    const live = elements.filter((el) => !el.isDeleted);
    const under = (el: NamedElement) => x >= el.x && x <= el.x + el.width && y >= el.y && y <= el.y + el.height;
    // Lines are looked through: they are the icon, or an arrow whose box covers far more than its line.
    const top = live.filter((el) => (SHAPES.has(el.type) || el.type === 'text') && under(el)).at(-1);
    const groups = top?.groupIds ?? [];
    if (groups.length === 0) return null;
    const part = live.filter((el) => el.groupIds?.[0] === groups[0]);
    const shapes = new Set(part.filter((el) => SHAPES.has(el.type)).map((el) => el.id));
    if (shapes.size === 0) return null;
    const texts = part.filter((el) => el.type === 'text' && (!el.containerId || shapes.has(el.containerId)));
    if (texts.length !== 1 || (top?.type === 'text' && top.id !== texts[0].id)) return null;
    return { editId: texts[0].containerId ?? texts[0].id, groupId: groups[groups.length - 1] };
}
