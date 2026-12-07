---
tags: [fav, prompt]
status: to-try
source: xiaohongshu（小林AI资讯整理）
added: 2026-12-07
platform: xiaohongshu
---

# 让你的 Prompt 带点妄想（lauren@poteto）

**是什么**：4 条看似离谱、层层递进的 prompt——挑战性能极限→削减复杂度→自动化验证→形式化。

1. `Make this 100x faster`——让 AI 重审整个系统找瓶颈、冗余计算和架构级优化
2. `Delete half the codebase without breaking anything`——找重复实现、无效模块、历史遗留，删一半不破坏功能
3. `Turn every bug we've ever fixed into a property test`——修过的每个 bug 固化为属性测试
4. `Find all implicit invariants, formally prove them or find counterexamples`——找出所有隐含不变量，形式化证明或给反例

**下一步**：第 3 条与你"自演化固化检查"的习惯同构——治理代码库时组合使用。
