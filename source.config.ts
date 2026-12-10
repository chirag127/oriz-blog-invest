// Global MDX options for fumadocs-mdx. Collections are declared in lib/collections.ts (macro API).
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { defineConfig } from 'fumadocs-mdx/config';
import { remarkGlossary } from './lib/remark-glossary';

export default defineConfig({
  mdxOptions: {
    // Mermaid code blocks become <Mermaid chart="..." />; the glossary runs after the default plugins.
    remarkPlugins: (plugins) => [remarkMdxMermaid, ...plugins, remarkGlossary],
  },
});
