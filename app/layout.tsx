import { Analytics, ConsentBanner } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { AdsGate } from '@/components/shell/AdsGate';
import { SiteShell } from '@/components/shell/SiteShell';
import { getAllPosts } from '@/lib/content';
import { postHref } from '@/lib/routes';
import { SITE } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = buildMetadata({ site: SITE });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const sensitivePaths = getAllPosts()
    .filter((post) => post.sensitive)
    .map((post) => postHref(post.slug));

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script from oriz-kit prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Analytics cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN} />
      </head>
      <body className="min-h-svh antialiased">
        <AdsGate sensitivePaths={sensitivePaths}>
          <SiteShell>{children}</SiteShell>
        </AdsGate>
        <ConsentBanner privacyHref="https://oriz.in/privacy/" />
      </body>
    </html>
  );
}
