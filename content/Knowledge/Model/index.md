# Model

模型层面的机制：token 怎么被消耗，推理怎么被循环。这一层不属于 agent，是 agent 跑在什么上面。

- [Loop-Transformer机制与工程落地](Loop-Transformer机制与工程落地.md) — 让模型想两遍，以及为什么这个想法沉寂七八年才落地
- [词元不应该是一次性消费品](词元不应该是一次性消费品-Motion%20Face与动效remix.md) — 动效和 token 的类比，讲重复计算的浪费
- [PagedAttention：vLLM 是怎么把分页机制搬进大模型的](PagedAttention-vLLM分页机制.html) — 交互式长文，讲 KV Cache 的分页管理（HTML）
