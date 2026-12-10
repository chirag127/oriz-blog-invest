import { buildSitemap, type SitemapPage } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { allMeta } from '@/lib/posts';
import { staticPaths } from '@/lib/routes';
import { HUB } from '@/lib/taxonomy';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = allMeta();
  const updated = new Map(posts.map((post) => [post.slug, post.updated]));
  const pages: SitemapPage[] = [
    { path: '', priority: 1 },
    { path: 'glossary', priority: 0.4 },
    ...staticPaths(posts).map((segments) => {
      const slug = segments.length === 1 ? updated.get(segments[0] ?? '') : undefined;
      return slug
        ? { path: segments.join('/'), lastModified: slug, priority: 0.8 }
        : { path: segments.join('/'), priority: 0.5 };
    }),
  ];
  return buildSitemap(pages, { baseUrl: HUB.url });
}
