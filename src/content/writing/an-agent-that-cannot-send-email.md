---
title: "An agent that cannot send email"
date: 2026-12-21
description: "Lumen, my personal agent, has no send endpoint — mail is draft-only by construction. On approval levels, memory that is never written silently, and what trading capability for trust actually costs."
genre: expository
domains: [agents, local-first]
tags: ["Lumen", "approvals"]
---

A status anchor before anything else: Lumen is built but **not yet deployed** — backend and frontend exist and were verified against a local snapshot, and the real deployment (Docker Compose stack, real model calls, a real mailbox) is still ahead; the end of this post lists exactly what is unverified. What follows is therefore a design claim, not a field report.

Most agent demos lead with what the agent *can* do. When I built [Lumen](https://github.com/w1nterdec/lumen), my personal agent designed to be self-hosted, the decision I keep coming back to is something it cannot do: **it cannot send email.** Not "it asks first." Not "it is configured not to." There is no `POST /mail/send` endpoint, and there is no `mail.send` tool anywhere in the planner, the engine, or the connectors. If you ask Lumen to send a message, it plans a draft instead. The draft waits for a human to read it and send it from somewhere else.

Removing capability instead of policing it is the pattern; it shows up in the rest of the design too. Lumen is also the loosest layer in my [local-first spectrum](/writing/local-first-is-a-spectrum/): the records are designed to stay on my server; the inference is not.

## Draft-only mail

Lumen can read mail over IMAP and write drafts into its own database. Sending was excluded at the product level, which means it is excluded at every level below that: the planner's allow-list rejects `mail.send` as a forbidden action, so even a model that hallucinates the step cannot execute it. A test asserts the route does not exist.

Why so absolute? Because email is the classic irreversible, identity-bearing action. A wrong file write can be undone — Lumen's undo is real: files go to a recycle bin, calendar changes restore from snapshots. A sent email cannot be unsent, and it speaks in my name. The capability I actually need from an agent is the drafting: reading the thread, writing the reply, putting it in front of me. The last click adds almost no effort and removes the entire category of accident.

## Approvals in four levels

Everything else the agent does is sorted into approval levels:

- **L0** — reads run directly. Looking is not acting.
- **L1** — writes ask first, but an "always allow" grant can be bound to the exact connector + action + target triple, so routine actions stop nagging. Grants are revocable from history.
- **L2** — asks every time, with a before/after diff on the card.
- **L3** — asks every time *plus* a second confirmation, and can never be set to "always allow."

Cards show the complete picture — action, target, parameters, diff, whether it is revocable and for how long, and what rejecting does. They expire after 24 hours; approving an expired card cancels the task rather than executing stale intent. Rejecting suspends the task, and if I choose "remember rejection," that is stored as a visible memory so the same action auto-suspends next time instead of asking again.

## Memory that is never written silently

An agent that quietly accumulates beliefs about you is an agent you cannot audit. So Lumen does not write long-term memories from chat on its own. Memories come from me, or from an explicit visible flow like the remembered rejection above — and every memory the agent could use is listed in one place, editable and deletable, including the rejection records. Retrieval is deliberately simple keyword overlap with a recency bonus; irrelevant memories are excluded from context rather than dumped in.

The same rule applies when things are missing. With no model key configured, the chat endpoint answers `503 model service not configured` — it never invents a reply. Usage numbers come only from recorded calls. Unconnected connectors answer 503 instead of showing fake data. An agent that fabricates when it is blind will eventually fabricate when it is not.

## Leaving is a feature

Trust also means being able to walk away. `GET /me/export` downloads everything — conversations, tasks, approvals, memories, files, todos, calendar, drafts, schedules, notes, usage — as JSON, and never includes credentials. `DELETE /me` requires typing your own email as confirmation, then removes every row and file; the old tokens stop working because the user is gone. One audit row survives, holding only a hash of the email, so the deletion itself stays traceable.

## What the restrictions cost

None of this is free. Draft-only mail means a human still touches every message — fine for me, useless for anyone who wanted full automation. Approval cards interrupt flow, and the L1 grant system is complexity I have to maintain so that the interruptions stay rare enough to take seriously. Refusing silent memory writes means the agent feels less magical; it knows only what I told it to know. The 503-instead-of-fabricating rule means the system visibly fails where a demo would smoothly improvise.

I think that trade is the whole point. Capability is easy to add later; trust, once spent on a sent email I did not approve or a memory I never agreed to, does not come back. Restrictions that are structural — a missing endpoint, a forbidden action, a visible memory list — keep working on the days I am not paying attention. Promises in a settings page do not.

## What is not verified yet

The same standard applies to the agent's own status. The verification behind everything above is a local snapshot from **December 1, 2026**: the test suite and live end-to-end runs passed against SQLite with a stub model server, because the sandbox had no Docker and no model key. Not yet done: running the real Docker Compose stack with PostgreSQL and Redis, real OpenRouter calls for chat and planning, connecting a real mailbox, and a week of internal testing on a real device with no data loss. Lumen is not deployed for anyone, has no users to report, and I will not invent numbers for it. The design is the claim of this post; the deployment is still ahead of me.
