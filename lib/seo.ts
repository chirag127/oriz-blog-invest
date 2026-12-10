// SEO configuration and JSON-LD builders powered by @chirag127/seo.
import {
  articleJsonLd,
  type BreadcrumbItem,
  breadcrumbListJsonLd,
  buildMetadata,
  type FaqItem,
  faqPageJsonLd,
  type JsonLdObject,
  type PageInput,
  type SiteConfig,
  webSiteJsonLd,
} from '@chirag127/seo';
import type { Metadata } from 'next';
import { HUB } from './taxonomy';

export const SITE: SiteConfig = {
  name: HUB.name,
  url: HUB.url,
  tagline: HUB.tagline,
  description: HUB.description,
  locale: 'en_IN',
  defaultOgImage: 'og-default.png',
  twitterHandle: '@oriz_in',
  icons: {
    icon: [{ url: `${HUB.basePath}/favicon.svg`, type: 'image/svg+xml' }],
  },
  manifest: false,
};

export function siteMetadata(): Metadata {
  return buildMetadata({ site: SITE });
}

export function pageMetadata(page: PageInput): Metadata {
  return buildMetadata({ site: SITE, page });
}

export function canonicalUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return new URL(clean, SITE.url).href;
}

export function homeJsonLd(): JsonLdObject[] {
  return [
    webSiteJsonLd({
      name: HUB.name,
      url: HUB.url,
      description: HUB.description,
      inLanguage: 'en-IN',
    }),
    breadcrumbListJsonLd([
      { name: 'Oriz', url: 'https://oriz.in/' },
      { name: 'Blog', url: 'https://oriz.in/blog/' },
      { name: HUB.title, url: HUB.url },
    ]),
  ];
}

export function breadcrumbsJsonLd(items: readonly BreadcrumbItem[]): JsonLdObject {
  return breadcrumbListJsonLd(items, SITE.url);
}

export interface PostJsonLdInput {
  readonly title: string;
  readonly description: string;
  readonly slug: string;
  readonly published: string;
  readonly updated: string;
  readonly author: string;
  readonly breadcrumbs: readonly BreadcrumbItem[];
  readonly faq?: readonly FaqItem[];
}

export function postJsonLd(input: PostJsonLdInput): JsonLdObject[] {
  const url = canonicalUrl(`${input.slug}/`);
  const nodes: JsonLdObject[] = [
    articleJsonLd({
      headline: input.title,
      description: input.description,
      url,
      datePublished: input.published,
      dateModified: input.updated,
      authorName: input.author,
      publisherName: 'Oriz',
      image: canonicalUrl('og-default.png'),
    }),
    breadcrumbListJsonLd(input.breadcrumbs, SITE.url),
  ];
  if (input.faq && input.faq.length > 0) {
    nodes.push(faqPageJsonLd(input.faq));
  }
  return nodes;
}
