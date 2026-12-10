import {
  articleJsonLd,
  breadcrumbListJsonLd,
  faqPageJsonLd,
  JsonLd,
  type JsonLdObject,
} from '@chirag127/seo';
import { CalendarCheck, Clock, ShieldAlert, UserRound } from 'lucide-react';
import Link from 'next/link';
import { MDX_COMPONENTS } from '@/components/mdx/mdx-components';
import { Crumbs } from '@/components/shell/Crumbs';
import { getRelatedPosts, type PostRecord } from '@/lib/content';
import { ROOT_CRUMBS } from '@/lib/listing';
import { compilePostMdx } from '@/lib/mdx';
import { categoryHref, postHref, subcategoryHref } from '@/lib/routes';
import { hubAbsoluteUrl, SITE } from '@/lib/seo';
import { getCategory, getSubcategory } from '@/lib/taxonomy';
import { HubAd } from './HubAd';
import { InlineToc } from './InlineToc';
import { PostCard } from './PostCard';
import { RightToc } from './RightToc';

export async function PostView({ post }: { readonly post: PostRecord }) {
  const category = getCategory(post.category);
  const sub = getSubcategory(post.category, post.subcategory);
  const { Content } = await compilePostMdx(post.body);
  const related = getRelatedPosts(post, 3);
  const hasSourcesSection = post.headings.some((h) => h.depth === 2 && /^sources$/i.test(h.text));

  const crumbs = [
    ...ROOT_CRUMBS,
    ...(category ? [{ title: category.shortTitle, href: categoryHref(category.slug) }] : []),
    ...(category && sub ? [{ title: sub.title, href: subcategoryHref(category.slug, sub.slug) }] : []),
    { title: post.title },
  ];

  const url = hubAbsoluteUrl(postHref(post.slug));
  const jsonLd: JsonLdObject[] = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      authorUrl: 'https://oriz.in/about/',
      publisherName: 'Oriz',
      image: hubAbsoluteUrl(SITE.defaultOgImage ?? 'og-default.svg'),
    }),
    breadcrumbListJsonLd(
      crumbs.map((crumb) => ({
        name: crumb.title,
        url: 'href' in crumb && crumb.href ? new URL(crumb.href.replace(/^\//, ''), SITE.url).href : url,
      })),
    ),
  ];
  if (post.faqs.length > 0) jsonLd.push(faqPageJsonLd(post.faqs));

  return (
    <div className="mx-auto flex w-full max-w-6xl gap-10">
      <JsonLd data={jsonLd} />
      <article data-pagefind-body className="min-w-0 max-w-3xl flex-1">
        <Crumbs items={crumbs} />

        <header className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {post.type === 'pillar' && (
              <span className="rounded-md bg-primary px-2 py-0.5 font-medium text-primary-foreground">
                Pillar guide
              </span>
            )}
            {category && (
              <Link
                href={categoryHref(category.slug)}
                className="rounded-md bg-secondary px-2 py-0.5 font-medium text-secondary-foreground hover:underline"
              >
                {category.shortTitle}
              </Link>
            )}
            {category && sub && (
              <Link
                href={subcategoryHref(category.slug, sub.slug)}
                className="text-muted-foreground hover:text-foreground hover:underline"
              >
                {sub.title}
              </Link>
            )}
          </div>
          <h1
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            data-pagefind-meta="title"
          >
            {post.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{post.description}</p>
          <ul
            className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground"
            data-pagefind-ignore="all"
          >
            <li className="inline-flex items-center gap-1.5">
              <UserRound className="size-4" aria-hidden="true" />
              {post.author}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              {post.readingMinutes} min read
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CalendarCheck className="size-4" aria-hidden="true" />
              <span>
                Updated <time dateTime={post.updated}>{post.updated}</time>, facts checked{' '}
                <time dateTime={post.lastChecked}>{post.lastChecked}</time>
              </span>
            </li>
          </ul>
        </header>

        <section
          aria-labelledby="tldr-heading"
          className="mt-6 rounded-lg border-l-4 border-primary bg-muted p-4 text-sm leading-relaxed"
        >
          <h2 id="tldr-heading" className="mb-1 text-xs font-semibold uppercase tracking-wide">
            TL;DR
          </h2>
          <p>{post.tldr}</p>
        </section>

        <InlineToc headings={post.headings} />

        <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:scroll-mt-4 prose-a:underline-offset-4">
          <Content components={MDX_COMPONENTS} />
        </div>

        {!hasSourcesSection && post.sources.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold">Sources</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {post.sources.map((source) => (
                <li key={source}>
                  <a href={source} rel="noopener noreferrer" target="_blank" className="break-all underline">
                    {source}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <HubAd sensitive={post.sensitive} />

        {post.ymyl && (
          <aside
            data-pagefind-ignore="all"
            className="mt-10 flex gap-3 rounded-lg border bg-card p-4 text-sm leading-relaxed text-card-foreground"
          >
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div>
              <p className="font-semibold">About the author and this guide</p>
              <p className="mt-1 text-muted-foreground">
                Written by {post.author}. He is not a SEBI-registered investment adviser and this is not
                investment advice. Facts were checked against the official sources listed above on{' '}
                {post.lastChecked}. Rules change, so check those sources before you act.
              </p>
            </div>
          </aside>
        )}

        {related.length > 0 && (
          <section
            data-pagefind-ignore="all"
            className="mt-12 border-t pt-8"
            aria-labelledby="related-heading"
          >
            <h2 id="related-heading" className="mb-4 text-xl font-semibold">
              Related guides
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </article>
      <RightToc headings={post.headings} />
    </div>
  );
}
