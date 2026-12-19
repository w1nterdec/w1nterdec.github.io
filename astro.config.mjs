// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://w1nterdec.github.io',
  base: '/',
  build: {
    // 单文件 CSS 直接内联进 HTML，零额外请求
    inlineStylesheets: 'always',
  },
});
