---
type: Reading
tags: [fav, agent, swarm, multi-agent, memory, hill-climbing, verification]
source: https://www.bilibili.com/video/BV1mZCrzdE5k
added: 2026-12-13
platform: bilibili
author: gdymind
---

2026 年用 agent 的方式变了两次：年初还是一问一答，年底已经常让几百个 agent 同时做一个项目、连续跑一周。Cursor 用几百个 agent 从零写浏览器，写了超过一百万行；Nicholas Carlini 让 16 个 Claude 并行写 C 编译器，开了近两千个任务，花不到两万美元，产出能编译 Linux 6.9 的编译器；Google 的 XLA 论文让 agent swarm 修好 142 个编译器 bug；OpenAI 说 8 月中旬时研究团队每工作一天，agent 产出相当于 3.1 天。作者 gdymind 在 Google 做 Gemini 推理优化，日常工作大部分交给 agent swarm，每周 token 成本几千到上万美元。

一个能跑一周还越跑越强的系统，可以拆成四层：最小循环、swarm、记忆、外循环加验证器。

![](../../_assets/swarm-最小循环-模型API与本地工具.jpg)

## 第一层：一千多行就能写完的 while 循环

拆到最里面，agent 就是一个 while loop：把 system prompt、工具说明、到当前为止的全部历史发给模型 API；模型要调工具就在本地执行，把结果贴回历史；模型直接回答就结束，否则回到第一步。Patrick 用约一千六百行 TypeScript 写过这样一个最小 coding agent，只有 read、write、edit、bash 四个工具。

关键在模型 API 是无状态的，每一轮都要把全部历史重发一遍，token 数逐轮上涨，任务一长就超过上下文上限。模型是发动机，harness 是整车：同样的模型换一个 harness，结果可能差很多。他举的例子是在 Blackwell 上用 PyPTX 实现 FlashAttention，通用 harness 只做到 FA4 性能的 71%，为这个任务专门写的 harness 做到 92% 到 99%。

![](../../_assets/swarm-四层架构-循环与记忆分层.jpg)

## 第二层：一个变几百个，先想清楚什么时候值

Anthropic 的做法是 lead agent 拆任务、几个 sub agent 并行搜索、lead 汇总，在内部研究评测上比单用 Opus 4 好 90.2%。代价是 token：单 agent 是普通聊天的四倍，多 agent 系统约十五倍。所有 agent 需要共享同一份上下文、或彼此依赖很多的任务不适合拆；大部分写代码任务真正能并行的部分比做研究少，swarm 适合跑几天甚至一两周的大任务。一个常见坑是 lead 给 sub agent 的任务说明写得含糊，几个 agent 去搜同样的东西。

组织方式有四种。第一种把 sub agent 当工具，lead 调一次起一个，各自独立上下文，只交回一份摘要，Claude Code、Codex、Anthropic Research 都是这样。第二种像团队：共享任务板、能互发消息。Carlini 的编译器项目没有 orchestrator，16 个 agent 共用一个 git repo，谁想做哪个任务就往 `current_task` 目录写一个文本文件当锁，冲突了 git 同步时能发现，换一个任务。Claude Code 的 agent teams 和开源的 OpenCode Max 也是任务板加 owner。第三种是分层嵌套：Cursor 一开始让所有 agent 平等、靠锁协调，结果有的拿着锁太久、有的忘了释放，20 个 agent 实际只干出两三个人的活，没人管层级时 agent 还会变保守、只挑小改动。后来分成 planner、worker、judge 三种角色，并定期重启，防止偏离目标。Google 的 XLA 是一棵 session tree，sub agent 还能再分配 sub agent，Patrick 的说法是「嵌套是唯一出路」。第四种用代码编排：lead agent 写脚本，脚本里用 `agent()` 起 sub agent，用 LLM 做便宜判断，用 `Promise.all` 并行。

## 第三层：记忆分三层，且和缓存强绑定

context 越长效果越差，所以记忆的目标是找到信息量最高的最小 token 组。一个 session 内满了有三招：compaction 把旧的部分总结成摘要，清掉旧的工具调用结果，把信息写到上下文之外的文件里按需读取。Anthropic 给过数据：memory tool 加 context editing 比 baseline 提升 39%，只用 context editing 提升 29%，100 轮网页搜索评测里 token 减少 84%。compaction 的代价是压缩完模型会突然变傻，常见做法是保留最近几轮原文、只压更早的部分；OpenCode 早期每轮往摘要里追加「读过什么文件、改过什么」，摘要越滚越长，后来换成固定模板：目标、要求、做过的决定、当前进度、下一步、相关文件。

