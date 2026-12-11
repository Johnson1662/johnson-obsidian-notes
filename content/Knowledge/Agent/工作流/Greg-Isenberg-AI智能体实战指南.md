---
type: Reading
tags: [fav, agent, workflow, prompt, eval]
source: https://x.com/gregisenberg/status/2128546860163879229
added: 2026-12-08
platform: x / xiaohongshu
author: Greg Isenberg（经小红书 W的产品历险记 推荐）
status: to-try
---
AI 智能体实战指南：用 7 步把普通大模型搭成高产出工作系统。
> 整理自 Greg Isenberg 长文《How to get dangerously good with AI agents (Claude, Grok Bot, Gemini etc)》（[X 原文](https://x.com/gregisenberg/status/2128546860163879229)）及小红书「W的产品历险记」笔记。文中附带的英文提示词均完整保留，可直接复制使用。

大多数人每天用 AI 只发挥了不到一成的能力——原因不在模型，而在于模型周围缺少一套固定基础设施：**清晰的派活简报、纯文本记忆、可复用技能、量化评测、审美标准、多代理分工与定时巡检**。把这七块用普通文件和 Markdown 搭起来，就算过几个月换了新模型或新客户端，整套工作流也能无缝迁移。

## 先选载体：本地文件夹型 vs 云端常驻型

- **本地文件夹型**（Claude Code、Codex、Hermes Agent、OpenClaw 等）：跑在本地目录里，文件全可见、可用 Git 管版本、随时切换不同模型指向同一目录。
- **云端常驻型**（如 Grok Bot / Cindy 等）：合盖不掉线，给每个 Bot 分配角色与独立记忆，可在群聊里串联交接；其中共享知识放公共文件，定时任务叫 Routine。

## 1. 像给新员工派活一样写 Brief

写一行提示词只拿到平均水平的结果，是因为模型只有一行上下文。按固定五段式写 Brief，并在末尾强制让模型先反问你最多 5 个问题，能在动手前用最低成本堵死思考漏洞：

```text
Goal: [what I want, and why it matters]
Context: [who this is for, what already exists, files to read first]
Done looks like: [the exact output, the format, the length]
Avoid: [mistakes I've seen before, things I don't want]
Check your work: [how to test it before you show me]

Before you start, ask me up to five questions about anything unclear.
```

几个立竿见影的习惯：
- **口述代替打字**：人打字只写一行，口述两分钟却能讲清关键背景；说乱了让 Agent 自动整理进五段式模板并回显确认。
- **把“踩过的坑”写进 `Avoid`**：重点写清上次试过没用、被你驳回过的写法。
- **主动要求反驳**：模型默认顺从用户；出方案后刻意追问一句「如果这个项目由你全权负责，你会怎么做？我漏了什么？」往往比原计划更好。
- **改 Brief 而不手改结果**：产出不理想时不要手动改完事，回头修订 Brief 重跑一遍，并把高频复用的 Brief 存进目录，日后直接沉淀成 Skill。

## 2. 给 Agent 配纯文本记忆库（`brain/`）

没有记忆，每次新开会话都要从零自我介绍。作者建议用 Git 托管的纯文本目录（也方便在 Obsidian 里直接浏览）：

```text
brain/
  AGENTS.md     # 总规矩：先读哪些文件、禁止删改历史、新事实带日期
  me.md         # 我是谁、怎么决策、看重什么
  voice.md      # 写作风格（附喜欢的与讨厌的真实句例）
  facts.md      # 个人与业务确认事实（允许对外引用）
  decisions.md  # 做过的关键决策、时间与原因
  people/       # 每个合作对象一页
  projects/     # 每个项目一页（目标、现状、试过什么）
  inbox.md      # 白天随手记下的零散想法，晚间由 Agent 分拣归档
```

其中 `AGENTS.md`（Claude Code 中为 `CLAUDE.md`）最关键，写法可直接参考：

```text
Before any task, read me.md, voice.md and facts.md.
If the task names a person or a project, read their page too.
Never delete anything in this folder. Add new facts with today's date.
If two files disagree, tell me and ask which one is right.
If you're unsure whether something is true, ask me instead of guessing.
```

快速冷启动：用 20 分钟让 Agent 逐题访谈你，或者把历史邮件、会议逐字稿、过往文章喂给它反推 `voice.md`。任务结束时固定补一句收尾提示更新记忆：

```text
Before you finish, update the brain. What did you learn about me, this project or this person that you'd want to know next time? Add it to the right file with today's date. If something in there is now wrong, fix it and say what changed.
```

两项日常维护铁律：**单文件不超过一页**（太长容易被漏读，超了就拆分）以及**每周清理一次冲突与过期事实**。同时要注意单会话的 Context Rot（上下文腐烂）：一任务一会话，出现重复或遗忘时立刻开新会话并用 `handoff.md`（决策/进度/关键文件/失败尝试，限一页内）交接；调研类读操作丢给 Subagent 只回传摘要。

## 3. 从干完的活里长出自己的 Skill

别从空白页写 Skill。先带 Agent 亲自把一件事干对、纠偏到满意，再让它总结成一页 `skills/<name>/SKILL.md`：

```text
Turn what we just did into a skill. Include:
- when to use it
- the steps, in order
- the checks to run before calling it finished
- every mistake I corrected you on today
Keep it to one page and save it as skills/[name]/SKILL.md.
```

关键细节：顶部的 `description` 决定 Agent 何时自动触发该 Skill，要写进你平时口头下指令的原话；规则里写清**原因**（例如「不要估算数字，因为这封邮件会被转发」），让模型遇到未预设的边界时也能做对判断；新开一个零上下文的干净会话测试，只靠 Skill 就能一次做对才算完工。

## 4. 用 Eval（评测集）做量化迭代与夜间自优化

没有评测就只能凭感觉调提示词，改了一处也不知道是变好还是变坏。搭一套可用的 Eval 只需四步：

1. **先读 30 条历史会话**：看完整执行轨迹，标出 Pass/Fail 和出错原因，找出反复出现的 4~5 个高频错误。
2. **攒 20 个真实 Case**（至少 1/3 是难题或历史翻车样本），每个放到 `evals/<name>/cases/<date>/` 下（含 `input.md`、`great.md`、`notes.md`）；另外**锁死 5 个留出集（held-back cases）**调优期间绝不偷看，防过拟合。
3. **只用二值 PASS / FAIL，不用 1~5 打分**：3~6 个是非题（如事实与数字全对吗？符合 `voice.md` 吗？避开了最高频错误吗？不用修改就能直接发吗？），不确定一律判 FAIL；或者对写作/设计用**盲测对比**（把优化前后两份输出匿名交给裁判选更好的一份）。
4. **用不同厂商/不同模型做裁判（Grader）**，先人工盲评 10 条校准裁判标准，再跑自动循环：

```text
Your job is to improve skills/weekly-update/SKILL.md.
That is the only file you may edit. Never touch the cases or the grader.

Repeat this up to 20 times:
1. Run the eval and record the pass rate.
2. Read the failures and pick the most common one.
3. Make one small change to the skill that should fix it.
4. Run the eval again. If the pass rate went up, commit the change. If it didn't, undo it.
5. Add a line to evals/weekly-update/log.md saying what you tried and what happened.

Stop early if the pass rate reaches 95 percent. Then run the five held-back cases once and report the result.
```

**关键防作弊约束**：自动化迭代时只允许 Agent 修改 `SKILL.md`，严禁修改 `cases` 或 `grader`，否则它会把评测变简单来刷通过率。每个 Case 跑 3 次看方差，并同时记录耗时与费用；同一套 Eval 也能用来做减法——把某条旧规则关闭再跑一遍，没跌分就果断删掉。

## 5. 把品味（Taste）和主动性（Agency）写成文件

当所有人都用同一批前沿模型时，拉开差距的是「知道什么是好作品」和「知道该去解决什么问题」。

- **用拒绝记录沉淀 `taste.md`**：让模型一次性出 5 个版本，选出你愿意发的那份并用一句话写清另外 4 份输在哪；一个月攒下几十条真实偏好。再用独立评审代理按 `taste.md` 给出 `ship / fix / start over` 裁决。
- **每周清理“烦人清单”锻炼 Agency**：记下所有让你觉得慢、手工重复或坏掉的环节，每周挑最耗时的一件让 Agent 一下午做掉；当 Agent 说“做不到”时逼它先给 3 种替代路径；在 `AGENTS.md` 预先划分可逆操作（放行）与花钱/外发/删除操作（必先请示）。

## 6. 多代理并行：独立 Worktree + 跨模型质检

把相互独立、验收标准清晰的任务并发拆开，模糊需判断的任务留在当前主会话：
- 代码任务各自开独立 `git worktree`（互不踩文件），非代码任务各自用独立目录；
- **执行模型与审查模型跨厂商隔离**（例如主干用高速/性价比模型批量干活，规划与评审用最强模型或另一家模型对照 `taste.md` 与 Eval 验收）；
- 配一个 Manager 代理汇总产出，每天定时看两次汇总即可；注意瓶颈往往不是模型额度而是**你自己的审查时间**。

## 7. 接通工具并跑定时巡检（Dreaming）

先从只读日历/邮件 MCP 接入并逐个小测，再把「人工跑通一遍 → 写成 Skill → 挂定时任务」跑起来。新建定时流前两周坚持只出草稿不自动发送，连续 10 次无需修改后再放开自动执行。作者重点推荐一条每晚 23:00 的**夜间复盘（Dreaming）**流程：读取当天所有会话，列出你纠偏过的地方、重复提了两遍的要求、重复做的手工活，把修改建议写进 `brain/proposed/<date>.md`，次日早间花几分钟审批合入。

## 一键冷启动提示词（复制给 Agent 逐项带你搭建）

```text
I want to set up a working system for my agents. Do it with me one step at a time, and wait for my answer before you move on.

1. Create a folder called brain/ with AGENTS.md, me.md, voice.md, facts.md, decisions.md, taste.md and inbox.md, plus the folders people/, projects/, skills/, evals/ and briefs/.
2. Write AGENTS.md with these rules: read me.md, voice.md and facts.md before any task. Never delete anything. Date every new fact. Ask me before doing anything that can't be undone.
3. Interview me to fill in me.md, voice.md and facts.md. Ask one question at a time, 25 at most.
4. Ask me which weekly task I like least. Do it with me once, then save it as a skill in skills/.
5. Ask me for ten past examples of that task. Build an eval for it in evals/, with a folder per case and a grader made of pass or fail questions.
6. Run the eval once and show me the pass rate.
7. Ask me for five things I love and five I can't stand, and write taste.md from my answers.
8. If this tool can schedule work, set up a morning briefing that only drafts, and a nightly review that writes its proposals to brain/proposed/.

After each step, tell me what you made and where it is. If you can't do a step in this tool, say so and tell me how to do it by hand.
```
