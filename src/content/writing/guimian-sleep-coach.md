---
title: "I built myself a sleep coach"
date: 2026-12-18
updated: 2026-12-21
description: "Why I built guimian, a local-first CBT-I sleep coach: the titration rules, the guardrails around its LLM, what local-first costs, and the bugs testing caught that are not fixed yet."
genre: expository
domains: [sleep, local-first]
tags: ["guimian", "CBT-I", "local-first", "LLM guardrails"]
---

What people with insomnia fear most is not being unable to sleep. It is lying in bed counting the hours: if I fall asleep now, that is six hours; now, five and a half; now, five. The arithmetic is the misery. A sleep diary is supposed to replace that 3 a.m. arithmetic with calmer arithmetic done in daylight — when did I turn the lights out, how long until I slept, how long was I awake in the night, when did I get up.

I did not want that diary in someone else's cloud, behind an account I would have to maintain. A sleep diary is about as personal as data gets: it records not just bad nights but the shape of your days around them. So I built [guimian](https://github.com/w1nterdec/guimian) （归眠， "returning to sleep") for myself: a local-first app that implements the self-guided parts of CBT-I, cognitive behavioral therapy for insomnia. This is a personal tool, not a medical device and not a substitute for a clinician. What follows is how it is built, where its rules come from, and what is currently broken in it.

## The bug that looked like data loss

The most instructive bug in guimian was not a crash. It was the feeling that the app only kept six days of diary.

The data was never lost. Every entry was still in the local database. The problem was the viewing window: statistics and the titration logic looked only at the last seven calendar days, and the rule required all seven nights to be present before it would suggest anything. Miss one night of recording — easy to do when you are tired, which is rather the point — and you had six nights, permanently one short of an assessment. From the inside that does not feel like "a strict sample threshold." It feels like the app ate your history.

The fix had three parts, and only one of them was algorithmic. First, the diary became a full history: a calendar and a reverse-chronological list reaching back to the first entry, with any past night openable and editable. Second, statistics got switchable ranges — 7, 14, 30, 90 days, or everything — instead of one hard-coded week. Third, the sample gate was relaxed to either of two conditions: at least 5 valid nights in the last 7 days, or at least 7 valid nights in the last 14. And when the gate is not met, the app now says how many more nights it needs, instead of silently withholding a suggestion.

The lesson I keep relearning: in a health tool, a threshold is a user-interface decision, not just a statistical one. A gate that is defensible on paper can still read as data loss, and perceived data loss in a diary people are asked to trust is a serious defect.

## Tighten first, then loosen

The core CBT-I technique guimian implements is sleep restriction, also called sleep-window titration. The idea runs against instinct: instead of spending longer in bed hoping for more sleep, you first compress time in bed toward the amount of sleep you are actually getting, hold a fixed wake time, and only widen the window gradually once sleep becomes more consolidated. The quantity being tracked is sleep efficiency: total sleep time divided by time in bed.

Guimian's rule is deliberately small enough to write on an index card:

| Average sleep efficiency | Window change |
| --- | --- |
| ≥ 85% | Widen by 15 minutes |
| 80–85% | Hold |
| < 80% | Tighten by 15 minutes |

Around that table sit the constraints that make it a protocol rather than a suggestion generator:

- The window is clamped to 300–600 minutes (5–10 hours). It can never be titrated below five hours by the rule, and hitting the floor produces a prompt to consider professional help rather than further tightening.
- After a change is adopted, titration locks for 7 days. No daily chasing of noisy nights.
- No suggestion is made at all until the sample gate above is met — 5 of the last 7 nights, or 7 of the last 14 — and the statistics window matches whichever condition qualified.
- Bedtime is derived backwards from a fixed wake time, because the wake time is the anchor the whole schedule hangs from.

Stripped of the gates and locks, the band logic is a few lines of pure function, which is exactly why it can be unit-tested exhaustively:

```js
function titrate(se, curMin, floorMin) {
  if (se >= 0.85) return Math.min(curMin + 15, 600);
  if (se >= 0.80) return curMin;
  return Math.max(curMin - 15, floorMin);
}
```

Two more pieces complete the clinical picture, and both exist because titration alone is not CBT-I. The first is the ISI, the Insomnia Severity Index: seven questions about the last two weeks, repeated every 14 days, so there is a periodic self-report trend sitting next to the nightly diary rather than only efficiency percentages. It is a questionnaire the app records and plots; it does not turn the app into a diagnostic instrument. The second is a red-flag screening questionnaire on first use. Certain answers — the categories include things like witnessed breathing pauses, a history that makes sleep restriction risky, dangerous sleep behaviors, or irresistible daytime sleepiness — raise the titration floor: to 330 minutes for the "caution" tier and 360 minutes for the "high" tier, instead of the default 300. The screening does not diagnose anything; it narrows what the app is willing to suggest and tells the person, in plain language, to get evaluated first. Around those sit the quieter CBT-I components: a stimulus-control checklist, a thought record for the beliefs that show up at 3 a.m., relaxation exercises, and a weekly sleep-hygiene self-check.

## An LLM on a short leash

Guimian has an AI coach, and the interesting design problem was never how to make it talk. It was how to let a language model participate in titration without ever letting it drive.

The arrangement is: the rule engine always computes its suggestion first. If the user has configured an API key and explicitly taps "AI review," a structured summary — recent nightly figures, aggregates, the current window and wake time, lock status, and the rule engine's own suggestion — is sent to the provider the user chose, and the model must answer in a fixed JSON shape: an action, a delta, a rationale citing the data, risks, and a confidence. Then the guardrail runs, in ordinary code, on whatever came back:

