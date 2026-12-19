---
title: "Three lives of a small blog"
date: 2026-12-19
description: "From an AstroPaper site on a VPS, to an archived folder, to zero-cost static hosting on GitHub Pages — and why restraint won."
tags: ["blog", "devlog"]
themes: ["devlog", "local-first"]
featured: true
---

This blog is on its third life, and it is barely three months old. Each version taught me the same lesson from a different angle: the less a site needs, the longer it lives.

## First life: a VPS and good intentions

The first version was an AstroPaper-based site running on my own VPS, behind Nginx, with a custom domain and a deploy pipeline I was quietly proud of. It looked great. It also came with a server to patch, certificates to renew, a CMS experiment that added login flows and split repositories, and a growing list of small ways for publishing to break — including one memorable evening when a merged post failed to build over an image path.

None of that was the point. I wanted to write; I was maintaining infrastructure instead.

## The archive

On **December 14, 2026**, I closed that site and archived it. The files and certificates were backed up and checksum-verified, the domain was left to rest, and for a few days the blog simply did not exist. That pause was useful. It separated two questions I had been tangling together: *do I want a blog?* (yes) and *do I want to run a server for it?* (no).

## Second life: zero-cost static

On **December 19, 2026**, the blog came back as pure static files on GitHub Pages: Astro builds the site, GitHub Actions deploys it, and a `git push` is the entire publishing flow. No server, no database, no certificate renewals, no monthly bill. The old posts that mattered were migrated; the theme demo content was left behind in the archive where it belongs.

For the design, I borrowed the restraint of [Eugene Yan's site](https://eugeneyan.com/) — a single column, serif body text, marker highlights — since recoloured to a w1nter ice blue, because the identity layer should be mine, not borrowed, sections that are just lists with honest one-line descriptions. The best personal sites in the AI world are almost all this plain, and that plainness is the point: the credibility is in the content density, not the decoration. I also switched the whole site to English, since most of what I read and build on is in English anyway.

## The rule now

The blog follows the same rule as my other projects: if it can stay local, it doesn't go to the cloud; if it can be restrained, it doesn't get bloated. A few KB of JavaScript for search and themes, system fonts, no tracking, no account. Infrastructure I never have to think about, so the thinking can go into the posts.

Third time is hopefully the quiet one.
