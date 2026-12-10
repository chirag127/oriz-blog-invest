import { buildSitemap } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { getAllPosts, getPostsByCategory, getPostsBySubcategory } from '@/lib/content';
import { extraPages } from '@/lib/listing';
import { SITE_URL } from '@/lib/seo';
import { CATEGORIES } from '@/lib/taxonomy';

export const dynamic = 'force-static';

// Only indexable pages: home, all posts, non-empty listings and their real pagination pages, posts.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const pages: { path: string; lastModified?: string; priority?: number }[] = [
    { path: '', priority: 1 },
    { path: 'posts/', priority: 0.6 },
    { path: 'glossary/', priority: 0.4 },
    ...extraPages(posts.length).map((n) => ({ path: `posts/page/${n}/`, priority: 0.3 })),
  ];
  for (const category of CATEGORIES) {
    const catPosts = getPostsByCategory(category.slug);
    if (catPosts.length === 0) continue;
    pages.push({ path: `${category.slug}/`, priority: 0.7 });
    for (const n of extraPages(catPosts.length))
      pages.push({ path: `${category.slug}/page/${n}/`, priority: 0.3 });
    for (const sub of category.subcategories) {
      const subPosts = getPostsBySubcategory(category.slug, sub.slug);
      if (subPosts.length === 0) continue;
      pages.push({ path: `${category.slug}/${sub.slug}/`, priority: 0.5 });
      for (const n of extraPages(subPosts.length)) {
        pages.push({ path: `${category.slug}/${sub.slug}/page/${n}/`, priority: 0.3 });
      }
    }
  }
  for (const post of posts) {
    pages.push({
      path: `${post.slug}/`,
      lastModified: post.updated,
      priority: post.type === 'pillar' ? 0.9 : 0.8,
    });
  }
  return buildSitemap(pages, { baseUrl: SITE_URL });
}
