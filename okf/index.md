---
okf_version: "0.3"
title: Oriz invest blog knowledge
description: Content layout, frontmatter contract, migration status and editorial decisions for the invest blog hub (oriz.in/blog/invest/).
license: "MIT"
---

# Oriz invest blog knowledge

- [Decisions](decisions.md): hub scope, content layout, frontmatter fields, MDX components, YMYL rules, migration rules and open questions.

## Where things live

- Posts: `content/<category>/<subcategory>/<slug>.mdx`. Post URLs are flat: `/blog/<slug>/` from the `slug` field.
- Migration ledger: `migration.json` (one row per old item, with `status` migrated, merged or pending).
- The site shell (Next.js static export) is built in a later stage in this same repo.
