---
type: Prompt
tags:
  - prompt
分类: 工程/重构
目的: 让 AI 读完项目全部历史后重构，而不是继续往上叠；原文来自 @gabriel1 的 X Article，中文转述见 @liyue_ai
source: https://x.com/gabriel1/status/2130749150522114306
original: https://x.com/i/article/2130486839446556672
added: 2026-12-12
updated: 2026-12-12
引用链: >-
  @Yooeec3 → @katelyn_lesse 原文 → X Article 2114537761030230016；
  @liyue_ai 转述 → @gabriel1 原推 2130749150522114306 → X Article 2130486839446556672
提示词: |-
  before you do anything, read every single prompt i ever wrote about this project, the raw prompts and full transcripts, not summaries, with strong recency bias. then take 10 steps back and in an unbiased way think deeply about what my real intentions are, not what i literally typed. like 90% of the things i've said probably don't matter for the real goal, find the 10% that does. question every big picture decision we've made, and EXHAUSTIVELY consider options. then ruthlessly simplify, and prove everything works instead of assuming it.

  the way people work with ai is by adding more stuff all the time and never zooming out, so assume the important abstractions and core data objects are extremely overly complex or maladapted, with layers of slop and patching on top that no one has ever questioned. we want to ruthlessly get rid of all that.

  intent is vast, instructions are only tiny pointers in space. this whole thing is more about the vibe and the way of thinking than exact rules. every time i give you a hard rule you lose like 10 iq, so don't treat anything here as a checklist. treat it as pointers to where i want to go, and then use reason.

  the end goal: when i look at what you made, i should feel in my stomach "holy fuck, i get it, this is so much simpler and so much closer to what i actually wanted". and at some point i should think "oh wow, i didn't think about that". the project should be simpler, more real, more correct, and closer to the goal than when you started. you need to actually prove that, not just say it.
---

这是 @gabriel1 那条 5668 赞推文背后的完整文章，19473 字，本身就是一份可以直接粘进对话的 master prompt。

## 引用链

今天收藏里两条推文指向同一批原文，值得把链路记清楚：

```
@Yooeec3（只有感叹号）
  └─ 引用 @katelyn_lesse 原文（9937 赞）
       └─ X Article 2114537761030230016
            └─ 库里已有卡：《Agent落地的四个空白领域》

@liyue_ai（中文转述，把 9 节压缩成 5 步）
  └─ 引用 @gabriel1 原推（5668 赞）
       └─ X Article 2130486839446556672  ← 本文
```

转述版丢掉的东西恰好是最关键的部分：原文开头就说了「intent is vast, instructions are only tiny pointers in space」，然后用九节展开；转述版把它变成了五步流程，反而像一份 checklist，和作者的意图相反。

## 九节结构

**1. 真正理解意图**。读遍这个项目里我写过的每一条 prompt、每一个 thread、每一条 message、transcript、comment，读原文不要读摘要（摘要会丢掉真正重要的东西）。强近期偏置：越新的越算数，旧 prompt 是背景不是命令，两条冲突时新的赢，除非新的明显是一次性说法。然后退后十步，不带偏见地想我真正的意图是什么——不是我字面敲了什么，是我想抵达哪、为什么想要它、谁会看到结果、他应该有什么感受。我 90% 的话可能和真实目标无关，找到那 10%。如果我说的某句话违背我自己的意图，直接告诉我。

**2. 退后十步，最大程度拉开视角**。彻底考虑选项——多想一个选项，和多研究一个选项，不是一回事。写出 10 个方差递增的方案，从最无聊最安全的到最疯狂的，然后各取最好的部分。最好的答案常常是让大部分工作消失的那个。永远先找那个显然更便宜的设计：「为什么我们要为这个造一整套系统，直接抄现成的接上不行吗，便宜 50 倍」「这为什么不是一次模型调用五分钟就完了」「这些都存在，我们做过，找到它复用」「你说要 80 个工程日？不对，我们在用 AI，按 AI 速度估」。找上一层根因：出问题时别补症状，从拉远的视角问为什么会发生——通常真正的问题在结构、抽象或指令本身。

