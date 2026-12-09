---
tags: [fav, llm, architecture, transformer]
source: https://www.bilibili.com/video/BV1DYkozNEgY
added: 2026-12-08
platform: bilibili
author: RZ的AI收藏夹
status: to-watch
---

# Loop Transformer：不加参数、不写草稿，让同一套权重多跑几轮

> 整理自 B 站视频《5分钟带你深入浅出 Loop Transformer》（RZ的AI收藏夹），[原视频](https://www.bilibili.com/video/BV1DYkozNEgY)。

## 从一个“暗想改错”的实测说起

问字节的 **Ouro-1.4B** 一道小弯题：「周三的前一天是周二，周二再过三天是周几？」

Ouro-1.4B 会把自己的 24 层结构从头到尾连跑 4 轮。让它每跑完一轮就直接作答：前两轮它都答「周四」（第 2 轮时「周四」的概率甚至高达 75%），到了第 3 轮它自己推翻了答案改成「周五」，第 4 轮保持「周五」。整个过程里模型**没有输出一个字的推理草稿，也没有增加任何物理层数**，仅仅是同一套参数多跑了几轮。

这就是 **Loop Transformer** 的直觉：普通大模型把「思考」摊在**输出长度**上（CoT，把中间步骤写进上下文），而 Loop 把计算摊在**网络深度**上，让同一批隐状态向量（hidden states）反复经过同一组层，把隐状态当作内部草稿纸一轮轮精修。

```
传统 Transformer (单轮)              Loop Transformer (深度复用)
Token Embedding                      Token Embedding
   ↓                                    ↓
[ Layer 1 → ... → Layer L ]          [ Layer 1 → ... → Layer L ] ──┐
   ↓                                    ▲                           │ 送回首层
预测下一个 Token                        └────── 第 2..k 轮隐状态 ─────┘
                                        ↓ (跑完 k 轮)
                                     预测下一个 Token
```

## 哪些 Token 真的在思考？Loop 与 CoT 的边界

对真实文本按第 1 轮预测概率把 Token 分成 5 档后可以发现：虽然每轮所有 Token 都会跟着跑，但**最容易预测的 Token 在第 2 轮几乎不改预测（基本在空转）**；而**第 1 轮最难预测的 Token，在第 2 轮有一半以上推翻并改写了预测**。

进一步测边界能看出 Loop 与 CoT 的分工：

| 题型 | Ouro-1.4B (Loop 4 轮) 表现 | 原因与启示 |
|---|---|---|
| 6 道拐 2~3 个弯的逻辑题 | 第 1、2 轮各对 1 道，**第 3 轮 6 道全对** | 隐状态足够承载 2~3 步非线性推理 |
| 6 道精确算术题 | 跑到第 4 轮**只对 2 道** | 隐状态不适合做精确数值计算 |
| 需记中间状态的代码题（`x=2`，连续 3 次 `x=x*2+1`，正解 23） | 第 2~4 轮**一直停在 13** | 隐状态容量有限，多步中间结果会互相覆盖 |

**结论**：Loop 和 CoT 天生是搭档——两三步的小弯可以在隐状态里直接想通，省掉冗余输出 Token；**但凡需要记住精确中间结果的任务，仍必须靠 CoT 显式写进上下文**，让后续步骤通过 Attention 读回来。

## 为什么 2018 年提出后沉寂七八年？规模化的三道坎与解法

Google 早在 2018 年就提出了类似思路（Universal Transformer），但很长一段时间都只停留在小模型上。把 Loop 往大模型里搬，会依次撞上**结构、数值、显存**三道坎。

<svg viewBox="0 0 760 280" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:760px;background:#fafafa;border:1px solid #e5e7eb;border-radius:8px;margin:12px 0;">
  <style>
    .t{font-family:system-ui,-apple-system,sans-serif;fill:#18181b}
    .m{font-family:system-ui,-apple-system,sans-serif;fill:#52525b;font-size:12px}
    .b{fill:#fff;stroke:#d4d4d8;stroke-width:1.5;rx:6}
  </style>
  <text x="24" y="30" class="t" font-size="15" font-weight="700">规模化 Loop Transformer 的三明治 + MoE + Damp Gate 架构</text>

  <!-- Head -->
  <rect x="24" y="64" width="110" height="58" class="b"/>
  <text x="79" y="88" text-anchor="middle" class="t" font-size="13" font-weight="600">底层 (Head)</text>
  <text x="79" y="106" text-anchor="middle" class="m">提取浅层特征 · 跑1遍</text>

  <line x1="134" y1="93" x2="164" y2="93" stroke="#18181b" stroke-width="1.6"/>
  <polygon points="164,89 172,93 164,97" fill="#18181b"/>

  <!-- Middle Sandwich + MoE -->
  <rect x="172" y="50" width="230" height="86" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8" rx="8"/>
  <text x="287" y="74" text-anchor="middle" class="t" font-size="13" font-weight="700">中间段循环体 (MoE 路由)</text>
  <text x="287" y="94" text-anchor="middle" class="m">每轮隐状态改变 → 激活不同专家</text>
  <text x="287" y="112" text-anchor="middle" class="m">等效深度放大，参数不重样</text>

  <!-- Loop back arrow -->
  <path d="M 380 136 C 380 170, 194 170, 194 138" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
  <polygon points="190,142 194,134 198,142" fill="#2563eb"/>
  <text x="287" y="180" text-anchor="middle" fill="#2563eb" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600">重复 k 轮 (工程通常 2~3 轮)</text>

  <line x1="402" y1="93" x2="432" y2="93" stroke="#18181b" stroke-width="1.6"/>
  <polygon points="432,89 440,93 432,97" fill="#18181b"/>

  <!-- Damp Gate -->
  <rect x="440" y="56" width="150" height="74" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" rx="6"/>
  <text x="515" y="79" text-anchor="middle" class="t" font-size="13" font-weight="700">Damp Gate 阀门</text>
  <text x="515" y="98" text-anchor="middle" class="m">h' = (1-β)h_in + β·h_out</text>
  <text x="515" y="116" text-anchor="middle" class="m">简单词 β≈0 · 难词 β↑</text>

  <line x1="590" y1="93" x2="616" y2="93" stroke="#18181b" stroke-width="1.6"/>
  <polygon points="616,89 624,93 616,97" fill="#18181b"/>

  <!-- Tail -->
  <rect x="624" y="64" width="112" height="58" class="b"/>
  <text x="680" y="88" text-anchor="middle" class="t" font-size="13" font-weight="600">顶层 (Tail)</text>
  <text x="680" y="106" text-anchor="middle" class="m">对齐词表输出 · 跑1遍</text>

  <!-- KV Cache Reuse Note -->
  <rect x="24" y="204" width="712" height="56" fill="#f4f4f5" stroke="#d4d4d8" stroke-width="1" rx="6"/>
  <text x="40" y="226" class="t" font-size="12.5" font-weight="600">显存与 KV Cache 复用（GLM-5.4 750B 实践）</text>
  <text x="40" y="246" class="m">因简单词 β≈0，第 2 轮输入分布与第 1 轮高度接近 → 直接复用第 1 轮全局 KV，仅对最近 128 token 补存局部窗口；百万上下文第 2 轮仅多占 ~4MB。</text>
</svg>

### 1. 结构：三明治结构 + MoE 路由换专家

Ouro-1.4B 把全部 24 层从头到尾卷进循环。但实际上，模型**最底层**负责提取浅层词法/句法特征，**最顶层**负责把隐状态投影对齐到词表空间；把头尾也塞进循环，同一套权重就得同时兼顾输入编码、中间推理和输出对齐，功能互相打架。

现在的做法是**三明治结构**：头尾各只跑一遍，只循环中间段。

不过光有三明治还不够——如果中间段是普通 **Dense** 层，每轮反复过同一套固定参数，表达能力很快见顶。对照实验把 28 层三明治循环等效展开到 112 层，在同 Token 计算量下比较 9 项评测：
- **Dense 底座**：均分比真正铺开 112 层的模型低将近 **5 分**。
- **MoE 底座**：差距缩到**不到 2 分**，而总参数只有铺开模型的 **1/4**。

原因在于每层有多组专家：第 2 轮输入变成第 1 轮算出的隐状态后，**路由器（Router）激活的专家也会换一批**——物理层没变，但每轮实际走过的参数组合不重样。对照中如果强行让后续轮次沿用第 1 轮选出来的专家，6 项测试全线掉分，反向证明“换专家”正是 Loop + MoE 生效的关键。

### 2. 数值：从现成底座改造，用 Damp Gate 稳住分布

大模型从头重训太贵，工程上更希望直接拿现成预训练底座改造成 Loop。但把现成小模型的中间 10 层直接连跑两轮，残差多叠一轮后，**出口隐状态的模长立刻膨胀了一半，验证集困惑度（PPL）当场涨了约 12%**——就算再接着训 600 步，也追不上同步续训的原版模型。

解决办法是在每轮出口装一道 **Damp Gate（阻尼阀门）**：为每个 Token 计算一个 $\beta \in [0, 1]$，按比例混合这一轮的输入与输出：
- $\beta \to 0$：几乎保留原输入，相当于跳过这轮的改动；
- $\beta \to 1$：几乎全盘采纳这一轮的新输出。

训练起步时刻意把第 1 轮 $\beta$ 设到接近 0、第 2 轮 $\beta$ 设到接近 1，使改造模型初始等价于“只跑一轮”的原版模型（困惑度几乎不变）。继续训练后，模型自己学出了分工：**大多数简单 Token 的第 1 轮 $\beta$ 依然很小，只做微调稳住分布；碰到难预测的 Token 时，第 1 轮 $\beta$ 才会明显拉大，把结果写入隐状态交给第 2 轮继续精修**。

### 3. 显存：Damp Gate 顺带解锁 KV Cache 复用

生成阶段每层 Attention 都要读 KV Cache。如果循环跑 $k$ 轮且每轮单独存一份 KV，显存占用就会涨成 $k$ 倍——像 Ouro 24 层全循环跑 4 轮，8K 上下文光 KV Cache 就涨到 4 倍、吃掉 **6GB** 显存。

能不能共用第 1 轮的 KV？关键看两轮送进中间段的隐状态是否还在同一空间。如果只监督最后一轮训练循环模型，两轮隐状态的余弦相似度只有 **0.145**，几乎不在同一空间，硬共用第 1 轮 KV 会明显掉分。

加上 Damp Gate 之后情况完全反转：由于大多数简单 Token 第 1 轮 $\beta$ 很小，两轮送进中间段的隐状态几乎一致，投影出来的 K 和 V 高度接近。于是工程上可以**在第 2 轮直接复用第 1 轮的全局 KV Cache，只给最近 128 个 Token 补存一份局部窗口**——无论上下文多长，多占的显存始终只是这 128 个 Token 的局部窗口。智谱 750B 旗舰模型 **GLM-5.4** 配合 MLA 的 KV 压缩，把上下文拉到 **100 万 Token** 时，第 2 轮多占的显存也只有约 **4MB**。

## 工程取舍：想两遍就够了

「三思而后行」，但工程上每多跑一轮 Loop，串行生成速度就慢一截——Ouro 跑 4 轮时生成速度直接掉到 1/4，而前述例题在第 3 轮已经改对、第 4 轮也没再变。因此目前实际落地的循环大模型大多只跑 **2 到 3 轮**，在几乎不增加参数量和显存开销的前提下，让模型在开口吐字前先往深处多想一两步。
