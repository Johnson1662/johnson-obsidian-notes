---
tags: [fav, llm, video]
status: to-watch
source: https://www.bilibili.com/video/BV1go836fECf
added: 2026-12-07
platform: bilibili
---

# PagedAttention：vLLM 的分页机制

**是什么**：推理优化主线的基础讲解——PagedAttention 如何把 OS 分页思想搬进显存管理。

**视频要点**（据字幕）：
- 现象起点：Codex 里缓存命中以 512 token 为单位递增——提示词先被切成固定长度块，前缀判断和 KV cache 计算都以块为单位
- 解决两个显存问题：**内部碎片**（按最大上下文预分配，用不满浪费）、**外部碎片**（按需分配产生不连续空闲块，总共 1GB 却放不进 1GB 请求）
- 解法：像 OS 虚拟内存分页一样，把 KV cache 切成固定大小 block 按需分配

**下一步**：与 CS336 推理章节对照。
