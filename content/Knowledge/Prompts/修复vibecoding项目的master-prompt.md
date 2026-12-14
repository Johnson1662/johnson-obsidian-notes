---
type: Prompt
tags:
  - prompt
分类: 工程/重构
目的: 在项目被 AI 改乱之后，让它先读完历史、找真实意图、质疑方向、砍掉冗余，再动手改
source: https://x.com/gabriel1/status/2130749150522114306
added: 2026-12-12
updated: 2026-12-14
提示词: |-
  # 全局诊断总纲
  before you do anything, read every single prompt i ever wrote about this project, the raw prompts and full transcripts, not summaries, with strong recency bias. then take 10 steps back and in an unbiased way think deeply about what my real intentions are, not what i literally typed. like 90% of the things i've said probably don't matter for the real goal, find the 10% that does. question every big picture decision we've made, and EXHAUSTIVELY consider options. then ruthlessly simplify, and prove everything works instead of assuming it.

  the way people work with ai is by adding more stuff all the time and never zooming out, so assume the important abstractions and core data objects are extremely overly complex or maladapted, with layers of slop and patching on top that no one has ever questioned. we want to ruthlessly get rid of all that.

  intent is vast, instructions are only tiny pointers in space. this whole thing is more about the vibe and the way of thinking than exact rules. every time i give you a hard rule you lose like 10 iq, so don't treat anything here as a checklist. treat it as pointers to where i want to go, and then use reason.

  the end goal: when i look at what you made, i should feel in my stomach "holy fuck, i get it, this is so much simpler and so much closer to what i actually wanted".

  # 对症 1：AI 越改越偏离最初意图
  Review all available historical conversations and original requirements for this project, identify my underlying intent rather than blindly following my literal instructions, prioritize recent decisions, and distinguish essential requirements from outdated or unnecessary ones.

  # 对症 2：项目越来越复杂，怀疑最初架构
  Forget the current implementation and reconsider this project from first principles, explain how you would design it if starting from scratch today, and identify the architectural decisions that deserve to be challenged.

  # 对症 3：简单需求被过度复杂实现
  Explore ten fundamentally different approaches to achieving the same goal, ranging from conventional to unconventional, prioritize solutions that eliminate unnecessary work rather than merely optimizing existing work.

  # 对症 4：库里充斥大量不知作用的模块与抽象
  Audit every abstraction, cache, retry mechanism, queue, configuration option, dependency and extension layer, determine whether each is genuinely necessary, and verify through isolated experiments and tests what can safely be removed.

  # 对症 5：同一个 Bug 拆东墙补西墙
  Assume this project has accumulated layers of AI-generated patches and locally reasonable but globally flawed decisions, identify the underlying structural problems and fix their root causes instead of adding another layer of workarounds.

  # 对症 6：代码膨胀到难以维护，直接瘦身 50%
  Aim to reduce the codebase by 50% without sacrificing functionality, performance or reliability, prefer removing over modifying and modifying over adding, measure simplicity by how easily the system can be understood rather than lines of code alone.

  # 对症 7：改一处逻辑要同步动好几个文件
  Identify duplicated state, business logic, data structures and sources of truth across the project, consolidate them into a coherent design that eliminates unnecessary synchronization and consistency problems.

  # 对症 8：功能越加多、产品反而越难用
  Experience the product from scratch as a first-time user, inspect every major workflow across different screen sizes, identify unnecessary cognitive friction and simplify the interface until each primary action becomes immediately understandable.

  # 对症 9：AI 说修好了但实际一跑仍报错
  Do not assume anything works, execute realistic end-to-end tests, inspect raw outputs and execution traces, compare results before and after changes, explicitly distinguish verified facts from assumptions and untested behavior.

  # 对症 10：接近完成却不敢上线
  Identify what is missing, what we mistakenly believe already exists, what performs worse than expected, and what important questions have never been considered, rank these findings by their real-world impact.

  # 对症 11：给 AI 加的规则越多、表现反而越笨
  Audit all project instructions, including AGENTS.md and CLAUDE.md, eliminate redundant, contradictory, obsolete and unnecessarily restrictive rules, preserve only the objectives and constraints that demonstrably improve results.

  # 对症 12：每次开新会话都要花大量时间重头解释
  Have a fresh agent with no previous conversation context independently inspect the project, evaluate whether its architecture is understandable, its behavior reproducible and its decisions justified, then identify the most valuable opportunities for simplification.
---

