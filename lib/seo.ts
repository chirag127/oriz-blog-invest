import type { SiteConfig } from '@chirag127/seo';
import { BASE_PATH } from './taxonomy';

export const SITE_URL = 'https://oriz.in/blog/invest/';

export const SITE: SiteConfig = {
  name: 'Oriz Invest',
  url: SITE_URL,
  tagline: 'India-first investing and personal finance guides with global comparisons.',
  description:
    'Plain-language, primary-sourced investing and personal finance guides for India (with global comparisons). No tips, no paid rankings.',
  locale: 'en_IN',
  defaultOgImage: 'og-default.svg',
  twitterHandle: '@oriz_in',
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }],
  },
  manifest: false,
};

export function hubAbsoluteUrl(subpath = ''): string {
  const clean = subpath.replace(/^\/+/, '');
  const url = new URL(clean, SITE_URL);
  if (!url.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(url.pathname)) {
    url.pathname = `${url.pathname}/`;
  }
  return url.href;
}
