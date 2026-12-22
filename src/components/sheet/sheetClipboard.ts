// src/components/sheet/sheetClipboard.ts
//
// Tab-separated text, the form Excel, Google Sheets and Numbers put on the
// clipboard and read from it: rows on lines, cells between tabs, and a cell
// that holds a tab, a line break or a quote written in quotes with its own
// quotes doubled.

export function toTsv(rows: readonly (readonly string[])[]): string {
  return rows
    .map((cells) => cells.map((text) => (/[\t\n\r"]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text)).join('\t'))
    .join('\n');
}

export function fromTsv(text: string): string[][] {
  const source = text.replace(/\r\n?/g, '\n');
  const rows: string[][] = [[]];
  let cell = '';
  let at = 0;
  const endCell = () => { rows[rows.length - 1].push(cell); cell = ''; };
  while (at < source.length) {
    // Quotes mean something only at a cell's start, so 5" stays 5".
    if (cell === '' && source[at] === '"') {
      const close = closingQuote(source, at + 1);
      if (close >= 0) {
        cell = source.slice(at + 1, close).replace(/""/g, '"');
        at = close + 1;
        // Whatever follows the closing quote up to the next separator belongs to the cell.
        while (at < source.length && source[at] !== '\t' && source[at] !== '\n') cell += source[at++];
        if (at >= source.length) break;
      }
    }
    const char = source[at++];
    if (char === '\t') endCell();
    else if (char === '\n') {
      endCell();
      rows.push([]);
    } else cell += char;
  }
  endCell();
  // A spreadsheet ends the text with a line break; it is not one more row.
  const last = rows[rows.length - 1];
  if (rows.length > 1 && last.length === 1 && last[0] === '') rows.pop();
  return rows;
}

function closingQuote(source: string, from: number): number {
  for (let at = from; at < source.length; at++) {
    if (source[at] !== '"') continue;
    if (source[at + 1] === '"') at++;
    else return at;
  }
  return -1;
}
