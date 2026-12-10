// Sidebar, footer and breadcrumb data, built on the server from lib/taxonomy.ts.
import type { Crumb, FooterColumn, NavGroup, SiteNav } from '@chirag127/layout';
import { categoryHref, postHref, subcategoryHref } from './routes';
import { CATEGORIES, getCategory, getSubcategory, HUB } from './taxonomy';

export function hubNav(): SiteNav {
  const groups: NavGroup[] = CATEGORIES.map((category) => ({
    title: category.short,
    hub: { title: `All ${category.short.toLowerCase()}`, href: categoryHref(category.slug) },
    items: category.subcategories.map((sub) => ({
      title: sub.title,
      href: subcategoryHref(category.slug, sub.slug),
    })),
  }));
  return {
    label: 'Tax topics',
    items: [{ title: 'Tax home', href: '/' }],
    groups,
    bottomItems: [
      { title: 'Glossary', href: '/glossary/' },
      { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
    ],
  };
}

export function footerColumns(): FooterColumn[] {
  return [
    {
      title: 'Tax topics',
      items: CATEGORIES.slice(0, 4).map((category) => ({
        title: category.short,
        href: categoryHref(category.slug),
      })),
    },
    {
      title: 'More topics',
      items: CATEGORIES.slice(4).map((category) => ({
        title: category.short,
        href: categoryHref(category.slug),
      })),
    },
    {
      title: 'Oriz',
      items: [
        { title: 'Glossary', href: '/glossary/' },
        { title: 'Free money tools', href: 'https://oriz.in/money/' },
        { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
        { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-tax' },
      ],
    },
  ];
}

const ROOT_CRUMBS: readonly Crumb[] = [
  { title: 'Oriz', href: 'https://oriz.in/' },
  { title: 'Blog', href: 'https://oriz.in/blog/' },
];

/** Crumbs from the hub down. The last crumb has no link. */
export function crumbsFor(options: {
  category?: string;
  subcategory?: string;
  post?: { slug: string; title: string };
}): Crumb[] {
  const crumbs: Crumb[] = [...ROOT_CRUMBS];
  const { category, subcategory, post } = options;
  const atHub = category === undefined;
  crumbs.push(atHub ? { title: HUB.title } : { title: HUB.title, href: '/' });
  const cat = category ? getCategory(category) : undefined;
  if (cat) {
    const last = subcategory === undefined && post === undefined;
    crumbs.push(last ? { title: cat.short } : { title: cat.short, href: categoryHref(cat.slug) });
  }
  const sub = category && subcategory ? getSubcategory(category, subcategory) : undefined;
  if (cat && sub) {
    crumbs.push(
      post === undefined
        ? { title: sub.title }
        : { title: sub.title, href: subcategoryHref(cat.slug, sub.slug) },
    );
  }
  if (post) crumbs.push({ title: post.title });
  return crumbs;
}

/** Same trail as absolute URLs for BreadcrumbList JSON-LD. */
export function crumbsJsonLd(crumbs: readonly Crumb[], current: string): { name: string; url: string }[] {
  return crumbs.map((crumb) => {
    const href = crumb.href ?? current;
    const url = href.startsWith('http') ? href : new URL(href.replace(/^\//, ''), HUB.url).href;
    return { name: crumb.title, url };
  });
}

export { postHref };
