'use client';

import {
  createPagefindLoader,
  type PagefindModule,
  type SiteFooterProps,
  type SiteNav,
  SiteShell,
} from '@chirag127/layout';
import { RootProvider } from 'fumadocs-ui/provider/next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

const BASE_PATH = '/blog/tax';

// Pagefind lives next to the site at /blog/tax/pagefind/. Its result URLs are relative to out/, so
// the base URL adds the Next.js basePath back.
const loadPagefind = createPagefindLoader(`${BASE_PATH}/pagefind/`, async (url) => {
  const mod = (await import(/* webpackIgnore: true */ url)) as PagefindModule & {
    options?: (options: { baseUrl: string }) => Promise<void>;
  };
  await mod.options?.({ baseUrl: `${BASE_PATH}/` });
  return mod;
});

interface HubShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground"
    aria-hidden="true"
  >
    TAX
  </span>
);

/** Client wrapper around the oriz-kit shell. Fumadocs' provider supplies links and labels to its MDX parts. */
export function HubShell({ nav, footer, children }: HubShellProps) {
  const pathname = usePathname() ?? '/';
  return (
    <RootProvider theme={{ enabled: false }} search={{ enabled: false }}>
      <SiteShell
        brand={{ name: 'Oriz Tax', href: '/', icon: BRAND_ICON }}
        nav={nav}
        currentPath={pathname}
        linkComponent={Link}
        footer={footer}
        search={{ loadPagefind, label: 'Search tax guides...', placeholder: 'Search tax guides...' }}
        mainClassName="block"
      >
        {children}
      </SiteShell>
    </RootProvider>
  );
}
