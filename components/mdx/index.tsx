import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Chart } from './Chart';
import { Mermaid } from './Mermaid';
import { NotAdvice } from './NotAdvice';
import { Term } from './Term';
import { ToolLink } from './ToolLink';

/** Components available in every post: Fumadocs defaults (headings, tables, Callout, code) plus the hub's own. */
export const mdxComponents: MDXComponents = {
  ...defaultMdxComponents,
  Chart,
  Mermaid,
  NotAdvice,
  Term,
  ToolLink,
};
