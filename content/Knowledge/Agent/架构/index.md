# 架构

- [Agent-Harnesses可视化拆解-Pi-OpenCode-Hermes-OpenClaw](Agent-Harnesses可视化拆解-Pi-OpenCode-Hermes-OpenClaw.md) — 把模型变成 Agent 的，是包在模型权重外面那层 Agent Harness：它负责拼装提示词、执行工具、管理上下文、持久化会话与执行安全边界。
- [Personal Agent 架构拆解（Grok Bot）](Personal Agent 架构拆解（Grok Bot）.md) — Personal Agent 和 Coding Agent 的架构不一样：Grok Bot 分主 Agent、Worker、Harness 三层，两个关键设计都围绕异步。
- [ShiritaiBot-Watcher让Agent主动感知世界](ShiritaiBot-Watcher让Agent主动感知世界.md) — Watcher 的想法是给 agent 一个统一的「探针」抽象：Toolset 加 Skill 定义它能感知什么，Probe 负责实际观测。
