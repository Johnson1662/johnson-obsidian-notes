---
type: Skill
tags: [fav, skill, writing]
status: to-try
source: https://x.com/oran_ge/status/2125789243134124334
added: 2026-12-07
platform: x
---

Orange AI 整理的一批去 AI 味 Skill，覆盖文章、排版、UI、logo、字体和海报，目标是把「一眼看出是 AI 做的」那种感觉消掉。全部在 colaskill.com 上，给链接就能取。

1. **ste80-humanizer**（[链接](https://colaskill.com/zh/ste80-humanizer/)）— 专治「不是…而是…」、三连排比、满屏破折号。两遍改写：先清习惯，再重搭句子。
2. **simpleenglish**（[链接](https://colaskill.com/zh/simpleenglish/)）— 用飞机维修手册使了四十年的受控英语写文档：短句、单义词、主动语态。
3. **ui-design**（[链接](https://colaskill.com/zh/ui-design/)）— 先定配色、字阶、间距，再写组件，目标是让人一眼看不出这是 AI 做的界面。
4. **styleseed**（[链接](https://colaskill.com/zh/styleseed/)）— 把设计决定编译成规则文件，渲染后打分；同一句提示不会每次长出不同的脸。
5. **logo-design-skill**（[链接](https://colaskill.com/zh/logo-design-skill/)）— 从简报、图形策略做到 16px、单色、反白测试；附 1400+ 真标志库，但只准研究不准抄。
6. **vane-cinematic-poster**（[链接](https://colaskill.com/zh/vane-cinematic-poster/)）— 36 种构图按影片情绪挑，中文字体按题材选宋体、黑体、手写或书法，不默认书法。

我这边的 `avoid-ai-writing` 和 `ste` 技能跟这批是同类，可以对照看谁的规则更细。

## 再加一条：DeepSeek 官方写作规范

DeepSeek 在自家 `deepseek-harness` 仓库里放了一份写作 Skill（[dsh-prose-standard](https://github.com/deepseek-ai/deepseek-harness/blob/master/.agents/skills/dsh-prose-standard/SKILL.md)），专门处理废话、重复表达、过度修饰和无意义的推理过程。它不一定要直接抄，更好的用法是把这份规范丢给 agent，让它「认真阅读这份 DeepSeek 官方写作规范，提取其中适用于中文写作的原则，结合我过去的表达习惯，创建一份专属于我的去 AI 味写作 Skill，删除机械化句式、空洞的形容词、刻意的金句和强行升华，保留我的个人语气、情绪、观点和具体细节」——从官方规范里长出一份私人版，比套通用模板更贴自己的口吻。
