---
type: Reference
description: How the tax hub site is built - Next.js 16 static export with Fumadocs MDX, the oriz-kit shell, one catch-all route, build-time glossary and related posts, Pagefind, and an assets-only Cloudflare Worker.
tags: [architecture, nextjs, fumadocs, cloudflare, pagefind]
generated:
  by: claude
  at: 2026-12-11
---

# Architecture

## Stack

- Next.js 16.5.1 App Router, `output: 'export'`, `trailingSlash: true`, `basePath: '/blog/tax'`. Built with webpack (`next build --webpack`).
- MDX through `fumadocs-mdx` 16.1.1 (macro API). `lib/collections.ts` declares the `posts` collection with `defineDocs({ dir: 'content' })`; the loader turns it into static imports at build time. `source.config.ts` holds global MDX options.
- `fumadocs-ui` 16.20.4 for MDX parts (headings, tables, Callout, code, InlineTOC) and `fumadocs-core/toc` for the right-hand TOC. The Fumadocs layouts are not used.
- Shell: `@chirag127/layout` 0.2.0 (kit header with global oriz.in sections and settings gear to `https://oriz.in/settings/`, left sidebar that collapses to a 56 px rail and peeks a 256 px overlay on hover or focus, phone drawer, footer, Ctrl+K Pagefind search). Nothing is sticky. Delete `.next` before a build after a kit upgrade, or stale CSS can break the rail.
- `@chirag127/seo` (metadata, Article, BreadcrumbList, FAQPage, WebSite JSON-LD, sitemap), `@chirag127/consent`, `@chirag127/ads`. All four are vendored tarballs in `vendor/` (file: dependencies) until they are on npm. The build reads no sibling folder, so it works anywhere, including at `hubs/oriz-blog-tax` inside `chirag127/oriz-guides`.

## Routes

| URL under `/blog/tax/` | Source |
| --- | --- |
| `/` | `app/page.tsx` (pillars, topics, latest) |
| `/glossary/` | `app/glossary/page.tsx` |
| `/<slug>/` | post, through `app/[...path]/page.tsx` |
| `/<category>/`, `/<category>/page/<n>/` | category listing, 12 per page |
| `/<category>/<sub>/`, `.../page/<n>/` | subcategory listing |
| `/sitemap.xml` | `app/sitemap.ts` |

- `lib/routes.ts` maps catch-all segments to a view. Category slugs and `glossary`, `page`, `pagefind` are reserved; a unit test fails if a post uses one.
- `lib/taxonomy.ts` is the single source for 7 categories and 51 subcategories. The frontmatter schema (`lib/schema.ts`) rejects a post whose subcategory is not under its category, and the content test checks that the folder matches.
- robots.txt is served by the oriz.in root site, not here.

## Build-time features (no runtime AI)

- TL;DR: the `tldr` frontmatter field, shown as "In short".
- Related posts and the pillar link: `lib/related.ts` (shared subcategory 3, category 1, each shared tag 2).
- Glossary: `lib/remark-glossary.ts` wraps the first use of each term in `<Term>`; `components/mdx/Term.tsx` uses a native `popover` (no JS).
- Mermaid code blocks become `<Mermaid chart>` (`remarkMdxMermaid`); mermaid is imported only when the diagram nears the viewport.
- `<Chart spec>`: recharts loads with `next/dynamic` on scroll; the data table is in the HTML.
- FAQPage JSON-LD only from the optional `faq` frontmatter list, which is rendered on the page.

## Ads and consent

- `AdsProvider` with `autoAds={false}`, so AdSense loads only when an `AdSlot` nears the viewport. `PostView` renders no slot when `sensitive: true`. No AI output exists on blog pages.
- Ads, analytics IDs and the slot ID come from `NEXT_PUBLIC_*` env vars at build time. None are set yet, so the current build has no ads and only the cookieless beacon if its token is set.

## Output and hosting

- `scripts/postbuild.ts` flattens Next 16 RSC segment folders (`__next.x/__PAGE__.txt` to `__next.x.__PAGE__.txt`), as in oriz-documents. Without it, client prefetches 404.
- Pagefind indexes `out/` into `out/pagefind/`; only `data-pagefind-body` (posts, glossary) is indexed. `HubShell` sets `baseUrl: '/blog/tax/'`.
- `wrangler.jsonc`: Worker `oriz-blog-tax`, assets only (no `main`), `assets.base_path: '/blog/tax'`, `not_found_handling: '404-page'`, `workers_dev: true`, no routes. The oriz.in routes are added in the Finalize stage.
- `scripts/check-files.ts` fails the build above 19,000 files (Workers limit 20,000). `scripts/check-budget.ts` fails a page above 300 KB gzip first-load JS.
