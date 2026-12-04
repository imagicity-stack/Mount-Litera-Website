/**
 * npm run check:secret            (after npm run build)
 * npm run check:secret -- "some text"  (optional extra strings to look for)
 *
 * While dateRevealed is false, fails if ANY day-level January 2027 date shows
 * up anywhere in the build output (.next). It looks for date PATTERNS, so this
 * file never needs to contain the real date (the repository is public).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const config = readFileSync(join(root, 'content/site.ts'), 'utf8');
const revealed = /dateRevealed:\s*true/.test(config);

if (revealed) {
  console.log('dateRevealed is true: the date is public, nothing to check.');
  process.exit(0);
}

const patterns = [
  /2027-01-\d{2}/, // ISO: 2027-01-DD
  /\b\d{1,2}(?:st|nd|rd|th)?\s+(?:January|Jan)\.?,?\s+2027/i, // DD January 2027 / DD Jan 2027
  /(?:January|Jan)\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+2027/i, // January DD, 2027
  /\b\d{1,2}[/.-]0?1[/.-]2027\b/, // DD/01/2027, DD.1.2027
  /\b\d{1,2}(?:st|nd|rd|th)?\s+(?:January|Jan)\b/i, // DD January (no year)
  /(?:January|Jan)\s+\d{1,2}(?:st|nd|rd|th)?\b/i, // January DD (no year)
  /\b(?:1798|1799)\d{9}\b/ // epoch ms timestamps in Jan 2027
];
for (const extra of process.argv.slice(2)) patterns.push(new RegExp(extra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));

const dir = join(root, '.next');
const skip = new Set(['cache', 'trace']);
const hits = [];
let files = 0;

function walk(d) {
  for (const name of readdirSync(d)) {
    if (skip.has(name)) continue;
    const p = join(d, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(js|html|rsc|body|meta|json|txt|xml|css|map)$/.test(name) || !name.includes('.')) {
      files++;
      const text = readFileSync(p, 'utf8');
      for (const re of patterns) {
        const m = text.match(re);
        if (m) hits.push(`${p.replace(root, '')}  ->  "${m[0]}"`);
      }
    }
  }
}

try {
  walk(dir);
} catch {
  console.error('No .next folder found. Run npm run build first.');
  process.exit(1);
}

if (hits.length) {
  console.error(`LEAK: ${hits.length} match(es) in the build output:\n` + hits.join('\n'));
  process.exit(1);
}
console.log(`OK: scanned ${files} build files, no January 2027 day-level date found.`);
