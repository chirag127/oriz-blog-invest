import Link from 'next/link';

/** Numbered page links for a listing. `hrefFor(1)` is the listing's first page. */
export function Pagination({
  page,
  pages,
  hrefFor,
}: {
  readonly page: number;
  readonly pages: number;
  readonly hrefFor: (page: number) => string;
}) {
  if (pages <= 1) return null;
  const numbers = Array.from({ length: pages }, (_, index) => index + 1);
  const link = 'rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-accent';
  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center gap-2">
      {page > 1 && (
        <Link className={link} href={hrefFor(page - 1)} rel="prev">
          Previous
        </Link>
      )}
      {numbers.map((number) =>
        number === page ? (
          <span key={number} aria-current="page" className={`${link} bg-primary text-primary-foreground`}>
            {number}
          </span>
        ) : (
          <Link key={number} className={link} href={hrefFor(number)}>
            {number}
          </Link>
        ),
      )}
      {page < pages && (
        <Link className={link} href={hrefFor(page + 1)} rel="next">
          Next
        </Link>
      )}
    </nav>
  );
}
