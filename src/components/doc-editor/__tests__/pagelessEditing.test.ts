import { afterEach, describe, expect, it } from 'vitest';
import { Schema } from '@tiptap/pm/model';
import { AllSelection, EditorState, NodeSelection, TextSelection, type Selection } from '@tiptap/pm/state';
import { besideTable, PAGELESS_EDITOR_PROPS } from '../canvas/pagelessEditing';

/** An editor 1000px wide with a paragraph and a table of two 30px rows, from 200 to 800 across and 100 to 160 down. */
function page(): HTMLElement {
  const editor = document.createElement('div');
  editor.innerHTML = '<p>One line</p><div class="tableWrapper"><table><tbody><tr><td><p>1</p></td><td><p>2</p></td></tr><tr><td><p>3</p></td><td><p>4</p></td></tr></tbody></table></div>';
  document.body.append(editor);
  const place = (el: Element, left: number, top: number, right: number, bottom: number) => {
    el.getBoundingClientRect = () => ({ left, top, right, bottom, x: left, y: top, width: right - left, height: bottom - top, toJSON: () => ({}) });
  };
  place(editor.querySelector('table')!, 200, 100, 800, 160);
  editor.querySelectorAll('tr').forEach((tr, r) => {
    place(tr, 200, 100 + r * 30, 800, 130 + r * 30);
    [...tr.children].forEach((cell, c) => {
      place(cell, 200 + c * 300, 100 + r * 30, 500 + c * 300, 130 + r * 30);
      place(cell.firstElementChild!, 210 + c * 300, 105 + r * 30, 490 + c * 300, 125 + r * 30);
    });
  });
  return editor;
}
afterEach(() => { document.body.innerHTML = ''; });

describe('besideTable', () => {
  it('left of a row: just inside the text of its first cell, level with the click', () => {
    expect(besideTable(page(), { x: 20, y: 140 })).toEqual({ left: 211, top: 140 });
  });

  it('right of a row: just inside the text of its last cell, and never above or below it', () => {
    expect(besideTable(page(), { x: 950, y: 112 })).toEqual({ left: 789, top: 112 });
    expect(besideTable(page(), { x: 950, y: 101 })).toEqual({ left: 789, top: 106 });
  });

  it('leaves a click in the table, or level with no table, to the browser', () => {
    expect(besideTable(page(), { x: 400, y: 140 })).toBeNull();
    expect(besideTable(page(), { x: 20, y: 60 })).toBeNull();
  });
});

describe('a click beside a table', () => {
  const schema = new Schema({ nodes: {
    doc: { content: 'block+' }, paragraph: { group: 'block', content: 'text*' }, rule: { group: 'block', atom: true, selectable: true }, text: {},
  } });
  // "One line" from 1 to 9, the rule at 10, and the cell's text at 12.
  const doc = schema.node('doc', null, [schema.node('paragraph', null, [schema.text('One line')]), schema.node('rule'), schema.node('paragraph', null, [schema.text('1')])]);
  const IN_CELL = 12;

  /** As much of an editor's view as the click reads, over the page above; the place under a point is given. */
  function view(selection: Selection, editable = true) {
    const held = { dom: page(), editable, state: EditorState.create({ doc, selection }), focused: false,
      posAtCoords: () => ({ pos: IN_CELL, inside: 11 }),
      focus() { held.focused = true; },
      dispatch(tr: EditorState['tr']) { held.state = held.state.apply(tr); } };
    return held;
  }
  const click = (of: ReturnType<typeof view>, init: MouseEventInit = {}) => {
    const event = new MouseEvent('mousedown', { button: 0, clientX: 20, clientY: 140, cancelable: true, ...init });
    const taken = PAGELESS_EDITOR_PROPS.handleDOMEvents!.mousedown!.call(undefined as never, of as never, event);
    return { taken, event };
  };

  it.each([
    ['a caret', TextSelection.create(doc, 1)],
    ['a selected block', NodeSelection.create(doc, 10)],
    ['everything', new AllSelection(doc)],
  ])('puts the caret in the cell whatever was selected before: %s', (_name, selection) => {
    const of = view(selection);
    const { taken, event } = click(of);
    expect(taken).toBe(true);
    expect(event.defaultPrevented).toBe(true);
    expect(of.focused).toBe(true);
    expect(of.state.selection.eq(TextSelection.create(doc, IN_CELL))).toBe(true);
  });

  it('leaves a click with shift, with another button or in a read-only editor to the browser', () => {
    for (const [of, init] of [[view(TextSelection.create(doc, 1)), { shiftKey: true }], [view(TextSelection.create(doc, 1)), { button: 2 }], [view(TextSelection.create(doc, 1), false), {}]] as const) {
      expect(click(of, init).taken).toBe(false);
      expect(of.state.selection.eq(TextSelection.create(doc, 1))).toBe(true);
    }
  });
});
