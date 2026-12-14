# Model

模型层面的机制：token 怎么被消耗，推理怎么被循环。这一层不属于 agent，是 agent 跑在什么上面。

- [Loop-Transformer机制与工程落地](Loop-Transformer机制与工程落地.md) — 让模型想两遍，以及为什么这个想法沉寂七八年才落地
- [词元不应该是一次性消费品](<词元不应该是一次性消费品-Motion Face与动效remix.md>) — 动效和 token 的类比，讲重复计算的浪费
- [PagedAttention：vLLM 是怎么把分页机制搬进大模型的](PagedAttention-vLLM分页机制.html) — 交互式长文，讲 KV Cache 的分页管理（HTML）
- [RSIBench-Infra-智能体能优化训推基础设施吗](RSIBench-Infra-智能体能优化训推基础设施吗.md) — 20 项任务 7 个引擎，算子和量化类成功率 100%，通信和调参类不到五成。
- [LookAtMyQuant-把35B模型压到3.5GB](LookAtMyQuant-把35B模型压到3.5GB.md) — 混合精度加知识蒸馏，高频专家常驻内存、其余按需从磁盘加载。
- [Claude-Code-token去向与缓存经济](Claude-Code-token去向与缓存经济.md) — 一次 prompt 变成五次请求，钱花在 output 和缓存前缀上；模型、effort、compact 与 team 级开关各自能省在哪。
- [如何回答什么是AI推理](如何回答什么是AI推理-从token成本讲到三块难题.md) — 把「前向传播」换成「降低 token 成本」，再落到路由、权重加载、KV 迁移三块真问题。
