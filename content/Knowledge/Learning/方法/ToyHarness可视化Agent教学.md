---
type: Skill
tags: [fav, learning, agent]
added: 2026-12-07
source: xiaohongshu（小傅哥 bugstack.cn）
platform: xiaohongshu
---

小傅哥（bugstack.cn）做了个把 Agent 拆开给你看的教学工程 ToyHarness。出发点很直接：Anthropic 在《Building effective agents》里跟几十个团队合作后的结论是，表现最好的 Agent 实现没有一个用复杂框架或专用库，它们用的都是简单、可组合的模式——一句 "LLMs using tools based on environmental feedback in a loop"。

ToyHarness 就是这句话的可运行版本：1000 行 LLM 对接 + 2000 行 Harness 骨架 + Tool 策略 + 前端 UI，没有任何黑盒。学到的不是「怎么调框架」，而是 Claude Code、Codex 这些产品的底层运行原理——一张不断变长的工具清单，加一个循环。代码即课程，每一行都能读懂、改造、往上加工具。

他的小红书笔记正文没有给出仓库地址，需要 GitHub 搜 `ToyHarness bugstack` 或从他的主页取。
