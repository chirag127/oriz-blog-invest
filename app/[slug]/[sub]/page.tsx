import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/blog/ListingView';
import { listingMetadata, subcategoryListing } from '@/lib/listing';
import { CATEGORIES } from '@/lib/taxonomy';

export const dynamicParams = false;

interface Params {
  readonly params: Promise<{ slug: string; sub: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => ({ slug: category.slug, sub: sub.slug })),
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, sub } = await params;
  const listing = subcategoryListing(slug, sub);
  return listing ? listingMetadata(listing, 1) : {};
}

export default async function SubcategoryPage({ params }: Params) {
  const { slug, sub } = await params;
  const listing = subcategoryListing(slug, sub);
  if (!listing) notFound();
  return <ListingView {...listing} page={1} />;
}
