---
type: Skill
tags: [fav, writing, skill, 中文技术文档, 排版]
source: https://x.com/Fenng/status/2131655328446259449
added: 2026-12-13
platform: x
author: 冯大辉（@Fenng）
status: to-try
---

冯大辉维护的 `Tech-Doc-Style-Chinese` 是一份中文技术写作 Skill，覆盖技术文档、产品介绍、API 文档、界面文案的撰写、改写、校对和审阅。仓库 1.6k star，当前版本 v0.4.0，MIT 协议，除了规则还带了两个只依赖 Python 标准库的检查脚本。

它解决的问题很具体：中文技术文案里同时存在两种毛病——翻译腔（「通过该平台，开发者被赋能以实现对多个服务日志的一站式检索」）和 AI 腔（「值得注意的是，这次升级不仅仅是一次功能迭代，更是用户体验的全面提升」）。前者是英文句式硬套中文，后者是形容词和连接词堆出来的空话。这份规则把两类都压成一句话：「开发者可以在平台上集中搜索多个服务的日志」「本次升级增加了批量导出功能，可以一次导出多份报表」。

## 规则里几条能直接改稿的

- 改写时保留事实、限制、条件和确定程度。原文写「通常在 5 分钟内完成」，不能改成「将在 5 分钟内完成」——删掉「通常」就把预计耗时写成了承诺。
- 中文引号统一用直角引号「」，中英文与数字之间留白（`等待 3 秒再调用 API`、`10 GB`、`200 ms`）。
- 避免机械直译 `Success`、`Invalid`、`Bad Request` 这类状态词，避免「赋能」「抓手」「闭环」「打通」。
- 减少机械对比和空泛总结，保留作者自己的判断。「我在这台旧电脑上试了两次，感觉还是旧版快一点」这种句子要留下测试条件和「感觉」二字，不能为了简洁砍掉。
- 操作手册、部署说明、故障排查借鉴 ASD-STE100 的受控语言方法：同一概念用同一术语，每个步骤只写一个主要动作，操作前先写前置条件和风险，写清谁操作、操作什么、预期结果。

风险提示和步骤要分开写：先一句「恢复备份会覆盖现有数据」，再列编号步骤。这一点和多数文档模板相反——模板习惯把「因为……」塞进步骤里。

## 装法

```bash
npx skills add https://github.com/Fenng/Tech-Doc-Style-Chinese -a codex
npx skills add https://github.com/Fenng/Tech-Doc-Style-Chinese -a claude-code
```

Gemini CLI 用 `gemini skills install https://github.com/Fenng/Tech-Doc-Style-Chinese.git`；Antigravity 直接把仓库 clone 到 `~/.gemini/config/skills/tech-doc-style-chinese`。想固定版本就 clone `v0.4.0` 分支。

装完可以先验一句：让它校对「使用API获取数据，等待3秒。」，预期输出「使用 API 获取数据，等待 3 秒。」。仓库还提供 `scripts/lint_copy_rules.py`（规则检查，加 `--fix --diff` 可预览改动）和 `scripts/unwrap_md_paragraphs.py`（中文段落一段一行，不做硬换行）。

## 边界

它只改文字，不改信息结构。文档该不该分三节、错误码怎么分类，规则管不了。项目有自己的品牌语气、术语表时，用仓库提供的 project-overrides 机制覆盖，别改核心规则文件，否则升级会冲突。借鉴 STE 的部分只适用于操作类文档，产品介绍和界面文案按需取用。
