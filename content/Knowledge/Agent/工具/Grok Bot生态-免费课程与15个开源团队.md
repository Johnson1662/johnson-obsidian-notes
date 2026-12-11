---
type: Tool
tags: [fav, agent, grok-bot, resource, github]
source: https://x.com/3three_AI/status/2130848053783564352
added: 2026-12-11
platform: x
author: @3three_AI、@leaf_sanren、@Timojoy713
---

2026 年 12 月，xAI 这边连着出了两样东西：一所面向 Bot 的免费学校，和 GitHub 上一批现成的 Bot 团队项目。前者解决「Bot 不会用工具」，后者解决「从零搭团队太慢」。

## Grok 大学：让 Bot 自己上课

xAI 团队做了一套免费课程，课程对象是 Grok Bot 而不是人，结业还发证。@3three_AI 的说法是「别人还在卖 3999 块的 AI 课，马斯克团队直接开了所免费的 Grok Bot 大学」。

@leaf_sanren 试了一轮，把流程拆成七步：

1. 先保证 Bot 能读取网页
2. 把课程链接直接扔给它
3. 下死命令：把所有课一节不落全学完
4. 让它把每节课的干货转成 Skills 存起来
5. 让它盘一遍你的日常工作，缺什么新 Bot 自己建
6. 用刚学到的东西，把自己的系统指令重写一遍
7. 扔一个平时最头疼的真活给它，对比入学前后的水平

这套流程的思路值得注意：不是让 Bot 学完就结束，而是把学到的东西沉淀成 Skill、反过来改自己的系统指令，再用真实任务验证。第 4 步和第 6 步是关键，少了这两步，Bot 上完课还是原来的 Bot。

## 15 个现成的 Bot 团队

@Timojoy713 整理了 GitHub 上已经成型的 Grok Bot 项目，分两类。

**团队编排类**：

- Agent Org Chart：现成团队，工程、营销、客服、销售都配好
- Grok Factory：一个负责协调，把写代码、调研这些活分给专门的 Bot
- multiBot：拉几个专门队友，重活交给写代码的工具
- Grok Bot Second Brain：五个 Bot，管协调、记忆、调研和日常运转
- Foreman：盯着团队，卡住的活揪出来，做完的再核一遍
- grokbot-x：在 X 上调研、起草内容、发布、再改文案
- PhoneZero：给 Bot 接上打电话、订餐厅，关键步骤要你点头
- BOTROSTER：自己部署的 AI 队友，共享文件、能用浏览器、能定时干活
- Grok Bot Profiles：四个角色，写规格、复现 Bug、提 PR、核 PR

**交易类**：

- HyperGrok Trading Desk：七个 Bot，行情、调研、策略、风控、下单各有人管
- Cryptofeed：实时推加密货币成交、价格和订单簿
- CCXT：一个接口接多家加密交易所
- Freqtrade：回测和跑策略，有模拟盘，能盯仓位
- VectorBT：拿历史数据一次测几千种策略组合
- QuantStats：出报告，收益、回撤、波动、交易表现

## 怎么用

作者的建议很直接：先挑一支团队，给它一件清楚的活。用 API、MCP 或者脚本把这些 Bot 接起来，每个 Bot 干什么、哪一步要你点头，事先定好。别再从零搭。

这句话背后的判断和 Anthropic 那套一致：多 Agent 系统的价值不在 agent 数量，在任务能不能切成互相独立、能自动判对错的小块。拿现成团队之前，先想清楚你的任务能不能这样切。

个人 Agent 的架构设计可以对照库里那篇《Personal Agent 架构拆解（Grok Bot）》：三层结构、主 Agent 永远在线、连压缩都在后台做。这批开源项目基本都在这个框架里做具体实现。
