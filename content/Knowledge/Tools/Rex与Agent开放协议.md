---
tags: [fav, agent, ecosystem]
added: 2026-12-07
source: https://x.com/parkgo_dev/status/2128874409268236497
platform: x
---

# Rex与Agent开放协议.md

Mitchell Hashimoto（HashiCorp 创始人）发布 Rex，但比产品更重要的是他推动的开放协议对 Agent 生态的影响（1179 赞）。原帖全文：

- 以前追踪不同 harness 的状态很难：主流做法是 hooks、甚至正则匹配 TUI 字符输出
- **Orca** 通过注入 Hook 获取 Agent 运行状态，社区争议大，Hook 的管理和清理是大问题——卸载 Orca 后 Hook 仍可能残留在 Harness 配置里
- 早期 **Herdr** 用正则匹配终端内容判断 Agent 状态，仅适配 Claude Code 三个月就改了十次
- **10 月 6 日，Mitchell 提出 OSC 7501**：让 Harness 主动向 Terminal 上报运行状态——状态变化时通过 PTY 输出约定控制序列，支持该协议的 Terminal 就知道 Agent 在工作/等审批/已完成，无需注入 Hook、无需额外通信通道
- 协议发布 24 小时内 Amp、Factory AI 完成集成；Claude Code 两天后正式支持；Herdr 和 Orca 后来也开始用 OSC 7501 追踪 agent 状态
- 11 月，Rex 与 Herdr 共同推出 **OSC 7577**，解决程序重启后的会话恢复问题

**备注**：OSC 7501 正是你现在用的 herdr 在用的状态追踪协议。
