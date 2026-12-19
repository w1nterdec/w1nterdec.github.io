---
title: "给自己写了一个睡眠教练"
date: 2026-12-18
description: "为什么做 guimian，以及本地优先的设计取舍。"
tags: ["guimian", "CBT-I"]
themes: ["local-first", "devlog"]
featured: true
---

失眠的人最怕的不是睡不着，而是躺在床上数时间。市面上的睡眠应用大多要注册账号、把数据传上云，而睡眠日记恰恰是最私人的数据之一。

所以我给自己写了 [guimian](https://github.com/w1nterdec/guimian)：一个基于 CBT-I（失眠认知行为治疗）的本地优先应用。

## 先收紧，再放宽

CBT-I 的核心手段之一是睡眠限制：先把在床时间收紧到接近实际睡眠时长，让睡眠效率升回来，再逐步放宽窗口。

> 把睡眠当成可以训练的事，而不是靠意志力硬撑。

核心逻辑只有几十行纯函数，可以离线跑、可以单测：

```js
function titrate(se, curMin, floorMin) {
  if (se >= 0.9) return Math.min(curMin + 15, 540);
  if (se >= 0.85) return curMin;
  return Math.max(curMin - 15, floorMin);
}
```

数据全部存在手机本地，没有账号，没有服务器。这是我做工具的一贯取舍：**能本地的，就不要上云。**
