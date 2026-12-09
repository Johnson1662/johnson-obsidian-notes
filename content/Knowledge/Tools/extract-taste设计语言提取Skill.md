---
tags: [fav, tool, skill, ui, design]
status: to-try
source: https://github.com/ibelick/skills
added: 2026-12-08
platform: xiaohongshu
---

# extract-taste（ibelick/skills）：从参考网站/截图反推整套代码级设计语言

> 整理自小红书「梅干菜烧饼不加肉」与官方仓库 [ibelick/skills](https://github.com/ibelick/skills)（MIT 协议，归属 Julien Thibeaut）。

做前端最容易翻车的是让模型直接从零生成界面——模型往往按默认均值吐出带塑料感的模板。**`extract-taste`** 的思路是把「视觉参考」先翻译成可执行的设计系统：丢给它任意喜欢的官网 URL、图片或视频，它先提取出**配色板（palette）、字体与字阶（fonts & type scale）、留白比例与核心特征元素**，重建成一块可编辑、可交互的代码画布，再让代码智能体严格按照这套提取出的设计语言生成页面。

仓库 `ibelick/skills` 还打包了一组配套 UI 工程技能（同仓库可一并选用）：
- `create-design-md`：把现有产品的设计 Token 与规范沉淀为 `DESIGN.md`
- `baseline-ui` / `improve-ui`：清理间距、层级、排版并按界面审计生成修复计划
- `fixing-accessibility` / `fixing-metadata` / `fixing-motion-performance`：修无障碍、元数据与动画卡顿

## 安装方式（来自官方 README）

- **全量安装仓库内所有 UI Skills**：
  ```sh
  npx skills add ibelick/skills
  ```
- **仅安装 `extract-taste`**：
  ```sh
  npx skills add ibelick/skills --skill extract-taste
  ```
- （本地仓库根目录安装：`npx skills add .`）
