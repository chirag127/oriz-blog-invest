import type { NavGroup, SiteNav } from '@chirag127/layout';
import { getCategoryCounts, getSubcategoryCounts } from './content';
import { CATEGORIES } from './taxonomy';

/** Builds the left sidebar navigation from the hub taxonomy and post counts at build time. */
export function buildHubNav(): SiteNav {
  const catCounts = getCategoryCounts();
  const subCounts = getSubcategoryCounts();

  const groups: NavGroup[] = CATEGORIES.map((category) => {
    const count = catCounts.get(category.slug) ?? 0;
    return {
      title: category.shortTitle,
      defaultOpen: count > 0,
      hub: {
        title: `All ${category.shortTitle}`,
        href: `/${category.slug}/`,
        badge: count > 0 ? String(count) : undefined,
      },
      items: category.subcategories.map((sub) => {
        const subCount = subCounts.get(`${category.slug}/${sub.slug}`) ?? 0;
        return {
          title: sub.title,
          href: `/${category.slug}/${sub.slug}/`,
          badge: subCount > 0 ? String(subCount) : undefined,
        };
      }),
    };
  });

  return {
    label: 'Invest hub categories',
    items: [
      { title: 'Invest hub', href: '/' },
      { title: 'All posts', href: '/posts/' },
    ],
    groups,
    bottomItems: [
      { title: 'Glossary', href: '/glossary/' },
      { title: 'All Oriz blogs', href: 'https://oriz.in/blog/' },
    ],
  };
}