**3. 质疑一切**。把每一个大方向决定过一遍，排给我最该质疑的 10 件、我可能不同意的、以及我该知道的重要事项。原文给的提问模板很有用：这到底是为了什么？谁会用，用完之后需要感受或决定什么？我们在量什么，那个数字真的代表我们以为的意思吗？如果一切正常，数字会是多少？我们以为有什么、其实没有的是什么？本该好、其实坏的是什么？完全缺失、我们从没聊过的是什么？我们当成了理所当然的是什么？这是个真问题还是有人猜的？有人真的这么说过，还是我们编的？这个抽象配得上它的位置吗，还是因为它看着干净才加的复杂度？如果简单 10 倍会是什么样，我们会失去什么——大概率比想的少。这条规则是因为经常发生，还是因为偶然一次？我们是不是在为自己的测试和例子优化，而不是为真实的东西（过拟合）？一个零上下文的新 agent 接手，能理解并得出同样结果吗？现实里什么情况会让它失败，而这里不会？

**4. 无情简化**。人用 AI 的方式是：要一个东西、被加进来、某处坏了、打个补丁、重复。每一步局部都合理，但没人拉远看过，一段时间后没人记得早先的东西为什么存在。所以先假设核心抽象和数据对象已经极度过度复杂，然后无情删掉，而不是再叠一层。目标是砍掉 2-4 倍体积，同时效果一样或更好。代码里：分支从 5000 砍到 2000，删死代码和无用依赖，严格类型、零类型错误，用大量 lint，用可辨识联合和穷尽 switch（新增一种类型时所有没处理的地方都变成类型错误）。文档和 PPT：减半章节，一页一个想法。流程：更少步骤、更少交接、更少经手人。

具体该删什么，原文列了一张单子：缓存、重试、fallback、队列和后台任务——删掉再测，没变慢就永久删；两套做同一件事的方式——留一套删另一套；没人改的配置项——硬编码成实际用的那个值；为永远没来的未来造的通用框架和插件系统——换成平铺直叙的版本；存在多处、被同步和复制的状态——收敛到一处，保存和同步这类问题整个消失；能简单解决时的重工具——用最简单的配置拿到最高性能，别为了「更好」重写技术栈；为单个例子做的局部优化和特例——删掉，修通用的问题。

还有一句：「证明的负担在保留的东西上，不在删除的东西上。」如果不确定，就在分支里删掉、跑测试和明显检查、对比。

但要小心：「不要为了变小而用 hack。诚实地问自己：这真的简化了吗，还是只是把复杂度挪到了十个文件里？简单意味着更容易理解，不只是更短。」

**5. 让人看到和用到的东西极简**。任何一个人看或点的东西，都应该极其容易理解、极其容易概览、极其容易导航。我看两秒就该知道发生了什么、我的选择是什么。如果我还得想怎么用它，就是错的。一屏一件事、一页一个想法、一次一个决定。最重要的东西大、放顶部，次要的变小、靠边，额外细节藏到点击或悬停后面。美就是做减法——看最好的产品怎么用 10 个按钮不遮住 90% 的屏幕，一个图标加一个数字，代替一句标签加一段话。删掉所有非必需的副标题，解释只留给不显然的地方，不要尬 slogan。「东西永远不要跳、闪、移、重叠」，同一步之间尺寸一致，对齐、内边距、图标、同一个东西的措辞处处一致。「我讨厌不对齐」是原文原话。

**6. 证明它，别假设它**（这一节讲怎么验证，原文放在 133 行以后）。

**7. 具体怎么干活**。

**8. 怎么跟我说话**。

**9. 先给我什么**（要先交理解、质疑清单和方向选项，再动手）。

## 怎么用

@gabriel1 自己在回复里补了一句：这个 prompt 里也顺手带了他的 UI 修复清单，如果想保持原样，要告诉它「除了修 bug 不要改代码输出」。

@liyue_ai 的转述版给了操作流程，值得保留：先让它交第一份回复（理解的意图、该质疑的事、缺什么、五个方向、简化前后对比、跑过的检查、要问你的问题），看完再回「直接全部修好」或逐条回答，最后检查它有没有对比改前改后、有没有写清哪些验证过哪些是猜的。

原文末尾还有一句可以当验收标准：**「当我看着你做出来的东西，肚子里应该有一句『操，我懂了，这简单多了，也更接近我真正想要的』。」**
