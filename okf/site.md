---
type: Reference
description: How the invest hub site shell is built, routed, checked and deployed (Next.js static export on a static-only Cloudflare Worker).
tags: [site, nextjs, cloudflare, pagefind, commands]
generated:
  by: claude
  at: 2026-12-11
---

# Site shell

## Stack

- Next.js 16.5.1, `output: 'export'`, `basePath: '/blog/invest'`, `trailingSlash: true`, webpack build.
- Kit packages vendored as tarballs in `vendor/` (`@chirag127/layout`, `seo`, `consent`, `ads`). To update, copy new tarballs from the `.tarballs/` folder of `chirag127/oriz-kit` (mounted at `kit/` in `chirag127/oriz-root`) and run `pnpm install`.
- Repo location: `chirag127/oriz-blog-invest` is a submodule at `hubs/oriz-blog-invest/` in the blog umbrella `chirag127/oriz-guides`, which is mounted at `guides/` in `chirag127/oriz-root`. Nothing in the build reads paths outside this repo.
- MDX is compiled on the server at build time in `lib/mdx.ts` (`@mdx-js/mdx` evaluate, `remark-gfm`, `rehype-slug`, plus two local remark plugins: Mermaid fences to `<Mermaid>`, first use of each glossary term to `<GlossaryTerm>`).
- Frontmatter is validated with valibot in `lib/content.ts`. The build fails on a duplicate slug, an unknown category or subcategory, or a slug that collides with a category or reserved route.

## Layout

- Header and left sidebar come from `@chirag127/layout` (not sticky). Left sidebar = the 8 categories and their subcategories with post counts (`lib/nav.ts`).
- Right sidebar = on-page TOC with `fumadocs-core/toc` active-heading tracking (`components/blog/RightToc.tsx`), shown from 1280px. An in-content TOC (`<details>`, no JS) is on every post.
- Fumadocs UI layouts are not used: the kit shell already provides header, sidebar and theme. Only `fumadocs-core/toc` is used. (Claude decision 2026-12-11, to keep one shell look across oriz.in.)

## Routes (inside `/blog/invest`)

| Path | Page |
| --- | --- |
| `/` | Hub home: pillars, categories, latest posts |
| `/<slug>/` | A post, or a category listing (same segment; slugs never collide) |
| `/<category>/<sub>/` | Subcategory listing |
| `/<category>/page/<n>/`, `/<category>/<sub>/page/<n>/`, `/posts/page/<n>/` | Pagination, 12 posts a page |
| `/posts/` | All posts |
| `/glossary/` | Glossary |

- Full post URL: `https://oriz.in/blog/invest/<slug>/`. Links written as `/blog/<slug>/` in MDX are rewritten to this hub when the slug exists here (`lib/routes.ts`). Other `/...` links become absolute `https://oriz.in/...` links.
- When a listing has no extra pages, the static export still needs one param, so a noindex `page/1/` placeholder is generated.

## Build-time features (no runtime AI)

- TL;DR box from frontmatter `tldr`. Related posts: same subcategory +4, same category +3, shared tag +2 each, pillar +1.
- Glossary popovers use the native `popover` attribute (no JS). Terms live in `lib/glossary.ts`.
- JSON-LD per post: Article, BreadcrumbList, and FAQPage when a `## Frequently asked questions` section has bold questions.
- Charts (recharts) and Mermaid load with dynamic `import()` only when they scroll near the viewport. Each chart also has a data table.
- Pagefind indexes `[data-pagefind-body]` (post bodies) in `scripts/postbuild.ts`. The kit search palette loads `/blog/invest/pagefind/pagefind.js` on first open.

## Ads and consent

- `components/shell/AdsGate.tsx` turns ads fully off (no AdSense script) on posts with `sensitive: true`. The blog has no AI output.
- Ads need `NEXT_PUBLIC_ADS_ENABLED`, `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT_INPAGE` at build time. None are set yet, so no ads render.
- Cloudflare Web Analytics loads when `NEXT_PUBLIC_CF_BEACON_TOKEN` is set at build time (not set yet).

## Commands

| Job | Command | Healthy output |
| --- | --- | --- |
| Type-check | `pnpm typecheck` | exit 0 |
| Lint | `pnpm lint` | `No fixes applied.` |
| Unit tests | `pnpm test` | `Tests  9 passed` |
| Build | `pnpm build` | `postbuild: file count OK (limit 19000).` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| Preview | `PORT=<free port> pnpm preview` | serves `http://127.0.0.1:<port>/blog/invest/` |
| Deploy | `pnpm deploy` | workers.dev URL |

## Hosting

- `wrangler.jsonc`: Worker `oriz-blog-invest`, assets only (no `main`), `assets.base_path: "/blog/invest"`, `not_found_handling: "404-page"`, `workers_dev: true`, no routes. The oriz.in routes are added centrally later.
- GitHub Actions: `ci.yml` (typecheck, lint, test, build, budget) and `deploy.yml` (same checks, then `wrangler deploy`) with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- File budget: the build fails above 19,000 output files (Workers allow 20,000 per version).
