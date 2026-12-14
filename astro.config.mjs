import { defineConfig } from 'astro/config';

const base = '/draft-blog';

function jalurMarkdown() {
  return function kunjungi(node) {
    const url = node.url;
    if (url?.startsWith('/') && !url.startsWith('//') && url !== base && !url.startsWith(`${base}/`)) {
      node.url = `${base}${url}`;
    }
    node.children?.forEach(kunjungi);
  };
}

export default defineConfig({
  site: 'https://randikaaja1.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [jalurMarkdown],
  },
});
