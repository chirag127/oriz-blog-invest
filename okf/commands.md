---
type: Reference
description: Commands for the tax hub site and their healthy output.
tags: [commands, ci, deploy]
generated:
  by: claude
  at: 2026-12-11
---

# Commands

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Install | `pnpm install` | `Done in ... using pnpm v12.28.0` |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint | `pnpm lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  5 passed (5)` |
| Build | `pnpm build` | `File count OK: N files in out/ (limit 19000).` |
| JS budget | `pnpm check:budget` | `Budget OK (limit 300 KB gzip per page, N pages, max N KB)` |
| Preview | `PORT=4323 pnpm preview` | serves `out/` at `http://127.0.0.1:4323/blog/tax/` |
| Deploy | `pnpm deploy` | `https://oriz-blog-tax.<account>.workers.dev` |

- `pnpm build` runs `next build --webpack`, `scripts/postbuild.ts`, Pagefind and `scripts/check-files.ts`.
- CI (`.github/workflows/ci.yml`) runs install, typecheck, lint, test, build and budget on push and PR.
- Deploy (`.github/workflows/deploy.yml`) runs on push to `main` and needs repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- On workers.dev the site lives at `/blog/tax/` because of `assets.base_path`; the bare root returns 404.
- `.gitattributes` forces LF. Without it, a fresh clone on Windows with `core.autocrlf=true` checks out CRLF and `pnpm lint` (Biome format) fails on every file.
- A raw `<` followed by `=` or a digit in MDX prose or tables breaks the MDX compiler. Write `≤` or `&lt;=`. Inside code blocks and mermaid it is fine.
