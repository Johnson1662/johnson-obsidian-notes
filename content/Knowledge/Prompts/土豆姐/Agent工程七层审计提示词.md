---
type: Prompt
tags:
  - prompt
分类: 工程化
目的: 让 Coding Agent 按七个工程层逐层审计代码库，把概率性的模型判断转成确定性的类型、Lint、测试与验证约束
source: https://x.com/xulijian1994/status/2130178152416813538
added: 2026-12-09
提示词: |-
  先审计项目，制定改造方案和验收标准，再分阶段实施。七个方向按顺序做，前一层不稳不上后一层。

  1. Codebase Shape — 代码库设计
  Audit the codebase for structural issues that increase agent errors. Make illegal states unrepresentable through type systems, improve encapsulation and module boundaries, remove dead code and deprecated APIs. Prefer AST-based codemods over textual search-and-replace for repository-wide changes.

  2. Static Analysis — 静态分析
  Audit type checking, linting, formatting, dependency rules, and architectural constraints. Convert coding conventions into automated checks. Detect circular dependencies, import-boundary violations, unused exports, and dead code. Integrate checks into the CI pipeline.

  3. Testing — 自动化测试
  Identify critical testing gaps. Prioritize integration and end-to-end tests. Evaluate snapshot, golden, property-based, fuzzing, model-based, differential, and contract testing. Use mutation testing to verify whether existing tests actually detect defects.

  4. Formal Methods — 形式化验证
  Identify critical correctness requirements in state machines, concurrency, financial calculations, and authorization. Evaluate TLA+, Lean, Coq, Z3, and design by contract. Choose verification methods based on business risk and implementation cost.

  5. Runtime — 运行时验证
  Identify runtime invariants and business constraints. Introduce assertions, runtime verification, observability, and tracing. Evaluate deterministic simulation, record and replay, feature flags, and canary releases. Ensure failures can be detected, reproduced, and diagnosed.

  6. Feedback Loop — 反馈闭环
  Identify bottlenecks in build, testing, and CI workflows. Establish hermetic and reproducible builds, sandboxed environments, fast test loops, and automated CI gates. Minimize validation latency and token consumption. Provide actionable failure diagnostics.

  7. Agent Judgment — Agent 判断
  Audit existing AGENTS.md files, rules, skills, prompts, and code review instructions. Convert mechanically enforceable rules into deterministic checks. Retain instructions only for decisions requiring agent judgment. Build evals to measure task success, error rates, and token consumption.
---
