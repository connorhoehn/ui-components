// ui-components/src/components/ui/tableStripe.ts
//
// The fill of a table's alternate rows, for the components that band rows
// (Table, DataTable, WorkTableView, ActionRowList). Internal: a host gets its
// bands from those components, never from this class.
//
// `row-stripe` is a slight ink wash (`--color-row-stripe`), so a band shows on
// whatever surface the table sits on (white, a panel, a dark card). Until
// 2.565.0 the band was `surface-inset`, a fixed colour that vanished on a
// panel surface.

/** For a component that bands rows by index. */
export const STRIPE_FILL_CLASS = 'bg-row-stripe';
/** For rows banded by position (`even:` sorts before `hover:` in Tailwind's variant order, so a clickable striped row still shows its hover fill). */
export const STRIPE_ROW_CLASS = 'even:bg-row-stripe';
