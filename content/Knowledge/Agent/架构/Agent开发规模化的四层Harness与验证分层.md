---
type: Reading
tags: [fav, agent, harness, architecture, verification, pstack, cloud-agent, scaling]
source: https://x.com/cu30rry_/status/2133172749946483179
added: 2026-12-17
platform: x
author: kaito（@cu30rry_）
---

要让 agent 开发真正规模化，比不停换更强的模型更管用的是把工程分成几层，并且把「验证」做成一层基础设施。这是 kaito 在「面向 2027 的 harness engineering」讨论里给的判断。大家常说规模化需要三层，他加了一层 Outer Loop，凑成四层；而在 harness 内部，他觉得现阶段最该用力的是「权限护栏」和「多 Agent 工厂」。

## 四层，从代码外一路到云端工厂

最外是 Outer Loop，它在代码库之外为 agent 搬运上下文、负责自动触发任务，Grok Bot 这类东西就落在这层。往内是 Inner Loop，就是代码库侧干活的 agent，关键在于它每一轮都要基于真实的工具调用、拿回真实结果，而不是凭空推理。再往内是 Harness，也就是 agent 工作的那套空间（下面单独拆）。最底下是多 Agent 工厂，跑在云端的 Cloud Agents，负责把一个任务铺开到很多并行的执行体上。层与层之间各管一段，换模型解决不了的问题，往往是因为某一层缺了东西。

## Harness 里的四件套

第一件是上下文与记忆，优先级最高的是「逆金字塔型约束」——把代码库本身当成最好的记忆，留在自然语言里的规则压到最少。这跟 pstack 的主张一致：能用代码结构表达的，就别写成一段会被人和模型忽略的文字。第二件是权限与护栏，默认走云 agent 的自动（yolo）模式，护栏负责给出「不能做什么」的硬约束，该插审批就插审批、该直接拦住就拦住。第三件是外层护栏（Outer Guardrail），你选的语言、框架、库这些技术栈本身就是约束，技术栈选得好，很多错误根本长不出来。第四件是验证门，合 PR 之前依次跑测试、静态分析、Fuzzing、E2E 和验证 Skill；如果状态多或涉及算法，再上形式化验证，如果是输入校验，用属性测试（property-based），按场景把验证的质量分级拉高。

## Claude Code 的最佳实践对上了

同一作者另一条总结指出，Claude Code 官方最佳实践的重心已经从「写 prompt」转到了「设计 agent 运行的环境」，而且它强调的两点恰好就是 pstack 的实现：一是削减文字，只把代码库表达不了的信息写成文字；二是建立验证层。Claude Code 推荐的验证分层很具体——实现前先把「怎样算完成」写成 Acceptance Tests（覆盖 E2E、属性测试、新旧对比），再用 verification skill 真去跑一遍应用，用 Stop Hook 强制检查，把 CI 当最后一道门，最后让 Claude 自己 review。这套跟 BDD 很搭：先用 BDD 定义行为，再把行为变成用例或契约，从行为推出「该保证什么性质」；性质定了之后，状态多、算法重的用形式化验证，需要输入的用属性测试，按性质挑验证手段。它的优势在 Stop 这类 hook 够丰富、又能靠 Skill 做 review 和合并，等于一个 All-in-one 的 ADE；和 pstack 搭配、再用 Projects 做编排，就能把「谁都能做出高质量应用」变成现实。

## 边界

作者说，往后拼的其实是审美和判断力，具体就体现在两件事上——Outer Guardrail（技术栈怎么选）和 ADE（agent 开发环境怎么选），这会是热话题，没有它搭不出所谓的 software factory。代价是这套偏工程重、要吃预算：验证门、形式化验证、云端多 agent 工厂都很烧 token 和人力，小团队或早期项目别一步到位，先把「代码即记忆 + 验证门」这两件最核心的做扎实，再往云端和形式化上爬。
