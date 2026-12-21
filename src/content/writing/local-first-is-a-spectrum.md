---
title: "Local-first is a spectrum, not a switch"
date: 2026-12-21
description: "Three of my projects sit at three different points on the local-first spectrum — fully offline, on-device with one user-triggered AI exit, and designed to be self-hosted with inference that leaves. What each layer costs, and where the data actually goes."
genre: expository
domains: [local-first, agents]
tags: ["FortressLife", "guimian", "Lumen"]
---

"Local-first" gets used as if it were a yes-or-no property. Building three projects that all claim the label taught me it is a spectrum — and that the honest question is never *is it local-first?* but *where does the data go, and what did that choice cost?*

My three projects sit at three different points. This post walks the spectrum from the strictest end to the loosest.

## Layer one: data that cannot leave — FortressLife

[FortressLife](https://github.com/w1nterdec/FortressLife) is a health habit app: you log real daily behavior, and six body zones (sleep, exercise, diet, eyes, oral health, mind) turn into six trees whose health reflects the log. It is the strictest thing I have built:

- The Android Manifest does not declare the `INTERNET` permission at all. The app *cannot* open a network connection — this is enforced by the operating system, not by my good intentions.
- A build-time gate (`verifyOffline`) fails the build if a network dependency or a URL literal sneaks into the source, and a static-scan test checks again.
- There is no account and no login. The only permissions requested are `VIBRATE` and `POST_NOTIFICATIONS` — and, again, no `INTERNET`.
- Backup and restore go through Android's Storage Access Framework: you pick a file, the app writes or reads it. No storage permission, no cloud.

The cost of this layer is real. No sync means the data lives on one phone; lose the phone without an exported backup and the history is gone. No server means no remote content updates and no cross-device anything. Every feature has to fit inside what a single offline app can compute.

There is a footnote that makes the layer interesting: I *did* build a backend for FortressLife — accounts, versioned save sync, server-side game logic, gentle push rules. It is finished and tested, and the app does not use it. Wiring it in would require the `INTERNET` permission and a login screen, which would break the red line the app was built on. So the backend sits there, unconnected, waiting for a decision I have not made. Building the thing and choosing not to switch it on turned out to be two separate acts.

## Layer two: data that stays on the device, with one disclosed exit — guimian

[guimian](/writing/guimian-sleep-coach/) is my CBT-I sleep coach ([code](https://github.com/w1nterdec/guimian)). The sleep diary stays on the phone, and the core titration logic is a few dozen lines of pure functions that run offline and unit-test easily.

This layer is one step looser than FortressLife in spirit. The diary itself does not leave the phone, and the core advice — adjusting a sleep window week by week — is small, well-understood math that runs entirely on-device, offline, with no model involved. There is exactly one disclosed exit: only when the user has configured their own API key and actively triggers an AI review is a statistical summary of recent nights (not the diary itself) sent to the LLM provider that user chose. Nothing is sent in the background, and the app is fully useful if that button is never pressed. The cost of this layer is a ceiling: anything that needs a large model, a shared dataset, or heavy computation cannot be offered by default — it can only be borrowed, explicitly, through that one exit. What you get in return is that the most sensitive data I own does not have to cross a network boundary to be useful, and crosses it only as a summary, only on request.

## Layer three: designed for my server, someone else's inference — Lumen

[Lumen](https://github.com/w1nterdec/lumen) is a personal agent, and it breaks the pattern on purpose. It is designed to run self-hosted — FastAPI, PostgreSQL, Redis, and Caddy in Docker Compose on a single machine, no cloud — so conversations, tasks, memories, files, and notes would live in a database I control, while model calls are designed to go out to OpenRouter. The prompts would leave; the records would stay. To be precise about status: Lumen is not yet deployed. What exists is a built backend and frontend verified against a local snapshot (December 1, 2026; SQLite with a stub model server) — the real Docker Compose stack, real OpenRouter calls, and a real mailbox are still ahead, as [its own post spells out](/writing/an-agent-that-cannot-send-email/). This layer describes the design, not a running service.

In short: *self-hosted storage, rented inference* — the design behind [its draft-only mail and approval levels](/writing/an-agent-that-cannot-send-email/). The cost of this layer is the mirror image of layer one. The design gains a capable model I could never run on a phone, and pays for it by sending the content of each request to a third party, plus the operational burden of running a server at all — backups, migrations, a usage cap so a runaway loop cannot spend without limit. In exchange, everything the agent *remembers* is designed to stay in my database, exportable and deletable by me.

## What the spectrum is for

The point of naming three layers is that each project gets the strictest layer its job allows. A habit log needs no network, so it gets none — enforced by the OS, not promised in a privacy policy. A sleep diary needs small, well-understood math, so it runs on-device. An agent needs a frontier model, so in Lumen's design inference would leave, but storage and memory would not.

The direction I am building toward is a personal data loop: sleep, habits, nutrition, and writing feeding an agent that runs my schedule and daily life rather than merely pushing information at me — with the data staying on devices I own. I want to be precise about the status of that sentence: it is a direction, not a description. The pieces exist as separate projects; they are not integrated, and the loop does not close yet. The spectrum is how I think about each piece while I build toward it — for every new feature, ask which layer it truly needs, and refuse to let it drift one layer looser than that.
