---
title: "Five lives of a small blog"
date: 2026-12-19
updated: 2026-12-21
description: "A timeline of this blog: a VPS site, then four forms in three days on GitHub Pages, ending in the minimalist framework that is current now."
genre: update
domains: [tools]
tags: ["blog", "devlog"]
---

This blog has had five forms in a few months. The timeline below is the short version; the hosting decision and the design decision turned out to be separate problems.

| Date | Form | Why it ended | What it left behind |
| --- | --- | --- | --- |
| Until 2026-12-14 | AstroPaper-based site on my own VPS, behind Nginx, on a custom domain, with a CMS experiment on top | Publishing meant patching a server, renewing certificates, and debugging deploy failures — maintenance had replaced writing | An archived, checksum-verified backup, and a small set of posts worth migrating; theme demo content was dropped |
| 2026-12-19 | Relaunched on GitHub Pages (Astro + GitHub Actions), design replicated from eugeneyan.com, whole site in English | Two days later I wanted it simpler, closer to a resume | Zero-cost static hosting and a `git push` publishing flow; no server, database, or certificate to maintain |
| 2026-12-21 | Single-page index replicated from leerob.com: profile, projects, and writing on one page | The replication felt rough, and a page about me was not a place to write | A clearer sense of what belonged on an About page instead of a single page |
| 2026-12-21 | Personalized version of that page: minimalist academic-resume style | Still not the long-term blog I wanted — effort was going into presentation, not posts | The decision to keep identity and projects on the About page and strip the rest |
| 2026-12-21 (current) | Minimalist framework modeled on Terence Tao's *What's new*: header and navigation, full-text article stream, sidebar with recent posts, archives, and categories | — | The current site. The framework is settled; what remains is writing |

## What the moves cost

The VPS version cost upkeep: every post went through infrastructure I had to keep alive, and at least one merged post failed to build over an image path. Archiving it on December 14 meant a few days with no blog at all, plus backup and domain cleanup that produced nothing readable.

The GitHub Pages moves cost time instead of money. Four forms in three days (December 19–21) meant hours spent replicating and then un-replicating other people's sites, while the post count barely moved. The current site also carries a small maintenance tail from those moves: a set of stub redirects for old routes, plus one redirect for a renamed post slug, so earlier URLs land somewhere sensible instead of returning 404.

## What is still unresolved

The framework question is closed; the content question is not. There is no posting schedule, and I do not yet know what rhythm study and project work will actually sustain — weekly notes, or a post only when something is finished enough to explain. The next few months of posts, not another redesign, will answer that.
