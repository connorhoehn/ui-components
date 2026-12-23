import { JSX } from 'react';

export declare const EMPTY_SHEET_VIEW: SheetView;

export declare function isSheetError(value: SheetValue | SheetError): value is SheetError;

/** What came of a list of ops. */
export declare interface SheetApplyResult {
    /** Ids of the rows and columns the ops made, in order. */
    inserted: string[];
    /** What was not done, and why. Everything else was. */
    refused: {
        op: number;
        message: string;
    }[];
}

export declare interface SheetCell {
    v: SheetValue;
    /** The formula as typed, "=SUM(Headcount)". The grid then shows what `evaluate` gives, not `v`. */
    f?: string;
    by?: string;
    at?: number;
}

export declare interface SheetCellRef {
    rowId: string;
    colId: string;
}

export declare interface SheetColumn {
    id: string;
    title: string;
    type: SheetColumnType;
    /** Pixels. Omitted: the type's own default width. */
    width?: number;
    /** The allowed values of a `choice` column. */
    choices?: string[];
    readOnly?: boolean;
}

export declare type SheetColumnType = 'text' | 'number' | 'date' | 'choice' | 'check';

/** Why a formula has no value. */
export declare interface SheetError {
    error: SheetErrorCode;
    /** One plain sentence for the person looking at the cell. */
    message: string;
}

/** `syntax`: it cannot be read. `name`: a column is missing. `value`: the wrong kind of value. `divide`: by zero. `cycle`: it depends on itself. */
export declare type SheetErrorCode = 'syntax' | 'name' | 'value' | 'divide' | 'cycle';

export declare type SheetEvaluate = (rowId: string, colId: string) => SheetValue | SheetError;

export declare interface SheetFilter {
    colId: string;
    op: SheetFilterOp;
    value?: string | number | string[];
}

export declare type SheetFilterOp = 'is' | 'is-not' | 'contains' | 'gt' | 'lt' | 'empty' | 'not-empty' | 'one-of';

/**
 * A spreadsheet: free cells in typed columns, edited in place with the keyboard and the copy and paste of Excel and Google Sheets.
 *
 *   <SheetGrid aria-label="Team tracker" snapshot={snapshot} rowIds={rowIds} evaluate={evaluate}
 *     view={view} onViewChange={setView} onOps={(ops) => sheet.apply(ops)} />
 *
 * Give it a container with a height. `SharedSheet` in
 * `/integrations/realtime-modules` fills these props from a shared document.
 */
export declare function SheetGrid({ snapshot, rowIds, view, onViewChange, onOps, evaluate, peers, onActiveCellChange, changedCells, onUndo, onRedo, onApplyForEveryone, frozenColumns, readOnly, 'aria-label': label, className, 'data-testid': testId, }: SheetGridProps): JSX.Element;

export declare interface SheetGridProps {
    /** The sheet as it is now. A new object whenever anything in it changed. */
    snapshot: SheetSnapshot;
    /** The rows to show, already sorted and filtered by `view`, in order. */
    rowIds: readonly string[];
    /** This person's sort, filters and Find text. */
    view: SheetView;
    onViewChange: (view: SheetView) => void;
    /**
     * A change the person made. Give back what came of it: the ids let a new row
     * be selected, a new column be named and a paste run past the last row, and a
     * refusal is shown in its own words.
     */
    onOps: (ops: SheetOp[]) => SheetApplyResult | void;
    /** A formula cell's result. Without it a formula cell shows its `v`. */
    evaluate?: SheetEvaluate;
    /** The other people in the sheet. */
    peers?: readonly SheetPeer[];
    /** The cell this person is on, for the others to see; null while on a column header. */
    onActiveCellChange?: (cell: (SheetCellRef & {
        editing: boolean;
    }) | null) => void;
    /** Cells to highlight for a moment: pass the ones just changed by someone else, a new list for each change. */
    changedCells?: readonly SheetCellRef[];
    /** Cmd or Ctrl with Z, and the toolbar's button. */
    onUndo?: () => void;
    onRedo?: () => void;
    /** Offers "Apply for everyone" while the view is sorted: this person's order becomes the sheet's. */
    onApplyForEveryone?: () => void;
    /** Nothing can be changed. Sorting, filtering and finding stay, since they are the reader's own view. */
    readOnly?: boolean;
    /**
     * How many columns stay while the rest scrolls sideways (1 to 3, default 1),
     * or how to tell from the columns: an id alone does not say which row it is,
     * so a sheet that starts with one keeps the name beside it too. Fewer stay
     * where they would take more than 40% of the grid (a phone). Since 2.576.0.
     */
    frozenColumns?: number | ((columns: readonly SheetColumn[]) => number);
    /** Names the sheet. */
    'aria-label': string;
    /** The grid fills its container's height; give the container (or this) one. */
    className?: string;
    'data-testid'?: string;
}

