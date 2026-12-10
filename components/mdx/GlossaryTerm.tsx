import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

interface GlossaryTermProps {
  readonly id: string;
  readonly term: string;
  readonly definition: string;
  readonly category: string;
  readonly children?: ReactNode;
}

/**
 * Inline glossary popover built at build time. It uses the native HTML popover attribute, so it needs
 * no JavaScript. Each term is wrapped once per post (first use), which keeps the popover id unique.
 */
export function GlossaryTerm({ id, term, definition, category, children }: GlossaryTermProps) {
  const popoverId = `gloss-${id}`;
  const anchor = `--${popoverId}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="cursor-help rounded-sm underline decoration-dotted decoration-from-font underline-offset-4 hover:decoration-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ anchorName: anchor } as CSSProperties}
        aria-label={`${term}: show definition`}
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        data-pagefind-ignore="all"
        className="glossary-popover not-prose block rounded-lg border bg-popover p-3 text-left text-sm font-normal leading-relaxed text-popover-foreground shadow-lg"
        style={{ positionAnchor: anchor, positionArea: 'bottom' } as CSSProperties}
      >
        <span className="block font-semibold">{term}</span>
        <span className="block text-xs text-muted-foreground">{category}</span>
        <span className="mt-1 block">{definition}</span>
        <Link href={`/glossary/#${id}`} className="mt-2 inline-block text-xs underline underline-offset-2">
          Open the glossary
        </Link>
      </span>
    </>
  );
}
