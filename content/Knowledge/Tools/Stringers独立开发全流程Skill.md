---
tags: [fav, tool, skill, ios, indie]
status: to-try
source: https://github.com/komako-workshop/stringers
added: 2026-12-08
platform: x
---

# Stringers：海外独立 App 开发全流程开源 Skill + MCP

> 整理自 X `@stringers_cn`（[原帖](https://x.com/stringers_cn/status/2129854717132247540)）与官方仓库 [komako-workshop/stringers](https://github.com/komako-workshop/stringers)（MIT 协议）。

针对用 AI 做海外移动端 App（SwiftUI / Expo / Flutter）时容易出现的“拍脑袋找需求、AI 模板脸、付费墙乱定价、提审被拒”问题，Stringers 把 7 个环节的实测素材、扫描器与商业数据库打包进了同一个 Skill + MCP 工具栈：

1. **找方向（Discover）**：52 万款 App 估算收入与下载量、7 天增速、430+ 细分赛道、300+ 早期黑马、1,240 万条评论（支持按 1–2 星与最近天数并排筛同类产品差评找共性痛点）、4 大广告库与 DuckDB SQL 查询。
2. **做设计（UI Design）**：301 套真实 iOS UI 风格（含数值化 `DESIGN.md` + 4 张模拟器界面图），让 Agent 按品类调性在 `?pick=` 面板选出对比候选并锁定设计系统，避免默认紫蓝渐变模板脸。
3. **加动效（60fps Motion）**：100 个 60fps 移动端交互动效（支持 SwiftUI 与 Expo），网页端可直接试手感（如弹簧余额计数器、AI 光球等）。
4. **改付费墙（Paywall）**：166 款高收入 iPhone App 真机引导流程与付费墙逐屏截图，附订阅扣费吐槽率（Backlash %）作参考基准，辅助生成 StoreKit 2 付费墙。
5. **做商店页（Store & ASO）**：1,000 款美区赚钱 iOS 商店页原图 + Apple Ads 实时查词 + 5 张 1290×2796 商店截图设计模式。
6. **防拒审（App Store Preflight）**：零依赖离线 Python 扫描器（`stringer-preflight`），覆盖 **26 项 App Store 审核红线**，输出 `file:line` 与苹果指南条款，并带提交前 `PreToolUse` 检查钩子。
7. **拍广告（Promo Ads）**：814 条连投 60–865 天的常青视频广告原片与拆解（含 26 套投放打法与 15 秒启动脚本模板）。

## 本地离线 vs 在线 MCP 的边界

根据作者在评论区补充：
- **纯本地离线免费**：UI 风格设计规范与 26 项上架预检脚本装上 Skill 后直接离线跑，不依赖联网。
- **在线 MCP（52 万款 App 数据与广告库）**：通过在线 20-Tool MCP 提供；**未登录每天限 8 次试查**，免费登录后可解锁全套 20 个工具。
- **网页免登预览**：可在 [stringers.io/styles](https://stringers.io/styles/) 浏览 UI 风格与免费库。

## 安装方式（来自官方 README）

- **通用 CLI（Claude Code / Cursor / Codex）**：
  ```sh
  npx skills add komako-workshop/stringers
  ```
- **Claude Code Plugins（Skill + MCP 打包安装）**：
  ```text
  /plugin marketplace add komako-workshop/stringers
  /plugin install stringer@stringers
  ```
