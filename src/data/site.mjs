/**
 * 全站唯一的域名来源。
 *
 * 换域名不用改代码，按优先级取：
 *   1. 外部环境变量 SITE_HOST（Vercel 后台 Environment Variables，或 shell 里 export）
 *   2. 项目根目录 .env 里的 SITE_HOST（本地开发用，由下面的 loadEnvFile 读进 process.env）
 *   3. 兜底默认值（本文件最后一行）
 *
 * loadEnvFile 不会覆盖已存在的变量，所以「外部环境变量 > .env」天然成立；
 * 没有 .env 时它抛 ENOENT，这里吞掉即可。
 */
if (typeof process.loadEnvFile === 'function') {
  try {
    // 读 cwd 下的 .env：astro dev/build 与 node scripts/gen-og-cover.mjs 都在项目根目录跑
    process.loadEnvFile();
  } catch {
    // 没有 .env 文件时忽略
  }
}

export const SITE_HOST = process.env.SITE_HOST || 'zhujunbin.bond';
export const SITE = `https://${SITE_HOST}`;
