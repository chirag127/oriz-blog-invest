import type { Metadata } from 'next';
import { Crumbs } from '@/components/shell/Crumbs';
import { GLOSSARY } from '@/lib/glossary';
import { ROOT_CRUMBS } from '@/lib/listing';
import { pageMetadata } from '@/lib/meta';

export const metadata: Metadata = pageMetadata({
  title: 'Investing glossary',
  description:
    'Plain-language definitions of the investing and personal finance terms used in Oriz Invest guides.',
  path: 'glossary/',
});

export default function GlossaryPage() {
  const entries = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <Crumbs items={[...ROOT_CRUMBS, { title: 'Glossary' }]} />
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Investing glossary</h1>
        <p className="text-muted-foreground">
          The first use of each term in a post opens a short definition. This page lists them all.
        </p>
      </header>
      <dl className="divide-y rounded-lg border">
        {entries.map((entry) => (
          <div key={entry.id} id={entry.id} className="scroll-mt-4 p-4">
            <dt className="font-semibold">
              {entry.term}
              {entry.aliases && entry.aliases.length > 0 && (
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  ({entry.aliases.join(', ')})
                </span>
              )}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
              <span className="mr-2 rounded bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">
                {entry.category}
              </span>
              {entry.short}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
