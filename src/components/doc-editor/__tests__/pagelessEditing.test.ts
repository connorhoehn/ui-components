import { afterEach, describe, expect, it } from 'vitest';
import { besideTable } from '../canvas/pagelessEditing';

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
