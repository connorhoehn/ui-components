// src/components/doc-editor/canvas/pagelessEditing.ts
//
// How the editor behaves when it is the whole surface and not a column on a sheet (`CanvasDocumentView pageless`): its margins
// are its own padding, so a click in them reaches it.
//
// Beside a paragraph the browser finds the nearest place in the line by itself. Beside a table it lands on the table's
// wrapper, which is no place for a caret: the next letter typed was lost, and the caret came back in the first cell. So that
// click is answered here, with the cell of the row it is level with.

import type { Selection } from '@tiptap/pm/state';
import type { EditorProps, EditorView } from '@tiptap/pm/view';

/** What the caret keeps under and over it while somebody types: two lines above, four below. */
const CARET_MARGIN = { top: 48, bottom: 104, left: 0, right: 0 } as const;

/**
 * The point inside the table row that a click at `y`, beside the table, is level with: in its first cell when the click was
 * left of the table, in its last when it was right of it. Null when the click was beside no table.
 */
export function besideTable(editor: HTMLElement, { x, y }: { x: number; y: number }): { left: number; top: number } | null {
  for (const table of editor.querySelectorAll(':scope > .tableWrapper > table, :scope > table')) {
    const box = table.getBoundingClientRect();
    if (y < box.top || y > box.bottom || (x >= box.left && x <= box.right)) continue;
    const row = [...table.querySelectorAll('tr')].find((tr) => tr.getBoundingClientRect().bottom >= y);
    const cell = x < box.left ? row?.firstElementChild : row?.lastElementChild;
    if (!cell) return null;
    // The text's own box: a point in the cell's padding resolves to the place between two cells.
    const text = x < box.left ? cell.firstElementChild : cell.lastElementChild;
    const at = (text ?? cell).getBoundingClientRect();
    return { left: x < box.left ? at.left + 1 : at.right - 1, top: Math.min(Math.max(y, at.top + 1), at.bottom - 1) };
  }
  return null;
}

function mousedown(view: EditorView, event: MouseEvent): boolean {
  if (event.button !== 0 || event.shiftKey || !view.editable) return false;
  const point = besideTable(view.dom, { x: event.clientX, y: event.clientY });
  const found = point && view.posAtCoords(point);
  if (!found) return false;
  event.preventDefault();
  view.focus();
  // `near` comes from the selection the editor holds: importing the class would load `@tiptap/pm`, an optional peer, with
  // the package's main entry.
  const selections = view.state.selection.constructor as typeof Selection;
  view.dispatch(view.state.tr.setSelection(selections.near(view.state.doc.resolve(found.pos))));
  return true;
}

export const PAGELESS_EDITOR_PROPS: EditorProps = {
  scrollThreshold: CARET_MARGIN,
  scrollMargin: CARET_MARGIN,
  handleDOMEvents: { mousedown },
};
