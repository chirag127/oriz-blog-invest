import { BookOpen, Clock } from 'lucide-react';
import Link from 'next/link';
import type { PostSummary } from '@/lib/content';
import { categoryHref, postHref, subcategoryHref } from '@/lib/routes';
import { getCategory, getSubcategory } from '@/lib/taxonomy';

interface PostCardProps {
  readonly post: PostSummary;
}

export function PostCard({ post }: PostCardProps) {
  const category = getCategory(post.category);
  const subcategory = getSubcategory(post.category, post.subcategory);

  return (
    <article className="group flex flex-col justify-between rounded-lg border bg-card p-5 text-card-foreground transition-colors hover:border-foreground/30">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {post.type === 'pillar' && (
            <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 font-medium text-primary-foreground">
              <BookOpen className="size-3" aria-hidden="true" />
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
          {subcategory && (
            <Link
              href={subcategoryHref(post.category, subcategory.slug)}
              className="text-muted-foreground hover:text-foreground hover:underline"
            >
              {subcategory.title}
            </Link>
          )}
        </div>

        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          <Link
            href={postHref(post.slug)}
            className="underline-offset-4 group-hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">{post.description}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" aria-hidden="true" />
          {post.readingMinutes} min read
        </span>
        <span>Checked {post.lastChecked}</span>
      </div>
    </article>
  );
}
