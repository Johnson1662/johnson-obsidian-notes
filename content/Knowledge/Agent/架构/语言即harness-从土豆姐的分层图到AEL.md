---
type: Reading
tags: [fav, agent, architecture, harness, programming-language, sdd]
source: https://x.com/poteto/status/2130810986537885779
added: 2026-12-11
platform: x
author: lauren（@poteto）、@codewithantonio、@cu30rry_
---

2026 年 12 月 9 日到 11 日，X 上几条推文串成了一条完整的判断链：编程语言本身就是一种 agent harness，所以工程师的工作要往上移，而规格文档驱动的开发必须换一种形式才能成立。这几条加起来改变了「AI 时代工程师该做什么」的默认答案。

## 源头：你选的语言就是一种 harness

土豆姐（@poteto）12 月 9 日发了一条 8500 赞的推文，说自己正在设计一门新的编程语言，理由是「the language you choose is a form of agent harness」。

配图是一张四层结构：

![工程师向上移动的分层图](../../_assets/poteto-工程师向上移动的分层图.jpg)

从上到下：语言设计者、库维护者、框架作者、产品工程师，最底下是「有品味的消费者」。产品工程师和消费者那一层画着虚线框，旁边写着「anyone can build, so these are merging」——谁都能造产品了，这两层正在合并。上面三层旁边写着「software engineers need to move up here to have more leverage/impact」。

这个判断和她之前讲 7 层工程清单、讲「提示词排在最后一层」是同一套逻辑的延伸：既然语言本身规定了 agent 能做什么、不能做什么，那设计语言就比设计提示词有杠杆得多。

## 传导：为什么只有少数人知道 WHY

12 月 10 日，@codewithantonio 引用了这条，写了另一段：

> anyone could've prompted @uisdk but only a few knew WHY
> anyone could've prompted @EffectTS_ but only a few knew WHY
> product is certainly not dead, but as an engineer, your purpose is waiting for you in higher levels of abstraction you need to start caring about

他的论证是：过去你可以不在乎抽象，因为你的工作是造产品，而别人造不了；现在造产品被商品化了，一切都会变成一次提示就能完成，但不是每个人都知道某个东西为什么该被造出来。

> if you want leverage, put yourself in a position where you build abstractions and understand WHY they are needed

这条 136 赞，讨论区一群人认同并补充：有人说「WHY 以前是产品经理的事，现在归工程师」，有人说「要看到痛点的能力，需要真的在领域里待过」。

## 落地：2027 年技术选型就是架构力

12 月 11 日，在日本做 tech lead 的 @cu30rry_ 把这条判断落到了具体的技术栈上：

> 2027 年，新语言和新框架被叫作 harness 会成为常态，工程师的专业性会更被需要。如果谁都能 one-shot 开发产品，那差别就出在技术选型和软件工厂这类 AI 环境的架构力上。

他列了两类正在长出来的东西。

**语言**：Bend 2、AEL、poteto lang、Blood。

**库与框架**：EffectTS、Solid、uisdk、e2e、TanStack Oracles、Expo/Exact。

然后他说了一句更狠的：这些选好之后，还需要设计低层的 harness 和 Loop（Outer/Inner），或者——pstack 这类现在被叫作 harness 的低层工具，可能以后就不用了。

这句的后半段是重点。pstack 是土豆姐那套 Cursor 技能包，现在被当成 agent harness 的代表；但如果语言层就把约束编进去了，harness 这一层就可以消失。这是同一个东西往上移了一层的证据。

## AEL：SDD 的补丁还是替代

同一天更早，@cu30rry_ 还发了一条 321 赞的推文，直接点了 SDD：

> 要做 SDD 或规格书驱动的开发，AEL（Agentic Engineering Language）现在就该装上。有了它，SDD 里规格和代码的一致性才能被机械验证和保持。
>
> AEL 是设计规格语言这个新品类，属于新的 agent 导向语言。它把仓库的「意图、架构、行为、设计判断」结构化描述，并且和源代码直接绑定，始终保持一致。
>
> 也就是说，它是 SDD、CoDD 的完成形态。不是「做 SDD 的话装上更好」，而是「不装不行」这个级别。

他给的用法四步：在 `.ael/` 目录写规格（基于 KCL），用 `impl.Bind` 把规格绑到代码（文件 glob 或 AST 符号），跑 `ael check` 验证一致性，agent 编辑前用 `ael contract <文件>` 看这个文件必须遵守什么。具体用法见库里《AEL-与代码一起验证的设计规格语言》那张工具卡。

问题的根子在 Markdown：传统文档容易过时，和代码脱节是众所周知的事实。AEL 的做法是让规格和代码一起版本管理，agent 改代码前后都能机械确认「必须遵守的规则」。

这解释了「SDD 不行」的具体含义。SDD 本身不是错的方向，错在规格用自然语言写在 Markdown 里：它没有强制力，改了代码没人改文档，agent 读到旧规格就写出对不上的代码。AEL 把规格从「文档」变成「和代码一起被验证的约束」。

## 讨论区的三个真分歧

**第一，这是不是又回到 Smalltalk。** @holtbt 的反应是「Oh my god are we shipping Smalltalk again!?」。他的潜台词是：语言承载一切这套想法几十年前试过，被库和框架的生态打败了。支持者的反驳是，当年 Smalltalk 的对手是人和人的协作成本，现在的对手是 agent 的理解成本，变量变了。

**第二，库和框架还有没有存在的必要。** @devongovett（库维护者）问得很直接：以后每个人都能更快地为自己造一个库，还需要依赖别人的吗？「作为库维护者我不愿意相信，但看起来不可避免。」这条没有好答案，poteto 的回应是团队可能把这类东西留在内部自己维护，她自己在维护 Grok Bot 和 Grok Build 底下的虚拟化库和客户端框架，Uber 也在内部造自己的 vibecoding 平台。

**第三，往上移是不是搞反了。** @sigaev 说：「这完全反了。低层东西最先被自动化，别往低层走。」这个反驳值得认真对待：如果 agent 最先能替代的是写底层代码，那工程师往上移到「语言设计」就站不住。poteto 和 cu30rry_ 的回应逻辑是，低层的「写」被自动化了，但低层的「设计决策」反而更值钱——因为一次设计决定影响所有 agent 的产出。

## 一个可以直接对照的现实

poteto 在讨论里贴了 Uber 的案例：Uber 内部做了个叫 Vibe 的 forward-deployed engineer 工具，帮助员工用 AI 造东西，已经造出 3 万多应用、2.5 万用户。他们总结的企业 AI 难题是四个：访问控制、数据、所有权、验证。

这四个词正好对应 poteto 分层图里「产品工程师」那一层被下放之后的后果：谁都能造，但造出来的东西归谁、能不能访问、怎么验证，全变成平台要解决的问题。工程师往上移，不是不当工程师了，是去解决这四个问题。

## 对个人的含义

如果你现在写代码，这条链给的判断是：写代码这一层正在被商品化，但「选什么技术、为什么选它、怎么把约束编进环境让 agent 不能违反」这几件事的权重在上升。

落到具体动作上有三件：把仓库里靠文字叮嘱的规则换成类型、linter、测试和 AEL 这类可验证的约束；把技术选型的理由写下来，因为「为什么选它」会变成比「会不会用」更稀缺的能力；关注语言层的动向，Bend 2、AEL、poteto lang、Blood 这几个名字以后会反复出现。

反面的意见也要留着：往上一层移，前提是你能判断抽象的好坏。没有足够的工程经验，往上移只是换了个地方说不清楚。
