// Fastest Nested JSON Flattener to Dotted CSV.
// Reads the one file in /input: a JSON array of objects nested to at most
// 32 levels. Writes /output/<id>.out: one CSV table whose columns are every
// dotted field name any row has (nested plain objects flattened with "."),
// sorted once each, header first, then one line per row in input order.
// Cells: strings as-is, numbers/booleans via String(), null and missing
// fields empty, arrays as compact JSON. A field is quoted when it holds a
// comma, a double quote, LF or CR; inner quotes are doubled. Lines end LF.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const file = readdirSync('/input')[0];
const rows = JSON.parse(readFileSync('/input/' + file, 'utf8'));

const columnSet = new Set<string>();
const flatRows: Array<Map<string, unknown>> = [];

function flatten(obj: Record<string, unknown>, prefix: string, out: Map<string, unknown>): void {
  for (const key of Object.keys(obj)) {
    const name = prefix ? prefix + '.' + key : key;
    const value = obj[key];
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      flatten(value as Record<string, unknown>, name, out);
    } else {
      out.set(name, value);
      columnSet.add(name);
    }
  }
}

for (const row of rows) {
  const flat = new Map<string, unknown>();
  if (row !== null && typeof row === 'object' && !Array.isArray(row)) flatten(row, '', flat);
  flatRows.push(flat);
}

const columns = [...columnSet].sort();

function cellText(value: unknown): string {
  if (value === undefined || value === null) return '';
  if (Array.isArray(value)) return JSON.stringify(value);
  return String(value);
}

function csvField(text: string): string {
  return /[",\n\r]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

const lines: string[] = [columns.map(csvField).join(',')];
for (const flat of flatRows) {
  lines.push(columns.map((col) => csvField(cellText(flat.get(col)))).join(','));
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.replace(/\.in$/, '.out'), lines.join('\n') + '\n');
