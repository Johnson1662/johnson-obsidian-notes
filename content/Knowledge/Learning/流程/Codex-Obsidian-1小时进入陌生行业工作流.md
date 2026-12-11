---
type: Method
tags: [fav, codex, obsidian, research, workflow]
source: https://www.xiaohongshu.com/explore/6b0ee129000000002c0392da
added: 2026-12-08
platform: xiaohongshu
author: 恶魔（经小红书 jrishpapi 分享）
status: to-try
---
用 Codex + Obsidian 在 1 小时内摸透一个陌生行业（5 步建库流）。
> 整理自小红书「jrishpapi」（原图署名「恶魔」），[原帖](https://www.xiaohongshu.com/explore/6b0ee129000000002c0392da)。整套流程的本质是**把零散搜索变成 Obsidian 可持久化的结构化行业操作系统（Industry OS）**。

刚切入一个陌生赛道时，不要一上来就盯着单个产品或单篇文章看，而是用 Codex 按「搭骨架 → 拆同行变现 → 摸内容生态 → 画知识地图 → 设自动监控」五步，把行业地图直接在 Obsidian 里搭起来。

## 第一步：先建行业数据库（搭骨架与事实层）

先建立标准目录结构，再逐类填卡片（以作者示例「美国减肥补充剂行业」为例）：

1. **建目录骨架**：
   > 帮我建立一个美国减肥补充剂行业数据库。输出完整目录结构。并为每个目录创建Markdown文件。所有内容适合导入Obsidian。
   生成目录包括：`Brands`、`Products`、`Keywords`、`Communities`、`Influencers`、`Competitors`、`Business-Models`、`Supply-Chain`、`Regulations`、`Trends`、`Opportunities`。
2. **品牌数据库**：
   > 整理美国减肥补充剂行业Top100品牌。输出：品牌名称 官网 主要产品 价格区间 销售渠道 估计规模 核心卖点 创始人背景 社媒账号
3. **产品数据库**（可限定年份如 `2026年 q1`）：
   > 美国减肥补充剂行业主要产品类型。按照市场规模排序。
   按成分、用户评价、优缺点、爆款品牌与市场规模展开。
4. **用户痛点数据库**：
   > 统计Reddit关于减肥补充剂讨论。整理：•高频抱怨 •高频需求 •高频问题 •用户目标
5. **内容与流量渠道库 + 关键词库**：整理各平台（YouTube / TikTok / IG / X / Newsletter）头部账号的最高播放/点赞/评论/转发内容，并把 Google / Amazon / Reddit / YouTube / TikTok 关键词分为 `Commercial`、`Informational`、`Comparison`、`Review`、`Buying Intent` 五类。

## 第二步：反向拆解头部同行是怎么赚钱的

直接把头部品牌官网 URL 丢给 Codex，重点看它的成交路径和内容抓手：

> 分析这个Shopify网站。输出：1. 导航结构 2. 产品分类 3. Collection结构 4. Product Tag结构 5. Footer结构 6. Blog结构 7. SEO结构 8. Landing Page结构 整理成Markdown报告。输出：competitor-analysis.md

拆解重点落在五个位置：**导航栏**区分利润品/引流品/促销品；**Collection** 看真实成交分类（如 `Best Sellers`、`Under $50`）；**Product Tag** 抓取上千产品标签反推推荐与搜索词；**SEO 与 Blog** 统计近一年高浏览、高频更新和内链最多的文章模板（`Top 10` / `VS` / `Review`）；**社媒内容**按用途归类。

## 第三步：研究 100 个账号的内容生态（找重复爆款）

不要只盯单个账号或单条偶然爆款，看的是 100 个账号 90 天内**重复跑出来的结构**：

> 帮我整理AI领域100个账号。平台包括：Youtube X TikTok Instagram Newsletter 输出：账号名称 粉丝数 更新频率 主要内容方向 变现模式

> 分析最近90天内容。输出：点赞最高Top100 评论最高Top100 转发最高Top100 播放最高Top100

将内容归入五类功能模型：**Exposure（曝光型）**强观点/争议换传播；**Growth（涨粉型）**资源清单与账号推荐；**Save（收藏型）**步骤 SOP 与工作流；**Conversion（转化型）**晒结果/案例/收益；**Personal Brand（人设型）**故事与踩坑复盘。

## 第四步：从树状数据库连成网状「行业知识地图」

数据库解决存储，地图解决理解：先让 Codex 建树，再为每个节点配卡片并做跨节点连接（例如 `Model -> Agent -> Workflow -> Enterprise`、`GPU -> Training -> Model -> Application -> Revenue`）。

> 帮我拆解AI行业。输出：一级目录 二级目录 三级目录 使用Markdown树状结构展示。

每个叶子节点放五张卡：`overview.md`、`companies.md`、`tools.md`、`trends.md`、`opportunities.md`，再用机会分析提示词找空白点：

> 根据当前AI行业地图。分析：哪些领域竞争最激烈 哪些领域增长最快 哪些领域创业机会最大 哪些领域内容供给不足

## 第五步：从「搜索模式」切到「订阅模式」（自动情报系统）

把信息源、RSS、竞品追踪和内容榜单变成每周自动更新的 Obsidian 报告：
- **Sources + RSS 监控**：整理行业 Top 50 频道/X/Newsletter/Reddit/Blog，接入官方博客 RSS 更新入库。
- **竞品周更监控**：
  > 让 Codex 每周统计：最近新增产品 最近新增Collection 最近新增Landing Page 最近新增Blog 最近新增关键词
- **账号爆款监控**：每天统计 100 个目标账号里赞/转/评/播增长最快的条目自动归档。
- **每周情报汇总**：
  > 让 Codex 每周输出：本周行业发生了什么 哪些产品火了 哪些内容爆了 哪些公司融资了 哪些机会出现了 哪些趋势值得关注
