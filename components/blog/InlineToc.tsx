import { List } from 'lucide-react';
import type { TocHeading } from '@/lib/content';

interface InlineTocProps {
  readonly headings: readonly TocHeading[];
}

/** In-content Table of Contents. Works with zero JavaScript via native <details>. */
export function InlineToc({ headings }: InlineTocProps) {
  if (headings.length === 0) return null;

  return (
    <details
      open
      data-pagefind-ignore="all"
      className="my-6 rounded-lg border bg-card p-4 text-card-foreground"
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold">
        <List className="size-4 text-muted-foreground" aria-hidden="true" />
        Table of contents
      </summary>
      <nav aria-label="In-page table of contents" className="mt-3">
        <ol className="space-y-1.5 text-sm">
          {headings.map((heading) => {
            const indent = heading.depth === 2 ? '' : heading.depth === 3 ? 'pl-4' : 'pl-8';
            return (
              <li key={heading.id} className={indent}>
                <a
                  href={`#${heading.id}`}
                  className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </details>
  );
}
