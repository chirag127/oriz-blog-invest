'use client';

import { SiteShell as KitShell, type SiteFooterProps, type SiteNav } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { withBase } from '@/lib/routes';
import { BASE_PATH } from '@/lib/taxonomy';

interface HubShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly brandIcon: ReactNode;
  readonly children: ReactNode;
}

// Pagefind runs on out/, which has no basePath folder, so its result URLs and the fallback nav links
// lack /blog/invest. Put the basePath back before a full-page navigation.
function navigate(url: string): void {
  window.location.assign(withBase(url));
}

/** Client wrapper around the oriz-kit shell: reads the current path and passes next/link. */
export function HubShell({ nav, footer, brandIcon, children }: HubShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <div className="oriz-shell">
      <KitShell
        brand={{ name: 'Oriz Invest', href: '/', icon: brandIcon }}
        nav={nav}
        currentPath={pathname}
        linkComponent={Link}
        footer={footer}
        search={{
          bundlePath: `${BASE_PATH}/pagefind/`,
          // The kit keeps the label on one line and truncates long text with an ellipsis.
          label: 'Search guides...',
          placeholder: 'Search invest guides...',
          onNavigate: navigate,
        }}
        contentWidth="full"
      >
        {children}
      </KitShell>
    </div>
  );
}
