---
tags: [fav, skill, refactoring]
status: to-try
source: https://github.com/tt-a1i/simplify-codebase
added: 2026-12-07
platform: xiaohongshu
---

# simplify-codebase：专治 AI 屎山

**是什么**：脱胎于 DeepSeek Harness 仓库的代码清理 Agent Skill，理念：Simplify the codebase without breaking it。

**四大机制**：
1. **Divide**：按模块与所有权边界拆任务，多子代理并行，主代理协调跨模块契约
2. **Reduce**：清不必要抽象、重复定义、冗余接口与状态、无意义转发层——目标是职责与数据流更直接
3. **Preserve**：确认真实调用关系后直接动手改，不改变行为、不误删契约
4. **Verify**：跑通已有测试/类型/Lint/构建，汇总修改与剩余风险

**进阶**：架构审查与执行分离——网页端 Pro 模型通读仓库出方案，Codex 实际改。

**下一步**：与"架构降熵 /goal"互补（那个重、这个轻），治理仓库时二选一对比。
