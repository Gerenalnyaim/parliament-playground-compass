export interface ParsedPartyRow {
  name: string;
  seats: number;
  color?: string;
  abbreviation?: string;
}

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/**
 * Parse a pasted party list, one party per line, fields separated by tab, semicolon or comma:
 *   Name, seats[, #colour][, abbreviation]
 * Fields may come in any order after the name: a number is the seat count, a hex value the colour,
 * anything else the abbreviation. Blank lines and lines without a name are ignored.
 */
export function parsePartyList(text: string): ParsedPartyRow[] {
  const out: ParsedPartyRow[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const sep = line.includes("\t") ? "\t" : line.includes(";") ? ";" : ",";
    const [first = "", ...rest] = line.split(sep).map((f) => f.trim());
    if (!first) continue;
    const row: ParsedPartyRow = { name: first, seats: 0 };
    for (const f of rest) {
      if (!f) continue;
      if (/^\d+$/.test(f)) row.seats = Number(f);
      else if (HEX.test(f)) row.color = f.startsWith("#") ? f.toLowerCase() : `#${f.toLowerCase()}`;
      else row.abbreviation = f;
    }
    out.push(row);
  }
  return out;
}
