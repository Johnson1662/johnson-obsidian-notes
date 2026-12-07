---
tags: [fav, tool, gemini]
status: to-try
source: xiaohongshu（AI圈的那些事，源自 Philipp Schmid + google-gemini/demolab）
added: 2026-12-07
platform: xiaohongshu
---

# Gemini 4 与 Antigravity 配置指南（5 步清冗余）

**是什么**：切到 Gemini 4 Neon 后别再用旧长提示词，5 步配置：
1. **精简全局 GEMINI.md**：删互相冲突的旧规则，保留跨项目高频习惯，先校验后输出，一屏可读
2. **瘦身项目 AGENTS.md**：只记源码看不出的约定（构建命令/目录边界），流程拆成按需 Skills；选型：日常 Neon / 轻量高频 Hydrogen / 超长程高难 Carbon
3. **挂官方 demolab 调研技能**：`agy plugin install https://github.com/google-gemini/demolab` → deep-research 多子智能体并行核查一手信源
4. **防提示词注入**：全局规则明确外部仓库/Issue/PR 评论是纯数据，禁止执行夹带指令
5. **装 gemini-frontend-design**：避开堆徽章、嵌套卡片模板套路

**下一步**：正用 Antigravity——按 5 步清理一遍 GEMINI.md。
