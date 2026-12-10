import type { Metadata } from 'next';
import { ListingView } from '@/components/blog/ListingView';
import { allPostsListing, listingMetadata } from '@/lib/listing';

export const metadata: Metadata = listingMetadata(allPostsListing(), 1);

export default function AllPostsPage() {
  return <ListingView {...allPostsListing()} page={1} />;
}
