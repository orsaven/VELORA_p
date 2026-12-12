import { defineConfig } from 'vite';

const heroImage = './images/clinical-hero.webp';

const firstPaintStyles = {
  name: 'velora-first-paint-styles',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      return html.replace(/<link rel="stylesheet" crossorigin href="[^"]*?(assets\/index-[^"]+\.css)">/g, (tag, path) => {
        const css = bundle?.[path]?.source;
        if (typeof css !== 'string' || /url\(|<\/style/i.test(css)) return tag;
        return `<style>${css}</style>`;
      });
    },
  },
};

export default defineConfig(({ command }) => {
  if (command !== 'build') return {};
  const siteUrl = process.env.VELORA_SITE_URL;
  if (!siteUrl) return { plugins: [firstPaintStyles] };

  const base = new URL(siteUrl);
  if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
    throw new Error('VELORA_SITE_URL must be an HTTP(S) site URL without credentials, a query, or a fragment.');
  }
  if (!base.pathname.endsWith('/')) base.pathname += '/';

  const absoluteHeroImage = new URL(heroImage, base).href.replaceAll('&', '&amp;');
  return {
    plugins: [firstPaintStyles, {
      name: 'velora-open-graph',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(/<meta\b[^>]*>/gi, (tag) => {
            if (!/\bproperty\s*=\s*["']og:image["']/i.test(tag)) return tag;
            return tag.replace(`content="${heroImage}"`, `content="${absoluteHeroImage}"`);
          });
        },
      },
    }],
  };
});
