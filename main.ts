import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I hereby resign as your cat and promote you to landlord. Your first rent payment, in tuna, is due tonight.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validateCat(text: string): void {
  if (text.length > 200) throw new Error('cat resignation over 200 gate');
  if (text.split(' ').length > 25) throw new Error('cat resignation over 25 words');
  if (!text.includes('promote you to landlord')) throw new Error('landlord reversal missing');
  if (!text.endsWith('due tonight.')) throw new Error('tuna rent closer missing');
}
function describeCat(text: string): string {
  return 'words=' + text.split(' ').length + ', tuna=' + text.includes('in tuna');
}
console.log('cat check: ' + describeCat(entry));
validateCat(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 200)');
