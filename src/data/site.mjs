/**
 * 全站唯一的域名来源。
 *
 * 换域名只改 SITE_HOST 这一行，再重跑 `node scripts/gen-og-cover.mjs` 即可。
 * - astro.config.mjs 从这里取 `SITE` 填 `site` 和 og:image 绝对地址；
 * - scripts/gen-og-cover.mjs 从这里取 `SITE_HOST` 印到分享卡片图上；
 * - rss / robots 直接读 Astro 派生的 site（context.site / import.meta.env.SITE），
 *   源头同样来自 astro.config 里的 `site`，所以仍是这一个文件说了算。
 */
export const SITE_HOST = 'zhujunbin.bond';
export const SITE = `https://${SITE_HOST}`;
