// src/integrations/realtime-modules/SharedSheet.tsx
//
// SheetGrid on a sheet several people share: realtime-modules' document model
// and presence on one side, the grid on the other. Nothing is decided here;
// what a sheet can do lives in the model, and how it looks and is typed in
// lives in the grid.

import { useCallback, useMemo } from 'react';
import { evaluate, viewRows } from '@connorhoehn/realtime-modules/sheet';
import { useSharedSheet, type UseSharedSheetOptions } from '@connorhoehn/realtime-modules/sheet/client';
import { SheetGrid, type SheetEvaluate, type SheetGridProps } from '../../components/sheet';

export interface SharedSheetProps
  extends UseSharedSheetOptions, Pick<SheetGridProps, 'readOnly' | 'frozenColumns' | 'onActiveCellChange' | 'aria-label' | 'className' | 'data-testid'> {}

/**
 * A spreadsheet people fill in together, from a Y.Doc and its awareness.
 *
 *   const { ydoc, provider } = useYjsDoc({ documentId, ws, onMessage });
 *   <SharedSheet aria-label="Team tracker" ydoc={ydoc} awareness={provider?.awareness} actor={{ id, name, color }} />
 *
 * `onActiveCellChange` tells the host where this person is; the others are told by itself.
 * Give it a container with a height. Keep `actor` steady: its id is written on every cell changed.
 */
export function SharedSheet({ ydoc, awareness, name, actor, onActiveCellChange, ...grid }: SharedSheetProps) {
  const { snapshot, view, ...sheet } = useSharedSheet({ ydoc, awareness, name, actor });
  const rowIds = useMemo(() => viewRows(snapshot, view), [snapshot, view]);
  const { setActiveCell } = sheet;
  const moveTo = useCallback<NonNullable<SheetGridProps['onActiveCellChange']>>((cell) => {
    setActiveCell(cell);
    onActiveCellChange?.(cell);
  }, [setActiveCell, onActiveCellChange]);
  const resultOf = useCallback<SheetEvaluate>((rowId, colId) => evaluate(snapshot, rowId, colId), [snapshot]);
  return (
    <SheetGrid
      {...grid}
      snapshot={snapshot}
      rowIds={rowIds}
      evaluate={resultOf}
      view={view}
      onViewChange={sheet.setView}
      onOps={sheet.apply}
      onUndo={sheet.undo}
      onRedo={sheet.redo}
      onApplyForEveryone={sheet.applyViewForEveryone}
      peers={sheet.peers}
      onActiveCellChange={moveTo}
      changedCells={sheet.changedCells}
    />
  );
}
