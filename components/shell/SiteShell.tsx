// Server component: builds the left sidebar from the hub taxonomy and post counts at build time.
// Header, sidebar, phone drawer and footer come from @chirag127/layout (oriz-kit). Nothing is sticky.
import { ConsentSettingsButton } from '@chirag127/consent';
import type { ReactNode } from 'react';
import { buildHubNav } from '@/lib/nav';
import { HubShell } from './HubShell';

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
    aria-hidden="true"
  >
    IN
  </span>
);

export function SiteShell({ children }: { readonly children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <HubShell
      nav={buildHubNav()}
      brandIcon={BRAND_ICON}
      footer={{
        brandName: 'Oriz Invest',
        tagline:
          'Plain-language investing and personal finance guides for India, with global comparisons. Education only: no tips, no paid rankings.',
        columns: [
          {
            title: 'This hub',
            items: [
              { title: 'Invest home', href: '/' },
              { title: 'All posts', href: '/posts/' },
              { title: 'Glossary', href: '/glossary/' },
            ],
          },
          {
            title: 'Oriz',
            items: [
              { title: 'All blogs', href: 'https://oriz.in/blog/' },
              { title: 'Free tools', href: 'https://oriz.in/tools/' },
              { title: 'Privacy policy', href: 'https://oriz.in/privacy/' },
              { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-invest' },
            ],
          },
        ],
        bottom: (
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              © {year} Oriz by Chirag Singhal. Not investment advice. The author is not a SEBI-registered
              investment adviser.
            </span>
            <ConsentSettingsButton />
          </span>
        ),
      }}
    >
      {children}
    </HubShell>
  );
}
