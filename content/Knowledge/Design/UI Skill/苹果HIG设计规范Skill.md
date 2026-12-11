---
type: Skill
tags: [fav, skill, design]
status: to-try
source: https://x.com/jackluos/status/2128432735740137961
added: 2026-12-07
platform: x
---

有人把苹果官方 123 页 HIG（Human Interface Guidelines）压缩成了一个 AI Skill，仓库是 [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)，目前 4k+ star。

它把苹果的设计规范——黄金比例留白、字号层级、微交互动效——整理成 Agent 可直接读取的规则，让 AI 写出来的界面自带苹果那股克制感，而不是常见的廉价 AI 模板。除了从零生成，也能对现有代码做 UI 审查并自动重构。

跨端可用：原生 iOS 之外，Flutter、Tauri、Electron、React Native 都适配。支持 Claude Code、Codex、Cursor，用 `npx skills add dickwu/apple-design-skill` 安装，或从 Codex/Claude Code 的 plugin marketplace 添加。

适合场景：做移动端或桌面端界面时挂上，逼它按 HIG 标准过一遍。
