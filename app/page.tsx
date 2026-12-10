import { JsonLd } from '@chirag127/seo';
import Link from 'next/link';
import { PostList } from '@/components/post/PostList';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { crumbsFor } from '@/lib/nav';
import { allMeta } from '@/lib/posts';
import { categoryHref } from '@/lib/routes';
import { homeJsonLd, pageMetadata } from '@/lib/seo';
import { CATEGORIES, HUB } from '@/lib/taxonomy';

export const metadata = pageMetadata({ title: HUB.name, description: HUB.description, path: '' });

export default function HomePage() {
  const all = allMeta();
  const pillars = all.filter((post) => post.type === 'pillar');
  const latest = all.slice(0, 6);
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Breadcrumbs items={crumbsFor({})} />
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Tax guides for India</h1>
        <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{HUB.description}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Every guide shows its official sources and the date they were last checked. General information, not
          tax advice.
        </p>
      </header>

      {pillars.length > 0 && (
        <section aria-labelledby="start" className="mb-10">
          <h2 id="start" className="mb-4 text-xl font-semibold">
            Start here
          </h2>
          <PostList posts={pillars} />
        </section>
      )}

      <section aria-labelledby="topics" className="mb-10">
        <h2 id="topics" className="mb-4 text-xl font-semibold">
          Topics
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {CATEGORIES.map((category) => {
            const count = all.filter((post) => post.category === category.slug).length;
            return (
              <li key={category.slug}>
                <Link
                  href={categoryHref(category.slug)}
                  className="block h-full rounded-lg border bg-card p-4 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold">{category.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {count} {count === 1 ? 'guide' : 'guides'}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{category.description}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="latest">
        <h2 id="latest" className="mb-4 text-xl font-semibold">
          Latest updates
        </h2>
        <PostList posts={latest} />
      </section>
    </>
  );
}
