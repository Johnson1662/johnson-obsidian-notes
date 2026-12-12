---
type: Tool
tags: [fav, design, ui, mcp, skill, react]
source: https://x.com/awe0_io/status/2131376173087416731
added: 2026-12-12
platform: x
author: @awe0_io、@guochen622
---

两个可以直接交给 AI 用的设计系统，解决的是同一个问题：让 Agent 写前端时不要自由发挥。

## Semi Design：字节的设计体系

`DouyinFE/semi-design`，约 1.07 万星，MIT 开源，抖音前端团队开发，内部打磨近两年，服务超过 10 万名内外部用户。

规模上：70 多个现成 UI 组件、3000 多个设计变量、20 多种语言，深色模式、品牌主题、全球时区都覆盖。

真正让它和普通组件库不同的，是它同时提供了 **MCP 和 Skills**，让 AI 可以直接读取组件文档和开发规范。也就是说，用 Claude Code 或 Codex 写前端时，模型不是「凭记忆模仿某个设计风格」，而是读到字节在实际业务里打磨出来的那套规则。

```bash
git clone https://github.com/DouyinFE/semi-design
# 按仓库 README 配置 MCP 与 Skills
```

适合的场景：中后台、企业级应用、需要成体系组件的项目。

## Liquid Glass：苹果风格的视觉库

`liquidglass.onemorethink.dev/docs`，一个模仿苹果 Liquid Glass 的视觉库，带光线折射、背景模糊、动态高光和流畅动效。

用法很直接：把文档链接甩给 Agent，附一句：

> 参考这套设计系统，实现苹果风格的液态玻璃 UI，包含光线折射、背景模糊、动态高光和流畅动效

这条推文的标题是「受够了浓浓的 AI 味审美」。它点出的问题是真的：让 AI 自由发挥，出来的都是深蓝配紫色渐变、卡片套卡片、发光圆球那一套。给它一个具体的参照系，结果立刻不一样。

## 两者的区别

Semi Design 是「组件层面的规范」，解决按钮、表格、表单项长什么样、怎么组合。Liquid Glass 是「视觉层面的参照」，解决整体的光感、材质、动效质感。

一个给的是结构，一个给的是皮肤。项目里两个都用也不冲突：组件用 Semi，视觉风格参考 Liquid Glass。

配合库里那篇《AI 界面的六条硬约束》一起看：那篇讲的是「怎么跟 AI 描述你要什么」（黑名单、真实设计流派、物理手感），这两套库是「直接给它一个可以照着做的东西」。
