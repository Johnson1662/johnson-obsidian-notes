---
type: Reading
tags: [fav, model, claude-code, token, prompt-caching, cost]
source: https://x.com/i/status/2131739002352828592
added: 2026-12-13
platform: x
author: Thiagorguez
---

一次 Claude Code 会话真正花掉的钱，和你在输入框里打的那句话关系很小。Anthropic 的这场 workshop 讲的是 token 去了哪：每次请求都带着 system prompt、CLAUDE.md、工具名和描述、skill 名、MCP 配置，最后才是你的消息。

## 一个 prompt 变成五次请求

例子是「修好 utils.test.ts 里挂掉的测试」。发出去的是一整个包：system prompt、read/edit/bash 的工具定义、当前目录和 git 状态、CLAUDE.md、skill 与 MCP 的简介。模型只拿到文件名，所以第一步是 Read，harness 执行后把结果塞回去，再 Read、再 Edit、再 Bash 跑 npm test，最后给结论。一次 prompt 变成五次请求，每一轮都带上前面的全部内容，context 只增不减。

## 三种 token 的价差

input 一次性并行处理，output 每生成一个 token 都要把整个 context 过一遍，所以 output 最贵；命中缓存的前缀按 0.1 倍计价，写缓存五分钟 1.25 倍、一小时 2 倍。按百万 token 计，同一家的模型价格能差五到十倍，输出价又在输入价的五倍上下。

模型是其余一切的乘数：Haiku 适合快速子任务，Sonnet 干通用编辑和机械修改，Opus 处理隐蔽 bug 和陌生领域，Fable 处理没人见过的问题。原话是小模型不等于差模型。effort 决定模型多彻底：缺知识换模型，跳文件、不跑测试就提高 effort。作者说中档 effort 配旗舰模型已够用，但这一点没有 benchmark 支撑。

## 什么在打破缓存

缓存按前缀匹配，一个 token 不同，后面全部按新 token 全价算。中途换模型会清空（每个模型有自己的 cache）；改 effort 在多数模型上也会清空，因为设置写在请求开头，Fable 5.1 是例外，切之前会先确认；改文件、切 permission mode、改 CLAUDE.md 不影响当前 session，CLAUDE.md 一个 session 只读一次，改动下次或 clear 后才生效。

三个任务分三次 clear，和一个长 session 里连着做，后者 token 用量约两倍，因为第三个任务还背着前两个。compact 把对话换成摘要、rewind 删掉最近几轮、clear 开新会话，三者改的都是前缀。

离开电脑前先 compact，趁缓存还热；第二天回来再 compact 等于把整段对话按全价重发一次。一小时的 TTL 只对起身开会、回来还接同一个 session 的人划算，连续工作的人为它多付 2 倍写缓存的钱。

## 省 token 的具体动作

- 用 `@` 指定文件，内容在请求前就装进去，省掉一次 Read。
- 新 session 先跑 `/context`，看 system prompt、工具、CLAUDE.md、skill、MCP 各占多少。
- CLAUDE.md 只放每个任务都要的东西，数据库迁移这类只对特定任务有用的搬进 skill；skill 未加载时只发名字和描述。
- MCP 现在按需加载，闲置不等于免费；能用 `gh`、`aws`、`gcloud` 这类 CLI 的别挂 server。
- 测试输出换成安静的 reporter，比如 `npx vitest run <file> --reporter=dot`，或者丢进 subagent。四百行日志留在对话里，后面每次请求都要为它付钱。
- subagent 不免费：独立的 input、output 和缓存，五分钟窗口，总成本可能略高；收益是主会话保持小，之后每轮更便宜，还能给它指定更小的模型。

## 团队层

managed settings 是一个装机即生效、用户不能覆盖的配置文件：默认模型、允许的模型、起始 effort（个人仍可在具体任务上调）、cache TTL、允许的 MCP、组织级 CLAUDE.md。花费异常通常就是默认模型一直留着最大的那个。

OpenTelemetry 看三样：每人缓存读占 input 的比例、每个 session 的 input 曲线、按模型拆的成本。缓存比例低说明有人在打破缓存，多半是切了模型或 effort；input 曲线在任务结束后不回落，说明有人在一个 session 里住着不走。

## 边界

这场讲的是记账，不是编排。网上流传的「100 多个 agent 在 loop 里跑、有 Chief agent 和 PM agent」是配文，录音里没有这些内容。演示数据只有「三任务两倍」一个；94% 的缓存命中率出现在截图里，没有公认的健康阈值。

缓存前缀为什么决定了哪些东西能改，以及窗口满了怎么分流，另一篇讲得更细：[上下文工程的三层治理](../Agent/上下文/上下文工程的三层治理.md)。
