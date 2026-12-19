# zhixing — 个人博客

Astro 纯静态，GitHub Actions 构建部署到 GitHub Pages（w1nterdec.github.io）。
克制低资源：零客户端 JS、系统字体栈、单文件 CSS 内联、无图片依赖。
版式：单栏窄版心，自我介绍 + Latest / 精选 / Explore by theme / Projects 分节列表（借鉴 eugeneyan.com 结构）。

## 本地开发

```bash
npm install
npm run dev
```

## 写文章

在 `src/content/writing/` 下新建 `.md`，frontmatter：

```yaml
---
title: "标题"
date: 2026-12-19
description: "一句话摘要（可选，进 RSS）"
tags: ["随笔"]            # 可选，生成 /tags/<tag>/ 页
themes: ["devlog"]       # llm / local-first / agent / devlog，见 src/data/site.ts
featured: false          # true 进首页「精选」
draft: false
---
```

push 到 main 后 Actions 自动构建部署。仓库名须为 `w1nterdec.github.io`，
且 Settings → Pages → Source 选 **GitHub Actions**。

## TODO

- [ ] 首页介绍补学校 / 专业（`src/pages/index.astro`）
- [x] 页脚邮箱换真实地址（已从旧博客关于页迁入 `src/data/site.ts`）
- [ ] FortressLife、OpenNutriTracker 二开换仓库直达链接（`src/pages/index.astro`）
- [ ] `hello.md`（guimian 一文）扩写为完整正文；旧博客文章已迁入 `hello-w1nter.md`
