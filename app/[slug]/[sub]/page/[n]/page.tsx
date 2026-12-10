import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/blog/ListingView';
import { listingMetadata, subcategoryListing, subcategoryPageParams } from '@/lib/listing';

export const dynamicParams = false;

interface Params {
  readonly params: Promise<{ slug: string; sub: string; n: string }>;
}

export function generateStaticParams() {
  return subcategoryPageParams();
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, sub, n } = await params;
  const listing = subcategoryListing(slug, sub);
  if (!listing) return {};
  const meta = listingMetadata(listing, Number(n));
  return Number(n) === 1 ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function SubcategoryPage({ params }: Params) {
  const { slug, sub, n } = await params;
  const listing = subcategoryListing(slug, sub);
  if (!listing) notFound();
  return <ListingView {...listing} page={Number(n)} />;
}
