import { buildMetadata } from '@chirag127/seo';
import type { Metadata } from 'next';
import { SITE } from './seo';

export interface PageMetaInput {
  readonly title: string;
  readonly description: string;
  /** Path inside the hub, without a leading slash ('' is the hub home, 'mutual-funds/' a category). */
  readonly path: string;
  readonly noindex?: boolean;
  readonly article?: {
    readonly published: string;
    readonly modified: string;
    readonly author: string;
    readonly tags: readonly string[];
  };
}

export function pageMetadata(input: PageMetaInput): Metadata {
  return buildMetadata({
    site: SITE,
    page: {
      title: input.title,
      description: input.description,
      path: input.path,
      noindex: input.noindex,
      type: input.article ? 'article' : 'website',
      publishedTime: input.article?.published,
      modifiedTime: input.article?.modified,
      authors: input.article ? [input.article.author] : undefined,
      keywords: input.article?.tags,
    },
  });
}
