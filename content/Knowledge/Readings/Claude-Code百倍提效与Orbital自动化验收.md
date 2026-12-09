---
tags: [fav, agent, claude-code, workflow, testing]
source: https://github.com/zqiren/Orbital
added: 2026-12-08
platform: xiaohongshu
author: Keane（@keane42443，经小红书「贺钱万」分享）
status: to-try
---

# 多 Agent 的吞吐瓶颈不在写代码，而在“自动化验收”（Claude Code 团队实践 + Orbital）

> 整理自小红书「贺钱万」转发的 Keane（`@keane42443`）实践复盘，及文末提到的开源项目 [zqiren/Orbital](https://github.com/zqiren/Orbital)。

多人同时开十几个编码 Agent 时，真正的瓶颈很快从「模型生成太慢」变成「**人眼验收太慢**」：人的注意力与信息消化速度有限，如果每份产出都要人工审 Diff，同时只能盯住 1–2 个会话；一旦跑通自动化验收，才可以同时推进几十上百个会话（如今 Claude Code 仓库本身约 90% 代码由 Claude 编写并由 Claude Review）。

## 四条核心工程实践

1. **必须跑全流程端到端（E2E）验收**：利用 Browser Use / Computer Use 能力，让 Agent 按 Spec 里的真实用户旅程（User Journey）从头到尾点一遍、测一遍，能抓出大量单元测试覆盖不到的集成问题。在 Orbital 中会自动拉起独立新环境配临时 API Key，由子代理模拟专业测试走完整个操作链路。
2. **不审 Diff，只盯失败 Case**：人把精力留在产品定义和架构决策上，平时不看具体代码改动，只在 E2E 失败时看失败用例并决定修复方向。
3. **少起额外 Review 代理，第一轮直接按规范写好**：与其写完再开一堆代理来回 Review 补锅，不如在首轮就给足清晰的 Spec 与约束一次写对。
4. **把 Badcase 沉淀成规范，并定期清理**：踩过的坑写进 `LESSONS.md` 等规则文件，但必须定期归档和淘汰过期条目，否则 `.md` 只会越堆越厚、稀释注意力。

## 配套开源工具：Orbital（上下文管家与多 Agent 工作台）

作者在文中使用的上下文管家工具 [zqiren/Orbital](https://github.com/zqiren/Orbital)，核心定位是**“Context is yours. Agents are replaceable.”**——让每个 Agent 产出的状态（`PROJECT_STATE.md`、`DECISIONS.md`、`LESSONS.md`）沉淀为项目纯文本资产并自动归档过期记忆，支持在同一会话里随时切换 Claude Code / Codex / MiniMax Code，或让一个 Agent 直接委派另一个 Agent 做复核。

- **客户端下载**：[GitHub Releases](https://github.com/zqiren/Orbital/releases/latest)（提供 Windows `.exe` 与 macOS `.dmg`）
- **源码运行（Python 3.11+）**：
  ```bash
  git clone https://github.com/zqiren/Orbital.git && cd Orbital
  pip install -e ".[desktop]"
  ```
