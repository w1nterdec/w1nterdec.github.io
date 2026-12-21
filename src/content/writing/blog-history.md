---
title: "Three lives of a small blog"
date: 2026-12-19
updated: 2026-12-21
description: "From an AstroPaper site on a VPS, to an archived folder, to zero-cost static hosting on GitHub Pages — and why restraint won."
tags: ["blog", "devlog"]
themes: ["devlog", "local-first"]
featured: true
---

This blog has had three lives in about three months: a VPS site, a zero-cost static site, and the current single-page index.

## First life: a VPS and good intentions

The first version was an AstroPaper-based site running on my own VPS, behind Nginx, with a custom domain and a deploy pipeline I was quietly proud of. It looked great. It also came with a server to patch, certificates to renew, a CMS experiment that added login flows and split repositories, and a growing list of small ways for publishing to break — including one memorable evening when a merged post failed to build over an image path.

None of that was the point. I wanted to write; I was maintaining infrastructure instead.

## The archive

On **December 14, 2026**, I closed that site and archived it. The files and certificates were backed up and checksum-verified, the domain was left to rest, and for a few days the blog simply did not exist. That pause was useful. It separated two questions I had been tangling together: *do I want a blog?* (yes) and *do I want to run a server for it?* (no).

## Second life: zero-cost static

On **December 19, 2026**, the blog came back as pure static files on GitHub Pages: Astro builds the site, GitHub Actions deploys it, and a `git push` is the entire publishing flow. No server, no database, no certificate renewals, no monthly bill. The old posts that mattered were migrated; the theme demo content was left behind in the archive where it belongs.

The design was a single column with serif body text and dated rows, in English throughout.

## Third life: one page

On **December 21, 2026**, the site became a single-page index: profile, education, selected projects, writing, skills, and now on one page, with the old routes kept as redirects to its sections. A few KB of JavaScript run one profile toggle; fonts are system fonts; there is no tracking and no account.

The current version is one static page plus three posts, hosted on GitHub Pages.