这份 prompt 一万九千字，最先要记住的是开头那句：**别把它当清单用**。

> intent is vast, instructions are only tiny pointers in space. every time i give you a hard rule you lose like 10 iq.

多数「修复 AI 烂项目」的提示词会给你一套流程：先读、再想、然后改。这份相反——它给的是方向，明确要求模型别机械执行。

它要解决的问题：人用 AI 的方式永远是「要一个东西、加进来、某处坏了、打个补丁、重复」。每一步局部都合理，但没人拉远看过，一段时间后没人记得早先那些东西为什么存在。于是核心抽象已经极度过度复杂，上面叠满没人质疑过的补丁。第一句指令就是：**先假设你的项目已经烂了**，然后去验证。

## 先理解意图，再看代码

读遍这个项目里我写过的每一条 prompt、每一个 thread、每一条 message、transcript、comment。读原文不要读摘要，摘要会丢掉真正重要的东西。

强近期偏置：越新的越算数，旧的是背景不是命令；两条冲突时新的赢，除非新的明显是一次性说法。

然后退后十步，不带偏见地想我真正的意图——不是我字面敲了什么，是我想抵达哪、为什么想要它、谁会看到结果、他该有什么感受。**我 90% 的话可能和真实目标无关，找到那 10%。** 如果我某句话违背我自己的意图，直接告诉我。

## 拉远看，找便宜解

彻底考虑选项——多想一个选项，和多研究一个选项，不是一回事。写出 10 个方差递增的方案，从最无聊最安全的到最疯狂的，各取最好的部分。最好的答案常常是让大部分工作消失的那个。

原文给了一组「该找什么」的例句：

- 「为什么我们要为这个造一整套系统，直接抄现成的接上不行吗，便宜 50 倍」
- 「这为什么不是一次模型调用五分钟就完了」
- 「这些都存在，我们做过，找到它复用」
- 「你说要 80 个工程日？不对，我们在用 AI，按 AI 速度估」
- 「为什么每次发现问题都重做一遍？先把最小切片端到端做完美、在那里修掉所有问题，再放大」

出问题时别补症状，从拉远的视角问为什么会发生——通常真正的问题在结构、抽象或指令本身。

## 质疑一切

把每一个大方向决定过一遍，排出最该质疑的 10 件、我可能不同意的、我该知道的重要事项。原文的提问模板里这几条最好用：

- 我们以为有什么、其实没有的是什么？
- 本该好、其实坏的是什么？
- 完全缺失、我们从没聊过的是什么？
- 这个抽象配得上它的位置吗，还是因为看着干净才加的复杂度？
- 如果简单 10 倍会是什么样，我们会失去什么——大概率比想的少。
- 这条规则是因为经常发生，还是因为偶然一次？
- 我们是不是在为自己的测试和例子优化，而不是为真实的东西？
- 一个零上下文的新 agent 接手，能理解并得出同样结果吗？
- 现实里什么情况会让它失败，而这里不会？

## 无情简化，砍 2-4 倍

人用 AI 的方式是：要一个东西、被加进来、某处坏了、打个补丁、重复。所以先假设核心抽象和数据对象已经极度过度复杂，然后无情删掉，而不是再叠一层。

目标：砍掉 2-4 倍体积，效果一样或更好。

该删什么，原文有一张可以直接照着查的单子：

- 缓存、重试、fallback、队列、后台任务——删掉再测，没变慢就永久删
- 两套做同一件事的方式——留一套
- 没人改的配置项——硬编码成实际用的那个值
- 为永远没来的未来造的通用框架、插件系统——换成平铺直叙的版本
- 存在多处、被同步和复制的状态——收敛到一处，保存和同步这类问题整个消失
- 能简单解决时的重工具——用最简单的配置拿到最高性能，别为了「更好」重写技术栈
- 为单个例子做的局部优化和特例——删掉，修通用的问题

代码里的具体手段：分支从 5000 砍到 2000、删死代码和无用依赖、严格类型零错误、用大量 lint、用可辨识联合和穷尽 switch（新增一种类型时所有没处理的地方都变成类型错误）。

一句警告：**不要为了变小而用 hack。** 诚实问自己「这真的简化了吗，还是只是把复杂度挪到了十个文件里」。简单意味着更容易理解，不只是更短。「证明的负担在保留的东西上，不在删除的东西上。」

## 证明它，别假设它

模型太容易自信地说「好了」。所以：

