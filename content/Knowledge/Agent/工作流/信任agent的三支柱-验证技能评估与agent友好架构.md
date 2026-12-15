---
type: Reading
tags: [fav, agent, workflow, verification, skill, eval, architecture, grokbot]
source: https://x.com/huxlab/status/2132497692970598434
added: 2026-12-15
platform: x
author: huxlab（视频主讲 Lauren Tan）
---

这是一堂实操课，主讲 Lauren Tan（Cursor，做 agent 相关产品，课里刚发布的 GrokBot 出自 Cursor 与 xAI 的合作）。@huxlab 在推文里把它包装成「从单 agent 到 loop、graph、多智能体、verification、agent-friendly 架构」的全景课，但视频真正讲的比这更聚焦：一个人怎么从「紧盯每一个 agent 的输出」一步步爬升到敢让 agent 自动合并 PR。她的曲线是真实的——入职 Cursor 第一个月几乎没产出，上个月合并了 1000 个 PR，这个月到 12 号已经快 800 个，现在早上醒来发现有 20 个 PR 已经自动落地，她只在 main 上过一遍。

她把「怎么让 agent 值得信任」拆成三根支柱，顺序不能颠倒。

![](../../_assets/grokbot课程-信任agent三支柱.jpg)

## 第一根：验证（Verification）

她认为这是用 agent 最该具备的能力。所谓验证，是让 agent 能真的把代码跑起来、抓 CPU trace 和堆快照、开 iOS 模拟器——凡是用户能接触到的界面，agent 都能自己去动、去测、去确认对不对。没有它，你就是唯一的验证者、是瓶颈：agent 写完你去看本地构建，发现不对，截图贴报错，它再慢慢猜。有了它，这一圈才真正闭环。

她讲了个亲历的教训：在 Cursor 做 agent window（内部代号「glass」）的启动性能，她把 trace 截图发给 agent，agent 每次都「自信地」说问题就是某某，结果屡屡不对。于是她做了 `control-glass` skill，教 agent 通过 Chrome DevTools Protocol 驱动这个 Electron/React 应用：点、输、读无障碍树、截图、profile、限流 CPU 和网络、给每个 worktree 起隔离的并行实例。这个 skill 的关键不是代码，而是一份「feature map」——教 agent 从用户视角怎么走到每一个功能、有哪些快捷键、用什么 DOM 属性/CDP 选择器。有了映射，哪怕有人只丢来一张截图加三个问号，agent 也能把模糊报告对上具体功能去复现。pstack 里配套了 `create-verification-skill` 和 `maintain-verification-skill` 帮你自动生成并维护这套东西。

## 第二根：高质量的 skill（pstack）

skill 本质就是 markdown，但写得好等于「把 agent 拉到另一个更聪明的 latent space」——先喂给它高质量 tokens，它就在更高的模式上做预测。pstack（她自嘲叫 potato stack，故意调侃 YC 的 Gary Tan 的 gstack）不是一次设计出来的，而是她观察 agent 每一种翻车方式、每见到一个就补一条 skill 长出来的：别再瞎猜、真去搜代码、多用子 agent。

怎么维护、怎么判断验证够不够？用 eval——她把 eval 当成「给 agent 写的单元测试」。pstack 的 potato 模式里有 eval playbook：主协调 agent 先定 rubric，再派一堆子 agent 到「名字起得让它们看不出自己在被评测」的独立目录里跑（否则 agent 会察觉并改变行为）；因为 Cursor 支持多模型，还能跨模型矩阵评。更狠的是能爬坡：用 `/loop` 反复跑 eval 直到全 10 分，再拉一个不同模型的 judge agent 交叉裁判防偏心。她自己连「验证 skill 本身」也是这么迭代出来的。代价是很吃品味和观察力，要当个「后座司机」，把工具调用、代码、思考块都翻开看它到底在哪一步失败。

## 第三根：把架构改成 agent-friendly

这是最具争议的一根。她的判断是：已经被大厂式 guardrails（约定、框架、受限凭证）保护好的 brownfield 项目，agent 反而能做得很好；真正危险又被低估的是 greenfield——vibe code 出来的原型没有任何护栏，agent 会挑最省事的路走，最后长成一坨没人看得懂的「有机架构」。GrokBot 当初就是这么快速 vibe 出来的，她花 600 多个 PR 把它重构成 Dune 架构。

![](../../_assets/grokbot课程-dune五规则.jpg)

Dune 是给 agent 写的 Electron 版「Next.js」，核心五条规则：常规路径必须比捷径做更少决策；被禁依赖要机械性地失败；每个持久值只有一个显然的写入者；新产品工作只加孤立文件而非共享根上的分支；例外必须窄、显式、且作为架构变更来评审。落地手段是分层强制，从硬到软：代码库约定（最强，agent 最爱抄现成模式）> 静态分析（lint/编译器/CI，直接让 CI 红）> rules 与 bugbot > skills > style guide（最软）。她强调：如果只靠后面几层软的，代码库迟早烂掉。GrokBot 的 CI 因此很「讨人厌」：禁 `useEffect`、禁写代码注释（agent 常写「Lauren 说过不能这样」这种莫名其妙的历史注脚）、electron main 与 renderer 目录用 import CI 查依赖图防止互相串。最糟的位置是「代码评审地狱」——靠人肉在 PR 里逐条讲规矩，这时该把每条都转成 lint 或 CI 失败。

![](../../_assets/grokbot课程-control-glass与worktree.jpg)

## 边界与成本

她自己在一家有无限 token 的 AI lab，坦白这套不能照搬到所有人身上。这是笔 ROI 账：前期重构、堆约束很烧 token，但收益是「再笨的 agent 也能干好活」，还能让 PM、设计师、GTM 直接提 PR——课里就有 PM 自己修了 bug 让她 stamp。她反复提醒别一步登天：从一个 agent 直接跳到开几千个云 agent 只会白烧钱，路要按「本地观察 → 建验证 skill → 上云 agent 与自动化 → 自动合并 → 在 main 上复查」走。另外她提到当天发布的 Grok 4.6 与 4.5 单价持平，等于同价换更多智能——这也是 Cursor 与 xAI 在成本/智能帕累托前沿上的取向。
