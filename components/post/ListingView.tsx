import { JsonLd } from '@chirag127/seo';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { crumbsFor, crumbsJsonLd } from '@/lib/nav';
import { type PostMeta, pageCount, paginate } from '@/lib/related';
import { categoryHref, subcategoryHref } from '@/lib/routes';
import { breadcrumbsJsonLd, canonicalUrl } from '@/lib/seo';
import { getCategory, getSubcategory } from '@/lib/taxonomy';
import { Pagination } from './Pagination';
import { PostList } from './PostList';

interface ListingViewProps {
  readonly category: string;
  readonly subcategory?: string;
  readonly page: number;
  readonly posts: readonly PostMeta[];
}

/** Category or subcategory listing, 12 posts a page, newest first. */
export function ListingView({ category, subcategory, page, posts }: ListingViewProps) {
  const cat = getCategory(category);
  if (!cat) return null;
  const sub = subcategory ? getSubcategory(category, subcategory) : undefined;
  const pages = pageCount(posts.length);
  const shown = paginate(posts, page);
  const crumbs = crumbsFor({ category, subcategory });
  const href = sub ? subcategoryHref(cat.slug, sub.slug, page) : categoryHref(cat.slug, page);
  const title = sub ? sub.title : cat.title;

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd(crumbsJsonLd(crumbs, canonicalUrl(href)))} />
      <Breadcrumbs items={crumbs} />
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          {title}
          {page > 1 && <span className="text-muted-foreground"> (page {page})</span>}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {sub
            ? `Guides on ${sub.title.toLowerCase()}, part of ${cat.short.toLowerCase()}.`
            : cat.description}
        </p>
      </header>

      {!sub && (
        <nav aria-label={`${cat.short} subtopics`} className="mb-8">
          <ul className="flex flex-wrap gap-2">
            {cat.subcategories.map((item) => {
              const count = posts.filter((post) => post.subcategory === item.slug).length;
              return (
                <li key={item.slug}>
                  <Link
                    href={subcategoryHref(cat.slug, item.slug)}
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent"
                  >
                    {item.title}
                    <span className="text-xs text-muted-foreground">{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <PostList posts={shown} />
      <Pagination
        page={page}
        pages={pages}
        hrefFor={(number) =>
          sub ? subcategoryHref(cat.slug, sub.slug, number) : categoryHref(cat.slug, number)
        }
      />
    </>
  );
}
