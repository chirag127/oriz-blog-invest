---
okf_version: "0.3"
title: Oriz blog tax hub knowledge
description: Content layout, frontmatter contract, migration ledger and decisions for the tax hub of the oriz.in blog (oriz.in/blog/tax/).
license: "MIT"
---

# Oriz blog tax hub knowledge

- [Decisions](decisions.md): taxonomy, layout, frontmatter fields, MDX components the shell must provide, YMYL rules, section-number policy and the migration rules.
- `../content/<category>/<subcategory>/<slug>.mdx`: the posts. Post URLs are flat, `/blog/<slug>/`, from the `slug` field.
- `../migration.json`: every old item that belongs to this hub, with `migrated`, `merged` or `pending` status.
