---
type: Reading
tags: [fav, agent, harness, architecture]
source: https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses
added: 2026-12-08
platform: x
author: Maarten Grootendorst（经 @xiaomovps 推荐）
status: to-watch
---
图解 Agent Harnesses：从 TinyAgent 到 Pi、OpenCode、Hermes、OpenClaw。
> 原文：[A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)（Maarten Grootendorst），配套极简 Python 练手库：[rasbt/mini-coding-agent](https://github.com/rasbt/mini-coding-agent)。全文基于作者锁定的版本快照对比源码：`TinyAgent v0.1.1`、`pi v1.2.0`、`OpenCode v2.0.29`、`Hermes 0e427d7`、`OpenClaw v2026.10.3`。

## 为什么同一个大模型换个外壳像换了个物种？

LLM 本身只是个无状态的 `text-in -> text-out` 机器——它既不记得上一轮发生了什么，也碰不到文件系统或终端。把模型变成 Agent 的，是包在模型权重外面那层 **Agent Harness**：它负责拼装提示词、执行工具、管理上下文、持久化会话与执行安全边界。

```
┌──────────────────────────────────────────────────────────┐
│                      Agent Harness                       │
│  Prompt 组装 · 工具执行 · 上下文压缩 · 会话存储 · 安全门控  │
│                    ┌──────────────┐                      │
│                    │  LLM (无状态) │                      │
│                    └──────────────┘                      │
└──────────────────────────────────────────────────────────┘
```

这四套主流开源 Harness 共享同一个「Coding 核心」（读/写/改/执行），但复杂度和职责边界逐层分化：**Pi** 和 **OpenCode** 专注终端/多端编码代理；**Hermes** 与 **OpenClaw** 则在其上叠加了一整层「个人助理（Personal Assistant）」能力——聊天入口、跨会话长期记忆、定时唤醒与后台自演化。

## 基准线：600 行代码的 TinyAgent（ReAct 循环）

作者用新书《An Illustrated Guide to AI Agents》里约 600 行 Python 的教学基线 **TinyAgent**（搭配本地 Gemma 4）演示最小闭环。所有现代 Harness 至今跑的依然是 ReAct（Reason + Act + Observe）循环——用不到 20 行 Python 就能写完每一步：

```python
def _step(self) -> str | None:
    response = self.llm.generate(
        self.memory.get_messages(), tools=self.tools.schemas
    )
    self.memory.add(
        "assistant", response.content, tool_call=response.tool_call
    )
    if self.tools.is_done(response):
        return response.content

    result = self.tools.execute(response)
    role, observation = self.tools.observation(result)
    self.memory.add(role, observation)
    return None
```

TinyAgent 缺的不是“能跑”，而是生产级环境要面对的四件事：**上下文撑爆怎么办、工具输出太长怎么办、终端关了会话怎么续、复杂任务怎么隔离噪音**。四个开源 Harness 正是从这里各自长出了不同路线。

## 四大开源 Harness 源码设计拆解

![四个开源 harness 的架构对比：Pi（极简）、OpenCode（客户端-服务端）、Hermes（自我进化）、OpenClaw（永远在线）](../../_assets/agent-harness-四个项目架构对比.jpg)

四个项目的工具数量从左到右是 4、12、51、67。这条曲线本身就说明了一件事：**harness 的分化不是性能差异，是对「agent 应该在哪、替谁干活」的不同回答**。Pi 认为 agent 是你终端里的一个工具；OpenClaw 认为 agent 是一个常驻的存在。下面逐一看源码。

### 1. Pi（v1.2.0）：极简到底，把扩展权交给运行时

Pi 的定位是“极简、可扩展，且允许你自己（甚至 Agent 自己）改装它”。它运行在本地终端、没有常驻服务端，默认只给 **4 个核心工具**（`read`、`write`、`edit`、`bash`），却用约 10 万行代码把生产细节打磨得很稳：

- **分段压缩（Compaction）与分叉会话（JSONL 树）**：当上下文逼近 **184k Token** 时触发压缩，把早期轮次交给 LLM 总结，**最近 20k Token 原文不动**以防模型丢掉手头动作。会话按每轮写入 JSONL，每条记录带 `id` 和 `parent` 指针，天然支持像 `git` 一样回退并分叉探索。
- **外科手术级工具与日志截断**：提供精确行级 `edit` 避免整文件重写；遇到 `pytest.log` 这类超长输出，完整日志写本地文件，只把**最后 2000 行 + 文件路径**返给模型，需要细节时让模型用 Agentic RAG 自己检索。
- **运行中转向（Steering）与追问（Follow-up）**：在 `agent-loop.ts` 的主循环里区分两类用户插入消息——`getSteeringMessages()` 在工具执行完毕、下一轮 LLM 调用前直接注入（随时纠偏）；`getFollowUpMessages()` 等模型原本准备停下时再接上（排队续做）。允许模型自己写插件扩展工具，也是 Pi 最鲜明的特征。

### 2. OpenCode（v2.0.29）：共享服务端 + 硬锁式 Plan Mode

OpenCode 体量与 Pi 相近，核心改动是**把 Agent 循环从终端进程里解耦出来**：

- **HTTP Server + SQLite 状态持久化（`opencode.db`）**：每一步从数据库读历史、跑一轮模型、写回结果。终端关掉后，Web 或桌面端可以无缝接着跑同一条会话。
- **Code Mode（CodeAct 模式）**：遇到需要按顺序连调多个工具的任务时，不按“调一次等一轮”走，而是让 LLM 直接写一段可执行脚本把多步工具串起来一次跑完，只看最终汇总输出。
- **工具层硬锁的 Plan Mode**：OpenCode 没有单独写一套复杂的规划状态机——Plan Mode 和 Build Mode 跑的是完全一样的 ReAct 循环，区别仅在于切到 Plan Mode 时，**Harness 在工具权限层把 `edit` 锁死为只准修改 `plan.md`**。想先想清楚再动手，不用靠提示词苦口婆心劝模型，直接靠工具边界约束。
- **用 Subagents 代替“先读进主上下文再压缩”**：找函数、查仓库（`read`/`grep`/`glob`）会吃掉大量 Token。OpenCode 直接派只读 Subagent 去翻代码，让子代理自己撑满自己的窗口，只把提炼后的摘要带回主代理，搜索过程本身全部丢弃。

### 3. Hermes（0e427d7）：个人助理层 + 事后自动提炼 Skill

Hermes 代码明显更大，因为它在编码内核之外加了一层面向个人助理的网关与自学习体系：

- **双文件分工记忆**：把随时变化的信息拆成 `MEMORY.md`（环境事实、项目结构、工具踩坑与技术经验）和 `USER.md`（用户身份、沟通偏好、固定习惯如“总用 pytest”），避免项目知识与个人偏好混成一团。
- **50+ 内置技能按需加载**：覆盖效率（`obsidian`、`notion`、`google-workspace`）、开发（`github-pr-workflow`、`tdd`）、安全（`1password`）与外部代理调度（`claude-code`、`codex`）。启动时只往上下文塞技能名称和简短 YAML 摘要，真正用到时才调用 `skill_view("...")` 读全文。
- **基于轨迹审查的 Skill Learning**：类似 Voyager + Reflexion 的结合——只要某次会话里的**工具调用超过 10 次**，结束后就会自动拉起一个后台审查 Agent 复盘完整轨迹，看能不能把繁琐步骤压缩成可复用套路（例如原本 10 几步下次 3 步搞定），直接写成新 Skill 或更新旧 Skill 存进技能库。
- **并行 Subagents + 审批裁判**：支持同时派生多个 Subagent 各自负责单个文件或目录，最后汇总摘要给主代理，并配备多聊天渠道网关与多后端沙箱。

### 4. OpenClaw（v2026.10.3）：30+ 通道网关、心跳唤醒与夜间“做梦”

OpenClaw 是四者中体量最大的全天候个人助理 Harness：

- **公私隔离的多通道网关**：接通 30 多种聊天入口，明确隔离 **Main Session（私聊主会话）** 与 **Group Session（群聊会话）**，防止私人上下文泄露到群聊。
- **30 分钟 Heartbeat 主动唤醒**：依靠 `HEARTBEAT.md` 里的检查清单每 30 分钟醒来一次巡检消息和日程；没事就保持静默，发现重要邮件或待办就主动通过聊天渠道触达用户。
- **Memory Flush + 混合 Agentic RAG + 夜间 Scheduled Dreaming**：长驻会话跑几天几周后触发压缩前，会先做一次 **Memory Flush** 把要点刷写到磁盘每日日志（Daily Logs）；检索时采用 **BM25 + Embedding** 混合 RAG，叠加 **30 天时间衰减**和 **MMR 去重重排**。更进一步，每天夜间会跑三阶段「做梦」整理——**Light**（给当日日志条目打分筛选）→ **Deep**（检索提炼关键事实）→ **REM**（写入长期记忆 `MEMORY.md`）。

## 横向对比与选型地图

| 维度 | TinyAgent | Pi (v1.2.0) | OpenCode (v2.0.29) | Hermes (0e427d7) | OpenClaw (v2026.10.3) |
|---|---|---|---|---|---|
| 定位 | 教学基线 (~600行) | 极简可扩展终端编码代理 | 多端共享服务端编码代理 | 编码 + 个人助理 + 技能自进化 | 全天候多通道个人助理 |
| 默认工具哲学 | 基础读写执行 | 极简 4 工具 + 截断/插件 | 权限锁控 Plan Mode + Code Mode | 工具偏多（默认暴露 21 工具 Schema） | 核心精简（默认 7 工具）+ 重工作区文件 |
| 会话与记忆 | 内存会话，退出即失 | JSONL 父指针树（可分叉）+ 184k/20k 压缩 | SQLite (`opencode.db`) + HTTP Server | `MEMORY.md` + `USER.md` + 技能自学习 | 每日日志 + 混合 RAG (BM25/向量/30天衰减/MMR) + 夜间三阶段整理 |
| 子代理/并发 | 无 | 基础/扩展可配 | 单任务摘要隔离，不污染主窗口 | 并行 Subagents 各自汇总 | 支持多会话隔离与网关并行 |
| 主动性与外部入口 | 无 | 无（交互触发） | 多端客户端共享 | 多聊天网关 | 30+ 通道 + 30 分钟 Heartbeat + 定时任务 |

作者最后总结得很透彻：今天评价 Agent 强弱，模型权重之外，**Harness 对实际体验、稳定性和 Token 消耗的影响往往不亚于模型本身**——“From words to actions and from LLMs to agents.”

## 配套动手练手仓库：mini-coding-agent

如果想亲自跑通一套无重度依赖、拆清楚上述六大模块的纯 Python 编码代理，可以拉 Sebastian Raschka 开源的 [rasbt/mini-coding-agent](https://github.com/rasbt/mini-coding-agent)（仅依赖 Python 3.10+ 与本地 Ollama，无第三方 Python 运行时依赖）：

- **六大模块对应**：仓库上下文快照、稳定提示词前缀（KV 缓存友好）、结构化工具校验与权限审批、长输出截断与上下文缩减、全量 Transcript + 紧凑工作记忆恢复、有界 Subagent 委派。
- **安装与启动**：
  ```bash
  ollama serve
  ollama pull qwen3.5:4b
  git clone https://github.com/rasbt/mini-coding-agent.git
  cd mini-coding-agent
  python mini_coding_agent.py
  ```
