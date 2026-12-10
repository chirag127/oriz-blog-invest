import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { GLOSSARY } from '@/lib/glossary';
import { pageMetadata } from '@/lib/seo';
import { HUB } from '@/lib/taxonomy';

export const metadata = pageMetadata({
  title: 'Tax glossary',
  description:
    'Plain definitions of the Indian tax terms used in Oriz Tax guides: AIS, TDS, RNOR, LTCG, VDA and more.',
  path: 'glossary/',
});

const SORTED = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));

export default function GlossaryPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { title: 'Oriz', href: 'https://oriz.in/' },
          { title: 'Blog', href: 'https://oriz.in/blog/' },
          { title: HUB.title, href: '/' },
          { title: 'Glossary' },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight">Tax glossary</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Terms used across the guides. In a post, tap a dotted term to see its definition.
      </p>
      <dl className="mt-8 grid gap-6" data-pagefind-body>
        {SORTED.map((term) => (
          <div key={term.id} id={term.id} className="scroll-mt-6">
            <dt className="text-lg font-semibold">{term.term}</dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground">{term.definition}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
