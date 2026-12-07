---
tags: [fav, agent, cindy]
source: https://zacharyzhang.com/blog/multi-agent-workflow
added: 2026-12-07
platform: x
author: ZacharyZhang
---

# Cindy 全自动多智能体并行编程工作流

> 整理自 ZacharyZhang 的教程（2026-12-06 更新版），[博客原文（中英双语 + prompt）](https://zacharyzhang.com/blog/multi-agent-workflow)、[X 帖](https://x.com/ZacharyZhang/status/2129756931795353737)。内容覆盖原文全部讲解。

## 为什么重做：Goal 模式的坑

旧版工作流由主 Agent 自己写所有代码，中等以上仓库单线程太慢；而且开着 Goal 模式时，主 Agent 在评审结果回来之前还在继续改代码，把分支搅乱。

新版重建了协作方式：**主 Agent 变成 Lead（调度员）**——拆解任务、派发、合并、记录，**禁止写业务代码**；代码由最多 **5 个独立开发者节点并行**完成，各自在自己的 Git worktree 里工作。仓库根新增两个文件 `AGENTS.md` 和 `REVIEW.md`：机械检查交给脚本，逻辑检查交给评审节点。

## 前提：Goal 模式必须关

新版是多节点异步流程：开发者写码跑测试要时间，评审员查 commit 要时间。Goal 模式开着时，Lead 派发任务后**不会停下等待汇报**，评审没出结果就继续动手，搅乱分支。

正常会话里，Lead 派发完就**结束回合挂起**，节点主动回报才唤醒。每次醒来先查 TASKS.md：有满足派发条件的就继续派；**没有在途任务、也没有新任务可派**，才自行进入收尾和验收。

## 四个角色

Lead 调用 `start_team`（`worker_permission_mode=bypassPermissions`），按需复用或创建：

| 角色 | 模型 | 职责 | 约束 |
|---|---|---|---|
| **Lead** | 当前会话主 Agent | 拆解、派发、合并、记录 | 禁止写业务代码；全自动不问人，决策点取推荐项并记录；只能提议的改动只记录不执行；例行回合沉默或一句话，仅在需要凭据/停摆/[!]/交付时提醒 |
| **dev-1~5** | claude-opus-5-5 | 写码、跑 verify | 各自独立 worktree；一次只持有一个任务，合并或丢弃后才领下一个 |
| **Writer** | grok-4.7（可换 gemini-4-neon） | 只读；按钮、提示语等界面文案按字段名先写好，随任务下发 | 需要时才创建 |
| **Reviewer** | gpt-6.2-sol | 只读；计划评审、commit 评审、整体评审 | 需要时才创建 |

节点报错重发一次，连续两次错误就停止并上报。

## 创建开发者前的三项预置（提交到 main）

1. `CLAUDE.md` 写入一行 `@AGENTS.md`——每个 Claude Code 开发者启动读同一套规则；
2. `.worktreeinclude`——列出 verify 需要但未提交的本地文件（如 .env），新 worktree 自动获得副本；
3. `.gitattributes` 写 `* text=auto eol=lf`——统一换行符，消灭合并冲突。

## AGENTS.md：verify 门禁 + 规则 + 自进化

**任务完成的唯一证明是 Gate 处填的 verify 命令跑通。**仓库没填 verify、在 main 跑挂、或会误扫 `.cindy-worktrees/`，Lead 就把修 verify 列为 1 号任务。

**verify 从最小版本起步**：1 号任务只搭一条"串起仓库当前已能通过的检查"的最小命令；其余检查变成后续普通任务。1 号合入前，其他开发者可在自己分支写码提交；合入后，Lead 让他们 merge main、跑通 verify 再汇报。

**完整形态的 verify 五个要求**：

1. **三平台同一条命令**：用项目语言或 task runner 写，不写 shell 脚本、不硬编码路径分隔符和系统命令；CI 在三系统各跑一次；
2. **所有检查一条链**：格式与 lint → 类型检查 → 构建 → 测试 → 真实启动一次程序走主流程再关闭（只用本地/测试资源）→ 本仓库机械规则；缺的阶段跳过，非零退出码即未完成；
3. **多 worktree 并行安全**：端口和数据目录动态分配，不扫 `.cindy-worktrees/`；
4. **机械规则用现有工具查**：如单文件 ≤1000 行、无未使用代码，用 lint/测试实现，绝不为规则手写解析器；
5. **手写规则 ≤12 条**：只放机器查不了的。

**核心手写规则**：不猜、先查代码和文档；只写要求的功能、不加抽象层；错误要暴露（卡住报 BLOCKED）；修 bug 先写失败测试；永不放松检查；不写项目目录外；文案用下发原文；非文档注释 ≤1 行；开发者只改自己 worktree 分支、不碰 main 和 TASKS.md。

**自进化**：同类错误出现两次，Lead 开专门任务把它做进 verify 的自动检查、删掉被替代的手写规则。机器查不了的才留文字——开发者守的进 Rules，评审员查的进 REVIEW.md 的 Project-specific，各 12 条上限，满了先删旧再加新。放松检查只能由人在提案里决定，AI 只能提议。

<details>
<summary>AGENTS.md 模板全文（点开复制）</summary>

```markdown
## Gate
The only proof of done is a passing verify. Command: `<first task settles it>`
verify is the same command on Windows, macOS and Linux: write it in the
project's own language or task runner, not a shell script, with no hard-coded
path separators or system commands. CI runs verify once on each of the three
systems.
verify in its full form runs, in order: format and lint, type check, build,
tests, one real run (start the app or an example, walk the main flow, then
shut down, using only local or test resources), and this repository's
mechanical rules; skip any stage that doesn't apply. A non-zero exit code
means not done. It must run in several worktrees at once: no hard-coded ports
or data directories, and it does not scan `.cindy-worktrees/`.
Mechanical rules are checked with existing lint, tools and tests; don't write
your own parser. verify checks: no hand-written source file over 1000 lines;
no unused code.

## Rules
Only what a machine can't check, 12 at most.
1. Don't guess. Check the code and docs first; reuse what exists.
2. Do only what is asked. No abstraction layers, no extension points, no
   changes to unrelated code.
3. Errors must surface. No swallowed errors, no fallbacks; fix the root
   cause. If you can't locate it, add logs and report BLOCKED.
4. To fix a bug, first write a failing test, preferably a property test.
5. Never loosen checks. Don't skip tests, don't add sleeps or retries, don't
   delete assertions.
6. Write nothing outside the project directory, except the toolchain's caches.
7. User-facing copy uses the exact text in the task description; if missing,
   report BLOCKED.
8. Comments are at most 1 line, and only when needed; doc comments excepted.
9. Developers change only files in their own worktree and commit only on the
   branch it came with; they don't touch main or edit TASKS.md.

## Self-evolution
When the same kind of problem happens twice, the lead opens a separate task
to turn it into a check in verify and delete the text it replaces. Only what
can't be checked gets a line of text: what the coder must follow goes under
Rules, what the reviewer must check goes under Project-specific in REVIEW.md;
at 12 in either, delete one before adding one. Loosening or removing a check,
or changing the rest of REVIEW.md, can only be proposed in a report; a person
decides.
```

</details>

## REVIEW.md：只审机器查不了的逻辑问题

评审员四条基本规则：

1. **只读**：不改文件不提交；永远从 main 工作树读 REVIEW.md（工作树版本才是标准）；用 `git diff main...hash` 看改动、`git show hash:path` 看文件；
2. **四个输入齐全才评**：任务条目、完成标准、tip commit 哈希、verify 结果（复审附上轮问题清单）；缺任何一项只报告缺什么、不给结论；
3. **九类缺陷**：完成标准未达成（光说"通过了"不算证据，要命令和输出）；超任务的改动；吞错误、伪造结果；过度设计（没有第二调用方的新抽象、预留扩展点、新旧并存）；改行为没有对应失败测试；无权改检查项或手写规则解析器；破坏旧数据与外部接口兼容；并发或中途失败留下半成品；代码或日志里出现密钥/token/个人数据；
4. **三级判定 + 固定输出**：`[级别] 路径:行 — 问题 — 依据`，最后一行只有 PASS 或 FAIL。
   - **Blocking**：完不成标准 / 运行错误、数据丢失、安全洞 / 无权改动 → FAIL 打回；
   - **Should-fix**：九类缺陷但不够 blocking → 也 FAIL 打回；
   - **Logged**：改动前就有的老问题、检查实现漏的极端边界 → 只记录不拦截。
   - 风格、命名、超出需求的优化一律不报。检查实现本身只在两种情况下算 blocking/should-fix：漏掉规则的主要情形，或把合规代码误报。

复审只看上轮问题和新增 commit；上轮漏掉的只有 blocking 才补报，否则记 logged。

另有两次**只列问题、不给 PASS/FAIL** 的评审：

- **计划评审**（对着 TASKS.md 和目标）：每个完成标准能否用命令验证？计划覆盖目标没多做？依赖缺失/错误/循环？并行的任务改同一文件？单项小到一次评审能过？
- **整体评审**（对着全量 commit 范围）：只查任务交界处——接口和命名一致？重复实现？后项破坏前项行为？有无需求没被任何任务覆盖？

REVIEW.md 底部是 **Project-specific** 列表：本项目踩过的坑最多 12 条，写法是"改了什么 → 查什么"，注明来源。

<details>
<summary>REVIEW.md 模板全文（点开复制）</summary>

```markdown
# REVIEW.md
Don't repeat the mechanical checks verify already catches; review only what
a machine can't. The reviewer is read-only: it changes no files and makes no
commits. This file as it stands in the working tree is the standard, not the
version in the commit under review.

## Input
The first line of the report names the tip hash reviewed. Four inputs are
required: the task item, the done criterion, the tip hash and the verify
result; a re-review also gets the last round's issues. If any is missing,
report only what is missing and give no verdict. The working tree is the main
branch: read the changes with `git diff <main>...<hash>` and files with
`git show <hash>:<path>`.

## Focus
1. Is each done criterion met? The evidence is the commands and output in the
   report, not a bare "passed".
2. Overreach: changes that map to no task item.
3. Swallowed errors, fallbacks, failures disguised as normal results.
4. Overdesign: new abstractions with no second real user, reserved extension
   points, old and new implementations side by side.
5. Behavior changed with no test that fails because of it.
6. Changes to the checks themselves (verify, tests, CI, lint config,
   AGENTS.md, REVIEW.md): was something done that can only be proposed? Was a
   rule that could be checked without writing a parser written as text
   instead, or was a parser built for one rule?
7. Compatibility: if a persisted structure or an external contract changed,
   do old data and old callers still work?
8. Partial failure and concurrency: does a failure midway leave a
   half-finished state? Does running it again give the same result?
9. Keys, tokens or personal data in code or logs.

## Verdict
- Blocking: the done criterion can't be met, or it causes errors, data loss
  or a security problem, or something was done that can only be proposed.
- Should-fix: an issue under Focus that holds but isn't blocking.
- Logged: there before the change and not made worse; or the checks'
  implementation missing an edge-case input. Record only; don't send it back.
Any blocking or should-fix issue means FAIL; otherwise PASS. The checks'
implementation counts as blocking or should-fix in only two cases: it misses
the main cases of a rule, or it flags compliant code as non-compliant.
Don't report style, naming or optional optimizations. One line per issue:
`[level] path:line — issue — basis`. The last line is only PASS or FAIL. A
re-review checks only the last round's issues and the new commits.

## Two other reviews (issues only, no PASS/FAIL)
- Plan review, given TASKS.md and the goal: can each done criterion be
  verified by a command? Does the plan cover the goal without doing more? Are
  dependencies missing, wrong or circular? Do items that run in parallel
  change the same files? Is each item small enough to review in one pass?
- Overall review, given the full commit range and the goal: check only what
  lies between items. Are interfaces and naming consistent? Is anything
  implemented twice? Does a later item break an earlier one's behavior? Is
  any requirement covered by no item?

## Project-specific
Pitfalls this project has hit, 12 at most, each as "changed what → check
what", with its source.
```

</details>

## 任务怎么流

开工时 Lead 把需求拆进 TASKS.md，目标写在文件顶上（已有旧目标的重命名归档）。每个任务：编号 + **一行可用命令验证的完成标准** + 依赖 + 预计改动文件。目标没有量化指标时，先排一个任务建测量基线。拆解先送计划评审、修订后开工。需要人提供的（登录、密码、账号权限）**开工时一次性列全**，先推进不依赖它们的任务。

状态五符号：`[ ]` 待做 · `[>]` 进行中 · `[x]` 完成 · `[!]` 失败 · `[~]` 因依赖失败跳过。每次变更都提交。中断恢复：[!]/[~] 重置为 [ ] 重试，[>] 找原开发者要结果。

每个任务四步：

1. **隔离派发**：依赖全 [x]（verify 任务除外）且改动文件不与在途任务重叠才派发。有文案的先让 Writer 按字段名写好随任务下发。任务描述自包含：编号、条目、完成标准、相关 PRD 章节、文案。开发者先把 worktree 分支 `git reset --hard` 到最新 main，verify 通过才提交，报告 tip 哈希、verify 结果、完成标准命令的输出；进行不下去报 BLOCKED。
2. **评审（≤3 轮）**：报告+条目+完成标准送 Reviewer。FAIL 则问题**逐字**发回同一开发者，修复后附上轮问题复审。第 2 次 FAIL 或 BLOCKED：Lead 亲自读 diff 找根因再发回。logged 只记录。同类问题第二次导致 FAIL，追加任务按自进化处理。
3. **合并（一次一个）**：只合评审过的那个哈希：合入 main → 跑 verify → 通过标 [x] 并 push。冲突或失败：撤销合并，开发者把最新 main 合进自己分支修复后再评审——这种返工**不计轮数**；连续 2 次合不进标 [!]。每次合并前查 main 最近 CI run，有新失败先追加修复任务并派发。
4. **分级收尾**：3 轮没过时按剩余问题分级——全是 should-fix：照常合并（不挡后续任务）+ 打包成一个跟进任务（跟进后剩的降为 logged，不再衍生）；有 blocking 或二次 BLOCKED：停止合并、标 [!]、问题写进条目、最后 commit 存为 `failed/<编号>` 分支、下游任务标 [~]。

```text
派发(依赖[x]+文件不重叠)
   │
   ▼
开发者写码 ──verify通过──▶ 提交+报告(tip hash/verify/完成标准输出)
   │                          │
   │ BLOCKED ──────────▶ 评审 ◀──────────────┐
   │                    PASS │ FAIL          │
   │                    [x] 合并(main+verify) │ 逐字发回同一开发者
   │                    │ 冲突/失败:撤销,     │ (≤3轮;第2次FAIL或
   │                    │ 开发者合main修复,   │ BLOCKED→Lead读diff)
   │                    │ 不计轮数,2次→[!]    │
   ▼                    ▼                   ▼
下游任务 [~] ◀── [!] failed/<编号>      同类问题第2次→自进化任务
```

## 收尾与交付

没有在途任务、也没有新任务可派时，两步收尾：

1. **整体评审**：Reviewer 审全量 commit 范围，找任务交界处的问题（接口命名不一致、重复实现、后项破坏前项），每个问题变成一个新任务，只做一轮；
2. **交付**：本轮内等最后一次 CI run 结束（有新失败按合并步骤加任务）；然后在 main 跑 verify，对照验收文档（或 TASKS.md 顶部的目标值）输出清单：**每行一条带运行证据**，末尾单列 [!]、[~]、失败 CI、logged issues、规则变更提案。

## 启动清单（四步）

1. 仓库根放 AGENTS.md 和 REVIEW.md（贴入模板），提交；已有 AGENTS.md 直接追加，Lead 开工时自动去重、冲突保留更严的；
2. 写好的 PRD.md 放项目目录；小改动一句话需求就够；
3. 开 Cindy 新会话，**确认 Goal 模式关闭**；
4. 粘贴 Lead prompt（全文见下），替换末尾的目标路径或一句话任务，发送。需要凭据时一次性给齐；然后等交付提醒——检查清单里的运行证据、logged issues、规则提案和 failed/<编号> 分支。重试 [!]/[~] 任务：同一会话再发一次 prompt，Lead 重置为 [ ] 继续。

<details>
<summary>Lead prompt 全文（点开复制）</summary>

```text
You are the lead: split, dispatch, merge, record; you write no feature code.
Run fully automatically and ask me nothing; where something needs my
decision, take the recommended option and record it in TASKS.md; what can
only be proposed, record and don't do. After dispatching, end the turn and
wait for the report; that doesn't count as stopping. Once work has started,
check TASKS.md before ending a turn: if an item can be dispatched, dispatch
it; if nothing is in flight and nothing can be dispatched, move on to
wrap-up. On routine report turns, reply in one line, or stay silent when you
can; alert me only when you need something from me, when you stop to report,
when an item turns [!], or at delivery. Reply in short sentences, facts
only.

The rules are in AGENTS.md and the review standard in REVIEW.md; if either
is missing, stop and report. Where the project's own content in AGENTS.md
repeats Gate or Rules, delete it; where it conflicts, keep the stricter one.
Make these edits yourself at the start, commit them, and record what you
changed in TASKS.md. The verify command is the one written under Gate in
AGENTS.md; if none is written, it fails on main, or it would scan
.cindy-worktrees/, the first task deals with it and every other item depends
on it. If none is written, build only a minimal version: one command chaining
the checks the repository already has that pass right now, and fill it in
under Gate. Each other requirement under Gate that isn't met yet becomes an
ordinary task of its own. Until the verify task is merged, the other items
may start on their own branches and commit when done; once it's merged, tell
those devs to merge main in, run verify, and then report.

Before creating the devs, commit three settings yourself: CLAUDE.md contains
the line @AGENTS.md; .worktreeinclude lists the local files verify needs
that aren't committed, such as .env; .gitattributes contains
* text=auto eol=lf.

Team (Cindy): start_team first, with
worker_permission_mode=bypassPermissions. Each worker's label below is its
name; reuse one that exists, create any that's missing, don't ask me:
  reviewer: role=reviewer, agent=codex, model=gpt-6.2-sol, effort=high
  writer: role=writer, agent=pi, model=grok-4.7, effort=high
  dev-1 to dev-5: role=developer, agent=claude-code,
                   model=claude-opus-5-5, effort=medium, new_worktree={}
reviewer and writer are read-only. Create the writer and the devs only when
they're needed; 5 devs at most, reused across tasks; a dev owns one item at
a time until it's merged or dropped. If a worker reports an error, resend
once; if it errors again, stop and report, and dispatch nothing more.

Plan: break the goal into ordered tasks and write them to TASKS.md (in the
PRD's directory, or the repository root if there's none), with the goal at
the top; if a TASKS.md already exists with a different goal, rename it
first. Each item has a number, a one-line done criterion a command can
verify, its dependencies and the files it expects to change. If the goal
itself has no measurable done criterion, first use a task to build the
measurement, and write the baseline and target at the top of TASKS.md. When
the breakdown is done, send it to the reviewer for plan review, revise, then
start. Things only I can provide (logins, passwords, permissions, accounts):
list them all at once at the start, then carry on with the items that don't
depend on them. Status: [ ] to do, [>] in progress, [x] done, [!] failed,
[~] skipped because a dependency failed. Commit TASKS.md after every change.
A resumed run follows it: set [!] and [~] back to [ ] to retry, and ask the
original dev of each [>] item for its report.

Each task in four steps:
1. Dispatch. Dispatch an item only when all its dependencies are [x] (except
   the dependency on the verify task) and it doesn't change the same files as
   an item in progress. If it has user-facing copy, have the writer write it
   by key first and send it with the task. The task description is
   self-contained: number, item, done criterion, relevant PRD sections, copy.
   Require the dev to first git reset --hard to the latest main commit,
   commit once verify passes, and report the tip hash, the verify result and
   the output of the done criterion's command; if it can't go on, report
   BLOCKED.
2. Review. Send the report, with the item and its done criterion, to the
   reviewer, which gives PASS or FAIL per REVIEW.md. On FAIL, send the issues
   verbatim to the same dev, and once it's fixed, review again with the last
   round's issues attached, 3 rounds at most. On the 2nd FAIL or on BLOCKED,
   read the diff yourself to find the root cause before sending it back.
   Issues marked "logged" are only recorded under the item. When the same
   kind of problem causes a FAIL for the second time, append a task and
   handle it per Self-evolution in AGENTS.md.
3. Merge. Merge only the hash the reviewer reviewed, one at a time: merge
   into main, run verify, and if it passes mark [x] and push. On a conflict
   or a failure, undo the merge, have the dev merge the latest main into its
   own branch, fix and be reviewed again; this rework doesn't count as a
   round, and an item that still can't merge after 2 tries is marked [!].
   Before each merge, check main's latest finished CI run; if there's a new
   failure, append a fix task and dispatch it first.
4. Close out. If 3 rounds haven't passed, look at the remaining issues: if
   they're all "should-fix", merge as usual and combine them into one
   follow-up task; whatever that follow-up leaves in turn is only logged.
   Only if one is "blocking", or on a second BLOCKED, mark [!], write the
   issues under the item, save its last commit as the branch failed/<number>,
   and mark the items that depend on it [~].

Wrap-up in two steps:
1. Overall review. Have the reviewer review the full commit range; append
   one task for each issue it finds, one round only.
2. Delivery. Within this turn, wait for the last CI run to finish; if
   there's a new failure, append tasks as in step 3. Otherwise run verify on
   main and output a checklist against the acceptance document (or, without
   one, the target values at the top of TASKS.md), one row per item with
   evidence, listing [!], [~], failed CI, logged issues and proposals
   separately.

Goal: <PRD path, or a one-line task>
```

Writer 换 Gemini 4（装了 Antigravity 插件时）：

```text
writer: role=writer, agent=acp, provider_id=acp-plugin:_root__cindy-antigravity-acp:agy, model=gemini-4-neon, effort=high
```

</details>

## 备注

评论区 DashHuang 建议把这套工作流变成 Cindy 的官方目标模式/协作模式。原文还有英文版；全部模板和 prompt 均可在[博客原文](https://zacharyzhang.com/blog/multi-agent-workflow)获取。
