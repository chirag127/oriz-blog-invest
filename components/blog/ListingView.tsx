import type { Crumb } from '@chirag127/layout';
import type { ReactNode } from 'react';
import { Crumbs } from '@/components/shell/Crumbs';
import type { PostSummary } from '@/lib/content';
import { paginate } from '@/lib/pagination';
import { POSTS_PER_PAGE } from '@/lib/taxonomy';
import { PaginationNav } from './PaginationNav';
import { PostCard } from './PostCard';

interface ListingViewProps {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly Crumb[];
  readonly posts: readonly PostSummary[];
  readonly page: number;
  /** Listing root inside the basePath, for pagination links (for example `/mutual-funds/`). */
  readonly basePath: string;
  readonly children?: ReactNode;
}

export function ListingView({
  title,
  description,
  crumbs,
  posts,
  page,
  basePath,
  children,
}: ListingViewProps) {
  const result = paginate(posts, page, POSTS_PER_PAGE);
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <Crumbs items={crumbs} />
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {title}
          {result.currentPage > 1 && (
            <span className="ml-2 text-lg font-normal text-muted-foreground">page {result.currentPage}</span>
          )}
        </h1>
        <p className="max-w-3xl text-muted-foreground">{description}</p>
        <p className="text-sm text-muted-foreground">
          {result.totalItems} {result.totalItems === 1 ? 'post' : 'posts'}
        </p>
      </header>
      {children}
      {result.items.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {result.items.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
          No posts here yet. New guides are added every week.
        </p>
      )}
      <PaginationNav basePath={basePath} currentPage={result.currentPage} totalPages={result.totalPages} />
    </div>
  );
}
