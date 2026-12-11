---
type: Tool
tags: [fav, tool, google, agent, product]
status: to-eval
source: https://x.com/fanxing321/status/2130597559198695449
added: 2026-12-09
platform: x
---
- **官网**：https://stitch.google.com
- **CLI**：`@google/stitch` 0.13.0（2026-11-17 发布）
- **状态**：waitlist 实验，2026-11-18 开放全球排队，Google AI Ultra 用户优先
- **申请**：Stitch Loop waitlist

推文只有一句「可能是 ai 时代以来 Google 推出过最牛逼也最让人感到震撼的产品」，没给截图也没展开。查下来这是 2026 年 11 月 18 日 Google Labs 发布的产品智能体，官方定义是：**一个长期运行的产品 agent，连接你的代码库和线上指标，持续改进你已上线的产品**（"Stitch Loop is a long-running product agent that connects to your codebase and live metrics to continuously improve what you've shipped"）。

它和 Stitch 画布是两个东西，官方说的是「Together, Stitch and Stitch Loop are steps toward our broader ambition for Stitch」——画布负责把想法做成界面，Loop 负责产品上线之后的持续优化。输入不是提示词，是代码库、日志、用户行为和反馈，接法是 180+ 集成、自定义 MCP server、本地 CLI 上传；输出也不是设计稿，是带证据的 insight、solution 和 GitHub PR。

每个 loop 按四阶段跑：**Suggestions** 基于产品证据找出朝目标推进的机会，给带证据的 insight；**Solutions** 为每个 insight 给一个或多个方案，含取舍、范围，必要时带视觉方案；**Build** 在隔离的云端沙箱里写代码并开 PR 等审批；**Reflect** 持续监控线上数据，从正负结果里学习，目标达成后继续盯指标会不会回弹。官方对边界的表述很硬：「You always have the final call. Nothing merges until you review the PR.」

Reflect 是最容易被忽略的一环，也是它和普通代码生成工具的分水岭。多数「AI 优化」做到代码改完就结束，Loop 把改动和线上指标重新连起来——指标没改善甚至变差，下一轮 insight 要据此调整。

内置三个 loop：**Cybersecurity**（组合 Gemini 4 Carbon 的网络安全能力和 Google DeepMind 的 CodeMender，扫漏洞、附证据、开 PR 提修复）、**Latency**（围绕性能目标找优化点）、**Accessibility**（围绕无障碍问题提改进）。除这三个还允许自定义，比如「提升 checkout conversion」——所以它不只服务工程指标，也能围绕产品指标工作，前提是目标可定义、可度量，且有足够的产品上下文。

CLI 在 0.13.0 里把术语从 priority 统一成了 loop（旧的 `--priority` 仍兼容）。一条最小链路是：`stitch enable loop` → `stitch login` / `stitch github login` → 建 workspace 绑仓库 → `stitch create loop --objective "Reduce checkout friction"` → `stitch generate insights --loop <id> --watch --notify` → `stitch find insights` → `stitch generate solutions`。不确定走到哪一步时跑 `stitch status --flow loop`，它会告诉你下一步该执行什么。自动化时更该常用的是 `--schema`：Loop 还是实验特性，资源和 flag 可能不升主版本就变，与其背命令不如每次先确认字段。

两条边界值得先说清楚。一是 **PR 是提案不是部署**，它不会自动合并，合并前必须有人 review，cybersecurity loop 扫出来的漏洞也仍然要人判断真假、影响面和是否符合团队规范。二是 **它需要真实的生产上下文**，日志、行为、反馈、指标越完整 insight 越可靠；数据源本身有问题，它只会更快地基于错误信息提方案。

适合它的团队画像比较具体：产品已上线有真实用户、有可访问的 GitHub 仓库、拿得到日志或反馈数据、能给出明确可度量且有明确时间范围的目标。反过来说，连指标都还没埋的项目，用它只会得到一堆看起来很合理的空转。目前它仍是 waitlist 状态，官方没给 GA 日期也没给按 loop 计价的方式，写进团队流程时按「申请制、实验性、可能变化」来设计比较稳妥。

> 推文本身只有一句话，以上内容来自 Google 官方发布博客、`@google/stitch` 0.13.0 的 README 与 npm 信息，以及 stitchprompt.com 2026-11-23 的整理文章。
