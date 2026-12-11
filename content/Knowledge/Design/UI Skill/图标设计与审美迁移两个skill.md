---
type: Skill
tags: [fav, design, ui, skill, icon]
source: https://www.xiaohongshu.com/user/profile/6945978e0000000032028f28/6b1bc26e000000002a00ee95
added: 2026-12-11
platform: xiaohongshu
author: skill大王王王王、呼叫麦乐鸡侠
---

小红书上有两条设计类 skill 的分享，都指向同一个问题：AI 生成的界面和图标，单看还行，放在一起就不像一家人的。

## 图标设计 skill

`Jaksenc/icon-design`，约 370 星。一个图标 skill，Claude Code、Codex、Cursor 都能用。

两种用法。从零做一套：给火焰、爱心、礼物各一个词，AI 把它们画成风格统一的一套。给已有应用补图标：照着现有图标的设计语言生成新图标，保持线宽、圆角、视觉重量的连贯。

演示里二十枚图标每枚只给一个词，放在一起看像一套。它还会检查深色背景下看不看得清，这是很多图标 skill 漏掉的环节。

作者贴的演示图是一枚火焰图标叠在网格和几何辅助线上，右下角标着 evenodd，说明它走的是路径填充规则而不是简单描边，这样图标在不同尺寸下边缘都干净。

## 审美迁移 skill

另一位作者「呼叫麦乐鸡侠」做了个 skill，目标是让 Neon（Gemini 4 Neon）和 GPT 的 UI 审美下限维持在一个较高的基准。

他的判断是 GPT 和 Claude 的代码工程能力已经够强，审美品味还差太多。同一个需求，Claude 出的界面和 Gemini 出的界面差距主要在排版、留白和配色克制程度上。这个 skill 把 Claude 的审美判断抽成规则，套到其它模型上。

作者说已开源，但帖子正文和图片里没有给出仓库地址，需要从他主页或评论区找。

## 这两个 skill 解决的是不同问题

图标 skill 管的是「单个元素的一致性」：一套图标放在一起要像同一个设计师画的。

审美迁移 skill 管的是「整体判断的一致性」：不同模型出同一个界面，审美水平要拉齐。

两者都不解决「从零想出好设计」这件事。设计灵感和方向仍然要人给，这些 skill 只是把 AI 的默认输出从平均线以下拉到平均线以上。

库里那一组设计 skill 可以对照看：《UI 设计 Skill 榜单》《emilkowalski-UI与动效Skill合集》《ui-polish交互动效抛光Skill》《苹果HIG设计规范Skill》《extract-taste设计语言提取Skill》。
