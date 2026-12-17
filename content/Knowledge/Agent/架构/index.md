# 架构

- [Agent-Harnesses可视化拆解-Pi-OpenCode-Hermes-OpenClaw](Agent-Harnesses可视化拆解-Pi-OpenCode-Hermes-OpenClaw.md) — 把模型变成 Agent 的，是包在模型权重外面那层 Agent Harness：它负责拼装提示词、执行工具、管理上下文、持久化会话与执行安全边界。
- [Personal Agent 架构拆解（Grok Bot）](Personal Agent 架构拆解（Grok Bot）.md) — Personal Agent 和 Coding Agent 的架构不一样：Grok Bot 分主 Agent、Worker、Harness 三层，两个关键设计都围绕异步。
- [ShiritaiBot-Watcher让Agent主动感知世界](ShiritaiBot-Watcher让Agent主动感知世界.md) — Watcher 的想法是给 agent 一个统一的「探针」抽象：Toolset 加 Skill 定义它能感知什么，Probe 负责实际观测。
- [Anthropic的15篇Agent工程博客](Anthropic的15篇Agent工程博客.md) — 设计模式、上下文、记忆、验收、安全五个模块，共同点是把判断从模型身上挪到工程约束上。
- [多Agent编排器的四个工程问题](多Agent编排器的四个工程问题.md) — 能力注入、通信、容错、上下文交接，用 T3 Code 和 Orca 对照两种路线。
- [语言即harness-从土豆姐的分层图到AEL](语言即harness-从土豆姐的分层图到AEL.md) — 语言就是 harness，工程师往上移到框架、库、语言层；SDD 的规格必须变成可机械验证的约束。
- [Function-Calling怎么保证输出格式](Function-Calling怎么保证输出格式.md) — 训练、受限解码、harness 入参校验三层，格式对不等于参数对。
- [Proactive-Agent-Platform-目标与Super-Agent](Proactive-Agent-Platform-目标与Super-Agent.md) — 把公司当成 agent 的服务对象：Goal、Routine、Subscription、Finding、Task，以及一个替人做编排的 Super Agent。
- [Harness-Loop-Graph三层定位](Harness-Loop-Graph三层定位.md) — agent 失败先分清是空间、时间还是结构坏了：harness 八项职责、循环六级阶梯、图的四种形态。
- [数百Agent长时间协作-四层架构与验证器](数百Agent长时间协作-四层架构与验证器.md) — 最小循环套 swarm、三层记忆、外循环加验证器；能不能长时间跑取决于验证器够不够严。
- [Token充足时的24种Agent控制机制](Token充足时的24种Agent控制机制.md) — 狗粮循环、盲测、双生、看门狗、事件锁与权力分离等 24 种控制机制词典与高频组合边界。
- [MCP原理与传输协议-一次工具调用怎么走](MCP原理与传输协议-一次工具调用怎么走.md) — 工具名出现不代表请求已发出：Host/Client/Server 分层、tools/list 与 tools/call、stdio 与 Streamable HTTP、两个协议版本、进度/响应/去重三套标识以及断线与写操作重试。
- [个人与家庭的小型本体论工程](个人与家庭的小型本体论工程.md) — 以应用为中心让用户成了软件间最贵的中间件；用本体论（Kind/Role/Relator/Commitment）建一套共享现实模型，给 AI 一个可对齐、可执行规则的地基。
- [Agent开发规模化的四层Harness与验证分层](Agent开发规模化的四层Harness与验证分层.md) — 规模化 agent 开发的四层：Outer Loop / Inner Loop / Harness / 多 Agent 工厂；harness 四件套（代码即记忆的逆金字塔、权限护栏、技术栈护栏、验证门），以及 Claude Code 最佳实践把验证分层对上 pstack。
- [Pi-1.8源码拆解-CodingAgent与AgentSession](Pi-1.8源码拆解-CodingAgent与AgentSession.md) — 对照 Pi 1.8 源码纵向精读：Coding Agent 三包（pi-ai/pi-agent-core/pi-coding-agent）、AgentSession 六件事（状态事件、只追加持久化、模型切换、压缩五步、Bash 归会话、追加式分支树）、五个配套包与 Durable/Evals。
