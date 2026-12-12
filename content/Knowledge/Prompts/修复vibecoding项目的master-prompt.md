---
type: Prompt
tags:
  - prompt
分类: 工程/重构
目的: 在项目被 AI 改乱之前，让它先读完历史、找真实意图、质疑方向、大幅简化，再动手
source: https://x.com/gabriel1/status/2130749150522114306
added: 2026-12-12
updated: 2026-12-12
提示词: |-
  before you do anything, read every single prompt i ever wrote about this project, the raw prompts and full transcripts, not summaries, with strong recency bias. then take 10 steps back and in an unbiased way think deeply about what my real intentions are, not what i literally typed. like 90% of the things i've said probably don't matter for the real goal, find the 10% that does. question every big picture decision we've made, and EXHAUSTIVELY consider options. then ruthlessly simplify, and prove everything works instead of assuming it.

  the way people work with ai is by adding more stuff all the time and never zooming out, so assume the important abstractions and core data objects are extremely overly complex or maladapted, with layers of slop and patching on top that no one has ever questioned. we want to ruthlessly get rid of all that.

  intent is vast, instructions are only tiny pointers in space. this whole thing is more about the vibe and the way of thinking than exact rules. every time i give you a hard rule you lose like 10 iq, so don't treat anything here as a checklist. treat it as pointers to where i want to go, and then use reason.

  the end goal: when i look at what you made, i should feel in my stomach "holy fuck, i get it, this is so much simpler and so much closer to what i actually wanted".
---

这份 prompt 有 19000 字，但最要紧的一句在最前面：**别把它当清单用**。

> intent is vast, instructions are only tiny pointers in space. every time i give you a hard rule you lose like 10 iq.

大部分「修复 AI 烂项目」的提示词会给你一套流程：先读、再想、然后改。这套东西恰好相反——它给的是思考方向，明确要求模型不要机械执行。如果你只抄走一个五步流程，等于把作者最反对的东西留下了。

## 它要解决的问题

作者观察到的现象是：人用 AI 的方式永远是「要一个东西、加进来、某处坏了、打个补丁、重复」。每一步局部都合理，但从来没人拉远看过，一段时间后没人记得早先那些东西为什么存在。于是核心抽象和数据对象已经极度过度复杂，上面叠满了没人质疑过的补丁。

所以第一句指令就是：**先假设你的项目已经烂了**，然后去验证这个假设。

## 五个真正起作用的动作

**读遍全部历史，强近期偏置。** 不是读摘要，是读原始 prompt 和完整对话。越新的越算数，旧的是背景不是命令；两条冲突时新的赢，除非新的明显是一次性说法。

**退后十步找那 10%。** 我 90% 的话可能和真实目标无关，找到那 10%。「像 90% 的废话里找出真正要什么」——这是整份 prompt 里最难执行、也最值钱的一条。

**写出 10 个方差递增的方案。** 从最无聊最安全的到最疯狂的，然后各取最好的部分。作者补了一句：多想一个选项，和多研究一个选项，不是一回事。最好的答案常常是让大部分工作消失的那个。

**质疑每一个大方向决定。** 原文给了 16 条提问模板，随便摘几条够用的：我们以为有什么、其实没有的是什么？本该好、其实坏的是什么？完全缺失、我们从没聊过的是什么？这个抽象配得上它的位置吗，还是因为看着干净才加的复杂度？如果简单 10 倍会是什么样，我们会失去什么——大概率比想的少。我们是不是在为自己的测试和例子优化，而不是为真实的东西？

**证明它，别假设它。** 结尾那句验收标准很具体：你看着做出来的东西，肚子里应该有一句「操，我懂了，这简单多了，也更接近我真正想要的」。而且必须是真的，不是嘴上说。

## 简化的时候删什么

作者给了一张很实用的单子，可以直接对着查：

- 缓存、重试、fallback、队列、后台任务——删掉再测，没变慢就永久删
- 两套做同一件事的方式（两种格式、两条代码路径、一个概念的两个版本）——留一套
- 没人改的配置项——硬编码成实际用的那个值
- 为永远没来的未来造的通用框架、插件系统、「灵活层」——换成平铺直叙的版本
- 存在多处、被同步和复制的状态——收敛到一处，保存和同步这类问题整个消失
- 能简单解决时的重工具——用最简单的配置拿到最高性能，别为了「更好」重写技术栈
- 为单个例子做的局部优化和特例——删掉，修通用的问题

目标是砍掉 2-4 倍体积，同时效果一样或更好。代码里还给了具体手段：分支从 5000 砍到 2000、删死代码和无用依赖、严格类型零错误、用可辨识联合和穷尽 switch（新增一种类型时所有没处理的地方都变成类型错误）。

但有一句警告值得记住：**不要为了变小而用 hack。** 诚实问自己「这真的简化了吗，还是只是把复杂度挪到了十个文件里」。简单意味着更容易理解，不只是更短。

## 怎么用

先让它交第一份回复，里面应该有你真正想要什么、最该质疑的几件事、缺了什么的清单、五个方向以及推荐哪个、简化前后对比、它跑过的检查、它要问你的问题。看完再回「直接全部修好」，或者逐条回答。

作者自己补充：这份 prompt 里顺手带了他的 UI 修复清单，如果想保持外观不变，要额外说一句「除了修 bug 不要改代码输出」。

一个边界：这套东西适合「已经被 AI 改乱、复杂度失控」的项目。全新项目用不着这么重的流程，直接写就行。
