// src/components/sheet/useSheetEditing.ts
//
// The one cell being typed into. The draft lives here, not in the cell, so the
// cell's own field and the formula line show and change the same text.

import { useCallback, useRef, useState } from 'react';

export interface SheetEdit {
  rowId: string;
  colId: string;
  text: string;
  /** Where the typing is: in the cell, or in the formula line above the grid. */
  origin: 'cell' | 'line';
  /** Started by typing over the cell, so arrow keys finish it and move on; otherwise they move the caret. */
  replace: boolean;
}

export interface SheetEditing {
  edit: SheetEdit | null;
  /** The edit as of now, for handlers that run before the next draw. */
  read(): SheetEdit | null;
  start(edit: SheetEdit): void;
  change(patch: Partial<Pick<SheetEdit, 'text' | 'origin' | 'replace'>>): void;
  /** Ends the edit and hands it back, once: a blur that follows Enter gets null. */
  end(): SheetEdit | null;
}

export function useSheetEditing(): SheetEditing {
  const [edit, setEdit] = useState<SheetEdit | null>(null);
  const current = useRef<SheetEdit | null>(null);

  const put = useCallback((next: SheetEdit | null) => {
    current.current = next;
    setEdit(next);
  }, []);
  const read = useCallback(() => current.current, []);
  const change = useCallback<SheetEditing['change']>((patch) => {
    if (current.current) put({ ...current.current, ...patch });
  }, [put]);
  const end = useCallback(() => {
    const done = current.current;
    if (done) put(null);
    return done;
  }, [put]);
  return { edit, read, start: put, change, end };
}
