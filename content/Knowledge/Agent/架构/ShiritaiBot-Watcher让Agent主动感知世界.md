---
type: Reading
tags: [fav, agent, proactive, watch, harness]
source: https://www.xiaohongshu.com/user/profile/6945978e0000000032028f28/6b1a3809000000001100edc7
added: 2026-12-10
platform: xiaohongshu
author: M42awa（ShiritaiBot Devs）
---
- **项目**：https://shiritaibot.dev
- **博客**：https://m42-blog.chtne.com/articles/shiritai-watch

ShiritaiBot 团队提出的 Watcher 模块，解决的是「主动型 agent 怎么感知世界」这件事。作者先给了个前提：读之前要能分清 LLM、Agent、Harness、Tool、Skill 的边界。

现在大多数 agent 是「你问它答」，Proactive agent 想反过来——它自己盯着事情，到点了主动来找你。问题是感知得靠轮询：要么每隔几分钟调一次模型问「有变化吗」，要么写个外部脚本盯着再用 webhook 叫醒 agent。前者烧 token，后者工程量大。

Watcher 的想法是给 agent 一个统一的「探针」抽象：Toolset 加 Skill 定义它能感知什么，Probe 负责实际观测。agent 可以自己写一个 Probe 来拓展感知边界，而不是每次都要人给它接一个新的监控脚本。

![三种路径在 45 分钟窗口内的 token 消耗与送达时效对比：Watch vs Plugin vs Routine](../../_assets/shiritaibot-watch-实验.jpg)

团队做了个对比实验，让三种路径同时监控金价越线和 CPU 温度过高两类事件，跑 45 分钟。

结果是这样的：Watch 和 Plugin 都完整覆盖了全部 4 次越线事件，但两个任务合计，**Watch 消耗 167,866 token，Plugin 消耗了 828,853，少 79.7%**。差距的根源在工程量级——Watch 在两个任务中分别只生成了二十来个 token 的判断，而 Plugin 每次都要拉起完整的 LLM 链路。

Routine 那条路更糟：为了控制开销，agent 会倾向拉长轮询间隔，结果 45 分钟里虽然抓住了两次高温，但烧掉 114,638 token，反而高于 Watch。

Watch 在两个任务中都以 60 秒一次的节奏稳定巡检，0 漏报、0 误报、0 重复报警。更关键的是**Token 支出几乎全部集中在「创建 Watch」那一下，后续巡检的增量接近 0**——这意味着监控周期从 45 分钟拉长到几天甚至几周，Watch 相对 Routine 的成本优势会越拉越大。

这个设计对「长期盯着某件事」的 agent 很有参考价值：不是让模型高频思考，而是让模型设计好一个便宜的观测器，然后让观测器高频跑、模型低频看。
