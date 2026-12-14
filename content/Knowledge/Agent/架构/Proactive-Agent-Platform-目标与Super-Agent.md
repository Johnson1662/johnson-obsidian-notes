---
type: Reading
tags: [fav, agent, architecture, proactive, goal, orchestration]
source: https://x.com/ashpreetbedi/status/2131797572226351178
added: 2026-12-13
platform: x
author: ashpreetbedi
---

把个人 agent 做到最好，提升的是一个人的产能。公司里还有一整类活没人认领：属于公司而不是某个人、必须做、做起来很枯燥。Agno 的做法是让公司也拥有一个 agent，围绕持续目标自己找活干。

## 瓶颈还在编排者

作者说，即使能同时开十个 coding agent，他仍然是编排者：决定做什么、派给谁、有没有做完。文档落后于发布，Slack 里同一个问题答六遍，这些事所有人都同意该做，却排不进任何人的优先级。给每个人配最好的个人 agent，也不会有人接手「属于公司」的那部分。

## 原语是 Goal

Goal 是这套系统的定义性原语，例如「每次发布都让文档和示例保持最新」。它是持续的：某个版本的文档更新会完成，这件事本身永远没有终点。Agno 内部的 Goal 包括减少 open issue、发现并修安全问题、把重复的支持问题变成帮助文档。

Goal 不需要宏大，只要划定一块 agent 能比较可靠接管的工作；模型变强之后再给更难的。

每个 Goal 配一组 Sources，告诉 agent 去哪找活。比如「减少 open issue」的 Sources 就是 GitHub 仓库和 Slack 的 #bugs、#feedback。

## 两种发现工作的方式

Routines 定时跑：每天早上九点过一遍 issue 和 Slack 讨论，看已经在做什么，提出今天该接的两个。作者特意要求只做两个，理由是每天完成两个比开始二十个强。下午四点另一个 Routine 跟进：有人开 PR 了吗、贡献者在等 review 吗、修复能验证并关单吗。Routine 本质是 cron 加一个能访问 Goal、Sources 和指令的 agent。

Subscriptions 等事件：新版本发布，文档 agent 立刻开工；客户在 Slack 报 bug，趁人还在线就开始查。一个 Goal 可以挂多个 Routine 和 Subscription。

## Findings 与 Tasks

agent 推进 Goal 时发现值得说的事，叫 Finding。文中的例子：销售提到客户在等生产凭据，几天后工程说 demo 环境上线了，两条对话很少有人都看到，agent 把它们对上，指出客户可以先在 demo 上测。回一句「帮我问下销售」，Finding 就变成 Task。更主动的做法是 agent 自己提议 Task，比如三个客户报同一个 bug，就提议复现、修复、开 PR，人只需要批。

Task 是可以派给单个 agent、一组 agent 或一个 workflow 的工作单元。

## Super Agent

几十个 Goal、几百个 Routine、几千个 Task 之后，如果人还在编排，等于给自己造了一份全职工作。Super Agent 是 agent 们的负责人，管三件事：判断什么需要人注意；为 Task 挑合适的 agent、团队或 workflow，给够上下文并跟到完成；管理平台本身，能改 Goal、建 Routine、造新 agent。Agno 里它每十五分钟扫一遍平台，只问一句「有没有需要团队注意的事」，有就在 Slack 里说，没有就不出声。

文中的对话值得看：Super Agent 发现三个 issue 和两条 Slack 讨论都在说「每次回复都要重新 @ agent」，提议让 Claude Code 加一个开关；人回「go ahead」；它派活、拿回 PR、再问默认开还是可选；人定「可选，另外别人互相聊天时 agent 别插嘴」；它改完、补文档和示例、报告 PR 待审。这一轮作者做的唯一一件事是产品决定。

## 边界

文中没有这套系统上线后的量化收益，Goal 的可靠性依赖模型能力，Super Agent 的提议仍需人批。三个组件（CompanyOS、Super Agent、Proactivity）是 Agno 正在做的产品方向，作者自己也在边跑边验证。适合的场景是「所有人都认为该做、但没人排进优先级」的长尾工作，需要强合规审计或跨部门博弈的决策不适合交给它。
