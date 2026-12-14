# 上下文

- [Agent时代RAG与上下文学习原理](Agent时代RAG与上下文学习原理.md) — 大模型的本质是在词表上对下一个 Token 做概率采样（受 temperature 等参数调节），遇到训练语料之外的知识时同样会一本正经地预测出「看似流畅的下一个词」，且它自己并不知道自己在编造。
- [上下文瘦身与硬约束替代提示词](上下文瘦身与硬约束替代提示词.md) — 三步瘦身：先筛规则、能转成 lint 和测试的转掉、剩下的做消融对照；质量掉了先缩范围或清上下文。
- [从Session到Multi-Agent-缺失的三层结构](从Session到Multi-Agent-缺失的三层结构.md) — 作者把这些别扭按从小到大的尺度拆成三层：单个 Agent 内部的 Session 和上下文、Agent 自身的生命周期、多个 Agent 之间的经验传递。
- [上下文工程的三层治理](上下文工程的三层治理.md) — 时间轴上清理、压缩、异步换血压低窗口，外部记忆守真值，子代理隔离高噪探索。
- [跨agent共享记忆中心](跨agent共享记忆中心.md) — 本地 markdown 加 git 存个人记忆，所有 agent 通过一份目录或一层 MCP 读写，换工具不用重新调教。
- [RAG八种架构选型](RAG八种架构选型.md) — 从 Naive 到 Agentic 的八种检索架构各解决什么问题，以及选型要回答的五个问题。
- [Agent-Memory与离线做梦机制](Agent-Memory与离线做梦机制.md) — Anthropic Agent Memory 四层栈、宝可梦与 CL-Bench 实证发现，以及离线 Dreaming 五项核心能力与权衡。
