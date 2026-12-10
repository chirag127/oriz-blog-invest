import { breadcrumbListJsonLd, JsonLd, webSiteJsonLd } from '@chirag127/seo';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PostCard } from '@/components/blog/PostCard';
import { Crumbs } from '@/components/shell/Crumbs';
import { getAllPosts, getCategoryCounts } from '@/lib/content';
import { ROOT_CRUMBS } from '@/lib/listing';
import { pageMetadata } from '@/lib/meta';
import { categoryHref } from '@/lib/routes';
import { SITE } from '@/lib/seo';
import { CATEGORIES } from '@/lib/taxonomy';

export const metadata: Metadata = pageMetadata({
  title: 'Oriz Invest',
  description: SITE.description ?? SITE.tagline ?? '',
  path: '',
});

export default function HubHome() {
  const posts = getAllPosts();
  const pillars = posts.filter((post) => post.type === 'pillar');
  const latest = posts.slice(0, 6);
  const counts = getCategoryCounts();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10">
      <JsonLd
        data={[
          webSiteJsonLd({
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
            inLanguage: 'en-IN',
          }),
          breadcrumbListJsonLd([
            { name: 'Oriz', url: 'https://oriz.in/' },
            { name: 'Blog', url: 'https://oriz.in/blog/' },
            { name: 'Invest', url: SITE.url },
          ]),
        ]}
      />
      <Crumbs items={ROOT_CRUMBS.slice(0, -1).concat({ title: 'Invest' })} />

      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Investing and personal finance, explained
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
          India-first guides to mutual funds, stocks, gold, retirement products and global investing, with
          comparisons to the US, UK and EU. Every post names its official sources and the date its facts were
          last checked. Education only: no tips and no paid rankings.
        </p>
      </header>

      {pillars.length > 0 && (
        <section aria-labelledby="pillars-heading" className="space-y-4">
          <h2 id="pillars-heading" className="text-xl font-semibold">
            Start with the pillar guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pillars.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="categories-heading" className="space-y-4">
        <h2 id="categories-heading" className="text-xl font-semibold">
          Browse by category
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={categoryHref(category.slug)}
                className="group flex h-full flex-col rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:border-foreground/30 hover:bg-accent"
              >
                <span className="flex items-center justify-between gap-2 font-semibold">
                  {category.shortTitle}
                  <ArrowRight
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{category.description}</span>
                <span className="mt-3 text-xs text-muted-foreground">
                  {counts.get(category.slug) ?? 0} posts · {category.subcategories.length} topics
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="latest-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 id="latest-heading" className="text-xl font-semibold">
            Latest posts
          </h2>
          <Link href="/posts/" className="text-sm font-medium underline-offset-4 hover:underline">
            All posts
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
