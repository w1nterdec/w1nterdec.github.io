# w1nterdec.github.io

Personal site of zhixing — junior in Information and Computing Science in
Wuhan, building toward a personal agent. One static page plus three posts,
hosted on GitHub Pages. No server, no trackers, no account.

## Current shape

- **Single-page index** (`src/pages/index.astro`): identity, Profile
  (Short/Long toggle, `#profile`), Education, Selected Projects, Writing,
  Skills, and Now, with a sticky winter illustration in the right rail on
  desktop. On mobile the illustration moves after Writing.
- **Three posts** in `src/content/writing/`, rendered at `/writing/<slug>/`.
- **Old routes are redirect stubs**, not pages: `/about/` and `/readme/`
  go to `/#profile`, `/projects/` and `/how-i-can-help/` and `/themes/`
  to `/#projects`, `/writing/`, `/tag/` and `/tags/` to `/#writing`,
  `/now/` to `/#now`, `/subscribe/` to `/rss.xml`, `/speaking/` and
  `/start-here/` to `/`. `/writing/hello/` redirects to the guimian post.
- **Machine-readable surfaces**: `/rss.xml`, `/sitemap.xml` (home + posts
  only), `/llms.txt`, `/robots.txt`, `site.webmanifest`, and JSON-LD
  (`Person` at `https://w1nterdec.github.io/#person`).
- System fonts only, one CSS file, and a few lines of inline JS for the
  profile toggle. There are no themes, no search UI, and no font switcher.

## Data model

`src/data/site.ts` is the single source for projects, Now, identity, and
contact. Each project carries `selected`, `order`, `homeDesc`, and
`homeStatus`; the homepage and `llms.txt` render the same
`selectedProjects` ordering. OpenNutriTracker fork and ai-master-decision
are deliberately not Selected. The Now heading month is generated from
`now.updated` — edit both together when refreshing.

## Tombstones (kept on purpose)

Publishing uses snapshot pushes, which cannot delete remote files, so
removed features leave honest tombstones instead of pretending to be gone:

- `src/scripts/site.js` — empty comment; the old theme/search/font script
  is gone and nothing imports it.
- `src/components/SubscribeCard.astro`, `src/components/TagCloud.astro` —
  empty components.
- `src/pages/search-index.json.ts` — no search UI exists; the endpoint
  returns the current canonical map (home + three posts).
- `src/content/writing/hello.md` — draft stub for the renamed guimian post.
- Theme slugs in `site.ts` exist only so `/themes/<slug>/` redirect stubs
  keep building.

Local deletion of any of these would not remove the remote copy; that
needs a manual delete in the GitHub web UI.

## Writing a post

Add a Markdown file under `src/content/writing/`:

```yaml
---
title: "Title"
date: 2026-12-21
updated: 2026-12-21        # optional; set when revising
description: "One-line summary (required; feeds meta and RSS)"
tags: ["devlog"]
themes: ["devlog"]
featured: false
draft: false
---
```

## Develop and deploy

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

Pushing to `main` triggers GitHub Actions (Node 22, `npm ci`,
`npm run build`) and deploys to GitHub Pages. The workflow file itself
cannot be changed through the snapshot push path (no Workflows
permission); edit it in the GitHub web UI if needed.

## License

Code is shared for reference; post content is the author's — please link
back when quoting.
