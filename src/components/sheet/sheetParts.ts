// src/components/sheet/sheetParts.ts
//
// How a press finds what it landed on. The grid listens once, on the scroller,
// and reads this attribute from the element pressed; its row and column come
// from the nearest `data-row` and `data-col`.

export const SHEET_PART = 'data-sheet-part';
export type SheetPart = 'cell' | 'gutter' | 'header' | 'corner' | 'fill' | 'check';

/** The attribute as props: `<span {...sheetPart('fill')}>`. */
export const sheetPart = (part: SheetPart) => ({ [SHEET_PART]: part });
