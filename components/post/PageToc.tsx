'use client';

import { AnchorProvider, TOCItem, type TOCItemType } from 'fumadocs-core/toc';

/** Right-hand "On this page" list. The current heading is highlighted as you scroll. */
export function PageToc({ items }: { readonly items: TOCItemType[] }) {
  if (items.length === 0) return null;
  return (
    <AnchorProvider toc={items}>
      <nav aria-label="On this page" className="text-sm">
        <p className="mb-2 font-semibold">On this page</p>
        <ul className="space-y-1 border-s">
          {items.map((item) => (
            <li key={item.url}>
              <TOCItem
                href={item.url}
                className="-ms-px block border-s border-transparent py-1 text-muted-foreground transition-colors hover:text-foreground data-[active=true]:border-foreground data-[active=true]:font-medium data-[active=true]:text-foreground"
                style={{ paddingInlineStart: `${0.75 + Math.max(0, item.depth - 2) * 0.75}rem` }}
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