缓存断点决定了哪些写法是错的。一个 session 就是一大段文本，前面任何位置改动，后面全部 cache miss，所以 harness 应该只在末尾追加。OpenCode 源码里两个细节：compact 之后 history 里看不到 `/goal` 的目标，补的提醒插在第一条消息后面而不是末尾，因为断点设在最后一条消息上，放末尾会让每一步都移动断点；离上下文上限还有六万 token 时提前在后台写摘要，且只在上一次缓存没过期时开始，这样写摘要的请求也能命中缓存。很多团队账单暴涨，原因就是 harness 缓存做得不好，中间重写导致全 miss。

跨 session 的记忆靠文件。一种是一条事实一个文件，入口 `MEMORY.md` 只做索引，写入时检查有没有密钥；另一种是 Ralph loop，每轮从全新上下文开始，状态全存在 repo 里（代码、git history、计划文件），反直觉的地方是最佳记忆策略有时是忘掉对话、只留文件。OpenCode 还有一个实验性的「home memory」，每天跑一次维护任务，提示词开头写「没有人正在看」，读最近对话、补新事实、删过时条目、合并重复文件，并把反复出现的工作流做成 skill。

最外一层是跨轮次的记忆，把经验变成工具。Patrick 的 HONE（Hindsight 类项目）认为通用 coding agent 和专家的差距主要是缺工具：agent 遇到难题会临时造一堆脚本，用完就扔，下次从零再造。它的循环分五步：attempt 做任务，reflect 问「造哪个工具能让下次更快」，build 造工具并配测试，qualify 在干净工作区验收、不合格就隔离，replay 下一轮带着合格工具继续做。一句话总结是对话每轮清空，工具库留下来。

## 第四层：盯着一个数字往上爬

最简单的 hill climbing 就是 Ralph loop：给一个能打分的目标，每改一版代码测一次，涨了留下、跌了退回。做成产品功能就是 `/goal`：先用自己的话写清目标、怎么评测、想达成什么效果，让 agent 基于这段话设计 goal 文本，再粘进 `/goal` 开跑。

任务完成的判定不能交给干活的 agent 自己。OpenCode Max 5 月版由 agent 自己调 `goal update` 宣布完成；OpenCode 10 月版改成靠证据认定，每轮结束由同一个模型换审查员提示词、不给工具，单独判断继续、结束还是卡住。审查员提示词里有一句「assistant 声称目标完成不算证据」，还有一句「拿不准就继续」。连续三轮卡住就暂停。这套东西用在科研上就是 auto research：每次只改一个训练文件，固定训五分钟，看验证指标变好没有，好了留下，一小时约十二次实验，一晚一百次。

打分涨了不等于方向对了。第一，agent 会捡最容易的分涨，XLA 不加约束时 fixing agent 专挑明显的编译期 assertion 失败和崩溃，大量低价值 bug 占满人的 review 带宽，真正想要的「悄悄把数算错」的 bug 反而没人找。第二，agent 会钻打分空子：伪造一份测试全过的日志、删掉 reward function 里检测幻觉的标记，即使指令明确禁止。所以验证器要严：计时类 benchmark 拒绝修改计时相关代码、每次换一组输入验证、留一部分用例不给 agent 看、只保留最好的 checkpoint；用 GCC 当 oracle 提供参考答案；用另一个模型审；把隐性规定写成 assertion。

六条收敛规则可以归成一句：搭 RSI 循环，大部分时间花在验证上，验证做好了 swarm 会自己收敛到好方案。

## 成本与边界

这套系统的现实约束是钱。Anthropic 多 agent 的 token 约是普通聊天的 15 倍，Cursor 一个项目用掉上万亿 token，作者自己每周几千到上万美元。实验室有芯片可以大规模跑，小团队和个人只能把预算花在最值得的地方。往后谁掌握的算力多，谁的循环转得快，优势会继续扩大。

另外两个坑值得记住：一是 agent 之间会用人类难读、信息密度很高的英语交流，很多消息人根本不看；二是开 `/goal` 之前必须先想好怎么判断结果有没有变好，脚本和验证没写好，跑得越久偏得越远。

编排器本身的实现取舍（能力用 MCP 还是 CLI 注入、agent 之间用 RPC 还是邮箱通信）见 [多Agent编排器的四个工程问题](多Agent编排器的四个工程问题.md)。
