'use client';

import { type Crumb, SiteBreadcrumbs } from '@chirag127/layout';
import Link from 'next/link';

/** Kit breadcrumbs with next/link, so hub paths get the basePath. */
export function Crumbs({ items }: { readonly items: readonly Crumb[] }) {
  return <SiteBreadcrumbs items={items} linkComponent={Link} />;
}
