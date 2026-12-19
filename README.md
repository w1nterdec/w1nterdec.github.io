<div align="center">

# w1nterdec.github.io

**zhixing 的个人博客 —— 零服务器、零追踪，克制地写，慢慢长**

![Astro](https://img.shields.io/badge/Astro-5-FF5D01?logo=astro&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white) ![Static](https://img.shields.io/badge/100%25%20Static-2E7D32) ![No Trackers](https://img.shields.io/badge/Trackers-0-5aa9d6)

纯静态 · 三主题 · Ctrl+K 搜索 · RSS · llms.txt

[功能](#功能) · [目录结构](#目录结构) · [核心技术](#核心技术) · [快速开始](#快速开始) · [写文章](#写文章) · [部署](#部署) · [展望](#展望)

</div>

---

信息与计算科学大三在读，业余做独立开发。这个博客是长期记录的地方：写构建过程与判断，不追热点。眼下它记录 LLM 应用、local-first 软件和个人 Agent 的摸索；往远看，它想陪着一个方向慢慢长 —— 让 Agent 真正跑起日程、日常与娱乐，而不只是推信息；让睡眠、健康、营养、写作这组小工具在设备上连成个人数据闭环。版式借鉴 eugeneyan.com 的克制单栏结构，身份层是自己的：**w1nter 冰蓝 marker**、雪花标识、一条 local-first 原则 —— 能留在设备上的，不上云；能静态生成的，不养服务器。

> **零服务器。** 全站构建为纯静态文件，托管在 GitHub Pages，push 到 `main` 后 GitHub Actions 自动构建部署。没有数据库、没有评论系统、没有统计脚本，访客不被追踪。

## 功能

- **克制版式**：单栏窄版心（约 736px），衬线正文 + 无衬线标题 + 等宽元信息，系统字体栈，零 webfont 请求；CSS/JS 外置为 hashed 文件供浏览器缓存，HTML 只留极小主题预置脚本。
- **冰蓝 marker**：链接高亮是近全字高、不规则边缘的荧光笔涂抹，Light / Paper / Dark 三主题分别校准；波浪分隔线、引用边框、favicon、搜索选中项同色系。
- **三主题**：Light / Paper（奶油纸面）/ Dark（冷炭灰），选择存 localStorage，刷新不闪烁。
- **Ctrl+K 搜索**：静态索引全站页面与文章，键盘上下选择、回车跳转；页脚有快捷键提示。
- **字体切换**：文章页 Aa 按钮在 Serif / Sans / Mono 间切换正文字体。
- **完整页面集**：Writing / Themes / Tag / Projects / About / Speaking / Start here / Subscribe / Readme / How I can help / Now，外加样式化 404。
- **订阅与机器可读**：RSS（`/rss.xml`）、sitemap、robots.txt、`/llms.txt`（给 LLM 读的站点摘要）。
- **文章页细节**：居中标题、粘性目录（TOC）、文末引用（BibTeX）/ 邮件分享 / 复制链接 / 继续阅读。
- **极小 JS**：全站约 7.6KB 外置脚本（gzip 约 2.8KB，主题、搜索、字体切换），无第三方请求；About 头像为内嵌 data URI（360px，2 倍显示尺寸）。
- **打印与清单**：文章打印自动隐藏导航/页脚/搜索/订阅卡，黑白友好并展开外链 URL；带 `site.webmanifest` 与随主题变化的 theme-color。

## 目录结构

```
blog-academic/
├── src/
│   ├── content/writing/       文章 Markdown（frontmatter 见「写文章」）
│   ├── content.config.ts      内容集合 schema（title/date/tags/themes/…）
│   ├── data/site.ts           全站单一数据源：项目、主题、联系方式、Now
│   ├── layouts/Base.astro     页眉 / 页脚 / 主题 / Ctrl+K 搜索浮层
│   ├── components/            SubscribeCard、TagCloud
│   ├── pages/                 首页、writing、themes、tag、about、projects、
│   │                          speaking、start-here、subscribe、readme、
│   │                          how-i-can-help、now、404、rss.xml、sitemap、llms.txt
│   └── styles/global.css      全部样式：三主题变量、marker、排版层级
├── public/                    robots.txt、images（雪花标识、文章封面 SVG）
├── astro.config.mjs           site 地址 + CSS/JS 外置缓存配置
└── package.json               唯一依赖：astro
```

## 核心技术

| 技术 | 体现 |
|---|---|
| Astro 5 | 内容集合管理文章，构建输出纯静态 HTML，`dist/` 约 310KB、30 页 |
| 零框架 CSS | 原生 CSS 变量驱动三主题，`inlineStylesheets: 'never'` 外置为 hashed 文件缓存 |
| 极小 JS | 主题切换、Ctrl+K 静态搜索、Aa 字体切换，外置 hashed 文件，无第三方脚本 |
| GitHub Actions + Pages | push `main` 自动构建部署，约 1 分钟上线，零成本免维护 |
| 系统字体栈 | 衬线 / 无衬线 / 等宽全走系统字体，零 webfont 下载 |

## 性能预算（2026-12-19 实测）

| 指标 | 预算 | 实测 |
|---|---|---|
| 首页 HTML | ≤ 20KB | 13.3KB（gzip 4.3KB） |
| 文章页 HTML | ≤ 20KB | 约 12.7–14.3KB（gzip 约 4.2KB） |
| 全站 CSS（单文件，hashed 缓存） | ≤ 32KB | 24.2KB（gzip 5.7KB） |
| 全站 JS（单文件，hashed 缓存） | ≤ 12KB | 7.6KB（gzip 2.8KB） |
| 最大页 About（含内嵌头像） | ≤ 40KB | 27.7KB（gzip 16.3KB） |
| 每页请求 | ≤ 4 | HTML + CSS + JS（+ manifest 按需） |
| 第三方请求 / webfont | 0 | 0（系统字体栈） |

缓存：GitHub Pages 不可控响应头，靠 hashed CSS/JS 文件名让浏览器长缓存、HTML 短缓存自动更新。
**不做 service worker**：全站仅约 310KB、离线价值低；SW 有陈旧缓存风险，且当前 snapshot 推送无法删除已上线文件，SW 一旦出问题难以回滚——克制优先。

## 快速开始

```bash
npm install
npm run dev       # 本地开发，http://localhost:4321
npm run build     # 构建到 dist/
npm run preview   # 本地预览构建产物
```

环境：Node 22（与 Actions 一致）。唯一依赖是 `astro`，`npm install` 一次装完。

## 写文章

在 `src/content/writing/` 下新建 `.md`，frontmatter：

```yaml
---
title: "标题"
date: 2026-12-19
description: "一句话摘要（必填，进 meta、RSS 与搜索索引）"
tags: ["随笔"]              # 可选，生成 /tag/<tag>/ 页
themes: ["devlog"]         # llm / local-first / agent / devlog，见 src/data/site.ts
featured: false            # true 进首页精选
draft: false               # true 不发布
---
```

正文用普通 Markdown。项目、主题、Now 等站点数据改 `src/data/site.ts` 一处，全站同步。写完 push 到 `main`，Actions 自动部署。

## 部署

- 仓库名须为 `w1nterdec.github.io`，Settings → Pages → Source 选 **GitHub Actions**。
- `.github/workflows/deploy.yml`：checkout → Node 22 → `npm ci && npm run build` → upload-pages-artifact → deploy-pages。
- 注意：Muse GitHub App 无 Workflows 权限，workflow 文件的修改需在 GitHub 网页端手动编辑；普通内容推送不受影响。

## 展望

这个站不打算长成门户，它的方向是**陪跑**：

- **内容生长**：文章还少（3 篇），Themes 里有 0 篇主题，Speaking 为空 —— 这是时间问题。写法不变：构建过程与判断优先，devlog 与学习笔记并行，慢，但每篇都算数。
- **个人数据闭环的一环**：博客与 guimian（睡眠）、FortressLife（健康养成）、营养方向的本地工具、Lumen（个人 Agent）是同一组 local-first 小工具；写作记录判断，工具沉淀数据，数据不出设备。远期希望它们互相喂养，而不是各活各的。
- **Agent 工程的公开笔记本**：从微调 / RAG / 评估的实验，走向能落地的应用与 Agent 工程；重要决策用证据说话，过程写在这里。
- **克制的取舍不变**：评论暂不启用（utterances 需第三方脚本，与零追踪冲突）；邮件订阅无服务商，Subscribe 页只提供 RSS + 邮箱，不做假表单。等有不违背原则的方案，再加。
- **小清理**：旧目录 `src/pages/tags/` 为历史遗留，需在网页端删除（snapshot 推送不能删文件）。

## License

代码供参考学习；文章内容版权归作者所有，转载请注明出处并链接原文。
