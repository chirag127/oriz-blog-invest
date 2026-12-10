import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/blog/ListingView';
import { PostView } from '@/components/blog/PostView';
import { getAllPosts, getPostBySlug } from '@/lib/content';
import { categoryListing, listingMetadata } from '@/lib/listing';
import { pageMetadata } from '@/lib/meta';
import { postHref } from '@/lib/routes';
import { CATEGORIES } from '@/lib/taxonomy';

// One flat segment serves both posts (/<post-slug>/) and category listings (/<category>/).
// lib/content.ts fails the build if a post slug collides with a category slug.
export const dynamicParams = false;

interface Params {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    ...getAllPosts().map((post) => ({ slug: post.slug })),
    ...CATEGORIES.map((category) => ({ slug: category.slug })),
  ];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (post) {
    return pageMetadata({
      title: post.title,
      description: post.description,
      path: postHref(post.slug).replace(/^\//, ''),
      article: { published: post.published, modified: post.updated, author: post.author, tags: post.tags },
    });
  }
  const listing = categoryListing(slug);
  return listing ? listingMetadata(listing, 1) : {};
}

export default async function SlugPage({ params }: Params) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (post) return <PostView post={post} />;
  const listing = categoryListing(slug);
  if (!listing) notFound();
  return <ListingView {...listing} page={1} />;
}
