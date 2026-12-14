import { defineConfig } from 'astro/config';

const base = '/draft-blog';

function jalurMediaMarkdown() {
  return function kunjungi(node) {
    // Pages CMS menyimpan media Markdown dengan jalur /images/.
    if (node.url?.startsWith('/images/')) node.url = `${base}${node.url}`;
    node.children?.forEach(kunjungi);
  };
}

export default defineConfig({
  site: 'https://randikaaja1.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [jalurMediaMarkdown],
  },
});
