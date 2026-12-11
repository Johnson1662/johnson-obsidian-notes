---
type: Skill
tags: [fav, tool, skill, learning]
status: to-try
source: https://x.com/jinglian/status/2130280844464169164
added: 2026-12-09
platform: x
author: 前端哥Liam（@jinglian），原帖 @cheesecake_9
---
- **仓库**：https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md
- **安装（Gemini）**：Skills 页 → Create with Gemini → 把上面这个 SKILL.md 链接直接发给它，生成技能即可
- **触发词**：`teach me` / `tutor me` / `quiz me` / `drill me` / `help me master` / 教我 / 辅导我 / 考考我 / 帮我掌握

华尔街量化机构 Jane Street 开源的技能，把模型从「给答案」改成「逼你想」。它的 SKILL.md 写得很清楚：只在用户明确要求被教、被考、被练到掌握时触发，用来解答一次性的「X 是什么」不启用。

实际跑起来是四步。先拆 4–10 个子技能，用 3–5 道由浅入深的诊断题摸底，每次只问一道，不讲解、不给提示，答不上来也可以直说不知道。摸完生成一张 0–5 级的技能图谱——0 未接触、1 听说过、2 能跟上理解、3 提示下能用、4 可独立应用、5 能处理边界并讲清原理，默认通关线是每项 4/5。之后一轮一轮提问，答错不直接纠正，继续追问逼自己找漏洞；穿插抽查，忘了就降级重练。

![诊断阶段：摸底第 4 题，以及摸底完成后的能力总结](../../_assets/socratic-tutor-诊断.jpg)

UP 主实测拿它学 Gemini Notebook，从摸底到出图谱不到十分钟。诊断题问得很刁：「如果要推进一个包含几十份资料的长期研究项目，用 Notebook 和直接开普通聊天窗口上传文件，最本质的区别是什么？」第四题问「资料出现相互矛盾、部分引用的 Google Docs 被更新了，你怎么管理跨端同步、沉淀已有结论、防止旧信息污染后续回答」——直接答不上来。

生成的图谱六项：核心定位与工作区架构 2/5（当前焦点）、资料管理与上下文隔离 3/5、多模态产出与深度定制 2/5、测验闪卡与学习工作流 1/5、笔记沉淀与跨端双同步 0/5、资料保鲜与矛盾源治理 0/5，总完成度 27%。这个诊断精度比大部分人的自我评估准。

![技能图谱：六项分层打分、overall 27%、标出当前焦点，以及随时可用的进度指令](../../_assets/socratic-tutor-技能图谱.jpg)

学习过程中可以随时打指令：`show progress`、`harder`、`easier`、`just tell me`、`save state`。最后一条是断点续学，长项目必需。

两个实测出来的坑。一是它在 Gemini 上跑得好，换 Claude 效果会差一截；二是遇到需要专业判断的内容它会露怯——有用户反馈「能抛出些科普小知识，但你稍微反驳一下它立刻认怂，一有压力就站不住脚」。所以适合学有明确对错的结构化知识（工具用法、学科概念、协议细节），不适合拿它练需要论证的观点。
