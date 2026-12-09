---
tags:
  - tool
  - skills
  - frontend
  - animation
status: to-try
source: https://www.xiaohongshu.com/discovery/item/6b16626e000000002501fa6e
added: 2026-12-08
---

# emilkowalski UI 与苹果级动效 Skill 合集

AI 写出的页面常常布局工整却透着廉价感，问题往往卡在交互细节和过渡动效上——比如点击毫无反馈、弹窗生硬跳出、或过渡阻尼与物理直觉不符。Sonner 与 Vaul 作者 Emil Kowalski 将大厂设计工程经验与苹果交互动效原则（曲线选择、手势阻尼、状态编排、布局抖动消除）系统化开源成了这组 Agent Skill（MIT 协议，GitHub 61.4k★）。

- 开源仓库：[emilkowalski/skills](https://github.com/emilkowalski/skills)
- 在线文档：[aiforui.dev/skills](https://aiforui.dev/skills)

## 安装方式

支持 Claude Code、Codex 等主流 Agent CLI，任选其一安装：

```bash
# 方式一：通用 npx skills CLI
npx skills@latest add emilkowalski/skills

# 方式二：Claude Code 插件市场
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
```

## 收录 Skill 清单

合集将设计工程拆解成独立可调用的能力模块，既能在编码时注入动效规范，也能在完成后做帧级审校与减法：

- **基础设计与风格**：`emil-design-eng`（前端设计工程总纲）、`apple-design`（苹果原生设计语言）、`mobile-native`（移动端原生质感）、`pick-ui-library`（UI 组件库选型）
- **动效实现与编排**：`animate`（核心动效规范）、`animate-expo`（Expo 移动端动效）、`choreograph`（多元素时序编排）、`gestures`（拖拽与惯性手势）、`animation-vocabulary`（动效词汇表）
- **动效审校与性能诊断**：`review-animations`（审查多余或僵硬动画）、`improve-animations`（定向润色）、`find-animation-opportunities`（发掘值得加动效的节点）、`remove-animations`（做减法，去掉干扰动画）、`animation-performance`（掉帧与合成层排查）、`fix-layout-shift`（消除 CLS 布局跳动）
- **原型与品味打磨**：`prototype`（快速交互原型）、`break-ui`（边界/极端状态压力测试）、`learn-taste`（提炼目标审美偏好）、`ask-emil` / `ask-sonner`（按 Emil 与 Sonner 思路答疑）
