import { AdsProvider, adsInitScript } from '@chirag127/ads';
import { Analytics, ConsentBanner, ConsentSettingsButton } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { HubShell } from '@/components/shell/HubShell';
import { footerColumns, hubNav } from '@/lib/nav';
import { siteMetadata } from '@/lib/seo';
import { HUB } from '@/lib/taxonomy';
import './globals.css';

export const metadata = siteMetadata();

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

const NAV = hubNav();

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: hides reserved ad slots when ads are off on this device */}
        <script dangerouslySetInnerHTML={{ __html: adsInitScript }} />
        <Analytics
          cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}
          ga4Id={process.env.NEXT_PUBLIC_GA4_ID}
          clarityId={process.env.NEXT_PUBLIC_CLARITY_ID}
          posthog={
            process.env.NEXT_PUBLIC_POSTHOG_KEY && process.env.NEXT_PUBLIC_POSTHOG_HOST
              ? { key: process.env.NEXT_PUBLIC_POSTHOG_KEY, host: process.env.NEXT_PUBLIC_POSTHOG_HOST }
              : undefined
          }
        />
      </head>
      <body className="min-h-svh antialiased">
        {/* autoAds off: the script loads only when a slot is near the viewport, so pages without a slot
            (sensitive posts, AI output) never load AdSense. */}
        <AdsProvider
          enabled={process.env.NEXT_PUBLIC_ADS_ENABLED}
          client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
          autoAds={false}
        >
          <HubShell
            nav={NAV}
            footer={{
              brandName: HUB.name,
              tagline: HUB.tagline,
              columns: footerColumns(),
              bottom: (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span>
                    © {year} Oriz by {HUB.author}. General information, not tax advice.
                  </span>
                  <ConsentSettingsButton className="underline underline-offset-4">
                    Privacy choices
                  </ConsentSettingsButton>
                </div>
              ),
            }}
          >
            {children}
          </HubShell>
        </AdsProvider>
        <ConsentBanner privacyHref="https://oriz.in/legal/privacy/" />
      </body>
    </html>
  );
}
