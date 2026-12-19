// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://w1nterdec.github.io',
  base: '/',
  redirects: {
    // Renamed slug (2026-12-19): the guimian post moved from /writing/hello/.
    // Static output, so this emits a meta-refresh page at the old path.
    '/writing/hello/': '/writing/guimian-sleep-coach/',
  },
  build: {
    // CSS 外置为单个可缓存文件，避免每页重复内联整份样式
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // JS 同样外置为可缓存文件：关掉默认内联阈值，让站点脚本
      // 走 hashed 外部文件，而不是内联进每一页
      assetsInlineLimit: 0,
    },
  },
});
