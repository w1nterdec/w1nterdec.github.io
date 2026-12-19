// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://w1nterdec.github.io',
  base: '/',
  build: {
    // CSS 外置为单个可缓存文件，避免每页重复内联约 17 KB 样式
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // JS 同样外置为可缓存文件：默认 4 KB 内联阈值会把站点脚本
      // （约 4 KB）内联进每一页，关掉内联让它走 hashed 外部文件
      assetsInlineLimit: 0,
    },
  },
});
