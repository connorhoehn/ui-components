// ui-components/src/components/sheet/index.ts
//
// The spreadsheet. Its own `./sheet` subpath, so an app that shows no sheet
// does not carry one. It imports no realtime package: `SharedSheet` in
// `./integrations/realtime-modules` joins it to a shared document.

export { SheetGrid } from './SheetGrid';
export type { SheetGridProps } from './SheetGrid';
export { EMPTY_SHEET_VIEW } from './sheetFilters';
export { isSheetError } from './sheetTypes';
export type {
  SheetApplyResult,
  SheetCell,
  SheetCellRef,
  SheetColumn,
  SheetColumnType,
  SheetError,
  SheetErrorCode,
  SheetEvaluate,
  SheetFilter,
  SheetFilterOp,
  SheetOp,
  SheetPeer,
  SheetSnapshot,
  SheetSort,
  SheetValue,
  SheetView,
} from './sheetTypes';