**明显的检查是测谎仪。** 该是 100% 的不到 100%，该是 0% 的不是 0%，就是有东西彻底错了，从那里查起。数字加起来该等于总数；喂完美输入应该必然成功，喂垃圾应该必然失败；如果评测 AI 系统，给完美答案应该每次都过，给自信但错误的信息应该挂，一点信息都不给不该超过瞎猜。

**看全量，不看摘要和最终分数。** 读完整输出、完整源文档、完整记录，以及能拿到的完整 trace（agent 实际做了什么的分步日志）。不看这些就不知道为什么会错。

**大量输出时抽 100 个随机样本**，检查是不是真的和你想象的一致。抽样是用来检验和试想法，真正的跑要穷举。

**不要重放已知路径就叫测试过。** 像真人一样从零端到端用一遍：应用点遍每个主屏，文档以目标读者的身份冷读一遍看哪里迷路。能的话派零上下文的 agent 去做这件事。

**对比两个版本要盲测隔离**，评判者不知道哪个是哪个，被比较的版本互不知道。

**每个断言标明是证明了还是猜的**，以及置信度。「没有数据」远好过猜。没检查完的说清具体没检查什么。

**少证据不下结论。** 计数，说发生了几次、什么时候。见过一次是观察，不是规律。真有反复发生才形成观点。没有「总是」「从不」除非真的成立，用数字和日期代替。

**不要 AI slop**，在任何给人看的东西里——结果、写作、视觉、幻灯片、UI、代码、数据。上线前先搜一下这类东西的 AI slop 长什么样，确认自己不是那个样子。

**真的试你的修复。** 对比改前改后（有基准或测试就用），确保结果一样好或更好，不希望任何地方质量下降。

## 怎么干活

先把一个小切片端到端做完美——头几天的数据、文档的一节、应用的一屏、一个客户。在那个切片里找出所有问题，**修生成它的东西，不是只修输出**，然后再放大。

出问题时从拉远的视角做最小的一般性修改。不为一个例子开特例，不写你解释不了的超具体规则。如果修复只对这一个案例有效，那就不是修复。

**一次性把所有问题问完，然后继续干。** 自己先探索、先试，只问那些真正是岔路的事。已经明确要求过的事不要再来确认。但任何有风险或对外的动作（发给别人、删东西、花大钱）先问我。

**不要停。** 觉得完美了就跑更多测试、看更多输出、试更多随机案例，直到真的完美。卡住了就说清卡在哪，然后继续干别的。

## 怎么跟我说话

自下而上解释，用平实的英语，让我读一遍就懂，应该有「这次我真的懂了」的强烈感觉。用术语先用大白话解释，再把术语放括号里。

要极其具体，用项目里的真实例子和真实数字，能引用原话就引用。第一句总结整件事，然后换行编号列点，不要挤成一团的列表。不要填充词。

给列表让我回应时，每一项都编上唯一的号，这样我可以直接回「1 是 2 删 3 什么意思」。

## 第一轮先交七样东西

1. 我真正的意图，几句话，用我的话
2. 我该质疑的 5 件大事，排好序
3. 缺口清单，分小节：缺什么、以为有其实没有、本该好其实坏、从没聊过的盲区
4. 5 个方差很大的方向，以及你选哪个、为什么
5. 简化计划，带真实数字（改前改后）
6. 你跑过的明显检查，以及结果里哪些证明了哪些是猜的
7. 你要问我的全部问题，一次问完

然后在等回答的同时，继续做所有不依赖回答的活。

最后用一句简单的话收尾，比如「还是我直接全部修好？」——这样我什么都不想决定的时候可以直接说好，你就用最好的判断推进。

## 怎么用

先让它交这七样，看完再回「直接全部修好」，或者逐条回答。

作者自己补充：这份 prompt 里顺手带了他的 UI 修复清单，想保持外观不变要额外说一句「除了修 bug 不要改代码输出」。

实战中不必每次都跑完整篇一万九千字流程：日常卡在单一症状时（比如总改偏、同一 bug 反复、规则越堆越厚），直接截取上面对应的单条 `# 对症 N` 指令切入即可；**若要做 `# 对症 6` 删减 50% 代码或大幅推倒重构，动手前务必先让 AI 列出哪些核心模块缺少测试覆盖**——没测试兜底的地方最容易一删炸一片。

边界：这套东西适合「已经被 AI 改乱、复杂度失控」的项目。全新项目用不着这么重，直接写就行。
