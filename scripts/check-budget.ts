// Speed budget: every HTML page in out/ must load at most 300 KB of gzipped JavaScript before user action
// (blog and docs sites, grill round 19 f2). Same method as oriz-documents/scripts/check-budget.ts:
// - First-load JS = every <script src="*.js"> plus every <link rel="preload|modulepreload" href="*.js">,
//   plus the static ES imports they pull in, deduplicated per page.
// - URLs under /blog/tax/_next/ (Next.js basePath) map to out/_next/.
// - Inline <script> bodies count, except JSON and the Next.js RSC payload (printed, not counted).
// - Dynamic import() chunks (recharts, mermaid, Pagefind) load later, so they are not counted.
//
// Usage: node scripts/check-budget.ts [outDir] [--budget-kb=300]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const BASE_PATH = '/blog/tax';
const args = process.argv.slice(2);
const budgetArg = args.find((arg) => arg.startsWith('--budget-kb='));
const BUDGET_KB = budgetArg ? Number(budgetArg.split('=')[1]) : 300;
const BUDGET_BYTES = BUDGET_KB * 1024;
const out = resolve(process.cwd(), args.find((arg) => !arg.startsWith('--')) ?? 'out');

if (!existsSync(out)) {
  console.error(`Missing ${out}. Run pnpm build first.`);
  process.exit(1);
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'pagefind' ? [] : htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const gzip = (data: Buffer | string): number => gzipSync(data, { level: 9 }).byteLength;

function attr(tag: string, name: string): string | null {
  const match = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  if (!match) return null;
  return match[1] ?? match[2] ?? match[3] ?? '';
}

function toOutPath(url: string): string | null {
  // Chunk URLs are percent-encoded (for example %5B...path%5D for app/[...path]); files on disk are not.
  const path = decodeURIComponent(url.split(/[?#]/)[0] ?? '');
  if (!path.endsWith('.js')) return null;
  const prefix = `${BASE_PATH}/_next/`;
  if (!path.startsWith(prefix)) return null;
  return join(out, '_next', path.slice(prefix.length));
}

const STATIC_IMPORT = /(?:\bfrom|\bimport)\s*["'](\.{1,2}\/[^"']+\.js)["']/g;
const sizes = new Map<string, number>();

function collect(file: string, seen: Set<string>): void {
  if (seen.has(file) || !existsSync(file)) return;
  seen.add(file);
  for (const match of readFileSync(file, 'utf8').matchAll(STATIC_IMPORT)) {
    if (match[1]) collect(resolve(dirname(file), match[1]), seen);
  }
}

function fileGzip(file: string): number {
  const cached = sizes.get(file);
  if (cached !== undefined) return cached;
  const size = gzip(readFileSync(file));
  sizes.set(file, size);
  return size;
}

const RSC_PAYLOAD = /^\s*\(?\s*self\.__next_f\s*=|^\s*self\.__next_f\.push\(/;
let failed = false;
let max = 0;
const rows: string[] = [];
const missing = new Set<string>();

for (const page of htmlFiles(out).sort()) {
  const html = readFileSync(page, 'utf8');
  const seen = new Set<string>();
  const add = (url: string | null): void => {
    const path = url ? toOutPath(url) : null;
    if (!path) return;
    if (!existsSync(path)) missing.add(relative(out, path).replaceAll('\\', '/'));
    collect(path, seen);
  };
  for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
    if (/\snomodule(?:\s|=|>)/i.test(tag)) continue;
    add(attr(tag, 'src'));
  }
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    const rel = attr(tag, 'rel')?.toLowerCase().split(/\s+/) ?? [];
    if (rel.includes('preload') || rel.includes('modulepreload')) add(attr(tag, 'href'));
  }
  const inline: string[] = [];
  let rscBytes = 0;
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = match[1] ?? '';
    const body = match[2] ?? '';
    if (/\ssrc\s*=/i.test(` ${attrs}`) || body.trim().length === 0) continue;
    if (/type\s*=\s*["']?[^"'\s>]*json/i.test(attrs)) continue;
    if (RSC_PAYLOAD.test(body)) rscBytes += body.length;
    else inline.push(body);
  }
  const inlineBytes = inline.length > 0 ? gzip(inline.join('\n')) : 0;
  const total = [...seen].reduce((sum, file) => sum + fileGzip(file), inlineBytes);
  max = Math.max(max, total);
  const ok = total <= BUDGET_BYTES;
  if (!ok) failed = true;
  rows.push(
    `${ok ? 'PASS' : 'FAIL'}  ${(total / 1024).toFixed(1).padStart(6)} KB  ${seen.size} files  ${relative(out, page).replaceAll('\\', '/')}` +
      `  (inline ${(inlineBytes / 1024).toFixed(1)} KB; RSC payload ${(rscBytes / 1024).toFixed(1)} KB raw, not counted)`,
  );
}

console.log(rows.join('\n'));
if (missing.size > 0) {
  console.error(`Referenced JS files missing from ${out}: ${[...missing].join(', ')}`);
  failed = true;
}
if (rows.length === 0) {
  console.error('No HTML pages found.');
  failed = true;
}
console.log(
  `${failed ? 'Budget FAILED' : 'Budget OK'} (limit ${BUDGET_KB} KB gzip per page, ${rows.length} pages, max ${(max / 1024).toFixed(1)} KB)`,
);
process.exit(failed ? 1 : 0);
