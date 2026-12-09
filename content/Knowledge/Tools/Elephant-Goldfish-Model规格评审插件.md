---
tags: [fav, tool, plugin, review, sdd]
status: to-try
source: https://github.com/google/elephant-goldfish-model
added: 2026-12-08
platform: x / xiaohongshu
---

# Elephant-Goldfish Model (EGM)：Google 开源的规格驱动设计与零上下文评审插件

> 整理自 X `@huang18825`（[原帖](https://x.com/huang18825/status/2130115723750216147)）、小红书 `野生ai课代表` 与官方仓库 [google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model)。

在 Antigravity 里直接让模型顺着对话起草方案并开写，模型很容易顺从上下文里的预设假设一路猛夸「思路很稳」，写完几百行代码才发现底层架构有硬伤。**Elephant-Goldfish Model (EGM)** 把「有记忆的设计」和「失忆的审查」拆开，用来解决这个老毛病：

- **Elephant（大象）**：保留项目长期上下文，负责头脑风暴、收敛架构方案、编写可执行规格说明。
- **Goldfish（金鱼）**：每次评审启动**零上下文（0-context）的独立子代理**，不带前面聊天的惯性偏见，对照真实源码和参考资料逐条挑刺、暴露隐含假设与盲区；最后由你来做架构权衡与拍板。

## 核心命令与工作流

在 Antigravity (`agy` CLI) 与 Claude Code 中带 `/egm:` 前缀调用（Codex 在技能选择器中选取对应 EGM skill；评审依赖能创建独立子代理的会话环境）：

- `/egm:egm-brainstorm`：从模糊想法出发，结合项目上下文梳理设计决策与边界。
- `/egm:egm-review <文档路径>`：对现有设计文档、README 或 PR 计划跑分阶段深度评审（生成 `zoom_out_report.md` 等报告文件），对照实时源码核查清晰度、契合度与落地计划。
- `/egm:egm-review-loop`：在指定评审者与标准下循环打磨文档，适合非软件规格类文档或需要多轮拷打的场景。
- `/egm:egm-drift-report <文档目录>`：对比文档目录与当前源码，输出带日期的差异报告 `YYYY-MM-DD_DRIFT_REPORT.md`，逐条决定改文档还是改代码。

社区高赞搭配流（`@huang18825` / `@shokurovd`）：先用 `grill-me` 对齐需求思路 → 写出可执行 Plan → 跑 `egm-review-loop` 让零上下文子代理拷打修改到没问题 → 再开单代理或 `swarm` 并行编码（可配合 pstack 技能栈）。

## 安装方式（来自官方 README）

- **Antigravity CLI**：
  ```sh
  agy plugin install https://github.com/google/elephant-goldfish-model
  ```
- **Antigravity App / IDE 插件**：在对话中运行 `/plugin` 命令安装，或按仓库 `docs/harnesses.md` 指引配置。
- **Claude Code**：
  ```sh
  claude plugin marketplace add google/elephant-goldfish-model
  claude plugin install egm@egm
  ```
- **Codex CLI**：
  ```sh
  codex plugin marketplace add google/elephant-goldfish-model
  codex plugin add egm@egm
  ```
  安装后新开一个会话即可生效。
