---
tags:
  - tool
  - skills
  - prompt
  - vibe-coding
status: to-try
source: https://www.xiaohongshu.com/discovery/item/6b14d9c90000000009015139
added: 2026-12-08
---

# `be-delusional`：用超纲需求撬动 AI 输出上限

很多时候阻碍我们做出亮眼原型的不是 AI 能力不够，而是人在提需求时下意识地「按以前手搓成本自我审查、留了太多余地」。近期海外社区流行一组刻意给 Agent 下「离谱、超纲、甚至不切实际」高目标的邪修用法与配套 Skill。

- 开源仓库：[DannyMac180/skills](https://github.com/DannyMac180/skills)（作者 `@daniel_mac8`）

## 安装方式

```bash
git clone https://github.com/DannyMac180/skills.git
cp -R skills/be-delusional ~/.claude/skills/
```

注：实际安装目录也可按当前使用的 Agent CLI（如 `.agents/skills/`）软链或复制到对应 skill 目录。

## 配套的海外高阶玩家用法

- **David Ondrej 的一句话加压**：在任务前直接附带高野心指令（原文大意）：「请表现得野心勃勃，甚至到不切实际的程度」，让模型跳出四平八稳的保守默认解。
- **Alex Finn 开源项目整理的 7 条实战原则**：与其让 Agent 小步修补边角，不如把以前因为缺人手、缺时间、不懂某项技术栈而直接毙掉的脑洞重新喂给 AI 先跑出可交互原型，再反过来筛选保留价值；对明确可以一步推向高标准的功能，直接要求完整可运行方案而非「先搭个占位骨架」。
