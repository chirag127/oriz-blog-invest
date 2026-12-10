import Link from 'next/link';
import { formatIsoDate } from '@/lib/format';
import type { PostMeta } from '@/lib/related';
import { postHref } from '@/lib/routes';
import { getCategory, getSubcategory } from '@/lib/taxonomy';

export function PostList({ posts, empty }: { readonly posts: readonly PostMeta[]; readonly empty?: string }) {
  if (posts.length === 0) {
    return (
      <p className="text-muted-foreground">
        {empty ?? 'No posts here yet. New guides are added every week.'}
      </p>
    );
  }
  return (
    <ul className="grid gap-4">
      {posts.map((post) => {
        const sub = getSubcategory(post.category, post.subcategory);
        return (
          <li key={post.slug}>
            <Link
              href={postHref(post.slug)}
              className="block rounded-lg border bg-card p-4 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {post.type === 'pillar' && (
                  <span className="rounded-full border px-2 py-0.5 font-medium text-foreground">
                    Complete guide
                  </span>
                )}
                <span>{getCategory(post.category)?.short}</span>
                {sub && <span aria-hidden="true">/</span>}
                {sub && <span>{sub.title}</span>}
                <span aria-hidden="true">·</span>
                <span>Updated {formatIsoDate(post.updated)}</span>
              </span>
              <span className="mt-1 block text-lg font-semibold leading-snug">{post.title}</span>
              <span className="mt-1 block text-muted-foreground">{post.description}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
