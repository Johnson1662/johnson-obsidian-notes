---
type: Index
tags: [fav, resource, github, tool, index]
source: https://x.com/i/status/2131678764786385008
added: 2026-12-13
platform: x
author: SolhawkGo
---

一周内 GitHub 上冒头的十个 AI 仓库，按用途分：多开 bot、渗透测试、品牌设计规范、画图、跨平台检索、自动剪片、本地跑大模型、免费额度、密钥管理。

## 运行与 agent 工具

- **orca** — [stablyai/orca](https://github.com/stablyai/orca)，16.6 万星。复用你已订阅的 AI 服务，一个应用里跑一组 bot，能把 Claude Code 和 Codex 接进来，电脑、手机、远程都能操作。
- **icm-architect** — [RinDig/icm-architect](https://github.com/RinDig/icm-architect)，1 万星。一个 agent skill，把任务或问题设计成按编号排列的文件夹结构，每个阶段的状态写在笔记里，中途接手能看清进展。
- **free-claude-code** — [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)。把 Claude Code、Codex 等十几种开发工具接到提供免费额度的平台上，作者说每月超过 13 亿 token，实际可用条件取决于各平台的注册要求和条款。

## 前端与设计

- **awesome-design-md** — [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)，13.8 万星。汇总知名品牌设计体系的 DESIGN.md 文件，往项目里放一份，写代码的 agent 就照这个风格做界面。
- **diagram-design** — [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)。让 Claude Code、Cursor 画编辑设计风格的图表，支持 54 种图，导出成单个文件，直接粘进文档。

## 检索、视频与本地推理

- **last30days-skill** — [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)。围绕一个主题在 Reddit、X、YouTube、Hacker News 等十五个以上来源做跨平台检索，结果汇总到一处。
- **autoclip** — [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip)。桌面工具，把播客或长视频自动剪成带字幕、缩略图和标题的短视频，核心处理在本地跑。
- **magnitude** — [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)。推理引擎，把公开模型拆到 GPU、内存和 SSD 上，Mac 或 PC 上都能跑，支持 Apple Silicon、NVIDIA、AMD，纯 CPU 也能运行。

## 安全

- **Claude-BugHunter** — [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)，3.7 万星。面向 Claude Code 的漏洞挖掘工具包，85 个 skill、24 类漏洞，覆盖 Web、对外 API 和在线 SaaS，可用于赏金或外部红队测试。
- **infisical** — [Infisical/infisical](https://github.com/Infisical/infisical)。开源密钥管理平台，集中管理 API key、密码、证书和访问权限，给 agent 留了不交付真实密钥就能调 API 的机制。

## 怎么看这份清单

star 数是 12 月 13 日看到的值，涨幅快不代表能长期维护。真正动手前先看 README 的依赖和最近提交；`free-claude-code` 这类靠第三方免费额度的方案，条款一变就失效，适合试不适合依赖。推文给 orca、icm-architect、awesome-design-md、Claude-BugHunter 四个仓库配了星数截图，其余只给了链接和一句话说明。
