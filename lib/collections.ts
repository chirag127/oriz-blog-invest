// The MDX collection. fumadocs-mdx's macro loader replaces this call at build time with static imports of
// every file under content/. Keep this module free of anything except the collection.
import { defineDocs } from 'fumadocs-mdx/macro';
import { postSchema } from './schema';

export const posts = defineDocs({
  dir: 'content',
  docs: {
    async: false,
    schema: postSchema,
  },
});
