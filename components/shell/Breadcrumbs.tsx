'use client';

import { type Crumb, SiteBreadcrumbs } from '@chirag127/layout';
import Link from 'next/link';

/** Breadcrumb trail; external steps (oriz.in, the blog root) are plain links. */
export function Breadcrumbs({ items }: { readonly items: readonly Crumb[] }) {
  return <SiteBreadcrumbs items={items} linkComponent={Link} className="mb-4" />;
}
