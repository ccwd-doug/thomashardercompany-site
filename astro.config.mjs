import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/** Old WordPress addresses → new ones. Written to dist/_redirects as real 301s (see cloudflareRedirects). */
const redirects = {
  // Pages that were published on the old site without any body content
  '/resume/': '/meet-the-experts/',
  '/portfolio/': '/portfolio-items/',
  '/wells-project/': '/portfolio_category/wells/',
  '/water-resource-management-project/': '/portfolio_category/water-resource-manegement/',
  '/artificial-recharge-project/': '/portfolio_category/managed-recharge/',
  '/groundwater-models-project/': '/portfolio_category/groundwater-models/',
  '/groundwater-quality-project/': '/portfolio_category/groundwater-quality/',
};

function cloudflareRedirects() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('_redirects', dir);
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() : '';
        const lines = ['', '# Generated at build time from `redirects` in astro.config.mjs'];
        for (const [from, to] of Object.entries(redirects)) {
          lines.push(`${from}  ${to}  301`, `${from.slice(0, -1)}  ${to}  301`);
        }
        fs.writeFileSync(file, `${existing}\n${lines.join('\n')}\n`);
      },
    },
  };
}

const noindex = ['/thank-you/', '/search/', '/404/'];

export default defineConfig({
  site: 'https://thomashardercompany.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects,
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !noindex.includes(new URL(page).pathname) && !(new URL(page).pathname in redirects) }),
    cloudflareRedirects(),
  ],
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
