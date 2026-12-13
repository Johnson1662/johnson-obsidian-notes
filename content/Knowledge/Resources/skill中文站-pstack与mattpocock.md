---
type: Index
tags: [resource, skill, pstack, mattpocock]
source: https://pstack.ganhai.cloud
added: 2026-12-13
---

两个非官方中文站，把外网两个高热的 agent skill 仓库做成了可对照阅读的中文版。

## pstack 中文教程

https://pstack.ganhai.cloud

土豆姐（@poteto）的 `pstack` 是 Cursor 插件包，60 个工程 Skill。这个站由 liu xu 维护，结构是：认识 pstack / Skills 译文 / 作者文章 / 作者视频 / 版本更新。

重点看「Skills 全景」和「构成与关系」两节，能把 60 个 skill 的定位和依赖关系理清楚。还有一个「中文开发者能直接用吗」「Claude Code / Codex 能用吗」的问答，回答的是实际接入时最先遇到的问题。

## Matt Pocock 技能库

https://mattpocock.ganhai.cloud

Matt Pocock 的 skill 仓库（GitHub 上约 34 万 star），主要以 TypeScript 和前端的 agent 工作流为主。这个站是非官方中文学习站，每个 skill 有译文，并标注原文所在的提交，方便核对版本。

作者明确说了不提供可安装的中文技能包，只是对照阅读。要装还是去原仓库。

## 怎么用

这两个站适合在装 skill 之前先读一遍——搞清楚某个 skill 解决什么问题、什么时候触发、边界在哪，再决定装不装。

pstack 里几个被反复提到的：`in your own words`（让 AI 复述需求）、`reframe`（提炼专业术语重述需求）、`sharpen`（补四个维度加工提示词）、`create verification skill`（给项目建验证机制）、`correct`（把纠错转成架构约束）、`no prose`（审查自然语言文档）。

Matt 那边最出名的是 `grilling`（让 AI 连续追问需求和方案）、`to spec`（把聊天记录聚合成技术规格）、`to tickets`（按垂直切片拆任务）、`hand off`（交接文档）。

两个站都跟原仓库有版本差，看译文的同时最好对一眼原文。
