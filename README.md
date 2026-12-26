# zhixing

个人博客，写 local-first 软件与个人 agent。线上地址 https://w1nterdec.github.io

Astro 静态站，GitHub Pages 托管，零成本免维护。框架取陶哲轩 What's new 的极简路子：首页是全文文章流（最新在前），侧边栏只有 Recent / Archives / Categories，不加修饰，内容优先。

## 目录

### 文章

- **[src/content/writing/](src/content/writing/)** — 全部文章，一篇一个 Markdown 文件。frontmatter 里的 genre × domains 决定分类页，tags 决定标签页，侧边栏计数、归档、RSS、sitemap 全部由文章自动生成。

### 站点结构

- **[src/layouts/](src/layouts/)** — 页面骨架，文章页与首页共用同一外壳。
- **[src/pages/](src/pages/)** — 首页、About、分类 / 归档 / 标签路由、RSS。
- **[src/styles/](src/styles/)** — 全站样式，白底黑字、一种链接色、衬线标题无衬线正文。
- **[public/](public/)** — robots、llms.txt 等静态文件。

## 如何加文章

在 `src/content/writing/` 新建一个 Markdown 文件：

```yaml
---
title: "..."
date: 2026-12-21
description: "..."
genre: expository   # expository / paper / update / question / talk
domains: [local-first]  # LLM / agents / local-first / sleep / health / tools
tags: [guimian]
---
```

## 部署

推到 `main` 分支，GitHub Actions 自动构建并部署到 GitHub Pages，约一分钟上线。无需服务器，无需手动构建。
