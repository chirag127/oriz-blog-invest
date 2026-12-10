import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/blog/ListingView';
import { categoryListing, categoryPageParams, listingMetadata } from '@/lib/listing';

export const dynamicParams = false;

interface Params {
  readonly params: Promise<{ slug: string; n: string }>;
}

export function generateStaticParams() {
  return categoryPageParams();
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, n } = await params;
  const listing = categoryListing(slug);
  if (!listing) return {};
  const meta = listingMetadata(listing, Number(n));
  // Page 1 here is only a build placeholder; the real page 1 is the category root.
  return Number(n) === 1 ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function CategoryPage({ params }: Params) {
  const { slug, n } = await params;
  const listing = categoryListing(slug);
  if (!listing) notFound();
  return <ListingView {...listing} page={Number(n)} />;
}
