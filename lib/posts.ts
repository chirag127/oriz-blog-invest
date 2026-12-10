// Server-only glue between the MDX collection and the pure helpers. Never import this from a client component.
import { posts } from './collections';
import { compareNewest, type PostMeta } from './related';

export type Post = (typeof posts.docs)[number];

function toMeta(post: Post): PostMeta {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    subcategory: post.subcategory,
    tags: post.tags,
    type: post.type,
    updated: post.updated,
  };
}

const ALL: readonly Post[] = [...posts.docs].sort((a, b) => compareNewest(toMeta(a), toMeta(b)));
const BY_SLUG = new Map(ALL.map((post) => [post.slug, post]));

if (BY_SLUG.size !== ALL.length) {
  throw new Error('Two posts share a slug. Every slug in content/ must be unique.');
}

export function allPosts(): readonly Post[] {
  return ALL;
}

export function allMeta(): PostMeta[] {
  return ALL.map(toMeta);
}

export function getPost(slug: string): Post | undefined {
  return BY_SLUG.get(slug);
}

export function postsIn(category: string, subcategory?: string): Post[] {
  return ALL.filter(
    (post) => post.category === category && (subcategory === undefined || post.subcategory === subcategory),
  );
}

export function postSlugs(): ReadonlySet<string> {
  return new Set(BY_SLUG.keys());
}
