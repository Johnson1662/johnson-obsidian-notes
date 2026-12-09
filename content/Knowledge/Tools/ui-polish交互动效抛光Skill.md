---
tags:
  - tool
  - skills
  - frontend
  - animation
status: to-eval
source: https://www.xiaohongshu.com/discovery/item/6b07c2eb000000001603e050
added: 2026-12-08
---

# `ui-polish`：Vibe Coding UI 交互与动效抛光 Skill

Vibe Coding 生成的前端页面最常见的硬伤集中在两端：要么完全「死板」（生硬闪切、点击按钮零反馈），要么「用力过猛」（所有元素统一挂 700ms 弹簧回弹）。视频与封面截图演示的 `ui-polish`（`ui-polish / motion lab`，标注为 `A Claude Code Skill`）主打在不重写业务的前提下，为已成型的界面补齐合乎风格克制的微交互与动效质感。

- **来源标注（重要）**：原小红书笔记、视频口播与界面截图中**均未给出开源仓库 URL、作者账号或安装命令**；全网检索同名词条多指向社区同类防 AI-Slop UI Skill（如 `anti-vibecoded-ui` 等）。若需同类可立即安装的替代品，可先用已开源的 [[emilkowalski-UI与动效Skill合集]]。

## 核心工作流与能力机制

从封面 `ui-polish Motion Lab`（示例组件 `Invite to Northwind`）与作者实操说明提取机制如下：

1. **先做功能与定风格，最后一次抛光**：先跑通核心业务逻辑并确定整体视觉调性（例如冷静克制的 SaaS 工具风，或偏可爱的消费级产品风），最后再统一触发该 Skill。
2. **上下文读风格并写入动效人格（Motion Personality）**：自动识别项目类型与已有界面语言，再仅添加匹配调性的交互动效，避免千篇一律的模板特效。
3. **全界面细枝末节扫尾 + 10x 慢放校验**：自动补齐入场动画、列表插入挤占跳变、边缘小按钮点击态反馈及加载状态；界面截图标注融合了 31 个来源规范（Emil Kowalski、Rauno、Vercel、Apple HIG、Material 3、Carbon、NN/g）、预设 9 类实测动效 Bug 检查项，并在 **10x 慢速胶片序列（Slow-mo filmstrip）** 与 `Reduced motion` 开关下对比诊断 `Inert` / `Forced` / `ui-polish` 三种状态。
