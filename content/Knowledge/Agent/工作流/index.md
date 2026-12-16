# 工作流

- [Cindy多智能体并行编程工作流教程](Cindy多智能体并行编程工作流教程.md) — | Lead | 当前会话主 Agent | 拆解、派发、合并、记录 | 禁止写业务代码；全自动不问人，决策点取推荐项并记录；只能提议的改动只记录不执行；例行回合沉默或一句话，仅在需要凭据/停摆/[!]/交付时提醒 |。
- [Greg-Isenberg-AI智能体实战指南](Greg-Isenberg-AI智能体实战指南.md) — 大多数人每天用 AI 只发挥了不到一成的能力——原因不在模型，而在于模型周围缺少一套固定基础设施：清晰的派活简报、纯文本记忆、可复用技能、量化评测、审美标准、多代理分工与定时巡检。
- [卡兹克多AI协同调度Skill](卡兹克多AI协同调度Skill.md) — 负责审方案的模型被定义成「顾问」角色：它看的是实际的代码、文件、配置和数据，回来要分别说清楚事实出入、潜在风险、有没有更好的做法、哪些事情没法核实。
- [Personal-AI-OS-Vibe-Working](Personal-AI-OS-Vibe-Working.md) — 把已有设备、文档和模型重新组织成个人生产系统：按能力分工设备、按业务分工 agent，L0 程序、L1 Skill、L2 Agent 三层各管一类事。
- [多Agent并行协作方案-四角色四阶段](多Agent并行协作方案-四角色四阶段.md) — 我、Gemini、Codex、DeepSeek 四个角色分工，P1 独立盲写、P2 双核审校、P3 人工拍板、P4 验收交付，靠文件所有权和 ≤2 轮上限把多模型协作压成流水线。
- [信任agent的三支柱-验证技能评估与agent友好架构](信任agent的三支柱-验证技能评估与agent友好架构.md) — Cursor 的 Lauren Tan 怎么从紧盯每个 agent 爬信任曲线到敢让它们自动合并 PR（一个月 2500 张）：验证三关与 swarm 独立验收、pstack 的 potato mode 三段流水线（how/why/sharpen → architect/arena/TDD → 验证）、Dune 五规则把架构改成 agent-friendly，外加平行派工、自动进单与和新手六步。
