import type { Metadata } from 'next';
import { ListingView } from '@/components/blog/ListingView';
import { allPostsListing, allPostsPageParams, listingMetadata } from '@/lib/listing';

export const dynamicParams = false;

interface Params {
  readonly params: Promise<{ n: string }>;
}

export function generateStaticParams() {
  return allPostsPageParams();
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { n } = await params;
  const meta = listingMetadata(allPostsListing(), Number(n));
  return Number(n) === 1 ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function AllPostsPage({ params }: Params) {
  const { n } = await params;
  return <ListingView {...allPostsListing()} page={Number(n)} />;
}
