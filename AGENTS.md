# Oriz Tax blog hub: agent instructions

Tax guides at `oriz.in/blog/tax/`. Read `okf/index.md` first.

## Stack

- Next.js 16.5.1 static export, `basePath: '/blog/tax'`, webpack build. Fumadocs MDX (macro API in `lib/collections.ts`).
- Shell, SEO, consent and ads from oriz-kit tarballs in `vendor/` (file: dependencies).
- Cloudflare Worker `oriz-blog-tax`, assets only, `assets.base_path: '/blog/tax'`. workers.dev only; Finalize adds oriz.in routes.

## Commands

`pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm check:budget`. Details in `okf/commands.md`.

## Rules

- Posts live at `content/<category>/<subcategory>/<slug>.mdx`; the category tree is `lib/taxonomy.ts`. The frontmatter contract is `lib/schema.ts` and `okf/decisions.md`.
- No runtime AI on blog pages. TL;DR, related posts and glossary are build time.
- Posts with `sensitive: true` render no ad slot.
- Heavy libraries (recharts, mermaid) load only with dynamic `import()`. JS budget 300 KB gzip per page.
- Output must stay under 19,000 files (`scripts/check-files.ts`).
- Never create `log.md`. Never mark notes deprecated: rewrite or delete them.
