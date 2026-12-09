---
tags: [fav, skill, refactoring]
added: 2026-12-07
source: https://github.com/tt-a1i/simplify-codebase
platform: xiaohongshu
---

# simplify-codebase治AI屎山.md

脱胎于 DeepSeek Harness 仓库的代码清理 Agent Skill，理念：Simplify the codebase without breaking it。

- **仓库**：https://github.com/tt-a1i/simplify-codebase
- **安装**（二选一）：
  ```
  让 Codex 安装：Install the simplify-codebase skill from https://github.com/tt-a1i/simplify-codebase
  ```
  或手动：
  ```bash
  git clone https://github.com/tt-a1i/simplify-codebase.git ~/.codex/skills/simplify-codebase
  ```
  其他支持 SKILL.md 的 Agent 环境放入各自 Skill 目录即可。内置可交互 Cleanup Map，renderer 需 Node.js ≥18，无额外 npm 依赖。

- **四大机制**：Divide 按模块边界多子代理并行清扫（主代理协调跨模块契约）；Reduce 清不必要抽象、重复定义、冗余接口、无意义转发层；Preserve 确认真实调用关系后直接动手改、不破坏行为与契约；Verify 跑通已有测试/类型/Lint/构建，汇总修改与剩余风险。
- **使用示例**：`使用 $simplify-codebase 审计这个仓库，列出最安全、收益最高的简化候选。不要修改文件。`（只读审计）；删除高置信度偶然复杂度、复核 PR 建议、生成 Cleanup Map 等用法见仓库 README。
