# zhixing

Notes on local-first software and personal agents. https://w1nterdec.github.io

Astro static site on GitHub Pages. Homepage is an article stream (full text, newest first); sidebar has recent posts, archives, and categories.

## Adding a post

One Markdown file in `src/content/writing/`:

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

Push to `main`; GitHub Actions builds and deploys. Sidebar counts, archives, category and tag pages, RSS, and sitemap are generated from the posts.
