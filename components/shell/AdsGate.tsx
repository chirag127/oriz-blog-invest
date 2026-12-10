'use client';

import { AdsProvider } from '@chirag127/ads';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface AdsGateProps {
  /** Paths (inside the basePath, with a trailing slash) of posts marked `sensitive: true`. */
  readonly sensitivePaths: readonly string[];
  readonly children: ReactNode;
}

function normalize(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

/**
 * Global ads switch. Ads are turned off entirely (no AdSense script, no Auto ads) on posts whose
 * frontmatter says `sensitive: true`. The blog has no AI output, so there is nothing else to exclude.
 */
export function AdsGate({ sensitivePaths, children }: AdsGateProps) {
  const pathname = normalize(usePathname() ?? '/');
  const off = sensitivePaths.includes(pathname);
  return (
    <AdsProvider
      enabled={off ? false : process.env.NEXT_PUBLIC_ADS_ENABLED}
      client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
    >
      {children}
    </AdsProvider>
  );
}
