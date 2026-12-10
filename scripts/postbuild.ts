// After `next build`: flatten RSC segment files, check every HTML page uses the basePath for assets,
// build the Pagefind index, and fail when the output would exceed the Worker file budget.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BASE_PATH = '/blog/invest';
const MAX_FILES = 19_000;
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

// Next.js 16 static export writes RSC segment prefetch files as nested folders
// (x/__next.x/__PAGE__.txt), but the client router requests flat dotted names
// (x/__next.x.__PAGE__.txt). A static host has no rewrite, so flatten them here.
function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function allFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? allFiles(full) : [full];
  });
}

const flattened = flattenSegments(out);

const html = allFiles(out).filter((file) => file.endsWith('.html'));
const bad = html.filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`HTML without the ${BASE_PATH} basePath on /_next/ URLs: ${bad.join(', ')}`);
  process.exit(1);
}

// Pagefind indexes the exported HTML. Its bundle lands in out/pagefind/ (served at /blog/invest/pagefind/).
const pagefindBin = resolve(
  process.cwd(),
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'pagefind.cmd' : 'pagefind',
);
execFileSync(pagefindBin, ['--site', 'out', '--output-subdir', 'pagefind'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

const count = allFiles(out).length;
console.log(
  `postbuild: flattened ${flattened} RSC segment files; ${html.length} HTML pages; ${count} files in out/.`,
);
if (count > MAX_FILES) {
  console.error(
    `postbuild: ${count} files is above the ${MAX_FILES} limit (Workers allow 20,000 per version).`,
  );
  process.exit(1);
}
console.log(`postbuild: file count OK (limit ${MAX_FILES}).`);
