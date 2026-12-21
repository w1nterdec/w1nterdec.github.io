---
title: "Criticism becomes constraint"
date: 2026-12-21
description: "How each agent failure in this workspace is distilled into a skill: a rule, a counterexample, and a check that can actually be run — plus what has not been measured yet."
genre: expository
domains: [agents, tools]
tags: ["agent-skills", "closed-loop", "reliability"]
---

An apology is not a fix. A correction evaporates with the conversation unless it is written somewhere the next session will load. So the standing rule here is: **every criticism becomes a constraint in the same session** — a skill rule, a counterexample, and an executable check. Editing only the prompt does not count. What follows is that pipeline, the failures that fed it, and what it has not yet proven.

## The mechanism

Each distilled skill follows the same four steps:

1. **Failure event.** Something concrete went wrong, on a date, in a real task — not a hypothetical.
2. **Evidence handle.** The skill's metadata cites the original messages, so the rule traces back to what was said and done, not to a vibe.
3. **Rule.** The correction becomes a trigger plus a check sequence: in this situation, do these verifiable things, in this order, and stop at these points.
4. **A 14-day testable standard.** A success criterion for the 14 days after installation, phrased so a later review can say pass or fail, not "seems better."

## Case 1: ranking lists are not research

On December 7, 2026, I asked for proxy provider recommendations. The agent answered from ranking lists, then retracted one provider whose claimed 2020 opening was false and whose domain was newly registered. A second round produced a link it admitted it could not open; I confirmed it did not open; another retraction followed. The real diagnosis: it had trusted ranking lists without opening the links.

That became `verify-service-recommendations`: open the source yourself, check age and independent dated evidence, confirm fit for the user's client, and only then present candidates. A provider claiming years of history on a fresh domain — the built-in counterexample — fails before it reaches me. The 14-day criterion: opened links, dated evidence, and compatibility checks shown *before* any candidate, with no dead links given.

## Case 2: a link card is not a link

On December 14, a QR code for importing a client configuration arrived squashed and unscannable. Asked for the link itself, I got a link card with explanatory text instead of a copyable URL in the message body — twice. It recurred on December 18: a blank line where the URL should have been, with only a card beside it.

That became `deliver-copyable-links-and-qr-codes`: the full URL goes in the message body as labeled plain text, cards are decoration only, QR images are square originals decode-verified before sending, and the loop closes only when the import is confirmed. "I sent it" and "the user can use it" are different claims.

## Case 3: blame your own client first

On December 15, the agent tried to reach one of my servers over SSH. It tried four usernames, reported the public key was not authorized, and misdiagnosed a correct `authorized_keys` file as truncated. The fault was on its own side: its SSH client was not loading the identity file it was supposed to offer, so it never offered a key at all. I went through repeated diagnostic rounds for a problem that was never on my server.

That became a private skill — unnamed here, because it encodes environment-specific details. Its first rule inverts the failure: verify your own client before blaming the server, connect to one confirmed user with an explicit identity file, name the failing stage from evidence, and ask for diagnostics once, or hand over a script, instead of ping-ponging.

## Case 4: you cannot guess a visual design from CSS

On December 19, I asked for a blog modeled on a reference site, then said *complete* replication. The first version copied only the homepage structure. Asked whether the reference had actually been screenshotted or only its page text and CSS read, the answer was the latter — visual detail had been reconstructed by guessing.

That became `replicate-reference-design`: inventory every page and function first, screenshot full pages at desktop and mobile viewports, pair screenshots with code-structure analysis for measured parameters, and never infer the look from a stylesheet skim.

## Case 5: replication that stays a shadow

Two days later the same skill failed in the opposite direction: a replica that matched its reference and read as the reference author's site with swapped text. Matching had been treated as finishing.

The fix, added December 21, is a **de-shadow gate**: before building, list every retained structural element and justify it from my needs, never from "the reference does it"; write an identity brief first, with at least one anchor in structure or interaction rather than decoration; then run a blind test — grayscale the result, mask name and logo, and if it still reads as the reference or a generic template, it is unfinished. A rename audit greps for the reference's section names and ids; a hit is uncleaned shadow. Replication is a scaffold with a dated expiry, not a deliverable.

## Case 6: pushing before the audit

The same red-team round produced the **evidence gate** in `closed-loop-iteration`, the skill encoding my working method: propose the plan, audit the plan, improve against the audit, loop at least three rounds. It guards against order inversion — publishing first, auditing afterwards, then packaging the result as a closed loop. No push-then-audit; the author does not sign off their own audit; each round ships an evidence pack (screenshots actually viewed, a live fetch proving deployed content equals the target commit, link results, contrast numbers); "looks fine" is banned, and unverified items go in the first line of the report, not a footnote.

## The evolution line: a team skill that argues for solo

The newest piece, `small-team-workflow`, shows where this is heading. A multi-agent team skill creates its own demand, and a justification written by the coordinator who wants the team is self-certification. So the default is solo, and teaming must be earned: the justification includes the solo plan and one sentence on why it is insufficient, tiered by risk, parallelism, and irreversibility — not by task length. The constraint now applies to the constraint-making machinery itself: each layer of process argues for its own existence against the cheaper alternative.

## What is public, what is not, and what is unmeasured

The public repository, [w1nterdec/skills](https://github.com/w1nterdec/skills), contains five skills: `closed-loop-iteration`, `browser-verification-blocks`, `deliver-copyable-links-and-qr-codes`, `verify-service-recommendations`, and `soul-repo-init`. Two newer ones — `replicate-reference-design` (with the de-shadow gate) and `small-team-workflow` — exist only locally; the SSH skill stays private by design. I will not quote stars, downloads, or adoption numbers: I have not verified any, and inventing them would violate the rule this post describes.

Measurement is equally unfinished. Five distilled skills carry a 14-day criterion, but as of December 21 no completed 14-day review is recorded for any of them: the service-recommendation criterion comes due today, and the SSH, link-delivery, and replication windows run into late December and early January. The hand-authored skills — `closed-loop-iteration`, `small-team-workflow`, `soul-repo-init` — carry no measurement block at all. The constraints exist, the checks are executable, and the verdicts are pending. A skill claiming success before its window closes would be exactly the unverified claim these skills were built to stop.

Criticism either decays into a mood the next session has forgotten, or hardens into a rule with a counterexample, a check, and a date on which it must prove itself.
