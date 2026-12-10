import Link from 'next/link';
import { listingPageHref } from '@/lib/routes';

interface PaginationNavProps {
  readonly basePath: string;
  readonly currentPage: number;
  readonly totalPages: number;
}

export function PaginationNav({ basePath, currentPage, totalPages }: PaginationNavProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6"
    >
      <div className="flex items-center gap-2">
        {currentPage > 1 ? (
          <Link
            href={listingPageHref(basePath, currentPage - 1)}
            className="inline-flex h-9 items-center rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent"
          >
            Previous
          </Link>
        ) : (
          <span className="inline-flex h-9 items-center rounded-md border px-3 text-sm text-muted-foreground opacity-50">
            Previous
          </span>
        )}
      </div>

      <ol className="flex flex-wrap items-center gap-1">
        {pages.map((page) => {
          const active = page === currentPage;
          return (
            <li key={page}>
              <Link
                href={listingPageHref(basePath, page)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex size-9 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                  active ? 'bg-primary text-primary-foreground' : 'border bg-background hover:bg-accent'
                }`}
              >
                {page}
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="flex items-center gap-2">
        {currentPage < totalPages ? (
          <Link
            href={listingPageHref(basePath, currentPage + 1)}
            className="inline-flex h-9 items-center rounded-md border bg-background px-3 text-sm font-medium hover:bg-accent"
          >
            Next
          </Link>
        ) : (
          <span className="inline-flex h-9 items-center rounded-md border px-3 text-sm text-muted-foreground opacity-50">
            Next
          </span>
        )}
      </div>
    </nav>
  );
}