- The delta is whitelisted to exactly −15, 0, or +15 minutes. Anything else is rewritten or rejected; the model cannot invent a 40-minute jump.
- The resulting window is clamped to 300–600 minutes and never below the screening floor.
- During the 7-day adoption lock, or when the sample gate is not met, the only permitted outcome is hold, whatever the model said.
- If the model's direction disagrees with the rule engine's, the interface says so explicitly and asks for a second confirmation rather than quietly averaging two opinions.
- Nothing changes until the user manually adopts a suggestion. The model proposes; the rule disposes of anything out of bounds; the human decides.

And when the model is unavailable — no key configured, offline, timeout, malformed JSON, an HTTP error — the app degrades to the pure rule suggestion and labels it as such. The titration card never goes blank because an API did. That degradation path matters more than the happy path: a sleep tool that stops working when a provider has an outage has misunderstood its job.

I think of this as the general pattern for putting LLMs inside anything with safety-relevant numbers: let the model read widely and explain, but keep the set of writable outcomes so small that code can enumerate and check every one of them.

## Local-first, including the bill

All diary entries, questionnaire answers, settings, and chat history live in IndexedDB on the phone. There is no account, no server, no telemetry, and the app works offline. The API key, if the user adds one, is sealed with AES-GCM under a non-exportable key, and exports exclude it.

But "local-first" is often written as if it were free. It is not, and guimian pays the standard prices:

- **No sync.** There is no second device quietly holding a copy. A new phone means a manual export on the old one and a manual import on the new one — if the old phone still works.
- **Migration is the user's job.** Lose or break the phone without a recent export and the diary is gone. The app can show record counts and earliest/latest dates so integrity is checkable, and it snapshots data before version migrations, but it cannot conjure a backup nobody made.
- **Sharing with a doctor is clumsy.** There is no clinician portal, no share link, no tidy summary document. There is an export file, which is honest but blunt — the opposite of the one-tap report a cloud service could generate.
- **There is an AI-shaped hole in the wall.** Local-first describes where the diary lives, not where every computation happens. When the user brings their own API key and taps the AI features, a summary of recent sleep statistics leaves the phone and goes to the LLM provider that user selected, under that provider's terms. The app discloses this in settings, sends a summary rather than the raw database, and only on explicit action — but it is still an exit, and pretending otherwise would make the privacy story a lie.

Guimian sits in the middle of the [local-first spectrum](/writing/local-first-is-a-spectrum/) I use for my projects: stricter than an agent designed to be self-hosted, looser than an app with no network permission at all. I still think that is the right trade for this data. I no longer think it is a costless one.

## What four layers of testing caught

I put the current version through four layers of tests: the bundled unit tests for the pure logic, twenty thousand rounds of property-based fuzzing over the titration invariants, full-stack integration tests that seeded an older version's data and simulated the upgrade, and a security and accessibility pass. The foundation held. The tests also found three P1 bugs, and I want to describe them precisely, because their status has since changed: **found in v3, fixed in v3.0.2.** They are worth describing precisely anyway, because each one passed casual use and only showed up under systematic testing.

1. **Reminder IDs collide.** Morning-diary and bedtime reminders are scheduled seven days out, but their notification ID ranges overlap, so scheduling one silently overwrites another. Ask for fourteen reminders and roughly eight survive. A reminder system that quietly drops half its reminders is worse than none, because it teaches you to rely on a prompt that may not come.
2. **The ISI snooze logic is inverted.** Postponing the questionnaire subtracts days instead of adding them, so snoozing makes it due sooner — and after two snoozes the card disappears entirely, leaving the questionnaire effectively unreachable through its main entry point. A self-report scale you can accidentally lock yourself out of is a small bug with a long shadow.
3. **Titration disagrees with itself below the screening floor.** If the current window sits below a floor that screening later raised — say the window is at 330 and the floor becomes 360 — the clamping arithmetic can produce a jump larger than 15 minutes while the label and delta say something else: "hold" text attached to a window that quietly grows, or a "tighten" step that moves the wrong way. The invariant that should hold, always, is that the delta equals the actual change and never exceeds one 15-minute step. In this corner, it does not.

The same testing also flagged import validation as an area that needs hardening. That work — import validation being hardened, then re-tested — remains in progress; I will describe the specifics once the hardened validation has shipped, rather than detailing them against a build that does not contain the fix yet.

The v3.0.2 fix release addresses all three. What it does not settle is whether reminders actually arrive on a physical phone under real battery and alarm restrictions — that remains unverified, as noted below.

## What is still unresolved

Beyond those fixes, three larger items remain open, and I would rather list them than let the feature list imply otherwise:

- **Real-device notifications are unverified.** Scheduling logic can be unit-tested; whether reminders actually arrive, on time, after a reboot, under exact-alarm restrictions and battery savers, on a physical phone, has not been confirmed end to end. For a tool whose adherence loop depends on a morning prompt, that is the difference between a feature and a hope.
- **The platform layer is behind.** The Capacitor 7 upgrade and the move to targetSdk 35 are still pending. They are unglamorous, they touch edge-to-edge layout and permission behavior, and they are exactly the kind of work that gets deferred until it blocks something else.
- **Backup policy is not settled.** Automatic system backup and a strict "data only on this phone" promise pull in opposite directions, and I have not yet landed the final answer — what is excluded, what the user is told, and how a person who never exports is protected from a dead phone. Manual export/import works; a considered backup story does not exist yet.

## Why build it this way

Guimian exists because the arithmetic at 3 a.m. deserved a better venue: a diary that stays on the phone, a titration rule small enough to audit, a model allowed to explain but not to decide, and tests rude enough to find the places where the app disagrees with itself. Some of those disagreements shipped before testing caught them; they are named above, and the fixes have since landed in v3.0.2. That, too, is part of building a tool you intend to trust with your worst nights: the honesty has to cover the bugs, not just the architecture.
