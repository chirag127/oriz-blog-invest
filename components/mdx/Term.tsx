import type { ReactNode } from 'react';
import { GLOSSARY } from '@/lib/glossary';

const BY_ID = new Map(GLOSSARY.map((term) => [term.id, term]));

/**
 * A glossary term marked at build time by lib/remark-glossary.ts. The definition opens in a native popover
 * (`popover` / `popovertarget`), so it needs no JavaScript.
 */
export function Term({ id, children }: { readonly id: string; readonly children: ReactNode }) {
  const term = BY_ID.get(id);
  if (!term) return <>{children}</>;
  const popoverId = `term-${id}`;
  return (
    <>
      <button
        type="button"
        className="oriz-term-trigger"
        popoverTarget={popoverId}
        aria-describedby={popoverId}
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        role="tooltip"
        className="oriz-term-popover"
        data-pagefind-ignore="all"
      >
        <strong className="block">{term.term}</strong>
        <span className="mt-1 block">{term.definition}</span>
        <a
          className="mt-2 block text-sm underline underline-offset-4"
          href={`/blog/tax/glossary/#${term.id}`}
        >
          Open the glossary
        </a>
      </span>
    </>
  );
}
