---
okf_version: "0.3"
title: Oriz blog tax hub knowledge
description: Site architecture, commands, content layout, frontmatter contract, migration ledger and decisions for the tax hub of the oriz.in blog (oriz.in/blog/tax/).
license: "MIT"
---

# Oriz blog tax hub knowledge

- Repository `chirag127/oriz-blog-tax`, the submodule `hubs/oriz-blog-tax` in the blog umbrella `chirag127/oriz-guides`, which is the `guides/` submodule of the top umbrella `chirag127/oriz-root`. Shared blog assets live in `oriz-guides`.

- [Architecture](architecture.md): Next.js static export, Fumadocs MDX, kit shell, routes, build-time features, ads, hosting.
- [Commands](commands.md): install, check, build, budget, preview, deploy.
- [Decisions](decisions.md): taxonomy, layout, frontmatter fields, MDX components, YMYL rules, section-number policy and the migration rules.
- `../content/<category>/<subcategory>/<slug>.mdx`: the posts. Post URLs are flat, `/blog/tax/<slug>/`, from the `slug` field.
- `../migration.json`: every old item that belongs to this hub, with `migrated`, `merged` or `pending` status.
