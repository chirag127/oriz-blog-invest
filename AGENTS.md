# Oriz Invest: agent instructions

India-first investing and personal finance blog hub served under `oriz.in/blog/invest/`.
Read `okf/index.md` first for content rules, frontmatter contract, migration status and site commands.

## Stack

- Next.js 16.5.1 App Router with `output: 'export'`, `basePath: '/blog/invest'`, `trailingSlash: true`.
- Shell from vendored `@chirag127/layout`, `@chirag127/seo`, `@chirag127/consent`, `@chirag127/ads` (`vendor/`).
- Right-sidebar on-page TOC via `fumadocs-core/toc`, plus a zero-JS in-content TOC.
- MDX compiled at build time (`@mdx-js/mdx`, `remark-gfm`, `rehype-slug`, custom Mermaid + glossary remark plugins).
- Lazy-loaded Recharts (`Chart`) and Mermaid (`Mermaid`) on viewport entry; Pagefind search built in `scripts/postbuild.ts`.
- Static-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path: "/blog/invest"`, `not_found_handling: "404-page"`, file count limit `< 19,000`).

## Commands

| Job | Command |
| --- | --- |
| Type-check | `pnpm typecheck` |
| Lint and format | `pnpm lint` (`pnpm format` to fix) |
| Unit tests | `pnpm test` |
| Build + Pagefind + file-count check | `pnpm build` |
| JS budget (300 KB gzip/page) | `pnpm check:budget` |
| Local preview | `pnpm preview` |
| Deploy | `pnpm deploy` |

## Rules

- No runtime AI calls. TL;DR, related posts and glossary popovers are deterministic build-time output.
- Ads stay off on posts with frontmatter `sensitive: true` and on any AI output.
- Never name or recommend specific funds, stocks, brokers or platforms (YMYL rule in `okf/decisions.md`).
- Keep output under 19,000 files and first-load JS at or under 300 KB gzip per page.
- Deploy only to `workers.dev` here; `oriz.in` routes are managed centrally.
