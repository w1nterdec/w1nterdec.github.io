// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://w1nterdec.github.io',
  base: '/',
  build: {
    // CSS 外置为单个可缓存文件，避免每页重复内联约 17 KB 样式
    inlineStylesheets: 'never',
  },
});
