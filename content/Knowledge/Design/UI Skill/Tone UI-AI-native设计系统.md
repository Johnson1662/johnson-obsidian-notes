---
type: Tool
tags: [fav, design, ui, design-system, skill, css, tone-ui]
source: https://x.com/realchendahuang/status/2132669884391927874
added: 2026-12-15
platform: x
author: @realchendahuang
---

Tone UI 是一套 AI native 设计系统，作者打磨了一个月才放出。它的初心写得很直白：让再「愚蠢」的 AI 也能靠搭积木的方式，设计出至少不那么丑的前端页面，取个保底。系统覆盖面从组件、颜色、字体到间距，采用渐进式披露的原则，把规范拆成 AI 能一处处消化的粒度；官网提供一键复制的提示词，让模型直接复用；还提供 `install.sh` 把一整套 skill 装进 Claude Code 之类的 agent。口号是「让世界没有靛紫色和冗余的解释性文案」——一句话点中了 AI 生成界面的两大通病：满屏靛紫渐变，和到处堆没人看的解释性小字。

官网 `tonenote.chendahuang.com`，源码 `github.com/realchendahuang/tonenote`。

以下是我逐帧看演示视频后记下的实际形态，不是推文原文：它的组件区有按钮、表单、评分、步进器、标签输入、图表（折线/柱状/环形/仪表盘）等一整套；字体页能切小米 MiSans、华为鸿蒙、OPPO Sans、系统原生，并列出 400/500/600 三档字重的样张；设计语言的识别度来自「超椭圆圆角」——演示里有个可拖拽的圆角编辑器，圆角不是普通 border-radius，而是 `corner-shape: superellipse(...)`。

![](../../_assets/tone-ui-超椭圆圆角编辑器.jpg)

最有意思的是把设计令牌做成可视化调参面板（演示里叫「秒纸」）：直接拖出 `--tone-radius: 22px`、`--tone-glass-blur: 18px`、`--tone-spring: 420 / 34` 这类 CSS 变量，改完点「应用校验」就能看到效果。

![](../../_assets/tone-ui-秒纸token调参.jpg)

它还带一个 `audit` 校验 skill：把代码里写死的 `border-radius: 12px` 自动换成 `var(--tone-radius-xl)` 并补上 `corner-shape: superellipse(1.75)`，相当于让 AI「照着规范改，而不是自由发挥」。首页标注总量 188 个组件、40 条规范，并给出一行安装命令 `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`。

![](../../_assets/tone-ui-audit校验与安装.jpg)

![](../../_assets/tone-ui-字体规范.jpg)

![](../../_assets/tone-ui-表单组件.jpg)

![](../../_assets/tone-ui-图标组件库.jpg)

![](../../_assets/tone-ui-图表组件.jpg)

用之前得知道边界。评论区有人提醒同赛道已有 OpenUI 项目、且更完整，还叠加第三方依赖，所以单纯比「有没有组件库」它未必有新意；作者回应说会去吸收对方精华。另有几位实测反馈：slider 拖动数字不跟着变、某些组件（如切字体后上方展示不更新）没有联动、弹层透明度偏高会透出底层文字；也有用户点进去找不到 pricing 页，反过来说明目前是免费开源的。作者说在持续 push 修。所以把它当成「一套能让 AI 少翻车的保底规范 + 可迭代的 skill」来用比较合适，别指望开箱即完美。和库里 [Semi Design 与 Liquid Glass](Semi-Design与Liquid-Glass.md) 是同类思路——Semi 给组件结构、Liquid Glass 给视觉皮肤、Tone 给一套 AI 能消化的完整规范加自动 audit。