/**
 * One change to a sheet. A `set` value starting with "=" is a formula, and one
 * starting with an apostrophe is the text after it. A column's type is how its
 * cells are read, so changing it is one op and no cell is rewritten.
 */
export declare type SheetOp = {
    op: 'set';
    cells: {
        rowId: string;
        colId: string;
        value: SheetValue;
    }[];
} | {
    op: 'insert-rows';
    before?: string;
    count: number;
} | {
    op: 'delete-rows';
    rowIds: string[];
} | {
    op: 'insert-column';
    before?: string;
    column: Omit<SheetColumn, 'id'>;
} | {
    op: 'update-column';
    colId: string;
    patch: Partial<SheetColumn>;
} | {
    op: 'delete-column';
    colId: string;
} | {
    op: 'apply-order';
    rowIds: string[];
};

/** Someone else in the sheet. */
export declare interface SheetPeer {
    id: string;
    name: string;
    /** Literal colour (data, not a token). */
    color: string;
    rowId?: string;
    colId?: string;
    editing?: boolean;
}

/** One reading of a sheet. A new object whenever anything in it changed: the grid redraws on identity. */
export declare interface SheetSnapshot {
    columns: SheetColumn[];
    /** Every row, in the sheet's own order (not the view's). */
    rowIds: string[];
    cell(rowId: string, colId: string): SheetCell | undefined;
}

export declare interface SheetSort {
    colId: string;
    dir: 'asc' | 'desc';
}

/** What a cell can hold. A `date` is the string `YYYY-MM-DD`. */
export declare type SheetValue = string | number | boolean | null;

export declare interface SheetView {
    sort: SheetSort[];
    filters: SheetFilter[];
    /** The text in the Find field. */
    query: string;
}

export { }


declare global {
    interface Window {
        /** Dev-only imperative canvas bridge — see `DevEditorBridge` above. */
        __pipelineEditor?: unknown;
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        actionItemsMacro: {
            /** Inserts an action-items block at the selection. */
            insertActionItems: (texts?: readonly string[]) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        attachmentMacro: {
            /** Inserts a file card at the selection. Requires `name` and `url`. */
            insertAttachment: (draft: AttachmentDraft) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        canvasLineSpacing: {
            /**
             * Space the paragraphs in the selection.
             *
             * `'1'` UNSETS rather than storing `1`, so a paragraph returned to single
             * spacing carries no inline style at all and follows the paper — the same
             * rule the font picker's "Default" and the alignment's unset follow, and
             * the reason an untouched document stays untouched.
             */
            setLineSpacing: (spacing: LineSpacing) => ReturnType;
            /** Return the paragraphs in the selection to the paper's own leading. */
            unsetLineSpacing: () => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        canvasListStyle: {
            /**
             * Make the caret's block a list of the style's kind (if it is not one
             * already) and set its marker.
             */
            setListStyle: (style: ListStyle) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        decisionMacro: {
            /** Inserts a decision record at the selection. */
            insertDecision: (draft: DecisionDraft) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        diagramMacro: {
            /**
             * Inserts a diagram block at the selection, minting an id unless one
             * is supplied.
             */
            insertDiagram: (id?: string) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        fieldMacro: {
            /** Inserts a typed field at the selection. */
            insertField: (draft: FieldDraft) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        hitlMacro: {
            /** Inserts an agent -> human callout at the selection. */
            insertHitl: (draft: HitlDraft) => ReturnType;
            /**
             * Records an answer that was given SOMEWHERE ELSE — the mirror row,
             * answered from an inbox by somebody who never opened this page.
             *
             * The same one-range edit answering in the page makes, addressed by
             * the callout's `id` instead of by a node view. Returns false when
             * no callout carries that id, when the body is not one
             * `answerHitlEdit` will write to, and — deliberately — when the
             * body ALREADY carries an answer: see `HITL_CONVERGENCE`.
             */
            answerHitl: (params: {
                id: string;
                answer: string;
                answeredBy?: string;
                answeredAt?: string;
            }) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        linksMacro: {
            /** Inserts a links block at the selection. */
            insertLinks: (rows?: readonly {
                label?: string;
                url?: string;
            }[]) => ReturnType;
        };
    }
}


declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        suggestChanges: {
            /** Turn suggestion mode on or off. */
            setSuggestionMode: (enabled: boolean) => ReturnType;
            /** Flip suggestion mode. */
            toggleSuggestionMode: () => ReturnType;
            /** Accept one suggestion: keep its insertions, remove its deletions. */
            acceptSuggestion: (id: SuggestionIdentity) => ReturnType;
            /** Reject one suggestion: drop its insertions, restore its deletions. */
            rejectSuggestion: (id: SuggestionIdentity) => ReturnType;
            /** Accept every suggestion in the document. */
            acceptAllSuggestions: () => ReturnType;
            /** Reject every suggestion in the document. */
            rejectAllSuggestions: () => ReturnType;
            /** Move the selection onto a suggestion. */
            selectSuggestion: (id: SuggestionIdentity) => ReturnType;
        };
    }
}
