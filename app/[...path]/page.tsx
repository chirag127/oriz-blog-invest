import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/post/ListingView';
import { PostView } from '@/components/post/PostView';
import { allMeta, getPost, postSlugs } from '@/lib/posts';
import { categoryHref, resolvePath, staticPaths, subcategoryHref } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { getCategory, getSubcategory } from '@/lib/taxonomy';

export const dynamicParams = false;

interface Props {
  readonly params: Promise<{ path: string[] }>;
}

export function generateStaticParams(): { path: string[] }[] {
  return staticPaths(allMeta()).map((path) => ({ path }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const view = resolvePath(path, postSlugs());
  if (!view) return {};
  if (view.kind === 'post') {
    const post = getPost(view.slug);
    if (!post) return {};
    return pageMetadata({
      title: post.title,
      description: post.description,
      path: `${post.slug}/`,
      type: 'article',
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author],
      keywords: post.tags,
    });
  }
  const cat = getCategory(view.category);
  if (!cat) return {};
  if (view.kind === 'category') {
    return pageMetadata({
      title: view.page > 1 ? `${cat.title} (page ${view.page})` : cat.title,
      description: cat.description,
      path: categoryHref(cat.slug, view.page).slice(1),
    });
  }
  const sub = getSubcategory(view.category, view.subcategory);
  if (!sub) return {};
  return pageMetadata({
    title: `${sub.title}: ${cat.short}${view.page > 1 ? ` (page ${view.page})` : ''}`,
    description: `Plain, sourced guides on ${sub.title.toLowerCase()} in Indian tax (${cat.short.toLowerCase()}).`,
    path: subcategoryHref(cat.slug, sub.slug, view.page).slice(1),
  });
}

export default async function CatchAllPage({ params }: Props) {
  const { path } = await params;
  const view = resolvePath(path, postSlugs());
  if (!view) notFound();
  const all = allMeta();
  if (view.kind === 'post') {
    const post = getPost(view.slug);
    if (!post) notFound();
    return <PostView post={post} all={all} />;
  }
  const posts = all.filter(
    (post) =>
      post.category === view.category && (view.kind === 'category' || post.subcategory === view.subcategory),
  );
  return (
    <ListingView
      category={view.category}
      subcategory={view.kind === 'subcategory' ? view.subcategory : undefined}
      page={view.page}
      posts={posts}
    />
  );
}
