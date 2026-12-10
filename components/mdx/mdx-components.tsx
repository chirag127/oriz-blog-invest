import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { getAllPostSlugs } from '@/lib/content';
import { resolveContentHref } from '@/lib/routes';
import { Callout } from './Callout';
import { Chart } from './Chart';
import { GlossaryTerm } from './GlossaryTerm';
import { Mermaid } from './Mermaid';
import { ToolLink } from './ToolLink';

function Heading({
  level,
  id,
  children,
  ...rest
}: ComponentPropsWithoutRef<'h2'> & { readonly level: 2 | 3 | 4 }) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className="group scroll-mt-4" {...rest}>
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label="Link to this section"
          className="ml-2 font-normal text-muted-foreground opacity-0 no-underline transition-opacity hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
        >
          #
        </a>
      )}
    </Tag>
  );
}

function TableWrapper({ children, ...rest }: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="table-wrap my-6 rounded-lg border">
      <table className="w-full" {...rest}>
        {children}
      </table>
    </div>
  );
}

// Server component: runs at build time, so it can read the post list (cached in lib/content.ts).
function MdxLink({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>): ReactNode {
  const resolved = resolveContentHref(href, getAllPostSlugs());
  if (resolved.kind === 'internal') {
    return (
      <Link href={resolved.href} {...rest}>
        {children}
      </Link>
    );
  }
  if (resolved.kind === 'external') {
    return (
      <a href={resolved.href} rel="noopener noreferrer" target="_blank" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={resolved.href} {...rest}>
      {children}
    </a>
  );
}

function H2(props: ComponentPropsWithoutRef<'h2'>) {
  return <Heading level={2} {...props} />;
}

function H3(props: ComponentPropsWithoutRef<'h3'>) {
  return <Heading level={3} {...props} />;
}

function H4(props: ComponentPropsWithoutRef<'h4'>) {
  return <Heading level={4} {...props} />;
}

export const MDX_COMPONENTS: Record<string, unknown> = {
  Callout,
  Chart,
  ToolLink,
  Mermaid,
  GlossaryTerm,
  a: MdxLink,
  table: TableWrapper,
  h2: H2,
  h3: H3,
  h4: H4,
};
