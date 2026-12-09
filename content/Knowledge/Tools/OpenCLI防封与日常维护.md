---
tags: [fav, tool, cli, browser, opencli]
status: used
source: https://github.com/jackwener/opencli
added: 2026-12-08
platform: x
---

# OpenCLI：高频采集防封与日常更新经验

> 整理自 X `@dashiAIxz`（[原帖](https://x.com/dashiAIxz/status/2129859350198137013)）与官方仓库 [jackwener/opencli](https://github.com/jackwener/opencli)。

OpenCLI 通过复用本地已登录 Chrome 浏览器会话，把 B 站、小红书、X、抖音等 170+ 站点变成结构化 JSON CLI（零导出 Cookie、零内置 LLM Token 开销），日常也被用于本机定时收藏整理与浏览器自动化。

## 高频调用的风控实践（`@dashiAIxz` 团队半年实测）

- **日常高频查询安全度较高**：十余人团队高频查询小红书、抖音等平台半年未出现警告或封号。
- **两条保底习惯**：
  1. **用小号，不用主号硬赌**：虽然实测安全，但自动化高频调用并非零风险，尽量用专用小号跑脚本。
  2. **勤更新 CLI 版本**：平台反爬与签名算法会迭代，OpenCLI 适配器也在持续跟进；拿半年前的旧版本硬撞最新风控接口极易触发警告。

## 安装与升级（来自官方 README）

- **CLI 安装 / 升级**（需 Node.js >= 20.18.1）：
  ```sh
  npm install -g @jackwener/opencli
  ```
- **Chrome 插件**：[Chrome Web Store - OpenCLI](https://chromewebstore.google.com/detail/opencli/ildkmabpimmkaediidaifkhjpohdnifk)
