---
tags: [fav, agent, harness, architecture]
source: https://x.com/zujingpgg/status/2130281218600321500
added: 2026-12-10
platform: x
author: Maarten Grootendorst（《Hands-On LLMs》作者），@zujingpgg 转推推荐
---
推文推荐的是 Maarten Grootendorst 的一篇长文，三十多张图解，逐行扒了 Pi、OpenCode、Hermes、OpenClaw 四个开源项目的源码。原文是英文万字长文，这里能确认的是那张核心对比图里的架构差异，以及 harness 这个概念本身。

**Harness 是把 LLM 变成 agent 的那层脚手架**——循环、工具表面、权限模型、skills 挂载点。同一个模型换一个 harness，在 SWE-bench 上的成绩能差出一倍多，所以这层东西不是可有可无的包装。

![四个开源 harness 的架构对比：Pi、OpenCode、Hermes、OpenClaw](assets/agent-harness-四个项目架构对比.jpg)

四个项目的路线差别很直观。

**Pi 走极简。** 只有一个终端入口，进到 LLM 层，下面挂四件工具：read、write、edit、bash。没有 server 层，没有 gateway，整个设计哲学就是「能让模型跑起来的最少东西」。适合想读懂 harness 到底在干什么的人——代码量小到能一次读完。

**OpenCode 走客户端-服务端分离。** 终端、桌面、网页三个入口，统一收敛到一个 Server 层，再往下才是 LLM 和工具（12 个）。这种结构让同一个会话能在不同界面上接着用。

**Hermes 走自我进化。** 终端和聊天渠道两个入口，中间过 Gateway，但它的特点在左边——Skills 和 LLM 之间是双向箭头，说明技能会被反写回去。51 个工具，比前两个多一个量级。

**OpenClaw 走「永远在线」。** 三十多个聊天渠道同时接入，全部经过 Gateway 汇聚到 LLM，67 个工具。它的赌注是「agent 应该住在你所有的聊天软件里」，而不是等你去开一个终端。

四个项目的工具数量是 4、12、51、67，这条曲线本身就说明了一件事：**harness 的分化不是性能差异，是对「agent 应该在哪、替谁干活」的不同回答**。Pi 认为 agent 是你终端里的一个工具；OpenClaw 认为 agent 是一个常驻的存在。

> 原文链接和完整三十张图在推荐者的推文串里。以上架构描述来自那张对比图的读图结果，四项工具数量图上直接标着；harness 的定义参考了行业内的通用说法。
