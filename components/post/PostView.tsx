import { AdSlot } from '@chirag127/ads';
import { JsonLd } from '@chirag127/seo';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import Link from 'next/link';
import { mdxComponents } from '@/components/mdx';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { estimateReadingMinutes, formatIsoDate } from '@/lib/format';
import { crumbsFor, crumbsJsonLd } from '@/lib/nav';
import type { Post } from '@/lib/posts';
import { type PostMeta, pillarFor, relatedPosts } from '@/lib/related';
import { postHref, subcategoryHref } from '@/lib/routes';
import { canonicalUrl, postJsonLd } from '@/lib/seo';
import { getCategory, getSubcategory } from '@/lib/taxonomy';
import { PageToc } from './PageToc';
import { PostList } from './PostList';

interface PostViewProps {
  readonly post: Post;
  readonly all: readonly PostMeta[];
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export async function PostView({ post, all }: PostViewProps) {
  const Body = post.body;
  const minutes = estimateReadingMinutes(await post.getText('raw'));
  const category = getCategory(post.category);
  const sub = getSubcategory(post.category, post.subcategory);
  const crumbs = crumbsFor({
    category: post.category,
    subcategory: post.subcategory,
    post: { slug: post.slug, title: post.title },
  });
  const meta = all.find((item) => item.slug === post.slug);
  const related = meta ? relatedPosts(meta, all, 4) : [];
  const pillar = meta && post.type === 'supporting' ? pillarFor(meta, all) : undefined;
  const faq = post.faq ?? [];
  // Ads stay off on sensitive posts. AI output never appears on blog pages (no runtime AI).
  const showAds = !post.sensitive;
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? '';

  return (
    <>
      <JsonLd
        data={postJsonLd({
          title: post.title,
          description: post.description,
          slug: post.slug,
          published: post.published,
          updated: post.updated,
          author: post.author,
          breadcrumbs: crumbsJsonLd(crumbs, canonicalUrl(`${post.slug}/`)),
          faq,
        })}
      />
      <Breadcrumbs items={crumbs} />
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_14rem]">
        <article className="min-w-0" data-pagefind-body>
          <header className="mb-6">
            <p className="text-sm text-muted-foreground">
              {category && <Link href={`/${category.slug}/`}>{category.short}</Link>}
              {category && sub && (
                <>
                  {' / '}
                  <Link href={subcategoryHref(category.slug, sub.slug)}>{sub.title}</Link>
                </>
              )}
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{post.description}</p>
            <p
              className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground"
              data-pagefind-ignore
            >
              <span>By {post.author}</span>
              <span aria-hidden="true">·</span>
              <span>
                Updated <time dateTime={post.updated}>{formatIsoDate(post.updated)}</time>
              </span>
              {post.taxYear && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Tax year {post.taxYear}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </p>
          </header>

          <section aria-label="In short" className="mb-6 rounded-lg border bg-muted/50 p-4">
            <h2 className="text-base font-semibold">In short</h2>
            <p className="mt-1 leading-relaxed">{post.tldr}</p>
          </section>

          {pillar && (
            <p className="mb-6 text-sm" data-pagefind-ignore>
              Part of the complete guide:{' '}
              <Link className="font-medium underline underline-offset-4" href={postHref(pillar.slug)}>
                {pillar.title}
              </Link>
            </p>
          )}

          {post.toc.length > 0 && (
            <div className="mb-6 xl:hidden" data-pagefind-ignore="all">
              <InlineTOC items={post.toc}>On this page</InlineTOC>
            </div>
          )}

          <div className="prose max-w-none">
            <Body components={mdxComponents} />
          </div>

          {faq.length > 0 && (
            <section aria-labelledby="faq" className="mt-10">
              <h2 id="faq" className="text-2xl font-semibold">
                Frequently asked questions
              </h2>
              <dl className="mt-4 grid gap-4">
                {faq.map((item) => (
                  <div key={item.question}>
                    <dt className="font-semibold">{item.question}</dt>
                    <dd className="mt-1 text-muted-foreground">{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="sources" className="mt-10" data-pagefind-ignore>
            <h2 id="sources" className="text-xl font-semibold">
              Sources
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Checked on <time dateTime={post.lastChecked}>{formatIsoDate(post.lastChecked)}</time>.
            </p>
            <ol className="mt-3 list-decimal space-y-1 ps-6 text-sm">
              {post.sources.map((source) => (
                <li key={source} className="break-words">
                  <a className="underline underline-offset-4" href={source} rel="noopener">
                    {hostOf(source)}
                  </a>
                  <span className="text-muted-foreground">
                    {' '}
                    {source.replace(/^https?:\/\/(www\.)?/, '').slice(0, 90)}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {showAds && adSlot && <AdSlot slot={adSlot} className="mt-10" />}

          {related.length > 0 && (
            <section aria-labelledby="related" className="mt-10" data-pagefind-ignore="all">
              <h2 id="related" className="mb-4 text-xl font-semibold">
                Related guides
              </h2>
              <PostList posts={related} />
            </section>
          )}
        </article>

        <aside className="hidden xl:block" data-pagefind-ignore="all">
          <PageToc items={post.toc} />
        </aside>
      </div>
    </>
  );
}
