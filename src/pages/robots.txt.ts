import type { APIRoute } from 'astro';

/**
 * /robots.txt —— 从 site 派生出 sitemap 地址，不再硬编码域名。
 * 域名只写在 src/data/site.mjs，这里读 import.meta.env.SITE（Astro 由 config.site 注入）。
 */
export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap-index.xml\n`;
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
