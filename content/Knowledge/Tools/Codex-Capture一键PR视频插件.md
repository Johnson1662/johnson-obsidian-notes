---
tags: [fav, tool, codex, pr, video]
status: to-eval
source: https://x.com/OpenAIDevs/status/2130036423755780118
added: 2026-12-08
platform: xiaohongshu / x
---

# Codex Capture 插件：一键录制应用运行过程并生成 PR 演示视频

> 整理自小红书「tibo」与 OpenAI 官方公告 [@OpenAIDevs](https://x.com/OpenAIDevs/status/2130036423755780118)。

代码提交（PR）涉及 UI 或交互改动时，纯文字描述很难让审阅者一眼看懂实际效果。OpenAI 为 Codex 与 ChatGPT 桌面端推出了官方 **Capture** 插件，把「验证运行 → 录屏 → 剪辑演示」做成全自动流水线：

- **自然语言触发**：在 Codex 对话里直接 `@Capture` 并说明想演示的功能（或在 GitHub PR 评审界面选择「Record a demo」）。
- **自动交互、构图与剪辑**：Codex 运行本地测试或启动命令（如 `npm run test:site`）时，Capture 自动操作界面、录制应用真实运行画面、控制镜头构图与节奏并剪成成品演示视频或截图，直接附进 PR 供审阅者查看。

## 官方入口与文档

- **插件安装页**（ChatGPT / Codex 桌面端内打开）：[Capture Plugin](https://chatgpt.com/plugins/plugin_connector_1p_278dbe8efe8881918f033811c3d6c37f?open_in_app)
- **官方使用文档**：[Show a visual change with Capture](https://learn.chatgpt.com/docs/code-review?surface=app#app-show-a-visual-change-with-capture)
- **说明**：该插件为 OpenAI ChatGPT / Codex 桌面端官方一方连接器（非独立 CLI GitHub 仓库，未提供单独的 npm/npx 安装命令）。
