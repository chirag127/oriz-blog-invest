'use client';

import { AnchorProvider, TOCItem, type TOCItemType, useActiveAnchor } from 'fumadocs-core/toc';
import { List } from 'lucide-react';
import { useMemo } from 'react';
import type { TocHeading } from '@/lib/content';

interface RightTocProps {
  readonly headings: readonly TocHeading[];
}

function TocList({ items }: { readonly items: readonly TOCItemType[] }) {
  const active = useActiveAnchor();
  return (
    <ul className="space-y-1 border-l border-border text-sm">
      {items.map((item) => {
        const id = item.url.replace(/^#/, '');
        const isActive = active === id;
        const indent = item.depth === 2 ? 'pl-3' : item.depth === 3 ? 'pl-6' : 'pl-8';
        return (
          <li key={item.url}>
            <TOCItem
              href={item.url}
              className={`-ml-px block border-l-2 py-1 leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${indent} ${
                isActive
                  ? 'border-primary font-medium text-foreground'
                  : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground'
              }`}
            >
              {item.title}
            </TOCItem>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Right-sidebar on-page Table of Contents powered by fumadocs-core/toc.
 * Non-sticky, matching the oriz-kit shell rule (scrolls with the page).
 */
export function RightToc({ headings }: RightTocProps) {
  const toc = useMemo<TOCItemType[]>(
    () =>
      headings.map((h) => ({
        title: h.text,
        url: `#${h.id}`,
        depth: h.depth,
      })),
    [headings],
  );

  if (toc.length === 0) return null;

  return (
    <aside aria-label="On this page" data-pagefind-ignore="all" className="hidden w-60 shrink-0 xl:block">
      <div className="rounded-lg border bg-card p-4 text-card-foreground">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <List className="size-3.5" aria-hidden="true" />
          On this page
        </p>
        <AnchorProvider toc={toc}>
          <nav aria-label="On this page">
            <TocList items={toc} />
          </nav>
        </AnchorProvider>
      </div>
    </aside>
  );
}
