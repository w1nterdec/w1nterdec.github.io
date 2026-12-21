---
title: "I built myself a sleep coach"
date: 2026-12-18
updated: 2026-12-21
description: "Why I built guimian, a local-first CBT-I sleep coach that keeps the sleep diary on the phone — and the trade-offs behind building it that way."
tags: ["guimian", "CBT-I"]
themes: ["local-first", "devlog"]
featured: true
---

What people with insomnia fear most is not being unable to sleep — it is lying in bed counting the hours. Most sleep apps on the market demand an account and upload your data to the cloud, yet a sleep diary is about as personal as data gets.

So I built [guimian](https://github.com/w1nterdec/guimian) for myself: a local-first app based on CBT-I (cognitive behavioral therapy for insomnia).

## Tighten first, then loosen

One of CBT-I's core techniques is sleep restriction: first compress time in bed toward actual sleep duration so sleep efficiency recovers, then gradually widen the window.

> Treat sleep as something trainable, not something to force through willpower.

The core logic is a few dozen lines of pure functions — it runs offline and is easy to unit-test:

```js
function titrate(se, curMin, floorMin) {
  if (se >= 0.9) return Math.min(curMin + 15, 540);
  if (se >= 0.85) return curMin;
  return Math.max(curMin - 15, floorMin);
}
```

All data stays on the phone. No account, no server. This is my consistent trade-off when building tools: **if it can stay local, it doesn't go to the cloud.**
